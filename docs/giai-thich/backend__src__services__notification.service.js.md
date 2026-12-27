- File nguồn: `backend/src/services/notification.service.js`
- SHA nguồn: `30b23760959af5c3b74e7311f5a32d5577715a59`
- Số dòng nguồn: 119

# Giải thích từng dòng: notification.service.js

**Vai trò:** Gửi thông báo đẩy tới điện thoại bằng Firebase Cloud Messaging (FCM). Backend tìm token của thiết bị rồi gửi title/body đến các điện thoại đã đăng ký.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { readFile } from "node:fs/promises";\` | Lấy hàm đọc file bất đồng bộ của Node.js. |
| 2 | \`import { resolve } from "node:path";\` | Lấy hàm ghép/chuẩn hóa đường dẫn file. |
| 3 | \`import { env } from "../config/env.js";\` | Lấy cấu hình Firebase từ biến môi trường. |
| 4 | \`import { getDevice } from "../repositories/store.js";\` | Lấy hàm đọc thiết bị để tìm push token. |
| 5 | *(trống)* | Dòng định dạng. |
| 6 | \`let messagingPromise;\` | Biến dùng lưu Promise khởi tạo Firebase Messaging. let cho phép gán lại; giữ Promise giúp các lần gọi sau dùng chung quá trình khởi tạo. |
| 7 | *(trống)* | Tách biến cache khỏi hàm đọc service account. |
| 8 | \`async function loadServiceAccount() {\` | Khai báo hàm bất đồng bộ đọc thông tin tài khoản dịch vụ Firebase. |
| 9 | \`  if (env.firebaseServiceAccountJson) return JSON.parse(env.firebaseServiceAccountJson);\` | Nếu có JSON trong biến môi trường thì parse chuỗi JSON thành object và trả về. |
| 10 | \`  if (env.firebaseServiceAccountPath) {\` | Nếu không có JSON trực tiếp nhưng có đường dẫn file thì vào nhánh này. |
| 11 | \`    const filePath = resolve(process.cwd(), env.firebaseServiceAccountPath);\` | process.cwd() là thư mục làm việc hiện tại; resolve ghép nó với đường dẫn cấu hình thành đường dẫn tuyệt đối. |
| 12 | \`    const content = await readFile(filePath, "utf8");\` | Đọc file bất đồng bộ và giải mã thành văn bản UTF-8. |
| 13 | \`    return JSON.parse(content);\` | Parse nội dung file thành object JavaScript rồi trả về. |
| 14 | \`  }\` | Đóng if đường dẫn. |
| 15 | \`  return null;\` | Không có cấu hình nào thì trả null. |
| 16 | \`}\` | Đóng loadServiceAccount. |
| 17 | *(trống)* | Tách đọc file khỏi khởi tạo Firebase. |
| 18 | \`async function getMessaging() {\` | Hàm lấy đối tượng Firebase Messaging, khởi tạo khi cần. |
| 19 | \`  if (!env.firebaseServiceAccountJson && !env.firebaseServiceAccountPath) return null;\` | Nếu không có JSON lẫn đường dẫn file thì không thể gửi FCM, trả null. |
| 20 | \`  if (!messagingPromise) {\` | Chỉ khởi tạo nếu chưa có Promise được cache. |
| 21 | \`    messagingPromise = (async () => {\` | Tạo một hàm async tự chạy ngay (IIFE) rồi lưu Promise kết quả vào messagingPromise. |
| 22 | \`      const imported = await import("firebase-admin");\` | Nạp firebase-admin theo kiểu dynamic import; chỉ tải thư viện khi thật sự cần gửi push. |
| 23 | \`      const admin = imported.default || imported;\` | Một số module có default export, một số trả object trực tiếp; dòng này chọn dạng phù hợp. |
| 24 | \`      if (!admin.apps.length) {\` | Nếu Firebase Admin chưa có app nào được khởi tạo thì tạo mới. |
| 25 | \`        const serviceAccount = await loadServiceAccount();\` | Đọc thông tin service account và chờ hoàn tất. |
| 26 | \`        if (!serviceAccount?.project_id || !serviceAccount?.private_key || !serviceAccount?.client_email) {\` | Kiểm tra ba trường bắt buộc. Optional chaining không gây lỗi nếu serviceAccount null. |
| 27 | \`          throw new Error("Firebase service account thieu project_id, private_key hoac client_email.");\` | Ném lỗi nếu thiếu project_id, private_key hoặc client_email. |
| 28 | \`        }\` | Đóng if kiểm tra. |
| 29 | \`        admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });\` | Khởi tạo Firebase Admin với credential chứng thực lấy từ service account. |
| 30 | \`      }\` | Đóng if khởi tạo app. |
| 31 | \`      return admin.messaging();\` | Lấy đối tượng Messaging để gửi thông báo. |
| 32 | \`    })().catch((error) => {\` | Bắt lỗi Promise khởi tạo. Nếu lỗi, chạy callback catch. |
| 33 | \`      messagingPromise = null;\` | Xóa Promise lỗi để lần sau có thể thử khởi tạo lại. |
| 34 | \`      throw error;\` | Ném lỗi tiếp để caller biết khởi tạo thất bại. |
| 35 | \`    });\` | Đóng catch và gán Promise hoàn chỉnh. |
| 36 | \`  }\` | Đóng if. |
| 37 | \`  return messagingPromise;\` | Trả Promise đã cache; caller await để nhận Messaging. |
| 38 | \`}\` | Đóng getMessaging. |
| 39 | *(trống)* | Tách khởi tạo Firebase khỏi hàm gửi tới thiết bị. |
| 40 | \`async function sendToDevice({ farmId, deviceId, title, body, data = {} }) {\` | Hàm bất đồng bộ gửi thông báo; destructuring lấy các trường từ object, data mặc định object rỗng. |
| 41 | \`  const device = await getDevice(deviceId, farmId);\` | Tìm thiết bị theo farm/device. |
| 42 | \`  const tokens = device?.pushTokens || [];\` | Lấy danh sách token; nếu không có thiết bị/token thì dùng mảng rỗng. |
| 43 | \`  if (!tokens.length) {\` | Kiểm tra số token bằng 0. |
| 44 | \`    return { sent: 0, failed: 0, skipped: true, reason: "Chua co FCM token dang ky cho thiet bi." };\` | Không có người nhận nên bỏ qua; trả kết quả skipped và lý do. |
| 45 | \`  }\` | Đóng if. |
| 46 | *(trống)* | Tách kiểm tra token khỏi lấy Firebase Messaging. |
| 47 | \`  const messaging = await getMessaging();\` | Lấy đối tượng Firebase Messaging, chờ khởi tạo nếu cần. |
| 48 | \`  if (!messaging) {\` | Nếu chưa cấu hình Firebase thì vào nhánh bỏ qua. |
| 49 | \`    return { sent: 0, failed: 0, skipped: true, reason: "Chua cau hinh Firebase service account." };\` | Trả kết quả bỏ qua vì chưa có service account. |
| 50 | \`  }\` | Đóng if. |
| 51 | *(trống)* | Tách kiểm tra cấu hình khỏi thao tác gửi. |
| 52 | \`  const result = await messaging.sendEachForMulticast({\` | Gửi cùng một nội dung đến nhiều token trong một lần gọi; chờ Firebase trả kết quả. |
| 53 | \`    tokens,\` | Danh sách thiết bị nhận. |
| 54 | \`    notification: { title, body },\` | Phần hiển thị của thông báo gồm tiêu đề và nội dung. |
| 55 | \`    data: Object.fromEntries(Object.entries(data).map(([key, value]) => [key, String(value)])),\` | Chuyển object data thành các cặp key/value, đổi mọi value thành chuỗi theo yêu cầu FCM, rồi tạo object mới. |
| 56 | \`    android: {\` | Bắt đầu cấu hình riêng cho Android. |
| 57 | \`      priority: "high",\` | Đặt độ ưu tiên cao để thông báo được xử lý kịp thời hơn theo chính sách Android/FCM. |
| 58 | \`      notification: {\` | Bắt đầu tùy chọn hiển thị thông báo Android. |
| 59 | \`        channelId: "smart-farm-alerts",\` | Chọn notification channel đã tạo trên ứng dụng Android. |
| 60 | \`        sound: "default"\` | Dùng âm báo mặc định của thiết bị. |
| 61 | \`      }\` | Đóng notification config. |
| 62 | \`    }\` | Đóng Android config. |
| 63 | \`  });\` | Đóng object và lời gọi sendEachForMulticast. |
| 64 | *(trống)* | Tách kết quả gửi khỏi xử lý token lỗi. |
| 65 | \`  const invalidTokens = [];\` | Tạo mảng chứa token Firebase xác nhận không còn hợp lệ. |
| 66 | \`  result.responses.forEach((response, index) => {\` | Duyệt từng kết quả gửi; response là kết quả của một token, index là vị trí token trong mảng. |
| 67 | \`    const code = response.error?.code;\` | Lấy mã lỗi nếu response có error; optional chaining tránh lỗi khi gửi thành công. |
| 68 | \`    if (code === "messaging/registration-token-not-registered" || code === "messaging/invalid-registration-token") {\` | Kiểm tra token chưa đăng ký hoặc sai định dạng. || nghĩa là một trong hai loại lỗi cũng đủ. |
| 69 | \`      invalidTokens.push(tokens[index]);\` | Lấy token đúng vị trí index và thêm vào danh sách cần xóa. |
| 70 | \`    }\` | Đóng if. |
| 71 | \`  });\` | Đóng callback và forEach. |
| 72 | *(trống)* | Tách thu thập token lỗi khỏi thao tác xóa. |
| 73 | \`  if (invalidTokens.length) {\` | Chỉ xử lý nếu có ít nhất một token lỗi. |
| 74 | \`    const { removePushTokens } = await import("../repositories/store.js");\` | Dynamic import hàm xóa token lỗi; chỉ tải khi cần. |
| 75 | \`    await removePushTokens({ farmId, deviceId, tokens: invalidTokens });\` | Xóa token hỏng khỏi thiết bị trong store/database. |
| 76 | \`  }\` | Đóng if. |
| 77 | *(trống)* | Tách dọn token khỏi kết quả gửi. |
| 78 | \`  return { sent: result.successCount, failed: result.failureCount };\` | Trả số token gửi thành công và thất bại do Firebase báo. |
| 79 | \`}\` | Đóng sendToDevice. |
| 80 | *(trống)* | Tách hàm dùng chung khỏi hàm gửi cảnh báo. |
| 81 | \`export async function sendAlertNotification(alert) {\` | Hàm công khai gửi thông báo cho một cảnh báo cụ thể. |
| 82 | \`  if (!env.firebaseServiceAccountJson && !env.firebaseServiceAccountPath) {\` | Nếu không có cấu hình Firebase dạng JSON và cũng không có đường dẫn file thì không gửi được. |
| 83 | \`    return { sent: 0, skipped: true, reason: "Chua cau hinh Firebase service account." };\` | Trả kết quả bỏ qua, không ném lỗi vì cảnh báo vẫn có thể được lưu trong App/Backend. |
| 84 | \`  }\` | Đóng if. |
| 85 | \`  return sendToDevice({\` | Gọi hàm gửi chung và trả Promise của nó về caller. |
| 86 | \`    farmId: alert.farmId,\` | Chọn đúng nông trại chứa cảnh báo. |
| 87 | \`    deviceId: alert.deviceId,\` | Chọn đúng thiết bị. |
| 88 | \`    title: alert.title,\` | Tiêu đề push lấy từ cảnh báo. |
| 89 | \`    body: alert.message,\` | Nội dung push lấy từ message cảnh báo. |
| 90 | \`    data: {\` | Mở object dữ liệu phụ để app có thể biết push liên quan cảnh báo nào. |
| 91 | \`      alertId: alert._id,\` | Gửi mã cảnh báo. |
| 92 | \`      farmId: alert.farmId,\` | Gửi mã farm. |
| 93 | \`      deviceId: alert.deviceId,\` | Gửi mã thiết bị. |
| 94 | \`      type: alert.type\` | Gửi loại cảnh báo. |
| 95 | \`    }\` | Đóng object data. |
| 96 | \`  });\` | Đóng object đối số và lời gọi sendToDevice. |
| 97 | \`}\` | Đóng sendAlertNotification. |
| 98 | *(trống)* | Tách push cảnh báo khỏi push thử nghiệm. |
| 99 | \`export async function sendTestNotification({ farmId, deviceId }) {\` | Hàm công khai gửi thông báo thử, nhận farmId/deviceId. |
| 100 | \`  if (!env.firebaseServiceAccountJson && !env.firebaseServiceAccountPath) {\` | Kiểm tra Firebase có được cấu hình không. |
| 101 | \`    const error = new Error("Chua cau hinh Firebase service account.");\` | Tạo Error thông báo chưa có cấu hình. |
| 102 | \`    error.status = 503;\` | Gắn HTTP 503 để báo dịch vụ hiện chưa sẵn sàng. |
| 103 | \`    throw error;\` | Ném lỗi cho route xử lý. |
| 104 | \`  }\` | Đóng if. |
| 105 | \`  const result = await sendToDevice({\` | Gọi gửi push đến thiết bị và chờ kết quả. |
| 106 | \`    farmId,\` | Truyền farmId bằng property shorthand. |
| 107 | \`    deviceId,\` | Truyền deviceId. |
| 108 | \`    title: "Smart Farm – Thông báo thử",\` | Tiêu đề thông báo kiểm tra. |
| 109 | \`    body: "Firebase Cloud Messaging đã gửi thông báo kiểm tra.",\` | Nội dung thông báo thử. |
| 110 | \`    data: { type: "test", farmId, deviceId }\` | Dữ liệu phụ đánh dấu loại test và định danh farm/device. |
| 111 | \`  });\` | Đóng object và lời gọi. |
| 112 | \`  if (result.skipped) {\` | Nếu hàm gửi trả về trạng thái skipped thì coi thử nghiệm chưa thực hiện được. |
| 113 | \`    const error = new Error(result.reason);\` | Tạo lỗi với lý do đã có trong result. |
| 114 | \`    error.status = 409;\` | Đặt HTTP 409 Conflict, ví dụ chưa đăng ký token nhận. |
| 115 | \`    throw error;\` | Ném lỗi để API trả phản hồi phù hợp. |
| 116 | \`  }\` | Đóng if. |
| 117 | \`  return result;\` | Trả số lượng gửi thành công/thất bại. |
| 118 | \`}\` | Đóng sendTestNotification. |
| 119 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích từng dòng theo nội dung file nguồn.**