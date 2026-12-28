- File nguồn: `mobile/src/screens/SensorsScreen.js`
- SHA nguồn: `393fd50446c8db52c4db97771828d3ef44aa4641`
- Số dòng nguồn: 289

# Hướng dẫn đọc từng dòng: mobile/src/screens/SensorsScreen.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React, { useState } from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import { Pressable, StyleSheet, Text, View } from "react-native";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | `import { Card, COLORS, MetricCard, Pill, ScreenScroll, SectionTitle, formatClock, formatTime } from "../components/ui";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 4 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 5 | `const METRICS = [` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 6 | `{ key: "temperature", label: "Nhiệt độ", icon: "🌡️", unit: "°C", color: COLORS.sakura, soft: "#F9B8CE", bg: COLORS.sakuraSoft, border: COLORS.sakuraBorder, floorMax: 45 },` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 7 | `{ key: "humidity", label: "Ẩm KK", icon: "💧", unit: "%", color: COLORS.blue, soft: "#A7D4F5", bg: COLORS.blueSoft, border: COLORS.blueBorder, floorMax: 100 },` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 8 | `{ key: "soilMoisture", label: "Ẩm đất", icon: "🌱", unit: "%", color: COLORS.green, soft: "#9CD9B4", bg: COLORS.greenSoft, border: COLORS.greenBorder, floorMax: 100 }` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 9 | `];` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 10 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 11 | `export default function SensorsScreen({ readings, refreshing, onRefresh }) {` | Khai báo component React và export mặc định để App hoặc navigator có thể hiển thị component này. |
| 12 | `const [selectedKey, setSelectedKey] = useState("temperature");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 13 | `const latest = readings[0] \\|\\| {};` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 14 | `const chartReadings = [...readings]` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 15 | `.sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt))` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 16 | `.slice(-10);` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `.sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt))`.  |
| 17 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 18 | `const activeMetric = METRICS.find((m) => m.key === selectedKey) \\|\\| METRICS[0];` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 19 | `const values = chartReadings.map((item) => Number(item[activeMetric.key]) \\|\\| 0);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 20 | `const maxChart = Math.max(activeMetric.floorMax, ...values);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 21 | `const minVal = values.length ? Math.min(...values) : 0;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 22 | `const maxVal = values.length ? Math.max(...values) : 0;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 23 | `const avgVal = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 24 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 25 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 26 | `<ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 27 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 28 | `<SectionTitle icon="📊" title="Thông số cảm biến" subtitle="Dữ liệu mới nhất từ bé ESP32" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View>`. Dòng sau tiếp tục ngữ cảnh: `<View style={styles.grid}>`. |
| 29 | `<View style={styles.grid}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 30 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 31 | `icon="🌡️"` | Prop `icon` truyền biểu tượng có giá trị "🌡️" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 32 | `label="Nhiệt độ"` | Prop `label` truyền nhãn có giá trị "Nhiệt độ" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 33 | `value={Number(latest.temperature ?? 0).toFixed(1)}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `Number(latest.temperature ?? 0).toFixed(1)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 34 | `unit="°C"` | Prop `unit` truyền đơn vị đo có giá trị "°C" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 35 | `tone={Number(latest.temperature ?? 0) >= 35 ? "amber" : "sakura"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `Number(latest.temperature ?? 0) >= 35 ? "amber" : "sakura"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 36 | `progress={Number(latest.temperature ?? 0)}` | progress là giá trị hiện tại dùng vẽ thanh tiến độ. Giá trị `Number(latest.temperature ?? 0)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 37 | `progressMax={50}` | Prop `progressMax` truyền một biểu thức JavaScript xuống component con.. Giá trị `50` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 38 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 39 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 40 | `icon="💧"` | Prop `icon` truyền biểu tượng có giá trị "💧" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 41 | `label="Độ ẩm không khí"` | Prop `label` truyền nhãn có giá trị "Độ ẩm không khí" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 42 | `value={Math.round(latest.humidity ?? 0)}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `Math.round(latest.humidity ?? 0)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 43 | `unit="%"` | Prop `unit` truyền đơn vị đo có giá trị "%" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 44 | `tone="blue"` | Prop `tone` truyền tên bộ màu có giá trị "blue" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 45 | `progress={Number(latest.humidity ?? 0)}` | progress là giá trị hiện tại dùng vẽ thanh tiến độ. Giá trị `Number(latest.humidity ?? 0)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 46 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 47 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 48 | `icon="🌱"` | Prop `icon` truyền biểu tượng có giá trị "🌱" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 49 | `label="Độ ẩm đất"` | Prop `label` truyền nhãn có giá trị "Độ ẩm đất" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 50 | `value={Math.round(latest.soilMoisture ?? 0)}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `Math.round(latest.soilMoisture ?? 0)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 51 | `unit="%"` | Prop `unit` truyền đơn vị đo có giá trị "%" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 52 | `tone={Number(latest.soilMoisture ?? 0) < 30 ? "amber" : "green"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `Number(latest.soilMoisture ?? 0) < 30 ? "amber" : "green"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 53 | `progress={Number(latest.soilMoisture ?? 0)}` | progress là giá trị hiện tại dùng vẽ thanh tiến độ. Giá trị `Number(latest.soilMoisture ?? 0)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 54 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 55 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 56 | `icon="🔥"` | Prop `icon` truyền biểu tượng có giá trị "🔥" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 57 | `label="Cảm biến lửa"` | Prop `label` truyền nhãn có giá trị "Cảm biến lửa" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 58 | `value={latest.flameDetected ? "Có!" : "An toàn"}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `latest.flameDetected ? "Có!" : "An toàn"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 59 | `tone={latest.flameDetected ? "red" : "green"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `latest.flameDetected ? "red" : "green"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 60 | `note={latest.flameDetected ? "Phát hiện tia lửa" : "Không có tín hiệu"}` | Prop `note` truyền một biểu thức JavaScript xuống component con.. Giá trị `latest.flameDetected ? "Phát hiện tia lửa" : "Không có tín hiệu"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 61 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 62 | `<MetricCard` | Bắt đầu JSX component `MetricCard`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 63 | `icon="🦋"` | Prop `icon` truyền biểu tượng có giá trị "🦋" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 64 | `label="Chuyển động PIR"` | Prop `label` truyền nhãn có giá trị "Chuyển động PIR" vào component con. Vì đặt trong dấu nháy nên đây là chuỗi literal, không phải biến JavaScript. |
| 65 | `value={latest.motionDetected ? "Có" : "Yên tĩnh"}` | value là giá trị hiện tại được component hiển thị hoặc điều khiển. Giá trị `latest.motionDetected ? "Có" : "Yên tĩnh"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 66 | `tone={latest.motionDetected ? "sakura" : "green"}` | tone chọn bộ màu/trạng thái giao diện. Giá trị `latest.motionDetected ? "sakura" : "green"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 67 | `note={latest.motionDetected ? "Có chuyển động mới" : "Không gian yên ắng"}` | Prop `note` truyền một biểu thức JavaScript xuống component con.. Giá trị `latest.motionDetected ? "Có chuyển động mới" : "Không gian yên ắng"` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 68 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 69 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 70 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 71 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 72 | `{/* Interactive Chart Card */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 73 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 74 | `<SectionTitle icon="📈" title="Biểu đồ theo dõi" subtitle="10 lần ghi nhận gần nhất" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View>`. Dòng sau tiếp tục ngữ cảnh: `<Card>`. |
| 75 | `<Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 76 | `<View style={styles.chipRow}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 77 | `{METRICS.map((m) => {` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 78 | `const active = m.key === selectedKey;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 79 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 80 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 81 | `key={m.key}` | key là mã ổn định để React nhận diện phần tử trong danh sách. Giá trị `m.key` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 82 | `onPress={() => setSelectedKey(m.key)}` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 83 | `style={[` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `onPress={() => setSelectedKey(m.key)}`. Dòng sau tiếp tục ngữ cảnh: `styles.metricChip,`. |
| 84 | `styles.metricChip,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `active && { backgroundColor: m.bg, borderColor: m.border }`. |
| 85 | `active && { backgroundColor: m.bg, borderColor: m.border }` | Biểu thức điều kiện AND trong JSX/JavaScript: chỉ khi các điều kiện cần thiết đều đúng thì phần tử hoặc biểu thức phía sau mới được thực hiện/hiển thị. |
| 86 | `]}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `active && { backgroundColor: m.bg, borderColor: m.border }`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 87 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 88 | `<Text style={{ fontSize: 12 }}>{m.icon}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 89 | `<Text style={[styles.metricChipText, active && { color: m.color, fontWeight: "900" }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 90 | `{m.label}` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 91 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 92 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 93 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 94 | `})}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 95 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 96 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 97 | `<View style={styles.statsStrip}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 98 | `<View style={styles.statBox}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 99 | `<Text style={styles.statLabel}>Thấp nhất</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 100 | `<Text style={[styles.statVal, { color: COLORS.blue }]}>{minVal.toFixed(activeMetric.key === "temperature" ? 1 : 0)}{activeMetric.unit}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 101 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 102 | `<View style={styles.statBox}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 103 | `<Text style={styles.statLabel}>Trung bình</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 104 | `<Text style={[styles.statVal, { color: activeMetric.color }]}>{avgVal.toFixed(activeMetric.key === "temperature" ? 1 : 0)}{activeMetric.unit}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 105 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 106 | `<View style={styles.statBox}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 107 | `<Text style={styles.statLabel}>Cao nhất</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 108 | `<Text style={[styles.statVal, { color: COLORS.amber }]}>{maxVal.toFixed(activeMetric.key === "temperature" ? 1 : 0)}{activeMetric.unit}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 109 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 110 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 111 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 112 | `{chartReadings.length === 0 ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 113 | `<View style={{ paddingVertical: 40, alignItems: "center" }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 114 | `<Text style={{ color: COLORS.muted, fontSize: 12 }}>Chưa có đủ dữ liệu vẽ biểu đồ.</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 115 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 116 | `) : (` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 117 | `<>` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `) : (`. Dòng sau tiếp tục ngữ cảnh: `<View style={styles.chartArea}>`. |
| 118 | `<View style={styles.chartArea}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 119 | `{chartReadings.map((item, index) => {` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 120 | `const rawVal = Number(item[activeMetric.key]) \\|\\| 0;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 121 | `const height = Math.max(10, (rawVal / maxChart) * 116);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 122 | `const isLast = index === chartReadings.length - 1;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 123 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 124 | `<View key={String(item._id \\|\\| index)} style={styles.barCol}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 125 | `<Text style={[styles.barLabel, isLast && { color: activeMetric.color, fontWeight: "900" }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 126 | `{rawVal.toFixed(0)}` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 127 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 128 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 129 | `style={[` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View`. Dòng sau tiếp tục ngữ cảnh: `styles.bar,`. |
| 130 | `styles.bar,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `{`. |
| 131 | `{` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 132 | `height,` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `{`. Dòng sau tiếp tục ngữ cảnh: `backgroundColor: isLast ? activeMetric.color : activeMetric.soft`. |
| 133 | `backgroundColor: isLast ? activeMetric.color : activeMetric.soft` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `isLast ? activeMetric.color : activeMetric.soft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 134 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 135 | `]}` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `}`. Dòng sau tiếp tục ngữ cảnh: `/>`. |
| 136 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 137 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 138 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 139 | `})}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 140 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 141 | `<View style={styles.chartAxis}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 142 | `<Text style={styles.axisText}>{formatClock(chartReadings[0].recordedAt)}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 143 | `<Text style={styles.axisText}>{formatClock(chartReadings[chartReadings.length - 1].recordedAt)}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 144 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 145 | `</>` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `</View>`. Dòng sau tiếp tục ngữ cảnh: `)}`. |
| 146 | `)}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 147 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 148 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 149 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 150 | `{/* Clean History List */}` | Comment dành cho người đọc, không tạo hành vi chạy của ứng dụng. |
| 151 | `<View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 152 | `<SectionTitle icon="🕒" title="Lịch sử ghi nhận" subtitle="Mới nhất hiển thị trên cùng" />` | Dòng này thuộc phần component React Native; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View>`. Dòng sau tiếp tục ngữ cảnh: `{readings.slice(0, 12).map((item, index) => (`. |
| 153 | `{readings.slice(0, 12).map((item, index) => (` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 154 | `<Card key={String(item._id \\|\\| index)} style={styles.historyCard}>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 155 | `<View style={styles.historyTop}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 156 | `<Text style={styles.historyTime}>{formatTime(item.recordedAt)}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 157 | `<Pill label={String(item.source \\|\\| "sensor").toUpperCase()} tone={item.source === "esp32" ? "green" : "gray"} />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 158 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 159 | `<View style={styles.historyTags}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 160 | `<Pill label={`🌡 ${Number(item.temperature \\|\\| 0).toFixed(1)}°C`} tone="sakura" />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 161 | `<Pill label={`💧 ${Math.round(item.humidity \\|\\| 0)}%`} tone="blue" />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 162 | `<Pill label={`🌱 ${Math.round(item.soilMoisture \\|\\| 0)}%`} tone="green" />` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 163 | `{item.flameDetected ? <Pill label="🔥 Lửa" tone="red" /> : null}` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 164 | `{item.motionDetected ? <Pill label="🦋 Chuyển động" tone="amber" /> : null}` | Pill hiển thị nhãn trạng thái nhỏ, ví dụ ONLINE/OFFLINE hoặc mức cảnh báo. |
| 165 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 166 | `</Card>` | Card là component giao diện dùng chung của dự án để đóng khung nội dung. |
| 167 | `))}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 168 | `{readings.length === 0 ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 169 | `<Card><Text style={{ color: COLORS.muted, fontSize: 12 }}>Chưa có dữ liệu cảm biến.</Text></Card>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 170 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 171 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 172 | `</ScreenScroll>` | Đóng thẻ JSX `</ScreenScroll>`; đánh dấu kết thúc vùng giao diện của component con vừa mở. |
| 173 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 174 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 175 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 176 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 177 | `grid: {` | Thuộc tính object `grid` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 178 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 179 | `flexWrap: "wrap",` | Thuộc tính object `flexWrap` nhận giá trị `"wrap"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 180 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 181 | `rowGap: 10` | Thuộc tính object `rowGap` nhận giá trị `10`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 182 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 183 | `chipRow: {` | Thuộc tính object `chipRow` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 184 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 185 | `gap: 8,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 186 | `marginBottom: 14` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 187 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 188 | `metricChip: {` | Thuộc tính object `metricChip` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 189 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 190 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 191 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 192 | `justifyContent: "center",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 193 | `gap: 5,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 194 | `paddingVertical: 8,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 195 | `borderRadius: 999,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `999`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 196 | `backgroundColor: COLORS.background,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.background`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 197 | `borderWidth: 1.5,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 198 | `borderColor: COLORS.border` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 199 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 200 | `metricChipText: {` | Thuộc tính object `metricChipText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 201 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 202 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 203 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 204 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 205 | `statsStrip: {` | Thuộc tính object `statsStrip` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 206 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 207 | `gap: 8,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 208 | `marginBottom: 14` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 209 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 210 | `statBox: {` | Thuộc tính object `statBox` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 211 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 212 | `backgroundColor: COLORS.background,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.background`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 213 | `borderRadius: 14,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 214 | `paddingVertical: 8,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 215 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 216 | `borderWidth: 1,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 217 | `borderColor: COLORS.border` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 218 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 219 | `statLabel: {` | Thuộc tính object `statLabel` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 220 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 221 | `fontSize: 10,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 222 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 223 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 224 | `statVal: {` | Thuộc tính object `statVal` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 225 | `fontSize: 14,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 226 | `fontWeight: "900",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 227 | `marginTop: 2` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 228 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 229 | `chartArea: {` | Thuộc tính object `chartArea` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 230 | `height: 146,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `146`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 231 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 232 | `alignItems: "flex-end",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"flex-end"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 233 | `gap: 7,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `7`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 234 | `paddingTop: 6` | Thuộc tính object `paddingTop` nhận giá trị `6`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 235 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 236 | `barCol: {` | Thuộc tính object `barCol` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 237 | `flex: 1,` | Thuộc tính style `flex` điều chỉnh tỷ lệ chiếm không gian; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 238 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 239 | `justifyContent: "flex-end",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"flex-end"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 240 | `height: "100%"` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `"100%"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 241 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 242 | `barLabel: {` | Thuộc tính object `barLabel` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 243 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 244 | `fontSize: 9.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `9.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 245 | `marginBottom: 4,` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `4`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 246 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 247 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 248 | `bar: {` | Thuộc tính object `bar` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 249 | `width: "100%",` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `"100%"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 250 | `borderTopLeftRadius: 8,` | Thuộc tính object `borderTopLeftRadius` nhận giá trị `8`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 251 | `borderTopRightRadius: 8,` | Thuộc tính object `borderTopRightRadius` nhận giá trị `8`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 252 | `borderBottomLeftRadius: 3,` | Thuộc tính object `borderBottomLeftRadius` nhận giá trị `3`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 253 | `borderBottomRightRadius: 3` | Thuộc tính object `borderBottomRightRadius` nhận giá trị `3`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 254 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 255 | `chartAxis: {` | Thuộc tính object `chartAxis` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 256 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 257 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 258 | `marginTop: 10,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 259 | `paddingTop: 8,` | Thuộc tính object `paddingTop` nhận giá trị `8`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 260 | `borderTopWidth: 1,` | Thuộc tính object `borderTopWidth` nhận giá trị `1`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 261 | `borderTopColor: COLORS.border` | Thuộc tính object `borderTopColor` nhận giá trị `COLORS.border`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 262 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 263 | `axisText: {` | Thuộc tính object `axisText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 264 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 265 | `fontSize: 10.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 266 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 267 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 268 | `historyCard: {` | Thuộc tính object `historyCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 269 | `marginBottom: 9,` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `9`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 270 | `padding: 13,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `13`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 271 | `gap: 9` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `9`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 272 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 273 | `historyTop: {` | Thuộc tính object `historyTop` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 274 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 275 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 276 | `alignItems: "center"` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 277 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 278 | `historyTime: {` | Thuộc tính object `historyTime` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 279 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 280 | `fontWeight: "800",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 281 | `fontSize: 12.5` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 282 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 283 | `historyTags: {` | Thuộc tính object `historyTags` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 284 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 285 | `flexWrap: "wrap",` | Thuộc tính object `flexWrap` nhận giá trị `"wrap"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 286 | `gap: 6` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `6`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 287 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 288 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 289 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 289 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.