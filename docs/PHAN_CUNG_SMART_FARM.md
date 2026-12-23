# Hướng dẫn phần cứng Smart Farm

Tài liệu này phản ánh cấu hình phần cứng đã được lắp và kiểm thử trên ESP32 DevKit V1: DHT11, cảm biến đất điện dung, cảm biến lửa, PIR HC-SR501, relay 2 kênh, máy bơm DC 5V và quạt DC 5V. MQ-2 đã được loại bỏ.

## 1. Sơ đồ chân đã kiểm thử

| Thiết bị | Chân module | ESP32 |
|---|---|---|
| DHT11 | DATA / S | GPIO17 (TX2) |
| DHT11 | VCC | 3V3 |
| DHT11 | GND | GND |
| Cảm biến đất | AO / AOUT | GPIO35 |
| Cảm biến đất | VCC | 3V3, nếu module hỗ trợ |
| Cảm biến đất | GND | GND |
| Cảm biến lửa | AO | GPIO33 |
| Cảm biến lửa | VCC | 3V3, nếu module hỗ trợ |
| Cảm biến lửa | GND | GND |
| PIR HC-SR501 | OUT | GPIO27 |
| PIR HC-SR501 | VCC | VIN 5V khi ESP32 được cấp USB |
| PIR HC-SR501 | GND | GND ESP32 |
| Điều khiển relay máy bơm | IN tương ứng | GPIO26 |
| Điều khiển relay quạt | IN tương ứng | GPIO25 |
| Relay module | VCC | VIN 5V từ USB trong cấu hình thử hiện tại |
| Relay module | GND | GND ESP32 |

GPIO17 là chân TX2 trên board. Không dùng UART2 đồng thời khi đang dùng chân này làm DATA cho DHT11. GPIO35 chỉ là input; không dùng làm output điều khiển relay.

## 2. Nguồn và cách chia hai mạch

### Mạch điều khiển (USB máy tính)

- USB máy tính cấp nguồn cho ESP32.
- VIN của ESP32 đưa 5V từ USB lên thanh 5V riêng trên Breadboard.
- Thanh 5V này cấp VCC cho module relay và VCC cho PIR trong cấu hình thử đã lắp.
- GND ESP32 nối với GND relay và GND PIR.
- Jumper JD-VCC/VCC trên module relay được giữ nguyên như lúc kiểm thử.
- Tín hiệu điều khiển máy bơm dùng GPIO26; tín hiệu điều khiển quạt dùng GPIO25.
- DHT11, cảm biến đất và cảm biến lửa dùng 3V3/GND theo bảng chân.

Không đưa 5V vào thanh 3V3. Không nối adapter tải ngoài vào VIN ESP32 khi ESP32 đang cắm USB.

### Mạch tải (adapter 5V–2A)

Adapter 5V–2A cấp cho máy bơm và quạt qua các tiếp điểm cơ khí của relay:

- Adapter dương (+5V) chia đến COM của kênh máy bơm và COM của kênh quạt.
- NO của kênh máy bơm nối đến dây dương máy bơm.
- NO của kênh quạt nối đến dây dương quạt.
- Dây âm máy bơm và dây âm quạt nối về adapter âm (GND).
- NC của cả hai kênh để trống.

Mạch tải qua tiếp điểm COM-NO được cách ly khỏi mạch điều khiển. Với relay cơ khí, không cần nối adapter âm của tải với GND logic ESP32 chỉ để đóng/ngắt tải. Không nối adapter dương vào VIN, 3V3 hoặc thanh nguồn logic.

**Cầu chì hiện chưa được lắp trong nguyên mẫu.** Trước khi vận hành lâu dài, nên bổ sung cầu chì DC nối tiếp trên dây dương adapter, đặt gần đầu ra nguồn. Chọn trị số theo dòng định mức, dòng khởi động của bơm/quạt và tiết diện dây; không mặc định cầu chì 2A là phù hợp.

Không đưa dòng máy bơm/quạt qua Breadboard. Dùng đầu nối vít, đầu nối đòn gạt phù hợp hoặc mối hàn được bọc ống co nhiệt. Mối xoắn dây trần chỉ là giải pháp tạm thời khi thử, không để lộ đồng và không vận hành không giám sát.

## 3. Cấu hình relay trong firmware

Phần cứng hiện tại đã được người dùng kiểm thử với:
- PUMP_PIN = GPIO26.
- FAN_PIN = GPIO25.
- RELAY_ACTIVE_LOW = true.

