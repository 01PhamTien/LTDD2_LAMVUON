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
| 4 | `Card,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 5 | `COLORS,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 6 | `MetricCard,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 7 | `Pill,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 8 | `ScreenScroll,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 9 | `SectionTitle,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 10 | `cardShadow,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 11 | `formatClock` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 38 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 39 | `styles.quickTile,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 40 | `cardShadow(value ? accent : "#6E5238", value ? 0.14 : 0.06),` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 41 | `value && { backgroundColor: softBg, borderColor }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 42 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 43 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 44 | `<View style={styles.quickTileTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 45 | `<View style={[styles.quickIconCircle, { backgroundColor: value ? "#FFFFFF" : softBg, borderColor }]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 46 | `<Text style={{ fontSize: 19 }}>{icon}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 47 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 48 | `<Switch` | Switch hiển thị công tắc bật/tắt; value là trạng thái và onValueChange nhận trạng thái mới. |
| 49 | `value={Boolean(value)}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 50 | `onValueChange={onChange}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 51 | `disabled={disabled}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 52 | `trackColor={{ false: "#E4DDD2", true: borderColor }}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 53 | `thumbColor={value ? accent : "#FFFFFF"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 54 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 65 | `overview,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 66 | `readings,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 67 | `alerts,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 68 | `connected,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 69 | `usingDemoData,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 70 | `refreshing,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 71 | `onRefresh,` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 72 | `onNavigate,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 73 | `onControl` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 126 | `{openAlerts.length > 0 ? `🔔 ${openAlerts.length} mới` : "✨ Bình yên"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 137 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 138 | `<Image source={MASCOT_HAPPY} style={styles.tipMascot} resizeMode="cover" />` | Image hiển thị hình ảnh; source xác định ảnh được nạp từ asset hoặc URI. |
| 139 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 140 | `<Text style={styles.tipTitle}>Gợi ý chăm vườn</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 141 | `<Text style={styles.tipText}>{mood.tip}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 142 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 143 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 144 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 145 | `{usingDemoData ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 146 | `<View style={styles.demoBanner}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 147 | `<Text style={{ fontSize: 16 }}>🌼</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 148 | `<Text style={styles.demoBannerText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 149 | `Đang hiển thị dữ liệu mẫu. Hãy chạy Backend & ESP32 để xem số thật nhé!` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 150 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 151 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 152 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 153 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 154 | `{/* Quick Environment Metrics */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 155 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 156 | `<SectionTitle` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 157 | `icon="🌿"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 158 | `title="Môi trường hiện tại"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 159 | `subtitle={"Cập nhật lúc " + formatClock(latest.recordedAt)}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 160 | `action="Biểu đồ"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 161 | `onAction={() => onNavigate("sensors")}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 162 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 163 | `<View style={styles.grid}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 164 | `<MetricCard` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 165 | `icon="💧"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 166 | `label="Độ ẩm không khí"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 167 | `value={hum}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 168 | `unit="%"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 169 | `tone="blue"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 170 | `progress={hum}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 171 | `note={hum >= 75 ? "Không khí khá ẩm" : hum <= 40 ? "Không khí hơi khô" : "Dễ chịu"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 172 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 173 | `<MetricCard` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 174 | `icon="🌱"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 175 | `label="Độ ẩm đất"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 176 | `value={soil}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 177 | `unit="%"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 178 | `tone={soil < 30 ? "amber" : "green"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 179 | `progress={soil}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 180 | `note={soil < 30 ? "Nên tưới thêm nước" : soil > 75 ? "Đất rất ẩm" : "Đủ ẩm tốt"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 181 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 182 | `<MetricCard` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 183 | `icon="🔥"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 184 | `label="Cảm biến lửa"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 185 | `value={latest.flameDetected ? "Có!" : "An toàn"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 186 | `tone={latest.flameDetected ? "red" : "green"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 187 | `note={latest.flameDetected ? "Kiểm tra ngay!" : "Không phát hiện tia lửa"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 188 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 189 | `<MetricCard` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 190 | `icon="🦋"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 191 | `label="Chuyển động PIR"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 192 | `value={latest.motionDetected ? "Có" : "Yên tĩnh"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 193 | `tone={latest.motionDetected ? "sakura" : "green"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 194 | `note={latest.motionDetected ? "Vừa có người/vật qua" : "Chưa có chuyển động"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 195 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 196 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 197 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 198 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 199 | `{/* Quick Control Tiles directly on Dashboard */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 200 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 201 | `<SectionTitle` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 202 | `icon="🎛️"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 203 | `title="Điều khiển nhanh"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 204 | `subtitle="Bật/tắt trực tiếp ngay tại đây"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 205 | `action="Chi tiết"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 206 | `onAction={() => onNavigate("devices")}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 207 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 208 | `<View style={styles.grid}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 209 | `<QuickToggleTile` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 210 | `icon="🚿"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 211 | `title="Máy bơm tưới"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 212 | `subtitle="Đang nghỉ"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 213 | `value={device?.pumpOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 214 | `pending={busyKey === "pumpOn"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 215 | `disabled={Boolean(busyKey)}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 216 | `accent={COLORS.blue}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 217 | `softBg={COLORS.blueSoft}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 218 | `borderColor={COLORS.blueBorder}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 219 | `onChange={(val) => quickToggle("pumpOn", val)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 220 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 221 | `<QuickToggleTile` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 222 | `icon="🌀"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 223 | `title="Quạt thông gió"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 224 | `subtitle="Đang nghỉ"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 225 | `value={device?.fanOn}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 226 | `pending={busyKey === "fanOn"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 227 | `disabled={Boolean(busyKey)}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 228 | `accent={COLORS.green}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 229 | `softBg={COLORS.greenSoft}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 230 | `borderColor={COLORS.greenBorder}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 231 | `onChange={(val) => quickToggle("fanOn", val)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 232 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 233 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 234 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 235 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 236 | `{/* Recent Alerts */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 237 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 238 | `<SectionTitle` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 239 | `icon="🔔"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 240 | `title="Cảnh báo gần đây"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 241 | `action="Tất cả"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 242 | `onAction={() => onNavigate("alerts")}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 243 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 244 | `{openAlerts.length === 0 ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 245 | `<Card style={styles.emptyAlertCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 246 | `<Text style={{ fontSize: 22 }}>🍀</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 247 | `<Text style={styles.emptyAlertText}>Không có cảnh báo đang mở — vườn xinh đang ổn lắm!</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 248 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 249 | `) : (` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 250 | `openAlerts.slice(0, 3).map((item) => (` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 251 | `<Card key={String(item._id \\|\\| item.id)} style={styles.alertRow}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 252 | `<View style={[` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 253 | `styles.alertIconWrap,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 254 | `{ backgroundColor: item.severity === "critical" ? COLORS.redSoft : COLORS.amberSoft }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 255 | `]}>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 267 | `</ScreenScroll>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 268 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 269 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 270 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 271 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 272 | `heroCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 273 | `borderRadius: 28,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 274 | `overflow: "hidden",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 275 | `backgroundColor: COLORS.greenSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 276 | `borderWidth: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 277 | `borderColor: "#FFFFFF"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 278 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 279 | `heroImage: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 280 | `width: "100%",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 281 | `height: 196` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 282 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 283 | `heroTopRow: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 284 | `position: "absolute",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 285 | `top: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 286 | `left: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 287 | `right: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 288 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 289 | `justifyContent: "space-between",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 290 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 291 | `gap: 8` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 292 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 293 | `heroBottomBar: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 294 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 295 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 296 | `backgroundColor: "#FFFFFF",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 297 | `paddingHorizontal: 18,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 298 | `paddingVertical: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 299 | `borderTopWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 300 | `borderTopColor: COLORS.border` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 301 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 302 | `heroEyebrow: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 303 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 304 | `fontSize: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 305 | `fontWeight: "800",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 306 | `letterSpacing: 0.8` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 307 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 308 | `heroTemp: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 309 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 310 | `fontSize: 38,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 311 | `fontWeight: "900",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 312 | `lineHeight: 42` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 313 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 314 | `heroUnit: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 315 | `color: COLORS.green,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 316 | `fontSize: 18,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 317 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 318 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 319 | `heroStatsCol: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 320 | `gap: 6,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 321 | `alignItems: "flex-end"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 322 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 323 | `heroMiniStat: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 324 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 325 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 326 | `gap: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 327 | `backgroundColor: COLORS.background,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 328 | `borderRadius: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 329 | `paddingHorizontal: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 330 | `paddingVertical: 5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 331 | `borderWidth: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 332 | `borderColor: COLORS.border` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 333 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 334 | `heroMiniLabel: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 335 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 336 | `fontSize: 10.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 337 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 338 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 339 | `heroMiniValue: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 340 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 341 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 342 | `fontWeight: "800"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 343 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 344 | `tipCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 345 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 346 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 347 | `gap: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 348 | `backgroundColor: "#FFFDF7",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 349 | `borderRadius: 22,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 350 | `padding: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 351 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 352 | `borderColor: COLORS.greenBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 353 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 354 | `tipMascot: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 355 | `width: 58,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 356 | `height: 58,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 357 | `borderRadius: 18,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 358 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 359 | `borderColor: COLORS.border` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 360 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 361 | `tipTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 362 | `color: COLORS.greenDark,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 363 | `fontSize: 12.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 364 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 365 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 366 | `tipText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 367 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 368 | `fontSize: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 369 | `lineHeight: 17,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 370 | `marginTop: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 371 | `fontWeight: "600"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 372 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 373 | `demoBanner: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 374 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 375 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 376 | `gap: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 377 | `backgroundColor: COLORS.amberSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 378 | `paddingHorizontal: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 379 | `paddingVertical: 11,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 380 | `borderRadius: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 381 | `borderWidth: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 382 | `borderColor: COLORS.amberBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 383 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 384 | `demoBannerText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 385 | `flex: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 386 | `color: COLORS.amber,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 387 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 388 | `fontWeight: "700",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 389 | `lineHeight: 16` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 390 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 391 | `grid: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 392 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 393 | `flexWrap: "wrap",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 394 | `justifyContent: "space-between",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 395 | `rowGap: 10` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 396 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 397 | `quickTile: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 398 | `width: "48.2%",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 399 | `backgroundColor: COLORS.surface,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 400 | `borderRadius: 22,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 401 | `padding: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 402 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 403 | `borderColor: COLORS.border,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 404 | `gap: 7` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 405 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 406 | `quickTileTop: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 407 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 408 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 409 | `justifyContent: "space-between"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 410 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 411 | `quickIconCircle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 412 | `width: 40,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 413 | `height: 40,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 414 | `borderRadius: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 415 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 416 | `justifyContent: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 417 | `borderWidth: 1` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 418 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 419 | `quickTileTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 420 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 421 | `fontSize: 13.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 422 | `fontWeight: "800",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 423 | `marginTop: 2` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 424 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 425 | `quickTileSub: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 426 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 427 | `fontSize: 11,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 428 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 429 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 430 | `emptyAlertCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 431 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 432 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 433 | `gap: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 434 | `backgroundColor: COLORS.greenSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 435 | `borderColor: COLORS.greenBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 436 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 437 | `emptyAlertText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 438 | `flex: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 439 | `color: COLORS.greenDark,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 440 | `fontSize: 12.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 441 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 442 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 443 | `alertRow: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 444 | `marginBottom: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 445 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 446 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 447 | `gap: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 448 | `padding: 13` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 449 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 450 | `alertIconWrap: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 451 | `width: 42,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 452 | `height: 42,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 453 | `borderRadius: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 454 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 455 | `justifyContent: "center"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 456 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 457 | `alertTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 458 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 459 | `fontWeight: "800",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 460 | `fontSize: 13` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 461 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 462 | `alertMsg: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 463 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 464 | `fontSize: 11,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 465 | `marginTop: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 466 | `lineHeight: 15` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 467 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 468 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 469 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 469 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.