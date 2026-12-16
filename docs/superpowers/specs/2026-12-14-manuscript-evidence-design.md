# Research proposal for assessing AI contributions and unattributed reuse

> Historical plan from 14 December 2026. See the [v0.2 status](../../../RELEASE.md) for current implementation and validation. Do not treat these proposed steps as executed or as authorization.

**Status** • Candidate design for later review, 14 December 2026. Only research and environment preparation have been requested. No implementation decision or performance claim is implied.

## What the first study should decide

Can the strongest reproducible approach using free open data detect **surviving substantive model drafting** on the weakest current release and recover earlier sources of **unattributed reuse** while protecting legitimate editing, translation and attributed overlap? Test the [current generator roster](../../../evidence/frontier.md) and [source-reuse protocol](../../../protocol/plagiarism.md) independently. Retain the market-engine comparison as a conditional objective requiring equivalent open evidence. Zero observed misses is the stretch objective. No-signal never confers clearance. Test medicine and AI separately. A second study should measure whether adding screening to a universal declaration improves editorial decisions and whether optional records add value beyond both.

An example illustrates the limit. A clinician writes a paragraph and accepts a grammar correction. Another author pastes exactly that final paragraph after asking a model to compose it from notes. A text-only analysis receives the same input. It cannot always determine the history. A paper can also be entirely human-written while every experiment uses an AI system. These cases force different evidence requirements.

**My proposed first audience** is an editorial research team evaluating the methods in shadow mode, with results hidden from editorial decisions. A private author check is a separate use case. Prospective evidence, a venue agreement and an appeal process would precede any use affecting an author. Costs, cloud permissions, launch languages and operating thresholds remain proposals.

## Approaches

| Approach | What it can deliver | What could defeat it | Decision |
|---|---|---|---|
| Uniform disclosure plus optional records | A low-cost account of writing, methods and non-text use for every cooperating author | Incomplete records, missed events, participation bias | Mandatory comparator for utility. Useful independently of detection. |
| Passive analysis of a paper | Coverage of legacy literature and submissions without logs | Similar text from different histories, translation, template and extraction artifacts | Benchmark on common text alone. Reuse a strong open baseline if a bespoke model adds little. |
| Separate text, process and disclosure evidence with venue-specific review | A specific question, its scope, alternatives and an audit trail | Cost, privacy, conflicting records, reviewer anchoring | Recommended research path. Keep each channel independently measurable. |

Prohibit retrospective rankings of authors, institution profiles, covert keylogging, percentage-of-guilt displays and automatic acceptance, rejection, misconduct findings or external complaints. Do not train on complaints, low-quality reviews or the presence of AI as a study subject as labels of writing behavior.

## One assessment, five independent records

1. **Text** receives only the authorized, anonymized assessment view. Its outputs are review signal, no signal at the tested sensitivity, abstention or processing failure. Store the document decision separately from any proposed localization, the eligible word count, exclusions and reasons. A low score can miss AI. Neither a native percent nor a passage highlight proves a writing event.
2. **Process** may contain an author-supplied version diff, explicitly consented event receipt or provider verification. Record issuer, version binding, scope, validation status, contradictions and uncovered periods. A valid assertion about a figure cannot authenticate surrounding prose. Missing evidence stays unknown.
3. **Disclosure** records the author's own role descriptions, locations in the submission package, tool/version when given, and whether required fields can be assessed. Distinguish unavailable cover letter from a confirmed omission. A documented draft may be allowed.
4. **Research integrity** may separately record a reference mismatch, unverified data claim or missing reporting element. Require a direct source and human verification. Never feed these results into the writing score or deduce fabrication, scientific invalidity, intent or authorship from prose.

5. **Source reuse** examines authorized earlier versions, aligned excerpts, chronology and attribution. Preserve matched but credited text and unsearchable sources as distinct outcomes. Never feed a writing score into source retrieval or an overlap percentage into drafting labels.

Only a trained editor interprets the five records together. A later system should preserve dissent between them. Testing the text channel must hide every other channel, including the author statement, editing log, generated filenames, article time, publisher, identity and metadata.

