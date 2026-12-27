- File nguồn: `backend/src/config/env.js`
- SHA nguồn: `84da5d12b38a16875abf36efb290c7f64a19f72a`
- Số dòng nguồn: 34

# Giải thích từng dòng: backend/src/config/env.js

File này đọc biến môi trường và gom chúng thành một đối tượng cấu hình thống nhất. Biến môi trường thường nằm trong file .env hoặc được cung cấp bởi Docker/hosting.

| Dòng | Code gốc | Giải thích dễ hiểu |
|---:|---|---|
| 1 | \`const numberValue = (value, fallback) => {\` | Khai báo hằng \`numberValue\` chứa một hàm mũi tên. Hàm nhận \`value\` (giá trị cần đổi thành số) và \`fallback\` (giá trị dự phòng). Dấu \`{\` mở thân hàm. |
| 2 | \`  const parsed = Number(value);\` | Tạo hằng parsed bằng cách gọi hàm dựng sẵn Number để chuyển value sang kiểu Number. Ví dụ chuỗi "3000" thành số 3000. |
| 3 | \`  return Number.isFinite(parsed) ? parsed : fallback;\` | \`return\` trả kết quả. \`Number.isFinite\` kiểm tra parsed có phải số hữu hạn không (không phải NaN hoặc Infinity). Toán tử ba ngôi \`điều kiện ? A : B\`: đúng thì trả parsed, sai thì trả fallback. |
| 4 | \`};\` | Dấu \`}\` đóng thân hàm; \`;\` kết thúc phép gán hàm vào hằng numberValue. |
| 5 | *(dòng trống)* | Tách hàm tiện ích khỏi phần đọc môi trường. |
| 6 | \`const nodeEnv = process.env.NODE_ENV || "development";\` | Đọc biến môi trường NODE_ENV. \`process.env\` là nơi Node.js chứa các biến môi trường. \`||\` chọn "development" nếu biến chưa có/chuỗi rỗng. |
| 7 | \`const allowHttpIngest = process.env.ALLOW_HTTP_INGEST === undefined\` | Bắt đầu khai báo hằng allowHttpIngest. Kiểm tra biến ALLOW_HTTP_INGEST có hoàn toàn chưa được đặt hay không. \`===\` là so sánh nghiêm ngặt cả kiểu và giá trị. Dòng này chưa kết thúc vì biểu thức còn nối ở dòng sau. |
| 8 | \`  ? nodeEnv !== "production"\` | Nhánh đúng của toán tử ba ngôi: nếu ALLOW_HTTP_INGEST chưa được đặt, cho phép HTTP ingest khi môi trường không phải production. \`!==\` nghĩa là khác nghiêm ngặt. |
| 9 | \`  : process.env.ALLOW_HTTP_INGEST === "true";\` | Nhánh sai: nếu biến đã được đặt, chỉ cho phép khi giá trị đúng chính xác là chuỗi "true". Biến môi trường luôn là chuỗi, không phải boolean thật. Dấu \`;\` kết thúc khai báo. |
| 10 | *(dòng trống)* | Tách phần tính giá trị môi trường khỏi object export. |
| 11 | \`export const env = Object.freeze({\` | Xuất hằng env. \`Object.freeze\` khóa object để không thể sửa/thêm/xóa thuộc tính ở cấp ngoài sau khi tạo. \`{\` mở object cấu hình. |
| 12 | \`  nodeEnv,\` | Viết tắt thuộc tính: tương đương \`nodeEnv: nodeEnv\`. Lưu môi trường đang chạy. |
| 13 | \`  port: numberValue(process.env.PORT, 3000),\` | Thuộc tính port lấy PORT từ môi trường, chuyển sang số; nếu không hợp lệ thì dùng 3000. |
| 14 | \`  corsOrigin: process.env.CORS_ORIGIN || "*",\` | Đọc nguồn được phép gọi API. Nếu chưa cấu hình thì dùng dấu * nghĩa là mọi origin. Khi triển khai thật nên giới hạn origin thay vì để *. |
| 15 | \`  defaultFarmId: process.env.DEFAULT_FARM_ID || "farm_01",\` | Mã nông trại mặc định nếu môi trường không cung cấp. |
| 16 | \`  defaultDeviceId: process.env.DEFAULT_DEVICE_ID || "device_01",\` | Mã thiết bị mặc định. |
| 17 | \`  allowHttpIngest,\` | Đưa biến đã tính ở dòng 7–9 vào object theo cú pháp viết tắt thuộc tính. |
| 18 | \`  mongoUri: process.env.MONGODB_URI || "",\` | Đọc chuỗi kết nối MongoDB. Chuỗi rỗng nghĩa là chưa cấu hình database. |
| 19 | \`  mqttUrl: process.env.MQTT_URL || "",\` | Đọc URL broker MQTT, ví dụ mqtts://hostname:8883. |
| 20 | \`  mqttUsername: process.env.MQTT_USERNAME || "",\` | Đọc tên tài khoản MQTT; mặc định rỗng. |
| 21 | \`  mqttPassword: process.env.MQTT_PASSWORD || "",\` | Đọc mật khẩu MQTT; không ghi mật khẩu thật vào Git. |
| 22 | \`  mqttTopicPrefix: (process.env.MQTT_TOPIC_PREFIX || "smartfarm/ltdd2_lamvuon").replace(/\/+$/, ""),\` | Đọc tiền tố topic. Dấu ngoặc tạo nhóm để gọi \`.replace\` trên kết quả. Regex \`/\/+$/\` tìm một hoặc nhiều dấu / ở cuối chuỗi; replace bằng chuỗi rỗng để bỏ dấu / cuối, tránh topic bị // khi ghép. |
| 23 | \`  alertCooldownMs: numberValue(process.env.ALERT_COOLDOWN_MS, 120000),\` | Khoảng thời gian chống tạo cảnh báo lặp, đổi sang số; mặc định 120.000 ms = 2 phút. |
| 24 | \`  simulatorIntervalMs: numberValue(process.env.SIMULATOR_INTERVAL_MS, 5000),\` | Chu kỳ simulator gửi dữ liệu; mặc định 5.000 ms = 5 giây. |
| 25 | \`  simulatorApiUrl: process.env.SIMULATOR_API_URL || "http://localhost:3000/api/v1/telemetry",\` | URL API mà simulator HTTP gửi dữ liệu tới nếu không dùng MQTT. |
| 26 | \`  firebaseServiceAccountJson: process.env.FIREBASE_SERVICE_ACCOUNT_JSON || "",\` | Đọc nội dung JSON tài khoản dịch vụ Firebase từ biến môi trường. Đây là dữ liệu nhạy cảm, không commit giá trị thật. |
| 27 | \`  firebaseServiceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT_PATH || "",\` | Đọc đường dẫn file service account Firebase nếu cấu hình bằng file. |
| 28 | \`  thresholds: Object.freeze({\` | Tạo thuộc tính thresholds là object con và đóng băng object này. Nó chứa các ngưỡng cảnh báo cảm biến. |
| 29 | \`    temperatureMax: numberValue(process.env.TEMPERATURE_MAX, 35),\` | Ngưỡng nhiệt độ cao; mặc định 35°C. |
| 30 | \`    temperatureMin: numberValue(process.env.TEMPERATURE_MIN, 10),\` | Ngưỡng nhiệt độ thấp; mặc định 10°C. |
| 31 | \`    soilMoistureMin: numberValue(process.env.SOIL_MOISTURE_MIN, 30)\` | Ngưỡng độ ẩm đất thấp; mặc định 30%. Dòng cuối object con không cần dấu phẩy. |
| 32 | \`  })\` | \`}\` đóng object thresholds; \`)\` đóng lời gọi Object.freeze. |
| 33 | \`});\` | \`}\` đóng object env; \`)\` đóng Object.freeze; \`;\` kết thúc khai báo export. |

## Ví dụ thực tế

Nếu .env có \`PORT=4000\`, \`nodeEnv\` là development và \`port\` thành số 4000. Nếu không có PORT, Backend dùng 3000. Nếu \`ALLOW_HTTP_INGEST\` không được đặt trong production, HTTP ingest tự tắt theo nhánh mặc định.

| 34 | *(dòng trống cuối file)* | Dòng trống cuối file: không thực thi lệnh; chỉ kết thúc file. |

**Đã giải thích 34 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**