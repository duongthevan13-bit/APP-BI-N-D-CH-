# FNF V6.0.0 — Bộ dữ liệu kiểm thử FNF khoảng 500 MB

## Mục đích
Bộ này là corpus kiểm thử hồi quy tổng hợp cho công cụ chuyển Psych Engine sang FNF V-Slice 0.8.8. Nó chứa các fixture JSONL về:
- section, note timestamp, lane, sustain;
- thay đổi BPM;
- event phổ biến và tình huống cần rà soát thủ công;
- variation/difficulty và kiểm tra đăng ký bài hát/level;
- cảnh báo về lane count không chuẩn và event tùy chỉnh.

## Cách dùng
1. Giải nén cả hai ZIP vào cùng một thư mục.
2. Mở ứng dụng `FNF_CONVERSION_AI_V6_0_0/index.html` qua HTTPS/GitHub Pages.
3. Trong mục DeepSeek, chọn một tệp `*.jsonl` từ `corpus/`.
4. Phân tích mod, đánh dấu đồng ý gửi metadata, rồi nhờ DeepSeek đánh giá.
5. Ứng dụng chỉ đưa tối đa 4 fixture rút gọn vào prompt. Không gửi toàn bộ shard hoặc ZIP mod.

## Giới hạn quan trọng
- Đây là dữ liệu fixture tổng hợp do công cụ tạo, không phải dữ liệu mod thật, không phải dữ liệu được The Funkin' Crew phát hành và không phải trọng số mô hình AI.
- Nạp corpus không fine-tune DeepSeek. Nó chỉ cung cấp vài ví dụ tham chiếu trong một yêu cầu phân tích.
- DeepSeek API chạy trên máy chủ bên ngoài. Model ID phải được API/nhà cung cấp đang dùng hỗ trợ; API chính thức có thể không còn phục vụ DeepSeek-V3 legacy. Nếu nhà cung cấp của bạn còn V3, nhập Base URL và Model ID họ cung cấp.
- Cấu trúc chart thực tế cần được xác minh bằng tài liệu và build FNF đích; không dùng fixture này như một file chart có thể chơi.
- Tất cả nội dung trong corpus là văn bản JSON, không chứa nhạc, hình ảnh, nhân vật hay tài sản bản quyền của FNF.

## Nguồn định hướng cấu trúc
- Tài liệu modding chính thức: https://funkincrew.github.io/funkin-modding-docs/
- Tài liệu chart `.fnfc` và các tệp chart/metadata: https://funkincrew.github.io/funkin-modding-docs/02-custom-songs-and-custom-levels/02-01-creating-a-chart.html
- Cách đăng ký bài hát và level để xuất hiện trong Freeplay: https://funkincrew.github.io/funkin-modding-docs/02-custom-songs-and-custom-levels/02-02-adding-the-custom-song.html
- Variations và difficulty: https://funkincrew.github.io/funkin-modding-docs/02-custom-songs-and-custom-levels/02-04-what-are-variations.html
- Tài liệu chính thức được The Funkin' Crew Inc. duy trì; nội dung nguồn tài liệu có giấy phép CC BY-SA 4.0. Corpus này là dữ liệu tổng hợp độc lập, không sao chép nội dung tài liệu.
