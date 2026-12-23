# Tiến độ phần cứng Smart Farm

Cập nhật theo kết quả người dùng báo cáo trong quá trình lắp và kiểm thử nguyên mẫu.

## 1. Cấu hình GPIO đã kiểm thử

| Thiết bị | GPIO | Kết quả |
|---|---:|---|
| DHT11 | 17 (TX2) | Đọc được nhiệt độ/độ ẩm sau khi chuyển DATA sang TX2 |
| Cảm biến đất | 35 | Đọc được ADC; chưa lưu mốc hiệu chuẩn khô/ướt |
| Cảm biến lửa | 33 | Đã kiểm thử tín hiệu |
| PIR HC-SR501 | 27 | Đã kiểm thử phát hiện chuyển động |
| Máy bơm qua relay | 26 | Đã bật/tắt thành công |
| Quạt qua relay | 25 | Đã bật/tắt thành công |

Không dùng MQ-2 và không gửi trường gasLevel.

## 2. Phần đã hoàn thành

- [x] ESP32 DevKit V1 được đặt trên Breadboard.
- [x] DHT11 hoạt động trên GPIO17 (TX2).
- [x] Cảm biến độ ẩm đất đọc được và có phản ứng khi thay đổi độ ẩm.
- [x] Cảm biến lửa đã được kiểm thử.
- [x] PIR đã được kiểm thử.
- [x] Relay 2 kênh đã nhận lệnh điều khiển.
- [x] Máy bơm 5V đã chạy qua relay khi dùng GPIO26.
- [x] Quạt 5V đã chạy qua relay khi dùng GPIO25.
- [x] Đã xác định cấu hình relay thực tế dùng logic kích LOW trong chương trình test.
- [x] Backend schema và MQTT contract hiện không yêu cầu gasLevel.

## 3. Việc còn phải hoàn thiện

- [ ] Nạp firmware chính đã đồng bộ GPIO lên ESP32 thật.
- [ ] Đặt DEVICE_SOURCE=esp32 trong secrets.h cục bộ.
- [ ] Đặt RELAY_ACTIVE_LOW=true trong secrets.h cục bộ cho relay đang dùng.
- [ ] Kiểm tra lại chiều kích lửa và hiệu chuẩn FLAME_RAW_THRESHOLD / FLAME_ACTIVE_LOW.
- [ ] Hiệu chuẩn SOIL_DRY_RAW và SOIL_WET_RAW bằng giá trị ADC thực tế.
- [ ] Kiểm tra telemetry ESP32 thật -> HiveMQ -> Backend -> Mobile.
- [ ] Kiểm tra lệnh Mobile -> Backend -> MQTT -> ESP32 -> status phản hồi.
- [ ] Xác nhận dòng định mức và dòng khởi động của máy bơm/quạt so với adapter 5V–2A trước khi bật đồng thời.
- [ ] Bổ sung cầu chì DC đúng trị số trên dây dương adapter trước khi vận hành lâu dài.
- [ ] Thay các mối nối xoắn tạm bằng đầu nối chắc chắn hoặc mối hàn được bọc co nhiệt.
- [ ] Kiểm tra cách điện, chống nước và cố định dây trước khi đặt mô hình vận hành.

## 4. Cấu hình nguồn của nguyên mẫu

- USB máy tính cấp nguồn cho ESP32.
- VIN 5V từ ESP32 đang cấp USB được dùng cho VCC relay và PIR trong lần thử trên bàn.
- Adapter 5V–2A cấp riêng cho nhánh tải máy bơm/quạt qua các tiếp điểm COM-NO.
- Adapter tải không được nối cực dương vào VIN hoặc 3V3 ESP32.
- Cầu chì hiện chưa được lắp; nguyên mẫu không được để chạy không giám sát.
- Chưa xác nhận adapter đủ dòng để chạy đồng thời hai motor.

## 5. Firmware và giao thức

Firmware chuẩn dùng DHT11, soil, flame, PIR; điều khiển pump/fan; gửi telemetry/status và nhận control qua MQTT. JSON schema v1 không có gasLevel. Topic giữ nguyên:

- smartfarm/ltdd2_lamvuon/farm_01/device_01/telemetry
- smartfarm/ltdd2_lamvuon/farm_01/device_01/status
- smartfarm/ltdd2_lamvuon/farm_01/device_01/control

Không commit secrets.h, mật khẩu Wi-Fi, MQTT password hoặc Firebase service account lên GitHub.