## Candidate study pipeline

| Stage | Contract for later work | Fail closed when |
|---|---|---|
| Admit a version | Check custody, purpose, permitted processing, deadline for deletion and consent. Bind a pseudonymous source family to the exact version. | Permission is unclear, a clinical case may identify someone, or the file cannot be safely handled. |
| Recover structure | Prefer publisher XML or authorized source. Cross-check PDF reading order. For DOCX use a specified final view with tracked changes separately protected. Assign stable section and span anchors. | OCR, columns, broken tables or hidden text make eligibility unreliable. Preserve the failed case in the denominator. |
| Select prose | Independently annotate narrative, generic text, prompts, model outputs being studied, references, quotations, figures and equations. Retain a reversible map. | Insufficient eligible text, unknown language, conflicting versions, or unsupported genre. |
| Estimate evidence | Compare the methods in the research dossier. Estimate at paper level using held-out data. Test a separate localization task. | Out-of-scope input, unreliable extraction, disagreement beyond calibrated limits or no valid threshold. |
| Interpret separately | Show eligible word count, tested scope, uncertainty, relevant policy passage and unresolved alternate explanations. | No applicable policy or ambiguity. Return a question for authorized human review only. |
| Resolve and audit | Record reviewer rationale, corroboration and appeal or correction. Monitor missed events with a random audit of non-referrals. | Unexplained drift, excessive false referrals, privacy incident or missing process protections. Suspend affected use. |

No untrusted source should be compiled, macros run, external links followed automatically or embedded instructions treated as commands. Passwords, hidden comments and tracked identities are excluded. Full-paper extraction must be evaluated independently against hand-marked spans before comparing classifiers.

## Working scope

The first comparison is English long-form research prose, including English translations. Short abstracts, multilingual manuscripts, figures, code, non-English translation pairs and mathematical proofs remain explicit separate studies with their own gates. The entire medical and AI sampling frame is in [the coverage plan](../../../protocol/coverage.md). The [reference standard](../../../protocol/reference.md) defines outcomes and the [analysis plan](../../../protocol/analysis.md) controls any future superiority claim.

### Cases a reviewer must be able to resolve

- **Polished systematic review** with an AI-assisted database search. Editing-only control for drafting if the history supports it. Separately inspect methods disclosure of the search. Never mark the review generated from formulaic PRISMA language.
- **Model evaluation paper** containing 1,600 words of quoted output and 240 words of narrative. Exclude the output. The short narrative belongs in a separate study and the full-paper route abstains.
- **AI-drafted discussion with two rounds of human revision** and a complete disclosure. A surviving qualifying contribution may be a true positive. A compliant disclosure may resolve the policy question immediately.
- **Verified chart receipt and absent writing history**. Evidence covers the chart alone. A page-level score cannot resolve authorship of the chart or clinical validity.
- **Conflicting record and score**. Preserve the alternate explanation and the original score. A blinded adjudicator can mark the history unresolved. Never use a detector to break the tie.

### Example of a future editorial note

> The manuscript includes 2,140 words of assessable English prose. The discussion met the study's review threshold. The translated methods were included. Quoted model responses were excluded. Human editing could produce a similar pattern. The cover letter is unavailable, so disclosure status is unknown. An editor can check the submission materials and, if appropriate, ask which passages were drafted, translated or revised with assistance. No authorship or policy conclusion has been made.

This note is fictional. It illustrates language for a future user study. If the localization or coverage tests fail, omit the affected details. A private research report must also show model version, evaluation cohort, false-alert interval, uncertainty and the scope of any records.

## Decision boundaries

Proceed within the free, open evidence available. Leave any unavailable proprietary comparison unscored. Release the evidence ledger and protocol even if every detector fails. If disclosure alone achieves equivalent editorial outcomes at lower burden, recommend it. If only bulk indicators generalize, restrict output to aggregate estimates with uncertainty and prohibit individual flags. If one specialty passes, describe that specialty precisely.
