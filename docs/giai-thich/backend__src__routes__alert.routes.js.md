- File nguồn: `backend/src/routes/alert.routes.js`
- SHA nguồn: `f10211a7b980c2da7844796569ef2da181d890dd`
- Số dòng nguồn: 27

# Giải thích từng dòng: alert.routes.js

File này định nghĩa API để xem cảnh báo và đánh dấu cảnh báo đã được xử lý. Trong Express, Router giống một nhóm địa chỉ API nhỏ được gắn vào app chính.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { Router } from "express";\` | Lấy hàm Router từ Express để tạo nhóm route riêng. |
| 2 | \`import { env } from "../config/env.js";\` | Lấy cấu hình môi trường, đặc biệt là farm mặc định. |
| 3 | \`import { acknowledgeAlert, listAlerts } from "../repositories/store.js";\` | Lấy hàm truy vấn danh sách cảnh báo và hàm cập nhật cảnh báo thành đã xác nhận. |
| 4 | *(trống)* | Ngăn cách import và tạo router. |
| 5 | \`const router = Router();\` | Gọi Router() tạo đối tượng router; const giữ tham chiếu router ổn định. |
| 6 | *(trống)* | Tách phần tạo router khỏi route đầu tiên. |
| 7 | \`router.get("/", async (req, res, next) => {\` | Đăng ký API GET tại đường dẫn gốc của nhóm alerts. async cho phép await; req là yêu cầu, res là phản hồi, next chuyển lỗi cho Express. |
| 8 | \`  try {\` | Bắt đầu vùng có thể phát sinh lỗi khi đọc dữ liệu. |
| 9 | \`    const data = await listAlerts({\` | Gọi hàm lấy cảnh báo, chờ dữ liệu và lưu vào data. Dấu { mở object bộ lọc truyền vào. |
| 10 | \`      farmId: req.query.farmId || env.defaultFarmId,\` | Lấy farmId từ query URL; nếu không có thì dùng farm mặc định. req.query là tham số sau dấu ? trên URL. |
| 11 | \`      status: req.query.status,\` | Lọc theo trạng thái nếu client gửi, ví dụ open hoặc acknowledged. |
| 12 | \`      limit: req.query.limit\` | Giới hạn số cảnh báo trả về. |
| 13 | \`    });\` | Đóng object, lời gọi listAlerts và kết thúc câu lệnh. |
| 14 | \`    res.json({ success: true, data });\` | Trả HTTP JSON có success=true và dữ liệu cảnh báo. data là property shorthand. |
| 15 | \`  } catch (error) { next(error); }\` | Nếu lỗi, catch nhận error và next(error) chuyển lỗi tới middleware xử lý lỗi chung. |
| 16 | \`});\` | Đóng callback và lời gọi router.get. |
| 17 | *(trống)* | Tách API liệt kê khỏi API xác nhận. |
| 18 | \`router.patch("/:alertId/acknowledge", async (req, res, next) => {\` | Đăng ký PATCH. :alertId là tham số động trong URL; PATCH dùng để cập nhật một phần tài nguyên. |
| 19 | \`  try {\` | Bắt đầu vùng xử lý có thể lỗi. |
| 20 | \`    const alert = await acknowledgeAlert(req.params.alertId);\` | Lấy alertId từ phần động URL qua req.params và gọi hàm cập nhật cảnh báo. |
| 21 | \`    if (!alert) return res.status(404).json({ success: false, message: "Khong tim thay canh bao." });\` | Nếu không tìm thấy cảnh báo thì trả 404. return dừng handler để không chạy tiếp. |
| 22 | \`    res.json({ success: true, data: alert });\` | Nếu tìm thấy, trả cảnh báo đã cập nhật dưới dạng JSON. |
| 23 | \`  } catch (error) { next(error); }\` | Chuyển lỗi sang middleware chung. |
| 24 | \`});\` | Đóng route PATCH. |
| 25 | *(trống)* | Dòng trống cuối file, chỉ phục vụ định dạng. |
| 26 | \`export default router;\` | Xuất router mặc định để app.js gắn vào prefix /api/v1/alerts. |

**Đã giải thích từng dòng theo nội dung file nguồn; đối chiếu số dòng nguồn trước khi nghiệm thu.**