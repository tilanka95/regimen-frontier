# Regimen economics (price-free, any country)

Computed by the tested Regimen Frontier engine, version 0.4.0, by tools/build-plugin.js. Do not change these numbers by hand.

Health gain per patient does not depend on drug price, threshold or budget, so these numbers let anyone compute a value-based price or a cost per HALY for their own country without rerunning the engine. Health gains use the worked example's clinical inputs (survival, hazard ratios, reduced-dose priors, single-centre shrinkage, 85% of the trial effect kept in routine care, utility 0.75, 10-year horizon, 3% discount). mg opened per patient assumes a 60 kg patient for weight-based doses and vial sharing.

## Formulas

- Value-based price per 100 mg = (threshold × HALYs per patient − infusions × cost per infusion − test cost per treated patient) ÷ mg opened per patient × 100. A result of US$0 means infusion and test costs alone exceed the regimen's value at that threshold.
- Cost per HALY = (price per 100 mg × mg opened ÷ 100 + infusions × cost per infusion + test cost per treated patient) ÷ HALYs per patient.
- Both are exact for the engine's expected values; the engine itself adds the portfolio, budget and value of information.

## Per-patient quantities

| Id | Regimen | Indication | HALYs/patient | Infusions | mg opened | Test cost per treated (worked example) |
|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | 13.0 | 2,609 | US$200 |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | 6.5 | 1,957 | US$200 |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | 13.0 | 1,304 | US$200 |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | 14.5 | 2,899 | US$71 |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | 14.5 | 1,449 | US$71 |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | 20.3 | 4,058 | US$1,600 |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | 20.3 | 2,029 | US$1,600 |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | 8.7 | 1,565 | US$0 |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | 8.7 | 1,565 | US$0 |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.181 | 8.7 | 174 | US$0 |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | 8.7 | 174 | US$0 |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | 6.5 | 130 | US$0 |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | 6.5 | 130 | US$0 |

## Value-based price per 100 mg by threshold (US$ per HALY), with infusion at US$25 and the worked example's test costs

Rescale for your own infusion and test costs with the formula above.

| Id | US$1,000 | US$2,000 | US$5,000 | US$10,000 | US$20,000 | US$50,000 | US$100,000 |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | US$12 | US$43 | US$139 | US$298 | US$616 | US$1,571 | US$3,162 |
| nsclc_75_o | US$21 | US$62 | US$182 | US$382 | US$782 | US$1,983 | US$3,985 |
| nsclc_50_o | US$12 | US$65 | US$223 | US$486 | US$1,012 | US$2,590 | US$5,221 |
| cervix_L_o | US$6 | US$27 | US$89 | US$194 | US$403 | US$1,029 | US$2,073 |
| cervix_50_o | US$0 | US$30 | US$121 | US$271 | US$572 | US$1,475 | US$2,980 |
| crc_L_o | US$0 | US$0 | US$9 | US$70 | US$192 | US$558 | US$1,168 |
| crc_50_o | US$0 | US$0 | US$0 | US$77 | US$257 | US$799 | US$1,701 |
| hn_L_o | US$0 | US$7 | US$37 | US$89 | US$191 | US$499 | US$1,013 |
| hn_L_b | US$0 | US$7 | US$37 | US$89 | US$191 | US$499 | US$1,013 |
| hn_low_b | US$0 | US$83 | US$395 | US$915 | US$1,954 | US$5,074 | US$10,272 |
| hn_low_o | US$0 | US$83 | US$395 | US$915 | US$1,954 | US$5,074 | US$10,272 |
| l2_low_b | US$0 | US$9 | US$210 | US$545 | US$1,215 | US$3,225 | US$6,575 |
| l2_low_o | US$0 | US$9 | US$210 | US$545 | US$1,215 | US$3,225 | US$6,575 |
