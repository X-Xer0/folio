# Research environment

The supplied working directory is a local Git snapshot. No remote was set. The portable archive excludes Git metadata, virtual environments and caches. The environment is intentionally limited to Markdown and PDF reading. The browser package and optional training environment are documented in [the release notes](../RELEASE.md).

**Verified host configuration** • Linux, Git 2.56.1, uv 0.13.15 and CPython 3.14.10. The locked research packages are markdown-it-py, mdurl and pypdf. Python 3.12 to 3.14 is allowed. The lockfile fixes resolved versions and hashes. For this workspace the isolated environment lives in the sibling scratch area, outside the published directory.

From the original project root, the following commands reuse the configured local cache and environment.

```sh
export UV_CACHE_DIR="$(cd ../../work && pwd)/uv-cache"
export UV_PROJECT_ENVIRONMENT="$(cd ../../work && pwd)/research-env"
uv sync --frozen --offline
uv run --frozen --offline python -c "import markdown_it, pypdf; print(markdown_it.__version__, pypdf.__version__)"
```

From a fresh archive extraction on a machine with uv and a supported Python, use a local cache and default virtual environment. The first synchronization needs package access.

```sh
UV_CACHE_DIR="$PWD/.uv-cache" uv sync --frozen
UV_CACHE_DIR="$PWD/.uv-cache" uv run --frozen python -c "import markdown_it, pypdf; print(markdown_it.__version__, pypdf.__version__)"
```

Reading the Markdown and CSV files requires no installation. A new runtime for modeling must be selected separately once hardware, target language, model licenses and confidentiality requirements are known. This documentation environment is not a production dependency choice.

No credentials belong here. Use institution-managed storage and access controls for any later restricted data. Ignore rules reduce accidental staging. They do not secure data. There is no automatic task dispatcher, external telemetry or configured paid service.
