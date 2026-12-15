# Folio 0.1 · Local research edition

**15 December 2026** • Open Folio.html in a recent desktop browser. No server, account, model installation or API key is needed. Click **Try example** and **Review paper** to check a known source. The example is an original library abstract, so it should match itself completely.

## Using your own paper

1. Paste text or import a trusted TXT, MD, PDF or DOCX file. Inspect the result. OCR is not included. PDF columns, equations, embedded fonts and tracked revisions may extract incorrectly.
2. Choose **Add sources** to load earlier papers or other works to compare locally. The included 1,542 arXiv abstracts are a small demonstration library. They do not cover medical journals or the general web. Up to 50 local sources can be added. Each file has a 10 MB input limit, 250,000 extracted characters and, for PDFs, 120 pages.
3. Review the abstract separately from any exploratory body passages. For structured articles use clear Abstract and Introduction headings. For a missing or unusual abstract, paste just its narrative. The eligibility check uses ASCII word counts as an English heuristic. It is not language identification. Remove quoted experimental outputs manually.
4. Inspect both sides of every important source match. Verify dates, prior versions, quotations, templates and citations. A marker nearby might refer to something else. No match means that this limited search did not find one.
5. Print or save JSON. JSON contains excerpts, filenames and offsets into extracted text. The raw classifier margin is not a probability. Keep reports private. Clear the paper, remove added sources and close the page after use. Links open externally only when selected.

## What was measured

The deployed baseline uses TF-IDF word unigrams and bigrams with logistic regression. It learns the difference between historical writing and new drafts made from short summaries and keywords. The 25,477 eligible training examples are derived from the publisher's training split. A 99th-percentile development threshold was fixed using 1,330 historical validation abstracts. This exploratory setting targets roughly 1% flags on those controls. It **does not meet** the proposed 0.1% safety standard. No author should face adverse action on this evidence.

The 15,553 distinct arXiv source IDs were split into 12,471 train, 1,540 validation and 1,542 test. The audit checked exact IDs, normalized duplicate originals and supplied family links. No separate author, journal, near-duplicate or preprint-to-publication linkage was available. The shipped JS scorer was evaluated on all 7,872 test views. Related variants are correlated.

| Held-out condition | Total | Scored | Review signals | Signals / total |
|---|---:|---:|---:|---:|
| Historical arXiv originals | 1,542 | 1,323 | 14 | 0.91% |
| New model drafts | 2,141 | 1,831 | 1,807 | 84.4% |
| Model rewrites | 2,038 | 1,716 | 548 | 26.9% |
| Round-trip translations | 2,151 | 1,844 | 116 | 5.4% |
| External historical medical passages | 183 | 176 | 0 | 0% |
| External generated medical passages | 29 | 29 | 21 | 72.4% |

**334 of the new drafts produced no signal** including 310 abstentions and 24 below threshold. Among scored historical originals 14/1,323 (1.06%) triggered review. The AI-field subset covering cs.AI, cs.LG, cs.CL, cs.CV and cs.RO had 206 signals on 220 generated views and four on 193 originals. Generator labels include 318 signals on 372 GPT-6 Luna drafts, six on six GPT-6.1 Sol drafts and three on three Opus 5.5 drafts. Small samples cannot support a reliability claim. These are dataset identifiers. They do not verify the actual served checkpoint or generalization to unseen models. See [all counts](study/results.csv).

Medical passages from [TextSight](https://huggingface.co/datasets/textsightai/ai-text-detection-benchmark-2026) were held outside training and the distributed library. They include synthetic paragraphs with invented quantities. No clinical conclusion follows. The scope does not include an independently validated clinical detector, an unseen flagship test, legitimate editorial adjudication, or demonstrated commercial superiority. GPT-6.3 Astra and other unrepresented versions remain untested. The research roster uses the 14 December evidence cutoff.

### Source tracing

The matcher extends five-word anchors, merges nearby runs and requires nine matching words. If no qualifying match exists for a source it tries three-word runs, with at least four distinct starting trigrams, 18 matched words and 55% density. It counts distinct matched word positions once. Very repetitive inputs can exhaust a comparison budget. In that case the report labels the percentage partial. These are heuristics, not a plagiarism probability. The citation hint is a local pattern check, not attribution verification.

For each of two pools (183 medical passages, 193 AI-field abstracts) we used the first 40 eligible sources to develop the matching rule. A 60-word excerpt was copied or every fourth, sixth or twelfth whitespace-separated token was replaced with a fixed word. The initial rule recovered only 5/40 medical and 1/40 AI sources under fourth-word replacement. The revised rule recovered 40/40 in each. On the **next 40** eligible sources per pool the correct source ranked first for all four conditions. With the true source removed from the pool, no remaining match was reported in 80 trials. See [initial](study/reuse-initial.csv), [revised](study/reuse.csv) and [fresh](study/reuse-fresh.csv) counts. These are small within-pool development experiments. This controlled substitution does not represent translation or heavy paraphrasing. The application cannot search missing sources, prove plagiarism or establish who originated an idea.

## Reproduction and provenance

- [VoightKampffLabs Slop Detect Dataset v6](https://huggingface.co/datasets/VoightKampffLabs/slop-detect-dataset-v6) supplies labels and generated variants under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The study filters to arXiv metadata and uses the generation operation rather than the dataset's binary editorial label. The included abstracts have their arXiv identifiers and links. [arXiv API terms](https://info.arxiv.org/help/api/tou.html) cover descriptive metadata under CC0. No full-paper rights are implied.
- The [manifest](study/source.json) pins the three input hashes. The package excludes raw benchmark downloads. TextSight is an external evaluation only under its separate CC BY-SA terms. The included model and library were rebuilt from the verified parquet files with identical SHA-256 hashes. The application includes JSZip, pako and PDF.js notices under Methods & limits.
- For a fresh build from the repository root run `npm ci --ignore-scripts --omit=optional` then `python3 build.py`. The prebuilt HTML needs neither command. Tests use `python3 -m unittest discover -s tests` and `node tests/screen.cjs`. Browser smoke tests passed offline in Brave with PDF and DOCX extraction, an imported reference, example, JSON download, reset and mobile width.
- For retraining, use a separate Python 3.14 environment with `study/requirements.txt`. Place the three original L01 parquet splits at the root of a scratch directory as train.parquet, validation.parquet and test.parquet. Pass that directory as DATA to `python -m study.train DATA`. This regenerates the assets and a test file outside the repository. Set OPENBLAS_NUM_THREADS and OMP_NUM_THREADS to 1. For evaluation place TextSight's human_pmc_ccby_nonanglophone.jsonl and ai_generated_2026-09-29.jsonl there, then run `node study/evaluate.cjs DATA` and `node study/reuse.cjs DATA 40`. Only process materials you are authorized to use.
- The study is developmental. No sealed replication, external editorial review, proof of zero misses or authority to issue misconduct decisions is claimed. The older research plan and decision brief remain historical design records.
