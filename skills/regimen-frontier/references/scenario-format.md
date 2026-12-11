# Scenario file format

A scenario is a JSON file passed with `--scenario`. It changes the bundled Sri Lanka worked example; it does not replace it.

## How items are matched

Lists are matched by `id`:

- **An item whose `id` already exists** changes only the fields you give.
- **An item with a new `id`** is added.
- **Ids listed under `remove`** are dropped.

Run `node rf.js inputs --json` to see every id and field.

The browser tool's **Copy scenario** export, which has the shape `{"P": {...}, "model": {...}}`, is also accepted as it is.

## Fields

```json
{
  "country": "Name shown in the output",
  "defaults": { "budget": 3000000, "threshold": 3815, "adminPerCycle": 25, "weightKg": 60 },
  "indications": [ { "id": "nsclc", "name": "...", "N": 250, "testCostPerTreated": 200, "prov": "source" } ],
  "effects": [ ... ],
  "products": [ { "id": "pembro_orig", "name": "...", "kind": "V", "available": true, "vials": [ { "mg": 100, "usd": 2460 } ], "prov": "source" } ],
  "regimens": [ ... ],
  "remove": { "indications": [], "effects": [], "products": [], "regimens": [] }
}
```

### Indication

| Field | Meaning |
|---|---|
| `N` | Eligible, treatable patients per year. |
| `testCostPerTreated` | Biomarker test cost divided by the share who test positive, in US$. |

### Product

| Field | Meaning |
|---|---|
| `vials` | Each vial size in mg with its price in US$. |
| `available: false` | Keeps a product out of the portfolio. Use it for biosimilars that are not registered. |
| `kind` | V (verified), D (derived), A (assumption) or S (scenario). |
| `firstYearCapUSD` | A manufacturer cap on first-year drug cost. Applied only with `accessProgramme=true`. |

### Effect, direct

The effect comes from the regimen's own trial.

| Field | Meaning |
|---|---|
| `hr`, `lcl`, `ucl` | Overall survival hazard ratio and its confidence interval. |
| `ciLevel` | Confidence level of that interval. Default 0.95. |
| `controlMedianMonths` | Control-arm median overall survival, in months. |
| `singleCentre: true` | Applies single-centre shrinkage. |
| `landmark` | `{ years, control, treated, treatedMedianMonths }`. Used for tail calibration when `years` is 3 or more. |

### Effect, relative

The effect is borrowed from another regimen's trial.

| Field | Meaning |
|---|---|
| `type` | Set to `"relative"`. |
| `ref` | The id of the effect it borrows from. |
| `evidenceClass` | B, C or D. Sets the prior on ρ. |

### Regimen

| Field | Meaning |
|---|---|
| `indication`, `effect`, `product` | Ids of the items it links. |
| `label` | `true` if this is the labelled regimen. |
| `mg` or `mgPerKg` | Dose per cycle. |
| `cycleWeeks` | Cycle length in weeks. |
| `durationMonths` | Mean treatment duration. |
| `comparatorOffset` | Cost per patient of a drug the regimen replaces, in US$. |

## Good practice

- **Prices.** Use local public tender prices where they exist, with the date.
- **Missing inputs.** Do not invent a hazard ratio or price. Leave it out and say what is missing.
- **Provenance.** Keep each number's source in `prov` so the output can be audited.
