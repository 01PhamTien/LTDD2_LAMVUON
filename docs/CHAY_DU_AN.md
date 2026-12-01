# Hướng dẫn chạy dự án

## 1. Chuẩn bị
- Node.js 22.13 trở lên, npm và Git.
- Điện thoại Android có Expo Go tương thích SDK 57 hoặc Android Emulator.
- Tài khoản HiveMQ Cloud (chỉ cần khi chạy MQTT thật).
- MongoDB URI (tùy chọn nếu chạy trực tiếp; Docker Compose có thể khởi tạo MongoDB cục bộ).

## 2. Chạy Backend trực tiếp

~~~bash
cd backend
cp .env.example .env
npm install
npm run dev
~~~

Kiểm tra http://localhost:3000/api/v1/health. Nếu chưa cấu hình MongoDB/MQTT, Backend vẫn chạy in-memory.

## 3. Chạy bộ mô phỏng trực tiếp

Mở terminal khác:

~~~bash
cd backend
npm run simulate
~~~

Kịch bản riêng: npm run simulate -- normal, high-temperature, dry-soil, gas, fire hoặc intrusion. Mặc định auto luân phiên kịch bản, gửi một bản tin mỗi 5 giây.

## 4. Chạy toàn bộ Backend + MongoDB bằng Docker

Tại thư mục gốc repository:

~~~bash
cp .env.docker.example .env
docker compose up --build -d mongo backend
~~~

Kiểm tra http://localhost:3000/api/v1/health.

Bật thêm simulator:

~~~bash
docker compose --profile demo up --build -d
~~~

Xem log bằng docker compose logs -f backend simulator. Dừng bằng docker compose down.

Dữ liệu MongoDB lưu trong volume smartfarm_mongo_data. Đây là cấu hình local/demo, không dùng production nếu chưa thêm xác thực, backup và bảo mật.

## 5. Chạy Mobile App

Sửa mobile/.env:

~~~env
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1
EXPO_PUBLIC_FARM_ID=farm_01
EXPO_PUBLIC_DEVICE_ID=device_01
~~~

Thay 192.168.1.10 bằng IPv4 LAN của máy tính. Điện thoại và máy tính phải cùng Wi-Fi. Không dùng localhost trên điện thoại thật vì localhost trỏ về điện thoại.

~~~bash
cd mobile
npm install
npx expo start
~~~

Quét QR bằng Expo Go tương thích SDK 57. Android Emulator thường truy cập máy host qua 10.0.2.2.

## 6. Kết nối HiveMQ Cloud

1. Tạo cluster HiveMQ Cloud.
2. Tạo username/password riêng.
3. Điền MQTT_URL dạng mqtts://TEN_CLUSTER:8883 vào backend/.env hoặc .env ở thư mục gốc khi dùng Docker.
4. Điền cùng host, username/password vào wokwi/secrets.h (tạo từ wokwi/secrets.example.h).
5. Khởi động lại Backend.
6. Mở Wokwi, chạy ESP32 và xem Serial Monitor.

Không gửi credential qua chat hoặc commit lên GitHub.

## 7. MongoDB (tùy chọn)

Điền MONGODB_URI vào backend/.env nếu chạy trực tiếp. Nếu bỏ trống, dữ liệu lưu RAM và mất khi khởi động lại. Docker Compose tự khởi tạo MongoDB cục bộ.

## 8. Firebase (tùy chọn)

Backend dùng Firebase Admin SDK. Điền FIREBASE_SERVICE_ACCOUNT_JSON bằng JSON service account dưới dạng một dòng. Không commit file JSON hoặc chuỗi bí mật.

Remote push trên Android không hoạt động trong Expo Go từ SDK 53 trở lên; cần development build. App vẫn có local notification và danh sách cảnh báo để demo bằng Expo Go.

## 9. Cảnh báo trước khi deploy công khai

Backend hiện chưa có đăng nhập hoặc phân quyền. Chỉ chạy local/demo hoặc môi trường mạng được kiểm soát. Không mở port Backend công khai và không nối thiết bị thật vào hệ thống điều khiển công khai trước khi bổ sung xác thực API/thiết bị, TLS, giới hạn quyền điều khiển và kiểm thử an toàn.

## 10. Địa chỉ mạng

- Máy tính chạy Backend: localhost:3000.
- Điện thoại thật: dùng IPv4 LAN của máy tính.
- Android Emulator: thường dùng 10.0.2.2.
- Wokwi: dùng Wi-Fi Wokwi-GUEST và Internet Gateway mô phỏng.
