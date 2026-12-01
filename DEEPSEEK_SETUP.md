# DeepSeek API — FNF Conversion AI V5.2.0

## Kết nối
1. Mở trang web trên HTTPS (GitHub Pages được).
2. Tạo API key tại https://platform.deepseek.com/api_keys.
3. Dán key vào ô DeepSeek API Key; mặc định Base URL là `https://api.deepseek.com`.
4. Model ID mặc định là `deepseek-flash`; nhấn **Kiểm tra kết nối**.
5. Chọn ZIP và phân tích cục bộ. Đánh dấu đồng ý gửi bản tóm tắt rồi bấm **Nhờ DeepSeek phân tích mod này**.

## DeepSeek-V3 và API chính thức
Theo tài liệu DeepSeek hiện hành tại ngày 01/12/2026, API chính thức liệt kê `deepseek-flash` (đang phục vụ DeepSeek-V4.1-Flash-1017) và `deepseek-v4-pro`. Tên legacy `deepseek-chat` / `deepseek-reasoner` đã được thông báo ngừng từ 24/07/2026. Vì vậy không thể mặc định gọi DeepSeek-V3 bằng API chính thức hiện tại. Ô Model ID và Base URL có thể đổi nếu bạn dùng một nhà cung cấp tương thích OpenAI API khác vẫn host V3.

## Quyền riêng tư và khóa API
- API key không được ghi vào mã nguồn, GitHub, localStorage hay Cache Storage; chỉ nằm trong ô nhập của tab hiện tại.
- Đừng chụp/chia sẻ ảnh có lộ key. Khi đóng hoặc tải lại trang, hãy nhập lại key.
- Trang tĩnh GitHub Pages không thể giấu API key khỏi chính người dùng đang chạy trình duyệt. Không dùng một API key chung cho người truy cập công khai. Muốn triển khai công khai an toàn, cần một backend/proxy do bạn quản lý và giới hạn quota.
- ZIP gốc, âm thanh, ảnh và nội dung mod không được gửi lên DeepSeek. Chỉ bản tóm tắt cấu trúc (số bài/nốt, danh sách ID giới hạn, loại tài nguyên, cảnh báo) được gửi sau khi bạn đánh dấu đồng ý.
- API sử dụng có thể phát sinh phí theo token và chính sách tài khoản DeepSeek.

## Giới hạn
DeepSeek đưa ra tư vấn từ metadata; nó không thay thế bộ chuyển đổi cục bộ, không tự sửa tệp ZIP và không chứng minh mod chạy hoàn hảo trong FNF. Kết quả chuyển đổi vẫn cần thử trong FNF V-Slice 0.8.8.

Tài liệu:
- https://api-docs.deepseek.com/api/create-chat-completion/
- https://api-docs.deepseek.com/quick_start/pricing/
- https://api-docs.deepseek.com/updates/
