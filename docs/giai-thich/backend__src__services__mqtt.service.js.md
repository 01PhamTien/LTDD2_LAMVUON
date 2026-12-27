- File nguồn: `backend/src/services/mqtt.service.js`
- SHA nguồn: `8deb5f1760262d7528090e48fec000048ba898f3`
- Số dòng nguồn: 108

# Giải thích từng dòng: backend/src/services/mqtt.service.js

**Vai trò:** Cầu nối MQTT của Backend. Nó kết nối HiveMQ, nhận telemetry/status/alerts từ ESP32 và gửi lệnh control xuống thiết bị.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import mqtt from "mqtt";\` | Import thư viện MQTT cho Node.js. \`mqtt\` là đối tượng thư viện dùng để tạo client kết nối broker. |
| 2 | \`import { env } from "../config/env.js";\` | Lấy cấu hình môi trường, gồm URL, tài khoản và tiền tố topic. |
| 3 | \`import { upsertDevice, createAlert } from "../repositories/store.js";\` | Lấy hai hàm lưu dữ liệu: upsertDevice tạo/cập nhật thiết bị; createAlert tạo bản ghi cảnh báo. |
| 4 | \`import { ingestTelemetry } from "./telemetry.service.js";\` | Lấy hàm kiểm tra, chuẩn hóa và lưu dữ liệu cảm biến. |
| 5 | \`import { eventBus } from "../lib/event-bus.js";\` | Lấy bộ phát sự kiện nội bộ để báo cho các phần khác biết MQTT vừa đổi trạng thái hoặc có dữ liệu mới. |
| 6 | *(trống)* | Phân cách import và biến module. |
| 7 | \`let client = null;\` | Khai báo biến có thể gán lại. \`let\` dùng vì sau này client sẽ được gán kết quả mqtt.connect. Ban đầu null nghĩa là chưa tạo client. |
| 8 | *(trống)* | Dòng định dạng. |
| 9 | \`export function getMqttStatus() {\` | Khai báo hàm và cho phép file khác import. Hàm trả về tình trạng kết nối MQTT. |
| 10 | \`  return { configured: Boolean(env.mqttUrl), connected: Boolean(client?.connected) };\` | Trả object hai thuộc tính. Boolean(...) đổi giá trị thành true/false. \`client?.connected\` là optional chaining: nếu client null thì không truy cập connected và trả undefined an toàn. configured nói đã có URL chưa; connected nói client đang nối broker không. |
| 11 | \`}\` | Đóng hàm getMqttStatus. |
| 12 | *(trống)* | Tách hàm trạng thái khỏi hàm khởi động. |
| 13 | \`export function startMqtt() {\` | Khai báo hàm khởi động kết nối MQTT và export cho server.js gọi. |
| 14 | \`  if (!env.mqttUrl) {\` | Kiểm tra URL MQTT có trống không. Dấu ! đảo giá trị; nếu không có URL thì vào nhánh này. |
| 15 | \`    console.log(...);\` | In log cho biết chưa cấu hình MQTT nên bỏ qua broker. |
| 16 | \`    return null;\` | Kết thúc hàm và trả null, báo không tạo MQTT client. |
| 17 | \`  }\` | Đóng khối if. |
| 18 | *(trống)* | Tách kiểm tra cấu hình khỏi thao tác kết nối. |
| 19 | \`  client = mqtt.connect(env.mqttUrl, {\` | Gọi mqtt.connect với URL và object tùy chọn; gán client được tạo vào biến module. Dấu { mở object cấu hình. |
| 20 | \`    username: env.mqttUsername || undefined,\` | Truyền username; nếu chuỗi rỗng thì dùng undefined để thư viện hiểu là không cung cấp. |
| 21 | \`    password: env.mqttPassword || undefined,\` | Tương tự username, nhưng là mật khẩu. |
| 22 | \`    reconnectPeriod: 5000,\` | Tự thử kết nối lại sau mỗi 5 giây khi mất mạng. |
| 23 | \`    connectTimeout: 10000,\` | Giới hạn 10 giây cho một lần kết nối ban đầu. |
| 24 | \`    clean: true\` | Dùng MQTT session sạch; broker không giữ subscription/session cũ cho client này sau khi ngắt. |
| 25 | \`  });\` | Đóng object tùy chọn, đóng lời gọi connect và kết thúc lệnh. |
| 26 | *(trống)* | Tách cấu hình client khỏi đăng ký sự kiện. |
| 27 | \`  client.on("connect", () => {\` | Đăng ký callback chạy khi MQTT kết nối thành công. \`.on\` là phương thức nghe sự kiện. |
| 28 | \`    console.log(...);\` | Ghi log kết nối thành công. |
| 29 | \`    const prefix = env.mqttTopicPrefix;\` | Lưu tiền tố topic vào hằng prefix để dùng nhiều lần. |
| 30 | \`    client.subscribe([\` | Bắt đầu đăng ký nhận nhiều topic. Dấu [ mở mảng danh sách topic. |
| 31 | \`      prefix + "/+/+/telemetry",\` | Subscribe mọi farm/device dưới prefix với đuôi telemetry. Dấu + trong MQTT là wildcard một cấp. |
| 32 | \`      prefix + "/+/+/status",\` | Nhận trạng thái online/offline và trạng thái relay từ mọi thiết bị. |
| 33 | \`      prefix + "/+/+/alerts"\` | Nhận sự kiện cảnh báo do thiết bị gửi. |
| 34 | \`    ], { qos: 1 });\` | Đóng mảng; truyền tùy chọn QoS 1. QoS 1 đảm bảo ít nhất một lần giao, nên phía nhận cần chịu được message trùng. |
| 35 | \`    eventBus.emit("mqtt-status", { connected: true });\` | Phát sự kiện nội bộ mqtt-status, báo các thành phần đang nghe rằng MQTT đã kết nối. |
| 36 | \`  });\` | Đóng callback connect và lời gọi on. |
| 37 | \`  client.on("reconnect", () => console.log(...));\` | Khi thư viện bắt đầu thử kết nối lại, in log. Đây là arrow function ngắn chỉ có một lệnh. |
| 38 | \`  client.on("error", (error) => console.error(...));\` | Nghe lỗi MQTT; tham số error chứa đối tượng lỗi, error.message là nội dung lỗi. |
| 39 | \`  client.on("close", () => eventBus.emit(...));\` | Khi kết nối đóng, phát mqtt-status với connected=false. |
| 40 | *(trống)* | Tách event kết nối khỏi event nhận message. |
| 41 | \`  client.on("message", async (topic, buffer) => {\` | Đăng ký xử lý mỗi message nhận được. Callback async vì bên trong có thao tác await lưu database. topic là tên kênh; buffer là dữ liệu byte nhận về. |
| 42 | \`    try {\` | Bắt đầu vùng thử. Nếu parse hoặc xử lý dữ liệu lỗi, catch bên dưới sẽ nhận thay vì làm văng lỗi khỏi callback. |
| 43 | \`      const topicPrefix = env.mqttTopicPrefix + "/";\` | Tạo phần đầu topic kèm dấu / để kiểm tra và cắt chính xác tiền tố. |
| 44 | \`      if (!topic.startsWith(topicPrefix)) return;\` | Nếu topic không bắt đầu bằng prefix hợp lệ thì bỏ qua message. startsWith kiểm tra chuỗi đầu. |
| 45 | *(trống)* | Phân tách kiểm tra prefix và tách các cấp topic. |
| 46 | \`      const parts = topic.slice(topicPrefix.length).split("/");\` | Bỏ prefix khỏi topic rồi tách chuỗi tại dấu /. Kết quả là mảng, ví dụ [farm_01, device_01, telemetry]. |
| 47 | \`      if (parts.length !== 3) {\` | Kiểm tra sau prefix phải có đúng ba phần: farmId, deviceId, loại message. |
| 48 | \`        console.warn(..., topic);\` | Cảnh báo topic sai cấu trúc, đồng thời in topic để tìm lỗi. |
| 49 | \`        return;\` | Dừng xử lý message không đúng định dạng. |
| 50 | \`      }\` | Đóng if. |
| 51 | *(trống)* | Tách kiểm tra topic khỏi việc lấy từng phần. |
| 52 | \`      const [farmId, deviceId, kind] = parts;\` | Array destructuring: lấy phần tử 1, 2, 3 trong mảng parts vào ba biến. kind có thể là telemetry/status/alerts. |
| 53 | \`      const payload = JSON.parse(buffer.toString());\` | Chuyển Buffer thành chuỗi rồi parse JSON thành object JavaScript. Nếu JSON sai, JSON.parse ném lỗi và catch ngoài bắt được. |
| 54 | *(trống)* | Tách parse dữ liệu khỏi kiểm tra định danh. |
| 55 | \`      if (payload.farmId && payload.farmId !== farmId) {\` | Nếu payload có farmId nhưng khác farmId trong topic thì xem message không khớp. |
| 56 | \`        console.warn(..., topic);\` | Ghi cảnh báo message sai nông trại. |
| 57 | \`        return;\` | Bỏ message sai định danh. |
| 58 | \`      }\` | Đóng if. |
| 59 | \`      if (payload.deviceId && payload.deviceId !== deviceId) {\` | Kiểm tra deviceId trong JSON có mâu thuẫn với deviceId trong topic không. |
| 60 | \`        console.warn(..., topic);\` | Ghi log sai thiết bị. |
| 61 | \`        return;\` | Dừng xử lý message sai thiết bị. |
| 62 | \`      }\` | Đóng if. |
| 63 | *(trống)* | Tách xác thực định danh khỏi phân loại message. |
| 64 | \`      if (kind === "telemetry") {\` | Nếu phần cuối topic là telemetry thì xử lý dữ liệu cảm biến. \`===\` so sánh nghiêm ngặt. |
| 65 | \`        try {\` | Bắt đầu try riêng để lỗi một telemetry không làm ảnh hưởng listener MQTT. |
| 66 | \`          await ingestTelemetry({ ...payload, farmId, deviceId });\` | Gọi hàm ingestTelemetry và chờ hoàn tất. Spread payload sao chép các trường JSON; farmId/deviceId từ topic đặt sau nên ghi đè giá trị cùng tên trong payload. |
| 67 | \`        } catch (error) {\` | Bắt lỗi validation/lưu dữ liệu của riêng telemetry. |
| 68 | \`          const details = Array.isArray(error.details) ? error.details.join("; ") : error.message;\` | Nếu error.details là mảng thì nối các lỗi thành một chuỗi bằng ;. Nếu không thì lấy error.message. |
| 69 | \`          console.warn(..., details);\` | Ghi cảnh báo telemetry không hợp lệ kèm topic và lý do. |
| 70 | \`        }\` | Đóng catch bên trong. |
| 71 | \`      } else if (kind === "status") {\` | Nếu không phải telemetry nhưng kind là status, xử lý trạng thái thiết bị. else if là nhánh điều kiện kế tiếp. |
| 72 | \`        const online = payload.online !== false;\` | Chỉ xem offline khi payload.online đúng bằng boolean false; thiếu field hoặc giá trị khác false được hiểu online. |
| 73 | \`        const statusAt = new Date();\` | Lấy thời điểm Backend nhận status. |
| 74 | \`        const device = await upsertDevice({\` | Gọi lưu/cập nhật thiết bị, chờ database/store hoàn tất. |
| 75 | \`          ...payload,\` | Sao chép các trường status gửi lên vào object cập nhật. |
| 76 | \`          farmId,\` | Dùng farmId đã lấy từ topic. |
| 77 | \`          deviceId,\` | Dùng deviceId lấy từ topic. |
| 78 | \`          online,\` | Ghi trạng thái online đã chuẩn hóa. |
| 79 | \`          lastStatusAt: statusAt,\` | Lưu thời điểm nhận status gần nhất. |
| 80 | \`          ...(online\` | Bắt đầu spread có điều kiện: chọn object tùy theo online. |
| 81 | \`            ? { lastSeenAt: statusAt, offlineAt: null }\` | Nếu online, cập nhật lần cuối nhìn thấy thiết bị và xóa thời điểm offline. |
| 82 | \`            : { offlineAt: statusAt })\` | Nếu offline, ghi offlineAt. Dấu ) đóng toán tử và biểu thức spread. |
| 83 | \`        });\` | Đóng object, lời gọi upsertDevice và câu lệnh. |
| 84 | \`        eventBus.emit("device-status", device);\` | Phát sự kiện trạng thái mới cho các phần khác của Backend. |
| 85 | \`        console.log(...);\` | In mã thiết bị và chữ ONLINE/OFFLINE để theo dõi. |
| 86 | \`      } else if (kind === "alerts") {\` | Nhánh xử lý topic alerts. |
| 87 | \`        const alert = await createAlert({\` | Tạo cảnh báo mới trong store/database và chờ kết quả. |
| 88 | \`          ...payload, farmId, deviceId, status: "open",\` | Sao chép payload, sau đó dùng định danh từ topic và đặt cảnh báo mới ở trạng thái open. |
| 89 | \`          severity: payload.severity || "warning",\` | Dùng mức độ payload gửi lên; nếu không có thì mặc định warning. |
| 90 | \`          createdAt: new Date()\` | Ghi thời điểm Backend tạo cảnh báo. |
| 91 | \`        });\` | Đóng object và lời gọi createAlert. |
| 92 | \`        eventBus.emit("alert", alert);\` | Phát sự kiện alert để thành phần thông báo/giao diện có thể phản ứng. |
| 93 | \`      }\` | Đóng chuỗi if/else if phân loại kind. |
| 94 | \`    } catch (error) {\` | Bắt lỗi ngoài cùng như JSON sai hoặc lỗi bất ngờ khi xử lý message. |
| 95 | \`      console.error(..., error.message);\` | Ghi lỗi đầy đủ hơn vào terminal. |
| 96 | \`    }\` | Đóng catch ngoài. |
| 97 | \`  });\` | Đóng callback message và đăng ký listener. |
| 98 | \`  return client;\` | Trả MQTT client để nơi gọi có thể giữ/tham chiếu client. |
| 99 | \`}\` | Đóng hàm startMqtt. |
| 100 | *(trống)* | Tách hàm nhận dữ liệu khỏi hàm gửi lệnh. |
| 101 | \`export function publishControl(farmId, deviceId, command) {\` | Khai báo hàm export để gửi lệnh. Ba tham số: mã farm, mã thiết bị, object command. |
| 102 | \`  if (!client?.connected) return Promise.resolve(false);\` | Nếu client chưa tồn tại hoặc chưa connected thì trả Promise đã hoàn tất với false. Optional chaining tránh lỗi khi client null. |
| 103 | \`  const topic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/control";\` | Ghép topic đích cho lệnh control của đúng farm/device. |
| 104 | \`  return new Promise((resolve) => {\` | Tạo Promise mới để biến callback của thư viện MQTT thành dạng Promise mà có thể await. resolve là hàm dùng để hoàn tất Promise. |
| 105 | \`    client.publish(topic, JSON.stringify(command), { qos: 1, retain: false }, (error) => resolve(!error));\` | Gửi lên topic; JSON.stringify đổi object command thành chuỗi JSON. QoS 1 yêu cầu giao ít nhất một lần; retain=false nghĩa broker không giữ lệnh cũ để phát lại cho thiết bị mới kết nối. Callback nhận error; \`!error\` thành true nếu không có lỗi, false nếu có lỗi. |
| 106 | \`  });\` | Đóng callback Promise và kết thúc Promise constructor. |
| 107 | \`}\` | Đóng hàm publishControl. |

## Hiểu luồng bằng lời

ESP32 publish telemetry → broker chuyển message cho Backend → Backend tách topic, đọc JSON → kiểm tra farm/device → gọi ingestTelemetry → lưu số đo và cảnh báo. Khi App gửi lệnh, Backend gọi publishControl để gửi message đến topic control của đúng thiết bị.

| 108 | *(dòng trống cuối file)* | Dòng trống cuối file: không thực thi lệnh; chỉ kết thúc file. |

**Đã giải thích 108 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**