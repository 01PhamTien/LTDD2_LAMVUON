- File nguồn: `backend/src/routes/device.routes.js`
- SHA nguồn: `bee7da591710c1b252cf7740a8acf0b80e0aa008`
- Số dòng nguồn: 67

# Giải thích từng dòng: device.routes.js

File này cung cấp API xem thiết bị, xem một thiết bị, điều khiển bơm/quạt, đăng ký token thông báo và gửi thông báo thử.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { Router } from "express";\` | Lấy Router để tạo nhóm API thiết bị. |
| 2 | \`import { env } from "../config/env.js";\` | Lấy cấu hình mặc định, gồm farmId mặc định và môi trường chạy. |
| 3 | \`import { addPushToken, getDevice, listDevices } from "../repositories/store.js";\` | Lấy hàm thêm token, lấy một thiết bị và liệt kê thiết bị. |
| 4 | \`import { controlDevice } from "../services/control.service.js";\` | Lấy nghiệp vụ điều khiển bơm/quạt; route không tự xử lý MQTT mà giao cho service. |
| 5 | \`import { sendTestNotification } from "../services/notification.service.js";\` | Lấy hàm gửi thông báo thử qua Firebase. |
| 6 | *(trống)* | Ngăn cách import với tạo router. |
| 7 | \`const router = Router();\` | Tạo router riêng cho nhóm thiết bị. |
| 8 | *(trống)* | Tách khởi tạo khỏi route. |
| 9 | \`router.get("/", async (req, res, next) => {\` | API GET /devices; nhận query và trả danh sách thiết bị. |
| 10 | \`  try {\` | Bắt lỗi trong thao tác truy vấn. |
| 11 | \`    const data = await listDevices(req.query.farmId || env.defaultFarmId);\` | Lấy farmId từ query hoặc dùng mặc định; chờ danh sách thiết bị. |
| 12 | \`    res.json({ success: true, data });\` | Trả JSON thành công và danh sách thiết bị. |
| 13 | \`  } catch (error) { next(error); }\` | Chuyển lỗi cho middleware lỗi chung. |
| 14 | \`});\` | Đóng route GET danh sách. |
| 15 | *(trống)* | Tách route danh sách khỏi route chi tiết. |
| 16 | \`router.get("/:deviceId", async (req, res, next) => {\` | GET một thiết bị theo deviceId động trên URL. |
| 17 | \`  try {\` | Bắt đầu vùng xử lý lỗi. |
| 18 | \`    const device = await getDevice(req.params.deviceId, req.query.farmId || env.defaultFarmId);\` | Lấy deviceId từ URL và farmId từ query/default; truy vấn thiết bị. |
| 19 | \`    if (!device) return res.status(404).json({ success: false, message: "Khong tim thay thiet bi." });\` | Không tìm thấy thì trả 404 và dừng hàm. |
| 20 | \`    res.json({ success: true, data: device });\` | Trả dữ liệu thiết bị tìm thấy. |
| 21 | \`  } catch (error) { next(error); }\` | Chuyển lỗi sang Express. |
| 22 | \`});\` | Đóng route GET chi tiết. |
| 23 | *(trống)* | Tách route đọc và route điều khiển. |
| 24 | \`router.post("/:deviceId/control", async (req, res, next) => {\` | Tạo API POST nhận lệnh điều khiển cho một thiết bị. |
| 25 | \`  try {\` | Bắt lỗi. |
| 26 | \`    const result = await controlDevice({\` | Gọi service điều khiển, chờ kết quả; truyền object cấu hình. |
| 27 | \`      farmId: req.body.farmId || env.defaultFarmId,\` | Lấy farmId từ JSON body hoặc dùng mặc định. req.body được express.json tạo ra. |
| 28 | \`      deviceId: req.params.deviceId,\` | Lấy deviceId từ URL. |
| 29 | \`      pumpOn: req.body.pumpOn,\` | Truyền trạng thái bơm nếu App có gửi true/false. |
| 30 | \`      fanOn: req.body.fanOn\` | Truyền trạng thái quạt nếu App có gửi. |
| 31 | \`    });\` | Đóng object và lời gọi controlDevice. |
| 32 | \`    res.json({ success: true, data: result });\` | Trả kết quả Backend xử lý lệnh. accepted không đồng nghĩa motor đã chạy; ESP32 cần phản hồi status. |
| 33 | \`  } catch (error) { next(error); }\` | Chuyển lỗi validation/MQTT sang middleware lỗi. |
| 34 | \`});\` | Đóng route điều khiển. |
| 35 | *(trống)* | Tách điều khiển khỏi đăng ký thông báo. |
| 36 | \`router.put("/:deviceId/push-token", async (req, res, next) => {\` | API PUT đăng ký hoặc cập nhật FCM token của app/thiết bị. |
| 37 | \`  try {\` | Bắt lỗi. |
| 38 | \`    const token = req.body.token;\` | Lấy token từ JSON body. |
| 39 | \`    if (typeof token !== "string" || !token.trim()) {\` | Token phải là chuỗi và sau khi bỏ khoảng trắng không được rỗng. |
| 40 | \`      return res.status(400).json({ success: false, message: "token la truong bat buoc." });\` | Dữ liệu thiếu/sai thì trả 400 và dừng route. |
| 41 | \`    }\` | Đóng if kiểm tra token. |
| 42 | \`    const device = await addPushToken({\` | Gọi hàm thêm token vào thiết bị và chờ lưu. |
| 43 | \`      farmId: req.body.farmId || env.defaultFarmId,\` | Lấy farmId từ body hoặc mặc định. |
| 44 | \`      deviceId: req.params.deviceId,\` | Lấy thiết bị từ URL. |
| 45 | \`      token: token.trim()\` | Lưu token sau khi bỏ khoảng trắng đầu/cuối. |
| 46 | \`    });\` | Đóng object và lời gọi addPushToken. |
| 47 | \`    res.json({ success: true, data: { deviceId: device.deviceId, registered: true } });\` | Trả xác nhận token đã đăng ký, kèm deviceId. |
| 48 | \`  } catch (error) { next(error); }\` | Chuyển lỗi lên middleware chung. |
| 49 | \`});\` | Đóng route PUT. |
| 50 | *(trống)* | Tách đăng ký token khỏi route gửi thông báo thử. |
| 51 | \`router.post("/:deviceId/test-notification", async (req, res, next) => {\` | API POST để thử Firebase push notification. |
| 52 | \`  try {\` | Bắt đầu vùng xử lý lỗi. |
| 53 | \`    if (env.nodeEnv === "production") {\` | Kiểm tra môi trường có phải production không. |
| 54 | \`      return res.status(404).json({ success: false, message: "Khong tim thay API." });\` | Ẩn endpoint thử nghiệm trong production bằng 404. |
| 55 | \`    }\` | Đóng if. |
| 56 | \`    const result = await sendTestNotification({\` | Gọi service gửi thông báo thử và chờ kết quả. |
| 57 | \`      farmId: req.body.farmId || env.defaultFarmId,\` | Chọn farmId từ body hoặc mặc định. |
| 58 | \`      deviceId: req.params.deviceId\` | Chọn deviceId từ URL. |
| 59 | \`    });\` | Đóng object và lời gọi service. |
| 60 | \`    res.json({ success: true, data: result });\` | Trả kết quả Firebase gửi thử. |
| 61 | \`  } catch (error) {\` | Bắt lỗi gửi notification. |
| 62 | \`    next(error);\` | Chuyển lỗi cho middleware chung. |
| 63 | \`  }\` | Đóng catch. |
| 64 | \`});\` | Đóng route POST. |
| 65 | *(trống)* | Dòng định dạng cuối file. |
| 66 | \`export default router;\` | Xuất router để app.js gắn vào /api/v1/devices. |

**Đã giải thích theo từng dòng nội dung file nguồn.**