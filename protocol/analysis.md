# Statistical analysis plan for a future blinded comparison

> Historical plan from 14 December 2026. See the [v0.2 status](../RELEASE.md) for current implementation and validation. Do not treat these proposed steps as executed or as authorization.

**Scope update** • The active approach uses free, reusable data and local open baselines. Compare a frozen lexical baseline, one open probability method and an open supervised candidate when eligible. Select the strongest comparator on development data before a blinded comparison. The five-engine comparison and its error allocation below describe a conditional future claim. No private data or vendor access is authorized. The original figures remain design examples. A superiority claim about commercial products requires matched public evidence. Recalculate the test family for any other panel.

The comparative floors below do not achieve the [zero-miss objective](../evidence/frontier.md). Report failure to meet that objective for any supported miss. Also measure the [independent plagiarism task and combined false referrals](plagiarism.md). Do not transfer the original four-cell confidence calculation to the expanded set of hypotheses.

**Draft for preregistration.** Every threshold here is a proposal. No detector was run. No evidence currently supports a claim of superiority. Numerical examples are design calculations. Obtain editorial input on the harm budget and independent statistical review before sealing the protocol.

## What would justify a claim?

Define two separate populations, medicine and AI research, using [the coverage frame](coverage.md). Keep intersection papers for an independent test. Compare on the *same* manuscript versions from [the reference standard](reference.md). H is documented human writing, E is language assistance only, M is substantive mixed drafting in the primary band and G is predominantly generated. The main endpoint is M. The utility endpoint is correct referrals and burden per 1,000 submissions. A detector must first protect H and E.

**A claim about a specific comparator and domain requires all of the following.**

| Criterion | Proposed rule at frozen thresholds |
|---|---|
| False referrals | For H and E separately, the upper bound for false positives among decisions must be ≤0.1% in each claimed domain. Also report referrals among all eligible controls. |
| Coverage | Decisions on ≥90% of each of H, E, M and G, with a minimum of 80% in each prespecified supported major subgroup. No class may trail the comparator by more than 2 percentage points in observed coverage. Report intervals. |
| Mixed drafting | Absolute gain in M recall of at least 5 percentage points and a multiplicity-adjusted one-sided lower confidence bound for the paired gain above zero. At least 60% all-eligible M recall as an operational floor. |
| Extensive drafting | At least 90% all-eligible G recall, and the adjusted lower bound for paired difference exceeds −2 percentage points. Report fully generated papers separately. |
| Comparative safety | For both H and E, upper bound on the paired difference in false referrals per eligible paper below +0.05 percentage points. Do not trade a large relative harm for recall. Publish absolute counts and both rates. |
| Replication and burden | Pass again on a later independently held cohort in the same intended scope. Require evidence of editorial value against disclosure-only review with no excess unsupported action before any deployment. |

The recall and coverage floors are observed operational targets. Confidence tests apply where stated. At ceiling a five-point gain may be impossible. **Call that an inconclusive superiority test or a tie when justified.** A separately preregistered comparison could test lower wrongful referral or review cost at noninferior sensitivity. Never switch objectives after looking. A higher AUROC, lower runtime or stronger biomedical result cannot rescue another failed endpoint. A claim of surpassing the panel needs every named comparison in both domains under equivalent conditions. Name inaccessible, untestable and inconclusive comparisons.

**Claim boundaries.** A missing or underpowered T1 G group blocks overall frontier superiority, even if synthetic G performs well. Publish the T1 M contrast with its adjusted interval and precisely defined controls, labeled a mixed-drafting result only. Comparisons with open methods, results after specific levels of human revision and sensitivity in any single specialty are exploratory. A separate confirmatory claim about these needs prespecified contrasts, sample sizes and new error control. Neither success on an easier subgroup nor easier synthetic G can replace a co-primary requirement.

## What to freeze

