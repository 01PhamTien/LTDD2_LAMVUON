- File nguồn: `backend/src/routes/health.routes.js`
- SHA nguồn: `a017a3426bf3577e1f0efa869f71007615f95acb`
- Số dòng nguồn: 19

# Giải thích từng dòng: health.routes.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { Router } from "express";\` | Lấy Router để tạo nhóm endpoint kiểm tra tình trạng server. |
| 2 | \`import mongoose from "mongoose";\` | Lấy thư viện Mongoose, dùng để kết nối và làm việc với MongoDB. |
| 3 | \`import { getMqttStatus } from "../services/mqtt.service.js";\` | Lấy hàm đọc trạng thái kết nối MQTT. |
| 4 | *(trống)* | Dòng định dạng ngăn import với router. |
| 5 | \`const router = Router();\` | Tạo router riêng cho health API. |
| 6 | \`router.get("/", (_req, res) => {\` | Đăng ký endpoint GET ở đường dẫn gốc. _req là request không dùng; res là đối tượng gửi phản hồi. |
| 7 | \`  res.json({\` | Bắt đầu trả kết quả JSON về client. |
| 8 | \`    success: true,\` | Đánh dấu API health đã chạy và trả phản hồi được. |
| 9 | \`    data: {\` | Mở object chứa chi tiết sức khỏe dịch vụ. |
| 10 | \`      service: "smart-farm-backend",\` | Ghi tên dịch vụ để client/log biết đây là Backend Smart Farm. |
| 11 | \`      status: "ok",\` | Báo ứng dụng Express đang phản hồi. |
| 12 | \`      time: new Date().toISOString(),\` | Lấy giờ hiện tại và đổi thành chuỗi ISO-8601. |
| 13 | \`      database: mongoose.connection.readyState === 1 ? "connected" : "memory",\` | Kiểm tra trạng thái Mongoose. readyState bằng 1 nghĩa là đã kết nối; nếu không thì báo memory, tức hệ thống có thể đang dùng bộ nhớ tạm. Toán tử ? : chọn một trong hai chuỗi. |
| 14 | \`      mqtt: getMqttStatus()\` | Gọi hàm để lấy object mô tả MQTT đã cấu hình và đang kết nối hay chưa. |
| 15 | \`    }\` | Đóng object data. |
| 16 | \`  });\` | Đóng object phản hồi và lời gọi res.json. |
| 17 | \`});\` | Đóng callback và lời gọi router.get. |
| 18 | \`export default router;\` | Xuất router để app.js gắn vào /api/v1/health. |

**Đã giải thích từng dòng nguồn; dòng trống và dấu đóng khối đều được tính.**