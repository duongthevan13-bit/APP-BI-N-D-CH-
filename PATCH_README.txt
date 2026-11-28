BẢN SỬA ỨNG DỤNG CHUYỂN ĐỔI PSYCH ENGINE → FNF V-SLICE 0.8.8

CÁC TỆP ĐÃ CẬP NHẬT:
- index.html: tệp Android WebView thực sự mở. MainActivity.java tải file này.
- FNF-Converter.html: trang chuyển đổi chạy độc lập / GitHub Pages.
- sw.js: đổi mã cache để trình duyệt không giữ bản HTML cũ.
- manifest.webmanifest: cập nhật tên ứng dụng và giao diện PWA.
- app-build.gradle: tăng versionCode lên 2, versionName lên 1.2.0.

CÁCH CẬP NHẬT REPOSITORY GITHUB:
1. Giải nén ZIP này trên điện thoại hoặc máy tính.
2. Trong repository APP-BI-ND-CH-, thay các tệp cùng tên ở thư mục gốc bằng bản trong ZIP:
   index.html, FNF-Converter.html, sw.js, manifest.webmanifest, app-build.gradle.
3. Commit các thay đổi lên nhánh main.
4. Mở tab Actions của GitHub để xem workflow Build APK chạy. Khi workflow thành công, lấy APK trong Artifacts.

QUAN TRỌNG:
- Chỉ thay FNF-Converter.html sẽ KHÔNG cập nhật APK Android, vì MainActivity.java mở index.html.
- Công cụ nhận ZIP mod Psych Engine có cấu trúc songs/<song>/Inst.ogg và data/<song>/*.json; không nhận trực tiếp game PC có EXE.
- Mỗi lần chỉ chọn một ZIP mod để tránh các mod ghi đè tài nguyên của nhau.
- Không thực thi Lua và không tự động dịch toàn bộ script/event tùy chỉnh. Báo cáo trong ZIP đầu ra liệt kê phần chưa chuyển được.
- Bản sửa đã được chạy kiểm thử chuyển đổi trên ZIP mod Funk Archive - Unnamed BA Oneshot. JSON đầu ra và các đường dẫn asset đã được kiểm tra. Chưa chạy thử trong game FNF thật, nên cần kiểm tra mod trong game sau khi cài.
