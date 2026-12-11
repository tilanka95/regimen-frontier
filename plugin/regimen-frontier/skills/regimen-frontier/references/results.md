# Worked example results: Sri Lanka (worked example)

Computed by the tested Regimen Frontier engine, version 0.3.1 (github.com/tilanka95/regimen-frontier, files app/engine.js and app/data.js), by tools/build-plugin.js. Do not change these numbers by hand; if a user's question needs a case that is not here, say so and point them to the browser tool or the repository.

Defaults: budget US$3,000,000 a year of new money; horizon 10 years; discount 3%; utility 0.75; 85% of the trial log hazard ratio kept in routine care; weight 60 kg; US$25 per infusion; vial sharing on; single-centre shrinkage on; survival-tail calibration on (landmarks of 3+ years); decision horizon 5 years. HALY = discounted health-adjusted life-year. The pembrolizumab biosimilar is a scenario product and is excluded unless a case says otherwise.

## Main cases by threshold

### Threshold US$3,815 per HALY (1× GDP per capita)

**Funded portfolio:** nothing. No regimen buys health at or below the threshold at current prices.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$64,712 | US$101 | US$2,460 | 96% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$48,502 | US$134 | US$2,460 | 95% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$32,619 | US$160 | US$2,460 | 93% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$71,751 | US$65 | US$2,460 | 97% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$36,092 | US$85 | US$2,460 | 97% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$101,952 | US$0 | US$2,460 | 100% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$52,029 | US$0 | US$2,460 | 100% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$20,816 | US$25 | US$1,316 | 98% |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | US$5,367 | US$25 | US$329 | 92% |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.181 | US$790 | US$272 | US$329 | 17% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,506 | US$272 | US$1,316 | 79% |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | US$592 | US$131 | US$329 | 60% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,880 | US$131 | US$1,316 | 90% |

**Value of information over 5 years:** EVPI US$396,133. EVPPI by question:

| Question | EVPPI |
|---|---|
| Does low-dose nivolumab + metronomic chemo replicate outside one Indian centre? | US$429,360 |
| Does ultra-low-dose nivolumab 2nd line replicate (DELII)? | US$20,063 |

Questions not listed have an EVPPI below US$1. EVPI and EVPPI are Monte Carlo estimates (3,000 samples); an EVPPI slightly above the EVPI means the two are about equal.

### Threshold US$7,630 per HALY (2× GDP per capita)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Biosimilar nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 491 | US$387,694 | 88.8 |
| Biosimilar nivo 20 mg q2w | Solid tumours, 2nd line after chemotherapy | 800 | US$473,761 | 69.9 |

