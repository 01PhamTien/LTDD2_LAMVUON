- File nguồn: `mobile/src/screens/SettingsScreen.js`
- SHA nguồn: `c714579e7d0b6a6b2473e978365e033e051b8065`
- Số dòng nguồn: 216

# Hướng dẫn đọc từng dòng: mobile/src/screens/SettingsScreen.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import { Image, StyleSheet, Text, View } from "react-native";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | `import { ActionButton, Card, COLORS, Pill, ScreenScroll, SectionTitle } from "../components/ui";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 4 | `import { API_BASE_URL, DEVICE_ID, FARM_ID } from "../config";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 5 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 6 | `const MASCOT_HAPPY = require("../../assets/mascot-happy.jpg");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 7 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 8 | `function InfoRow({ label, value, selectable = false }) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 9 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 10 | `<View style={styles.infoRow}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 11 | `<Text style={styles.infoLabel}>{label}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 12 | `<Text selectable={selectable} style={styles.infoValue}>{value}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 13 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 14 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 15 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 16 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 17 | `export default function SettingsScreen({` | Khai báo component React và export mặc định để App hoặc navigator có thể hiển thị component này. |
| 18 | `connected,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `export default function SettingsScreen({`. Dòng sau tiếp tục ngữ cảnh: `usingDemoData,`. |
| 19 | `usingDemoData,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `connected,`. Dòng sau tiếp tục ngữ cảnh: `error,`. |
| 20 | `error,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `usingDemoData,`. Dòng sau tiếp tục ngữ cảnh: `refreshing,`. |
| 21 | `refreshing,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `error,`. Dòng sau tiếp tục ngữ cảnh: `remotePushReady,`. |
| 22 | `remotePushReady,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `refreshing,`. Dòng sau tiếp tục ngữ cảnh: `registeringPush,`. |
| 23 | `registeringPush,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `remotePushReady,`. Dòng sau tiếp tục ngữ cảnh: `pushRegistrationError,`. |
| 24 | `pushRegistrationError,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `registeringPush,`. Dòng sau tiếp tục ngữ cảnh: `onRefresh,`. |
| 25 | `onRefresh,` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 26 | `onTestNotification,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `onRefresh,`. Dòng sau tiếp tục ngữ cảnh: `onTestRemoteNotification,`. |
| 27 | `onTestRemoteNotification,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `onTestNotification,`. Dòng sau tiếp tục ngữ cảnh: `onRegisterPush`. |
| 28 | `onRegisterPush` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `onTestRemoteNotification,`. Dòng sau tiếp tục ngữ cảnh: `}) {`. |
| 29 | `}) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 30 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 31 | `<ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 32 | `{/* Backend Connection Card */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 33 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 34 | `<SectionTitle icon="🌐" title="Kết nối hệ thống" subtitle="Cấu hình API & định danh vườn" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View>`. Dòng sau tiếp tục ngữ cảnh: `<Card>`. |
| 35 | `<Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 36 | `<View style={styles.cardTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 37 | `<Text style={styles.cardHeading}>Backend API</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 38 | `<Pill label={connected ? "ĐÃ KẾT NỐI" : "NGẮT KẾT NỐI"} tone={connected ? "green" : "red"} dot />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 39 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 40 | `<View style={styles.urlBox}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 41 | `<Text selectable style={styles.urlText}>{API_BASE_URL}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 42 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 43 | `{error ? <Text style={styles.errorText}>{error}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 44 | `<View style={styles.divider} />` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 45 | `<InfoRow label="Farm ID" value={FARM_ID} selectable />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View style={styles.divider} />`. Dòng sau tiếp tục ngữ cảnh: `<InfoRow label="Device ID" value={DEVICE_ID} selectable />`. |
| 46 | `<InfoRow label="Device ID" value={DEVICE_ID} selectable />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<InfoRow label="Farm ID" value={FARM_ID} selectable />`. Dòng sau tiếp tục ngữ cảnh: `<InfoRow label="Chu kỳ cập nhật" value="5 giây" />`. |
| 47 | `<InfoRow label="Chu kỳ cập nhật" value="5 giây" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<InfoRow label="Device ID" value={DEVICE_ID} selectable />`. Dòng sau tiếp tục ngữ cảnh: `<InfoRow label="Phiên bản Expo" value="SDK 57" />`. |
| 48 | `<InfoRow label="Phiên bản Expo" value="SDK 57" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<InfoRow label="Chu kỳ cập nhật" value="5 giây" />`. Dòng sau tiếp tục ngữ cảnh: `</Card>`. |
| 49 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 50 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 51 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 52 | `{/* Firebase Cloud Messaging Card */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 53 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 54 | `<SectionTitle icon="🔔" title="Thông báo đẩy (FCM)" subtitle="Gửi cảnh báo kể cả khi tắt màn hình" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View>`. Dòng sau tiếp tục ngữ cảnh: `<Card>`. |
| 55 | `<Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 56 | `<View style={styles.cardTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 57 | `<Text style={styles.cardHeading}>Trạng thái đăng ký</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 58 | `<Pill` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 59 | `label={remotePushReady ? "ĐÃ ĐĂNG KÝ" : registeringPush ? "ĐANG ĐĂNG KÝ" : "CHƯA ĐĂNG KÝ"}` | label là nội dung chữ/nhãn hiển thị. Giá trị `remotePushReady ? "ĐÃ ĐĂNG KÝ" : registeringPush ? "ĐANG ĐĂNG KÝ" : "CHƯA ĐĂNG KÝ"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 60 | `tone={remotePushReady ? "green" : "amber"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `remotePushReady ? "green" : "amber"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 61 | `dot` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `tone={remotePushReady ? "green" : "amber"}`. Dòng sau tiếp tục ngữ cảnh: `/>`. |
| 62 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 63 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 64 | `<Text style={styles.bodyText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 65 | `Bản Android Development Build dùng Firebase Cloud Messaging trực tiếp. Expo Go dùng local notification khi mở app.` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<Text style={styles.bodyText}>`. Dòng sau tiếp tục ngữ cảnh: `</Text>`. |
| 66 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 67 | `{pushRegistrationError ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 68 | `<View style={styles.errBox}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 69 | `<Text selectable style={styles.errBoxText}>Lỗi đăng ký: {pushRegistrationError}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 70 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 71 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 72 | `<View style={{ marginTop: 14, gap: 9 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 73 | `<ActionButton` | Bắt đầu JSX component `ActionButton`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 74 | `icon="🔑"` | Prop `icon` truyền biểu tượng có giá trị "🔑" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 75 | `label={registeringPush ? "Đang đăng ký FCM..." : remotePushReady ? "FCM đã sẵn sàng" : "Đăng ký / thử lại FCM"}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 76 | `onPress={onRegisterPush}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 77 | `disabled={!connected \\|\\| registeringPush \\|\\| remotePushReady}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 78 | `variant="secondary"` | Prop `variant` truyền kiểu hiển thị có giá trị "secondary" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 79 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 80 | `<ActionButton` | Bắt đầu JSX component `ActionButton`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 81 | `icon="💬"` | Prop `icon` truyền biểu tượng có giá trị "💬" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 82 | `label="Thử thông báo cục bộ"` | Prop `label` truyền nhãn có giá trị "Thử thông báo cục bộ" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 83 | `onPress={onTestNotification}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 84 | `variant="sakura"` | Prop `variant` truyền kiểu hiển thị có giá trị "sakura" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 85 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 86 | `<ActionButton` | Bắt đầu JSX component `ActionButton`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 87 | `icon="🚀"` | Prop `icon` truyền biểu tượng có giá trị "🚀" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 88 | `label="Gửi thử Firebase Push"` | Prop `label` truyền nhãn có giá trị "Gửi thử Firebase Push" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 89 | `onPress={onTestRemoteNotification}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 90 | `disabled={!connected \\|\\| !remotePushReady}` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 91 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 92 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 93 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 94 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 95 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 96 | `{/* Environment Badge */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 97 | `<Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 98 | `<View style={styles.cardTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 99 | `<Text style={styles.cardHeading}>Nguồn dữ liệu</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 100 | `<Pill label={usingDemoData ? "MẪU / DEMO" : "ESP32 / LIVE"} tone={usingDemoData ? "amber" : "green"} dot />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 101 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 102 | `<Text style={styles.bodyText}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 103 | `Kéo màn hình xuống bất kỳ lúc nào để làm mới ngay dữ liệu cảm biến và thiết bị nhé!` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<Text style={styles.bodyText}>`. Dòng sau tiếp tục ngữ cảnh: `</Text>`. |
| 104 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 105 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 106 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 107 | `{/* Cute Footer */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 108 | `<Card style={styles.footerCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 109 | `<Image source={MASCOT_HAPPY} style={styles.footerMascot} resizeMode="cover" />` | Image hiển thị hình ảnh; source xác định ảnh được nạp từ asset hoặc URI. |
| 110 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 111 | `<Text style={styles.footerTitle}>Smart Farm · LTDD2 🌱</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 112 | `<Text style={styles.footerSub}>Phiên bản 1.0 · Khu vườn nhỏ xinh kết nối IoT ESP32 & Firebase FCM.</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 113 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 114 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 115 | `</ScreenScroll>` | Đóng thẻ JSX `</ScreenScroll>`; đánh dấu kết thúc vùng giao diện của component con vừa mở. |
| 116 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 117 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 118 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 119 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 120 | `cardTop: {` | Thuộc tính object `cardTop` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 121 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 122 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 123 | `alignItems: "center"` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 124 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 125 | `cardHeading: {` | Thuộc tính object `cardHeading` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 126 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 127 | `fontWeight: "900",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 128 | `fontSize: 15` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `15`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 129 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 130 | `urlBox: {` | Thuộc tính object `urlBox` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 131 | `backgroundColor: COLORS.greenSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.greenSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 132 | `borderRadius: 12,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 133 | `paddingHorizontal: 12,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 134 | `paddingVertical: 9,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `9`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 135 | `marginTop: 10,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 136 | `borderWidth: 1,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 137 | `borderColor: COLORS.greenBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.greenBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 138 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 139 | `urlText: {` | Thuộc tính object `urlText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 140 | `color: COLORS.greenDark,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.greenDark`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 141 | `fontSize: 12,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 142 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 143 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 144 | `errorText: {` | Thuộc tính object `errorText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 145 | `color: COLORS.red,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.red`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 146 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 147 | `marginTop: 8,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 148 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 149 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 150 | `divider: {` | Thuộc tính object `divider` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 151 | `height: 1,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 152 | `backgroundColor: COLORS.border,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 153 | `marginVertical: 14` | Thuộc tính object `marginVertical` nhận giá trị `14`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 154 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 155 | `infoRow: {` | Thuộc tính object `infoRow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 156 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 157 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 158 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 159 | `paddingVertical: 6` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `6`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 160 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 161 | `infoLabel: {` | Thuộc tính object `infoLabel` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 162 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 163 | `fontSize: 12,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 164 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 165 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 166 | `infoValue: {` | Thuộc tính object `infoValue` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 167 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 168 | `fontSize: 12.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 169 | `fontWeight: "800"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 170 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 171 | `bodyText: {` | Thuộc tính object `bodyText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 172 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 173 | `fontSize: 12,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 174 | `lineHeight: 18,` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `18`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 175 | `marginTop: 9,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `9`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 176 | `fontWeight: "500"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"500"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 177 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 178 | `errBox: {` | Thuộc tính object `errBox` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 179 | `backgroundColor: COLORS.redSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.redSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 180 | `borderRadius: 12,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 181 | `padding: 10,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 182 | `marginTop: 10,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 183 | `borderWidth: 1,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 184 | `borderColor: COLORS.redBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.redBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 185 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 186 | `errBoxText: {` | Thuộc tính object `errBoxText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 187 | `color: COLORS.red,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.red`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 188 | `fontSize: 11,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 189 | `lineHeight: 16,` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 190 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 191 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 192 | `footerCard: {` | Thuộc tính object `footerCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 193 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 194 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 195 | `gap: 12,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 196 | `backgroundColor: "#FFFDF7",` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `"#FFFDF7"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 197 | `borderColor: COLORS.sakuraBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.sakuraBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 198 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 199 | `footerMascot: {` | Thuộc tính object `footerMascot` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 200 | `width: 52,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `52`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 201 | `height: 52,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `52`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 202 | `borderRadius: 16` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 203 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 204 | `footerTitle: {` | Thuộc tính object `footerTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 205 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 206 | `fontWeight: "900",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 207 | `fontSize: 14` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 208 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 209 | `footerSub: {` | Thuộc tính object `footerSub` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 210 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 211 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 212 | `lineHeight: 16,` | Thuộc tính style `lineHeight` điều chỉnh chiều cao dòng; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 213 | `marginTop: 3` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `3`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 214 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 215 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 216 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 216 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.