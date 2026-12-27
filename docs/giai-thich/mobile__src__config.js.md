- File nguồn: `mobile/src/config.js`
- SHA nguồn: `b4746852a43e5b1cc415e0c39a06856f99eabc7a`
- Số dòng nguồn: 5

# Giải thích từng dòng: mobile/src/config.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`export const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/api/v1").replace(/\\/$/, "");\` | Export địa chỉ gốc của Backend. process.env đọc biến môi trường Expo. Nếu chưa cấu hình thì dùng localhost:3000/api/v1. replace với regex /\\/$/ xóa một dấu / ở cuối để khi nối path không thành //. |
| 2 | \`export const FARM_ID = process.env.EXPO_PUBLIC_FARM_ID || "farm_01";\` | Export mã farm; lấy từ biến môi trường hoặc dùng farm_01. |
| 3 | \`export const DEVICE_ID = process.env.EXPO_PUBLIC_DEVICE_ID || "device_01";\` | Export mã thiết bị mặc định device_01. |
| 4 | \`export const REFRESH_INTERVAL_MS = 5000;\` | Export chu kỳ tải lại dữ liệu 5.000 mili giây = 5 giây. |
| 5 | *(dòng trống cuối file)* | Dòng định dạng kết thúc file. |

**Ví dụ:** Khi chạy trên điện thoại thật, EXPO_PUBLIC_API_URL phải trỏ đến IP LAN của máy chạy Backend, không dùng localhost của điện thoại.