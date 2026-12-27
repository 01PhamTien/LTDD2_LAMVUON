- File nguồn: `mobile/src/services/notifications.js`
- SHA nguồn: `0a8065e054747235d87df97610405144cb57faaf`
- Số dòng nguồn: 90

# Giải thích từng dòng: mobile/src/services/notifications.js

File này xử lý thông báo trên điện thoại: tạo kênh Android, xin quyền, hiển thị thông báo cục bộ, lấy FCM token và gửi token về Backend.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { Platform } from "react-native";\` | Lấy Platform để biết app đang chạy Android hay iOS. |
| 2 | \`import * as Notifications from "expo-notifications";\` | Import toàn bộ API expo-notifications vào object Notifications. |
| 3 | \`import { farmApi } from "../api/client";\` | Lấy hàm gọi Backend để đăng ký push token. |
| 4 | *(trống)* | Tách import khỏi cấu hình handler. |
| 5 | \`Notifications.setNotificationHandler({\` | Cài handler toàn cục quyết định cách thông báo được trình bày khi app đang mở. |
| 6 | \`  handleNotification: async () => ({\` | Hàm bất đồng bộ được gọi khi có notification; trả object tùy chọn hiển thị. |
| 7 | \`    shouldPlaySound: true,\` | Cho phép phát âm thanh. |
| 8 | \`    shouldSetBadge: false,\` | Không thay đổi badge số thông báo trên icon app. |
| 9 | \`    shouldShowBanner: true,\` | Cho phép hiện banner. |
| 10 | \`    shouldShowList: true\` | Cho phép hiện trong danh sách thông báo. |
| 11 | \`  })\` | Đóng object trả về và thân arrow function. |
| 12 | \`});\` | Đóng object handler và lời gọi setNotificationHandler. |
| 13 | *(trống)* | Tách handler khỏi hàm tạo kênh Android. |
| 14 | \`export async function prepareAndroidChannel() {\` | Hàm tạo kênh thông báo Android và export để file khác gọi. |
| 15 | \`  if (Platform.OS !== "android") return;\` | Nếu không chạy Android thì thoát hàm; channel Android không cần tạo trên iOS. |
| 16 | \`  await Notifications.setNotificationChannelAsync("smart-farm-alerts", {\` | Tạo/cập nhật channel có ID smart-farm-alerts; await chờ hệ điều hành hoàn tất. |
| 17 | \`    name: "Cảnh báo nông trại",\` | Tên kênh người dùng nhìn thấy trong cài đặt Android. |
| 18 | \`    description: "Thông báo từ hệ thống giám sát Smart Farm",\` | Mô tả mục đích kênh. |
| 19 | \`    importance: Notifications.AndroidImportance.HIGH,\` | Đặt mức ưu tiên cao theo enum của Expo. |
| 20 | \`    vibrationPattern: [0, 250, 250, 250],\` | Mẫu rung theo mili giây: bắt đầu 0, rung/nghỉ theo các khoảng tiếp theo. |
| 21 | \`    lightColor: "#216B49"\` | Màu đèn thông báo trên thiết bị Android có hỗ trợ. |
| 22 | \`  });\` | Đóng object và lời gọi tạo channel. |
| 23 | \`}\` | Đóng prepareAndroidChannel. |
| 24 | *(trống)* | Tách tạo channel khỏi hiển thị local notification. |
| 25 | \`export async function showLocalAlertNotification(alert) {\` | Hàm hiển thị thông báo cục bộ; alert là object cảnh báo. |
| 26 | \`  await prepareAndroidChannel();\` | Đảm bảo channel Android được tạo trước khi gửi notification. |
| 27 | \`  const permissions = await Notifications.getPermissionsAsync();\` | Hỏi hệ điều hành quyền thông báo hiện tại. |
| 28 | \`  let status = permissions.status;\` | Lưu trạng thái quyền; dùng let vì có thể cập nhật sau khi xin quyền. |
| 29 | \`  if (status !== "granted") {\` | Nếu quyền chưa được cấp thì vào nhánh xin quyền. |
| 30 | \`    const requested = await Notifications.requestPermissionsAsync();\` | Hiển thị hộp thoại xin quyền và chờ kết quả. |
| 31 | \`    status = requested.status;\` | Cập nhật trạng thái theo kết quả người dùng chọn. |
| 32 | \`  }\` | Đóng if. |
| 33 | \`  if (status !== "granted") return false;\` | Nếu vẫn không được cấp thì không gửi và trả false. |
| 34 | *(trống)* | Tách kiểm tra quyền khỏi lên lịch notification. |
| 35 | \`  await Notifications.scheduleNotificationAsync({\` | Yêu cầu hệ điều hành lên lịch hiển thị thông báo. |
| 36 | \`    content: {\` | Mở object nội dung notification. |
| 37 | \`      title: alert.title || "Cảnh báo nông trại",\` | Dùng tiêu đề cảnh báo; nếu thiếu dùng tiêu đề mặc định. |
| 38 | \`      body: alert.message || "Có sự kiện mới cần kiểm tra.",\` | Dùng nội dung cảnh báo hoặc câu dự phòng. |
| 39 | \`      data: {\` | Mở dữ liệu phụ gắn với notification. |
| 40 | \`        alertId: String(alert._id || alert.id || ""),\` | Lấy ID theo _id hoặc id; nếu thiếu dùng chuỗi rỗng; String đảm bảo giá trị là chuỗi. |
| 41 | \`        type: alert.type || "farm_alert"\` | Gắn loại cảnh báo hoặc mã mặc định farm_alert. |
| 42 | \`      }\` | Đóng object data. |
| 43 | \`    },\` | Đóng content. |
| 44 | \`    trigger: null\` | null nghĩa gửi ngay, không đợi lịch trong tương lai. |
| 45 | \`  });\` | Đóng cấu hình và lời gọi scheduleNotificationAsync. |
| 46 | \`  return true;\` | Báo đã lên lịch thông báo thành công. |
| 47 | \`}\` | Đóng showLocalAlertNotification. |
| 48 | *(trống)* | Tách local notification khỏi lưu remote token. |
| 49 | \`async function saveNativePushToken(tokenValue) {\` | Hàm nội bộ lưu token thiết bị lên Backend. |
| 50 | \`  const token = typeof tokenValue === "string" ? tokenValue : tokenValue?.data;\` | Nếu đầu vào là chuỗi thì dùng trực tiếp; nếu là object thì lấy thuộc tính data bằng optional chaining. |
| 51 | \`  if (typeof token !== "string" || !token.trim()) {\` | Kiểm tra token phải là chuỗi không rỗng sau trim. |
| 52 | \`    throw new Error("Khong lay duoc native push token tu Android.");\` | Ném lỗi nếu không có token hợp lệ. |
| 53 | \`  }\` | Đóng if. |
| 54 | \`  await farmApi.registerPushToken(token.trim());\` | Bỏ khoảng trắng rồi gọi API Backend lưu token. |
| 55 | \`  return true;\` | Báo lưu token thành công. |
| 56 | \`}\` | Đóng saveNativePushToken. |
| 57 | *(trống)* | Tách hàm lưu token khỏi quy trình đăng ký push. |
| 58 | \`export async function registerForRemotePushNotifications() {\` | Hàm đăng ký nhận push từ xa qua FCM. |
| 59 | \`  if (Platform.OS !== "android") {\` | Kiểm tra nền tảng; cấu hình hiện tại chỉ hỗ trợ Android. |
| 60 | \`    return { registered: false, reason: "Ban dau chi cau hinh FCM cho Android." };\` | Trả kết quả chưa đăng ký và lý do nếu không phải Android. |
| 61 | \`  }\` | Đóng if. |
| 62 | *(trống)* | Tách kiểm tra nền tảng khỏi xin quyền. |
| 63 | \`  await prepareAndroidChannel();\` | Tạo channel trước. |
| 64 | \`  const current = await Notifications.getPermissionsAsync();\` | Đọc quyền thông báo hiện tại. |
| 65 | \`  let status = current.status;\` | Lưu trạng thái quyền vào biến có thể đổi. |
| 66 | \`  if (status !== "granted") {\` | Nếu chưa cấp quyền thì yêu cầu người dùng cấp. |
| 67 | \`    const requested = await Notifications.requestPermissionsAsync();\` | Hiển thị hộp thoại xin quyền. |
| 68 | \`    status = requested.status;\` | Cập nhật trạng thái quyền sau khi người dùng trả lời. |
| 69 | \`  }\` | Đóng if. |
| 70 | \`  if (status !== "granted") {\` | Nếu người dùng từ chối thì không thể đăng ký push. |
| 71 | \`    return { registered: false, reason: "Nguoi dung chua cap quyen thong bao." };\` | Trả kết quả thất bại có lý do để giao diện hiển thị. |
| 72 | \`  }\` | Đóng if. |
| 73 | *(trống)* | Tách kiểm tra quyền khỏi lấy token. |
| 74 | \`  const nativeToken = await Notifications.getDevicePushTokenAsync();\` | Lấy token push gốc do hệ điều hành/dịch vụ push cấp cho ứng dụng trên thiết bị. |
| 75 | \`  await saveNativePushToken(nativeToken);\` | Gửi token lên Backend để Firebase có địa chỉ gửi thông báo đến app. |
| 76 | \`  return { registered: true };\` | Báo đăng ký thành công. |
| 77 | \`}\` | Đóng registerForRemotePushNotifications. |
| 78 | *(trống)* | Tách đăng ký ban đầu khỏi theo dõi token thay đổi. |
| 79 | \`export function listenForPushTokenChanges(onRegistered, onError) {\` | Hàm đăng ký listener khi token đổi. Nhận hai callback: báo thành công và báo lỗi. |
| 80 | \`  const subscription = Notifications.addPushTokenListener(async (token) => {\` | Đăng ký nghe sự kiện token mới; lưu đối tượng subscription để sau này hủy listener. |
| 81 | \`    try {\` | Bắt đầu xử lý token có thể lỗi. |
| 82 | \`      await saveNativePushToken(token);\` | Lưu token mới lên Backend. |
| 83 | \`      onRegistered?.();\` | Nếu callback onRegistered tồn tại thì gọi nó. Optional call tránh lỗi khi không truyền callback. |
| 84 | \`    } catch (error) {\` | Bắt lỗi khi lưu token. |
| 85 | \`      onError?.(error);\` | Nếu có callback onError thì gọi và truyền lỗi. |
| 86 | \`    }\` | Đóng try/catch. |
| 87 | \`  });\` | Đóng callback và lời gọi addPushTokenListener. |
| 88 | \`  return () => subscription.remove();\` | Trả về hàm cleanup. Khi gọi hàm này, listener được gỡ để tránh rò rỉ hoặc đăng ký lặp. |
| 89 | \`}\` | Đóng listenForPushTokenChanges. |
| 90 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích 90 dòng theo phiên bản nguồn.**