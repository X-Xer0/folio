# Folio 0.2 · Offline abstract and source review

Open **Folio-v0.2.html** directly in a recent desktop browser, or open **Folio.html** inside the extracted v0.2 ZIP. In a Git checkout build it with `npm ci --ignore-scripts --omit=optional` and `python3 build.py`. No subscription, API key or server is required for the application.

[Read the release evidence](RELEASE.md) · [Reproduce the evaluation](environment/README.md) · [Original research index](RESEARCH-INDEX.md)

1. Select **Try example**, then **Review paper**. The example comes from the reference library, so its overlap should be 100%.
2. Paste your own English abstract or import trusted TXT, MD, PDF or DOCX files. Inspect extraction order and remove examples or quotations that should not be scored. Use clear Abstract and Introduction headings on longer papers.
3. Choose Conservative or Higher sensitivity. Check the measured tradeoff under the selector. The first prioritizes fewer flags and can miss most synthetic medical examples. Neither mode is validated for clinical or disciplinary use.
4. Add relevant permitted papers as local references. The bundled 1,542 arXiv abstracts cover a small slice of the literature. Check highlighted matches, citations and suggested sources separately.
5. Export only to private storage. The JSON contains filenames, source excerpts and location data. Clear the paper, remove added sources and close the tab when done.

**Use boundaries.** No finding establishes authorship, misconduct, reliable translation detection or originality. Unscored inputs stay unresolved. This release is a development study. The original plans in docs, protocol and evidence remain research proposals. Current results and remaining work are in RELEASE.md. Active branch is folio-v0.2.
