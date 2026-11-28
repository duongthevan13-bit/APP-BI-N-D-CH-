# FNF Universal Mod Converter Web 3.1.1 — Visual Focus

Bản này ưu tiên phần hình ảnh khi chuyển mod Friday Night Funkin: **nhân vật, sprite sheet/atlas, animation, health icon, hình nền, props của stage, scale, offsets, scroll và thứ tự lớp**. Tệp ZIP được đọc và xử lý cục bộ trong trình duyệt; không tải nội dung mod lên máy chủ.

## Cách dùng

1. Mở `index.html` bằng Chrome/Edge/Firefox hiện đại. `FNF-Converter.html` là trang đơn lẻ đồng bộ để chạy nhanh.
2. Chọn bản FNF đích. Chọn ZIP mod nguồn rồi nhấn **Phân tích ZIP**.
3. Xem khu vực kiểm tra trực quan. Ảnh/atlas được chia theo nhân vật và các lớp sân khấu; đọc cảnh báo nếu prefix/frame/atlas phụ bị thiếu.
4. Nhấn **Chuyển theo bản đích** và tải ZIP đầu ra.
5. Giải nén ZIP, chép thư mục mod được xuất vào thư mục `mods` của game V-Slice 0.8.8 rồi thử trong game.

## Phần hình ảnh được xử lý

### Nhân vật

- **Sparrow**: đọc XML/SubTexture, frame rectangle, trim offsets, frame size và rotation; xác minh prefix theo từng animation.
- **Packer**: đọc TXT atlas, frame coordinates, kích thước gốc và offset; sửa dòng tên texture trong TXT để khớp PNG đích.
- **Animate Atlas**: giữ thư mục `Animation.json`, `spritemap*.json` và spritemap; nếu page ảnh là WebP/JPG/GIF/BMP thì xuất PNG, đồng thời sửa tham chiếu spritemap trong JSON. Bộ giải mã chỉ lấy frame đầu của GIF tĩnh.
- **MultiSparrow**: hỗ trợ atlas Sparrow riêng khai báo ở từng animation `assetPath`/`image`/`atlas`/`file`, kiểm tra prefix và frame, rồi xuất từng atlas riêng.
- Ảnh tĩnh không có atlas: tạo Sparrow một frame để nhân vật vẫn có thể hiện; cảnh báo rõ rằng hoạt ảnh gốc không được khôi phục.
- Chuẩn hóa ảnh PNG, WebP, JPG/JPEG, GIF và BMP về PNG. GIF chỉ lấy frame đầu, không giữ chuyển động GIF.
- Chuyển metadata animation gồm tên, prefix, FPS, loop, offsets, frame indices, flipX/flipY; metadata nhân vật gồm scale, position/camera offsets, pixel flag, dance interval, sing duration và health icon.
- Tìm health icon với PNG/WebP/JPG/JPEG/GIF/BMP và xuất PNG.
- Nếu có nhiều sprite sheet phụ, kiểm tra riêng từng atlas; kết quả hiển thị số frame và ảnh xem trước.

### Hình nền và stage

- Đọc Psych stage JSON cho default zoom, vị trí boyfriend/opponent/girlfriend và pixel-stage metadata.
- Phân tích tĩnh các lệnh Lua trực quan phổ biến: `makeLuaSprite`, `makeAnimatedLuaSprite`, `makeGraphic`, `setScrollFactor`, `scaleObject`, `setGraphicSize`, `setProperty` cho x/y/alpha/scale/visibility, `addLuaSprite`, `setObjectOrder`, `addAnimationByPrefix`, `addAnimationByIndices`, `objectPlayAnimation`/`playAnim`.
- Chuyển prop ảnh tĩnh, Sparrow/Packer animation đã xác minh, scroll factor, scale, alpha, z-order/front-back và kích thước đồ họa màu đơn giản.
- Ảnh background WebP/JPG/GIF/BMP được chuẩn hóa sang PNG. Atlas XML/TXT được cập nhật đường dẫn ảnh theo PNG mới.
- Nếu stage Psych tương ứng stage có sẵn trong V-Slice (ví dụ `spooky` → `spookyMansion`), dùng Polymod JSON Patch để **ghép prop lên stage gốc**, không ghi đè mất hình nền mặc định.
- Với stage tùy chỉnh, tạo `data/stages/<id>.json` và đặt ảnh dưới `shared/images/stages/<id>/...`.
- Nếu có kích thước frame nhân vật, thử quy đổi điểm đặt Psych sang anchor giữa-đáy của V-Slice. Không tự đoán vị trí khi thiếu atlas/geometry; sẽ ghi cảnh báo.

