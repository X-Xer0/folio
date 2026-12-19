# B5 · English prose development handoff

- **Scope.** The owner requested source-independent writing detection with confidence for paragraphs and research papers. Changed the Folio app, local build, packaging, research scripts, model assets, tests and documentation. Retained the v0.2 abstract profile cutoffs.
- **Disposition.** Implemented as a local 0.3 preview. The next eligible research step is B7 development planning with genuinely new generators and human controls. No human or sealed gates have been passed.
- **Inputs.** Base revision 591e269. See [input versions](../../study/prose_sources.json), [original manifest](../../study/source.json) and [rights by role](../../study/prose-rights.csv).
- **Finding.** [Measured first-passage results](../../PROSE.md) show substantial errors on unfamiliar sources. A known AI paragraph was inconclusive. A generated research abstract scored above 99% with zero library overlap. Neither demo is a benchmark.
- **Checks.** npm test, 27 Python tests, the standalone build and offline Playwright checks passed. Adding an exact source changed overlap to 100% and left every writing field unchanged. A separate run of study.reproduce_prose reproduced the model and both aggregate JSON reports byte for byte.
- **Limitations.** Proxy labels and generator names lack human verification. Text grouping is approximate. Second calibration is exploratory. The first-passage results do not validate full-document decisions. Retain all abstentions and avoid adverse use.
- **Cost and review.** No paid data or APIs. No private manuscripts in the study. The data custodian and project owner still need to review reuse terms and attribution before publishing. Independent validation remains outstanding.
