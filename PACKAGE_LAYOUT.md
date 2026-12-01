# Knowledge pack layout — V5.4.0

- Aggregate downloaded pack budget: 500,000,000 bytes (500 MB).
- Hard cap per independently downloaded pack: 25,000,000 bytes.
- Current manifest: 16 packs, 148,223 bytes (0.148 MB), 214 rules.
- Each rule can include `keywords`, `symptom`, `check`, `recommended_action`, `confidence`, and `sources`; the local retriever ranks those fields.
- The pack manager checks declared total, declared per-pack size, actual downloaded Blob size and installed cumulative budget.
- 500 MB is an upper budget, not a forced download target. Current knowledge does not fill the budget. No empty padding is included.
- To reach a larger meaningful dataset, future packs must add licensed/source-traceable corpora, parser fixtures or model shards with checksums and tests.
