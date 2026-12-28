# Lộ trình giải thích mã nguồn Smart Farm

Ngôn ngữ: tiếng Việt đơn giản, dành cho người mới học. Trạng thái: CHƯA HOÀN THÀNH. File này là bảng theo dõi, không có nghĩa mọi dòng đã được giải thích.

## Cách giải thích bắt buộc

Mỗi dòng vật lý trong file nguồn phải có mục giải thích và số dòng. Không bỏ qua dòng trống, dấu ngoặc, dấu phẩy, dấu chấm phẩy, dấu đóng khối hay comment. Dòng chỉ định dạng phải ghi rõ là dòng định dạng và giải thích vai trò cú pháp.

Mỗi mục phải có:
1. Nội dung dòng gốc và số dòng.
2. Phân loại: import/include, khai báo, kiểu dữ liệu, biến, hằng, hàm, phương thức, lời gọi, biểu thức, toán tử, điều kiện, vòng lặp, return, JSX, cấu hình, comment, dấu cú pháp hoặc dòng trống.
3. Giải nghĩa từ khóa và từng phần cú pháp.
4. Tác dụng cụ thể.
5. Cách chương trình thực thi, dữ liệu vào/ra.
6. Ví dụ đơn giản khi cần.

Không chỉ viết “dòng này khai báo hàm”. Phải giải thích kiểu trả về, tên hàm, tham số, dấu ngoặc, thân hàm, cách gọi và giá trị trả về.

## Thứ tự ưu tiên theo yêu cầu học tập

**Ưu tiên cao nhất: JavaScript / Node.js / React Native.** Đây là phần cần giải thích kỹ, dễ hiểu và đầy đủ từng dòng vì người học muốn nắm được logic ứng dụng.

1. Backend Node.js: server, Express, routes, services, MQTT, database, repositories, simulator.
2. Mobile React Native: App, screens, components, hooks, API client, notifications, state và props.
3. JavaScript tests, package scripts, npm dependencies và lockfile.
4. Cấu hình hệ thống: Docker, GitHub Actions, môi trường và biến cấu hình.
5. Tài liệu API, MQTT, kiến trúc và luồng dữ liệu.

### Firmware Arduino / ESP32 — ưu tiên thấp

Người học không yêu cầu chú giải sâu phần Arduino. Không cần làm giáo trình từng dòng cho `wokwi/sketch.ino`. Chỉ giữ:
- Bản đồ GPIO và chức năng cảm biến/relay.
- Cấu hình Wi-Fi/MQTT/relay quan trọng.
- Giải thích tổng quan luồng đọc cảm biến, gửi MQTT, nhận lệnh.
- Những lưu ý an toàn phần cứng và cấu hình cần thiết.

Không dành phần lớn thời gian vào C++/Arduino khi các file Node.js và JavaScript còn chưa được giải thích.

## Danh mục mã nguồn phải hoàn tất

### Backend Node.js — ưu tiên cao nhất
- [ ] backend/scripts/simulate.js
- [ ] backend/src/app.js
- [ ] backend/src/server.js
- [ ] backend/src/config/database.js
- [ ] backend/src/config/env.js
- [ ] backend/src/lib/event-bus.js
- [ ] backend/src/models/alert.model.js
- [ ] backend/src/models/device.model.js
- [ ] backend/src/models/reading.model.js
- [ ] backend/src/repositories/store.js
- [ ] backend/src/routes/alert.routes.js
- [ ] backend/src/routes/device.routes.js
- [ ] backend/src/routes/farm.routes.js
- [ ] backend/src/routes/health.routes.js
- [ ] backend/src/routes/telemetry.routes.js
- [ ] backend/src/services/alert.service.js
- [ ] backend/src/services/control.service.js
- [ ] backend/src/services/mqtt.service.js
- [ ] backend/src/services/notification.service.js
- [ ] backend/src/services/simulator-device.js
- [ ] backend/src/services/telemetry.service.js

### Backend tests
- [ ] backend/test/alert-rules.test.js
- [ ] backend/test/api-flow.test.js
- [ ] backend/test/device-presence.test.js
- [ ] backend/test/env.test.js
- [ ] backend/test/simulator-device.test.js
- [ ] backend/test/telemetry.test.js

