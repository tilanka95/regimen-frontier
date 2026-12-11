# Country cards

Computed by the tested Regimen Frontier engine, version 0.4.0, by tools/build-plugin.js. Do not change these numbers by hand.

A country is included only where public drug prices and incidence could be sourced and dated. Each card changes three things from the worked example: incidence (GLOBOCAN 2024), threshold, and drug prices. Everything else, including the share of patients eligible, infusion and test costs, and the second-line population (scaled by all-cancer incidence), keeps the worked example's assumptions, tagged A. Budget is left open, so each card reports the spend the funded portfolio would need. Value of information is not run here.

Countries left out so far, and why: no public, dated price for pembrolizumab or nivolumab was found in this pass. To add one, build a scenario file with local prices, eligible patients, infusion cost and threshold, and load it in the interactive tool or the command-line runner.

## Sri Lanka (Upper-middle income (World Bank, July 2026))

GDP per capita 2025: US$5,002 (World Bank). Prices: Sri Lankan private-market prices derived from Joseph et al. BMJ Oncol 2026 (no public tender prices exist; the state sector does not buy immunotherapy).

| Indication | Eligible patients/yr | Source |
|---|---|---|
| Lung, 1st line, PD-L1 ≥50% | 264 | N: 3,188 lung cases (V, GLOBOCAN) × 85% NSCLC × 65% stage IV × 30% PD-L1 ≥50% × 50% fit and tested (A). Test: US$60 per PD-L1 test ÷ 30% positive (A). |
| Cervix, 1st line metastatic/recurrent | 295 | N: 1,735 cases (V) × 40% need systemic therapy for advanced disease × 85% CPS ≥1 × 50% fit (A). |
| Colorectal MSI-H, 1st line metastatic | 23 | N: 3,728 cases (V) × 25% metastatic × 5% MSI-H × 50% fit (A). Test: US$80 MMR IHC ÷ 5% positive (A). |
| Head and neck, recurrent/metastatic, palliative | 491 | N: 2,457 lip/oral cavity cases (V; pharynx and larynx not counted, so an underestimate) × 40% recurrent/metastatic × 50% fit (A). |
| Solid tumours, 2nd line after chemotherapy | 800 | N: 800 per year (A, very uncertain; DELII-type population). |

| Product | Price per 100 mg | Tag | Provenance |
|---|---|---|---|
| Pembrolizumab (Sri Lanka private market, Pembroxim) | US$1,500 | D | D: US$1,500 per 100 mg (2024 US$) = US$51,000 one-year perioperative course ÷ 3,400 mg (17 doses of 200 mg, KEYNOTE-671 schedule; dose count is our assumption). Course cost: Joseph et al. BMJ Oncol 2026, supplement, Sri Lankan private-sector price of the registered pembrolizumab product. Not a tender price; the state sector does not buy immunotherapy. Pembroxim (Beacon, Bangladesh) is the pembrolizumab product on the NMRA register (NP5331M, Nov 2026); its leaflet gives no comparability data with Keytruda. |
| Nivolumab originator (Opdivo, Sri Lanka private market) | US$982 | D | D: US$981.5 per 100 mg (2024 US$) = US$10,600 neoadjuvant course ÷ 1,080 mg (3 doses of 360 mg, CheckMate 816 schedule; dose count is our assumption). Course cost: Joseph et al. BMJ Oncol 2026, supplement, Sri Lankan private-sector price of the originator. 40 mg vial priced pro rata (A). Not a tender price. |

### Sri Lanka: 1× GDP per capita (US$5,002 per HALY)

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

### Sri Lanka: 3× GDP per capita (US$15,006 per HALY)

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

## India (Lower-middle income)

GDP per capita 2025: US$2,702 (World Bank). Prices: Indian list prices: pembrolizumab NPPA (Nov 2026, as reported); biosimilar nivolumab Tishtha launch price (Jan 2026); originator nivolumab derived as 4× the biosimilar.

