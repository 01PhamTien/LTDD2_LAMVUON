- File nguồn: `backend/README.md`
- SHA nguồn: `709eb1c14b191d6cd1f514adc8d7dbd912aab95f`
- Số dòng nguồn: 46

# Hướng dẫn đọc từng dòng: backend/README.md

File này thuộc nhóm cấu hình/tài liệu. Không phải dòng nào cũng là lệnh chạy; bảng dưới giải thích vai trò từng dòng trong công cụ hoặc quy trình dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `# Backend Smart Farm` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 2 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 3 | `Node.js 22.13+, Express 5, MQTT, MongoDB tùy chọn và Firebase Admin tùy chọn.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 4 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 5 | `## Cài đặt trực tiếp` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 6 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 7 | `cp .env.example .env` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 8 | `npm install` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 9 | `npm run dev` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 10 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 11 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 12 | `## Scripts` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 13 | `- npm run dev: chạy server và tự reload.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 14 | `- npm start: chạy server.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 15 | `- npm run simulate: tạo dữ liệu tự động.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 16 | `- npm run simulate -- fire: chạy riêng kịch bản cháy.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 17 | `- npm test: chạy kiểm thử bằng node:test.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 18 | `- npm run check: kiểm tra cú pháp entry point.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 19 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 20 | `## Docker` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 21 | `Từ thư mục gốc repository:` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 22 | `~~~bash` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 23 | `docker compose up --build -d mongo backend` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 24 | `docker compose --profile demo up --build -d` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 25 | `~~~` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 26 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 27 | `## Chế độ không cần dịch vụ ngoài` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 28 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 29 | `Nếu bỏ trống MONGODB_URI và MQTT_URL:` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 30 | `- API chạy bằng in-memory store.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 31 | `- Simulator gửi HTTP tới API.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 32 | `- Lệnh điều khiển cập nhật trạng thái mô phỏng trong bộ nhớ.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 33 | `- Dữ liệu mất khi khởi động lại Backend.` | Một mục trong danh sách hướng dẫn/tài liệu. |
| 34 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 35 | `## MongoDB` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 36 | `Điền MONGODB_URI trong .env. Backend vẫn chạy bằng in-memory store nếu MongoDB không sẵn sàng.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 37 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 38 | `## HiveMQ` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 39 | `MQTT_URL có dạng mqtts://<cluster-host>:8883. Điền username/password riêng vào .env. Firmware Wokwi dùng cùng broker và credential.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 40 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 41 | `## Firebase Admin` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 42 | `FIREBASE_SERVICE_ACCOUNT_JSON nhận toàn bộ nội dung JSON service account dưới dạng một dòng. Không commit thông tin này. Backend chỉ gửi FCM nếu đã có token thiết bị và service account.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 43 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |
| 44 | `## API` | Dòng comment/ghi chú cấu hình hoặc tiêu đề tài liệu; không phải lệnh JavaScript. |
| 45 | `Xem docs/API.md và docs/HOP_DONG_MQTT.md ở thư mục gốc.` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 46 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |

**Đã lập mục giải thích cho 46 dòng vật lý.**