# Kiến trúc hệ thống Smart Farm

## 1. Mục tiêu

Xây dựng ứng dụng di động quản lý nông trại thông minh. Hệ thống phải chạy được khi chưa có phần cứng và cho phép thay nguồn mô phỏng bằng ESP32 thật mà không đổi hợp đồng dữ liệu.

## 2. Các tầng

### IoT
- Giai đoạn mô phỏng: ESP32 trên Wokwi hoặc Node.js Simulator.
- Giai đoạn phần cứng: ESP32 thật và cảm biến tương ứng.
- Thu thập nhiệt độ, độ ẩm không khí, độ ẩm đất, khí gas, tín hiệu cháy và chuyển động.
- Điều khiển máy bơm và quạt qua relay/đầu ra số.
- Gửi telemetry, trạng thái và nhận lệnh qua MQTT.

### Truyền thông
- HiveMQ Cloud là MQTT Broker.
- Dữ liệu đi từ thiết bị đến Backend; lệnh điều khiển đi từ Backend đến thiết bị.
- MQTT sử dụng TLS và credential riêng.

### Backend
- Node.js + Express cung cấp REST API.
- MQTT Subscriber nhận dữ liệu từ thiết bị.
- Telemetry Service kiểm tra và chuẩn hóa dữ liệu.
- Alert Engine áp dụng ngưỡng cảnh báo tập trung.
- MongoDB là tùy chọn; nếu chưa cấu hình, Backend chạy in-memory.
- Firebase Admin tùy chọn để gửi FCM khi có service account và token thiết bị.

### Mobile
- React Native, Expo SDK 57.
- Dashboard, giám sát cảm biến, điều khiển thiết bị, lịch sử cảnh báo.
- Polling REST API mỗi 5 giây ở bản đầu.
- Local notification dùng được trong Expo Go; remote push cần development build tương thích.

## 3. Nguyên tắc thay thế phần cứng

Backend không phụ thuộc vào Wokwi. Wokwi, Node.js Simulator và ESP32 thật phải gửi cùng schema telemetry v1. Trường source chỉ để truy vết nguồn, không dùng để thay đổi nghiệp vụ.

Khi có ESP32 thật:
1. Dùng lại topic và JSON schema.
2. Đổi source thành esp32.
3. Hiệu chuẩn cách quy đổi giá trị cảm biến.
4. Cấu hình Wi-Fi, MQTT TLS và credential.
5. Kiểm thử lệnh điều khiển, trạng thái online và reconnect.

## 4. Chức năng bản đầu

- Dashboard dữ liệu mới nhất.
- Lịch sử cảm biến.
- Trạng thái máy bơm và quạt.
- Cảnh báo nhiệt độ cao/thấp, đất khô, khí gas, cháy, xâm nhập.
- Xác nhận đã xử lý cảnh báo.
- Điều khiển thủ công máy bơm/quạt.
- Bộ mô phỏng tạo kịch bản khi chưa có thiết bị.

## 5. Ngưỡng mặc định

Đây là giá trị demo, cần hiệu chỉnh theo cây trồng và môi trường thực tế:
- Nhiệt độ cao: trên 35°C.
- Nhiệt độ thấp: dưới 10°C.
- Độ ẩm đất thấp: dưới 30%.
- Khí gas: từ 600 đơn vị mô phỏng trở lên.
- Cháy: flameDetected = true.
- Xâm nhập: motionDetected = true.

GasLevel là chỉ số mô phỏng 0-1000, không phải ppm đã hiệu chuẩn. MQ-2 thật phải được hiệu chuẩn.

## 6. Chế độ vận hành

- Không có MONGODB_URI: in-memory, dữ liệu mất khi Backend khởi động lại.
- Có MONGODB_URI: Backend ghi/đọc MongoDB.
- Không có MQTT_URL: HTTP simulator hoạt động; lệnh điều khiển được mô phỏng trong Backend.
- Có MQTT_URL: Backend kết nối broker và publish lệnh xuống thiết bị.

## 7. Giới hạn bản MVP và an toàn

- Bản đầu chỉ điều khiển thủ công máy bơm/quạt. Chưa bật tự động tưới hoặc tự động quạt cho đến khi thống nhất ngưỡng, chế độ fail-safe và kiểm thử thiết bị.
- Chưa có đăng nhập/phân quyền. API hiện phù hợp cho môi trường demo/local; không mở ra Internet công khai trước khi bổ sung xác thực và phân quyền.
- HTTP telemetry ingest là endpoint phát triển, cần bảo vệ bằng xác thực thiết bị trước khi dùng production.
- Lệnh điều khiển phải được xác thực và ghi nhận trước khi triển khai thật.

## 8. Bảo mật

Không commit .env, secrets.h, Firebase service account hoặc token. MQTT dùng TLS và credential riêng. Không dùng chỉ số gas mô phỏng để đánh giá an toàn cháy nổ.
