# Smart Farm - LTDD2_LAMVUON

Ứng dụng di động quản lý nông trại thông minh, phát triển theo nguyên tắc **Simulation First - Hardware Ready**.

- Hiện tại: mô phỏng ESP32 và cảm biến bằng Wokwi hoặc Node.js Simulator.
- Phần cứng mục tiêu: ESP32, DHT11, cảm biến độ ẩm đất điện dung, cảm biến lửa AO, PIR, relay 2 kênh, máy bơm 5V và quạt 5V.
- Không dùng cảm biến khí gas trong cấu hình hiện tại.
- Khi có thiết bị: thay nguồn dữ liệu bằng ESP32 thật, giữ nguyên MQTT Topic, JSON Schema, Backend và Mobile App.
- Nhánh phát triển: **phat-trien**.
- Nhánh phát hành: **main** (không phát triển trực tiếp).

## Kiến trúc

~~~text
ESP32 / Wokwi / Node.js Simulator
             | MQTT over TLS
             v
         HiveMQ Cloud
             | MQTT Subscriber
             v
       Node.js + Express
       - Validate telemetry
       - Alert rules
       - MongoDB / in-memory
       - REST API
       - Firebase Admin (optional)
             | REST polling
             v
       React Native / Expo SDK 57
       - Dashboard
       - Sensors
       - Devices
       - Alerts
~~~

## Cấu trúc
- backend/: Node.js API, MQTT, rule cảnh báo, lưu trữ, simulator và test.
- mobile/: React Native dùng Expo SDK 57.
- wokwi/: sơ đồ mạch và firmware ESP32 mô phỏng.
- docs/: kiến trúc, MQTT contract, API, hướng dẫn chạy và kiểm thử.

## Chạy nhanh Backend
~~~bash
cd backend
cp .env.example .env
npm install
npm run dev
~~~

Mở terminal thứ hai:
~~~bash
cd backend
npm run simulate
~~~

## Chạy Mobile
~~~bash
cd mobile
cp .env.example .env
npm install
npx expo start
~~~

Trên điện thoại thật, thay API URL trong mobile/.env thành IPv4 LAN của máy tính. Dự án dùng Expo SDK 57.

## Chạy bằng Docker
~~~bash
cp .env.docker.example .env
docker compose --profile demo up --build -d
~~~

## Kiểm thử
~~~bash
cd backend
npm test
~~~

## Tài liệu
- [Hướng dẫn chạy dự án](docs/CHAY_DU_AN.md)
- [Các bước người dùng cần thực hiện](docs/CONG_VIEC_NGUOI_DUNG.md)
- [Hướng dẫn phần cứng và sơ đồ đấu dây](docs/PHAN_CUNG_SMART_FARM.md)
- [Kiến trúc](docs/ARCHITECTURE.md)
- [Hợp đồng MQTT](docs/HOP_DONG_MQTT.md)
- [REST API](docs/API.md)
- [Quy trình Git](docs/DEVELOPMENT_WORKFLOW.md)
- [Kế hoạch kiểm thử](docs/KE_HOACH_KIEM_THU.md)

## Giới hạn hiện tại

- API chưa có đăng nhập/phân quyền; chỉ dùng local/demo, chưa mở công khai.
- Điều khiển máy bơm/quạt hiện là thủ công; chưa bật tự động hóa.
- Remote FCM trên Android cần development build; Expo Go SDK 57 dùng để chạy UI và local notification.
- MongoDB, HiveMQ, Firebase và Wokwi cần cấu hình credential riêng; không commit secrets.
- Cảm biến lửa hobby chỉ phục vụ mô hình học tập, không thay thiết bị báo cháy đạt chuẩn.

Không merge nhánh phat-trien vào main cho đến khi hoàn tất kiểm thử end-to-end và người dùng xác nhận.

## Tiến độ phần cứng thật

- GPIO đã kiểm thử: DHT11=17, Soil=35, Flame=33, PIR=27, máy bơm=26, quạt=25.
- Bốn cảm biến và hai tải đã được người dùng kiểm thử riêng trên ESP32 thật.
- Firmware vật lý dùng wokwi/secrets.esp32.example.h làm mẫu cấu hình; không commit secrets.h.
- Xem [tiến độ phần cứng và các việc còn lại](docs/TIEN_DO_PHAN_CUNG.md).
