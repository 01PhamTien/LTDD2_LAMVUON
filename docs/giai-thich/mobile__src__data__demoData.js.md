- File nguồn: `mobile/src/data/demoData.js`
- SHA nguồn: `66778d4ad256a7db4c901c160d788e3a78b9f6ae`
- Số dòng nguồn: 54

# Giải thích từng dòng: mobile/src/data/demoData.js

File này tạo dữ liệu giả để giao diện vẫn có thứ hiển thị khi Backend chưa kết nối. Dữ liệu demo không phải số đo thật từ cảm biến.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`const now = Date.now();\` | Lấy thời gian hiện tại dạng mili giây kể từ 1970 và lưu vào hằng now. |
| 2 | *(trống)* | Tách thời gian gốc khỏi mảng số đo demo. |
| 3 | \`export const demoReadings = Array.from({ length: 12 }, (_item, index) => ({\` | Tạo mảng 12 phần tử bằng Array.from. Callback chạy mỗi phần tử; index là số thứ tự 0–11; _item không dùng. Mỗi lượt trả một object. |
| 4 | \`  _id: "demo-reading-" + index,\` | Tạo ID riêng cho từng số đo bằng cách nối chữ với index. |
| 5 | \`  farmId: "farm_01",\` | Gắn số đo vào farm demo. |
| 6 | \`  deviceId: "device_01",\` | Gắn số đo vào thiết bị demo. |
| 7 | \`  source: "demo",\` | Đánh dấu nguồn là demo, không phải ESP32 thật. |
| 8 | \`  temperature: Number((27 + Math.sin(index / 2) * 2).toFixed(1)),\` | Tạo nhiệt độ dao động quanh 27°C bằng hàm sin; toFixed(1) làm tròn một chữ số thập phân; Number đổi chuỗi sau toFixed về số. |
| 9 | \`  humidity: Math.round(62 + Math.cos(index / 3) * 5),\` | Tạo độ ẩm không khí dao động quanh 62%, dùng cos và làm tròn số nguyên. |
| 10 | \`  soilMoisture: Math.round(48 + Math.sin(index / 2.5) * 8),\` | Tạo độ ẩm đất giả dao động quanh 48%. |
| 11 | \`  flameDetected: false,\` | Demo không phát hiện lửa. |
| 12 | \`  motionDetected: false,\` | Demo không phát hiện chuyển động. |
| 13 | \`  pumpOn: false,\` | Máy bơm demo tắt. |
| 14 | \`  fanOn: false,\` | Quạt demo tắt. |
| 15 | \`  recordedAt: new Date(now - (11 - index) * 5 * 60000).toISOString()\` | Tạo các thời điểm cách nhau 5 phút, từ cũ đến mới; 60000 là số mili giây trong một phút; đổi thành chuỗi ISO. |
| 16 | \`}));\` | Đóng object, callback, lời gọi Array.from và kết thúc khai báo mảng. |
| 17 | *(trống)* | Tách readings khỏi alerts. |
| 18 | \`export const demoAlerts = [\` | Tạo và export mảng cảnh báo demo. Dấu [ mở mảng. |
| 19 | \`  {\` | Mở object cảnh báo thứ nhất. |
| 20 | \`    _id: "demo-alert-1",\` | ID cảnh báo demo thứ nhất. |
| 21 | \`    type: "soil_dry",\` | Mã loại cảnh báo đất khô. |
| 22 | \`    severity: "warning",\` | Mức cảnh báo warning. |
| 23 | \`    title: "Độ ẩm đất thấp",\` | Tiêu đề hiển thị. |
| 24 | \`    message: "Độ ẩm đất đang ở mức 28%, cần kiểm tra nhu cầu tưới.",\` | Nội dung giải thích cho người dùng. |
| 25 | \`    status: "open",\` | Cảnh báo chưa được xác nhận xử lý. |
| 26 | \`    createdAt: new Date(now - 18 * 60000).toISOString()\` | Tạo thời điểm cảnh báo cách hiện tại 18 phút. |
| 27 | \`  },\` | Đóng object cảnh báo thứ nhất và dấu phẩy cho biết còn phần tử tiếp theo. |
| 28 | \`  {\` | Mở object cảnh báo thứ hai. |
| 29 | \`    _id: "demo-alert-2",\` | ID cảnh báo thứ hai. |
| 30 | \`    type: "temperature_high",\` | Mã cảnh báo nhiệt độ cao. |
| 31 | \`    severity: "warning",\` | Mức cảnh báo warning. |
| 32 | \`    title: "Nhiệt độ tăng",\` | Tiêu đề hiển thị. |
| 33 | \`    message: "Nhiệt độ mô phỏng đang tiến gần ngưỡng cảnh báo.",\` | Nội dung mô tả giả lập. |
| 34 | \`    status: "acknowledged",\` | Cảnh báo đã được xác nhận. |
| 35 | \`    createdAt: new Date(now - 2 * 60 * 60000).toISOString()\` | Tạo thời điểm cách hiện tại 2 giờ. 2 * 60 * 60000 là 2 giờ tính bằng mili giây. |
| 36 | \`  }\` | Đóng object cảnh báo thứ hai. |
| 37 | \`];\` | Đóng mảng demoAlerts. |
| 38 | *(trống)* | Tách cảnh báo khỏi object tổng quan. |
| 39 | \`export const demoOverview = {\` | Tạo object tổng quan farm demo. |
| 40 | \`  farmId: "farm_01",\` | Mã farm demo. |
| 41 | \`  latest: demoReadings[demoReadings.length - 1],\` | Lấy phần tử cuối của mảng readings, tức số đo mới nhất trong dữ liệu giả. |
| 42 | \`  devices: [{\` | Tạo mảng devices có một object thiết bị. |
| 43 | \`    farmId: "farm_01",\` | Thiết bị thuộc farm demo. |
| 44 | \`    deviceId: "device_01",\` | Mã thiết bị demo. |
| 45 | \`    source: "demo",\` | Đánh dấu dữ liệu demo. |
| 46 | \`    online: false,\` | Thiết bị demo hiển thị offline. |
| 47 | \`    pumpOn: false,\` | Bơm demo tắt. |
| 48 | \`    fanOn: false,\` | Quạt demo tắt. |
| 49 | \`    lastSeenAt: new Date(now - 60000).toISOString()\` | Lần cuối nhìn thấy thiết bị giả lập là một phút trước. |
| 50 | \`  }],\` | Đóng object thiết bị và mảng devices. |
| 51 | \`  openAlertCount: 1,\` | Tổng số cảnh báo đang mở trong demo là 1. |
| 52 | \`  recentAlerts: demoAlerts.filter((item) => item.status === "open")\` | Lọc mảng demoAlerts, chỉ giữ cảnh báo có status open. |
| 53 | \`};\` | Đóng object demoOverview. |
| 54 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích 54 dòng theo phiên bản nguồn.**