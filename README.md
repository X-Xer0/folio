<div align="center">

# Folio

**Writing & source review that stays in your browser.**

[![Build and test](https://github.com/X-Xer0/folio/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/X-Xer0/folio/actions/workflows/checks.yml)
[![Live app](https://img.shields.io/badge/live-x--xer0.github.io%2Ffolio-145344?style=flat-square)](https://x-xer0.github.io/folio/)
[![Latest release](https://img.shields.io/github/v/release/X-Xer0/folio?style=flat-square)](https://github.com/X-Xer0/folio/releases/latest)

[Open the app](https://x-xer0.github.io/folio/) · [Offline HTML](https://github.com/X-Xer0/folio/releases/download/v0.3.0/Folio-v0.3.html) · [Source ZIP](https://github.com/X-Xer0/folio/releases/download/v0.3.0/Folio-v0.3-source.zip) · [SHA-256](https://github.com/X-Xer0/folio/releases/download/v0.3.0/Folio-v0.3-SHA256SUMS.txt)

<img src="docs/hero.png" alt="Folio full review showing a writing score, source overlap and citation check" width="100%">

</div>

Folio checks English paragraphs and manuscripts entirely on your device. **Check writing** scores passages for patterns associated with generated drafts. **Full review** adds abstract analysis, source matching, related papers and citation checks. No server, account or API key is needed.

## Demo

**Writing evidence** — inspect any passage, its score drivers and comparison cohort.

![Folio writing evidence](docs/writing-evidence.png)

**Source evidence** — highlighted overlaps against 1,542 bundled arXiv abstracts and your local files.

![Folio source evidence](docs/source-evidence.png)

## What Folio checks

| Check | Scope |
|---|---|
| Writing score | Two next-token models, a phrase classifier and structural features. Calibrated by length against historical originals and model drafts. Poor transfer to some new genres, especially essays and biomedical writing. |
| Additional abstract style | Two sensitivity settings for 90–350 English word tokens. The experimental 100-word scan applies to longer abstracts. Medical performance is limited, especially at the conservative cutoff. |
| Source overlap | Exact and fragmented word sequences against 1,542 bundled arXiv abstracts and your local files. Coverage excludes the wider web and paid publisher archives. |
| Related sources | BM25 and latent semantic analysis rank search leads independently of the overlap percentage. |
| Citation consistency | Bracketed numbers are compared with a numbered bibliography. This cannot verify the existence or accuracy of citations. |

> [!IMPORTANT]
> A writing score can be wrong in either direction. It does not establish authorship, measure the share of AI-written words or justify a disciplinary decision. A source match can be legitimate. A search with no matches cannot certify originality.

See the [v0.3 writing model and limitations](PROSE.md) and [v0.2 abstract and source checks](RELEASE.md) for results, false alerts and abstentions. The proposed 0.1% safety standard remains unverified; the [research archive](docs/research/) covers earlier studies and proposed validation.

## Try it

1. Open the [live app](https://x-xer0.github.io/folio/) or run **Folio.html** offline.
2. Select **AI paragraph**, then **Check writing**. This deliberately retained example returns an inconclusive score for known generated prose; compare it with the general-answers estimate.
3. Select **Published abstract**, then **Full review**. Its original is in the bundled library, so expect 100% overlap and an unchanged writing score.
4. Paste 45 or more English words, or import a trusted TXT, Markdown, PDF or DOCX file. Check the extracted text, then inspect passages, save a JSON report or print locally.

Full review exports can contain names and excerpts. A writing-only JSON export excludes the submitted prose.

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
- [Writing model and limitations](PROSE.md) and [abstract/source checks](RELEASE.md)
- [Evaluation scripts and results](study/) with [writing data sources](study/prose-rights.csv) and [abstract data sources](study/rights.csv)
- [Contributing](CONTRIBUTING.md) and [security reporting](SECURITY.md)

Pushes to `main` deploy the verified standalone app to GitHub Pages. No license has been granted for reuse of the original code. Third-party data and libraries retain their [respective terms](environment/README.md).
