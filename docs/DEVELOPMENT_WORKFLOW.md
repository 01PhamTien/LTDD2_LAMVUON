# Quy trình Git

## Nhánh
- **main**: nhánh chính, chỉ chứa phiên bản ổn định đã kiểm thử và được người dùng chấp nhận.
- **phat-trien**: nhánh phát triển tích hợp. Tất cả thay đổi hiện tại thực hiện tại đây.
- Nhánh tính năng nếu cần: tên tiếng Việt không dấu, ví dụ tinh-nang/canh-bao, tạo từ phat-trien.

Nhánh dev được tạo ở bước khởi tạo ban đầu trước khi thống nhất quy ước tiếng Việt. Từ nay không dùng dev để phát triển; nhánh làm việc chính là phat-trien.

## Quy tắc commit

Commit message viết tiếng Việt, ngắn gọn, mô tả đúng thay đổi. Ví dụ:
- Thêm nền tảng Backend và API
- Tích hợp MQTT và xử lý cảnh báo
- Xây dựng giao diện ứng dụng di động
- Sửa lỗi đồng bộ trạng thái thiết bị

## Quy trình
1. Phát triển trên phat-trien hoặc nhánh tính năng tiếng Việt.
2. Kiểm tra diff và chạy test liên quan.
3. Tích hợp nhánh tính năng vào phat-trien.
4. Chỉ khi toàn bộ dự án hoàn thành, kiểm thử end-to-end và được người dùng xác nhận mới tạo Pull Request phat-trien sang main.
5. Không tự động merge và không ghi code trực tiếp lên main.

## Phân công
- Trợ lý: Backend, API, MQTT integration, Database, Firebase Admin, React Native App, tài liệu và test.
- Người dùng: thao tác tạo/chạy Wokwi, cung cấp thông tin broker bí mật, chạy thử trên máy/điện thoại và kiểm tra phần cứng khi có.
- Cùng thống nhất: topic, schema, ngưỡng cảnh báo và tiêu chí nghiệm thu.
