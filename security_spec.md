# Security Specification — CLB Tin Học THPT Nguyễn Trãi

## 1. Data Invariants
- Mọi bài đăng hoạt động trong `/activities/{activityId}` đều là dữ liệu công khai (không chứa thông tin cá nhân nhạy cảm như email hay số điện thoại riêng của học sinh).
- Chỉ tài khoản Google đã xác thực (`request.auth != null && request.auth.token.email_verified == true`) mới được tạo bài đăng mới, và trường `authorId` bắt buộc trùng `request.auth.uid`.
- Chỉ tác giả bài viết hoặc quản trị viên (`isAdmin()`) mới được sửa hoặc xóa bài đăng `/activities/{activityId}`.
- Trường `authorId` và `createdAt` bất biến sau khi tạo; `createdAt` và `updatedAt` phải khớp `request.time`.
- Chỉ quản trị viên (`isAdmin()`) mới được cập nhật `/settings/clubConfig`.
- Collection `/admins/{adminId}` không cho phép ghi từ phía client SDK; chỉ đọc được bởi chính người dùng hoặc admin.
- Mọi khóa và độ dài chuỗi đều bị giới hạn chặt chẽ khớp với `firebase-blueprint.json`.

## 2. "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Create**: Tạo `/activities/act_1` khi `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Create**: Tạo `/activities/act_2` khi `email_verified == false` -> `PERMISSION_DENIED`.
3. **Identity Spoofing**: Người dùng A tạo bài đăng với `authorId: "user_B"` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Tạo bài đăng kèm trường lạ `isApproved: true` -> `PERMISSION_DENIED`.
5. **Invalid ID Poisoning**: Tạo `/activities/bad$id!with*spaces` hoặc ID dài > 128 ký tự -> `PERMISSION_DENIED`.
6. **Client Timestamp Forgery**: Tạo bài đăng với `createdAt` khác `request.time` -> `PERMISSION_DENIED`.
7. **Oversized Content Attack**: Tạo bài đăng có `content` dài > 5000 ký tự hoặc `title` > 140 ký tự -> `PERMISSION_DENIED`.
8. **Invalid Category Enum**: Tạo bài đăng có `category: "Hack"` -> `PERMISSION_DENIED`.
9. **Cross-User Update**: Người dùng B sửa bài đăng của Người dùng A -> `PERMISSION_DENIED`.
10. **Immutable Field Mutation**: Tác giả cập nhật `authorId` hoặc `createdAt` trên bài đã tạo -> `PERMISSION_DENIED`.
11. **Value Poisoning on Update**: Cập nhật `title` thành số nguyên `12345` hoặc chuỗi rỗng -> `PERMISSION_DENIED`.
12. **Non-Admin Settings Override**: Thành viên thường ghi đè `/settings/clubConfig` bằng link lừa đảo -> `PERMISSION_DENIED`.
