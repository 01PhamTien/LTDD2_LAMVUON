- File nguồn: `docs/CHAY_DU_AN.md`
- SHA nguồn: `952e61852a8951c4a31fed104af9dadeb8bda5b6`
- Số dòng nguồn: 83

# Hướng dẫn đọc tài liệu: docs/CHAY_DU_AN.md

Đây là tài liệu mô tả quy trình và kiến trúc, không phải mã thực thi. Bảng dưới chỉ rõ vai trò từng dòng/định dạng Markdown để bạn đọc theo thứ tự.

| Dòng | Nội dung | Vai trò |
|---:|---|---|
| 1 | `# Hướng dẫn chạy dự án` | Tiêu đề Markdown chia mục nội dung. |
| 2 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 3 | `## 1. Chuẩn bị` | Tiêu đề Markdown chia mục nội dung. |
| 4 | `- Node.js 22.13 trở lên, npm và Git.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 5 | `- Điện thoại Android có Expo Go tương thích SDK 57 hoặc Android Emulator.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 6 | `- MQTT Public Broker chỉ dùng dữ liệu demo, không dùng dữ liệu nhạy cảm.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 7 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 8 | `## 2. Cấu hình MQTT` | Tiêu đề Markdown chia mục nội dung. |
| 9 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 10 | `Trong backend/.env, dùng:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 11 | `~~~env` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 12 | `MQTT_URL=mqtts://broker.emqx.io:8883` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 13 | `MQTT_USERNAME=` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 14 | `MQTT_PASSWORD=` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 15 | `MQTT_TOPIC_PREFIX=smartfarm/ltdd2_lamvuon` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 16 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 17 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 18 | `Nếu đang dùng MQTTX, cập nhật các topic theo prefix riêng:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 19 | `- smartfarm/ltdd2_lamvuon/farm_01/device_01/telemetry` | Mục hướng dẫn hoặc bước trong danh sách. |
| 20 | `- smartfarm/ltdd2_lamvuon/farm_01/device_01/control` | Mục hướng dẫn hoặc bước trong danh sách. |
| 21 | `- smartfarm/ltdd2_lamvuon/farm_01/device_01/status` | Mục hướng dẫn hoặc bước trong danh sách. |
| 22 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 23 | `Không dùng topic smartfarm/farm_01/... cũ vì đây là namespace chung trên broker công cộng.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 24 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 25 | `## 3. Chạy Backend` | Tiêu đề Markdown chia mục nội dung. |
| 26 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 27 | `~~~powershell` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 28 | `cd D:\LTDD2_LAMVUON\backend` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 29 | `npm install` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 30 | `npm run dev` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 31 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 32 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 33 | `Health check: http://localhost:3000/api/v1/health` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 34 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 35 | `## 4. Chạy Simulator hai chiều` | Tiêu đề Markdown chia mục nội dung. |
| 36 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 37 | `Mở terminal thứ hai:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 38 | `~~~powershell` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 39 | `cd D:\LTDD2_LAMVUON\backend` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 40 | `npm run simulate` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 41 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 42 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 43 | `Khi MQTT_URL được cấu hình, Simulator chỉ dùng MQTT, không âm thầm chuyển sang HTTP nếu broker chưa kết nối. Log cần có:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 44 | `- Da ket noi MQTT.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 45 | `- Dang lang nghe lenh: smartfarm/ltdd2_lamvuon/farm_01/device_01/control.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 46 | `- STATUS pump=false fan=false.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 47 | `- MQTT normal ...` | Mục hướng dẫn hoặc bước trong danh sách. |
| 48 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 49 | `Nếu không cấu hình MQTT_URL, Simulator mới sử dụng HTTP fallback.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 50 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 51 | `## 5. Chạy Mobile App` | Tiêu đề Markdown chia mục nội dung. |
| 52 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 53 | `Cấu hình mobile/.env với IP LAN máy tính:` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 54 | `~~~env` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 55 | `EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 56 | `EXPO_PUBLIC_FARM_ID=farm_01` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 57 | `EXPO_PUBLIC_DEVICE_ID=device_01` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 58 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 59 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 60 | `Thay IP ví dụ bằng IPv4 thực tế. Điện thoại và máy tính phải cùng Wi-Fi.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 61 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 62 | `~~~powershell` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 63 | `cd D:\LTDD2_LAMVUON\mobile` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 64 | `npm install` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 65 | `npx expo start --clear` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 66 | `~~~` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 67 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 68 | `## 6. Kiểm thử điều khiển hai chiều` | Tiêu đề Markdown chia mục nội dung. |
| 69 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 70 | `1. Giữ Backend và Simulator đang chạy.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 71 | `2. MQTTX subscribe smartfarm/ltdd2_lamvuon/farm_01/device_01/control.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 72 | `3. MQTTX subscribe smartfarm/ltdd2_lamvuon/farm_01/device_01/status.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 73 | `4. Bật máy bơm từ App.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 74 | `5. Terminal Simulator phải in lệnh đã thực thi và STATUS pump=true.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 75 | `6. MQTTX nhận status có pumpOn=true.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 76 | `7. App cập nhật công tắc thành ON sau lần polling tiếp theo.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 77 | `8. Tắt máy bơm và lặp lại; trạng thái phải về false.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 78 | `9. Thử tương tự với fanOn.` | Mục hướng dẫn hoặc bước trong danh sách. |
| 79 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 80 | `## 7. Lưu ý` | Tiêu đề Markdown chia mục nội dung. |
| 81 | *(dòng trống)* | Dòng trống phân cách đoạn. |
| 82 | `Public broker là môi trường dùng chung. Prefix riêng giảm khả năng nhận nhầm message của người khác nhưng không tạo quyền riêng tư hoặc bảo mật. Không dùng public broker để điều khiển thiết bị thật.` | Nội dung hướng dẫn/định nghĩa; đọc cùng tiêu đề và các dòng kế tiếp để hiểu ý nghĩa. |
| 83 | *(dòng trống)* | Dòng trống phân cách đoạn. |

**Đã lập mục theo từng dòng cho 83 dòng vật lý.**