Total 158.7 HALYs a year for US$861,455. The same spend on label-dose regimens only: 25.8 HALYs (label-dose penalty 132.9 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$64,712 | US$223 | US$2,460 | 91% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$48,502 | US$287 | US$2,460 | 88% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$32,619 | US$361 | US$2,460 | 85% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$71,751 | US$144 | US$2,460 | 94% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$36,092 | US$200 | US$2,460 | 92% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$101,952 | US$41 | US$2,460 | 98% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$52,029 | US$34 | US$2,460 | 99% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$20,816 | US$64 | US$1,316 | 95% |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | US$5,367 | US$64 | US$329 | 80% |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.181 | US$790 | US$668 | US$329 | 0% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,506 | US$668 | US$1,316 | 49% |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | US$592 | US$386 | US$329 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,880 | US$386 | US$1,316 | 71% |

**Value of information over 5 years:** EVPI US$691,478. EVPPI by question:

| Question | EVPPI |
|---|---|
| Does low-dose nivolumab + metronomic chemo replicate outside one Indian centre? | US$445,730 |
| Does ultra-low-dose nivolumab 2nd line replicate (DELII)? | US$340,951 |

Questions not listed have an EVPPI below US$1. EVPI and EVPPI are Monte Carlo estimates (3,000 samples); an EVPPI slightly above the EVPI means the two are about equal.

### Threshold US$11,445 per HALY (3× GDP per capita)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Biosimilar nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 491 | US$387,694 | 88.8 |
| Biosimilar nivo 20 mg q2w | Solid tumours, 2nd line after chemotherapy | 800 | US$473,761 | 69.9 |

Total 158.7 HALYs a year for US$861,455. The same spend on label-dose regimens only: 25.8 HALYs (label-dose penalty 132.9 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$64,712 | US$344 | US$2,460 | 86% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$48,502 | US$440 | US$2,460 | 82% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$32,619 | US$562 | US$2,460 | 77% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$71,751 | US$224 | US$2,460 | 91% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$36,092 | US$315 | US$2,460 | 87% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$101,952 | US$88 | US$2,460 | 96% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$52,029 | US$103 | US$2,460 | 96% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$20,816 | US$104 | US$1,316 | 92% |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | US$5,367 | US$104 | US$329 | 69% |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.181 | US$790 | US$1,065 | US$329 | 0% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,506 | US$1,065 | US$1,316 | 19% |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | US$592 | US$642 | US$329 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,880 | US$642 | US$1,316 | 51% |

**Value of information over 5 years:** EVPI US$444,973. EVPPI by question:

| Question | EVPPI |
|---|---|
| Does low-dose nivolumab + metronomic chemo replicate outside one Indian centre? | US$383,181 |
| Does ultra-low-dose nivolumab 2nd line replicate (DELII)? | US$179,477 |

Questions not listed have an EVPPI below US$1. EVPI and EVPPI are Monte Carlo estimates (3,000 samples); an EVPPI slightly above the EVPI means the two are about equal.

## Variations at 3× GDP per capita

### Single-centre shrinkage switched off (takes the Patil et al. trial at face value)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Biosimilar nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 491 | US$387,694 | 196.3 |
| Biosimilar nivo 20 mg q2w | Solid tumours, 2nd line after chemotherapy | 800 | US$473,761 | 69.9 |

Total 266.2 HALYs a year for US$861,455. The same spend on label-dose regimens only: 25.8 HALYs (label-dose penalty 240.5 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$64,712 | US$344 | US$2,460 | 86% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$48,502 | US$440 | US$2,460 | 82% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$32,619 | US$562 | US$2,460 | 77% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$71,751 | US$224 | US$2,460 | 91% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$36,092 | US$315 | US$2,460 | 87% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$101,952 | US$88 | US$2,460 | 96% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$52,029 | US$103 | US$2,460 | 96% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$20,816 | US$104 | US$1,316 | 92% |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | US$5,367 | US$104 | US$329 | 69% |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.400 | US$790 | US$2,506 | US$329 | 0% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.400 | US$2,506 | US$2,506 | US$1,316 | 0% |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | US$592 | US$642 | US$329 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,880 | US$642 | US$1,316 | 51% |

### Pembrolizumab biosimilar available at US$500 per 100 mg (scenario)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Biosimilar pembro 100 mg q3w | Lung, 1st line, PD-L1 ≥50% | 264 | US$1,860,787 | 181.2 |
| Biosimilar nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 491 | US$387,694 | 88.8 |
| Biosimilar nivo 20 mg q2w | Solid tumours, 2nd line after chemotherapy | 800 | US$473,761 | 69.9 |

Total 339.9 HALYs a year for US$2,722,242. The same spend on label-dose regimens only: 166.6 HALYs (label-dose penalty 173.3 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$64,712 | US$344 | US$2,460 | 86% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$48,502 | US$440 | US$2,460 | 82% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$32,619 | US$562 | US$2,460 | 77% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$71,751 | US$224 | US$2,460 | 91% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$36,092 | US$315 | US$2,460 | 87% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$101,952 | US$88 | US$2,460 | 96% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$52,029 | US$103 | US$2,460 | 96% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$20,816 | US$104 | US$1,316 | 92% |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | US$5,367 | US$104 | US$329 | 69% |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.181 | US$790 | US$1,065 | US$329 | 0% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,506 | US$1,065 | US$1,316 | 19% |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | US$592 | US$642 | US$329 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,880 | US$642 | US$1,316 | 51% |

## One-way sensitivity of the value-based price per 100 mg (1× GDP per capita)

### Biosimilar nivo 20 mg q3w + metronomic (hn_low_b): base US$262

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$68 | US$649 |
| Single-centre shrinkage | US$262 | US$742 |
| Treatment duration (×0.7 to ×1.3) | US$173 | US$428 |
| Cost per infusion | US$137 | US$324 |
| Trial effect kept in practice | US$183 | US$346 |
| Utility weight | US$185 | US$314 |
| Discount rate | US$241 | US$285 |
| Time horizon (years) | US$247 | US$262 |
| Survival-tail calibration | US$262 | US$262 |
| Reduced-dose priors (ρ mean ±0.1) | US$262 | US$262 |

### Biosimilar nivo 20 mg q2w (l2_low_b): base US$126

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$0 | US$376 |
| Cost per infusion | US$1 | US$188 |
| Treatment duration (×0.7 to ×1.3) | US$68 | US$233 |
| Trial effect kept in practice | US$77 | US$176 |
| Utility weight | US$75 | US$159 |
| Discount rate | US$117 | US$135 |
| Time horizon (years) | US$125 | US$126 |
| Single-centre shrinkage | US$126 | US$126 |
| Survival-tail calibration | US$126 | US$126 |
| Reduced-dose priors (ρ mean ±0.1) | US$126 | US$126 |

### Pembro 300 mg q6w (nsclc_75_o): base US$135

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$58 | US$289 |
| Time horizon (years) | US$74 | US$224 |
| Treatment duration (×0.7 to ×1.3) | US$102 | US$197 |
| Trial effect kept in practice | US$104 | US$167 |
| Survival-tail calibration | US$80 | US$135 |
| Utility weight | US$104 | US$156 |
| Discount rate | US$117 | US$157 |
| Reduced-dose priors (ρ mean ±0.1) | US$117 | US$153 |
| Cost per infusion | US$127 | US$139 |
| Single-centre shrinkage | US$135 | US$135 |

### Pembro 100 mg q3w (nsclc_50_o): base US$162

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$61 | US$365 |
| Time horizon (years) | US$82 | US$278 |
| Treatment duration (×0.7 to ×1.3) | US$119 | US$242 |
| Trial effect kept in practice | US$122 | US$204 |
| Survival-tail calibration | US$89 | US$162 |
| Utility weight | US$122 | US$189 |
| Discount rate | US$138 | US$191 |
| Reduced-dose priors (ρ mean ±0.1) | US$136 | US$188 |
| Cost per infusion | US$137 | US$175 |
| Single-centre shrinkage | US$162 | US$162 |

### Pembro 200 mg q3w (nsclc_L_o): base US$102

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$41 | US$224 |
| Time horizon (years) | US$53 | US$173 |
| Treatment duration (×0.7 to ×1.3) | US$76 | US$151 |
| Trial effect kept in practice | US$78 | US$128 |
| Survival-tail calibration | US$58 | US$102 |
| Utility weight | US$78 | US$118 |
| Discount rate | US$88 | US$120 |
| Cost per infusion | US$89 | US$108 |
| Single-centre shrinkage | US$102 | US$102 |
| Reduced-dose priors (ρ mean ±0.1) | US$102 | US$102 |

### Pembro 200 mg q3w + chemo (cervix_L_o): base US$65

| Input changed | Low case | High case |
|---|---|---|
| Threshold | US$25 | US$144 |
| Treatment duration (×0.7 to ×1.3) | US$47 | US$98 |
| Trial effect kept in practice | US$49 | US$81 |
| Time horizon (years) | US$40 | US$71 |
| Utility weight | US$49 | US$75 |
| Cost per infusion | US$52 | US$71 |
| Discount rate | US$56 | US$75 |
| Single-centre shrinkage | US$65 | US$65 |
| Survival-tail calibration | US$65 | US$65 |
| Reduced-dose priors (ρ mean ±0.1) | US$65 | US$65 |

## Health bought at each budget (3× GDP per capita threshold)

| Budget per year | HALYs, any regimen | HALYs, label doses only |
|---|---|---|
| US$0 | 0.0 | 0.0 |
| US$1,000,000 | 172.2 | 0.0 |
| US$2,000,000 | 269.6 | 0.0 |
| US$3,000,000 | 339.9 | 0.0 |
| US$4,000,000 | 339.9 | 0.0 |
| US$5,000,000 | 339.9 | 0.0 |
| US$6,000,000 | 339.9 | 0.0 |
| US$7,000,000 | 339.9 | 0.0 |
| US$8,000,000 | 339.9 | 0.0 |
| US$9,000,000 | 339.9 | 0.0 |
