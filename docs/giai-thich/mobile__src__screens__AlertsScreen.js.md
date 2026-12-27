- File nguồn: `mobile/src/screens/AlertsScreen.js`
- SHA nguồn: `7770713e3e0580dcaf51c96e25591045bfaa064a`
- Số dòng nguồn: 252

# Hướng dẫn đọc từng dòng: mobile/src/screens/AlertsScreen.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React, { useState } from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import { Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | `import { ActionButton, Card, COLORS, Pill, ScreenScroll, SectionTitle, cardShadow, formatTime } from "../components/ui";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 4 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 5 | `const MASCOT_HAPPY = require("../../assets/mascot-happy.jpg");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 6 | `const MASCOT_ALERT = require("../../assets/mascot-alert.jpg");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 7 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 8 | `const FILTERS = [` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 9 | `{ key: "open", label: "Chưa xử lý" },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 10 | `{ key: "closed", label: "Đã xử lý" },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 11 | `{ key: "all", label: "Tất cả" }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 12 | `];` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 13 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 14 | `function severityTone(severity) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 15 | `if (severity === "critical") return "red";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 16 | `if (severity === "info") return "blue";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 17 | `return "amber";` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 18 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 19 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 20 | `export default function AlertsScreen({ alerts, connected, refreshing, onRefresh, onAcknowledge }) {` | Khai báo component React và export mặc định để App hoặc navigator có thể hiển thị component này. |
| 21 | `const [busyId, setBusyId] = useState("");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 22 | `const [busyAll, setBusyAll] = useState(false);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 23 | `const [filter, setFilter] = useState("open");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 24 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 25 | `const openAlerts = alerts.filter((item) => item.status === "open");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 26 | `const closedAlerts = alerts.filter((item) => item.status !== "open");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 27 | `const visible = filter === "open" ? openAlerts : filter === "closed" ? closedAlerts : alerts;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 28 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 29 | `async function acknowledge(item) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 30 | `if (!connected) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 31 | `Alert.alert("Dữ liệu mẫu", "Cần kết nối Backend để cập nhật trạng thái cảnh báo.");` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 32 | `return;` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 33 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 34 | `setBusyId(String(item._id));` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 35 | `try {` | Mở khối try để chạy thao tác có thể lỗi, thường là gọi API hoặc xử lý thông báo. |
| 36 | `await onAcknowledge(item._id);` | await chờ Promise hoàn tất trước khi chạy câu lệnh tiếp theo trong hàm async. |
| 37 | `} catch (error) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 38 | `Alert.alert("Không thể cập nhật", error.message);` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 39 | `} finally {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 40 | `setBusyId("");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 41 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 42 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 43 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 44 | `async function acknowledgeAll() {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 45 | `if (!connected \\|\\| openAlerts.length === 0) return;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 46 | `setBusyAll(true);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 47 | `try {` | Mở khối try để chạy thao tác có thể lỗi, thường là gọi API hoặc xử lý thông báo. |
| 48 | `for (const item of openAlerts) {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 49 | `await onAcknowledge(item._id);` | await chờ Promise hoàn tất trước khi chạy câu lệnh tiếp theo trong hàm async. |
| 50 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 51 | `} catch (error) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 52 | `Alert.alert("Không thể cập nhật hết", error.message);` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 53 | `} finally {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 54 | `setBusyAll(false);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 55 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 56 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 57 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 58 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 59 | `<ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 60 | `{/* Mascot Status Hero */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 61 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 62 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 63 | `styles.heroCard,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 64 | `cardShadow(openAlerts.length ? COLORS.amber : COLORS.green, 0.12),` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 65 | `{` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 66 | `backgroundColor: openAlerts.length ? COLORS.amberSoft : COLORS.greenSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 67 | `borderColor: openAlerts.length ? COLORS.amberBorder : COLORS.greenBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 68 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 69 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 70 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 71 | `<Image` | Image hiển thị hình ảnh; source xác định ảnh được nạp từ asset hoặc URI. |
| 72 | `source={openAlerts.length ? MASCOT_ALERT : MASCOT_HAPPY}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 73 | `style={styles.mascotImg}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 74 | `resizeMode="cover"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 75 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 76 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 77 | `<Text style={[styles.heroCount, { color: openAlerts.length ? COLORS.amber : COLORS.greenDark }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 78 | `{openAlerts.length ? `${openAlerts.length} cảnh báo` : "Bình yên lắm!"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 79 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 80 | `<Text style={[styles.heroDesc, { color: openAlerts.length ? "#8F5A12" : COLORS.green }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 81 | `{openAlerts.length` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 82 | `? "Bé mầm báo có việc cần bạn ghé xem nè!"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 83 | `: "Không có sự cố nào — khu vườn đang rất an toàn."}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 84 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 85 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 86 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 87 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 88 | `{/* Filter Pills */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 89 | `<View style={styles.filterRow}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 90 | `{FILTERS.map((f) => {` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 91 | `const active = filter === f.key;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 92 | `const count = f.key === "open" ? openAlerts.length : f.key === "closed" ? closedAlerts.length : alerts.length;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 93 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 94 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 95 | `key={f.key}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 96 | `onPress={() => setFilter(f.key)}` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 97 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 98 | `styles.filterChip,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 99 | `active && { backgroundColor: COLORS.green, borderColor: COLORS.green }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 100 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 101 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 102 | `<Text style={[styles.filterText, active && { color: "#FFFFFF" }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 103 | `{f.label} ({count})` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 104 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 105 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 106 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 107 | `})}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 108 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 109 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 110 | `{filter === "open" && openAlerts.length > 1 ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 111 | `<ActionButton` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 112 | `icon="✨"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 113 | `label={busyAll ? "Đang xử lý tất cả..." : `Đánh dấu tất cả đã xử lý (${openAlerts.length})`}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 114 | `variant="secondary"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 115 | `disabled={busyAll \\|\\| !connected}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 116 | `onPress={acknowledgeAll}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 117 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 118 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 119 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 120 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 121 | `<SectionTitle` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 122 | `icon={filter === "closed" ? "✅" : "🔔"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 123 | `title={filter === "open" ? "Cần xử lý" : filter === "closed" ? "Đã xác nhận" : "Tất cả cảnh báo"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 124 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 125 | `{visible.length === 0 ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 126 | `<Card style={styles.emptyCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 127 | `<Text style={{ fontSize: 22 }}>{filter === "open" ? "🌸" : "📭"}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 128 | `<Text style={styles.emptyText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 129 | `{filter === "open" ? "Không còn cảnh báo nào chưa xử lý!" : "Chưa có mục nào trong danh sách này."}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 130 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 131 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 132 | `) : (` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 133 | `visible.slice(0, 20).map((item) => {` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 134 | `const isOpen = item.status === "open";` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 135 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 136 | `<Card` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 137 | `key={String(item._id \\|\\| item.id)}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 138 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 139 | `styles.alertCard,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 140 | `isOpen && item.severity === "critical" && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 141 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 142 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 143 | `<View style={styles.alertTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 144 | `<Pill` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 145 | `label={isOpen ? (item.severity === "critical" ? "KHẨN CẤP" : "CẦN CHÚ Ý") : "ĐÃ XỬ LÝ"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 146 | `tone={isOpen ? severityTone(item.severity) : "green"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 147 | `dot` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 148 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 149 | `<Text style={styles.alertTime}>{formatTime(item.createdAt)}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 150 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 151 | `<Text style={styles.alertTitle}>{item.title}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 152 | `{item.message ? <Text style={styles.alertMsg}>{item.message}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 153 | `{isOpen ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 154 | `<ActionButton` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 155 | `icon="✓"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 156 | `label={busyId === String(item._id) ? "ĐANG CẬP NHẬT..." : "Đánh dấu đã xử lý"}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 157 | `onPress={() => acknowledge(item)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 158 | `disabled={Boolean(busyId) \\|\\| busyAll \\|\\| !connected}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 159 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 160 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 161 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 162 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 163 | `})` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 164 | `)}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 165 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 166 | `</ScreenScroll>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 167 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 168 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 169 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 170 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 171 | `heroCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 172 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 173 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 174 | `gap: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 175 | `padding: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 176 | `borderRadius: 26,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 177 | `borderWidth: 1.5` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 178 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 179 | `mascotImg: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 180 | `width: 82,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 181 | `height: 82,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 182 | `borderRadius: 22,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 183 | `borderWidth: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 184 | `borderColor: "#FFFFFF"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 185 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 186 | `heroCount: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 187 | `fontSize: 22,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 188 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 189 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 190 | `heroDesc: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 191 | `fontSize: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 192 | `lineHeight: 17,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 193 | `marginTop: 4,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 194 | `fontWeight: "600"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 195 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 196 | `filterRow: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 197 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 198 | `gap: 8` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 199 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 200 | `filterChip: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 201 | `flex: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 202 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 203 | `paddingVertical: 9,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 204 | `borderRadius: 999,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 205 | `backgroundColor: "#FFFFFF",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 206 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 207 | `borderColor: COLORS.border` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 208 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 209 | `filterText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 210 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 211 | `fontSize: 11,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 212 | `fontWeight: "800"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 213 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 214 | `emptyCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 215 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 216 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 217 | `gap: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 218 | `backgroundColor: COLORS.surfaceWarm` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 219 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 220 | `emptyText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 221 | `flex: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 222 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 223 | `fontSize: 12.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 224 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 225 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 226 | `alertCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 227 | `marginBottom: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 228 | `gap: 9` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 229 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 230 | `alertTop: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 231 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 232 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 233 | `justifyContent: "space-between"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 234 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 235 | `alertTime: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 236 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 237 | `fontSize: 10.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 238 | `fontWeight: "600"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 239 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 240 | `alertTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 241 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 242 | `fontSize: 15,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 243 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 244 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 245 | `alertMsg: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 246 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 247 | `fontSize: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 248 | `lineHeight: 18,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 249 | `fontWeight: "500"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 250 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 251 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 252 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 252 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.