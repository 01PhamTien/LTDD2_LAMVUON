- File nguồn: `mobile/README.md`
- SHA nguồn: `b78e52c52517ecf7167ace08a8d6d9563cdeadb7`
- Số dòng nguồn: 55

# Hướng dẫn đọc từng dòng: mobile/README.md

File này thuộc nhóm cấu hình/tài liệu. Không phải dòng nào cũng là lệnh chạy; bảng dưới giải thích vai trò từng dòng trong công cụ hoặc quy trình dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `# Mobile App - Expo SDK 57` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 2 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 3 | `Ứng dụng React Native cho Smart Farm. Dự án được ghim Expo SDK 57 theo yêu cầu.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 4 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 5 | `## Phiên bản nền tảng` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 6 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 7 | `- Expo SDK: 57` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 8 | `- React Native: 0.86` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 9 | `- React: 19.2` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 10 | `- expo-notifications: nhánh tương thích SDK 57` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 11 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 12 | `Không nâng SDK tự động. Nếu cài package native mới, dùng npx expo install để chọn phiên bản tương thích SDK hiện tại.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 13 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 14 | `## Cài đặt` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 15 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 16 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 17 | `cp .env.example .env` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 18 | `npm install` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 19 | `npx expo start` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 20 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 21 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 22 | `Nếu Metro cache lỗi:` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 23 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 24 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 25 | `npx expo start --clear` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 26 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 27 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 28 | `## Cấu hình API` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 29 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 30 | `Điền địa chỉ Backend trong .env. Trên điện thoại thật, dùng IPv4 LAN của máy tính; không dùng localhost.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 31 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 32 | `~~~env` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 33 | `EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 34 | `EXPO_PUBLIC_FARM_ID=farm_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 35 | `EXPO_PUBLIC_DEVICE_ID=device_01` | Khai báo tên biến môi trường và giá trị mẫu. Ứng dụng đọc giá trị này qua process.env hoặc Expo config; chỉ điền secret trong file .env cục bộ, không commit mật khẩu. |
| 36 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 37 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 38 | `## Các màn hình` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 39 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 40 | `- Tổng quan: nhiệt độ, độ ẩm, trạng thái thiết bị và cảnh báo.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 41 | `- Cảm biến: số liệu hiện tại và lịch sử.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 42 | `- Thiết bị: bật/tắt máy bơm và quạt.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 43 | `- Cảnh báo: xem và xác nhận cảnh báo.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 44 | `- Cài đặt: trạng thái API, thông tin Farm/Device và kiểm tra local notification.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 45 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 46 | `Nếu Backend chưa chạy, App hiển thị dữ liệu mẫu có nhãn DEMO. Khi Backend hoạt động, App tự chuyển sang dữ liệu API.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 47 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 48 | `## Thông báo` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 49 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 50 | `Local notification được hỗ trợ trong Expo Go. Remote push notification trên Android không được hỗ trợ trong Expo Go từ SDK 53; cần development build để nhận FCM thật. Backend đã có Firebase Admin và API lưu token, phần đăng ký token sẽ hoàn thiện khi tạo development build.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 51 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 52 | `## Kiểm tra phiên bản` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 53 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 54 | `Chạy npx expo --version và npx expo-doctor sau npm install. Không chạy expo upgrade nếu muốn giữ SDK 57.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 55 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |

**Đã lập mục giải thích cho 55 dòng vật lý.**