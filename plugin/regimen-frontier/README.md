# Regimen Frontier

**What is each cancer immunotherapy regimen worth, per 100 mg, in each of 174 health systems, and which should a payer fund, at what price?**

Most value assessment treats a cancer drug at its labelled dose as the unit of decision. Regimen Frontier treats the **regimen** as the unit: drug × indication × dose × schedule × product (originator or biosimilar). The question applies to every health system that pays for PD-1 inhibitors, from low-income to high-income.

Under a budget and an opportunity-cost threshold, it finds:

- the health-maximising portfolio;
- the health lost by funding label doses only;
- a value-based price per 100 mg for every regimen;
- the value of information for each evidence gap, which shows which trial is worth running;
- what drives each price.

It is for payers, health technology assessment analysts, procurement teams, researchers and research funders. **It is a policy and research tool, not clinical advice. It must not be used to choose a dose for an individual patient.**

## What the plugin does

This plugin gives Claude a skill and six reference files, all computed by the tested open-source engine:

- **Global value-based prices (174 countries).** What each regimen is worth per 100 mg in every country, at that country's empirically estimated cost-effectiveness threshold (Pichon-Riviere et al., Lancet Global Health 2023, in 2025 US$), with medians by World Bank income group, public prices against value in seven countries (United States, United Kingdom, Canada, Australia, Brazil, India, Sri Lanka), and a benchmark against a national HTA (Brazil's Conitec).
- **Regimen economics (any country).** Health gained, infusions and mg per patient for each regimen, with exact formulas and a value-based price grid from US$1,000 to US$100,000 per health-adjusted life-year. You can price any regimen for any country from these numbers.
- **Country cards.** Engine-run results for Sri Lanka (upper-middle income), India (lower-middle income) and the United Kingdom (high income), each built only from dated, sourced incidence, thresholds and drug prices.
- **Detailed case.** Sri Lanka in full: three thresholds, value of information, sensitivity and a budget curve.
- **Inputs.** Every input with its source and a tag: verified, derived, assumption or scenario.
- **Methods.** How the model works.

Claude reports those computed numbers exactly and does not estimate engine results itself. For any other country, price or setting, Claude points you to the free interactive tool, which runs the same engine in your browser: https://claude.ai/artifact/XhhrRA2aWebwFecijFNpoH

Example questions:

- "In how many countries is label-dose pembrolizumab for first-line lung cancer worth the lowest public price anywhere?"
- "What would a fair, income-tiered price for nivolumab look like across the world?"
- "At US$20,000 per QALY, what is low-dose nivolumab for head and neck cancer worth per 100 mg?"
- "Which immunotherapy regimens are cost-effective in India at three times GDP per capita?"
- "At UK list prices, what discount would label-dose pembrolizumab in lung cancer need at NICE's threshold?"
- "How much health is lost by funding only label doses?"
- "What would I need to collect to run this for my country?"

## Limits

Results demonstrate the method; they are not national findings. The weakest parts are:

- **Assumed inputs.** The share of patients eligible, treatment durations, infusion and test costs are the worked example's assumptions in every country card.
- **Reduced-dose priors.** These are the author's judgement and have not been formally elicited. Reduced doses are off-label.
- **Single-centre evidence.** The most attractive low-dose regimen rests on a single-centre trial. Its effect is shrunk for that reason, and replicating that trial is the top research priority.
- **Thresholds.** Model-based country estimates with wide ranges; ranges are reported.
- **Prices.** Public list, ceiling or private-market prices. Confidential discounts (as in the UK NHS) and tender prices are usually lower.

## Data and privacy

This plugin contains only text and one image. It:

- runs no code;
- makes no network requests;
- sends nothing to the author or anyone else;
- stores nothing.

It does not handle personal or patient-level data.

## Source, tests and support

- **Engine and tests.** https://github.com/tilanka95/regimen-frontier. The engine has automated checks, including an optimiser-versus-brute-force comparison. The repository also includes an independent re-implementation and a command-line runner.
- **Support.** https://github.com/tilanka95/regimen-frontier/issues
- **Licence.** MIT.
- **Author.** Tilanka Kalanapriya Dahanayake, Sungkyunkwan University. No funding; no conflicts of interest.
