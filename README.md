# Folio

[![Build and test](https://github.com/X-Xer0/folio/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/X-Xer0/folio/actions/workflows/checks.yml)
**Version 0.3 · local research preview** · [Writing model, results and limitations](PROSE.md) · [Earlier abstract and source checks](RELEASE.md)

Folio checks English paragraphs and manuscripts entirely in the browser. **Check writing** runs a text model without sending it any source documents. **Full review** also runs the v0.2 abstract, overlap, retrieval and citation checks. No server, account or key is needed.

> [!IMPORTANT]
> A writing score can be wrong in either direction. It does not establish authorship, measure the share of AI-written words or justify a disciplinary decision. A source match can be legitimate. A search with no matches cannot certify originality.

## Try it

1. Open **Folio-v0.3.html** or the extracted **Folio.html** in a recent desktop browser.
2. Select **AI paragraph**, then **Check writing**. This deliberately retained example shows an inconclusive result for known generated prose. Compare the main score with the estimate for general answers.
3. Paste 45 or more English words or import a trusted TXT, Markdown, PDF or DOCX file. Check the extracted text. Select passages to see their scores and locate the text.
4. Compare **AI abstract** with **Published abstract** using **Full review**. The published abstract is in the local library, so expect 100% overlap. Adding other sources leaves the writing scores unchanged.
5. Save a JSON report or print the review locally. Full review exports can contain names and excerpts. A writing-only JSON export contains scores, contributions and offsets without the submitted prose.

<details>
<summary>Preview the example review</summary>

![Folio showing its built-in abstract and the matching original source](docs/preview.png)

The example uses [arXiv 2005.11045](https://arxiv.org/abs/2005.11045).
</details>

## What Folio checks

| Check | Scope |
|---|---|
| Writing score | Two next-token models, a phrase classifier and structural features. Calibrated by length against historical originals and model drafts. Poor transfer to some new genres, especially essays and biomedical writing. |
| Additional abstract style | Two sensitivity settings for 90–350 English word tokens. The experimental 100-word scan applies to longer abstracts. Medical performance is limited, especially at the conservative cutoff. |
| Source overlap | Exact and fragmented word sequences against 1,542 bundled arXiv abstracts and your local files. Coverage excludes the wider web and paid publisher archives. |
| Related sources | BM25 and latent semantic analysis rank search leads independently of the overlap percentage. |
| Citation consistency | Bracketed numbers are compared with a numbered bibliography. This cannot verify the existence or accuracy of citations. |

The [v0.2 development results](RELEASE.md) report false alerts, abstentions and family-level uncertainty. The proposed 0.1% safety standard remains unverified. [Research archive](RESEARCH-INDEX.md) covers earlier studies and proposed validation.

## Build from source

Use Node.js 22 or later, npm and Python 3.14. No training or corpus download is required to build the app.

```sh
npm ci --ignore-scripts --omit=optional
npm test
npm run build
```

Open the generated **Folio.html**. For Python tests, the browser smoke test, training and package verification, see [Reproduction](environment/README.md).

## Project guide

- [Browser app](app/) and [tests](tests/)
- [Evaluation scripts and results](study/) and [data provenance](study/rights.csv)
- [Contributing](CONTRIBUTING.md) and [security reporting](SECURITY.md)

No license has been granted for reuse of the original code. Third-party data and libraries retain their [respective terms](environment/README.md).
