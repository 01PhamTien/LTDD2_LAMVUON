- File nguồn: `backend/test/alert-rules.test.js`
- SHA nguồn: `c9b6f819b17219377e2b0b5b11cf8a2db77588a4`
- Số dòng nguồn: 28

# Giải thích từng dòng: backend/test/alert-rules.test.js

Đây là test tự động. Mỗi test mô tả tình huống, tạo dữ liệu, gọi hàm/API rồi dùng assert để xác nhận kết quả mong đợi.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `import test from "node:test";` | Import module/hàm cần thiết cho file test hoặc cấu hình này. |
| 2 | `import assert from "node:assert/strict";` | Import module/hàm cần thiết cho file test hoặc cấu hình này. |
| 3 | `import { evaluateRules } from "../src/services/alert.service.js";` | Import module/hàm cần thiết cho file test hoặc cấu hình này. |
| 4 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 5 | `const base = {` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 6 | `temperature: 27,` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 7 | `humidity: 60,` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 8 | `soilMoisture: 55,` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 9 | `flameDetected: false,` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 10 | `motionDetected: false` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 11 | `};` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 12 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 13 | `test("khong tao canh bao voi du lieu binh thuong", () => {` | Khai báo một test case. Tên mô tả hành vi cần kiểm chứng; callback chứa các bước Arrange–Act–Assert. |
| 14 | `assert.deepEqual(evaluateRules(base), []);` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 15 | `});` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 16 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 17 | `test("phat hien nhiet do cao va dat kho", () => {` | Khai báo một test case. Tên mô tả hành vi cần kiểm chứng; callback chứa các bước Arrange–Act–Assert. |
| 18 | `const alerts = evaluateRules({ ...base, temperature: 40, soilMoisture: 10 });` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 19 | `assert.deepEqual(alerts.map((item) => item.type), ["temperature_high", "soil_dry"]);` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 20 | `});` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 21 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 22 | `test("phat hien lua va xam nhap", () => {` | Khai báo một test case. Tên mô tả hành vi cần kiểm chứng; callback chứa các bước Arrange–Act–Assert. |
| 23 | `const alerts = evaluateRules({` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 24 | `...base, flameDetected: true, motionDetected: true` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 25 | `});` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 26 | `assert.deepEqual(alerts.map((item) => item.type), ["fire_detected", "intrusion_detected"]);` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 27 | `});` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 28 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |

**Đã lập mục giải thích cho 28 dòng vật lý.**