### Mobile React Native / JavaScript — ưu tiên cao nhất
- [ ] mobile/App.js
- [ ] mobile/app.config.js
- [ ] mobile/app.json
- [ ] mobile/eas.json
- [ ] mobile/src/api/client.js
- [ ] mobile/src/components/ui.js
- [ ] mobile/src/config.js
- [ ] mobile/src/data/demoData.js
- [ ] mobile/src/hooks/useFarmData.js
- [ ] mobile/src/screens/AlertsScreen.js
- [ ] mobile/src/screens/DashboardScreen.js
- [ ] mobile/src/screens/DevicesScreen.js
- [ ] mobile/src/screens/SensorsScreen.js
- [ ] mobile/src/screens/SettingsScreen.js
- [ ] mobile/src/services/notifications.js

### CI, Docker và cấu hình
- [ ] .github/workflows/kiem-tra.yml
- [ ] docker-compose.yml
- [ ] backend/Dockerfile
- [ ] backend/.dockerignore
- [ ] .editorconfig
- [ ] .gitignore
- [ ] .nvmrc
- [ ] backend/package.json
- [ ] mobile/package.json
- [ ] backend/.env.example
- [ ] mobile/.env.example
- [ ] .env.docker.example

### Tài liệu dự án
- [ ] docs/API.md
- [ ] docs/ARCHITECTURE.md
- [ ] docs/CHAY_DU_AN.md
- [ ] docs/CONG_VIEC_NGUOI_DUNG.md
- [ ] docs/DEVELOPMENT_WORKFLOW.md
- [ ] docs/FIREBASE_FCM.md
- [ ] docs/HOP_DONG_MQTT.md
- [ ] docs/KE_HOACH_KIEM_THU.md
- [ ] docs/PHAN_CUNG_SMART_FARM.md
- [ ] docs/TIEN_DO_PHAN_CUNG.md
- [ ] backend/README.md
- [ ] mobile/README.md
- [ ] wokwi/README.md

## File dữ liệu và tài nguyên cần giải thích theo cách phù hợp

- package-lock.json: giải thích cấu trúc, các trường và vai trò khóa phiên bản dependency; không giả vờ đây là logic chương trình.
- SVG: giải thích từng nhóm phần tử, thuộc tính và đường vẽ.
- JPG: không có dòng code; giải thích nơi ảnh được tham chiếu và mục đích sử dụng.
- File secrets chỉ dùng placeholder. Không đưa mật khẩu, token, private key hoặc dữ liệu riêng tư vào nhánh này.

## Quy tắc nghiệm thu

- Mỗi tài liệu ghi đường dẫn file gốc, commit nguồn và tổng số dòng nguồn.
- Số dòng phải khớp đúng phiên bản nguồn được giải thích.
- Không đánh dấu hoàn tất nếu còn dòng chưa giải thích.
- Checklist chỉ chuyển sang [x] sau khi đối chiếu đủ toàn bộ dòng.
- Nhánh này chỉ phục vụ học tập; không thay đổi logic chạy chính.
- Phân biệt rõ biến, hằng số, kiểu dữ liệu, hàm, phương thức, tham số, đối số, biểu thức, câu lệnh và cấu trúc điều khiển.


## Tài liệu JavaScript đã được tạo

Các file dưới đây có bảng theo từng dòng nguồn, giải thích phân loại cú pháp, ý nghĩa từ khóa, tác dụng và luồng dữ liệu:

- [Backend server.js](backend__src__server.js.md)
- [Backend app.js](backend__src__app.js.md)
- [Backend config/env.js](backend__src__config__env.js.md)
- [Backend control.service.js](backend__src__services__control.service.js.md)
- [Backend mqtt.service.js](backend__src__services__mqtt.service.js.md)
- [Backend telemetry.service.js](backend__src__services__telemetry.service.js.md)
- [Mobile API client](mobile__src__api__client.js.md)
- [Mobile useFarmData hook](mobile__src__hooks__useFarmData.js.md)

**Tiến độ:** 8 file JavaScript đã có tài liệu chú giải theo từng dòng. Đây mới là một phần của toàn bộ repository. Các file JavaScript/JSX còn lại, routes, models, repository, alerts, notifications, screens, components, tests và cấu hình vẫn phải giải thích tiếp.


## Cập nhật tiến độ thực hiện

