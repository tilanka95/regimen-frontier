#!/usr/bin/env node
/* Regimen Frontier command-line runner for the Claude skill.
   Runs the same engine as the browser tool on the bundled worked example or a country card (--country), optionally changed by a scenario file.
   No network access, no files written unless --out is given. Node 18 or later, no dependencies.

   Usage:
     node rf.js summary   [--country LK|IN|GB] [--scenario s.json] [--set key=value ...] [--json] [--n 3000] [--no-voi]
     node rf.js prices    [--scenario s.json] [--set ...] [--json]
     node rf.js sensitivity <regimenId> [--scenario s.json] [--set ...] [--json]
     node rf.js budget    [--max 10000000] [--steps 10] [--scenario s.json] [--json]
     node rf.js inputs    [--scenario s.json] [--json]
     node rf.js world     <regimenId> [--price 332] [--json]   value-based price in 174 countries (Pichon-Riviere thresholds)
     node rf.js template  [--out scenario.json]
*/
'use strict';
const fs = require('fs');
const path = require('path');
const RF = require(path.join(__dirname, 'engine.js'));
const D = require(path.join(__dirname, 'data.js'));
const G = require(path.join(__dirname, 'global.js'));

// ---------- arguments ----------
const argv = process.argv.slice(2);
const cmd = argv[0] && !argv[0].startsWith('--') ? argv.shift() : 'summary';
const opts = { set: [] };
const positional = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--json') opts.json = true;
  else if (a === '--no-voi') opts.noVoi = true;
  else if (a === '--scenario') opts.scenario = argv[++i];
  else if (a === '--country') opts.country = argv[++i];
  else if (a === '--set') opts.set.push(argv[++i]);
  else if (a === '--n') opts.n = +argv[++i];
  else if (a === '--max') opts.max = +argv[++i];
  else if (a === '--steps') opts.steps = +argv[++i];
  else if (a === '--out') opts.out = argv[++i];
  else if (a === '--price') opts.price = +argv[++i];
  else if (a === '--help' || a === '-h') opts.help = true;
  else positional.push(a);
}
function fail(msg) { process.stderr.write('rf.js: ' + msg + '\n'); process.exit(2); }

// ---------- scenario: merge by id onto the worked example ----------
const clone = x => JSON.parse(JSON.stringify(x));
function mergeById(base, patch, remove) {
  const out = base.filter(x => !(remove || []).includes(x.id)).map(clone);
  (patch || []).forEach(p => {
    if (!p || !p.id) fail('every item in a scenario list needs an "id"');
    const i = out.findIndex(x => x.id === p.id);
    if (i >= 0) out[i] = Object.assign(out[i], p); else out.push(clone(p));
  });
  return out;
}
function parseValue(v) {
  if (v === 'true') return true; if (v === 'false') return false;
  if (v !== '' && !isNaN(+v)) return +v;
  try { return JSON.parse(v); } catch (e) { return v; }
}
function load() {
  let model = clone(D.model), P = clone(D.defaults), sc = null;
  if (opts.country) {
    if (!D.countries[opts.country]) fail('unknown country "' + opts.country + '". Known: ' + Object.keys(D.countries).join(', '));
    const b = D.buildCountry(opts.country); model = b.model; P = b.P;
  }
  if (opts.scenario) {
    try { sc = JSON.parse(fs.readFileSync(opts.scenario, 'utf8')); } catch (e) { fail('cannot read scenario: ' + e.message); }
    // Accept the browser tool's "Copy scenario" export ({P, model}) as well as the patch format.
    if (sc.P && sc.model) { P = Object.assign(P, sc.P); model = sc.model; }
    else {
      const rm = sc.remove || {};
      if (sc.country) model.country = sc.country;
      ['indications', 'effects', 'products', 'regimens'].forEach(k => { if (sc[k] || rm[k]) model[k] = mergeById(model[k], sc[k], rm[k]); });
      if (sc.defaults) P = Object.assign(P, sc.defaults);
    }
  }
  opts.set.forEach(kv => {
    const i = kv.indexOf('='); if (i < 1) fail('--set needs key=value, got ' + kv);
    const k = kv.slice(0, i); if (!(k in P)) fail('unknown setting "' + k + '". Known: ' + Object.keys(P).join(', '));
    P[k] = parseValue(kv.slice(i + 1));
  });
  validate(model);
  return { model, P, custom: !!(opts.scenario || opts.set.length), country: opts.country };
}
function validate(m) {
  const ids = k => new Set(m[k].map(x => x.id));
  const I = ids('indications'), E = ids('effects'), Pr = ids('products');
  m.effects.forEach(e => {
    if (e.type === 'relative' && !E.has(e.ref)) fail(`effect ${e.id} refers to unknown effect ${e.ref}`);
    if (e.type === 'direct' && !(e.hr > 0 && e.lcl > 0 && e.ucl > e.lcl && e.controlMedianMonths > 0)) fail(`effect ${e.id} needs hr, lcl, ucl and controlMedianMonths`);
  });
  m.regimens.forEach(r => {
    if (!I.has(r.indication)) fail(`regimen ${r.id}: unknown indication ${r.indication}`);
    if (!E.has(r.effect)) fail(`regimen ${r.id}: unknown effect ${r.effect}`);
    if (!Pr.has(r.product)) fail(`regimen ${r.id}: unknown product ${r.product}`);
  });
}

