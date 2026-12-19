# Folio 0.3 reproduction

The browser bundle includes the fitted model. A local build works offline after dependency installation. Node 22+ and Python 3.14 are recommended. The legacy abstract model, library and index remain unchanged. Use the following commands in a clean checkout.

```sh
npm ci --ignore-scripts --omit=optional
npm test
python3 build.py
uv venv --python 3.14 .venv
uv pip install --python .venv/bin/python --require-hashes -r study/training.lock
.venv/bin/python -m unittest discover -s tests
```

For the offline UI test, put Playwright on NODE_PATH, set CHROMIUM to a suitable executable and set TEST_PDF to a trusted text PDF longer than 350 words. Run `node tests/browser.cjs`. Use `python3 package_release.py ../dist` in a clean checkout to create Folio-v0.3.html, the source archive and the checksums.

## Optional writing model reproduction

Use a separate checkout. The script replaces the fitted prose model and aggregate reports. Place only public development inputs in a dedicated storage directory outside the source tree. Keep its files out of Git. The original three parquet files contain sources excluded from this analysis. The script validates hashes including the three files listed in [prose_sources.json](../study/prose_sources.json). No download happens during a review or during training. To acquire the data explicitly, use the earlier `study.fetch` for the five v0.2 files and add these three files.

| Local name | Source |
|---|---|
| permissive.parquet | [GPTTrace permissive](https://huggingface.co/datasets/nakas/gpttrace-text-train/resolve/3f31325869bfc5414c1e8c713a6a4fd75b3eebb7/permissive/train.parquet) |
| shared.parquet | [GPTTrace share-alike](https://huggingface.co/datasets/nakas/gpttrace-text-train/resolve/3f31325869bfc5414c1e8c713a6a4fd75b3eebb7/share-alike/train.parquet) |
| human_wikipedia_pre2022.jsonl | [TextSight historical encyclopedia passages](https://huggingface.co/datasets/textsightai/ai-text-detection-benchmark-2026/resolve/423b1768f0827675295fd6dc3cd255ad2f411183/data/human_wikipedia_pre2022.jsonl) |

Set DATA to that directory and SCRATCH to a separate empty path outside the repository. Allow roughly 2 GB for inputs and intermediates.

```sh
export OMP_NUM_THREADS=2 OPENBLAS_NUM_THREADS=1
.venv/bin/python -m study.reproduce_prose "$DATA" "$SCRATCH"
python3 build.py
```

The bridge runs feature extraction and scoring with Node using the same JavaScript as the browser worker. The first pass learns the language and phrase models. A held-back quarter of the original training families learns the combination rule. The official validation files supply calibration. The test partitions supply only evaluation and descriptive comparisons. Rebuilding weights with other hardware or package versions can change numeric details. A model and result hash mismatch stops the build.

## Additional sources and terms

The [new rights inventory](../study/prose-rights.csv) follows the project's open-rights template. The Git tree contains aggregate model parameters and results. Original document permissions and derivative permissions are separate. Do not publish the research build without reviewing the source terms, notices and applicable attribution and share-alike requirements. No independent rights clearance is claimed.

- [VoightKampffLabs v6](https://huggingface.co/datasets/VoightKampffLabs/slop-detect-dataset-v6) supplies CC BY 4.0 labels and synthetic variants. The prose study selects historical arXiv metadata, 2020–21 Stack Overflow questions and answers under [CC BY-SA 4.0](https://stackoverflow.com/help/licensing) and a restricted set of older Project Gutenberg books. Stack Overflow contributors retain their rights. The original identifiers in the pinned collection resolve at stackoverflow.com/q/ID or stackoverflow.com/a/ID. No source index was created from those posts. The book allowlist in study/books.json is the intersection of v6 book IDs with English text entries in the [Project Gutenberg catalog](https://www.gutenberg.org/cache/epub/feeds/pg_catalog.csv.gz) where all listed author fields end in a four-digit birth and death range and all deaths predate 1920. Catalog SHA-256 was 66847ed72335833379699bd2c3d0ae1c1180521c43d405a7ab9b28e28e1afd8e. The dataset identifies these excerpts as public domain. The date filter is an extra restriction and cannot establish edition rights globally.
- [GPTTrace training collection](https://huggingface.co/datasets/nakas/gpttrace-text-train) by Andrew Nakas provides OpenAssistant/oasst2 (Apache 2.0) and The Kubernetes Authors' documentation (CC BY 4.0), including Qwen and Phi variants for fitting. ASAP 2.0 essays by The Learning Agency Lab (CC BY 4.0) and corresponding model variants are reserved for evaluation. The separate sensitivity check uses Databricks Dolly 15k (CC BY-SA 3.0, including contributions based on Wikipedia) and Qwen, Phi and Mistral variants for calibration. It uses English Wikipedia contributors' article and discussion material and variants (CC BY-SA 4.0) for evaluation. Only the specified source tags are selected. Texts were filtered, normalized and transformed into statistical features and aggregates.
- [TextSight](https://huggingface.co/datasets/textsightai/ai-text-detection-benchmark-2026) supplies external historical and generated biomedical and encyclopedia examples, including English Wikipedia contributors' CC BY-SA 4.0 material. No TextSight example was used to fit or calibrate either estimate.
- V6 grouping keeps source IDs together. Approximate five-word shingle matching joins near-duplicates before subdivision. Linked components across official partitions are excluded. Supplemental GPTTrace collections stay entirely in one role. GPTTrace lacks a reliable source-family key for some variants. Counts for those rows are distinct text proxies. The secondary evaluation removes duplicate text and any twelve-word run shared with its calibration corpus. Near-duplicate checks cannot exclude all overlapping authors, templates or sources across corpora. Public labels may be noisy. No private manuscript, user original, sealed label or paid API was used.

---

## Historical v0.2 reproduction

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
