- File nguồn: `backend/test/device-presence.test.js`
- SHA nguồn: `29b8c3d18da8e2c78b5929e04cb64e8b9ccf636d`
- Số dòng nguồn: 31

# Giải thích từng dòng: backend/test/device-presence.test.js

Đây là test tự động. Mỗi test mô tả tình huống, tạo dữ liệu, gọi hàm/API rồi dùng assert để xác nhận kết quả mong đợi.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `import test from "node:test";` | Import module/hàm cần thiết cho file test hoặc cấu hình này. |
| 2 | `import assert from "node:assert/strict";` | Import module/hàm cần thiết cho file test hoặc cấu hình này. |
| 3 | `import { randomUUID } from "node:crypto";` | Import module/hàm cần thiết cho file test hoặc cấu hình này. |
| 4 | `import { getDevice, upsertDevice } from "../src/repositories/store.js";` | Import module/hàm cần thiết cho file test hoặc cấu hình này. |
| 5 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 6 | `test("giu lastSeenAt khi nhan Last Will offline", async () => {` | Khai báo một test case. Tên mô tả hành vi cần kiểm chứng; callback chứa các bước Arrange–Act–Assert. |
| 7 | `const farmId = "farm_presence_" + randomUUID();` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 8 | `const deviceId = "device_presence_" + randomUUID();` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 9 | `const lastSeenAt = new Date("2026-12-08T07:57:34.000Z");` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 10 | `const offlineAt = new Date("2026-12-08T08:02:29.000Z");` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 11 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 12 | `await upsertDevice({` | Chờ Promise hoàn tất, thường là request HTTP hoặc thao tác lưu dữ liệu. |
| 13 | `farmId, deviceId, source: "wokwi", online: true,` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 14 | `lastSeenAt, pumpOn: false, fanOn: false` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 15 | `});` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 16 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 17 | `const device = await upsertDevice({` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 18 | `farmId, deviceId, source: "wokwi", online: false,` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 19 | `lastStatusAt: offlineAt, offlineAt` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 20 | `});` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 21 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 22 | `assert.equal(device.online, false);` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 23 | `assert.equal(new Date(device.lastSeenAt).toISOString(), lastSeenAt.toISOString());` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 24 | `assert.equal(new Date(device.offlineAt).toISOString(), offlineAt.toISOString());` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 25 | `assert.equal(new Date(device.lastStatusAt).toISOString(), offlineAt.toISOString());` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 26 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 27 | `const stored = await getDevice(deviceId, farmId);` | Khai báo hằng const; phần bên phải tạo dữ liệu đầu vào hoặc cấu hình được dùng ở các bước sau. |
| 28 | `assert.equal(stored.online, false);` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 29 | `assert.equal(new Date(stored.lastSeenAt).toISOString(), lastSeenAt.toISOString());` | Assertion: kiểm tra kết quả thực tế có đúng kỳ vọng không. Nếu sai, test thất bại. |
| 30 | `});` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 31 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |

**Đã lập mục giải thích cho 31 dòng vật lý.**