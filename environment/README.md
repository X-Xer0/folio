# Folio 0.2 reproduction

The HTML application runs locally without installing anything. To rebuild, use a clean checkout of folio-v0.2. Tested versions include Python 3.14.10, Node 26.15 and uv 0.13.15. The top-level pyproject.toml and uv.lock cover legacy documentation tooling only. Training uses a dedicated hashed lock. Initial installation and acquisition may require internet access. The following POSIX shell commands run from the repository root.

```sh
npm ci --ignore-scripts --omit=optional
python3 build.py
npm test
uv venv --python 3.14 .venv
uv pip install --python .venv/bin/python --require-hashes -r study/training.lock
.venv/bin/python -m unittest discover -s tests
```

For browser checks install Playwright in a separate location accessible through NODE_PATH. Set CHROMIUM to the browser executable and TEST_PDF to a trusted text PDF with more than 350 words. Run `node tests/browser.cjs`. The test uses an offline browser context.

## Optional retraining

Use a dedicated scratch directory outside the repository. Keep private data out of this study. Allow space for the original public splits, intermediate data and local logs. The full public parquet files contain other source collections. Only the arXiv subset is selected. All downloaded bytes must match study/source.json. The TextSight route uses a mutable URL with pinned file hashes. A changed upstream release fails verification. Never silently substitute newer inputs.

```sh
export DATA="$(mktemp -d)"
export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
.venv/bin/python -m study.fetch "$DATA"
.venv/bin/python -m study.train "$DATA"
.venv/bin/python -m study.report "$DATA"
.venv/bin/python -m study.challenge "$DATA"
.venv/bin/python -m study.localize "$DATA"
node study/reuse.cjs "$DATA" 40 > "$DATA/reuse.csv"
diff study/reuse.csv "$DATA/reuse.csv"
node study/retrieval.cjs "$DATA" > "$DATA/retrieval.csv"
diff study/retrieval.csv "$DATA/retrieval.csv"
python3 build.py
```

The scripts save per-view decisions and query audit logs in DATA. Only aggregates and permitted model assets are distributed. Results depend on the pinned inputs and toolchain. Numeric differences are possible with other hardware. From a clean Git checkout, `python3 package_release.py ../dist` produces HTML, a ZIP and external checksums. The working archive excludes private scratch data, dependencies, Git history and earlier generated reports.

## Model and sources

[VoightKampffLabs Slop Detect v6](https://huggingface.co/datasets/VoightKampffLabs/slop-detect-dataset-v6) provides the compilation, labels and AI variants under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Transformations include filtering, scoring, controlled mixtures and model fitting. [arXiv metadata terms](https://info.arxiv.org/help/api/tou.html) identify abstracts as descriptive metadata under CC0. Each bundled original links to its record. These rights do not extend automatically to entire manuscripts. The [TextSight evaluation set](https://huggingface.co/datasets/textsightai/ai-text-detection-benchmark-2026) is CC BY-SA 4.0 and kept apart from both training and the distributed library. The 183 historical passages include 178 BY 4.0, four BY 3.0 and one BY 3.0 IGO notice. Only 29 academic examples among 56 synthetic records are included. Other synthetic genres are excluded. Prompts requested invented numbers. Never cite these as medical evidence.

Study/source.json pins three parquet files and two external JSONL inputs. Grouping uses dataset IDs, recorded links and approximate normalized five-word shingle comparisons on original abstracts. Eight low hashes propose candidate pairs. The threshold is 0.75 Jaccard. No extra links were found. This does not rule out near duplicates, related authors, templates or journal versions. The 12,471 training, 1,540 validation and 1,542 test IDs are disjoint. The 22,395 eligible fitting views exclude GPT-tagged generators. The training model uses TF-IDF unigrams and bigrams and logistic regression. Validation includes 1,330 scorable historical abstracts. The latent index uses 6,000 features from historical training originals and 64 components. The classifier and topic model are distinct.

JSZip and pako are used under MIT and PDF.js under Apache 2.0. See License notices in the app. An open-data requirement applies to the study even when code is shared privately. Verify rights for any additional material before use.
