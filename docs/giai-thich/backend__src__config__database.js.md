- File nguồn: `backend/src/config/database.js`
- SHA nguồn: `23d2ec4c9d3aef1c6be2238ba2f0f87667f1d405`
- Số dòng nguồn: 19

# Giải thích từng dòng: database.js

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import mongoose from "mongoose";\` | Nạp Mongoose, thư viện giúp Node.js kết nối và thao tác MongoDB. |
| 2 | \`import { env } from "./env.js";\` | Lấy cấu hình môi trường, đặc biệt là chuỗi kết nối mongoUri. |
| 3 | *(trống)* | Dòng định dạng. |
| 4 | \`export async function connectDatabase() {\` | Khai báo hàm bất đồng bộ và export. async cho phép await khi kết nối mạng. |
| 5 | \`  if (!env.mongoUri) {\` | Kiểm tra có chuỗi kết nối MongoDB không. Dấu ! nghĩa là không có/giá trị rỗng. |
| 6 | \`    console.log("[MongoDB] Chua cau hinh MONGODB_URI, su dung in-memory store.");\` | In thông báo rằng không có MongoDB URL nên dự án dùng bộ nhớ tạm trong RAM. |
| 7 | \`    return false;\` | Kết thúc hàm và trả false để báo không kết nối database. |
| 8 | \`  }\` | Đóng khối if. |
| 9 | *(trống)* | Tách nhánh không cấu hình khỏi nhánh thử kết nối. |
| 10 | \`  try {\` | Bắt đầu vùng thử kết nối, vì thao tác mạng có thể lỗi. |
| 11 | \`    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 });\` | Gọi Mongoose kết nối URL. await chờ kết quả. serverSelectionTimeoutMS giới hạn 5 giây để tìm server MongoDB phù hợp. |
| 12 | \`    console.log("[MongoDB] Da ket noi.");\` | Ghi log khi kết nối thành công. |
| 13 | \`    return true;\` | Trả true để báo đã kết nối. |
| 14 | \`  } catch (error) {\` | Nếu kết nối lỗi, nhận đối tượng lỗi trong biến error. |
| 15 | \`    console.error("[MongoDB] Khong the ket noi, tiep tuc bang in-memory store:", error.message);\` | In lỗi và nói hệ thống tiếp tục dùng bộ nhớ RAM. error.message là phần mô tả lỗi. |
| 16 | \`    return false;\` | Báo kết nối thất bại bằng false, nhưng không làm server dừng ngay. |
| 17 | \`  }\` | Đóng khối catch/try. |
| 18 | \`}\` | Đóng hàm connectDatabase. |
| 19 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Lưu ý:** in-memory store chỉ giữ dữ liệu trong RAM; khởi động lại Backend có thể mất dữ liệu. MongoDB mới là nơi lưu bền vững.