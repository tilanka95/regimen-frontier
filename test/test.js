const RF = require('../app/engine.js');
const D = require('../app/data.js');
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
const close = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

// 1. restricted LY vs numerical integration
{
  const lam = 0.4, T = 10, d = 0.03, r = Math.log(1 + d);
  let s = 0; const n = 200000; for (let i = 0; i < n; i++) { const t = (i + 0.5) * T / n; s += Math.exp(-(lam + r) * t) * T / n; }
  ok(close(RF.restrictedLY(lam, T, d), s, 1e-6), 'restricted LY matches numeric integral');
}
// 2. vial DP vs brute force
{
  const vials = [{ mg: 40, usd: 158 }, { mg: 100, usd: 329 }];
  for (const mg of [20, 40, 60, 100, 140, 180, 200, 240, 300]) {
    let best = Infinity; for (let a = 0; a <= 10; a++) for (let b = 0; b <= 5; b++) if (a * 40 + b * 100 >= mg) best = Math.min(best, a * 158 + b * 329);
    ok(close(RF.vialCost(mg, vials).usd, best, 1e-9), `vial cost ${mg} mg = ${best}`);
  }
}
// 3. optimiser vs brute force over a fine grid (LP relaxation) on random small instances
{
  const u = RF.rng(42);
  for (let t = 0; t < 30; t++) {
    const inds = [0, 1, 2].map(i => ({ id: 'i' + i, N: 10 + Math.floor(u() * 50) }));
    const regs = []; const gains = {}, costs = {};
    inds.forEach(ind => { for (let k = 0; k < 3; k++) { const id = ind.id + 'r' + k; regs.push({ id, indication: ind.id, label: k === 0 }); costs[id] = 100 + u() * 2000; gains[id] = u() * 2; } });
    const model = { indications: inds, regimens: regs };
    const P = { budget: 20000 + u() * 60000, useThreshold: false, threshold: 1e9 };
    const x = RF.optimise(model, P, gains, costs);
    // brute force: each indication picks a convex mix of two regimens (LP optimum uses at most 2 per indication) on a coarse grid
    const steps = 10; let best = 0;
    const optsFor = ind => { const o = [null].concat(regs.filter(r => r.indication === ind.id).map(r => r.id)); const res = [];
      for (let a = 0; a < o.length; a++) for (let b = a; b < o.length; b++) for (let s = 0; s <= steps; s++) { const fa = s / steps;
        const h = ind.N * (fa * (o[a] ? gains[o[a]] : 0) + (1 - fa) * (o[b] ? gains[o[b]] : 0)); const c = ind.N * (fa * (o[a] ? costs[o[a]] : 0) + (1 - fa) * (o[b] ? costs[o[b]] : 0)); res.push([h, c]); } return res; };
    const O = inds.map(optsFor);
    for (const a of O[0]) for (const b of O[1]) for (const c of O[2]) { const cost = a[1] + b[1] + c[1]; if (cost <= P.budget) best = Math.max(best, a[0] + b[0] + c[0]); }
    ok(x.health >= best - 1e-6 && x.spend <= P.budget + 1e-6, `optimiser >= grid brute force (inst ${t}: ${x.health.toFixed(2)} vs ${best.toFixed(2)})`);
  }
}
// 3b. mixture-cure fit reproduces its median and landmark
{
  const f = RF.fitCure(26.3 / 12, 5, 0.319), S = t => f.pi + (1 - f.pi) * Math.exp(-f.lam * t);
  ok(close(S(26.3 / 12), 0.5, 1e-6) && close(S(5), 0.319, 1e-6), `cure fit hits median and 5-yr OS (pi=${f.pi.toFixed(3)})`);
  const g = RF.fitCure(1, 2, 0.1); ok(g.pi === 0, 'no plateau when landmark is below exponential prediction');
}
// 3c. sensitivity runs and brackets the base for monotone inputs
{
  const S = RF.sensitivity(D.model, D.defaults, 'hn_low_b', 300);
  const th = S.rows.find(r => r.label === 'Threshold');
  ok(th.low < S.base && th.high > S.base, 'threshold sensitivity brackets base value-based price');
}
// 4. full run on the worked example
{
  const P = JSON.parse(JSON.stringify(D.defaults));
  const t0 = Date.now();
  const R = RF.run(D.model, P, { n: 3000, outer: 400, inner: 100 });
  console.log('run ms', Date.now() - t0);
  ok(R.bestEval.health >= R.labelEval.health - 1e-9, 'regimen-level portfolio >= label-only (same budget)');
  // At 1x GDP nothing is funded, so also check a setting where the comparison is not trivial.
  const R3 = RF.run(D.model, Object.assign({}, P, { threshold: 15006 }), { n: 1500, voi: false });
  ok(R3.bestEval.health > 0 && R3.bestEval.health > R3.labelSameEval.health, `at 3x GDP regimen-level beats same-spend label-only (${R3.bestEval.health.toFixed(1)} vs ${R3.labelSameEval.health.toFixed(1)} HALY)`);
  ok(R.evpi >= 0, 'EVPI non-negative');
  // Global layer: 174 sourced thresholds, every price sourced, value-based price rises with the threshold.
  {
    const G = require('../app/global.js');
    ok(G.thresholds.length === 174 && G.thresholds.every(c => c.lo <= c.usd && c.usd <= c.hi && c.share > 0 && ['L', 'LM', 'UM', 'H'].includes(c.income)), '174 country thresholds with ranges and income groups');
    ok(G.prices.every(p => G.SOURCES[p.src] && ['V', 'D'].includes(p.tag) && p.usd > 0 && G.byIso[p.iso3]), 'every public price has a source, a tag and a country with a threshold');
    const { detail } = RF.costsFor(D.model, P), g = R.gains, regs = D.model.regimens;
    const lo = G.valueBasedPrices(regs, g, detail, G.byIso.LKA.gdp2019, { threshold: 'lo' }), hi = G.valueBasedPrices(regs, g, detail, G.byIso.LKA.gdp2019, { threshold: 'hi' });
    ok(lo.every((c, i) => regs.every(r => c.vbp[r.id] <= hi[i].vbp[r.id] + 1e-9)), 'value-based price never falls when the threshold rises');
    const sl = G.valueBasedPrices(regs, g, detail, G.byIso.LKA.gdp2019).find(c => c.iso3 === 'LKA'), r = regs.find(x => x.id === 'hn_low_b');
    const direct = RF.valueBasedPrice(r, D.model.indications.find(i => i.id === 'hn'), detail.hn_low_b, g.hn_low_b, Object.assign({}, P, { threshold: G.byIso.LKA.usd }));
    ok(Math.abs(sl.vbp.hn_low_b - direct) < 1e-6, 'global value-based price for the reference country equals the engine calculation');
  }
  // Country cards: built from sourced inputs only; each must run and keep the regimen-level >= label-only property.
  for (const id of Object.keys(D.countries)) {
    const { model: Mc, P: Pc, card } = D.buildCountry(id);
    ok(Mc.indications.every(i => Number.isFinite(i.N) && i.N > 0) && card.thresholds.length === 2, `${card.name} card has patients and two thresholds`);
    const Rc = RF.run(Mc, Object.assign({}, Pc, { threshold: card.thresholds[1].usd }), { n: 800, voi: false });
    ok(Rc.bestEval.health >= Rc.labelSameEval.health - 1e-9, `${card.name}: regimen-level >= same-spend label-only`);
  }
  const maxG = Math.max(...R.groups.map(g => g.annual));
  // Nested Monte Carlo with outer 400 / inner 100 overstates EVPPI by up to ~20% here; with outer 1200 / inner 200 the largest EVPPI is 3.31 against an EVPI of 3.30 (checked Dec 2026).
  ok(maxG <= R.evpi * 1.25 + 1e-6, `largest EVPPI (${maxG.toFixed(2)}) <= EVPI (${R.evpi.toFixed(2)}) within MC noise`);
  ok(R.bestEval.spend <= P.budget + 1e-6, 'spend within budget');
  console.log('\nPer-patient cost and expected gain:');
  for (const r of D.model.regimens) console.log(r.id.padEnd(12), r.name.padEnd(40), ('$' + Math.round(R.costs[r.id])).padStart(9), R.gains[r.id].toFixed(3), 'HALY', ('ICER $' + Math.round(R.costs[r.id] / R.gains[r.id])).padStart(12), 'waste', (R.detail[r.id].wasteShare * 100).toFixed(0) + '%');
  console.log('\nDefault settings (1x GDP): an empty portfolio means nothing is cost-effective at this threshold.');
  console.log('Best portfolio:', Object.entries(R.best.patients).map(([k, v]) => k + ':' + v.toFixed(0)).join(' '), 'health', R.bestEval.health.toFixed(1), 'spend', Math.round(R.bestEval.spend));
  console.log('Label only   :', Object.entries(R.labelOnly.patients).map(([k, v]) => k + ':' + v.toFixed(0)).join(' '), 'health', R.labelEval.health.toFixed(1), 'spend', Math.round(R.labelEval.spend));
  console.log('Penalty', R.penalty.toFixed(1), 'interval', R.penaltyInterval.map(x => x.toFixed(1)), 'P(worse than label-only)', R.pWorse.toFixed(3));
  console.log('EVPI annual', R.evpi.toFixed(2), 'population', R.evpiPopulation.toFixed(1));
  R.groups.forEach(g => console.log('  EVPPI', g.id.padEnd(14), g.population.toFixed(1), 'HALY', '$' + Math.round(g.usd)));
}
console.log(fails ? `\n${fails} FAILED` : '\nall passed');
process.exit(fails ? 1 : 0);