1. Register target, bands, sampling population, full model and version identifiers, consent and licensing basis, comparison cohort, randomization seed, input transformations, eligibility, exclusion rules, error taxonomy, event definitions, statistical family, thresholds, sample size, stop rules and signed analysis version before scoring the lockbox.
2. For the conditional market comparison, the five engines are Turnitin through iThenticate, GPTZero, Pangram, Originality.ai Max and Copyleaks Balanced. Recheck the [dated catalog](../evidence/products.md). Freeze the live successors or original versions before comparing. Include Paperpal, peer-reviewed open methods, cheap baselines and unaided readers as secondary comparisons. Avoid counting two interfaces to the same model twice.
3. Create a primary **common-input** cohort by intersecting published format, language and length support prospectively, subject to independent permission for every service. Tokenize the same text view, retain paragraph structure and check input receipts for truncation. Use the same serialized content behind any necessary file wrapper. No vendor-specific padding or arbitrary chunking. Unexpected refusal, silent truncation, masked indeterminacy, paid-access outage or extraction loss is logged, never silently dropped. An inaccessible vendor cannot be scored as failing.
4. Create separate **native workflow** panels for uploadable source documents, short abstracts, formal proofs and multilingual text. Use each product's documented defaults and keep its own label, denominator, class probabilities, score unit and masked interval. Present raw outcomes on eligible intersections and on the full intake. Do not pool native comparisons with the confirmatory tests.
5. A custodian randomizes order, interleaves classes and systems over time, limits identical retests to a prespecified 5% stability subset where permitted and tracks effective version changes with fixed sentinels. If a vendor changes during measurement, isolate version cohorts or obtain a clean rerun. No lockbox tuning.
6. For each ordinal or continuous output preregister direction and class mapping, then choose one threshold per engine and domain on an independent operating-point set. Target the highest M sensitivity subject to the H and E ceilings and coverage. Use a conservative safety buffer, independent confirmation or simultaneous bounds for searched thresholds. Filter only by rules frozen before test. Preserve masked intervals. A 1–19% mask is below a 20% rule and indeterminate at 10%. A fixed native decision can participate only if the scope and constraints are attainable. Do not interpolate unobserved scores. For engines that cannot reach the budget report the tradeoff and withhold matched superiority.

## Counting rules and uncertainty

Each unique eligible paper is assigned **signal, no signal, abstain or processing failure**. Coverage is (signals + no signals) / eligible. Effective recall is positive signals / all eligible positives, so failures and abstentions reduce yield. Conditional recall uses decided positives. Report the unconditional referral rate among controls alongside the conditional false-positive rate (FPR), with H and E kept separate. Count undecided cases with any actual escalation as referrals. Report intake-to-eligibility, by-group exclusions, review minutes, timeout and withdrawal rates separately. Neither eligibility losses nor abstention equal true negatives.

Use **one independent family per primary observation**, sampled from a prespecified within-domain target mixture. For the four absolute FPR bounds reserve 0.025 total one-sided error, 0.00625 each. Use an exact upper binomial limit for independent decided controls. At zero false positives it equals **1 − α^(1/n)**. At k>0 solve Pr[Binomial(n, upper) ≤ k] = α. See the [NIST binomial interval reference](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm) for inversion. Use one-sided tail areas here. Approximate symmetric intervals are inadequate for rare events.

| Decided independent controls in one cell | Zero errors, ordinary one-sided 95% upper FPR | Zero errors, four-cell safety upper FPR |
|---:|---:|---:|
| 100 | 2.9513% | 4.9485% |
| 1,000 | 0.2991% | 0.5062% |
| 2,995 | 0.1000% | 0.1693% |
| 5,073 | 0.0590% | 0.1000% |
| 10,000 | 0.0300% | 0.0507% |

The last displayed decimals are rounded. With zero errors, the minimum for a 0.1% ceiling is 2,995 per cell at ordinary 95% or 5,073 under this safety allocation, **20,292 decided controls across four cells**. At 10,000 controls up to two errors still meet the adjusted absolute gate. This calculation is a best case. It ignores dropouts, dependence and nonzero underlying error. At 0.05% true FPR the chance of zero errors among 5,073 independent controls is only about 7.9%. Plan for power at a plausible nonzero rate. At ordinary 95%, even zero errors needs 29,956 controls to bound 0.01%.

**Power to pass one safety cell.** With independent decided negatives, find the largest integer k with the binomial CDF at p=0.001 no greater than 0.00625. Evaluate that CDF at the hypothesized real error rate. At a true 0.05% FPR and 10,000 decisions, the probability of k≤2 is 12.5%. At 30,000 the cutoff is 16 and the chance is 66.4%. At 50,000 it is 32 and 92.9%. Joint power across domains and the paired comparisons may be much lower. Even a good detector may require a consortium. Scope a credible pilot first.

