# Đọc hiểu sâu AlertsScreen, SensorsScreen và SettingsScreen

## 1. AlertsScreen.js — bộ lọc và xác nhận cảnh báo

### severityTone(severity)
Hàm nhận mức độ cảnh báo:
- critical → "red".
- info → "blue".
- trường hợp còn lại → "amber".
Đây là hàm đổi mã nghiệp vụ thành tên tone giao diện; nó không thay đổi cảnh báo trong Backend.

### State và dữ liệu dẫn xuất
- busyId: ID cảnh báo đang gửi yêu cầu xác nhận.
- busyAll: cờ đang xử lý xác nhận hàng loạt.
- filter: lựa chọn open/closed/all.
- openAlerts: filter giữ status open.
- closedAlerts: filter giữ status khác open.
- visible: toán tử ba ngôi lồng nhau chọn danh sách sẽ hiển thị.

### acknowledge(item)
- Nếu connected=false, hiện Alert vì dữ liệu demo không thể cập nhật Backend.
- setBusyId(String(item._id)) đánh dấu đúng cảnh báo đang xử lý.
- await onAcknowledge(item._id) gọi callback từ App; callback đi qua useFarmData và API client.
- catch hiển thị error.message.
- finally xóa busyId kể cả request thành công hay lỗi.

### acknowledgeAll()
- Không chạy nếu Backend chưa kết nối hoặc không có cảnh báo mở.
- setBusyAll(true) khóa nút hàng loạt.
- for...of duyệt từng alert.
- await trong vòng lặp khiến mỗi yêu cầu hoàn tất rồi mới gửi yêu cầu tiếp theo.
- catch dừng vòng lặp khi một yêu cầu lỗi.
- finally tắt busyAll.

### JSX bộ lọc
FILTERS.map tạo từng Pressable. key=f.key giúp React nhận diện item. onPress đổi state filter. active quyết định style đang chọn. count tính số lượng theo từng nhóm. visible.map tạo card cảnh báo. Nếu visible rỗng, nhánh điều kiện hiển thị trạng thái trống.

## 2. SensorsScreen.js — dữ liệu cảm biến và biểu đồ

### METRICS
Mỗi object mô tả một chỉ số:
- key: tên field trong telemetry.
- label: tên hiển thị.
- icon: emoji.
- unit: đơn vị.
- color/soft/bg/border: bộ màu.
- floorMax: mức trần tối thiểu của biểu đồ.

### Chuẩn bị dữ liệu biểu đồ
- selectedKey là state lưu chỉ số đang xem.
- latest = readings[0] || {} lấy số đo mới nhất; nếu chưa có thì object rỗng.
- [...readings] tạo bản sao mảng, tránh sort trực tiếp props.
- sort((a,b) => Date(a.recordedAt) - Date(b.recordedAt)) sắp theo thời gian cũ đến mới.
- slice(-10) lấy 10 phần tử cuối.
- METRICS.find tìm cấu hình có key trùng selectedKey.
- chartReadings.map lấy giá trị field được chọn, Number chuyển thành số.
- Math.max(floorMax, ...values) chọn thang tối đa đủ hiển thị; spread values đưa từng số thành đối số.
- Math.min(...values), Math.max(...values) tìm min/max.
- reduce((a,b)=>a+b,0)/values.length tính trung bình. 0 là giá trị bắt đầu cộng dồn.
- values.length ? ... : 0 tránh tính trên mảng rỗng.

### Chọn chỉ số
METRICS.map tạo chip. Pressable onPress gọi setSelectedKey(m.key). Khi state đổi, React render lại, activeMetric và values được tính lại. Metric đang chọn có style nền/viền riêng.

### Các thuộc tính biểu đồ
Nếu phần code dùng chiều cao cột theo giá trị, hãy đọc phép chia giá trị cho maxChart như tỷ lệ; nếu dùng ngày giờ, formatClock/formatTime đổi ISO thành chữ dễ đọc. Không sort mảng props trực tiếp.

## 3. SettingsScreen.js — cấu hình và FCM

### InfoRow
Component nhận label, value và selectable:
- label là tên trường.
- value là dữ liệu.
- selectable=false mặc định không cho chọn chữ.
- Text selectable={selectable} cho phép copy URL hoặc ID khi cần.

### Props của SettingsScreen
SettingsScreen không tự kết nối API. Nó nhận trạng thái từ App:
- connected: Backend có phản hồi không.
- usingDemoData: đang dùng dữ liệu mẫu không.
- error: thông báo lỗi kết nối.
- remotePushReady: FCM token đã đăng ký chưa.
- registeringPush: đang xin quyền/đăng ký token.
- pushRegistrationError: lỗi FCM.
- các prop bắt đầu on... là callback để App thực hiện thao tác.

### JSX trạng thái kết nối
Pill chọn label/tone theo connected. URL API hiển thị bằng API_BASE_URL. Farm ID và Device ID lấy từ config. Khối error chỉ render nếu error có nội dung.

### JSX FCM
- remotePushReady=true → nhãn ĐÃ ĐĂNG KÝ.
- nếu chưa ready nhưng registeringPush=true → ĐANG ĐĂNG KÝ.
- trường hợp còn lại → CHƯA ĐĂNG KÝ.
- ActionButton đăng ký gọi onRegisterPush.
- Nút local notification gọi onTestNotification.
- Nút Firebase push gọi onTestRemoteNotification.
- disabled khóa thao tác khi điều kiện chưa đủ.

**Điểm cần nhớ:** Screen chỉ trình bày và chuyển thao tác qua callback. Quyền thông báo và token được xử lý trong services/notifications.js; Firebase Admin gửi push ở Backend notification.service.js.
