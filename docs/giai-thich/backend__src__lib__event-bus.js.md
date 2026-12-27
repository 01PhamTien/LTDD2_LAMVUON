- File nguồn: `backend/src/lib/event-bus.js`
- SHA nguồn: `a8581787536e5fa711c59acf1968babf3c73d775`
- Số dòng nguồn: 5

# Giải thích từng dòng: event-bus.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { EventEmitter } from "node:events";\` | Lấy lớp EventEmitter có sẵn của Node.js. Nó cho phép một phần code phát sự kiện và phần khác đăng ký nghe sự kiện. |
| 2 | *(trống)* | Dòng định dạng. |
| 3 | \`export const eventBus = new EventEmitter();\` | Tạo một EventEmitter dùng chung tên eventBus và export để các module import. \`new\` tạo đối tượng từ lớp. |
| 4 | \`eventBus.setMaxListeners(50);\` | Đặt ngưỡng cảnh báo số listener tối đa lên 50. Đây không phải giới hạn cứng; nó giảm cảnh báo giả khi nhiều module cùng nghe event. |
| 5 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Ví dụ:** service gọi \`eventBus.emit("alert", alert)\`; module khác có thể nghe event "alert" để gửi thông báo. Đây là event nội bộ Node.js, không phải MQTT.