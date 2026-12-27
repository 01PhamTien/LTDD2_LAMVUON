- File nguồn: `backend/src/services/telemetry.service.js`
- SHA nguồn: `6dcaec896bdb84f05e40c3466dcb40cc0d388851`
- Số dòng nguồn: 83

# Giải thích từng dòng: backend/src/services/telemetry.service.js

**Vai trò:** Kiểm tra dữ liệu cảm biến, chuẩn hóa dữ liệu, lưu lịch sử, cập nhật trạng thái thiết bị và tạo cảnh báo.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { eventBus } from "../lib/event-bus.js";\` | Lấy bộ phát sự kiện nội bộ để báo rằng đã có telemetry mới hoặc trạng thái thiết bị đổi. |
| 2 | \`import { getDevice, saveReading, upsertDevice } from "../repositories/store.js";\` | Lấy ba hàm lưu trữ: đọc thiết bị hiện có, lưu bản ghi cảm biến, tạo/cập nhật thiết bị. |
| 3 | \`import { processTelemetryAlerts } from "./alert.service.js";\` | Lấy hàm kiểm tra số đo có vi phạm ngưỡng để tạo cảnh báo hay không. |
| 4 | *(trống)* | Tách import khỏi hàm validation. |
| 5 | \`export function validateTelemetry(payload) {\` | Khai báo hàm kiểm tra payload và cho phép file khác import. payload là object dữ liệu nhận từ ESP32/simulator. |
| 6 | \`  const errors = [];\` | Tạo mảng rỗng để thu thập tất cả lỗi tìm thấy. |
| 7 | \`  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {\` | Kiểm tra payload có bị thiếu, không phải object hoặc là array không. \`||\` nghĩa là chỉ cần một điều kiện đúng thì toàn biểu thức đúng. JSON object hợp lệ không phải array. |
| 8 | \`    return { valid: false, errors: ["Payload phai la object JSON."] };\` | Trả ngay kết quả không hợp lệ cùng một thông báo. Vì payload sai hình dạng nên không kiểm tra các trường tiếp. |
| 9 | \`  }\` | Đóng if. |
| 10 | \`  for (const field of ["farmId", "deviceId"]) {\` | Vòng lặp for...of đi qua từng tên trường bắt buộc trong mảng. Mỗi lượt field nhận một chuỗi: farmId rồi deviceId. |
| 11 | \`    if (typeof payload[field] !== "string" || !payload[field].trim()) errors.push(field + " la truong bat buoc.");\` | Kiểm tra trường có phải chuỗi và sau khi trim (bỏ khoảng trắng đầu/cuối) có còn nội dung không. Nếu không, push thông báo lỗi vào mảng errors. Dấu [] truy cập thuộc tính bằng tên nằm trong biến field. |
| 12 | \`  }\` | Đóng vòng lặp for. |
| 13 | \`  if (payload.schemaVersion !== undefined && Number(payload.schemaVersion) !== 1) {\` | Nếu schemaVersion có gửi lên nhưng đổi sang số không bằng 1 thì không hỗ trợ. Nếu không gửi field thì chấp nhận phiên bản mặc định. |
| 14 | \`    errors.push("schemaVersion hien chi ho tro phien ban 1.");\` | Thêm lỗi phiên bản schema không được hỗ trợ vào mảng. |
| 15 | \`  }\` | Đóng if. |
| 16 | \`  if (payload.source && !["wokwi", "simulator", "esp32"].includes(payload.source)) {\` | Nếu có source nhưng không nằm trong danh sách cho phép thì báo lỗi. includes kiểm tra mảng có chứa giá trị đó không; dấu ! đảo kết quả. |
| 17 | \`    errors.push("source phai la wokwi, simulator hoac esp32.");\` | Thêm thông báo lỗi nguồn dữ liệu. |
| 18 | \`  }\` | Đóng if. |
| 19 | *(trống)* | Tách kiểm tra định danh khỏi kiểm tra khoảng giá trị. |
| 20 | \`  const ranges = {\` | Tạo object chứa khoảng hợp lệ của các cảm biến. |
| 21 | \`    temperature: [0, 50],\` | Nhiệt độ DHT11 hợp lệ theo validation từ 0 đến 50 độ C. Mảng gồm min và max. |
| 22 | \`    humidity: [0, 100],\` | Độ ẩm không khí phải từ 0 đến 100%. |
| 23 | \`    soilMoisture: [0, 100]\` | Độ ẩm đất chuẩn hóa phải từ 0 đến 100%. |
| 24 | \`  };\` | Đóng object ranges và kết thúc khai báo. |
| 25 | \`  for (const [field, range] of Object.entries(ranges)) {\` | Object.entries biến object thành mảng các cặp [tên thuộc tính, giá trị]. Vòng lặp destructuring mỗi cặp thành field và range. |
| 26 | \`    if (!Number.isFinite(Number(payload[field])) || Number(payload[field]) < range[0] || Number(payload[field]) > range[1]) {\` | Chuyển giá trị sang Number; kiểm tra có phải số hữu hạn không, nhỏ hơn min không hoặc lớn hơn max không. Nếu một điều kiện đúng thì giá trị không hợp lệ. |
| 27 | \`      errors.push(field + " phai nam trong khoang " + range[0] + " den " + range[1] + ".");\` | Thêm thông báo lỗi có tên field và giới hạn cụ thể. |
| 28 | \`    }\` | Đóng if kiểm tra range. |
| 29 | \`  }\` | Đóng vòng lặp các trường đo. |
| 30 | \`  for (const field of ["flameDetected", "motionDetected"]) {\` | Duyệt hai trường cảm biến dạng phát hiện: lửa và chuyển động. |
| 31 | \`    if (typeof payload[field] !== "boolean") errors.push(field + " phai la boolean.");\` | Bắt buộc hai trường này phải là boolean true/false, không chấp nhận chuỗi "true". |
| 32 | \`  }\` | Đóng vòng lặp. |
| 33 | \`  for (const field of ["pumpOn", "fanOn"]) {\` | Duyệt trạng thái bơm và quạt. Hai field này có thể không gửi trong một số payload. |
| 34 | \`    if (payload[field] !== undefined && typeof payload[field] !== "boolean") errors.push(field + " phai la boolean neu duoc gui.");\` | Nếu field có gửi thì bắt buộc phải là boolean; nếu không gửi thì bỏ qua. |
| 35 | \`  }\` | Đóng vòng lặp. |
| 36 | \`  if (payload.recordedAt && Number.isNaN(Date.parse(payload.recordedAt))) errors.push("recordedAt phai la ISO-8601 hop le.");\` | Nếu có recordedAt thì Date.parse thử đọc ngày giờ; Number.isNaN kiểm tra kết quả có phải NaN (không đọc được) không. Sai thì thêm lỗi. |
| 37 | \`  return { valid: errors.length === 0, errors };\` | Trả kết quả: valid=true khi mảng errors rỗng; kèm toàn bộ lỗi để API/MQTT log hoặc trả về cho client. |
| 38 | \`}\` | Đóng hàm validateTelemetry. |
| 39 | *(trống)* | Tách kiểm tra dữ liệu khỏi xử lý lưu dữ liệu. |
| 40 | \`export async function ingestTelemetry(payload) {\` | Hàm bất đồng bộ nhận payload và xử lý hoàn chỉnh. async cho phép await database và service khác. |
| 41 | \`  const validation = validateTelemetry(payload);\` | Gọi hàm kiểm tra và lưu kết quả vào validation. |
| 42 | \`  if (!validation.valid) {\` | Nếu dữ liệu không hợp lệ thì vào nhánh báo lỗi. |
| 43 | \`    const error = new Error("Du lieu telemetry khong hop le.");\` | Tạo đối tượng lỗi có thông báo chung. |
| 44 | \`    error.status = 400;\` | Gắn mã HTTP 400 để route biết đây là lỗi dữ liệu client gửi. |
| 45 | \`    error.details = validation.errors;\` | Gắn danh sách lỗi chi tiết để nơi xử lý lỗi có thể trả về. |
| 46 | \`    throw error;\` | Ném lỗi ra ngoài, dừng xử lý payload. |
| 47 | \`  }\` | Đóng if. |
| 48 | *(trống)* | Tách nhánh lỗi khỏi bước lấy trạng thái thiết bị trước đó. |
| 49 | \`  const previousDevice = await getDevice(payload.deviceId, payload.farmId);\` | Chờ tìm thiết bị hiện tại trong store/database. Cần đọc trạng thái cũ để giữ nguyên pump/fan nếu telemetry không gửi hai field này. |
| 50 | \`  const receivedAt = new Date();\` | Lấy thời điểm Backend nhận message. |
| 51 | \`  const normalized = {\` | Tạo object dữ liệu đã chuẩn hóa để lưu thống nhất. |
| 52 | \`    schemaVersion: Number(payload.schemaVersion) || 1,\` | Chuyển schemaVersion thành số; nếu thiếu/0/không hợp lệ theo truthy-falsy thì dùng 1. |
| 53 | \`    farmId: payload.farmId.trim(),\` | Bỏ khoảng trắng đầu/cuối mã farm. |
| 54 | \`    deviceId: payload.deviceId.trim(),\` | Bỏ khoảng trắng đầu/cuối mã thiết bị. |
| 55 | \`    source: payload.source || "simulator",\` | Dùng nguồn được gửi; nếu thiếu thì gán simulator. |
| 56 | \`    temperature: Number(payload.temperature),\` | Đảm bảo nhiệt độ là kiểu Number trước khi lưu. |
| 57 | \`    humidity: Number(payload.humidity),\` | Đổi độ ẩm không khí sang Number. |
| 58 | \`    soilMoisture: Number(payload.soilMoisture),\` | Đổi độ ẩm đất sang Number. |
| 59 | \`    flameDetected: payload.flameDetected,\` | Giữ giá trị boolean phát hiện lửa đã validation. |
| 60 | \`    motionDetected: payload.motionDetected,\` | Giữ giá trị boolean phát hiện chuyển động. |
| 61 | \`    pumpOn: typeof payload.pumpOn === "boolean" ? payload.pumpOn : Boolean(previousDevice?.pumpOn),\` | Nếu payload có pumpOn boolean thì dùng giá trị mới; nếu không, giữ trạng thái cũ từ thiết bị. Optional chaining tránh lỗi nếu previousDevice không tồn tại; Boolean đổi giá trị cũ thành true/false. |
| 62 | \`    fanOn: typeof payload.fanOn === "boolean" ? payload.fanOn : Boolean(previousDevice?.fanOn),\` | Logic tương tự cho quạt. |
| 63 | \`    recordedAt: payload.recordedAt ? new Date(payload.recordedAt) : receivedAt,\` | Nếu thiết bị gửi thời gian hợp lệ thì đổi thành Date; nếu không thì dùng thời điểm Backend nhận. |
| 64 | \`    receivedAt\` | Property shorthand, tương đương receivedAt: receivedAt. Ghi lại thời điểm Backend tiếp nhận riêng với thời điểm cảm biến đo. |
| 65 | \`  };\` | Đóng object normalized. |
| 66 | *(trống)* | Tách chuẩn hóa khỏi bước lưu. |
| 67 | \`  const reading = await saveReading(normalized);\` | Gọi và chờ hàm lưu bản ghi cảm biến. reading là dữ liệu sau khi lưu. |
| 68 | \`  const device = await upsertDevice({\` | Tạo/cập nhật thông tin thiết bị sau khi nhận telemetry. |
| 69 | \`    farmId: normalized.farmId,\` | Lấy farmId đã chuẩn hóa. |
| 70 | \`    deviceId: normalized.deviceId,\` | Lấy deviceId đã chuẩn hóa. |
| 71 | \`    source: normalized.source,\` | Ghi nguồn dữ liệu. |
| 72 | \`    online: true,\` | Có telemetry mới nghĩa là thiết bị vừa hoạt động/kết nối được, nên đánh dấu online. |
| 73 | \`    pumpOn: normalized.pumpOn,\` | Đồng bộ trạng thái bơm vào bản ghi thiết bị. |
| 74 | \`    fanOn: normalized.fanOn,\` | Đồng bộ trạng thái quạt. |
| 75 | \`    lastSeenAt: receivedAt,\` | Ghi thời điểm cuối Backend nhìn thấy thiết bị. |
| 76 | \`    offlineAt: null\` | Xóa thời điểm offline cũ vì thiết bị đã gửi dữ liệu trở lại. |
| 77 | \`  });\` | Đóng object và kết thúc lời gọi upsertDevice. |
| 78 | \`  eventBus.emit("telemetry", reading);\` | Phát sự kiện telemetry mới, mang theo bản ghi vừa lưu. |
| 79 | \`  eventBus.emit("device-status", device);\` | Phát sự kiện trạng thái thiết bị mới. |
| 80 | \`  const alerts = await processTelemetryAlerts(normalized);\` | Chờ service cảnh báo kiểm tra nhiệt độ, độ ẩm đất, lửa, chuyển động... và trả danh sách cảnh báo được tạo/cập nhật. |
| 81 | \`  return { reading, device, alerts };\` | Trả object gồm bản ghi cảm biến, trạng thái thiết bị và danh sách cảnh báo. Route hoặc MQTT listener có thể dùng kết quả này. |
| 82 | \`}\` | Đóng hàm ingestTelemetry. |

| 83 | *(dòng trống cuối file)* | Dòng trống cuối file: không thực thi lệnh; chỉ kết thúc file. |

**Đã giải thích 83 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**