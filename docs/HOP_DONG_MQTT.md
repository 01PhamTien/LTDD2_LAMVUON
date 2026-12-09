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
  "source": "esp32",
  "temperature": 28,
  "humidity": 65,
  "soilMoisture": 42,
  "flameDetected": false,
  "motionDetected": false,
  "pumpOn": false,
  "fanOn": false,
  "recordedAt": "2026-12-09T07:00:00.000Z"
}
~~~

- temperature: nhiệt độ không khí, độ C; DHT11 thường đo khoảng 0–50°C.
- humidity: độ ẩm không khí, phần trăm 0–100.
- soilMoisture: độ ẩm đất chuẩn hóa 0–100%; 0 là khô, 100 là ướt.
- flameDetected, motionDetected, pumpOn, fanOn: boolean.
- recordedAt: thời điểm ISO-8601 UTC.
- source: wokwi, simulator hoặc esp32.

Không có trường gasLevel trong schema phần cứng hiện tại.

## 3. Status schema

~~~json
{
  "schemaVersion": 1,
  "farmId": "farm_01",
  "deviceId": "device_01",
  "source": "esp32",
  "online": true,
  "pumpOn": true,
  "fanOn": false,
  "recordedAt": "2026-12-09T07:00:00.000Z"
}
~~~

Simulator và ESP32 publish status retained khi kết nối và sau khi nhận lệnh control. ESP32 cấu hình Last Will retained với online=false để Broker thông báo khi mất kết nối bất thường.

Backend lưu:
- online: trạng thái kết nối mới nhất.
- lastSeenAt: thời điểm cuối cùng nhận telemetry hoặc status online.
- lastStatusAt: thời điểm Backend nhận status gần nhất, kể cả online/offline.
- offlineAt: thời điểm nhận status offline gần nhất; được xóa khi thiết bị online trở lại.

Nếu nhận Last Will offline, lastSeenAt không được cập nhật thành thời điểm offline.

## 4. Control schema

~~~json
{
  "schemaVersion": 1,
  "commandId": "uuid",
  "farmId": "farm_01",
  "deviceId": "device_01",
  "pumpOn": true,
  "issuedAt": "2026-12-09T07:00:00.000Z"
}
~~~

PumpOn/fanOn là trạng thái đích. Thiết bị chỉ thay đổi relay khi field được gửi và phải publish status sau khi áp dụng lệnh.

## 5. Node.js Simulator hai chiều

Khi cấu hình MQTT_URL, Node.js Simulator:
- Publish telemetry mỗi 5 giây.
- Subscribe topic smartfarm/{farmId}/{deviceId}/control.
- Cập nhật trạng thái pumpOn/fanOn khi nhận lệnh hợp lệ.
- Publish status retained để Backend cập nhật trạng thái thiết bị.
- Publish trạng thái offline qua Last Will khi mất kết nối bất thường.

Do đó có thể kiểm thử App -> Backend -> MQTT -> Simulator -> MQTT status -> Backend -> App mà chưa cần ESP32.

## 6. An toàn

Không bật máy bơm tự động khi mất kết nối hoặc dữ liệu cảm biến không hợp lệ. Không dùng cảm biến lửa hobby làm thiết bị báo cháy đạt chuẩn. MQTT dùng TLS và credential riêng. Lệnh điều khiển phải được xác thực ở Backend.
