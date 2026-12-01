# FNF Conversion AI Web V5.4.0 — Gemini + Expanded FNF Knowledge

Ứng dụng web chuyên phân tích mod Friday Night Funkin và chuyển Psych Engine → FNF V-Slice 0.8.8. ZIP mod vẫn được đọc/chuyển trên thiết bị. Gemini chỉ nhận bản tóm tắt metadata sau khi người dùng đồng ý.

## Dùng trên điện thoại
1. Đưa toàn bộ thư mục lên GitHub Pages (HTTPS), hoặc chạy qua local web server. Không mở `index.html` bằng `file://` nếu cần tải/cache pack.
2. Mở `index.html`, dán Google Gemini API Key từ Google AI Studio. Model đề xuất: `gemini-3.7-flash` (xác nhận quyền truy cập và Free tier theo tài khoản).
3. Bấm **Kiểm tra kết nối**. Phân tích ZIP cục bộ trước; nếu muốn tư vấn AI, chọn consent rồi bấm **Nhờ Gemini phân tích mod này**.
4. Tại **Kho kiến thức & công cụ tải rời**, tải các module muốn dùng offline.

## Dung lượng / ngân sách
- Ngân sách tổng cộng: **500,000,000 bytes (500 MB)**.
- Mỗi pack độc lập: tối đa **25,000,000 bytes (25 MB)**.
- Danh sách hiện có 16 gói, 214 quy tắc trong các module đã đăng ký. Đây là bản mở rộng tri thức thực; dung lượng hiện tại nhỏ hơn nhiều 500 MB và không dùng file đệm/dữ liệu rác.
- Khoảng trống 500 MB là khả năng mở rộng. Chỉ thêm dữ liệu có nguồn/giấy phép, phiên bản, provenance và kiểm thử.

## Nội dung V5.4.0
- Kho tri thức mở rộng: chart/sustain/BPM/lane, song metadata/variations/levels, character/atlas, stage/feet-anchor/camera, Psych Lua/HScript/events, audio/video/image, ZIP security, lỗi thường gặp, runtime/Android playtest.
- Tra cứu nội bộ sử dụng keywords, symptoms, checks, recommended actions và confidence; Gemini nhận top findings phù hợp khi người dùng đã đồng ý.
- Model Gemini mặc định được đặt `gemini-3.7-flash`. Model/Free tier/rate limit phụ thuộc quyền project và bảng giá Google hiện tại.
- Manifest kiểm tra từng pack ≤25 MB và tổng ngân sách ≤500 MB trước khi tải; Cache Storage version mới.
- Mỗi rule có mức confidence và URL nguồn khi có; tài liệu main branch không tự động chứng minh field có trong bản V-Slice 0.8.8.

## Bảo mật và giới hạn
- Không thực thi Lua, HScript, Haxe, EXE, DLL, SO, APK hay shell từ ZIP mod.
- ZIP, audio, ảnh và toàn bộ source không được gửi Gemini. Summary metadata chỉ được gửi sau khi tick consent. Google thông báo nội dung dùng ở Free tier có thể được sử dụng để cải thiện sản phẩm; hãy tránh đưa thông tin riêng vào summary.
- API Key chỉ lưu trong bộ nhớ trang mở, không ghi Local Storage/GitHub. Tuy nhiên, gọi API trực tiếp từ browser vẫn khiến key hiện diện trong browser/network runtime; dùng key riêng và thu hồi nếu lộ.
- Unit tests không chứng minh mod đã chạy hoàn hảo trong FNF Android. Lua/HScript, video, shader, modchart, gameplay custom, custom note/event vẫn cần rewrite và runtime test.

## Kiểm thử
`node tests/run-all.cjs`

Kiểm tra manifest/file size: `node scripts/verify-package-sizes.cjs`.

## Tài liệu nguồn chính
Xem `SOURCES_AND_VERSION_POLICY.md` để biết nguồn official FNF docs, FNFC spec, CharacterData, stage schema và Psych Lua Wiki (archived), cùng phạm vi phiên bản.
