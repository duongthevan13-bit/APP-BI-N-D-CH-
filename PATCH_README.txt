FNF Converter Web 2.0

THAY THẾ TRANG WEB:
- Thay index.html ở thư mục gốc repository bằng index.html trong gói này.
- Có thể thay FNF-Converter.html nếu bạn vẫn muốn giữ đường dẫn trang phụ.
- Thay sw.js để trình duyệt hủy cache cũ; web mới không cần service worker.
- Giữ nguyên MainActivity.java và các tệp Android nếu repository còn dùng cho app Android.
- GitHub Pages: main / (root). Không cần đổi sang GitHub Actions.

WEB 2.0 có phân tích trước khi chuyển, hiển thị thống kê, chuyển ZIP cục bộ và xuất báo cáo. Lua chỉ được phân tích tĩnh; không tuyên bố dịch tự động toàn bộ script.

BẢN VÁ 0.8.8-fix1:
- Ảnh nhân vật/stage xuất vào shared/images/ (trước đây images/ ở gốc mod nên V-Slice không tìm thấy).
- Health icon xuất vào shared/images/healthIcons/<id>.png (trước: images/icons/icon-<id>.png).
- timeChanges có thêm trường "b" (số beat) giống chart V-Slice chuẩn.
- Vị trí nhân vật trong stage: đổi từ góc trên-trái (Psych) sang giữa-đáy (V-Slice) dựa trên kích thước khung idle trong XML × scale.
