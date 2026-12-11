---
name: regimen-frontier
description: Budget-constrained value analysis of cancer immunotherapy regimens (drug, indication, dose, schedule, originator or biosimilar) for any country or payer. Use when someone asks which PD-1 inhibitor regimens a health system or payer should fund under a budget, what price per 100 mg a regimen is worth, how much health is lost by funding only label doses, whether reduced-dose or biosimilar nivolumab or pembrolizumab is worth it, or which dose-optimisation trial has the highest value of information.
---

# Regimen Frontier

A global instrument for the value and price of cancer immunotherapy regimens. Regimen Frontier treats the **regimen** (drug × indication × dose × schedule × product) as the unit of decision, not the drug at its label dose. Under a budget and an opportunity-cost threshold it finds:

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
| What a regimen is worth per 100 mg in any of 174 countries, at each country's empirically estimated threshold (Pichon-Riviere et al. 2023, in 2025 US$); medians by World Bank income group; public prices against value in the United States, United Kingdom, Canada, Australia, Brazil, India and Sri Lanka; a benchmark against Brazil's HTA | `references/global.md` |
| Any country, any threshold: health gained, infusions and mg per patient for each regimen, the exact formulas, and a value-based price grid from US$1,000 to US$100,000 per HALY | `references/economics.md` |
| Engine-run country cards built only from sourced, dated incidence, thresholds and prices: Sri Lanka (upper-middle income), India (lower-middle income), United Kingdom (high income) | `references/countries.md` |
| The detailed Sri Lanka case at 1×, 2× and 3× GDP per capita, with value of information, variations, sensitivity and a budget curve | `references/results.md` |
| Every input, its value, its tag (verified, derived, assumption, scenario) and its source | `references/inputs.md` |
| How the model works | `references/methods.md` |
| Any other case: another country, other prices, another budget, other settings | The interactive tool, https://claude.ai/artifact/XhhrRA2aWebwFecijFNpoH, runs the same engine in the browser, with country presets, a scenario export and import, and a provenance table. The repository's command-line runner does the same for analysts. |

Quote numbers from these files exactly. They were computed by the engine; never adjust, interpolate or extrapolate engine results such as portfolios or value of information.

## Workflow

1. **Work out the question.** Establish the country or payer, budget, threshold, prices and regimens. Do not assume a country. For a country question, start with its row in `references/global.md` (value-based prices at its estimated threshold, and its public price if one is listed). For a global or comparative question (income groups, where a price is affordable, differential pricing), answer from `references/global.md`. For a user's own threshold, use `references/economics.md`.
2. **If a country card covers the case, report from `references/countries.md`** (or `references/results.md` for Sri Lanka in detail) in this order:
   1. the funded portfolio, or that nothing is fundable, and the spend it needs;
   2. the value-based price per 100 mg against today's price for the regimens that matter;
   3. the label-dose penalty;
   4. for Sri Lanka, the evidence questions worth answering first, from the EVPPI;
   5. the inputs that most change the answer.
3. **For a country or price that no card covers,** use `references/economics.md`:
   - read the value-based price at the user's threshold from the grid, or compute it exactly with the formula, using the user's infusion and test costs if they give them;
   - compare it with the user's price per 100 mg, and give the cut needed or the cost per HALY;
   - say that this is regimen by regimen: the funded portfolio under a budget, the label-dose penalty and the value of information need the interactive tool;
   - say which inputs come from the worked example (clinical effects, durations, a 60 kg patient) and offer to help gather and source local ones.
   Never invent a price, incidence figure or threshold for a country. If the user has none, say what is needed and where it is usually published.
4. **Check arithmetic before giving a computed number.** Reproduce one grid cell from the per-patient table first (for example `hn_low_b` at US$5,000), using code execution if available.
5. **Always carry the caveats:**
   - in every country card, eligible-patient fractions, treatment durations, infusion and test costs are the worked example's assumptions;
   - reduced doses are off-label, and regimens without their own trial rest on a judged prior, not trial data;
   - the most attractive regimen (low-dose nivolumab with metronomic chemotherapy in head and neck cancer) rests on one single-centre trial, and its value depends heavily on single-centre shrinkage;
   - within-indication comparisons cross trials;
   - prices are list or private-market prices; confidential discounts and tender prices are usually lower.

## Interpreting the outputs

- **Value-based price per 100 mg.** The highest drug price at which cost per health-adjusted life-year equals the threshold. A value of 0 means infusion and testing costs alone exceed the regimen's value.
- **Label-dose penalty.** The health of the optimal portfolio minus the health from spending the same money on label-dose regimens only.
- **EVPI and EVPPI.** Expected value of perfect information, and of partial information for one question, in dollars over the decision horizon. Both are Monte Carlo estimates.
- **HALY (health-adjusted life-year).** Discounted life-years weighted by a single utility. These are not trial-measured QALYs.
