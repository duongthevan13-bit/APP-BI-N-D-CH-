# Test report — FNF Universal Mod Converter Web 3.0

Các kiểm tra dưới đây được chạy trên logic JavaScript trong trình duyệt bằng môi trường giả lập DOM/ZIP để kiểm tra các hàm phân tích và chuyển đổi. Đây không phải kiểm thử mở game FNF thật.

## Đã kiểm tra

| Kịch bản | Kết quả |
|---|---|
| Psych mod nằm trong thư mục lồng `wrapper/My Mod/` | Nhận diện đúng Psych và tìm đúng mod root |
| ZIP V-Slice có `_polymod_meta.json`, chart và metadata | Nhận diện đúng V-Slice |
| ZIP có `assets/data/` kiểu Kade/Legacy | Nhận diện Legacy, không nhầm thành Psych |
| ZIP không có dấu hiệu engine | Nhận diện unknown; không cho chuyển giả |
| Psych chart có nhiều difficulty | Sinh chart V-Slice với difficulty chuẩn hóa |
| Psych sustain 1.000 ms | Giữ `l: 1000` trong note output |
| BPM/time changes | Tạo timeChanges có trường thời gian/beat/BPM |
| Character JSON, PNG/XML, icon | Tạo các tệp character/asset đích ở fixture kiểm thử |
| Custom stage tĩnh | Sinh `data/stages/<id>.json` và props stage cơ bản |
| Stage mặc định `spooky` | Ánh xạ thành `spookyMansion`, không tạo custom stage trùng |
| Stage `school` có `isPixelStage: true` | Metadata dùng `stage: school`, `noteStyle: pixel` |
| JSON đầu ra | Tất cả JSON sinh trong fixture đều parse được |
| Slug bài hát trùng nhau | Bản sau được thêm hậu tố để không ghi đè |
| Script JavaScript chính | `node --check` không báo lỗi cú pháp |

## Giới hạn của kiểm thử

- Fixture dùng ZIP/FileSystem giả lập và mock DOM; không chứng minh rằng mọi mod chạy được trong mọi build của game.
- Chưa có kiểm thử runtime thực tế trong FNF V-Slice 0.8.8, Psych, Codename hoặc Kade.
- Để xác nhận cho mod cụ thể, cần ZIP mod thật và tên/phiên bản engine đích; sau đó cần mở gói trong game để kiểm tra chart, audio, character, stage và script.
