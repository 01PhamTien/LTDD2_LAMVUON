# Smart Farm - LTDD2_LAMVUON

Ứng dụng di động quản lý nông trại thông minh, phát triển theo nguyên tắc **Simulation First - Hardware Ready**.

- Hiện tại: mô phỏng ESP32 và cảm biến bằng Wokwi hoặc Node.js Simulator.
- Khi có thiết bị: thay nguồn dữ liệu bằng ESP32 thật, giữ nguyên MQTT Topic, JSON Schema, Backend và Mobile App.
- Nhánh phát triển: **phat-trien**.
- Nhánh phát hành: **main** (không phát triển trực tiếp).

## Kiến trúc

~~~text
Wokwi ESP32 / Node.js Simulator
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

## Chạy Backend

Yêu cầu Node.js 22 trở lên.

~~~bash
cd backend
cp .env.example .env
npm install
npm run dev
~~~

API mặc định: http://localhost:3000/api/v1

## Chạy mô phỏng không cần phần cứng

Mở terminal thứ hai:

~~~bash
cd backend
npm run simulate
~~~

Simulator tự luân phiên kịch bản bình thường, nhiệt độ cao, đất khô, khí gas, cháy và xâm nhập. Nếu chưa cấu hình MQTT, dữ liệu được gửi qua HTTP tới Backend.

## Chạy Mobile App

~~~bash
cd mobile
cp .env.example .env
npm install
npx expo start
~~~

Ứng dụng được ghim Expo SDK 57 / React Native 0.86. Trên điện thoại thật, đổi địa chỉ API trong mobile/.env thành IPv4 LAN của máy tính, ví dụ http://192.168.1.10:3000/api/v1.

## Kiểm thử

~~~bash
cd backend
npm test
~~~

## Tài liệu

- [Hướng dẫn chạy dự án](docs/CHAY_DU_AN.md)
- [Kiến trúc](docs/ARCHITECTURE.md)
- [Hợp đồng MQTT](docs/HOP_DONG_MQTT.md)
- [REST API](docs/API.md)
- [Quy trình Git](docs/DEVELOPMENT_WORKFLOW.md)
- [Kế hoạch kiểm thử](docs/KE_HOACH_KIEM_THU.md)

## Lưu ý

Expo Go phải cùng SDK với dự án. Local notifications có thể kiểm thử trong Expo Go; remote push notification trên Android cần development build. HiveMQ, MongoDB, Firebase và Wokwi cần được cấu hình riêng bằng secret, không commit lên GitHub.

Đây là nền tảng phần mềm ban đầu; chưa coi là kiểm thử end-to-end cho đến khi hoàn thành checklist trong docs/KE_HOACH_KIEM_THU.md.
