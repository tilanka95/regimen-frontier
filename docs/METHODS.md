# Methods

## Decision unit

Each **regimen** *r* belongs to one indication *i* and is defined by four things:

- an **effect** *e(r)*, meaning the clinical evidence for that dose and schedule;
- a **product** *p(r)*, meaning the vial sizes and prices;
- a **dose** (mg, or mg/kg × weight);
- a **cycle length** and a **mean treatment duration**.

Regimens that share an effect share the same sampled clinical effect, so an originator and a biosimilar given at the same dose and schedule always have identical efficacy draws.

## Cost per treated patient

```
cycles = duration_months × (365.25/12/7) / cycle_weeks
drug   = cycles × vialcost(dose)          (cheapest vial combination, or dose × cheapest price per mg if vials are shared)
         optionally capped by a manufacturer first-year cap (scenario)
cost   = drug + cycles × admin_per_cycle + test_cost / biomarker_positivity − comparator_drug_offset
```

## Health gain per treated patient

λc = ln2 / control median (years). The treatment hazard is λt = λc · HR^α, where α is the share of the trial log-HR realised in routine care.

Discounted restricted mean survival over horizon T at continuous rate ρd = ln(1+d) is:

```
RL(λ) = (1 − e^{−(λ+ρd)T}) / (λ+ρd)
gain  = u · (RL(λt) − RL(λc)) · k_tail
```

**Tail calibration (k_tail).** k_tail = 1 unless the trial reports OS at a landmark L ≥ 3 years. In that case, each arm is fitted with a mixture-cure model S(t) = π + (1−π)e^{−λt}, passing through that arm's median and its S(L). k_tail is the ratio of the mixture-cure gain to the exponential gain at the trial point estimate. Shorter landmarks cannot identify a plateau and are not used.

## Uncertainty

**Direct effects.** log HR ~ N(log HR̂, se²), with se taken from the reported confidence interval and its stated level.

**Single-centre trials.** When single-centre shrinkage is on, log HR̂ is reduced by ln(0.73) and se² is increased by (ln(0.83/0.64)/3.92)². These figures come from Dechartres et al., Ann Intern Med 2011: ratio of odds ratios 0.73 (95% CI 0.64–0.83).

**Relative (reduced-dose) effects.** log HR_r = ρ_r · log HR_ref, where:

```
ρ_r = clamp(μ_c + σ_c (√w Z_shared + √(1−w) Z_r), 0, 1.2)
```

- *c* is the evidence class (B, C or D).
- Z_shared is common to all reduced-dose effects, because the pharmacology is shared.
- *w* is the shared weight.

## Allocation

For each indication the engine builds the cost-effectiveness frontier of {no treatment} ∪ regimens, removing strictly and extendedly dominated options. The increments between frontier points, each scaled by the number of eligible patients, are ranked by Δhealth/Δcost. They are funded in that order until:

- the budget is exhausted (the last increment may be partial), or
- an increment's ratio falls below 1/threshold.

This gives the exact optimum of the linear relaxation of the multiple-choice knapsack. The test suite checks it against brute-force grid search.

## Outputs

- **Label-dose penalty.** The best portfolio's health minus the health from spending the same amount on labelled regimens only, with no threshold applied.
- **Value-based price per 100 mg.** (threshold × expected gain − non-drug costs) / mg opened per patient × 100.
- **EVPI.** The mean over samples of [net health of the per-sample optimal portfolio − net health of the expected-optimal portfolio], where net health = health − cost/threshold.
- **EVPPI.** For one group of variables, the outer draws fix the group. Regimens that do not depend on the group keep their unconditional expected gain. Regimens that do are averaged over their remaining variables. The result is the mean over outer draws of [net health of the conditionally optimal portfolio − net health of the expected-optimal portfolio, under the same conditional gains].
- **Population value.** EVPPI is scaled by an annuity over the decision horizon (default 5 years) and converted to dollars at the threshold.
- **Sensitivity.** One-way variation of ten inputs. The output is the change in one regimen's value-based price.

## Verification

- **Automated tests:**
  - restricted life-years against numerical integration;
  - vial costs against brute force;
  - the optimiser against brute force on 30 random instances;
  - the mixture-cure fit against its median and landmark;
  - EVPPI ≤ EVPI;
  - spend ≤ budget.
- **Independent check.** A Python re-implementation (`test/crosscheck.py`) reproduces cost and health per patient.