**Paired comparisons.** Reserve the other 0.025 for five engines × two domains × four contrasts (M, G, H, E), or 0.000625 per one-sided comparison with Bonferroni. On a positive cell the difference equals (candidate-only hits minus comparator-only hits) divided by all eligible positives. On negatives use false referrals. Use simultaneous one-sided paired score bounds or invert an exact unconditional test on the discordant multinomial counts with validated software. Preselect the method before opening outcomes. For sparse comparative safety a conservative prespecified fallback is the exact upper bound on candidate-only false flags, ignoring comparator-only errors. Even with zero such events this needs **14,752 eligible controls per cell** to bound a 0.05 percentage point margin at that alpha. No bootstrap of zero errors can prove safety.

Sample size for an initial paired M calculation uses approximate n = (z[1−α] + z[power])² × d / Δ² with discordance d. At 90% marginal power, Δ=0.05 and d=0.25 it gives roughly 2,033 independent M papers per domain for testing a zero difference. This is neither joint power nor the probability of exceeding the observed 5-point minimum. Size G noninferiority separately. Before confirmation simulate the entire decision rule including a plausible true gain **above** five points, actual discordance, event rates, site variation, coverage, label error, multiple engines, uncertainty in calibration and losses. Do not treat a pilot as the final comparison.

If related authors or sites create dependence, or the sample is a quota-weighted mixture, exact independent-binomial arithmetic is illustrative only. Redesign the primary independent sample or prespecify design-aware score or profile intervals with simulation-checked coverage under clustering. Report site-specific results. Resample matched families together within strata, and independent sites first where supported, for secondary uncertainty and sensitivity analysis. Avoid extreme-tail bootstrap with too few clusters. If a credible bound cannot be computed, mark insufficient evidence.

## Why prevalence and scope matter

Assume, for illustration, effective sensitivity of 80%, unconditional false referral of 0.1% and complete adjudication in a stream of 10,000. Precision = sensitivity × prevalence / [sensitivity × prevalence + FPR × (1 − prevalence)]. The prevalence here is the target drafting event. Estimates of any editing do not supply it.

| Assumed prevalence | True referrals | False referrals, expected | Expected precision |
|---:|---:|---:|---:|
| 0.1% | 8 | 9.99 | 44.5% |
| 1% | 80 | 9.9 | 89.0% |
| 5% | 400 | 9.5 | 97.7% |
| 10% | 800 | 9 | 98.9% |

At 1% prevalence and 1% FPR, precision falls to 44.7%. This is why the commercial headline accuracy does not settle the editorial question. For an observed study estimate precision only from a representative verified stream or transparent prevalence reweighting, propagating uncertainty and verification bias. A nonconsecutive, balanced test set is unsuitable for direct deployment probabilities. Present sensitivity curves across prevalence assumptions.

## Secondary outcomes and adversarial checks

- **Thresholds and calibration.** Report full confusion matrices, AUROC, partial AUROC up to 1% FPR, precision–recall curves with prevalence, sensitivity at 0.1%, 0.5% and 1% FPR when estimable, coverage–risk curves and denominators. Label post-hoc curve points exploratory. For actual probabilities evaluate Brier score, log loss, calibration intercept/slope, reliability plots and sparse-tail counts on representative data. Use disjoint calibration and test cohorts. Withhold probabilities after shift. Never calibrate a fraction of highlighted text into an implied authorship percentage.
- **Localization.** On adjudicated spans, report token and span precision/recall, macro F1 by work, overlap at intersection-over-union ≥0.5 under one-to-one matching, endpoint error, and false highlights per 10,000 human words. Also report the fraction of H and E papers with any false highlight. If 20 independent windows each have 1% FPR, an any-hit rule reaches 18.2% per paper. Windows in real papers overlap, so estimate the actual document null. Suppress highlighting until independently validated.
- **Robustness.** Hold out complete generator families and later versions, new editing prompts, mixed generators, human revision, paraphrase, translation, disciplinary templates, low-entropy methods, Unicode variation, PDF renderers, OCR and equation density. Compare every deterioration against matched controls. Report worst supported group, uncertainty and low-power groups. No unseen-model guarantee.
- **Fairness.** Monitor false referral, false highlights, sensitivity, abstention and reviewer follow-up by self-reported writing background, translation, professional editing, region when authorized, language and intersections. Never infer identity from a name or affiliation. Investigate excess FPR of 0.1 percentage points or over twice the pooled rate and coverage gaps >5 points. These are review triggers. Small cells require more data and limited claims. Absence of statistical significance is insufficient.
- **Burden and reproducibility.** Report cost per 1,000 eligible papers and per additional verified referral, p50/p95 latency, compute, API failures, reviewer time, unresolved requests and appeals. Re-run only development sentinels after material changes. A new confirmatory claim needs a fresh lockbox.
