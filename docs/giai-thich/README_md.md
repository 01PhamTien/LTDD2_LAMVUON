- File nguồn: `README.md`
- SHA nguồn: `e8396cce9df08f62b56b0f6822a33739e1b0a74e`
- Số dòng nguồn: 104

# Hướng dẫn đọc từng dòng: README.md

File này thuộc nhóm cấu hình/tài liệu. Không phải dòng nào cũng là lệnh chạy; bảng dưới giải thích vai trò từng dòng trong công cụ hoặc quy trình dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `# Smart Farm - LTDD2_LAMVUON` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 2 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 3 | `Ứng dụng di động quản lý nông trại thông minh, phát triển theo nguyên tắc **Simulation First - Hardware Ready**.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 4 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 5 | `- Hiện tại: mô phỏng ESP32 và cảm biến bằng Wokwi hoặc Node.js Simulator.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 6 | `- Phần cứng mục tiêu: ESP32, DHT11, cảm biến độ ẩm đất điện dung, cảm biến lửa AO, PIR, relay 2 kênh, máy bơm 5V và quạt 5V.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 7 | `- Không dùng cảm biến khí gas trong cấu hình hiện tại.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 8 | `- Khi có thiết bị: thay nguồn dữ liệu bằng ESP32 thật, giữ nguyên MQTT Topic, JSON Schema, Backend và Mobile App.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 9 | `- Nhánh phát triển: **phat-trien**.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 10 | `- Nhánh phát hành: **main** (không phát triển trực tiếp).` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 11 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 12 | `## Kiến trúc` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 13 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 14 | `~~~text` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 15 | `ESP32 / Wokwi / Node.js Simulator` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 16 | `\\| MQTT over TLS` | Một hàng trong bảng Markdown, trình bày trường, endpoint, cấu hình hoặc kết quả. |
| 17 | `v` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 18 | `HiveMQ Cloud` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 19 | `\\| MQTT Subscriber` | Một hàng trong bảng Markdown, trình bày trường, endpoint, cấu hình hoặc kết quả. |
| 20 | `v` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 21 | `Node.js + Express` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 22 | `- Validate telemetry` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 23 | `- Alert rules` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 24 | `- MongoDB / in-memory` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 25 | `- REST API` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 26 | `- Firebase Admin (optional)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 27 | `\\| REST polling` | Một hàng trong bảng Markdown, trình bày trường, endpoint, cấu hình hoặc kết quả. |
| 28 | `v` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 29 | `React Native / Expo SDK 57` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 30 | `- Dashboard` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 31 | `- Sensors` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 32 | `- Devices` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 33 | `- Alerts` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 34 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 35 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 36 | `## Cấu trúc` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 37 | `- backend/: Node.js API, MQTT, rule cảnh báo, lưu trữ, simulator và test.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 38 | `- mobile/: React Native dùng Expo SDK 57.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 39 | `- wokwi/: sơ đồ mạch và firmware ESP32 mô phỏng.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 40 | `- docs/: kiến trúc, MQTT contract, API, hướng dẫn chạy và kiểm thử.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 41 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 42 | `## Chạy nhanh Backend` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 43 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 44 | `cd backend` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 45 | `cp .env.example .env` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 46 | `npm install` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 47 | `npm run dev` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 48 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 49 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 50 | `Mở terminal thứ hai:` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 51 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 52 | `cd backend` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 53 | `npm run simulate` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 54 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 55 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 56 | `## Chạy Mobile` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 57 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 58 | `cd mobile` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 59 | `cp .env.example .env` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 60 | `npm install` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 61 | `npx expo start` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 62 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 63 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 64 | `Trên điện thoại thật, thay API URL trong mobile/.env thành IPv4 LAN của máy tính. Dự án dùng Expo SDK 57.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 65 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 66 | `## Chạy bằng Docker` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 67 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 68 | `cp .env.docker.example .env` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 69 | `docker compose --profile demo up --build -d` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 70 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 71 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 72 | `## Kiểm thử` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 73 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 74 | `cd backend` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 75 | `npm test` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 76 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 77 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 78 | `## Tài liệu` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 79 | `- [Hướng dẫn chạy dự án](docs/CHAY_DU_AN.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 80 | `- [Các bước người dùng cần thực hiện](docs/CONG_VIEC_NGUOI_DUNG.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 81 | `- [Hướng dẫn phần cứng và sơ đồ đấu dây](docs/PHAN_CUNG_SMART_FARM.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 82 | `- [Kiến trúc](docs/ARCHITECTURE.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 83 | `- [Hợp đồng MQTT](docs/HOP_DONG_MQTT.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 84 | `- [REST API](docs/API.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 85 | `- [Quy trình Git](docs/DEVELOPMENT_WORKFLOW.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 86 | `- [Kế hoạch kiểm thử](docs/KE_HOACH_KIEM_THU.md)` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 87 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 88 | `## Giới hạn hiện tại` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 89 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 90 | `- API chưa có đăng nhập/phân quyền; chỉ dùng local/demo, chưa mở công khai.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 91 | `- Điều khiển máy bơm/quạt hiện là thủ công; chưa bật tự động hóa.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 92 | `- Remote FCM trên Android cần development build; Expo Go SDK 57 dùng để chạy UI và local notification.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 93 | `- MongoDB, HiveMQ, Firebase và Wokwi cần cấu hình credential riêng; không commit secrets.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 94 | `- Cảm biến lửa hobby chỉ phục vụ mô hình học tập, không thay thiết bị báo cháy đạt chuẩn.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 95 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 96 | `Không merge nhánh phat-trien vào main cho đến khi hoàn tất kiểm thử end-to-end và người dùng xác nhận.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 97 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 98 | `## Tiến độ phần cứng thật` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 99 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 100 | `- GPIO đã kiểm thử: DHT11=17, Soil=35, Flame=33, PIR=27, máy bơm=26, quạt=25.` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 101 | `- Bốn cảm biến và hai tải đã được người dùng kiểm thử riêng trên ESP32 thật.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 102 | `- Firmware vật lý dùng wokwi/secrets.esp32.example.h làm mẫu cấu hình; không commit secrets.h.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 103 | `- Xem [tiến độ phần cứng và các việc còn lại](docs/TIEN_DO_PHAN_CUNG.md).` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 104 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |

**Đã lập mục giải thích cho 104 dòng vật lý.**