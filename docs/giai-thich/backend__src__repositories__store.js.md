- File nguồn: `backend/src/repositories/store.js`
- SHA nguồn: `a73647d269d0bad854c303056e6f4c309992e1a4`
- Số dòng nguồn: 184

# Giải thích từng dòng: repositories/store.js

**Vai trò:** Đây là tầng lưu trữ trung gian. Các service gọi hàm trong file này thay vì phải biết dữ liệu đang nằm trong MongoDB hay RAM.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { randomUUID } from "node:crypto";\` | Lấy hàm tạo mã định danh duy nhất của Node.js, dùng tạo _id cho dữ liệu RAM. |
| 2 | \`import mongoose from "mongoose";\` | Lấy Mongoose để kiểm tra kết nối và truy vấn MongoDB. |
| 3 | \`import { Reading } from "../models/reading.model.js";\` | Lấy model bản ghi cảm biến. |
| 4 | \`import { Device } from "../models/device.model.js";\` | Lấy model thiết bị. |
| 5 | \`import { Alert } from "../models/alert.model.js";\` | Lấy model cảnh báo. |
| 6 | *(trống)* | Dòng định dạng phân cách import và bộ nhớ tạm. |
| 7 | \`const memory = { readings: [], alerts: [], devices: new Map() };\` | Tạo kho RAM: readings và alerts là mảng; devices là Map để tra thiết bị theo key nhanh. Dữ liệu RAM mất khi Backend tắt. |
| 8 | \`const mongoReady = () => mongoose.connection.readyState === 1;\` | Hàm mũi tên kiểm tra Mongoose readyState bằng 1, tức đã kết nối MongoDB. |
| 9 | \`const toPlain = (value) => value && typeof value.toObject === "function" ? value.toObject() : value;\` | Nếu value có phương thức toObject thì chuyển document Mongoose thành object JavaScript thường; nếu không thì giữ nguyên. |
| 10 | \`const clampLimit = (value, fallback = 50) => Math.min(Math.max(Number(value) || fallback, 1), 200);\` | Chuẩn hóa limit: đổi thành số, dùng fallback nếu rỗng/sai; Math.max ép tối thiểu 1; Math.min giới hạn tối đa 200. |
| 11 | *(trống)* | Phân cách helper và hàm lưu reading. |
| 12 | \`export async function saveReading(data) {\` | Hàm bất đồng bộ lưu một bản ghi cảm biến; export để service khác gọi. |
| 13 | \`  const entry = { ...data, _id: randomUUID(), receivedAt: data.receivedAt || new Date() };\` | Sao chép data, tạo _id mới và đặt receivedAt nếu chưa có. Các trường viết sau spread sẽ ghi đè trường cùng tên trong data. |
| 14 | \`  memory.readings.unshift(entry);\` | Thêm bản ghi mới vào đầu mảng RAM để bản mới nhất đứng trước. |
| 15 | \`  memory.readings.length = Math.min(memory.readings.length, 1000);\` | Cắt độ dài mảng tối đa 1000; nếu nhiều hơn thì bỏ các phần tử cuối cũ nhất. |
| 16 | \`  if (mongoReady()) {\` | Nếu MongoDB đang kết nối thì thử lưu bền vững. |
| 17 | \`    try {\` | Bắt đầu vùng có thể phát sinh lỗi database. |
| 18 | \`      return toPlain(await Reading.create(data));\` | Tạo document Reading trong MongoDB, chờ xong, chuyển thành object thường rồi trả về. |
| 19 | \`    } catch (error) {\` | Bắt lỗi khi MongoDB ghi thất bại. |
| 20 | \`      console.warn(..., error.message);\` | Ghi cảnh báo; hệ thống vẫn có bản entry trong RAM để dự phòng. |
| 21 | \`    }\` | Đóng catch. |
| 22 | \`  }\` | Đóng điều kiện MongoDB. |
| 23 | \`  return entry;\` | Trả bản ghi RAM nếu MongoDB không có hoặc ghi thất bại. |
| 24 | \`}\` | Đóng saveReading. |
| 25 | *(trống)* | Tách hàm lưu và hàm liệt kê. |
| 26 | \`export async function listReadings({ farmId, deviceId, limit = 50 } = {}) {\` | Hàm nhận object filter; nếu không truyền object thì dùng {}. limit mặc định 50. |
| 27 | \`  const safeLimit = clampLimit(limit);\` | Ép limit vào khoảng 1–200 để tránh truy vấn quá lớn. |
| 28 | \`  if (mongoReady()) {\` | Ưu tiên đọc MongoDB nếu đang kết nối. |
| 29 | \`    const query = {};\` | Tạo object điều kiện truy vấn ban đầu rỗng. |
| 30 | \`    if (farmId) query.farmId = farmId;\` | Nếu có farmId thì thêm điều kiện lọc farm. |
| 31 | \`    if (deviceId) query.deviceId = deviceId;\` | Nếu có deviceId thì thêm điều kiện lọc thiết bị. |
| 32 | \`    try {\` | Bắt lỗi truy vấn. |
| 33 | \`      return (await Reading.find(query).sort({ recordedAt: -1 }).limit(safeLimit).lean()).map(toPlain);\` | Tìm document theo query; sort recordedAt -1 nghĩa mới nhất trước; limit giới hạn số dòng; lean trả object nhẹ thay vì document Mongoose; map(toPlain) chuẩn hóa từng phần tử. |
| 34 | \`    } catch (error) {\` | Bắt lỗi đọc MongoDB. |
| 35 | \`      console.warn(..., error.message);\` | Ghi cảnh báo và chuyển sang fallback RAM. |
| 36 | \`    }\` | Đóng catch. |
| 37 | \`  }\` | Đóng if MongoDB. |
| 38 | \`  return memory.readings.filter((item) =>\` | Lọc mảng RAM theo điều kiện. filter giữ lại phần tử mà callback trả true. |
| 39 | \`    (!farmId || item.farmId === farmId) && (!deviceId || item.deviceId === deviceId)\` | Nếu không yêu cầu farm/device thì bỏ qua bộ lọc tương ứng; nếu có thì phải khớp. && yêu cầu cả hai điều kiện. |
| 40 | \`  ).slice(0, safeLimit);\` | Đóng filter rồi lấy từ phần tử 0 đến trước safeLimit. |
| 41 | \`}\` | Đóng listReadings. |
| 42 | *(trống)* | Tách nhóm readings khỏi nhóm thiết bị. |
| 43 | \`export async function upsertDevice(data) {\` | Hàm tạo hoặc cập nhật thiết bị. Upsert = update nếu có, insert nếu chưa có. |
| 44 | \`  const existing = memory.devices.get(data.deviceId) || {};\` | Lấy thiết bị cũ trong Map; nếu chưa có thì dùng object rỗng. |
| 45 | \`  const merged = {\` | Bắt đầu tạo object trạng thái sau khi gộp. |
| 46 | \`    ...existing,\` | Sao chép trường cũ trước. |
| 47 | \`    ...data,\` | Sao chép dữ liệu mới sau; trường mới ghi đè trường cũ cùng tên. |
| 48 | \`    _id: existing._id || randomUUID(),\` | Giữ _id cũ nếu đã có; nếu chưa thì tạo UUID. |
| 49 | \`    updatedAt: new Date()\` | Ghi thời điểm cập nhật hiện tại. |
| 50 | \`  };\` | Đóng object merged. |
| 51 | \`  if (data.lastSeenAt) merged.lastSeenAt = data.lastSeenAt;\` | Nếu lần gọi có lastSeenAt thì dùng đúng thời điểm đó. |
| 52 | \`  else if (!existing.lastSeenAt && data.online !== false) merged.lastSeenAt = new Date();\` | Nếu chưa từng có lastSeenAt và dữ liệu không báo offline thì khởi tạo thời điểm nhìn thấy. |
| 53 | \`  memory.devices.set(data.deviceId, merged);\` | Ghi object đã gộp vào Map theo key deviceId. |
| 54 | \`  if (mongoReady()) {\` | Nếu MongoDB sẵn sàng thì thử ghi vào database. |
| 55 | \`    try {\` | Bắt lỗi thao tác Mongo. |
| 56 | \`      const doc = await Device.findOneAndUpdate(\` | Tìm một document và cập nhật; nếu chưa có có thể tạo mới. |
| 57 | \`        { deviceId: data.deviceId },\` | Điều kiện tìm theo deviceId. |
| 58 | \`        { $set: { ...data, updatedAt: new Date() } },\` | Toán tử MongoDB $set cập nhật các trường data và updatedAt. |
| 59 | \`        { new: true, upsert: true, setDefaultsOnInsert: true }\` | new:true trả document sau cập nhật; upsert:true tạo nếu chưa có; setDefaultsOnInsert áp dụng giá trị mặc định schema khi tạo mới. |
| 60 | \`      );\` | Đóng lời gọi findOneAndUpdate. |
| 61 | \`      return toPlain(doc);\` | Chuyển document thành object thường và trả về. |
| 62 | \`    } catch (error) {\` | Bắt lỗi MongoDB. |
| 63 | \`      console.warn(..., error.message);\` | Ghi log và tiếp tục dùng bản merged trong RAM. |
| 64 | \`    }\` | Đóng catch. |
| 65 | \`  }\` | Đóng if. |
| 66 | \`  return merged;\` | Trả trạng thái thiết bị RAM nếu Mongo không dùng được. |
| 67 | \`}\` | Đóng upsertDevice. |
| 68 | *(trống)* | Tách hàm upsert khỏi hàm lấy một thiết bị. |
| 69 | \`export async function getDevice(deviceId, farmId) {\` | Hàm lấy một thiết bị theo mã; farmId là bộ lọc bổ sung tùy chọn. |
| 70 | \`  if (mongoReady()) {\` | Ưu tiên truy vấn MongoDB. |
| 71 | \`    try {\` | Bắt lỗi truy vấn. |
| 72 | \`      const query = { deviceId };\` | Tạo điều kiện truy vấn; shorthand tương đương deviceId: deviceId. |
| 73 | \`      if (farmId) query.farmId = farmId;\` | Thêm điều kiện farm nếu được truyền. |
| 74 | \`      const doc = await Device.findOne(query).lean();\` | Tìm một document theo query; lean trả object thường. |
| 75 | \`      if (doc) return toPlain(doc);\` | Nếu tìm thấy thì chuyển thành object thường và trả ngay. |
| 76 | \`    } catch (error) {\` | Bắt lỗi Mongo. |
| 77 | \`      console.warn(..., error.message);\` | Ghi cảnh báo, sau đó sẽ thử RAM. |
| 78 | \`    }\` | Đóng catch. |
| 79 | \`  }\` | Đóng if MongoDB. |
| 80 | \`  const item = memory.devices.get(deviceId);\` | Lấy thiết bị từ Map RAM. |
| 81 | \`  return item && (!farmId || item.farmId === farmId) ? item : null;\` | Nếu có item và farm không được lọc hoặc khớp farm thì trả item; ngược lại trả null. |
| 82 | \`}\` | Đóng getDevice. |
| 83 | *(trống)* | Tách lấy một thiết bị khỏi liệt kê thiết bị. |
| 84 | \`export async function listDevices(farmId) {\` | Hàm lấy danh sách thiết bị, có thể lọc theo farm. |
| 85 | \`  if (mongoReady()) {\` | Nếu MongoDB kết nối thì đọc database trước. |
| 86 | \`    try {\` | Bắt lỗi. |
| 87 | \`      return (await Device.find(farmId ? { farmId } : {}).sort({ deviceId: 1 }).lean()).map(toPlain);\` | Nếu có farmId thì lọc theo farm, nếu không query tất cả; sort deviceId tăng dần; lean lấy object nhẹ; map chuẩn hóa. |
| 88 | \`    } catch (error) {\` | Bắt lỗi đọc. |
| 89 | \`      console.warn(..., error.message);\` | Ghi log và fallback RAM. |
| 90 | \`    }\` | Đóng catch. |
| 91 | \`  }\` | Đóng if. |
| 92 | \`  return [...memory.devices.values()].filter((item) => !farmId || item.farmId === farmId);\` | Lấy tất cả value trong Map, dùng spread chuyển iterator thành mảng rồi lọc theo farm nếu có. |
| 93 | \`}\` | Đóng listDevices. |
| 94 | *(trống)* | Tách hàm thiết bị khỏi nhóm cảnh báo. |
| 95 | \`export async function createAlert(data) {\` | Hàm tạo cảnh báo mới. |
| 96 | \`  const entry = { ...data, _id: randomUUID(), createdAt: data.createdAt || new Date(), status: data.status || "open" };\` | Sao chép dữ liệu; tạo UUID; dùng createdAt được truyền hoặc hiện tại; dùng status được truyền hoặc open. |
| 97 | \`  memory.alerts.unshift(entry);\` | Thêm cảnh báo mới lên đầu mảng RAM. |
| 98 | \`  memory.alerts.length = Math.min(memory.alerts.length, 500);\` | Giới hạn RAM tối đa 500 cảnh báo gần nhất. |
| 99 | \`  if (mongoReady()) {\` | Nếu MongoDB sẵn sàng thì thử lưu. |
| 100 | \`    try {\` | Bắt lỗi lưu. |
| 101 | \`      return toPlain(await Alert.create(data));\` | Tạo document Alert, chờ lưu, đổi sang object thường rồi trả. |
| 102 | \`    } catch (error) {\` | Bắt lỗi. |
| 103 | \`      console.warn(..., error.message);\` | Ghi log lỗi Mongo. |
| 104 | \`    }\` | Đóng catch. |
| 105 | \`  }\` | Đóng if. |
| 106 | \`  return entry;\` | Trả cảnh báo trong RAM nếu không lưu Mongo được. |
| 107 | \`}\` | Đóng createAlert. |
| 108 | *(trống)* | Tách tạo cảnh báo khỏi tìm cảnh báo gần đây. |
| 109 | \`export async function findRecentAlert({ farmId, deviceId, type, since }) {\` | Hàm tìm cảnh báo gần đây theo farm, device, type và mốc thời gian since. |
| 110 | \`  const cached = memory.alerts.find((item) =>\` | Dùng find tìm phần tử đầu tiên trong mảng RAM thỏa callback. |
| 111 | \`    item.farmId === farmId && item.deviceId === deviceId && item.type === type &&\` | So sánh farm, thiết bị và loại cảnh báo phải khớp. && yêu cầu tất cả đúng. |
| 112 | \`    item.status === "open" && new Date(item.createdAt).getTime() >= since.getTime()\` | Chỉ xét cảnh báo còn mở và thời điểm tạo không cũ hơn since. getTime đổi Date thành mili giây để so sánh. |
| 113 | \`  );\` | Đóng callback và lời gọi find. |
| 114 | \`  if (cached) return cached;\` | Nếu tìm thấy trong RAM thì trả ngay, không cần hỏi Mongo. |
| 115 | \`  if (mongoReady()) {\` | Nếu chưa có cache và Mongo sẵn sàng thì truy vấn database. |
| 116 | \`    try {\` | Bắt lỗi truy vấn. |
| 117 | \`      const doc = await Alert.findOne({\` | Tìm một cảnh báo phù hợp trong Mongo. |
| 118 | \`        farmId, deviceId, type, status: "open", createdAt: { $gte: since }\` | Điều kiện bằng các định danh và status; $gte nghĩa createdAt lớn hơn hoặc bằng since. |
| 119 | \`      }).sort({ createdAt: -1 }).lean();\` | Ưu tiên mới nhất trước, trả object lean. |
| 120 | \`      if (doc) return toPlain(doc);\` | Nếu có kết quả thì chuyển object và trả. |
| 121 | \`    } catch (error) {\` | Bắt lỗi. |
| 122 | \`      console.warn(..., error.message);\` | Ghi cảnh báo lỗi tìm kiếm. |
| 123 | \`    }\` | Đóng catch. |
| 124 | \`  }\` | Đóng if. |
| 125 | \`  return null;\` | Không tìm thấy thì trả null. |
| 126 | \`}\` | Đóng findRecentAlert. |
| 127 | *(trống)* | Tách tìm cảnh báo khỏi liệt kê cảnh báo. |
| 128 | \`export async function listAlerts({ farmId, deviceId, status, limit = 50 } = {}) {\` | Hàm lấy danh sách cảnh báo, nhận bộ lọc và limit mặc định 50. |
| 129 | \`  const safeLimit = clampLimit(limit);\` | Giới hạn số kết quả an toàn từ 1 đến 200. |
| 130 | \`  if (mongoReady()) {\` | Ưu tiên đọc Mongo. |
| 131 | \`    const query = {};\` | Tạo object filter rỗng. |
| 132 | \`    if (farmId) query.farmId = farmId;\` | Thêm điều kiện farm khi có. |
| 133 | \`    if (deviceId) query.deviceId = deviceId;\` | Thêm điều kiện device khi có. |
| 134 | \`    if (status) query.status = status;\` | Thêm điều kiện trạng thái khi có. |
| 135 | \`    try {\` | Bắt lỗi đọc database. |
| 136 | \`      return (await Alert.find(query).sort({ createdAt: -1 }).limit(safeLimit).lean()).map(toPlain);\` | Tìm theo query, sắp xếp mới nhất trước, giới hạn kết quả, lấy object lean và chuẩn hóa. |
| 137 | \`    } catch (error) {\` | Bắt lỗi. |
| 138 | \`      console.warn(..., error.message);\` | Ghi log lỗi và fallback RAM. |
| 139 | \`    }\` | Đóng catch. |
| 140 | \`  }\` | Đóng if Mongo. |
| 141 | \`  return memory.alerts.filter((item) =>\` | Lọc cảnh báo trong mảng RAM. |
| 142 | \`    (!farmId || item.farmId === farmId) &&\` | Không truyền farm thì không lọc farm; có truyền thì phải khớp. |
| 143 | \`    (!deviceId || item.deviceId === deviceId) &&\` | Tương tự với deviceId. |
| 144 | \`    (!status || item.status === status)\` | Tương tự với status. |
| 145 | \`  ).slice(0, safeLimit);\` | Lấy tối đa safeLimit cảnh báo đầu tiên sau khi lọc. |
| 146 | \`}\` | Đóng listAlerts. |
| 147 | *(trống)* | Tách liệt kê khỏi xác nhận cảnh báo. |
| 148 | \`export async function acknowledgeAlert(alertId) {\` | Hàm đánh dấu một cảnh báo đã được người dùng xác nhận. |
| 149 | \`  const cached = memory.alerts.find((item) => String(item._id) === String(alertId));\` | Tìm trong RAM theo id; String chuyển hai phía về chuỗi để so sánh thống nhất. |
| 150 | \`  if (cached) {\` | Nếu tìm thấy bản ghi RAM thì cập nhật. |
| 151 | \`    cached.status = "acknowledged";\` | Đổi trạng thái thành acknowledged. |
| 152 | \`    cached.acknowledgedAt = new Date();\` | Lưu thời điểm xác nhận hiện tại. |
| 153 | \`  }\` | Đóng if. |
| 154 | \`  if (mongoReady()) {\` | Nếu Mongo sẵn sàng thì cập nhật database. |
| 155 | \`    try {\` | Bắt lỗi cập nhật. |
| 156 | \`      const doc = await Alert.findByIdAndUpdate(\` | Tìm document theo _id và cập nhật. |
| 157 | \`        alertId,\` | ID cảnh báo cần cập nhật. |
| 158 | \`        { $set: { status: "acknowledged", acknowledgedAt: new Date() } },\` | MongoDB $set đổi status và thời điểm xác nhận. |
| 159 | \`        { new: true }\` | Yêu cầu trả document sau khi cập nhật. |
| 160 | \`      ).lean();\` | Kết thúc truy vấn và trả object lean. |
| 161 | \`      if (doc) return toPlain(doc);\` | Nếu tìm thấy trong Mongo thì trả kết quả. |
| 162 | \`    } catch (error) {\` | Bắt lỗi Mongo. |
| 163 | \`      console.warn(..., error.message);\` | Ghi log lỗi. |
| 164 | \`    }\` | Đóng catch. |
| 165 | \`  }\` | Đóng if. |
| 166 | \`  return cached || null;\` | Nếu có bản RAM thì trả; không thì null. |
| 167 | \`}\` | Đóng acknowledgeAlert. |
| 168 | *(trống)* | Tách xử lý cảnh báo khỏi push token. |
| 169 | \`export async function addPushToken({ farmId, deviceId, token }) {\` | Hàm đăng ký token thông báo cho thiết bị, nhận object ba trường. |
| 170 | \`  const device = await getDevice(deviceId, farmId);\` | Tìm thiết bị hiện tại để giữ token đã có. |
| 171 | \`  const tokens = [...new Set([...(device?.pushTokens || []), token])];\` | Lấy token cũ nếu có, thêm token mới; Set loại trùng; spread chuyển Set thành mảng. Optional chaining tránh lỗi khi device không có. |
| 172 | \`  return upsertDevice({\` | Gọi lưu/cập nhật thiết bị với danh sách token mới và trả Promise đó về caller. |
| 173 | \`    farmId, deviceId, pushTokens: tokens,\` | Truyền định danh và danh sách token. |
| 174 | \`    source: device?.source || "mobile"\` | Giữ source cũ; nếu chưa có thiết bị thì gán nguồn mobile. |
| 175 | \`  });\` | Đóng object và lời gọi upsertDevice. |
| 176 | \`}\` | Đóng addPushToken. |
| 177 | *(trống)* | Tách thêm token khỏi xóa token lỗi. |
| 178 | \`export async function removePushTokens({ farmId, deviceId, tokens }) {\` | Hàm loại bỏ danh sách token không còn hợp lệ. |
| 179 | \`  const device = await getDevice(deviceId, farmId);\` | Lấy thiết bị để đọc token hiện tại. |
| 180 | \`  if (!device) return null;\` | Không có thiết bị thì không thể sửa, trả null. |
| 181 | \`  const remaining = (device.pushTokens || []).filter((token) => !tokens.includes(token));\` | Lọc giữ token không nằm trong danh sách cần xóa. includes kiểm tra có tồn tại; ! đảo kết quả. |
| 182 | \`  return upsertDevice({ farmId, deviceId, pushTokens: remaining, source: device.source });\` | Lưu lại danh sách token còn hợp lệ, giữ source hiện tại. |
| 183 | \`}\` | Đóng removePushTokens. |
| 184 | *(trống cuối file)* | Dòng định dạng kết thúc file. |

**Đã giải thích toàn bộ các dòng của file nguồn này theo số dòng ở tiêu đề.**