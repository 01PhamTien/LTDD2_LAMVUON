# REST API

Base URL mặc định: http://localhost:3000/api/v1

Thành công: { "success": true, "data": {} }.

## Health
- GET /health: trạng thái Backend, MQTT và Database.

## Nông trại
- GET /farms/{farmId}/overview: dữ liệu mới nhất, thiết bị và cảnh báo đang mở.
- GET /farms/{farmId}/readings?limit=50: lịch sử cảm biến.
- GET /farms/{farmId}/alerts?limit=50&status=open: lịch sử cảnh báo.

## Thiết bị
- GET /devices?farmId=farm_01: danh sách thiết bị.
- GET /devices/{deviceId}?farmId=farm_01: chi tiết thiết bị.
- POST /devices/{deviceId}/control: điều khiển máy bơm/quạt.
- PUT /devices/{deviceId}/push-token: đăng ký token FCM cho development build.

Payload điều khiển:
~~~json
{
  "farmId": "farm_01",
  "pumpOn": true,
  "fanOn": false
}
~~~

## Cảnh báo
- GET /alerts?farmId=farm_01&status=open&limit=50: danh sách cảnh báo.
- PATCH /alerts/{alertId}/acknowledge: xác nhận đã xử lý.

## Telemetry HTTP cho mô phỏng
- POST /telemetry: nhận dữ liệu từ Node.js Simulator khi chưa cấu hình MQTT.
- Tắt endpoint bằng ALLOW_HTTP_INGEST=false.
- Payload theo telemetry schema v1 trong docs/HOP_DONG_MQTT.md (DHT11, độ ẩm đất, lửa và PIR; không có gasLevel).

## Realtime

Bản đầu dùng polling REST mỗi 5 giây để dễ chạy trên Expo Go, không cần thư viện native bổ sung.
