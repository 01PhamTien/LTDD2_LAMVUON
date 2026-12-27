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
| 4 | `export const COLORS = {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 5 | `background: "#FFF9F0",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 6 | `backgroundAlt: "#F5FBF5",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 7 | `surface: "#FFFFFF",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 8 | `surfaceWarm: "#FFFDF9",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 9 | `green: "#2F855A",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 10 | `greenDark: "#1E5C3E",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 11 | `greenMid: "#62B686",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 12 | `greenSoft: "#E3F5EA",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 13 | `greenBorder: "#CBEAD6",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 14 | `text: "#2E241E",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 15 | `muted: "#87776C",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 16 | `border: "#F0E6D6",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 17 | `amber: "#C47A16",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 18 | `amberSoft: "#FFF3DC",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 19 | `amberBorder: "#F7DEB0",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 20 | `red: "#CF4343",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 21 | `redSoft: "#FFEAEA",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 22 | `redBorder: "#F8CACA",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 23 | `blue: "#2B7BB9",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 24 | `blueSoft: "#E6F3FC",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 25 | `blueBorder: "#C5E2F6",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 26 | `sakura: "#D95686",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 27 | `sakuraSoft: "#FFEBF2",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 28 | `sakuraBorder: "#F9CADA",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 29 | `graySoft: "#F3EEE7"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 30 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 31 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 32 | `export function cardShadow(color = "#6E5238", opacity = 0.08) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 33 | `return Platform.select({` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 34 | `ios: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 35 | `shadowColor: color,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 36 | `shadowOffset: { width: 0, height: 6 },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 37 | `shadowOpacity: opacity,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 38 | `shadowRadius: 12` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 39 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 40 | `android: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 41 | `elevation: 3` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 42 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 43 | `default: {}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 44 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 45 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 46 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 47 | `export function Card({ children, style }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 48 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 49 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 50 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 51 | `styles.card,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 52 | `cardShadow(),` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 53 | `style` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 54 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 55 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 56 | `{children}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 57 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 58 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 59 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 60 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 61 | `export function ScreenScroll({ children, refreshing, onRefresh }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 62 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 63 | `<ScrollView` | ScrollView tạo vùng nội dung có thể cuộn khi nội dung dài hơn màn hình. |
| 64 | `showsVerticalScrollIndicator={false}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 65 | `contentContainerStyle={styles.scrollContent}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 66 | `refreshControl={` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 67 | `<RefreshControl` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 68 | `refreshing={Boolean(refreshing)}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 69 | `onRefresh={onRefresh}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 70 | `tintColor={COLORS.green}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 71 | `colors={[COLORS.green]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 72 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 73 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 74 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 75 | `{children}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 90 | `{action ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 91 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 92 | `onPress={onAction}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 93 | `hitSlop={10}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 94 | `style={({ pressed }) => [styles.sectionActionBtn, pressed && { opacity: 0.7 }]}` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 95 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 96 | `<Text style={styles.sectionActionText}>{action} ›</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 97 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 98 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 99 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 100 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 101 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 102 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 103 | `export function Pill({ label, tone = "green", dot = false, style }) {` | Khai báo hàm/component được export để file khác import và sử dụng. |
| 104 | `const tones = {` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 105 | `green: { bg: COLORS.greenSoft, color: COLORS.green, border: COLORS.greenBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 106 | `amber: { bg: COLORS.amberSoft, color: COLORS.amber, border: COLORS.amberBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 107 | `red: { bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 108 | `blue: { bg: COLORS.blueSoft, color: COLORS.blue, border: COLORS.blueBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 109 | `sakura: { bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 110 | `gray: { bg: COLORS.graySoft, color: COLORS.muted, border: COLORS.border }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 111 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 112 | `const selected = tones[tone] \\|\\| tones.gray;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 113 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 114 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 115 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 116 | `styles.pill,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 117 | `{ backgroundColor: selected.bg, borderColor: selected.border },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 118 | `style` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 119 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 120 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 138 | `green: { accent: COLORS.green, bg: COLORS.greenSoft, border: COLORS.greenBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 139 | `amber: { accent: COLORS.amber, bg: COLORS.amberSoft, border: COLORS.amberBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 140 | `red: { accent: COLORS.red, bg: COLORS.redSoft, border: COLORS.redBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 141 | `blue: { accent: COLORS.blue, bg: COLORS.blueSoft, border: COLORS.blueBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 142 | `sakura: { accent: COLORS.sakura, bg: COLORS.sakuraSoft, border: COLORS.sakuraBorder }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 143 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 144 | `const chosen = palette[tone] \\|\\| palette.green;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 145 | `const isAlert = tone === "red";` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 146 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 147 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 148 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 149 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 150 | `styles.metricCard,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 151 | `cardShadow(chosen.accent, 0.08),` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 152 | `isAlert && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 153 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 154 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 168 | `{progress !== undefined ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 169 | `<View style={{ marginTop: 2 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 170 | `<ProgressBar value={progress} max={progressMax} color={chosen.accent} trackColor={chosen.bg} height={6} />` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 181 | `primary: { bg: COLORS.green, color: "#FFFFFF", border: COLORS.green },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 182 | `secondary: { bg: COLORS.greenSoft, color: COLORS.greenDark, border: COLORS.greenBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 183 | `sakura: { bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 184 | `danger: { bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 185 | `};` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 186 | `const chosen = variants[variant] \\|\\| variants.primary;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 187 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 188 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 189 | `onPress={onPress}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 190 | `disabled={disabled}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 191 | `style={({ pressed }) => [` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 192 | `styles.actionBtn,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 193 | `{` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 194 | `backgroundColor: disabled ? "#EAE4DA" : chosen.bg,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 195 | `borderColor: disabled ? "#DFD8CC" : chosen.border` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 196 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 197 | `pressed && !disabled && { transform: [{ scale: 0.98 }], opacity: 0.9 },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 198 | `style` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 199 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 200 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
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
| 224 | `card: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 225 | `backgroundColor: COLORS.surface,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 226 | `borderRadius: 24,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 227 | `padding: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 228 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 229 | `borderColor: COLORS.border` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 230 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 231 | `scrollContent: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 232 | `paddingHorizontal: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 233 | `paddingTop: 6,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 234 | `paddingBottom: 28,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 235 | `gap: 16` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 236 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 237 | `sectionHeader: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 238 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 239 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 240 | `justifyContent: "space-between",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 241 | `marginBottom: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 242 | `paddingHorizontal: 2` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 243 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 244 | `sectionTitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 245 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 246 | `fontSize: 17,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 247 | `fontWeight: "900",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 248 | `letterSpacing: -0.2` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 249 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 250 | `sectionSubtitle: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 251 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 252 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 253 | `marginTop: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 254 | `fontWeight: "600"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 255 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 256 | `sectionActionBtn: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 257 | `backgroundColor: COLORS.greenSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 258 | `paddingHorizontal: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 259 | `paddingVertical: 5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 260 | `borderRadius: 999,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 261 | `borderWidth: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 262 | `borderColor: COLORS.greenBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 263 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 264 | `sectionActionText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 265 | `color: COLORS.greenDark,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 266 | `fontSize: 11,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 267 | `fontWeight: "800"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 268 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 269 | `pill: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 270 | `alignSelf: "flex-start",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 271 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 272 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 273 | `gap: 5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 274 | `borderRadius: 999,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 275 | `paddingHorizontal: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 276 | `paddingVertical: 5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 277 | `borderWidth: 1` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 278 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 279 | `pillDot: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 280 | `width: 6,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 281 | `height: 6,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 282 | `borderRadius: 3` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 283 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 284 | `pillText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 285 | `fontSize: 10.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 286 | `fontWeight: "800"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 287 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 288 | `metricCard: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 289 | `width: "48.2%",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 290 | `backgroundColor: COLORS.surface,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 291 | `borderRadius: 22,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 292 | `padding: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 293 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 294 | `borderColor: COLORS.border,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 295 | `gap: 6` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 296 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 297 | `metricIconWrap: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 298 | `width: 38,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 299 | `height: 38,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 300 | `borderRadius: 14,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 301 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 302 | `justifyContent: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 303 | `borderWidth: 1` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 304 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 305 | `metricDot: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 306 | `width: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 307 | `height: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 308 | `borderRadius: 4` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 309 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 310 | `metricLabel: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 311 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 312 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 313 | `fontWeight: "700",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 314 | `marginTop: 2` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 315 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 316 | `metricValue: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 317 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 318 | `fontSize: 24,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 319 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 320 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 321 | `metricUnit: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 322 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 323 | `fontSize: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 324 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 325 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 326 | `metricNote: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 327 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 328 | `fontSize: 10.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 329 | `fontWeight: "600",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 330 | `marginTop: 2` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 331 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 332 | `actionBtn: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 333 | `borderRadius: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 334 | `paddingHorizontal: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 335 | `paddingVertical: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 336 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 337 | `justifyContent: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 338 | `borderWidth: 1.5` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 339 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 340 | `actionBtnText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 341 | `fontWeight: "800",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 342 | `fontSize: 12.5` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 343 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 344 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 345 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 345 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.