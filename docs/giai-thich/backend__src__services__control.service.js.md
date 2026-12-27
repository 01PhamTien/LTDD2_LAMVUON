- File nguồn: `backend/src/services/control.service.js`
- SHA nguồn: `72d3fdbc3c21187a43432eb529e460fd19263f8f`
- Số dòng nguồn: 43

# Giải thích từng dòng: backend/src/services/control.service.js

File này nhận yêu cầu bật/tắt máy bơm hoặc quạt. Nếu MQTT đã cấu hình, Backend gửi lệnh qua broker tới ESP32. Nếu chưa cấu hình MQTT, dự án giả lập trạng thái để App có thể được thử nghiệm.

| Dòng | Code gốc | Giải thích dễ hiểu |
|---:|---|---|
| 1 | \`import { randomUUID } from "node:crypto";\` | Lấy hàm randomUUID từ thư viện crypto có sẵn của Node.js. Hàm tạo mã định danh ngẫu nhiên duy nhất, dùng làm commandId để phân biệt từng lệnh. |
| 2 | \`import { env } from "../config/env.js";\` | Lấy cấu hình môi trường. \`../\` nghĩa là đi lên thư mục cha rồi vào config. |
| 3 | \`import { eventBus } from "../lib/event-bus.js";\` | Lấy bộ phát sự kiện nội bộ. Các phần khác có thể lắng nghe sự kiện device-status để cập nhật dữ liệu. |
| 4 | \`import { upsertDevice } from "../repositories/store.js";\` | Lấy hàm lưu/cập nhật thiết bị. Upsert nghĩa là có thì cập nhật, chưa có thì tạo mới. |
| 5 | \`import { publishControl } from "./mqtt.service.js";\` | Lấy hàm gửi lệnh điều khiển qua MQTT. File nằm cùng thư mục services nên dùng \`./\`. |
| 6 | *(dòng trống)* | Tách import khỏi phần định nghĩa hàm. |
| 7 | \`export async function controlDevice({ farmId, deviceId, pumpOn, fanOn }) {\` | Khai báo hàm bất đồng bộ và export có tên. \`async\` cho phép dùng await. Tham số là object và được destructuring thành bốn biến: farmId, deviceId, pumpOn, fanOn. Hàm nhận mã nông trại, mã thiết bị và trạng thái muốn đặt cho bơm/quạt. |
| 8 | \`  if (typeof pumpOn !== "boolean" && typeof fanOn !== "boolean") {\` | Kiểm tra dữ liệu đầu vào. \`typeof\` lấy kiểu dữ liệu. Nếu pumpOn không phải boolean VÀ fanOn cũng không phải boolean thì request không có lệnh hợp lệ. \`&&\` nghĩa là cả hai điều kiện đều đúng. |
| 9 | \`    const error = new Error("Can gui pumpOn hoac fanOn dang boolean.");\` | Tạo đối tượng lỗi Error với thông báo dễ hiểu, lưu vào hằng error. \`new\` tạo một instance mới từ lớp Error. |
| 10 | \`    error.status = 400;\` | Gắn thêm thuộc tính status vào đối tượng lỗi. 400 là HTTP Bad Request: dữ liệu client gửi không hợp lệ. |
| 11 | \`    throw error;\` | Ném lỗi ra khỏi hàm. Luồng bình thường dừng tại đây và tầng xử lý lỗi Express sẽ nhận lỗi. |
| 12 | \`  }\` | Đóng khối if bắt đầu ở dòng 8. |
| 13 | *(dòng trống)* | Tách kiểm tra dữ liệu khỏi bước tạo lệnh. |
| 14 | \`  const command = {\` | Tạo object command để chứa lệnh gửi xuống thiết bị. \`{\` mở object. |
| 15 | \`    schemaVersion: 1,\` | Phiên bản cấu trúc lệnh là 1, giúp các bên biết cách đọc dữ liệu. |
| 16 | \`    commandId: randomUUID(),\` | Gọi randomUUID tạo mã duy nhất cho lệnh hiện tại. |
| 17 | \`    farmId,\` | Cú pháp viết tắt thuộc tính, tương đương \`farmId: farmId\`. Gắn mã nông trại vào lệnh. |
| 18 | \`    deviceId,\` | Tương đương \`deviceId: deviceId\`. Lệnh dành cho thiết bị nào. |
| 19 | \`    issuedAt: new Date().toISOString()\` | Tạo ngày giờ hiện tại rồi đổi thành chuỗi ISO-8601. \`new Date()\` tạo đối tượng thời gian; \`.toISOString()\` trả chuỗi như 2026-12-28T...Z. |
| 20 | \`  };\` | Đóng object command và kết thúc khai báo hằng. |
| 21 | \`  if (typeof pumpOn === "boolean") command.pumpOn = pumpOn;\` | Nếu pumpOn thực sự là boolean thì thêm thuộc tính pumpOn vào command. Nếu client không gửi pumpOn thì không thêm, để không vô tình thay đổi trạng thái bơm. |
| 22 | \`  if (typeof fanOn === "boolean") command.fanOn = fanOn;\` | Tương tự dòng 21 nhưng dành cho quạt. |
| 23 | *(dòng trống)* | Tách phần dựng lệnh khỏi bước gửi lệnh. |
| 24 | \`  const published = await publishControl(farmId, deviceId, command);\` | Gọi hàm gửi MQTT và chờ kết quả Promise. \`published\` nhận true nếu publish thành công, false nếu không gửi được. |
| 25 | \`  if (env.mqttUrl && !published) {\` | Nếu đã cấu hình MQTT URL nhưng gửi thất bại thì vào khối lỗi. \`&&\` là AND; \`!\` đảo true/false. |
| 26 | \`    const error = new Error("MQTT Broker chua ket noi; khong the gui lenh xuong ESP32.");\` | Tạo lỗi báo broker MQTT chưa kết nối nên không thể gửi lệnh đến ESP32. |
| 27 | \`    error.status = 503;\` | Đặt mã HTTP 503 Service Unavailable: dịch vụ phụ thuộc hiện không sẵn sàng. |
| 28 | \`    throw error;\` | Ném lỗi lên tầng API; không giả vờ lệnh đã được gửi thành công. |
| 29 | \`  }\` | Đóng khối if kiểm tra publish. |
| 30 | *(dòng trống)* | Tách nhánh MQTT thật khỏi nhánh mô phỏng. |
| 31 | \`  if (!env.mqttUrl) {\` | Nếu không cấu hình MQTT URL thì chạy chế độ mô phỏng. Dấu \`!\` nghĩa là phủ định: không có URL. |
| 32 | \`    const device = await upsertDevice({\` | Gọi hàm upsertDevice, chờ lưu/cập nhật thiết bị. Object bắt đầu được truyền làm đối số. |
| 33 | \`      farmId, deviceId, source: "simulator", online: true,\` | Truyền mã farm, device; đánh dấu nguồn là simulator và trạng thái online. Viết farmId/deviceId rút gọn là cú pháp property shorthand. |
| 34 | \`      ...(typeof pumpOn === "boolean" ? { pumpOn } : {}),\` | Nếu pumpOn là boolean thì spread object có pumpOn vào dữ liệu lưu; nếu không thì spread object rỗng. Nhờ vậy không ghi đè trạng thái bơm khi lệnh chỉ điều khiển quạt. |
| 35 | \`      ...(typeof fanOn === "boolean" ? { fanOn } : {}),\` | Cùng cách làm với fanOn: chỉ cập nhật quạt khi client thực sự gửi boolean. |
| 36 | \`      lastSeenAt: new Date()\` | Lưu thời điểm hiện tại làm lần cuối thiết bị được xem là hoạt động. |
| 37 | \`    });\` | Đóng object đối số, đóng lời gọi upsertDevice và kết thúc câu lệnh. |
| 38 | \`    eventBus.emit("device-status", device);\` | Phát sự kiện nội bộ tên device-status, mang theo dữ liệu device. Các phần khác có thể nghe sự kiện để cập nhật giao diện/dữ liệu. |
| 39 | \`    return { accepted: true, simulated: true, command, device };\` | Trả object kết quả. accepted=true nghĩa là đã nhận lệnh; simulated=true nói rõ đây chỉ là mô phỏng, chưa gửi đến ESP32 thật; command và device là dữ liệu liên quan. |
| 40 | \`  }\` | Đóng nhánh mô phỏng. |
| 41 | \`  return { accepted: true, simulated: false, command };\` | Nếu đã có MQTT và publish thành công thì trả accepted=true, simulated=false. Đây là xác nhận Backend đã publish lệnh, không nhất thiết chứng minh motor đã chạy; trạng thái thiết bị cần được ESP32 phản hồi qua topic status. |
| 42 | \`}\` | Đóng hàm controlDevice. |

## Ví dụ luồng điều khiển

App gửi \`{ pumpOn: true }\` → route gọi controlDevice → hàm tạo commandId → publishControl gửi lệnh lên topic control → ESP32 nhận lệnh, kích GPIO26 → ESP32 gửi status phản hồi → Backend cập nhật trạng thái thiết bị.

| 43 | *(dòng trống cuối file)* | Dòng trống cuối file: không chạy lệnh; chỉ là dòng định dạng kết thúc file. |

**Đã giải thích 43 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**