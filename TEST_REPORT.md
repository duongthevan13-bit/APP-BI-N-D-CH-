# Test report — FNF Universal Mod Converter Web 3.1.1 Visual Focus

Các fixture sau được chạy bằng Chromium/Playwright với ZIP tổng hợp tạo trực tiếp trong trình duyệt. Đây là kiểm thử logic chuyển đổi và cấu trúc ZIP, **không phải** kiểm thử runtime trong game FNF.

## Nhân vật và atlas

| Fixture | Kết quả |
|---|---|
| Character Sparrow PNG/XML | Parse được frame, prefix; xuất metadata nhân vật và atlas |
| Sparrow XML chỉ tới ảnh WebP gốc | PNG được tạo; `imagePath` XML tự đổi sang tên PNG đầu ra |
| Character Packer WebP/TXT | Đổi sheet sang PNG; dòng texture đầu TXT đổi sang PNG; giữ frame coordinates |
| Character Animate Atlas | Giữ `Animation.json`, `spritemap1.json`; WebP spritemap đổi thành PNG và JSON tham chiếu đổi theo |
| Character MultiSparrow | Atlas riêng của `singUP` được chép, prefix xác minh; fixture có 2 frame |
| Character chỉ có ảnh tĩnh | Tạo Sparrow 1 frame; cảnh báo không thể khôi phục chuyển động gốc |
| Health icon WebP | Được xuất thành PNG hợp lệ (kiểm tra PNG signature) |
| Character Visual Audit | Phân loại trạng thái; liệt kê atlas phụ và cảnh báo prefix/asset |

## Stage và background

| Fixture | Kết quả |
|---|---|
| Lua `makeLuaSprite` + ảnh WebP | Ảnh nền xuất thành PNG; stage prop giữ vị trí/scale/scroll/alpha |
| Lua `makeAnimatedLuaSprite` + Sparrow | Parse animation prefix/FPS/loop và xuất metadata prop |
| `setObjectOrder` / `addLuaSprite` | Tính thứ tự lớp trước/sau |
| `makeGraphic` | Xuất prop màu thành PNG 1×1, scale theo chiều rộng/cao nguồn và alpha |
| Stage Psych `spooky` | JSON Patch ghép props lên `spookyMansion`, thêm camera zoom và đổi vị trí BF/Dad khi đủ geometry |
| Stage tùy chỉnh `forest` | Sinh `data/stages/forest.json` với props và assets đúng đường dẫn, không nhân đôi thư mục |
| Stage Visual Audit | Preview và phân loại nền tĩnh, prop animated, prop màu |

## Kiểm tra chung

- `window.FNFConverter` tải được; Chromium không ghi nhận lỗi JavaScript runtime khi nạp trang.
- `node --check` trên script chuyển đổi chính không báo lỗi cú pháp.
- Đường dẫn traversal như `../bad/path.png` bị từ chối.
- JSON đầu ra trong fixture có thể parse được; ZIP đầu ra được giữ theo các đường dẫn đã kiểm tra.
- Preview có giới hạn để kiểm soát RAM trên thiết bị di động.

## Chưa xác minh

- Chưa chạy trong FNF V-Slice 0.8.8 thật; chưa thể khẳng định mọi mod sẽ chạy hoàn chỉnh.
- Không tự dịch toàn bộ Lua/HScript/Haxe, shader, tween, callback, blend mode, animation runtime tùy biến, video hoặc code gameplay.
- Không tự tái tạo frame bị thiếu hay sửa tay atlas hỏng/prefix tùy biến mà nguồn không khai báo.
