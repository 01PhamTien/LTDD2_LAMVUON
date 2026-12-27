- File nguồn: `docs/HOP_DONG_MQTT.md`
- SHA nguồn: `032dc31968ff31a6f30803ca0e3eaab5a5caf998`
- Số dòng nguồn: 98

# Hướng dẫn đọc tài liệu: docs/HOP_DONG_MQTT.md

Đây là tài liệu mô tả quy trình và kiến trúc, không phải mã thực thi. Bảng dưới chỉ rõ vai trò từng dòng/định dạng Markdown để bạn đọc theo thứ tự.

| Dòng | Nội dung | Vai trò |
|---:|---|---|
| 1 | `# Hợp đồng MQTT và dữ liệu` | Tiêu đề Markdown chia mục nội dung. |
| 2 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 3 | `Hợp đồng dùng chung cho Wokwi, Node.js Simulator và ESP32 thật. Không tự ý đổi topic hoặc field nếu chưa cập nhật đồng thời Firmware, Backend, App và tài liệu.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 4 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 5 | `## 1. Topic` | Tiêu đề Markdown chia mục nội dung. |
| 6 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 7 | `\\| Topic \\| Hướng \\| QoS \\| Mục đích \\|` | Một hàng trong bảng Markdown, mô tả endpoint/cấu hình/thông tin. |
| 8 | `\\|---\\|---\\|---:\\|---\\|` | Một hàng trong bảng Markdown, mô tả endpoint/cấu hình/thông tin. |
| 9 | `\\| smartfarm/{farmId}/{deviceId}/telemetry \\| Thiết bị -> Backend \\| 1 \\| Dữ liệu cảm biến \\|` | Một hàng trong bảng Markdown, mô tả endpoint/cấu hình/thông tin. |
| 10 | `\\| smartfarm/{farmId}/{deviceId}/status \\| Thiết bị -> Backend \\| 1 \\| Online/offline và trạng thái relay \\|` | Một hàng trong bảng Markdown, mô tả endpoint/cấu hình/thông tin. |
| 11 | `\\| smartfarm/{farmId}/{deviceId}/alerts \\| Thiết bị -> Backend \\| 1 \\| Sự kiện cảnh báo tùy chọn \\|` | Một hàng trong bảng Markdown, mô tả endpoint/cấu hình/thông tin. |
| 12 | `\\| smartfarm/{farmId}/{deviceId}/control \\| Backend -> Thiết bị \\| 1 \\| Lệnh điều khiển \\|` | Một hàng trong bảng Markdown, mô tả endpoint/cấu hình/thông tin. |
| 13 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 14 | `Backend subscribe smartfarm/+/+/telemetry, smartfarm/+/+/status và smartfarm/+/+/alerts. Thiết bị subscribe topic control riêng của mình.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 15 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 16 | `## 2. Telemetry schema v1` | Tiêu đề Markdown chia mục nội dung. |
| 17 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 18 | `~~~json` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 19 | `{` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 20 | `"schemaVersion": 1,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 21 | `"farmId": "farm_01",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 22 | `"deviceId": "device_01",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 23 | `"source": "esp32",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 24 | `"temperature": 28,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 25 | `"humidity": 65,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 26 | `"soilMoisture": 42,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 27 | `"flameDetected": false,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 28 | `"motionDetected": false,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 29 | `"pumpOn": false,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 30 | `"fanOn": false,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 31 | `"recordedAt": "2026-12-09T07:00:00.000Z"` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 32 | `}` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 33 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 34 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 35 | `- temperature: nhiệt độ không khí, độ C; DHT11 thường đo khoảng 0–50°C.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 36 | `- humidity: độ ẩm không khí, phần trăm 0–100.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 37 | `- soilMoisture: độ ẩm đất chuẩn hóa 0–100%; 0 là khô, 100 là ướt.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 38 | `- flameDetected, motionDetected, pumpOn, fanOn: boolean.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 39 | `- recordedAt: thời điểm ISO-8601 UTC.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 40 | `- source: wokwi, simulator hoặc esp32.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 41 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 42 | `Không có trường gasLevel trong schema phần cứng hiện tại.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 43 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 44 | `## 3. Status schema` | Tiêu đề Markdown chia mục nội dung. |
| 45 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 46 | `~~~json` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 47 | `{` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 48 | `"schemaVersion": 1,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 49 | `"farmId": "farm_01",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 50 | `"deviceId": "device_01",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 51 | `"source": "esp32",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 52 | `"online": true,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 53 | `"pumpOn": true,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 54 | `"fanOn": false,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 55 | `"recordedAt": "2026-12-09T07:00:00.000Z"` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 56 | `}` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 57 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 58 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 59 | `Simulator và ESP32 publish status retained khi kết nối và sau khi nhận lệnh control. ESP32 cấu hình Last Will retained với online=false để Broker thông báo khi mất kết nối bất thường.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 60 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 61 | `Backend lưu:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 62 | `- online: trạng thái kết nối mới nhất.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 63 | `- lastSeenAt: thời điểm cuối cùng nhận telemetry hoặc status online.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 64 | `- lastStatusAt: thời điểm Backend nhận status gần nhất, kể cả online/offline.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 65 | `- offlineAt: thời điểm nhận status offline gần nhất; được xóa khi thiết bị online trở lại.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 66 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 67 | `Nếu nhận Last Will offline, lastSeenAt không được cập nhật thành thời điểm offline.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 68 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 69 | `## 4. Control schema` | Tiêu đề Markdown chia mục nội dung. |
| 70 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 71 | `~~~json` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 72 | `{` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 73 | `"schemaVersion": 1,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 74 | `"commandId": "uuid",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 75 | `"farmId": "farm_01",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 76 | `"deviceId": "device_01",` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 77 | `"pumpOn": true,` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 78 | `"issuedAt": "2026-12-09T07:00:00.000Z"` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 79 | `}` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 80 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 81 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 82 | `PumpOn/fanOn là trạng thái đích. Thiết bị chỉ thay đổi relay khi field được gửi và phải publish status sau khi áp dụng lệnh.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 83 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 84 | `## 5. Node.js Simulator hai chiều` | Tiêu đề Markdown chia mục nội dung. |
| 85 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 86 | `Khi cấu hình MQTT_URL, Node.js Simulator:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 87 | `- Publish telemetry mỗi 5 giây.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 88 | `- Subscribe topic smartfarm/{farmId}/{deviceId}/control.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 89 | `- Cập nhật trạng thái pumpOn/fanOn khi nhận lệnh hợp lệ.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 90 | `- Publish status retained để Backend cập nhật trạng thái thiết bị.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 91 | `- Publish trạng thái offline qua Last Will khi mất kết nối bất thường.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 92 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 93 | `Do đó có thể kiểm thử App -> Backend -> MQTT -> Simulator -> MQTT status -> Backend -> App mà chưa cần ESP32.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 94 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 95 | `## 6. An toàn` | Tiêu đề Markdown chia mục nội dung. |
| 96 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 97 | `Không bật máy bơm tự động khi mất kết nối hoặc dữ liệu cảm biến không hợp lệ. Không dùng cảm biến lửa hobby làm thiết bị báo cháy đạt chuẩn. MQTT dùng TLS và credential riêng. Lệnh điều khiển phải được xác thực ở Backend.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 98 | *(dòng trống)* | Dòng trống phân cách đoạn. |

**Đã lập mục theo từng dòng cho 98 dòng vật lý.**