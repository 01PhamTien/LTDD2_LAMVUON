# Sổ tay JavaScript và React Native dùng trong Smart Farm

Tài liệu này giải thích những cú pháp lặp đi lặp lại trong dự án. Học phần này trước sẽ giúp đọc các bảng chú giải theo dòng nhanh hơn.

## 1. Khai báo biến

| Cú pháp | Tên gọi | Giải thích |
|---|---|---|
| \`const x = 10\` | Hằng | Không thể gán lại x; phù hợp giá trị không cần đổi. |
| \`let x = 10\` | Biến có thể gán lại | Có thể gán x = 20 sau đó. |
| \`var x\` | Kiểu khai báo cũ | Có phạm vi hoạt động khác let/const; dự án hiện ưu tiên const/let. |

Lưu ý: const khóa việc gán lại biến, không tự làm object/array bên trong bất biến. Object vẫn có thể được sửa thuộc tính nếu không freeze.

## 2. Kiểu dữ liệu

- String: văn bản, ví dụ \`"farm_01"\`.
- Number: số, ví dụ \`27\`, \`3.5\`.
- Boolean: đúng/sai, chỉ có \`true\` hoặc \`false\`.
- Array: danh sách, ví dụ \`[1, 2, 3]\`.
- Object: nhóm cặp key/value, ví dụ \`{ pumpOn: true }\`.
- null: cố ý không có giá trị.
- undefined: chưa được gán giá trị.
- Promise: đại diện kết quả của một công việc bất đồng bộ sẽ hoàn thành trong tương lai.

## 3. Toán tử cần nhận diện

| Ký hiệu | Tên | Ý nghĩa |
|---|---|---|
| \`=\` | Gán | Đưa giá trị bên phải vào biến/thuộc tính bên trái. |
| \`===\` | So sánh nghiêm ngặt | So sánh cả kiểu và giá trị. |
| \`!==\` | Khác nghiêm ngặt | Phủ định của ===. |
| \`>\`, \`<\`, \`>=\`, \`<=\` | So sánh | So sánh lớn/nhỏ. |
| \`&&\` | AND | Hai điều kiện đều phải đúng. |
| \`||\` | OR | Chỉ cần một vế đúng; cũng thường dùng chọn giá trị dự phòng. |
| \`!\` | NOT | Đảo true thành false và ngược lại. |
| \`?\` và \`:\` | Toán tử ba ngôi | \`condition ? A : B\` chọn A nếu đúng, B nếu sai. |
| \`??\` | Nullish coalescing | Chọn vế phải chỉ khi vế trái là null/undefined. |
| \`...\` | Spread | Trải phần tử/thuộc tính của array/object sang cấu trúc khác. |
| \`?.\` | Optional chaining | Truy cập thuộc tính an toàn nếu phần trước có thể null/undefined. |
| \`=>\` | Arrow function | Cách viết hàm mũi tên, thường dùng callback. |

## 4. Hàm, tham số và đối số

\`\`\`javascript
function add(a, b) {
  return a + b;
}
const result = add(2, 3);
\`\`\`

- \`function\`: từ khóa khai báo hàm.
- \`add\`: tên hàm.
- \`a, b\`: tham số (parameter), tên chỗ nhận dữ liệu.
- \`2, 3\`: đối số (argument), giá trị thực tế truyền khi gọi.
- \`return\`: trả kết quả về nơi gọi.
- \`add(2, 3)\`: gọi hàm.

## 5. Arrow function và callback

\`\`\`javascript
const double = (number) => number * 2;
items.map((item) => item.name);
\`\`\`

Arrow function là một hàm. Callback là hàm được truyền vào một hàm khác để hàm đó gọi sau này. Trong ví dụ map, callback chạy một lần cho từng item.

## 6. Array methods

- \`map\`: biến đổi từng phần tử và trả mảng mới.
- \`filter\`: chỉ giữ phần tử thỏa điều kiện.
- \`find\`: tìm phần tử đầu tiên thỏa điều kiện.
- \`forEach\`: chạy callback trên từng phần tử, không tạo mảng kết quả mới.
- \`some\`: kiểm tra có ít nhất một phần tử thỏa.
- \`reduce\`: gộp nhiều phần tử thành một kết quả.
- \`includes\`: kiểm tra có giá trị trong mảng/chuỗi không.
- \`slice\`: lấy một đoạn mà không sửa mảng gốc.
- \`sort\`: sắp xếp mảng tại chỗ, có thể làm thay đổi mảng gốc.

Ví dụ Smart Farm:
\`alerts.filter((item) => item.status === "open")\` lấy các cảnh báo chưa xử lý.

## 7. Object

\`\`\`javascript
const device = { deviceId: "device_01", pumpOn: true };
device.pumpOn;
device["pumpOn"];
\`\`\`

- Object chứa nhiều thuộc tính.
- \`device.pumpOn\` truy cập bằng tên thuộc tính viết trực tiếp.
- \`device["pumpOn"]\` truy cập bằng chuỗi; có thể dùng biến làm key: \`device[field]\`.
- \`{ deviceId }\` là property shorthand, tương đương \`{ deviceId: deviceId }\`.
- Destructuring \`const { deviceId, pumpOn } = device\` lấy thuộc tính ra thành biến.

## 8. Bất đồng bộ: Promise, async, await

\`\`\`javascript
async function load() {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}
\`\`\`

- fetch cần thời gian vì phải gửi request qua mạng.
- Promise là lời hứa sẽ có kết quả hoặc lỗi sau này.
- async làm hàm trả về Promise.
- await chờ Promise hoàn tất bên trong hàm async.
- try/catch bắt lỗi.
- finally chạy dù thành công hay thất bại.
- Promise.all chạy nhiều Promise đồng thời và chờ tất cả.

## 9. Module import/export

- \`export function fn() {}\`: export có tên; import phải dùng \`import { fn }\`.
- \`export default App\`: export mặc định; import có thể đặt tên tùy ý, ví dụ \`import App from "./App"\`.
- \`import "dotenv/config"\`: import để module tự thực hiện việc khởi tạo, không lấy giá trị cụ thể.

## 10. React component, JSX và props

Component là hàm trả JSX:
\`\`\`jsx
function Greeting({ name }) {
  return <Text>Xin chào {name}</Text>;
}
\`\`\`

- \`Greeting\`: component.
- \`name\`: prop được component cha truyền vào.
- \`<Text>...\`: JSX mô tả giao diện.
- \`{name}\`: chèn biểu thức JavaScript vào JSX.
- \`<Greeting name="An" />\`: gọi component và truyền prop.

## 11. State và Hooks

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

- useState là Hook tạo state.
- count là giá trị hiện tại.
- setCount là hàm cập nhật.
- 0 là giá trị ban đầu.
- Gọi setCount(1) yêu cầu React render lại để hiển thị giá trị mới.

\`useEffect(() => { ...; return cleanup; }, [dependency])\`:
- Effect chạy sau render khi dependency thay đổi.
- Dependency []: chạy khi component mount; cleanup khi unmount.
- Cleanup dùng hủy timer, listener, subscription.
- Không gọi Hook trong if/loop/hàm lồng; Hook phải được gọi ở đầu component/custom Hook.

\`useRef(initialValue)\` giữ một object có thuộc tính .current qua các lần render; đổi .current không làm render.

## 12. React Native component thường gặp

- View: khối bố cục.
- Text: chữ.
- Pressable: vùng nhấn.
- ScrollView: vùng cuộn.
- Image: ảnh.
- Switch: công tắc.
- SafeAreaView: vùng an toàn tránh tai thỏ/cạnh màn hình.
- StyleSheet.create: tạo style.
- props \`style\`: nhận object style hoặc mảng style.
- Trong mảng style, style phía sau có thể ghi đè thuộc tính cùng tên phía trước.

## 13. Cách đọc một dòng code

Khi gặp dòng mới, hãy tự hỏi theo thứ tự:
1. Đây là khai báo, lời gọi hàm, điều kiện, vòng lặp, JSX hay cấu hình?
2. Tên biến/hàm/component là gì?
3. Kiểu dữ liệu hoặc giá trị đầu vào là gì?
4. Toán tử/phương thức đang làm gì?
5. Dữ liệu đi vào từ đâu và kết quả được dùng ở đâu?
6. Dòng này ảnh hưởng giao diện, Backend, MQTT hay thiết bị nào?

**Mục tiêu:** không học thuộc từng dòng; hiểu cú pháp để tự đọc được những dòng tương tự.
