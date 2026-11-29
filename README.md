# FNF Universal Mod Converter Web 3.2.5 — Position Engine

Bản 3.2.3 tiếp tục tối ưu chuyển Psych Engine sang FNF V-Slice, có đối chiếu asset index từ APK Android FNF 0.8.8(104) do người dùng cung cấp. File được xử lý cục bộ trong trình duyệt; không tải mod lên máy chủ.

## Cách dùng

1. Mở `index.html` bằng Chrome/Edge/Firefox hiện đại; `FNF-Converter.html` là bản HTML chạy độc lập đồng bộ.
2. Chọn engine đích và ZIP mod Psych Engine.
3. Phân tích ZIP, đọc cảnh báo/Visual Audit rồi chuyển và tải ZIP đầu ra.
4. Chép mod đã chuyển vào thư mục `mods` của FNF V-Slice 0.8.8 để thử.

## Thay đổi quan trọng ở 3.2.3

- Nhận diện 46 ID nhân vật mặc định được liệt kê trong manifest của APK FNF 0.8.8(104), thay vì chỉ coi `bf`, `dad`, `gf` là nhân vật tích hợp.
- Ghi nhận 21 stage và 10 level có trong manifest asset index để đối chiếu ID đích.
- Mỗi bài hát chỉ đóng góp một lượt vào thống kê bộ nhân vật của stage; lượt đó dùng đúng chart master được chọn làm nguồn metadata/event.
- Khi các độ khó của cùng bài dùng stage/cast khác nhau, báo cảnh báo và ghi đầy đủ biến thể chart trong report thay vì âm thầm đếm lặp.
- `position-map.json` ghi bộ nhân vật được chọn, mọi biến thể, số bài và việc có/không có geometry nhân vật.
- Stage custom không còn fallback tọa độ Psych thô thành feet-anchor V-Slice. Nếu thiếu geometry, Converter bỏ trường position và ghi cảnh báo; game sẽ dùng mặc định `[0,0]`, cần căn tay.
- Đồng bộ `index.html` và `FNF-Converter.html`; phiên bản đầu ra 3.2.3.

## Cách chuyển tọa độ

Psych stage group position và `characters/<id>.json` position là hai khái niệm riêng. V-Slice StageData character position là điểm đặt chân; engine trừ `characterOrigin` để vẽ sprite. Converter dùng center-bottom của idle frame đã nhân scale khi có geometry, đồng thời giữ offset nhân vật trong CharacterData để không cộng hai lần.

## Giới hạn đã biết

- APK giải mã chỉ cung cấp manifest asset index trong gói tham chiếu; nó không cung cấp nội dung JSON nhân vật/stage hoặc pixel geometry của atlas. Do đó không thể lấy kích thước idle frame của nhân vật stock chỉ từ APK này.
- Geometry frame lấy từ atlas của mod; trường hợp trim/offset phức tạp, animation idle nhiều kích thước hoặc asset không đọc được vẫn cần thử trong game.
- Khi thiếu geometry, vị trí stage custom được bỏ qua thay vì chuyển sai một cách im lặng; stage đó có thể cần căn tay trong Stage Editor.
- Lua không được thực thi. Tween, callback, shader, video, modchart và logic HScript/Haxe cần chuyển thủ công.
- Chưa có live runtime test với một mod Psych cụ thể trong FNF 0.8.8(104); kiểm tra mã/fixture không chứng minh mọi mod chạy hoàn hảo.

## Tệp trong gói

- `index.html`: ứng dụng chính.
- `FNF-Converter.html`: bản HTML đơn lẻ đồng bộ.
- `REFERENCE/FNF_VSLICE_0.8.8_104_MANIFEST_INDEX.json`: index ID tài nguyên stock rút từ manifest APK do người dùng cung cấp (không chứa JSON/atlas gốc).
- `POSITION_ENGINE.md`: mô tả công thức tọa độ và giới hạn.
- `TEST_REPORT.md`: kiểm tra cú pháp, profile và regression tests.

Tài liệu chính thức định dạng V-Slice: https://funkincrew.github.io/funkin-modding-docs/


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