## Xem trước và kiểm tra

- Khu vực Visual Audit hiển thị nhân vật, loại atlas, kích thước ảnh, số frame, số animation, atlas phụ và prefix thiếu.
- Preview giới hạn 120 ảnh nhỏ, tối đa 60 nhân vật được kiểm tra và giới hạn số prop xem trước để tránh điện thoại hết RAM. Việc giới hạn preview không đồng nghĩa với bỏ qua tài nguyên cần chuyển trong stage của bài hát.
- PNG/JPG/WebP được giải mã trước khi xuất; ảnh không phải PNG được chuyển thành PNG. Atlas Sparrow/Packer được sửa đường dẫn ảnh sau chuyển đổi.
- ZIP đầu ra được xác minh cú pháp JSON trước khi nén.

## Giới hạn cần biết

- Chuyển hình ảnh không thể khôi phục hoạt ảnh nếu mod chỉ có một ảnh tĩnh; atlas 1 frame chỉ giúp nhân vật hiện ra.
- Nếu XML/TXT sai, thiếu frame, tên prefix không khớp hoặc sprite sheet gốc hỏng, công cụ không thể tự suy ra chính xác hoạt ảnh bị thiếu.
- Lua không được chạy. Tween, callback, shader, blend mode, video, transform động, Haxe/HScript, modchart và logic stage theo thời gian cần viết lại bằng API engine đích.
- Stage JSON/Lua có cấu trúc riêng hoặc gọi hàm tùy biến có thể cần chuyển tay. Xoay/lật prop stage (`angle`, `flipX`, `flipY`) được cảnh báo thay vì giả vờ đã chuyển khi schema V-Slice 0.8.8 không được xác nhận.
- Các mod V-Slice, Codename, Kade/Legacy cùng engine đích có thể được đóng gói giữ nguyên cấu trúc; đó không phải nâng cấp tài nguyên giữa các engine.
- Test ZIP/logic trong trình duyệt không đảm bảo game chạy 100%. Cần kiểm tra ZIP đầu ra trong đúng bản FNF đích.

## Tệp trong gói

- `index.html`: trang chính với JSZip và logic chuyển đổi được nhúng.
- `FNF-Converter.html`: bản HTML đơn lẻ đồng bộ với trang chính.
- `icon-192.png`, `icon-512.png`: biểu tượng trang.
- `manifest.webmanifest`: thông tin hiển thị/biểu tượng trang.
- `TEST_REPORT.md`: các fixture regression cho atlas/nhân vật/stage và giới hạn kiểm thử.

## Tài liệu định dạng tham khảo

- Character sprite-sheet formats: https://funkincrew.github.io/funkin-modding-docs/03-custom-characters/03-01-character-assets.html
- Character JSON/animation data: https://funkincrew.github.io/funkin-modding-docs/03-custom-characters/03-02-creating-a-character.html
- Stage JSON/props: https://funkincrew.github.io/funkin-modding-docs/04-custom-stages/04-01-creating-a-stage.html
- Polymod JSON merge patches: https://github.com/larsiusprime/polymod/wiki/Modding-Guide#merge-files

JSZip 3.10.1 được đóng gói trong HTML (xem thông tin giấy phép ở đầu mã nguồn JSZip).
