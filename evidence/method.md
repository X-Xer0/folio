# How to interpret and update the evidence

**Cutoff** • 14 December 2026. This is a purposive research review aimed at deciding which claims to test. It does not establish an exhaustive count of publications. No pooled effect, public leaderboard order or validated minimum accuracy follows.

## Search record

General web and scientific literature searches led to primary records on journal and conference sites, PubMed, arXiv, author-hosted papers, official standards, conference policies, vendor documentation and model cards. The independent reviews focused on biomedical manuscripts, scholarly AI papers and products. Cross-checks targeted generalization, newer versions, provider marking and statistics. Search themes below are reproducible starting points, with close synonyms used during discovery.

| Family | Terms to repeat | Prioritize |
|---|---|---|
| Newest generators | GPT-6.3 Astra, GPT-6.2, Claude Opus 5.5, Fable 5.2, Gemini 4 Neon, Qwen4, DeepSeek V4.1 + generated scientific writing detection, public dataset cards and reported model | Match version, generation role, underlying license and exact manuscript test. Separate scoring models from generators. |
| Open plagiarism | PAN 2025 and 2026, multi-source retrieval, scientific reuse, translation, content licensing, version pairs and credited summaries | Organizer terms, corrected paper tables, data licenses, source chronology and missing-source tests |
| Medical | biomedical OR medical OR oncology OR surgery OR nursing + AI-generated abstracts + detectors + full manuscripts + polished OR translated | Matched papers, independent evaluation, exact thresholds and task-specific controls |
| AI papers | arXiv OR ACL OR ICLR + scientific paper detection + coauthoring OR AI polishing OR proofreading OR mathematical proofs | Primary results tables, distinct seeds, released resources and realistic tasks |
| Robustness | LLM generated text + TPR at low FPR + unseen domain OR version shift OR paraphrase OR localization | Held-out model families, end-to-end paper false alarms, contemporary challenge sets |
| Fairness | AI detectors + non-native OR professional editing OR multilingual OR translation + false positives | Positive and negative findings, matched revisions and source population |
| Market | Product name + current release notes, model card, API interpretation, eligibility, false positives and evaluation | Original dated documentation and independent studies on the same release when available |
| Provider signals | text watermark + textGrain OR SynthID OR Claude + detector eligibility | Product surface, country, release, access status and limits |
| Editorial practice | ICMJE, GAMER, JAMA, NeurIPS, ICLR and ICML + AI use, disclosure, reviewers or outcomes | Official rules by year and track, correction or follow-up reports |
| Sources and methods | PMC text mining, arXiv licenses, Crossref metadata, EQUATOR, NIST binomial limits | Official access routes and methods documentation |

Prefer exact sample and denominator over summaries. Keep peer-reviewed articles, conference abstracts, working papers, preprints, product claims and policy separate. Use abstracts when necessary and limit inferences to the available text. A preprint accepted for a future event is still treated as preliminary here. Exclude comparison blogs as proof, vendor claims without attributable scope as pass criteria, and score-only observational studies as evidence of accuracy. Include the latter when they clarify disagreement. The design tables are proposals, separate from empirical findings.

## Reading the register

The UTF-8 [CSV](sources.csv) records the source ID, source year or undated status, title or short identifying label, evidence type, URL, observation and caveat. M and A are the detailed medical and AI tables. V includes vendor and comparator evidence. S covers general methods, fairness, drift and provenance. P covers policy. R covers access and statistics. The register tracks evidence records, including multiple observations from the same publication. The update adds L for public generation data, J for reuse benchmarks, F for frontier releases and K for plagiarism methods and rights. There are 166 evidence records and 162 distinct URLs. Multiple URLs may reference one work. Four repeated URL pairs are M09/V19, A10/L12, S14/L11 and V06/F15. Count unique URLs separately from evidence rows. URLs identify the public records, with no downloaded article bodies.

## Limitations and refresh procedure

- English-language search terms predominate. There is some non-English evidence. Formal multilingual searches by native reviewers are needed before language claims. Training-set overlap, unpublished vendor evaluations and rejected submissions remain hard to observe.
- This review did not run subscription database queries, duplicate-blind systematic screening, formal publication-bias analysis or head-to-head testing. Figures were extracted from primary reports where available. Preprint revisions may change. Code availability was not exhaustively tested. A live vendor product may differ from the documented version.
- Append a dated row for each changed claim. Check DOI, article status, errata, withdrawals, conflicts, actual release, cohort, target definition, denominators, confidence and license. Preserve old claims with their date. If a source is unavailable, mark it unresolved and remove any claim that depends solely on it from the current recommendations.
- Before a funded comparison, expand to bibliographic databases available to the institution and register a protocol. Use two human screeners, record search dates and exact queries, deduplicate publication versions, track exclusions and grade bias for selection, labeling, blinding, missingness, leakage, threshold selection and external validity.
