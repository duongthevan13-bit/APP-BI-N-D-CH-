FNF UNIVERSAL MOD CONVERTER WEB 3.0 — FIX6

CÁCH CẬP NHẬT TRANG WEB
1. Thay index.html ở thư mục gốc repository bằng index.html trong gói này.
2. Thay FNF-Converter.html nếu bạn còn dùng đường dẫn phụ.
3. Cập nhật README.md và manifest.webmanifest.
4. Giữ nguyên MainActivity.java / Gradle / AndroidManifest nếu vẫn sử dụng app Android.
5. GitHub Pages phải dùng nhánh main và thư mục /(root). Trang chủ đọc index.html.
6. sw.js dùng để gỡ cache cũ; ứng dụng hiện không cần service worker.

TÍNH NĂNG WEB 3.0
- Nhận diện ZIP Psych Engine, V-Slice/Polymod, Codename và Kade/Legacy.
- Chọn engine đích: V-Slice 0.8.8, Psych, Codename hoặc Kade/Legacy.
- Psych -> V-Slice: chuyển chart/độ khó/nốt dài/BPM/time changes, một số event, âm thanh OGG, character atlas, stage tĩnh hỗ trợ, level và metadata.
- Cùng engine: giữ nguyên file mod và cấu trúc, không sửa chart/script.
- Phân biệt stage mặc định với stage tùy chỉnh; ánh xạ tên stage Psych -> V-Slice, nhận diện noteStyle pixel.
- Xử lý trùng ID bài hát sau chuẩn hóa slug; xử lý đường dẫn ZIP an toàn và tên file trùng không phân biệt hoa/thường.
- Báo cáo TXT/JSON và kiểm tra JSON trước khi đóng ZIP.

GIỚI HẠN
- Không thể tự động dịch toàn bộ mod khác engine. Codename/Kade/V-Slice chỉ được đóng gói giữ nguyên khi đích cùng engine.
- Không thực thi hoặc tự dịch toàn bộ Lua/HScript/Haxe; custom notes, gameplay callback, shader, video, modchart/tween/timer và logic stage phức tạp cần viết lại.
- Thiếu Inst.ogg, audio MP3/WAV hoặc voice stem bị trộn sẽ được ghi cảnh báo; công cụ không tự tách hoặc chuyển mã audio.
- Đầu ra cần được thử trong đúng bản game mục tiêu; engine cùng tên nhưng khác phiên bản có thể khác API/schema.

XEM README.md và TEST_REPORT.md để biết chi tiết hỗ trợ và kiểm thử.
