- File nguồn: `.env.docker.example`
- SHA nguồn: `f8dc4f9765bc492b416f0144af822a83b5a6b576`
- Số dòng nguồn: 10

# Hướng dẫn đọc từng dòng: .env.docker.example

File này thuộc nhóm cấu hình/tài liệu. Không phải dòng nào cũng là lệnh chạy; bảng dưới giải thích vai trò từng dòng trong công cụ hoặc quy trình dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `# Copy file nay thanh .env de dung docker compose.` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 2 | `DEFAULT_FARM_ID=farm_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 3 | `DEFAULT_DEVICE_ID=device_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 4 | `MQTT_URL=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 5 | `MQTT_USERNAME=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 6 | `MQTT_PASSWORD=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 7 | `MQTT_TOPIC_PREFIX=smartfarm` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 8 | `ALLOW_HTTP_INGEST=true` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 9 | `FIREBASE_SERVICE_ACCOUNT_JSON=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 10 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |

**Đã lập mục giải thích cho 10 dòng vật lý.**