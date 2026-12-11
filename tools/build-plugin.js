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
const GDP = 3815;

function block(title, P, opt) {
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
s.push(`# Worked example results: ${M.country}`, '',
  `Computed by the tested Regimen Frontier engine, version ${pkg.version} (github.com/tilanka95/regimen-frontier, files app/engine.js and app/data.js), by tools/build-plugin.js. Do not change these numbers by hand; if a user's question needs a case that is not here, say so and point them to the browser tool or the repository.`, '',
  `Defaults: budget ${usd(P0.budget)} a year of new money; horizon ${P0.horizon} years; discount ${P0.discount * 100}%; utility ${P0.utility}; ${P0.attenuation * 100}% of the trial log hazard ratio kept in routine care; weight ${P0.weightKg} kg; ${usd(P0.adminPerCycle)} per infusion; vial sharing on; single-centre shrinkage on; survival-tail calibration on (landmarks of 3+ years); decision horizon ${P0.decisionYears} years. HALY = discounted health-adjusted life-year. The pembrolizumab biosimilar is a scenario product and is excluded unless a case says otherwise.`, '');
s.push('## Main cases by threshold', '');
[[1, 'US$3,815 per HALY (1× GDP per capita)'], [2, 'US$7,630 per HALY (2× GDP per capita)'], [3, 'US$11,445 per HALY (3× GDP per capita)']].forEach(([k, t]) => s.push(block(`Threshold ${t}`, Object.assign(clone(P0), { threshold: GDP * k })), ''));
s.push('## Variations at 3× GDP per capita', '');
s.push(block('Single-centre shrinkage switched off (takes the Patil et al. trial at face value)', Object.assign(clone(P0), { threshold: GDP * 3, singleCentreAdjust: false }), { voi: false }), '');
const Mb = clone(M); Mb.products.find(p => p.id === 'pembro_bios').available = true;
{ const keep = M; Object.assign(M, Mb); s.push(block('Pembrolizumab biosimilar available at US$500 per 100 mg (scenario)', Object.assign(clone(P0), { threshold: GDP * 3 }), { voi: false }), ''); Object.assign(M, clone(D.model)); }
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
const I = [`# Worked example inputs: ${M.country}`, '', 'Tags: V verified from a cited source, D derived from verified numbers by a stated rule, A assumption to be replaced with local data, S scenario (not today\'s fact).', '',
  '## Indications (eligible, treatable patients per year)', '', md(['Id', 'Indication', 'Patients/yr', 'Test cost per treated', 'Provenance'], M.indications.map(i => [i.id, i.name, i.N, usd(i.testCostPerTreated), i.prov || ''])), '',
  '## Clinical effects', '', md(['Id', 'Effect', 'Evidence', 'Source'], M.effects.map(e => [e.id, e.name,
    (e.type === 'direct' ? `HR ${e.hr} (${e.lcl}–${e.ucl}${e.ciLevel ? ', ' + (e.ciLevel * 100).toFixed(2) + '% CI' : ''}); control median ${e.controlMedianMonths} months${e.singleCentre ? '; single centre' : ''}${e.landmark ? `; OS at ${e.landmark.years} y ${e.landmark.control} vs ${e.landmark.treated}` : ''}. ` : `Borrows ${e.ref} with evidence class ${e.evidenceClass} prior. `) + (e.evidence || ''),
    e.src && D.SOURCES[e.src] ? `[${D.SOURCES[e.src].t}](${D.SOURCES[e.src].u})` : ''])), '',
  '## Products and prices', '', md(['Id', 'Product', 'Price per 100 mg', 'Tag', 'Provenance'], M.products.map(p => [p.id, p.name, usd(per100(p)), p.kind, p.prov || ''])), '',
  '## Regimens', '', md(['Id', 'Regimen', 'Indication', 'Product', 'Label', 'Dose', 'Cycle', 'Mean duration'], M.regimens.map(r => [r.id, r.name, r.indication, r.product, r.label ? 'yes' : 'no', r.mg ? r.mg + ' mg' : r.mgPerKg + ' mg/kg', r.cycleWeeks + ' weeks', r.durationMonths + ' months'])), '',
  '## Reduced-dose priors (ρ, share of the label log hazard ratio retained; assumptions)', '', md(['Class', 'Meaning', 'Mean', 'SD'], Object.entries(P0.rhoPriors).map(([k, v]) => [k, v.label, v.mean, v.sd])), '',
  `Exchange rate: ₹${D.INR_PER_USD} per US$ (A). Threshold default: US$3,815 per HALY, 1× Sri Lanka GDP per capita (V, as used by Joseph et al. 2025).`, '',
  '## Sources', '', ...Object.values(D.SOURCES).map(x => `- [${x.t}](${x.u})`), ''];
fs.writeFileSync(path.join(refs, 'inputs.md'), I.join('\n'));
fs.copyFileSync(path.join(root, 'docs', 'METHODS.md'), path.join(refs, 'methods.md'));
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
fs.copyFileSync(path.join(root, '.claude-plugin', 'icon.png'), path.join(out, '.claude-plugin', 'icon.png'));
console.log('plugin built at plugin/regimen-frontier');
