# Mô phỏng IoT bằng Wokwi

## Thành phần

- ESP32 DevKit V1.
- DHT22: nhiệt độ và độ ẩm không khí.
- MQ-2: cảm biến khí gas mô phỏng.
- PIR: phát hiện chuyển động.
- Potentiometer 1: mô phỏng độ ẩm đất.
- Potentiometer 2: mô phỏng tín hiệu cảm biến lửa.
- LED xanh: trạng thái máy bơm.
- LED xanh dương: trạng thái quạt.

## GPIO

| Thiết bị | GPIO ESP32 |
|---|---:|
| DHT22 DATA | 15 |
| MQ-2 AO | 34 |
| Soil potentiometer SIG | 35 |
| Flame potentiometer SIG | 33 |
| PIR OUT | 27 |
| Pump LED / relay control | 25 |
| Fan LED / relay control | 26 |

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

- DHT22: bấm cảm biến, thay nhiệt độ/độ ẩm trên popup.
- Soil potentiometer: chỉnh giá trị; phần trăm thấp sẽ kích hoạt cảnh báo đất khô.
- MQ-2: thay thuộc tính ppm của cảm biến mô phỏng.
- Flame potentiometer: xoay lên mức cao để kích hoạt flameDetected.
- PIR: bấm PIR rồi chọn Simulate Motion.
- Máy bơm/quạt: điều khiển từ màn hình Thiết bị khi MQTT đã kết nối; LED tương ứng sẽ sáng.

## Lưu ý phần cứng thật

- GPIO 34, 35 chỉ dùng input trên ESP32.
- MQ-2 thật thường cấp 5V; phải kiểm tra điện áp AO và dùng mạch chia áp phù hợp để không đưa quá 3.3V vào ADC ESP32.
- Cảm biến đất thật cần hiệu chuẩn theo loại đất.
- Potentiometer flame chỉ là tín hiệu mô phỏng, không phải cảm biến lửa thật.
- TLS đang dùng setInsecure chỉ để thử nghiệm Wokwi; phần cứng thật phải xác thực CA certificate.
- Không dùng mô phỏng hoặc đồ án này thay thế hệ thống báo cháy/khí gas đạt chuẩn an toàn.
