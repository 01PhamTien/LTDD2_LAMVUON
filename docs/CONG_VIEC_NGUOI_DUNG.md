# Các bước người dùng thực hiện sau khi nhận bàn giao

Phần mềm đã được chuẩn bị trước. Các bước dưới đây cần thao tác trên máy tính, tài khoản Wokwi/HiveMQ và điện thoại của bạn.

## A. Chạy thử Backend và Simulator trước (chưa cần phần cứng)

1. Cài Node.js 22.13 trở lên.
2. Clone repository và chuyển sang nhánh phat-trien.
3. Mở terminal tại backend, sao chép .env.example thành .env.
4. Chạy npm install rồi npm run dev.
5. Mở terminal thứ hai, chạy npm run simulate.
6. Kiểm tra http://localhost:3000/api/v1/health.
7. Kiểm tra API overview tại http://localhost:3000/api/v1/farms/farm_01/overview.

Có thể chọn kịch bản riêng:
- npm run simulate -- high-temperature
- npm run simulate -- dry-soil
- npm run simulate -- fire
- npm run simulate -- intrusion

Khi chạy Simulator, Backend phải đang hoạt động.

## B. Chạy Mobile bằng Expo Go SDK 57

1. Vào thư mục mobile.
2. Sao chép .env.example thành .env.
3. Thay EXPO_PUBLIC_API_URL bằng địa chỉ LAN của máy tính, ví dụ http://192.168.1.10:3000/api/v1.
4. Chạy npm install.
5. Chạy npx expo start.
6. Mở Expo Go tương thích Expo SDK 57 và quét QR.
7. Kiểm tra nhãn LIVE trên ứng dụng. Nếu thấy DEMO, kiểm tra địa chỉ API, firewall và Wi-Fi.

Không dùng localhost trên điện thoại thật. Điện thoại và máy tính phải cùng mạng.

## C. Tạo project Wokwi

1. Mở https://wokwi.com/projects/new/esp32.
2. Thêm hoặc thay diagram.json bằng wokwi/diagram.json.
3. Thêm sketch.ino từ wokwi/sketch.ino.
4. Cài các thư viện trong wokwi/libraries.txt bằng Library Manager.
5. Tạo file secrets.h từ wokwi/secrets.example.h.
6. Tạo HiveMQ Cloud cluster và credential riêng cho đồ án.
7. Điền MQTT_HOST, MQTT_USERNAME và MQTT_PASSWORD trong secrets.h.
8. Chạy mô phỏng, xem Serial Monitor và kiểm tra kết nối MQTT.

Wokwi Public Gateway có thể kết nối Internet đi ra ngoài nhưng không truy cập trực tiếp mạng LAN. Do đó dùng HiveMQ Cloud làm broker trung gian. Nếu chưa tạo HiveMQ, firmware vẫn đọc cảm biến và in Serial nhưng chưa gửi dữ liệu đến Backend qua MQTT.

## D. Điều chỉnh cảm biến trong Wokwi

- DHT11: bấm cảm biến để chỉnh nhiệt độ/độ ẩm.
- Soil potentiometer: chỉnh giá trị độ ẩm đất; giá trị phần trăm thấp kích hoạt cảnh báo đất khô.
- Flame potentiometer: tăng giá trị để kích hoạt flameDetected.
- PIR: dùng thao tác Simulate Motion.
- Pump/Fan: điều khiển từ màn hình Thiết bị khi MQTT đã kết nối; LED xanh và xanh dương là đèn trạng thái.

## E. Dịch vụ tùy chọn

### MongoDB
- Có thể chạy bằng Docker Compose.
- Nếu không dùng MongoDB, Backend vẫn chạy in-memory; dữ liệu mất khi khởi động lại.

### Firebase
- Tạo Firebase project và service account.
- Chỉ đưa JSON service account vào biến FIREBASE_SERVICE_ACCOUNT_JSON ở môi trường Backend.
- Không gửi hoặc commit service account lên GitHub.
- Remote push trên Android cần development build; Expo Go SDK 57 dùng để kiểm tra giao diện và local notification.

## F. Khi có ESP32 thật

1. Giữ topic MQTT và schema telemetry v1.
2. Dùng DHT11, cảm biến đất điện dung, cảm biến lửa AO và PIR theo sơ đồ trong docs/PHAN_CUNG_SMART_FARM.md.
3. Cấu hình Wi-Fi, MQTT TLS và CA certificate trong secrets.h.
4. Đổi DEVICE_SOURCE thành esp32.
5. Kiểm tra RELAY_ACTIVE_LOW theo đúng module relay.
6. Hiệu chuẩn SOIL_DRY_RAW, SOIL_WET_RAW và ngưỡng/polarity cảm biến lửa.
7. Kiểm thử từng cảm biến, relay, reconnect và lệnh điều khiển.

## G. Thông tin cần thống nhất khi nghiệm thu

- Địa chỉ API sau khi deploy.
- HiveMQ host và credential đã được cấu hình cục bộ.
- Tên farm và device ID chính thức.
- Ngưỡng nhiệt độ và độ ẩm đất theo môi trường thực tế.
- Có cần chế độ tưới tự động hay chỉ điều khiển thủ công.
- Có cần đăng nhập và phân quyền hay không.

Chưa bật tự động hóa máy bơm/quạt và chưa mở API công khai vì cần thống nhất ngưỡng, cơ chế an toàn và xác thực trước.
