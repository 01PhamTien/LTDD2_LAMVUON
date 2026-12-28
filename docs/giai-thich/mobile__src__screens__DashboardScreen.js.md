- File nguồn: `mobile/src/screens/DashboardScreen.js`
- SHA nguồn: `52ee1d3e5204b9321d2e49f87b5801257a076e79`
- Số dòng nguồn: 469

# Hướng dẫn đọc từng dòng: mobile/src/screens/DashboardScreen.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React, { useState } from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import { Alert, Image, Pressable, StyleSheet, Switch, Text, View } from "react-native";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | `import {` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 4 | `Card,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `import {`. Dòng sau tiếp tục ngữ cảnh: `COLORS,`. |
| 5 | `COLORS,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `Card,`. Dòng sau tiếp tục ngữ cảnh: `MetricCard,`. |
| 6 | `MetricCard,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `COLORS,`. Dòng sau tiếp tục ngữ cảnh: `Pill,`. |
| 7 | `Pill,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `MetricCard,`. Dòng sau tiếp tục ngữ cảnh: `ScreenScroll,`. |
| 8 | `ScreenScroll,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `Pill,`. Dòng sau tiếp tục ngữ cảnh: `SectionTitle,`. |
| 9 | `SectionTitle,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `ScreenScroll,`. Dòng sau tiếp tục ngữ cảnh: `cardShadow,`. |
| 10 | `cardShadow,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `SectionTitle,`. Dòng sau tiếp tục ngữ cảnh: `formatClock`. |
| 11 | `formatClock` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `cardShadow,`. Dòng sau tiếp tục ngữ cảnh: `} from "../components/ui";`. |
| 12 | `} from "../components/ui";` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 13 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 14 | `const HERO_IMAGE = require("../../assets/hero-farm.jpg");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 15 | `const MASCOT_HAPPY = require("../../assets/mascot-happy.jpg");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 16 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 17 | `function buildGardenMood(latest, openAlerts) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 18 | `const temp = Number(latest.temperature ?? 0);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 19 | `const soil = Number(latest.soilMoisture ?? 0);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 20 | `if (latest.flameDetected) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 21 | `return { label: "Cảnh báo lửa!", tone: "red", tip: "Kiểm tra cảm biến lửa & khu vực vườn ngay nhé!" };` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 22 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 23 | `if (temp >= 35) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 24 | `return { label: "Trời hơi nóng nè", tone: "amber", tip: "Nhiệt độ đang cao, nên bật quạt thông gió để làm mát vườn." };` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 25 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 26 | `if (soil > 0 && soil < 30) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 27 | `return { label: "Cây khát nước rồi!", tone: "amber", tip: "Độ ẩm đất dưới 30%, bạn có thể bật máy bơm tưới ngay bên dưới." };` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 28 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 29 | `if (openAlerts.length > 0) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 30 | `return { label: `Có ${openAlerts.length} lưu ý`, tone: "sakura", tip: "Xem tab Cảnh báo để kiểm tra các thông báo mới nha." };` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 31 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 32 | `return { label: "Vườn đang êm lắm", tone: "green", tip: "Nhiệt độ và độ ẩm ổn định — các bé cây đang rất vui!" };` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 33 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 34 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 35 | `function QuickToggleTile({ icon, title, subtitle, value, pending, disabled, accent, softBg, borderColor, onChange }) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 36 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 37 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 38 | `style={[` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View`. Dòng sau tiếp tục ngữ cảnh: `styles.quickTile,`. |
| 39 | `styles.quickTile,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `cardShadow(value ? accent : "#6E5238", value ? 0.14 : 0.06),`. |
| 40 | `cardShadow(value ? accent : "#6E5238", value ? 0.14 : 0.06),` | Toán tử ba ngôi chọn một trong hai nhánh: điều kiện trước dấu ? đúng thì dùng nhánh giữa ? và :, sai thì dùng nhánh sau :. Trong JSX, nó quyết định phần giao diện được render. |
| 41 | `value && { backgroundColor: softBg, borderColor }` | Biểu thức điều kiện AND trong JSX/JavaScript: chỉ khi các điều kiện cần thiết đều đúng thì phần tử hoặc biểu thức phía sau mới được thực hiện/hiển thị. |
| 42 | `]}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `value && { backgroundColor: softBg, borderColor }`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 43 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 44 | `<View style={styles.quickTileTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 45 | `<View style={[styles.quickIconCircle, { backgroundColor: value ? "#FFFFFF" : softBg, borderColor }]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 46 | `<Text style={{ fontSize: 19 }}>{icon}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 47 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 48 | `<Switch` | Switch hiển thị công tắc bật/tắt; value là trạng thái và onValueChange nhận trạng thái mới. |
| 49 | `value={Boolean(value)}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `Boolean(value)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 50 | `onValueChange={onChange}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 51 | `disabled={disabled}` | disabled quyết định component có bị khóa tương tác hay không. Giá trị `disabled` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 52 | `trackColor={{ false: "#E4DDD2", true: borderColor }}` | Prop `trackColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `{ false: "#E4DDD2", true: borderColor }` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 53 | `thumbColor={value ? accent : "#FFFFFF"}` | Prop `thumbColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `value ? accent : "#FFFFFF"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 54 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 55 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 56 | `<Text style={styles.quickTileTitle}>{title}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 57 | `<Text style={[styles.quickTileSub, value && { color: accent }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 58 | `{pending ? "Đang gửi lệnh..." : value ? "Đang hoạt động" : subtitle}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 59 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 60 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 61 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 62 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 63 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 64 | `export default function DashboardScreen({` | Khai báo component React và export mặc định để App hoặc navigator có thể hiển thị component này. |
| 65 | `overview,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `export default function DashboardScreen({`. Dòng sau tiếp tục ngữ cảnh: `readings,`. |
| 66 | `readings,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `overview,`. Dòng sau tiếp tục ngữ cảnh: `alerts,`. |
| 67 | `alerts,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `readings,`. Dòng sau tiếp tục ngữ cảnh: `connected,`. |
| 68 | `connected,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `alerts,`. Dòng sau tiếp tục ngữ cảnh: `usingDemoData,`. |
| 69 | `usingDemoData,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `connected,`. Dòng sau tiếp tục ngữ cảnh: `refreshing,`. |
| 70 | `refreshing,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `usingDemoData,`. Dòng sau tiếp tục ngữ cảnh: `onRefresh,`. |
| 71 | `onRefresh,` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 72 | `onNavigate,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `onRefresh,`. Dòng sau tiếp tục ngữ cảnh: `onControl`. |
| 73 | `onControl` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `onNavigate,`. Dòng sau tiếp tục ngữ cảnh: `}) {`. |
| 74 | `}) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 75 | `const latest = overview?.latest \\|\\| readings[0] \\|\\| {};` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 76 | `const device = overview?.devices?.[0] \\|\\| null;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 77 | `const openAlerts = alerts.filter((item) => item.status === "open");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 78 | `const mood = buildGardenMood(latest, openAlerts);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 79 | `const [busyKey, setBusyKey] = useState("");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 80 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 81 | `const temp = Number(latest.temperature ?? 0);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 82 | `const hum = Math.round(latest.humidity ?? 0);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 83 | `const soil = Math.round(latest.soilMoisture ?? 0);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 84 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 85 | `async function quickToggle(key, nextValue) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 86 | `if (!connected) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 87 | `Alert.alert("Chưa kết nối Backend", "Hãy kết nối Backend để điều khiển thiết bị thật nhé!");` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 88 | `return;` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 89 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 90 | `if (busyKey) return;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 91 | `setBusyKey(key);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 92 | `try {` | Mở khối try để chạy thao tác có thể lỗi, thường là gọi API hoặc xử lý thông báo. |
| 93 | `await onControl?.({ [key]: nextValue });` | await chờ Promise hoàn tất trước khi chạy câu lệnh tiếp theo trong hàm async. |
| 94 | `} catch (error) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 95 | `Alert.alert("Không gửi được lệnh", error.message);` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 96 | `} finally {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 97 | `setBusyKey("");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 98 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 99 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 100 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 101 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 102 | `<ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 103 | `{/* Hero Anime Banner */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 104 | `<View style={[styles.heroCard, cardShadow(COLORS.green, 0.14)]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 105 | `<Image source={HERO_IMAGE} style={styles.heroImage} resizeMode="cover" />` | Image hiển thị hình ảnh; source xác định ảnh được nạp từ asset hoặc URI. |
| 106 | `<View style={styles.heroTopRow}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 107 | `<Pill label={connected ? "KẾT NỐI TRỰC TIẾP" : "CHẾ ĐỘ DEMO"} tone={connected ? "green" : "amber"} dot />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 108 | `<Pill label={mood.label} tone={mood.tone} />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 109 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 110 | `<View style={styles.heroBottomBar}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 111 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 112 | `<Text style={styles.heroEyebrow}>NHIỆT ĐỘ VƯỜN</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 113 | `<View style={{ flexDirection: "row", alignItems: "baseline", gap: 3 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 114 | `<Text style={styles.heroTemp}>{temp.toFixed(1)}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 115 | `<Text style={styles.heroUnit}>°C</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 116 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 117 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 118 | `<View style={styles.heroStatsCol}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 119 | `<View style={styles.heroMiniStat}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 120 | `<Text style={styles.heroMiniLabel}>Thiết bị</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 121 | `<Text style={styles.heroMiniValue}>{device?.online ? "🟢 Online" : "🟡 Offline"}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 122 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 123 | `<View style={styles.heroMiniStat}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 124 | `<Text style={styles.heroMiniLabel}>Cảnh báo</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 125 | `<Text style={[styles.heroMiniValue, openAlerts.length > 0 && { color: COLORS.red }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 126 | `{openAlerts.length > 0 ? `🔔 ${openAlerts.length} mới` : "✨ Bình yên"}` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 127 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 128 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 129 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 130 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 131 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 132 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 133 | `{/* Cute Mascot Tip Strip */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 134 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 135 | `onPress={() => onNavigate(openAlerts.length ? "alerts" : "sensors")}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 136 | `style={({ pressed }) => [styles.tipCard, cardShadow(), pressed && { opacity: 0.9 }]}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 137 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 138 | `<Image source={MASCOT_HAPPY} style={styles.tipMascot} resizeMode="cover" />` | Image hiển thị hình ảnh; source xác định ảnh được nạp từ asset hoặc URI. |
| 139 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 140 | `<Text style={styles.tipTitle}>Gợi ý chăm vườn</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 141 | `<Text style={styles.tipText}>{mood.tip}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 142 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 143 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 144 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 145 | `{usingDemoData ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 146 | `<View style={styles.demoBanner}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 147 | `<Text style={{ fontSize: 16 }}>🌼</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 148 | `<Text style={styles.demoBannerText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 149 | `Đang hiển thị dữ liệu mẫu. Hãy chạy Backend & ESP32 để xem số thật nhé!` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<Text style={styles.demoBannerText}>`. Dòng sau tiếp tục ngữ cảnh: `</Text>`. |
| 150 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 151 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 152 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 153 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 154 | `{/* Quick Environment Metrics */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 155 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 156 | `<SectionTitle` | Bắt đầu JSX component `SectionTitle`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 157 | `icon="🌿"` | Prop `icon` truyền biểu tượng có giá trị "🌿" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 158 | `title="Môi trường hiện tại"` | Prop `title` truyền tiêu đề có giá trị "Môi trường hiện tại" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 159 | `subtitle={"Cập nhật lúc " + formatClock(latest.recordedAt)}` | subtitle là dòng mô tả phụ. Giá trị `"Cập nhật lúc " + formatClock(latest.recordedAt)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 160 | `action="Biểu đồ"` | Prop `action` truyền giá trị cấu hình dạng chữ có giá trị "Biểu đồ" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 161 | `onAction={() => onNavigate("sensors")}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 162 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 163 | `<View style={styles.grid}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 164 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 165 | `icon="💧"` | Prop `icon` truyền biểu tượng có giá trị "💧" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 166 | `label="Độ ẩm không khí"` | Prop `label` truyền nhãn có giá trị "Độ ẩm không khí" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 167 | `value={hum}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `hum` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 168 | `unit="%"` | Prop `unit` truyền đơn vị đo có giá trị "%" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 169 | `tone="blue"` | Prop `tone` truyền tên bộ màu có giá trị "blue" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 170 | `progress={hum}` | progress là giá trị hiện tại dùng vẽ thanh tiến độ. Giá trị `hum` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 171 | `note={hum >= 75 ? "Không khí khá ẩm" : hum <= 40 ? "Không khí hơi khô" : "Dễ chịu"}` | Prop `note` truyền một biểu thức JavaScript xuống component con.. Giá trị `hum >= 75 ? "Không khí khá ẩm" : hum <= 40 ? "Không khí hơi khô" : "Dễ chịu"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 172 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 173 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 174 | `icon="🌱"` | Prop `icon` truyền biểu tượng có giá trị "🌱" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 175 | `label="Độ ẩm đất"` | Prop `label` truyền nhãn có giá trị "Độ ẩm đất" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 176 | `value={soil}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `soil` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 177 | `unit="%"` | Prop `unit` truyền đơn vị đo có giá trị "%" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 178 | `tone={soil < 30 ? "amber" : "green"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `soil < 30 ? "amber" : "green"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 179 | `progress={soil}` | progress là giá trị hiện tại dùng vẽ thanh tiến độ. Giá trị `soil` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 180 | `note={soil < 30 ? "Nên tưới thêm nước" : soil > 75 ? "Đất rất ẩm" : "Đủ ẩm tốt"}` | Prop `note` truyền một biểu thức JavaScript xuống component con.. Giá trị `soil < 30 ? "Nên tưới thêm nước" : soil > 75 ? "Đất rất ẩm" : "Đủ ẩm tốt"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 181 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 182 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 183 | `icon="🔥"` | Prop `icon` truyền biểu tượng có giá trị "🔥" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 184 | `label="Cảm biến lửa"` | Prop `label` truyền nhãn có giá trị "Cảm biến lửa" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 185 | `value={latest.flameDetected ? "Có!" : "An toàn"}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `latest.flameDetected ? "Có!" : "An toàn"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 186 | `tone={latest.flameDetected ? "red" : "green"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `latest.flameDetected ? "red" : "green"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 187 | `note={latest.flameDetected ? "Kiểm tra ngay!" : "Không phát hiện tia lửa"}` | Prop `note` truyền một biểu thức JavaScript xuống component con.. Giá trị `latest.flameDetected ? "Kiểm tra ngay!" : "Không phát hiện tia lửa"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 188 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 189 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 190 | `icon="🦋"` | Prop `icon` truyền biểu tượng có giá trị "🦋" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 191 | `label="Chuyển động PIR"` | Prop `label` truyền nhãn có giá trị "Chuyển động PIR" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 192 | `value={latest.motionDetected ? "Có" : "Yên tĩnh"}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `latest.motionDetected ? "Có" : "Yên tĩnh"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 193 | `tone={latest.motionDetected ? "sakura" : "green"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `latest.motionDetected ? "sakura" : "green"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 194 | `note={latest.motionDetected ? "Vừa có người/vật qua" : "Chưa có chuyển động"}` | Prop `note` truyền một biểu thức JavaScript xuống component con.. Giá trị `latest.motionDetected ? "Vừa có người/vật qua" : "Chưa có chuyển động"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 195 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 196 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 197 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 198 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 199 | `{/* Quick Control Tiles directly on Dashboard */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 200 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 201 | `<SectionTitle` | Bắt đầu JSX component `SectionTitle`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 202 | `icon="🎛️"` | Prop `icon` truyền biểu tượng có giá trị "🎛️" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 203 | `title="Điều khiển nhanh"` | Prop `title` truyền tiêu đề có giá trị "Điều khiển nhanh" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 204 | `subtitle="Bật/tắt trực tiếp ngay tại đây"` | Prop `subtitle` truyền mô tả phụ có giá trị "Bật/tắt trực tiếp ngay tại đây" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 205 | `action="Chi tiết"` | Prop `action` truyền giá trị cấu hình dạng chữ có giá trị "Chi tiết" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 206 | `onAction={() => onNavigate("devices")}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 207 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 208 | `<View style={styles.grid}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 209 | `<QuickToggleTile` | Bắt đầu JSX component `QuickToggleTile`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 210 | `icon="🚿"` | Prop `icon` truyền biểu tượng có giá trị "🚿" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 211 | `title="Máy bơm tưới"` | Prop `title` truyền tiêu đề có giá trị "Máy bơm tưới" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 212 | `subtitle="Đang nghỉ"` | Prop `subtitle` truyền mô tả phụ có giá trị "Đang nghỉ" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 213 | `value={device?.pumpOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 214 | `pending={busyKey === "pumpOn"}` | Prop `pending` truyền một biểu thức JavaScript xuống component con.. Giá trị `busyKey === "pumpOn"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 215 | `disabled={Boolean(busyKey)}` | disabled quyết định component có bị khóa tương tác hay không. Giá trị `Boolean(busyKey)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 216 | `accent={COLORS.blue}` | Prop `accent` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.blue` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 217 | `softBg={COLORS.blueSoft}` | Prop `softBg` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.blueSoft` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 218 | `borderColor={COLORS.blueBorder}` | Prop `borderColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.blueBorder` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 219 | `onChange={(val) => quickToggle("pumpOn", val)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 220 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 221 | `<QuickToggleTile` | Bắt đầu JSX component `QuickToggleTile`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 222 | `icon="🌀"` | Prop `icon` truyền biểu tượng có giá trị "🌀" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 223 | `title="Quạt thông gió"` | Prop `title` truyền tiêu đề có giá trị "Quạt thông gió" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 224 | `subtitle="Đang nghỉ"` | Prop `subtitle` truyền mô tả phụ có giá trị "Đang nghỉ" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 225 | `value={device?.fanOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 226 | `pending={busyKey === "fanOn"}` | Prop `pending` truyền một biểu thức JavaScript xuống component con.. Giá trị `busyKey === "fanOn"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 227 | `disabled={Boolean(busyKey)}` | disabled quyết định component có bị khóa tương tác hay không. Giá trị `Boolean(busyKey)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 228 | `accent={COLORS.green}` | Prop `accent` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.green` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 229 | `softBg={COLORS.greenSoft}` | Prop `softBg` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.greenSoft` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 230 | `borderColor={COLORS.greenBorder}` | Prop `borderColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.greenBorder` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 231 | `onChange={(val) => quickToggle("fanOn", val)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 232 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 233 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 234 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 235 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 236 | `{/* Recent Alerts */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 237 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 238 | `<SectionTitle` | Bắt đầu JSX component `SectionTitle`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 239 | `icon="🔔"` | Prop `icon` truyền biểu tượng có giá trị "🔔" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 240 | `title="Cảnh báo gần đây"` | Prop `title` truyền tiêu đề có giá trị "Cảnh báo gần đây" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 241 | `action="Tất cả"` | Prop `action` truyền giá trị cấu hình dạng chữ có giá trị "Tất cả" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 242 | `onAction={() => onNavigate("alerts")}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 243 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 244 | `{openAlerts.length === 0 ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 245 | `<Card style={styles.emptyAlertCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 246 | `<Text style={{ fontSize: 22 }}>🍀</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 247 | `<Text style={styles.emptyAlertText}>Không có cảnh báo đang mở — vườn xinh đang ổn lắm!</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 248 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 249 | `) : (` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 250 | `openAlerts.slice(0, 3).map((item) => (` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 251 | `<Card key={String(item._id \\|\\| item.id)} style={styles.alertRow}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 252 | `<View style={[` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 253 | `styles.alertIconWrap,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View style={[`. Dòng sau tiếp tục ngữ cảnh: `{ backgroundColor: item.severity === "critical" ? COLORS.redSoft : COLORS.amberSoft }`. |
| 254 | `{ backgroundColor: item.severity === "critical" ? COLORS.redSoft : COLORS.amberSoft }` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 255 | `]}>` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `{ backgroundColor: item.severity === "critical" ? COLORS.redSoft : COLORS.amberSoft }`. Dòng sau tiếp tục ngữ cảnh: `<Text style={{ fontSize: 20 }}>{item.severity === "critical" ? "🚨" : "⚠️"}</Text>`. |
| 256 | `<Text style={{ fontSize: 20 }}>{item.severity === "critical" ? "🚨" : "⚠️"}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 257 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 258 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 259 | `<Text style={styles.alertTitle}>{item.title}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 260 | `<Text style={styles.alertMsg} numberOfLines={2}>{item.message}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 261 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 262 | `<Pill label={item.severity === "critical" ? "Khẩn" : "Chú ý"} tone={item.severity === "critical" ? "red" : "amber"} />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 263 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 264 | `))` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 265 | `)}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 266 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 267 | `</ScreenScroll>` | Đóng thẻ JSX `</ScreenScroll>`; đánh dấu kết thúc vùng giao diện của component con vừa mở. |
| 268 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 269 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 270 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 271 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 272 | `heroCard: {` | Thuộc tính object `heroCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 273 | `borderRadius: 28,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `28`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 274 | `overflow: "hidden",` | Thuộc tính style `overflow` điều chỉnh cách xử lý nội dung tràn; giá trị hiện tại là `"hidden"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 275 | `backgroundColor: COLORS.greenSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.greenSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 276 | `borderWidth: 2,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 277 | `borderColor: "#FFFFFF"` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `"#FFFFFF"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 278 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 279 | `heroImage: {` | Thuộc tính object `heroImage` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 280 | `width: "100%",` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `"100%"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 281 | `height: 196` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `196`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 282 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 283 | `heroTopRow: {` | Thuộc tính object `heroTopRow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 284 | `position: "absolute",` | Thuộc tính style `position` điều chỉnh cách định vị phần tử; giá trị hiện tại là `"absolute"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 285 | `top: 12,` | Thuộc tính style `top` điều chỉnh tọa độ phía trên; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 286 | `left: 12,` | Thuộc tính style `left` điều chỉnh tọa độ bên trái; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 287 | `right: 12,` | Thuộc tính style `right` điều chỉnh tọa độ bên phải; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 288 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 289 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 290 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 291 | `gap: 8` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 292 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 293 | `heroBottomBar: {` | Thuộc tính object `heroBottomBar` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 294 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 295 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 296 | `backgroundColor: "#FFFFFF",` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `"#FFFFFF"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 297 | `paddingHorizontal: 18,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `18`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 298 | `paddingVertical: 14,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 299 | `borderTopWidth: 1.5,` | Thuộc tính object `borderTopWidth` nhận giá trị `1.5`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 300 | `borderTopColor: COLORS.border` | Thuộc tính object `borderTopColor` nhận giá trị `COLORS.border`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 301 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 302 | `heroEyebrow: {` | Thuộc tính object `heroEyebrow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 303 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 304 | `fontSize: 10,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 305 | `fontWeight: "800",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 306 | `letterSpacing: 0.8` | Thuộc tính style `letterSpacing` điều chỉnh khoảng cách giữa ký tự; giá trị hiện tại là `0.8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 307 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 308 | `heroTemp: {` | Thuộc tính object `heroTemp` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 309 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 310 | `fontSize: 38,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `38`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 311 | `fontWeight: "900",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 312 | `lineHeight: 42` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `42`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 313 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 314 | `heroUnit: {` | Thuộc tính object `heroUnit` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 315 | `color: COLORS.green,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.green`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 316 | `fontSize: 18,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `18`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 317 | `fontWeight: "900"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 318 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 319 | `heroStatsCol: {` | Thuộc tính object `heroStatsCol` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 320 | `gap: 6,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `6`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 321 | `alignItems: "flex-end"` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"flex-end"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 322 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 323 | `heroMiniStat: {` | Thuộc tính object `heroMiniStat` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 324 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 325 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 326 | `gap: 8,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 327 | `backgroundColor: COLORS.background,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.background`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 328 | `borderRadius: 12,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 329 | `paddingHorizontal: 10,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 330 | `paddingVertical: 5,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 331 | `borderWidth: 1,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 332 | `borderColor: COLORS.border` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 333 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 334 | `heroMiniLabel: {` | Thuộc tính object `heroMiniLabel` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 335 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 336 | `fontSize: 10.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 337 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 338 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 339 | `heroMiniValue: {` | Thuộc tính object `heroMiniValue` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 340 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 341 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 342 | `fontWeight: "800"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 343 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 344 | `tipCard: {` | Thuộc tính object `tipCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 345 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 346 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 347 | `gap: 12,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 348 | `backgroundColor: "#FFFDF7",` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `"#FFFDF7"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 349 | `borderRadius: 22,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `22`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 350 | `padding: 12,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 351 | `borderWidth: 1.5,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 352 | `borderColor: COLORS.greenBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.greenBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 353 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 354 | `tipMascot: {` | Thuộc tính object `tipMascot` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 355 | `width: 58,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `58`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 356 | `height: 58,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `58`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 357 | `borderRadius: 18,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `18`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 358 | `borderWidth: 1.5,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 359 | `borderColor: COLORS.border` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 360 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 361 | `tipTitle: {` | Thuộc tính object `tipTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 362 | `color: COLORS.greenDark,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.greenDark`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 363 | `fontSize: 12.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 364 | `fontWeight: "900"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 365 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 366 | `tipText: {` | Thuộc tính object `tipText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 367 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 368 | `fontSize: 12,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 369 | `lineHeight: 17,` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `17`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 370 | `marginTop: 2,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 371 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 372 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 373 | `demoBanner: {` | Thuộc tính object `demoBanner` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 374 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 375 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 376 | `gap: 8,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 377 | `backgroundColor: COLORS.amberSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.amberSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 378 | `paddingHorizontal: 14,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 379 | `paddingVertical: 11,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `11`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 380 | `borderRadius: 16,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 381 | `borderWidth: 1,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 382 | `borderColor: COLORS.amberBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.amberBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 383 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 384 | `demoBannerText: {` | Thuộc tính object `demoBannerText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 385 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 386 | `color: COLORS.amber,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.amber`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 387 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 388 | `fontWeight: "700",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 389 | `lineHeight: 16` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 390 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 391 | `grid: {` | Thuộc tính object `grid` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 392 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 393 | `flexWrap: "wrap",` | Thuộc tính object `flexWrap` nhận giá trị `"wrap"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 394 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 395 | `rowGap: 10` | Thuộc tính object `rowGap` nhận giá trị `10`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 396 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 397 | `quickTile: {` | Thuộc tính object `quickTile` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 398 | `width: "48.2%",` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `"48.2%"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 399 | `backgroundColor: COLORS.surface,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.surface`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 400 | `borderRadius: 22,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `22`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 401 | `padding: 14,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 402 | `borderWidth: 1.5,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 403 | `borderColor: COLORS.border,` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 404 | `gap: 7` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `7`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 405 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 406 | `quickTileTop: {` | Thuộc tính object `quickTileTop` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 407 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 408 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 409 | `justifyContent: "space-between"` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 410 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 411 | `quickIconCircle: {` | Thuộc tính object `quickIconCircle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 412 | `width: 40,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `40`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 413 | `height: 40,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `40`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 414 | `borderRadius: 14,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 415 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 416 | `justifyContent: "center",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 417 | `borderWidth: 1` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 418 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 419 | `quickTileTitle: {` | Thuộc tính object `quickTileTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 420 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 421 | `fontSize: 13.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `13.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 422 | `fontWeight: "800",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 423 | `marginTop: 2` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 424 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 425 | `quickTileSub: {` | Thuộc tính object `quickTileSub` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 426 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 427 | `fontSize: 11,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 428 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 429 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 430 | `emptyAlertCard: {` | Thuộc tính object `emptyAlertCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 431 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 432 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 433 | `gap: 10,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 434 | `backgroundColor: COLORS.greenSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.greenSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 435 | `borderColor: COLORS.greenBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.greenBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 436 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 437 | `emptyAlertText: {` | Thuộc tính object `emptyAlertText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 438 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 439 | `color: COLORS.greenDark,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.greenDark`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 440 | `fontSize: 12.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 441 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 442 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 443 | `alertRow: {` | Thuộc tính object `alertRow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 444 | `marginBottom: 8,` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 445 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 446 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 447 | `gap: 12,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 448 | `padding: 13` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `13`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 449 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 450 | `alertIconWrap: {` | Thuộc tính object `alertIconWrap` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 451 | `width: 42,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `42`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 452 | `height: 42,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `42`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 453 | `borderRadius: 14,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 454 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 455 | `justifyContent: "center"` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 456 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 457 | `alertTitle: {` | Thuộc tính object `alertTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 458 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 459 | `fontWeight: "800",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 460 | `fontSize: 13` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `13`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 461 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 462 | `alertMsg: {` | Thuộc tính object `alertMsg` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 463 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 464 | `fontSize: 11,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 465 | `marginTop: 2,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 466 | `lineHeight: 15` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `15`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 467 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 468 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 469 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 469 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.