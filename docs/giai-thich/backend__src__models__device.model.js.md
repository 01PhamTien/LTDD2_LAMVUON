- File nguồn: `backend/src/models/device.model.js`
- SHA nguồn: `adbda8ac203a9c179f3114ab48c17d8ff7953d39`
- Số dòng nguồn: 19

# Giải thích từng dòng: device.model.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import mongoose from "mongoose";\` | Nạp Mongoose để định nghĩa cấu trúc thiết bị trong MongoDB. |
| 2 | *(trống)* | Dòng định dạng. |
| 3 | \`const deviceSchema = new mongoose.Schema({\` | Tạo schema mô tả một thiết bị. |
| 4 | \`  farmId: { type: String, required: true, index: true },\` | Mã farm là chuỗi bắt buộc; index giúp lọc theo farm nhanh hơn. |
| 5 | \`  deviceId: { type: String, required: true, unique: true },\` | Mã thiết bị là chuỗi bắt buộc và unique để không có hai bản ghi cùng deviceId. |
| 6 | \`  source: { type: String, default: "simulator" },\` | Nguồn thiết bị là chuỗi; mặc định simulator nếu chưa ghi nguồn. |
| 7 | \`  online: { type: Boolean, default: false },\` | Trạng thái online dạng true/false; mặc định offline. |
| 8 | \`  pumpOn: { type: Boolean, default: false },\` | Trạng thái máy bơm; mặc định tắt. |
| 9 | \`  fanOn: { type: Boolean, default: false },\` | Trạng thái quạt; mặc định tắt. |
| 10 | \`  pushTokens: { type: [String], default: [] },\` | Mảng các chuỗi FCM token của app đã đăng ký nhận thông báo; mặc định mảng rỗng. |
| 11 | \`  // lastSeenAt chi cap nhat khi thiet bi gui telemetry/status online.\` | Comment nhắc rằng lastSeenAt chỉ đổi khi thiết bị thực sự gửi telemetry/status online, không phải mỗi lần Backend cập nhật bản ghi tùy ý. |
| 12 | \`  lastSeenAt: { type: Date },\` | Thời điểm cuối Backend nhận tín hiệu hoạt động từ thiết bị. |
| 13 | \`  lastStatusAt: { type: Date },\` | Thời điểm cuối nhận message status. |
| 14 | \`  offlineAt: { type: Date },\` | Thời điểm thiết bị được ghi nhận offline. |
| 15 | \`  updatedAt: { type: Date, default: Date.now }\` | Thời điểm cập nhật; mặc định lấy thời gian hiện tại. |
| 16 | \`}, { timestamps: true });\` | Đóng schema và bật timestamps tự động cho createdAt/updatedAt. updatedAt khai báo riêng ở trên nên cần chú ý khả năng trùng với timestamp tự động. |
| 17 | *(trống)* | Dòng định dạng. |
| 18 | \`export const Device = mongoose.models.Device || mongoose.model("Device", deviceSchema);\` | Dùng lại model Device đã tồn tại hoặc tạo model mới từ deviceSchema. |
| 19 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích từng dòng nguồn.**