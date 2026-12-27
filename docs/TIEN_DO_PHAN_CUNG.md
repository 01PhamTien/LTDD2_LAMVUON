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
- [x] DHT11 hoạt động trên GPIO17 (TX2) (lưu ý: cần đảm bảo tiếp xúc dây chắc để tránh lỗi CHECKSUM).
- [x] Cảm biến độ ẩm đất đọc được và có phản ứng khi thay đổi độ ẩm (mốc khô ghi nhận raw≈3365).
- [x] Cảm biến lửa đã được kiểm thử (mức bình thường ghi nhận raw≈4095, cần đổi FLAME_ACTIVE_LOW=true để tránh báo giả).
- [x] PIR đã được kiểm thử.
- [x] Relay 2 kênh đã nhận lệnh điều khiển.
- [x] Máy bơm 5V đã chạy qua relay khi dùng GPIO26.
- [x] Quạt 5V đã chạy qua relay khi dùng GPIO25.
- [x] Đã xác định cấu hình relay thực tế dùng logic kích LOW trong chương trình test.
- [x] Backend schema và MQTT contract hiện không yêu cầu gasLevel.
- [x] Đã nạp firmware chính lên ESP32 thật với DEVICE_SOURCE=esp32 và RELAY_ACTIVE_LOW=true.
- [x] Đã kiểm thử đọc dữ liệu ESP32 thật -> broker.emqx.io (test tạm) -> Backend -> Mobile LIVE.

## 3. Việc còn phải hoàn thiện

- [ ] Đo và chốt SOIL_WET_RAW khi nhúng ẩm; kiểm chứng lại dải 0%–100%.
- [ ] Thử nguồn hồng ngoại an toàn để chốt FLAME_RAW_THRESHOLD (đã đặt mẫu FLAME_ACTIVE_LOW=true, threshold=2500 trong secrets.esp32.example.h).
- [ ] Chuyển kết nối ESP32 thật sang HiveMQ Cloud (hoặc bật MQTT_INSECURE_TLS=false kèm CA certificate).
- [ ] Kiểm tra lại lệnh Mobile -> Backend -> MQTT -> ESP32 -> status phản hồi trên tải bơm/quạt thật.
- [ ] Kiểm thử Remote FCM trên Android Development Build (cần google-services.json và service account cục bộ).
- [ ] Xác nhận dòng định mức và dòng khởi động của máy bơm/quạt so với adapter 5V–2A trước khi bật đồng thời.
- [ ] Bổ sung cầu chì DC đúng trị số trên dây dương adapter trước khi vận hành lâu dài.
- [ ] Thay các mối nối xoắn tạm bằng đầu nối chắc chắn hoặc mối hàn được bọc co nhiệt.
- [ ] Kiểm tra cách điện, chống nước và cố định dây (đặc biệt dây DHT11) trước khi đặt mô hình vận hành.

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
