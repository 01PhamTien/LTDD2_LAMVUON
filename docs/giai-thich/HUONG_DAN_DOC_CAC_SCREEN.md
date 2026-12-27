# Đọc hiểu sâu các màn hình React Native Smart Farm

Tài liệu này bổ sung phần giải thích luồng nghiệp vụ cho các bảng chú giải từng dòng của 5 màn hình. Mục tiêu là hiểu vì sao code viết như vậy, dữ liệu nào truyền vào và thao tác nào xảy ra khi chạm màn hình.

## 1. DevicesScreen.js — điều khiển bơm và quạt

### Component DeviceControl

\`DeviceControl({...props})\` là component con dùng chung cho một công tắc thiết bị. Tham số object được destructure thành icon, title, gpio, description, value, pending, onChange, disabled và màu sắc.

- \`value\`: trạng thái bật/tắt hiện tại.
- \`pending\`: lệnh đã gửi nhưng chưa nhận được trạng thái xác nhận.
- \`onChange\`: callback cha truyền xuống để gửi lệnh.
- \`disabled\`: khóa công tắc khi đang xử lý hoặc đang chờ xác nhận.
- \`Switch value={Boolean(value)}\`: Switch chỉ nhận true/false; Boolean chuẩn hóa giá trị.
- \`onValueChange={onChange}\`: khi người dùng gạt công tắc, React Native truyền giá trị mới cho callback.
- \`pending ? ... : value ? ... : ...\`: điều kiện lồng nhau chọn nhãn đang gửi, đang bật hoặc đang tắt.

### State trong DevicesScreen

\`const [busy, setBusy] = useState(false)\` khóa thao tác điều khiển trong lúc gửi request.

\`pending\` lưu hai trạng thái đang chờ riêng:
- \`pumpOn: null\`: không có lệnh bơm chờ xác nhận.
- \`pumpOn: true/false\`: đã gửi yêu cầu đặt bơm theo giá trị đó nhưng chưa thấy thiết bị phản hồi.
- fanOn hoạt động tương tự.

### Effect xác nhận pending

Effect quan sát \`device?.pumpOn\` và \`device?.fanOn\`. Khi dữ liệu Backend mới về trùng với giá trị pending, code xóa pending tương ứng. Đây là cách UI biết thiết bị đã phản hồi đúng lệnh.

### Effect timeout

Nếu vẫn còn pending, \`setTimeout\` đặt thời hạn 10 giây. Nếu sau 10 giây chưa xác nhận, pending được xóa để giao diện không kẹt mãi ở “Đang gửi”. Hàm cleanup \`clearTimeout(timer)\` hủy timeout cũ khi pending thay đổi hoặc component unmount.

### changeControl(payload)

1. Nếu Backend chưa kết nối, hiện Alert và không gửi.
2. Ghi giá trị mong muốn vào pending để UI phản hồi ngay.
3. Bật busy để khóa thao tác trùng.
4. Gọi \`onControl(payload)\`, callback từ App chuyển tới useFarmData rồi farmApi.
5. Nếu lỗi, xóa pending của đúng thiết bị vừa điều khiển và hiện Alert.
6. finally luôn tắt busy.

**Lưu ý:** Lệnh API được chấp nhận chưa chắc motor đã chạy. Trạng thái hiển thị cuối cùng nên dựa trên status ESP32 gửi ngược về MQTT rồi Backend trả cho App.

## 2. DashboardScreen.js — màn hình tổng quan

### buildGardenMood(latest, openAlerts)

Hàm nhận số đo mới nhất và danh sách cảnh báo đang mở. Nó trả object gồm label, tone, tip để Dashboard hiển thị lời khuyên:
1. Nếu flameDetected true: ưu tiên cảnh báo lửa.
2. Nếu nhiệt độ >= 35: báo nóng.
3. Nếu soilMoisture > 0 và < 30: báo đất khô.
4. Nếu có cảnh báo khác: khuyên mở tab cảnh báo.
5. Nếu không có vấn đề: báo vườn ổn.

Thứ tự if quan trọng: điều kiện ở trên có mức ưu tiên cao hơn điều kiện phía dưới.

### QuickToggleTile

Component này hiển thị một thiết bị dạng ô nhanh. Props value/pending/disabled điều khiển trạng thái công tắc; onChange gọi về component cha. Style thay đổi khi value true để tạo phản hồi trực quan.

### Dữ liệu dẫn xuất trong Dashboard

- \`latest = overview?.latest || readings[0] || {}\`: ưu tiên số đo latest từ overview; nếu chưa có thì lấy phần tử đầu readings; nếu vẫn không có thì object rỗng.
- \`device = overview?.devices?.[0] || null\`: lấy thiết bị đầu tiên nếu tồn tại.
- \`openAlerts = alerts.filter(...)\`: chỉ giữ cảnh báo status open.
- \`temp/hum/soil\`: chuyển dữ liệu về Number và làm tròn phù hợp để hiển thị.

Đây là **derived data**: giá trị tính từ props/state hiện có, không cần tạo thêm useState.

### quickToggle(key, nextValue)

- Kiểm tra Backend đã kết nối chưa.
- Nếu \`busyKey\` đang có giá trị, bỏ qua thao tác khác để tránh gửi nhiều lệnh đồng thời.
- Đặt busyKey bằng pumpOn hoặc fanOn.
- \`onControl?.({ [key]: nextValue })\`: optional call gọi callback nếu có; computed property name tạo object với tên field động. Ví dụ key="pumpOn", nextValue=true tạo \`{ pumpOn: true }\`.
- catch hiển thị lỗi; finally xóa busyKey.

### JSX điều kiện

- \`condition ? <A/> : <B/>\`: chọn một trong hai giao diện.
- \`condition && <A/>\`: chỉ render A khi condition đúng.
- \`openAlerts.slice(0, 3).map(...)\`: chỉ hiển thị tối đa 3 cảnh báo đầu.
- \`key={String(item._id || item.id)}\`: ID ổn định để React theo dõi item trong danh sách.

## 3. AlertsScreen.js — quản lý cảnh báo

### FILTERS

Mảng FILTERS mô tả ba lựa chọn lọc: open, closed và all. Mỗi nút được tạo bằng map.

### State

- busyId: ID cảnh báo đang được xác nhận.
- busyAll: trạng thái đang xác nhận hàng loạt.
- filter: bộ lọc đang chọn.

### Dữ liệu lọc

- openAlerts: status === "open".
- closedAlerts: status !== "open".
- visible: chọn openAlerts, closedAlerts hoặc alerts tùy filter.

### acknowledge(item)

Kiểm tra kết nối; nếu chưa có Backend thì không thể ghi trạng thái thật. Sau đó đặt busyId, gọi callback onAcknowledge từ App, catch lỗi và finally xóa busyId.

### acknowledgeAll()

Dùng vòng lặp \`for...of\` và \`await\` để xác nhận tuần tự từng cảnh báo. Cách này tránh gửi đồng thời nhiều request nhưng sẽ chậm hơn Promise.all. Nếu một request lỗi, vòng lặp dừng và catch hiển thị lỗi.

## 4. SensorsScreen.js — xem số đo và biểu đồ

### METRICS

Mảng cấu hình các loại số đo. Mỗi object lưu key dữ liệu, nhãn, icon, đơn vị, màu và mức sàn cho biểu đồ. Nhờ cấu hình này, một biểu đồ có thể tái sử dụng cho nhiệt độ, độ ẩm không khí và độ ẩm đất.

### Chọn dữ liệu

- selectedKey: metric người dùng chọn.
- latest: readings[0] hoặc object rỗng.
- chartReadings: copy mảng readings bằng spread để không sort trực tiếp mảng props; sau đó sort theo recordedAt cũ → mới và lấy 10 phần tử cuối.
- activeMetric: tìm cấu hình có key khớp selectedKey; fallback METRICS[0].
- values: map mỗi reading thành Number của field đang chọn.
- maxChart/minVal/maxVal/avgVal: tính giới hạn, nhỏ nhất, lớn nhất và trung bình.

### Tại sao phải copy trước sort?

\`[...readings].sort(...)\` tạo mảng mới. Array.sort sửa trực tiếp mảng gốc; nếu sort thẳng props readings thì có thể làm thay đổi dữ liệu mà component cha đang quản lý.

## 5. SettingsScreen.js — trạng thái kết nối và thông báo

SettingsScreen chủ yếu là component trình bày. Nó nhận props từ App:
- connected, usingDemoData, error: trạng thái Backend/dữ liệu.
- remotePushReady, registeringPush, pushRegistrationError: trạng thái FCM.
- onRefresh, onTestNotification, onTestRemoteNotification, onRegisterPush: callback thao tác.

\`InfoRow({label, value, selectable})\` là component con hiển thị một dòng thông tin. selectable cho phép người dùng chọn/copy URL hoặc ID.

\`{error ? <Text ...>{error}</Text> : null}\` chỉ hiện lỗi khi error có nội dung.

Các ActionButton chỉ gọi callback cha; SettingsScreen không tự gửi HTTP/FCM. Điều này giữ đúng phân chia: màn hình hiển thị, App điều phối, service thực hiện nghiệp vụ.

## 6. Quy tắc truyền dữ liệu giữa các màn hình

App là component cha:
- App gọi useFarmData để lấy data.
- App truyền data/state xuống Screen qua props.
- Screen gọi callback như onControl/onRefresh/onAcknowledge.
- Callback chạy ngược về App.
- App gọi custom hook hoặc API client.
- Backend xử lý và phản hồi.
- Hook cập nhật state.
- React render lại Screen.

Đây là luồng **one-way data flow**: dữ liệu đi từ cha xuống con bằng props; hành động từ con báo ngược lên cha qua callback.
