# Detailed case: Sri Lanka (worked example)

This is one detailed country case. For other countries see `countries.md`; for a price-free summary of each regimen that works anywhere, see `economics.md`.

Computed by the tested Regimen Frontier engine, version 0.4.0 (github.com/tilanka95/regimen-frontier, files app/engine.js and app/data.js), by tools/build-plugin.js. Do not change these numbers by hand; for other countries see countries.md and economics.md, or the browser tool.

Defaults: budget US$3,000,000 a year of new money; horizon 10 years; discount 3%; utility 0.75; 85% of the trial log hazard ratio kept in routine care; weight 60 kg; US$25 per infusion; vial sharing on; single-centre shrinkage on; survival-tail calibration on (landmarks of 3+ years); decision horizon 5 years. HALY = discounted health-adjusted life-year. The pembrolizumab biosimilar is a scenario product and is excluded unless a case says otherwise.

## Main cases by threshold

### Threshold US$5,002 per HALY (1× GDP per capita, World Bank 2025)

**Funded portfolio:** nothing. No regimen buys health at or below the threshold at current prices.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$39,660 | US$139 | US$1,500 | 91% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$29,714 | US$182 | US$1,500 | 88% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$20,093 | US$223 | US$1,500 | 85% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$43,915 | US$90 | US$1,500 | 94% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$22,174 | US$121 | US$1,500 | 92% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$62,982 | US$9 | US$1,500 | 99% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$32,545 | US$0 | US$1,500 | 100% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$15,581 | US$37 | US$982 | 96% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$1,925 | US$395 | US$982 | 60% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,443 | US$210 | US$982 | 79% |

**Value of information over 5 years:** EVPI US$77,789. EVPPI by question:

| Question | EVPPI |
|---|---|
| Does low-dose nivolumab + metronomic chemo replicate outside one Indian centre? | US$99,991 |

Questions not listed have an EVPPI below US$1. EVPI and EVPPI are Monte Carlo estimates (3,000 samples); an EVPPI slightly above the EVPI means the two are about equal.

### Threshold US$10,004 per HALY (2× GDP per capita, World Bank 2025)

**Funded portfolio:** nothing. No regimen buys health at or below the threshold at current prices.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$39,660 | US$298 | US$1,500 | 80% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$29,714 | US$382 | US$1,500 | 75% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$20,093 | US$486 | US$1,500 | 68% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$43,915 | US$194 | US$1,500 | 87% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$22,174 | US$271 | US$1,500 | 82% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$62,982 | US$70 | US$1,500 | 95% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$32,545 | US$77 | US$1,500 | 95% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$15,581 | US$89 | US$982 | 91% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$1,925 | US$915 | US$982 | 7% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,443 | US$545 | US$982 | 44% |

**Value of information over 5 years:** EVPI US$1,205,448. EVPPI by question:

| Question | EVPPI |
|---|---|
| Does low-dose nivolumab + metronomic chemo replicate outside one Indian centre? | US$1,260,072 |
| Does ultra-low-dose nivolumab 2nd line replicate (DELII)? | US$107,080 |

Questions not listed have an EVPPI below US$1. EVPI and EVPPI are Monte Carlo estimates (3,000 samples); an EVPPI slightly above the EVPI means the two are about equal.

### Threshold US$15,006 per HALY (3× GDP per capita, World Bank 2025)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 491 | US$944,939 | 88.8 |

