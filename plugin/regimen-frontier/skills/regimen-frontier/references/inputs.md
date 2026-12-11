# Inputs for the detailed case (Sri Lanka (worked example)); other countries change only what countries.md lists

Tags: V verified from a cited source, D derived from verified numbers by a stated rule, A assumption to be replaced with local data, S scenario (not today's fact).

## Indications (eligible, treatable patients per year)

| Id | Indication | Patients/yr | Test cost per treated | Provenance |
|---|---|---|---|---|
| nsclc | Lung, 1st line, PD-L1 ≥50% | 264 | US$200 | N: 3,188 lung cases (V, GLOBOCAN) × 85% NSCLC × 65% stage IV × 30% PD-L1 ≥50% × 50% fit and tested (A). Test: US$60 per PD-L1 test ÷ 30% positive (A). |
| cervix | Cervix, 1st line metastatic/recurrent | 295 | US$71 | N: 1,735 cases (V) × 40% need systemic therapy for advanced disease × 85% CPS ≥1 × 50% fit (A). |
| crc | Colorectal MSI-H, 1st line metastatic | 23 | US$1,600 | N: 3,728 cases (V) × 25% metastatic × 5% MSI-H × 50% fit (A). Test: US$80 MMR IHC ÷ 5% positive (A). |
| hn | Head and neck, recurrent/metastatic, palliative | 491 | US$0 | N: 2,457 lip/oral cavity cases (V; pharynx and larynx not counted, so an underestimate) × 40% recurrent/metastatic × 50% fit (A). |
| l2 | Solid tumours, 2nd line after chemotherapy | 800 | US$0 | N: 800 per year (A, very uncertain; DELII-type population). |

## Clinical effects

| Id | Effect | Evidence | Source |
|---|---|---|---|
| nsclc_label | Pembrolizumab label dose, lung | HR 0.62 (0.48–0.81); control median 13.4 months; OS at 5 y 0.163 vs 0.319. Phase 3 RCT vs chemotherapy, OS | [KEYNOTE-024 5-year update, Reck et al. J Clin Oncol 2021](https://ascopost.com/news/april-2021/five-year-efficacy-outcomes-with-pembrolizumab-vs-chemotherapy-in-metastatic-nsclc-with-pd-l1-tps-of-at-least-50) |
| nsclc_75 | Pembrolizumab ~75% dose, lung | Borrows nsclc_label with evidence class B prior. Interim of a non-inferiority RCT: 1-yr OS 53.4% vs 56.6% | [DEDICATION-1 interim analysis, ESMO 2024 abstract 1258MO](https://oncologypro.esmo.org/meeting-resources/esmo-congress-2024/low-dose-versus-standard-dose-pembrolizumab-for-treatment-of-stage-iv-stage-non-small-cell-lung-carcinoma-results-of-the-pre-planned-interim-analy) |
| nsclc_50 | Pembrolizumab 100 mg q3w, lung | Borrows nsclc_label with evidence class C prior. PK rationale and observational cohorts | [Jiménez-Labaig et al. Systematic review of low-dose PD-(L)1 strategies. Eur J Cancer 2025](https://pubmed.ncbi.nlm.nih.gov/40513286/) |
| cervix_label | Pembrolizumab + chemo label dose, cervix | HR 0.62 (0.5–0.76); control median 16.5 months. Phase 3 RCT, OS (CPS ≥1), 59-month follow-up | [KEYNOTE-826 long-term (59-month) outcomes, Hasegawa et al. JAMA Oncol 2026](https://ascopost.com/news/september-2026/keynote-826-long-term-outcomes-with-pembrolizumab-plus-chemotherapy-in-advanced-cervical-cancer/) |
| cervix_50 | Pembrolizumab 100 mg q3w + chemo, cervix | Borrows cervix_label with evidence class D prior. Extrapolated from PK and other tumours | [Jiménez-Labaig et al. Systematic review of low-dose PD-(L)1 strategies. Eur J Cancer 2025](https://pubmed.ncbi.nlm.nih.gov/40513286/) |
| crc_label | Pembrolizumab label dose, MSI-H colorectal | HR 0.74 (0.53–1.03); control median 36.7 months. Phase 3 RCT; OS diluted by ~60% crossover | [KEYNOTE-177 final OS, Diaz et al. Lancet Oncol 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9533375/) |
| crc_50 | Pembrolizumab 100 mg q3w, MSI-H colorectal | Borrows crc_label with evidence class D prior. Extrapolated from PK and other tumours | [Jiménez-Labaig et al. Systematic review of low-dose PD-(L)1 strategies. Eur J Cancer 2025](https://pubmed.ncbi.nlm.nih.gov/40513286/) |
| hn_label | Nivolumab 3 mg/kg q2w, head and neck | HR 0.7 (0.51–0.96, 97.73% CI); control median 5.1 months; OS at 1.5 y 0.083 vs 0.215. Phase 3 RCT vs investigator choice, OS | [CheckMate 141, Ferris et al. N Engl J Med 2016](https://pmc.ncbi.nlm.nih.gov/articles/5564292) |
| hn_low | Nivolumab 20 mg q3w + metronomic chemo, head and neck | HR 0.545 (0.362–0.82); control median 6.7 months; single centre; OS at 1 y 0.163 vs 0.434. Phase 3 RCT, n=151, single centre, open label, vs metronomic chemo | [Patil et al. Low-dose immunotherapy in head and neck cancer: a randomized study. J Clin Oncol 2023](https://pubmed.ncbi.nlm.nih.gov/36265101/) |
| l2_low | Nivolumab 20 mg q2w, 2nd line solid tumours | HR 0.8 (0.66–0.97); control median 4.7 months; OS at 1 y 0.169 vs 0.273. Phase 3 RCT, n=500, vs docetaxel/paclitaxel | [Noronha et al. DELII phase 3 trial, ultra-low-dose nivolumab vs chemotherapy. J Clin Oncol 2026;44:1083-97](https://pubmed.ncbi.nlm.nih.gov/41604598/) |

## Products and prices

| Id | Product | Price per 100 mg | Tag | Provenance |
|---|---|---|---|---|
| pembro_orig | Pembrolizumab (Sri Lanka private market, Pembroxim) | US$1,500 | D | D: US$1,500 per 100 mg (2024 US$) = US$51,000 one-year perioperative course ÷ 3,400 mg (17 doses of 200 mg, KEYNOTE-671 schedule; dose count is our assumption). Course cost: Joseph et al. BMJ Oncol 2026, supplement, Sri Lankan private-sector price of the registered pembrolizumab product. Not a tender price; the state sector does not buy immunotherapy. Pembroxim (Beacon, Bangladesh) is the pembrolizumab product on the NMRA register (NP5331M, Nov 2026); its leaflet gives no comparability data with Keytruda. |
| pembro_bios | Pembrolizumab, deeper-discount biosimilar (scenario) | US$500 | S | S: US$500 per 100 mg, a third of today's Sri Lankan private price, as quality-assured biosimilars (e.g. Samsung Bioepis, Formycon/Zydus) reach the region. Not on the market today. |
| nivo_orig | Nivolumab originator (Opdivo, Sri Lanka private market) | US$982 | D | D: US$981.5 per 100 mg (2024 US$) = US$10,600 neoadjuvant course ÷ 1,080 mg (3 doses of 360 mg, CheckMate 816 schedule; dose count is our assumption). Course cost: Joseph et al. BMJ Oncol 2026, supplement, Sri Lankan private-sector price of the originator. 40 mg vial priced pro rata (A). Not a tender price. |
| nivo_bios | Nivolumab biosimilar at Indian launch price (not registered in Sri Lanka) | US$332 | S | S for Sri Lanka: Zydus Tishtha India launch prices ₹13,950 per 40 mg and ₹28,950 per 100 mg (Jan 2026, V for India), converted at ₹87.15 per US$ (2025 average). No nivolumab biosimilar was found on the NMRA register (Nov 2026), so this is an import scenario. |

## Regimens

| Id | Regimen | Indication | Product | Label | Dose | Cycle | Mean duration |
|---|---|---|---|---|---|---|---|
| nsclc_L_o | Pembro 200 mg q3w | nsclc | pembro_orig | yes | 200 mg | 3 weeks | 9 months |
| nsclc_75_o | Pembro 300 mg q6w | nsclc | pembro_orig | no | 300 mg | 6 weeks | 9 months |
| nsclc_50_o | Pembro 100 mg q3w | nsclc | pembro_orig | no | 100 mg | 3 weeks | 9 months |
| nsclc_L_b | Biosimilar pembro 200 mg q3w | nsclc | pembro_bios | yes | 200 mg | 3 weeks | 9 months |
| nsclc_50_b | Biosimilar pembro 100 mg q3w | nsclc | pembro_bios | no | 100 mg | 3 weeks | 9 months |
| cervix_L_o | Pembro 200 mg q3w + chemo | cervix | pembro_orig | yes | 200 mg | 3 weeks | 10 months |
| cervix_50_o | Pembro 100 mg q3w + chemo | cervix | pembro_orig | no | 100 mg | 3 weeks | 10 months |
| cervix_L_b | Biosimilar pembro 200 mg q3w + chemo | cervix | pembro_bios | yes | 200 mg | 3 weeks | 10 months |
| cervix_50_b | Biosimilar pembro 100 mg q3w + chemo | cervix | pembro_bios | no | 100 mg | 3 weeks | 10 months |
| crc_L_o | Pembro 200 mg q3w | crc | pembro_orig | yes | 200 mg | 3 weeks | 14 months |
| crc_50_o | Pembro 100 mg q3w | crc | pembro_orig | no | 100 mg | 3 weeks | 14 months |
| crc_L_b | Biosimilar pembro 200 mg q3w | crc | pembro_bios | yes | 200 mg | 3 weeks | 14 months |
| hn_L_o | Nivo 3 mg/kg q2w | hn | nivo_orig | yes | 3 mg/kg | 2 weeks | 4 months |
| hn_L_b | Biosimilar nivo 3 mg/kg q2w | hn | nivo_bios | yes | 3 mg/kg | 2 weeks | 4 months |
| hn_low_b | Biosimilar nivo 20 mg q3w + metronomic | hn | nivo_bios | no | 20 mg | 3 weeks | 6 months |
| hn_low_o | Nivo 20 mg q3w + metronomic | hn | nivo_orig | no | 20 mg | 3 weeks | 6 months |
| l2_low_b | Biosimilar nivo 20 mg q2w | l2 | nivo_bios | no | 20 mg | 2 weeks | 3 months |
| l2_low_o | Nivo 20 mg q2w | l2 | nivo_orig | no | 20 mg | 2 weeks | 3 months |

## Reduced-dose priors (ρ, share of the label log hazard ratio retained; assumptions)

| Class | Meaning | Mean | SD |
|---|---|---|---|
| B | Non-inferiority RCT under way, interim supportive | 0.95 | 0.1 |
| C | PK/PD rationale + observational cohorts | 0.85 | 0.18 |
| D | Extrapolated from PK and other tumours | 0.75 | 0.25 |

Exchange rate: ₹87.15 per US$ (V, 2025 average). Threshold default: US$5,002 per HALY, 1× Sri Lanka GDP per capita 2025 (V, World Bank).

## Sources

- [GLOBOCAN 2024 Sri Lanka fact sheet (IARC)](https://gco.iarc.who.int/media/globocan/factsheets/populations/144-sri-lanka-fact-sheet.pdf)
- [KEYNOTE-024 5-year update, Reck et al. J Clin Oncol 2021](https://ascopost.com/news/april-2021/five-year-efficacy-outcomes-with-pembrolizumab-vs-chemotherapy-in-metastatic-nsclc-with-pd-l1-tps-of-at-least-50)
- [KEYNOTE-826 long-term (59-month) outcomes, Hasegawa et al. JAMA Oncol 2026](https://ascopost.com/news/september-2026/keynote-826-long-term-outcomes-with-pembrolizumab-plus-chemotherapy-in-advanced-cervical-cancer/)
- [India NPPA cancer medicine MRP revision, Nov 2026 (secondary report)](https://www.cancertherapyindia.com/updates/cancer-medicine-prices-india/)
- [Keytruda patient assistance terms in India (clinic report)](https://www.cioncancerclinics.com/immunotherapy/medicines/pembrolizumab-cost-india/)
- [CheckMate 141 one-year update, Ferris et al. Oral Oncol 2018 (18-month OS 21.5% vs 8.3%)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6221824)
- [KEYNOTE-177 final OS, Diaz et al. Lancet Oncol 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9533375/)
- [CheckMate 141, Ferris et al. N Engl J Med 2016](https://pmc.ncbi.nlm.nih.gov/articles/5564292)
- [Patil et al. Low-dose immunotherapy in head and neck cancer: a randomized study. J Clin Oncol 2023](https://pubmed.ncbi.nlm.nih.gov/36265101/)
- [Noronha et al. DELII phase 3 trial, ultra-low-dose nivolumab vs chemotherapy. J Clin Oncol 2026;44:1083-97](https://pubmed.ncbi.nlm.nih.gov/41604598/)
- [DEDICATION-1 interim analysis, ESMO 2024 abstract 1258MO](https://oncologypro.esmo.org/meeting-resources/esmo-congress-2024/low-dose-versus-standard-dose-pembrolizumab-for-treatment-of-stage-iv-stage-non-small-cell-lung-carcinoma-results-of-the-pre-planned-interim-analy)
- [Jiménez-Labaig et al. Systematic review of low-dose PD-(L)1 strategies. Eur J Cancer 2025](https://pubmed.ncbi.nlm.nih.gov/40513286/)
- [Zydus Tishtha (nivolumab biosimilar) India launch prices, Jan 2026](https://www.pharmatutor.org/articles/2026/zydus-vs-dr-reddys-nivolumab-biosimilar-competition-expands-in-indias-cancer-immunotherapy-market)
- [Joseph, Kularatna, Senanayake. Cost-effectiveness of neoadjuvant and adjuvant novel cancer therapies in stage II-III NSCLC in Sri Lanka. BMJ Oncol 2026;5:e001046 (supplement: drug course costs)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13295783/)
- [NMRA valid registrations list, 18 Nov 2026 (Pembroxim pembrolizumab NP5331M)](https://www.nmra.gov.lk/)
- [Joseph et al. Wisely frugal: budget impact of novel cancer therapeutics in Sri Lanka. ecancer 2025](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12426496/)
- [Ochalek, Lomas, Claxton. Estimating health opportunity costs in LMICs. BMJ Glob Health 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6231096)
- [Dechartres et al. Single-center trials show larger treatment effects than multicenter trials. Ann Intern Med 2011](https://read.qxmd.com/read/21727292/single-center-trials-show-larger-treatment-effects-than-multicenter-trials-evidence-from-a-meta-epidemiologic-study)
- [World Bank GDP per capita, current US$, 2025 (via FRED series PCAGDPLKA646NWDB, PCAGDPINA646NWDB, PCAGDPGBA646NWDB)](https://fred.stlouisfed.org/series/PCAGDPLKA646NWDB)
- [Exchange rates, 2025 annual averages (FRED AEXINUS 87.1468 INR/US$, AEXUSUK 1.3192 US$/GBP)](https://fred.stlouisfed.org/series/AEXINUS)
- [GLOBOCAN 2024 India fact sheet (IARC)](https://gco.iarc.who.int/media/globocan/factsheets/populations/356-india-fact-sheet.pdf)
- [GLOBOCAN 2024 United Kingdom fact sheet (IARC)](https://gco.iarc.who.int/media/globocan/factsheets/populations/826-united-kingdom-fact-sheet.pdf)
- [NICE TA1145: pembrolizumab list price £2,630 per 100 mg vial (BNF, March 2026)](https://www.nice.org.uk/guidance/ta1145/chapter/2-Information-about-pembrolizumab)
- [NICE TA1127: nivolumab list price £439 per 40 mg vial (BNF, November 2025)](https://www.nice.org.uk/guidance/TA1127/chapter/2-information-about-nivolumab)
- [NICE: changes to cost-effectiveness thresholds (£25,000 to £35,000 per QALY, from April 2026)](https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-take-effect)
- [Naci, Murphy, Woods, Lomas, Wei, Papanicolas. Population-health impact of new drugs recommended by NICE, 2000-20. Lancet 2025;405:50-60](https://lse.ac.uk/News/Latest-news-from-LSE/2024/l-December-2024/More-health-lost-than-gained-from-NHS-new-medicine-spending)
