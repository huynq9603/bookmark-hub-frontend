Bản sửa kết hợp: bỏ banner nhân vật Goku nhưng GIỮ background West City toàn trang.

Patch gồm:
- src/features/dashboard/Dashboard.tsx: bỏ phần tử ảnh banner nhân vật.
- src/styles.css: giữ nguyên cấu hình background West City từ patch trước và thêm CSS làm Hero trong suốt hơn.
- public/images/dragonball/bg-west-city.webp: ảnh nền toàn trang.

Giải nén vào thư mục gốc bookmark-hub-frontend, cho phép ghi đè, sau đó chạy npm run build.
