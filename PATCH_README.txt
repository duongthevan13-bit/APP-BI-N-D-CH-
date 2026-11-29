FNF UNIVERSAL MOD CONVERTER — POSITION ENGINE 3.2.2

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
