# Mobile App - Expo SDK 57

Ứng dụng React Native cho Smart Farm. Dự án được ghim Expo SDK 57 theo yêu cầu.

## Phiên bản nền tảng

- Expo SDK: 57
- React Native: 0.86
- React: 19.2
- expo-notifications: nhánh tương thích SDK 57

Không nâng SDK tự động. Nếu cài package native mới, dùng npx expo install để chọn phiên bản tương thích SDK hiện tại.

## Cài đặt

~~~bash
cp .env.example .env
npm install
npx expo start
~~~

Nếu Metro cache lỗi:

~~~bash
npx expo start --clear
~~~

## Cấu hình API

Điền địa chỉ Backend trong .env. Trên điện thoại thật, dùng IPv4 LAN của máy tính; không dùng localhost.

~~~env
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1
EXPO_PUBLIC_FARM_ID=farm_01
EXPO_PUBLIC_DEVICE_ID=device_01
~~~

## Các màn hình

- Tổng quan: nhiệt độ, độ ẩm, trạng thái thiết bị và cảnh báo.
- Cảm biến: số liệu hiện tại và lịch sử.
- Thiết bị: bật/tắt máy bơm và quạt.
- Cảnh báo: xem và xác nhận cảnh báo.
- Cài đặt: trạng thái API, thông tin Farm/Device và kiểm tra local notification.

Nếu Backend chưa chạy, App hiển thị dữ liệu mẫu có nhãn DEMO. Khi Backend hoạt động, App tự chuyển sang dữ liệu API.

## Thông báo

Local notification được hỗ trợ trong Expo Go. Remote push notification trên Android không được hỗ trợ trong Expo Go từ SDK 53; cần development build để nhận FCM thật. Backend đã có Firebase Admin và API lưu token, phần đăng ký token sẽ hoàn thiện khi tạo development build.

## Kiểm tra phiên bản

Chạy npx expo --version và npx expo-doctor sau npm install. Không chạy expo upgrade nếu muốn giữ SDK 57.
