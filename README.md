# Regimen Frontier

**Which cancer immunotherapy regimens should a health system fund, at what price, and which evidence gaps are worth closing first?**

Most value assessment treats a cancer drug at its labelled dose as the unit of decision. Regimen Frontier treats the **regimen** as the unit: drug × indication × dose × schedule × product (originator or biosimilar). Under a budget and an opportunity-cost threshold it computes:

1. **The health-maximising portfolio** of regimens: who gets what, how many patients, and at what spend.
2. **The label-dose penalty**: the health lost if the same money is spent only on labelled regimens.
3. **A value-based price per 100 mg** for every regimen: the highest price at which it still buys health at the threshold.
4. **The value of information** for each evidence gap (EVPI and EVPPI): which trial is worth running.
5. **One-way sensitivity** of each regimen's value-based price.

It ships with a worked example for Sri Lanka. **The example is a demonstration of the method, not a finding about Sri Lanka.** Every input is tagged as verified (V), derived (D), assumption (A) or scenario (S), and the sources are listed in `app/data.js`.

## Run it

Open `app/index.html` in a browser. There is no build step and no server. Use **Copy scenario** to export the inputs as JSON, edit them for your setting, and **Load pasted scenario** to rerun.

Run the tests:

```bash
npm test                    # 47 checks, including an optimiser-vs-brute-force comparison
python3 test/crosscheck.py  # independent re-implementation of per-patient cost and health
```

## Method in one paragraph

Cost per patient counts the vials actually opened (or vial sharing), infusions, and biomarker testing divided by positivity. Health per patient uses an exponential survival model fitted to the trial's control median, with hazard ratio^attenuation for routine care, a 10-year horizon, 3% discounting and a utility of 0.75. Where a trial reports overall survival at 3 years or more, the gain is rescaled by a mixture-cure fit. Reduced regimens without their own trial borrow the labelled effect, scaled by ρ (the share of log-HR retained). ρ has a prior set by evidence class, and part of its uncertainty is shared across tumours. Single-centre trials are shrunk using the meta-epidemiological ratio of odds ratios of 0.73 (Dechartres et al. 2011). Allocation is the exact optimum of the relaxed multiple-choice knapsack, using incremental cost-effectiveness frontiers. EVPI is computed by re-optimising each sample, and EVPPI by conditional Monte Carlo with paired differences. Full detail is in `docs/METHODS.md`.

## Limitations

- **Cross-trial comparison.** Regimens in one indication come from different trials with different comparators.
- **Assumed inputs.** The reduced-dose priors are the author's judgement, not formally elicited. Eligible-patient fractions and treatment durations are assumptions.
- **Prices.** Prices are Indian list prices. Public tender prices are usually lower.
- **What it does not model.** Equity weights, and the regulatory, liability and consent costs of off-label reduced doses.
- **Not advice.** This is a research tool, not clinical or purchasing advice.

## Licence and citation

Code is under the MIT licence. Data are compiled from the cited public sources. Please cite using `CITATION.cff`.
