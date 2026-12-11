# Regimen Frontier

**Which cancer immunotherapy regimens should a health system fund, at what price, and which evidence gaps are worth closing first?**

Most value assessment treats a cancer drug at its labelled dose as the unit of decision. Regimen Frontier treats the **regimen** as the unit: drug × indication × dose × schedule × product (originator or biosimilar).

Under a budget and an opportunity-cost threshold, it finds:

- the health-maximising portfolio;
- the health lost by funding label doses only;
- a value-based price per 100 mg for every regimen;
- the value of information for each evidence gap, which shows which trial is worth running;
- what drives each price.

It is for payers, health technology assessment analysts, procurement teams, researchers and research funders. **It is a policy and research tool, not clinical advice. It must not be used to choose a dose for an individual patient.**

## What the plugin does

This plugin gives Claude a skill and three reference files:

- **Results.** The worked example's results, computed by the tested open-source engine.
- **Inputs.** Every input with its source and a tag: verified, derived, assumption or scenario.
- **Methods.** How the model works.

Claude reports those computed numbers exactly and does not estimate engine results itself. For other countries, prices or settings, Claude points you to the free interactive tool, which runs the same engine in your browser: https://claude.ai/artifact/XhhrRA2aWebwFecijFNpoH

Example questions:

- "Using Regimen Frontier, which immunotherapy regimens would Sri Lanka fund with US$3 million a year at 1× GDP per capita?"
- "What is low-dose biosimilar nivolumab for head and neck cancer worth per 100 mg, and what drives that number?"
- "How much health is lost if we fund only label-dose pembrolizumab, at 3× GDP per capita?"
- "Which dose-optimisation trial has the highest value of information in this example?"
- "What would I need to collect to run this for my country?"

## About the worked example

The worked example is for Sri Lanka. **It demonstrates the method; it is not a finding about Sri Lanka.** Its weakest parts are:

- **Assumed inputs.** Eligible-patient fractions, treatment durations and the exchange rate are assumptions.
- **Reduced-dose priors.** These are the author's judgement and have not been formally elicited.
- **Single-centre evidence.** The most attractive low-dose regimen rests on a single-centre trial. Its effect is shrunk for that reason, and replicating that trial is the top research priority.
- **Prices.** These are Indian list prices; public tender prices are usually lower.

## Data and privacy

This plugin contains only text and one image. It:

- runs no code;
- makes no network requests;
- sends nothing to the author or anyone else;
- stores nothing.

It does not handle personal or patient-level data.

## Source, tests and support

- **Engine and tests.** https://github.com/tilanka95/regimen-frontier. The engine has 61 automated checks, including an optimiser-versus-brute-force comparison. The repository also includes an independent re-implementation and a command-line runner.
- **Support.** https://github.com/tilanka95/regimen-frontier/issues
- **Licence.** MIT.
- **Author.** Tilanka Kalanapriya Dahanayake, Sungkyunkwan University. No funding; no conflicts of interest.
