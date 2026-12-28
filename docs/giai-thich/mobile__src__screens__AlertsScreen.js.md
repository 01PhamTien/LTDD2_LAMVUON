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
| 9 | `{ key: "open", label: "Chưa xử lý" },` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 10 | `{ key: "closed", label: "Đã xử lý" },` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 11 | `{ key: "all", label: "Tất cả" }` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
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
| 48 | `for (const item of openAlerts) {` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `try {`. Dòng sau tiếp tục ngữ cảnh: `await onAcknowledge(item._id);`. |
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
| 62 | `style={[` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View`. Dòng sau tiếp tục ngữ cảnh: `styles.heroCard,`. |
| 63 | `styles.heroCard,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `cardShadow(openAlerts.length ? COLORS.amber : COLORS.green, 0.12),`. |
| 64 | `cardShadow(openAlerts.length ? COLORS.amber : COLORS.green, 0.12),` | Toán tử ba ngôi chọn một trong hai nhánh: điều kiện trước dấu ? đúng thì dùng nhánh giữa ? và :, sai thì dùng nhánh sau :. Trong JSX, nó quyết định phần giao diện được render. |
| 65 | `{` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 66 | `backgroundColor: openAlerts.length ? COLORS.amberSoft : COLORS.greenSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `openAlerts.length ? COLORS.amberSoft : COLORS.greenSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 67 | `borderColor: openAlerts.length ? COLORS.amberBorder : COLORS.greenBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `openAlerts.length ? COLORS.amberBorder : COLORS.greenBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 68 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 69 | `]}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `}`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 70 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 71 | `<Image` | Image hiển thị hình ảnh; source xác định ảnh được nạp từ asset hoặc URI. |
| 72 | `source={openAlerts.length ? MASCOT_ALERT : MASCOT_HAPPY}` | Prop `source` truyền một biểu thức JavaScript xuống component con.. Giá trị `openAlerts.length ? MASCOT_ALERT : MASCOT_HAPPY` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 73 | `style={styles.mascotImg}` | style nhận object/mảng style để định dạng component. Giá trị `styles.mascotImg` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 74 | `resizeMode="cover"` | Prop `resizeMode` truyền giá trị cấu hình dạng chữ có giá trị "cover" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 75 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 76 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 77 | `<Text style={[styles.heroCount, { color: openAlerts.length ? COLORS.amber : COLORS.greenDark }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 78 | `{openAlerts.length ? `${openAlerts.length} cảnh báo` : "Bình yên lắm!"}` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 79 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 80 | `<Text style={[styles.heroDesc, { color: openAlerts.length ? "#8F5A12" : COLORS.green }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 81 | `{openAlerts.length` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 82 | `? "Bé mầm báo có việc cần bạn ghé xem nè!"` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `{openAlerts.length`. Dòng sau tiếp tục ngữ cảnh: `: "Không có sự cố nào — khu vườn đang rất an toàn."}`. |
| 83 | `: "Không có sự cố nào — khu vườn đang rất an toàn."}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `? "Bé mầm báo có việc cần bạn ghé xem nè!"`. Dòng sau tiếp tục ngữ cảnh: `</Text>`. |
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
| 95 | `key={f.key}` | key là mã ổn định để React nhận diện phần tử trong danh sách. Giá trị `f.key` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 96 | `onPress={() => setFilter(f.key)}` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 97 | `style={[` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `onPress={() => setFilter(f.key)}`. Dòng sau tiếp tục ngữ cảnh: `styles.filterChip,`. |
| 98 | `styles.filterChip,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `active && { backgroundColor: COLORS.green, borderColor: COLORS.green }`. |
| 99 | `active && { backgroundColor: COLORS.green, borderColor: COLORS.green }` | Biểu thức điều kiện AND trong JSX/JavaScript: chỉ khi các điều kiện cần thiết đều đúng thì phần tử hoặc biểu thức phía sau mới được thực hiện/hiển thị. |
| 100 | `]}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `active && { backgroundColor: COLORS.green, borderColor: COLORS.green }`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 101 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 102 | `<Text style={[styles.filterText, active && { color: "#FFFFFF" }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 103 | `{f.label} ({count})` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 104 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 105 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 106 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 107 | `})}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 108 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 109 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 110 | `{filter === "open" && openAlerts.length > 1 ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 111 | `<ActionButton` | Bắt đầu JSX component `ActionButton`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 112 | `icon="✨"` | Prop `icon` truyền biểu tượng có giá trị "✨" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 113 | `label={busyAll ? "Đang xử lý tất cả..." : `Đánh dấu tất cả đã xử lý (${openAlerts.length})`}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 114 | `variant="secondary"` | Prop `variant` truyền kiểu hiển thị có giá trị "secondary" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 115 | `disabled={busyAll \\|\\| !connected}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 116 | `onPress={acknowledgeAll}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 117 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 118 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 119 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 120 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 121 | `<SectionTitle` | Bắt đầu JSX component `SectionTitle`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 122 | `icon={filter === "closed" ? "✅" : "🔔"}` | icon là biểu tượng hiển thị. Giá trị `filter === "closed" ? "✅" : "🔔"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 123 | `title={filter === "open" ? "Cần xử lý" : filter === "closed" ? "Đã xác nhận" : "Tất cả cảnh báo"}` | title là tiêu đề hiển thị. Giá trị `filter === "open" ? "Cần xử lý" : filter === "closed" ? "Đã xác nhận" : "Tất cả cảnh báo"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 124 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 125 | `{visible.length === 0 ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 126 | `<Card style={styles.emptyCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 127 | `<Text style={{ fontSize: 22 }}>{filter === "open" ? "🌸" : "📭"}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 128 | `<Text style={styles.emptyText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 129 | `{filter === "open" ? "Không còn cảnh báo nào chưa xử lý!" : "Chưa có mục nào trong danh sách này."}` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 130 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 131 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 132 | `) : (` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 133 | `visible.slice(0, 20).map((item) => {` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 134 | `const isOpen = item.status === "open";` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 135 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 136 | `<Card` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 137 | `key={String(item._id \\|\\| item.id)}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 138 | `style={[` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `key={String(item._id \|\| item.id)}`. Dòng sau tiếp tục ngữ cảnh: `styles.alertCard,`. |
| 139 | `styles.alertCard,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `isOpen && item.severity === "critical" && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }`. |
| 140 | `isOpen && item.severity === "critical" && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }` | Biểu thức điều kiện AND trong JSX/JavaScript: chỉ khi các điều kiện cần thiết đều đúng thì phần tử hoặc biểu thức phía sau mới được thực hiện/hiển thị. |
| 141 | `]}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `isOpen && item.severity === "critical" && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 142 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 143 | `<View style={styles.alertTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 144 | `<Pill` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 145 | `label={isOpen ? (item.severity === "critical" ? "KHẨN CẤP" : "CẦN CHÚ Ý") : "ĐÃ XỬ LÝ"}` | label là nội dung chữ/nhãn hiển thị. Giá trị `isOpen ? (item.severity === "critical" ? "KHẨN CẤP" : "CẦN CHÚ Ý") : "ĐÃ XỬ LÝ"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 146 | `tone={isOpen ? severityTone(item.severity) : "green"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `isOpen ? severityTone(item.severity) : "green"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 147 | `dot` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `tone={isOpen ? severityTone(item.severity) : "green"}`. Dòng sau tiếp tục ngữ cảnh: `/>`. |
| 148 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 149 | `<Text style={styles.alertTime}>{formatTime(item.createdAt)}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 150 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 151 | `<Text style={styles.alertTitle}>{item.title}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 152 | `{item.message ? <Text style={styles.alertMsg}>{item.message}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 153 | `{isOpen ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 154 | `<ActionButton` | Bắt đầu JSX component `ActionButton`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 155 | `icon="✓"` | Prop `icon` truyền biểu tượng có giá trị "✓" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 156 | `label={busyId === String(item._id) ? "ĐANG CẬP NHẬT..." : "Đánh dấu đã xử lý"}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 157 | `onPress={() => acknowledge(item)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 158 | `disabled={Boolean(busyId) \\|\\| busyAll \\|\\| !connected}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 159 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 160 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 161 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 162 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 163 | `})` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 164 | `)}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 165 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 166 | `</ScreenScroll>` | Đóng thẻ JSX `</ScreenScroll>`; đánh dấu kết thúc vùng giao diện của component con vừa mở. |
| 167 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 168 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 169 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 170 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 171 | `heroCard: {` | Thuộc tính object `heroCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 172 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 173 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 174 | `gap: 14,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 175 | `padding: 14,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 176 | `borderRadius: 26,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `26`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 177 | `borderWidth: 1.5` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 178 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 179 | `mascotImg: {` | Thuộc tính object `mascotImg` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 180 | `width: 82,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `82`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 181 | `height: 82,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `82`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 182 | `borderRadius: 22,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `22`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 183 | `borderWidth: 2,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 184 | `borderColor: "#FFFFFF"` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `"#FFFFFF"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 185 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 186 | `heroCount: {` | Thuộc tính object `heroCount` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 187 | `fontSize: 22,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `22`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 188 | `fontWeight: "900"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 189 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 190 | `heroDesc: {` | Thuộc tính object `heroDesc` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 191 | `fontSize: 12,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 192 | `lineHeight: 17,` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `17`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 193 | `marginTop: 4,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `4`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 194 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 195 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 196 | `filterRow: {` | Thuộc tính object `filterRow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 197 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 198 | `gap: 8` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 199 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 200 | `filterChip: {` | Thuộc tính object `filterChip` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 201 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 202 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 203 | `paddingVertical: 9,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `9`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 204 | `borderRadius: 999,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `999`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 205 | `backgroundColor: "#FFFFFF",` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `"#FFFFFF"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 206 | `borderWidth: 1.5,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 207 | `borderColor: COLORS.border` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 208 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 209 | `filterText: {` | Thuộc tính object `filterText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 210 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 211 | `fontSize: 11,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 212 | `fontWeight: "800"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 213 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 214 | `emptyCard: {` | Thuộc tính object `emptyCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 215 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 216 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 217 | `gap: 10,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 218 | `backgroundColor: COLORS.surfaceWarm` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.surfaceWarm`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 219 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 220 | `emptyText: {` | Thuộc tính object `emptyText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 221 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 222 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 223 | `fontSize: 12.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 224 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 225 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 226 | `alertCard: {` | Thuộc tính object `alertCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 227 | `marginBottom: 10,` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 228 | `gap: 9` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `9`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 229 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 230 | `alertTop: {` | Thuộc tính object `alertTop` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 231 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 232 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 233 | `justifyContent: "space-between"` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 234 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 235 | `alertTime: {` | Thuộc tính object `alertTime` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 236 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 237 | `fontSize: 10.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 238 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 239 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 240 | `alertTitle: {` | Thuộc tính object `alertTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 241 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 242 | `fontSize: 15,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `15`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 243 | `fontWeight: "900"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 244 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 245 | `alertMsg: {` | Thuộc tính object `alertMsg` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 246 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 247 | `fontSize: 12,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 248 | `lineHeight: 18,` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `18`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 249 | `fontWeight: "500"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"500"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 250 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 251 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 252 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 252 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.