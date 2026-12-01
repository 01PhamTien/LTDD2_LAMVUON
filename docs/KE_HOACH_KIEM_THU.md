# Kế hoạch kiểm thử và nghiệm thu

## Backend
- [ ] GET /api/v1/health trả success=true.
- [ ] Backend khởi động khi không có MongoDB và MQTT.
- [ ] POST /api/v1/telemetry nhận payload hợp lệ.
- [ ] Payload sai range hoặc thiếu định danh bị từ chối.
- [ ] Nhiệt độ cao/thấp tạo cảnh báo.
- [ ] Độ ẩm đất thấp tạo cảnh báo.
- [ ] Gas cao, cháy, xâm nhập tạo cảnh báo.
- [ ] Cảnh báo trùng được giới hạn bởi cooldown.
- [ ] PATCH acknowledge đổi trạng thái cảnh báo.
- [ ] Lệnh pump/fan cập nhật trạng thái mô phỏng.
- [ ] npm test chạy thành công.

## MQTT / Wokwi
- [ ] ESP32 kết nối Wi-Fi Wokwi-GUEST.
- [ ] ESP32 kết nối HiveMQ qua TLS.
- [ ] Backend subscribe telemetry/status/alerts.
- [ ] Telemetry xuất hiện trên REST API.
- [ ] Lệnh điều khiển từ API được ESP32 nhận.
- [ ] ESP32 publish trạng thái sau khi đổi relay.
- [ ] Mất mạng và reconnect không làm treo firmware.

## Mobile
- [ ] Expo Go SDK 57 mở được ứng dụng.
- [ ] Dashboard hiển thị dữ liệu mới nhất.
- [ ] Có trạng thái rõ ràng khi API mất kết nối.
- [ ] Màn hình cảm biến hiển thị lịch sử.
- [ ] Bật/tắt máy bơm và quạt gọi đúng API.
- [ ] Cảnh báo hiển thị và xác nhận xử lý được.
- [ ] Local notification hoạt động khi được cấp quyền.

## End-to-end
- [ ] Node.js Simulator -> Backend -> Mobile.
- [ ] Wokwi -> HiveMQ -> Backend -> Mobile.
- [ ] Kiểm tra toàn bộ kịch bản cảnh báo.
- [ ] Không có secret trong Git.
- [ ] Chỉ tạo PR sang main sau khi người dùng nghiệm thu.
