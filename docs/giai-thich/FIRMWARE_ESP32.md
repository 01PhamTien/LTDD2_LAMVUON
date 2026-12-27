# Giải thích firmware ESP32 — Phần 1

- File nguồn: \`wokwi/sketch.ino\`
- Commit nguồn: \`9b52e688406f864ac473e0b0be8d1c4c164e7822\`
- SHA file nguồn: \`65f006806c5d40258d2cdc181ff17e29d0674a15\`
- Phạm vi tài liệu này: dòng 1–80. Các phần tiếp theo sẽ nối tiếp theo đúng số dòng.
- Trạng thái file: **ĐANG GIẢI THÍCH, CHƯA HOÀN TẤT**.

## Trước khi đọc

Firmware là chương trình chạy bên trong ESP32. Nó đọc cảm biến, điều khiển hai relay, kết nối Wi-Fi, kết nối máy chủ MQTT và gửi dữ liệu lên Backend.

Một số từ căn bản:
- **Thư viện**: bộ code người khác viết sẵn để ta dùng lại.
- **Biến**: chiếc hộp có tên để giữ dữ liệu.
- **Kiểu dữ liệu**: quy định chiếc hộp chứa số nguyên, số thập phân, đúng/sai hay văn bản.
- **Hàm**: một nhóm lệnh có tên; gọi tên hàm để chạy nhóm lệnh đó.
- **Hằng số**: giá trị được khai báo để dùng, không định thay đổi trong lúc chạy.
- **GPIO**: chân vào/ra vật lý trên ESP32.

## Giải thích từng dòng

### Dòng 1
\`#include <WiFi.h>\`

- Loại: chỉ thị tiền xử lý để nạp thư viện.
- \`#include\`: yêu cầu trình biên dịch đưa phần khai báo của thư viện vào chương trình.
- \`WiFi.h\`: thư viện Wi-Fi của ESP32.
- Dấu \`< >\`: cách viết tên thư viện hệ thống/thư viện được cài trong môi trường biên dịch.
- Tác dụng: cho phép chương trình dùng các lệnh như \`WiFi.begin()\`, \`WiFi.status()\`, \`WiFi.localIP()\`.
- Ví dụ: giống như lấy bộ dụng cụ Wi-Fi trước khi bắt đầu cấu hình mạng.

### Dòng 2
\`#include <WiFiClientSecure.h>\`

- Loại: nạp thư viện.
- \`WiFiClientSecure\`: tạo kết nối mạng TCP có lớp bảo mật TLS/SSL.
- Tác dụng: dùng làm đường truyền bảo mật khi ESP32 kết nối HiveMQ qua cổng TLS.
- Khác với dòng 1: WiFi.h giúp ESP32 vào mạng; WiFiClientSecure giúp tạo kết nối mạng có mã hóa.

### Dòng 3
\`#include <PubSubClient.h>\`

- Loại: nạp thư viện.
- \`PubSubClient\`: thư viện MQTT cho thiết bị nhỏ như ESP32.
- MQTT là giao thức gửi/nhận thông điệp theo tên kênh (topic).
- Tác dụng: cho phép ESP32 publish dữ liệu cảm biến và subscribe lệnh bật/tắt bơm, quạt.

### Dòng 4
\`#include <ArduinoJson.h>\`

- Loại: nạp thư viện.
- \`ArduinoJson\`: thư viện tạo và đọc dữ liệu JSON.
- JSON là dạng dữ liệu có cặp tên và giá trị, ví dụ \`{"temperature":28}\`.
- Tác dụng: đóng gói dữ liệu cảm biến thành JSON trước khi gửi MQTT và đọc JSON khi Backend gửi lệnh.

### Dòng 5
\`#include <DHTesp.h>\`

- Loại: nạp thư viện.
- \`DHTesp\`: thư viện đọc cảm biến dòng DHT như DHT11/DHT22.
- Tác dụng: giúp đọc nhiệt độ và độ ẩm không khí từ DHT11 đang nối GPIO17.

### Dòng 6
\`#include <time.h>\`

- Loại: nạp thư viện chuẩn về thời gian.
- \`time.h\`: cung cấp cấu trúc và hàm xử lý ngày giờ.
- Tác dụng: dùng để tạo thời điểm ISO-8601 khi gửi dữ liệu.
- ESP32 cần đồng bộ giờ qua NTP trước; nếu chưa có giờ hợp lệ, chương trình bỏ trường thời gian thay vì tự bịa ngày giờ.

### Dòng 7
Dòng trống.

- Loại: định dạng.
- Tác dụng: tách phần nạp thư viện khỏi phần đọc cấu hình, giúp người đọc nhìn code thành từng khu vực.
- Không làm thay đổi cách chương trình chạy.

### Dòng 8
\`#if __has_include("secrets.h")\`

- Loại: điều kiện tiền xử lý.
- \`#if\`: chỉ biên dịch phần bên dưới nếu điều kiện đúng.
- \`__has_include(...)\`: kiểm tra xem file được nêu có tồn tại và tìm thấy khi biên dịch không.
- \`"secrets.h"\`: file cấu hình riêng của máy người phát triển, thường chứa Wi-Fi và mật khẩu MQTT.
- Tác dụng: nếu có secrets.h thì dùng cấu hình riêng; nếu không có thì dùng cấu hình mặc định cho Wokwi ở phần \`#else\`.
- Lưu ý: secrets.h có thông tin bí mật nên không đưa lên GitHub.

### Dòng 9
\`#include "secrets.h"\`

- Loại: nạp file cấu hình cục bộ.
- Dấu ngoặc kép \`" "\`: thường tìm file trong thư mục dự án trước.
- Tác dụng: lấy các giá trị như tên Wi-Fi, mật khẩu, địa chỉ HiveMQ, mã nông trại và chế độ relay.
- Đây không phải thư viện ngoài; đây là file do dự án tự tạo.

### Dòng 10
\`#else\`

- Loại: nhánh thay thế của điều kiện tiền xử lý.
- Tác dụng: nếu không tìm thấy secrets.h thì trình biên dịch bỏ qua dòng 9 và dùng các cấu hình mặc định bên dưới.
- Dễ hiểu: “nếu không có file riêng thì dùng phương án dự phòng”.

### Dòng 11
\`#define WIFI_SSID "Wokwi-GUEST"\`

- Loại: định nghĩa macro cấu hình.
- \`#define\`: thay tên macro bằng giá trị trong quá trình tiền xử lý.
- \`WIFI_SSID\`: tên mạng Wi-Fi.
- \`"Wokwi-GUEST"\`: tên mạng giả lập do Wokwi cung cấp.
- Tác dụng: cho mô phỏng biết cần kết nối mạng Wi-Fi nào.
- Khi dùng ESP32 thật, phải thay bằng tên Wi-Fi thật trong secrets.h.

### Dòng 12
\`#define WIFI_PASSWORD ""\`

- Loại: macro cấu hình.
- \`WIFI_PASSWORD\`: mật khẩu Wi-Fi.
- \`""\`: chuỗi rỗng, nghĩa là không có mật khẩu.
- Tác dụng: phù hợp với mạng Wokwi-GUEST; Wi-Fi thật có mật khẩu thì phải điền trong file secrets.h riêng.

### Dòng 13
\`#define MQTT_HOST ""\`

- Loại: macro cấu hình.
- \`MQTT_HOST\`: địa chỉ máy chủ MQTT, ở dự án này là hostname HiveMQ.
- \`""\`: hiện để trống, báo rằng chưa cấu hình broker.
- Tác dụng: firmware sẽ không cố kết nối MQTT nếu hostname chưa được điền.

### Dòng 14
\`#define MQTT_PORT 8883\`

- Loại: macro chứa số nguyên.
- \`MQTT_PORT\`: cổng mạng mà ESP32 dùng để kết nối broker.
- \`8883\`: cổng MQTT qua TLS thường dùng.
- Tác dụng: xác định “cửa mạng” để kết nối HiveMQ bảo mật.

### Dòng 15
\`#define MQTT_USERNAME ""\`

- Loại: macro cấu hình văn bản.
- \`MQTT_USERNAME\`: tên đăng nhập MQTT.
- Chuỗi rỗng: chưa cung cấp tài khoản.
- Tác dụng: được truyền cho hàm kết nối broker sau này.

### Dòng 16
\`#define MQTT_PASSWORD ""\`

- Loại: macro cấu hình văn bản.
- \`MQTT_PASSWORD\`: mật khẩu tài khoản MQTT.
- Chuỗi rỗng: chưa cung cấp mật khẩu.
- Tác dụng: được dùng cùng username để xác thực với HiveMQ.
- An toàn: không commit mật khẩu thật lên Git.

### Dòng 17
\`#define MQTT_INSECURE_TLS true\`

- Loại: macro cấu hình kiểu đúng/sai.
- \`true\`: bật chế độ TLS không kiểm tra chứng chỉ máy chủ.
- Tác dụng: tiện cho mô phỏng Wokwi, nhưng không an toàn khi dùng ESP32 thật trên mạng thực tế.
- Với ESP32 thật, đặt false và cấu hình CA certificate hợp lệ.

### Dòng 18
\`#define MQTT_TOPIC_PREFIX "smartfarm/ltdd2_lamvuon"\`

- Loại: macro cấu hình chuỗi.
- \`MQTT_TOPIC_PREFIX\`: phần đầu của tên topic MQTT.
- Chuỗi này tạo không gian topic riêng cho dự án.
- Tác dụng: các topic đầy đủ sau này có dạng \`smartfarm/ltdd2_lamvuon/farm_01/device_01/telemetry\`.

### Dòng 19
\`#define FARM_ID "farm_01"\`

- Loại: macro định danh.
- \`FARM_ID\`: mã nhận diện nông trại.
- \`farm_01\`: nông trại số 1.
- Tác dụng: Backend biết dữ liệu thuộc nông trại nào.

### Dòng 20
\`#define DEVICE_ID "device_01"\`

- Loại: macro định danh.
- \`DEVICE_ID\`: mã nhận diện thiết bị ESP32.
- \`device_01\`: thiết bị số 1.
- Tác dụng: phân biệt ESP32 này với các thiết bị khác.

### Dòng 21
\`#define DEVICE_SOURCE "wokwi"\`

- Loại: macro cấu hình chuỗi.
- \`DEVICE_SOURCE\`: nguồn tạo dữ liệu.
- \`"wokwi"\`: báo Backend rằng dữ liệu đến từ mô phỏng.
- Khi chạy board thật, cấu hình riêng phải đặt thành \`"esp32"\`.

### Dòng 22
\`#endif\`

- Loại: kết thúc điều kiện tiền xử lý.
- Tác dụng: đóng khối bắt đầu từ dòng 8.
- Nếu có secrets.h thì dòng 9 được dùng; nếu không thì các macro dòng 11–21 được dùng.

### Dòng 23
Dòng trống.

- Loại: định dạng.
- Tác dụng: tách phần chọn file bí mật khỏi phần đặt giá trị dự phòng.

### Dòng 24
\`#ifndef WIFI_SSID\`

- Loại: điều kiện tiền xử lý phủ định.
- \`#ifndef\`: “nếu macro này chưa được định nghĩa”.
- Tác dụng: kiểm tra WIFI_SSID có sẵn chưa; nếu file secrets.h thiếu macro thì tạo giá trị mặc định bên dưới.
- Đây là lớp dự phòng để code vẫn biên dịch khi file cấu hình không khai báo đủ mục.

### Dòng 25
\`#define WIFI_SSID "Wokwi-GUEST"\`

- Loại: macro mặc định.
- Tác dụng: đặt tên Wi-Fi mặc định nếu chưa có WIFI_SSID.

### Dòng 26
\`#endif\`

- Loại: đóng khối \`#ifndef WIFI_SSID\`.
- Tác dụng: kết thúc phần đặt mặc định cho tên Wi-Fi.

### Dòng 27
\`#ifndef WIFI_PASSWORD\`

- Loại: điều kiện kiểm tra macro.
- Tác dụng: kiểm tra file cấu hình đã khai báo mật khẩu Wi-Fi chưa.

### Dòng 28
\`#define WIFI_PASSWORD ""\`

- Loại: macro mặc định.
- Tác dụng: nếu chưa có mật khẩu Wi-Fi thì dùng chuỗi rỗng.

### Dòng 29
\`#endif\`

- Loại: đóng điều kiện của dòng 27.

### Dòng 30
\`#ifndef MQTT_HOST\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra đã có hostname MQTT hay chưa.

### Dòng 31
\`#define MQTT_HOST ""\`

- Loại: macro mặc định.
- Tác dụng: để hostname rỗng nếu chưa cấu hình; phần kết nối MQTT sẽ nhận biết và bỏ qua kết nối.

### Dòng 32
\`#endif\`

- Loại: đóng điều kiện của dòng 30.

### Dòng 33
\`#ifndef MQTT_PORT\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra cổng MQTT đã được khai báo chưa.

### Dòng 34
\`#define MQTT_PORT 8883\`

- Loại: macro mặc định số nguyên.
- Tác dụng: dùng cổng TLS 8883 nếu cấu hình riêng không chỉ định cổng.

### Dòng 35
\`#endif\`

- Loại: đóng điều kiện của dòng 33.

### Dòng 36
\`#ifndef MQTT_USERNAME\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra username MQTT đã có chưa.

### Dòng 37
\`#define MQTT_USERNAME ""\`

- Loại: macro mặc định.
- Tác dụng: đặt username rỗng nếu chưa cấu hình.

### Dòng 38
\`#endif\`

- Loại: đóng điều kiện của dòng 36.

### Dòng 39
\`#ifndef MQTT_PASSWORD\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra password MQTT đã có chưa.

### Dòng 40
\`#define MQTT_PASSWORD ""\`

- Loại: macro mặc định.
- Tác dụng: đặt password rỗng nếu chưa cấu hình.

### Dòng 41
\`#endif\`

- Loại: đóng điều kiện của dòng 39.

### Dòng 42
\`#ifndef MQTT_INSECURE_TLS\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra chế độ TLS đã được khai báo chưa.

### Dòng 43
\`#define MQTT_INSECURE_TLS true\`

- Loại: macro mặc định kiểu đúng/sai.
- Tác dụng: nếu chưa khai báo thì dùng chế độ thuận tiện cho Wokwi. Không dùng mặc định này cho board thật có yêu cầu bảo mật.

### Dòng 44
\`#endif\`

- Loại: đóng điều kiện của dòng 42.

### Dòng 45
\`#ifndef MQTT_TOPIC_PREFIX\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra tiền tố topic đã được cấu hình chưa.

### Dòng 46
\`#define MQTT_TOPIC_PREFIX "smartfarm/ltdd2_lamvuon"\`

- Loại: macro mặc định chuỗi.
- Tác dụng: cung cấp tiền tố topic mặc định của dự án.

### Dòng 47
\`#endif\`

- Loại: đóng điều kiện của dòng 45.

### Dòng 48
\`#ifndef FARM_ID\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra mã nông trại đã được khai báo chưa.

### Dòng 49
\`#define FARM_ID "farm_01"\`

- Loại: macro mặc định.
- Tác dụng: chọn nông trại mặc định nếu chưa có cấu hình riêng.

### Dòng 50
\`#endif\`

- Loại: đóng điều kiện của dòng 48.

### Dòng 51
\`#ifndef DEVICE_ID\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra mã thiết bị đã được khai báo chưa.

### Dòng 52
\`#define DEVICE_ID "device_01"\`

- Loại: macro mặc định.
- Tác dụng: chọn thiết bị mặc định.

### Dòng 53
\`#endif\`

- Loại: đóng điều kiện của dòng 51.

### Dòng 54
\`#ifndef DEVICE_SOURCE\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra nhãn nguồn dữ liệu đã được khai báo chưa.

### Dòng 55
\`#define DEVICE_SOURCE "wokwi"\`

- Loại: macro mặc định.
- Tác dụng: đánh dấu dữ liệu mặc định là từ Wokwi, không phải board thật.

### Dòng 56
\`#endif\`

- Loại: đóng điều kiện của dòng 54.

### Dòng 57
\`#ifndef RELAY_ACTIVE_LOW\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra cấu hình logic relay đã có chưa.
- Active LOW nghĩa là chân điều khiển ở mức điện áp LOW thì relay bật; active HIGH thì mức HIGH làm relay bật.

### Dòng 58
\`#define RELAY_ACTIVE_LOW false\`

- Loại: macro mặc định kiểu đúng/sai.
- \`false\`: không đảo logic; dùng cho LED Wokwi và cấu hình mô phỏng.
- Relay thật đã được thử kích LOW nên file secrets.esp32.example.h đặt true.

### Dòng 59
\`#endif\`

- Loại: đóng điều kiện của dòng 57.

### Dòng 60
\`#ifndef SOIL_DRY_RAW\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra đã có mốc ADC đất khô chưa.
- RAW là giá trị ADC thô ESP32 đọc được, chưa đổi sang phần trăm.

### Dòng 61
\`#define SOIL_DRY_RAW 3000\`

- Loại: macro số nguyên.
- \`3000\`: giá trị tham khảo cho đất khô, chưa phải số đo hiệu chuẩn của cảm biến cụ thể.
- Tác dụng: làm mốc quy đổi 0% độ ẩm đất. Phải thay bằng số đo thực tế.

### Dòng 62
\`#endif\`

- Loại: đóng điều kiện của dòng 60.

### Dòng 63
\`#ifndef SOIL_WET_RAW\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra mốc ADC đất ướt đã có chưa.

### Dòng 64
\`#define SOIL_WET_RAW 1500\`

- Loại: macro số nguyên.
- \`1500\`: giá trị ướt tham khảo, không được xem là kết quả hiệu chuẩn thật.
- Tác dụng: làm mốc quy đổi 100% độ ẩm đất; cần đo lại trên cảm biến thực tế.

### Dòng 65
\`#endif\`

- Loại: đóng điều kiện của dòng 63.

### Dòng 66
\`#ifndef FLAME_RAW_THRESHOLD\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra ngưỡng ADC cảm biến lửa đã được khai báo chưa.

### Dòng 67
\`#define FLAME_RAW_THRESHOLD 3200\`

- Loại: macro số nguyên.
- \`3200\`: ngưỡng ví dụ để so sánh giá trị ADC cảm biến lửa.
- Tác dụng: giúp chương trình quyết định có tín hiệu lửa hay không.
- Cảnh báo: phải đo giá trị khi bình thường và khi có nguồn hồng ngoại thử nghiệm an toàn để chọn ngưỡng đúng.

### Dòng 68
\`#endif\`

- Loại: đóng điều kiện của dòng 66.

### Dòng 69
\`#ifndef FLAME_ACTIVE_LOW\`

- Loại: điều kiện tiền xử lý.
- Tác dụng: kiểm tra cảm biến lửa thay đổi theo chiều thấp hay cao đã được cấu hình chưa.

### Dòng 70
\`#define FLAME_ACTIVE_LOW false\`

- Loại: macro kiểu đúng/sai.
- \`false\`: mặc định giá trị ADC tăng qua ngưỡng thì xem là phát hiện.
- Nếu cảm biến thật có giá trị giảm khi phát hiện, cần đổi true sau khi đo thực tế.

### Dòng 71
\`#endif\`

- Loại: đóng điều kiện của dòng 69.

### Dòng 72
Dòng trống.

- Loại: định dạng.
- Tác dụng: ngăn cách nhóm macro cấu hình với nhóm khai báo chân GPIO.

### Dòng 73
\`// GPIO da doi chieu theo phan cung da duoc nguoi dung kiem thu.\`

- Loại: chú thích.
- \`//\`: phần chữ phía sau chỉ dành cho người đọc, trình biên dịch không thực thi.
- Tác dụng: nhắc rằng các chân bên dưới đã được đối chiếu theo phần cứng người dùng báo đã kiểm thử.

### Dòng 74
\`static const int DHT_PIN = 17;       // TX2\`

- Loại: khai báo hằng số số nguyên.
- \`static\`: giới hạn biến ở phạm vi file này; file khác không truy cập trực tiếp biến này.
- \`const\`: không cho phép chương trình đổi giá trị sau khi khởi tạo.
- \`int\`: kiểu số nguyên.
- \`DHT_PIN\`: tên hằng số, đại diện chân DATA của DHT11.
- \`=\`: toán tử gán giá trị ban đầu.
- \`17\`: GPIO17, trên board ESP32 DevKit thường được ghi TX2.
- \`;\`: kết thúc câu lệnh.
- \`// TX2\`: chú thích nhắc tên chân trên board.
- Tác dụng: nói cho firmware biết phải đọc DHT11 ở GPIO17.

### Dòng 75
\`static const int SOIL_PIN = 35;      // ADC1, input only\`

- Loại: khai báo hằng số số nguyên.
- \`SOIL_PIN\`: tên đại diện chân cảm biến độ ẩm đất.
- \`35\`: GPIO35.
- \`ADC1\`: chân thuộc bộ chuyển đổi tín hiệu tương tự sang số ADC1 của ESP32.
- \`input only\`: GPIO35 chỉ đọc tín hiệu vào, không xuất tín hiệu điều khiển.
- Tác dụng: firmware đọc điện áp AO cảm biến đất bằng \`analogRead()\`.

### Dòng 76
\`static const int FLAME_PIN = 33;     // ADC1\`

- Loại: khai báo hằng số số nguyên.
- \`FLAME_PIN\`: tên đại diện chân cảm biến lửa.
- \`33\`: GPIO33.
- \`ADC1\`: cho biết chân này có khả năng đọc điện áp analog.
- Tác dụng: đọc ngõ AO của cảm biến lửa.

### Dòng 77
\`static const int PIR_PIN = 27;\`

- Loại: khai báo hằng số số nguyên.
- \`PIR_PIN\`: tên đại diện chân OUT của cảm biến chuyển động PIR.
- \`27\`: GPIO27.
- Tác dụng: đọc tín hiệu HIGH/LOW từ PIR để biết có phát hiện chuyển động hay không.

### Dòng 78
\`static const int PUMP_PIN = 26;      // Relay dieu khien may bom\`

- Loại: khai báo hằng số số nguyên.
- \`PUMP_PIN\`: tên đại diện chân tín hiệu điều khiển relay máy bơm.
- \`26\`: GPIO26 đã được người dùng thử thành công trong code test.
- \`// ...\`: chú thích nói rõ đây là chân điều khiển máy bơm.
- Tác dụng: firmware xuất mức điện logic ở GPIO26 để bật/tắt relay máy bơm.

### Dòng 79
\`static const int FAN_PIN = 25;       // Relay dieu khien quat\`

- Loại: khai báo hằng số số nguyên.
- \`FAN_PIN\`: tên đại diện chân điều khiển relay quạt.
- \`25\`: GPIO25 đã được người dùng thử thành công trong code test.
- Tác dụng: firmware xuất mức logic ở GPIO25 để bật/tắt relay quạt.

### Dòng 80
Dòng trống.

- Loại: định dạng.
- Tác dụng: tách bảng chân GPIO khỏi nhóm cấu hình thời gian gửi dữ liệu.

## Kiểm tra phần 1

Đã giải thích từng dòng từ 1 đến 80 của phiên bản firmware được ghi ở đầu tài liệu. Chưa giải thích các dòng 81 trở đi và chưa hoàn thành các file khác trong repository.
