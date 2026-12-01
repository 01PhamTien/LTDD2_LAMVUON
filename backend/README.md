# Backend Smart Farm

Node.js 22.13+, Express 5, MQTT, MongoDB tùy chọn và Firebase Admin tùy chọn.

## Cài đặt trực tiếp
~~~bash
cp .env.example .env
npm install
npm run dev
~~~

## Scripts
- npm run dev: chạy server và tự reload.
- npm start: chạy server.
- npm run simulate: tạo dữ liệu tự động.
- npm run simulate -- fire: chạy riêng kịch bản cháy.
- npm test: chạy kiểm thử bằng node:test.
- npm run check: kiểm tra cú pháp entry point.

## Docker
Từ thư mục gốc repository:
~~~bash
docker compose up --build -d mongo backend
docker compose --profile demo up --build -d
~~~

## Chế độ không cần dịch vụ ngoài

Nếu bỏ trống MONGODB_URI và MQTT_URL:
- API chạy bằng in-memory store.
- Simulator gửi HTTP tới API.
- Lệnh điều khiển cập nhật trạng thái mô phỏng trong bộ nhớ.
- Dữ liệu mất khi khởi động lại Backend.

## MongoDB
Điền MONGODB_URI trong .env. Backend vẫn chạy bằng in-memory store nếu MongoDB không sẵn sàng.

## HiveMQ
MQTT_URL có dạng mqtts://<cluster-host>:8883. Điền username/password riêng vào .env. Firmware Wokwi dùng cùng broker và credential.

## Firebase Admin
FIREBASE_SERVICE_ACCOUNT_JSON nhận toàn bộ nội dung JSON service account dưới dạng một dòng. Không commit thông tin này. Backend chỉ gửi FCM nếu đã có token thiết bị và service account.

## API
Xem docs/API.md và docs/HOP_DONG_MQTT.md ở thư mục gốc.
