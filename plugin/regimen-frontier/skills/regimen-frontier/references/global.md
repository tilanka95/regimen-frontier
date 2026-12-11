# Global value-based prices: 174 countries

Computed by the tested Regimen Frontier engine, version 0.4.0, by tools/build-plugin.js, with app/global.js. Do not change these numbers by hand.

## What this is

For every regimen, the highest price per 100 mg at which it is cost-effective in each of 174 countries. Each country is judged at its own empirically estimated cost-effectiveness threshold: the health opportunity cost of spending in that health system, from Pichon-Riviere et al., Lancet Global Health 2023 (Supplementary Table 3, per QALY, median with 25th–75th percentile range), converted from 2019 to 2025 US$ with US CPI-U (factor 1.259). Income groups are the World Bank's. Where a public price could be sourced, the price is set against the value.

Read these value-based prices as a fair, differential price schedule: what each health system could pay per 100 mg without displacing more health than the regimen buys.

**Inputs held from the reference case (A):** clinical effects, durations and reduced-dose priors from the worked example; a 60 kg patient; vial sharing; test cost per treated patient at reference values; infusion cost of US$25 in Sri Lanka scaled by GDP per capita. The "trial-faithful" column keeps the full trial effect (no 15% attenuation) over 20 years instead of 10.

## Key findings

- At the lowest public pembrolizumab price found (Keytruda (proposed SUS price), Brazil, US$1,353 per 100 mg), label-dose pembrolizumab for first-line PD-L1-high lung cancer is cost-effective in 19 of 174 countries (trial-faithful: 27); 100 mg every 3 weeks in 22 (trial-faithful: 37).
- At the lowest public nivolumab price found (Nivolumab biosimilar (Tishtha), India, US$332 per 100 mg), label-dose nivolumab in recurrent or metastatic head and neck cancer is cost-effective in 17 countries; low-dose nivolumab (20 mg every 3 weeks) with metronomic chemotherapy in 70. The regimen, not the drug, decides where it is worth buying.
- Median value-based price for label-dose pembrolizumab in first-line lung cancer: low income US$0, lower-middle income US$6, upper-middle income US$111, high income US$547 per 100 mg. Public prices found range from US$1,353 to US$6,225, a much narrower spread than value.
- In every country with a sourced public price, label-dose pembrolizumab in first-line lung cancer is priced above its value-based price at the Pichon-Riviere threshold: from 1.3× to 472× its value.
- In low-income countries the median value-based price is US$0 for every regimen: at thresholds of about US$175 per QALY, infusion and testing alone cost more than the health they buy. Drug price cuts alone cannot fix that: the cost of delivering treatment is the binding constraint.

## Value-based price per 100 mg by income group

Median across countries in the group (25th–75th percentile across countries), at each country's central threshold; last column uses trial-faithful health gains.

| Regimen | Molecule | Low income (n=19) | Lower-middle income (n=45) | Upper-middle income (n=53) | High income (n=57) | High income, trial-faithful |
|---|---|---|---|---|---|---|
| Pembro 200 mg q3w (nsclc) | pembrolizumab | US$0 (US$0–US$0) | US$6 (US$1–US$21) | US$111 (US$64–US$165) | US$547 (US$334–US$1,465) | US$1,132 |
| Pembro 300 mg q6w (nsclc) | pembrolizumab | US$0 (US$0–US$0) | US$11 (US$6–US$29) | US$153 (US$89–US$220) | US$733 (US$444–US$1,919) | US$1,464 |
| Pembro 100 mg q3w (nsclc) | pembrolizumab | US$0 (US$0–US$0) | US$6 (US$0–US$31) | US$176 (US$96–US$263) | US$876 (US$528–US$2,373) | US$1,824 |
| Pembro 200 mg q3w + chemo (cervix) | pembrolizumab | US$0 (US$0–US$1) | US$5 (US$1–US$15) | US$71 (US$38–US$102) | US$336 (US$201–US$919) | US$465 |
| Pembro 100 mg q3w + chemo (cervix) | pembrolizumab | US$0 (US$0–US$0) | US$3 (US$0–US$17) | US$85 (US$45–US$133) | US$440 (US$233–US$1,249) | US$614 |
| Pembro 200 mg q3w (crc) | pembrolizumab | US$0 (US$0–US$0) | US$0 (US$0–US$0) | US$0 (US$0–US$10) | US$118 (US$46–US$444) | US$301 |
| Nivo 3 mg/kg q2w (hn) | nivolumab | US$0 (US$0–US$0) | US$1 (US$0–US$4) | US$20 (US$10–US$35) | US$114 (US$55–US$338) | US$156 |
| Nivo 20 mg q3w + metronomic (hn) | nivolumab | US$0 (US$0–US$5) | US$14 (US$0–US$56) | US$233 (US$126–US$376) | US$1,256 (US$646–US$3,758) | US$1,657 |
| Nivo 20 mg q2w (l2) | nivolumab | US$0 (US$0–US$0) | US$0 (US$0–US$16) | US$81 (US$11–US$172) | US$518 (US$194–US$1,803) | US$768 |

Median threshold per QALY (2025 US$): low income US$175; lower-middle income US$622; upper-middle income US$4,448; high income US$20,442.

## Price against value where public prices exist

Ratio = public price ÷ value-based price at the country's central threshold (range across the 25th–75th percentile threshold). Above 1 means the price exceeds what the regimen is worth there.