// ---------- helpers ----------
const fmtUSD = x => (x < 0 ? '-' : '') + 'US$' + Math.round(Math.abs(x)).toLocaleString('en-US');
const r1 = x => Math.round(x * 10) / 10;
function pricePer100(product) { return Math.min(...product.vials.map(v => v.usd / v.mg)) * 100; }
function table(rows, cols) {
  const w = cols.map(c => Math.max(c.h.length, ...rows.map(r => String(r[c.k]).length)));
  const line = r => cols.map((c, i) => c.right ? String(r[c.k]).padStart(w[i]) : String(r[c.k]).padEnd(w[i])).join('  ');
  return [line(Object.fromEntries(cols.map(c => [c.k, c.h]))), w.map(n => '-'.repeat(n)).join('  '), ...rows.map(line)].join('\n');
}
function caveats(model, P, custom) {
  const out = [];
  out.push(custom ? `Scenario: ${model.country}, changed by the user's inputs. Anything not changed keeps the worked example's value, including its assumptions.` : `Inputs: the bundled ${model.country} case. Incidence, threshold and prices are sourced; eligible fractions and other inputs are the worked example's assumptions, so it demonstrates the method rather than giving a national finding.`);
  const a = [];
  if (!custom) a.push('eligible-patient fractions, treatment durations, the exchange rate and the reduced-dose priors are assumptions');
  const scen = model.products.filter(p => p.kind === 'S'); if (scen.length) a.push('scenario products (not on the market today): ' + scen.map(p => p.name).join(', '));
  if (a.length) out.push('Assumed or scenario inputs: ' + a.join('; ') + '.');
  if (model.effects.some(e => e.type === 'relative')) out.push('Reduced-dose regimens without their own trial borrow the label effect through a judged prior (rho), not trial data.');
  if (P.singleCentreAdjust && model.effects.some(e => e.singleCentre)) out.push('Single-centre trial effects are shrunk (Dechartres et al. 2011); turning this off makes them look much better.');
  out.push('For policy and research analysis only. Not clinical advice and not a recommendation for any individual patient\'s dose.');
  return out;
}

// ---------- commands ----------
function prices(model, P, gains, detail) {
  const indById = Object.fromEntries(model.indications.map(i => [i.id, i]));
  const prodById = Object.fromEntries(model.products.map(p => [p.id, p]));
  return model.regimens.map(r => {
    const prod = prodById[r.product], vbp = RF.valueBasedPrice(r, indById[r.indication], detail[r.id], gains[r.id], P), now = pricePer100(prod);
    return { id: r.id, indication: r.indication, regimen: r.name, product: prod.name, available: prod.available !== false,
      label: !!r.label, healthPerPatient: gains[r.id], costPerPatient: detail[r.id].usd,
      costPerHALY: gains[r.id] > 0 ? detail[r.id].usd / gains[r.id] : null, pricePer100mg: now, valueBasedPricePer100mg: vbp,
      cutNeeded: now > 0 ? Math.max(0, 1 - vbp / now) : 0 };
  });
}