### Đã có tài liệu theo dòng
- Backend: server, app, config/env, config/database, event-bus, toàn bộ routes, models, repositories/store, alert/control/MQTT/notification/simulator-device/telemetry services, scripts/simulate.
- Backend tests: 6 file test.
- Mobile: App.js, toàn bộ 5 screens, components/ui, config, demoData, API client, useFarmData, notifications.
- Cấu hình: backend/mobile package.json, app.config.js, app.json, eas.json, Dockerfile, docker-compose, GitHub Actions, editorconfig, gitignore, nvmrc, env examples.
- Tài liệu API, kiến trúc, chạy dự án, công việc người dùng, workflow, Firebase và MQTT đã có bảng đọc theo dòng.

### Chưa nghiệm thu hoàn toàn
- Một số tài liệu sinh theo dòng cho JSX/JSON/YAML/Markdown đang ở mức phân loại cú pháp và giải thích vai trò từng dòng; cần biên tập sâu hơn để giải thích hết props, từng thuộc tính style, điều kiện render, luồng state và callback của mọi đoạn phức tạp.
- Cần đối chiếu lại số dòng từng tài liệu với đúng SHA nguồn; nếu file gốc đổi thì phải cập nhật.
- package-lock.json là file metadata máy sinh; sẽ giải thích cấu trúc và ý nghĩa dependency/lockfile theo khối, không giả vờ rằng mỗi dòng metadata là logic JavaScript.
- SVG/ảnh là tài nguyên, không phải code JavaScript; chỉ giải thích cấu trúc/điểm tham chiếu.
- Arduino/C++ không nằm trong phạm vi chú giải chi tiết theo yêu cầu người học.

**Không công bố hoàn tất toàn bộ cho đến khi đã biên tập sâu các phần JSX phức tạp và xác minh tất cả tài liệu khớp SHA nguồn.**


## Báo cáo độ phủ cập nhật

- [x] Đã có tài liệu tương ứng cho 40/40 file JavaScript/JSX được tìm thấy trong Backend và Mobile trên nhánh này.
- [x] Đã bổ sung cẩm nang cú pháp JavaScript/React Native.
- [x] Đã bổ sung hướng dẫn đọc sâu App.js.
- [x] Đã bổ sung hướng dẫn logic nghiệp vụ cho các màn hình React Native.
- [ ] Rà soát chuyên sâu tất cả các dòng JSX/style trong 5 màn hình và component UI; các bảng hiện có đã liệt kê dòng nhưng một số mô tả còn khái quát.
- [ ] Rà soát khớp SHA và số dòng cho toàn bộ tài liệu sau mỗi lần code thay đổi.
- [ ] Xử lý theo khối package-lock.json và SVG; đây là file dữ liệu/tài nguyên, không phải logic JavaScript.

**Kết luận trạng thái:** Độ phủ file JavaScript/JSX đã đạt 100% (40/40 file có tài liệu). Chất lượng giải thích từng biểu thức JSX phức tạp vẫn đang được rà soát; chưa tuyên bố nghiệm thu cuối cùng.


## Nhật ký tiếp tục hoàn thiện

