# FNF Universal Mod Converter Web 3.0

Công cụ chạy trong trình duyệt để nhận diện cấu trúc ZIP mod Friday Night Funkin và chọn cách xử lý theo engine nguồn/đích. ZIP được đọc và xử lý trực tiếp trên thiết bị; không tải nội dung mod lên máy chủ.

## Cách chạy / triển khai

### Chạy trực tiếp

- Mở `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox hoặc trình duyệt Android hỗ trợ File API).
- Chọn engine của bản FNF đang chơi ở danh sách **Bản FNF bạn đang chơi**.
- Chọn ZIP mod, nhấn **Phân tích ZIP**, đọc engine nguồn/cảnh báo rồi mới nhấn **Chuyển theo bản đích**.
- Giải nén `FNF-Converted.zip`; chép thư mục `FNF-Converted` bên trong vào thư mục `mods` của game đích.

`FNF-Converter.html` là bản trang phụ đồng bộ với `index.html`. Android WebView trong `MainActivity.java` cũng mở `index.html` từ `android_asset`; liên kết tải file trong Android WebView được ghi qua cầu nối vào thư mục Downloads, không phụ thuộc tải `blob:` trực tiếp.

### Cập nhật GitHub Pages

1. Giải nén gói dự án.
2. Thay `index.html` ở **thư mục gốc repository** bằng bản mới.
3. Cập nhật `FNF-Converter.html`, `README.md`, `PATCH_README.txt` và `manifest.webmanifest` nếu repository đang dùng các tệp này.
4. Giữ `MainActivity.java`, Gradle và AndroidManifest nếu repository còn cần bản Android.
5. Đặt GitHub Pages ở nhánh `main`, thư mục `/(root)`, rồi commit/push.
6. Mở lại URL Pages. Trang mới không cần service worker; `sw.js` chỉ dọn cache/service worker cũ.

**Lưu ý:** GitHub Pages lấy trang chủ từ `index.html` ở gốc repository. Chỉ thay `FNF-Converter.html` không thay được trang chủ.

## Engine được nhận diện và cách xử lý

| Engine nguồn | Đích được hỗ trợ | Hành vi |
|---|---|---|
| Psych Engine (chart legacy 0.6.x / 0.7.x / 1.x) | V-Slice 0.8.8 | Chuyển chart và tài nguyên ở mức có thể ánh xạ; xuất báo cáo phần thiếu/không tương thích |
| Psych Engine | Psych Engine | Đóng gói lại, giữ nguyên cấu trúc và nội dung mod |
| V-Slice / Polymod | V-Slice 0.8.8 | Đóng gói lại, giữ nguyên cấu trúc và manifest |
| Codename Engine | Codename Engine | Đóng gói lại, giữ nguyên cấu trúc |
| Kade / Legacy HaxeFlixel | Kade / Legacy | Đóng gói lại, giữ nguyên cấu trúc |
| Khác engine hoặc không nhận diện | Không có | Dừng, không tạo ZIP giả dạng tương thích |

“Giữ nguyên cấu trúc” không có nghĩa là nâng cấp phiên bản engine. Mod có thể vẫn cần sửa API, chart schema, đường dẫn asset hoặc script khi phiên bản game đích khác phiên bản mod được làm cho.

## Những gì được chuyển từ Psych sang V-Slice

- Chart JSON dạng Psych có `song.notes` / `sectionNotes`: note lanes, thời gian, sustain, nhiều độ khó, tốc độ cuộn, BPM và BPM changes.
- Một số event có ánh xạ trực tiếp, bao gồm focus camera và play animation cơ bản.
- Nhạc `Inst.ogg` và vocal stem OGG có tên file được nhận diện.
- Character JSON cùng atlas Sparrow/Packer cơ bản, icon máu và một số ảnh cần thiết.
- Stage tùy chỉnh dạng JSON và các khai báo Lua sprite đơn giản (ảnh, vị trí, scale, scroll, animation cơ bản).
- Stage mặc định có ánh xạ tên như `stage → mainStage`, `spooky → spookyMansion`, `philly → phillyTrain`, `limo → limoRide`, `mall → mallXmas`, `tank → tankmanBattlefield`; các ID như `school`, `schoolEvil`, `mallEvil`, `phillyStreets`, `phillyBlazin` được giữ tương ứng; tên V-Slice như `spookyMansion`/`phillyTrain` cũng được chuẩn hóa không phân biệt hoa-thường.
- Kiểu note pixel lấy từ `isPixelStage` của stage hoặc stage trường học đã biết.
- Level và metadata để bài có thể xuất hiện trong danh sách bài hát; kiểm tra JSON đầu ra trước khi nén.

## Giới hạn quan trọng

Không có cách an toàn để dịch tự động mọi gameplay mod giữa các engine khác nhau. Bản này **không** thực thi hoặc dịch toàn bộ Lua/HScript/Haxe; không tái tạo đầy đủ custom note mechanics, custom events không có mapping, shader, video, modchart/tween/timer, callback gameplay, logic stage phức tạp hoặc hiệu ứng riêng của từng engine. Một số khai báo Lua stage chỉ được chuyển thành sprite tĩnh; báo cáo ghi rõ các phần cần viết lại.

Nếu mod chỉ có `Voices.ogg` trộn giọng, công cụ không thể tách stem của người chơi và đối thủ. Nếu audio chỉ có MP3/WAV hoặc thiếu `Inst.ogg`, công cụ có thể tạo chart nhưng sẽ cảnh báo rằng nhạc chưa được chuyển. Chỉ tài nguyên có định dạng/đường dẫn nhận diện được mới được ánh xạ.

Các file Lua gốc có thể được lưu vào thư mục tham khảo, nhưng không được kích hoạt trong V-Slice. Tùy chọn lưu tài nguyên gốc chưa ánh xạ cũng chỉ giữ bản tham khảo, không biến chúng thành tài nguyên V-Slice hợp lệ.

## Kiểm tra an toàn ZIP

- Bỏ qua đường dẫn tuyệt đối, `../`, ký tự điều khiển và đường dẫn không an toàn.
- Khi hai file khác chữ hoa/thường nhưng trùng đường dẫn sau chuẩn hóa, chỉ giữ mục đầu tiên và báo cảnh báo.
- Giới hạn 25.000 file, tổng giải nén 900 MB và 350 MB cho một file bên trong ZIP.
- ZIP lớn hơn 100 MB được cảnh báo vì điện thoại có thể thiếu RAM.
- Không sao chép EXE/APK/AAB/DLL/SO hoặc script shell vào mod đầu ra.

## Tệp trong gói

- `index.html`: trang chính, JSZip đóng gói sẵn, toàn bộ logic chạy local.
- `FNF-Converter.html`: trang phụ đồng bộ.
- `MainActivity.java`, `AndroidManifest.xml`, `app-build.gradle`, `build.gradle`, `settings.gradle`: khung Android WebView nếu cần build app Android.
- `manifest.webmanifest`: metadata PWA.
- `sw.js`: dọn cache/service worker cũ.
- `TEST_REPORT.md`: các kịch bản kiểm thử logic đã chạy.

## Tài liệu định dạng

- Bài hát V-Slice: https://funkincrew.github.io/funkin-modding-docs/02-custom-songs-and-custom-levels/02-02-adding-the-custom-song.html
- Level/Freeplay: https://funkincrew.github.io/funkin-modding-docs/02-custom-songs-and-custom-levels/02-03-adding-a-custom-level.html
- Nhân vật: https://funkincrew.github.io/funkin-modding-docs/03-custom-characters/03-02-creating-a-character.html
- Stage: https://funkincrew.github.io/funkin-modding-docs/04-custom-stages/04-01-creating-a-stage.html
- HScript: https://funkincrew.github.io/funkin-modding-docs/20-using-hscript/20-01-what-is-hscript.html
- Bộ chuyển đổi chart V-Slice trong Psych Engine (tham khảo mapping chart/stage): https://github.com/ShadowMario/FNF-PsychEngine/blob/main/source/states/editors/content/VSlice.hx

## Thư viện

JSZip 3.10.1 được đóng gói trong `index.html` (giấy phép MIT/GPL-3.0). JSZip sử dụng pako; xem thông tin bản quyền trong phần đầu mã nguồn.
