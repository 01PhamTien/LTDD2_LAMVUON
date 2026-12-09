# Hướng dẫn lắp phần cứng Smart Farm

Tài liệu này dành cho cấu hình mới: **DHT11, cảm biến đất điện dung, cảm biến lửa AO, PIR, relay 2 kênh, máy bơm 5V và quạt 5V**. Cảm biến MQ-2 đã được bỏ khỏi firmware, Backend và Mobile.

## 1. Linh kiện

### Lấy từ ESP32 Basic Starter Kit (chỉ khi shop xác nhận có đủ)
- ESP32 DevKit V1.
- Breadboard.
- Dây jumper đực-đực, đực-cái, cái-cái.
- Relay 2 kênh 5V.
- PIR HC-SR501.
- DHT11.
- Bộ điện trở, LED, nút nhấn, buzzer và OLED (tùy chọn).

### Mua thêm
- Cảm biến độ ẩm đất điện dung: 1.
- Module cảm biến lửa có ngõ ra AO và hoạt động được ở 3.3V: 1.
- Máy bơm chìm mini DC 5V: 1.
- Quạt DC 5V: 1.
- Adapter 5V; dòng cấp phải được chọn theo dòng định mức và dòng khởi động thực tế của bơm + quạt + relay. Adapter 5V-2A chỉ dùng khi tổng tải đã được xác nhận phù hợp.
- Đế cầu chì DC có dây và cầu chì: chọn dòng sau khi biết tải thực tế.
- Jack DC cái 5.5 x 2.1mm nếu adapter dùng đúng đầu này.
- Domino/đầu nối vít để đấu tải; không cho dòng máy bơm/quạt chạy qua breadboard.
- Ống dẫn nước, bình/chậu nước, hộp nhựa bảo vệ mạch.
- Đồng hồ vạn năng để đo điện áp và kiểm tra thông mạch.

Không cần mua MQ-2, module hạ áp 12V->5V hoặc điện trở chia áp MQ-2 cho cấu hình hiện tại.

## 2. Bảng chân GPIO

| Thiết bị | Chân cảm biến/module | ESP32 |
|---|---|---|
| DHT11 | DATA/SIG | GPIO4 |
| DHT11 | VCC | 3V3 |
| DHT11 | GND | GND |
| Độ ẩm đất điện dung | AO/SIG | GPIO35 |
| Độ ẩm đất điện dung | VCC | 3V3 |
| Độ ẩm đất điện dung | GND | GND |
| Cảm biến lửa | AO | GPIO33 |
| Cảm biến lửa | VCC | 3V3 (chỉ dùng module hỗ trợ 3.3V) |
| Cảm biến lửa | GND | GND |
| PIR HC-SR501 | OUT | GPIO27 |
| PIR HC-SR501 | VCC | 5V từ nguồn ngoài |
| PIR HC-SR501 | GND | GND chung |
| Relay kênh 1 | IN1 | GPIO25 |
| Relay kênh 2 | IN2 | GPIO26 |
| Relay module | VCC | 5V từ adapter |
| Relay module | GND | GND chung |

DHT11 3 chân dạng module thường đã có điện trở kéo lên. Nếu dùng cảm biến DHT11 rời 4 chân, cần điện trở kéo DATA lên VCC (thường 4.7K-10K) theo sơ đồ của nhà sản xuất.

GPIO35 chỉ là input và dùng cho ADC. GPIO33 cũng là input ADC. Không dùng các chân này để điều khiển relay.

## 3. Sơ đồ hình ảnh

### 3.1 Cảm biến và ESP32

![Sơ đồ đấu cảm biến](hardware/wiring-sensors.svg)

### 3.2 Nguồn, relay, máy bơm và quạt

![Sơ đồ nguồn và relay](hardware/wiring-relay-power.svg)

## 4. Cách nối từng cảm biến

### DHT11
- VCC -> 3V3 ESP32.
- GND -> GND ESP32.
- DATA/SIG -> GPIO4.
- Nếu là module 3 chân, làm theo nhãn VCC/DATA/GND trên mạch; không đoán thứ tự chân chỉ dựa vào hướng nhìn.

### Cảm biến độ ẩm đất điện dung
- VCC -> 3V3 ESP32.
- GND -> GND ESP32.
- AO/SIG -> GPIO35.
- Không cấp 5V cho module nếu chưa xác nhận điện áp AO không vượt 3.3V.
- Cắm đầu dò vào đất, không ngâm phần mạch điện tử trong nước.

### Cảm biến lửa
- Chọn module có AO và hoạt động ở 3.3V.
- VCC -> 3V3 ESP32.
- GND -> GND ESP32.
- AO -> GPIO33.
- Chân DO không dùng trong firmware hiện tại.
- Nếu module bắt buộc dùng 5V hoặc AO có thể lên 5V, phải dùng mạch chia áp/level shifter đã tính đúng trước GPIO33.
- Cảm biến lửa hobby chỉ để thử nghiệm, không dùng làm hệ thống báo cháy an toàn.

