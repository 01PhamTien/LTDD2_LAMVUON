- File nguồn: `mobile/src/components/ui.js`
- SHA nguồn: `16c7395c6ab58f58997d432508da5e0cb6f01009`
- Số dòng nguồn: 345

# Hướng dẫn đọc từng dòng: mobile/src/components/ui.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import { Platform, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 4 | `export const COLORS = {` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận.  Dòng sau tiếp tục ngữ cảnh: `background: "#FFF9F0",`. |
| 5 | `background: "#FFF9F0",` | Thuộc tính object `background` nhận giá trị `"#FFF9F0"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 6 | `backgroundAlt: "#F5FBF5",` | Thuộc tính object `backgroundAlt` nhận giá trị `"#F5FBF5"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 7 | `surface: "#FFFFFF",` | Thuộc tính object `surface` nhận giá trị `"#FFFFFF"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 8 | `surfaceWarm: "#FFFDF9",` | Thuộc tính object `surfaceWarm` nhận giá trị `"#FFFDF9"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 9 | `green: "#2F855A",` | Thuộc tính object `green` nhận giá trị `"#2F855A"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 10 | `greenDark: "#1E5C3E",` | Thuộc tính object `greenDark` nhận giá trị `"#1E5C3E"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 11 | `greenMid: "#62B686",` | Thuộc tính object `greenMid` nhận giá trị `"#62B686"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 12 | `greenSoft: "#E3F5EA",` | Thuộc tính object `greenSoft` nhận giá trị `"#E3F5EA"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 13 | `greenBorder: "#CBEAD6",` | Thuộc tính object `greenBorder` nhận giá trị `"#CBEAD6"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 14 | `text: "#2E241E",` | Thuộc tính object `text` nhận giá trị `"#2E241E"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 15 | `muted: "#87776C",` | Thuộc tính object `muted` nhận giá trị `"#87776C"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 16 | `border: "#F0E6D6",` | Thuộc tính object `border` nhận giá trị `"#F0E6D6"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 17 | `amber: "#C47A16",` | Thuộc tính object `amber` nhận giá trị `"#C47A16"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 18 | `amberSoft: "#FFF3DC",` | Thuộc tính object `amberSoft` nhận giá trị `"#FFF3DC"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 19 | `amberBorder: "#F7DEB0",` | Thuộc tính object `amberBorder` nhận giá trị `"#F7DEB0"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 20 | `red: "#CF4343",` | Thuộc tính object `red` nhận giá trị `"#CF4343"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 21 | `redSoft: "#FFEAEA",` | Thuộc tính object `redSoft` nhận giá trị `"#FFEAEA"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 22 | `redBorder: "#F8CACA",` | Thuộc tính object `redBorder` nhận giá trị `"#F8CACA"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 23 | `blue: "#2B7BB9",` | Thuộc tính object `blue` nhận giá trị `"#2B7BB9"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 24 | `blueSoft: "#E6F3FC",` | Thuộc tính object `blueSoft` nhận giá trị `"#E6F3FC"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 25 | `blueBorder: "#C5E2F6",` | Thuộc tính object `blueBorder` nhận giá trị `"#C5E2F6"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 26 | `sakura: "#D95686",` | Thuộc tính object `sakura` nhận giá trị `"#D95686"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 27 | `sakuraSoft: "#FFEBF2",` | Thuộc tính object `sakuraSoft` nhận giá trị `"#FFEBF2"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 28 | `sakuraBorder: "#F9CADA",` | Thuộc tính object `sakuraBorder` nhận giá trị `"#F9CADA"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 29 | `graySoft: "#F3EEE7"` | Thuộc tính object `graySoft` nhận giá trị `"#F3EEE7"`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 30 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 31 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 32 | `export function cardShadow(color = "#6E5238", opacity = 0.08) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 33 | `return Platform.select({` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 34 | `ios: {` | Thuộc tính object `ios` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 35 | `shadowColor: color,` | Thuộc tính style `shadowColor` điều chỉnh màu bóng iOS; giá trị hiện tại là `color`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 36 | `shadowOffset: { width: 0, height: 6 },` | Thuộc tính style `shadowOffset` điều chỉnh độ lệch bóng iOS; giá trị hiện tại là `{ width: 0, height: 6 }`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 37 | `shadowOpacity: opacity,` | Thuộc tính style `shadowOpacity` điều chỉnh độ mờ bóng iOS; giá trị hiện tại là `opacity`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 38 | `shadowRadius: 12` | Thuộc tính style `shadowRadius` điều chỉnh độ lan bóng iOS; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 39 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 40 | `android: {` | Thuộc tính object `android` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 41 | `elevation: 3` | Thuộc tính style `elevation` điều chỉnh độ cao bóng đổ Android; giá trị hiện tại là `3`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 42 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 43 | `default: {}` | Thuộc tính object `default` nhận giá trị `{}`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 44 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 45 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 46 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 47 | `export function Card({ children, style }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 48 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 49 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 50 | `style={[` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View`. Dòng sau tiếp tục ngữ cảnh: `styles.card,`. |
| 51 | `styles.card,` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `cardShadow(),`. |
| 52 | `cardShadow(),` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `styles.card,`. Dòng sau tiếp tục ngữ cảnh: `style`. |
| 53 | `style` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `cardShadow(),`. Dòng sau tiếp tục ngữ cảnh: `]}`. |
| 54 | `]}` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 55 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 56 | `{children}` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 57 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 58 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 59 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 60 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 61 | `export function ScreenScroll({ children, refreshing, onRefresh }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 62 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 63 | `<ScrollView` | ScrollView tạo vùng nội dung có thể cuộn khi nội dung dài hơn màn hình. |
| 64 | `showsVerticalScrollIndicator={false}` | Prop `showsVerticalScrollIndicator` truyền một biểu thức JavaScript xuống component con.. Giá trị `false` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 65 | `contentContainerStyle={styles.scrollContent}` | Prop `contentContainerStyle` truyền một biểu thức JavaScript xuống component con.. Giá trị `styles.scrollContent` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 66 | `refreshControl={` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `contentContainerStyle={styles.scrollContent}`. Dòng sau tiếp tục ngữ cảnh: `<RefreshControl`. |
| 67 | `<RefreshControl` | Bắt đầu JSX component `RefreshControl`. Các dòng tiếp theo truyền props vào component; thẻ sẽ kết thúc bằng `/>` hoặc có thẻ đóng. |
| 68 | `refreshing={Boolean(refreshing)}` | refreshing báo trạng thái đang tải lại. Giá trị `Boolean(refreshing)` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 69 | `onRefresh={onRefresh}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 70 | `tintColor={COLORS.green}` | Prop `tintColor` truyền một biểu thức JavaScript xuống component con.. Giá trị `COLORS.green` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 71 | `colors={[COLORS.green]}` | Prop `colors` truyền một biểu thức JavaScript xuống component con.. Giá trị `[COLORS.green]` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 72 | `/>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 73 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 74 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 75 | `{children}` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 76 | `</ScrollView>` | ScrollView tạo vùng nội dung có thể cuộn khi nội dung dài hơn màn hình. |
| 77 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 78 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 79 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 80 | `export function SectionTitle({ title, subtitle, icon, action, onAction }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 81 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 82 | `<View style={styles.sectionHeader}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 83 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 84 | `<View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 85 | `{icon ? <Text style={{ fontSize: 16 }}>{icon}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 86 | `<Text style={styles.sectionTitle}>{title}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 87 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 88 | `{subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 89 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 90 | `{action ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 91 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 92 | `onPress={onAction}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 93 | `hitSlop={10}` | Prop `hitSlop` truyền một biểu thức JavaScript xuống component con.. Giá trị `10` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 94 | `style={({ pressed }) => [styles.sectionActionBtn, pressed && { opacity: 0.7 }]}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 95 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 96 | `<Text style={styles.sectionActionText}>{action} ›</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 97 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 98 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 99 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 100 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 101 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 102 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 103 | `export function Pill({ label, tone = "green", dot = false, style }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 104 | `const tones = {` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 105 | `green: { bg: COLORS.greenSoft, color: COLORS.green, border: COLORS.greenBorder },` | Thuộc tính object `green` nhận giá trị `{ bg: COLORS.greenSoft, color: COLORS.green, border: COLORS.greenBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 106 | `amber: { bg: COLORS.amberSoft, color: COLORS.amber, border: COLORS.amberBorder },` | Thuộc tính object `amber` nhận giá trị `{ bg: COLORS.amberSoft, color: COLORS.amber, border: COLORS.amberBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 107 | `red: { bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder },` | Thuộc tính object `red` nhận giá trị `{ bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 108 | `blue: { bg: COLORS.blueSoft, color: COLORS.blue, border: COLORS.blueBorder },` | Thuộc tính object `blue` nhận giá trị `{ bg: COLORS.blueSoft, color: COLORS.blue, border: COLORS.blueBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 109 | `sakura: { bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder },` | Thuộc tính object `sakura` nhận giá trị `{ bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 110 | `gray: { bg: COLORS.graySoft, color: COLORS.muted, border: COLORS.border }` | Thuộc tính object `gray` nhận giá trị `{ bg: COLORS.graySoft, color: COLORS.muted, border: COLORS.border }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 111 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 112 | `const selected = tones[tone] \\|\\| tones.gray;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 113 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 114 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 115 | `style={[` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View`. Dòng sau tiếp tục ngữ cảnh: `styles.pill,`. |
| 116 | `styles.pill,` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `{ backgroundColor: selected.bg, borderColor: selected.border },`. |
| 117 | `{ backgroundColor: selected.bg, borderColor: selected.border },` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 118 | `style` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `{ backgroundColor: selected.bg, borderColor: selected.border },`. Dòng sau tiếp tục ngữ cảnh: `]}`. |
| 119 | `]}` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 120 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 121 | `{dot ? <View style={[styles.pillDot, { backgroundColor: selected.color }]} /> : null}` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 122 | `<Text style={[styles.pillText, { color: selected.color }]}>{label}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 123 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 124 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 125 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 126 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 127 | `export function ProgressBar({ value = 0, max = 100, color = COLORS.green, trackColor = COLORS.greenSoft, height = 7 }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 128 | `const pct = Math.max(0, Math.min(100, (Number(value) / (max \\|\\| 100)) * 100));` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 129 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 130 | `<View style={{ width: "100%", height, borderRadius: 999, backgroundColor: trackColor, overflow: "hidden" }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 131 | `<View style={{ width: `${pct}%`, height: "100%", borderRadius: 999, backgroundColor: color }} />` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 132 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 133 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 134 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 135 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 136 | `export function MetricCard({ icon, label, value, unit, tone = "green", note, progress, progressMax = 100 }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 137 | `const palette = {` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 138 | `green: { accent: COLORS.green, bg: COLORS.greenSoft, border: COLORS.greenBorder },` | Thuộc tính object `green` nhận giá trị `{ accent: COLORS.green, bg: COLORS.greenSoft, border: COLORS.greenBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 139 | `amber: { accent: COLORS.amber, bg: COLORS.amberSoft, border: COLORS.amberBorder },` | Thuộc tính object `amber` nhận giá trị `{ accent: COLORS.amber, bg: COLORS.amberSoft, border: COLORS.amberBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 140 | `red: { accent: COLORS.red, bg: COLORS.redSoft, border: COLORS.redBorder },` | Thuộc tính object `red` nhận giá trị `{ accent: COLORS.red, bg: COLORS.redSoft, border: COLORS.redBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 141 | `blue: { accent: COLORS.blue, bg: COLORS.blueSoft, border: COLORS.blueBorder },` | Thuộc tính object `blue` nhận giá trị `{ accent: COLORS.blue, bg: COLORS.blueSoft, border: COLORS.blueBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 142 | `sakura: { accent: COLORS.sakura, bg: COLORS.sakuraSoft, border: COLORS.sakuraBorder }` | Thuộc tính object `sakura` nhận giá trị `{ accent: COLORS.sakura, bg: COLORS.sakuraSoft, border: COLORS.sakuraBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 143 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 144 | `const chosen = palette[tone] \\|\\| palette.green;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 145 | `const isAlert = tone === "red";` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 146 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 147 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 148 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 149 | `style={[` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View`. Dòng sau tiếp tục ngữ cảnh: `styles.metricCard,`. |
| 150 | `styles.metricCard,` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={[`. Dòng sau tiếp tục ngữ cảnh: `cardShadow(chosen.accent, 0.08),`. |
| 151 | `cardShadow(chosen.accent, 0.08),` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `styles.metricCard,`. Dòng sau tiếp tục ngữ cảnh: `isAlert && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }`. |
| 152 | `isAlert && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }` | Biểu thức điều kiện AND trong JSX/JavaScript: chỉ khi các điều kiện cần thiết đều đúng thì phần tử hoặc biểu thức phía sau mới được thực hiện/hiển thị. |
| 153 | `]}` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `isAlert && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 154 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 155 | `<View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 156 | `<View style={[styles.metricIconWrap, { backgroundColor: chosen.bg, borderColor: chosen.border }]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 157 | `<Text style={{ fontSize: 18 }}>{icon}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 158 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 159 | `<View style={[styles.metricDot, { backgroundColor: chosen.accent }]} />` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 160 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 161 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 162 | `<Text style={styles.metricLabel}>{label}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 163 | `<View style={{ flexDirection: "row", alignItems: "baseline", gap: 4 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 164 | `<Text style={[styles.metricValue, isAlert && { color: COLORS.red }]}>{value}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 165 | `{unit ? <Text style={styles.metricUnit}>{unit}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 166 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 167 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 168 | `{progress !== undefined ? (` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 169 | `<View style={{ marginTop: 2 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 170 | `<ProgressBar value={progress} max={progressMax} color={chosen.accent} trackColor={chosen.bg} height={6} />` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `<View style={{ marginTop: 2 }}>`. Dòng sau tiếp tục ngữ cảnh: `</View>`. |
| 171 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 172 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 173 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 174 | `{note ? <Text style={[styles.metricNote, isAlert && { color: COLORS.red }]}>{note}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 175 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 176 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 177 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 178 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 179 | `export function ActionButton({ label, onPress, variant = "primary", disabled = false, icon, style }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 180 | `const variants = {` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 181 | `primary: { bg: COLORS.green, color: "#FFFFFF", border: COLORS.green },` | Thuộc tính object `primary` nhận giá trị `{ bg: COLORS.green, color: "#FFFFFF", border: COLORS.green }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 182 | `secondary: { bg: COLORS.greenSoft, color: COLORS.greenDark, border: COLORS.greenBorder },` | Thuộc tính object `secondary` nhận giá trị `{ bg: COLORS.greenSoft, color: COLORS.greenDark, border: COLORS.greenBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 183 | `sakura: { bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder },` | Thuộc tính object `sakura` nhận giá trị `{ bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 184 | `danger: { bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder }` | Thuộc tính object `danger` nhận giá trị `{ bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder }`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 185 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 186 | `const chosen = variants[variant] \\|\\| variants.primary;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 187 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 188 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 189 | `onPress={onPress}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 190 | `disabled={disabled}` | disabled quyết định component có bị khóa tương tác hay không. Giá trị `disabled` được tính tại lúc React render; nếu dữ liệu đầu vào đổi, prop có thể nhận giá trị mới ở lần render sau. |
| 191 | `style={({ pressed }) => [` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 192 | `styles.actionBtn,` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style={({ pressed }) => [`. Dòng sau tiếp tục ngữ cảnh: `{`. |
| 193 | `{` | Dấu ngoặc mở/đóng object hoặc biểu thức JSX. Nó xác định phạm vi các thuộc tính/biểu thức nằm bên trong, không tự tạo giao diện. |
| 194 | `backgroundColor: disabled ? "#EAE4DA" : chosen.bg,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `disabled ? "#EAE4DA" : chosen.bg`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 195 | `borderColor: disabled ? "#DFD8CC" : chosen.border` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `disabled ? "#DFD8CC" : chosen.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 196 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 197 | `pressed && !disabled && { transform: [{ scale: 0.98 }], opacity: 0.9 },` | Biểu thức điều kiện AND trong JSX/JavaScript: chỉ khi các điều kiện cần thiết đều đúng thì phần tử hoặc biểu thức phía sau mới được thực hiện/hiển thị. |
| 198 | `style` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `pressed && !disabled && { transform: [{ scale: 0.98 }], opacity: 0.9 },`. Dòng sau tiếp tục ngữ cảnh: `]}`. |
| 199 | `]}` | Dòng này thuộc phần component giao diện dùng chung; cần đọc cùng props/component đang mở ở các dòng lân cận. Dòng trước đang mở/ngữ cảnh: `style`. Dòng sau tiếp tục ngữ cảnh: `>`. |
| 200 | `>` | Dấu cú pháp đóng thẻ JSX hoặc kết thúc biểu thức return; không phải lệnh độc lập mà hoàn tất cấu trúc đang mở. |
| 201 | `<View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 202 | `{icon ? <Text style={{ fontSize: 13 }}>{icon}</Text> : null}` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 203 | `<Text style={[styles.actionBtnText, { color: disabled ? "#A2958B" : chosen.color }]}>{label}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 204 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 205 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 206 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 207 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 208 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 209 | `export function formatTime(value) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 210 | `if (!value) return "--:--";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 211 | `const date = new Date(value);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 212 | `if (Number.isNaN(date.getTime())) return "--:--";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 213 | `return date.toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 214 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 215 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 216 | `export function formatClock(value) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 217 | `if (!value) return "--:--";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 218 | `const date = new Date(value);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 219 | `if (Number.isNaN(date.getTime())) return "--:--";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 220 | `return date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 221 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 222 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 223 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 224 | `card: {` | Thuộc tính object `card` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 225 | `backgroundColor: COLORS.surface,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.surface`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 226 | `borderRadius: 24,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `24`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 227 | `padding: 16,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 228 | `borderWidth: 1.5,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 229 | `borderColor: COLORS.border` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 230 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 231 | `scrollContent: {` | Thuộc tính object `scrollContent` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 232 | `paddingHorizontal: 16,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 233 | `paddingTop: 6,` | Thuộc tính object `paddingTop` nhận giá trị `6`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 234 | `paddingBottom: 28,` | Thuộc tính object `paddingBottom` nhận giá trị `28`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 235 | `gap: 16` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 236 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 237 | `sectionHeader: {` | Thuộc tính object `sectionHeader` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 238 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 239 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 240 | `justifyContent: "space-between",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"space-between"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 241 | `marginBottom: 10,` | Thuộc tính style `marginBottom` điều chỉnh khoảng cách phía dưới; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 242 | `paddingHorizontal: 2` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 243 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 244 | `sectionTitle: {` | Thuộc tính object `sectionTitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 245 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 246 | `fontSize: 17,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `17`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 247 | `fontWeight: "900",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 248 | `letterSpacing: -0.2` | Thuộc tính style `letterSpacing` điều chỉnh khoảng cách giữa ký tự; giá trị hiện tại là `-0.2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 249 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 250 | `sectionSubtitle: {` | Thuộc tính object `sectionSubtitle` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 251 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 252 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 253 | `marginTop: 2,` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 254 | `fontWeight: "600"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 255 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 256 | `sectionActionBtn: {` | Thuộc tính object `sectionActionBtn` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 257 | `backgroundColor: COLORS.greenSoft,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.greenSoft`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 258 | `paddingHorizontal: 10,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 259 | `paddingVertical: 5,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 260 | `borderRadius: 999,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `999`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 261 | `borderWidth: 1,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 262 | `borderColor: COLORS.greenBorder` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.greenBorder`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 263 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 264 | `sectionActionText: {` | Thuộc tính object `sectionActionText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 265 | `color: COLORS.greenDark,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.greenDark`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 266 | `fontSize: 11,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 267 | `fontWeight: "800"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 268 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 269 | `pill: {` | Thuộc tính object `pill` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 270 | `alignSelf: "flex-start",` | Thuộc tính style `alignSelf` điều chỉnh căn riêng phần tử này; giá trị hiện tại là `"flex-start"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 271 | `flexDirection: "row",` | Thuộc tính style `flexDirection` điều chỉnh hướng xếp các phần tử con; giá trị hiện tại là `"row"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 272 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 273 | `gap: 5,` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 274 | `borderRadius: 999,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `999`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 275 | `paddingHorizontal: 10,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `10`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 276 | `paddingVertical: 5,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 277 | `borderWidth: 1` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 278 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 279 | `pillDot: {` | Thuộc tính object `pillDot` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 280 | `width: 6,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `6`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 281 | `height: 6,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `6`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 282 | `borderRadius: 3` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `3`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 283 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 284 | `pillText: {` | Thuộc tính object `pillText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 285 | `fontSize: 10.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 286 | `fontWeight: "800"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 287 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 288 | `metricCard: {` | Thuộc tính object `metricCard` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 289 | `width: "48.2%",` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `"48.2%"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 290 | `backgroundColor: COLORS.surface,` | Thuộc tính style `backgroundColor` điều chỉnh màu nền; giá trị hiện tại là `COLORS.surface`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 291 | `borderRadius: 22,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `22`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 292 | `padding: 14,` | Thuộc tính style `padding` điều chỉnh khoảng đệm bên trong; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 293 | `borderWidth: 1.5,` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 294 | `borderColor: COLORS.border,` | Thuộc tính style `borderColor` điều chỉnh màu viền; giá trị hiện tại là `COLORS.border`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 295 | `gap: 6` | Thuộc tính style `gap` điều chỉnh khoảng cách giữa phần tử con; giá trị hiện tại là `6`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 296 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 297 | `metricIconWrap: {` | Thuộc tính object `metricIconWrap` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 298 | `width: 38,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `38`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 299 | `height: 38,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `38`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 300 | `borderRadius: 14,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `14`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 301 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 302 | `justifyContent: "center",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 303 | `borderWidth: 1` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 304 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 305 | `metricDot: {` | Thuộc tính object `metricDot` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 306 | `width: 8,` | Thuộc tính style `width` điều chỉnh chiều rộng; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 307 | `height: 8,` | Thuộc tính style `height` điều chỉnh chiều cao; giá trị hiện tại là `8`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 308 | `borderRadius: 4` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `4`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 309 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 310 | `metricLabel: {` | Thuộc tính object `metricLabel` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 311 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 312 | `fontSize: 11.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `11.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 313 | `fontWeight: "700",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 314 | `marginTop: 2` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 315 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 316 | `metricValue: {` | Thuộc tính object `metricValue` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 317 | `color: COLORS.text,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.text`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 318 | `fontSize: 24,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `24`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 319 | `fontWeight: "900"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"900"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 320 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 321 | `metricUnit: {` | Thuộc tính object `metricUnit` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 322 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 323 | `fontSize: 12,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 324 | `fontWeight: "700"` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"700"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 325 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 326 | `metricNote: {` | Thuộc tính object `metricNote` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 327 | `color: COLORS.muted,` | Thuộc tính style `color` điều chỉnh màu chữ/biểu tượng; giá trị hiện tại là `COLORS.muted`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 328 | `fontSize: 10.5,` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `10.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 329 | `fontWeight: "600",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"600"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 330 | `marginTop: 2` | Thuộc tính style `marginTop` điều chỉnh khoảng cách phía trên; giá trị hiện tại là `2`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 331 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 332 | `actionBtn: {` | Thuộc tính object `actionBtn` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 333 | `borderRadius: 16,` | Thuộc tính style `borderRadius` điều chỉnh độ bo góc; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 334 | `paddingHorizontal: 16,` | Thuộc tính style `paddingHorizontal` điều chỉnh đệm trái và phải; giá trị hiện tại là `16`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 335 | `paddingVertical: 12,` | Thuộc tính style `paddingVertical` điều chỉnh đệm trên và dưới; giá trị hiện tại là `12`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 336 | `alignItems: "center",` | Thuộc tính style `alignItems` điều chỉnh căn phần tử theo trục phụ; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 337 | `justifyContent: "center",` | Thuộc tính style `justifyContent` điều chỉnh phân phối phần tử theo trục chính; giá trị hiện tại là `"center"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 338 | `borderWidth: 1.5` | Thuộc tính style `borderWidth` điều chỉnh độ dày viền; giá trị hiện tại là `1.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 339 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 340 | `actionBtnText: {` | Thuộc tính object `actionBtnText` nhận giá trị `{`. Đây là cấu hình/dữ liệu được component hoặc hàm cha sử dụng; dấu phẩy kết thúc thuộc tính và cho phép khai báo thuộc tính kế tiếp. |
| 341 | `fontWeight: "800",` | Thuộc tính style `fontWeight` điều chỉnh độ đậm chữ; giá trị hiện tại là `"800"`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 342 | `fontSize: 12.5` | Thuộc tính style `fontSize` điều chỉnh cỡ chữ; giá trị hiện tại là `12.5`. React Native dùng thuộc tính này để bố trí hoặc trang trí phần tử giao diện. |
| 343 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 344 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 345 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 345 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.