FNF UNIVERSAL MOD CONVERTER — POSITION ENGINE 3.2.3

Changes:
- Added stock character/stage/level ID profile indexed from the user-provided FNF 0.8.8(104) APK default manifest.
- Fixed stock character recognition: all 46 manifest-listed stock character IDs are recognized, not only bf/dad/gf.
- Fixed stage cast voting: one vote per song, based on the chart master actually used for song metadata/events.
- Added per-stage cast variants, song counts, source charts and geometry availability to position-map.json.
- Fixed unsafe custom-stage fallback: raw Psych top-left coordinates are never written as V-Slice feet anchors when geometry is missing. Position is omitted with an explicit warning instead.
- Added warnings and audit details when difficulties disagree on stage/cast.
- Synchronized index.html and FNF-Converter.html.

Validation scope:
- JavaScript syntax, target manifest profile counts, coordinate fixture tests and packaging checks are run locally.
- Not live-tested inside FNF V-Slice 0.8.8(104); do not treat static tests as proof of universal runtime accuracy.

3.2.3:
- Added manual global calibration controls for BF, opponent/Dad and GF (X/Y), plus common arrow-step controls.
- Calibration offsets are applied to converted stage character positions and included in the position audit report.
- Added an optional optimized ZIP output: skips optional original-reference/Lua-copy operations and uses higher ZIP compression. This reduces output package size/workflow extras but does not guarantee in-game FPS improvements.
- Preview note: current preview remains asset-level; no full stage compositing/game-runtime preview is implemented.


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