Trong secrets.h dùng trên ESP32 thật, đặt RELAY_ACTIVE_LOW thành true. Wokwi dùng LED mô phỏng nên secrets.example.h để false. Không đổi chân GPIO trong firmware nếu chưa đổi dây vật lý và kiểm thử lại.

## 4. Cảm biến và hiệu chuẩn

### DHT11
- VCC -> 3V3.
- GND -> GND.
- DATA/S -> GPIO17 (TX2).
- Module 3 chân thường có điện trở kéo lên trên bo. DHT11 đã đọc được dữ liệu trên GPIO17 trong quá trình kiểm thử.

### Cảm biến đất điện dung
- VCC -> 3V3 nếu module hỗ trợ.
- GND -> GND.
- AO -> GPIO35.
- Đầu dò cắm vào đất; không nhúng phần mạch điện tử vào nước.
- Hiệu chuẩn SOIL_DRY_RAW và SOIL_WET_RAW theo ADC đo được ở đất khô và đất ướt. Firmware quy đổi khô = 0%, ướt = 100%.

### Cảm biến lửa
- VCC -> 3V3 chỉ khi module hỗ trợ 3.3V.
- GND -> GND.
- AO -> GPIO33.
- DO không sử dụng trong firmware hiện tại.
- AO tuyệt đối không vượt 3.3V. Nếu module chạy 5V và AO có thể lên 5V, phải dùng mạch chia áp/level shifter được tính đúng trước GPIO33.
- Hiệu chuẩn FLAME_RAW_THRESHOLD và FLAME_ACTIVE_LOW bằng số đo bình thường và khi cảm biến nhận nguồn hồng ngoại thử nghiệm an toàn. Không dùng lửa thật để thử.

### PIR HC-SR501
- VCC -> VIN 5V.
- GND -> GND ESP32.
- OUT -> GPIO27.
- Chờ cảm biến ổn định khoảng 30–60 giây sau khi cấp nguồn.
- OUT phải không vượt 3.3V trước khi nối GPIO27.

## 5. Nối relay với tải

Dùng tiếp điểm COM và NO để mặc định tải tắt khi relay chưa kích hoạt.

| Tải | COM | NO | Dây âm |
|---|---|---|---|
| Máy bơm | +5V adapter | Dây đỏ máy bơm | Dây đen về adapter âm |
| Quạt | +5V adapter | Dây đỏ quạt | Dây đen về adapter âm |

NC không dùng. Xác định COM/NO theo ký hiệu hoặc sơ đồ trên đúng module, không đoán thứ tự cọc vít. Adapter 5V–2A chỉ được dùng khi tổng dòng chạy và dòng khởi động của tải nằm trong giới hạn nguồn. Người dùng đã thử riêng máy bơm và quạt; chưa xác nhận dòng khi chạy đồng thời.

## 6. Trình tự cấp nguồn an toàn

1. Rút USB và adapter trước khi thay dây.
2. Kiểm tra cực tính adapter, các mối nối và không để lộ đồng.
3. Cấp USB cho ESP32 để chạy mạch điều khiển.
4. Chỉ cắm adapter tải khi đã xác nhận COM/NO, cực tính và dòng tải.
5. Thử từng tải riêng trước. Chưa bật đồng thời bơm và quạt nếu chưa xác nhận adapter đủ dòng.
6. Không vận hành nguyên mẫu khi không có người giám sát vì hiện chưa có cầu chì.
7. Đặt mạch điện cao hơn bình nước; chỉ ngâm thân máy bơm nếu đó là loại bơm chìm. Không để dây nối, relay, ESP32 hoặc adapter tiếp xúc nước.

Không đấu điện lưới 220V trong mô hình này. Cảm biến lửa hobby không thay thế thiết bị báo cháy đạt chuẩn.

## 7. Cấu hình firmware cho ESP32 thật

Đối với ESP32 thật, sao chép secrets.esp32.example.h thành secrets.h và không commit secrets.h lên GitHub. File secrets.example.h giữ cấu hình demo Wokwi (relay LED active HIGH). Cấu hình:
- WIFI_SSID và WIFI_PASSWORD của mạng thật.
- DEVICE_SOURCE = esp32.
- RELAY_ACTIVE_LOW = true cho relay hiện tại.
- MQTT_HOST, MQTT_USERNAME, MQTT_PASSWORD.
- MQTT_INSECURE_TLS = false và thêm CA certificate của broker.
- SOIL_DRY_RAW, SOIL_WET_RAW theo số đo thực tế.
- FLAME_RAW_THRESHOLD và FLAME_ACTIVE_LOW theo số đo thực tế.

MQTT topic và JSON schema vẫn giữ nguyên: telemetry, status và control; không có gasLevel.
