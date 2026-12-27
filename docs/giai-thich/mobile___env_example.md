- File nguồn: `mobile/.env.example`
- SHA nguồn: `09f8cce2327b7c4b2c1f41ffd6313a1748e7cd3e`
- Số dòng nguồn: 4

# Hướng dẫn đọc từng dòng: mobile/.env.example

File này thuộc nhóm cấu hình/tài liệu. Không phải dòng nào cũng là lệnh chạy; bảng dưới giải thích vai trò từng dòng trong công cụ hoặc quy trình dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 2 | `EXPO_PUBLIC_FARM_ID=farm_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 3 | `EXPO_PUBLIC_DEVICE_ID=device_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 4 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |

**Đã lập mục giải thích cho 4 dòng vật lý.**