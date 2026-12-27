- File nguồn: `docs/ARCHITECTURE.md`
- SHA nguồn: `8ac8625aca72f972934889d55a827ab70e1561d4`
- Số dòng nguồn: 83

# Hướng dẫn đọc tài liệu: docs/ARCHITECTURE.md

Đây là tài liệu mô tả quy trình và kiến trúc, không phải mã thực thi. Bảng dưới chỉ rõ vai trò từng dòng/định dạng Markdown để bạn đọc theo thứ tự.

| Dòng | Nội dung | Vai trò |
|---:|---|---|
| 1 | `# Kiến trúc hệ thống Smart Farm` | Tiêu đề Markdown chia mục nội dung. |
| 2 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 3 | `## 1. Mục tiêu` | Tiêu đề Markdown chia mục nội dung. |
| 4 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 5 | `Xây dựng ứng dụng di động quản lý nông trại thông minh. Hệ thống phải chạy được khi chưa có phần cứng và cho phép thay nguồn mô phỏng bằng ESP32 thật mà không đổi hợp đồng dữ liệu.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 6 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 7 | `## 2. Các tầng` | Tiêu đề Markdown chia mục nội dung. |
| 8 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 9 | `### IoT` | Tiêu đề Markdown chia mục nội dung. |
| 10 | `- Giai đoạn mô phỏng: ESP32 trên Wokwi hoặc Node.js Simulator.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 11 | `- Giai đoạn phần cứng: ESP32 thật và cảm biến tương ứng.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 12 | `- Thu thập nhiệt độ, độ ẩm không khí, độ ẩm đất, tín hiệu lửa và chuyển động.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 13 | `- Điều khiển máy bơm và quạt qua relay.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 14 | `- Gửi telemetry, trạng thái và nhận lệnh qua MQTT.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 15 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 16 | `### Truyền thông` | Tiêu đề Markdown chia mục nội dung. |
| 17 | `- HiveMQ Cloud là MQTT Broker.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 18 | `- Dữ liệu đi từ thiết bị đến Backend; lệnh điều khiển đi từ Backend đến thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 19 | `- MQTT sử dụng TLS và credential riêng.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 20 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 21 | `### Backend` | Tiêu đề Markdown chia mục nội dung. |
| 22 | `- Node.js + Express cung cấp REST API.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 23 | `- MQTT Subscriber nhận dữ liệu từ thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 24 | `- Telemetry Service kiểm tra và chuẩn hóa dữ liệu.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 25 | `- Alert Engine áp dụng ngưỡng cảnh báo tập trung.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 26 | `- MongoDB là tùy chọn; nếu chưa cấu hình, Backend chạy in-memory.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 27 | `- Firebase Admin tùy chọn để gửi FCM khi có service account và token thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 28 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 29 | `### Mobile` | Tiêu đề Markdown chia mục nội dung. |
| 30 | `- React Native, Expo SDK 57.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 31 | `- Dashboard, giám sát cảm biến, điều khiển thiết bị, lịch sử cảnh báo.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 32 | `- Polling REST API mỗi 5 giây ở bản đầu.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 33 | `- Local notification dùng được trong Expo Go; remote push cần development build tương thích.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 34 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 35 | `## 3. Nguyên tắc thay thế phần cứng` | Tiêu đề Markdown chia mục nội dung. |
| 36 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 37 | `Backend không phụ thuộc vào Wokwi. Wokwi, Node.js Simulator và ESP32 thật phải gửi cùng schema telemetry v1. Trường source chỉ để truy vết nguồn, không dùng để thay đổi nghiệp vụ.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 38 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 39 | `Khi có ESP32 thật:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 40 | `1. Dùng lại topic và JSON schema.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 41 | `2. Đổi source thành esp32.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 42 | `3. Hiệu chuẩn cách quy đổi cảm biến đất và cảm biến lửa.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 43 | `4. Cấu hình Wi-Fi, MQTT TLS và credential.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 44 | `5. Kiểm thử lệnh điều khiển, trạng thái online và reconnect.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 45 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 46 | `## 4. Chức năng bản đầu` | Tiêu đề Markdown chia mục nội dung. |
| 47 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 48 | `- Dashboard dữ liệu mới nhất.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 49 | `- Lịch sử cảm biến.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 50 | `- Trạng thái máy bơm và quạt.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 51 | `- Cảnh báo nhiệt độ cao/thấp, đất khô, tín hiệu lửa và xâm nhập.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 52 | `- Xác nhận đã xử lý cảnh báo.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 53 | `- Điều khiển thủ công máy bơm/quạt.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 54 | `- Bộ mô phỏng tạo kịch bản khi chưa có thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 55 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 56 | `## 5. Ngưỡng mặc định` | Tiêu đề Markdown chia mục nội dung. |
| 57 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 58 | `Đây là giá trị demo, cần hiệu chỉnh theo cây trồng và môi trường thực tế:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 59 | `- Nhiệt độ cao: trên 35°C.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 60 | `- Nhiệt độ thấp: dưới 10°C.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 61 | `- Độ ẩm đất thấp: dưới 30%.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 62 | `- Cháy: flameDetected = true.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 63 | `- Xâm nhập: motionDetected = true.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 64 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 65 | `## 6. Chế độ vận hành` | Tiêu đề Markdown chia mục nội dung. |
| 66 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 67 | `- Không có MONGODB_URI: in-memory, dữ liệu mất khi Backend khởi động lại.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 68 | `- Có MONGODB_URI: Backend ghi/đọc MongoDB.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 69 | `- Không có MQTT_URL: HTTP simulator hoạt động; lệnh điều khiển được mô phỏng trong Backend.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 70 | `- Có MQTT_URL: Backend kết nối broker và publish lệnh xuống thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 71 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 72 | `## 7. Giới hạn bản MVP và an toàn` | Tiêu đề Markdown chia mục nội dung. |
| 73 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 74 | `- Bản đầu chỉ điều khiển thủ công máy bơm/quạt. Chưa bật tự động tưới hoặc tự động quạt cho đến khi thống nhất ngưỡng, chế độ fail-safe và kiểm thử thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 75 | `- Chưa có đăng nhập/phân quyền. API hiện phù hợp cho môi trường demo/local; không mở ra Internet công khai trước khi bổ sung xác thực và phân quyền.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 76 | `- HTTP telemetry ingest là endpoint phát triển, cần bảo vệ bằng xác thực thiết bị trước khi dùng production.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 77 | `- Lệnh điều khiển phải được xác thực và ghi nhận trước khi triển khai thật.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 78 | `- Cảm biến lửa hobby chỉ phục vụ học tập/thử nghiệm, không thay thiết bị báo cháy đạt chuẩn.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 79 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 80 | `## 8. Bảo mật` | Tiêu đề Markdown chia mục nội dung. |
| 81 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 82 | `Không commit .env, secrets.h, Firebase service account hoặc token. MQTT dùng TLS và credential riêng.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 83 | *(dòng trống)* | Dòng trống phân cách đoạn. |

**Đã lập mục theo từng dòng cho 83 dòng vật lý.**