| Country | Income group | Product | Price per 100 mg | Regimen | Value-based price | Price ÷ value | Range |
|---|---|---|---|---|---|---|---|
| United States | High income | Keytruda | US$6,225 (V) | Pembro 200 mg q3w (nsclc) | US$3,626 | 1.7× | 1.4× to 2.0× |
| United States | High income | Keytruda | US$6,225 (V) | Pembro 300 mg q6w (nsclc) | US$4,686 | 1.3× | 1.1× to 1.6× |
| United States | High income | Keytruda | US$6,225 (V) | Pembro 100 mg q3w (nsclc) | US$5,919 | 1.1× | 0.8× to 1.3× |
| United States | High income | Keytruda | US$6,225 (V) | Pembro 200 mg q3w + chemo (cervix) | US$2,309 | 2.7× | 2.1× to 3.2× |
| United States | High income | Keytruda | US$6,225 (V) | Pembro 100 mg q3w + chemo (cervix) | US$3,209 | 1.9× | 1.5× to 2.3× |
| United States | High income | Keytruda | US$6,225 (V) | Pembro 200 mg q3w (crc) | US$1,223 | 5.1× | 3.9× to 6.2× |
| United States | High income | Keytruda | US$6,225 (V) | Pembro 100 mg q3w (crc) | US$1,679 | 3.7× | 2.8× to 4.6× |
| United States | High income | Opdivo | US$3,419 (V) | Nivo 3 mg/kg q2w (hn) | US$1,005 | 3.4× | 2.6× to 4.2× |
| United States | High income | Opdivo | US$3,419 (V) | Nivo 20 mg q3w + metronomic (hn) | US$10,447 | 0.3× | 0.3× to 0.4× |
| United States | High income | Opdivo | US$3,419 (V) | Nivo 20 mg q2w (l2) | US$5,979 | 0.6× | 0.4× to 0.7× |
| United Kingdom | High income | Keytruda | US$3,470 (V) | Pembro 200 mg q3w (nsclc) | US$1,373 | 2.5× | 2.0× to 3.0× |
| United Kingdom | High income | Keytruda | US$3,470 (V) | Pembro 300 mg q6w (nsclc) | US$1,810 | 1.9× | 1.5× to 2.3× |
| United Kingdom | High income | Keytruda | US$3,470 (V) | Pembro 100 mg q3w (nsclc) | US$2,219 | 1.6× | 1.2× to 1.9× |
| United Kingdom | High income | Keytruda | US$3,470 (V) | Pembro 200 mg q3w + chemo (cervix) | US$856 | 4.1× | 3.1× to 4.9× |
| United Kingdom | High income | Keytruda | US$3,470 (V) | Pembro 100 mg q3w + chemo (cervix) | US$1,154 | 3.0× | 2.3× to 3.7× |
| United Kingdom | High income | Keytruda | US$3,470 (V) | Pembro 200 mg q3w (crc) | US$404 | 8.6× | 6.3× to 10.9× |
| United Kingdom | High income | Keytruda | US$3,470 (V) | Pembro 100 mg q3w (crc) | US$504 | 6.9× | 4.8× to 9.2× |
| United Kingdom | High income | Opdivo | US$1,448 (V) | Nivo 3 mg/kg q2w (hn) | US$335 | 4.3× | 3.2× to 5.5× |
| United Kingdom | High income | Opdivo | US$1,448 (V) | Nivo 20 mg q3w + metronomic (hn) | US$3,570 | 0.4× | 0.3× to 0.5× |
| United Kingdom | High income | Opdivo | US$1,448 (V) | Nivo 20 mg q2w (l2) | US$1,803 | 0.8× | 0.6× to 1.1× |
| Canada | High income | Keytruda | US$3,149 (V) | Pembro 200 mg q3w (nsclc) | US$1,630 | 1.9× | 1.5× to 2.3× |
| Canada | High income | Keytruda | US$3,149 (V) | Pembro 300 mg q6w (nsclc) | US$2,140 | 1.5× | 1.2× to 1.7× |
| Canada | High income | Keytruda | US$3,149 (V) | Pembro 100 mg q3w (nsclc) | US$2,640 | 1.2× | 0.9× to 1.4× |
| Canada | High income | Keytruda | US$3,149 (V) | Pembro 200 mg q3w + chemo (cervix) | US$1,021 | 3.1× | 2.4× to 3.7× |
| Canada | High income | Keytruda | US$3,149 (V) | Pembro 100 mg q3w + chemo (cervix) | US$1,386 | 2.3× | 1.7× to 2.8× |
| Canada | High income | Keytruda | US$3,149 (V) | Pembro 200 mg q3w (crc) | US$496 | 6.4× | 4.7× to 8.0× |
| Canada | High income | Keytruda | US$3,149 (V) | Pembro 100 mg q3w (crc) | US$634 | 5.0× | 3.5× to 6.5× |
| Australia | High income | Keytruda | US$2,398 (V) | Pembro 200 mg q3w (nsclc) | US$1,787 | 1.3× | 1.0× to 1.6× |
| Australia | High income | Keytruda | US$2,398 (V) | Pembro 300 mg q6w (nsclc) | US$2,352 | 1.0× | 0.8× to 1.2× |
| Australia | High income | Keytruda | US$2,398 (V) | Pembro 100 mg q3w (nsclc) | US$2,890 | 0.8× | 0.6× to 1.0× |
| Australia | High income | Keytruda | US$2,398 (V) | Pembro 200 mg q3w + chemo (cervix) | US$1,114 | 2.2× | 1.7× to 2.6× |
| Australia | High income | Keytruda | US$2,398 (V) | Pembro 100 mg q3w + chemo (cervix) | US$1,506 | 1.6× | 1.2× to 2.0× |
| Australia | High income | Keytruda | US$2,398 (V) | Pembro 200 mg q3w (crc) | US$539 | 4.4× | 3.3× to 5.6× |
| Australia | High income | Keytruda | US$2,398 (V) | Pembro 100 mg q3w (crc) | US$685 | 3.5× | 2.5× to 4.6× |
| Brazil | Upper-middle income | Keytruda | US$2,556 (V) | Pembro 200 mg q3w (nsclc) | US$303 | 8.4× | 4.6× to 12.1× |
| Brazil | Upper-middle income | Keytruda | US$2,556 (V) | Pembro 300 mg q6w (nsclc) | US$397 | 6.4× | 3.5× to 9.1× |
| Brazil | Upper-middle income | Keytruda | US$2,556 (V) | Pembro 100 mg q3w (nsclc) | US$488 | 5.2× | 2.8× to 7.6× |
| Brazil | Upper-middle income | Keytruda | US$2,556 (V) | Pembro 200 mg q3w + chemo (cervix) | US$191 | 13.4× | 7.1× to 19.5× |
| Brazil | Upper-middle income | Keytruda | US$2,556 (V) | Pembro 100 mg q3w + chemo (cervix) | US$258 | 9.9× | 5.1× to 14.9× |
| Brazil | Upper-middle income | Keytruda | US$2,556 (V) | Pembro 200 mg q3w (crc) | US$62 | 41.4× | 15.9× to 96.3× |
| Brazil | Upper-middle income | Keytruda | US$2,556 (V) | Pembro 100 mg q3w (crc) | US$56 | 45.8× | 12.7× to >100× |
| Brazil | Upper-middle income | Keytruda (proposed SUS price) | US$1,353 (V) | Pembro 200 mg q3w (nsclc) | US$303 | 4.5× | 2.4× to 6.4× |
| Brazil | Upper-middle income | Keytruda (proposed SUS price) | US$1,353 (V) | Pembro 300 mg q6w (nsclc) | US$397 | 3.4× | 1.9× to 4.8× |
| Brazil | Upper-middle income | Keytruda (proposed SUS price) | US$1,353 (V) | Pembro 100 mg q3w (nsclc) | US$488 | 2.8× | 1.5× to 4.0× |
| Brazil | Upper-middle income | Keytruda (proposed SUS price) | US$1,353 (V) | Pembro 200 mg q3w + chemo (cervix) | US$191 | 7.1× | 3.8× to 10.3× |
| Brazil | Upper-middle income | Keytruda (proposed SUS price) | US$1,353 (V) | Pembro 100 mg q3w + chemo (cervix) | US$258 | 5.2× | 2.7× to 7.9× |
| Brazil | Upper-middle income | Keytruda (proposed SUS price) | US$1,353 (V) | Pembro 200 mg q3w (crc) | US$62 | 21.9× | 8.4× to 51.0× |
| Brazil | Upper-middle income | Keytruda (proposed SUS price) | US$1,353 (V) | Pembro 100 mg q3w (crc) | US$56 | 24.3× | 6.7× to >100× |
| India | Lower-middle income | Keytruda | US$2,484 (V) | Pembro 200 mg q3w (nsclc) | US$5 | >100× | >100× to no positive value |
| India | Lower-middle income | Keytruda | US$2,484 (V) | Pembro 300 mg q6w (nsclc) | US$10 | >100× | >100× to no positive value |
| India | Lower-middle income | Keytruda | US$2,484 (V) | Pembro 100 mg q3w (nsclc) | US$4 | >100× | >100× to no positive value |
| India | Lower-middle income | Keytruda | US$2,484 (V) | Pembro 200 mg q3w + chemo (cervix) | US$4 | >100× | >100× to no positive value |
| India | Lower-middle income | Keytruda | US$2,484 (V) | Pembro 100 mg q3w + chemo (cervix) | US$0 | >100× | >100× to no positive value |
| India | Lower-middle income | Keytruda | US$2,484 (V) | Pembro 200 mg q3w (crc) | US$0 | no positive value | no positive value to no positive value |
| India | Lower-middle income | Keytruda | US$2,484 (V) | Pembro 100 mg q3w (crc) | US$0 | no positive value | no positive value to no positive value |
| India | Lower-middle income | Nivolumab biosimilar (Tishtha) | US$332 (V) | Nivo 3 mg/kg q2w (hn) | US$0 | no positive value | >100× to no positive value |
| India | Lower-middle income | Nivolumab biosimilar (Tishtha) | US$332 (V) | Nivo 20 mg q3w + metronomic (hn) | US$0 | no positive value | 22.0× to no positive value |
| India | Lower-middle income | Nivolumab biosimilar (Tishtha) | US$332 (V) | Nivo 20 mg q2w (l2) | US$0 | no positive value | no positive value to no positive value |
| Sri Lanka | Upper-middle income | Pembroxim (registered biosimilar) | US$1,500 (D) | Pembro 200 mg q3w (nsclc) | US$34 | 44.2× | 31.0× to >100× |
| Sri Lanka | Upper-middle income | Pembroxim (registered biosimilar) | US$1,500 (D) | Pembro 300 mg q6w (nsclc) | US$49 | 30.3× | 22.2× to 92.6× |
| Sri Lanka | Upper-middle income | Pembroxim (registered biosimilar) | US$1,500 (D) | Pembro 100 mg q3w (nsclc) | US$49 | 30.6× | 20.5× to >100× |
| Sri Lanka | Upper-middle income | Pembroxim (registered biosimilar) | US$1,500 (D) | Pembro 200 mg q3w + chemo (cervix) | US$21 | 73.1× | 49.9× to >100× |
| Sri Lanka | Upper-middle income | Pembroxim (registered biosimilar) | US$1,500 (D) | Pembro 100 mg q3w + chemo (cervix) | US$21 | 70.6× | 42.9× to no positive value |
| Sri Lanka | Upper-middle income | Pembroxim (registered biosimilar) | US$1,500 (D) | Pembro 200 mg q3w (crc) | US$0 | no positive value | no positive value to no positive value |
| Sri Lanka | Upper-middle income | Pembroxim (registered biosimilar) | US$1,500 (D) | Pembro 100 mg q3w (crc) | US$0 | no positive value | no positive value to no positive value |
| Sri Lanka | Upper-middle income | Opdivo | US$982 (D) | Nivo 3 mg/kg q2w (hn) | US$4 | >100× | >100× to no positive value |
| Sri Lanka | Upper-middle income | Opdivo | US$982 (D) | Nivo 20 mg q3w + metronomic (hn) | US$52 | 19.0× | 9.9× to no positive value |
| Sri Lanka | Upper-middle income | Opdivo | US$982 (D) | Nivo 20 mg q2w (l2) | US$0 | no positive value | 50.7× to no positive value |

