# Changelog

All notable changes to this project are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [semantic versioning](https://semver.org/).

## [2.3.0] - 2026-12-07

### Changed

- **Formula walkthrough opens in its own large window** so long formulas wrap in full. View it **By step** (parallel branches side by side) or as a **List**, read it forwards or backwards, and **Copy formulas** as text. Each step shows which steps it **uses** and **feeds**, flagging where branches join or split; click one to jump to it. Esc or Close returns to the trace.
- **Snapshot image**: the trace drawn as one picture with numbered steps, and each step's formula underneath, ready to download as PNG. **Export image** on a trace now makes this snapshot. **Print / PDF** includes the picture and the walkthrough.
- The sample workforce model is now 2 to 3 times bigger (32 modules, 117 line items) with longer chains: hiring timeline, allowances, leavers and backfill, recruitment, contractors, training, reporting currency and a headcount bridge. Every line item uses settings a real model allows (no summary method on Text, actuals held without versions).

## [2.2.1] - 2026-12-07

### Changed

- New made-up sample model: workforce planning (positions, hiring plan, attrition, pay assumptions, position and department cost, workforce dashboard), with an older version to try **Compare**.
- New screenshots and a rewritten README.

## [2.2.0] - 2026-12-07

### Changed

- New logo and a flatter, squarer look.
- The formula walkthrough shows just the formulas, start to finish. The markers along a trace (dimension changes, hotspots, architect findings) are switched off (`FEATURES.pathChecks`).

## [2.1.0] - 2026-12-07

### Added

- **Clean-up tab** (built but switched off; on the roadmap, turn on with `FEATURES.cleanup` in `index.html`). Line items that look safe to delete (formulas nothing references), dead chains (line items that only feed unused ones), whole unused modules, and a "check before deleting" list for unreferenced inputs and output items. Shows the cells you'd free, and copies or downloads as CSV. Parents, headings and Output modules are kept.
- **Page list** (part of Clean-up, so also off for now). Anaplan has no pages export, so a simple `Page, Module[, Line item]` CSV marks what is on a page.
- **Formula walkthrough.** Read a trace step by step, from the outcome back to the inputs or forwards, with every formula and its inputs as clickable links.
- **Checks along the trace.** Markers where dimensions or time scale change (SUM, LOOKUP or time aggregation), hotspots (large cell counts and the highest calculation effort), and architect check findings, on the picture and in the walkthrough.
- **Change request pack.** Trace from the line items a change touches (search a module to add all of its line items) and print an impact pack: what changes, modules affected by layer, end outcomes to check, pages affected and every affected line item. **Copy CR summary** gives a plain-text version.
- **Back to trace** button after you open a line item from a trace.

### Changed

- The app is called **Line of Sight**, with a new look in an Anaplan-inspired palette. The Model profile tab is now Profile.

## [2.0.0] - 2026-12-07

Line of Sight: a fork of Anaplan Lineage Explorer 1.1.0.

### Added

- **Trace tab.** Pick one or more inputs (From) and one or more outcomes (To) and see every line item that connects them, laid out left to right, with the module route, the number of steps and routes, and the other inputs that drive the outcome along the way. Add upstream of From and downstream of To by 1, 2, 3 steps or all the way. Switch between line item and module views.
- **Impact and driver reports.** Pick only From to see everything it feeds and the end outcomes, or only To to see everything that drives it and the root inputs. **Impact report**, **Trace from here** and **Trace to here** buttons on every line item.
- Copy or download any trace as CSV, or print it (or save as PDF) as a report.
- **DISCO rules.** Set your own module prefixes for each DISCO layer. They are saved in the browser and checked before the built-in ones.
- **About** box with the licence and attribution.

### Changed

- Cytoscape.js is bundled into `index.html`, so the page works offline and on networks that block CDNs. The security policy no longer allows any outside script.

## [1.1.0] - 2026-11-27

### Added

- Nine architect checks in the Model profile:
  - **DISCO structure:** inputs in calculation modules, calculations in data or input modules, and subsidiary views.
  - **Formulas:** hard-coded list members, hard-coded numbers, repeated formulas and deeply nested IFs.
  - **Performance:** costly functions and large Text line items, both on line items over 1 million cells.
- Architect checks are ordered by severity.
- With Anonymise on, findings that quote a formula are hidden.
- **Compare two exports.** Load the newer export, click **Compare…** and choose an older one. A new **Changes** tab lists line items and modules added, removed or changed (with old and new values), lineage links added or removed, new and resolved check findings, and cell counts that moved by 10% or more. **Colour by → Changes** marks them on the map, and **Copy CSV** copies them all. Anonymise covers all of it.
- `examples/sample-model-older.csv`, a made-up earlier version of the sample model, for trying the comparison.

## [1.0.0] - 2026-11-27

First release.

### Features

- Four drill-down levels: model (DISCO layers or model sections), layer or section, module as a blueprint grid, and line item lineage, with module-to-module lineage alongside.
- Lineage from Anaplan's **Referenced By** column when the export has it, otherwise from reading formulas, plus dynamic cell access (DCA) drivers. Exports with and without the column can be loaded together.
- Colour by format, summary method, time scale, versions, calculation effort, cell count or formula length.
- Model profile with architect checks, rankings that copy as CSV, search, image export, and light and dark themes.
- **Anonymise** replaces module, line item, section, list, version and time range names with neutral labels, and hides formulas, notes, codes and data tags, so screenshots can be shared.
- Runs entirely in the browser. Nothing is uploaded.
- A made-up sample model, in the app and as `examples/sample-model.csv`.

### Fixed since the first upload

- Models with more than about 150,000 line items no longer fail to load with "Maximum call stack size exceeded".
- Anonymise no longer shows list, version, time range, parent, access driver, code, data tag or section names, and module names no longer appear in the page's internal attributes.
- Formula reading now handles unquoted names that contain AND, OR or IF, ignores the keyword in `[LOOKUP: ...]` and `[SUM: ...]`, and no longer links a line item that is named like a function (for example `Value` in `VALUE(x)`).
- Plain-text summary methods such as `FIRST_NON_BLANK` now get the same name and legend colour as the JSON form.
- Counts read "1 module" and "1 ref" instead of "1 modules" and "1 refs".

### Security

- Cytoscape.js is pinned to 3.30.2 and loaded with a Subresource Integrity hash. The page shows a clear message if it cannot load.

[1.1.0]: https://github.com/karankochhar123/anaplan-lineage/releases/tag/v1.1.0
[1.0.0]: https://github.com/karankochhar123/anaplan-lineage/releases/tag/v1.0.0
