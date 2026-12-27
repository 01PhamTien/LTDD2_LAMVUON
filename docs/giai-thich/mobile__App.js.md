- File nguồn: `mobile/App.js`
- SHA nguồn: `45cfe87b2272c71267f033afd239d1a669676cb2`
- Số dòng nguồn: 362

# Hướng dẫn đọc từng dòng: mobile/App.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React, { useCallback, useEffect, useRef, useState } from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import {` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | `Alert,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 4 | `Animated,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 5 | `Platform,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 6 | `Pressable,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 7 | `SafeAreaView,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 8 | `StatusBar,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 9 | `StyleSheet,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 10 | `Text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 11 | `View` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 12 | `} from "react-native";` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 13 | `import { COLORS, cardShadow } from "./src/components/ui";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 14 | `import { useFarmData } from "./src/hooks/useFarmData";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 15 | `import { farmApi } from "./src/api/client";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 16 | `import {` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 17 | `listenForPushTokenChanges,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 18 | `registerForRemotePushNotifications,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 19 | `showLocalAlertNotification` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 20 | `} from "./src/services/notifications";` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 21 | `import DashboardScreen from "./src/screens/DashboardScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 22 | `import SensorsScreen from "./src/screens/SensorsScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 23 | `import DevicesScreen from "./src/screens/DevicesScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 24 | `import AlertsScreen from "./src/screens/AlertsScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 25 | `import SettingsScreen from "./src/screens/SettingsScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 26 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 27 | `const TABS = [` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 28 | `{ key: "dashboard", icon: "🏡", label: "Trang chủ" },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 29 | `{ key: "sensors", icon: "🌿", label: "Cảm biến" },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 30 | `{ key: "devices", icon: "🚿", label: "Thiết bị" },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 31 | `{ key: "alerts", icon: "🔔", label: "Cảnh báo" },` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 32 | `{ key: "settings", icon: "⚙️", label: "Cài đặt" }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 33 | `];` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 34 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 35 | `function getGreeting() {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 36 | `const hour = new Date().getHours();` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 37 | `if (hour < 11) return "Chào buổi sáng nhé ☀️";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 38 | `if (hour < 14) return "Buổi trưa mát mẻ 🌤️";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 39 | `if (hour < 18) return "Chào buổi chiều nha 🍃";` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 40 | `return "Buổi tối yên bình 🌙";` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 41 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 42 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 43 | `export default function App() {` | Khai báo component React và export mặc định để App hoặc navigator có thể hiển thị component này. |
| 44 | `const [activeTab, setActiveTab] = useState("dashboard");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 45 | `const [remotePushReady, setRemotePushReady] = useState(false);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 46 | `const [registeringPush, setRegisteringPush] = useState(false);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 47 | `const [pushRegistrationError, setPushRegistrationError] = useState("");` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 48 | `const data = useFarmData();` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 49 | `const seenAlertIds = useRef(new Set());` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 50 | `const hasSeededAlerts = useRef(false);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 51 | `const pushRegistrationInFlight = useRef(false);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 52 | `const pulse = useRef(new Animated.Value(1)).current;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 53 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 54 | `useEffect(() => {` | React Hook useEffect chạy tác vụ phụ sau render, ví dụ gọi API, đăng ký listener hoặc tạo timer. |
| 55 | `const loop = Animated.loop(` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 56 | `Animated.sequence([` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 57 | `Animated.timing(pulse, { toValue: 0.35, duration: 900, useNativeDriver: true }),` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 58 | `Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true })` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 59 | `])` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 60 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 61 | `loop.start();` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 62 | `return () => loop.stop();` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 63 | `}, [pulse]);` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 64 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 65 | `const registerPush = useCallback(async () => {` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 66 | `if (!data.connected \\|\\| pushRegistrationInFlight.current \\|\\| remotePushReady) return;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 67 | `pushRegistrationInFlight.current = true;` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 68 | `setRegisteringPush(true);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 69 | `setPushRegistrationError("");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 70 | `try {` | Mở khối try để chạy thao tác có thể lỗi, thường là gọi API hoặc xử lý thông báo. |
| 71 | `const result = await registerForRemotePushNotifications();` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 72 | `if (result.registered) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 73 | `setRemotePushReady(true);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 74 | `setPushRegistrationError("");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 75 | `console.log("[FCM] Native FCM token da duoc dang ky voi Backend.");` | Ghi log ra console để theo dõi hoạt động hoặc lỗi khi phát triển. |
| 76 | `} else {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 77 | `setPushRegistrationError(result.reason \\|\\| "Chua dang ky duoc FCM token.");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 78 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 79 | `} catch (error) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 80 | `setPushRegistrationError(error.message \\|\\| "Khong lay duoc FCM token.");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 81 | `console.warn("[FCM] Dang ky native token that bai:", error.message);` | Ghi log ra console để theo dõi hoạt động hoặc lỗi khi phát triển. |
| 82 | `} finally {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 83 | `pushRegistrationInFlight.current = false;` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 84 | `setRegisteringPush(false);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 85 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 86 | `}, [data.connected, remotePushReady]);` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 87 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 88 | `useEffect(() => {` | React Hook useEffect chạy tác vụ phụ sau render, ví dụ gọi API, đăng ký listener hoặc tạo timer. |
| 89 | `if (data.connected && !remotePushReady) registerPush();` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 90 | `}, [data.connected, remotePushReady, registerPush]);` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 91 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 92 | `useEffect(() => listenForPushTokenChanges(` | React Hook useEffect chạy tác vụ phụ sau render, ví dụ gọi API, đăng ký listener hoặc tạo timer. |
| 93 | `() => {` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 94 | `setRemotePushReady(true);` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 95 | `setPushRegistrationError("");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 96 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 97 | `(error) => {` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 98 | `setPushRegistrationError(error.message \\|\\| "Cap nhat FCM token that bai.");` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 99 | `console.warn("[FCM] Cap nhat token that bai:", error.message);` | Ghi log ra console để theo dõi hoạt động hoặc lỗi khi phát triển. |
| 100 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 101 | `), []);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 102 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 103 | `useEffect(() => {` | React Hook useEffect chạy tác vụ phụ sau render, ví dụ gọi API, đăng ký listener hoặc tạo timer. |
| 104 | `if (!data.connected) return;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 105 | `if (!hasSeededAlerts.current) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 106 | `data.alerts.forEach((item) => seenAlertIds.current.add(String(item._id \\|\\| item.id)));` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 107 | `hasSeededAlerts.current = true;` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 108 | `return;` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 109 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 110 | `data.alerts.forEach((item) => {` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 111 | `const id = String(item._id \\|\\| item.id);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 112 | `if (!seenAlertIds.current.has(id)) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 113 | `seenAlertIds.current.add(id);` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 114 | `if (item.status === "open" && !remotePushReady) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 115 | `showLocalAlertNotification(item).catch(() => {});` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 116 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 117 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 118 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 119 | `}, [data.alerts, data.connected, remotePushReady]);` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 120 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 121 | `async function testNotification() {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 122 | `try {` | Mở khối try để chạy thao tác có thể lỗi, thường là gọi API hoặc xử lý thông báo. |
| 123 | `const sent = await showLocalAlertNotification({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 124 | `title: "Smart Farm 🌱",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 125 | `message: "Thông báo cục bộ đang hoạt động trên ứng dụng."` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 126 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 127 | `if (!sent) Alert.alert("Chưa cấp quyền", "Hãy cấp quyền thông báo cho ứng dụng trong cài đặt điện thoại.");` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 128 | `} catch (error) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 129 | `Alert.alert("Không thể gửi thông báo", error.message);` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 130 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 131 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 132 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 133 | `async function testRemoteNotification() {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 134 | `try {` | Mở khối try để chạy thao tác có thể lỗi, thường là gọi API hoặc xử lý thông báo. |
| 135 | `const result = await farmApi.testPushNotification();` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 136 | `Alert.alert("Đã gửi Firebase Push", "Firebase chấp nhận " + result.sent + " thông báo.");` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 137 | `} catch (error) {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 138 | `Alert.alert("Không thể gửi Firebase Push", error.message);` | Hiển thị hộp thoại thông báo cho người dùng trên điện thoại. |
| 139 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 140 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 141 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 142 | `async function controlDevice(payload) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 143 | `await data.sendControl(payload);` | await chờ Promise hoàn tất trước khi chạy câu lệnh tiếp theo trong hàm async. |
| 144 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 145 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 146 | `async function acknowledgeAlert(alertId) {` | Khai báo hàm xử lý; tên hàm mô tả nhiệm vụ, tham số trong ngoặc nhận dữ liệu đầu vào. |
| 147 | `await data.acknowledge(alertId);` | await chờ Promise hoàn tất trước khi chạy câu lệnh tiếp theo trong hàm async. |
| 148 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 149 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 150 | `const device = data.overview?.devices?.[0] \\|\\| null;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 151 | `const openAlertsCount = data.alerts.filter((item) => item.status === "open").length;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 152 | `let screen = null;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 153 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 154 | `if (activeTab === "dashboard") {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 155 | `screen = (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 156 | `<DashboardScreen` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 157 | `{...data}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 158 | `onRefresh={() => data.refresh(true)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 159 | `onNavigate={setActiveTab}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 160 | `onControl={controlDevice}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 161 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 162 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 163 | `} else if (activeTab === "sensors") {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 164 | `screen = <SensorsScreen readings={data.readings} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} />;` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 165 | `} else if (activeTab === "devices") {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 166 | `screen = <DevicesScreen device={device} connected={data.connected} usingDemoData={data.usingDemoData} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} onControl={controlDevice} />;` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 167 | `} else if (activeTab === "alerts") {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 168 | `screen = <AlertsScreen alerts={data.alerts} connected={data.connected} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} onAcknowledge={acknowledgeAlert} />;` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 169 | `} else {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 170 | `screen = (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 171 | `<SettingsScreen` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 172 | `connected={data.connected}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 173 | `usingDemoData={data.usingDemoData}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 174 | `error={data.error}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 175 | `refreshing={data.refreshing}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 176 | `remotePushReady={remotePushReady}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 177 | `registeringPush={registeringPush}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 178 | `pushRegistrationError={pushRegistrationError}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 179 | `onRefresh={() => data.refresh(true)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 180 | `onTestNotification={testNotification}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 181 | `onTestRemoteNotification={testRemoteNotification}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 182 | `onRegisterPush={registerPush}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 183 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 184 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 185 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 186 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 187 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 188 | `<SafeAreaView style={styles.safeArea}>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 189 | `<StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 190 | `<View style={styles.header}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 191 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 192 | `<Text style={styles.eyebrow}>{getGreeting()}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 193 | `<Text style={styles.title}>Khu Vườn Nhỏ</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 194 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 195 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 196 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 197 | `styles.connection,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 198 | `data.connected` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 199 | `? { backgroundColor: COLORS.greenSoft, borderColor: COLORS.greenBorder }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 200 | `: { backgroundColor: COLORS.amberSoft, borderColor: COLORS.amberBorder }` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 201 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 202 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 203 | `<Animated.View` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 204 | `style={[` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 205 | `styles.dot,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 206 | `{` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 207 | `backgroundColor: data.connected ? "#2FA364" : "#D98A22",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 208 | `opacity: data.connected ? pulse : 1` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 209 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 210 | `]}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 211 | `/>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 212 | `<Text style={[styles.connectionText, { color: data.connected ? COLORS.greenDark : COLORS.amber }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 213 | `{data.connected ? "LIVE" : "DEMO"}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 214 | `</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 215 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 216 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 217 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 218 | `<View style={styles.content}>{screen}</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 219 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 220 | `<View style={styles.bottomWrap}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 221 | `<View style={[styles.bottomNav, cardShadow("#5A422D", 0.12)]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 222 | `{TABS.map((tab) => {` | Array.map duyệt mảng và tạo phần tử mới cho mỗi item; trong JSX thường dùng để hiển thị danh sách. |
| 223 | `const selected = activeTab === tab.key;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 224 | `const showBadge = tab.key === "alerts" && openAlertsCount > 0;` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 225 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 226 | `<Pressable` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 227 | `key={tab.key}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 228 | `onPress={() => setActiveTab(tab.key)}` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 229 | `style={styles.tabButton}` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 230 | `>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 231 | `<View style={[styles.tabIconWrap, selected && styles.tabIconWrapActive]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 232 | `<Text style={styles.tabIcon}>{tab.icon}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 233 | `{showBadge ? (` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 234 | `<View style={styles.badge}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 235 | `<Text style={styles.badgeText}>{openAlertsCount > 9 ? "9+" : openAlertsCount}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 236 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 237 | `) : null}` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 238 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 239 | `<Text style={[styles.tabLabel, selected && styles.tabLabelActive]}>{tab.label}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 240 | `</Pressable>` | Pressable tạo vùng có thể nhấn; onPress quyết định hành động khi người dùng chạm. |
| 241 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 242 | `})}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 243 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 244 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 245 | `</SafeAreaView>` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 246 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 247 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 248 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 249 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 250 | `safeArea: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 251 | `flex: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 252 | `backgroundColor: COLORS.background,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 253 | `paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight \\|\\| 0) : 0` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 254 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 255 | `header: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 256 | `paddingHorizontal: 18,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 257 | `paddingTop: 10,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 258 | `paddingBottom: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 259 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 260 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 261 | `justifyContent: "space-between"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 262 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 263 | `eyebrow: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 264 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 265 | `fontSize: 11.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 266 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 267 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 268 | `title: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 269 | `color: COLORS.text,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 270 | `fontSize: 22,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 271 | `fontWeight: "900",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 272 | `marginTop: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 273 | `letterSpacing: -0.3` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 274 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 275 | `connection: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 276 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 277 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 278 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 279 | `borderRadius: 999,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 280 | `paddingHorizontal: 11,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 281 | `paddingVertical: 7,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 282 | `gap: 6` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 283 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 284 | `dot: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 285 | `width: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 286 | `height: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 287 | `borderRadius: 4` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 288 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 289 | `connectionText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 290 | `fontSize: 10.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 291 | `fontWeight: "900",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 292 | `letterSpacing: 0.4` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 293 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 294 | `content: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 295 | `flex: 1` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 296 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 297 | `bottomWrap: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 298 | `paddingHorizontal: 12,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 299 | `paddingTop: 4,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 300 | `paddingBottom: Platform.OS === "ios" ? 8 : 10,` | Gọi API React Native để định dạng giao diện hoặc xử lý khác biệt giữa Android và iOS. |
| 301 | `backgroundColor: COLORS.background` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 302 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 303 | `bottomNav: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 304 | `flexDirection: "row",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 305 | `backgroundColor: "#FFFFFF",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 306 | `borderRadius: 26,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 307 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 308 | `borderColor: COLORS.border,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 309 | `paddingVertical: 7,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 310 | `paddingHorizontal: 6` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 311 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 312 | `tabButton: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 313 | `flex: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 314 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 315 | `justifyContent: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 316 | `gap: 3` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 317 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 318 | `tabIconWrap: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 319 | `width: 44,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 320 | `height: 30,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 321 | `borderRadius: 999,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 322 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 323 | `justifyContent: "center"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 324 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 325 | `tabIconWrapActive: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 326 | `backgroundColor: COLORS.greenSoft,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 327 | `borderWidth: 1,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 328 | `borderColor: COLORS.greenBorder` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 329 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 330 | `tabIcon: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 331 | `fontSize: 17` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 332 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 333 | `tabLabel: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 334 | `color: COLORS.muted,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 335 | `fontSize: 9.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 336 | `fontWeight: "700"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 337 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 338 | `tabLabelActive: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 339 | `color: COLORS.greenDark,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 340 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 341 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 342 | `badge: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 343 | `position: "absolute",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 344 | `top: -3,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 345 | `right: 2,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 346 | `minWidth: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 347 | `height: 16,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 348 | `borderRadius: 8,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 349 | `paddingHorizontal: 3,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 350 | `backgroundColor: COLORS.red,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 351 | `borderWidth: 1.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 352 | `borderColor: "#FFFFFF",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 353 | `alignItems: "center",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 354 | `justifyContent: "center"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 355 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 356 | `badgeText: {` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 357 | `color: "#FFFFFF",` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 358 | `fontSize: 8.5,` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 359 | `fontWeight: "900"` | Dòng này là một phần của component React Native; nội dung/cú pháp được hiểu cùng các dòng liền kề, quyết định dữ liệu, giao diện hoặc hành vi tương tác. |
| 360 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 361 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 362 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 362 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.