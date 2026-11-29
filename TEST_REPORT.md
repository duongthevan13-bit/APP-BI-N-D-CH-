# Test report — FNF Universal Mod Converter 3.2.3

- JavaScript syntax: checked for all embedded non-empty scripts in both HTML entry points.
- HTML synchronization: `index.html` and `FNF-Converter.html` are byte-identical.
- Target APK manifest profile: 889 asset paths indexed from `default.json`; 46 stock character JSON IDs, 21 stock stage JSON IDs and 10 stock level JSON IDs extracted.
- Regression assertions: stock character allowlist, per-song stage-cast selection, complete cast variant audit and no raw-coordinate fallback are checked.
- Coordinate fixture: Psych group top-left plus scaled idle-frame center-bottom produces a feet anchor; character JSON offset is not double-applied.
- Packaging: ZIP entries, JSON reference data, and standalone project files verified.
- Not tested in the live FNF V-Slice 0.8.8(104) runtime because no sample Psych mod was included for end-to-end playtest.
- Geometry based on the mod's idle atlas may not perfectly describe characters with unusual trim/offset or varying frame dimensions.

3.2.3 additional static checks:
- Calibration controls exist and apply independent role X/Y offsets to generated stage positions.
- ZIP optimization toggle disables optional reference-file preservation and selects compression level 9; default unchecked retains level 1.
- Calibration values are written into the position-map audit.
- Full stage runtime preview is not implemented; visual audit is still asset-thumbnail based.


## 3.2.4 Preview Placement
- Added a canvas-based placement preview with manually selected stage/character images.
- Drag BF/Dad/GF preview images to adjust position; drag-derived offsets populate existing calibration fields.
- Preview is an approximation and does not reproduce runtime camera, animation, atlas, or exact game rendering.


## 3.2.5 Scale Calibration
- Added Scale × calibration for BF / Dad / GF. It multiplies the `scale` field in the converted character JSON (written into the exported mod) and rescales the idle-frame geometry, so the V-Slice feet anchor stays correct.
- Preview Scale slider and the Scale × inputs are linked both ways.
- Scale applies per character, once per run; a character shared by several stages/roles is scaled only once (a warning is logged if values conflict). Stock characters without an emitted JSON are skipped with a warning.
- Y convention clarified: Y grows downward (Flixel/V-Slice). Preview drag deltas map 1:1 to calibration X/Y; no sign inversion exists. The old "Y up" comment was wrong and has been fixed.
- Added a regression test for scale calibration. Not live-tested in FNF V-Slice 0.8.8(104).