| Indication | Eligible patients/yr | Source |
|---|---|---|
| Lung, 1st line, PD-L1 ≥50% | 9,337 | Incidence from GLOBOCAN 2024 India fact sheet (IARC) × the worked example's assumed fractions (A). |
| Cervix, 1st line metastatic/recurrent | 13,491 | Incidence from GLOBOCAN 2024 India fact sheet (IARC) × the worked example's assumed fractions (A). |
| Colorectal MSI-H, 1st line metastatic | 522 | Incidence from GLOBOCAN 2024 India fact sheet (IARC) × the worked example's assumed fractions (A). |
| Head and neck, recurrent/metastatic, palliative | 41,176 | Incidence from GLOBOCAN 2024 India fact sheet (IARC) × the worked example's assumed fractions (A). |
| Solid tumours, 2nd line after chemotherapy | 28,785 | A: worked example's 800 scaled by all-cancer incidence (1,562,581 new cases, GLOBOCAN 2024 India fact sheet (IARC)). |

| Product | Price per 100 mg | Tag | Provenance |
|---|---|---|---|
| Pembrolizumab (originator, India MRP) | US$2,484 | V | V: India MRP ₹2,16,500 per 100 mg (NPPA revision, Nov 2026, as reported), at ₹87.15 per US$. |
| Nivolumab (originator, India) | US$1,329 | D | D: 4× the biosimilar price, from the launch claim that the biosimilar costs a quarter of the reference product. |
| Nivolumab biosimilar (India, Tishtha) | US$332 | V | V: ₹13,950 per 40 mg and ₹28,950 per 100 mg (Jan 2026 launch), at ₹87.15 per US$. |

### India: 1× GDP per capita (US$2,702 per HALY)

**Funded portfolio:** nothing. No regimen buys health at or below the threshold at current prices.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$65,338 | US$66 | US$2,484 | 97% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$48,972 | US$90 | US$2,484 | 96% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$32,932 | US$102 | US$2,484 | 96% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$72,446 | US$41 | US$2,484 | 98% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$36,440 | US$51 | US$2,484 | 98% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$102,925 | US$0 | US$2,484 | 100% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$52,516 | US$0 | US$2,484 | 100% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$21,017 | US$14 | US$1,329 | 99% |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | US$5,417 | US$14 | US$332 | 96% |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.181 | US$795 | US$156 | US$332 | 53% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,528 | US$156 | US$1,329 | 88% |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | US$596 | US$56 | US$332 | 83% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,896 | US$56 | US$1,329 | 96% |

### India: 3× GDP per capita (US$8,106 per HALY)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Biosimilar nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 41176 | US$32,742,498 | 7446.1 |
| Biosimilar nivo 20 mg q2w | Solid tumours, 2nd line after chemotherapy | 28785 | US$17,167,029 | 2515.6 |

