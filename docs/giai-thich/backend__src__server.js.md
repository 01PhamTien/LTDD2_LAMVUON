- File nguồn: `backend/src/server.js`
- SHA nguồn: `567d55afde4de01966c2c899d3def2e2f74fe3bd`
- Số dòng nguồn: 24

# Giải thích từng dòng: backend/src/server.js

File này là “nút khởi động” Backend. Nó nạp cấu hình, tạo HTTP server, kết nối database/MQTT, mở cổng cho Mobile App và xử lý tắt server an toàn.

| Dòng | Code gốc | Giải thích dễ hiểu |
|---:|---|---|
| 1 | \`import "dotenv/config";\` | **Import có tác dụng phụ.** Nạp dotenv và tự đọc file \`.env\`, đưa các biến như PORT, MQTT_URL vào \`process.env\`. Không có tên biến ở đầu vì chỉ cần chạy việc nạp cấu hình. |
| 2 | \`import { createServer } from "node:http";\` | **Import named export.** Lấy hàm \`createServer\` từ thư viện HTTP có sẵn của Node.js. Hàm này tạo máy chủ nhận yêu cầu HTTP. Dấu \`{ }\` nghĩa là lấy đúng thành phần có tên createServer. |
| 3 | \`import app from "./app.js";\` | **Import default export.** Lấy ứng dụng Express được khai báo trong app.js. Đường dẫn \`./\` nghĩa là file cùng thư mục với server.js. |
| 4 | \`import { env } from "./config/env.js";\` | Lấy đối tượng cấu hình env đã đọc và chuẩn hóa biến môi trường. Sau này dùng \`env.port\` để biết server mở cổng nào. |
| 5 | \`import { connectDatabase } from "./config/database.js";\` | Lấy hàm kết nối MongoDB. Đây là hàm riêng dự án viết, không phải hàm có sẵn của Node. |
| 6 | \`import { startMqtt } from "./services/mqtt.service.js";\` | Lấy hàm khởi động MQTT client để Backend nhận telemetry/status và gửi lệnh xuống ESP32. |
| 7 | *(dòng trống)* | Chỉ để chia nhóm import và phần chạy chương trình; không làm chương trình thực hiện hành động. |
| 8 | \`const server = createServer(app);\` | **Khai báo hằng.** \`const\` tạo biến không thể gán sang giá trị khác; \`server\` là tên biến; \`createServer(app)\` gọi hàm tạo HTTP server và gắn ứng dụng Express vào server đó. |
| 9 | \`await connectDatabase();\` | **Gọi hàm bất đồng bộ.** \`await\` chờ kết quả kết nối database trước khi chạy dòng tiếp theo. \`connectDatabase()\` trả về Promise. Dòng này nằm ở cấp cao nhất của ES module nên dùng top-level await. |
| 10 | \`startMqtt();\` | Gọi hàm kết nối MQTT. Hàm bắt đầu chạy client MQTT và đăng ký các sự kiện kết nối, nhận tin nhắn. Không có \`await\` vì hàm được thiết kế khởi động client và tiếp tục chạy nền. |
| 11 | *(dòng trống)* | Tách phần khởi tạo dịch vụ khỏi phần mở cổng HTTP. |
| 12 | \`server.listen(env.port, () => {\` | **Gọi phương thức listen.** Yêu cầu server bắt đầu lắng nghe ở cổng \`env.port\`. Tham số thứ hai là callback: hàm mũi tên \`() => { }\` chạy khi server đã mở cổng thành công. Dấu \`{\` bắt đầu thân callback. |
| 13 | \`  console.log("[API] Smart Farm Backend dang chay tai http://localhost:" + env.port + "/api/v1");\` | **Ghi log.** \`console.log\` in thông báo ra terminal. Dấu \`+\` nối chuỗi với giá trị cổng, ví dụ 3000. URL cho biết địa chỉ API khi chạy trên máy này. |
| 14 | \`});\` | \`}\` đóng callback ở dòng 12; \`)\` đóng lời gọi listen; \`;\` kết thúc câu lệnh. |
| 15 | *(dòng trống)* | Ngăn cách phần mở server và phần xử lý tắt server. |
| 16 | \`function shutdown(signal) {\` | **Khai báo hàm thường.** \`function\` tạo hàm; \`shutdown\` là tên; \`signal\` là tham số chứa tín hiệu hệ điều hành gửi đến; \`{\` bắt đầu thân hàm. Hàm này dọn dẹp khi người dùng dừng chương trình. |
| 17 | \`  console.log("[Server] Nhan " + signal + ", dang dong...");\` | In tín hiệu nhận được, thường là SIGINT hoặc SIGTERM. \`signal\` được ghép vào chuỗi để biết vì sao server đang tắt. |
| 18 | \`  server.close(() => process.exit(0));\` | Gọi \`server.close\` để ngừng nhận kết nối mới và chờ kết nối đang xử lý kết thúc. Callback gọi \`process.exit(0)\`: thoát tiến trình với mã 0, nghĩa là thoát bình thường. |
| 19 | \`  setTimeout(() => process.exit(1), 10000).unref();\` | **Đặt bộ hẹn giờ dự phòng.** \`setTimeout\` đợi 10.000 ms (10 giây), rồi gọi \`process.exit(1)\` để buộc thoát nếu đóng server bị treo. \`unref()\` nói với Node rằng riêng bộ hẹn giờ này không nên giữ tiến trình sống. Mã 1 biểu thị thoát do lỗi/không hoàn tất bình thường. |
| 20 | \`}\` | Đóng thân hàm shutdown. |
| 21 | *(dòng trống)* | Tách hàm shutdown khỏi các đăng ký sự kiện. |
| 22 | \`process.on("SIGINT", () => shutdown("SIGINT"));\` | **Đăng ký event listener.** \`process\` đại diện tiến trình Node; \`.on\` đăng ký nghe sự kiện. SIGINT thường xuất hiện khi nhấn Ctrl+C. Khi nhận, callback gọi shutdown và truyền tên tín hiệu. |
| 23 | \`process.on("SIGTERM", () => shutdown("SIGTERM"));\` | Tương tự dòng 22 nhưng nghe SIGTERM, thường do hệ điều hành, Docker hoặc nền tảng triển khai yêu cầu tiến trình dừng. |
| 24 | *(dòng trống cuối file)* | Dòng kết thúc file, chỉ định dạng. |

## Thuật ngữ trong file

- **Node.js process**: tiến trình đang chạy chương trình JavaScript.
- **HTTP server**: chương trình nhận yêu cầu từ App/Browser qua HTTP.
- **Callback**: hàm được truyền vào hàm khác để chạy khi một sự kiện xảy ra.
- **Promise / async**: cơ chế biểu diễn công việc chưa xong ngay, ví dụ kết nối MongoDB.
- **Exit code 0**: thoát bình thường; **exit code 1**: thoát do lỗi hoặc bị buộc dừng.

## Luồng chạy thực tế

1. Nạp .env.
2. Import ứng dụng Express và các dịch vụ.
3. Tạo HTTP server.
4. Chờ database kết nối.
5. Khởi động MQTT.
6. Mở cổng API.
7. Khi tắt máy, đóng server gọn gàng.

| 24 | *(dòng trống cuối file)* | Dòng trống cuối file: không thực thi lệnh; chỉ kết thúc file và giữ định dạng. |

**Đã giải thích 24 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**