function cmdSummary() {
  const { model, P, custom } = load();
  const R = RF.run(model, P, { n: opts.n || 3000, voi: !opts.noVoi });
  const pr = prices(model, P, R.gains, R.detail);
  const name = id => model.regimens.find(r => r.id === id).name;
  const funded = Object.entries(R.best.patients).map(([id, n]) => ({ id, regimen: name(id), patients: n, spend: n * R.costs[id], health: n * R.gains[id] }));
  const res = {
    country: model.country, settings: { budget: P.budget, threshold: P.threshold, useThreshold: P.useThreshold, decisionYears: P.decisionYears },
    funded, health: R.bestEval.health, spend: R.bestEval.spend,
    labelOnlySameSpendHealth: R.labelSameEval.health, labelDosePenalty: R.bestEval.health - R.labelSameEval.health,
    probabilityWorseThanLabelOnly: R.pWorse,
    evpiUSD: R.evpi == null ? null : R.evpiPopulation * P.threshold,
    evppi: R.groups.map(g => ({ id: g.id, question: g.label, usd: g.usd })),
    prices: pr, caveats: caveats(model, P, custom)
  };
  if (opts.json) return console.log(JSON.stringify(res, null, 2));
  const L = [];
  L.push(`REGIMEN FRONTIER: ${model.country}`);
  L.push(`${P.budget >= 1e12 ? "No budget limit (the spend line shows what the portfolio needs)" : "Budget " + fmtUSD(P.budget) + " a year"}; threshold ${fmtUSD(P.threshold)} per health-adjusted life-year (HALY)${P.useThreshold ? '' : ' (threshold not enforced)'}.`);
  L.push('');
  if (!funded.length) L.push('Funded portfolio: nothing. No regimen buys health at or below the threshold at current prices.');
  else {
    L.push('Funded portfolio:');
    L.push(table(funded.map(f => ({ r: f.regimen, n: Math.round(f.patients), s: fmtUSD(f.spend), h: r1(f.health) })),
      [{ k: 'r', h: 'Regimen' }, { k: 'n', h: 'Patients/yr', right: true }, { k: 's', h: 'Spend/yr', right: true }, { k: 'h', h: 'HALYs/yr', right: true }]));
    L.push(`Total: ${r1(R.bestEval.health)} HALYs a year for ${fmtUSD(R.bestEval.spend)}. The same spend on label-dose regimens only: ${r1(R.labelSameEval.health)} HALYs.`);
    L.push(`Probability the portfolio does worse than label-only at the same budget: ${(R.pWorse * 100).toFixed(0)}%.`);
  }
  L.push('');
  L.push('Value-based price per 100 mg (highest price at which each regimen still buys health at the threshold):');
  L.push(table(pr.filter(p => p.available).map(p => ({ r: p.regimen, i: p.indication, v: fmtUSD(p.valueBasedPricePer100mg), n: fmtUSD(p.pricePer100mg), c: (p.cutNeeded * 100).toFixed(0) + '%' })),
    [{ k: 'r', h: 'Regimen' }, { k: 'i', h: 'Ind.' }, { k: 'v', h: 'Value-based', right: true }, { k: 'n', h: 'Price now', right: true }, { k: 'c', h: 'Cut needed', right: true }]));
  if (R.evpi != null) {
    L.push('');
    L.push(`Value of information over ${P.decisionYears} years: EVPI ${fmtUSD(res.evpiUSD)}. By question (EVPPI):`);
    R.groups.slice(0, 6).forEach(g => L.push(`  ${fmtUSD(g.usd).padStart(12)}  ${g.label}`));
    if (R.groups.some(g => g.usd > res.evpiUSD)) L.push('  (EVPPI and EVPI are Monte Carlo estimates; an EVPPI above the EVPI means the two are about equal.)');
  }
  L.push('');
  res.caveats.forEach(c => L.push('Note: ' + c));
  console.log(L.join('\n'));
}

