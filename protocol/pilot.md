# A pilot that can disprove the idea early

> Historical plan from 14 December 2026. See the [v0.2 status](../RELEASE.md) for current implementation and validation. Do not treat these proposed steps as executed or as authorization.

**Open-only scope** • The allocation is a planning ceiling. Use existing reusable cases or, after authorization, permitted open-model transformations of licensed works. Leave unavailable histories empty. Treat prospective recruitment and service estimates below as feasibility context. Do not purchase access or send text to vendors. There is a [separate reuse pilot](plagiarism.md). Shared source families must keep the same split across both studies.

**Research proposal only.** These are planned allocations and comparisons. No source papers have been acquired or created. The aim is to learn whether reference labels, authorized comparators and low-burden evaluation are feasible. Define the evaluation before selecting a detector.

## Use the same underlying work to vary one factor

Start with 20 permitted, non-confidential works for a structure and permission review. Count these within the proposed 240-family ceiling. Stop for missing license evidence, unreliable narrative extraction or an inability to blind conditions. Each additional work needs the same clearance. The separate 60-family labeler training exercise in the reference protocol precedes production adjudication and must be budgeted separately or drawn from a development-only subset that is then excluded from performance estimates.

| Panel | Medicine | AI | Medical AI | Purpose |
|---|---:|---:|---:|---|
| Paired editing and drafting | 60 | 60 | 24 | Test how each method responds when the same facts appear in different writing workflows. |
| Format, quote and template controls | 20 | 20 | 8 | Test score movement when authorship stays fixed. Include the 20 preliminary checks here. |
| Observed histories | 20 | 20 | 8 | Estimate recruitment, consent gaps, role agreement and time per adjudication. |
| Total independent families | 100 | 100 | 40 | No family enters the future confirmation cohort. |

The 40 medical-AI examples serve only as a separated pilot challenge. Fresh intersection sites and teams remain untouched for replication. If there are no real observed histories, document that limitation and leave that panel empty. Synthetic substitutions would answer a different question.

In the first panel compare a common original to three matched versions per family. For each of the three domains allocate half the families to professional human editing, faithful model editing and a model-drafted discussion revised by the author. Allocate the other half to human translation, faithful model translation and a new draft from a fact packet. The latter requires an appropriate non-English source with documented history and an English human reference. Where that pairing is infeasible, report the shortfall. Keep the factual packet, section lengths, references and formatting as similar as possible. Hide the conditions from scorers. Treat differences in baseline transfer as an explicit limitation.

Use two renderings of the same narrative in the format panel and one final version per naturally observed family. This yields at most 144 × 4 + 48 × 2 + 48 = **720 assessed views** before repeats. Five engines on every permitted view would mean up to 3,600 initial service evaluations. These figures describe a hypothetical external workload only. The active open study excludes external service evaluations. Begin with authorized offline checks. Estimate the local compute budget from eligible lengths, model size, batch size and repeat runs. Exclude any evaluation requiring paid credits.

### Counterexamples to keep even if performance falls

| Underlying history | What varies | What an informative outcome looks like |
|---|---|---|
| Human trial report | Add required reporting boilerplate or a registry quotation | Eligible narrative and verdict remain stable. Spurious alerts identify a parser or template problem. |
| Human clinical review | Professional editor versus language model correcting the same prose | Both are drafting controls. Large differences reveal dependence on editing style. |
| Bilingual human manuscript | Human translator versus faithful AI translation into English | Both remain eligible. A new interpretation introduced during translation requires separate adjudication. |
| Mixed discussion | Model drafts from notes, then an author checks facts and revises twice | Measure retention and sensitivity after each revision without assuming a monotonic decline. |
| Human AI paper | Add several pages of quoted generated answers in the experimental section | Quotation coverage changes. Authorship evidence on the unchanged prose should remain stable. |
| Formal results | Render identical proof and prose using two templates and two extraction routes | A decision flip implicates layout or extraction. Isolate proof claims from narrative claims. |
| Same submitted prose | One author used AI solely to plan analysis and another did not | A passive detector gets identical input. Only process or disclosure evidence can separate the histories. |
| Cited result | Replace a valid reference with an unresolved bibliographic entry in a test fixture | Only the reference-review channel should react. No increase in authorship suspicion is justified. |
| Partial provider signal | One method paragraph quotes a watermarked model response | Attribute the signal to the quoted output only. Require independent evidence for the author narrative. |

## Before deciding on a custom model

1. **Measure structure first.** Human reviewers mark narrative, quotations and exclusions on both versions of the format panel. Record block precision, recall and offset round trips. Propose a development target of ≥98% narrative token recall and ≥99% exclusion of quoted tokens, with every severe miss reviewed. Report confidence and site variation. A parser that fails this test goes back for correction before any classifier is compared.
2. **Establish open baselines.** On open development cases only, compare locally available methods, thresholds, agreement and compute. Summarize commercial scores separately from published evidence. Some products target any AI influence. Document target mismatch explicitly. A 240-family pilot cannot fit a defensible 0.1% tail threshold. Use exploratory curves and show raw counts at transparent settings.
3. **Test whether simple control signals solve the task.** Run a future diagnostic probe using only formatting, year, publisher, length and template. If a held-out nuisance-only probe reaches AUROC 0.65 or greater, inspect leakage before interpreting model gains. A lower result does not establish clean provenance. Repeat after matching, with an unseen venue.
4. **Ask whether extra model complexity earns its cost.** Compare a compact pooled baseline, separate domain adaptation, editing-aware labels, section-aware aggregation and a calibrated ensemble in that order. Use repeated grouped development splits. Track the incremental effect on H, E, mixed recall, coverage, runtime and domain shift for every change. Keep the best simpler option if benefits are unstable. Exclude paid inference from this open study.
5. **Return a feasibility decision.** Provide cost per authorized view, fraction excluded, editor minutes, recruitable T1 rate, discordance by endpoint, observed hard failures, comparator access gaps and sample-size scenarios. A valid outcome may be “only disclosure assistance is currently feasible.” No comparison from this pilot supports public claims of superiority.

## What the sponsor would need to choose later

Decide which venues and policy years matter, whether controlled or natural cases justify the claim, the harm ceiling, language expansion order, access budget, target review capacity and who owns data and appeals. The default proposed priorities are confidentiality, low false alerts, mixed-case recovery, coverage, then cost. Revisit those priorities before the confirmatory protocol is signed.
