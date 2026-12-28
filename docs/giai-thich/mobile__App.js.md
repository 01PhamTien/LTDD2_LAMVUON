- File nguồn: `mobile/App.js`
- SHA nguồn: `45cfe87b2272c71267f033afd239d1a669676cb2`
- Số dòng nguồn: 362

# Hướng dẫn đọc từng dòng: mobile/App.js

Tài liệu đi theo đúng thứ tự file nguồn. Các thuật ngữ quan trọng: component là khối giao diện có thể tái sử dụng; props là dữ liệu cha truyền xuống; state là dữ liệu component ghi nhớ; hook là hàm React cho phép component dùng state/tác vụ phụ; JSX là cú pháp viết giao diện giống HTML bên trong JavaScript.

| Dòng | Code gốc | Giải thích |
|---:|---|---|
| 1 | `import React, { useCallback, useEffect, useRef, useState } from "react";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 2 | `import {` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 3 | `Alert,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `import {`; ngữ cảnh liền sau: `Animated,`. |
| 4 | `Animated,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Alert,`; ngữ cảnh liền sau: `Platform,`. |
| 5 | `Platform,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Animated,`; ngữ cảnh liền sau: `Pressable,`. |
| 6 | `Pressable,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Platform,`; ngữ cảnh liền sau: `SafeAreaView,`. |
| 7 | `SafeAreaView,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Pressable,`; ngữ cảnh liền sau: `StatusBar,`. |
| 8 | `StatusBar,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `SafeAreaView,`; ngữ cảnh liền sau: `StyleSheet,`. |
| 9 | `StyleSheet,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `StatusBar,`; ngữ cảnh liền sau: `Text,`. |
| 10 | `Text,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `StyleSheet,`; ngữ cảnh liền sau: `View`. |
| 11 | `View` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Text,`; ngữ cảnh liền sau: `} from "react-native";`. |
| 12 | `} from "react-native";` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 13 | `import { COLORS, cardShadow } from "./src/components/ui";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 14 | `import { useFarmData } from "./src/hooks/useFarmData";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 15 | `import { farmApi } from "./src/api/client";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 16 | `import {` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 17 | `listenForPushTokenChanges,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `import {`; ngữ cảnh liền sau: `registerForRemotePushNotifications,`. |
| 18 | `registerForRemotePushNotifications,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `listenForPushTokenChanges,`; ngữ cảnh liền sau: `showLocalAlertNotification`. |
| 19 | `showLocalAlertNotification` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `registerForRemotePushNotifications,`; ngữ cảnh liền sau: `} from "./src/services/notifications";`. |
| 20 | `} from "./src/services/notifications";` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 21 | `import DashboardScreen from "./src/screens/DashboardScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 22 | `import SensorsScreen from "./src/screens/SensorsScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 23 | `import DevicesScreen from "./src/screens/DevicesScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 24 | `import AlertsScreen from "./src/screens/AlertsScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 25 | `import SettingsScreen from "./src/screens/SettingsScreen";` | Nạp thư viện, component, hook hoặc dữ liệu từ module khác để file này sử dụng. |
| 26 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 27 | `const TABS = [` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 28 | `{ key: "dashboard", icon: "🏡", label: "Trang chủ" },` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `const TABS = [`; ngữ cảnh liền sau: `{ key: "sensors", icon: "🌿", label: "Cảm biến" },`. |
| 29 | `{ key: "sensors", icon: "🌿", label: "Cảm biến" },` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `{ key: "dashboard", icon: "🏡", label: "Trang chủ" },`; ngữ cảnh liền sau: `{ key: "devices", icon: "🚿", label: "Thiết bị" },`. |
| 30 | `{ key: "devices", icon: "🚿", label: "Thiết bị" },` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `{ key: "sensors", icon: "🌿", label: "Cảm biến" },`; ngữ cảnh liền sau: `{ key: "alerts", icon: "🔔", label: "Cảnh báo" },`. |
| 31 | `{ key: "alerts", icon: "🔔", label: "Cảnh báo" },` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `{ key: "devices", icon: "🚿", label: "Thiết bị" },`; ngữ cảnh liền sau: `{ key: "settings", icon: "⚙️", label: "Cài đặt" }`. |
| 32 | `{ key: "settings", icon: "⚙️", label: "Cài đặt" }` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `{ key: "alerts", icon: "🔔", label: "Cảnh báo" },`; ngữ cảnh liền sau: `];`. |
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
| 56 | `Animated.sequence([` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `const loop = Animated.loop(`; ngữ cảnh liền sau: `Animated.timing(pulse, { toValue: 0.35, duration: 900, useNativeDriver: true }),`. |
| 57 | `Animated.timing(pulse, { toValue: 0.35, duration: 900, useNativeDriver: true }),` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Animated.sequence([`; ngữ cảnh liền sau: `Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true })`. |
| 58 | `Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true })` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Animated.timing(pulse, { toValue: 0.35, duration: 900, useNativeDriver: true }),`; ngữ cảnh liền sau: `])`. |
| 59 | `])` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true })`; ngữ cảnh liền sau: `);`. |
| 60 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 61 | `loop.start();` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `);`; ngữ cảnh liền sau: `return () => loop.stop();`. |
| 62 | `return () => loop.stop();` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 63 | `}, [pulse]);` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 64 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 65 | `const registerPush = useCallback(async () => {` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 66 | `if (!data.connected \\|\\| pushRegistrationInFlight.current \\|\\| remotePushReady) return;` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 67 | `pushRegistrationInFlight.current = true;` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `if (!data.connected \|\| pushRegistrationInFlight.current \|\| remotePushReady) return;`; ngữ cảnh liền sau: `setRegisteringPush(true);`. |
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
| 83 | `pushRegistrationInFlight.current = false;` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `} finally {`; ngữ cảnh liền sau: `setRegisteringPush(false);`. |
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
| 107 | `hasSeededAlerts.current = true;` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `data.alerts.forEach((item) => seenAlertIds.current.add(String(item._id \|\| item.id)));`; ngữ cảnh liền sau: `return;`. |
| 108 | `return;` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 109 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 110 | `data.alerts.forEach((item) => {` | Arrow function: hàm ngắn thường được truyền làm callback cho sự kiện hoặc phương thức mảng. |
| 111 | `const id = String(item._id \\|\\| item.id);` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 112 | `if (!seenAlertIds.current.has(id)) {` | Câu lệnh điều kiện: khối bên trong chỉ chạy khi biểu thức điều kiện đúng. |
| 113 | `seenAlertIds.current.add(id);` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `if (!seenAlertIds.current.has(id)) {`; ngữ cảnh liền sau: `if (item.status === "open" && !remotePushReady) {`. |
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
| 124 | `title: "Smart Farm 🌱",` | Thuộc tính object `title` thiết lập giá trị cấu hình với giá trị `"Smart Farm 🌱"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 125 | `message: "Thông báo cục bộ đang hoạt động trên ứng dụng."` | Thuộc tính object `message` thiết lập giá trị cấu hình với giá trị `"Thông báo cục bộ đang hoạt động trên ứng dụng."`. Dấu phẩy kết thúc thuộc tính này trong object. |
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
| 155 | `screen = (` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `if (activeTab === "dashboard") {`; ngữ cảnh liền sau: `<DashboardScreen`. |
| 156 | `<DashboardScreen` | Mở component JSX `DashboardScreen`. Các dòng tiếp theo truyền props; thẻ này sẽ đóng bằng /> hoặc thẻ đóng riêng. |
| 157 | `{...data}` | Spread syntax sao chép/trải thuộc tính hoặc phần tử từ object/array vào cấu trúc mới. |
| 158 | `onRefresh={() => data.refresh(true)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 159 | `onNavigate={setActiveTab}` | Prop `onNavigate` là giá trị/biểu thức được truyền vào component. Biểu thức `setActiveTab` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 160 | `onControl={controlDevice}` | Prop `onControl` là giá trị/biểu thức được truyền vào component. Biểu thức `controlDevice` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 161 | `/>` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `onControl={controlDevice}`; ngữ cảnh liền sau: `);`. |
| 162 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 163 | `} else if (activeTab === "sensors") {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 164 | `screen = <SensorsScreen readings={data.readings} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} />;` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 165 | `} else if (activeTab === "devices") {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 166 | `screen = <DevicesScreen device={device} connected={data.connected} usingDemoData={data.usingDemoData} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} onControl={controlDevice} />;` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 167 | `} else if (activeTab === "alerts") {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 168 | `screen = <AlertsScreen alerts={data.alerts} connected={data.connected} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} onAcknowledge={acknowledgeAlert} />;` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 169 | `} else {` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 170 | `screen = (` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `} else {`; ngữ cảnh liền sau: `<SettingsScreen`. |
| 171 | `<SettingsScreen` | Mở component JSX `SettingsScreen`. Các dòng tiếp theo truyền props; thẻ này sẽ đóng bằng /> hoặc thẻ đóng riêng. |
| 172 | `connected={data.connected}` | Prop `connected` là giá trị/biểu thức được truyền vào component. Biểu thức `data.connected` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 173 | `usingDemoData={data.usingDemoData}` | Prop `usingDemoData` là giá trị/biểu thức được truyền vào component. Biểu thức `data.usingDemoData` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 174 | `error={data.error}` | Prop `error` là giá trị/biểu thức được truyền vào component. Biểu thức `data.error` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 175 | `refreshing={data.refreshing}` | Prop `refreshing` là trạng thái đang tải lại. Biểu thức `data.refreshing` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 176 | `remotePushReady={remotePushReady}` | Prop `remotePushReady` là giá trị/biểu thức được truyền vào component. Biểu thức `remotePushReady` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 177 | `registeringPush={registeringPush}` | Prop `registeringPush` là giá trị/biểu thức được truyền vào component. Biểu thức `registeringPush` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 178 | `pushRegistrationError={pushRegistrationError}` | Prop `pushRegistrationError` là giá trị/biểu thức được truyền vào component. Biểu thức `pushRegistrationError` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 179 | `onRefresh={() => data.refresh(true)}` | Gắn callback xử lý thao tác người dùng như nhấn nút, đổi công tắc hoặc kéo làm mới. |
| 180 | `onTestNotification={testNotification}` | Prop `onTestNotification` là giá trị/biểu thức được truyền vào component. Biểu thức `testNotification` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 181 | `onTestRemoteNotification={testRemoteNotification}` | Prop `onTestRemoteNotification` là giá trị/biểu thức được truyền vào component. Biểu thức `testRemoteNotification` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 182 | `onRegisterPush={registerPush}` | Prop `onRegisterPush` là giá trị/biểu thức được truyền vào component. Biểu thức `registerPush` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 183 | `/>` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `onRegisterPush={registerPush}`; ngữ cảnh liền sau: `);`. |
| 184 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 185 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 186 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 187 | `return (` | Trả kết quả khỏi hàm hoặc trả JSX để React hiển thị giao diện. |
| 188 | `<SafeAreaView style={styles.safeArea}>` | Bắt đầu hoặc tiếp tục JSX, tức cú pháp mô tả các component và phần tử giao diện React Native. |
| 189 | `<StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />` | Bắt đầu hoặc tiếp tục JSX, tức cú pháp mô tả các component và phần tử giao diện React Native. |
| 190 | `<View style={styles.header}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 191 | `<View style={{ flex: 1 }}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 192 | `<Text style={styles.eyebrow}>{getGreeting()}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 193 | `<Text style={styles.title}>Khu Vườn Nhỏ</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 194 | `</View>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 195 | `<View` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 196 | `style={[` | Prop `style` là style định dạng bố cục/ngoại hình. Biểu thức `` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 197 | `styles.connection,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `style={[`; ngữ cảnh liền sau: `data.connected`. |
| 198 | `data.connected` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `styles.connection,`; ngữ cảnh liền sau: `? { backgroundColor: COLORS.greenSoft, borderColor: COLORS.greenBorder }`. |
| 199 | `? { backgroundColor: COLORS.greenSoft, borderColor: COLORS.greenBorder }` | Dùng toán tử ba ngôi để chọn một trong hai giá trị/giao diện. Điều kiện trước ? đúng thì lấy nhánh giữa; sai thì lấy nhánh sau :. |
| 200 | `: { backgroundColor: COLORS.amberSoft, borderColor: COLORS.amberBorder }` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `? { backgroundColor: COLORS.greenSoft, borderColor: COLORS.greenBorder }`; ngữ cảnh liền sau: `]}`. |
| 201 | `]}` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `: { backgroundColor: COLORS.amberSoft, borderColor: COLORS.amberBorder }`; ngữ cảnh liền sau: `>`. |
| 202 | `>` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `]}`; ngữ cảnh liền sau: `<Animated.View`. |
| 203 | `<Animated.View` | Bắt đầu hoặc tiếp tục JSX, tức cú pháp mô tả các component và phần tử giao diện React Native. |
| 204 | `style={[` | Prop `style` là style định dạng bố cục/ngoại hình. Biểu thức `` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 205 | `styles.dot,` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `style={[`; ngữ cảnh liền sau: `{`. |
| 206 | `{` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `styles.dot,`; ngữ cảnh liền sau: `backgroundColor: data.connected ? "#2FA364" : "#D98A22",`. |
| 207 | `backgroundColor: data.connected ? "#2FA364" : "#D98A22",` | Thuộc tính object `backgroundColor` thiết lập màu nền với giá trị `data.connected ? "#2FA364" : "#D98A22"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 208 | `opacity: data.connected ? pulse : 1` | Thuộc tính object `opacity` thiết lập giá trị cấu hình với giá trị `data.connected ? pulse : 1`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 209 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 210 | `]}` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `}`; ngữ cảnh liền sau: `/>`. |
| 211 | `/>` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `]}`; ngữ cảnh liền sau: `<Text style={[styles.connectionText, { color: data.connected ? COLORS.greenDark : COLORS.amber }]}>`. |
| 212 | `<Text style={[styles.connectionText, { color: data.connected ? COLORS.greenDark : COLORS.amber }]}>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 213 | `{data.connected ? "LIVE" : "DEMO"}` | Dùng toán tử ba ngôi để chọn một trong hai giá trị/giao diện. Điều kiện trước ? đúng thì lấy nhánh giữa; sai thì lấy nhánh sau :. |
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
| 227 | `key={tab.key}` | Prop `key` là khóa nhận diện phần tử trong danh sách. Biểu thức `tab.key` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 228 | `onPress={() => setActiveTab(tab.key)}` | Gọi hàm cập nhật state; React sẽ cập nhật dữ liệu và render lại phần giao diện liên quan. |
| 229 | `style={styles.tabButton}` | Prop `style` là style định dạng bố cục/ngoại hình. Biểu thức `styles.tabButton` được JavaScript tính khi React render; khi dữ liệu liên quan đổi, component nhận prop mới. |
| 230 | `>` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `style={styles.tabButton}`; ngữ cảnh liền sau: `<View style={[styles.tabIconWrap, selected && styles.tabIconWrapActive]}>`. |
| 231 | `<View style={[styles.tabIconWrap, selected && styles.tabIconWrapActive]}>` | View là khối bố cục trong React Native, tương tự container để nhóm các phần tử giao diện. |
| 232 | `<Text style={styles.tabIcon}>{tab.icon}</Text>` | Text hiển thị chữ trên màn hình; nội dung nằm giữa thẻ mở và thẻ đóng. |
| 233 | `{showBadge ? (` | Dòng này nằm trong phần điều phối giao diện App. Ngữ cảnh liền trước: `<Text style={styles.tabIcon}>{tab.icon}</Text>`; ngữ cảnh liền sau: `<View style={styles.badge}>`. |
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
| 245 | `</SafeAreaView>` | Đóng thẻ JSX </SafeAreaView>; kết thúc component con đã mở trước đó. |
| 246 | `);` | Dấu đóng lời gọi hàm, mảng, object hoặc biểu thức JSX; hoàn tất cấu trúc đang mở. |
| 247 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 248 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |
| 249 | `const styles = StyleSheet.create({` | Khai báo biến. const không cho gán lại; let cho phép thay đổi. Phần bên phải dấu = là giá trị khởi tạo. |
| 250 | `safeArea: {` | Thuộc tính object `safeArea` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 251 | `flex: 1,` | Thuộc tính object `flex` thiết lập giá trị cấu hình với giá trị `1`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 252 | `backgroundColor: COLORS.background,` | Thuộc tính object `backgroundColor` thiết lập màu nền với giá trị `COLORS.background`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 253 | `paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight \\|\\| 0) : 0` | Toán tử bảo vệ truy cập hoặc chọn giá trị dự phòng: optional chaining tránh lỗi khi dữ liệu chưa có; || chọn vế phải khi vế trái falsy. |
| 254 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 255 | `header: {` | Thuộc tính object `header` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 256 | `paddingHorizontal: 18,` | Thuộc tính object `paddingHorizontal` thiết lập giá trị cấu hình với giá trị `18`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 257 | `paddingTop: 10,` | Thuộc tính object `paddingTop` thiết lập giá trị cấu hình với giá trị `10`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 258 | `paddingBottom: 12,` | Thuộc tính object `paddingBottom` thiết lập giá trị cấu hình với giá trị `12`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 259 | `flexDirection: "row",` | Thuộc tính object `flexDirection` thiết lập hướng sắp xếp con với giá trị `"row"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 260 | `alignItems: "center",` | Thuộc tính object `alignItems` thiết lập căn con theo trục phụ với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 261 | `justifyContent: "space-between"` | Thuộc tính object `justifyContent` thiết lập phân phối con theo trục chính với giá trị `"space-between"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 262 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 263 | `eyebrow: {` | Thuộc tính object `eyebrow` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 264 | `color: COLORS.muted,` | Thuộc tính object `color` thiết lập màu chữ với giá trị `COLORS.muted`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 265 | `fontSize: 11.5,` | Thuộc tính object `fontSize` thiết lập cỡ chữ với giá trị `11.5`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 266 | `fontWeight: "700"` | Thuộc tính object `fontWeight` thiết lập độ đậm chữ với giá trị `"700"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 267 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 268 | `title: {` | Thuộc tính object `title` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 269 | `color: COLORS.text,` | Thuộc tính object `color` thiết lập màu chữ với giá trị `COLORS.text`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 270 | `fontSize: 22,` | Thuộc tính object `fontSize` thiết lập cỡ chữ với giá trị `22`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 271 | `fontWeight: "900",` | Thuộc tính object `fontWeight` thiết lập độ đậm chữ với giá trị `"900"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 272 | `marginTop: 2,` | Thuộc tính object `marginTop` thiết lập giá trị cấu hình với giá trị `2`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 273 | `letterSpacing: -0.3` | Thuộc tính object `letterSpacing` thiết lập giá trị cấu hình với giá trị `-0.3`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 274 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 275 | `connection: {` | Thuộc tính object `connection` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 276 | `flexDirection: "row",` | Thuộc tính object `flexDirection` thiết lập hướng sắp xếp con với giá trị `"row"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 277 | `alignItems: "center",` | Thuộc tính object `alignItems` thiết lập căn con theo trục phụ với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 278 | `borderWidth: 1.5,` | Thuộc tính object `borderWidth` thiết lập giá trị cấu hình với giá trị `1.5`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 279 | `borderRadius: 999,` | Thuộc tính object `borderRadius` thiết lập độ bo góc với giá trị `999`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 280 | `paddingHorizontal: 11,` | Thuộc tính object `paddingHorizontal` thiết lập giá trị cấu hình với giá trị `11`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 281 | `paddingVertical: 7,` | Thuộc tính object `paddingVertical` thiết lập giá trị cấu hình với giá trị `7`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 282 | `gap: 6` | Thuộc tính object `gap` thiết lập giá trị cấu hình với giá trị `6`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 283 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 284 | `dot: {` | Thuộc tính object `dot` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 285 | `width: 8,` | Thuộc tính object `width` thiết lập chiều rộng với giá trị `8`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 286 | `height: 8,` | Thuộc tính object `height` thiết lập chiều cao với giá trị `8`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 287 | `borderRadius: 4` | Thuộc tính object `borderRadius` thiết lập độ bo góc với giá trị `4`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 288 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 289 | `connectionText: {` | Thuộc tính object `connectionText` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 290 | `fontSize: 10.5,` | Thuộc tính object `fontSize` thiết lập cỡ chữ với giá trị `10.5`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 291 | `fontWeight: "900",` | Thuộc tính object `fontWeight` thiết lập độ đậm chữ với giá trị `"900"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 292 | `letterSpacing: 0.4` | Thuộc tính object `letterSpacing` thiết lập giá trị cấu hình với giá trị `0.4`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 293 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 294 | `content: {` | Thuộc tính object `content` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 295 | `flex: 1` | Thuộc tính object `flex` thiết lập giá trị cấu hình với giá trị `1`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 296 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 297 | `bottomWrap: {` | Thuộc tính object `bottomWrap` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 298 | `paddingHorizontal: 12,` | Thuộc tính object `paddingHorizontal` thiết lập giá trị cấu hình với giá trị `12`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 299 | `paddingTop: 4,` | Thuộc tính object `paddingTop` thiết lập giá trị cấu hình với giá trị `4`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 300 | `paddingBottom: Platform.OS === "ios" ? 8 : 10,` | Gọi API React Native để định dạng giao diện hoặc xử lý khác biệt giữa Android và iOS. |
| 301 | `backgroundColor: COLORS.background` | Thuộc tính object `backgroundColor` thiết lập màu nền với giá trị `COLORS.background`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 302 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 303 | `bottomNav: {` | Thuộc tính object `bottomNav` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 304 | `flexDirection: "row",` | Thuộc tính object `flexDirection` thiết lập hướng sắp xếp con với giá trị `"row"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 305 | `backgroundColor: "#FFFFFF",` | Thuộc tính object `backgroundColor` thiết lập màu nền với giá trị `"#FFFFFF"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 306 | `borderRadius: 26,` | Thuộc tính object `borderRadius` thiết lập độ bo góc với giá trị `26`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 307 | `borderWidth: 1.5,` | Thuộc tính object `borderWidth` thiết lập giá trị cấu hình với giá trị `1.5`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 308 | `borderColor: COLORS.border,` | Thuộc tính object `borderColor` thiết lập giá trị cấu hình với giá trị `COLORS.border`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 309 | `paddingVertical: 7,` | Thuộc tính object `paddingVertical` thiết lập giá trị cấu hình với giá trị `7`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 310 | `paddingHorizontal: 6` | Thuộc tính object `paddingHorizontal` thiết lập giá trị cấu hình với giá trị `6`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 311 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 312 | `tabButton: {` | Thuộc tính object `tabButton` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 313 | `flex: 1,` | Thuộc tính object `flex` thiết lập giá trị cấu hình với giá trị `1`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 314 | `alignItems: "center",` | Thuộc tính object `alignItems` thiết lập căn con theo trục phụ với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 315 | `justifyContent: "center",` | Thuộc tính object `justifyContent` thiết lập phân phối con theo trục chính với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 316 | `gap: 3` | Thuộc tính object `gap` thiết lập giá trị cấu hình với giá trị `3`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 317 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 318 | `tabIconWrap: {` | Thuộc tính object `tabIconWrap` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 319 | `width: 44,` | Thuộc tính object `width` thiết lập chiều rộng với giá trị `44`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 320 | `height: 30,` | Thuộc tính object `height` thiết lập chiều cao với giá trị `30`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 321 | `borderRadius: 999,` | Thuộc tính object `borderRadius` thiết lập độ bo góc với giá trị `999`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 322 | `alignItems: "center",` | Thuộc tính object `alignItems` thiết lập căn con theo trục phụ với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 323 | `justifyContent: "center"` | Thuộc tính object `justifyContent` thiết lập phân phối con theo trục chính với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 324 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 325 | `tabIconWrapActive: {` | Thuộc tính object `tabIconWrapActive` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 326 | `backgroundColor: COLORS.greenSoft,` | Thuộc tính object `backgroundColor` thiết lập màu nền với giá trị `COLORS.greenSoft`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 327 | `borderWidth: 1,` | Thuộc tính object `borderWidth` thiết lập giá trị cấu hình với giá trị `1`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 328 | `borderColor: COLORS.greenBorder` | Thuộc tính object `borderColor` thiết lập giá trị cấu hình với giá trị `COLORS.greenBorder`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 329 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 330 | `tabIcon: {` | Thuộc tính object `tabIcon` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 331 | `fontSize: 17` | Thuộc tính object `fontSize` thiết lập cỡ chữ với giá trị `17`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 332 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 333 | `tabLabel: {` | Thuộc tính object `tabLabel` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 334 | `color: COLORS.muted,` | Thuộc tính object `color` thiết lập màu chữ với giá trị `COLORS.muted`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 335 | `fontSize: 9.5,` | Thuộc tính object `fontSize` thiết lập cỡ chữ với giá trị `9.5`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 336 | `fontWeight: "700"` | Thuộc tính object `fontWeight` thiết lập độ đậm chữ với giá trị `"700"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 337 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 338 | `tabLabelActive: {` | Thuộc tính object `tabLabelActive` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 339 | `color: COLORS.greenDark,` | Thuộc tính object `color` thiết lập màu chữ với giá trị `COLORS.greenDark`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 340 | `fontWeight: "900"` | Thuộc tính object `fontWeight` thiết lập độ đậm chữ với giá trị `"900"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 341 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 342 | `badge: {` | Thuộc tính object `badge` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 343 | `position: "absolute",` | Thuộc tính object `position` thiết lập giá trị cấu hình với giá trị `"absolute"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 344 | `top: -3,` | Thuộc tính object `top` thiết lập giá trị cấu hình với giá trị `-3`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 345 | `right: 2,` | Thuộc tính object `right` thiết lập giá trị cấu hình với giá trị `2`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 346 | `minWidth: 16,` | Thuộc tính object `minWidth` thiết lập giá trị cấu hình với giá trị `16`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 347 | `height: 16,` | Thuộc tính object `height` thiết lập chiều cao với giá trị `16`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 348 | `borderRadius: 8,` | Thuộc tính object `borderRadius` thiết lập độ bo góc với giá trị `8`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 349 | `paddingHorizontal: 3,` | Thuộc tính object `paddingHorizontal` thiết lập giá trị cấu hình với giá trị `3`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 350 | `backgroundColor: COLORS.red,` | Thuộc tính object `backgroundColor` thiết lập màu nền với giá trị `COLORS.red`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 351 | `borderWidth: 1.5,` | Thuộc tính object `borderWidth` thiết lập giá trị cấu hình với giá trị `1.5`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 352 | `borderColor: "#FFFFFF",` | Thuộc tính object `borderColor` thiết lập giá trị cấu hình với giá trị `"#FFFFFF"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 353 | `alignItems: "center",` | Thuộc tính object `alignItems` thiết lập căn con theo trục phụ với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 354 | `justifyContent: "center"` | Thuộc tính object `justifyContent` thiết lập phân phối con theo trục chính với giá trị `"center"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 355 | `},` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 356 | `badgeText: {` | Thuộc tính object `badgeText` thiết lập giá trị cấu hình với giá trị `{`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 357 | `color: "#FFFFFF",` | Thuộc tính object `color` thiết lập màu chữ với giá trị `"#FFFFFF"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 358 | `fontSize: 8.5,` | Thuộc tính object `fontSize` thiết lập cỡ chữ với giá trị `8.5`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 359 | `fontWeight: "900"` | Thuộc tính object `fontWeight` thiết lập độ đậm chữ với giá trị `"900"`. Dấu phẩy kết thúc thuộc tính này trong object. |
| 360 | `}` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 361 | `});` | Dấu đóng khối/object/component; kết thúc phạm vi cú pháp bắt đầu ở các dòng phía trên. |
| 362 | *(dòng trống)* | Dòng trống để tách các phần; không chạy lệnh. |

**Đã tạo mục giải thích cho 362 dòng vật lý.** Với dòng JSX phức tạp, hãy đọc thêm props và component con ở các file tương ứng; bảng giải thích dòng này là hướng dẫn đọc cú pháp theo ngữ cảnh.