function cmdPrices() {
  const { model, P, custom } = load();
  const { detail } = RF.costsFor(model, P);
  const g = RF.expectedGains(model, P, opts.n || 3000, 7).mean;
  const pr = prices(model, P, g, detail);
  if (opts.json) return console.log(JSON.stringify({ country: model.country, threshold: P.threshold, prices: pr, caveats: caveats(model, P, custom) }, null, 2));
  console.log(table(pr.map(p => ({ id: p.id, r: p.regimen, h: p.healthPerPatient.toFixed(3), c: fmtUSD(p.costPerPatient), v: fmtUSD(p.valueBasedPricePer100mg), n: fmtUSD(p.pricePer100mg), a: p.available ? '' : 'scenario' })),
    [{ k: 'id', h: 'Id' }, { k: 'r', h: 'Regimen' }, { k: 'h', h: 'HALY/pt', right: true }, { k: 'c', h: 'Cost/pt', right: true }, { k: 'v', h: 'VBP/100mg', right: true }, { k: 'n', h: 'Now/100mg', right: true }, { k: 'a', h: '' }]));
  caveats(model, P, custom).forEach(c => console.log('Note: ' + c));
}

function cmdSensitivity() {
  const id = positional[0];
  const { model, P, custom } = load();
  if (!id || !model.regimens.some(r => r.id === id)) fail('give a regimen id, one of: ' + model.regimens.map(r => r.id).join(', '));
  const S = RF.sensitivity(model, P, id, opts.n || 600);
  if (opts.json) return console.log(JSON.stringify({ regimen: id, basePer100mg: S.base, rows: S.rows, caveats: caveats(model, P, custom) }, null, 2));
  console.log(`One-way sensitivity of the value-based price per 100 mg: ${model.regimens.find(r => r.id === id).name}. Base ${fmtUSD(S.base)}.`);
  console.log(table(S.rows.map(r => ({ l: r.label, a: fmtUSD(r.low), b: fmtUSD(r.high) })), [{ k: 'l', h: 'Input' }, { k: 'a', h: 'Low case', right: true }, { k: 'b', h: 'High case', right: true }]));
  caveats(model, P, custom).forEach(c => console.log('Note: ' + c));
}

function cmdBudget() {
  const { model, P } = load();
  const { c } = RF.costsFor(model, P);
  const g = RF.expectedGains(model, P, opts.n || 3000, 7).mean;
  const pts = RF.budgetCurve(model, P, g, c, opts.max || P.budget * 3, opts.steps || 10);
  if (opts.json) return console.log(JSON.stringify(pts, null, 2));
  console.log(table(pts.map(p => ({ b: fmtUSD(p.budget), a: r1(p.all), l: r1(p.label) })), [{ k: 'b', h: 'Budget/yr', right: true }, { k: 'a', h: 'HALYs, any regimen', right: true }, { k: 'l', h: 'HALYs, label only', right: true }]));
}

function cmdInputs() {
  const { model, P } = load();
  const res = { country: model.country, indications: model.indications, effects: model.effects, products: model.products, regimens: model.regimens, settings: P, sources: D.SOURCES };
  if (opts.json) return console.log(JSON.stringify(res, null, 2));
  console.log(`Inputs: ${model.country}. Tags: V verified from a cited source, D derived, A assumption, S scenario.\n`);
  console.log('Indications (eligible patients per year):'); model.indications.forEach(i => console.log(`  ${i.id}: ${i.name}, N=${i.N}. ${i.prov || ''}`));
  console.log('\nEffects:'); model.effects.forEach(e => console.log(`  ${e.id}: ${e.name}. ` + (e.type === 'direct' ? `HR ${e.hr} (${e.lcl}-${e.ucl}), control median ${e.controlMedianMonths} mo${e.singleCentre ? ', single centre' : ''}` : `borrows ${e.ref} via rho prior class ${e.evidenceClass}`) + `. ${e.evidence || ''}${e.src && D.SOURCES[e.src] ? ' [' + D.SOURCES[e.src].t + ']' : ''}`));
  console.log('\nProducts:'); model.products.forEach(p => console.log(`  ${p.id}: ${p.name}, ${fmtUSD(pricePer100(p))} per 100 mg${p.available === false ? ' (not available; scenario)' : ''}. ${p.prov || ''}`));
  console.log('\nRegimens:'); model.regimens.forEach(r => console.log(`  ${r.id}: ${r.name} [${r.indication}, ${r.product}${r.label ? ', label' : ''}], ${r.durationMonths} months`));
  console.log('\nSettings: ' + Object.entries(P).filter(([k]) => k !== 'rhoPriors').map(([k, v]) => `${k}=${v}`).join(', '));
  console.log('Reduced-dose priors (rho): ' + Object.entries(P.rhoPriors).map(([k, v]) => `${k} ${v.mean}±${v.sd} (${v.label})`).join('; '));
}

