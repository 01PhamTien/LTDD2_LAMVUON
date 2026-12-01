# Hướng dẫn chạy dự án

## 1. Chuẩn bị
- Node.js 22 trở lên, npm và Git.
- Điện thoại Android có Expo Go tương thích SDK 57 hoặc Android Emulator.
- Tài khoản HiveMQ Cloud (chỉ cần khi chạy MQTT thật).
- MongoDB URI (tùy chọn).

## 2. Chạy Backend
~~~bash
cd backend
cp .env.example .env
npm install
npm run dev
~~~
Kiểm tra http://localhost:3000/api/v1/health. Nếu chưa cấu hình MongoDB/MQTT, Backend vẫn chạy in-memory.

## 3. Chạy bộ mô phỏng
Mở terminal khác:
~~~bash
cd backend
npm run simulate
~~~
Kịch bản riêng: npm run simulate -- normal, high-temperature, dry-soil, gas, fire hoặc intrusion. Mặc định auto luân phiên kịch bản, gửi một bản tin mỗi 5 giây.

## 4. Chạy Mobile App
Sửa mobile/.env:
~~~env
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1
EXPO_PUBLIC_FARM_ID=farm_01
EXPO_PUBLIC_DEVICE_ID=device_01
~~~
Thay 192.168.1.10 bằng IPv4 LAN của máy tính. Điện thoại và máy tính phải cùng Wi-Fi. Không dùng localhost trên điện thoại thật vì localhost trỏ về điện thoại.

Sau đó:
~~~bash
cd mobile
npm install
npx expo start
~~~
Quét QR bằng Expo Go tương thích SDK 57. Android Emulator thường truy cập máy host qua 10.0.2.2.

## 5. Kết nối HiveMQ Cloud
1. Tạo cluster HiveMQ Cloud.
2. Tạo username/password riêng.
3. Điền MQTT_URL dạng mqtts://TEN_CLUSTER:8883 vào backend/.env.
4. Điền cùng host, username/password vào wokwi/secrets.h (tạo từ wokwi/secrets.example.h).
5. Khởi động lại Backend.
6. Mở Wokwi, chạy ESP32 và xem Serial Monitor.

Không gửi credential qua chat hoặc commit lên GitHub.

## 6. MongoDB (tùy chọn)
Điền MONGODB_URI vào backend/.env. Nếu bỏ trống, dữ liệu lưu RAM và mất khi khởi động lại.

## 7. Firebase (tùy chọn)
Backend dùng Firebase Admin SDK. Điền FIREBASE_SERVICE_ACCOUNT_JSON bằng JSON service account dưới dạng một dòng. Không commit file JSON hoặc chuỗi bí mật.

Remote push trên Android không hoạt động trong Expo Go từ SDK 53 trở lên; cần development build. App vẫn có local notification và danh sách cảnh báo để demo bằng Expo Go.

## 8. Địa chỉ mạng
- Máy tính chạy Backend: localhost:3000.
- Điện thoại thật: dùng IPv4 LAN của máy tính.
- Android Emulator: thường dùng 10.0.2.2.
- Wokwi: dùng Wi-Fi Wokwi-GUEST và Internet Gateway mô phỏng.
