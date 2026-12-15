# Coverage across medicine, AI and their intersection

**Open-only constraint** • This map applies to the AI and source-reuse studies. Record available full text, usable abstracts, source visibility and generator labels separately in each stratum. Seek only permitted open cases. Report every empty cell. Direct recruitment is outside current scope.

**Design goal** • Make missing coverage visible. Each row below defines a sampling stratum and the most important counterexample to include. The rows describe future recruitment. None is certified. “All medicine” is an aspiration that needs repeated specialty-level validation.

## Sampling plan

Use one primary specialty assigned independently of labels, then multiple secondary tags. Start with a journal or society classification checked by a human and harmonize biomedical topics with [NLM MeSH](https://www.nlm.nih.gov/mesh/meshhome.html). Overlay study designs from the [EQUATOR reporting library](https://www.equator-network.org/) and validate their coverage with subject experts. For AI use venue tracks, paper task and subject categories together. Do not use the resulting taxonomy as a classifier feature. Keep the intersection out of both primary tests. Freeze hierarchy, exclusions, sampling weights and ambiguous cases before scoring.

### Medical sampling frame

| Field cluster | Include | Important counterexample |
|---|---|---|
| General practice, internal and hospital medicine | Multimorbidity cohorts, pragmatic trials, brief reports | Routine care descriptions and copied checklist text |
| Cardiology, vascular medicine and stroke | Devices, outcomes, interventions and registry research | Endpoint definitions and guideline language |
| Respiratory, critical care, emergency and anesthesia | Care pathways, ventilation cohorts, triage and acute care trials | Identical outcomes, time windows and units |
| Oncology, hematology and palliative care | Early phase and definitive trials, abstracts and survivorship | Protocol language, abstract word limits and sponsor editing |
| Neurology, psychiatry, psychology and addiction | Scales, longitudinal cohorts and qualitative work | Standard symptom scales and participant quotations |
| Pediatrics, neonatology and adolescent health | Growth, development, neonatal and rare pediatric work | Assent templates and potentially identifying case details |
| Obstetrics, gynecology, reproductive and sexual health | Pregnancy outcomes, fertility studies, systematic reviews | Sensitive small cohorts and repeated clinical definitions |
| Surgery, orthopedics, transplantation and perioperative care | Technical reports, registries, follow-up and technique comparisons | Procedural conventions and boilerplate |
| Radiology, nuclear medicine, pathology and laboratory medicine | Diagnostic accuracy, reporting systems and imaging cohorts | Structured findings and short diagnostic labels |
| Infectious disease, immunology and public health | Surveillance, prevention, multicenter cohorts and vaccine outcomes | Reused case definitions, translated guidance and location drift |
| Endocrine, nutrition, renal and metabolic medicine | Diet interventions, diabetes and kidney outcomes | Units and formula-heavy reporting |
| Gastroenterology, hepatology, urology and nephrology | Screening cohorts, intervention trials and staging studies | Standard scores, grades and numerical density |
| Dermatology, ophthalmology, otolaryngology and dentistry | Image studies, oral health, short technical pieces | Figure legends, anatomical nomenclature and layouts |
| Rheumatology, musculoskeletal medicine, pain and rehabilitation | Longitudinal disability research and therapy reviews | Validated questionnaire text and professional rewriting |
| Pharmacology, pharmacy and toxicology | Therapeutic comparisons, safety surveillance and real-world evidence | Product names, standard safety terms and templated reports |
| Nursing, midwifery, allied health and clinical education | Education, simulation, interviews and implementation research | Participant speech, training scenarios and institutional forms |
| Geriatrics, disability, social care and health equity | Community cohorts, care experiences and inclusive research | Accessible language, co-written lay summaries and interpreters |
| Epidemiology, prevention, environment and global health | Outbreak analyses, multinational surveys and population studies | Country-specific formatting, harmonized survey instruments |
| Health systems, economics, informatics and policy | Registries, record linkage, cost analyses and guidelines | Code lists, administrative terminology and structured recommendations |
| Basic, translational, genomic and preclinical research | Laboratory science articles, biomarker development and animal research | Nomenclature, highly repetitive methods and platform descriptions |
| Genetics, rare disease and case-based specialties | Case series, family histories and diagnostic odysseys | Privacy, tiny samples and formulaic case narratives |
| Forensic, occupational, sports and other specialties | Exposure research, injury, legal medicine and uncommon publication types | Statutory language, certification forms and jurisdiction effects |

Overlapping rows are intentional tags. Assign a renal outcomes paper once for primary analysis, then retain both renal tags. Include an “other or unmapped” stratum and periodically review emerging fields. Never ingest patient charts or identifiable records to fill gaps.

### AI sampling frame

| Field cluster | Include | Important counterexample |
|---|---|---|
| Learning theory, optimization, statistics and probabilistic ML | Proofs, derivations and theory-heavy appendices | Standard theorem language and symbols mistaken for prose |
| NLP, speech, foundation models and evaluation | Prompts, generated examples, dialogues, multilingual corpora | Verbatim outputs that are experimental observations |
| Computer vision, graphics, multimodal and generative models | Image synthesis, recognition, diagrams and media comparisons | Caption-heavy pages and repeated metrics |
| Reinforcement learning, agents, planning and robotics | Algorithm descriptions, interactions and simulation studies | Pseudocode, environment descriptions and agent transcripts |
| Graph, recommendation, retrieval, data mining and search | Benchmarks, ranking tasks and ablations | Common benchmark definitions and table dominance |
| AI systems, infrastructure, hardware and efficient models | Throughput, scaling, compression and deployment studies | Configuration blocks, device names, formulas and code |
| Knowledge representation, reasoning and symbolic AI | Logic, program synthesis, verification and theorem proving | Machine-readable formal languages and proof conventions |
| Safety, fairness, interpretability and human–AI interaction | Audits, red teaming, policy and user studies | Quoted adversarial prompts, transcripts and normative statements |
| Data, benchmarks, reproducibility and negative results | Dataset cards, replication, competition and evaluation reports | Required checklists, shared tasks and templated limitations |
| Applied AI, scientific discovery and interdisciplinary work | Physical sciences, economics, climate and education | Domain shift, unusual notation and nonstandard venue formats |

### Dedicated medical-AI replication

Hold out at least one venue and author network for each of imaging and pathology, clinical prediction, medical NLP and question answering, biomedical informatics and omics, digital health and devices, and evidence synthesis with AI. Match comparator papers by specialty, study design and AI-as-subject status. Tag prompts and generated reports as quoted research material. Separately test a genuine research-use disclosure with entirely human-written prose. Review examples of required reporting language such as TRIPOD+AI, CONSORT-AI or STARD-AI against the protocol authors actually followed. Checklist compliance has no authorship label.

## Cross-cutting challenges

| Axis | Proposed controls and holdouts |
|---|---|
| Design | Randomized trials, observational work, diagnostic and prediction studies, systematic reviews and meta-analyses, case reports, protocols, guidelines, qualitative work, methods, preclinical articles and mixed methods. Keep editorials, letters, position papers and peer reviews distinct. |
| Section | Abstract, introduction, related work, methods, results, discussion, limitations, conclusion and supplement. Report whole papers and isolated sections. Benchmark abstracts alone by length and structured format. |
| Language | English originals, human translation, AI translation, bilingual drafting and professional editing. Then separate pilots chosen with partners for Mandarin Chinese, Spanish, Portuguese, Arabic, Hindi, French, Japanese and other represented languages. Verify permissions and language experts. Calibrate scripts separately. Do not transfer English word floors to Chinese characters. |
| Publication stage | Submission, revised submission, preprint, accepted manuscript, copyedited proof and version of record. Compare versions within families. |
| Formats | JATS XML, DOCX, native and scanned PDFs, source LaTeX, plain text, double columns, references inline, math-heavy layouts and extraction corruption. Distinguish visible, quoted, hidden and metadata text. |
| Author workflow | Individual and collaborative writing, professional medical writers, accessibility tools, non-native writing backgrounds, traditional grammar checking, translation, generative revision, drafts from notes and repeated human rewrites. |
| Generator | At least three unrelated hosted families and two open-weight lineages in a pilot where permitted, including unseen versions and smaller models. Record interface, region, date, version, generation parameters if available, retrieval or tool assistance and watermark eligibility. Unknown stays unknown. |

## Recruitment order and stopping scope

**First feasibility round** • Use 240 distinct seed families as a proposed ceiling, 100 medical, 100 AI and 40 intersection. Diversify the medical sample over trials, observational studies, reviews, diagnostic work and case-based writing. Diversify AI over empirical, theory, data, systems and evaluation work. Include hard controls from every axis, using matched subsets instead of a full Cartesian product. Start with 20 non-confidential licensed families for permissions and extraction checks. A pilot is for feasibility and variance estimation. Even all 240 families cannot support a 0.1% safety claim.

**Expansion** • Build a source inventory for every row with license, number of independent H/E/M/G/X families, unique sites, years, coverage and support status. Reserve unseen institutions and time periods. Enrich hard cases in development and stress tests. Sample the confirmatory target mixture prospectively, distinct from quota-enriched stress sets. Use within-field estimates and macro-averaged specialty results in addition to the representative average. Publish empty or underpowered cells as unsupported. Do not certify specialties using a pooled result. The [analysis plan](analysis.md) sets the scale of confirmatory evidence.
