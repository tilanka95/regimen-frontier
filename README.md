# Regimen Frontier

**What is each cancer immunotherapy regimen worth, per 100 mg, in each of 174 health systems, and which should a payer fund, at what price?**

Most value assessment treats a cancer drug at its labelled dose as the unit of decision. Regimen Frontier treats the **regimen** as the unit: drug × indication × dose × schedule × product (originator or biosimilar).

Across the world it computes:

0. **A global value-based price map**: what each regimen is worth per 100 mg in 174 countries at each country's empirically estimated cost-effectiveness threshold (Pichon-Riviere et al., Lancet Global Health 2023, inflated to 2025 US$), set against sourced public prices in the United States, United Kingdom, Canada, Australia, Brazil, India and Sri Lanka, and benchmarked against Brazil's national HTA (`app/global.js`, `node skills/regimen-frontier/scripts/rf.js world <regimen>`).

For one health system, under a budget and a threshold, it computes:

1. **The health-maximising portfolio**: which regimens to fund, for how many patients, at what spend.
2. **The label-dose penalty**: the health lost if the same money is spent only on labelled regimens.
3. **A value-based price per 100 mg** for every regimen: the highest price at which it still buys health at the threshold.
4. **The value of information** for each evidence gap (EVPI and EVPPI), showing which trial is worth running.
5. **One-way sensitivity** of each regimen's value-based price.

It is for payers, health technology assessment analysts, procurement teams, global health agencies, manufacturers, researchers and research funders. **It is a policy and research tool, not clinical advice. Do not use it to choose a dose for an individual patient.**

## Use it with Claude

Install the **Regimen Frontier** plugin. It works in Claude chat, Cowork and Claude Code.

- **claude.ai or Cowork:** Customize > Plugins > Add > Add marketplace, enter `tilanka95/regimen-frontier`, then install Regimen Frontier.
- **Claude Code:** `/plugin install regimen-frontier --marketplace tilanka95/regimen-frontier`

There are two plugins:

- **regimen-frontier** (folder `plugin/regimen-frontier`) is the text-only version listed in Anthropic's directory. It has the global value-based prices, country cases and price-free regimen economics computed by the engine, the inputs with sources, and the methods, and it works everywhere.
- **regimen-frontier-engine** (the repository root) bundles the engine, so Claude can run your own scenarios. It runs code, so use it in Claude Code or Cowork, installed from this repository.

Then ask, for example:

- "In how many countries is label-dose pembrolizumab for first-line lung cancer worth the lowest public price anywhere?"
- "Which regimens would the UK fund at NICE's threshold at list prices?"
- "What is low-dose biosimilar nivolumab for head and neck cancer worth per 100 mg, and what drives that number?"
- "How much health is lost if we fund only label-dose pembrolizumab instead of the best regimens, at 3× GDP per capita?"
- "Which dose-optimisation trial has the highest value of information in this example?"
- "Build a scenario for my country: here are our tender prices and patient numbers."

Claude runs the bundled engine (`skills/regimen-frontier/scripts/rf.js`) and reports its numbers with their caveats. It does not estimate them itself. The skill's instructions are in `skills/regimen-frontier/SKILL.md`.

## The reference case and country cases

Clinical inputs come from one reference case, built in detail for Sri Lanka; country cases for India and the United Kingdom change incidence, threshold and prices from sourced data. **Results demonstrate the method; they are not national findings.**

Every input is tagged as verified (V), derived (D), assumption (A) or scenario (S), and each carries its source (`app/data.js`, or ask Claude to "show the inputs"). The weakest parts are:

- **Assumed inputs.** Eligible-patient fractions, treatment durations, infusion and test costs are assumptions.
- **Reduced-dose priors.** The priors on how much effect a reduced dose keeps are the author's judgement, not formally elicited.
- **Head and neck result.** The most attractive low-dose regimen rests on a single-centre trial (Patil et al. 2023). It is shrunk for that reason, and replicating it is the top research priority.
- **Prices.** Public list, ceiling or private-market prices, each sourced; confidential discounts and tender prices are usually lower.
- **Cross-trial comparisons.** Regimens within an indication come from different trials.

## Data and privacy

The plugin runs entirely inside Claude's code environment:

- It makes no network requests.
- It sends nothing to the author or any third party.
- It stores nothing between conversations.
- It reads only its own bundled files and any scenario file you ask it to use.
- It writes a file only when you ask for one (`template --out`).

It does not process personal or patient-level data. All inputs are published aggregate figures or stated assumptions.

## Browser version and tests

- **Browser version.** Open `app/index.html` in a browser for the interactive version. There is no build step and no server.
- **Command line.** `node skills/regimen-frontier/scripts/rf.js --help` runs the same engine.
- **Tests.**
  - `npm test` runs 76 checks, including an optimiser-versus-brute-force comparison and checks that the skill's engine is identical to the browser tool's.
  - `python3 test/crosscheck.py` is an independent re-implementation of per-patient cost and health.

## Method in one paragraph

**Cost.** Cost per patient counts the vials actually opened (or shared), infusions, and biomarker testing divided by positivity.

**Health.** Health per patient uses an exponential survival model fitted to the trial's control median. The hazard ratio is raised to an attenuation power for routine care. The horizon is 10 years, discounting 3% and utility 0.75. Where a trial reports overall survival at 3 years or more, the gain is rescaled by a mixture-cure fit.

**Reduced doses and trial quality.** Reduced regimens without their own trial borrow the labelled effect, scaled by ρ, a prior set by evidence class with partly shared uncertainty. Single-centre trials are shrunk using the meta-epidemiological ratio of odds ratios of 0.73 (Dechartres et al. 2011).

**Allocation and value of information.** Allocation is the exact optimum of the relaxed multiple-choice knapsack, solved with incremental cost-effectiveness frontiers. EVPI is computed by re-optimising each sample, and EVPPI by conditional Monte Carlo.

Full detail is in `docs/METHODS.md`.

## Support

Report problems or ask questions through GitHub Issues at https://github.com/tilanka95/regimen-frontier/issues.

## Licence and citation

Code is under the MIT licence. Data are compiled from the cited public sources. Please cite using `CITATION.cff`.

Author: Tilanka Kalanapriya Dahanayake, Sungkyunkwan University. No funding; no conflicts of interest.
