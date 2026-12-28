- File nguồn: `backend/scripts/simulate.js`
- SHA nguồn: `5561f4e6432fca627418df1484aeefb1417a8fc6`
- Số dòng nguồn: 177

# Giải thích từng dòng: backend/scripts/simulate.js

Simulator tạo thiết bị giả bằng Node.js. Nó tạo telemetry, nhận lệnh control qua MQTT, cập nhật trạng thái giả và gửi status. Nó không điều khiển GPIO thật.

| Dòng | Code gốc | Giải thích dễ hiểu |
|---:|---|---|
| 1 | `import "dotenv/config";` | Import module. Module này cung cấp thư viện/hàm được sử dụng trong simulator; tên trong ngoặc nhọn là named export, còn tên không có ngoặc nhọn là default export. |
| 2 | `import mqtt from "mqtt";` | Import module. Module này cung cấp thư viện/hàm được sử dụng trong simulator; tên trong ngoặc nhọn là named export, còn tên không có ngoặc nhọn là default export. |
| 3 | `import { env } from "../src/config/env.js";` | Import module. Module này cung cấp thư viện/hàm được sử dụng trong simulator; tên trong ngoặc nhọn là named export, còn tên không có ngoặc nhọn là default export. |
| 4 | `import { applyDeviceCommand, createDeviceStatus } from "../src/services/simulator-device.js";` | Import module. Module này cung cấp thư viện/hàm được sử dụng trong simulator; tên trong ngoặc nhọn là named export, còn tên không có ngoặc nhọn là default export. |
| 5 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 6 | `const farmId = process.env.SIMULATOR_FARM_ID \|\| env.defaultFarmId;` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 7 | `const deviceId = process.env.SIMULATOR_DEVICE_ID \|\| env.defaultDeviceId;` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 8 | `const requestedScenario = process.argv[2] \|\| "auto";` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 9 | `const interval = env.simulatorIntervalMs;` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 10 | `const controlTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/control";` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 11 | `const statusTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/status";` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 12 | `const telemetryTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/telemetry";` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 13 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 14 | `const deviceState = { pumpOn: false, fanOn: false };` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 15 | `let tick = 0;` | Khai báo biến có thể thay đổi trong lúc chạy, dùng cho trạng thái kết nối, bộ đếm, cờ hoặc trạng thái thiết bị giả lập. |
| 16 | `let connected = false;` | Khai báo biến có thể thay đổi trong lúc chạy, dùng cho trạng thái kết nối, bộ đếm, cờ hoặc trạng thái thiết bị giả lập. |
| 17 | `let stopping = false;` | Khai báo biến có thể thay đổi trong lúc chạy, dùng cho trạng thái kết nối, bộ đếm, cờ hoặc trạng thái thiết bị giả lập. |
| 18 | `let mqttWaitLogged = false;` | Khai báo biến có thể thay đổi trong lúc chạy, dùng cho trạng thái kết nối, bộ đếm, cờ hoặc trạng thái thiết bị giả lập. |
| 19 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 20 | `const mqttClient = env.mqttUrl ? mqtt.connect(env.mqttUrl, {` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 21 | `username: env.mqttUsername \|\| undefined,` | Thuộc tính cấu hình username MQTT. Nếu biến môi trường rỗng thì dùng undefined, nghĩa là không truyền thông tin đăng nhập này. |
| 22 | `password: env.mqttPassword \|\| undefined,` | Thuộc tính cấu hình mật khẩu MQTT; giá trị được đọc từ biến môi trường, không ghi mật khẩu thật trong code. |
| 23 | `reconnectPeriod: 5000,` | Khoảng thời gian thư viện MQTT chờ trước khi tự thử kết nối lại, đơn vị mili giây; 5000 là 5 giây. |
| 24 | `connectTimeout: 10000,` | Thời gian tối đa chờ một lần kết nối broker, tính bằng mili giây; 10000 là 10 giây. |
| 25 | `will: {` | Bắt đầu cấu hình Last Will and Testament: thông điệp broker tự gửi nếu client mất kết nối bất thường. |
| 26 | `topic: statusTopic,` | Chỉ định topic MQTT mà broker dùng để publish Last Will, ở đây là topic status của simulator. |
| 27 | `payload: JSON.stringify(createDeviceStatus({` | Nội dung Last Will; JSON.stringify chuyển object status offline thành chuỗi JSON. |
| 28 | `farmId, deviceId, state: deviceState, online: false` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: topic: statusTopic,. |
| 29 | `})),` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 30 | `qos: 1,` | QoS 1 yêu cầu broker giao thông điệp ít nhất một lần; phía nhận nên xử lý được trường hợp message lặp. |
| 31 | `retain: true` | Retain quyết định broker có lưu message mới nhất trên topic để client subscribe sau này nhận được ngay hay không. |
| 32 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 33 | `}) : null;` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 34 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 35 | `function publishStatus() {` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `}) : null;` và bước sau `function publishStatus() {`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 36 | `if (!mqttClient?.connected) return;` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 37 | `const status = createDeviceStatus({` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 38 | `farmId, deviceId, source: "simulator", state: deviceState, online: true` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: if (!mqttClient?.connected) return;. |
| 39 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 40 | `mqttClient.publish(statusTopic, JSON.stringify(status), { qos: 1, retain: true }, (error) => {` | QoS 1 yêu cầu broker giao thông điệp ít nhất một lần; phía nhận nên xử lý được trường hợp message lặp. |
| 41 | `if (error) console.error("[Simulator] Khong gui duoc status:", error.message);` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 42 | `else console.log("[Simulator] STATUS pump=" + deviceState.pumpOn + " fan=" + deviceState.fanOn);` | Đọc hoặc cập nhật trạng thái máy bơm trong object giả lập deviceState; không điều khiển chân GPIO vật lý. |
| 43 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 44 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 45 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 46 | `if (mqttClient) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 47 | `mqttClient.on("connect", () => {` | Đăng ký event listener của MQTT client. Chuỗi đầu tiên là tên sự kiện; callback phía sau chỉ chạy khi sự kiện xảy ra. |
| 48 | `connected = true;` | Gán giá trị boolean cho cờ trạng thái; true là bật/đúng, false là tắt/sai. |
| 49 | `mqttWaitLogged = false;` | Gán giá trị boolean cho cờ trạng thái; true là bật/đúng, false là tắt/sai. |
| 50 | `console.log("[Simulator] Da ket noi MQTT.");` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 51 | `mqttClient.subscribe(controlTopic, { qos: 1 }, (error) => {` | QoS 1 yêu cầu broker giao thông điệp ít nhất một lần; phía nhận nên xử lý được trường hợp message lặp. |
| 52 | `if (error) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 53 | `console.error("[Simulator] Khong subscribe duoc control:", error.message);` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 54 | `return;` | Kết thúc hàm/callback hiện tại. Nếu có biểu thức sau return thì giá trị đó được trả về cho nơi gọi. |
| 55 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 56 | `console.log("[Simulator] Dang lang nghe lenh: " + controlTopic);` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 57 | `publishStatus();` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `}` và bước sau `publishStatus();`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 58 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 59 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 60 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 61 | `mqttClient.on("close", () => {` | Đăng ký event listener của MQTT client. Chuỗi đầu tiên là tên sự kiện; callback phía sau chỉ chạy khi sự kiện xảy ra. |
| 62 | `connected = false;` | Gán giá trị boolean cho cờ trạng thái; true là bật/đúng, false là tắt/sai. |
| 63 | `console.log("[Simulator] MQTT da ngat ket noi.");` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 64 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 65 | `mqttClient.on("reconnect", () => console.log("[Simulator] Dang ket noi lai MQTT..."));` | Đăng ký event listener của MQTT client. Chuỗi đầu tiên là tên sự kiện; callback phía sau chỉ chạy khi sự kiện xảy ra. |
| 66 | `mqttClient.on("error", (error) => console.error("[Simulator] MQTT:", error.message));` | Đăng ký event listener của MQTT client. Chuỗi đầu tiên là tên sự kiện; callback phía sau chỉ chạy khi sự kiện xảy ra. |
| 67 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 68 | `mqttClient.on("message", (topic, buffer) => {` | Đăng ký event listener của MQTT client. Chuỗi đầu tiên là tên sự kiện; callback phía sau chỉ chạy khi sự kiện xảy ra. |
| 69 | `if (topic !== controlTopic) return;` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 70 | `try {` | Mở vùng try để bắt lỗi khi parse JSON, xử lý command hoặc gửi dữ liệu; lỗi sẽ được chuyển tới catch. |
| 71 | `const command = JSON.parse(buffer.toString());` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 72 | `const nextState = applyDeviceCommand(deviceState, command, { farmId, deviceId });` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 73 | `if (!nextState) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 74 | `console.warn("[Simulator] Bo qua lenh control khong hop le hoac khong dung thiet bi.");` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 75 | `return;` | Kết thúc hàm/callback hiện tại. Nếu có biểu thức sau return thì giá trị đó được trả về cho nơi gọi. |
| 76 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 77 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 78 | `deviceState.pumpOn = nextState.pumpOn;` | Đọc hoặc cập nhật trạng thái máy bơm trong object giả lập deviceState; không điều khiển chân GPIO vật lý. |
| 79 | `deviceState.fanOn = nextState.fanOn;` | Đọc hoặc cập nhật trạng thái quạt trong object giả lập deviceState; không điều khiển relay thật. |
| 80 | `console.log("[Simulator] Da thuc thi lenh " + (command.commandId \|\| "khong-co-id"));` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 81 | `publishStatus();` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `deviceState.fanOn = nextState.fanOn;` và bước sau `publishStatus();`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 82 | `} catch (error) {` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 83 | `console.error("[Simulator] Khong doc duoc lenh control:", error.message);` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 84 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 85 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 86 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 87 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 88 | `const scenarios = ["normal", "high-temperature", "dry-soil", "fire", "intrusion"];` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 89 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 90 | `function buildTelemetry() {` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `const scenarios = ["normal", "high-temperature", "dry-soil", "fire", "intrusion"];` và bước sau `function buildTelemetry() {`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 91 | `const scenario = requestedScenario === "auto"` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 92 | `? scenarios[Math.floor(tick / 10) % scenarios.length]` | Chọn/kiểm tra kịch bản mô phỏng. Kịch bản quyết định số đo hoặc cờ cảm biến mà simulator tạo ra. |
| 93 | `: requestedScenario;` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: const scenario = requestedScenario === "auto". |
| 94 | `const data = {` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 95 | `schemaVersion: 1,` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: : requestedScenario;. |
| 96 | `farmId,` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `const data = {` và bước sau `farmId,`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 97 | `deviceId,` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `schemaVersion: 1,` và bước sau `deviceId,`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 98 | `source: "simulator",` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: farmId,. |
| 99 | `temperature: Number((27 + Math.sin(tick / 4) * 2).toFixed(1)),` | Dùng hàm lượng giác để tạo số đo dao động theo tick, giúp dữ liệu giả lập trông giống cảm biến thay đổi theo thời gian. |
| 100 | `humidity: Math.round(62 + Math.cos(tick / 5) * 5),` | Dùng hàm lượng giác để tạo số đo dao động theo tick, giúp dữ liệu giả lập trông giống cảm biến thay đổi theo thời gian. |
| 101 | `soilMoisture: Number((48 + Math.sin(tick / 7) * 8).toFixed(1)),` | Dùng hàm lượng giác để tạo số đo dao động theo tick, giúp dữ liệu giả lập trông giống cảm biến thay đổi theo thời gian. |
| 102 | `flameDetected: false,` | Cờ boolean cho biết kịch bản có mô phỏng phát hiện lửa hay không. |
| 103 | `motionDetected: false,` | Cờ boolean cho biết kịch bản có mô phỏng phát hiện chuyển động PIR hay không. |
| 104 | `pumpOn: deviceState.pumpOn,` | Đọc hoặc cập nhật trạng thái máy bơm trong object giả lập deviceState; không điều khiển chân GPIO vật lý. |
| 105 | `fanOn: deviceState.fanOn,` | Đọc hoặc cập nhật trạng thái quạt trong object giả lập deviceState; không điều khiển relay thật. |
| 106 | `recordedAt: new Date().toISOString()` | Tạo hoặc định dạng thời điểm để gắn mốc thời gian vào telemetry/status. |
| 107 | `};` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 108 | `if (scenario === "high-temperature") data.temperature = 39;` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 109 | `if (scenario === "dry-soil") data.soilMoisture = 12;` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 110 | `if (scenario === "fire") data.flameDetected = true;` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 111 | `if (scenario === "intrusion") data.motionDetected = true;` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 112 | `if (!scenarios.includes(scenario)) throw new Error("Kich ban khong hop le: " + scenario);` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 113 | `return { ...data, scenario };` | Kết thúc hàm/callback hiện tại. Nếu có biểu thức sau return thì giá trị đó được trả về cho nơi gọi. |
| 114 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 115 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 116 | `async function sendTelemetry(data) {` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `}` và bước sau `async function sendTelemetry(data) {`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 117 | `if (mqttClient) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 118 | `if (!connected) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 119 | `if (!mqttWaitLogged) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 120 | `console.warn("[Simulator] MQTT da duoc cau hinh nhung chua ket noi; tam thoi khong gui telemetry.");` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 121 | `mqttWaitLogged = true;` | Gán giá trị boolean cho cờ trạng thái; true là bật/đúng, false là tắt/sai. |
| 122 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 123 | `return;` | Kết thúc hàm/callback hiện tại. Nếu có biểu thức sau return thì giá trị đó được trả về cho nơi gọi. |
| 124 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 125 | `mqttClient.publish(telemetryTopic, JSON.stringify(data), { qos: 1 }, (error) => {` | QoS 1 yêu cầu broker giao thông điệp ít nhất một lần; phía nhận nên xử lý được trường hợp message lặp. |
| 126 | `if (error) console.error("[Simulator] Gui telemetry MQTT that bai:", error.message);` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 127 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 128 | `console.log("[Simulator] MQTT " + data.scenario + " \| " + data.temperature + "C \| dat " + data.soilMoisture + "% \| pump=" + data.pumpOn + " fan=" + data.fanOn);` | Chọn/kiểm tra kịch bản mô phỏng. Kịch bản quyết định số đo hoặc cờ cảm biến mà simulator tạo ra. |
| 129 | `return;` | Kết thúc hàm/callback hiện tại. Nếu có biểu thức sau return thì giá trị đó được trả về cho nơi gọi. |
| 130 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 131 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 132 | `const response = await fetch(env.simulatorApiUrl, {` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 133 | `method: "POST",` | Tùy chọn method của fetch, xác định HTTP method. POST dùng để gửi dữ liệu lên Backend. |
| 134 | `headers: { "Content-Type": "application/json" },` | HTTP headers mô tả định dạng nội dung request; Content-Type application/json báo body là JSON. |
| 135 | `body: JSON.stringify(data)` | JSON.stringify chuyển object JavaScript thành chuỗi JSON để gửi qua MQTT hoặc HTTP. |
| 136 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 137 | `if (!response.ok) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 138 | `console.error("[Simulator] API loi " + response.status + ": " + await response.text());` | await chờ Promise hoàn tất trong hàm async; Node.js vẫn có thể xử lý các sự kiện khác trong lúc chờ. |
| 139 | `return;` | Kết thúc hàm/callback hiện tại. Nếu có biểu thức sau return thì giá trị đó được trả về cho nơi gọi. |
| 140 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 141 | `console.log("[Simulator] HTTP " + data.scenario + " \| " + data.temperature + "C \| dat " + data.soilMoisture + "%");` | Chọn/kiểm tra kịch bản mô phỏng. Kịch bản quyết định số đo hoặc cờ cảm biến mà simulator tạo ra. |
| 142 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 143 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 144 | `console.log("[Simulator] Bat dau. Kich ban: " + requestedScenario + ". Chu ky: " + interval + "ms.");` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 145 | `console.log(mqttClient` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 146 | `? "[Simulator] Che do MQTT: publish telemetry va subscribe control/status."` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: console.log("[Simulator] Bat dau. Kich ban: " + requestedScenario + ". Chu ky: " + interval + "ms.");. |
| 147 | `: "[Simulator] Che do HTTP: chua cau hinh MQTT_URL, lenh duoc mo phong boi Backend.");` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: console.log(mqttClient. |
| 148 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 149 | `await sendTelemetry(buildTelemetry());` | await chờ Promise hoàn tất trong hàm async; Node.js vẫn có thể xử lý các sự kiện khác trong lúc chờ. |
| 150 | `const timer = setInterval(() => {` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 151 | `tick += 1;` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `await sendTelemetry(buildTelemetry());` và bước sau `tick += 1;`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 152 | `sendTelemetry(buildTelemetry()).catch((error) => console.error("[Simulator]", error.message));` | Ghi log ra terminal để người chạy biết trạng thái kết nối, kịch bản, dữ liệu gửi đi hoặc lỗi. |
| 153 | `}, interval);` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 154 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 155 | `async function shutdown() {` | Câu lệnh thuộc luồng simulator. Nó liên kết với bước trước `}, interval);` và bước sau `async function shutdown() {`; xem tên biến/phương thức để nhận diện dữ liệu đang được truyền hoặc thay đổi. |
| 156 | `if (stopping) return;` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 157 | `stopping = true;` | Gán giá trị boolean cho cờ trạng thái; true là bật/đúng, false là tắt/sai. |
| 158 | `clearInterval(timer);` | Hủy timer interval để simulator không tiếp tục gửi dữ liệu sau khi bắt đầu shutdown. |
| 159 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 160 | `if (mqttClient?.connected) {` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 161 | `const offlineStatus = createDeviceStatus({` | Khai báo hằng. Tên bên trái dấu = là biến; biểu thức bên phải đọc cấu hình hoặc tạo giá trị ban đầu. const không cho gán lại biến. |
| 162 | `farmId, deviceId, state: deviceState, online: false` | Thuộc tính cấu hình/dữ liệu trong object. Key nằm trước dấu hai chấm; value nằm sau. Ngữ cảnh trước: if (mqttClient?.connected) {. |
| 163 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 164 | `mqttClient.publish(statusTopic, JSON.stringify(offlineStatus), { qos: 1, retain: true }, () => {` | QoS 1 yêu cầu broker giao thông điệp ít nhất một lần; phía nhận nên xử lý được trường hợp message lặp. |
| 165 | `mqttClient.end(false, {}, () => process.exit(0));` | Kết thúc tiến trình Node.js. Mã 0 biểu thị kết thúc bình thường; mã khác 0 thường biểu thị lỗi. |
| 166 | `});` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 167 | `setTimeout(() => process.exit(0), 1500).unref();` | Tạo timer một lần làm phương án dự phòng nếu thao tác đóng MQTT không hoàn tất đúng hạn. |
| 168 | `return;` | Kết thúc hàm/callback hiện tại. Nếu có biểu thức sau return thì giá trị đó được trả về cho nơi gọi. |
| 169 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 170 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 171 | `if (mqttClient) mqttClient.end();` | Câu lệnh điều kiện. JavaScript đánh giá biểu thức trong ngoặc; chỉ chạy khối tiếp theo nếu kết quả truthy/true. |
| 172 | `process.exit(0);` | Kết thúc tiến trình Node.js. Mã 0 biểu thị kết thúc bình thường; mã khác 0 thường biểu thị lỗi. |
| 173 | `}` | Dấu } đóng object, callback, hàm hoặc khối điều kiện được mở ở phía trên. |
| 174 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |
| 175 | `process.on("SIGINT", shutdown);` | Đăng ký listener cho tín hiệu hệ điều hành. Khi nhận SIGINT/SIGTERM, callback gọi shutdown để dừng timer và đóng kết nối. |
| 176 | `process.on("SIGTERM", shutdown);` | Đăng ký listener cho tín hiệu hệ điều hành. Khi nhận SIGINT/SIGTERM, callback gọi shutdown để dừng timer và đóng kết nối. |
| 177 | *(dòng trống)* | Dòng trống để phân cách các khối cấu hình/logic; không chạy lệnh. |

## Luồng chạy
1. Đọc cấu hình và kịch bản từ biến môi trường/tham số dòng lệnh.
2. Kết nối MQTT nếu có URL; nếu không, gửi HTTP.
3. Tạo và gửi telemetry định kỳ.
4. Nhận lệnh control, cập nhật state giả và phản hồi status.
5. Khi dừng, gửi offline và đóng client/timer.

**Đã đối chiếu đủ 177 dòng vật lý của phiên bản nguồn.**