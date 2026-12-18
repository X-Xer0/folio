# Contributing to Folio

Use a short-lived branch from main and open a focused pull request. Describe the observed problem, the change and the checks you ran. Add a regression case for each corrected bug. Use synthetic text or authorized open examples. Never attach confidential manuscripts, patient information, credentials or private reports.

## Before opening a pull request

1. Follow [the build instructions](README.md#build-from-source) and run the [Python suite](environment/README.md).
2. For UI changes, run the offline browser smoke test and check a narrow viewport. Include a screenshot using the built-in example only.
3. For detection changes, record the model, data versions, split unit, thresholds, denominators, abstentions and failures. Keep related drafts together. Distinguish development results from independent validation.
4. For dataset changes, record the applicable license and provenance. Keep raw training files in external scratch storage. Never upload manuscripts to remote scoring services.
5. Review the staged diff. Keep generated HTML, archives and dependency folders out of Git. Commit model assets only with their reproduction details and updated evaluation.

Report security problems [privately](SECURITY.md). Avoid posting details in a normal issue.
