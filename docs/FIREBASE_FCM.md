# Firebase Cloud Messaging cho Smart Farm (Android)

Tài liệu này triển khai FCM trực tiếp: Android native device token -> Node.js Firebase Admin SDK -> FCM. Không dùng Expo Push Service.

## 1. Yêu cầu

- Expo SDK 57, Android app ID: com.ltdd.smartfarm.
- Android Development Build; Expo Go Android không hỗ trợ remote push từ SDK 53 trở lên.
- Firebase project và Cloud Messaging API.
- Google Services file google-services.json.
- Firebase service account JSON cho Backend.

## 2. Firebase Console

1. Mở https://console.firebase.google.com/ và tạo project.
2. Thêm Android app với package name chính xác: com.ltdd.smartfarm.
3. Tải google-services.json.
4. Đặt file tại mobile/google-services.json. File này bị Git ignore trong repository.
5. Trong Project settings > Service accounts, tạo private key JSON cho service account.
6. Bật Firebase Cloud Messaging API (HTTP v1) trong Google Cloud project gắn với Firebase.
7. Đặt service account file tại backend/firebase-service-account.json. Không commit, không gửi qua chat, không đưa vào Mobile App.

## 3. Cấu hình Backend

Trong backend/.env:

~~~env
FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json
~~~

Backend chạy từ thư mục backend, nên đường dẫn trên trỏ tới backend/firebase-service-account.json.

Khởi động lại Backend sau khi đặt file.

## 4. Cấu hình Mobile

app.json đã khai báo:
- android.googleServicesFile = ./google-services.json
- expo-notifications defaultChannel = smart-farm-alerts
- package name = com.ltdd.smartfarm

Mobile lấy native token bằng Notifications.getDevicePushTokenAsync() rồi đăng ký với Backend qua PUT /api/v1/devices/device_01/push-token.

Backend lưu token và gửi FCM khi Alert Engine tạo cảnh báo mới.

## 5. Cài và tạo Development Build

Expo Go chỉ dùng để kiểm tra local notification. Remote push trên Android yêu cầu development build.

Tại thư mục mobile:

~~~powershell
npm install
npx expo install --check
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --platform android --profile development
~~~

Nếu EAS hỏi tạo project, xác nhận. EAS có thể yêu cầu cấu hình credentials cho Android.

Cài APK development build được tạo ra lên điện thoại Android. Không gỡ Expo Go bắt buộc; có thể cài song song app Smart Farm development build vì package ID khác Expo Go.

## 6. Kiểm thử

1. Chạy Backend với service account đã cấu hình.
2. Chạy app development build trên điện thoại thật.
3. Chấp nhận quyền thông báo.
4. Vào Settings trong App, trạng thái FCM phải là ĐÃ ĐĂNG KÝ.
5. Nhấn Gửi thử Firebase Push.
6. Đưa App về nền hoặc khóa màn hình và gửi thử lại.
7. Kích hoạt một cảnh báo mới từ Wokwi để kiểm tra luồng Alert Engine -> FCM.

API thử FCM chỉ hoạt động khi NODE_ENV khác production.

## 7. Bảo mật

- Không commit backend/firebase-service-account.json.
- Không gửi service account private key qua chat.
- Không đặt service account trong mobile hoặc google-services.json.
- google-services.json là cấu hình ứng dụng Android; service account JSON là khóa riêng tư có quyền gửi thông báo.
- API hiện tại chưa có đăng nhập/phân quyền; chỉ dùng local/demo và không mở công khai.
