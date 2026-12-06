# Hero Banner – fix bố cục và độ nét

## Áp dụng
Đứng tại thư mục gốc `bookmark-hub-frontend`, giải nén ZIP này vào chính thư mục đó và cho phép ghi đè.

Các file được cập nhật:
- `src/features/dashboard/Dashboard.tsx`
- `src/styles.css`
- `public/images/dragonball/hero-character-art.png` (ảnh banner 2x, giữ nguyên nội dung hình)

## Những điểm đã sửa
- Ảnh nhân vật trải rộng toàn vùng bên phải, không còn bị đặt quá sát mép phải.
- Bỏ lớp phủ trắng đậm làm Goku bị mờ/khuất.
- Giữ vùng chữ và thẻ chào bên trái rõ ràng, không che khuất toàn bộ dàn nhân vật.
- Ảnh banner được nâng lên kích thước 1600×510 px và sharpen nhẹ để hiển thị rõ hơn.
- Không dùng ảnh chụp màn hình làm nền; banner vẫn là ảnh artwork riêng, chữ/nút vẫn là HTML/CSS thật.
- Không thay đổi API hoặc logic nghiệp vụ.

Sau khi giải nén, chạy `npm run build`.
