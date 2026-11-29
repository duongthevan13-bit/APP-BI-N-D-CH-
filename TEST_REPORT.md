# Test report — FNF Universal Mod Converter 3.2.2

- JavaScript syntax: checked for all embedded non-empty scripts in both HTML entry points.
- HTML synchronization: `index.html` and `FNF-Converter.html` are byte-identical.
- Target APK manifest profile: 889 asset paths indexed from `default.json`; 46 stock character JSON IDs, 21 stock stage JSON IDs and 10 stock level JSON IDs extracted.
- Regression assertions: stock character allowlist, per-song stage-cast selection, complete cast variant audit and no raw-coordinate fallback are checked.
- Coordinate fixture: Psych group top-left plus scaled idle-frame center-bottom produces a feet anchor; character JSON offset is not double-applied.
- Packaging: ZIP entries, JSON reference data, and standalone project files verified.
- Not tested in the live FNF V-Slice 0.8.8(104) runtime because no sample Psych mod was included for end-to-end playtest.
- Geometry based on the mod's idle atlas may not perfectly describe characters with unusual trim/offset or varying frame dimensions.
