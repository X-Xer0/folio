# Frontier model evidence as of 14 December 2026

**The first review put too much weight on historical tests for a present-day detection claim.** Retain those experiments as evidence about failure modes. The current comparison requires an exact generator release, a writing operation, a domain, an input format, a detector version and a threshold. A new detector evaluated on older outputs answers only part of that question.

## What happens on the same named model in a different setting?

The most useful recent evidence comes from reading [SnapJudge, Appendix F, Table 16](https://arxiv.org/html/2610.21062v2#A6) alongside the vendor's tests. Read down each column. These cohorts cannot be subtracted to estimate a causal loss in accuracy.

| Generator | General prompts, Pangram 4, fully AI label | Regenerated scientific prose, extracted text, Pangram 4 | Regenerated scientific proofs, extracted text, Pangram 4 |
|---|---|---|---|
| [GPT-6 Astra](https://www.pangram.com/blog/can-pangram-detect-gpt-6-astra) | 982/986 (99.59%) | 11.6% AI only, 21.1% AI or mixed | 2.2% AI only, 10.8% AI or mixed |
| [Claude Opus 5.5](https://www.pangram.com/blog/can-pangram-detect-opus-5-5) | 997/1,000 (99.70%) | 11.5% AI only, 21.9% AI or mixed | 2.1% AI only, 14.6% AI or mixed |

The vendor filtered first-turn Chatbot Arena prompts, excluding math, code and length extremes. The preprint generated 100 proof and 100 prose pairs per model from 2021 arXiv papers. Its Pangram column uses the product’s own labels on generated passages only. It cannot establish a Pangram false-positive rate. The paper reports passage rates, so do not reconstruct integer denominators from rounded percentages or transfer them to complete manuscripts.

The 92.8% often quoted from Table 2 is a five-generator average for rendered prose at 0.1% calibration FPR. In Table 16 the original extracted-text detector achieves 40.5% on GPT-6 Astra at 0.005% calibration FPR. The Pangram labels above come from a separate native rule. The same appendix tests a detector using rendered pages at a **calibration** FPR of 0.005%. Before exposure to the new models, its prose detection rates were 22.1% for GPT-6 Astra and 27.1% for Claude Opus 5.5. After adding 269 and 881 respective examples to training, they were 64.2% and 60.4%. The first comparison averaged two seeds, the updated model used one. This illustrates both the value of fresh labels and the danger of presenting a refreshed model as generalizing to an unseen release. It provides no estimate for GPT-6.3 Astra.

## Direct, indirect and missing evidence

| Target at review date | What can be supported | Required next evidence |
|---|---|---|
| [OpenAI GPT-6.3 Astra](https://developers.openai.com/api/docs/models) and the [healthcare configuration](https://help.openai.com/en/articles/9624314-model-release-notes) | The 11 December release notes describe both. Treat the healthcare configuration as a separate target. | No matched, openly reusable full-paper test for these releases was verified here. Keep both untested. Do not inherit GPT-6 or 6.1 results. |
| [GPT-6.2 Sol and GPT-6 Luna](https://developers.openai.com/api/docs/models) | Current catalog alternatives. [GPTZero 5.0 Table 04](https://gptzero.me/research/gptzero-5) reports 99.61% recall on 4,822 **GPT-6.1 Sol** items and 99.48% on 4,791 GPT-6 Astra items. | The table breaks out generators and genres separately. A research-paper row cannot be combined with a generator row to infer a medical result. |
| [Claude Fable 5.2, Opus 5.5 and Sonnet 5.5](https://platform.claude.com/docs/en/models/overview) | Opus 5.5 has the narrow direct evidence above. GPTZero reports 99.83% on 4,710 Opus 5.5 examples. Its Fable row concerns 5.1. | Obtain independently licensed output for each actual release. A routing alias, restricted preview or model requested without a returned ID is weaker evidence. |
| [Gemini 4 Neon](https://deepmind.google/models/model-cards/gemini-4-neon/), [Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) and [Argon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/) | Pangram 4.1 reports [2,318 fully generated, seven mixed and 16 human](https://www.pangram.com/blog/can-pangram-detect-gemini-4-argon) out of 2,341 Argon outputs. | This is a vendor positive set. Missing Neon and Carbon scientific-writing cases remain separate gaps. |
| [DeepSeek V4.1 Flash 1214](https://api-docs.deepseek.com/updates/) and [Qwen4 35B A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) | The [DeepSeek checkpoint](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) lists MIT terms. The Qwen card lists Apache 2.0. These are candidates for reproducible fallback tests on cleared input if local resources permit. | Record revision, quantization, template and license. Open weights do not establish open training data, zero compute cost or parity with proprietary models. No runs here. |

**Important distinction between generator and judge.** In a [November preprint](https://arxiv.org/abs/2611.26216) GPT-6.1 Sol, Fable 5.2 and Gemini 4 Carbon were tested as judges across many datasets. [Vals AI](https://www.vals.ai/blogs/ai-detection-benchmark) also evaluated frontier models as detectors. Its primary rewriting pool deliberately excluded some leading releases, then it ran a small additional challenge. Neither result licenses a claim of catching papers written by those same systems. No cloud judge, commercial detector, gated watermark API or private source library is required by this project.

### Evidence grades to preserve in reporting

- **Direct** means the exact release generated content in the listed setting. Require a verified label, a documented operation and authorized data before using it in a benchmark. A direct passage test remains limited to passages.
- **Adjacent** means a different version, unrelated domain, unknown routing, detached label or product-run demonstration. Use it to form hypotheses and design stress tests.
- **Missing** means no suitable open evidence was verified in this targeted search. It is not a negative test result. Publish a blank estimate and the reason. An untested model may still be in common use.

For medical manuscripts the gap is especially material. The [biomedical preprint](https://richardshelab.com/fine-grained-detection-biorxiv.pdf) included only ten source papers in the regeneration exercise and used earlier models. The [rheumatology analysis](https://arxiv.org/abs/2612.13497) used recent detectors on published text with unknown histories. Neither supplies release-specific medical sensitivity. The [open data audit](open-frontier.md) distinguishes usable observations from leads.

## The frontier challenge

1. **Freeze before refresh.** At every proposed evaluation date archive the roster of named releases, revisions and supported surfaces. Hold out the newest eligible release of each family and an entire unrelated family until scoring is complete. Compare a never-exposed baseline with a refreshed candidate evaluated on a different, later set. Date-lock known source documents too.
2. **Stratify actual workflows.** Keep direct drafting from a fact packet, rewriting an existing human paper, limited insertion, section replacement, multilingual translation, expert human revision, multi-model collaboration and agent-assisted synthesis separate. Retain H and E as protected controls for substantive drafting. On the separate any-assistance question score documented E events as positives. Include reported, independently evidenced non-text use in an evidence-only table.
3. **Challenge representation.** Blind identifiers, model declarations and source files. Vary JATS, DOCX, LaTeX, two-column PDFs, OCR, partial submissions, multilingual sections, tables, proof-heavy formats, boilerplate, quoted outputs and text extraction faults. Track eligibility per representation. Include truth-preserving paraphrase and repeated revisions alongside the unmodified case. Authoritative controls must include natural human editing.
4. **Model selection pressure.** In a sealed evaluation, group up to five independently documented, meaning-preserving alternatives from the same source family. Measure both typical results and whether any eligible version evades detection. Report pools of one, three and five separately on families with all five variants. Do not treat repeated variants as independent. Have blinded experts verify that the target contribution still survives. Removed contributions form a different task.
5. **Evaluate the worst supported cell.** Cross each release with medicine and AI research, then with operation. Measure the medical-AI cohort independently. Report denominators, documented negatives, recall, miss rates, uncertainty, abstentions and processing failures. A missing cell blocks a universal claim. Preserve every qualifying miss in a restricted error log, then design fixes using separate development examples. Retire a compromised holdout.

### Turning the zero-miss ambition into an honest test

A no-signal result never certifies human authorship. A case without reliable coverage remains unresolved. For a known-positive cohort let S be signals, N be no-signals, A be abstentions and F be processing failures. Record **silent misses** N divided by all positives, **effective miss rate** (N+A+F) divided by all positives, and **review burden** separately. In the five-version challenge a family fails complete detection if any eligible version fails to signal. Treating every paper as suspicious would violate the false-referral and burden requirements. Sending all papers to reviewers would fail the coverage and detection requirements.

**Stretch objective** • Zero observed misses among tested, traceable substantive contributions in every supported challenge cell, subject to the human and editing-only safety caps. Report every miss even if an older comparative threshold passes. Suppress any assertion of universal detection. Two histories can leave the exact same manuscript. Human-only and generated distributions also overlap, a limit examined by [Sadasivan and colleagues](https://arxiv.org/abs/2303.11156).

For illustration, with zero misses in n independent positive families the one-sided 95% upper miss bound is 1 − 0.05^(1/n). To bound the miss rate at 1% requires 299, and at 0.1% requires 2,995. For an illustrative family of **24** prespecified cells, using α=0.05/24 gives **615** and **6,171** per cell respectively. This is a separate design illustration. Combining it with existing superiority and plagiarism claims requires a new multiplicity plan. Correlated variants, selective participation and missing labels invalidate a naive count. A finite perfect test still cannot guarantee future performance.

## Where to spend limited compute

The proposed objective is to **maximize the lowest supported detection rate** over declared generator and workflow groups at a fixed paper-level safety and coverage constraint. Do the selection on development data only. Show each cell's uncertainty alongside the estimate. A group with no usable cases is a coverage gap. Keep weak results in the report. Repeatedly tuning against the same “unseen” cases makes them development data.

| Experiment in order | Increment over the prior baseline | What would refute its value |
|---|---|---|
| Cheap control | A regularized word and character model with source-family splits. Fit nuisance-only controls separately. | Performance collapses after matching journal, year, topic, length and layout. |
| Matched training | A small encoder trained on related human, edited and newly drafted versions. Explicitly separate faithful model editing from substantive drafting. | Better on old synthetic prose alone, or more referrals on translated human content. |
| Cross-family evidence | Compare an open local scoring model's conditional token statistics with the supervised model. Use held-out predictions for any fusion. | No extra detection at the same false-referral ceiling or gains restricted to related generating models. |
| Long manuscripts | Estimate sections separately, then calibrate one paper score with the number of sections accounted for. Compare with a simple pooled baseline. | Long clean methods and templated manuscripts produce extra referrals. |
| Robust training | Reweight difficult generators and hard human controls on development data. Compare the worst group's lower bound and review costs with unweighted training. | Average gains hide deterioration in an unseen family or a specific writing background. |
| Optional review | For eligible ambiguous cases, compare a slower local second pass with immediate abstention. Include both latency and new false alarms. | Apparent extra detection is explained by treating every uncertain case as a positive. |

Keep the training mix and challenge mix independent. Check indirect contamination through prompt packs, benchmark mirrors, model-generated training data and near-duplicate papers. Retain both matching and unmatched domains. Distinguish a local model's training-data transparency from the license on its weights. If only fully documented training corpora are permissible, treat models with unknown upstream data as outside that narrower comparison.

### How the system would respond to an unsupported submission

No current release can be inferred reliably from manuscript style alone. At intake, record what is actually observable, including language, section coverage, source-library date and extraction quality. If language or structure is unsupported, return a scoped abstention. If an otherwise eligible paper has no positive evidence, describe the limitations of the tested roster without guessing which generator, if any, wrote it. Never give a clean bill of authorship based on a low score. Test these communication rules in the same shadow review that measures editorial usefulness.
