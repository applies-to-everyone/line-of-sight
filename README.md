# Line of Sight

*See every line, end to end.*

Line of Sight turns a planning model's line item export into a map you can walk through. Pick the inputs you care about and the outcomes you report on, and it shows every line item in between, the formulas that carry the number along, and what else feeds in on the way.

**Open it:** [applies-to-everyone.github.io/line-of-sight](https://applies-to-everyone.github.io/line-of-sight/), or download [`index.html`](index.html) and open it in any modern browser. It's one file, it works offline, and your export never leaves your machine.

![Modules view of a trace from Requested FTE in the hiring plan to Cost per FTE on the executive summary: 29 line items across 12 modules, branching through vacancies, hiring, allowances, training and reporting currency.](docs/screenshots/trace.png)

## What you can do with it

**Follow a number from input to outcome.** In the **Trace** tab, add one or more starting line items (From) and one or more end points (To). You get the full route laid out left to right, how many line items and modules it crosses, the shortest number of steps, and every other input that joins the path. Add steps upstream or downstream to widen the view.

**Read the logic in order.** **Formula walkthrough** opens a large window with every formula on the route in full, numbered from start to finish (or finish to start). See it **By step**, with parallel branches side by side, or as a **List**. Each step shows which steps it uses and feeds, so you can see where branches join and split, and every line item a formula uses is underlined so you can click straight to it. **Copy formulas** gives you the lot as text.

**Share a trace as one picture.** **Snapshot image** (or **Export image** while you're on a trace) draws the trace with numbered steps and puts each step's formula underneath, so the picture and the walkthrough line up. Download it as a PNG, switch to picture only, or use **Print / PDF** for a report with the picture, the walkthrough and every line item.

**Size a change.** Pick only a From to see everything it touches and which outputs it ends up in. Pick only a To to see every input behind it. Every line item also has **Trace from here**, **Trace to here** and **Impact report** buttons, and **Change request pack** prints the lot as a report.

**Find your way round a model you didn't build.** Start at the layer view, open a module as a blueprint grid with its feeders on the left and consumers on the right, then open any line item to see its inputs and where it goes next.

**Spot design issues.** **Profile** runs a set of model-health checks: flows that go against DISCO, hard-coded numbers and list items, repeated formulas, subsidiary views, summary methods that don't fit the format, unused line items and more. Click a finding to jump to it.

**See what changed between versions.** Load the current export, click **Compare…** and pick an older one. **Changes** lists added, removed and edited line items, new or broken links, and checks that were fixed or introduced.

![Formula walkthrough window, By step view: the first four steps from Requested FTE, with full formulas, and Uses and Feeds chips showing where the path splits three ways and two branches join.](docs/screenshots/walkthrough.png)

![Trace snapshot: Overtime % through allowances, position cost, department cost and reporting currency to Total People Cost, with numbered steps on the picture and each step's formula below.](docs/screenshots/snapshot.png)

## Try it in a minute

Click **Try sample model**. It loads a made-up **workforce planning** model with 32 modules and 117 line items, big enough to show long calculation chains and branches:

| Layer | Modules |
|---|---|
| System | Time settings and working days, position attributes (department, grade, location, planned dates, shift based), grade attributes, department attributes |
| Data | HRIS snapshot, payroll actuals, contractor invoices, recruitment pipeline (accepted offers and start dates) |
| Input | Pay assumptions by location, hiring plan by position, attrition and backfill, contractor plan, overtime and shift allowances, recruitment costs, training and FX |
| Calculation | Position FTE, vacancies, hiring timeline (expected start, starters, months open), position cost, allowances, leavers and backfill, recruitment cost, contractor cost, training cost, department cost, reporting currency, headcount bridge |
| Output | Workforce dashboard, cost per head, headcount movement, recruitment tracker, executive summary |

A few things are wrong with it on purpose so the checks have something to find: a budget input sitting in a calculation module, a dashboard figure fed back into a calculation, a hard-coded 1.15 buffer, formulas repeated in different modules, and some line items nothing uses.

Good traces to try:

- **Requested FTE** (hiring plan) → **Cost per FTE** (executive summary): 29 steps that split through vacancies, hiring, allowances and training, then join again in reporting currency
- **Overtime %** (allowances) → **Total People Cost** (reporting currency)
- **Merit Increase %** (pay assumptions) → **Variance** (workforce dashboard)
- Impact report on **Monthly Attrition %**, or a driver report on **Closing FTE** (headcount bridge)

To try **Compare**, load [`examples/sample-model.csv`](examples/sample-model.csv) and compare it with [`examples/sample-model-older.csv`](examples/sample-model-older.csv). In the older version, merit was a hard-coded 3% and a legacy pay band module was still hanging around.

## Getting your export

1. In your model, go to **Modules** and open the **Line Items** tab.
2. Select all rows and export as **CSV** with every column included. **Referenced By** gives the most accurate links.
3. Drop the file onto Line of Sight, or click **Load CSV export**.

Without the Referenced By column, Line of Sight reads the formulas to work out the links. You can load several exports at once.

## Map and layers

| View | What it shows |
|---|---|
| Model | Your modules grouped into DISCO layers (Data, Input, System, Calculation, Output) or by your own section dividers, with arrows showing how much flows between them. Flows that go backwards are dashed red. |
| Layer | Every module in that layer, with what feeds it and what it feeds. |
| Module | A blueprint grid (format, formula, summary, time scale, versions, Applies To, cells) wired row by row to the modules around it. |
| Line item | Its inputs on the left and its consumers on the right. Step out one level at a time, or jump to source or output. |

Layers come from module prefixes (`SYS`, `DAT`, `INP`, `CAL`, `REP`/`OUT` and similar). If your models use different ones, set them under **DISCO rules…**, for example `FIN = Calculation` or `HR = Input`. They're saved in your browser.

![The CAL02 Position Cost module as a blueprint grid, with the five modules that feed it wired to the rows they feed.](docs/screenshots/module.png)

![Line item view of Employer Costs: inputs from pay assumptions, position attributes and position FTE on the left, Total Cost on the right.](docs/screenshots/lineage.png)

![Profile tab with the model-health checks. The one flow against DISCO, from the workforce dashboard back into department cost, is open.](docs/screenshots/profile.png)

![Changes tab comparing the sample with its older version. CAL03 Department Cost is coloured by change, with Status and Contractor Buffer shown as added.](docs/screenshots/changes.png)

## Exports and sharing

- **Copy CSV** or **Download CSV** for any trace, ranking or list of changes.
- **Print / PDF** for a trace report or a change request pack.
- **Export image** saves the current picture.
- Tick **Anonymise** before you share a screenshot. Names become neutral labels (`CAL001`, `Line item 3.2`) and formulas are hidden, but the structure stays readable.

## Privacy

- Everything runs in your browser. There is no server, no account and no API connection.
- The page's security policy blocks it from making network requests, so your export can't be sent anywhere.
- The graph library (Cytoscape.js 3.30.2, MIT licence) is built into the page, so nothing loads from the internet and it works on locked-down networks.

## Roadmap

- **Clean-up**: suggestions for line items and modules that may be safe to remove. It's built but switched off (`FEATURES.cleanup` in `index.html`), because line items are often kept for reasons an export can't show, such as imports, actions, saved views and audit.
- Imports, actions and pages, so a trace can run from source data through to the dashboards people use.

## For developers

The app is a single `index.html` with no build step. Tests use Node's built-in runner (Node 22+, nothing to install):

```
npm test
```

All test data is made up. Release notes are in [CHANGELOG.md](CHANGELOG.md).

## Credits and licence

MIT licence. Line of Sight started from Karan Kochhar's open-source [Anaplan Lineage Explorer](https://github.com/karankochhar123/anaplan-lineage) and has since been substantially extended. See [LICENSE](LICENSE).

Please don't attach real model data to issues. A header row or a small made-up example is enough.
