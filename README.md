# Folio

[![Build and test](https://github.com/X-Xer0/folio/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/X-Xer0/folio/actions/workflows/checks.yml)
[![Research preview](https://img.shields.io/badge/research_preview-v0.2.0-145344)](https://github.com/X-Xer0/folio/releases/tag/v0.2.0)

Folio reviews scientific manuscripts in your browser. It highlights shared passages, suggests related papers, checks numbered citations and screens English abstracts for writing patterns associated with generated drafts. The application runs offline with no account, server or API key.

**[Download the standalone app](https://github.com/X-Xer0/folio/releases/download/v0.2.0/Folio-v0.2.html)** · [Release files and checksums](https://github.com/X-Xer0/folio/releases/tag/v0.2.0) · [Evaluation and limitations](RELEASE.md)

> [!IMPORTANT]
> Folio is a research preview. A writing signal cannot establish AI use or misconduct. An overlap can be legitimate, and an empty search does not certify originality. Never base an adverse decision on this screen alone.

## Try it

1. Download the HTML file and open it in a recent desktop browser. If you use the release ZIP, open **Folio.html** after extraction.
2. Choose **Try example**, then **Review paper**. The example is in the bundled library, so you should see 100% overlap with its source.
3. Paste your own abstract or import a trusted TXT, Markdown, PDF or DOCX file. Check the extracted text and add relevant earlier papers with **Add sources**.
4. Inspect the highlighted passages and citation context. Print a report or save JSON locally. Exports can include filenames and manuscript excerpts.

<details>
<summary>Preview the example review</summary>

![Folio showing its built-in abstract and the matching original source](docs/preview.png)

The example uses [arXiv 2005.11045](https://arxiv.org/abs/2005.11045).
</details>

## What Folio checks

| Check | Scope |
|---|---|
| Abstract style | Two sensitivity settings for 90–350 English word tokens. The experimental 100-word scan applies to longer abstracts. Medical performance is limited, especially at the conservative cutoff. |
| Source overlap | Exact and fragmented word sequences against 1,542 bundled arXiv abstracts and your local files. Coverage excludes the wider web and paid publisher archives. |
| Related sources | BM25 and latent semantic analysis rank search leads independently of the overlap percentage. |
| Citation consistency | Bracketed numbers are compared with a numbered bibliography. This cannot verify the existence or accuracy of citations. |

The [development results](RELEASE.md) report false alerts, abstentions and family-level uncertainty. The proposed 0.1% safety standard remains unverified. [Research archive](RESEARCH-INDEX.md) covers earlier studies and proposed validation.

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
