# Hợp đồng MQTT và dữ liệu

Hợp đồng dùng chung cho Wokwi, Node.js Simulator và ESP32 thật. Không tự ý đổi topic hoặc field nếu chưa cập nhật đồng thời Firmware, Backend, App và tài liệu.

## 1. Topic

| Topic | Hướng | QoS | Mục đích |
|---|---|---:|---|
| smartfarm/{farmId}/{deviceId}/telemetry | Thiết bị -> Backend | 1 | Dữ liệu cảm biến |
| smartfarm/{farmId}/{deviceId}/status | Thiết bị -> Backend | 1 | Online/offline và trạng thái relay |
| smartfarm/{farmId}/{deviceId}/alerts | Thiết bị -> Backend | 1 | Sự kiện cảnh báo tùy chọn |
| smartfarm/{farmId}/{deviceId}/control | Backend -> Thiết bị | 1 | Lệnh điều khiển |

Backend subscribe smartfarm/+/+/telemetry, smartfarm/+/+/status và smartfarm/+/+/alerts. Thiết bị subscribe topic control riêng của mình.

## 2. Telemetry schema v1

~~~json
{
  "schemaVersion": 1,
  "farmId": "farm_01",
  "deviceId": "device_01",
  "source": "wokwi",
  "temperature": 28.5,
  "humidity": 65,
  "soilMoisture": 42,
  "gasLevel": 120,
  "flameDetected": false,
  "motionDetected": false,
  "pumpOn": false,
  "fanOn": false,
  "recordedAt": "2026-12-01T07:00:00.000Z"
}
~~~

- temperature: độ C.
- humidity: độ ẩm không khí, phần trăm 0-100.
- soilMoisture: độ ẩm đất chuẩn hóa 0-100%; 0 là khô, 100 là ướt.
- gasLevel: chỉ số gas mô phỏng 0-1000; không coi là ppm thực nếu chưa hiệu chuẩn.
- flameDetected, motionDetected, pumpOn, fanOn: boolean.
- recordedAt: thời điểm ISO-8601 UTC.
- source: wokwi, simulator hoặc esp32.

## 3. Status schema

~~~json
{
  "schemaVersion": 1,
  "farmId": "farm_01",
  "deviceId": "device_01",
  "source": "wokwi",
  "online": true,
  "pumpOn": false,
  "fanOn": false,
  "recordedAt": "2026-12-01T07:00:00.000Z"
}
~~~

## 4. Control schema

~~~json
{
  "schemaVersion": 1,
  "commandId": "uuid",
  "farmId": "farm_01",
  "deviceId": "device_01",
  "pumpOn": true,
  "fanOn": false,
  "issuedAt": "2026-12-01T07:00:00.000Z"
}
~~~

PumpOn/fanOn là trạng thái đích. Thiết bị chỉ thay đổi relay khi field được gửi và phải publish status sau khi áp dụng lệnh.

## 5. An toàn

Không bật máy bơm tự động khi mất kết nối hoặc dữ liệu cảm biến không hợp lệ. Không coi dữ liệu gas mô phỏng là cảnh báo an toàn thật. MQTT dùng TLS và credential riêng. Lệnh điều khiển phải được xác thực ở Backend.
