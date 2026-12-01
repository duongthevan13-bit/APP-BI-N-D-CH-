# Package layout — V5.2.0

`packs/manifest.json` declares a 500 MB expansion budget and a hard 25 MB maximum per independently downloaded package. Each listed package is a small, useful JSON knowledge module (7 packs in V5.2.0, including event-matrix and script-migration). The browser validates the declared and actual byte sizes before caching a package.

The current package set is intentionally much smaller than 500 MB. The budget is capacity for future verified datasets and tools, not a request to pad the download with random bytes. A future large model must be split into independently verifiable shards (each <=25 MB), include its license and model card, and be optional so the converter remains usable without it.

V5.2.0 adds an optional DeepSeek API connector. It does not bundle model weights; the AI inference runs on the provider service. See `DEEPSEEK_SETUP.md` for key security and current model support.
