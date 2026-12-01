# Đưa FNF Conversion AI V5.2.0 lên web

1. Giải nén toàn bộ ZIP vào một thư mục.
2. Tải toàn bộ nội dung thư mục lên repository GitHub riêng. Giữ nguyên `index.html`, `sw.js`, `packs/` và các tệp JSON cùng cấp.
3. Trong repository, mở **Settings → Pages**. Chọn deploy từ branch đang dùng và thư mục `/ (root)**.
4. Mở URL Pages bằng Chrome. Lần đầu phải có mạng để tải app shell và các gói muốn dùng offline.
5. Trong trang web, chọn **Tải các gói kiến thức**. Sau đó trang và các gói đã tải có thể được dùng khi ngoại tuyến trên cùng trình duyệt/thiết bị.

Không mở riêng `index.html` bằng đường dẫn `file://` nếu muốn cài Service Worker và lưu gói ngoại tuyến. Hãy chạy bằng HTTPS hoặc localhost.
