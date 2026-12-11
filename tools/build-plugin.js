// Builds the directory plugin (plugin/regimen-frontier): text and images only, no code.
// Every number in its reference tables is computed here by the tested engine (app/engine.js) on the
// bundled worked example (app/data.js), so Claude reports computed results instead of estimating them.
const fs = require('fs'), path = require('path');
const RF = require('../app/engine.js'), D = require('../app/data.js');
const root = path.join(__dirname, '..'), out = path.join(root, 'plugin', 'regimen-frontier');
const skill = path.join(out, 'skills', 'regimen-frontier'), refs = path.join(skill, 'references');
fs.mkdirSync(refs, { recursive: true }); fs.mkdirSync(path.join(out, '.claude-plugin'), { recursive: true });
const pkg = require('../package.json');
const clone = x => JSON.parse(JSON.stringify(x));
const usd = x => (x < 0 ? '−' : '') + 'US$' + Math.round(Math.abs(x)).toLocaleString('en-US');
const r1 = x => (Math.round(x * 10) / 10).toFixed(1);
const per100 = p => Math.min(...p.vials.map(v => v.usd / v.mg)) * 100;
const md = (head, rows) => ['| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|', ...rows.map(r => '| ' + r.join(' | ') + ' |')].join('\n');
const M = D.model, P0 = D.defaults;
const regName = id => M.regimens.find(r => r.id === id).name;
const indName = id => M.indications.find(i => i.id === id).name;
const prodById = Object.fromEntries(M.products.map(p => [p.id, p]));
const GDP = D.countries.LK.gdp;

function block(title, P, opt, Mm) {
  const M = Mm || D.model, regName = id => M.regimens.find(r => r.id === id).name, indName = id => M.indications.find(i => i.id === id).name, prodById = Object.fromEntries(M.products.map(p => [p.id, p]));
  const R = RF.run(M, P, Object.assign({ n: 3000, seed: 7 }, opt || {}));
  const L = [`### ${title}`, ''];
  const funded = Object.entries(R.best.patients);
  if (!funded.length) L.push('**Funded portfolio:** nothing. No regimen buys health at or below the threshold at current prices.');
  else {
    L.push('**Funded portfolio**', '', md(['Regimen', 'Indication', 'Patients/yr', 'Spend/yr', 'HALYs/yr'],
      funded.map(([id, n]) => [regName(id), indName(M.regimens.find(r => r.id === id).indication), Math.round(n), usd(n * R.costs[id]), r1(n * R.gains[id])])));
    L.push('', `Total ${r1(R.bestEval.health)} HALYs a year for ${usd(R.bestEval.spend)}. The same spend on label-dose regimens only: ${r1(R.labelSameEval.health)} HALYs (label-dose penalty ${r1(R.bestEval.health - R.labelSameEval.health)} HALYs a year). Probability the portfolio does worse than label-only: ${(R.pWorse * 100).toFixed(0)}%.`);
  }
  const ind = Object.fromEntries(M.indications.map(i => [i.id, i]));
  L.push('', '**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)', '',
    md(['Id', 'Regimen', 'Indication', 'HALYs/patient', 'Cost/patient now', 'Value-based price', 'Price now', 'Cut needed'],
      M.regimens.filter(r => prodById[r.product].available !== false).map(r => {
        const v = RF.valueBasedPrice(r, ind[r.indication], R.detail[r.id], R.gains[r.id], P), now = per100(prodById[r.product]);
        return [r.id, r.name, r.indication, R.gains[r.id].toFixed(3), usd(R.costs[r.id]), usd(v), usd(now), (Math.max(0, 1 - v / now) * 100).toFixed(0) + '%'];
      })));
  if (R.evpi != null) {
    L.push('', `**Value of information over ${P.decisionYears} years:** EVPI ${usd(R.evpiPopulation * P.threshold)}. EVPPI by question:`, '',
      md(['Question', 'EVPPI'], R.groups.filter(g => g.usd >= 1).map(g => [g.label, usd(g.usd)])));
    L.push('', 'Questions not listed have an EVPPI below US$1. EVPI and EVPPI are Monte Carlo estimates (3,000 samples); an EVPPI slightly above the EVPI means the two are about equal.');
  }
  return L.join('\n');
}

