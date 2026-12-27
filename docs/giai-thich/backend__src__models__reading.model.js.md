- File nguồn: `backend/src/models/reading.model.js`
- SHA nguồn: `c1b5076caa5bc4399af993b924a291482aadb7f6`
- Số dòng nguồn: 21

# Giải thích từng dòng: reading.model.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import mongoose from "mongoose";\` | Nạp Mongoose để tạo schema cho lịch sử đo cảm biến. |
| 2 | *(trống)* | Dòng định dạng. |
| 3 | \`const readingSchema = new mongoose.Schema({\` | Tạo schema cho một bản ghi đo. Mỗi document là một lần ESP32 gửi dữ liệu. |
| 4 | \`  farmId: { type: String, required: true, index: true },\` | Mã farm bắt buộc dạng chuỗi và được đánh index. |
| 5 | \`  deviceId: { type: String, required: true, index: true },\` | Mã thiết bị bắt buộc, có index để lọc lịch sử theo thiết bị. |
| 6 | \`  source: { type: String, default: "simulator" },\` | Nguồn bản ghi; mặc định simulator. |
| 7 | \`  schemaVersion: { type: Number, default: 1 },\` | Phiên bản cấu trúc dữ liệu dạng số, mặc định 1. |
| 8 | \`  temperature: Number,\` | Nhiệt độ không khí, kiểu Number. |
| 9 | \`  humidity: Number,\` | Độ ẩm không khí, kiểu Number. |
| 10 | \`  soilMoisture: Number,\` | Độ ẩm đất phần trăm, kiểu Number. |
| 11 | \`  flameDetected: Boolean,\` | Cờ phát hiện lửa true/false. |
| 12 | \`  motionDetected: Boolean,\` | Cờ phát hiện chuyển động PIR. |
| 13 | \`  pumpOn: Boolean,\` | Trạng thái máy bơm tại thời điểm ghi nhận. |
| 14 | \`  fanOn: Boolean,\` | Trạng thái quạt tại thời điểm ghi nhận. |
| 15 | \`  recordedAt: { type: Date, default: Date.now, index: true },\` | Thời điểm thiết bị đo/gắn vào bản ghi; mặc định hiện tại và có index để truy vấn theo thời gian. |
| 16 | \`  receivedAt: { type: Date, default: Date.now }\` | Thời điểm Backend nhận dữ liệu. Khác recordedAt nếu thiết bị gửi dữ liệu trễ. |
| 17 | \`}, { timestamps: true });\` | Đóng schema và bật createdAt/updatedAt tự động cho document. |
| 18 | *(trống)* | Dòng định dạng. |
| 19 | \`readingSchema.index({ farmId: 1, recordedAt: -1 });\` | Tạo compound index: tìm theo farmId và sắp xếp thời gian mới nhất trước. |
| 20 | \`export const Reading = mongoose.models.Reading || mongoose.model("Reading", readingSchema);\` | Dùng model Reading có sẵn hoặc tạo model mới từ schema. |
| 21 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích từng dòng nguồn.**