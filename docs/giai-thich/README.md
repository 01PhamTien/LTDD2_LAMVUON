# Nhánh Giai Thích Code

Nhánh này dành cho việc học và đọc hiểu mã nguồn Smart Farm. Mã chạy được giữ nguyên ở nhánh \`phat-trien\` / \`main\`; không chèn bình luận vào giữa mọi câu lệnh làm thay đổi hoặc gây nhiễu logic chương trình.

## Quy ước giải thích

Mỗi tài liệu giải thích một file nguồn theo đúng thứ tự dòng gốc. Với mỗi dòng hoặc dòng cú pháp liên quan, tài liệu cần nêu:

1. **Dòng nguồn**: số dòng và nội dung nguyên bản.
2. **Phân loại**: thư viện, directive tiền xử lý, biến, hằng số, kiểu dữ liệu, hàm, phương thức, câu lệnh, biểu thức, toán tử, cấu trúc điều khiển, kiểu dữ liệu trả về, import/export, JSX hoặc cấu hình.
3. **Tác dụng**: dòng này khai báo, gọi, kiểm tra, gán, chuyển đổi hay kết nối điều gì.
4. **Cách hoạt động**: giải thích từng thành phần cú pháp và luồng thực thi.
5. **Liên hệ dự án**: dữ liệu/thiết bị/API/topic nào bị ảnh hưởng.
6. **Ví dụ dễ hiểu**: ví dụ nhỏ khi cần.

Không bỏ qua dòng trống, dấu ngoặc, dấu phẩy, dấu chấm phẩy hoặc dấu đóng khối: các dòng này phải được ghi rõ là dòng định dạng/phân tách/đóng phạm vi và giải thích vai trò cú pháp.

## Phạm vi toàn repository

Phải có tài liệu tương ứng cho toàn bộ mã nguồn do dự án duy trì, không chỉ firmware:

- \`wokwi/\`: firmware C++/Arduino, sơ đồ JSON, cấu hình và thư viện.
- \`backend/src/\`: cấu hình, Express routes, services, models, repositories.
- \`backend/scripts/\`: simulator và tiện ích.
- \`backend/test/\`: từng test, assertion, fixture.
- \`mobile/\`: App, screens, components, hooks, API client, services, config.
- \`.github/workflows/\`: từng bước CI.
- Các file cấu hình gốc: package.json, Docker Compose, Dockerfile, .env.example, v.v.

Không đưa secret thật, token, mật khẩu, private key hoặc dữ liệu cá nhân vào tài liệu.

## Mục lục tài liệu

- \`README.md\`: cách học và quy ước.
- \`FIRMWARE_ESP32.md\`: giải thích firmware ESP32 theo dòng.
- Các tài liệu Backend, Mobile, kiểm thử và cấu hình sẽ được thêm theo đúng đường dẫn tương ứng trong \`docs/giai-thich/\`.

## Quy tắc duy trì

Khi code gốc thay đổi, tài liệu giải thích của file đó phải được cập nhật trong cùng commit hoặc commit kế tiếp. Ghi phiên bản commit nguồn ở đầu mỗi tài liệu để người học biết tài liệu đang giải thích phiên bản nào.

**Trạng thái:** nhánh giải thích đã được khởi tạo. Không được xem toàn bộ repository là đã có chú giải dòng-đối-dòng cho đến khi mọi file trong danh mục phạm vi có tài liệu tương ứng.
