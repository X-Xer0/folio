# Folio 0.3 writing model

Local research preview, 19 December 2026. The [v0.2 report](RELEASE.md) applies only to the additional abstract and source checks. The proposed safety ceiling of 0.1% false alerts has **not** been established.

## Reading the result

Each 45–240 word passage gets a score for the generated-draft class, conditional on a balanced comparison of historical originals and model drafts. A score of 90% means 9 to 1 model odds under that assumption. An editor rarely knows the actual base rate. A score is neither a count of AI-written words nor evidence of a particular author's process. For example, an AI may rewrite human prose, a person may edit a generated draft and either may quote the other. The text alone cannot recover prompts, private reasoning, revision loops, intent or a generator identity.

At least 90% is labeled AI-like, 10% or less human-like, otherwise inconclusive. These are exploratory display bands. A low score cannot clear an author. Short, repetitive or unrecognized prose gets no score. The English check is approximate and may exclude specialized or multilingual writing. Quotes, Markdown code and reference headings are recognized heuristically. The passage view preserves original offsets and may display excluded text. Review the extraction. A long input is split into roughly equal non-overlapping passages, including the end, without respecting every sentence boundary. The displayed mean uses only scored words and is descriptive. An isolated high score is especially easy to find in a long document. No full-document or mixed-authorship accuracy is claimed.

## Evidence from the first passage of each evaluation view

The high band means a score of at least 90%. Skips stay in the overall denominator. Middle-band cases were scored and remain inconclusive.

| Source | Originals high / scored | Original skips | Drafts high / scored | Draft skips |
|---|---:|---:|---:|---:|
| arXiv | 4 / 1,519 | 22 | 1,984 / 2,115 | 25 |
| Stack Overflow | 3 / 725 | 278 | 881 / 1,002 | 145 |
| Historical books | 2 / 299 | 4 | 440 / 478 | 0 |
| **Combined reference** | **9 / 2,543** | **304** | **3,305 / 3,595** | **170** |
| Separate ASAP 2.0 essay set | 0 / 1,318 | 3 | 45 / 773 | 91 |
| Separate biomedical set | 1 / 175 | 8 | 10 / 29 | 0 |
| Separate encyclopedia set | 3 / 155 | 0 | 17 / 27 | 0 |

**The main score transfers poorly to essays and biomedical writing.** Among scored drafts, 455 essays and 11 biomedical passages fell in the human-like band. The AI paragraph written for this app also lands in the inconclusive band. Personal prose, schoolwork and professionally edited writing may differ greatly from the reference. No modern generator family is covered universally. Do not use this screen for an adverse action.

Of 850 GPT-tagged reference drafts outside fitting and calibration, 662 scored high, 123 were inconclusive, 20 scored low and 45 were skipped. Of 3,537 rewrites and 3,840 translation views, 753 and 139 respectively scored high. These are instructions and proxies, without adjudication of what the author kept. Generator identities come from metadata and have no independent checkpoint verification. Some arXiv examples were seen in earlier Folio experiments. These are retrospective development results, without a prospective lockbox, human clearance or subgroup fairness evaluation. Several variants may come from the same work. Do not treat all views as independent.

[Counts, calibration and reference curves](study/prose-results.json) include all cohorts, model labels and coverage. The percentile lookup uses an empirical cumulative distribution on a quarter-logit grid. It is descriptive only. It cannot change the model or the displayed score. The reference contains some of the same papers as the searchable library. The writing worker never uses their source matches. An offline test adds an exact duplicate to the library and compares the complete writing result before and after.

## What the model learns

An autoregressive generator chooses successive tokens conditional on context. Different prompts, sampling policies and revisions change the resulting distributions. Folio uses small statistical models to measure observable differences. It has no access to any vendor's token probabilities. The motivation comes from [Ghostbuster](https://arxiv.org/abs/2305.15047) and [contrastive scoring with Binoculars](https://arxiv.org/abs/2401.12070). Folio implements its own supervised detector. [RAID](https://aclanthology.org/2024.acl-long.674/) motivates the separate generator and transfer checks.

1. **Prediction.** Two count-based language models estimate the next token under original and generated writing. They share the most frequent 4,096 tokens and suffix buckets for unfamiliar words. Unigrams have add-one smoothing. Bigram and trigram transitions occurring fewer than 16 and 20 times respectively across both classes are dropped. Retained counts are renormalized per prefix. Each distribution interpolates with its shorter history using 80 and 30 pseudo-counts respectively. The evidence includes mean log likelihood ratios, how much context changes them, the mean and variation of surprise under the two-model mixture and consistency over 12-token runs.
2. **Phrases and structure.** A separate regularized logistic regression uses up to 32,000 TF-IDF unigrams and bigrams. Other features measure local and distant word recurrence, phrase reuse, sentence-length variation and word lengths. The model can pick up topics, punctuation and dataset conventions. No word, phrase or punctuation mark constitutes an authorship rule.
3. **Combination.** The base models used 49,404 views. A logistic regression fitted on 5,399 separate source families combines standardized features clipped at four standard deviations. The interface shows signed contributions before the intercept and calibration. There is no causal interpretation.
4. **Calibration.** Three Platt fits cover 45–79, 80–149 and 150–240 words. Natural first passages and sufficiently long views cropped to 60 or 110 words supply different lengths. Each family and class shares weight across its views, with balanced classes per source. The calibration data contain 2,676, 2,240 and 1,315 distinct families per band. Families can occur in more than one band.

On scored reference first passages, ROC AUC was 0.99492 for phrase scores, 0.98151 for the mean next-token log ratio and 0.99633 for the combined score. On the separate sets pooled, the figures were 0.94625, 0.81370 and 0.93941. The combined model did worse than phrases alone on that pooled ranking test. No significance or superiority claim follows. Class-balanced Brier score was 0.02052 on reference views and 0.33830 outside them. Expected calibration error with ten equal-width bins was 0.00767 and 0.36855 respectively. Both error measures are lower when better. The external pool is dominated by essays. These estimates cannot be applied to an arbitrary user population.

## Sensitivity to the reference population

After seeing the transfer problem, we kept the model, its thresholds and its original calibration fixed. A second mapping uses a separate collection of general answers from Databricks Dolly and synthetic responses. It fits a slope and intercept for each length band on the same model margins. This changes the reference population only. The general-answer estimate is shown to illustrate uncertainty and never triggers an additional decision.

In a separate [transfer experiment](study/transfer.json) on GPTTrace Wikipedia articles, this mapping flagged 266 of 5,618 scored originals and 2,163 of 4,662 scored drafts. On talk pages, it flagged 2 of 2,596 and 427 of 1,214. There were 119 and 793 skips for articles and 404 and 865 for talk pages. These sources differ from the main evaluation. Do not compare these numbers as a before-and-after improvement. Both mappings can fail on a new style. No reranking, optimization against these tests or tuning of the abstract thresholds was performed.

## Data and reproduction

See [the environment guide](environment/README.md) for pinned inputs, attribution, scope and commands. The source archive contains fitted aggregates and study results, with no new raw training texts. Source-specific rights still apply. A public release needs owner review.
