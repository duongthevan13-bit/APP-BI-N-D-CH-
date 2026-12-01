# Test report — FNF Conversion AI V5.4.0

## Automated tests
- [x] `node tests/run-all.cjs` passes all registered tests.
- [x] Position/feet-anchor math and missing-geometry guard.
- [x] Calibration UI and optimize/preserve selection checks.
- [x] AI auto workflow pins target to V-Slice 0.8.8.
- [x] Output report version and FNF diagnosis hooks.
- [x] HTML entry points are byte-identical.
- [x] Gemini connector has `x-goog-api-key`, `generateContent`, consent gate and session-only key handling.
- [x] 16 knowledge packs parse, with 214 total rules.
- [x] Every pack is under 25,000,000 bytes; declared aggregate is 148,223 bytes and <=500,000,000 bytes.
- [x] Pack manager validates declared total, per-pack size and installed cumulative budget before caching.
- [x] JS syntax checks passed for inline scripts and service worker.
- [x] SHA256 manifest generated for project files.

## Not verified
- No live Gemini API call was made because no API key was supplied in this build environment. Browser CORS/network and user project quota still depend on the user's setup.
- The output was not loaded into the user's FNF V-Slice 0.8.8 Android build. Unit/static tests do not prove runtime compatibility.
- Custom Lua/HScript/Haxe, video, shader, modchart, custom note gameplay and every event still need manual implementation and target-game playtesting.
- Current official `main` branch docs may describe newer schemas than 0.8.8; version-sensitive rules are marked as references and require exact-build confirmation.

## Knowledge budget
- Maximum aggregate: 500,000,000 bytes (500 MB).
- Maximum per pack: 25,000,000 bytes (25 MB).
- Current listed packs: 16; current pack data: 148,223 bytes (0.148 MB).
- The unused budget is reserved for future legitimate datasets/tools. No filler files or synthetic binary padding were added.