### PIR HC-SR501
- VCC -> 5V.
- GND -> GND chung.
- OUT -> GPIO27.
- Chờ cảm biến ổn định sau khi cấp nguồn (thường 30-60 giây) rồi mới kiểm thử chuyển động.

## 5. Nối nguồn và relay

1. ESP32 cấp nguồn riêng bằng cáp USB khi nạp code và chạy thử.
2. Adapter 5V cấp cho VCC relay, PIR và nhánh tải bơm/quạt theo sơ đồ.
3. GND adapter phải nối chung với GND ESP32 và GND relay để tín hiệu GPIO có cùng mốc tham chiếu.
4. Không nối cực +5V adapter vào chân 5V/VIN ESP32 khi ESP32 đang cắm USB, trừ khi đã thiết kế nguồn OR-ing đúng cách.
5. Dây +5V tải đi qua cầu chì đặt gần đầu ra adapter, sau đó mới chia đến COM1 và COM2 của relay.
6. NO1 -> cực dương máy bơm; cực âm máy bơm -> GND nguồn.
7. NO2 -> cực dương quạt; cực âm quạt -> GND nguồn.
8. NC1/NC2 không dùng.
9. IN1 -> GPIO25; IN2 -> GPIO26.
10. Relay phải được xác nhận là nhận mức logic 3.3V từ ESP32. Nhiều relay 5V là active LOW; firmware có cấu hình RELAY_ACTIVE_LOW trong secrets.h. Thử relay không tải trước khi nối bơm/quạt.

Sơ đồ này đóng/ngắt dây dương (+5V) của từng tải bằng tiếp điểm COM-NO. Không đưa dòng tải qua chân GPIO hoặc breadboard.

## 6. Nguồn 5V-2A có đủ không?

Chưa thể kết luận chỉ từ điện áp. Cần xem:
- Dòng định mức của máy bơm.
- Dòng khởi động của máy bơm.
- Dòng định mức của quạt.
- Dòng cuộn hút relay và PIR.

Tổng dòng cực đại cần nhỏ hơn khả năng cấp của adapter và nên có dự phòng. Nếu không rõ thông số, chưa mua cầu chì theo một con số đoán trước và chưa bật đồng thời tải.

## 7. Cấu hình firmware sau khi có board thật

Mở file wokwi/secrets.example.h, sao chép thành secrets.h ở project firmware và chỉnh:
- WIFI_SSID, WIFI_PASSWORD.
- MQTT_HOST, MQTT_USERNAME, MQTT_PASSWORD.
- DEVICE_SOURCE thành esp32.
- RELAY_ACTIVE_LOW thành true nếu module relay bật khi IN ở mức LOW; nếu module active HIGH thì để false.
- MQTT_INSECURE_TLS thành false và thêm CA certificate thật của broker.
- SOIL_DRY_RAW và SOIL_WET_RAW theo số đo thực tế.
- FLAME_RAW_THRESHOLD và FLAME_ACTIVE_LOW theo số đo khi bình thường và khi có tín hiệu lửa.

### Hiệu chuẩn đất
1. Đọc SoilRaw khi đầu dò để ngoài không khí/đất khô.
2. Ghi vào SOIL_DRY_RAW.
3. Đọc SoilRaw khi đất ướt theo mức thử nghiệm.
4. Ghi vào SOIL_WET_RAW.
5. Firmware quy đổi khô=0%, ướt=100%.

### Hiệu chuẩn cảm biến lửa
1. Mở Serial Monitor, ghi FlameRaw khi không có lửa.
2. Dùng nguồn thử nghiệm an toàn theo hướng dẫn cảm biến; không đốt vật liệu gần mạch.
3. Ghi FlameRaw khi cảm biến phát hiện nguồn hồng ngoại thử nghiệm.
4. Chọn ngưỡng nằm giữa hai mức và chọn FLAME_ACTIVE_LOW đúng chiều thay đổi.
5. Kiểm thử nhiều lần để tránh cảnh báo giả.

## 8. Trình tự lắp an toàn

- Lắp ESP32 và cảm biến, chưa nối relay tải.
- Đo 3.3V và 5V bằng đồng hồ vạn năng.
- Kiểm tra DHT11, Soil AO, Flame AO và PIR từng cái trong Serial Monitor.
- Kiểm tra relay bật/tắt khi chưa gắn bơm/quạt.
- Kiểm tra cực tính và dòng tải của bơm/quạt.
- Đấu bơm/quạt qua COM-NO, cầu chì và nguồn DC phù hợp.
- Chạy thử từng tải riêng, sau đó mới thử đồng thời nếu nguồn đủ.
- Kiểm tra MQTT telemetry, status và lệnh control.
- Cuối cùng kiểm tra Mobile App và Firebase.

Không đấu điện lưới 220V trong mô hình thử nghiệm này. Không để nước tiếp xúc breadboard, ESP32, relay hoặc adapter. Đặt mạch điện cao hơn bình nước và dùng hộp bảo vệ.
