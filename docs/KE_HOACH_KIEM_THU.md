# Kế hoạch kiểm thử và nghiệm thu

## Backend
- [ ] GET /api/v1/health trả success=true.
- [ ] Backend khởi động khi không có MongoDB và MQTT.
- [ ] POST /api/v1/telemetry nhận payload hợp lệ.
- [ ] Payload sai range hoặc thiếu định danh bị từ chối.
- [x] Nhiệt độ cao/thấp tạo cảnh báo (người dùng đã kiểm thử cảnh báo từ cảm biến).
- [x] Độ ẩm đất thấp tạo cảnh báo (người dùng đã kiểm thử cảnh báo từ cảm biến).
- [x] Gas cao, cháy, xâm nhập tạo cảnh báo (người dùng xác nhận đã kiểm thử cảnh báo từ cảm biến).
- [ ] Cảnh báo trùng được giới hạn bởi cooldown.
- [ ] PATCH acknowledge đổi trạng thái cảnh báo.
- [x] Lệnh pump/fan cập nhật trạng thái mô phỏng.
- [x] npm test chạy thành công trên GitHub Actions.

## MQTT / Wokwi
- [x] ESP32 kết nối Wi-Fi Wokwi-GUEST (người dùng đã chạy và xác nhận Serial Monitor).
- [x] ESP32 kết nối MQTT Broker qua TLS (người dùng đã chạy và xác nhận Serial Monitor).
- [ ] Backend subscribe telemetry/status/alerts và xác nhận dữ liệu Wokwi xuất hiện trên REST API.
- [ ] Telemetry Wokwi xuất hiện trên REST API.
- [x] Lệnh điều khiển máy bơm từ App được ESP32 Wokwi nhận và LED mô phỏng sáng (người dùng xác nhận).
- [x] Lệnh điều khiển quạt từ App được ESP32 Wokwi nhận và LED mô phỏng sáng (người dùng xác nhận).
- [ ] ESP32 publish trạng thái sau khi đổi relay và Backend/App phản ánh trạng thái đã xác nhận.
- [ ] Mất mạng và reconnect không làm treo firmware.

## Mobile
- [x] Expo Go SDK 57 mở được ứng dụng.
- [x] Dashboard gọi được API khi cấu hình địa chỉ LAN đúng.
- [x] Màn hình cảm biến hiển thị dữ liệu.
- [x] Bật/tắt máy bơm và quạt gọi đúng API.
- [ ] Cảnh báo hiển thị và xác nhận xử lý được trên dữ liệu Wokwi.
- [ ] Local notification hoạt động khi được cấp quyền.

## End-to-end
- [x] Node.js Simulator -> Backend -> Mobile.
- [ ] Wokwi -> MQTT Broker -> Backend -> Mobile (cần xác nhận telemetry Wokwi trong API).
- [x] Kiểm tra cảnh báo từ các cảm biến Wokwi (người dùng xác nhận đã thực hiện).
- [ ] Không có secret trong Git.
- [ ] Chỉ tạo PR sang main sau khi người dùng nghiệm thu.

## Bằng chứng kiểm thử Wokwi
- Người dùng xác nhận ESP32 Wokwi kết nối Wi-Fi và MQTT thành công.
- Người dùng xác nhận bật máy bơm và quạt từ App làm LED mô phỏng tương ứng sáng.
- Người dùng xác nhận đã kiểm thử cảnh báo từ cảm biến.
- Chưa đánh dấu hoàn tất luồng telemetry Wokwi -> Backend/API và trạng thái phản hồi cho đến khi kiểm tra các topic telemetry/status cùng Farm Overview.
