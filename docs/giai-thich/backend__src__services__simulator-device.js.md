- File nguồn: `backend/src/services/simulator-device.js`
- SHA nguồn: `8efa1ef4e5e0f6e041eef19dd1bcf2787ff22c88`
- Số dòng nguồn: 41

# Giải thích từng dòng: simulator-device.js

File này giả lập phản ứng của một thiết bị khi nhận lệnh MQTT/API. Nó không điều khiển chân GPIO thật.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`export function applyDeviceCommand(currentState, command, identity) {\` | Khai báo hàm nhận trạng thái hiện tại, lệnh mới và danh tính farm/device. |
| 2 | \`  if (!command || typeof command !== "object" || Array.isArray(command)) return null;\` | Từ chối lệnh rỗng, không phải object hoặc là array. Trả null nghĩa lệnh không dùng được. |
| 3 | \`  if (command.schemaVersion !== undefined && Number(command.schemaVersion) !== 1) return null;\` | Nếu có schemaVersion thì phải chuyển thành số 1; phiên bản khác bị từ chối. |
| 4 | \`  if (command.farmId && command.farmId !== identity.farmId) return null;\` | Nếu lệnh có farmId và không khớp farm của thiết bị thì từ chối để tránh điều khiển nhầm farm. |
| 5 | \`  if (command.deviceId && command.deviceId !== identity.deviceId) return null;\` | Tương tự, kiểm tra đúng thiết bị đích. |
| 6 | *(trống)* | Tách kiểm tra lệnh khỏi tạo trạng thái mới. |
| 7 | \`  const nextState = { ...currentState };\` | Sao chép trạng thái hiện tại thành object mới. Spread giúp không sửa trực tiếp object đầu vào. |
| 8 | \`  let changed = false;\` | Tạo cờ cho biết có lệnh nào thực sự thay đổi trạng thái không. Dùng let vì sẽ đổi thành true. |
| 9 | *(trống)* | Dòng định dạng. |
| 10 | \`  if (typeof command.pumpOn === "boolean") {\` | Chỉ xử lý pumpOn nếu lệnh gửi giá trị true/false đúng kiểu boolean. |
| 11 | \`    nextState.pumpOn = command.pumpOn;\` | Ghi trạng thái bơm mới vào object sao chép. |
| 12 | \`    changed = true;\` | Đánh dấu có thay đổi. |
| 13 | \`  }\` | Đóng if bơm. |
| 14 | \`  if (typeof command.fanOn === "boolean") {\` | Kiểm tra lệnh có trạng thái quạt dạng boolean không. |
| 15 | \`    nextState.fanOn = command.fanOn;\` | Cập nhật trạng thái quạt trong object mới. |
| 16 | \`    changed = true;\` | Đánh dấu có thay đổi. |
| 17 | \`  }\` | Đóng if quạt. |
| 18 | *(trống)* | Tách cập nhật trạng thái khỏi kết quả trả về. |
| 19 | \`  return changed ? nextState : null;\` | Nếu có thay đổi thì trả trạng thái mới; nếu lệnh không chứa pumpOn/fanOn hợp lệ thì trả null. |
| 20 | \`}\` | Đóng hàm applyDeviceCommand. |
| 21 | *(trống)* | Phân cách hai hàm. |
| 22 | \`export function createDeviceStatus({\` | Khai báo hàm tạo object status và destructuring tham số từ object đầu vào. |
| 23 | \`  farmId,\` | Lấy mã farm từ object đầu vào. |
| 24 | \`  deviceId,\` | Lấy mã thiết bị. |
| 25 | \`  source = "simulator",\` | Lấy source; nếu không truyền thì mặc định simulator. |
| 26 | \`  state,\` | Lấy object trạng thái bơm/quạt. |
| 27 | \`  online = true,\` | Mặc định thiết bị mô phỏng đang online. |
| 28 | \`  recordedAt = new Date()\` | Mặc định thời gian ghi nhận là thời điểm hiện tại. |
| 29 | \`}) {\` | Đóng danh sách destructuring và mở thân hàm. |
| 30 | \`  return {\` | Trả về một object trạng thái. |
| 31 | \`    schemaVersion: 1,\` | Ghi phiên bản schema. |
| 32 | \`    farmId,\` | Đưa farmId vào object bằng property shorthand. |
| 33 | \`    deviceId,\` | Đưa deviceId vào object. |
| 34 | \`    source,\` | Đưa nguồn dữ liệu vào object. |
| 35 | \`    online,\` | Đưa trạng thái online vào object. |
| 36 | \`    pumpOn: Boolean(state.pumpOn),\` | Chuyển trạng thái bơm thành boolean chắc chắn. |
| 37 | \`    fanOn: Boolean(state.fanOn),\` | Chuyển trạng thái quạt thành boolean. |
| 38 | \`    recordedAt: new Date(recordedAt).toISOString()\` | Tạo Date từ giá trị truyền vào và đổi sang chuỗi ISO-8601. |
| 39 | \`  };\` | Đóng object và câu lệnh return. |
| 40 | \`}\` | Đóng hàm createDeviceStatus. |

**Khác biệt quan trọng:** simulator chỉ thay đổi object JavaScript; ESP32 thật mới nhận lệnh MQTT và xuất tín hiệu GPIO26/GPIO25 ra relay.