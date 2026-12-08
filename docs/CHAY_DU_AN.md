# Hướng dẫn chạy dự án

## 1. Chuẩn bị
- Node.js 22.13 trở lên, npm và Git.
- Điện thoại Android có Expo Go tương thích SDK 57 hoặc Android Emulator.
- MQTT Public Broker chỉ dùng dữ liệu demo, không dùng dữ liệu nhạy cảm.

## 2. Cấu hình MQTT

Trong backend/.env, dùng:
~~~env
MQTT_URL=mqtts://broker.emqx.io:8883
MQTT_USERNAME=
MQTT_PASSWORD=
MQTT_TOPIC_PREFIX=smartfarm/ltdd2_lamvuon
~~~

Nếu đang dùng MQTTX, cập nhật các topic theo prefix riêng:
- smartfarm/ltdd2_lamvuon/farm_01/device_01/telemetry
- smartfarm/ltdd2_lamvuon/farm_01/device_01/control
- smartfarm/ltdd2_lamvuon/farm_01/device_01/status

Không dùng topic smartfarm/farm_01/... cũ vì đây là namespace chung trên broker công cộng.

## 3. Chạy Backend

~~~powershell
cd D:\LTDD2_LAMVUON\backend
npm install
npm run dev
~~~

Health check: http://localhost:3000/api/v1/health

## 4. Chạy Simulator hai chiều

Mở terminal thứ hai:
~~~powershell
cd D:\LTDD2_LAMVUON\backend
npm run simulate
~~~

Khi MQTT_URL được cấu hình, Simulator chỉ dùng MQTT, không âm thầm chuyển sang HTTP nếu broker chưa kết nối. Log cần có:
- Da ket noi MQTT.
- Dang lang nghe lenh: smartfarm/ltdd2_lamvuon/farm_01/device_01/control.
- STATUS pump=false fan=false.
- MQTT normal ...

Nếu không cấu hình MQTT_URL, Simulator mới sử dụng HTTP fallback.

## 5. Chạy Mobile App

Cấu hình mobile/.env với IP LAN máy tính:
~~~env
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1
EXPO_PUBLIC_FARM_ID=farm_01
EXPO_PUBLIC_DEVICE_ID=device_01
~~~

Thay IP ví dụ bằng IPv4 thực tế. Điện thoại và máy tính phải cùng Wi-Fi.

~~~powershell
cd D:\LTDD2_LAMVUON\mobile
npm install
npx expo start --clear
~~~

## 6. Kiểm thử điều khiển hai chiều

1. Giữ Backend và Simulator đang chạy.
2. MQTTX subscribe smartfarm/ltdd2_lamvuon/farm_01/device_01/control.
3. MQTTX subscribe smartfarm/ltdd2_lamvuon/farm_01/device_01/status.
4. Bật máy bơm từ App.
5. Terminal Simulator phải in lệnh đã thực thi và STATUS pump=true.
6. MQTTX nhận status có pumpOn=true.
7. App cập nhật công tắc thành ON sau lần polling tiếp theo.
8. Tắt máy bơm và lặp lại; trạng thái phải về false.
9. Thử tương tự với fanOn.

## 7. Lưu ý

Public broker là môi trường dùng chung. Prefix riêng giảm khả năng nhận nhầm message của người khác nhưng không tạo quyền riêng tư hoặc bảo mật. Không dùng public broker để điều khiển thiết bị thật.
