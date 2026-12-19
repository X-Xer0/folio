# AI use and plagiarism in medical and AI research papers

> Historical plan from 14 December 2026. See [writing results](../../PROSE.md) and [abstract and source checks](../../RELEASE.md) for implementation and limitations. Do not treat these proposed steps as executed or as authorization.

**Research synthesis and proposed study • 14 December 2026**

## The decision

Invest first in **two open benchmarks**. The first asks whether the latest models leave detectable drafting evidence after realistic revision. The second asks whether earlier sources of unattributed reuse can be recovered, including after an AI rewrite. Preserve independent outcomes. An author can copy without using AI, and a model can draft without copying.

**The new priority is to minimize missed cases on the weakest supported generator and workflow.** Measure every miss, including processing failures, without lowering protections for genuine authors. A result below threshold cannot certify that a paper is human-written or original. Open evidence falls short of proving universal detection.

| Start here | What the evidence changes |
|---|---|
| [Current frontier tests](../../evidence/frontier.md) | In [SnapJudge Appendix F](https://arxiv.org/html/2610.21062v2#A6), Pangram 4 labeled only 21.1% of GPT-6 Astra and 21.9% of Claude Opus 5.5 extracted scientific prose passages as AI or mixed. These are small, controlled passage experiments. The newest releases need new tests. |
| [Free model-output datasets](../../evidence/open-frontier.md) | The most practical initial cases are arXiv abstract variants. The available biomedical examples are too sparse to validate current generators or subtle edits. Keep unverified releases visibly untested. |
| [Plagiarism study](../../protocol/plagiarism.md) | Retrieve earlier sources, align the reused passages and examine attribution. Test exact copying, patchwriting, mosaics, paraphrase and translation. Show where the index has no coverage. |
| [Open reuse benchmarks](../../evidence/plagiarism-data.md) | Use clearly reusable material and version links. Treat copyrighted research-only benchmark scores as context. Separate credited overlap from actionable concerns. |

The proposed shared corpus would use only free, openly reusable material with verified terms. The earlier market panel is a comparison objective conditional on availability of valid public evidence. No paid API, private manuscript collection, restricted benchmark or external scoring service is required. The immediate comparator is the strongest reproducible open baseline on the same data.

**What the original AI-writing studies still tell us.** The strongest opportunity is detecting substantive model drafting that survives real revision while protecting authors who use legitimate translation, editing or conventional scientific language. Proving that distinction would be valuable even if the best outcome were an existing detector plus better editorial procedures.

A manuscript can support an estimate about the prose it contains. The same text can follow different writing histories. A model can advise on an analysis, generate discarded drafts or edit a cover letter without leaving evidence in the paper. No text-only system can identify every such event. A credible service must say what it examined, what its evidence can support, how often it errs in the relevant population and why it sometimes withholds a result.

**What would count as a breakthrough?** On previously unseen papers, recover more documented mixed drafting than the strongest available alternatives at the same stringent paper-level false-positive limit. Repeat in medicine and AI independently. Preserve coverage, protect editing-only authors and demonstrate that the resulting review process resolves more real issues without increasing unwarranted action. No study in this review established that complete chain for contemporary manuscripts.

### Three numbers worth remembering

| Finding | What it changes |
|---|---|
| **0.999 → 0.596 AUROC** in an [oncology experiment](https://ascopubs.org/doi/10.1200/CCI.24.00077) | GPTZero's ranking changed dramatically between wholly generated GPT-4 abstracts and abstracts with a generated background. Benchmark realistic mixtures separately. |
| **85.9% → 27.2%** in [SciSlopBench, Tables 2–3](https://arxiv.org/html/2610.00531v1) | The first figure is correct ranking within matched pairs. The second is sensitivity at 5% false positives on individual papers. Each answers a different question. |
| **44.5% expected precision** in a [design scenario](../../protocol/analysis.md) | At 0.1% prevalence, 80% sensitivity and 0.1% false referrals, about 8 of 18 alerts in 10,000 submissions would be true. A referral cannot carry the weight of a verdict. |

## 1. Which problem is being solved?

| Question | Best evidence | Output worth studying |
|---|---|---|
| Did this passage reuse an earlier source without adequate attribution? | Earlier licensed version, matched spans, chronology and attribution review. | Source-linked concern with benign alternatives and coverage gaps. |
| Was connected prose substantially drafted by a model? | Independent, version-linked writing history for labels. Passive text screening for the candidate. | Document-level review signal, uncertainty, abstention and separately validated localization. |
| Did AI edit or translate human writing? | Paired original and revised text plus an accepted-event record. | Distinct type and scope of assistance. A control for the substantive-drafting endpoint. |
| Was AI used to design, analyze, code or illustrate the research? | Author declaration, records, methods and authorized artifacts. | Role-specific evidence with missing information identified. |
| Does the evidence match the disclosure rule? | Full submission package and effective venue, track and article policy. | A neutral question for a responsible editor. |
| Is a citation, result or image trustworthy? | Primary sources, study materials, data checks and domain review. | Independently verified concern about the item in question. |
| How widespread is usage across a field? | Population sampling, time controls and validated mixture estimates. | Aggregate trends with uncertainty. No list of purported users. |

The first two questions define the main benchmarks. The other questions need separate evidence. A legitimate tool may support all six questions with separate reporting and validation. A single “AI percentage” collapses them.

## 2. Where the evidence is strongest and weakest

### Medical writing

The [medical evidence table](../../evidence/clinical.md) covers twelve studies across abstract experiments, sections, full manuscripts, languages and observed publishing. Early work by [Gao and colleagues](https://www.nature.com/articles/s41746-023-00819-6) found a detector AUROC of 0.94 on 50 genuine and 50 generated abstracts. Blinded reviewers missed generated work and flagged genuine writing. This remains a useful historical test. A small title-to-abstract task says little about discrimination among two equally polished trials.

The [ASCO study](https://ascopubs.org/doi/10.1200/CCI.24.00077) offers the best simple demonstration of task dependence. The investigators created both full abstracts and versions in which only the background changed. They also round-tripped originals through Spanish. At the studied thresholds, translated versions were flagged at 33%, 3% and 0% by three tools. A credible successor must separate a content decision from a language-service effect. Translation into publication English by a real research team is a stronger test than round-trip conversion.

The [rehabilitation study](https://link.springer.com/article/10.1007/s40979-024-00155-6) found Turnitin detection of generated versions fell from 94% to 30% after rephrasing. A [2026 dental study](https://link.springer.com/article/10.1186/s41073-026-00228-9) found different detector rankings with full documents. Thirty controls and different layouts cannot establish rare errors. A [Chinese-language study](https://www.cjstp.cn/EN/article/downloadArticleFile.do?attachType=PDF&id=9240#page=5) found one tool flagged 303 of 518 polished medical review abstracts under its combined medium/high-risk rule. A system that identifies polishing perfectly could still fail the substantive-drafting task.

Real-world denominators give a different warning. The [JAMA Network Open preprint](https://arxiv.org/abs/2603.19316) found six overlapping cases among 195 flags and 15 declarations of writing assistance. Neither the score nor the statement was complete ground truth. [Six commercial tools](https://link.springer.com/article/10.1007/s43681-026-01591-5) produced widely differing results on 250 shared biomedical and health abstracts. Agreement measures consistency. Without histories one cannot determine which detector was right.

### AI and computer science

The [AI research evidence table](../../evidence/scholarly.md) covers twelve resources. Three difficulties dominate.

1. **The paper can contain genuine model outputs as experimental data.** Quoted chats and model responses can dwarf the author narrative. A region detector that correctly recognizes model-written examples could produce an entirely wrong editorial interpretation. Mask them before measuring author prose and audit the mask separately.
2. **The representation can change the task.** The [SnapJudge preprint](https://arxiv.org/abs/2610.21062) reported about 92% sensitivity on regenerated proof passages at a 0.1% calibration FPR using rendered images. Exact source, extracted text and page images retain different evidence. Require the same typesetting for matched controls and unseen rendering pipelines. The result warrants a math-specific experiment, with no presumption that it extends to whole papers.
3. **Known revisions and random mixtures differ.** [CHEAT](https://arxiv.org/pdf/2304.12008#page=6) reports a trained mixture result near chance despite near-perfect outcomes on simpler settings. [Real revision logs](https://arxiv.org/html/2606.15583v2) contain 869 editing sessions derived from only 45 source pairs. Repeated sessions improve process understanding, while the number of independent manuscripts remains small.

The [FabTab preprint](https://arxiv.org/html/2603.19712v1) reports a sharp drop in detecting synthetic table fabrication on a held-out generator. Identifying suspect table structure is an integrity task with its own reference. In [SciSlopBench](https://arxiv.org/html/2610.00531v1) some controls were selected using a low score from another detector. This can give a candidate that resembles the screening detector an artificial advantage. Reject detector-filtered controls for confirmatory evidence.

### Population studies and publication rules

In more than 15 million biomedical abstracts, [Kobak and colleagues](https://pubmed.ncbi.nlm.nih.gov/40601754/) estimated a lower bound of 13.5% with LLM processing in 2024. [Liang and colleagues](https://www.nature.com/articles/s41562-025-02273-8) estimated 22.5% of arXiv computer science abstract **sentences** were modified in September 2024. The units, periods and types of assistance differ. Neither value is a base rate for undisclosed substantive drafting. A diagnostic word list would mishandle topic drift, common wording and language differences.

[An analysis of 13,867 disclosure statements](https://aclanthology.org/2026.findings-emnlp.2282/) found editing frequently reported. Rules also diverge across [JAMA](https://jamanetwork.com/journals/jama/fullarticle/2852772), [ICLR](https://iclr.cc/Conferences/2026/AuthorGuide) and even different tracks at the same conference. The [December NeurIPS position-track account](https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-position-paper-track/) describes 18 reversals among 60 authors who responded to requests for evidence. This is a case for procedural safeguards. Those responses were selected and do not measure detector FPR. See the [policy matrix and editorial experiment](../../protocol/governance.md).

## 3. What today's frontier means

The [product comparison](../../evidence/products.md) identifies leading commercial options, version evidence, official eligibility, score meanings and independent tests. There is no defensible universal ranking across these materials. The aspirational commercial panel reflects current research-facing workflows and breadth of evidence, without assuming market share or negotiated access.

| Source of the result | What the organization reports | Why it cannot be the project's pass mark |
|---|---|---|
| [Pangram 4.1](https://www.pangram.com/research/model-card/pangram-4-1) | 70 false positives in 781,981 in-scope English web examples, approximately 0.0090%. | A filtered web population, with its own rule for mixed writing. Medicine and AI need matched manuscript tests. |
| [GPTZero 5.0](https://gptzero.me/research/gptzero-5) | 0/306 historical originals flagged, 585/612 rewrites and 306/306 new abstracts detected. | Repeated sources, one Gemini generation pipeline and a label for rewrites that conflicts with protecting language-only edits. |
| [Copyleaks V11](https://copyleaks.com/ai-detector/testing-methodology) | 15/51,765 scholarly human examples flagged in its row, about 0.0290%. | Verify the table inconsistencies, scientific ground truth, product settings and field-specific sensitivity. |
| [Originality.ai 5.0 Max](https://originality.ai/blog/introducing-originality-5-0-and-max) | 72.75% three-class accuracy in the December OpAI-Bench retest. | A multiclass endpoint over progressive revisions differs from a document false-positive ceiling. |
| [Turnitin through iThenticate](https://guides.ithenticate.com/hc/en-us/articles/27835303398541-AI-writing-detection-in-the-Similarity-Report) | Fraction of qualifying prose, with results between 1 and 19% masked. | Treat masking consistently. A 200-word abstract cannot be padded to meet the 300-word minimum. |

These results are vendor-reported. Some nominal false-positive figures are **lower** than the proposed 0.1% safety ceiling. Meeting that ceiling alone cannot establish parity. Any future market comparison needs head-to-head results on authorized, independent cases with the same costs of errors and separate native defaults. Keep it unscored where such public evidence is unavailable. A reliable product may outperform a proposed model. Verify that result and prefer the simpler option if it meets the needs.

[NIST's text-to-text pilot](https://www.nist.gov/publications/2024-nist-genai-pilot-study-text-text-evaluation-overview-and-results) is a useful model for independent evaluation rounds and changing generators. Its summaries differ from manuscripts. [An independent Chicago working paper](https://bfi.uchicago.edu/wp-content/uploads/2025/09/BFI_WP_2025-116.pdf) found strong commercial results on some longer texts. In other settings [a NAACL study](https://aclanthology.org/2025.findings-naacl.271/) found sensitivity as low as zero at 1% FPR for tested methods. These can both be true. Length, genre, generator, editing, reference standards and thresholds change the problem.

## 4. Which methods deserve experiments?

**A practical shortlist, in cost order.** Each row is a hypothesis for later evaluation. No implementation, training or model selection has occurred.

| Candidate | Reason to test | Failure test and decision |
|---|---|---|
| Universal declaration and a trained editor | Covers activities with no text trace. A strong baseline for editorial utility. | Test reporting burden and omissions against independent histories. Keep this route available if screening fails. |
| Simple lexical and stylistic controls | Word and character n-grams, function-word patterns and sentence length reveal cheap shortcuts. | Compare with topic-only, date-only and source-only controls. Remove a learned feature if it mostly predicts venue, generator template or editorial style. Never use vocabulary blacklists as decisive evidence. |
| Probability-based methods | [DetectGPT](https://proceedings.mlr.press/v202/mitchell23a.html), [Fast-DetectGPT](https://arxiv.org/abs/2310.05130) and [Binoculars](https://proceedings.mlr.press/v235/hans24a.html) offer curvature or paired-model reference signals without target-specific classifier training. | Score with accessible local models. Measure compute and loss on unseen architectures and low-variation methods. Retain only if complementary at the target tail of the ROC. |
| Compact supervised encoder | Contrast human drafts, professional editing, language-only AI variants and substantive model drafting from the same source material. Include English and specialist encoders as separate trials. | Compare against simpler controls with families held out. Use an explicit editing class and an independent challenge of heavy revision. Discard improvements that vanish after removing dates and templates. |
| Section-aware document model | Differentiate highly constrained methods from narrative discussion. Compare robust pooling, a top-quantile approach and learned aggregation using out-of-fold segment scores. | Fit on whole-paper outcomes. Control for the number of eligible windows. Require lower false positives on long documents without missing small real contributions. |
| Separate passage model | [HACo-Det](https://aclanthology.org/2025.acl-long.1069/) and [SPEAR](https://arxiv.org/abs/2612.07623) motivate explicit boundaries and uncertainty. | Evaluate manually aligned evidence, false highlights and independent annotator agreement. Suppress fine-grained claims unless this separate test passes. |
| Optional combined model | Combine only complementary, out-of-fold text signals. Benchmark a small calibrated regularized model before a more complex ensemble. | Multiple detectors can repeat the same bias. Drop channels with little marginal gain, high latency, poor licensing or failure under shift. Keep disclosure and identity out of passive scores. |
| Specialized formal content | Compare normalized text, rendered snippets and source on the same proofs. Treat formula recognition as its own modality. | New typesetting and unseen venues must preserve any gain. Never let a renderer watermark or journal style solve the task. |

### Recommended experiment sequence

**Start with the failure modes.** [RAID](https://arxiv.org/abs/2405.07940) spans over six million generations and variation in models, domains, transformations and decoding. [DeBERTa-ConPara](https://aclanthology.org/2026.aacl-long.82.pdf) reports 96.57% sensitivity at 1% FPR on the RAID hidden test. Training includes the RAID training partition. Its normalization gains concentrated in two perturbation types. Test controlled normalization with raw and normalized views while preserving scientific symbols and offsets. A leaderboard win could reflect protection against one formatting change.

**Make the paired-control study the main scientific contribution.** For each development source, include a human editor, a conventional spelling tool, generative polishing, translation, a draft from notes and two rounds of revision by actual authors. Match content and format. The [ARB preprint](https://arxiv.org/abs/2607.29539) reports Binoculars recall of 93.5% on direct generation and 15.1% on model-rewritten human text at 1% FPR. The interpretation depends on the desired target. [OpAI-Bench](https://arxiv.org/abs/2606.06481) finds intermediate revisions can be harder than either endpoint. A monotone mapping from edit strength to probability is unsafe to assume.

**Measure where an improvement originates.** Compare a pooled encoder to domain-specific adaptation, add section type, add hard editing controls, add a separate probability feature, then compare calibrated pooling with the best individual system. Keep examples, held-out split, compute allowance and alert budget fixed. Repeat with length-only, topic-only and layout-only probes. Remove a feature if its apparent gain disappears under matched sources or unseen publisher layouts. A generalized classifier should survive an ablation in which citations, identifiers, formatting, dates and acknowledgments disappear.

**Make future generators part of the benchmark.** A [2026 preprint on 4,000 PNAS abstracts](https://arxiv.org/html/2610.11599v1) examined 23 versions. With same-version training, median sensitivity was 99.9% at 1% calibrated FPR. With only earlier vendor versions, the transitions to GPT-5 and Muse-Glimmer produced just 26.6% and 3.8%. Most other transitions were much easier. Test rolling dates, unopened model families and the reverse problem of missing older drafts after retraining. Freeze one version before the next release arrives. Restrict claims to the interval actually observed.

### The fairness question is empirical

[Early work](https://pubmed.ncbi.nlm.nih.gov/37521038/) documented elevated false flags for non-native English writers. [A 2026 Czech-language re-examination](https://aclanthology.org/2026.eacl-srw.20/) found no systematic bias across its tested families, while [another 2026 audit](https://aclanthology.org/2026.acl-long.109/) found heterogeneous disparities in student essays. [A professional editing study](https://aclanthology.org/2026.emnlp-industry.109/) examined 135,389 manuscript pairs and found editing moved detectors in different directions. The practical conclusion is to validate each release on actual workflows, across translation and editing conditions, while keeping sensitive characteristics out of scoring.

Expert performance also depends on the task. [An ACL study](https://aclanthology.org/2025.acl-long.267/) found a majority vote among five experienced readers wrong on just one of 300 article classifications. The medical studies show quite different human results under other conditions. Measure unassisted experts, differences between reviewers, time and anchoring. Human review needs its own quality assurance.

## 5. Provider evidence, documents and integrity

Provider marks test a narrower hypothesis than passive detection. [OpenAI's December technical report](https://cdn.openai.com/pdf/5355b4b4-9738-4fb1-9027-5c1cbbc4200c/textgrain-entropy-calibrated-watermarking-for-language-model-text-dec-2026.pdf) describes textGrain for eligible EU outputs and supported opt-in API routes. [Anthropic](https://www.anthropic.com/news/claude-text-watermark) describes a private-preview detector. [Google DeepMind](https://deepmind.google/blog/watermarking-ai-generated-text-and-video-with-synthid/) describes weaker signals for factual, low-variation text. Record provider, generation surface, date, locale and eligibility, then test false matches on humans, unmarked models and quoted outputs. Evaluate authorized verifiers only on the population they can cover. Include coverage across the whole intake. A missing, unsupported or invalid mark leaves origin unresolved.

[C2PA](https://c2pa.org/faqs/) illustrates signed evidence about an asset. A verified issuer and file binding can support a specific history claim. A signature cannot establish that unrecorded steps never occurred. Prefer voluntary version-linked declarations and minimal receipts. Validate continuity, issuer trust and which bytes or passage the claim covers. A quoted benchmark output can carry a genuine watermark. The surrounding paper could be human-authored.

Research into the origins of ideas, such as [IdeaLens](https://arxiv.org/abs/2610.06778), addresses another question. Training on inferred labels and testing on controlled plans cannot validate assignment of credit or priority for scientific discoveries. Reserve ideation for author records and independent assessment.

For references, compare bibliographic fields with [Crossref](https://www.crossref.org/documentation/retrieve-metadata/rest-api/) and primary publisher records. Confirm any [retraction or correction](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/) in context. A failed lookup can reflect a preprint, a missing DOI, incomplete indexing or a transcription error. For purported number inconsistencies, first check versions, rounding, subgroups and study design. Separate concerns from writing evidence even when they overlap. Factual quality and generative origin are independent axes.

## 6. What the next team should fund

| Decision | Minimum useful evidence | Condition to stop or narrow |
|---|---|---|
| Can the target be labeled? | Two independent adjudicators agree on real histories, including difficult translations and rewrites. Rights and custody are explicit. | If labels collapse after review, study observed writing events or disclosure support. |
| Can it be measured cheaply? | A small pilot estimates extraction reliability, consent yield, comparator access, discordance and annotation time. | If reliable history requires inaccessible material, limit the project to controlled benchmarks. |
| Does a new method add value? | On development-only comparisons, mixed-case gains survive hard negatives, time shift, common text and matched FPR. | Reuse an open baseline if it performs equally well and meets privacy requirements. |
| Can “better” be defended? | Independent tests and replication satisfy [the complete statistical criteria](../../protocol/analysis.md). | Withhold the broad claim for missing products, underpowered controls, unreachable operating points or a failed domain. |
| Is it worth using? | Shadow evaluation shows an advantage over structured disclosure alone with acceptable human burden. | Retain the disclosure route if screening offers too little incremental value. |

The [AI pilot plan](../../protocol/pilot.md) proposes up to 240 families across three cohorts and specifies nine counterexamples and conditions for narrowing the work. The principal resource constraint is independent reference material. At a hypothetical 20 minutes per judgment, two readings of 240 cases cost 160 reviewer-hours before disputes. Three variants per family would take 480 hours if all require independent double review. Use actual pilot times to budget expansion. At the proposed safety threshold, even a test with zero errors needs 5,073 independent decisions in each of four control cells under the stated error allocation. The statistical plan explains why real sample needs may be much larger.

## 7. Scope of this review

This targeted evidence review does not include a registered systematic review or a meta-analysis. The search covered primary research and preprints via scholarly and general web search, arXiv full-text discovery, PubMed-indexed records, proceedings, publishers, government publications, official product documentation and venue rules. The [review log](../../evidence/method.md) describes search families and limitations. The [evidence register](../../evidence/sources.csv) distinguishes study results from product claims and policy.

No unpublished manuscripts, participant logs, private datasets, API credentials or paid products were accessed. No detector was built, trained, run or independently benchmarked. The proposed English-first scope, pilot sizes, target thresholds, budgets and reviewer workflow are research choices for review. Nothing in the package establishes readiness to decide a manuscript's fate.
