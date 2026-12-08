# Hướng dẫn chạy dự án

## 1. Chuẩn bị
- Node.js 22.13 trở lên, npm và Git.
- Điện thoại Android có Expo Go tương thích SDK 57 hoặc Android Emulator.
- MQTT Broker công cộng chỉ dùng để thử nghiệm; không dùng dữ liệu nhạy cảm.
- MongoDB URI tùy chọn nếu chạy trực tiếp.

## 2. Chạy Backend

~~~powershell
cd D:\LTDD2_LAMVUON\backend
npm install
npm run dev
~~~

Nếu dùng MQTT public broker cho demo, cấu hình backend/.env:

~~~env
MQTT_URL=mqtts://broker.emqx.io:8883
MQTT_USERNAME=
MQTT_PASSWORD=
MQTT_TOPIC_PREFIX=smartfarm
~~~

Health check: http://localhost:3000/api/v1/health

## 3. Chạy Simulator hai chiều

Mở terminal thứ hai:

~~~powershell
cd D:\LTDD2_LAMVUON\backend
npm run simulate
~~~

Khi MQTT_URL được cấu hình, Simulator vừa publish telemetry vừa subscribe lệnh control. Log cần có:
- Da ket noi MQTT.
- Dang lang nghe lenh: smartfarm/farm_01/device_01/control.
- STATUS pump=false fan=false.
- MQTT normal ...

Kịch bản riêng: npm run simulate -- normal, high-temperature, dry-soil, gas, fire hoặc intrusion.

Khi không có MQTT_URL, Simulator dùng HTTP và Backend mô phỏng trạng thái điều khiển trong bộ nhớ.

## 4. Chạy Mobile App

Cấu hình mobile/.env với IP LAN máy tính:

~~~env
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1
EXPO_PUBLIC_FARM_ID=farm_01
EXPO_PUBLIC_DEVICE_ID=device_01
~~~

Thay IP ví dụ bằng IPv4 thực tế của máy tính. Điện thoại và máy tính phải cùng mạng Wi-Fi.

~~~powershell
cd D:\LTDD2_LAMVUON\mobile
npm install
npx expo start --clear
~~~

Quét QR bằng Expo Go tương thích SDK 57.

## 5. Kiểm thử điều khiển hai chiều

1. Giữ Backend và Simulator đang chạy.
2. Trong MQTTX subscribe smartfarm/farm_01/device_01/control.
3. Trong MQTTX subscribe smartfarm/farm_01/device_01/status.
4. Bật máy bơm từ App.
5. Terminal Simulator phải in lệnh đã thực thi và STATUS pump=true.
6. MQTTX nhận status có pumpOn=true.
7. App cập nhật công tắc thành ON sau lần polling tiếp theo.
8. Tắt máy bơm và lặp lại; trạng thái phải về false.
9. Thử tương tự với fanOn.

## 6. Kiểm tra API

- GET /api/v1/health
- GET /api/v1/farms/farm_01/overview
- GET /api/v1/farms/farm_01/readings?limit=30
- GET /api/v1/farms/farm_01/alerts?limit=50

API trả Cache-Control: no-store và tắt ETag để tránh response 304 không có JSON body trong ứng dụng mobile.

## 7. Wokwi và phần cứng

Khi Node.js Simulator hai chiều hoạt động, có thể dừng Simulator rồi thay bằng ESP32 Wokwi. Firmware Wokwi phải subscribe cùng topic control và publish status sau khi áp dụng lệnh.

## 8. Bảo mật

Public broker chỉ dùng demo, không có riêng tư topic. Không mở Backend công khai khi chưa bổ sung xác thực API/thiết bị, TLS, phân quyền và giới hạn lệnh điều khiển.
