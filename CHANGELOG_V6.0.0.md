# FNF Conversion AI V6.0.0 — DeepSeek + FNF Regression Corpus

- Giữ DeepSeek API trực tuyến; không đóng gói trọng số DeepSeek.
- Thêm bộ nạp JSONL cục bộ tối đa 25 MB/tệp.
- Chỉ trích tối đa 4 fixture rút gọn từ shard đã chọn để làm ví dụ hồi quy trong prompt.
- Không gửi ZIP mod, âm thanh, hình ảnh hoặc toàn bộ nội dung corpus lên API.
- Corpus gồm chart-like fixtures tổng hợp để kiểm tra parser, sustain, lane count, BPM changes, event mapping và variation/level registration.
- Các fixture là dữ liệu kiểm thử tổng hợp, không phải chart chính thức và không được dùng thay cho schema validator của build game thực tế.
