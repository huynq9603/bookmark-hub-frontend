# Bookmark Hub – Refactor Phase 2

## Những file được thêm/thay thế
- `src/App.tsx`: component điều phối, giảm phần lớn state và JSX.
- `src/hooks/useBookmarkHub.ts`: gom state, xác thực phiên, tải dữ liệu, tìm kiếm, CRUD, ghim, thông báo.
- `src/components/layout/AppSidebar.tsx`: sidebar và điều hướng.
- `src/components/layout/AppHeader.tsx`: header và tìm kiếm.
- `src/features/dashboard/Dashboard.tsx`: dashboard, thống kê, truy cập nhanh, ghim, nội dung gần đây.
- `src/features/search/SearchResults.tsx`: kết quả tìm kiếm toàn cục.

Các component/API/types hiện có được giữ nguyên. Không thay đổi endpoint hay payload API.

## Cách áp dụng
Giải nén thư mục `src` trong ZIP vào thư mục frontend, chọn ghi đè `src/App.tsx` và thêm các file mới. Không xóa các component hiện tại.

Sau đó chạy:
```bash
npm run build
```

Nếu TypeScript báo lỗi, gửi nguyên output lỗi để sửa theo đúng phiên bản các file đang có. Bản này là refactor cấu trúc, chưa áp dụng giao diện Dragon Ball.
