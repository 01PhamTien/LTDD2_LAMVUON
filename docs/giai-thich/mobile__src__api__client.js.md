- File nguồn: `mobile/src/api/client.js`
- SHA nguồn: `bb5cce1593bd37f2548f3286c344b48434994c48`
- Số dòng nguồn: 41

# Giải thích từng dòng: mobile/src/api/client.js

**Vai trò:** Đây là nơi Mobile App gọi Backend. Các màn hình không cần tự viết fetch nhiều lần; chúng gọi các hàm có sẵn trong farmApi.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { API_BASE_URL, FARM_ID, DEVICE_ID } from "../config";\` | Lấy URL Backend, mã farm và mã thiết bị từ file config. Đây là named imports nên tên phải khớp với export bên kia. |
| 2 | *(trống)* | Tách cấu hình khỏi hàm gửi HTTP tổng quát. |
| 3 | \`async function request(path, options = {}) {\` | Khai báo hàm bất đồng bộ tên request. path là đường dẫn API; options là cấu hình fetch, mặc định object rỗng. async cho phép await. |
| 4 | \`  const response = await fetch(API_BASE_URL + path, {\` | Gọi fetch để gửi HTTP request đến URL ghép từ base URL và path. await chờ server phản hồi. response là đối tượng Response. |
| 5 | \`    ...options,\` | Spread các tùy chọn người gọi truyền vào, ví dụ method POST và body. |
| 6 | \`    headers: {\` | Tạo object headers cho request. Nếu options cũng có headers, phần bên dưới sẽ gộp lại. |
| 7 | \`      "Content-Type": "application/json",\` | Báo Backend rằng body gửi lên có định dạng JSON. |
| 8 | \`      ...(options.headers || {})\` | Nếu người gọi có headers riêng thì trải chúng vào object; nếu không thì dùng object rỗng. Header riêng có thể ghi đè giá trị mặc định trùng tên. |
| 9 | \`    }\` | Đóng object headers. |
| 10 | \`  });\` | Đóng object tùy chọn fetch, đóng lời gọi fetch và kết thúc khai báo response. |
| 11 | *(trống)* | Tách gửi request khỏi đọc response. |
| 12 | \`  const payload = await response.json().catch(() => null);\` | Chờ đọc body và parse JSON. \`.catch(() => null)\` bắt lỗi nếu body không phải JSON hoặc rỗng, rồi thay bằng null để code không crash ngay tại đây. |
| 13 | \`  if (!response.ok || !payload || payload.success !== true) {\` | Kiểm tra request có lỗi HTTP, payload không đọc được, hoặc Backend trả success khác true. response.ok đúng với mã HTTP 200–299. |
| 14 | \`    throw new Error(payload?.message || "Khong the ket noi Backend (" + response.status + ").");\` | Tạo và ném lỗi. Optional chaining lấy message nếu payload tồn tại; nếu không dùng thông báo dự phòng kèm status HTTP. throw khiến hàm caller nhận Promise bị reject. |
| 15 | \`  }\` | Đóng if lỗi. |
| 16 | \`  return payload.data;\` | Chỉ trả phần data bên trong JSON chuẩn của Backend, bỏ lớp ngoài success/message. |
| 17 | \`}\` | Đóng hàm request. |
| 18 | *(trống)* | Tách hàm request chung khỏi bộ API cụ thể. |
| 19 | \`export const farmApi = {\` | Tạo và export object chứa các hàm gọi API của nông trại. Các màn hình import farmApi để dùng. |
| 20 | \`  getOverview: () => request("/farms/" + encodeURIComponent(FARM_ID) + "/overview"),\` | Thuộc tính getOverview là hàm mũi tên. Nó gọi request để lấy tổng quan farm. encodeURIComponent mã hóa mã farm an toàn khi đặt trong URL. |
| 21 | \`  getReadings: () => request("/farms/" + encodeURIComponent(FARM_ID) + "/readings?limit=30"),\` | Gọi API lấy 30 bản ghi cảm biến gần nhất. Dấu ? bắt đầu query string; limit=30 là tham số giới hạn. |
| 22 | \`  getAlerts: () => request("/farms/" + encodeURIComponent(FARM_ID) + "/alerts?limit=50"),\` | Gọi API lấy tối đa 50 cảnh báo. |
| 23 | \`  getDevices: () => request("/devices?farmId=" + encodeURIComponent(FARM_ID)),\` | Gọi API liệt kê thiết bị thuộc farm hiện tại. farmId được gửi dưới dạng query parameter. |
| 24 | \`  controlDevice: (payload) => request("/devices/" + encodeURIComponent(DEVICE_ID) + "/control", {\` | Hàm nhận payload điều khiển và gọi endpoint control của thiết bị. Object thứ hai cấu hình HTTP request. |
| 25 | \`    method: "POST",\` | Dùng HTTP POST vì đang gửi lệnh/tạo hành động trên thiết bị. |
| 26 | \`    body: JSON.stringify({ farmId: FARM_ID, ...payload })\` | Chuyển object thành chuỗi JSON. Gắn farmId trước, rồi spread payload; nếu payload có farmId trùng tên thì payload sẽ ghi đè. |
| 27 | \`  }),\` | Đóng object options, đóng request và kết thúc thuộc tính controlDevice bằng dấu phẩy. |
| 28 | \`  registerPushToken: (token) => request("/devices/" + encodeURIComponent(DEVICE_ID) + "/push-token", {\` | Hàm nhận FCM token và gọi endpoint đăng ký token thông báo cho thiết bị/app. |
| 29 | \`    method: "PUT",\` | Dùng PUT để tạo hoặc cập nhật tài nguyên token. |
| 30 | \`    body: JSON.stringify({ farmId: FARM_ID, token })\` | Gửi JSON gồm farmId và token. shorthand token tương đương token: token. |
| 31 | \`  }),\` | Đóng options và lời gọi request. |
| 32 | \`  testPushNotification: () => request("/devices/" + encodeURIComponent(DEVICE_ID) + "/test-notification", {\` | Hàm không nhận tham số; gọi API yêu cầu Backend thử gửi thông báo push. |
| 33 | \`    method: "POST",\` | Dùng POST vì yêu cầu thực hiện thao tác gửi thử. |
| 34 | \`    body: JSON.stringify({ farmId: FARM_ID })\` | Gửi mã farm trong body JSON. |
| 35 | \`  }),\` | Đóng options và request. |
| 36 | \`  acknowledgeAlert: (alertId) => request("/alerts/" + encodeURIComponent(alertId) + "/acknowledge", {\` | Hàm nhận mã cảnh báo, ghép mã vào URL để xác nhận đã xử lý cảnh báo đó. |
| 37 | \`    method: "PATCH",\` | PATCH dùng để cập nhật một phần tài nguyên, ở đây là đổi trạng thái cảnh báo. |
| 38 | \`    body: JSON.stringify({})\` | Gửi body JSON rỗng; alertId đã nằm trong URL nên không cần gửi lại trong body. |
| 39 | \`  })\` | Đóng object options và lời gọi request. |
| 40 | \`};\` | Đóng object farmApi và kết thúc khai báo export. |

## Ví dụ

Khi người dùng bật máy bơm, màn hình gọi \`farmApi.controlDevice({ pumpOn: true })\`. Hàm request thêm base URL, gửi POST JSON, đọc phản hồi. Nếu Backend trả lỗi, request ném Error để màn hình hiển thị thông báo.

| 41 | *(dòng trống cuối file)* | Dòng trống cuối file: không thực thi lệnh; chỉ kết thúc file. |

**Đã giải thích 41 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**