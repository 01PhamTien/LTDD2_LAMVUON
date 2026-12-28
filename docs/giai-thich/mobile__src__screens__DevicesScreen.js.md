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
| 4 | `ActionButton,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `import {`. Dòng sau tiếp tục ngữ cảnh: `Card,`. |
| 5 | `Card,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `ActionButton,`. Dòng sau tiếp tục ngữ cảnh: `COLORS,`. |
| 6 | `COLORS,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `Card,`. Dòng sau tiếp tục ngữ cảnh: `Pill,`. |
| 7 | `Pill,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `COLORS,`. Dòng sau tiếp tục ngữ cảnh: `ScreenScroll,`. |
| 8 | `ScreenScroll,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `Pill,`. Dòng sau tiếp tục ngữ cảnh: `SectionTitle,`. |
| 9 | `SectionTitle,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `ScreenScroll,`. Dòng sau tiếp tục ngữ cảnh: `cardShadow`. |
| 10 | `cardShadow` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `SectionTitle,`. Dòng sau tiếp tục ngữ cảnh: `} from "../components/ui";`. |
| 11 | `} from "../components/ui";` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 12 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 13 | `const DEVICE_BANNER = require("../../assets/device-garden.jpg");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 14 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 15 | `function DeviceControl({ icon, title, gpio, description, value, pending, onChange, disabled, accent, softBg, borderColor }) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 16 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 17 | `<Card` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 18 | `style={[` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<Card`. Dòng sau tiếp tục ngữ cảnh: `styles.controlCard,`. |
| 19 | `styles.controlCard,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `value && { backgroundColor: softBg, borderColor }`. |
| 20 | `value && { backgroundColor: softBg, borderColor }` | Biểu thức điều kiện AND trong JSX/JavaScript: chỉ khi các điều kiện cần thiết đều đúng thì phần tử hoặc biểu thức phía sau mới được thực hiện/hiển thị. |
| 21 | `]}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `value && { backgroundColor: softBg, borderColor }`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 22 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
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
| 35 | `value={Boolean(value)}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `Boolean(value)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 36 | `onValueChange={onChange}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 37 | `disabled={disabled}` | disabled quyết định component có bị khóa tương tác hay không. Giá trị `disabled` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 38 | `trackColor={{ false: "#E4DDD2", true: borderColor }}` | Prop `trackColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `{ false: "#E4DDD2", true: borderColor }` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 39 | `thumbColor={value ? accent : "#FFFFFF"}` | Prop `thumbColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `value ? accent : "#FFFFFF"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 40 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 41 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 42 | `<View style={[styles.controlFooter, { borderTopColor: value ? borderColor : COLORS.border }]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 43 | `<Text style={styles.controlStatusNote}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 44 | `{pending ? "⏳ Đang chờ ESP32 xác nhận..." : value ? "✨ Thiết bị đang hoạt động" : "💤 Đã xác nhận tắt"}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 45 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 46 | `<Pill` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 47 | `label={pending ? "ĐANG GỬI" : value ? "ĐANG BẬT" : "ĐANG TẮT"}` | label là nội dung chữ/nhãn hiển thị. Giá trị `pending ? "ĐANG GỬI" : value ? "ĐANG BẬT" : "ĐANG TẮT"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 48 | `tone={pending ? "amber" : value ? "green" : "gray"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `pending ? "amber" : value ? "green" : "gray"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 49 | `dot` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `tone={pending ? "amber" : value ? "green" : "gray"}`. Dòng sau tiếp tục ngữ cảnh: `/>`. |
| 50 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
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
| 115 | `{usingDemoData ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 116 | `<View style={styles.demoBox}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 117 | `<Text style={{ fontSize: 15 }}>🌼</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 118 | `<Text style={styles.demoText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 119 | `Bạn đang xem thiết bị mẫu. Công tắc chỉ gửi lệnh khi Backend đã kết nối.` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<Text style={styles.demoText}>`. Dòng sau tiếp tục ngữ cảnh: `</Text>`. |
| 120 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 121 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 122 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 123 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 124 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 125 | `<SectionTitle icon="🎛️" title="Điều khiển thiết bị" subtitle="Gửi lệnh 2 chiều qua MQTT" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View>`. Dòng sau tiếp tục ngữ cảnh: `<DeviceControl`. |
| 126 | `<DeviceControl` | Bắt đầu JSX component `DeviceControl`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 127 | `icon="🚿"` | Prop `icon` truyền biểu tượng có giá trị "🚿" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 128 | `title="Máy bơm tưới"` | Prop `title` truyền tiêu đề có giá trị "Máy bơm tưới" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 129 | `gpio="GPIO 26"` | Prop `gpio` truyền giá trị cấu hình dạng chữ có giá trị "GPIO 26" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 130 | `description="Cấp nước cho chậu cây qua relay"` | Prop `description` truyền giá trị cấu hình dạng chữ có giá trị "Cấp nước cho chậu cây qua relay" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 131 | `value={pumpPending ? pending.pumpOn : device?.pumpOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 132 | `pending={pumpPending}` | Prop `pending` truyền một biểu thức JavaScript xuống component con.. Giá trị `pumpPending` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 133 | `disabled={busy \\|\\| pumpPending}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 134 | `accent={COLORS.blue}` | Prop `accent` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.blue` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 135 | `softBg={COLORS.blueSoft}` | Prop `softBg` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.blueSoft` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 136 | `borderColor={COLORS.blueBorder}` | Prop `borderColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.blueBorder` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 137 | `onChange={(value) => changeControl({ pumpOn: value })}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 138 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 139 | `<DeviceControl` | Bắt đầu JSX component `DeviceControl`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 140 | `icon="🌀"` | Prop `icon` truyền biểu tượng có giá trị "🌀" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 141 | `title="Quạt thông gió"` | Prop `title` truyền tiêu đề có giá trị "Quạt thông gió" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 142 | `gpio="GPIO 25"` | Prop `gpio` truyền giá trị cấu hình dạng chữ có giá trị "GPIO 25" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 143 | `description="Làm mát & lưu thông khí trong vườn"` | Prop `description` truyền giá trị cấu hình dạng chữ có giá trị "Làm mát & lưu thông khí trong vườn" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 144 | `value={fanPending ? pending.fanOn : device?.fanOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 145 | `pending={fanPending}` | Prop `pending` truyền một biểu thức JavaScript xuống component con.. Giá trị `fanPending` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 146 | `disabled={busy \\|\\| fanPending}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 147 | `accent={COLORS.green}` | Prop `accent` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.green` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 148 | `softBg={COLORS.greenSoft}` | Prop `softBg` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.greenSoft` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 149 | `borderColor={COLORS.greenBorder}` | Prop `borderColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.greenBorder` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 150 | `onChange={(value) => changeControl({ fanOn: value })}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 151 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 152 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 153 | `<View style={styles.quickRow}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 154 | `<ActionButton` | Bắt đầu JSX component `ActionButton`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 155 | `icon="🛑"` | Prop `icon` truyền biểu tượng có giá trị "🛑" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 156 | `label="Tắt tất cả"` | Prop `label` truyền nhãn có giá trị "Tắt tất cả" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 157 | `variant="danger"` | Prop `variant` truyền kiểu hiển thị có giá trị "danger" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 158 | `disabled={!connected \\|\\| busy \\|\\| !anyOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 159 | `onPress={() => changeControl({ pumpOn: false, fanOn: false })}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 160 | `style={{ flex: 1 }}` | style nhận object/mảng style để định dạng component. Giá trị `{ flex: 1 }` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 161 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 162 | `<ActionButton` | Bắt đầu JSX component `ActionButton`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 163 | `icon="🔄"` | Prop `icon` truyền biểu tượng có giá trị "🔄" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 164 | `label="Cập nhật"` | Prop `label` truyền nhãn có giá trị "Cập nhật" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 165 | `variant="secondary"` | Prop `variant` truyền kiểu hiển thị có giá trị "secondary" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 166 | `disabled={refreshing}` | disabled quyết định component có bị khóa tương tác hay không. Giá trị `refreshing` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 167 | `onPress={onRefresh}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 168 | `style={{ flex: 1 }}` | style nhận object/mảng style để định dạng component. Giá trị `{ flex: 1 }` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 169 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 170 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 171 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 172 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 173 | `<Card style={styles.safetyCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 174 | `<Text style={styles.safetyTitle}>🛡️ Lưu ý an toàn điện</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 175 | `<Text style={styles.safetyText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 176 | `Nguyên mẫu điều khiển tải DC 5V qua relay. Không bật đồng thời bơm và quạt khi chưa xác nhận dòng khởi động so với adapter 5V–2A; bổ sung cầu chì DC và bọc cách điện trước khi vận hành lâu dài. Không dùng cho điện lưới 220V.` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<Text style={styles.safetyText}>`. Dòng sau tiếp tục ngữ cảnh: `</Text>`. |
| 177 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 178 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 179 | `</ScreenScroll>` | Đóng thẻ JSX `</ScreenScroll>`; đánh dấu kết thúc vùng giao diện của component con vừa mở. |
| 180 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 181 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 182 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 183 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 184 | `bannerCard: {` | Thuộc tính object `bannerCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 185 | `borderRadius: 26,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `26`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 186 | `overflow: "hidden",` | Thuộc tính style `overflow` điều chỉnh cách xử lý nội dung tràn; giá trị hiện tại là `"hidden"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 187 | `backgroundColor: "#FFFFFF",` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `"#FFFFFF"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 188 | `borderWidth: 2,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 189 | `borderColor: "#FFFFFF"` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `"#FFFFFF"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 190 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 191 | `bannerImage: {` | Thuộc tính object `bannerImage` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 192 | `width: "100%",` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `"100%"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 193 | `height: 158` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `158`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 194 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 195 | `bannerInfo: {` | Thuộc tính object `bannerInfo` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 196 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 197 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 198 | `paddingHorizontal: 16,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 199 | `paddingVertical: 13,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `13`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 200 | `borderTopWidth: 1.5,` | Thuộc tính object `borderTopWidth` nhận giá trị `1.5`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 201 | `borderTopColor: COLORS.border` | Thuộc tính object `borderTopColor` nhận giá trị `COLORS.border`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 202 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 203 | `bannerEyebrow: {` | Thuộc tính object `bannerEyebrow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 204 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 205 | `fontSize: 10,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 206 | `fontWeight: "800",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 207 | `letterSpacing: 0.7` | Thuộc tính style `letterSpacing` điều chỉnh khoảng cách giữa ký tự; giá trị hiện tại là `0.7`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 208 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 209 | `bannerTitle: {` | Thuộc tính object `bannerTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 210 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 211 | `fontSize: 19,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `19`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 212 | `fontWeight: "900",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 213 | `marginTop: 2` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 214 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 215 | `bannerSub: {` | Thuộc tính object `bannerSub` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 216 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 217 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 218 | `marginTop: 2,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 219 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 220 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 221 | `demoBox: {` | Thuộc tính object `demoBox` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 222 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 223 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 224 | `gap: 8,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 225 | `backgroundColor: COLORS.amberSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.amberSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 226 | `borderRadius: 16,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 227 | `padding: 12,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 228 | `borderWidth: 1,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 229 | `borderColor: COLORS.amberBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.amberBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 230 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 231 | `demoText: {` | Thuộc tính object `demoText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 232 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 233 | `color: COLORS.amber,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.amber`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 234 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 235 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 236 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 237 | `controlCard: {` | Thuộc tính object `controlCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 238 | `marginBottom: 11` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `11`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 239 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 240 | `controlTop: {` | Thuộc tính object `controlTop` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 241 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 242 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 243 | `gap: 12` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 244 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 245 | `controlIconBox: {` | Thuộc tính object `controlIconBox` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 246 | `width: 52,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `52`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 247 | `height: 52,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `52`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 248 | `borderRadius: 18,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `18`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 249 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 250 | `justifyContent: "center",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 251 | `borderWidth: 1.5` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 252 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 253 | `controlTitle: {` | Thuộc tính object `controlTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 254 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 255 | `fontSize: 15.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `15.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 256 | `fontWeight: "900"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 257 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 258 | `controlDesc: {` | Thuộc tính object `controlDesc` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 259 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 260 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 261 | `marginTop: 4,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `4`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 262 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 263 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 264 | `controlFooter: {` | Thuộc tính object `controlFooter` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 265 | `marginTop: 12,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 266 | `paddingTop: 10,` | Thuộc tính object `paddingTop` nhận giá trị `10`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 267 | `borderTopWidth: 1,` | Thuộc tính object `borderTopWidth` nhận giá trị `1`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 268 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 269 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 270 | `alignItems: "center"` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 271 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 272 | `controlStatusNote: {` | Thuộc tính object `controlStatusNote` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 273 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 274 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 275 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 276 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 277 | `quickRow: {` | Thuộc tính object `quickRow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 278 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 279 | `gap: 10,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 280 | `marginTop: 2` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 281 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 282 | `safetyCard: {` | Thuộc tính object `safetyCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 283 | `backgroundColor: COLORS.amberSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.amberSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 284 | `borderColor: COLORS.amberBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.amberBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 285 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 286 | `safetyTitle: {` | Thuộc tính object `safetyTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 287 | `color: COLORS.amber,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.amber`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 288 | `fontWeight: "900",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 289 | `fontSize: 13.5` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `13.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 290 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 291 | `safetyText: {` | Thuộc tính object `safetyText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 292 | `color: "#7C5214",` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `"#7C5214"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 293 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 294 | `lineHeight: 18,` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `18`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 295 | `marginTop: 6,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `6`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 296 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 297 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 298 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 299 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 299 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.