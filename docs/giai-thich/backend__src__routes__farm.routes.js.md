- File nguồn: `backend/src/routes/farm.routes.js`
- SHA nguồn: `ae86b3276b71bbbd9edddf5e05edf884b1aa05e9`
- Số dòng nguồn: 44

# Giải thích từng dòng: farm.routes.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { Router } from "express";\` | Lấy Router để định nghĩa API nhóm nông trại. |
| 2 | \`import { listAlerts, listDevices, listReadings } from "../repositories/store.js";\` | Lấy các hàm đọc cảnh báo, thiết bị và lịch sử cảm biến từ tầng lưu trữ. |
| 3 | *(trống)* | Phân cách import. |
| 4 | \`const router = Router();\` | Tạo router mới. |
| 5 | *(trống)* | Phân cách phần tạo router. |
| 6 | \`router.get("/:farmId/overview", async (req, res, next) => {\` | Tạo API GET tổng quan một farm; :farmId là tham số URL. |
| 7 | \`  try {\` | Bắt lỗi khi đọc nhiều nguồn dữ liệu. |
| 8 | \`    const farmId = req.params.farmId;\` | Lấy mã farm từ URL và lưu vào hằng. |
| 9 | \`    const [readings, alerts, devices] = await Promise.all([\` | Chạy ba truy vấn đồng thời; destructuring lấy ba kết quả theo thứ tự. |
| 10 | \`      listReadings({ farmId, limit: 1 }),\` | Lấy một số đo mới nhất của farm. |
| 11 | \`      listAlerts({ farmId, status: "open", limit: 10 }),\` | Lấy tối đa 10 cảnh báo đang mở. |
| 12 | \`      listDevices(farmId)\` | Lấy danh sách thiết bị thuộc farm. |
| 13 | \`    ]);\` | Đóng mảng Promise và kết thúc Promise.all. |
| 14 | \`    res.json({\` | Bắt đầu trả object JSON. |
| 15 | \`      success: true,\` | Báo API thành công. |
| 16 | \`      data: { farmId, latest: readings[0] || null, devices, openAlertCount: alerts.length, recentAlerts: alerts }\` | Tạo object data: farmId; số đo mới nhất (nếu mảng rỗng thì null); thiết bị; số cảnh báo mở; danh sách cảnh báo gần đây. |
| 17 | \`    });\` | Đóng object data, object ngoài và lời gọi json. |
| 18 | \`  } catch (error) { next(error); }\` | Chuyển lỗi sang middleware xử lý lỗi. |
| 19 | \`});\` | Đóng route overview. |
| 20 | *(trống)* | Tách route tổng quan khỏi route lịch sử readings. |
| 21 | \`router.get("/:farmId/readings", async (req, res, next) => {\` | API lấy lịch sử số đo của một farm. |
| 22 | \`  try {\` | Bắt lỗi. |
| 23 | \`    const data = await listReadings({\` | Gọi tầng store lấy readings và chờ kết quả. |
| 24 | \`      farmId: req.params.farmId,\` | Lấy farmId từ URL. |
| 25 | \`      deviceId: req.query.deviceId,\` | Lọc theo deviceId nếu query URL có gửi. |
| 26 | \`      limit: req.query.limit\` | Giới hạn số bản ghi. |
| 27 | \`    });\` | Đóng object và lời gọi. |
| 28 | \`    res.json({ success: true, data });\` | Trả danh sách readings. |
| 29 | \`  } catch (error) { next(error); }\` | Chuyển lỗi. |
| 30 | \`});\` | Đóng route readings. |
| 31 | *(trống)* | Tách route readings khỏi alerts. |
| 32 | \`router.get("/:farmId/alerts", async (req, res, next) => {\` | API đọc cảnh báo theo farm. |
| 33 | \`  try {\` | Bắt lỗi. |
| 34 | \`    const data = await listAlerts({\` | Gọi store đọc cảnh báo. |
| 35 | \`      farmId: req.params.farmId,\` | Lấy farmId từ URL. |
| 36 | \`      deviceId: req.query.deviceId,\` | Lọc thiết bị nếu có. |
| 37 | \`      status: req.query.status,\` | Lọc trạng thái open/acknowledged nếu có. |
| 38 | \`      limit: req.query.limit\` | Giới hạn số cảnh báo. |
| 39 | \`    });\` | Đóng object và lời gọi. |
| 40 | \`    res.json({ success: true, data });\` | Trả danh sách cảnh báo. |
| 41 | \`  } catch (error) { next(error); }\` | Chuyển lỗi. |
| 42 | \`});\` | Đóng route alerts. |
| 43 | *(trống)* | Tách route khỏi export. |
| 44 | \`export default router;\` | Xuất router cho app.js gắn vào prefix /api/v1/farms. |

**Đã giải thích theo từng dòng nội dung file nguồn.**