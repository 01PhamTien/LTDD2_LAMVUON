- File nguồn: `docs/DEVELOPMENT_WORKFLOW.md`
- SHA nguồn: `10671eb040d9fa671c979ab24aa98794c4626ce5`
- Số dòng nguồn: 29

# Hướng dẫn đọc tài liệu: docs/DEVELOPMENT_WORKFLOW.md

Đây là tài liệu mô tả quy trình và kiến trúc, không phải mã thực thi. Bảng dưới chỉ rõ vai trò từng dòng/định dạng Markdown để bạn đọc theo thứ tự.

| Dòng | Nội dung | Vai trò |
|---:|---|---|
| 1 | `# Quy trình Git` | Tiêu đề Markdown chia mục nội dung. |
| 2 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 3 | `## Nhánh` | Tiêu đề Markdown chia mục nội dung. |
| 4 | `- **main**: nhánh chính, chỉ chứa phiên bản ổn định đã kiểm thử và được người dùng chấp nhận.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 5 | `- **phat-trien**: nhánh phát triển tích hợp. Tất cả thay đổi hiện tại thực hiện tại đây.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 6 | `- Nhánh tính năng nếu cần: tên tiếng Việt không dấu, ví dụ tinh-nang/canh-bao, tạo từ phat-trien.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 7 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 8 | `Nhánh dev được tạo ở bước khởi tạo ban đầu trước khi thống nhất quy ước tiếng Việt. Từ nay không dùng dev để phát triển; nhánh làm việc chính là phat-trien.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 9 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 10 | `## Quy tắc commit` | Tiêu đề Markdown chia mục nội dung. |
| 11 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 12 | `Commit message viết tiếng Việt, ngắn gọn, mô tả đúng thay đổi. Ví dụ:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 13 | `- Thêm nền tảng Backend và API` | Mục hướng dẫn hoặc bước trong danh sách. |
| 14 | `- Tích hợp MQTT và xử lý cảnh báo` | Mục hướng dẫn hoặc bước trong danh sách. |
| 15 | `- Xây dựng giao diện ứng dụng di động` | Mục hướng dẫn hoặc bước trong danh sách. |
| 16 | `- Sửa lỗi đồng bộ trạng thái thiết bị` | Mục hướng dẫn hoặc bước trong danh sách. |
| 17 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 18 | `## Quy trình` | Tiêu đề Markdown chia mục nội dung. |
| 19 | `1. Phát triển trên phat-trien hoặc nhánh tính năng tiếng Việt.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 20 | `2. Kiểm tra diff và chạy test liên quan.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 21 | `3. Tích hợp nhánh tính năng vào phat-trien.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 22 | `4. Chỉ khi toàn bộ dự án hoàn thành, kiểm thử end-to-end và được người dùng xác nhận mới tạo Pull Request phat-trien sang main.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 23 | `5. Không tự động merge và không ghi code trực tiếp lên main.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 24 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 25 | `## Phân công` | Tiêu đề Markdown chia mục nội dung. |
| 26 | `- Trợ lý: Backend, API, MQTT integration, Database, Firebase Admin, React Native App, tài liệu và test.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 27 | `- Người dùng: thao tác tạo/chạy Wokwi, cung cấp thông tin broker bí mật, chạy thử trên máy/điện thoại và kiểm tra phần cứng khi có.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 28 | `- Cùng thống nhất: topic, schema, ngưỡng cảnh báo và tiêu chí nghiệm thu.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 29 | *(dòng trống)* | Dòng trống phân cách đoạn. |

**Đã lập mục theo từng dòng cho 29 dòng vật lý.**