const s = [];
s.push(`# Detailed case: ${M.country}`, '', 'This is one detailed country case. For other countries see `countries.md`; for a price-free summary of each regimen that works anywhere, see `economics.md`.', '',
  `Computed by the tested Regimen Frontier engine, version ${pkg.version} (github.com/tilanka95/regimen-frontier, files app/engine.js and app/data.js), by tools/build-plugin.js. Do not change these numbers by hand; for other countries see countries.md and economics.md, or the browser tool.`, '',
  `Defaults: budget ${usd(P0.budget)} a year of new money; horizon ${P0.horizon} years; discount ${P0.discount * 100}%; utility ${P0.utility}; ${P0.attenuation * 100}% of the trial log hazard ratio kept in routine care; weight ${P0.weightKg} kg; ${usd(P0.adminPerCycle)} per infusion; vial sharing on; single-centre shrinkage on; survival-tail calibration on (landmarks of 3+ years); decision horizon ${P0.decisionYears} years. HALY = discounted health-adjusted life-year. The pembrolizumab biosimilar is a scenario product and is excluded unless a case says otherwise.`, '');
s.push('## Main cases by threshold', '');
[1, 2, 3].forEach(k => s.push(block(`Threshold ${usd(GDP * k)} per HALY (${k}× GDP per capita, World Bank 2025)`, Object.assign(clone(P0), { threshold: GDP * k })), ''));
s.push('## Variations at 3× GDP per capita', '');
s.push(block('Single-centre shrinkage switched off (takes the Patil et al. trial at face value)', Object.assign(clone(P0), { threshold: GDP * 3, singleCentreAdjust: false }), { voi: false }), '');
const Mb = clone(M); Mb.products.find(p => p.id === 'pembro_bios').available = true;
s.push(block('Pembrolizumab biosimilar available at US$500 per 100 mg (scenario)', Object.assign(clone(P0), { threshold: GDP * 3 }), { voi: false }, Mb), '');
s.push('## One-way sensitivity of the value-based price per 100 mg (1× GDP per capita)', '');
['hn_low_b', 'l2_low_b', 'nsclc_75_o', 'nsclc_50_o', 'nsclc_L_o', 'cervix_L_o'].forEach(id => {
  const S = RF.sensitivity(M, clone(P0), id, 600);
  s.push(`### ${regName(id)} (${id}): base ${usd(S.base)}`, '', md(['Input changed', 'Low case', 'High case'], S.rows.map(r => [r.label, usd(r.low), usd(r.high)])), '');
});
s.push('## Health bought at each budget (3× GDP per capita threshold)', '');
{ const P = Object.assign(clone(P0), { threshold: GDP * 3 }); const { c } = RF.costsFor(M, P); const g = RF.expectedGains(M, P, 3000, 7).mean;
  s.push(md(['Budget per year', 'HALYs, any regimen', 'HALYs, label doses only'], RF.budgetCurve(M, P, g, c, 9000000, 9).map(p => [usd(p.budget), r1(p.all), r1(p.label)])), ''); }
fs.writeFileSync(path.join(refs, 'results.md'), s.join('\n'));

