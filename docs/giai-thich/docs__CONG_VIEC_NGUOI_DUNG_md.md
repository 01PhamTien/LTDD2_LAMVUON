- File nguồn: `docs/CONG_VIEC_NGUOI_DUNG.md`
- SHA nguồn: `89d532061f3826b3373439c45aad324dce58da45`
- Số dòng nguồn: 88

# Hướng dẫn đọc tài liệu: docs/CONG_VIEC_NGUOI_DUNG.md

Đây là tài liệu mô tả quy trình và kiến trúc, không phải mã thực thi. Bảng dưới chỉ rõ vai trò từng dòng/định dạng Markdown để bạn đọc theo thứ tự.

| Dòng | Nội dung | Vai trò |
|---:|---|---|
| 1 | `# Các bước người dùng thực hiện sau khi nhận bàn giao` | Tiêu đề Markdown chia mục nội dung. |
| 2 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 3 | `Phần mềm đã được chuẩn bị trước. Các bước dưới đây cần thao tác trên máy tính, tài khoản Wokwi/HiveMQ và điện thoại của bạn.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 4 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 5 | `## A. Chạy thử Backend và Simulator trước (chưa cần phần cứng)` | Tiêu đề Markdown chia mục nội dung. |
| 6 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 7 | `1. Cài Node.js 22.13 trở lên.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 8 | `2. Clone repository và chuyển sang nhánh phat-trien.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 9 | `3. Mở terminal tại backend, sao chép .env.example thành .env.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 10 | `4. Chạy npm install rồi npm run dev.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 11 | `5. Mở terminal thứ hai, chạy npm run simulate.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 12 | `6. Kiểm tra http://localhost:3000/api/v1/health.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 13 | `7. Kiểm tra API overview tại http://localhost:3000/api/v1/farms/farm_01/overview.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 14 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 15 | `Có thể chọn kịch bản riêng:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 16 | `- npm run simulate -- high-temperature` | Mục hướng dẫn hoặc bước trong danh sách. |
| 17 | `- npm run simulate -- dry-soil` | Mục hướng dẫn hoặc bước trong danh sách. |
| 18 | `- npm run simulate -- fire` | Mục hướng dẫn hoặc bước trong danh sách. |
| 19 | `- npm run simulate -- intrusion` | Mục hướng dẫn hoặc bước trong danh sách. |
| 20 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 21 | `Khi chạy Simulator, Backend phải đang hoạt động.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 22 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 23 | `## B. Chạy Mobile bằng Expo Go SDK 57` | Tiêu đề Markdown chia mục nội dung. |
| 24 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 25 | `1. Vào thư mục mobile.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 26 | `2. Sao chép .env.example thành .env.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 27 | `3. Thay EXPO_PUBLIC_API_URL bằng địa chỉ LAN của máy tính, ví dụ http://192.168.1.10:3000/api/v1.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 28 | `4. Chạy npm install.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 29 | `5. Chạy npx expo start.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 30 | `6. Mở Expo Go tương thích Expo SDK 57 và quét QR.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 31 | `7. Kiểm tra nhãn LIVE trên ứng dụng. Nếu thấy DEMO, kiểm tra địa chỉ API, firewall và Wi-Fi.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 32 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 33 | `Không dùng localhost trên điện thoại thật. Điện thoại và máy tính phải cùng mạng.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 34 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 35 | `## C. Tạo project Wokwi` | Tiêu đề Markdown chia mục nội dung. |
| 36 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 37 | `1. Mở https://wokwi.com/projects/new/esp32.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 38 | `2. Thêm hoặc thay diagram.json bằng wokwi/diagram.json.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 39 | `3. Thêm sketch.ino từ wokwi/sketch.ino.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 40 | `4. Cài các thư viện trong wokwi/libraries.txt bằng Library Manager.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 41 | `5. Tạo file secrets.h từ wokwi/secrets.example.h.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 42 | `6. Tạo HiveMQ Cloud cluster và credential riêng cho đồ án.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 43 | `7. Điền MQTT_HOST, MQTT_USERNAME và MQTT_PASSWORD trong secrets.h.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 44 | `8. Chạy mô phỏng, xem Serial Monitor và kiểm tra kết nối MQTT.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 45 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 46 | `Wokwi Public Gateway có thể kết nối Internet đi ra ngoài nhưng không truy cập trực tiếp mạng LAN. Do đó dùng HiveMQ Cloud làm broker trung gian. Nếu chưa tạo HiveMQ, firmware vẫn đọc cảm biến và in Serial nhưng chưa gửi dữ liệu đến Backend qua MQTT.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 47 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 48 | `## D. Điều chỉnh cảm biến trong Wokwi` | Tiêu đề Markdown chia mục nội dung. |
| 49 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 50 | `- DHT11: bấm cảm biến để chỉnh nhiệt độ/độ ẩm.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 51 | `- Soil potentiometer: chỉnh giá trị độ ẩm đất; giá trị phần trăm thấp kích hoạt cảnh báo đất khô.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 52 | `- Flame potentiometer: tăng giá trị để kích hoạt flameDetected.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 53 | `- PIR: dùng thao tác Simulate Motion.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 54 | `- Pump/Fan: điều khiển từ màn hình Thiết bị khi MQTT đã kết nối; LED xanh và xanh dương là đèn trạng thái.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 55 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 56 | `## E. Dịch vụ tùy chọn` | Tiêu đề Markdown chia mục nội dung. |
| 57 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 58 | `### MongoDB` | Tiêu đề Markdown chia mục nội dung. |
| 59 | `- Có thể chạy bằng Docker Compose.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 60 | `- Nếu không dùng MongoDB, Backend vẫn chạy in-memory; dữ liệu mất khi khởi động lại.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 61 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 62 | `### Firebase` | Tiêu đề Markdown chia mục nội dung. |
| 63 | `- Tạo Firebase project và service account.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 64 | `- Chỉ đưa JSON service account vào biến FIREBASE_SERVICE_ACCOUNT_JSON ở môi trường Backend.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 65 | `- Không gửi hoặc commit service account lên GitHub.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 66 | `- Remote push trên Android cần development build; Expo Go SDK 57 dùng để kiểm tra giao diện và local notification.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 67 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 68 | `## F. Khi có ESP32 thật` | Tiêu đề Markdown chia mục nội dung. |
| 69 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 70 | `1. Giữ topic MQTT và schema telemetry v1.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 71 | `2. Dùng DHT11, cảm biến đất điện dung, cảm biến lửa AO và PIR theo sơ đồ trong docs/PHAN_CUNG_SMART_FARM.md.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 72 | `3. Cấu hình Wi-Fi, MQTT TLS và CA certificate trong secrets.h.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 73 | `4. Đổi DEVICE_SOURCE thành esp32.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 74 | `5. Kiểm tra RELAY_ACTIVE_LOW theo đúng module relay.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 75 | `6. Hiệu chuẩn SOIL_DRY_RAW, SOIL_WET_RAW và ngưỡng/polarity cảm biến lửa.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 76 | `7. Kiểm thử từng cảm biến, relay, reconnect và lệnh điều khiển.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 77 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 78 | `## G. Thông tin cần thống nhất khi nghiệm thu` | Tiêu đề Markdown chia mục nội dung. |
| 79 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 80 | `- Địa chỉ API sau khi deploy.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 81 | `- HiveMQ host và credential đã được cấu hình cục bộ.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 82 | `- Tên farm và device ID chính thức.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 83 | `- Ngưỡng nhiệt độ và độ ẩm đất theo môi trường thực tế.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 84 | `- Có cần chế độ tưới tự động hay chỉ điều khiển thủ công.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 85 | `- Có cần đăng nhập và phân quyền hay không.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 86 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 87 | `Chưa bật tự động hóa máy bơm/quạt và chưa mở API công khai vì cần thống nhất ngưỡng, cơ chế an toàn và xác thực trước.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 88 | *(dòng trống)* | Dòng trống phân cách đoạn. |

**Đã lập mục theo từng dòng cho 88 dòng vật lý.**