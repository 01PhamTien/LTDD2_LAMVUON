# Firebase Cloud Messaging cho Smart Farm (Android)

Tài liệu này triển khai FCM trực tiếp: Android native device token -> Node.js Firebase Admin SDK -> FCM. Không dùng Expo Push Service.

## 1. Yêu cầu

- Expo SDK 57, Android app ID: com.ltdd.smartfarm.
- Android Development Build; Expo Go Android không hỗ trợ remote push từ SDK 53 trở lên.
- Firebase project và Cloud Messaging API.
- google-services.json cho Android app.
- Firebase service account JSON cho Backend.

## 2. Firebase Console

1. Mở https://console.firebase.google.com/ và tạo project.
2. Thêm Android app với package name chính xác: com.ltdd.smartfarm.
3. Tải google-services.json.
4. Đặt file tại mobile/google-services.json. File này bị Git Ignore trong repository.
5. Trong Project settings > Service accounts, tạo private key JSON cho service account.
6. Bật Firebase Cloud Messaging API (HTTP v1) trong Google Cloud project gắn với Firebase.
7. Đặt service account file tại backend/firebase-service-account.json. Không commit, không gửi qua chat, không đưa vào Mobile App.

## 3. Đưa google-services.json lên EAS dưới dạng file secret

Từ thư mục mobile, kiểm tra file:

~~~powershell
Test-Path .\\google-services.json
~~~

Kết quả phải là True. Sau đó tải file lên EAS project, không commit vào Git:

~~~powershell
npx eas-cli@latest env:set --name GOOGLE_SERVICES_JSON --type file --value .\\google-services.json --environment development --visibility secret
~~~

Nếu EAS CLI hỏi xác nhận upload file, xác nhận. Kiểm tra biến đã tồn tại:

~~~powershell
npx eas-cli@latest env:list --environment development
~~~

Không hiển thị hoặc chia sẻ nội dung file trong log/chat. GOOGLE_SERVICES_JSON là file environment variable dùng để cung cấp file bị Git Ignore cho EAS Build.

## 4. Cấu hình Backend

Trong backend/.env:

~~~env
FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json
~~~

Backend chạy từ thư mục backend, nên đường dẫn trên trỏ tới backend/firebase-service-account.json.

Khởi động lại Backend sau khi đặt file.

## 5. Cấu hình Mobile và EAS

mobile/app.json chứa package name và plugin Expo Notifications. mobile/app.config.js dùng GOOGLE_SERVICES_JSON từ EAS, hoặc fallback về ./google-services.json khi chạy local.

mobile/eas.json ghim development build vào EAS environment development.

## 6. Tạo Development Build

Tại thư mục mobile:

~~~powershell
npm install
npx expo install --check
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile development
~~~

Nếu đã đăng nhập và liên kết EAS project thì không cần chạy lại login/init.

EAS tạo APK development build. Cài APK lên điện thoại Android. Có thể giữ Expo Go song song.

## 7. Kiểm thử

1. Chạy Backend với service account đã cấu hình.
2. Chạy app development build trên điện thoại thật.
3. Chấp nhận quyền thông báo.
4. Vào Settings trong App, trạng thái FCM phải là ĐÃ ĐĂNG KÝ.
5. Nhấn Gửi thử Firebase Push.
6. Đưa App về nền hoặc khóa màn hình và gửi thử lại.
7. Kích hoạt một cảnh báo mới từ Wokwi để kiểm tra luồng Alert Engine -> FCM.

API thử FCM chỉ hoạt động khi NODE_ENV khác production.

## 8. Bảo mật

- Không commit backend/firebase-service-account.json.
- Không gửi service account private key qua chat.
- Không đặt service account trong mobile hoặc google-services.json.
- google-services.json là cấu hình Android app; service account JSON là khóa riêng tư có quyền gửi thông báo.
- API hiện tại chưa có đăng nhập/phân quyền; chỉ dùng local/demo và không mở công khai.
