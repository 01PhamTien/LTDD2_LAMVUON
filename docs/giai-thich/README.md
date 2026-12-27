# Nhánh Giai Thích Code

Nhánh này dành cho việc học và đọc hiểu mã nguồn Smart Farm. Mã chạy được giữ nguyên ở nhánh \`phat-trien\` / \`main\`; không chèn bình luận vào giữa mọi câu lệnh làm thay đổi hoặc gây nhiễu logic chương trình.

## Quy ước giải thích

Mỗi tài liệu giải thích một file nguồn theo đúng thứ tự dòng gốc. Với mỗi dòng hoặc dòng cú pháp liên quan, tài liệu cần nêu:

1. **Dòng nguồn**: số dòng và nội dung nguyên bản.
2. **Phân loại**: thư viện, directive tiền xử lý, biến, hằng số, kiểu dữ liệu, hàm, phương thức, câu lệnh, biểu thức, toán tử, cấu trúc điều khiển, kiểu dữ liệu trả về, import/export, JSX hoặc cấu hình.
3. **Tác dụng**: dòng này khai báo, gọi, kiểm tra, gán, chuyển đổi hay kết nối điều gì.
4. **Cách hoạt động**: giải thích từng thành phần cú pháp và luồng thực thi.
5. **Liên hệ dự án**: dữ liệu/thiết bị/API/topic nào bị ảnh hưởng.
6. **Ví dụ dễ hiểu**: ví dụ nhỏ khi cần.

Không bỏ qua dòng trống, dấu ngoặc, dấu phẩy, dấu chấm phẩy hoặc dấu đóng khối: các dòng này phải được ghi rõ là dòng định dạng/phân tách/đóng phạm vi và giải thích vai trò cú pháp.

## Phạm vi toàn repository

Phải có tài liệu tương ứng cho toàn bộ mã nguồn do dự án duy trì, không chỉ firmware:

- \`wokwi/\`: firmware C++/Arduino, sơ đồ JSON, cấu hình và thư viện.
- \`backend/src/\`: cấu hình, Express routes, services, models, repositories.
- \`backend/scripts/\`: simulator và tiện ích.
- \`backend/test/\`: từng test, assertion, fixture.
- \`mobile/\`: App, screens, components, hooks, API client, services, config.
- \`.github/workflows/\`: từng bước CI.
- Các file cấu hình gốc: package.json, Docker Compose, Dockerfile, .env.example, v.v.

Không đưa secret thật, token, mật khẩu, private key hoặc dữ liệu cá nhân vào tài liệu.

## Mục lục tài liệu

- \`README.md\`: cách học và quy ước.
- \`FIRMWARE_ESP32.md\`: giải thích firmware ESP32 theo dòng.
- Các tài liệu Backend, Mobile, kiểm thử và cấu hình sẽ được thêm theo đúng đường dẫn tương ứng trong \`docs/giai-thich/\`.

## Quy tắc duy trì

Khi code gốc thay đổi, tài liệu giải thích của file đó phải được cập nhật trong cùng commit hoặc commit kế tiếp. Ghi phiên bản commit nguồn ở đầu mỗi tài liệu để người học biết tài liệu đang giải thích phiên bản nào.

**Trạng thái:** nhánh giải thích đã được khởi tạo. Không được xem toàn bộ repository là đã có chú giải dòng-đối-dòng cho đến khi mọi file trong danh mục phạm vi có tài liệu tương ứng.


## Ưu tiên theo yêu cầu: Node.js và JavaScript

Arduino/C++ không nằm trong phạm vi chú giải từng dòng. Chỉ giữ hướng dẫn phần cứng và luồng tổng quan ESP32.

### Các tài liệu giải thích từng dòng đã có

**Backend**
- [server.js](backend__src__server.js.md)
- [app.js](backend__src__app.js.md)
- [config/env.js](backend__src__config__env.js.md)
- [config/database.js](backend__src__config__database.js.md)
- [lib/event-bus.js](backend__src__lib__event-bus.js.md)
- [routes/alert.routes.js](backend__src__routes__alert.routes.js.md)
- [routes/device.routes.js](backend__src__routes__device.routes.js.md)
- [routes/farm.routes.js](backend__src__routes__farm.routes.js.md)
- [routes/health.routes.js](backend__src__routes__health.routes.js.md)
- [routes/telemetry.routes.js](backend__src__routes__telemetry.routes.js.md)
- [models/alert.model.js](backend__src__models__alert.model.js.md)
- [models/device.model.js](backend__src__models__device.model.js.md)
- [models/reading.model.js](backend__src__models__reading.model.js.md)
- [services/alert.service.js](backend__src__services__alert.service.js.md)
- [services/control.service.js](backend__src__services__control.service.js.md)
- [services/mqtt.service.js](backend__src__services__mqtt.service.js.md)
- [services/simulator-device.js](backend__src__services__simulator-device.js.md)
- [services/telemetry.service.js](backend__src__services__telemetry.service.js.md)

**Mobile**
- [api/client.js](mobile__src__api__client.js.md)
- [hooks/useFarmData.js](mobile__src__hooks__useFarmData.js.md)

### Vẫn còn phải làm

- backend/src/repositories/store.js
- backend/src/services/notification.service.js
- backend/scripts/simulate.js
- mobile/App.js
- mobile/src/components/ui.js
- mobile/src/config.js
- mobile/src/data/demoData.js
- mobile/src/screens/AlertsScreen.js
- mobile/src/screens/DashboardScreen.js
- mobile/src/screens/DevicesScreen.js
- mobile/src/screens/SensorsScreen.js
- mobile/src/screens/SettingsScreen.js
- mobile/src/services/notifications.js
- Các file test, cấu hình npm, Docker và GitHub Actions.

**Không đánh dấu toàn bộ phần JavaScript hoàn tất cho đến khi các file còn lại được giải thích và đối chiếu đúng số dòng nguồn.**


## Tài liệu học chuyên sâu mới

- [Cẩm nang JavaScript và React Native](CAM_NANG_JAVASCRIPT_REACT_NATIVE.md): cú pháp, kiểu dữ liệu, hàm, mảng, object, Promise, async/await, JSX, props, state và hooks.
- [Đọc hiểu sâu App.js](HUONG_DAN_DOC_APP_JS_CHI_TIET.md): vai trò component gốc, state/ref, effects, đăng ký FCM, điều hướng tab và props.
- [Đọc hiểu sâu các màn hình](HUONG_DAN_DOC_CAC_SCREEN.md): logic điều khiển bơm/quạt, xác nhận trạng thái, Dashboard, Alerts, Sensors và Settings.

## Kiểm tra độ phủ mã JavaScript

Đã đối chiếu cây thư mục của nhánh \`giai-thich\`: **40/40 file có đuôi JavaScript/JSX trong Backend và Mobile có tài liệu giải thích tương ứng**. Điều này xác nhận mọi file JS/JSX đều có trang tài liệu; không đồng nghĩa mọi giải thích đã được chuyên gia rà soát từng thuật ngữ hoặc mọi JSX phức tạp đã có bài giảng riêng.

Các file JSON/YAML/Docker/ENV có tài liệu cấu hình riêng. package-lock.json là metadata tự sinh nên giải thích theo cấu trúc dependency/lockfile, không coi từng dòng là logic JS. Arduino/C++ không nằm trong phạm vi chú giải theo dòng.

**Cần tiếp tục rà soát chất lượng nội dung và cập nhật số dòng/SHA nếu file nguồn thay đổi.**


### Bài học chuyên sâu giao diện React Native
- [Đọc hiểu UI Components](HUONG_DAN_DOC_UI_COMPONENTS_CHI_TIET.md): COLORS, Card, ScreenScroll, SectionTitle, Pill, ProgressBar, MetricCard, ActionButton, formatTime/formatClock và StyleSheet.
- [Đọc hiểu Alerts, Sensors, Settings](HUONG_DAN_DOC_ALERTS_SENSORS_SETTINGS.md): bộ lọc cảnh báo, xác nhận, tính toán biểu đồ, props và FCM.
- [Đọc hiểu App.js](HUONG_DAN_DOC_APP_JS_CHI_TIET.md): điều phối tab, state/ref, effects, FCM và callback.
- [Đọc hiểu các Screen](HUONG_DAN_DOC_CAC_SCREEN.md): luồng điều khiển thiết bị và dữ liệu giữa cha/con.
