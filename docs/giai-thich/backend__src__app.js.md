- File nguồn: `backend/src/app.js`
- SHA nguồn: `602e3cf035742a43e4db9f4714e0139ba54b4b0e`
- Số dòng nguồn: 48

# Giải thích từng dòng: backend/src/app.js

File này cấu hình ứng dụng Express. Hãy hình dung Express là quầy tiếp nhận: Mobile gửi yêu cầu đến một địa chỉ API, Express chọn đúng route để xử lý và trả JSON.

| Dòng | Code gốc | Giải thích dễ hiểu |
|---:|---|---|
| 1 | \`import express from "express";\` | Lấy thư viện Express. Express giúp tạo API server mà không phải tự xử lý HTTP thủ công. |
| 2 | \`import cors from "cors";\` | Lấy middleware CORS, cho phép kiểm soát website/app nào được phép gọi API từ trình duyệt. |
| 3 | \`import helmet from "helmet";\` | Lấy middleware Helmet để thêm các HTTP security headers cơ bản. |
| 4 | \`import morgan from "morgan";\` | Lấy middleware ghi log yêu cầu HTTP, ví dụ GET /health, POST /telemetry. |
| 5 | \`import { env } from "./config/env.js";\` | Lấy cấu hình đã chuẩn hóa từ file env.js. |
| 6 | \`import healthRoutes from "./routes/health.routes.js";\` | Lấy nhóm route kiểm tra sức khỏe Backend. |
| 7 | \`import farmRoutes from "./routes/farm.routes.js";\` | Lấy nhóm API liên quan nông trại: tổng quan, lịch sử đọc cảm biến. |
| 8 | \`import deviceRoutes from "./routes/device.routes.js";\` | Lấy nhóm API liệt kê thiết bị và điều khiển bơm/quạt. |
| 9 | \`import alertRoutes from "./routes/alert.routes.js";\` | Lấy nhóm API đọc và xác nhận cảnh báo. |
| 10 | \`import telemetryRoutes from "./routes/telemetry.routes.js";\` | Lấy route nhận dữ liệu cảm biến gửi lên bằng HTTP (chủ yếu dùng cho simulator). |
| 11 | *(dòng trống)* | Phân cách phần import với phần tạo ứng dụng. |
| 12 | \`const app = express();\` | Gọi Express để tạo một ứng dụng. \`app\` là đối tượng chính dùng cấu hình middleware và route. \`const\` không cho gán app sang biến khác. |
| 13 | *(dòng trống)* | Tách phần khởi tạo app khỏi phần cấu hình phản hồi HTTP. |
| 14 | \`// API polling from the mobile app must return JSON consistently.\` | Comment: ghi chú rằng Mobile gọi API định kỳ (polling) và cần nhận phản hồi JSON ổn định. Comment không chạy. |
| 15 | \`// Disable conditional ETag responses so clients do not receive body-less 304 responses.\` | Comment giải thích lý do tắt ETag: tránh trường hợp client nhận HTTP 304 không có phần thân JSON trong cách polling hiện tại. |
| 16 | \`app.disable("etag");\` | Gọi phương thức disable để tắt ETag của Express. ETag là mã nhận diện phiên bản nội dung HTTP để cache. |
| 17 | \`app.use((_req, res, next) => {\` | Đăng ký middleware chạy trên các request. \`_req\` là request nhưng không dùng nên đặt dấu gạch dưới; \`res\` là response; \`next\` là hàm chuyển sang middleware tiếp theo. Hàm mũi tên bắt đầu bằng \`() =>\` và \`{\` mở thân hàm. |
| 18 | \`  res.setHeader("Cache-Control", "no-store");\` | Đặt HTTP header yêu cầu client/proxy không lưu phản hồi vào cache. \`res\` là đối tượng trả lời; \`setHeader\` là phương thức đặt header. |
| 19 | \`  next();\` | Gọi hàm next để Express tiếp tục chạy middleware/route kế tiếp. Nếu không gọi next hoặc không gửi response thì request có thể bị treo. |
| 20 | \`});\` | Đóng callback middleware, đóng lời gọi app.use và kết thúc câu lệnh. |
| 21 | *(dòng trống)* | Tách middleware cache khỏi nhóm middleware bảo mật và xử lý request. |
| 22 | \`app.use(helmet());\` | Tạo Helmet middleware rồi đăng ký vào Express. Nó thêm một số header bảo mật mặc định. |
| 23 | \`app.use(cors({ origin: env.corsOrigin }));\` | Tạo CORS middleware. Object \`{ origin: ... }\` là cấu hình; \`env.corsOrigin\` quyết định nguồn nào được phép gọi. |
| 24 | \`app.use(express.json({ limit: "64kb" }));\` | Đăng ký bộ đọc JSON. Khi client gửi body JSON, middleware phân tích thành object để route dùng qua \`req.body\`. Giới hạn body là 64 KB để tránh payload quá lớn. |
| 25 | \`if (env.nodeEnv !== "test") app.use(morgan("dev"));\` | Chỉ bật log Morgan khi không chạy môi trường test. \`!==\` nghĩa là “không bằng nghiêm ngặt”. \`morgan("dev")\` tạo middleware log dạng dễ đọc cho developer. |
| 26 | *(dòng trống)* | Tách middleware chung khỏi khai báo tiền tố API. |
| 27 | \`const prefix = "/api/v1";\` | Tạo hằng chuỗi chứa tiền tố phiên bản API. Tất cả endpoint phía dưới bắt đầu bằng /api/v1. |
| 28 | \`app.use(prefix + "/health", healthRoutes);\` | Gắn nhóm healthRoutes vào đường dẫn /api/v1/health. \`+\` nối chuỗi. Route con tự định nghĩa phần đường dẫn phía sau. |
| 29 | \`app.use(prefix + "/farms", farmRoutes);\` | Gắn các route nông trại vào /api/v1/farms. |
| 30 | \`app.use(prefix + "/devices", deviceRoutes);\` | Gắn route thiết bị vào /api/v1/devices. |
| 31 | \`app.use(prefix + "/alerts", alertRoutes);\` | Gắn route cảnh báo vào /api/v1/alerts. |
| 32 | \`app.use(prefix + "/telemetry", telemetryRoutes);\` | Gắn route nhận telemetry vào /api/v1/telemetry. |
| 33 | *(dòng trống)* | Tách route hợp lệ khỏi xử lý đường dẫn không tồn tại. |
| 34 | \`app.use((_req, res) => {\` | Middleware cuối dành cho request không khớp route nào. Nhận request và response; không cần next vì sẽ gửi response ngay. |
| 35 | \`  res.status(404).json({ success: false, message: "Khong tim thay API." });\` | Đặt HTTP status 404 (không tìm thấy), rồi trả JSON. \`status(404)\` và \`json(...)\` là các phương thức nối tiếp. Object có success=false và message mô tả lỗi. |
| 36 | \`});\` | Đóng callback và lời gọi app.use. |
| 37 | *(dòng trống)* | Tách xử lý 404 khỏi middleware xử lý lỗi. |
| 38 | \`app.use((error, _req, res, _next) => {\` | **Error-handling middleware** của Express có 4 tham số. Express nhận diện middleware xử lý lỗi qua đủ 4 tham số này. \`error\` là lỗi, \`res\` là response; request và next không dùng nên có dấu gạch dưới. |
| 39 | \`  const status = Number(error.status) || 500;\` | Tạo hằng status. \`Number()\` chuyển error.status thành số; \`|| 500\` dùng 500 nếu giá trị bên trái là falsy/không hợp lệ. HTTP 500 nghĩa là lỗi máy chủ. |
| 40 | \`  res.status(status).json({\` | Bắt đầu trả phản hồi JSON với mã HTTP lấy ở dòng 39. Dấu \`{\` mở object dữ liệu trả về. |
| 41 | \`    success: false,\` | Thuộc tính JSON success có giá trị false, báo yêu cầu không thành công. |
| 42 | \`    message: error.message || "Loi he thong.",\` | Thuộc tính message lấy nội dung lỗi; nếu không có thì dùng thông báo dự phòng. |
| 43 | \`    ...(error.details ? { details: error.details } : {})\` | **Spread có điều kiện.** Nếu error.details có giá trị thì trải object \`{ details: ... }\` vào object phản hồi; nếu không thì trải object rỗng. Dấu \`...\` là spread syntax. Dấu \`?\` và \`:\` tạo toán tử ba ngôi. |
| 44 | \`  });\` | Đóng object JSON, gọi json và kết thúc câu lệnh. |
| 45 | \`});\` | Đóng middleware xử lý lỗi và lời gọi app.use. |
| 46 | *(dòng trống)* | Phân cách phần cấu hình và phần export. |
| 47 | \`export default app;\` | Xuất app làm giá trị mặc định của module. File server.js import đối tượng này để gắn vào HTTP server. |

## Luồng xử lý một request

Request từ Mobile đi qua middleware theo thứ tự: tắt ETag → đặt Cache-Control → Helmet → CORS → đọc JSON → Morgan → route tương ứng. Nếu không route nào khớp thì trả 404. Nếu route ném lỗi/chuyển lỗi thì middleware cuối tạo JSON lỗi.

| 48 | *(dòng trống cuối file)* | Dòng trống cuối file: không chạy lệnh; chỉ là dòng định dạng kết thúc file. |

**Đã giải thích 48 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**