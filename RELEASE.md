# Folio 0.2 · Release evidence

**16 December 2026 · Research edition**
This release tests a historical versus model-drafted English abstract classifier, an exploratory window scan, a local text matcher, ranked source suggestions and numeric citation consistency. It does not establish who wrote a paper. It has no verified real-world mixed-drafting or editing-only validation and has not passed the proposed 0.1% paper-level safety standard.

## What changed

- Fixed the source-wide suppression bug. Both matching passes now run on each source and count each matched word position once. The audit example recovers 54 distinct words. Additional tests cover overlap at the edge of two repetitions, multiple sources, invalid scores and multiline quotes.
- The model was refit without GPT-labeled drafts. Input hashes, available rights, group partitions and model settings are recorded. Calibration uses the deployed JavaScript scoring function. The generator labels are those supplied by the dataset. None is proof of the actual served checkpoint.
- The interface now names the task, reports abstention, separates window signals, hides exploratory body windows by default, requests confirmation before export, highlights text and checks numbered references. The scan runs in a cancellable local worker. The import process still uses the main page. Use trusted files only.
- Source suggestions use BM25 text relevance and 64-dimensional latent semantic analysis of the training originals. Reciprocal rank fusion combines ranks. A topic match never increases word overlap. Check exact quotations, shared protocols, earlier versions and attribution manually.

## Writing results

The two profiles use the same model. Conservative selects a cutoff just above the highest historical validation margin. Higher sensitivity uses its 99th percentile. I added the second profile after seeing the conservative results. The thresholds use validation originals only. Comparisons are retrospective. The first columns below are signals among all inputs, including abstentions in the denominator.

| Cohort | Conservative | Higher sensitivity | Scored / all |
|---|---:|---:|---:|
| Historical arXiv | 0/1,542 | 13/1,542 | 1,323/1,542 |
| Generated abstracts | 1,470/2,141 | 1,801/2,141 | 1,831/2,141 |
| GPT-labeled subset | 278/477 | 391/477 | 405/477 |
| AI research originals | 0/193 | 3/193 | 184/193 |
| AI research drafts | 182/220 | 207/220 | 209/220 |
| Rewrites | 103/2,038 | 538/2,038 | 1,716/2,038 |
| Round-trip translations | 1/2,151 | 109/2,151 | 1,844/2,151 |
| Historical medical passages | 0/183 | 0/183 | 176/183 |
| Synthetic medical passages | 1/29 | 19/29 | 29/29 |

**The conservative profile has very weak medical sensitivity.** Both profiles have a small external medical test and low general coverage. Historical labels are proxies. The 176 scored medical passages cover 95 papers. Zero signals still permit an ordinary one-sided 95% upper bound of 3.10% per scored paper under independence. No evidence here validates real submissions or newly released models.

For whole abstracts, higher sensitivity signaled on 84.1% of generated views (family bootstrap interval 82.2–85.9%) and 98.4% of scored generated views. The GPT subset yielded 82.0% overall (78.4–85.2%) and 96.5% among scored views. On historical controls, the conservative upper flag bound is 0.226% per scored abstract. Higher sensitivity flagged 0.983% of scored controls, with upper bound 1.56%. The original 0.1% goal remains unsupported. The previous baseline signaled on 1,807 drafts versus 1,801 now. Different training exposure and operating points prevent a superiority claim.

[Conservative results](study/results.csv) · [Higher sensitivity results](study/results-sensitive.csv). Rows overlap. The CSV includes counts, coverage, explanatory abstention categories and 1,000-replicate percentile bootstrap intervals resampling source families. Rates are fractions. Blank intervals indicate undefined or boundary rates where a naive bootstrap would mislead. The exact one-sided upper bound concerns at least one signal among families with a scored view, with independent-family assumptions. It is a false-alert estimate only for suitable controls. All intervals are exploratory, without correction across claims.

## Mixed-writing stress test

I replaced 100 central whitespace-separated words in 240–330-word historical abstracts with a 100-word block from their matched generated versions. There were 174 such examples from 133 distinct underlying sources. These artificial joins may themselves be detectable. They do not measure authors’ accepted revisions. A prompt requesting grammar correction is also not a verified faithful edit.

The supplementary scan takes the maximum margin over 100 English word tokens at 25-token steps, including the last window. It is limited to longer eligible abstracts of 180–350 tokens and calibrated against the maximum per abstract on 544 validation originals. This was designed after seeing mixed-task weaknesses. Body-window scores are separate, uncalibrated for full papers and excluded from all results here.

| Rule | Conservative | Higher sensitivity |
|---|---:|---:|
| Whole abstract only, constructed mixtures | 4/174 | 52/174 |
| Any experimental window, constructed mixtures | 67/174 | 129/174 |
| Either check, constructed mixtures | 67/174 | 132/174 |
| Either check, historical arXiv | 0/1,323 scored | 16/1,323 scored |
| Either check, synthetic medical | 5/29 | 20/29 |

The higher-sensitivity union flagged 1.21% of scored historical abstracts, upper bound 1.83%. Users must account for this additional risk. These counts cover the two abstract checks only. They do not bound combined editorial referrals after plagiarism screening. The study does not validate paragraph-level authorship. [Construction and instruction cohorts](study/challenge.csv) · [Window and either-check results](study/localize.csv).

## Source matching and retrieval

Five-word anchors extend and merge to a nine-word minimum. Three-word chains require at least 18 words, four distinct starting trigrams and 55% density. The matcher allows short gaps. It highlights retained new ranges and reports each source separately. A work limit may make coverage partial. The matcher does not measure all paraphrases or translations.

[Controlled retrieval results](study/reuse.csv) use offset 40 in two development pools of 183 medical passages and 193 AI abstracts. For each pool, 40 eligible queries were tested in each condition, including exact, every-fourth-word changes, combined exact and edited material, two-source mosaics and removal of the true source. Multiple passages may share a paper. Each single-source positive condition recovered 40/40 per pool. The exhaustive word matcher found 80/80 source links per pool for mosaics. Ranked suggestions recovered 68/80 medical and 74/80 AI mosaic links in their first ten. Removing the known source and same-paper medical siblings yielded zero overlap hits on 80 queries. Related-topic suggestions can still exist.

A separate [matched-source experiment](study/retrieval.csv) tested English AI-field rewrites against all 1,542 original abstracts. For each operation we took up to the first 40 distinct IDs in sorted order and the last available sample per ID. The reference reached rank one for 16/16 paraphrase-prompt examples and 40/40 round-trip examples. The direct overlap check against the correct source matched 14/16 and 39/40. These cases have a known common source and topic. A high ranking alone is not an attribution finding.

These are controlled tests with known earlier examples. They do not establish broad plagiarism recall or editorial accuracy. The application searches only the bundled abstracts and up to 50 added files, subject to 10 MB per file, 250,000 extracted characters, 120 PDF pages and 2.5 million added source characters. No OCR, remote corpus, multilingual encoder or automatic citation fact-check is included.

## Evidence status and next decision

The original documents are dated development plans. This edition has executed software and proxy evaluations. It has not executed the independent 240-family prospective pilot, human adjudication, commercial head-to-head, clinical validation, author/venue holdouts or sealed replication. The GPT family was excluded from fitting this version. The project had already examined examples during v0.1. A prospective benchmark still requires unseen releases after a freeze.

The next study should secure openly reusable, independently labeled revision histories in both domains and separately assess genuine copied, translated, paraphrased, properly credited and same-work cases against an independently sampled library. Never use current results to reject, accuse or clear authors. No license for redistribution of the owner's original code has been chosen. Third-party credits and obligations are in [the environment notes](environment/README.md).
