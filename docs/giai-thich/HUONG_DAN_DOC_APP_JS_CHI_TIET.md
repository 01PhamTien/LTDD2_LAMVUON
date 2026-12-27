# Đọc hiểu sâu mobile/App.js

- File nguồn: \`mobile/App.js\`
- SHA nguồn: \`45cfe87b2272c71267f033afd239d1a669676cb2\`
- Vai trò: component gốc của ứng dụng; quản lý tab, dữ liệu dùng chung, đăng ký FCM và thông báo.

## 1. Các lệnh import

| Câu lệnh | Đây là gì? | Dùng để làm gì? |
|---|---|---|
| \`import React, { useCallback, useEffect, useRef, useState } from "react"\` | Import default React và named exports là các Hook. | useState lưu dữ liệu; useEffect chạy việc phụ; useRef giữ giá trị không làm render; useCallback giữ hàm ổn định. |
| \`import { Alert, Animated, Platform, Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native"\` | Import component/API giao diện gốc. | Alert hiện hộp thoại; Animated tạo hoạt ảnh; Platform phân biệt Android/iOS; Pressable nhận thao tác chạm; SafeAreaView tránh vùng tai thỏ; StatusBar chỉnh thanh trạng thái; StyleSheet tạo style; Text hiện chữ; View tạo khối bố cục. |
| \`import { COLORS, cardShadow } from "./src/components/ui"\` | Lấy bảng màu và hàm đổ bóng dùng chung. | Giữ giao diện nhất quán giữa các màn hình. |
| \`import { useFarmData } from "./src/hooks/useFarmData"\` | Lấy custom Hook quản lý dữ liệu nông trại. | App không phải tự viết lại logic tải API, refresh và điều khiển. |
| \`import { farmApi } from "./src/api/client"\` | Lấy object các hàm gọi API. | Dùng endpoint gửi thông báo thử từ Backend. |
| Các import từ \`notifications\` | Lấy các hàm đăng ký token, nghe token đổi và hiện thông báo cục bộ. | Kết nối phần Mobile với Firebase/Expo Notifications. |
| Các import *Screen | Lấy component của từng tab. | Mỗi màn hình được tách file để dễ phát triển và bảo trì. |

## 2. TABS và getGreeting

\`const TABS = [...]\` là một **mảng object cấu hình**. Mỗi object có:
- \`key\`: mã nội bộ để App biết tab nào đang chọn.
- \`icon\`: biểu tượng hiển thị.
- \`label\`: chữ hiện dưới biểu tượng.

\`getGreeting()\` là hàm tự viết. \`new Date().getHours()\` lấy giờ hiện tại từ 0 đến 23. Các câu \`if\` lần lượt chọn lời chào theo khoảng giờ. \`return\` kết thúc hàm ngay khi tìm được nhánh đúng. Dòng cuối là trường hợp còn lại (buổi tối).

## 3. State và Ref trong App

| Khai báo | Ý nghĩa dễ hiểu | Khi nào thay đổi? |
|---|---|---|
| \`activeTab\` | Tab đang mở | Người dùng nhấn một tab |
| \`remotePushReady\` | FCM token đã đăng ký với Backend chưa | Đăng ký thành công |
| \`registeringPush\` | Đang trong quá trình đăng ký token không | Bắt đầu/kết thúc đăng ký |
| \`pushRegistrationError\` | Lý do đăng ký push lỗi | Có lỗi hoặc đăng ký thành công |
| \`data\` | Object dữ liệu do useFarmData trả về | API refresh, điều khiển hoặc xác nhận cảnh báo |
| \`seenAlertIds\` | Tập ID cảnh báo đã thấy | Có cảnh báo mới |
| \`hasSeededAlerts\` | Đã ghi nhận danh sách cảnh báo ban đầu chưa | Lần đầu nhận dữ liệu thật |
| \`pushRegistrationInFlight\` | Cờ chặn hai yêu cầu đăng ký FCM chạy đồng thời | Bật khi bắt đầu, tắt ở finally |
| \`pulse\` | Giá trị opacity của chấm trạng thái LIVE/DEMO | Animated thay đổi liên tục |

**Phân biệt useState và useRef:**
- useState thay đổi sẽ khiến React render lại giao diện.
- useRef giữ giá trị qua các lần render nhưng thay đổi \`.current\` không tự render lại.
- Vì vậy ID đã thấy và cờ chống chạy trùng dùng ref; trạng thái cần hiện lên màn hình dùng state.

## 4. useEffect tạo hoạt ảnh

Đoạn \`Animated.loop(Animated.sequence([...]))\` có nghĩa:
1. \`Animated.timing\` giảm opacity của chấm xuống 0.35 trong 900 ms.
2. timing thứ hai tăng opacity lên 1 trong 900 ms.
3. sequence chạy hai bước theo thứ tự.
4. loop lặp chuỗi vô hạn.
5. \`loop.start()\` bắt đầu hoạt ảnh.
6. Hàm được return trong useEffect là cleanup; \`loop.stop()\` dừng hoạt ảnh khi App unmount.
7. \`[pulse]\` là dependency array; effect chạy lại nếu tham chiếu pulse đổi.

## 5. registerPush — đăng ký FCM

Đây là hàm async được useCallback giữ tham chiếu:
- Điều kiện đầu tiên chặn đăng ký nếu Backend chưa kết nối, nếu một lần đăng ký đang chạy, hoặc token đã sẵn sàng.
- \`pushRegistrationInFlight.current = true\` khóa thao tác trùng mà không render lại.
- \`setRegisteringPush(true)\` báo UI đang xử lý.
- \`try\` gọi \`registerForRemotePushNotifications()\` và chờ hệ điều hành trả quyền/token.
- Nếu \`result.registered\` là true, state chuyển sang sẵn sàng.
- Nếu chưa đăng ký được, lưu lý do vào state để SettingsScreen hiển thị.
- \`catch\` bắt lỗi bất ngờ như API lỗi hoặc không lấy được token.
- \`finally\` luôn chạy: mở khóa ref và tắt loading, kể cả thành công hay thất bại.
- Dependency \`[data.connected, remotePushReady]\` làm hàm được tạo lại khi hai giá trị này thay đổi.

## 6. Ba effect liên quan thông báo

**Effect đăng ký tự động**
- Khi Backend kết nối và FCM chưa sẵn sàng, gọi registerPush.
- Dependency chứa connected, remotePushReady và registerPush.
- Khi một trong các giá trị đổi, React kiểm tra lại điều kiện.

**Effect nghe token thay đổi**
- Gọi \`listenForPushTokenChanges(successCallback, errorCallback)\`.
- Callback thành công bật remotePushReady và xóa lỗi.
- Callback lỗi ghi lý do.
- Hàm cleanup được trả về từ listenForPushTokenChanges để gỡ listener khi App bị tháo.
- Dependency \`[]\` nghĩa là đăng ký một lần khi component mount.

**Effect phát thông báo cục bộ cho cảnh báo mới**
- Nếu Backend chưa kết nối thì không làm gì.
- Lần đầu nhận danh sách cảnh báo, chỉ đưa ID hiện tại vào Set; không coi các cảnh báo cũ là mới.
- Các lần sau, mỗi alert được chuyển ID thành String.
- Set.has kiểm tra ID đã thấy chưa; Set.add ghi ID mới.
- Chỉ cảnh báo mới có status open mới được xét thông báo.
- Nếu FCM remote chưa sẵn sàng, App gọi showLocalAlertNotification làm phương án thông báo cục bộ.
- \`.catch(() => {})\` cố ý nuốt lỗi thông báo cục bộ để lỗi notification không làm hỏng màn hình.

## 7. Các hàm thao tác

- \`testNotification()\`: gọi local notification trên chính điện thoại; nếu quyền chưa cấp thì hiện Alert.
- \`testRemoteNotification()\`: gọi API Backend để yêu cầu Firebase gửi push; kết quả sent là số gửi được Firebase chấp nhận.
- \`controlDevice(payload)\`: chuyển tiếp payload đến hàm sendControl của custom hook.
- \`acknowledgeAlert(alertId)\`: chuyển ID cảnh báo đến hàm acknowledge của hook.

Các hàm này không trực tiếp bật GPIO. Đường điều khiển thực tế là App → API Backend → MQTT → ESP32 → relay; App cần nhận status phản hồi để xác nhận thiết bị.

## 8. Chọn màn hình theo activeTab

\`device = data.overview?.devices?.[0] || null\`:
- \`?.\` là optional chaining: nếu overview chưa có thì không lỗi.
- \`devices?.[0]\` lấy thiết bị đầu tiên nếu mảng tồn tại.
- \`|| null\` dùng null khi không có thiết bị.

\`openAlertsCount\` dùng filter để đếm cảnh báo có status open.

Các nhánh if/else tạo biến \`screen\`:
- dashboard → DashboardScreen, nhận toàn bộ data qua spread \`{...data}\` và thêm callback.
- sensors → SensorsScreen, nhận readings và refresh.
- devices → DevicesScreen, nhận device, trạng thái kết nối và hàm điều khiển.
- alerts → AlertsScreen, nhận danh sách cảnh báo và callback xác nhận.
- nhánh cuối → SettingsScreen, nhận cấu hình kết nối và các callback notification.

**Props** là dữ liệu/hàm cha truyền xuống component con. Component con không tự lấy state của App; nó nhận đúng những gì App truyền.

## 9. JSX giao diện chính

- \`return (...)\` trả JSX để React Native dựng giao diện.
- \`SafeAreaView\` là khung ngoài cùng.
- \`StatusBar\` cấu hình màu chữ/thanh trạng thái.
- \`styles.header\` chứa lời chào và tên vườn.
- \`Animated.View\` chứa chấm trạng thái nhấp nháy.
- \`data.connected ? ... : ...\` chọn màu LIVE hoặc DEMO.
- \`{screen}\` chèn component đã chọn ở phần trước.
- \`TABS.map(...)\` lặp qua mảng tab và tạo một Pressable cho mỗi tab.
- \`key={tab.key}\` giúp React nhận diện ổn định từng phần tử danh sách.
- \`onPress={() => setActiveTab(tab.key)}\` đổi tab khi người dùng nhấn.
- \`selected && styles...\` chỉ thêm style active khi tab đang chọn.
- \`showBadge ? (...) : null\` chỉ render badge nếu tab cảnh báo có cảnh báo đang mở.
- \`openAlertsCount > 9 ? "9+" : openAlertsCount\` giới hạn chữ badge để không quá rộng.

## 10. StyleSheet

\`StyleSheet.create({...})\` tạo object style:
- \`flex: 1\`: chiếm phần không gian còn lại.
- \`flexDirection: "row"\`: xếp con theo hàng ngang.
- \`alignItems\`: căn con theo trục vuông góc.
- \`justifyContent\`: phân phối con theo trục chính.
- \`padding\`/ \`margin\`: khoảng đệm bên trong / khoảng cách bên ngoài.
- \`borderRadius\`: bo góc.
- \`position: "absolute"\`: đặt phần tử theo tọa độ trong vùng cha.
- \`gap\`: khoảng cách giữa các phần tử con.
- \`Platform.OS\`: giá trị nền tảng; App dùng khác biệt padding cho Android và iOS.

**Kết luận:** App.js là bộ điều phối giao diện và sự kiện. Logic dữ liệu nằm trong useFarmData; giao tiếp HTTP nằm trong api/client; notification nằm trong services/notifications; giao diện chi tiết nằm trong từng Screen.
