- File nguồn: `docs/API.md`
- SHA nguồn: `a604b818d058f8e2fa0db172b09d950f9970daad`
- Số dòng nguồn: 42

# Hướng dẫn đọc tài liệu: docs/API.md

Đây là tài liệu mô tả quy trình và kiến trúc, không phải mã thực thi. Bảng dưới chỉ rõ vai trò từng dòng/định dạng Markdown để bạn đọc theo thứ tự.

| Dòng | Nội dung | Vai trò |
|---:|---|---|
| 1 | `# REST API` | Tiêu đề Markdown chia mục nội dung. |
| 2 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 3 | `Base URL mặc định: http://localhost:3000/api/v1` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 4 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 5 | `Thành công: { "success": true, "data": {} }.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 6 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 7 | `## Health` | Tiêu đề Markdown chia mục nội dung. |
| 8 | `- GET /health: trạng thái Backend, MQTT và Database.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 9 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 10 | `## Nông trại` | Tiêu đề Markdown chia mục nội dung. |
| 11 | `- GET /farms/{farmId}/overview: dữ liệu mới nhất, thiết bị và cảnh báo đang mở.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 12 | `- GET /farms/{farmId}/readings?limit=50: lịch sử cảm biến.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 13 | `- GET /farms/{farmId}/alerts?limit=50&status=open: lịch sử cảnh báo.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 14 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 15 | `## Thiết bị` | Tiêu đề Markdown chia mục nội dung. |
| 16 | `- GET /devices?farmId=farm_01: danh sách thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 17 | `- GET /devices/{deviceId}?farmId=farm_01: chi tiết thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 18 | `- POST /devices/{deviceId}/control: điều khiển máy bơm/quạt.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 19 | `- PUT /devices/{deviceId}/push-token: đăng ký token FCM cho development build.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 20 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 21 | `Payload điều khiển:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 22 | `~~~json` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 23 | `{` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 24 | `"farmId": "farm_01",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 25 | `"pumpOn": true,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 26 | `"fanOn": false` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 27 | `}` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 28 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 29 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 30 | `## Cảnh báo` | Tiêu đề Markdown chia mục nội dung. |
| 31 | `- GET /alerts?farmId=farm_01&status=open&limit=50: danh sách cảnh báo.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 32 | `- PATCH /alerts/{alertId}/acknowledge: xác nhận đã xử lý.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 33 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 34 | `## Telemetry HTTP cho mô phỏng` | Tiêu đề Markdown chia mục nội dung. |
| 35 | `- POST /telemetry: nhận dữ liệu từ Node.js Simulator khi chưa cấu hình MQTT.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 36 | `- Tắt endpoint bằng ALLOW_HTTP_INGEST=false.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 37 | `- Payload theo telemetry schema v1 trong docs/HOP_DONG_MQTT.md (DHT11, độ ẩm đất, lửa và PIR; không có gasLevel).` | Mục hướng dẫn hoặc bước trong danh sách. |
| 38 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 39 | `## Realtime` | Tiêu đề Markdown chia mục nội dung. |
| 40 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 41 | `Bản đầu dùng polling REST mỗi 5 giây để dễ chạy trên Expo Go, không cần thư viện native bổ sung.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 42 | *(dòng trống)* | Dòng trống phân cách đoạn. |

**Đã lập mục theo từng dòng cho 42 dòng vật lý.**