Price bases and sources:

- United States, Keytruda: Medicare Part B payment limit (106% of average sales price), Q4 2026: US$62.253 per mg (HCPCS J9271). [CMS Medicare Part B ASP pricing file, October 2026 (J9271, J9299), as listed by hcpcs.codes](https://www.cms.gov/medicare/payment/part-b-drugs/asp-pricing-files)
- United States, Opdivo: Medicare Part B payment limit (106% of average sales price), Q4 2026: US$34.191 per mg (HCPCS J9299). [CMS Medicare Part B ASP pricing file, October 2026 (J9271, J9299), as listed by hcpcs.codes](https://www.cms.gov/medicare/payment/part-b-drugs/asp-pricing-files)
- United Kingdom, Keytruda: List price £2,630 per 100 mg excluding VAT (BNF, March 2026, quoted in NICE TA1145); NHS pays a confidential discount. [NICE TA1145, pembrolizumab list price (BNF, March 2026)](https://www.nice.org.uk/guidance/ta1145/chapter/2-Information-about-pembrolizumab)
- United Kingdom, Opdivo: List price £439 per 40 mg excluding VAT (BNF, November 2025, quoted in NICE TA1127), per 100 mg pro rata; NHS pays a confidential discount. [NICE TA1127, nivolumab list price (BNF, November 2025)](https://www.nice.org.uk/guidance/TA1127/chapter/2-information-about-nivolumab)
- Canada, Keytruda: Sponsor-submitted price CA$4,400 per 100 mg vial (CDA-AMC reimbursement review PC0385, 2025). [CDA-AMC Reimbursement Recommendation, pembrolizumab (Keytruda), PC0385, April 2025](https://www.cda-amc.ca/sites/default/files/DRR/2025/PC0385_Keytruda_FINAL_Recommendation.pdf)
- Australia, Keytruda: PBS dispensed price for maximum amount A$14,873.23 for 400 mg (item 13739D), per 100 mg; includes dispensing fees; the price the government pays may differ. [PBS Schedule, pembrolizumab 100 mg/4 mL, item 13739D](https://www.pbs.gov.au/medicine/item/13739D)
- Brazil, Keytruda: Maximum price for government purchase (PMVG 18%, CMED list of 7 Nov 2025), per 100 mg vial, quoted in Conitec report CP 40/2026. [Conitec, Relatório preliminar: pembrolizumabe em primeira linha de câncer de pulmão (CP 40/2026)](https://www.gov.br/conitec/pt-br/midias/consultas/relatorios/2026/relatorio-preliminar-pembrolizumabe-primeira-linha-de-cancer-de-pulmao-cp-40)
- Brazil, Keytruda (proposed SUS price): Manufacturer price proposed for SUS incorporation, R$7,560 per 100 mg vial (Conitec report CP 40/2026). [Conitec, Relatório preliminar: pembrolizumabe em primeira linha de câncer de pulmão (CP 40/2026)](https://www.gov.br/conitec/pt-br/midias/consultas/relatorios/2026/relatorio-preliminar-pembrolizumabe-primeira-linha-de-cancer-de-pulmao-cp-40)
- India, Keytruda: Maximum retail price ₹2,16,500 per 100 mg (NPPA revision, as reported). [NPPA ceiling/retail price for pembrolizumab, as reported (see app/data.js source list)](https://www.nppaindia.nic.in/)
- India, Nivolumab biosimilar (Tishtha): Launch price ₹28,950 per 100 mg (January 2026). [Zydus Tishtha (nivolumab biosimilar) launch price, January 2026 (see app/data.js source list)](https://www.zyduslife.com/)
- Sri Lanka, Pembroxim (registered biosimilar): Private-market price derived from the one-year course cost in Joseph et al. BMJ Oncol 2026 (2024 US$; dose count assumed). [Joseph et al. BMJ Oncology 2026;5:e001046, supplementary course costs](https://pmc.ncbi.nlm.nih.gov/articles/PMC13295783/)
- Sri Lanka, Opdivo: Private-market price derived from the neoadjuvant course cost in Joseph et al. BMJ Oncol 2026 (2024 US$; dose count assumed). [Joseph et al. BMJ Oncology 2026;5:e001046, supplementary course costs](https://pmc.ncbi.nlm.nih.gov/articles/PMC13295783/)

National thresholds, where published: United Kingdom, NICE £25,000–35,000 per QALY (from April 2026) = US$32,980–US$46,172; Brazil, Conitec reference R$120,000 per QALY (as applied in report CP 40/2026) = US$21,470. The Pichon-Riviere estimates for these countries are US$47,792 (United Kingdom) and US$10,656 (Brazil).

## Benchmark against a national HTA

Conitec (Brazil, 2026) found that first-line pembrolizumab in PD-L1-high lung cancer reaches its R$120,000 per QALY reference only with a price cut of 18–24% from R$7,560, i.e. at R$5,772–6,206 (US$1,033–US$1,110) per 100 mg. At the same threshold (US$21,470), Regimen Frontier gives US$647 with its default, conservative settings and US$1,279 trial-faithful. The national model sits between the two, which suggests the defaults understate value in settings that model lifetime benefit; use the trial-faithful column as the upper bound.

## All 174 countries

Value-based price per 100 mg at each country's central threshold; label-dose lung shows the range across the 25th–75th percentile threshold.

| Country | ISO3 | Income | Threshold per QALY (2025 US$) | Pembro 200 mg q3w, lung | Pembro 100 mg q3w, lung | Pembro + chemo, cervix | Nivo 3 mg/kg, head & neck | Nivo 20 mg + metronomic, head & neck | Nivo 20 mg q2w, 2nd line |
|---|---|---|---|---|---|---|---|---|---|
| Afghanistan | AFG | L | US$403 (US$127–US$633) | US$4 (US$0–US$11) | US$3 | US$4 | US$2 | US$26 | US$11 |
| Algeria | DZA | UM | US$2,643 (US$1,350–US$3,353) | US$64 (US$22–US$86) | US$98 | US$40 | US$13 | US$146 | US$49 |
| Angola | AGO | LM | US$582 (US$297–US$739) | US$4 (US$0–US$9) | US$1 | US$3 | US$0 | US$0 | US$0 |
| Antigua and Barbuda | ATG | H | US$7,936 (US$6,755–US$9,939) | US$188 (US$151–US$252) | US$289 | US$107 | US$18 | US$257 | US$0 |
| Argentina | ARG | UM | US$11,748 (US$8,569–US$20,676) | US$334 (US$233–US$618) | US$538 | US$210 | US$84 | US$896 | US$462 |
| Armenia | ARM | UM | US$6,243 (US$4,554–US$10,988) | US$176 (US$122–US$327) | US$283 | US$113 | US$48 | US$500 | US$269 |
| Australia | AUS | H | US$61,970 (US$52,744–US$77,614) | US$1,787 (US$1,494–US$2,285) | US$2,890 | US$1,114 | US$439 | US$4,670 | US$2,378 |
| Austria | AUT | H | US$58,405 (US$49,710–US$73,150) | US$1,689 (US$1,413–US$2,159) | US$2,734 | US$1,056 | US$420 | US$4,455 | US$2,296 |
| Azerbaijan | AZE | UM | US$2,293 (US$1,674–US$4,037) | US$50 (US$30–US$105) | US$74 | US$30 | US$6 | US$83 | US$0 |
| Bahamas The | BHS | H | US$20,063 (US$17,077–US$25,128) | US$521 (US$426–US$682) | US$820 | US$307 | US$84 | US$987 | US$245 |
| Bahrain | BHR | H | US$10,050 (US$8,554–US$12,588) | US$236 (US$188–US$317) | US$361 | US$131 | US$19 | US$284 | US$0 |
| Bangladesh | BGD | LM | US$450 (US$229–US$570) | US$0 (US$0–US$4) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Barbados | BRB | H | US$12,614 (US$10,737–US$15,798) | US$334 (US$274–US$435) | US$528 | US$201 | US$63 | US$710 | US$243 |
| Belarus | BLR | UM | US$4,731 (US$3,452–US$8,328) | US$121 (US$80–US$235) | US$189 | US$74 | US$24 | US$270 | US$95 |
| Belgium | BEL | H | US$55,699 (US$47,407–US$69,760) | US$1,614 (US$1,350–US$2,061) | US$2,613 | US$1,010 | US$404 | US$4,281 | US$2,222 |
| Belize | BLZ | UM | US$3,550 (US$2,589–US$6,247) | US$89 (US$59–US$175) | US$139 | US$56 | US$19 | US$209 | US$77 |
| Benin | BEN | LM | US$239 (US$122–US$303) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Bhutan | BTN | LM | US$1,128 (US$577–US$1,432) | US$17 (US$0–US$27) | US$22 | US$10 | US$0 | US$10 | US$0 |
| Bolivia | BOL | LM | US$2,379 (US$1,215–US$3,017) | US$56 (US$19–US$77) | US$87 | US$36 | US$12 | US$132 | US$44 |
| Bosnia and Herzegovina | BIH | UM | US$7,004 (US$5,109–US$12,326) | US$195 (US$135–US$365) | US$314 | US$124 | US$50 | US$530 | US$271 |
| Botswana | BWA | UM | US$6,139 (US$4,478–US$10,805) | US$164 (US$111–US$313) | US$260 | US$102 | US$37 | US$402 | US$175 |
| Brazil | BRA | UM | US$10,656 (US$7,774–US$18,756) | US$303 (US$211–US$560) | US$488 | US$191 | US$77 | US$819 | US$425 |
| Brunei Darussalam | BRN | H | US$6,939 (US$5,906–US$8,690) | US$114 (US$81–US$170) | US$151 | US$43 | US$0 | US$0 | US$0 |
| Bulgaria | BGR | H | US$8,426 (US$6,147–US$14,829) | US$229 (US$156–US$432) | US$364 | US$142 | US$51 | US$557 | US$245 |
| Burkina Faso | BFA | L | US$230 (US$72–US$361) | US$0 (US$0–US$1) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Burundi | BDI | L | US$111 (US$35–US$174) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$4 | US$0 |
| Cabo Verde | CPV | UM | US$1,749 (US$893–US$2,219) | US$36 (US$9–US$51) | US$54 | US$23 | US$5 | US$66 | US$2 |
| Cambodia | KHM | LM | US$1,075 (US$549–US$1,364) | US$21 (US$4–US$30) | US$31 | US$15 | US$5 | US$59 | US$19 |
| Cameroon | CMR | LM | US$417 (US$213–US$529) | US$1 (US$0–US$4) | US$0 | US$1 | US$0 | US$0 | US$0 |
| Canada | CAN | H | US$56,212 (US$47,842–US$70,402) | US$1,630 (US$1,364–US$2,082) | US$2,640 | US$1,021 | US$410 | US$4,336 | US$2,258 |
| Central African Republic | CAF | L | US$179 (US$57–US$282) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$3 | US$0 |
| Chad | TCD | L | US$132 (US$42–US$209) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Chile | CHL | H | US$14,881 (US$12,666–US$18,637) | US$418 (US$348–US$538) | US$672 | US$260 | US$100 | US$1,068 | US$518 |
| China | CHN | UM | US$6,552 (US$4,779–US$11,531) | US$168 (US$111–US$326) | US$263 | US$101 | US$31 | US$350 | US$108 |
| Colombia | COL | UM | US$6,085 (US$4,439–US$10,710) | US$165 (US$113–US$312) | US$263 | US$104 | US$39 | US$424 | US$199 |
| Comoros | COM | LM | US$608 (US$310–US$771) | US$7 (US$0–US$12) | US$7 | US$6 | US$1 | US$17 | US$0 |
| Congo Dem. Rep. | COD | L | US$110 (US$35–US$173) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Congo Rep. | COG | LM | US$431 (US$220–US$547) | US$0 (US$0–US$2) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Costa Rica | CRI | H | US$12,037 (US$8,781–US$21,187) | US$334 (US$230–US$625) | US$535 | US$208 | US$78 | US$838 | US$393 |
| Cote d'Ivoire | CIV | LM | US$548 (US$280–US$695) | US$2 (US$0–US$7) | US$0 | US$2 | US$0 | US$0 | US$0 |
| Croatia | HRV | H | US$10,987 (US$9,351–US$13,760) | US$292 (US$240–US$381) | US$463 | US$177 | US$58 | US$646 | US$240 |
| Cuba | CUB | UM | US$13,396 (US$9,772–US$23,577) | US$389 (US$274–US$713) | US$630 | US$248 | US$105 | US$1,098 | US$603 |
| Cyprus | CYP | H | US$21,309 (US$18,136–US$26,689) | US$576 (US$475–US$747) | US$917 | US$348 | US$114 | US$1,269 | US$481 |
| Czechia | CZE | H | US$19,834 (US$16,881–US$24,840) | US$547 (US$453–US$707) | US$876 | US$336 | US$119 | US$1,300 | US$566 |
| Denmark | DNK | H | US$66,070 (US$56,234–US$82,750) | US$1,902 (US$1,589–US$2,432) | US$3,074 | US$1,184 | US$463 | US$4,936 | US$2,493 |
| Djibouti | DJI | LM | US$574 (US$293–US$729) | US$0 (US$0–US$5) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Dominican Republic | DOM | UM | US$5,975 (US$4,358–US$10,515) | US$155 (US$104–US$300) | US$245 | US$95 | US$31 | US$351 | US$130 |
| Ecuador | ECU | UM | US$5,975 (US$4,358–US$10,517) | US$162 (US$111–US$307) | US$259 | US$102 | US$39 | US$419 | US$198 |
| Egypt Arab Rep. | EGY | LM | US$1,476 (US$753–US$1,871) | US$30 (US$7–US$42) | US$43 | US$19 | US$4 | US$56 | US$1 |
| El Salvador | SLV | UM | US$2,976 (US$1,519–US$3,774) | US$74 (US$27–US$99) | US$114 | US$46 | US$16 | US$175 | US$65 |
| Equatorial Guinea | GNQ | UM | US$2,317 (US$1,691–US$4,079) | US$39 (US$19–US$95) | US$52 | US$19 | US$0 | US$0 | US$0 |
| Estonia | EST | H | US$16,833 (US$14,327–US$21,082) | US$452 (US$372–US$587) | US$718 | US$273 | US$88 | US$990 | US$367 |
| Eswatini | SWZ | LM | US$2,289 (US$1,169–US$2,903) | US$53 (US$17–US$72) | US$80 | US$33 | US$10 | US$113 | US$28 |
| Ethiopia | ETH | L | US$156 (US$49–US$244) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Fiji | FJI | UM | US$2,553 (US$1,862–US$4,492) | US$54 (US$32–US$115) | US$79 | US$31 | US$4 | US$66 | US$0 |
| Finland | FIN | H | US$49,647 (US$42,255–US$62,181) | US$1,414 (US$1,179–US$1,813) | US$2,281 | US$877 | US$334 | US$3,583 | US$1,748 |
| France | FRA | H | US$50,379 (US$42,878–US$63,097) | US$1,465 (US$1,226–US$1,869) | US$2,373 | US$919 | US$372 | US$3,927 | US$2,065 |
| Gabon | GAB | UM | US$2,342 (US$1,708–US$4,122) | US$42 (US$22–US$98) | US$58 | US$21 | US$0 | US$0 | US$0 |
| Gambia The | GMB | L | US$157 (US$49–US$248) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Georgia | GEO | UM | US$3,474 (US$2,534–US$6,115) | US$88 (US$58–US$172) | US$137 | US$55 | US$19 | US$210 | US$81 |
| Germany | DEU | H | US$59,767 (US$50,868–US$74,855) | US$1,742 (US$1,459–US$2,222) | US$2,824 | US$1,093 | US$444 | US$4,690 | US$2,480 |
| Ghana | GHA | LM | US$638 (US$326–US$810) | US$5 (US$0–US$11) | US$4 | US$4 | US$0 | US$0 | US$0 |
| Greece | GRC | H | US$16,631 (US$14,156–US$20,830) | US$460 (US$381–US$593) | US$735 | US$283 | US$102 | US$1,108 | US$493 |
| Grenada | GRD | UM | US$6,215 (US$4,533–US$10,937) | US$155 (US$102–US$306) | US$242 | US$93 | US$25 | US$298 | US$68 |
| Guatemala | GTM | UM | US$3,406 (US$2,485–US$5,995) | US$86 (US$56–US$168) | US$134 | US$54 | US$18 | US$203 | US$77 |
| Guinea | GIN | LM | US$241 (US$76–US$378) | US$0 (US$0–US$1) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Guinea-Bissau | GNB | L | US$319 (US$99–US$500) | US$0 (US$0–US$6) | US$0 | US$2 | US$1 | US$9 | US$0 |
| Guyana | GUY | H | US$3,947 (US$2,879–US$6,946) | US$96 (US$62–US$192) | US$149 | US$58 | US$16 | US$194 | US$48 |
| Haiti | HTI | LM | US$329 (US$103–US$516) | US$0 (US$0–US$5) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Honduras | HND | LM | US$2,019 (US$1,031–US$2,560) | US$48 (US$17–US$65) | US$74 | US$31 | US$11 | US$126 | US$51 |
| Hungary | HUN | H | US$10,855 (US$9,239–US$13,595) | US$284 (US$233–US$371) | US$448 | US$170 | US$52 | US$591 | US$190 |
| Iceland | ISL | H | US$71,050 (US$60,472–US$88,987) | US$2,030 (US$1,694–US$2,601) | US$3,276 | US$1,258 | US$481 | US$5,156 | US$2,529 |
| India | IND | LM | US$613 (US$314–US$778) | US$5 (US$0–US$11) | US$4 | US$4 | US$0 | US$0 | US$0 |
| Indonesia | IDN | UM | US$1,395 (US$1,017–US$2,456) | US$23 (US$11–US$57) | US$31 | US$13 | US$0 | US$12 | US$0 |
| Iran Islamic Rep. | IRN | UM | US$5,920 (US$4,318–US$10,421) | US$169 (US$118–US$313) | US$273 | US$110 | US$48 | US$502 | US$283 |
| Iraq | IRQ | UM | US$2,859 (US$2,085–US$5,032) | US$64 (US$39–US$133) | US$96 | US$38 | US$8 | US$104 | US$0 |
| Ireland | IRL | H | US$61,566 (US$52,400–US$77,109) | US$1,687 (US$1,396–US$2,182) | US$2,695 | US$1,019 | US$338 | US$3,758 | US$1,482 |
| Israel | ISR | H | US$38,586 (US$32,841–US$48,326) | US$1,078 (US$896–US$1,388) | US$1,731 | US$661 | US$238 | US$2,592 | US$1,165 |
| Italy | ITA | H | US$33,191 (US$28,249–US$41,570) | US$939 (US$782–US$1,206) | US$1,512 | US$581 | US$219 | US$2,355 | US$1,128 |
| Jamaica | JAM | UM | US$3,871 (US$2,823–US$6,811) | US$98 (US$65–US$192) | US$153 | US$61 | US$20 | US$228 | US$84 |
| Japan | JPN | H | US$49,351 (US$42,003–US$61,810) | US$1,432 (US$1,198–US$1,828) | US$2,319 | US$897 | US$361 | US$3,821 | US$1,996 |
| Jordan | JOR | UM | US$3,892 (US$2,840–US$6,852) | US$102 (US$68–US$196) | US$161 | US$65 | US$24 | US$261 | US$118 |
| Kazakhstan | KAZ | UM | US$3,191 (US$2,327–US$5,615) | US$62 (US$35–US$139) | US$89 | US$33 | US$0 | US$16 | US$0 |
| Kenya | KEN | LM | US$771 (US$393–US$977) | US$11 (US$0–US$17) | US$13 | US$7 | US$1 | US$18 | US$0 |
| Kiribati | KIR | LM | US$1,832 (US$936–US$2,323) | US$46 (US$17–US$61) | US$71 | US$31 | US$13 | US$141 | US$74 |
| Korea Rep. | KOR | H | US$29,322 (US$24,956–US$36,724) | US$822 (US$683–US$1,058) | US$1,320 | US$506 | US$186 | US$2,014 | US$930 |
| Kuwait | KWT | H | US$16,854 (US$14,344–US$21,108) | US$423 (US$343–US$558) | US$660 | US$244 | US$55 | US$694 | US$70 |
| Kyrgyz Republic | KGZ | LM | US$579 (US$296–US$735) | US$6 (US$0–US$11) | US$6 | US$5 | US$1 | US$15 | US$0 |
| Lao PDR | LAO | LM | US$622 (US$317–US$790) | US$4 (US$0–US$9) | US$1 | US$2 | US$0 | US$0 | US$0 |
| Latvia | LVA | H | US$11,798 (US$10,041–US$14,776) | US$309 (US$253–US$404) | US$489 | US$186 | US$56 | US$642 | US$206 |
| Lebanon | LBN | LM | US$8,882 (US$6,479–US$15,631) | US$251 (US$174–US$465) | US$403 | US$159 | US$64 | US$680 | US$352 |
| Lesotho | LSO | LM | US$992 (US$507–US$1,259) | US$20 (US$5–US$29) | US$29 | US$15 | US$6 | US$66 | US$29 |
| Liberia | LBR | L | US$309 (US$97–US$486) | US$0 (US$0–US$6) | US$0 | US$2 | US$1 | US$11 | US$0 |
| Lithuania | LTU | H | US$14,090 (US$11,992–US$17,646) | US$377 (US$310–US$490) | US$599 | US$228 | US$74 | US$828 | US$307 |
| Luxembourg | LUX | H | US$69,969 (US$59,552–US$87,633) | US$1,851 (US$1,520–US$2,413) | US$2,930 | US$1,091 | US$310 | US$3,597 | US$1,010 |
| Madagascar | MDG | L | US$122 (US$39–US$193) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Malawi | MWI | L | US$173 (US$54–US$272) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Malaysia | MYS | UM | US$5,470 (US$3,991–US$9,627) | US$129 (US$82–US$262) | US$198 | US$75 | US$15 | US$198 | US$0 |
| Maldives | MDV | UM | US$10,789 (US$7,870–US$18,989) | US$301 (US$208–US$562) | US$484 | US$189 | US$73 | US$779 | US$380 |
| Mali | MLI | L | US$174 (US$54–US$272) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Malta | MLT | H | US$28,666 (US$24,398–US$35,902) | US$803 (US$668–US$1,034) | US$1,291 | US$495 | US$182 | US$1,969 | US$909 |
| Mauritania | MRT | LM | US$489 (US$249–US$620) | US$2 (US$0–US$6) | US$0 | US$2 | US$0 | US$0 | US$0 |
| Mauritius | MUS | UM | US$6,969 (US$5,931–US$8,728) | US$178 (US$145–US$234) | US$280 | US$107 | US$32 | US$366 | US$108 |
| Mexico | MEX | UM | US$6,566 (US$4,789–US$11,555) | US$169 (US$112–US$328) | US$265 | US$102 | US$31 | US$357 | US$115 |
| Micronesia Fed. Sts. | FSM | UM | US$4,091 (US$2,089–US$5,188) | US$111 (US$47–US$146) | US$176 | US$71 | US$29 | US$308 | US$157 |
| Moldova | MDA | UM | US$2,725 (US$1,392–US$3,457) | US$64 (US$22–US$88) | US$99 | US$40 | US$12 | US$137 | US$36 |
| Mongolia | MNG | UM | US$1,584 (US$808–US$2,009) | US$29 (US$4–US$42) | US$40 | US$17 | US$1 | US$24 | US$0 |
| Montenegro | MNE | UM | US$9,155 (US$6,678–US$16,114) | US$255 (US$176–US$476) | US$409 | US$160 | US$62 | US$664 | US$326 |
| Morocco | MAR | LM | US$1,924 (US$982–US$2,440) | US$43 (US$13–US$59) | US$65 | US$27 | US$8 | US$95 | US$23 |
| Mozambique | MOZ | L | US$228 (US$72–US$359) | US$0 (US$0–US$2) | US$0 | US$1 | US$1 | US$7 | US$0 |
| Myanmar | MMR | LM | US$533 (US$272–US$675) | US$5 (US$0–US$10) | US$4 | US$5 | US$1 | US$14 | US$0 |
| Namibia | NAM | LM | US$4,390 (US$3,202–US$7,726) | US$116 (US$78–US$222) | US$183 | US$73 | US$27 | US$293 | US$130 |
| Nepal | NPL | LM | US$520 (US$266–US$660) | US$5 (US$0–US$10) | US$4 | US$5 | US$1 | US$16 | US$0 |
| Netherlands | NLD | H | US$59,340 (US$50,506–US$74,320) | US$1,711 (US$1,430–US$2,188) | US$2,767 | US$1,067 | US$421 | US$4,472 | US$2,278 |
| New Zealand | NZL | H | US$47,167 (US$40,146–US$59,075) | US$1,354 (US$1,130–US$1,733) | US$2,187 | US$843 | US$329 | US$3,508 | US$1,764 |
| Nicaragua | NIC | LM | US$1,631 (US$832–US$2,068) | US$38 (US$13–US$52) | US$58 | US$25 | US$10 | US$107 | US$47 |
| Niger | NER | L | US$173 (US$54–US$272) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Nigeria | NGA | LM | US$471 (US$241–US$597) | US$0 (US$0–US$4) | US$0 | US$0 | US$0 | US$0 | US$0 |
| North Macedonia | MKD | UM | US$5,498 (US$4,010–US$9,675) | US$148 (US$100–US$281) | US$235 | US$93 | US$35 | US$375 | US$172 |
| Norway | NOR | H | US$91,004 (US$77,456–US$113,978) | US$2,642 (US$2,211–US$3,373) | US$4,279 | US$1,651 | US$660 | US$6,995 | US$3,630 |
| Oman | OMN | H | US$6,901 (US$5,875–US$8,644) | US$155 (US$122–US$210) | US$233 | US$84 | US$7 | US$144 | US$0 |
| Pakistan | PAK | LM | US$377 (US$193–US$477) | US$0 (US$0–US$3) | US$0 | US$1 | US$0 | US$0 | US$0 |
| Panama | PAN | H | US$12,615 (US$10,738–US$15,800) | US$343 (US$283–US$444) | US$547 | US$210 | US$73 | US$804 | US$338 |
| Papua New Guinea | PNG | LM | US$568 (US$290–US$720) | US$1 (US$0–US$6) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Paraguay | PRY | UM | US$4,617 (US$3,367–US$8,125) | US$122 (US$82–US$233) | US$193 | US$76 | US$28 | US$305 | US$134 |
| Peru | PER | UM | US$4,448 (US$3,244–US$7,828) | US$111 (US$73–US$219) | US$173 | US$68 | US$20 | US$233 | US$69 |
| Philippines | PHL | UM | US$1,392 (US$710–US$1,764) | US$25 (US$4–US$37) | US$36 | US$15 | US$2 | US$33 | US$0 |
| Poland | POL | H | US$10,564 (US$8,991–US$13,231) | US$277 (US$227–US$362) | US$438 | US$167 | US$51 | US$585 | US$194 |
| Portugal | PRT | H | US$24,611 (US$20,947–US$30,823) | US$700 (US$584–US$898) | US$1,129 | US$436 | US$169 | US$1,804 | US$894 |
| Qatar | QAT | H | US$20,442 (US$17,398–US$25,601) | US$440 (US$344–US$605) | US$655 | US$222 | US$0 | US$101 | US$0 |
| Romania | ROU | H | US$7,444 (US$6,335–US$9,324) | US$188 (US$152–US$247) | US$293 | US$111 | US$30 | US$357 | US$82 |
| Russian Federation | RUS | H | US$7,711 (US$5,624–US$13,570) | US$200 (US$134–US$387) | US$315 | US$121 | US$38 | US$427 | US$142 |
| Rwanda | RWA | L | US$320 (US$101–US$501) | US$0 (US$0–US$6) | US$0 | US$2 | US$0 | US$7 | US$0 |
| Samoa | WSM | UM | US$3,337 (US$2,434–US$5,873) | US$84 (US$56–US$165) | US$132 | US$53 | US$19 | US$206 | US$83 |
| Sao Tome and Principe | STP | LM | US$1,044 (US$533–US$1,324) | US$19 (US$3–US$28) | US$27 | US$13 | US$4 | US$45 | US$6 |
| Saudi Arabia | SAU | H | US$13,680 (US$11,643–US$17,134) | US$351 (US$286–US$461) | US$551 | US$207 | US$55 | US$656 | US$151 |
| Senegal | SEN | LM | US$550 (US$281–US$698) | US$5 (US$0–US$10) | US$4 | US$4 | US$0 | US$10 | US$0 |
| Serbia | SRB | UM | US$7,839 (US$5,718–US$13,797) | US$218 (US$150–US$407) | US$349 | US$137 | US$54 | US$575 | US$285 |
| Seychelles | SYC | H | US$8,479 (US$7,217–US$10,619) | US$206 (US$166–US$274) | US$319 | US$119 | US$25 | US$322 | US$8 |
| Sierra Leone | SLE | L | US$205 (US$64–US$322) | US$0 (US$0–US$1) | US$0 | US$0 | US$0 | US$4 | US$0 |
| Singapore | SGP | H | US$29,477 (US$25,089–US$36,918) | US$720 (US$580–US$956) | US$1,114 | US$402 | US$68 | US$956 | US$0 |
| Slovak Republic | SVK | H | US$13,921 (US$11,849–US$17,435) | US$372 (US$307–US$484) | US$591 | US$225 | US$73 | US$818 | US$304 |
| Slovenia | SVN | H | US$24,574 (US$20,914–US$30,777) | US$690 (US$574–US$887) | US$1,109 | US$426 | US$159 | US$1,711 | US$803 |
| Solomon Islands | SLB | LM | US$1,235 (US$631–US$1,567) | US$24 (US$5–US$35) | US$34 | US$16 | US$4 | US$53 | US$7 |
| South Africa | ZAF | UM | US$5,682 (US$4,146–US$10,000) | US$152 (US$103–US$289) | US$241 | US$95 | US$34 | US$376 | US$165 |
| Spain | ESP | H | US$31,146 (US$26,509–US$39,009) | US$888 (US$740–US$1,138) | US$1,432 | US$553 | US$214 | US$2,283 | US$1,132 |
| Sri Lanka | LKA | UM | US$1,699 (US$868–US$2,155) | US$34 (US$7–US$48) | US$49 | US$21 | US$4 | US$52 | US$0 |
| St. Lucia | LCA | UM | US$6,392 (US$4,663–US$11,252) | US$158 (US$103–US$313) | US$246 | US$94 | US$24 | US$290 | US$54 |
| St. Vincent and the Grenadines | VCT | UM | US$4,139 (US$3,020–US$7,285) | US$97 (US$62–US$198) | US$149 | US$57 | US$13 | US$164 | US$11 |
| Sudan | SDN | L | US$262 (US$83–US$412) | US$0 (US$0–US$3) | US$0 | US$1 | US$0 | US$3 | US$0 |
| Suriname | SUR | UM | US$7,235 (US$5,278–US$12,733) | US$200 (US$138–US$375) | US$321 | US$126 | US$50 | US$530 | US$263 |
| Sweden | SWE | H | US$64,195 (US$54,638–US$80,402) | US$1,867 (US$1,562–US$2,382) | US$3,025 | US$1,169 | US$472 | US$4,987 | US$2,614 |
| Switzerland | CHE | H | US$110,578 (US$94,116–US$138,495) | US$3,235 (US$2,711–US$4,123) | US$5,249 | US$2,030 | US$828 | US$8,732 | US$4,643 |
| Tajikistan | TJK | LM | US$395 (US$125–US$622) | US$2 (US$0–US$9) | US$0 | US$3 | US$1 | US$12 | US$0 |
| Tanzania | TZA | LM | US$354 (US$181–US$450) | US$0 (US$0–US$3) | US$0 | US$1 | US$0 | US$2 | US$0 |
| Thailand | THA | UM | US$3,663 (US$2,672–US$6,446) | US$83 (US$52–US$172) | US$126 | US$49 | US$9 | US$126 | US$0 |
| Timor-Leste | TLS | LM | US$880 (US$450–US$1,116) | US$15 (US$2–US$23) | US$21 | US$11 | US$3 | US$40 | US$7 |
| Togo | TGO | LM | US$267 (US$84–US$419) | US$0 (US$0–US$3) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Tonga | TON | UM | US$2,701 (US$1,970–US$4,754) | US$62 (US$39–US$128) | US$95 | US$38 | US$10 | US$123 | US$23 |
| Trinidad and Tobago | TTO | H | US$11,231 (US$9,559–US$14,067) | US$294 (US$241–US$384) | US$464 | US$176 | US$53 | US$611 | US$196 |
| Tunisia | TUN | LM | US$2,452 (US$1,252–US$3,110) | US$59 (US$21–US$80) | US$91 | US$37 | US$12 | US$140 | US$49 |
| Turkiye | TUR | UM | US$4,962 (US$3,619–US$8,732) | US$121 (US$78–US$241) | US$186 | US$71 | US$18 | US$219 | US$35 |
| Turkmenistan | TKM | UM | US$5,312 (US$3,875–US$9,348) | US$137 (US$91–US$265) | US$214 | US$84 | US$27 | US$304 | US$107 |
| Uganda | UGA | L | US$175 (US$55–US$276) | US$0 (US$0–US$0) | US$0 | US$0 | US$0 | US$0 | US$0 |
| Ukraine | UKR | UM | US$2,383 (US$1,216–US$3,022) | US$56 (US$19–US$77) | US$86 | US$36 | US$11 | US$130 | US$42 |
| United Arab Emirates | ARE | H | US$20,009 (US$17,030–US$25,060) | US$490 (US$395–US$651) | US$759 | US$276 | US$51 | US$688 | US$0 |
| United Kingdom | GBR | H | US$47,792 (US$40,677–US$59,856) | US$1,373 (US$1,147–US$1,757) | US$2,219 | US$856 | US$335 | US$3,570 | US$1,803 |
| United States | USA | H | US$120,838 (US$102,848–US$151,341) | US$3,626 (US$3,054–US$4,597) | US$5,919 | US$2,309 | US$1,005 | US$10,447 | US$5,979 |
| Uruguay | URY | H | US$17,602 (US$14,982–US$22,045) | US$495 (US$412–US$637) | US$796 | US$308 | US$117 | US$1,256 | US$605 |
| Uzbekistan | UZB | LM | US$938 (US$479–US$1,190) | US$16 (US$2–US$24) | US$23 | US$11 | US$3 | US$40 | US$5 |
| Vanuatu | VUT | LM | US$1,072 (US$547–US$1,359) | US$16 (US$0–US$25) | US$21 | US$10 | US$0 | US$9 | US$0 |
| Vietnam | VNM | UM | US$1,883 (US$961–US$2,388) | US$41 (US$12–US$57) | US$62 | US$26 | US$7 | US$86 | US$16 |
| Zambia | ZMB | LM | US$622 (US$319–US$790) | US$8 (US$0–US$13) | US$9 | US$6 | US$2 | US$23 | US$0 |
| Zimbabwe | ZWE | LM | US$879 (US$448–US$1,114) | US$16 (US$2–US$24) | US$22 | US$12 | US$4 | US$49 | US$16 |

## Limits

- Clinical inputs come from the reference case for every country; survival, case mix and treatment duration differ between health systems.
- Thresholds are model-based estimates with wide ranges; for countries with an official threshold, report both.
- Public prices are list, ceiling or private-market prices. Confidential discounts (as in the UK, Australia and Canada) and tender prices are usually lower, so price ÷ value overstates the gap there.
- Reduced doses are off-label. Regimens without their own trial rest on judged priors; low-dose nivolumab with metronomic chemotherapy rests on a single-centre trial (shrunk).
- Not clinical advice.

## Sources

- [Pichon-Riviere A, et al. Determining the efficiency path to universal health coverage: cost-effectiveness thresholds for 174 countries. Lancet Glob Health 2023;11:e833–42 (Supplementary Table 3)](https://pubmed.ncbi.nlm.nih.gov/37202020/)
- [World Bank income classification, latest year, as published by Our World in Data](https://ourworldindata.org/grapher/world-bank-income-groups)
- [US CPI-U, all items, not seasonally adjusted (FRED CPIAUCNS)](https://fred.stlouisfed.org/series/CPIAUCNS)
- [Exchange rates, 2025 annual averages (FRED: AEXUSUK 1.3192, AEXCAUS 1.3973, AEXUSAL 0.6450, AEXBZUS 5.5891, AEXINUS 87.1468)](https://fred.stlouisfed.org/categories/94)
