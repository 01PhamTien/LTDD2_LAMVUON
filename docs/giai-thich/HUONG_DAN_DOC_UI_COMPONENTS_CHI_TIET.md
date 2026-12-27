# Giải thích chi tiết mobile/src/components/ui.js

- File nguồn: \`mobile/src/components/ui.js\`
- SHA nguồn: \`16c7395c6ab58f58997d432508da5e0cb6f01009\`
- Tổng số dòng nguồn: 345
- Mục tiêu: hiểu được component dùng chung và cách mỗi prop ảnh hưởng đến giao diện.

## 1. COLORS — bảng màu dùng chung (dòng 4–30)

\`export const COLORS = { ... }\` tạo object và export để màn hình khác import.

Mỗi dòng dạng \`green: "#2F855A"\` là một thuộc tính object:
- Phần trước dấu \`:\` là tên thuộc tính (key).
- Phần sau là giá trị (value), ở đây là mã màu HEX.
- Dấu phẩy ngăn cách thuộc tính với thuộc tính kế tiếp.
- \`COLORS.green\` lấy màu xanh chính.
- \`COLORS.greenSoft\` lấy màu nền xanh nhạt.
- \`COLORS.greenBorder\` lấy màu viền xanh nhạt.

Các nhóm màu:
- background/surface: màu nền màn hình và thẻ.
- green: trạng thái bình thường/thành công.
- amber: cảnh báo cần chú ý.
- red: lỗi/nguy hiểm.
- blue: thông tin/nước.
- sakura: màu phụ trang trí.
- muted/border: chữ phụ và đường viền.

Không phải hàm hay kiểu dữ liệu riêng; đây là object JavaScript chứa các chuỗi màu.

## 2. cardShadow(color, opacity) — bóng đổ theo nền tảng (dòng 32–45)

\`export function cardShadow(color = "#6E5238", opacity = 0.08)\`:
- \`export\`: cho phép file khác import.
- \`function\`: khai báo hàm.
- \`cardShadow\`: tên hàm.
- \`color\`: tham số màu bóng; mặc định nâu.
- \`opacity\`: độ đậm bóng; mặc định 0.08 (8%).
- \`return\`: trả kết quả.

\`Platform.select({...})\` chọn object style theo hệ điều hành:
- \`ios\`: shadowColor đặt màu bóng; shadowOffset đặt độ lệch ngang/dọc; shadowOpacity đặt độ mờ; shadowRadius đặt độ lan.
- \`android\`: elevation là độ cao tạo bóng theo cơ chế Android.
- \`default: {}\`: nền tảng khác thì trả object rỗng.

Ví dụ \`cardShadow(COLORS.blue, 0.12)\` tạo bóng xanh nhẹ trên thẻ.

## 3. Card — khung nội dung tái sử dụng (dòng 47–59)

\`Card({ children, style })\` nhận hai props:
- children: nội dung nằm giữa thẻ mở/đóng khi dùng Card.
- style: kiểu dáng bổ sung từ màn hình cha.

Component trả một View. Thuộc tính style là mảng:
1. styles.card: kiểu nền, viền, bo góc, padding mặc định.
2. cardShadow(): thêm bóng.
3. style: kiểu do nơi gọi truyền vào.

React Native gộp các style trong mảng; phần sau có thể ghi đè thuộc tính trùng ở phần trước. \`{children}\` chèn nội dung con vào trong Card.

Ví dụ:
\`<Card style={{ backgroundColor: "white" }}><Text>Xin chào</Text></Card>\`
Text trở thành children.

## 4. ScreenScroll — màn hình có thể cuộn và kéo làm mới (dòng 61–78)

Props:
- children: toàn bộ nội dung màn hình.
- refreshing: boolean báo đang tải lại.
- onRefresh: hàm chạy khi người dùng kéo xuống.

\`ScrollView\` là vùng cuộn:
- showsVerticalScrollIndicator=false: ẩn thanh cuộn dọc.
- contentContainerStyle=styles.scrollContent: style cho vùng chứa nội dung, không phải từng item riêng.
- refreshControl: gắn thành phần RefreshControl để hỗ trợ pull-to-refresh.

RefreshControl:
- refreshing={Boolean(refreshing)}: chuẩn hóa thành true/false; true thì hiển thị vòng xoay.
- onRefresh={onRefresh}: kéo xuống thì gọi callback cha truyền vào.
- tintColor/colors: màu vòng xoay trên iOS/Android.

\`{children}\` là nội dung thực tế của màn hình. Đóng ScrollView kết thúc vùng cuộn.

Luồng: người dùng kéo xuống → RefreshControl gọi onRefresh → App gọi data.refresh(true) → hook gọi API → refreshing đổi false khi hoàn tất.

## 5. SectionTitle — tiêu đề một khu vực (dòng 80–101)

Props: title, subtitle, icon, action, onAction.

- View styles.sectionHeader: hàng tiêu đề.
- View flex:1: vùng chữ chiếm phần còn lại.
- View flexDirection row: icon và title nằm ngang.
- \`{icon ? <Text ...>{icon}</Text> : null}\`: chỉ hiện icon nếu icon có giá trị.
- Text styles.sectionTitle: hiển thị tiêu đề.
- \`{subtitle ? ... : null}\`: chỉ hiện phụ đề khi có.
- \`{action ? (...) : null}\`: chỉ tạo nút phụ nếu có action.
- Pressable: vùng bấm.
- onPress={onAction}: khi nhấn, gọi hàm cha truyền xuống.
- hitSlop={10}: mở rộng vùng nhận chạm thêm 10 đơn vị quanh nút.
- style={({ pressed }) => [...]}: callback style nhận trạng thái pressed; khi đang nhấn thì giảm opacity.
- \`{action} ›\`: nội dung nút.

Ví dụ: SectionTitle của Dashboard có action "Biểu đồ"; onAction chuyển sang tab sensors.

## 6. Pill — nhãn trạng thái (dòng 103–125)

Props:
- label: chữ hiển thị.
- tone: loại màu, mặc định green.
- dot: có hiện chấm màu không, mặc định false.
- style: style bổ sung.

\`tones\` là object ánh xạ tên tone sang bộ màu nền/chữ/viền.
\`tones[tone]\` truy cập thuộc tính bằng tên nằm trong biến tone.
\`|| tones.gray\` dùng màu xám nếu tone không tồn tại.
\`selected\` là bộ màu đã chọn.

View style là mảng:
- styles.pill: kích thước, bo góc, padding.
- object backgroundColor/borderColor lấy từ selected.
- style: cho phép màn hình ghi đè.

\`dot ? <View .../> : null\` chỉ vẽ chấm tròn khi dot=true.
Text hiển thị label với màu selected.color.

## 7. ProgressBar — thanh tiến độ (dòng 127–134)

Props có giá trị mặc định:
- value=0: giá trị hiện tại.
- max=100: giá trị tối đa.
- color: màu phần đã đạt.
- trackColor: màu nền thanh.
- height=7: chiều cao.

\`pct = Math.max(0, Math.min(100, (Number(value) / (max || 100)) * 100))\`:
1. Number(value) đổi đầu vào sang số.
2. Chia max để tính tỷ lệ.
3. Nhân 100 để ra phần trăm.
4. Math.min(100, ...) chặn không vượt 100%.
5. Math.max(0, ...) chặn không nhỏ hơn 0%.
6. max || 100 tránh chia cho 0 hoặc giá trị falsy.

View ngoài là đường nền full width. View trong có width dạng chuỗi \`"45%"\`, biểu thị phần trăm đã đạt. \`overflow: "hidden"\` giữ phần bên trong không tràn ra ngoài góc bo.

Ví dụ value=30, max=100 → pct=30 → phần màu dài 30%.

## 8. MetricCard — thẻ số đo cảm biến (dòng 136–177)

Props:
- icon: biểu tượng.
- label: tên số đo.
- value: giá trị hiển thị.
- unit: đơn vị.
- tone: bộ màu.
- note: lời giải thích ngắn.
- progress: giá trị dùng vẽ thanh.
- progressMax: mức tối đa, mặc định 100.

\`palette\` ánh xạ tone sang màu accent, nền và viền.
\`chosen = palette[tone] || palette.green\`: lấy màu tương ứng; nếu tone lạ thì xanh.
\`isAlert = tone === "red"\`: xác định thẻ có ở trạng thái cảnh báo đỏ không.

View ngoài:
- styles.metricCard tạo thẻ.
- cardShadow(chosen.accent, 0.08) tạo bóng theo màu chủ đạo.
- isAlert && {...} chỉ thêm style đỏ khi cảnh báo.

Icon wrap chứa icon. MetricDot là chấm trang trí cùng màu accent.
Text label hiển thị tên cảm biến.
View theo hàng ngang chứa value và unit.
\`{unit ? ... : null}\`: không có unit thì không tạo Text đơn vị.
\`{progress !== undefined ? ... : null}\`: chỉ hiện thanh nếu prop progress đã được truyền. So sánh undefined khác với 0; giá trị 0 vẫn có thể hiện thanh 0%.
ProgressBar nhận progress, progressMax, accent và nền theo tone.
\`{note ? ... : null}\`: chỉ hiện ghi chú khi có nội dung.

## 9. ActionButton — nút bấm dùng chung (dòng 179–207)

Props:
- label: nội dung nút.
- onPress: callback khi nhấn.
- variant: kiểu màu; mặc định primary.
- disabled: khóa nút; mặc định false.
- icon: biểu tượng tùy chọn.
- style: style bổ sung.

\`variants\` ánh xạ primary/secondary/sakura/danger sang màu nền, chữ và viền.
\`chosen = variants[variant] || variants.primary\`: lấy bộ màu, fallback primary.

Pressable:
- onPress: hành động khi nhấn.
- disabled: nếu true thì nút không nhận tương tác.
- style callback nhận pressed.
- backgroundColor/borderColor chuyển sang màu xám khi disabled.
- \`pressed && !disabled && {...}\`: khi đang nhấn và không bị khóa thì thu nhỏ 0.98 và giảm opacity.
- style ở cuối cho phép nơi gọi tùy chỉnh.

Bên trong có View căn giữa theo hàng. Icon chỉ xuất hiện khi prop icon có giá trị. Text hiển thị label; màu chữ đổi xám khi disabled.

## 10. formatTime và formatClock (dòng 209–221)

Hai hàm đều nhận value có thể là chuỗi ngày giờ hoặc Date.

formatTime:
1. Nếu không có value, trả "--:--".
2. new Date(value) chuyển dữ liệu thành Date.
3. date.getTime() lấy mili giây; Number.isNaN kiểm tra ngày có hợp lệ không.
4. Nếu không hợp lệ trả "--:--".
5. toLocaleString("vi-VN", options) định dạng ngày và giờ theo tiếng Việt; hiển thị giờ, phút, ngày, tháng.

formatClock làm tương tự nhưng chỉ hiển thị giờ và phút bằng toLocaleTimeString.

Ví dụ:
- formatTime("2026-12-28T10:30:00Z") → chuỗi có giờ và ngày.
- formatClock(...) → chỉ giờ:phút.

## 11. StyleSheet — giải thích các nhóm style (dòng 223–344)

\`StyleSheet.create({...})\` tạo object style để React Native kiểm tra và tối ưu style.

| Nhóm | Các thuộc tính | Tác dụng |
|---|---|---|
| card | backgroundColor, borderRadius, padding, borderWidth, borderColor | Nền, bo góc, khoảng đệm và viền cho Card. |
| scrollContent | paddingHorizontal, paddingTop, paddingBottom, gap | Khoảng cách nội dung trong ScrollView. |
| sectionHeader | flexDirection, alignItems, justifyContent | Tiêu đề và nút hành động nằm ngang, căn giữa và tách hai đầu. |
| sectionTitle | color, fontSize, fontWeight, letterSpacing | Kiểu chữ tiêu đề. |
| sectionSubtitle | color, fontSize, marginTop, fontWeight | Chữ phụ nhỏ hơn bên dưới. |
| sectionActionBtn | backgroundColor, padding, borderRadius, borderWidth | Nền và vùng bấm của action nhỏ. |
| sectionActionText | color, fontSize, fontWeight | Chữ trong action. |
| pill | alignSelf, flexDirection, gap, borderRadius, padding, borderWidth | Hình nhãn bo tròn, tự rộng theo nội dung. |
| pillDot | width, height, borderRadius | Chấm tròn màu trong Pill. |
| pillText | fontSize, fontWeight | Chữ nhãn. |
| metricCard | width, backgroundColor, borderRadius, padding, border, gap | Thẻ số đo chiếm khoảng 48.2% hàng để thường có hai thẻ một hàng. |
| metricIconWrap | width, height, borderRadius, alignment, borderWidth | Khung icon. |
| metricDot | width, height, borderRadius | Chấm màu nhỏ. |
| metricLabel/value/unit/note | color, fontSize, fontWeight, marginTop, lineHeight | Phân cấp chữ tên số đo, giá trị, đơn vị và ghi chú. |
| actionBtn | borderRadius, padding, alignment, borderWidth | Kích thước và căn giữa nút bấm. |
| actionBtnText | fontWeight, fontSize | Kiểu chữ nút. |

### Thuật ngữ Flexbox

- \`flexDirection: "row"\`: xếp con ngang; mặc định column là xếp dọc.
- \`alignItems\`: căn con theo trục phụ.
- \`justifyContent\`: phân phối con theo trục chính.
- \`flex: 1\`: cho phép vùng chiếm phần không gian còn lại.
- \`gap\`: khoảng cách giữa các con.
- \`padding\`: khoảng cách bên trong; \`margin\`: khoảng cách bên ngoài.
- \`borderRadius\`: độ bo góc; \`overflow: "hidden"\`: cắt phần tràn.
- \`fontWeight: "900"\`: chữ rất đậm; fontSize là cỡ chữ.

## 12. Luồng sử dụng trong dự án

DashboardScreen và SensorsScreen dùng MetricCard/ProgressBar để hiển thị cảm biến. DevicesScreen và SettingsScreen dùng Card, Pill, ActionButton. Tất cả màn hình dùng ScreenScroll để cuộn và kéo làm mới. Nhờ các component dùng chung, thay đổi giao diện một lần có thể áp dụng cho nhiều màn hình.
