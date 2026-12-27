- File nguồn: `backend/src/services/alert.service.js`
- SHA nguồn: `65fd8eb9779689c5d8813ebf2ea77986aa8e217e`
- Số dòng nguồn: 45

# Giải thích từng dòng: alert.service.js

File này đọc dữ liệu cảm biến, so sánh với ngưỡng cài đặt và tạo cảnh báo. Ví dụ: đất dưới 30% thì tạo cảnh báo đất khô; cảm biến lửa hoặc PIR báo true thì tạo cảnh báo nghiêm trọng.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { env } from "../config/env.js";\` | Lấy cấu hình ngưỡng cảnh báo và thời gian chống lặp. |
| 2 | \`import { eventBus } from "../lib/event-bus.js";\` | Lấy bộ phát sự kiện nội bộ để thông báo có cảnh báo mới. |
| 3 | \`import { createAlert, findRecentAlert } from "../repositories/store.js";\` | Lấy hàm lưu cảnh báo và tìm cảnh báo tương tự đã tạo gần đây. |
| 4 | \`import { sendAlertNotification } from "./notification.service.js";\` | Lấy hàm gửi push notification qua Firebase. |
| 5 | *(trống)* | Tách import khỏi phần định nghĩa quy tắc. |
| 6 | \`export function evaluateRules(data, thresholds = env.thresholds) {\` | Hàm nhận dữ liệu cảm biến và bộ ngưỡng. Nếu không truyền thresholds thì dùng env.thresholds. Export để test hoặc service khác gọi. |
| 7 | \`  const alerts = [];\` | Tạo mảng rỗng để chứa các cảnh báo cần tạo. |
| 8 | \`  if (data.temperature > thresholds.temperatureMax) {\` | Nếu nhiệt độ cao hơn ngưỡng tối đa thì chạy khối bên trong. Dấu > nghĩa là lớn hơn. |
| 9 | \`    alerts.push({ type: "temperature_high", severity: "warning", title: "Nhiệt độ cao", message: "Nhiệt độ " + data.temperature + "°C vượt ngưỡng " + thresholds.temperatureMax + "°C." });\` | push thêm một object cảnh báo vào mảng. type là mã máy đọc; severity là mức độ; title là tiêu đề; message ghép số đo và ngưỡng thành câu dễ hiểu. |
| 10 | \`  }\` | Đóng điều kiện nhiệt độ cao. |
| 11 | \`  if (data.temperature < thresholds.temperatureMin) {\` | Kiểm tra nhiệt độ thấp hơn ngưỡng tối thiểu. Dấu < nghĩa là nhỏ hơn. |
| 12 | \`    alerts.push({ type: "temperature_low", severity: "warning", title: "Nhiệt độ thấp", message: "Nhiệt độ " + data.temperature + "°C thấp hơn ngưỡng " + thresholds.temperatureMin + "°C." });\` | Thêm cảnh báo nhiệt độ thấp với nội dung có giá trị đo và ngưỡng. |
| 13 | \`  }\` | Đóng điều kiện nhiệt độ thấp. |
| 14 | \`  if (data.soilMoisture < thresholds.soilMoistureMin) {\` | Nếu phần trăm ẩm đất thấp hơn ngưỡng thì đất được xem là khô. |
| 15 | \`    alerts.push({ type: "soil_dry", severity: "warning", title: "Đất thiếu độ ẩm", message: "Độ ẩm đất " + data.soilMoisture + "% thấp hơn ngưỡng " + thresholds.soilMoistureMin + "%." });\` | Thêm cảnh báo soil_dry. Ví dụ đất 20%, ngưỡng 30% thì nội dung báo 20% thấp hơn 30%. |
| 16 | \`  }\` | Đóng điều kiện đất khô. |
| 17 | \`  if (data.flameDetected === true) {\` | So sánh nghiêm ngặt cảm biến lửa với boolean true. Chỉ đúng khi dữ liệu thật là true. |
| 18 | \`    alerts.push({ type: "fire_detected", severity: "critical", title: "Phát hiện tín hiệu lửa", message: "Cảm biến lửa đang báo tín hiệu nghi ngờ có lửa." });\` | Thêm cảnh báo critical. Câu chữ nói tín hiệu nghi ngờ; cảm biến hobby không phải hệ thống báo cháy đạt chuẩn. |
| 19 | \`  }\` | Đóng điều kiện lửa. |
| 20 | \`  if (data.motionDetected === true) {\` | Kiểm tra PIR có báo phát hiện chuyển động hay không. |
| 21 | \`    alerts.push({ type: "intrusion_detected", severity: "critical", title: "Phát hiện chuyển động", message: "Cảm biến PIR phát hiện chuyển động trong khu vực giám sát." });\` | Thêm cảnh báo chuyển động với mức critical theo quy tắc hiện tại của dự án. |
| 22 | \`  }\` | Đóng điều kiện PIR. |
| 23 | \`  return alerts;\` | Trả toàn bộ danh sách cảnh báo ứng viên; hàm chưa lưu database ở bước này. |
| 24 | \`}\` | Đóng hàm evaluateRules. |
| 25 | *(trống)* | Tách việc đánh giá quy tắc khỏi việc lưu và gửi thông báo. |
| 26 | \`export async function processTelemetryAlerts(data) {\` | Hàm bất đồng bộ xử lý các cảnh báo từ một gói telemetry. async vì có truy vấn/lưu store. |
| 27 | \`  const candidates = evaluateRules(data);\` | Gọi hàm đánh giá để lấy các cảnh báo cần xem xét. |
| 28 | \`  const created = [];\` | Tạo mảng lưu những cảnh báo thực sự mới được tạo. |
| 29 | \`  const since = new Date(Date.now() - env.alertCooldownMs);\` | Tính mốc thời gian hiện tại trừ khoảng cooldown. Ví dụ cooldown 2 phút thì since là thời điểm 2 phút trước. |
| 30 | \`  for (const candidate of candidates) {\` | Lặp qua từng cảnh báo ứng viên. candidate là object cảnh báo ở lượt hiện tại. |
| 31 | \`    const existing = await findRecentAlert({\` | Tìm cảnh báo tương tự gần đây và chờ kết quả. |
| 32 | \`      farmId: data.farmId, deviceId: data.deviceId, type: candidate.type, since\` | Bộ lọc yêu cầu cùng farm, cùng thiết bị, cùng loại cảnh báo và mới hơn mốc since. |
| 33 | \`    });\` | Đóng object và lời gọi findRecentAlert. |
| 34 | \`    if (existing) continue;\` | Nếu đã có cảnh báo gần đây thì bỏ qua lượt này, tránh tạo thông báo lặp liên tục. continue chuyển sang candidate tiếp theo trong vòng lặp. |
| 35 | \`    const alert = await createAlert({\` | Nếu chưa có cảnh báo tương tự thì tạo bản ghi mới và chờ lưu. |
| 36 | \`      ...candidate, farmId: data.farmId, deviceId: data.deviceId,\` | Sao chép trường type/severity/title/message từ candidate, rồi gắn định danh farm/device. |
| 37 | \`      status: "open", createdAt: new Date()\` | Đặt trạng thái mới là open và thời điểm tạo là hiện tại. |
| 38 | \`    });\` | Đóng object và lời gọi createAlert. |
| 39 | \`    created.push(alert);\` | Thêm cảnh báo vừa lưu vào mảng kết quả. |
| 40 | \`    eventBus.emit("alert", alert);\` | Phát sự kiện alert để thành phần khác có thể phản ứng. |
| 41 | \`    sendAlertNotification(alert).catch((error) => console.warn("[FCM] Gui thong bao that bai:", error.message));\` | Bắt đầu gửi push bất đồng bộ. Nếu gửi lỗi, catch ghi log; không await nên việc gửi thông báo không chặn trả kết quả xử lý telemetry. |
| 42 | \`  }\` | Đóng vòng lặp candidates. |
| 43 | \`  return created;\` | Trả mảng các cảnh báo mới tạo; cảnh báo bị cooldown bỏ qua không nằm trong mảng. |
| 44 | \`}\` | Đóng hàm processTelemetryAlerts. |
| 45 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích 45 dòng theo phiên bản nguồn được ghi trong tiêu đề.**