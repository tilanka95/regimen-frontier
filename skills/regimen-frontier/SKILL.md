---
name: regimen-frontier
description: Budget-constrained value analysis of cancer immunotherapy regimens (drug, indication, dose, schedule, originator or biosimilar). Use when someone asks which PD-1 inhibitor regimens a health system or payer should fund under a budget, what price per 100 mg a regimen is worth, how much health is lost by funding only label doses, whether reduced-dose or biosimilar nivolumab or pembrolizumab is worth it, or which dose-optimisation trial has the highest value of information. Ships with a Sri Lanka worked example and accepts a user's own country scenario.
---

# Regimen Frontier

Regimen Frontier treats the **regimen** (drug × indication × dose × schedule × product) as the unit of decision, not the drug at its label dose. Under a budget and an opportunity-cost threshold it computes the health-maximising portfolio, the label-dose penalty, a value-based price per 100 mg for each regimen, the value of information for each evidence gap, and one-way sensitivity.

The calculations are done by a bundled, tested engine. **Never compute or estimate these numbers yourself; run the script and report what it prints.**

## Who this is for, and what it is not

It is for payers, health technology assessment analysts, procurement teams, researchers and research funders doing **population-level** analysis. It is not clinical advice. Never use its output to recommend a dose for an individual patient. Reduced doses are off-label: say so whenever you report a reduced-dose result.

## Run it

Requires Node 18 or later. The script reads only bundled files and an optional scenario file, makes no network calls, and writes nothing unless asked.

```bash
node ${CLAUDE_SKILL_DIR}/scripts/rf.js summary                        # portfolio, prices, value of information (about 6 s)
node ${CLAUDE_SKILL_DIR}/scripts/rf.js summary --set threshold=11445   # change any setting
node ${CLAUDE_SKILL_DIR}/scripts/rf.js prices                         # value-based price per 100 mg, fast
node ${CLAUDE_SKILL_DIR}/scripts/rf.js sensitivity hn_low_b           # what moves one regimen's price
node ${CLAUDE_SKILL_DIR}/scripts/rf.js budget --max 9000000           # health bought at each budget
node ${CLAUDE_SKILL_DIR}/scripts/rf.js inputs                         # every input with its source and tag
node ${CLAUDE_SKILL_DIR}/scripts/rf.js template --out scenario.json   # start a country scenario
node ${CLAUDE_SKILL_DIR}/scripts/rf.js summary --scenario scenario.json
```

Add `--json` to any command for machine-readable output. Settings for `--set` include `budget`, `threshold`, `useThreshold`, `horizon`, `discount`, `utility`, `attenuation`, `weightKg`, `adminPerCycle`, `vialSharing`, `singleCentreAdjust`, `tailCalibration`, `accessProgramme` and `decisionYears`. Run `inputs` for the full list and the regimen ids.

## Workflow

1. **Work out the question.** Which country or payer, what budget, what threshold (the default is 1× Sri Lanka GDP per capita, US$3,815 per health-adjusted life-year), and which regimens. If the user gives none of these, run the worked example and say clearly that it is the Sri Lanka demonstration.
2. **For a user's own setting, build a scenario.** Run `template`, then fill in the user's own figures: eligible patients, local prices per vial, infusion cost, budget and threshold. Read `references/scenario-format.md` for the fields. Ask the user for local prices rather than guessing them. Record a source for each number in its `prov` field, and tag anything that is a guess as an assumption.
3. **Run** `summary`, and `sensitivity` for any regimen the decision hinges on.
4. **Report** in this order:
   - the funded portfolio, or that nothing is fundable;
   - the value-based price per 100 mg against today's price for the regimens that matter;
   - the label-dose penalty;
   - the evidence questions worth answering first, from the EVPPI;
   - the two or three inputs that most change the answer, from `sensitivity`.
5. **Always carry the caveats the script prints.** In particular:
   - which inputs are assumptions or scenarios;
   - that reduced-dose regimens without their own trial rest on a judged prior, not trial data;
   - that the head and neck low-dose result rests on one single-centre trial;
   - that within-indication comparisons cross trials.

## Interpreting the outputs

- **Value-based price per 100 mg.** The highest drug price at which the regimen's cost per health-adjusted life-year equals the threshold. A value of 0 means infusion and testing costs alone exceed the regimen's value.
- **Label-dose penalty.** The health of the optimal portfolio minus the health from spending the same money on label-dose regimens only.
- **EVPI and EVPPI.** Expected value of perfect information, in dollars at the threshold over the decision horizon. EVPPI ranks individual questions. Both are Monte Carlo estimates.
- **Health-adjusted life-years.** Discounted life-years weighted by a single utility. These are not trial-measured QALYs.

For the method, read `references/methods.md`. For what each input is and where it comes from, run `inputs`.

## Limits to state when relevant

- **Survival model.** Exponential, with mixture-cure tail calibration only where a trial reports overall survival at 3 years or more.
- **Bundled prices.** Indian list prices converted at ₹88 per US$. Sri Lankan tender prices were not public.
- **Not modelled.** Equity weights, and the regulatory or liability costs of off-label doses.