Total 88.8 HALYs a year for US$944,939. The same spend on label-dose regimens only: 19.8 HALYs (label-dose penalty 69.0 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$39,660 | US$457 | US$1,500 | 70% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$29,714 | US$582 | US$1,500 | 61% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$20,093 | US$749 | US$1,500 | 50% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$43,915 | US$298 | US$1,500 | 80% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$22,174 | US$422 | US$1,500 | 72% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$62,982 | US$131 | US$1,500 | 91% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$32,545 | US$167 | US$1,500 | 89% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$15,581 | US$140 | US$982 | 86% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$1,925 | US$1,435 | US$982 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,443 | US$880 | US$982 | 10% |

**Value of information over 5 years:** EVPI US$1,738,824. EVPPI by question:

| Question | EVPPI |
|---|---|
| Does low-dose nivolumab + metronomic chemo replicate outside one Indian centre? | US$1,194,388 |
| Does ultra-low-dose nivolumab 2nd line replicate (DELII)? | US$859,641 |
| Pembrolizumab label dose, lung | US$5,188 |

Questions not listed have an EVPPI below US$1. EVPI and EVPPI are Monte Carlo estimates (3,000 samples); an EVPPI slightly above the EVPI means the two are about equal.

## Variations at 3× GDP per capita

### Single-centre shrinkage switched off (takes the Patil et al. trial at face value)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 491 | US$944,939 | 196.3 |

Total 196.3 HALYs a year for US$944,939. The same spend on label-dose regimens only: 19.8 HALYs (label-dose penalty 176.5 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$39,660 | US$457 | US$1,500 | 70% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$29,714 | US$582 | US$1,500 | 61% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$20,093 | US$749 | US$1,500 | 50% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$43,915 | US$298 | US$1,500 | 80% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$22,174 | US$422 | US$1,500 | 72% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$62,982 | US$131 | US$1,500 | 91% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$32,545 | US$167 | US$1,500 | 89% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$15,581 | US$140 | US$982 | 86% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.400 | US$1,925 | US$3,325 | US$982 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,443 | US$880 | US$982 | 10% |

### Pembrolizumab biosimilar available at US$500 per 100 mg (scenario)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Biosimilar pembro 100 mg q3w | Lung, 1st line, PD-L1 ≥50% | 264 | US$1,860,787 | 181.2 |
| Nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 491 | US$944,939 | 88.8 |

Total 270.0 HALYs a year for US$2,805,727. The same spend on label-dose regimens only: 171.7 HALYs (label-dose penalty 98.3 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$39,660 | US$457 | US$1,500 | 70% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$29,714 | US$582 | US$1,500 | 61% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$20,093 | US$749 | US$1,500 | 50% |
| nsclc_L_b | Biosimilar pembro 200 mg q3w | nsclc | 0.830 | US$13,571 | US$457 | US$500 | 9% |
| nsclc_50_b | Biosimilar pembro 100 mg q3w | nsclc | 0.686 | US$7,048 | US$749 | US$500 | 0% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$43,915 | US$298 | US$1,500 | 80% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$22,174 | US$422 | US$1,500 | 72% |
| cervix_L_b | Biosimilar pembro 200 mg q3w + chemo | cervix | 0.605 | US$14,927 | US$298 | US$500 | 40% |
| cervix_50_b | Biosimilar pembro 100 mg q3w + chemo | cervix | 0.436 | US$7,680 | US$422 | US$500 | 16% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$62,982 | US$131 | US$1,500 | 91% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$32,545 | US$167 | US$1,500 | 89% |
| crc_L_b | Biosimilar pembro 200 mg q3w | crc | 0.495 | US$22,399 | US$131 | US$500 | 74% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$15,581 | US$140 | US$982 | 86% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$1,925 | US$1,435 | US$982 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,443 | US$880 | US$982 | 10% |

## One-way sensitivity of the value-based price per 100 mg (1× GDP per capita)

### Biosimilar nivo 20 mg q3w + metronomic (hn_low_b): base US$382

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$129 | US$890 |
| Single-centre shrinkage | US$382 | US$1,012 |
| Treatment duration (×0.7 to ×1.3) | US$265 | US$600 |
| Trial effect kept in practice | US$279 | US$492 |
| Cost per infusion | US$257 | US$445 |
| Utility weight | US$281 | US$450 |
| Discount rate | US$355 | US$413 |
| Time horizon (years) | US$363 | US$383 |
| Survival-tail calibration | US$382 | US$382 |
| Reduced-dose priors (ρ mean ±0.1) | US$382 | US$382 |

### Biosimilar nivo 20 mg q2w (l2_low_b): base US$204

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$39 | US$532 |
| Treatment duration (×0.7 to ×1.3) | US$128 | US$344 |
| Cost per infusion | US$79 | US$266 |
| Trial effect kept in practice | US$140 | US$269 |
| Utility weight | US$138 | US$247 |
| Discount rate | US$192 | US$216 |
| Time horizon (years) | US$202 | US$204 |
| Single-centre shrinkage | US$204 | US$204 |
| Survival-tail calibration | US$204 | US$204 |
| Reduced-dose priors (ρ mean ±0.1) | US$204 | US$204 |

### Pembro 300 mg q6w (nsclc_75_o): base US$183

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$82 | US$384 |
| Time horizon (years) | US$102 | US$299 |
| Treatment duration (×0.7 to ×1.3) | US$139 | US$265 |
| Trial effect kept in practice | US$143 | US$225 |
| Survival-tail calibration | US$110 | US$183 |
| Utility weight | US$143 | US$210 |
| Discount rate | US$159 | US$212 |
| Reduced-dose priors (ρ mean ±0.1) | US$159 | US$207 |
| Cost per infusion | US$175 | US$187 |
| Single-centre shrinkage | US$183 | US$183 |

### Pembro 100 mg q3w (nsclc_50_o): base US$225

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$92 | US$491 |
| Time horizon (years) | US$120 | US$377 |
| Treatment duration (×0.7 to ×1.3) | US$167 | US$332 |
| Trial effect kept in practice | US$173 | US$280 |
| Survival-tail calibration | US$129 | US$225 |
| Utility weight | US$172 | US$260 |
| Discount rate | US$194 | US$263 |
| Reduced-dose priors (ρ mean ±0.1) | US$190 | US$259 |
| Cost per infusion | US$200 | US$238 |
| Single-centre shrinkage | US$225 | US$225 |

### Pembro 200 mg q3w (nsclc_L_o): base US$140

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$60 | US$300 |
| Time horizon (years) | US$75 | US$233 |
| Treatment duration (×0.7 to ×1.3) | US$105 | US$205 |
| Trial effect kept in practice | US$108 | US$174 |
| Survival-tail calibration | US$82 | US$140 |
| Utility weight | US$108 | US$161 |
| Discount rate | US$121 | US$163 |
| Cost per infusion | US$128 | US$146 |
| Single-centre shrinkage | US$140 | US$140 |
| Reduced-dose priors (ρ mean ±0.1) | US$140 | US$140 |

### Pembro 200 mg q3w + chemo (cervix_L_o): base US$89

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$37 | US$194 |
| Treatment duration (×0.7 to ×1.3) | US$66 | US$133 |
| Trial effect kept in practice | US$69 | US$110 |
| Time horizon (years) | US$57 | US$98 |
| Utility weight | US$69 | US$103 |
| Discount rate | US$78 | US$103 |
| Cost per infusion | US$77 | US$96 |
| Single-centre shrinkage | US$89 | US$89 |
| Survival-tail calibration | US$89 | US$89 |
| Reduced-dose priors (ρ mean ±0.1) | US$89 | US$89 |

## Health bought at each budget (3× GDP per capita threshold)

| Budget per year | HALYs, any regimen | HALYs, label doses only |
|---|---|---|
| US$0 | 0.0 | 0.0 |
| US$1,000,000 | 88.8 | 0.0 |
| US$2,000,000 | 88.8 | 0.0 |
| US$3,000,000 | 88.8 | 0.0 |
| US$4,000,000 | 88.8 | 0.0 |
| US$5,000,000 | 88.8 | 0.0 |
| US$6,000,000 | 88.8 | 0.0 |
| US$7,000,000 | 88.8 | 0.0 |
| US$8,000,000 | 88.8 | 0.0 |
| US$9,000,000 | 88.8 | 0.0 |
