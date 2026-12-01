# Google Gemini API setup — V5.4.0

1. Mở https://aistudio.google.com/app/apikey và tạo API key cho project của bạn.
2. Dán key vào ô **Google Gemini API Key** trong Converter; không gửi key vào chat/ảnh chụp.
3. Model gợi ý: `gemini-3.7-flash`. Google pricing page hiện liệt kê model này trong Free tier tại thời điểm phát hành V5.4.0; quyền model và quota cụ thể có thể khác theo project/region và có thể thay đổi.
4. Bấm **Kiểm tra kết nối**. Lỗi 401/403 là xác thực/quyền; 404 là model/endpoint; 429 là quota/rate limit.
5. Gemini chỉ nhận metadata summary sau khi checkbox consent được bật. ZIP mod, audio, image và source không nằm trong prompt.

## Privacy note
Google nêu rằng nội dung gửi bằng Free tier có thể được dùng để cải thiện sản phẩm. Đừng gửi secrets hoặc dữ liệu riêng tư. API key được giữ trong page memory, nhưng do browser gọi API trực tiếp, key vẫn có thể được quan sát trong DevTools/network runtime; không dùng key nhạy cảm trên máy dùng chung.

## API format
`POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
Header: `x-goog-api-key: <API_KEY>`

Tham khảo: https://ai.google.dev/gemini-api/docs/pricing và https://ai.google.dev/api/generate-content
