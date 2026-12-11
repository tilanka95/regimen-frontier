---
name: regimen-frontier
description: Budget-constrained value analysis of cancer immunotherapy regimens (drug, indication, dose, schedule, originator or biosimilar). Use when someone asks which PD-1 inhibitor regimens a health system or payer should fund under a budget, what price per 100 mg a regimen is worth, how much health is lost by funding only label doses, whether reduced-dose or biosimilar nivolumab or pembrolizumab is worth it, or which dose-optimisation trial has the highest value of information.
---

# Regimen Frontier

Regimen Frontier treats the **regimen** (drug × indication × dose × schedule × product) as the unit of decision, not the drug at its label dose. Under a budget and an opportunity-cost threshold it finds:

- the health-maximising portfolio;
- the label-dose penalty;
- a value-based price per 100 mg for each regimen;
- the value of information for each evidence gap;
- one-way sensitivity.

The numbers come from a tested, open-source engine (github.com/tilanka95/regimen-frontier). This skill carries its results; it does not carry the engine.

## Who this is for, and what it is not

It is for payers, health technology assessment analysts, procurement teams, researchers and research funders doing population-level analysis.

- It is not clinical advice.
- Never use it to recommend a dose for an individual patient.
- Reduced doses are off-label: say so whenever you report a reduced-dose result.

## Where the numbers come from

| Need | Use |
|---|---|
| Results for the Sri Lanka worked example, at 1×, 2× and 3× GDP per capita, plus variations, sensitivity and a budget curve | `references/results.md`. Quote these numbers exactly. They were computed by the engine; never adjust, interpolate or extrapolate them. |
| Every input, its value, its tag (verified, derived, assumption, scenario) and its source | `references/inputs.md` |
| How the model works | `references/methods.md` |
| Any other case: another country, other prices, another budget or threshold, other settings | The interactive tool, https://claude.ai/artifact/XhhrRA2aWebwFecijFNpoH, runs the same engine in the browser. It has presets, a scenario export and import, and a provenance table. The repository's command-line runner does the same for analysts. |

## Workflow

1. **Work out the question.** Establish the country or payer, budget, threshold and regimens. If the user names none, answer from the worked example and say clearly that it is a demonstration for Sri Lanka, not a finding about Sri Lanka.
2. **If `references/results.md` covers the case, report from it** in this order:
   1. the funded portfolio, or that nothing is fundable;
   2. the value-based price per 100 mg against today's price for the regimens that matter;
   3. the label-dose penalty;
   4. the evidence questions worth answering first, from the EVPPI;
   5. the inputs that most change the answer, from the sensitivity tables.
3. **If it does not cover the case, do not invent engine results.** Send the user to the interactive tool with the inputs to change. For a new country these are eligible patients, local prices per vial, infusion cost, budget and threshold. Offer to help them gather and source those inputs.
4. **Optional quick check, only if the user asks for a number in the chat.** You may hand-calculate one regimen's cost per patient and value-based price with the formulas in `references/methods.md`, using code execution if available. First, check your arithmetic by reproducing the worked-example row for `hn_low_b` in `references/results.md` (cost per patient US$790, value-based price about US$272 at US$3,815). Label the answer as follows:
   - "Quick hand calculation, not the tested engine."
   - It uses the point estimate of the hazard ratio, not the expected value over uncertainty, so it can differ from the engine by several per cent.
   - It has no portfolio, value of information or sensitivity.
5. **Always carry the caveats:**
   - the worked example's assumptions: eligible-patient fractions, treatment durations, the exchange rate and the reduced-dose priors;
   - reduced-dose regimens without their own trial rest on a judged prior, not trial data;
   - the most attractive regimen (low-dose nivolumab with metronomic chemotherapy in head and neck cancer) rests on one single-centre trial, and its value depends heavily on single-centre shrinkage;
   - within-indication comparisons cross trials;
   - prices are Indian list prices; public tender prices are usually lower.

## Interpreting the outputs

- **Value-based price per 100 mg.** The highest drug price at which cost per health-adjusted life-year equals the threshold. A value of 0 means infusion and testing costs alone exceed the regimen's value.
- **Label-dose penalty.** The health of the optimal portfolio minus the health from spending the same money on label-dose regimens only.
- **EVPI and EVPPI.** Expected value of perfect information, and of partial information for one question, in dollars over the decision horizon. Both are Monte Carlo estimates.
- **HALY (health-adjusted life-year).** Discounted life-years weighted by a single utility. These are not trial-measured QALYs.
