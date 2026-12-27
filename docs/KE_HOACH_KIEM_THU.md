# Kế hoạch kiểm thử và nghiệm thu

## Backend
- [ ] GET /api/v1/health trả success=true.
- [x] Backend khởi động khi không có MongoDB và MQTT (đã kiểm tra trong quá trình phát triển).
- [ ] POST /api/v1/telemetry nhận payload DHT11/đất/lửa/PIR hợp lệ.
- [ ] Payload sai range hoặc thiếu định danh bị từ chối.
- [x] Nhiệt độ cao/thấp tạo cảnh báo (người dùng đã kiểm thử cảnh báo từ cảm biến).
- [x] Độ ẩm đất thấp tạo cảnh báo (người dùng đã kiểm thử cảnh báo từ cảm biến).
- [x] Tín hiệu lửa và chuyển động tạo cảnh báo (người dùng xác nhận đã kiểm thử cảnh báo từ cảm biến).
- [ ] Cảnh báo trùng được giới hạn bởi cooldown.
- [ ] PATCH acknowledge đổi trạng thái cảnh báo.
- [x] Lệnh pump/fan cập nhật trạng thái mô phỏng.
- [x] npm test chạy thành công trên GitHub Actions.

## MQTT / Wokwi
- [x] ESP32 Wokwi kết nối Wi-Fi Wokwi-GUEST.
- [x] ESP32 Wokwi kết nối MQTT Broker qua TLS.
- [ ] Backend subscribe telemetry/status/alerts và xác nhận dữ liệu Wokwi xuất hiện trên REST API.
- [ ] Telemetry Wokwi xuất hiện trên REST API.
- [x] Lệnh điều khiển máy bơm từ App được ESP32 Wokwi nhận và LED mô phỏng sáng.
- [x] Lệnh điều khiển quạt từ App được ESP32 Wokwi nhận và LED mô phỏng sáng.
- [ ] ESP32 publish trạng thái sau khi đổi relay và Backend/App phản ánh trạng thái đã xác nhận.
- [ ] Mất mạng và reconnect không làm treo firmware.

## Kiểm thử phần cứng thật (người dùng đã xác nhận)
- [x] DHT11 đọc được nhiệt độ/độ ẩm trên GPIO17 (TX2).
- [x] Cảm biến đất đọc được ADC (mốc khô ghi nhận raw≈3365).
- [ ] Ghi lại mốc ADC đất ẩm (SOIL_WET_RAW) và xác nhận dải phần trăm 0%–100%.
- [x] Cảm biến lửa đã kiểm thử (bình thường raw≈4095, mẫu ESP32 đã đổi FLAME_ACTIVE_LOW=true).
- [ ] Đo lại ngưỡng cảm biến lửa với nguồn hồng ngoại an toàn để chốt FLAME_RAW_THRESHOLD.
- [x] PIR HC-SR501 phát hiện chuyển động.
- [x] Máy bơm 5V bật/tắt qua relay bằng GPIO26.
- [x] Quạt 5V bật/tắt qua relay bằng GPIO25.
- [ ] Kiểm tra dòng chạy và dòng khởi động của từng motor.
- [ ] Xác nhận adapter 5V–2A đủ dòng trước khi chạy đồng thời.
- [ ] Lắp cầu chì DC phù hợp trước khi vận hành lâu dài.
- [ ] Hoàn thiện đầu nối và cách điện các mối nối tạm (đặc biệt dây DHT11).
- [x] Nạp firmware MQTT chính lên ESP32 thật và đọc telemetry lên App (test qua broker.emqx.io).
- [ ] Xác nhận lệnh status/control hai chiều trên tải bơm/quạt thật qua broker bảo mật (HiveMQ Cloud + CA TLS).

## Mobile
- [x] Expo Go SDK 57 mở được ứng dụng.
- [x] Dashboard gọi được API khi cấu hình địa chỉ LAN đúng.
- [x] Màn hình cảm biến hiển thị dữ liệu.
- [x] Bật/tắt máy bơm và quạt gọi đúng API.
- [ ] Cảnh báo hiển thị và xác nhận xử lý được trên dữ liệu thiết bị thật.
- [ ] Local notification hoạt động khi được cấp quyền.
- [ ] Remote FCM hoạt động trên Android development build có FCM token.

## End-to-end
- [x] Node.js Simulator -> Backend -> Mobile.
- [ ] ESP32 thật -> HiveMQ -> Backend -> Mobile.
- [ ] Mobile -> Backend -> MQTT -> ESP32 -> status -> Mobile.
- [x] Kiểm tra cảnh báo từ cảm biến lửa và PIR trên Wokwi.
- [x] Không có secret trong Git.
- [ ] Chỉ tạo PR sang main sau khi người dùng nghiệm thu.

## Bằng chứng kiểm thử
- Người dùng xác nhận ESP32 Wokwi kết nối Wi-Fi và MQTT thành công.
- Người dùng xác nhận bật máy bơm và quạt từ App làm LED mô phỏng tương ứng sáng.
- Người dùng xác nhận đã kiểm thử cảnh báo cảm biến.
- Người dùng xác nhận bốn cảm biến thật đã đọc/phát hiện được.
- Người dùng xác nhận máy bơm và quạt thật đã bật/tắt được bằng chương trình test relay.
- Người dùng xác nhận ESP32 thật đã nạp firmware chính và gửi telemetry lên App LIVE qua broker.emqx.io (test tạm).
- Luồng điều khiển hai chiều trên tải thật qua HiveMQ Cloud + CA TLS, hiệu chuẩn SOIL_WET_RAW/FLAME_RAW_THRESHOLD và Remote FCM vẫn cần hoàn thiện trước khi merge sang main.
