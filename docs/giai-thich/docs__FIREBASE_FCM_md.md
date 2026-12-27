- File nguồn: `docs/FIREBASE_FCM.md`
- SHA nguồn: `f2630b36a51c01015b1972f4412c1903fec95043`
- Số dòng nguồn: 97

# Hướng dẫn đọc tài liệu: docs/FIREBASE_FCM.md

Đây là tài liệu mô tả quy trình và kiến trúc, không phải mã thực thi. Bảng dưới chỉ rõ vai trò từng dòng/định dạng Markdown để bạn đọc theo thứ tự.

| Dòng | Nội dung | Vai trò |
|---:|---|---|
| 1 | `# Firebase Cloud Messaging cho Smart Farm (Android)` | Tiêu đề Markdown chia mục nội dung. |
| 2 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 3 | `Tài liệu này triển khai FCM trực tiếp: Android native device token -> Node.js Firebase Admin SDK -> FCM. Không dùng Expo Push Service.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 4 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 5 | `## 1. Yêu cầu` | Tiêu đề Markdown chia mục nội dung. |
| 6 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 7 | `- Expo SDK 57, Android app ID: com.ltdd.smartfarm.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 8 | `- Android Development Build; Expo Go Android không hỗ trợ remote push từ SDK 53 trở lên.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 9 | `- Firebase project và Cloud Messaging API.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 10 | `- google-services.json cho Android app.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 11 | `- Firebase service account JSON cho Backend.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 12 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 13 | `## 2. Firebase Console` | Tiêu đề Markdown chia mục nội dung. |
| 14 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 15 | `1. Mở https://console.firebase.google.com/ và tạo project.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 16 | `2. Thêm Android app với package name chính xác: com.ltdd.smartfarm.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 17 | `3. Tải google-services.json.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 18 | `4. Đặt file tại mobile/google-services.json. File này bị Git Ignore trong repository.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 19 | `5. Trong Project settings > Service accounts, tạo private key JSON cho service account.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 20 | `6. Bật Firebase Cloud Messaging API (HTTP v1) trong Google Cloud project gắn với Firebase.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 21 | `7. Đặt service account file tại backend/firebase-service-account.json. Không commit, không gửi qua chat, không đưa vào Mobile App.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 22 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 23 | `## 3. Đưa google-services.json lên EAS dưới dạng file secret` | Tiêu đề Markdown chia mục nội dung. |
| 24 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 25 | `Từ thư mục mobile, kiểm tra file:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 26 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 27 | `~~~powershell` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 28 | `Test-Path .\\google-services.json` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 29 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 30 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 31 | `Kết quả phải là True. Sau đó tải file lên EAS project, không commit vào Git:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 32 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 33 | `~~~powershell` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 34 | `npx eas-cli@latest env:set --name GOOGLE_SERVICES_JSON --type file --value .\\google-services.json --environment development --visibility secret` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 35 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 36 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 37 | `Nếu EAS CLI hỏi xác nhận upload file, xác nhận. Kiểm tra biến đã tồn tại:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 38 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 39 | `~~~powershell` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 40 | `npx eas-cli@latest env:list --environment development` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 41 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 42 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 43 | `Không hiển thị hoặc chia sẻ nội dung file trong log/chat. GOOGLE_SERVICES_JSON là file environment variable dùng để cung cấp file bị Git Ignore cho EAS Build.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 44 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 45 | `## 4. Cấu hình Backend` | Tiêu đề Markdown chia mục nội dung. |
| 46 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 47 | `Trong backend/.env:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 48 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 49 | `~~~env` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 50 | `FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 51 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 52 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 53 | `Backend chạy từ thư mục backend, nên đường dẫn trên trỏ tới backend/firebase-service-account.json.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 54 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 55 | `Khởi động lại Backend sau khi đặt file.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 56 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 57 | `## 5. Cấu hình Mobile và EAS` | Tiêu đề Markdown chia mục nội dung. |
| 58 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 59 | `mobile/app.json chứa package name và plugin Expo Notifications. mobile/app.config.js dùng GOOGLE_SERVICES_JSON từ EAS, hoặc fallback về ./google-services.json khi chạy local.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 60 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 61 | `mobile/eas.json ghim development build vào EAS environment development.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 62 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 63 | `## 6. Tạo Development Build` | Tiêu đề Markdown chia mục nội dung. |
| 64 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 65 | `Tại thư mục mobile:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 66 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 67 | `~~~powershell` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 68 | `npm install` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 69 | `npx expo install --check` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 70 | `npx eas-cli@latest login` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 71 | `npx eas-cli@latest build --platform android --profile development` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 72 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 73 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 74 | `Nếu đã đăng nhập và liên kết EAS project thì không cần chạy lại login/init.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 75 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 76 | `EAS tạo APK development build. Cài APK lên điện thoại Android. Có thể giữ Expo Go song song.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 77 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 78 | `## 7. Kiểm thử` | Tiêu đề Markdown chia mục nội dung. |
| 79 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 80 | `1. Chạy Backend với service account đã cấu hình.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 81 | `2. Chạy app development build trên điện thoại thật.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 82 | `3. Chấp nhận quyền thông báo.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 83 | `4. Vào Settings trong App, trạng thái FCM phải là ĐÃ ĐĂNG KÝ.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 84 | `5. Nhấn Gửi thử Firebase Push.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 85 | `6. Đưa App về nền hoặc khóa màn hình và gửi thử lại.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 86 | `7. Kích hoạt một cảnh báo mới từ Wokwi để kiểm tra luồng Alert Engine -> FCM.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 87 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 88 | `API thử FCM chỉ hoạt động khi NODE_ENV khác production.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 89 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 90 | `## 8. Bảo mật` | Tiêu đề Markdown chia mục nội dung. |
| 91 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 92 | `- Không commit backend/firebase-service-account.json.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 93 | `- Không gửi service account private key qua chat.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 94 | `- Không đặt service account trong mobile hoặc google-services.json.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 95 | `- google-services.json là cấu hình Android app; service account JSON là khóa riêng tư có quyền gửi thông báo.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 96 | `- API hiện tại chưa có đăng nhập/phân quyền; chỉ dùng local/demo và không mở công khai.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 97 | *(dòng trống)* | Dòng trống phân cách đoạn. |

**Đã lập mục theo từng dòng cho 97 dòng vật lý.**