function cmdTemplate() {
  const t = {
    country: 'My country (draft scenario)',
    defaults: { budget: 3000000, threshold: 3815, adminPerCycle: 25 },
    indications: [{ id: 'nsclc', N: 250, prov: 'Replace with local eligible patients per year and its source.' }],
    products: [{ id: 'pembro_orig', kind: 'V', vials: [{ mg: 100, usd: 2460 }], prov: 'Local tender price per vial, with source and date.' },
      { id: 'pembro_bios', available: true, kind: 'V', vials: [{ mg: 100, usd: 600 }], prov: 'Only if a biosimilar is actually registered locally.' }],
    effects: [],
    regimens: [],
    remove: { indications: [], effects: [], products: [], regimens: [] },
    _help: 'Items are matched by id onto the bundled worked example: a matching id changes only the fields you give, a new id adds an item, and ids under "remove" are dropped. Run `node rf.js inputs --json` to see every id and field.'
  };
  const s = JSON.stringify(t, null, 2);
  if (opts.out) { fs.writeFileSync(opts.out, s + '\n'); console.log('Wrote ' + opts.out); } else console.log(s);
}

function cmdWorld() {
  const id = positional[0] || 'hn_low_o';
  const model = clone(D.model), P = clone(D.defaults);
  opts.set.forEach(kv => { const i = kv.indexOf('='); const k = kv.slice(0, i); if (!(k in P)) fail('unknown setting "' + k + '"'); P[k] = parseValue(kv.slice(i + 1)); });
  const r = model.regimens.find(x => x.id === id); if (!r) fail('unknown regimen ' + id + '. Known: ' + model.regimens.map(x => x.id).join(', '));
  const { detail } = RF.costsFor(model, P), g = RF.expectedGains(model, P, 3000, 7).mean;
  const V = G.valueBasedPrices([r], g, detail, G.byIso.LKA.gdp2019), lo = G.valueBasedPrices([r], g, detail, G.byIso.LKA.gdp2019, { threshold: 'lo' }), hi = G.valueBasedPrices([r], g, detail, G.byIso.LKA.gdp2019, { threshold: 'hi' });
  const countries = V.map((c, i) => ({ iso3: c.iso3, country: c.country, income: c.income, thresholdUSD2025: c.threshold, valueBasedPricePer100mg: c.vbp[id], low: lo[i].vbp[id], high: hi[i].vbp[id] })).sort((a, b) => b.valueBasedPricePer100mg - a.valueBasedPricePer100mg);
  const price = opts.price;
  const caveats = ['Thresholds: Pichon-Riviere et al., Lancet Glob Health 2023 (per QALY, 2019 US$ inflated to 2025 with US CPI-U); income groups: World Bank.', 'Clinical inputs from the reference case for every country; infusion cost scaled by GDP per capita and test costs held at reference values (assumptions).', 'Reduced doses are off-label. For policy and research analysis only; not clinical advice.'];
  if (opts.json) return console.log(JSON.stringify({ regimen: r.name, id, price: price || null, countries, publicPrices: G.prices, caveats }, null, 2));
  console.log(`VALUE-BASED PRICE PER 100 MG IN 174 COUNTRIES: ${r.name} (${r.indication})\n`);
  if (price) console.log(`At US$${price} per 100 mg it is worth its price in ${countries.filter(c => c.valueBasedPricePer100mg >= price).length} of 174 countries.\n`);
  console.log(table(countries.map(c => ({ c: c.country, i: c.income, t: fmtUSD(c.thresholdUSD2025), v: fmtUSD(c.valueBasedPricePer100mg), r: fmtUSD(c.low) + ' to ' + fmtUSD(c.high) })),
    [{ k: 'c', h: 'Country' }, { k: 'i', h: 'Income' }, { k: 't', h: 'Threshold', right: true }, { k: 'v', h: 'Value/100 mg', right: true }, { k: 'r', h: 'Threshold range', right: true }]));
  console.log('\n' + caveats.join('\n'));
}

if (opts.help) { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(0); }
({ summary: cmdSummary, prices: cmdPrices, sensitivity: cmdSensitivity, budget: cmdBudget, inputs: cmdInputs, template: cmdTemplate, world: cmdWorld }[cmd] || (() => fail('unknown command ' + cmd)))();
