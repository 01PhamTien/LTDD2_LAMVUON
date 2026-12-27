- File nguồn: `mobile/src/screens/DevicesScreen.js`
- SHA nguồn: `62c57fe382e5f4498d4b5af074f7327dca2fd157`
- Số dòng nguồn: 299

# Hướng dẫn đọc từng dòng: mobile/src/screens/DevicesScreen.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React, { useEffect, useState } from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import { Alert, Image, StyleSheet, Switch, Text, View } from "react-native";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | `import {` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 4 | `ActionButton,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 5 | `Card,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 6 | `COLORS,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 7 | `Pill,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 8 | `ScreenScroll,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 9 | `SectionTitle,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 10 | `cardShadow` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 11 | `} from "../components/ui";` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 12 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 13 | `const DEVICE_BANNER = require("../../assets/device-garden.jpg");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 14 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 15 | `function DeviceControl({ icon, title, gpio, description, value, pending, onChange, disabled, accent, softBg, borderColor }) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 16 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 17 | `<Card` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 18 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 19 | `styles.controlCard,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 20 | `value && { backgroundColor: softBg, borderColor }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 21 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 22 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 23 | `<View style={styles.controlTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 24 | `<View style={[styles.controlIconBox, { backgroundColor: value ? "#FFFFFF" : softBg, borderColor }]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 25 | `<Text style={{ fontSize: 27 }}>{icon}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 26 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 27 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 28 | `<View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 29 | `<Text style={styles.controlTitle}>{title}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 30 | `<Pill label={gpio} tone="gray" />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 31 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 32 | `<Text style={styles.controlDesc}>{description}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 33 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 34 | `<Switch` | Switch hiển thị công tắc bật/tắt; value là trạng thái và onValueChange nhận trạng thái mới. |
| 35 | `value={Boolean(value)}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 36 | `onValueChange={onChange}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 37 | `disabled={disabled}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 38 | `trackColor={{ false: "#E4DDD2", true: borderColor }}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 39 | `thumbColor={value ? accent : "#FFFFFF"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 40 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 41 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 42 | `<View style={[styles.controlFooter, { borderTopColor: value ? borderColor : COLORS.border }]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 43 | `<Text style={styles.controlStatusNote}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 44 | `{pending ? "⏳ Đang chờ ESP32 xác nhận..." : value ? "✨ Thiết bị đang hoạt động" : "💤 Đã xác nhận tắt"}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 45 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 46 | `<Pill` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 47 | `label={pending ? "ĐANG GỬI" : value ? "ĐANG BẬT" : "ĐANG TẮT"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 48 | `tone={pending ? "amber" : value ? "green" : "gray"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 49 | `dot` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 50 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 51 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 52 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 53 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 54 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 55 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 56 | `export default function DevicesScreen({ device, connected, usingDemoData, refreshing, onRefresh, onControl }) {` | Khai báo component React và export mặc định để App hoặc navigator có thể hiển thị component này. |
| 57 | `const [busy, setBusy] = useState(false);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 58 | `const [pending, setPending] = useState({ pumpOn: null, fanOn: null });` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 59 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 60 | `useEffect(() => {` | React Hook useEffect chạy tác vụ phụ sau render, ví dụ gọi API, đăng ký listener hoặc tạo timer. |
| 61 | `setPending((current) => {` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 62 | `const next = { ...current };` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 63 | `if (current.pumpOn !== null && device?.pumpOn === current.pumpOn) next.pumpOn = null;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 64 | `if (current.fanOn !== null && device?.fanOn === current.fanOn) next.fanOn = null;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 65 | `return next.pumpOn === current.pumpOn && next.fanOn === current.fanOn ? current : next;` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 66 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 67 | `}, [device?.pumpOn, device?.fanOn]);` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 68 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 69 | `useEffect(() => {` | React Hook useEffect chạy tác vụ phụ sau render, ví dụ gọi API, đăng ký listener hoặc tạo timer. |
| 70 | `if (pending.pumpOn === null && pending.fanOn === null) return undefined;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 71 | `const timer = setTimeout(() => setPending({ pumpOn: null, fanOn: null }), 10000);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 72 | `return () => clearTimeout(timer);` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 73 | `}, [pending.pumpOn, pending.fanOn]);` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 74 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 75 | `async function changeControl(payload) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 76 | `if (!connected) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 77 | `Alert.alert("Chưa kết nối Backend", "Kiểm tra Backend, địa chỉ API và kết nối mạng trước khi gửi lệnh.");` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 78 | `return;` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 79 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 80 | `setPending((current) => ({ ...current, ...payload }));` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 81 | `setBusy(true);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 82 | `try {` | Mở khối try để chạy thao tác có thể lỗi, thường là gọi API hoặc xử lý thông báo. |
| 83 | `await onControl(payload);` | await chờ Promise hoàn tất trước khi chạy câu lệnh tiếp theo trong hàm async. |
| 84 | `} catch (error) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 85 | `setPending((current) => ({` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 86 | `...current,` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 87 | `...(payload.pumpOn !== undefined ? { pumpOn: null } : {}),` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 88 | `...(payload.fanOn !== undefined ? { fanOn: null } : {})` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 89 | `}));` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 90 | `Alert.alert("Không thể điều khiển", error.message);` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 91 | `} finally {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 92 | `setBusy(false);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 93 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 94 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 95 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 96 | `const pumpPending = pending.pumpOn !== null;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 97 | `const fanPending = pending.fanOn !== null;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 98 | `const anyOn = Boolean(device?.pumpOn \\|\\| device?.fanOn);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 99 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 100 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 101 | `<ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 102 | `{/* Cute Illustrated Device Header */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 103 | `<View style={[styles.bannerCard, cardShadow(COLORS.blue, 0.12)]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 104 | `<Image source={DEVICE_BANNER} style={styles.bannerImage} resizeMode="cover" />` | Image hiển thị hình ảnh; source xác định ảnh được nạp từ asset hoặc URI. |
| 105 | `<View style={styles.bannerInfo}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 106 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 107 | `<Text style={styles.bannerEyebrow}>THIẾT BỊ ĐANG CHỌN</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 108 | `<Text style={styles.bannerTitle}>{device?.deviceId \\|\\| "device_01"}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 109 | `<Text style={styles.bannerSub}>Nguồn: {device?.source \\|\\| "chưa xác định"}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 110 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 111 | `<Pill label={device?.online ? "ONLINE" : "OFFLINE"} tone={device?.online ? "green" : "amber"} dot />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 112 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 113 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 114 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 115 | `{usingDemoData ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 116 | `<View style={styles.demoBox}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 117 | `<Text style={{ fontSize: 15 }}>🌼</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 118 | `<Text style={styles.demoText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 119 | `Bạn đang xem thiết bị mẫu. Công tắc chỉ gửi lệnh khi Backend đã kết nối.` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 120 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 121 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 122 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 123 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 124 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 125 | `<SectionTitle icon="🎛️" title="Điều khiển thiết bị" subtitle="Gửi lệnh 2 chiều qua MQTT" />` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 126 | `<DeviceControl` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 127 | `icon="🚿"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 128 | `title="Máy bơm tưới"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 129 | `gpio="GPIO 26"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 130 | `description="Cấp nước cho chậu cây qua relay"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 131 | `value={pumpPending ? pending.pumpOn : device?.pumpOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 132 | `pending={pumpPending}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 133 | `disabled={busy \\|\\| pumpPending}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 134 | `accent={COLORS.blue}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 135 | `softBg={COLORS.blueSoft}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 136 | `borderColor={COLORS.blueBorder}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 137 | `onChange={(value) => changeControl({ pumpOn: value })}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 138 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 139 | `<DeviceControl` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 140 | `icon="🌀"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 141 | `title="Quạt thông gió"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 142 | `gpio="GPIO 25"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 143 | `description="Làm mát & lưu thông khí trong vườn"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 144 | `value={fanPending ? pending.fanOn : device?.fanOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 145 | `pending={fanPending}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 146 | `disabled={busy \\|\\| fanPending}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 147 | `accent={COLORS.green}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 148 | `softBg={COLORS.greenSoft}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 149 | `borderColor={COLORS.greenBorder}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 150 | `onChange={(value) => changeControl({ fanOn: value })}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 151 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 152 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 153 | `<View style={styles.quickRow}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 154 | `<ActionButton` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 155 | `icon="🛑"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 156 | `label="Tắt tất cả"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 157 | `variant="danger"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 158 | `disabled={!connected \\|\\| busy \\|\\| !anyOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 159 | `onPress={() => changeControl({ pumpOn: false, fanOn: false })}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 160 | `style={{ flex: 1 }}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 161 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 162 | `<ActionButton` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 163 | `icon="🔄"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 164 | `label="Cập nhật"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 165 | `variant="secondary"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 166 | `disabled={refreshing}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 167 | `onPress={onRefresh}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 168 | `style={{ flex: 1 }}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 169 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 170 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 171 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 172 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 173 | `<Card style={styles.safetyCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 174 | `<Text style={styles.safetyTitle}>🛡️ Lưu ý an toàn điện</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 175 | `<Text style={styles.safetyText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 176 | `Nguyên mẫu điều khiển tải DC 5V qua relay. Không bật đồng thời bơm và quạt khi chưa xác nhận dòng khởi động so với adapter 5V–2A; bổ sung cầu chì DC và bọc cách điện trước khi vận hành lâu dài. Không dùng cho điện lưới 220V.` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 177 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 178 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 179 | `</ScreenScroll>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 180 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 181 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 182 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 183 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 184 | `bannerCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 185 | `borderRadius: 26,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 186 | `overflow: "hidden",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 187 | `backgroundColor: "#FFFFFF",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 188 | `borderWidth: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 189 | `borderColor: "#FFFFFF"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 190 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 191 | `bannerImage: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 192 | `width: "100%",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 193 | `height: 158` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 194 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 195 | `bannerInfo: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 196 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 197 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 198 | `paddingHorizontal: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 199 | `paddingVertical: 13,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 200 | `borderTopWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 201 | `borderTopColor: COLORS.border` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 202 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 203 | `bannerEyebrow: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 204 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 205 | `fontSize: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 206 | `fontWeight: "800",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 207 | `letterSpacing: 0.7` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 208 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 209 | `bannerTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 210 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 211 | `fontSize: 19,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 212 | `fontWeight: "900",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 213 | `marginTop: 2` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 214 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 215 | `bannerSub: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 216 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 217 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 218 | `marginTop: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 219 | `fontWeight: "600"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 220 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 221 | `demoBox: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 222 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 223 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 224 | `gap: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 225 | `backgroundColor: COLORS.amberSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 226 | `borderRadius: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 227 | `padding: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 228 | `borderWidth: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 229 | `borderColor: COLORS.amberBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 230 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 231 | `demoText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 232 | `flex: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 233 | `color: COLORS.amber,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 234 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 235 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 236 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 237 | `controlCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 238 | `marginBottom: 11` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 239 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 240 | `controlTop: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 241 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 242 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 243 | `gap: 12` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 244 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 245 | `controlIconBox: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 246 | `width: 52,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 247 | `height: 52,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 248 | `borderRadius: 18,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 249 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 250 | `justifyContent: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 251 | `borderWidth: 1.5` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 252 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 253 | `controlTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 254 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 255 | `fontSize: 15.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 256 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 257 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 258 | `controlDesc: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 259 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 260 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 261 | `marginTop: 4,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 262 | `fontWeight: "600"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 263 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 264 | `controlFooter: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 265 | `marginTop: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 266 | `paddingTop: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 267 | `borderTopWidth: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 268 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 269 | `justifyContent: "space-between",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 270 | `alignItems: "center"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 271 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 272 | `controlStatusNote: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 273 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 274 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 275 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 276 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 277 | `quickRow: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 278 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 279 | `gap: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 280 | `marginTop: 2` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 281 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 282 | `safetyCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 283 | `backgroundColor: COLORS.amberSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 284 | `borderColor: COLORS.amberBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 285 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 286 | `safetyTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 287 | `color: COLORS.amber,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 288 | `fontWeight: "900",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 289 | `fontSize: 13.5` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 290 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 291 | `safetyText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 292 | `color: "#7C5214",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 293 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 294 | `lineHeight: 18,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 295 | `marginTop: 6,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 296 | `fontWeight: "600"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 297 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 298 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 299 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 299 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.