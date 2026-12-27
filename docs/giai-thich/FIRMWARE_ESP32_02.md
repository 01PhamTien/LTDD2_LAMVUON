# Giải thích firmware ESP32 — Phần 2

- File nguồn: \`wokwi/sketch.ino\`
- Commit nguồn: \`9b52e688406f864ac473e0b0be8d1c4c164e7822\`
- SHA file nguồn: \`65f006806c5d40258d2cdc181ff17e29d0674a15\`
- Phạm vi: dòng 81–150.
- Trạng thái: **ĐANG GIẢI THÍCH, CHƯA HOÀN TẤT**.

## Dòng 81
\`static const unsigned long TELEMETRY_INTERVAL_MS = 5000;\`

- Loại: khai báo hằng số.
- \`static\`: chỉ dùng trong file firmware này.
- \`const\`: giá trị không thay đổi trong lúc chạy.
- \`unsigned long\`: số nguyên không âm có phạm vi lớn, phù hợp lưu số mili giây.
- \`TELEMETRY_INTERVAL_MS\`: tên hằng số; MS là milliseconds (mili giây).
- \`5000\`: 5.000 mili giây = 5 giây.
- Tác dụng: đặt chu kỳ gửi dữ liệu cảm biến lên MQTT là 5 giây.

## Dòng 82
\`static const unsigned long MQTT_RETRY_INTERVAL_MS = 5000;\`

- Loại: hằng số thời gian.
- Tên \`MQTT_RETRY_INTERVAL_MS\`: khoảng chờ giữa hai lần thử kết nối MQTT.
- Giá trị 5000 tương đương 5 giây.
- Tác dụng: khi mất kết nối broker, firmware không thử liên tục từng mili giây mà đợi 5 giây rồi thử lại.

## Dòng 83
Dòng trống: phân tách phần cấu hình khỏi phần tạo đối tượng thư viện.

## Dòng 84
\`DHTesp dht;\`

- Loại: tạo đối tượng.
- \`DHTesp\`: kiểu/lớp do thư viện DHTesp cung cấp.
- \`dht\`: tên đối tượng.
- \`;\`: kết thúc câu lệnh.
- Tác dụng: tạo một “bộ điều khiển phần mềm” tên dht để gọi các phương thức đọc DHT11, ví dụ \`dht.setup()\` và \`dht.getTempAndHumidity()\`.

## Dòng 85
\`WiFiClientSecure secureClient;\`

- Loại: tạo đối tượng.
- \`WiFiClientSecure\`: kiểu lớp tạo kết nối mạng TLS.
- \`secureClient\`: tên đối tượng.
- Tác dụng: giữ kết nối mạng bảo mật để PubSubClient sử dụng khi nói chuyện với HiveMQ.

## Dòng 86
\`PubSubClient mqttClient(secureClient);\`

- Loại: tạo đối tượng có truyền tham số cho hàm khởi tạo.
- \`PubSubClient\`: lớp MQTT.
- \`mqttClient\`: tên đối tượng MQTT của chương trình.
- \`(secureClient)\`: đưa đối tượng kết nối TLS vừa tạo ở dòng 85 vào PubSubClient.
- Tác dụng: MQTT dùng đường truyền bảo mật đó để publish/subscribe.

## Dòng 87
Dòng trống: tách phần đối tượng thư viện khỏi các biến trạng thái.

## Dòng 88
\`bool pumpOn = false;\`

- Loại: khai báo biến trạng thái.
- \`bool\`: kiểu logic chỉ có hai giá trị \`true\` hoặc \`false\`.
- \`pumpOn\`: nghĩa là máy bơm đang bật hay không.
- \`false\`: lúc khởi động mặc định xem máy bơm đang tắt.
- Tác dụng: lưu trạng thái mong muốn của máy bơm để điều khiển relay và gửi báo cáo.

## Dòng 89
\`bool fanOn = false;\`

- Loại: biến kiểu bool.
- \`fanOn\`: lưu trạng thái bật/tắt quạt.
- \`false\`: khởi động ở trạng thái tắt.
- Tác dụng: tương tự pumpOn nhưng dành cho quạt.

## Dòng 90
\`bool hasValidClimateReading = false;\`

- Loại: biến cờ (flag).
- \`hasValidClimateReading\`: tên có nghĩa “đã từng có lần đọc nhiệt độ/độ ẩm hợp lệ chưa”.
- \`false\`: lúc bắt đầu chưa có dữ liệu hợp lệ.
- Tác dụng: giúp firmware phân biệt lần đọc DHT11 lỗi đầu tiên với lần đọc lỗi sau khi đã có dữ liệu tốt.

## Dòng 91
\`float lastValidTemperature = NAN;\`

- Loại: biến số thực.
- \`float\`: kiểu số có phần thập phân.
- \`lastValidTemperature\`: nhiệt độ hợp lệ gần nhất.
- \`NAN\`: Not a Number, giá trị đặc biệt biểu thị chưa có số hợp lệ.
- Tác dụng: giữ lại nhiệt độ tốt gần nhất nếu lần đọc kế tiếp bị lỗi.

## Dòng 92
\`float lastValidHumidity = NAN;\`

- Loại: biến số thực.
- \`lastValidHumidity\`: độ ẩm không khí hợp lệ gần nhất.
- \`NAN\`: ban đầu chưa có dữ liệu.
- Tác dụng: lưu giá trị độ ẩm hợp lệ gần nhất.

## Dòng 93
\`unsigned long lastTelemetryAt = 0;\`

- Loại: biến số nguyên không dấu.
- \`lastTelemetryAt\`: thời điểm theo bộ đếm millis() mà lần gửi telemetry trước diễn ra.
- \`0\`: giá trị ban đầu.
- Tác dụng: dùng để tính đã đến lúc gửi lượt dữ liệu tiếp theo chưa.

## Dòng 94
\`unsigned long lastMqttAttemptAt = 0;\`

- Loại: biến số nguyên không dấu.
- \`lastMqttAttemptAt\`: lưu thời điểm thử kết nối MQTT gần nhất.
- Tác dụng: kiểm soát thời gian giữa các lần kết nối lại.

## Dòng 95
Dòng trống: ngăn cách biến toàn cục với phần định nghĩa hàm.

## Dòng 96
\`String topicFor(const char* suffix) {\`

- Loại: khai báo và bắt đầu định nghĩa hàm.
- \`String\`: kiểu dữ liệu trả về, tức hàm trả về một chuỗi.
- \`topicFor\`: tên hàm, nghĩa là tạo topic.
- \`(\` và \`)\`: bao quanh danh sách tham số.
- \`const char* suffix\`: tham số là con trỏ tới chuỗi ký tự không bị hàm sửa đổi.
- \`{\`: mở thân hàm.
- Tác dụng: nhận phần cuối topic, ví dụ telemetry hoặc status, rồi ghép thành topic đầy đủ.

## Dòng 97
\`return String(MQTT_TOPIC_PREFIX) + "/" + FARM_ID + "/" + DEVICE_ID + "/" + suffix;\`

- Loại: câu lệnh trả về kết quả.
- \`return\`: kết thúc hàm và gửi kết quả về nơi gọi.
- \`String(...)\`: chuyển tiền tố macro thành đối tượng chuỗi String.
- \`+\`: trong biểu thức chuỗi, toán tử này nối hai chuỗi.
- \`"/"\`: ký tự gạch chéo dùng ngăn các cấp của topic.
- \`MQTT_TOPIC_PREFIX\`, \`FARM_ID\`, \`DEVICE_ID\`: các mã cấu hình ở phần đầu file.
- \`suffix\`: phần đuôi được truyền vào.
- Ví dụ: suffix là \`telemetry\` thì kết quả thành \`smartfarm/ltdd2_lamvuon/farm_01/device_01/telemetry\`.

## Dòng 98
\`}\`

- Loại: dấu đóng khối.
- Tác dụng: kết thúc hàm topicFor bắt đầu ở dòng 96.

## Dòng 99
Dòng trống: phân tách hai hàm.

## Dòng 100
\`String isoTimestamp() {\`

- Loại: khai báo và bắt đầu hàm.
- \`String\`: hàm trả về chuỗi.
- \`isoTimestamp\`: tên hàm, nghĩa là tạo mốc thời gian ISO.
- Không có tham số trong cặp ngoặc rỗng.
- \`{\`: bắt đầu thân hàm.
- Tác dụng: tạo ngày giờ chuẩn để Backend hiểu thời điểm cảm biến ghi dữ liệu.

## Dòng 101
\`struct tm timeInfo;\`

- Loại: khai báo biến cấu trúc.
- \`struct tm\`: kiểu cấu trúc thời gian từ thư viện time.h, có các trường năm, tháng, ngày, giờ, phút, giây.
- \`timeInfo\`: tên biến lưu thông tin thời gian.
- Tác dụng: tạo chỗ chứa ngày giờ sau khi ESP32 đọc đồng hồ hệ thống.

## Dòng 102
\`if (!getLocalTime(&timeInfo, 100)) return "";\`

- Loại: câu lệnh điều kiện.
- \`if\`: chỉ chạy phần sau nếu điều kiện đúng.
- \`getLocalTime(...)\`: thử lấy thời gian hiện tại.
- \`&timeInfo\`: dấu \`&\` lấy địa chỉ vùng nhớ của biến để hàm getLocalTime ghi dữ liệu vào đó.
- \`100\`: thời gian chờ tối đa theo mili giây.
- \`!\`: toán tử phủ định; biến kết quả thành ngược lại.
- Nếu không lấy được giờ thì \`return ""\` trả chuỗi rỗng và kết thúc hàm.
- Tác dụng: tránh gửi thời gian giả khi NTP chưa đồng bộ.

## Dòng 103
\`char buffer[25];\`

- Loại: khai báo mảng ký tự.
- \`char\`: kiểu một ký tự.
- \`buffer\`: tên mảng.
- \`[25]\`: dành 25 ô ký tự.
- Tác dụng: tạo vùng nhớ tạm để chứa chuỗi ngày giờ được định dạng.

## Dòng 104
\`strftime(buffer, sizeof(buffer), "%Y-%m-%dT%H:%M:%S.000Z", &timeInfo);\`

- Loại: gọi hàm thư viện.
- \`strftime\`: biến cấu trúc thời gian thành chuỗi theo mẫu.
- \`buffer\`: nơi ghi chuỗi kết quả.
- \`sizeof(buffer)\`: lấy kích thước vùng nhớ để tránh ghi vượt mảng.
- Chuỗi định dạng: \`%Y\` là năm, \`%m\` tháng, \`%d\` ngày, \`%H\` giờ, \`%M\` phút, \`%S\` giây.
- \`T\`: ký tự ngăn ngày và giờ trong ISO-8601.
- \`.000Z\`: phần mili giây cố định 000 và ký hiệu UTC.
- \`&timeInfo\`: địa chỉ cấu trúc chứa thời gian đầu vào.
- Tác dụng: tạo chuỗi như \`2026-12-28T10:30:00.000Z\`.

## Dòng 105
\`return String(buffer);\`

- Loại: trả về kết quả.
- \`String(buffer)\`: tạo đối tượng String từ mảng ký tự.
- Tác dụng: gửi chuỗi thời gian về nơi gọi hàm.

## Dòng 106
\`}\`

- Loại: đóng khối.
- Tác dụng: kết thúc hàm isoTimestamp.

## Dòng 107
Dòng trống: tách hàm thời gian khỏi hàm xác định mức điện relay.

## Dòng 108
\`int relayLevel(bool isOn) {\`

- Loại: khai báo hàm.
- \`int\`: hàm trả về số nguyên, ở đây là mức điện HIGH hoặc LOW.
- \`relayLevel\`: tên hàm, nghĩa là xác định mức chân relay.
- \`bool isOn\`: tham số đúng/sai cho biết muốn thiết bị bật hay tắt.
- \`{\`: bắt đầu thân hàm.
- Tác dụng: đổi trạng thái mong muốn ON/OFF thành mức điện phù hợp với loại relay.

## Dòng 109
\`if (RELAY_ACTIVE_LOW) return isOn ? LOW : HIGH;\`

- Loại: điều kiện kết hợp toán tử ba ngôi.
- \`if\`: kiểm tra cấu hình relay active LOW có bật không.
- \`RELAY_ACTIVE_LOW\`: macro cấu hình.
- \`return\`: trả mức điện và kết thúc hàm.
- \`isOn ? LOW : HIGH\`: toán tử ba ngôi; nếu isOn đúng thì trả LOW, nếu sai thì trả HIGH.
- Tác dụng: với relay kích LOW, bật relay bằng LOW và tắt relay bằng HIGH.

## Dòng 110
\`return isOn ? HIGH : LOW;\`

- Loại: câu lệnh trả về có toán tử ba ngôi.
- Đây là nhánh dành cho relay active HIGH.
- Nếu muốn bật thì trả HIGH; nếu muốn tắt thì trả LOW.
- Tác dụng: hỗ trợ cả hai kiểu relay mà không phải sửa các hàm điều khiển khác.

## Dòng 111
\`}\`

- Loại: dấu đóng khối.
- Tác dụng: kết thúc hàm relayLevel.

## Dòng 112
Dòng trống: tách hàm tính mức điện khỏi hàm ghi mức điện ra chân GPIO.

## Dòng 113
\`void applyActuators() {\`

- Loại: khai báo hàm.
- \`void\`: hàm không trả về kết quả.
- \`applyActuators\`: tên hàm, nghĩa là áp dụng trạng thái cho thiết bị chấp hành.
- \`()\`: không nhận tham số; hàm đọc các biến pumpOn và fanOn đã lưu.
- \`{\`: bắt đầu thân hàm.
- Tác dụng: cập nhật hai chân relay theo trạng thái bơm và quạt.

## Dòng 114
\`digitalWrite(PUMP_PIN, relayLevel(pumpOn));\`

- Loại: gọi hàm lồng nhau.
- \`digitalWrite\`: hàm Arduino ghi mức HIGH/LOW lên chân digital.
- \`PUMP_PIN\`: GPIO26 điều khiển relay máy bơm.
- \`relayLevel(pumpOn)\`: gọi hàm relayLevel để đổi trạng thái ON/OFF thành mức điện đúng.
- Dấu phẩy ngăn cách hai đối số của digitalWrite.
- Tác dụng: bật hoặc tắt relay máy bơm theo biến pumpOn.

## Dòng 115
\`digitalWrite(FAN_PIN, relayLevel(fanOn));\`

- Loại: gọi hàm lồng nhau.
- \`FAN_PIN\`: GPIO25 điều khiển relay quạt.
- \`relayLevel(fanOn)\`: đổi trạng thái quạt thành mức HIGH/LOW.
- Tác dụng: bật hoặc tắt relay quạt.

## Dòng 116
\`}\`

- Loại: dấu đóng khối.
- Tác dụng: kết thúc hàm applyActuators.

## Dòng 117
Dòng trống: ngăn cách phần điều khiển GPIO và phần gửi trạng thái lên MQTT.

## Dòng 118
\`void publishStatus() {\`

- Loại: khai báo hàm.
- \`void\`: không trả kết quả.
- \`publishStatus\`: gửi trạng thái thiết bị.
- Tác dụng: thông báo cho Backend biết ESP32 đang online và bơm/quạt đang ở trạng thái nào.

## Dòng 119
\`if (!mqttClient.connected()) return;\`

- Loại: điều kiện kiểm tra kết nối.
- \`mqttClient.connected()\`: phương thức kiểm tra MQTT client có đang kết nối broker không.
- \`!\`: phủ định kết quả.
- Nếu chưa kết nối thì return, dừng hàm ngay.
- Tác dụng: không gửi trạng thái vào một kết nối chưa tồn tại.

## Dòng 120
Dòng trống: phân tách điều kiện bảo vệ với phần tạo JSON.

## Dòng 121
\`JsonDocument doc;\`

- Loại: tạo đối tượng tài liệu JSON.
- \`JsonDocument\`: kiểu dữ liệu do ArduinoJson cung cấp.
- \`doc\`: tên đối tượng.
- Tác dụng: tạo vùng dữ liệu để thêm từng trường JSON như farmId, pumpOn và fanOn.

## Dòng 122
\`doc["schemaVersion"] = 1;\`

- Loại: gán giá trị cho trường JSON.
- \`doc["schemaVersion"]\`: truy cập phần tử có tên schemaVersion trong tài liệu JSON.
- \`=\`: gán.
- \`1\`: phiên bản cấu trúc dữ liệu số 1.
- Tác dụng: Backend biết thông điệp tuân theo schema v1.

## Dòng 123
\`doc["farmId"] = FARM_ID;\`

- Loại: gán trường JSON.
- \`farmId\`: tên trường định danh nông trại.
- \`FARM_ID\`: mã nông trại được cấu hình ở đầu chương trình.
- Tác dụng: gắn trạng thái thiết bị với đúng nông trại.

## Dòng 124
\`doc["deviceId"] = DEVICE_ID;\`

- Loại: gán trường JSON.
- Tác dụng: cho Backend biết thiết bị nào gửi trạng thái.

## Dòng 125
\`doc["source"] = DEVICE_SOURCE;\`

- Loại: gán trường JSON.
- Tác dụng: đánh dấu dữ liệu đến từ Wokwi hay ESP32 thật.

## Dòng 126
\`doc["online"] = true;\`

- Loại: gán giá trị bool.
- \`online\`: trường báo thiết bị có kết nối hay không.
- \`true\`: đang online.
- Tác dụng: Backend cập nhật trạng thái kết nối thiết bị.

## Dòng 127
\`doc["pumpOn"] = pumpOn;\`

- Loại: gán trường JSON từ biến.
- Tác dụng: đưa trạng thái máy bơm hiện tại vào thông điệp.

## Dòng 128
\`doc["fanOn"] = fanOn;\`

- Loại: gán trường JSON từ biến.
- Tác dụng: đưa trạng thái quạt hiện tại vào thông điệp.

## Dòng 129
\`const String recordedAt = isoTimestamp();\`

- Loại: khai báo biến hằng và gọi hàm.
- \`const\`: giá trị biến không đổi sau khi khởi tạo.
- \`String\`: kiểu chuỗi.
- \`recordedAt\`: tên biến lưu thời gian ghi nhận.
- \`=\`: gán kết quả bên phải.
- \`isoTimestamp()\`: gọi hàm tạo chuỗi thời gian.
- Tác dụng: lấy thời gian hiện tại một lần và giữ trong biến recordedAt.

## Dòng 130
\`if (recordedAt.length() > 0) doc["recordedAt"] = recordedAt;\`

- Loại: điều kiện và gọi phương thức.
- \`recordedAt.length()\`: phương thức trả số ký tự trong chuỗi.
- \`> 0\`: kiểm tra chuỗi có ít nhất một ký tự.
- Nếu có thời gian hợp lệ thì thêm trường recordedAt vào JSON.
- Nếu chuỗi rỗng thì bỏ qua trường này; Backend có thể dùng thời điểm nhận dữ liệu.
- Tác dụng: không gửi timestamp rỗng hoặc bịa giờ.

## Dòng 131
Dòng trống: tách phần nội dung JSON khỏi bước chuyển JSON thành chuỗi để gửi.

## Dòng 132
\`char payload[384];\`

- Loại: khai báo mảng ký tự.
- \`char\`: kiểu ký tự.
- \`payload\`: tên vùng chứa thông điệp.
- \`[384]\`: dành tối đa 384 ô ký tự.
- Tác dụng: tạo bộ đệm để chứa JSON sau khi tuần tự hóa.

## Dòng 133
\`serializeJson(doc, payload, sizeof(payload));\`

- Loại: gọi hàm thư viện.
- \`serializeJson\`: chuyển tài liệu JSON thành chuỗi JSON.
- \`doc\`: dữ liệu nguồn.
- \`payload\`: nơi ghi chuỗi kết quả.
- \`sizeof(payload)\`: giới hạn dung lượng vùng đệm để tránh ghi vượt bộ nhớ.
- Tác dụng: biến tài liệu JSON thành văn bản có thể gửi qua MQTT.

## Dòng 134
\`const String topic = topicFor("status");\`

- Loại: khai báo biến chuỗi hằng và gọi hàm.
- \`topic\`: tên biến lưu topic.
- \`topicFor("status")\`: tạo topic trạng thái bằng cách ghép prefix, farm, device và chữ status.
- Tác dụng: xác định đúng kênh MQTT để gửi trạng thái.

## Dòng 135
\`mqttClient.publish(topic.c_str(), payload, true);\`

- Loại: gọi phương thức MQTT.
- \`publish\`: gửi một thông điệp lên broker.
- \`topic.c_str()\`: chuyển String thành chuỗi C mà thư viện MQTT yêu cầu.
- \`payload\`: nội dung JSON.
- \`true\`: đặt retain; broker lưu lại thông điệp mới nhất để client khác vừa subscribe có thể nhận ngay trạng thái cuối.
- Tác dụng: gửi status retained lên MQTT.
- Lưu ý: đây là trạng thái, không phải lệnh điều khiển; topic status được giữ bản mới nhất.

## Dòng 136
\`}\`

- Loại: đóng khối.
- Tác dụng: kết thúc hàm publishStatus.

## Dòng 137
Dòng trống: tách hàm gửi trạng thái khỏi callback nhận lệnh MQTT.

## Phần 2 kết thúc tại dòng 137

Các dòng 138–150 sẽ được giải thích ở phần kế tiếp. Chưa được đánh dấu hoàn tất toàn bộ firmware.