Total 9961.7 HALYs a year for US$49,909,527. The same spend on label-dose regimens only: 1480.5 HALYs (label-dose penalty 8481.2 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$65,338 | US$238 | US$2,484 | 90% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$48,972 | US$306 | US$2,484 | 88% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$32,932 | US$386 | US$2,484 | 84% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$72,446 | US$154 | US$2,484 | 94% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$36,440 | US$214 | US$2,484 | 91% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$102,925 | US$47 | US$2,484 | 98% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$52,516 | US$42 | US$2,484 | 98% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$21,017 | US$69 | US$1,329 | 95% |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | 0.161 | US$5,417 | US$69 | US$332 | 79% |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | 0.181 | US$795 | US$718 | US$332 | 0% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,528 | US$718 | US$1,329 | 46% |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | 0.087 | US$596 | US$418 | US$332 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$1,896 | US$418 | US$1,329 | 69% |

## United Kingdom (High income)

GDP per capita 2025: US$57,602 (World Bank). Prices: UK list prices (BNF, quoted by NICE); the NHS pays confidential discounted prices that are not public.

| Indication | Eligible patients/yr | Source |
|---|---|---|
| Lung, 1st line, PD-L1 ≥50% | 4,520 | Incidence from GLOBOCAN 2024 United Kingdom fact sheet (IARC) × the worked example's assumed fractions (A). |
| Cervix, 1st line metastatic/recurrent | 563 | Incidence from GLOBOCAN 2024 United Kingdom fact sheet (IARC) × the worked example's assumed fractions (A). |
| Colorectal MSI-H, 1st line metastatic | 296 | Incidence from GLOBOCAN 2024 United Kingdom fact sheet (IARC) × the worked example's assumed fractions (A). |
| Head and neck, recurrent/metastatic, palliative | 1,168 | Incidence from GLOBOCAN 2024 United Kingdom fact sheet (IARC) × the worked example's assumed fractions (A). |
| Solid tumours, 2nd line after chemotherapy | 8,444 | A: worked example's 800 scaled by all-cancer incidence (458,379 new cases, GLOBOCAN 2024 United Kingdom fact sheet (IARC)). |

| Product | Price per 100 mg | Tag | Provenance |
|---|---|---|---|
| Pembrolizumab (Keytruda, UK list price) | US$3,470 | V | V: £2,630 per 100 mg vial excluding VAT (BNF, March 2026, quoted in NICE TA1145), at US$1.3192 per £. Confidential NHS discounts not included. |
| Nivolumab (Opdivo, UK list price) | US$1,448 | V | V: £439 per 40 mg vial excluding VAT (BNF, November 2025, quoted in NICE TA1127), at US$1.3192 per £; 100 mg vial priced pro rata (D). Confidential NHS discounts not included. |

### United Kingdom: NICE lower bound, £25,000 (US$32,980 per HALY)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 1168 | US$3,195,161 | 211.2 |
| Nivo 20 mg q2w | Solid tumours, 2nd line after chemotherapy | 8444 | US$17,324,449 | 738.0 |

Total 949.2 HALYs a year for US$20,519,611. The same spend on label-dose regimens only: 187.1 HALYs (label-dose penalty 762.0 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$91,043 | US$1,029 | US$3,470 | 70% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$68,251 | US$1,302 | US$3,470 | 62% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$45,785 | US$1,695 | US$3,470 | 51% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$101,008 | US$674 | US$3,470 | 81% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$50,720 | US$963 | US$3,470 | 72% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$142,911 | US$350 | US$3,470 | 90% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$72,509 | US$492 | US$3,470 | 86% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$22,881 | US$325 | US$1,448 | 78% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,736 | US$3,304 | US$1,448 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$2,052 | US$2,085 | US$1,448 | 0% |

### United Kingdom: NICE upper bound, £35,000 (US$46,172 per HALY)

**Funded portfolio**

| Regimen | Indication | Patients/yr | Spend/yr | HALYs/yr |
|---|---|---|---|---|
| Nivo 20 mg q3w + metronomic | Head and neck, recurrent/metastatic, palliative | 1168 | US$3,195,161 | 211.2 |
| Nivo 20 mg q2w | Solid tumours, 2nd line after chemotherapy | 8444 | US$17,324,449 | 738.0 |

Total 949.2 HALYs a year for US$20,519,611. The same spend on label-dose regimens only: 187.1 HALYs (label-dose penalty 762.0 HALYs a year). Probability the portfolio does worse than label-only: 0%.

**Value-based price per 100 mg** (price at which cost per HALY equals the threshold)

| Id | Regimen | Indication | HALYs/patient | Cost/patient now | Value-based price | Price now | Cut needed |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | 0.830 | US$91,043 | US$1,449 | US$3,470 | 58% |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | 0.783 | US$68,251 | US$1,830 | US$3,470 | 47% |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | 0.686 | US$45,785 | US$2,389 | US$3,470 | 31% |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | 0.605 | US$101,008 | US$949 | US$3,470 | 73% |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | 0.436 | US$50,720 | US$1,360 | US$3,470 | 61% |
| crc_L_o | Pembro 200 mg q3w | crc | 0.495 | US$142,911 | US$511 | US$3,470 | 85% |
| crc_50_o | Pembro 100 mg q3w | crc | 0.366 | US$72,509 | US$730 | US$3,470 | 79% |
| hn_L_o | Nivo 3 mg/kg q2w | hn | 0.161 | US$22,881 | US$460 | US$1,448 | 68% |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | 0.181 | US$2,736 | US$4,676 | US$1,448 | 0% |
| l2_low_o | Nivo 20 mg q2w | l2 | 0.087 | US$2,052 | US$2,968 | US$1,448 | 0% |
