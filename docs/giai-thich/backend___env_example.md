- File nguồn: `backend/.env.example`
- SHA nguồn: `b13a4fb4e46d30fd5e0b28e9471c60be630b6496`
- Số dòng nguồn: 28

# Hướng dẫn đọc từng dòng: backend/.env.example

File này thuộc nhóm cấu hình/tài liệu. Không phải dòng nào cũng là lệnh chạy; bảng dưới giải thích vai trò từng dòng trong công cụ hoặc quy trình dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `NODE_ENV=development` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 2 | `PORT=3000` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 3 | `CORS_ORIGIN=*` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 4 | `DEFAULT_FARM_ID=farm_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 5 | `DEFAULT_DEVICE_ID=device_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 6 | `ALLOW_HTTP_INGEST=true` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 7 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 8 | `# Bo trong de dung in-memory store` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 9 | `MONGODB_URI=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 10 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 11 | `MQTT_URL=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 12 | `MQTT_USERNAME=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 13 | `MQTT_PASSWORD=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 14 | `MQTT_TOPIC_PREFIX=smartfarm/ltdd2_lamvuon` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 15 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 16 | `TEMPERATURE_MAX=35` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 17 | `TEMPERATURE_MIN=10` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 18 | `SOIL_MOISTURE_MIN=30` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 19 | `ALERT_COOLDOWN_MS=120000` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 20 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 21 | `# Firebase Admin: dat file service account tai backend/firebase-service-account.json` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 22 | `# Hoac dung bien JSON (khong commit gia tri that).` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 23 | `FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 24 | `FIREBASE_SERVICE_ACCOUNT_JSON=` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 25 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 26 | `SIMULATOR_INTERVAL_MS=5000` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 27 | `SIMULATOR_API_URL=http://localhost:3000/api/v1/telemetry` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 28 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |

**Đã lập mục giải thích cho 28 dòng vật lý.**