// inputs with provenance
const I = [`# Inputs for the detailed case (${M.country}); other countries change only what countries.md lists`, '', 'Tags: V verified from a cited source, D derived from verified numbers by a stated rule, A assumption to be replaced with local data, S scenario (not today\'s fact).', '',
  '## Indications (eligible, treatable patients per year)', '', md(['Id', 'Indication', 'Patients/yr', 'Test cost per treated', 'Provenance'], M.indications.map(i => [i.id, i.name, i.N, usd(i.testCostPerTreated), i.prov || ''])), '',
  '## Clinical effects', '', md(['Id', 'Effect', 'Evidence', 'Source'], M.effects.map(e => [e.id, e.name,
    (e.type === 'direct' ? `HR ${e.hr} (${e.lcl}–${e.ucl}${e.ciLevel ? ', ' + (e.ciLevel * 100).toFixed(2) + '% CI' : ''}); control median ${e.controlMedianMonths} months${e.singleCentre ? '; single centre' : ''}${e.landmark ? `; OS at ${e.landmark.years} y ${e.landmark.control} vs ${e.landmark.treated}` : ''}. ` : `Borrows ${e.ref} with evidence class ${e.evidenceClass} prior. `) + (e.evidence || ''),
    e.src && D.SOURCES[e.src] ? `[${D.SOURCES[e.src].t}](${D.SOURCES[e.src].u})` : ''])), '',
  '## Products and prices', '', md(['Id', 'Product', 'Price per 100 mg', 'Tag', 'Provenance'], M.products.map(p => [p.id, p.name, usd(per100(p)), p.kind, p.prov || ''])), '',
  '## Regimens', '', md(['Id', 'Regimen', 'Indication', 'Product', 'Label', 'Dose', 'Cycle', 'Mean duration'], M.regimens.map(r => [r.id, r.name, r.indication, r.product, r.label ? 'yes' : 'no', r.mg ? r.mg + ' mg' : r.mgPerKg + ' mg/kg', r.cycleWeeks + ' weeks', r.durationMonths + ' months'])), '',
  '## Reduced-dose priors (ρ, share of the label log hazard ratio retained; assumptions)', '', md(['Class', 'Meaning', 'Mean', 'SD'], Object.entries(P0.rhoPriors).map(([k, v]) => [k, v.label, v.mean, v.sd])), '',
  `Exchange rate: ₹${D.INR_PER_USD} per US$ (V, 2025 average). Threshold default: ${usd(GDP)} per HALY, 1× Sri Lanka GDP per capita 2025 (V, World Bank).`, '',
  '## Sources', '', ...Object.values(D.SOURCES).map(x => `- [${x.t}](${x.u})`), ''];
fs.writeFileSync(path.join(refs, 'inputs.md'), I.join('\n'));
fs.copyFileSync(path.join(root, 'docs', 'METHODS.md'), path.join(refs, 'methods.md'));
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
fs.copyFileSync(path.join(root, '.claude-plugin', 'icon.png'), path.join(out, '.claude-plugin', 'icon.png'));
// ---------- economics.md: price-free regimen economics, usable for any country ----------
{
  const P = clone(P0), { detail } = RF.costsFor(M, P), g = RF.expectedGains(M, P, 3000, 7).mean;
  const ind = Object.fromEntries(M.indications.map(i => [i.id, i]));
  const K = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
  const regs = M.regimens.filter(r => !/bios/.test(r.product) || r.product === 'nivo_bios');
  const E = ['# Regimen economics (price-free, any country)', '',
    `Computed by the tested Regimen Frontier engine, version ${pkg.version}, by tools/build-plugin.js. Do not change these numbers by hand.`, '',
    'Health gain per patient does not depend on drug price, threshold or budget, so these numbers let anyone compute a value-based price or a cost per HALY for their own country without rerunning the engine. Health gains use the worked example\'s clinical inputs (survival, hazard ratios, reduced-dose priors, single-centre shrinkage, 85% of the trial effect kept in routine care, utility 0.75, 10-year horizon, 3% discount). mg opened per patient assumes a 60 kg patient for weight-based doses and vial sharing.', '',
    '## Formulas', '',
    '- Value-based price per 100 mg = (threshold × HALYs per patient − infusions × cost per infusion − test cost per treated patient) ÷ mg opened per patient × 100. A result of US$0 means infusion and test costs alone exceed the regimen\'s value at that threshold.',
    '- Cost per HALY = (price per 100 mg × mg opened ÷ 100 + infusions × cost per infusion + test cost per treated patient) ÷ HALYs per patient.',
    '- Both are exact for the engine\'s expected values; the engine itself adds the portfolio, budget and value of information.', '',
    '## Per-patient quantities', '',
    md(['Id', 'Regimen', 'Indication', 'HALYs/patient', 'Infusions', 'mg opened', 'Test cost per treated (worked example)'],
      regs.map(r => [r.id, r.name, r.indication, g[r.id].toFixed(3), r1(detail[r.id].cycles), Math.round(detail[r.id].cycles * detail[r.id].mgBoughtPerCycle).toLocaleString('en-US'), usd(ind[r.indication].testCostPerTreated)])), '',
    `## Value-based price per 100 mg by threshold (US$ per HALY), with infusion at ${usd(P.adminPerCycle)} and the worked example's test costs`, '',
    'Rescale for your own infusion and test costs with the formula above.', '',
    md(['Id', ...K.map(k => usd(k))], regs.map(r => [r.id, ...K.map(k => usd(RF.valueBasedPrice(r, ind[r.indication], detail[r.id], g[r.id], Object.assign(clone(P), { threshold: k }))))])), ''];
  fs.writeFileSync(path.join(refs, 'economics.md'), E.join('\n'));
}

