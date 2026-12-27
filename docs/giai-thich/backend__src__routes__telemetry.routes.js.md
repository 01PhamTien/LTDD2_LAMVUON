- File nguồn: `backend/src/routes/telemetry.routes.js`
- SHA nguồn: `9c2c08c684dc73be43d78939f10939612858e0a5`
- Số dòng nguồn: 16

# Giải thích từng dòng: telemetry.routes.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { Router } from "express";\` | Lấy Router để tạo API nhận dữ liệu cảm biến. |
| 2 | \`import { env } from "../config/env.js";\` | Lấy cấu hình môi trường, trong đó có cờ cho phép nhận telemetry bằng HTTP hay không. |
| 3 | \`import { ingestTelemetry } from "../services/telemetry.service.js";\` | Lấy service kiểm tra, chuẩn hóa và lưu dữ liệu cảm biến. |
| 4 | *(trống)* | Phân cách import. |
| 5 | \`const router = Router();\` | Tạo router cho telemetry. |
| 6 | \`router.post("/", async (req, res, next) => {\` | Tạo endpoint POST. async cho phép chờ xử lý; req chứa body client gửi, res trả lời, next chuyển lỗi. |
| 7 | \`  try {\` | Bắt đầu vùng có thể phát sinh lỗi. |
| 8 | \`    if (!env.allowHttpIngest) {\` | Nếu cấu hình không cho phép HTTP ingest thì từ chối. Dấu ! đảo boolean. |
| 9 | \`      return res.status(403).json({ success: false, message: "HTTP telemetry ingest da bi tat." });\` | Trả HTTP 403 Forbidden và dừng handler. JSON báo chức năng nhận telemetry HTTP đã bị tắt. |
| 10 | \`    }\` | Đóng khối if. |
| 11 | \`    const result = await ingestTelemetry(req.body);\` | Gọi service với JSON body, chờ validation/lưu dữ liệu/cảnh báo hoàn tất. |
| 12 | \`    res.status(201).json({ success: true, data: result });\` | Trả mã 201 Created vì đã tiếp nhận và tạo bản ghi mới; body chứa kết quả service. |
| 13 | \`  } catch (error) { next(error); }\` | Nếu service lỗi, chuyển error cho middleware xử lý lỗi chung. |
| 14 | \`});\` | Đóng callback và router.post. |
| 15 | \`export default router;\` | Xuất router để app.js gắn vào /api/v1/telemetry. |

**Đã giải thích từng dòng nguồn.**