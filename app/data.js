/* Sri Lanka worked example for Regimen Frontier.
   Every number carries a provenance tag: V = verified from a cited source, D = derived from verified numbers by a stated rule,
   A = assumption to be replaced with local data, S = scenario (a possible future, not today's fact). */
(function (root) {
  const INR_PER_USD = 88; // A: approximate 2026 rate
  const usd = inr => Math.round(inr / INR_PER_USD * 100) / 100;

  const SOURCES = {
    globocan: { t: 'GLOBOCAN 2024 Sri Lanka fact sheet (IARC)', u: 'https://gco.iarc.who.int/media/globocan/factsheets/populations/144-sri-lanka-fact-sheet.pdf' },
    kn024: { t: 'KEYNOTE-024 5-year update, Reck et al. J Clin Oncol 2021', u: 'https://ascopost.com/news/april-2021/five-year-efficacy-outcomes-with-pembrolizumab-vs-chemotherapy-in-metastatic-nsclc-with-pd-l1-tps-of-at-least-50' },
    kn826: { t: 'KEYNOTE-826 long-term (59-month) outcomes, Hasegawa et al. JAMA Oncol 2026', u: 'https://ascopost.com/news/september-2026/keynote-826-long-term-outcomes-with-pembrolizumab-plus-chemotherapy-in-advanced-cervical-cancer/' },
    nppa: { t: 'India NPPA cancer medicine MRP revision, Nov 2026 (secondary report)', u: 'https://www.cancertherapyindia.com/updates/cancer-medicine-prices-india/' },
    pap: { t: 'Keytruda patient assistance terms in India (clinic report)', u: 'https://www.cioncancerclinics.com/immunotherapy/medicines/pembrolizumab-cost-india/' },
    cm141b: { t: 'CheckMate 141 one-year update, Ferris et al. Oral Oncol 2018 (18-month OS 21.5% vs 8.3%)', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6221824' },
    kn177: { t: 'KEYNOTE-177 final OS, Diaz et al. Lancet Oncol 2022', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9533375/' },
    cm141: { t: 'CheckMate 141, Ferris et al. N Engl J Med 2016', u: 'https://pmc.ncbi.nlm.nih.gov/articles/5564292' },
    patil: { t: 'Patil et al. Low-dose immunotherapy in head and neck cancer: a randomized study. J Clin Oncol 2023', u: 'https://pubmed.ncbi.nlm.nih.gov/36265101/' },
    delii: { t: 'DELII phase 3 trial (ultra-low-dose nivolumab vs chemotherapy, India), as reported by ISMPO', u: 'https://ismpo.org/ismpo-insight/delii-trial-demonstrates-survival-benefit-with-ultra-low-dose-nivolumab' },
    dedication: { t: 'DEDICATION-1 interim analysis, ESMO 2024 abstract 1258MO', u: 'https://oncologypro.esmo.org/meeting-resources/esmo-congress-2024/low-dose-versus-standard-dose-pembrolizumab-for-treatment-of-stage-iv-stage-non-small-cell-lung-carcinoma-results-of-the-pre-planned-interim-analy' },
    lowdoseSR: { t: 'Jiménez-Labaig et al. Systematic review of low-dose PD-(L)1 strategies. Eur J Cancer 2025', u: 'https://pubmed.ncbi.nlm.nih.gov/40513286/' },
    tishtha: { t: 'Zydus Tishtha (nivolumab biosimilar) India launch prices, Jan 2026', u: 'https://www.pharmatutor.org/articles/2026/zydus-vs-dr-reddys-nivolumab-biosimilar-competition-expands-in-indias-cancer-immunotherapy-market' },
    joseph: { t: 'Joseph et al. Wisely frugal: budget impact of novel cancer therapeutics in Sri Lanka. ecancer 2025', u: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12426496/' },
    ochalek: { t: 'Ochalek, Lomas, Claxton. Estimating health opportunity costs in LMICs. BMJ Glob Health 2018', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6231096' },
    dechartres: { t: 'Dechartres et al. Single-center trials show larger treatment effects than multicenter trials. Ann Intern Med 2011', u: 'https://read.qxmd.com/read/21727292/single-center-trials-show-larger-treatment-effects-than-multicenter-trials-evidence-from-a-meta-epidemiologic-study' },
    naci: { t: 'Naci, Murphy, Woods, Lomas, Wei, Papanicolas. Population-health impact of new drugs recommended by NICE, 2000-20. Lancet 2025;405:50-60', u: 'https://lse.ac.uk/News/Latest-news-from-LSE/2024/l-December-2024/More-health-lost-than-gained-from-NHS-new-medicine-spending' }
  };

  const model = {
    country: 'Sri Lanka (worked example)',
    indications: [
      { id: 'nsclc', name: 'Lung, 1st line, PD-L1 ≥50%', N: Math.round(3188 * 0.85 * 0.65 * 0.30 * 0.5), testCostPerTreated: Math.round(60 / 0.30),
        prov: 'N: 3,188 lung cases (V, GLOBOCAN) × 85% NSCLC × 65% stage IV × 30% PD-L1 ≥50% × 50% fit and tested (A). Test: US$60 per PD-L1 test ÷ 30% positive (A).' },
      { id: 'cervix', name: 'Cervix, 1st line metastatic/recurrent', N: Math.round(1735 * 0.40 * 0.85 * 0.5), testCostPerTreated: Math.round(60 / 0.85),
        prov: 'N: 1,735 cases (V) × 40% need systemic therapy for advanced disease × 85% CPS ≥1 × 50% fit (A).' },
      { id: 'crc', name: 'Colorectal MSI-H, 1st line metastatic', N: Math.round(3728 * 0.25 * 0.05 * 0.5), testCostPerTreated: Math.round(80 / 0.05),
        prov: 'N: 3,728 cases (V) × 25% metastatic × 5% MSI-H × 50% fit (A). Test: US$80 MMR IHC ÷ 5% positive (A).' },
      { id: 'hn', name: 'Head and neck, recurrent/metastatic, palliative', N: Math.round(2457 * 0.40 * 0.5), testCostPerTreated: 0,
        prov: 'N: 2,457 lip/oral cavity cases (V; pharynx and larynx not counted, so an underestimate) × 40% recurrent/metastatic × 50% fit (A).' },
      { id: 'l2', name: 'Solid tumours, 2nd line after chemotherapy', N: 800, testCostPerTreated: 0,
        prov: 'N: 800 per year (A, very uncertain; DELII-type population).' }
    ],
    effects: [
      { id: 'nsclc_label', name: 'Pembrolizumab label dose, lung', type: 'direct', hr: 0.62, lcl: 0.48, ucl: 0.81, controlMedianMonths: 13.4, src: 'kn024',
        landmark: { years: 5, control: 0.163, treated: 0.319, treatedMedianMonths: 26.3 }, evidence: 'Phase 3 RCT vs chemotherapy, OS' },
      { id: 'nsclc_75', name: 'Pembrolizumab ~75% dose, lung', type: 'relative', ref: 'nsclc_label', evidenceClass: 'B', src: 'dedication',
        question: 'Is ~75% pembrolizumab dose non-inferior in lung cancer? (DEDICATION-1 is answering this)', evidence: 'Interim of a non-inferiority RCT: 1-yr OS 53.4% vs 56.6%' },
      { id: 'nsclc_50', name: 'Pembrolizumab 100 mg q3w, lung', type: 'relative', ref: 'nsclc_label', evidenceClass: 'C', src: 'lowdoseSR',
        question: 'Is pembrolizumab 100 mg q3w non-inferior in 1st-line lung cancer?', evidence: 'PK rationale and observational cohorts' },
      { id: 'cervix_label', name: 'Pembrolizumab + chemo label dose, cervix', type: 'direct', hr: 0.62, lcl: 0.50, ucl: 0.76, controlMedianMonths: 16.5, src: 'kn826', evidence: 'Phase 3 RCT, OS (CPS ≥1), 59-month follow-up' },
      { id: 'cervix_50', name: 'Pembrolizumab 100 mg q3w + chemo, cervix', type: 'relative', ref: 'cervix_label', evidenceClass: 'D', src: 'lowdoseSR',
        question: 'Is pembrolizumab 100 mg q3w non-inferior in cervical cancer?', evidence: 'Extrapolated from PK and other tumours' },
      { id: 'crc_label', name: 'Pembrolizumab label dose, MSI-H colorectal', type: 'direct', hr: 0.74, lcl: 0.53, ucl: 1.03, controlMedianMonths: 36.7, src: 'kn177', evidence: 'Phase 3 RCT; OS diluted by ~60% crossover' },
      { id: 'crc_50', name: 'Pembrolizumab 100 mg q3w, MSI-H colorectal', type: 'relative', ref: 'crc_label', evidenceClass: 'D', src: 'lowdoseSR',
        question: 'Is pembrolizumab 100 mg q3w non-inferior in MSI-H colorectal cancer?', evidence: 'Extrapolated from PK and other tumours' },
      { id: 'hn_label', name: 'Nivolumab 3 mg/kg q2w, head and neck', type: 'direct', hr: 0.70, lcl: 0.51, ucl: 0.96, ciLevel: 0.9773, controlMedianMonths: 5.1, src: 'cm141',
        landmark: { years: 1.5, control: 0.083, treated: 0.215, treatedMedianMonths: 7.5 }, evidence: 'Phase 3 RCT vs investigator choice, OS' },
      { id: 'hn_low', name: 'Nivolumab 20 mg q3w + metronomic chemo, head and neck', type: 'direct', hr: 0.545, lcl: 0.362, ucl: 0.820, controlMedianMonths: 6.7, src: 'patil', singleCentre: true,
        landmark: { years: 1, control: 0.163, treated: 0.434, treatedMedianMonths: 10.1 },
        question: 'Does low-dose nivolumab + metronomic chemo replicate outside one Indian centre?', evidence: 'Phase 3 RCT, n=151, single centre, open label, vs metronomic chemo' },
      { id: 'l2_low', name: 'Nivolumab 20 mg q2w, 2nd line solid tumours', type: 'direct', hr: 0.80, lcl: 0.66, ucl: 0.97, controlMedianMonths: 4.70, src: 'delii',
        landmark: { years: 1, control: 0.169, treated: 0.273, treatedMedianMonths: 5.88 },
        question: 'Does ultra-low-dose nivolumab 2nd line replicate (DELII)?', evidence: 'Phase 3 RCT, n=500, vs docetaxel/paclitaxel' }
    ],
    products: [
      { id: 'pembro_orig', name: 'Pembrolizumab (originator)', kind: 'V', vials: [{ mg: 100, usd: usd(216500) }], firstYearCapUSD: usd(1082500),
        prov: 'V: India MRP ₹2,16,500 per 100 mg (NPPA list, 18 Nov 2026, as reported), converted at ₹88 per US$ (A). Sri Lankan public tender price not found; replace when available. Access-programme cap (S, reported by an Indian clinic): pay for the first five 200 mg cycles (₹10,82,500), rest of year one free.' },
      { id: 'pembro_bios', name: 'Pembrolizumab biosimilar (scenario)', kind: 'S', available: false, vials: [{ mg: 100, usd: 500 }],
        prov: 'S: 25% of originator, mirroring the nivolumab biosimilar discount. Not yet on the market; Samsung Bioepis SB27 met its phase 3 endpoint in 2026.' },
      { id: 'nivo_orig', name: 'Nivolumab (originator)', kind: 'D', vials: [{ mg: 40, usd: usd(13950 * 4) }, { mg: 100, usd: usd(28950 * 4) }],
        prov: 'D: 4× the biosimilar price, from the launch claim that the biosimilar costs one quarter of the reference product in India.' },
      { id: 'nivo_bios', name: 'Nivolumab biosimilar (India, Tishtha)', kind: 'V', vials: [{ mg: 40, usd: usd(13950) }, { mg: 100, usd: usd(28950) }],
        prov: 'V: ₹13,950 per 40 mg and ₹28,950 per 100 mg (Jan 2026 launch), converted at ₹88 per US$ (A). Availability in Sri Lanka not confirmed.' }
    ],
    regimens: [
      { id: 'nsclc_L_o', indication: 'nsclc', effect: 'nsclc_label', product: 'pembro_orig', label: true, name: 'Pembro 200 mg q3w', mg: 200, cycleWeeks: 3, durationMonths: 9 },
      { id: 'nsclc_75_o', indication: 'nsclc', effect: 'nsclc_75', product: 'pembro_orig', label: false, name: 'Pembro 300 mg q6w', mg: 300, cycleWeeks: 6, durationMonths: 9 },
      { id: 'nsclc_50_o', indication: 'nsclc', effect: 'nsclc_50', product: 'pembro_orig', label: false, name: 'Pembro 100 mg q3w', mg: 100, cycleWeeks: 3, durationMonths: 9 },
      { id: 'nsclc_L_b', indication: 'nsclc', effect: 'nsclc_label', product: 'pembro_bios', label: true, name: 'Biosimilar pembro 200 mg q3w', mg: 200, cycleWeeks: 3, durationMonths: 9 },
      { id: 'nsclc_50_b', indication: 'nsclc', effect: 'nsclc_50', product: 'pembro_bios', label: false, name: 'Biosimilar pembro 100 mg q3w', mg: 100, cycleWeeks: 3, durationMonths: 9 },
      { id: 'cervix_L_o', indication: 'cervix', effect: 'cervix_label', product: 'pembro_orig', label: true, name: 'Pembro 200 mg q3w + chemo', mg: 200, cycleWeeks: 3, durationMonths: 10 },
      { id: 'cervix_50_o', indication: 'cervix', effect: 'cervix_50', product: 'pembro_orig', label: false, name: 'Pembro 100 mg q3w + chemo', mg: 100, cycleWeeks: 3, durationMonths: 10 },
      { id: 'cervix_L_b', indication: 'cervix', effect: 'cervix_label', product: 'pembro_bios', label: true, name: 'Biosimilar pembro 200 mg q3w + chemo', mg: 200, cycleWeeks: 3, durationMonths: 10 },
      { id: 'cervix_50_b', indication: 'cervix', effect: 'cervix_50', product: 'pembro_bios', label: false, name: 'Biosimilar pembro 100 mg q3w + chemo', mg: 100, cycleWeeks: 3, durationMonths: 10 },
      { id: 'crc_L_o', indication: 'crc', effect: 'crc_label', product: 'pembro_orig', label: true, name: 'Pembro 200 mg q3w', mg: 200, cycleWeeks: 3, durationMonths: 14 },
      { id: 'crc_50_o', indication: 'crc', effect: 'crc_50', product: 'pembro_orig', label: false, name: 'Pembro 100 mg q3w', mg: 100, cycleWeeks: 3, durationMonths: 14 },
      { id: 'crc_L_b', indication: 'crc', effect: 'crc_label', product: 'pembro_bios', label: true, name: 'Biosimilar pembro 200 mg q3w', mg: 200, cycleWeeks: 3, durationMonths: 14 },
      { id: 'hn_L_o', indication: 'hn', effect: 'hn_label', product: 'nivo_orig', label: true, name: 'Nivo 3 mg/kg q2w', mgPerKg: 3, cycleWeeks: 2, durationMonths: 4 },
      { id: 'hn_L_b', indication: 'hn', effect: 'hn_label', product: 'nivo_bios', label: true, name: 'Biosimilar nivo 3 mg/kg q2w', mgPerKg: 3, cycleWeeks: 2, durationMonths: 4 },
      { id: 'hn_low_b', indication: 'hn', effect: 'hn_low', product: 'nivo_bios', label: false, name: 'Biosimilar nivo 20 mg q3w + metronomic', mg: 20, cycleWeeks: 3, durationMonths: 6 },
      { id: 'hn_low_o', indication: 'hn', effect: 'hn_low', product: 'nivo_orig', label: false, name: 'Nivo 20 mg q3w + metronomic', mg: 20, cycleWeeks: 3, durationMonths: 6 },
      { id: 'l2_low_b', indication: 'l2', effect: 'l2_low', product: 'nivo_bios', label: false, name: 'Biosimilar nivo 20 mg q2w', mg: 20, cycleWeeks: 2, durationMonths: 3 },
      { id: 'l2_low_o', indication: 'l2', effect: 'l2_low', product: 'nivo_orig', label: false, name: 'Nivo 20 mg q2w', mg: 20, cycleWeeks: 2, durationMonths: 3 }
    ]
  };

  const defaults = {
    budget: 3000000,      // A: new annual money for immunotherapy, US$
    threshold: 3815,      // V (as used by Joseph et al. 2025): 1× GDP per capita, US$ per health-adjusted life-year. Ochalek et al. suggest true opportunity cost is often lower.
    useThreshold: true,   // do not fund anything that buys health more expensively than the threshold
    horizon: 10, discount: 0.03, utility: 0.75, // A
    attenuation: 0.85,    // A: share of the trial log-hazard-ratio realised in routine care
    weightKg: 60,         // A
    adminPerCycle: 25,    // A: day-care chair, pharmacy, nursing per infusion, US$
    vialSharing: true,     // central pharmacy shares vials across same-day patients
    sharedWeight: 0.5,    // A: how much reduced-dose uncertainty is shared across tumours (0 = independent, 1 = one common answer)
    singleCentreAdjust: true,
    tailCalibration: true,  // mixture-cure calibration of the survival tail where a landmark OS is published
    tailMinYears: 3,        // only landmarks at 3+ years are trusted to identify a long-term plateau
    accessProgramme: false, // apply manufacturer first-year cost caps (scenario) // shrink single-centre trial effects (Dechartres et al. 2011)
    decisionYears: 5,     // A: years the decision affects before it is revisited
    rhoPriors: {          // A: share of label-dose log-HR retained by a reduced regimen, by evidence class
      B: { mean: 0.95, sd: 0.10, label: 'Non-inferiority RCT under way, interim supportive' },
      C: { mean: 0.85, sd: 0.18, label: 'PK/PD rationale + observational cohorts' },
      D: { mean: 0.75, sd: 0.25, label: 'Extrapolated from PK and other tumours' }
    }
  };

  const api = { model, defaults, SOURCES, INR_PER_USD };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RFDATA = api;
})(typeof window !== 'undefined' ? window : globalThis);