// ---------- countries.md: engine-run country cards built only from sourced, dated inputs ----------
{
  const C = ['# Country cards', '',
    `Computed by the tested Regimen Frontier engine, version ${pkg.version}, by tools/build-plugin.js. Do not change these numbers by hand.`, '',
    'A country is included only where public drug prices and incidence could be sourced and dated. Each card changes three things from the worked example: incidence (GLOBOCAN 2024), threshold, and drug prices. Everything else, including the share of patients eligible, infusion and test costs, and the second-line population (scaled by all-cancer incidence), keeps the worked example\'s assumptions, tagged A. Budget is left open, so each card reports the spend the funded portfolio would need. Value of information is not run here.', '',
    'Countries left out so far, and why: no public, dated price for pembrolizumab or nivolumab was found in this pass. To add one, build a scenario file with local prices, eligible patients, infusion cost and threshold, and load it in the interactive tool or the command-line runner.', ''];
  for (const id of Object.keys(D.countries)) {
    const { model: Mc, P, card } = D.buildCountry(id);
    const per = Object.fromEntries(Mc.products.map(p => [p.id, p]));
    C.push(`## ${card.name} (${card.income})`, '', `GDP per capita 2025: ${usd(card.gdp)} (World Bank). Prices: ${card.priceNote}`, '',
      md(['Indication', 'Eligible patients/yr', 'Source'], Mc.indications.map(i => [i.name, i.N.toLocaleString('en-US'), i.prov || ''])), '',
      md(['Product', 'Price per 100 mg', 'Tag', 'Provenance'], Mc.products.filter(p => p.available !== false).map(p => [p.name, usd(per100(p)), p.kind, p.prov || ''])), '');
    card.thresholds.forEach(t => C.push(block(`${card.name}: ${t.label} (${usd(t.usd)} per HALY)`, Object.assign(clone(P), { threshold: t.usd }), { voi: false }, Mc).replace(/^### /, '### '), ''));
  }
  fs.writeFileSync(path.join(refs, 'countries.md'), C.join('\n'));
}
// ---------- global.md: value-based prices for 174 countries, and price against value where prices are public ----------
{
  const G = require('../app/global.js');
  const P = clone(P0), { detail } = RF.costsFor(M, P);
  const gRef = RF.expectedGains(M, P, 3000, 7).mean;
  const gTrial = RF.expectedGains(M, Object.assign(clone(P), { attenuation: 1, horizon: 20 }), 3000, 7).mean;
  const regs = M.regimens.filter(r => r.product !== 'pembro_bios' && r.product !== 'nivo_bios');
  const mol = r => r.product.startsWith('pembro') ? 'pembro' : 'nivo';
  const refGdp = G.byIso.LKA.gdp2019;
  const V = G.valueBasedPrices(regs, gRef, detail, refGdp), Vlo = G.valueBasedPrices(regs, gRef, detail, refGdp, { threshold: 'lo' }), Vhi = G.valueBasedPrices(regs, gRef, detail, refGdp, { threshold: 'hi' });
  const VT = G.valueBasedPrices(regs, gTrial, detail, refGdp);
  const q = (a, f) => { a = a.slice().sort((x, y) => x - y); const i = (a.length - 1) * f, lo = Math.floor(i); return a[lo] + (a[Math.min(lo + 1, a.length - 1)] - a[lo]) * (i - lo); };
  const grp = ['L', 'LM', 'UM', 'H'];
  const lowest = m => G.prices.filter(p => p.molecule === m).reduce((a, b) => a.usd <= b.usd ? a : b);
  const lowP = lowest('pembro'), lowN = lowest('nivo'), cname = iso => G.byIso[iso].country;
  const ceAt = (VV, id, price) => VV.filter(c => c.vbp[id] >= price).length;
  const S = ['# Global value-based prices: 174 countries', '',
    `Computed by the tested Regimen Frontier engine, version ${pkg.version}, by tools/build-plugin.js, with app/global.js. Do not change these numbers by hand.`, '',
    '## What this is', '',
    'For every regimen, the highest price per 100 mg at which it is cost-effective in each of 174 countries. Each country is judged at its own empirically estimated cost-effectiveness threshold: the health opportunity cost of spending in that health system, from Pichon-Riviere et al., Lancet Global Health 2023 (Supplementary Table 3, per QALY, median with 25th–75th percentile range), converted from 2019 to 2025 US$ with US CPI-U (factor ' + G.INFLATE.toFixed(3) + '). Income groups are the World Bank\'s. Where a public price could be sourced, the price is set against the value.', '',
    'Read these value-based prices as a fair, differential price schedule: what each health system could pay per 100 mg without displacing more health than the regimen buys.', '',
    '**Inputs held from the reference case (A):** clinical effects, durations and reduced-dose priors from the worked example; a 60 kg patient; vial sharing; test cost per treated patient at reference values; infusion cost of US$25 in Sri Lanka scaled by GDP per capita. The "trial-faithful" column keeps the full trial effect (no 15% attenuation) over 20 years instead of 10.', ''];
  // key findings
  const n = V.length, hasP = [...new Set(G.prices.map(p => p.iso3))];
  const F = [];
  F.push(`At the lowest public pembrolizumab price found (${lowP.product}, ${cname(lowP.iso3)}, ${usd(lowP.usd)} per 100 mg), label-dose pembrolizumab for first-line PD-L1-high lung cancer is cost-effective in ${ceAt(V, 'nsclc_L_o', lowP.usd)} of ${n} countries (trial-faithful: ${ceAt(VT, 'nsclc_L_o', lowP.usd)}); 100 mg every 3 weeks in ${ceAt(V, 'nsclc_50_o', lowP.usd)} (trial-faithful: ${ceAt(VT, 'nsclc_50_o', lowP.usd)}).`);
  F.push(`At the lowest public nivolumab price found (${lowN.product}, ${cname(lowN.iso3)}, ${usd(lowN.usd)} per 100 mg), label-dose nivolumab in recurrent or metastatic head and neck cancer is cost-effective in ${ceAt(V, 'hn_L_o', lowN.usd)} countries; low-dose nivolumab (20 mg every 3 weeks) with metronomic chemotherapy in ${ceAt(V, 'hn_low_o', lowN.usd)}. The regimen, not the drug, decides where it is worth buying.`);
  F.push(`Median value-based price for label-dose pembrolizumab in first-line lung cancer: ${grp.map(k => `${G.INCOME[k].toLowerCase()} ${usd(q(V.filter(c => c.income === k).map(c => c.vbp.nsclc_L_o), 0.5))}`).join(', ')} per 100 mg. Public prices found range from ${usd(Math.min(...G.prices.filter(p => p.molecule === 'pembro').map(p => p.usd)))} to ${usd(Math.max(...G.prices.filter(p => p.molecule === 'pembro').map(p => p.usd)))}, a much narrower spread than value.`);
  F.push(`In every country with a sourced public price, label-dose pembrolizumab in first-line lung cancer is priced above its value-based price at the Pichon-Riviere threshold: from ${(() => { const r = G.prices.filter(p => p.molecule === 'pembro').map(p => p.usd / V.find(c => c.iso3 === p.iso3).vbp.nsclc_L_o); return (Math.min(...r)).toFixed(1) + '× to ' + (Math.max(...r) > 1e3 ? 'more than 100×' : Math.max(...r).toFixed(0) + '×'); })()} its value.`);
  F.push(`In low-income countries the median value-based price is US$0 for every regimen: at thresholds of about ${usd(q(V.filter(c => c.income === "L").map(c => c.threshold), 0.5))} per QALY, infusion and testing alone cost more than the health they buy. Drug price cuts alone cannot fix that: the cost of delivering treatment is the binding constraint.`);
  S.push("## Key findings", "", ...F.map(f => '- ' + f), '');
  // income group table
  const key = ['nsclc_L_o', 'nsclc_75_o', 'nsclc_50_o', 'cervix_L_o', 'cervix_50_o', 'crc_L_o', 'hn_L_o', 'hn_low_o', 'l2_low_o'];
  S.push('## Value-based price per 100 mg by income group', '', 'Median across countries in the group (25th–75th percentile across countries), at each country\'s central threshold; last column uses trial-faithful health gains.', '');
  S.push(md(['Regimen', 'Molecule', ...grp.map(k => G.INCOME[k] + ` (n=${V.filter(c => c.income === k).length})`), 'High income, trial-faithful'], key.map(id => {
    const r = regs.find(x => x.id === id);
    return [`${r.name} (${r.indication})`, mol(r) === 'pembro' ? 'pembrolizumab' : 'nivolumab', ...grp.map(k => { const a = V.filter(c => c.income === k).map(c => c.vbp[id]); return `${usd(q(a, 0.5))} (${usd(q(a, 0.25))}–${usd(q(a, 0.75))})`; }), usd(q(VT.filter(c => c.income === 'H').map(c => c.vbp[id]), 0.5))];
  })), '', `Median threshold per QALY (2025 US$): ${grp.map(k => `${G.INCOME[k].toLowerCase()} ${usd(q(V.filter(c => c.income === k).map(c => c.threshold), 0.5))}`).join('; ')}.`, '');
  // price vs value
  S.push('## Price against value where public prices exist', '', 'Ratio = public price ÷ value-based price at the country\'s central threshold (range across the 25th–75th percentile threshold). Above 1 means the price exceeds what the regimen is worth there.', '');
  const rows = [];
  G.prices.forEach(p => {
    const c = V.find(x => x.iso3 === p.iso3), lo = Vlo.find(x => x.iso3 === p.iso3), hi = Vhi.find(x => x.iso3 === p.iso3);
    regs.filter(r => mol(r) === p.molecule && r.product.endsWith('_orig')).forEach(r => {
      const rat = v => v > 0 ? p.usd / v : Infinity, f = x => x === Infinity ? 'no positive value' : x >= 100 ? '>100×' : x.toFixed(1) + '×';
      rows.push([c.country, G.INCOME[c.income], p.product, usd(p.usd) + ' (' + p.tag + ')', r.name + ' (' + r.indication + ')', usd(c.vbp[r.id]), f(rat(c.vbp[r.id])), `${f(rat(hi.vbp[r.id]))} to ${f(rat(lo.vbp[r.id]))}`]);
    });
  });
  S.push(md(['Country', 'Income group', 'Product', 'Price per 100 mg', 'Regimen', 'Value-based price', 'Price ÷ value', 'Range'], rows), '');
  S.push('Price bases and sources:', '', ...G.prices.map(p => `- ${cname(p.iso3)}, ${p.product}: ${p.basis}. ${G.SOURCES[p.src] ? `[${G.SOURCES[p.src].t}](${G.SOURCES[p.src].u})` : ''}`), '');
  S.push('National thresholds, where published: ' + Object.entries(G.official).map(([iso, o]) => `${cname(iso)}, ${o.label} = ${o.usd.map(usd).join('–')}`).join('; ') + `. The Pichon-Riviere estimates for these countries are ${usd(G.byIso.GBR.usd)} (United Kingdom) and ${usd(G.byIso.BRA.usd)} (Brazil).`, '');
  // benchmark
  { const k = G.official.BRA.usd[0], c = G.byIso.BRA, s = c.gdp2019 / refGdp, d = detail.nsclc_L_o, mg = d.cycles * d.mgBoughtPerCycle, nd = d.admin * s + (d.usd - d.drug - d.admin);
    const v1 = (k * gRef.nsclc_L_o - nd) / mg * 100, v2 = (k * gTrial.nsclc_L_o - nd) / mg * 100;
    S.push('## Benchmark against a national HTA', '', `Conitec (Brazil, 2026) found that first-line pembrolizumab in PD-L1-high lung cancer reaches its R$120,000 per QALY reference only with a price cut of 18–24% from R$7,560, i.e. at R$5,772–6,206 (${usd(5772.49 * G.FX.BRL)}–${usd(6205.55 * G.FX.BRL)}) per 100 mg. At the same threshold (${usd(k)}), Regimen Frontier gives ${usd(v1)} with its default, conservative settings and ${usd(v2)} trial-faithful. The national model sits between the two, which suggests the defaults understate value in settings that model lifetime benefit; use the trial-faithful column as the upper bound.`, ''); }
  // full table
  const cols = ['nsclc_L_o', 'nsclc_50_o', 'cervix_L_o', 'hn_L_o', 'hn_low_o', 'l2_low_o'];
  S.push('## All 174 countries', '', 'Value-based price per 100 mg at each country\'s central threshold; label-dose lung shows the range across the 25th–75th percentile threshold.', '');
  S.push(md(['Country', 'ISO3', 'Income', 'Threshold per QALY (2025 US$)', 'Pembro 200 mg q3w, lung', 'Pembro 100 mg q3w, lung', 'Pembro + chemo, cervix', 'Nivo 3 mg/kg, head & neck', 'Nivo 20 mg + metronomic, head & neck', 'Nivo 20 mg q2w, 2nd line'],
    V.slice().sort((a, b) => a.country.localeCompare(b.country)).map(c => { const lo = Vlo.find(x => x.iso3 === c.iso3), hi = Vhi.find(x => x.iso3 === c.iso3);
      return [c.country, c.iso3, c.income, `${usd(c.threshold)} (${usd(G.byIso[c.iso3].lo)}–${usd(G.byIso[c.iso3].hi)})`, `${usd(c.vbp.nsclc_L_o)} (${usd(lo.vbp.nsclc_L_o)}–${usd(hi.vbp.nsclc_L_o)})`, ...cols.slice(1).map(id => usd(c.vbp[id]))]; })), '');
  S.push('## Limits', '', '- Clinical inputs come from the reference case for every country; survival, case mix and treatment duration differ between health systems.', '- Thresholds are model-based estimates with wide ranges; for countries with an official threshold, report both.', '- Public prices are list, ceiling or private-market prices. Confidential discounts (as in the UK, Australia and Canada) and tender prices are usually lower, so price ÷ value overstates the gap there.', '- Reduced doses are off-label. Regimens without their own trial rest on judged priors; low-dose nivolumab with metronomic chemotherapy rests on a single-centre trial (shrunk).', '- Not clinical advice.', '');
  S.push('## Sources', '', ...['pichon', 'wbincome', 'cpi', 'fx'].map(k => `- [${G.SOURCES[k].t}](${G.SOURCES[k].u})`), '');
  fs.writeFileSync(path.join(refs, 'global.md'), S.join('\n'));
}

console.log('plugin built at plugin/regimen-frontier');