- [x] Bổ sung bài học chuyên sâu cho \`mobile/src/components/ui.js\`: giải thích từng component dùng chung, props, callback, conditional rendering, Flexbox và từng nhóm style.
- [x] Bổ sung bài học chuyên sâu cho AlertsScreen, SensorsScreen, SettingsScreen.
- [x] Bổ sung mục lục liên kết các bài học chuyên sâu.
- [x] Bổ sung SHA nguồn và số dòng nguồn còn thiếu cho các tài liệu server/app/config/control/MQTT/telemetry/API client/useFarmData.
- [x] Kiểm tra lại cây thư mục: 40/40 file JS/JSX có tài liệu tương ứng; hiện có 73 tài liệu Markdown trong docs/giai-thich.

### Chưa được coi là nghiệm thu cuối cùng
- [ ] Kiểm tra lại từng bảng dòng của toàn bộ 40 file để bảo đảm mô tả không còn câu chung chung, nhất là JSX nhiều thuộc tính và các object StyleSheet dài.
- [ ] Đối chiếu lại số dòng và SHA cho toàn bộ cặp nguồn/tài liệu sau khi hoàn tất chỉnh sửa.
- [ ] Giải thích package-lock theo cấu trúc dependency; rà soát SVG theo từng nhóm phần tử.


## Biên bản rà soát chất lượng — 2026-12-28

### Phạm vi đã kiểm tra
- 40 file JavaScript/JSX trong Backend và Mobile.
- Từng cặp file nguồn ↔ tài liệu tương ứng.
- SHA của file nguồn ghi trong tài liệu.
- Tổng số dòng nguồn ghi trong tài liệu.
- Số dòng trong bảng giải thích.
- Các câu placeholder chung chung như “dòng này là một phần...” trong tài liệu JSX.

### Kết quả
- [x] 40/40 file JS/JSX có tài liệu tương ứng.
- [x] Đã kiểm tra SHA nguồn và số dòng cho toàn bộ nhóm JS/JSX; các cặp đã rà soát khớp.
- [x] Đã loại bỏ các mô tả placeholder chung chung khỏi bảng dòng của App.js, ui.js, 5 Screens và simulator.js.
- [x] Đã bổ sung diễn giải chi tiết component dùng chung, props, callback, điều kiện render, style/Flexbox, state/ref/effect và luồng thông báo.
- [x] Arduino/C++ không nằm trong phạm vi giải thích từng dòng.

### Các bài học chuyên sâu
- \`CAM_NANG_JAVASCRIPT_REACT_NATIVE.md\`: cú pháp nền tảng, kiểu dữ liệu, hàm, object/array, Promise, async/await, JSX, props, state và hooks.
- \`HUONG_DAN_DOC_APP_JS_CHI_TIET.md\`: điều phối App, tab, state/ref, effects và FCM.
- \`HUONG_DAN_DOC_CAC_SCREEN.md\`: logic nghiệp vụ Dashboard, Devices, Alerts, Sensors, Settings.
- \`HUONG_DAN_DOC_UI_COMPONENTS_CHI_TIET.md\`: component dùng chung và từng nhóm style.
- \`HUONG_DAN_DOC_ALERTS_SENSORS_SETTINGS.md\`: logic lọc cảnh báo, tính toán cảm biến và cài đặt.

### Giới hạn còn lại
- Bảng giải thích từng dòng là tài liệu học tập do dự án duy trì; khi source code đổi, SHA và số dòng phải được rà soát lại.
- File package-lock là metadata npm tự sinh, không phải logic JavaScript; nên giải thích theo khối dependency/lockfile thay vì mô tả từng dòng như câu lệnh.
- JSON/YAML/Docker/ENV và SVG là cấu hình/tài nguyên, cần đọc theo ngữ nghĩa định dạng tương ứng.
- Đây là kiểm tra độ khớp và chất lượng mô tả trong tài liệu, không phải chứng nhận ứng dụng đã chạy qua toàn bộ kiểm thử hay biên dịch trên thiết bị.

**Trạng thái:** Đã rà soát độ phủ và thông tin nguồn của 40/40 file JavaScript/JSX. Tài liệu đã được làm rõ các đoạn JSX/style có mô tả chung chung. Khi có thay đổi code, cần chạy lại quy trình đối chiếu.


## Kết quả kiểm tra đối chiếu dòng — 2026-12-28

- [x] 40/40 file JavaScript/JSX có tài liệu.
- [x] 40/40 tài liệu có số dòng nguồn đã chuẩn hóa theo dòng thực tế (không tính dòng rỗng ảo do ký tự newline cuối file).
- [x] 40/40 bảng có số thứ tự liên tục từ 1 đến dòng cuối, không thiếu số dòng trong bảng.
- [x] Đã kiểm tra SHA nguồn trong tài liệu khớp file nguồn trên nhánh \`giai-thich\`.
- [x] Đã rà soát và thay các câu mô tả placeholder chung chung trong App.js, ui.js, các Screen và simulator.js bằng giải thích prop/cú pháp/ngữ cảnh cụ thể.
- [x] Đã cập nhật bài học chuyên sâu cho JavaScript, App, các Screen và UI components.

**Kết quả:** hoàn tất rà soát đối chiếu tài liệu theo từng dòng cho phạm vi 40 file JS/JSX. Việc này xác nhận độ phủ và độ khớp phiên bản/số dòng; nó không thay thế việc chạy test phần mềm hoặc kiểm thử phần cứng.
