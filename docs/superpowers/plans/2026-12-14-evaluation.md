# Evaluation infrastructure implementation plan

> Historical plan from 14 December 2026. See the [v0.2 status](../../../RELEASE.md) for current implementation and validation. Do not treat these proposed steps as executed or as authorization.

> **For agentic workers** • Future work only. After owner authorization use the executing-plans skill if available, one task at a time. This proposal contains no implementation. Stop at each human decision in the queue.

**Goal** • Establish that evaluation will preserve blinding, family independence, eligibility, masking and the correct operating unit before any detector is considered.

**Architecture** • Keep identifiers and permissions with the custodian, a blinded view with the scorer and decisions with the evaluator. A separate, sealed record joins outcomes. Use invented IDs and tiny hand-authored fixtures before permitted data.

**Tech stack** • Proposed for these tests only, Python 3.12+ with standard-library unittest and a separately approved statistical library for exact bounds. Select the later ML stack after feasibility. No detector dependencies have been installed.

**Spec** • [Proposed design](../specs/2026-12-14-manuscript-evidence-design.md), [reference](../../../protocol/reference.md), [analysis](../../../protocol/analysis.md) and [task states](../../../agents/queue.csv).

## Global constraints

- Work on one released task. Never use test labels to change thresholds, scores or eligibility. No confidential content, downloads, training, vendor traffic or spending within B1–B3.
- A source family crosses no partition. The unit is one selected version per independent family. H and E are distinct negative cells.
- Primary eligibility is at least 1,000 words of assessable English narrative. Keep faithful translations and exclude quoted experimental outputs.
- Keep outcomes signal, no signal, abstain and failure distinct. A positive abstention or failure contributes zero hits, and always remains in the eligible denominator.

## Review focus

1. A preprint and its translation linked only via a journal version must stay together.
2. Missing processing rights must prevent release even when DOI and content are public.
3. A masked result can fall on either side of a proposed threshold.
4. Many windows and abstentions can distort both the paper count and the estimated gain.
5. A human-written paper may consist largely of quoted AI examples and translated discussion.

## B1 • Family and permission audit

**Future files** • `study/families.py`, `tests/test_families.py`. Proposed interface `audit_families(records, links, partitions) -> Audit`. Each record supplies an opaque version ID and explicit allowed-use status. Links join related IDs. The audit returns canonical family membership, forbidden releases, missing IDs and cross-partition conflicts.

- [ ] Write tests named `test_transitive_versions`, `test_unknown_rights`, `test_dangling_link` and `test_order_invariance`. An A–B–C chain spanning train and held-out must fail. A missing permission blocks release. A reversed row order must yield identical groups.
- [ ] Run `python -m unittest discover -s tests -p 'test_families.py' -v` and confirm failure is due to the missing behavior.
- [ ] Implement the audit only. Keep it independent of paper text and author identifiers.
- [ ] Rerun the command. Require all tests passing and no file or network access. Request review of coverage for the first two failure modes and record the scoped change.

## B2 • Outcome accounting

**Future files** • `study/metrics.py`, `tests/test_metrics.py`. Proposed interfaces `map_interval(low, high, cutoff) -> decision`, `summarize(rows) -> cell_counts`, `upper_fpr(k, n, alpha) -> float`. The unit of input is a selected paper with family, domain, H/E/M/G, eligibility and decision. Reject duplicate primary rows.

- [ ] Write `test_mask` for [1,19] at 20 and 10 yielding no signal and indeterminate respectively. Write `test_denominators` for ten M cases with six hits, one negative, two abstentions and one failure. Expect recall 0.60 and coverage 0.70. Write `test_duplicate_family` and `test_bounds`. Require 2,994 zero-error controls to miss the 0.1% gate at α=0.05, 2,995 to pass, and 5,073 to pass at α=0.00625. Require undefined for n=0.
- [ ] Run `python -m unittest discover -s tests -p 'test_metrics.py' -v`. Confirm the missing behavior fails.
- [ ] Implement only the counting and bound functions. Cross-check nonzero bounds with independent binomial inversion. Require 2/10,000 to pass and 3/10,000 to fail at α=0.00625.
- [ ] Rerun and independently recompute the examples. Record discrepancies or pass evidence for review. Do not calculate a competitive outcome from fixtures.

## B3 • Blind assessment views

**Future files** • `study/views.py`, `tests/test_views.py`. Proposed interface `make_view(ordered_blocks, policy) -> AssessmentView`. Inputs are synthetic, already marked blocks with kind, text, document location and selected view. Outputs are retained narrative, reversible offsets, exclusions with reasons and eligibility status. This task has no PDF parser or model.

- [ ] Write `test_quoted_output` with 1,600 quoted words and 240 narrative words. It must not qualify. Write `test_translated_discussion` with 850 original and 150 translated narrative words. It qualifies. Write `test_offset_roundtrip`, `test_disclosure_blindness` and `test_unreliable_order`. Ambiguous order must abstain. Replacing an acknowledgment must leave scored text unchanged.
- [ ] Run `python -m unittest discover -s tests -p 'test_views.py' -v` and confirm missing behavior.
- [ ] Implement only the specified view transformation. Never execute embedded material.
- [ ] Run `python -m unittest discover -s tests -v` and review every retained block against the hand-annotated fixture. Record scope and return to the custodian at D2.

## Later decisions

B4 and B5 are research decision records, not authorization to purchase, train or publish. Document a permitted comparator matrix, pilot costs and a development-only ablation proposal. If evidence favors an existing system, preserve that result. D3, E1 and E2 belong to independent study personnel. Create any later model plan only after the relevant design has been reviewed and a new instruction releases it.

## Added evaluation work after the open-data revision

The new priority is R4–R6 in [the queue](../../../agents/queue.csv). The following are study designs for later release, with no implementation in this turn. Use the [frontier challenge](../../../evidence/frontier.md) and the [plagiarism protocol](../../../protocol/plagiarism.md) as separate specifications.

### B6 • Source evidence review

- [ ] Write the proposed protocol only in `study/reuse-evaluation.md`. Start with a traceable earlier source, a valid citation, two versions of the same work and a document whose source is absent.
- [ ] Check that an authorized test source stays searchable, the query and future versions cannot be retrieved as answers, and training examples never contain test-family derivatives.
- [ ] Check that a retrieved pair without distinctive reuse cannot become a finding. List exact-match, paraphrase, mosaic and translation metrics, plus false referrals on legitimate overlap.
- [ ] Have a reviewer trace a two-source example with one excluded source. Both links count in end-to-end recall. Only the available link counts in conditional retrieval recall.

### B7 • Held-out frontier comparison

- [ ] Draft `study/frontier-evaluation.md`. Record each named release and document whether any output is actually eligible. Keep a model used as judge out of generator counts.
- [ ] Check a family of five retained positive variants with four signals and one abstention. Report four of five detections, zero silent misses and one family failing complete detection.
- [ ] Check two independent channels each alerting on ten clean papers among 10,000. Distinct alerts mean 20 affected papers and an observed combined rate of 0.2%. Identical alerts mean ten affected papers and 0.1%. Neither alone establishes the confidence bound.
- [ ] Freeze the comparison and stop for independent statistical review. An unsupported release must have no reported detection rate. Keep the original zero-miss goal distinct from relative model improvements.
