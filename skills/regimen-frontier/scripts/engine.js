/* Regimen Frontier engine.
   Regimen-level allocation of cancer medicines under a budget, with evidence uncertainty.
   Pure functions, no DOM. Runs in the browser (window.RF) and in Node (module.exports). */
(function (root) {
  'use strict';

  // ---------- random numbers (seeded, reproducible) ----------
  function rng(seed) {
    let a = seed >>> 0;
    const u = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    let spare = null;
    u.normal = () => {
      if (spare !== null) { const s = spare; spare = null; return s; }
      let x = 0, y = 0; while (x === 0) x = u(); y = u();
      const r = Math.sqrt(-2 * Math.log(x)); spare = r * Math.sin(2 * Math.PI * y); return r * Math.cos(2 * Math.PI * y);
    };
    return u;
  }
  const zFor = level => ({ 0.9: 1.6449, 0.95: 1.96, 0.9773: 2.2795, 0.99: 2.5758 })[level] || 1.96;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

  // ---------- survival and health ----------
  // Discounted, restricted mean life-years under an exponential model with hazard lam (per year).
  function restrictedLY(lam, T, disc) {
    const r = Math.log(1 + disc), k = lam + r;
    return k <= 0 ? T : (1 - Math.exp(-k * T)) / k;
  }
  // Health gain per treated patient (discounted health-adjusted life-years) for a log hazard ratio.
  function gainPerPatient(controlMedianMonths, logHR, P) {
    const lamC = Math.LN2 / (controlMedianMonths / 12);
    const lamT = lamC * Math.exp(P.attenuation * logHR);
    return P.utility * (restrictedLY(lamT, P.horizon, P.discount) - restrictedLY(lamC, P.horizon, P.discount));
  }

  // ---------- survival tail calibration (mixture cure) ----------
  // Fit S(t) = pi + (1-pi) exp(-lam t) through a median (years) and one landmark survival S(L).
  function fitCure(medY, L, SL) {
    const expS = Math.pow(0.5, L / medY);
    if (!(SL > expS) || SL >= 0.5) return { pi: 0, lam: Math.LN2 / medY };
    let lo = 0, hi = Math.min(SL, 0.5) - 1e-9;
    for (let i = 0; i < 100; i++) {
      const pi = (lo + hi) / 2, lam = -Math.log((0.5 - pi) / (1 - pi)) / medY;
      if (pi + (1 - pi) * Math.exp(-lam * L) > SL) hi = pi; else lo = pi;
    }
    const pi = (lo + hi) / 2; return { pi, lam: -Math.log((0.5 - pi) / (1 - pi)) / medY };
  }
  function restrictedLYCure(f, T, disc) {
    const r = Math.log(1 + disc);
    const cured = r > 0 ? (1 - Math.exp(-r * T)) / r : T;
    return f.pi * cured + (1 - f.pi) * restrictedLY(f.lam, T, disc);
  }
  // Ratio of mixture-cure gain to exponential gain at the trial point estimate (both without attenuation).
  function tailFactor(e, P) {
    const L = e.landmark; if (!L || L.years < (P.tailMinYears || 3)) return 1; // short landmarks cannot identify a plateau
    const fc = fitCure(e.controlMedianMonths / 12, L.years, L.control), ft = fitCure(L.treatedMedianMonths / 12, L.years, L.treated);
    const cure = P.utility * (restrictedLYCure(ft, P.horizon, P.discount) - restrictedLYCure(fc, P.horizon, P.discount));
    const lamC = Math.LN2 / (e.controlMedianMonths / 12);
    const expo = P.utility * (restrictedLY(lamC * e.hr, P.horizon, P.discount) - restrictedLY(lamC, P.horizon, P.discount));
    return expo > 0 && cure > 0 ? cure / expo : 1;
  }

  // ---------- costs ----------
  // Cheapest set of vials covering mg (no sharing). vials: [{mg, usd}]
  function vialCost(mg, vials) {
    if (mg <= 0) return { usd: 0, mgBought: 0 };
    let best = { usd: Infinity, mgBought: 0 };
    const v = vials.slice().sort((a, b) => b.mg - a.mg);
    const rec = (i, need, usd, bought) => {
      if (usd >= best.usd) return;
      if (need <= 1e-9) { best = { usd, mgBought: bought }; return; }
      if (i >= v.length) return;
      const maxN = Math.ceil(need / v[i].mg);
      for (let n = maxN; n >= 0; n--) rec(i + 1, need - n * v[i].mg, usd + n * v[i].usd, bought + n * v[i].mg);
    };
    rec(0, mg, 0, 0);
    return best;
  }
  function cheapestPerMg(vials) { return Math.min(...vials.map(x => x.usd / x.mg)); }

  function regimenCost(reg, ind, product, P, priceFactor) {
    const f = priceFactor == null ? 1 : priceFactor;
    const vials = product.vials.map(x => ({ mg: x.mg, usd: x.usd * f }));
    const mg = reg.mgPerKg ? reg.mgPerKg * P.weightKg : reg.mg;
    const cycles = reg.durationMonths * (365.25 / 12 / 7) / reg.cycleWeeks;
    let perCycle, mgBought;
    if (P.vialSharing) { perCycle = mg * cheapestPerMg(vials); mgBought = mg; }
    else { const vc = vialCost(mg, vials); perCycle = vc.usd; mgBought = vc.mgBought; }
    let drug = perCycle * cycles;
    if (P.accessProgramme && product.firstYearCapUSD != null) drug = Math.min(drug, product.firstYearCapUSD * f);
    const admin = P.adminPerCycle * cycles;
    const usd = drug + admin + (ind.testCostPerTreated || 0) - (reg.comparatorOffset || 0);
    return { usd, drug, admin, cycles, mgPerCycle: mg, mgBoughtPerCycle: mgBought, wasteShare: mgBought > 0 ? 1 - mg / mgBought : 0 };
  }

  // ---------- uncertainty: sampling effects ----------
  // Variables: 'shared' (pharmacology common to all reduced-dose effects) + one per effect.
  function variableIds(model) { return ['shared'].concat(model.effects.map(e => e.id)); }

  function logHRsFromZ(model, P, z) {
    const out = {};
    const byId = Object.fromEntries(model.effects.map(e => [e.id, e]));
    const w = clamp(P.sharedWeight, 0, 1);
    const get = id => {
      if (out[id] !== undefined) return out[id];
      const e = byId[id];
      if (e.type === 'direct') {
        let se = (Math.log(e.ucl) - Math.log(e.lcl)) / (2 * zFor(e.ciLevel || 0.95));
        let mu = Math.log(e.hr);
        // Single-centre trials overstate effects (Dechartres et al. 2011: ratio of odds ratios 0.73, 95% CI 0.64-0.83).
        if (e.singleCentre && P.singleCentreAdjust) {
          mu -= Math.log(0.73);
          se = Math.sqrt(se * se + Math.pow((Math.log(0.83) - Math.log(0.64)) / 3.92, 2));
        }
        out[id] = mu + se * z[id];
      } else {
        const pr = P.rhoPriors[e.evidenceClass];
        const zz = Math.sqrt(w) * z.shared + Math.sqrt(1 - w) * z[id];
        const rho = clamp(pr.mean + pr.sd * zz, 0, 1.2);
        out[id] = rho * get(e.ref);
      }
      return out[id];
    };
    model.effects.forEach(e => get(e.id));
    return out;
  }
  function meanLogHRs(model, P) {
    const z = Object.fromEntries(variableIds(model).map(v => [v, 0]));
    return logHRsFromZ(model, P, z);
  }
  function gainsFromLogHR(model, P, lhr) {
    const indById = Object.fromEntries(model.indications.map(i => [i.id, i]));
    const effById = Object.fromEntries(model.effects.map(e => [e.id, e]));
    const g = {};
    model.regimens.forEach(r => {
      const e = effById[r.effect];
      const base = e.type === 'direct' ? e : effById[e.ref];
      const k = P.tailCalibration ? tailFactor(base, P) : 1;
      g[r.id] = Math.max(0, k * gainPerPatient(base.controlMedianMonths, lhr[r.effect], P));
      void indById;
    });
    return g;
  }
  function drawZ(model, u) { return Object.fromEntries(variableIds(model).map(v => [v, u.normal()])); }

  // ---------- optimisation: fractional multiple-choice knapsack via incremental frontiers ----------
  function costsFor(model, P, priceOverride) {
    const indById = Object.fromEntries(model.indications.map(i => [i.id, i]));
    const prodById = Object.fromEntries(model.products.map(p => [p.id, p]));
    const c = {}, detail = {};
    model.regimens.forEach(r => {
      const pf = priceOverride && priceOverride.product === r.product ? priceOverride.factor : 1;
      const d = regimenCost(r, indById[r.indication], prodById[r.product], P, pf);
      c[r.id] = d.usd; detail[r.id] = d;
    });
    return { c, detail };
  }

  function frontier(opts) {
    // opts: [{id, c, g}] per patient, include null option {id:null,c:0,g:0}
    const s = opts.slice().sort((a, b) => a.c - b.c || b.g - a.g);
    const hull = [];
    for (const o of s) {
      if (hull.length && o.g <= hull[hull.length - 1].g + 1e-12) continue; // dominated
      while (hull.length && o.c <= hull[hull.length - 1].c + 1e-12) hull.pop(); // same/lower cost, more health
      while (hull.length >= 2) {
        const a = hull[hull.length - 2], b = hull[hull.length - 1];
        const s1 = (b.g - a.g) / (b.c - a.c), s2 = (o.g - b.g) / (o.c - b.c);
        if (s2 >= s1 - 1e-15) hull.pop(); else break; // extended dominance
      }
      hull.push(o);
    }
    return hull;
  }

  function optimise(model, P, gains, costs, allowed) {
    const incs = [];
    const levels = {};
    model.indications.forEach(ind => {
      const opts = [{ id: null, c: 0, g: 0 }];
      const avail = Object.fromEntries((model.products || []).map(p => [p.id, p.available !== false]));
      model.regimens.filter(r => r.indication === ind.id && avail[r.product] !== false && (!allowed || allowed(r))).forEach(r => opts.push({ id: r.id, c: costs[r.id], g: gains[r.id] }));
      let hull = frontier(opts);
      // the null option must anchor the chain; options cheaper than zero cost with gain dominate it
      if (hull[0].id !== null && hull[0].c > 0) hull = [{ id: null, c: 0, g: 0 }].concat(hull);
      levels[ind.id] = hull.map(h => ({ id: h.id, f: 0 }));
      for (let k = 1; k < hull.length; k++) {
        const dc = (hull[k].c - hull[k - 1].c) * ind.N, dg = (hull[k].g - hull[k - 1].g) * ind.N;
        incs.push({ ind: ind.id, k, from: hull[k - 1].id, to: hull[k].id, dc, dg, ratio: dc <= 0 ? Infinity : dg / dc });
      }
    });
    incs.sort((a, b) => b.ratio - a.ratio);
    let remaining = P.budget, spend = 0, health = 0;
    const minRatio = P.useThreshold ? 1 / P.threshold : 0;
    for (const inc of incs) {
      if (inc.dg <= 0) continue;
      if (inc.ratio < minRatio) break;
      let f = 1;
      if (inc.dc > 0) { if (remaining <= 1e-9) break; f = Math.min(1, remaining / inc.dc); }
      levels[inc.ind][inc.k].f = f;
      remaining -= f * inc.dc; spend += f * inc.dc; health += f * inc.dg;
      inc.taken = f;
      if (f < 1) break;
    }
    // patients per regimen
    const patients = {};
    model.indications.forEach(ind => {
      const L = levels[ind.id];
      for (let k = 0; k < L.length; k++) {
        const fk = k === 0 ? 1 : L[k].f, fn = k + 1 < L.length ? L[k + 1].f : 0;
        const n = (fk - fn) * ind.N;
        if (L[k].id !== null && n > 1e-9) patients[L[k].id] = n;
      }
    });
    return { patients, spend, health, increments: incs };
  }

  function evaluate(portfolio, gains, costs, P) {
    let h = 0, s = 0;
    for (const id in portfolio.patients) { h += portfolio.patients[id] * gains[id]; s += portfolio.patients[id] * costs[id]; }
    return { health: h, spend: s, net: h - s / P.threshold };
  }

  // ---------- full analysis ----------
  function annuity(years, disc) { let a = 0; for (let t = 0; t < years; t++) a += 1 / Math.pow(1 + disc, t); return a; }

  function expectedGains(model, P, n, seed) {
    const u = rng(seed), acc = {}, samples = [];
    model.regimens.forEach(r => acc[r.id] = 0);
    for (let s = 0; s < n; s++) {
      const z = drawZ(model, u);
      const g = gainsFromLogHR(model, P, logHRsFromZ(model, P, z));
      samples.push({ z, g });
      for (const id in g) acc[id] += g[id] / n;
    }
    return { mean: acc, samples };
  }

  function voiGroups(model) {
    const groups = [{ id: 'shared', vars: ['shared'], label: 'Shared pharmacology: do reduced PD-1 doses work in general?' }];
    model.effects.forEach(e => groups.push({ id: e.id, vars: [e.id], label: e.question || e.name }));
    return groups;
  }

  // Which random variables each effect depends on (an effect, its reference, and the shared factor for relative effects).
  function dependencies(model) {
    const byId = Object.fromEntries(model.effects.map(e => [e.id, e]));
    const deps = {};
    const get = id => { if (deps[id]) return deps[id]; const e = byId[id];
      deps[id] = e.type === 'direct' ? [id] : Array.from(new Set([id, 'shared'].concat(get(e.ref)))); return deps[id]; };
    model.effects.forEach(e => get(e.id));
    return deps;
  }

  // Expected value of partial perfect information for one group of variables.
  // Regimens that do not depend on the group keep their unconditional expected gain (no inner noise);
  // regimens that do are averaged over their remaining variables only. This removes most of the upward
  // bias of naive nested Monte Carlo.
  function evppi(model, P, costs, meanGains, baseline, group, outer, inner, seed) {
    const u = rng(seed);
    const deps = dependencies(model);
    const inG = v => group.vars.indexOf(v) >= 0;
    const affected = model.regimens.filter(r => deps[r.effect].some(inG));
    if (!affected.length) return 0;
    const others = Array.from(new Set(affected.flatMap(r => deps[r.effect]))).filter(v => !inG(v));
    const nIn = others.length ? inner : 1;
    let acc = 0;
    for (let o = 0; o < outer; o++) {
      const fixed = {}; group.vars.forEach(v => fixed[v] = u.normal());
      const gm = Object.assign({}, meanGains);
      affected.forEach(r => gm[r.id] = 0);
      for (let i = 0; i < nIn; i++) {
        const z = Object.fromEntries(variableIds(model).map(v => [v, 0]));
        Object.assign(z, fixed); others.forEach(v => z[v] = u.normal());
        const lhr = logHRsFromZ(model, P, z);
        const g = gainsFromLogHR(model, P, lhr);
        affected.forEach(r => gm[r.id] += g[r.id] / nIn);
      }
      const x = optimise(model, P, gm, costs);
      // paired difference against the current best portfolio under the same conditional gains (removes outer-loop noise)
      acc += (evaluate(x, gm, costs, P).net - evaluate(baseline, gm, costs, P).net) / outer;
    }
    return Math.max(0, acc);
  }

  function run(model, P, opt) {
    opt = Object.assign({ n: 3000, seed: 7, voi: true, outer: 120, inner: 120 }, opt || {});
    const { c: costs, detail } = costsFor(model, P);
    const meanLHR = meanLogHRs(model, P);
    const pointGains = gainsFromLogHR(model, P, meanLHR);
    const EG = expectedGains(model, P, opt.n, opt.seed);
    const gains = EG.mean;
    const best = optimise(model, P, gains, costs);
    const labelOnly = optimise(model, P, gains, costs, r => r.label);
    const bestEval = evaluate(best, gains, costs, P), labelEval = evaluate(labelOnly, gains, costs, P);
    // The fairer counterfactual: spend the same money on label-dose regimens, ignoring the threshold (what often happens).
    const labelSame = optimise(model, Object.assign({}, P, { budget: bestEval.spend, useThreshold: false }), gains, costs, r => r.label);
    const labelSameEval = evaluate(labelSame, gains, costs, P);
    // probability that the chosen portfolio does worse than label-only (decision risk)
    let pWorse = 0, evpi = 0, nbBar = 0;
    const perSample = [];
    EG.samples.forEach(s => {
      const a = evaluate(best, s.g, costs, P), b = evaluate(labelOnly, s.g, costs, P);
      if (a.health < b.health) pWorse += 1 / EG.samples.length;
      perSample.push(a.health - b.health);
      if (opt.voi) { const xs = optimise(model, P, s.g, costs); evpi += evaluate(xs, s.g, costs, P).net / EG.samples.length; }
      nbBar += a.net / EG.samples.length;
    });
    evpi = opt.voi ? Math.max(0, evpi - nbBar) : null;
    perSample.sort((a, b) => a - b);
    const q = p => perSample[Math.floor(p * (perSample.length - 1))];
    let groups = [];
    if (opt.voi) {
      const ann = annuity(P.decisionYears, P.discount);
      groups = voiGroups(model).map((g, i) => {
        const v = evppi(model, P, costs, gains, best, g, opt.outer, opt.inner, opt.seed + 101 * (i + 1));
        return { id: g.id, label: g.label, annual: v, population: v * ann, usd: v * ann * P.threshold };
      }).sort((a, b) => b.population - a.population);
    }
    return { costs, detail, pointGains, gains, best, labelOnly, bestEval, labelEval, labelSame, labelSameEval,
      penalty: bestEval.health - labelEval.health, penaltyInterval: [q(0.05), q(0.5), q(0.95)], pWorse,
      evpi, evpiPopulation: evpi == null ? null : evpi * annuity(P.decisionYears, P.discount), groups };
  }

  // Budget frontier: health vs budget for regimen-level and label-only choice sets.
  function budgetCurve(model, P, gains, costs, maxBudget, steps) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const B = maxBudget * i / steps, PP = Object.assign({}, P, { budget: B });
      pts.push({ budget: B, all: optimise(model, PP, gains, costs).health, label: optimise(model, PP, gains, costs, r => r.label).health });
    }
    return pts;
  }

  // Payer demand curve for one product: price per 100 mg vs mg bought, revenue and health.
  function demandCurve(model, P, gains, productId, factors) {
    const regs = model.regimens.filter(r => r.product === productId);
    return factors.map(f => {
      const { c, detail } = costsFor(model, P, { product: productId, factor: f });
      const x = optimise(model, P, gains, c);
      let mg = 0, patients = 0, revenue = 0;
      regs.forEach(r => {
        const n = x.patients[r.id] || 0;
        if (!n) return;
        patients += n; mg += n * detail[r.id].cycles * detail[r.id].mgBoughtPerCycle; revenue += n * detail[r.id].drug;
      });
      return { factor: f, patients, mg, revenue, health: x.health };
    });
  }

  // Highest price per 100 mg at which a regimen still buys health at the threshold (ICER = threshold).
  function valueBasedPrice(reg, ind, cost, gain, P) {
    const nonDrug = cost.usd - cost.drug;
    const mgTotal = cost.cycles * cost.mgBoughtPerCycle;
    return mgTotal > 0 ? Math.max(0, (P.threshold * gain - nonDrug) / mgTotal * 100) : 0;
  }

  // One-way sensitivity of a regimen's value-based price per 100 mg. Each entry changes one input to a low and a high value.
  const SENS = [
    { k: 'threshold', l: 'Threshold', lo: P => P.threshold * 0.5, hi: P => P.threshold * 2 },
    { k: 'attenuation', l: 'Trial effect kept in practice', lo: () => 0.7, hi: () => 1 },
    { k: 'utility', l: 'Utility weight', lo: () => 0.6, hi: () => 0.85 },
    { k: 'horizon', l: 'Time horizon (years)', lo: () => 5, hi: () => 20 },
    { k: 'discount', l: 'Discount rate', lo: () => 0.06, hi: () => 0 },
    { k: 'adminPerCycle', l: 'Cost per infusion', lo: P => P.adminPerCycle * 2, hi: P => P.adminPerCycle * 0.5 },
    { k: 'singleCentreAdjust', l: 'Single-centre shrinkage', lo: () => true, hi: () => false },
    { k: 'tailCalibration', l: 'Survival-tail calibration', lo: () => false, hi: () => true },
    { k: 'rhoShift', l: 'Reduced-dose priors (ρ mean ±0.1)', lo: () => -0.1, hi: () => 0.1 },
    { k: 'durationScale', l: 'Treatment duration (×0.7 to ×1.3)', lo: () => 1.3, hi: () => 0.7 }
  ];
  function withSetting(model, P, k, v) {
    const PP = JSON.parse(JSON.stringify(P)); let M = model;
    if (k === 'rhoShift') Object.values(PP.rhoPriors).forEach(r => r.mean = Math.min(1.1, Math.max(0, r.mean + v)));
    else if (k === 'durationScale') { M = JSON.parse(JSON.stringify(model)); M.regimens.forEach(r => r.durationMonths *= v); }
    else PP[k] = v;
    return { M, PP };
  }
  function sensitivity(model, P, regId, n) {
    const vbpOf = (M, PP) => {
      const { c, detail } = costsFor(M, PP); const g = expectedGains(M, PP, n || 600, 11).mean;
      const r = M.regimens.find(x => x.id === regId), ind = M.indications.find(i => i.id === r.indication);
      return valueBasedPrice(r, ind, detail[regId], g[regId], PP);
    };
    const base = vbpOf(model, P);
    const rows = SENS.map(s => {
      const a = withSetting(model, P, s.k, s.lo(P)), b = withSetting(model, P, s.k, s.hi(P));
      return { label: s.l, low: vbpOf(a.M, a.PP), high: vbpOf(b.M, b.PP) };
    }).sort((x, y) => Math.abs(y.high - y.low) - Math.abs(x.high - x.low));
    return { base, rows };
  }

  const api = { sensitivity, fitCure, tailFactor, restrictedLYCure, valueBasedPrice, rng, restrictedLY, gainPerPatient, vialCost, regimenCost, logHRsFromZ, meanLogHRs, gainsFromLogHR,
    frontier, optimise, evaluate, costsFor, expectedGains, run, budgetCurve, demandCurve, annuity, zFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RF = api;
})(typeof window !== 'undefined' ? window : globalThis);
