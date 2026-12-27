- File nguồn: `backend/src/models/alert.model.js`
- SHA nguồn: `727d654302ed4c1d40b3233cfb58d56937f006ed`
- Số dòng nguồn: 17

# Giải thích từng dòng: alert.model.js

File này định nghĩa cấu trúc một cảnh báo trong MongoDB. Schema giống mẫu biểu: mỗi cảnh báo phải có những trường nào, kiểu dữ liệu nào và giới hạn giá trị ra sao.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import mongoose from "mongoose";\` | Lấy thư viện Mongoose để định nghĩa schema và model MongoDB. |
| 2 | *(trống)* | Dòng định dạng. |
| 3 | \`const alertSchema = new mongoose.Schema({\` | Tạo schema tên alertSchema. new tạo instance Schema; object bên trong liệt kê các trường của cảnh báo. |
| 4 | \`  farmId: { type: String, required: true, index: true },\` | farmId là chuỗi; required bắt buộc phải có; index tạo chỉ mục để tìm cảnh báo theo farm nhanh hơn. |
| 5 | \`  deviceId: { type: String, required: true, index: true },\` | deviceId là chuỗi bắt buộc và có index để truy vấn theo thiết bị. |
| 6 | \`  type: { type: String, required: true, index: true },\` | type là loại cảnh báo như soil_dry hoặc fire_detected; bắt buộc và được đánh index. |
| 7 | \`  severity: { type: String, enum: ["info", "warning", "critical"], default: "warning" },\` | severity là chuỗi nhưng chỉ nhận một trong ba mức info/warning/critical. Nếu không gửi thì mặc định warning. |
| 8 | \`  title: { type: String, required: true },\` | Tiêu đề cảnh báo dạng chuỗi, bắt buộc. |
| 9 | \`  message: { type: String, required: true },\` | Nội dung giải thích cảnh báo, bắt buộc. |
| 10 | \`  status: { type: String, enum: ["open", "acknowledged"], default: "open", index: true },\` | Trạng thái chỉ nhận open (chưa xử lý) hoặc acknowledged (đã xác nhận); mặc định open và có index để lọc nhanh. |
| 11 | \`  createdAt: { type: Date, default: Date.now, index: true },\` | Thời điểm tạo cảnh báo; kiểu Date; mặc định gọi Date.now và có index để sắp xếp/tìm cảnh báo mới. |
| 12 | \`  acknowledgedAt: Date\` | Thời điểm người dùng xác nhận; kiểu Date, có thể chưa có giá trị. |
| 13 | \`}, { timestamps: true });\` | Đóng object trường. Tùy chọn timestamps tự thêm createdAt và updatedAt. Vì schema cũng khai báo createdAt riêng nên cần hiểu Mongoose quản lý timestamp tự động; khi chỉnh sửa schema nên tránh khai báo trùng không cần thiết. |
| 14 | *(trống)* | Phân cách schema cơ bản với index ghép. |
| 15 | \`alertSchema.index({ farmId: 1, status: 1, createdAt: -1 });\` | Tạo compound index gồm farmId tăng dần, status tăng dần, createdAt giảm dần. Giúp truy vấn cảnh báo theo farm/trạng thái và sắp xếp mới nhất hiệu quả hơn. |
| 16 | \`export const Alert = mongoose.models.Alert || mongoose.model("Alert", alertSchema);\` | Nếu model Alert đã được tạo thì dùng lại; nếu chưa thì tạo model mới từ schema. Cách này tránh lỗi OverwriteModelError khi module được nạp nhiều lần trong môi trường reload/test. |
| 17 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích từng dòng nguồn.**