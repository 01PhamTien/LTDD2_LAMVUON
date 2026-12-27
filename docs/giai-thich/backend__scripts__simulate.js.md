- File nguồn: `backend/scripts/simulate.js`
- SHA nguồn: `5561f4e6432fca627418df1484aeefb1417a8fc6`
- Số dòng nguồn: 177

# Giải thích từng dòng: backend/scripts/simulate.js

File này chạy thiết bị giả lập bằng Node.js. Nó tạo số đo cảm biến giả, nhận lệnh qua MQTT, cập nhật trạng thái giả và gửi status phản hồi. Không điều khiển GPIO thật.

| Dòng | Code gốc | Giải thích dễ hiểu |
|---:|---|---|
| 1 | `import "dotenv/config";` | Import/nạp module để dùng thư viện hoặc hàm được định nghĩa ở file khác. |
| 2 | `import mqtt from "mqtt";` | Import/nạp module để dùng thư viện hoặc hàm được định nghĩa ở file khác. |
| 3 | `import { env } from "../src/config/env.js";` | Import/nạp module để dùng thư viện hoặc hàm được định nghĩa ở file khác. |
| 4 | `import { applyDeviceCommand, createDeviceStatus } from "../src/services/simulator-device.js";` | Import/nạp module để dùng thư viện hoặc hàm được định nghĩa ở file khác. |
| 5 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 6 | `const farmId = process.env.SIMULATOR_FARM_ID \\|\\| env.defaultFarmId;` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 7 | `const deviceId = process.env.SIMULATOR_DEVICE_ID \\|\\| env.defaultDeviceId;` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 8 | `const requestedScenario = process.argv[2] \\|\\| "auto";` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 9 | `const interval = env.simulatorIntervalMs;` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 10 | `const controlTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/control";` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 11 | `const statusTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/status";` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 12 | `const telemetryTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/telemetry";` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 13 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 14 | `const deviceState = { pumpOn: false, fanOn: false };` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 15 | `let tick = 0;` | Khai báo biến có thể gán lại bằng let; dùng cho trạng thái thay đổi trong quá trình chạy. |
| 16 | `let connected = false;` | Khai báo biến có thể gán lại bằng let; dùng cho trạng thái thay đổi trong quá trình chạy. |
| 17 | `let stopping = false;` | Khai báo biến có thể gán lại bằng let; dùng cho trạng thái thay đổi trong quá trình chạy. |
| 18 | `let mqttWaitLogged = false;` | Khai báo biến có thể gán lại bằng let; dùng cho trạng thái thay đổi trong quá trình chạy. |
| 19 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 20 | `const mqttClient = env.mqttUrl ? mqtt.connect(env.mqttUrl, {` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 21 | `  username: env.mqttUsername \\|\\| undefined,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 22 | `  password: env.mqttPassword \\|\\| undefined,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 23 | `  reconnectPeriod: 5000,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 24 | `  connectTimeout: 10000,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 25 | `  will: {` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 26 | `    topic: statusTopic,` | Liên quan đến gói status: thông báo online/offline và trạng thái bơm/quạt. |
| 27 | `    payload: JSON.stringify(createDeviceStatus({` | Chuyển object JavaScript thành chuỗi JSON để truyền qua mạng. |
| 28 | `      farmId, deviceId, state: deviceState, online: false` | Đọc hoặc cập nhật trạng thái thiết bị giả lập (bơm/quạt); đây chỉ là trạng thái trong Node.js, không phải GPIO thật. |
| 29 | `    })),` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 30 | `    qos: 1,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 31 | `    retain: true` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 32 | `  }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 33 | `}) : null;` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 34 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 35 | `function publishStatus() {` | Khai báo hàm có tên; phần trong ngoặc là tham số, thân hàm nằm giữa { và }. Hàm chỉ chạy khi được gọi. |
| 36 | `  if (!mqttClient?.connected) return;` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 37 | `  const status = createDeviceStatus({` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 38 | `    farmId, deviceId, source: "simulator", state: deviceState, online: true` | Đọc hoặc cập nhật trạng thái thiết bị giả lập (bơm/quạt); đây chỉ là trạng thái trong Node.js, không phải GPIO thật. |
| 39 | `  });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 40 | `  mqttClient.publish(statusTopic, JSON.stringify(status), { qos: 1, retain: true }, (error) => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 41 | `    if (error) console.error("[Simulator] Khong gui duoc status:", error.message);` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 42 | `    else console.log("[Simulator] STATUS pump=" + deviceState.pumpOn + " fan=" + deviceState.fanOn);` | Nhánh else/else if chạy khi điều kiện ở nhánh trước không thỏa. |
| 43 | `  });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 44 | `}` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 45 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 46 | `if (mqttClient) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 47 | `  mqttClient.on("connect", () => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 48 | `    connected = true;` | Gán giá trị boolean true/false cho cờ trạng thái. |
| 49 | `    mqttWaitLogged = false;` | Gán giá trị boolean true/false cho cờ trạng thái. |
| 50 | `    console.log("[Simulator] Da ket noi MQTT.");` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 51 | `    mqttClient.subscribe(controlTopic, { qos: 1 }, (error) => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 52 | `      if (error) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 53 | `        console.error("[Simulator] Khong subscribe duoc control:", error.message);` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 54 | `        return;` | return kết thúc hàm hiện tại; nếu có biểu thức phía sau thì trả kết quả đó cho nơi gọi. |
| 55 | `      }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 56 | `      console.log("[Simulator] Dang lang nghe lenh: " + controlTopic);` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 57 | `      publishStatus();` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 58 | `    });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 59 | `  });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 60 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 61 | `  mqttClient.on("close", () => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 62 | `    connected = false;` | Gán giá trị boolean true/false cho cờ trạng thái. |
| 63 | `    console.log("[Simulator] MQTT da ngat ket noi.");` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 64 | `  });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 65 | `  mqttClient.on("reconnect", () => console.log("[Simulator] Dang ket noi lai MQTT..."));` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 66 | `  mqttClient.on("error", (error) => console.error("[Simulator] MQTT:", error.message));` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 67 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 68 | `  mqttClient.on("message", (topic, buffer) => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 69 | `    if (topic !== controlTopic) return;` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 70 | `    try {` | Mở khối try để bắt lỗi có thể xảy ra trong thao tác mạng, parse dữ liệu hoặc callback. |
| 71 | `      const command = JSON.parse(buffer.toString());` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 72 | `      const nextState = applyDeviceCommand(deviceState, command, { farmId, deviceId });` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 73 | `      if (!nextState) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 74 | `        console.warn("[Simulator] Bo qua lenh control khong hop le hoac khong dung thiet bi.");` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 75 | `        return;` | return kết thúc hàm hiện tại; nếu có biểu thức phía sau thì trả kết quả đó cho nơi gọi. |
| 76 | `      }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 77 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 78 | `      deviceState.pumpOn = nextState.pumpOn;` | Đọc hoặc cập nhật trạng thái thiết bị giả lập (bơm/quạt); đây chỉ là trạng thái trong Node.js, không phải GPIO thật. |
| 79 | `      deviceState.fanOn = nextState.fanOn;` | Đọc hoặc cập nhật trạng thái thiết bị giả lập (bơm/quạt); đây chỉ là trạng thái trong Node.js, không phải GPIO thật. |
| 80 | `      console.log("[Simulator] Da thuc thi lenh " + (command.commandId \\|\\| "khong-co-id"));` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 81 | `      publishStatus();` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 82 | `    } catch (error) {` | Khối catch nhận đối tượng lỗi nếu phần try thất bại; error.message là nội dung lỗi. |
| 83 | `      console.error("[Simulator] Khong doc duoc lenh control:", error.message);` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 84 | `    }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 85 | `  });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 86 | `}` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 87 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 88 | `const scenarios = ["normal", "high-temperature", "dry-soil", "fire", "intrusion"];` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 89 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 90 | `function buildTelemetry() {` | Khai báo hàm có tên; phần trong ngoặc là tham số, thân hàm nằm giữa { và }. Hàm chỉ chạy khi được gọi. |
| 91 | `  const scenario = requestedScenario === "auto"` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 92 | `    ? scenarios[Math.floor(tick / 10) % scenarios.length]` | Chọn hoặc kiểm tra kịch bản mô phỏng như bình thường, nhiệt độ cao, đất khô, lửa hoặc chuyển động. |
| 93 | `    : requestedScenario;` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 94 | `  const data = {` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 95 | `    schemaVersion: 1,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 96 | `    farmId,` | Gắn định danh nông trại/thiết bị để message được định tuyến và phân biệt đúng thiết bị. |
| 97 | `    deviceId,` | Gắn định danh nông trại/thiết bị để message được định tuyến và phân biệt đúng thiết bị. |
| 98 | `    source: "simulator",` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 99 | `    temperature: Number((27 + Math.sin(tick / 4) * 2).toFixed(1)),` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 100 | `    humidity: Math.round(62 + Math.cos(tick / 5) * 5),` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 101 | `    soilMoisture: Number((48 + Math.sin(tick / 7) * 8).toFixed(1)),` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 102 | `    flameDetected: false,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 103 | `    motionDetected: false,` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 104 | `    pumpOn: deviceState.pumpOn,` | Đọc hoặc cập nhật trạng thái thiết bị giả lập (bơm/quạt); đây chỉ là trạng thái trong Node.js, không phải GPIO thật. |
| 105 | `    fanOn: deviceState.fanOn,` | Đọc hoặc cập nhật trạng thái thiết bị giả lập (bơm/quạt); đây chỉ là trạng thái trong Node.js, không phải GPIO thật. |
| 106 | `    recordedAt: new Date().toISOString()` | Tạo đối tượng ngày giờ hiện tại hoặc từ giá trị thời gian được truyền vào. |
| 107 | `  };` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 108 | `  if (scenario === "high-temperature") data.temperature = 39;` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 109 | `  if (scenario === "dry-soil") data.soilMoisture = 12;` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 110 | `  if (scenario === "fire") data.flameDetected = true;` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 111 | `  if (scenario === "intrusion") data.motionDetected = true;` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 112 | `  if (!scenarios.includes(scenario)) throw new Error("Kich ban khong hop le: " + scenario);` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 113 | `  return { ...data, scenario };` | return kết thúc hàm hiện tại; nếu có biểu thức phía sau thì trả kết quả đó cho nơi gọi. |
| 114 | `}` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 115 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 116 | `async function sendTelemetry(data) {` | Khai báo hàm có tên; phần trong ngoặc là tham số, thân hàm nằm giữa { và }. Hàm chỉ chạy khi được gọi. |
| 117 | `  if (mqttClient) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 118 | `    if (!connected) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 119 | `      if (!mqttWaitLogged) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 120 | `        console.warn("[Simulator] MQTT da duoc cau hinh nhung chua ket noi; tam thoi khong gui telemetry.");` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 121 | `        mqttWaitLogged = true;` | Gán giá trị boolean true/false cho cờ trạng thái. |
| 122 | `      }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 123 | `      return;` | return kết thúc hàm hiện tại; nếu có biểu thức phía sau thì trả kết quả đó cho nơi gọi. |
| 124 | `    }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 125 | `    mqttClient.publish(telemetryTopic, JSON.stringify(data), { qos: 1 }, (error) => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 126 | `      if (error) console.error("[Simulator] Gui telemetry MQTT that bai:", error.message);` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 127 | `    });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 128 | `    console.log("[Simulator] MQTT " + data.scenario + " \\| " + data.temperature + "C \\| dat " + data.soilMoisture + "% \\| pump=" + data.pumpOn + " fan=" + data.fanOn);` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 129 | `    return;` | return kết thúc hàm hiện tại; nếu có biểu thức phía sau thì trả kết quả đó cho nơi gọi. |
| 130 | `  }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 131 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 132 | `  const response = await fetch(env.simulatorApiUrl, {` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 133 | `    method: "POST",` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 134 | `    headers: { "Content-Type": "application/json" },` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 135 | `    body: JSON.stringify(data)` | Chuyển object JavaScript thành chuỗi JSON để truyền qua mạng. |
| 136 | `  });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 137 | `  if (!response.ok) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 138 | `    console.error("[Simulator] API loi " + response.status + ": " + await response.text());` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 139 | `    return;` | return kết thúc hàm hiện tại; nếu có biểu thức phía sau thì trả kết quả đó cho nơi gọi. |
| 140 | `  }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 141 | `  console.log("[Simulator] HTTP " + data.scenario + " \\| " + data.temperature + "C \\| dat " + data.soilMoisture + "%");` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 142 | `}` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 143 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 144 | `console.log("[Simulator] Bat dau. Kich ban: " + requestedScenario + ". Chu ky: " + interval + "ms.");` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 145 | `console.log(mqttClient` | Ghi log ra terminal để theo dõi hoạt động hoặc lỗi khi chạy simulator. |
| 146 | `  ? "[Simulator] Che do MQTT: publish telemetry va subscribe control/status."` | Liên quan đến gói telemetry: dữ liệu cảm biến được gửi tới Backend. |
| 147 | `  : "[Simulator] Che do HTTP: chua cau hinh MQTT_URL, lenh duoc mo phong boi Backend.");` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 148 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 149 | `await sendTelemetry(buildTelemetry());` | await chờ Promise hoàn tất trước khi chạy tiếp trong hàm async. |
| 150 | `const timer = setInterval(() => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 151 | `  tick += 1;` | Khởi tạo hoặc cập nhật biến đếm/trạng thái bằng số. |
| 152 | `  sendTelemetry(buildTelemetry()).catch((error) => console.error("[Simulator]", error.message));` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 153 | `}, interval);` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 154 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 155 | `async function shutdown() {` | Khai báo hàm có tên; phần trong ngoặc là tham số, thân hàm nằm giữa { và }. Hàm chỉ chạy khi được gọi. |
| 156 | `  if (stopping) return;` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 157 | `  stopping = true;` | Gán giá trị boolean true/false cho cờ trạng thái. |
| 158 | `  clearInterval(timer);` | Hủy bộ hẹn giờ lặp đã tạo để không tiếp tục chạy callback. |
| 159 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 160 | `  if (mqttClient?.connected) {` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 161 | `    const offlineStatus = createDeviceStatus({` | Khai báo hằng bằng const; giá trị không thể gán lại. Phần bên phải dấu = là giá trị khởi tạo. |
| 162 | `      farmId, deviceId, state: deviceState, online: false` | Đọc hoặc cập nhật trạng thái thiết bị giả lập (bơm/quạt); đây chỉ là trạng thái trong Node.js, không phải GPIO thật. |
| 163 | `    });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 164 | `    mqttClient.publish(statusTopic, JSON.stringify(offlineStatus), { qos: 1, retain: true }, () => {` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 165 | `      mqttClient.end(false, {}, () => process.exit(0));` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 166 | `    });` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 167 | `    setTimeout(() => process.exit(0), 1500).unref();` | Biểu thức/hàm mũi tên (arrow function). Nó được truyền làm callback hoặc gán vào biến để chạy khi sự kiện xảy ra. |
| 168 | `    return;` | return kết thúc hàm hiện tại; nếu có biểu thức phía sau thì trả kết quả đó cho nơi gọi. |
| 169 | `  }` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 170 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 171 | `  if (mqttClient) mqttClient.end();` | Câu lệnh điều kiện: chỉ chạy khối bên trong khi biểu thức trong ngoặc tròn đúng (true). |
| 172 | `  process.exit(0);` | Dòng này là một phần của luồng simulator; xem tên biến/phương thức và các dòng liền kề để hiểu dữ liệu được cấu hình, biến đổi hoặc chuyển tiếp. |
| 173 | `}` | Dấu cú pháp mở/đóng khối hoặc lời gọi hàm; xác định phạm vi lệnh được thực thi. |
| 174 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |
| 175 | `process.on("SIGINT", shutdown);` | Đăng ký listener để khi tiến trình nhận tín hiệu hệ điều hành thì gọi hàm xử lý tương ứng. |
| 176 | `process.on("SIGTERM", shutdown);` | Đăng ký listener để khi tiến trình nhận tín hiệu hệ điều hành thì gọi hàm xử lý tương ứng. |
| 177 | *(dòng trống)* | Dòng trống dùng để phân tách các khối logic, không thực thi lệnh. |

## Luồng hoạt động
1. Đọc cấu hình farm/device và kịch bản.
2. Kết nối MQTT nếu có URL; nếu không thì gửi HTTP tới Backend.
3. Định kỳ tạo telemetry giả.
4. Nhận lệnh control, cập nhật trạng thái bơm/quạt giả lập và gửi status.
5. Khi dừng, gửi offline và đóng kết nối.

**Đã lập mục giải thích cho đủ 177 dòng vật lý theo đúng phiên bản nguồn.**