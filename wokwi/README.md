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

## GPIO đồng bộ với phần cứng đã kiểm thử

| Thiết bị | GPIO ESP32 |
|---|---:|
| DHT11 DATA | 17 (TX2) |
| Soil potentiometer SIG | 35 |
| Flame potentiometer SIG | 33 |
| PIR OUT | 27 |
| Pump LED / relay control | 26 |
| Fan LED / relay control | 25 |

GPIO17 (TX2) được dùng làm DATA cho DHT11; không dùng UART2 đồng thời.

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
- Flame potentiometer: xoay theo chiều tăng tín hiệu để kiểm tra flameDetected; chiều phát hiện thực tế phụ thuộc cấu hình FLAME_ACTIVE_LOW.
- PIR: bấm PIR rồi chọn Simulate Motion.
- Máy bơm/quạt: điều khiển từ màn hình Thiết bị khi MQTT đã kết nối; LED tương ứng sẽ sáng.

## Cấu hình khi nạp lên ESP32 thật

Đối với ESP32 thật, sao chép wokwi/secrets.esp32.example.h thành wokwi/secrets.h (không commit secrets.h lên GitHub). Không dùng secrets.example.h của Wokwi cho relay cơ khí thật vì file đó cấu hình LED mô phỏng active HIGH.
- Đặt WIFI_SSID và WIFI_PASSWORD của mạng Wi-Fi thật.
- Đặt DEVICE_SOURCE thành esp32.
- File secrets.esp32.example.h đã đặt RELAY_ACTIVE_LOW=true cho relay cơ khí đã kiểm thử kích LOW. Nếu dùng board khác, xác nhận lại logic trước khi đổi.
- Đặt MQTT_INSECURE_TLS thành false và khai báo MQTT_ROOT_CA của broker.
- Hiệu chuẩn SOIL_DRY_RAW và SOIL_WET_RAW theo cảm biến đất thực tế.
- Hiệu chuẩn FLAME_RAW_THRESHOLD và FLAME_ACTIVE_LOW theo giá trị ADC thực tế.

Wokwi dùng LED nên RELAY_ACTIVE_LOW=false trong secrets.h mẫu. Relay cơ khí thật trong mô hình hiện tại đã được kiểm thử với RELAY_ACTIVE_LOW=true.

## Lưu ý phần cứng thật

- GPIO35 chỉ dùng input và ADC.
- GPIO33 và GPIO35 là ADC1, có thể dùng khi Wi-Fi hoạt động.
- Cảm biến đất thật cần hiệu chuẩn SOIL_DRY_RAW và SOIL_WET_RAW theo đất thực tế.
- Cảm biến lửa AO phải không vượt 3.3V ở đầu vào ESP32; ưu tiên module hoạt động được ở 3.3V.
- PIR HC-SR501 thường cấp 5V; OUT của module phải là mức logic không vượt 3.3V.
- DHT11 module 3 chân thường đã có điện trở kéo lên; cảm biến rời 4 chân cần điện trở kéo DATA theo datasheet.
- TLS setInsecure chỉ dùng để thử nghiệm Wokwi; ESP32 thật phải xác thực CA certificate.
- Không dùng cảm biến lửa hobby hoặc mô hình này thay thế thiết bị báo cháy đạt chuẩn an toàn.
