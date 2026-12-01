# V5.2.0 — DeepSeek FNF Assistant

- Thêm khu vực nhập DeepSeek API Key, API Base URL, Model ID.
- Thêm kiểm tra kết nối API.
- Thêm phân tích mod bằng DeepSeek dựa trên scan metadata đã đọc tại trình duyệt.
- Có bước đồng ý rõ ràng trước khi gửi tóm tắt; ZIP, nhạc, ảnh và mã nguồn đầy đủ không được gửi.
- API key không lưu localStorage/cache và không nằm trong repo.
- Giữ nguyên bộ phân tích/chuyển đổi Psych → V-Slice 0.8.8; AI cloud chỉ tư vấn, không tự thay thế converter.
- Model mặc định `deepseek-flash`. Tên V3 legacy `deepseek-chat` đã ngừng ở API chính thức từ 2026-07-24; xem `DEEPSEEK_SETUP.md`.
