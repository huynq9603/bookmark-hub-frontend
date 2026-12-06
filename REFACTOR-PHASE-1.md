# Bookmark Hub frontend – refactor phase 1

## Phạm vi thay đổi
- Chỉ tổ chức lại vị trí các component hiện có.
- Giữ nguyên API, state, xử lý nghiệp vụ, CSS và giao diện.
- Không thay đổi package/dependency.

## Các file đã di chuyển
- `components/AuthScreen.tsx` -> `features/auth/AuthScreen.tsx`
- `components/CollectionPage.tsx` -> `features/collections/CollectionPage.tsx`
- `components/CommandRunnerCard.tsx` -> `features/commands/CommandRunnerCard.tsx`
- `components/CredentialsSection.tsx` -> `features/credentials/CredentialsSection.tsx`
- `components/ItemModal.tsx` -> `components/common/ItemModal.tsx`
- `components/PaginationBar.tsx` -> `components/common/PaginationBar.tsx`

Các import liên quan trong `App.tsx` và component đã được cập nhật.

## Chưa thực hiện
`App.tsx` vẫn giữ logic điều phối và một số JSX của Dashboard/Layout/Search. Đây là phần refactor phase 2: tách thành `AppLayout`, `Sidebar`, `Header`, `DashboardPage`, `GlobalSearchResults` và hooks. Không nên đồng thời đổi giao diện để dễ phát hiện lỗi hồi quy.

## Kiểm tra
Sau khi giải nén và chép đè source, chạy:
```bash
npm run build
```
Nếu build lỗi, gửi nguyên log để xử lý trước khi chuyển sang phase 2.
