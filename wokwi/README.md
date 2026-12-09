# Mô phỏng IoT bằng Wokwi

## Thành phần

- ESP32 DevKit V1.
- DHT11: nhiệt độ và độ ẩm không khí.
- PIR: phát hiện chuyển động.
- Potentiometer 1: mô phỏng độ ẩm đất.
- Potentiometer 2: mô phỏng tín hiệu cảm biến lửa.
- LED xanh: trạng thái máy bơm.
- LED xanh dương: trạng thái quạt.

MQ-2 đã được loại khỏi cấu hình Smart Farm hiện tại.

## GPIO

| Thiết bị | GPIO ESP32 |
|---|---:|
| DHT11 DATA | 4 |
| Soil potentiometer SIG | 35 |
| Flame potentiometer SIG | 33 |
| PIR OUT | 27 |
| Pump LED / relay IN1 | 25 |
| Fan LED / relay IN2 | 26 |

## Tạo project Wokwi

1. Mở https://wokwi.com/projects/new/esp32.
2. Thay nội dung diagram.json bằng file trong thư mục này.
3. Thay sketch.ino bằng firmware trong thư mục này.
4. Thêm thư viện theo libraries.txt trong Library Manager.
5. Tạo file secrets.h từ secrets.example.h.
6. Điền host, username, password HiveMQ Cloud vào secrets.h.
7. Chạy mô phỏng và mở Serial Monitor.

Nếu chưa có HiveMQ, firmware vẫn đọc cảm biến và in dữ liệu Serial nhưng không gửi MQTT. Để xem dữ liệu trên App trong lúc chờ broker, chạy Node.js Simulator ở backend.

## Kết nối mạng

ESP32 mô phỏng kết nối Wi-Fi Wokwi-GUEST. Public Gateway của Wokwi cho phép kết nối Internet đi ra ngoài nhưng không truy cập trực tiếp mạng LAN của máy tính. Vì vậy luồng được thiết kế là Wokwi -> HiveMQ Cloud -> Backend, không phải Wokwi -> localhost.

Dùng một HiveMQ test user riêng cho đồ án. Không dùng credential production trong môi trường mô phỏng.

## Cách tạo tình huống

- DHT11: bấm cảm biến, thay nhiệt độ/độ ẩm trên popup.
- Soil potentiometer: chỉnh giá trị; phần trăm thấp sẽ kích hoạt cảnh báo đất khô.
- Flame potentiometer: xoay lên mức cao để kích hoạt flameDetected.
- PIR: bấm PIR rồi chọn Simulate Motion.
- Máy bơm/quạt: điều khiển từ màn hình Thiết bị khi MQTT đã kết nối; LED tương ứng sẽ sáng.

## Lưu ý phần cứng thật

- GPIO 35 chỉ dùng input trên ESP32.
- GPIO 33 và GPIO 35 là ADC1, có thể dùng khi Wi-Fi hoạt động.
- Cảm biến đất thật cần hiệu chuẩn SOIL_DRY_RAW và SOIL_WET_RAW theo đất thực tế.
- Cảm biến lửa AO phải không vượt 3.3V ở đầu vào ESP32; ưu tiên module hoạt động được ở 3.3V.
- PIR HC-SR501 thường cấp 5V; OUT của module phải là mức logic không vượt 3.3V.
- DHT11 dùng GPIO4; module 3 chân thường đã có điện trở kéo lên. Nếu dùng cảm biến rời 4 chân, cần điện trở kéo DATA lên VCC theo datasheet.
- TLS đang dùng setInsecure chỉ để thử nghiệm Wokwi; phần cứng thật phải xác thực CA certificate.
- Không dùng cảm biến lửa hobby hoặc mô hình này thay thế thiết bị báo cháy đạt chuẩn an toàn.
