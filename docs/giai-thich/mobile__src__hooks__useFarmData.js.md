- File nguồn: `mobile/src/hooks/useFarmData.js`
- SHA nguồn: `57c4d88315fde3f5d9aa393468e44cf47d5b68d2`
- Số dòng nguồn: 75

# Giải thích từng dòng: mobile/src/hooks/useFarmData.js

**Vai trò:** Đây là bộ quản lý dữ liệu dùng chung cho các màn hình. Nó tải tổng quan, cảm biến, cảnh báo; tự làm mới định kỳ; gửi lệnh điều khiển và xác nhận cảnh báo.

| Dòng | Code | Giải thích |
|---:|---|---|
| 1 | \`import { useCallback, useEffect, useState } from "react";\` | Lấy ba React Hooks. useState lưu dữ liệu; useEffect chạy việc phụ khi component được hiển thị/thay đổi; useCallback giữ ổn định tham chiếu hàm giữa các lần render. |
| 2 | \`import { farmApi } from "../api/client";\` | Lấy các hàm gọi Backend đã được gom trong farmApi. |
| 3 | \`import { REFRESH_INTERVAL_MS } from "../config";\` | Lấy chu kỳ làm mới dữ liệu, tính bằng mili giây. |
| 4 | \`import { demoAlerts, demoOverview, demoReadings } from "../data/demoData";\` | Lấy dữ liệu mẫu để App vẫn có nội dung hiển thị khi chưa kết nối Backend. |
| 5 | *(trống)* | Phân cách import và custom hook. |
| 6 | \`export function useFarmData() {\` | Khai báo và export custom hook. Tên bắt đầu bằng use để tuân theo quy tắc đặt tên React Hook. Hook gom logic dữ liệu cho nhiều màn hình dùng. |
| 7 | \`  const [overview, setOverview] = useState(demoOverview);\` | Gọi useState tạo state overview và hàm cập nhật setOverview. Ban đầu dùng tổng quan demo. Mỗi lần setOverview chạy, React lên lịch render lại giao diện dùng state. |
| 8 | \`  const [readings, setReadings] = useState(demoReadings);\` | State readings lưu danh sách số đo cảm biến; ban đầu là dữ liệu mẫu. |
| 9 | \`  const [alerts, setAlerts] = useState(demoAlerts);\` | State alerts lưu danh sách cảnh báo. |
| 10 | \`  const [connected, setConnected] = useState(false);\` | State boolean báo App có gọi Backend thành công không; ban đầu false. |
| 11 | \`  const [usingDemoData, setUsingDemoData] = useState(true);\` | State cho biết dữ liệu đang hiển thị là dữ liệu mẫu hay dữ liệu thật từ API. |
| 12 | \`  const [error, setError] = useState("");\` | State lưu nội dung lỗi nếu request thất bại; ban đầu chuỗi rỗng. |
| 13 | \`  const [loading, setLoading] = useState(true);\` | State báo lần tải đầu tiên đang diễn ra. |
| 14 | \`  const [refreshing, setRefreshing] = useState(false);\` | State báo người dùng đang kéo để làm mới hoặc yêu cầu refresh. |
| 15 | \`  const [lastUpdated, setLastUpdated] = useState(null);\` | State lưu thời điểm cập nhật thành công gần nhất; null nghĩa là chưa cập nhật lần nào. |
| 16 | *(trống)* | Tách state khỏi hàm tải dữ liệu. |
| 17 | \`  const refresh = useCallback(async (showRefresh = false) => {\` | Tạo hàm refresh bất đồng bộ và giữ tham chiếu ổn định bằng useCallback. showRefresh mặc định false, cho biết có hiển thị trạng thái đang refresh hay không. |
| 18 | \`    if (showRefresh) setRefreshing(true);\` | Nếu caller yêu cầu hiển thị refresh thì cập nhật state refreshing=true. |
| 19 | \`    try {\` | Bắt đầu vùng xử lý có thể phát sinh lỗi khi gọi API. |
| 20 | \`      const results = await Promise.all([\` | Chạy nhiều Promise đồng thời và chờ tất cả hoàn tất. results là mảng kết quả theo đúng thứ tự Promise trong mảng. |
| 21 | \`        farmApi.getOverview(),\` | Gửi request lấy tổng quan nông trại. |
| 22 | \`        farmApi.getReadings(),\` | Đồng thời gửi request lấy lịch sử cảm biến. |
| 23 | \`        farmApi.getAlerts()\` | Đồng thời gửi request lấy cảnh báo. |
| 24 | \`      ]);\` | Đóng mảng và Promise.all. Nếu một request reject, Promise.all reject và nhảy sang catch. |
| 25 | \`      setOverview(results[0]);\` | Lấy phần tử đầu tiên (overview) và cập nhật state. |
| 26 | \`      setReadings(results[1] || []);\` | Cập nhật readings; nếu kết quả null/undefined thì dùng mảng rỗng. |
| 27 | \`      setAlerts(results[2] || []);\` | Cập nhật alerts; nếu không có thì dùng mảng rỗng. |
| 28 | \`      setConnected(true);\` | Đánh dấu kết nối Backend thành công. |
| 29 | \`      setUsingDemoData(false);\` | Đánh dấu không còn dùng dữ liệu mẫu. |
| 30 | \`      setError("");\` | Xóa lỗi cũ vì request lần này thành công. |
| 31 | \`      setLastUpdated(new Date());\` | Lưu thời gian hiện tại làm thời điểm cập nhật mới nhất. |
| 32 | \`    } catch (requestError) {\` | Nếu bất kỳ request trong Promise.all lỗi, nhận lỗi ở requestError. |
| 33 | \`      setConnected(false);\` | Đánh dấu hiện không gọi được Backend. |
| 34 | \`      setUsingDemoData(true);\` | Đánh dấu App đang ở chế độ dữ liệu mẫu. |
| 35 | \`      setError(requestError.message || "Không thể kết nối Backend.");\` | Lưu nội dung lỗi; nếu không có message thì dùng câu dự phòng. |
| 36 | \`    } finally {\` | finally luôn chạy dù try thành công hay catch có lỗi. Dùng để dọn trạng thái tải. |
| 37 | \`      setLoading(false);\` | Tắt trạng thái tải ban đầu. |
| 38 | \`      setRefreshing(false);\` | Tắt trạng thái refresh. |
| 39 | \`    }\` | Đóng khối try/catch/finally. |
| 40 | \`  }, []);\` | Đóng hàm callback và gọi useCallback với dependency array rỗng. Nghĩa là refresh giữ cùng tham chiếu giữa các lần render vì không phụ thuộc state/props bên ngoài. |
| 41 | *(trống)* | Tách định nghĩa refresh khỏi effect tự chạy. |
| 42 | \`  useEffect(() => {\` | Khai báo effect chạy sau khi React render component. |
| 43 | \`    refresh(false);\` | Khi hook được dùng lần đầu, gọi refresh nhưng không bật chỉ báo kéo làm mới. |
| 44 | \`    const timer = setInterval(() => refresh(false), REFRESH_INTERVAL_MS);\` | Tạo timer lặp: cứ mỗi REFRESH_INTERVAL_MS thì gọi refresh. Callback mũi tên thực hiện việc tải lại. |
| 45 | \`    return () => clearInterval(timer);\` | Hàm return trong effect là cleanup. Khi component bỏ đi hoặc effect chạy lại, clearInterval hủy timer để tránh nhiều timer chạy chồng nhau. |
| 46 | \`  }, [refresh]);\` | Dependency array có refresh. Khi refresh thay đổi tham chiếu thì effect được chạy lại; vì useCallback giữ ổn định nên thường chỉ thiết lập một timer. |
| 47 | *(trống)* | Tách effect tự refresh khỏi các hàm thao tác người dùng. |
| 48 | \`  const sendControl = useCallback(async (payload) => {\` | Tạo hàm ổn định để gửi lệnh điều khiển. payload có thể là {pumpOn:true} hoặc {fanOn:false}. |
| 49 | \`    const result = await farmApi.controlDevice(payload);\` | Gọi API điều khiển và chờ Backend nhận lệnh. result là phản hồi của API. |
| 50 | \`    await refresh(false);\` | Sau khi gửi lệnh, tải lại dữ liệu để cập nhật trạng thái thiết bị trên App. |
| 51 | \`    return result;\` | Trả kết quả API về cho component gọi sendControl. |
| 52 | \`  }, [refresh]);\` | Đóng callback; refresh nằm trong dependency vì được dùng bên trong hàm. |
| 53 | *(trống)* | Tách điều khiển thiết bị khỏi xác nhận cảnh báo. |
| 54 | \`  const acknowledge = useCallback(async (alertId) => {\` | Tạo hàm bất đồng bộ xác nhận cảnh báo; alertId là mã cảnh báo cần cập nhật. |
| 55 | \`    const result = await farmApi.acknowledgeAlert(alertId);\` | Gọi API PATCH xác nhận cảnh báo và chờ kết quả. |
| 56 | \`    await refresh(false);\` | Tải lại dữ liệu sau khi xác nhận để danh sách cảnh báo phản ánh trạng thái mới. |
| 57 | \`    return result;\` | Trả kết quả xác nhận cho màn hình. |
| 58 | \`  }, [refresh]);\` | Đóng callback và khai báo dependency. |
| 59 | *(trống)* | Tách các hàm thao tác khỏi object kết quả của hook. |
| 60 | \`  return {\` | Hook trả về object để component nhận các state và hàm. |
| 61 | \`    overview,\` | Trả dữ liệu tổng quan. Property shorthand nghĩa là overview: overview. |
| 62 | \`    readings,\` | Trả danh sách số đo cảm biến. |
| 63 | \`    alerts,\` | Trả danh sách cảnh báo. |
| 64 | \`    connected,\` | Trả trạng thái kết nối Backend. |
| 65 | \`    usingDemoData,\` | Trả cờ đang dùng dữ liệu mẫu hay dữ liệu thật. |
| 66 | \`    error,\` | Trả thông báo lỗi hiện tại. |
| 67 | \`    loading,\` | Trả trạng thái tải lần đầu. |
| 68 | \`    refreshing,\` | Trả trạng thái đang refresh. |
| 69 | \`    lastUpdated,\` | Trả thời điểm cập nhật gần nhất. |
| 70 | \`    refresh,\` | Trả hàm để màn hình chủ động tải lại dữ liệu. |
| 71 | \`    sendControl,\` | Trả hàm gửi lệnh bơm/quạt. |
| 72 | \`    acknowledge\` | Trả hàm xác nhận cảnh báo; không có dấu phẩy vì là phần tử cuối object. |
| 73 | \`  };\` | Đóng object được trả về và kết thúc câu lệnh return. |
| 74 | \`}\` | Đóng hàm useFarmData. |

## Giải thích các khái niệm React quan trọng

- **State:** dữ liệu component cần nhớ; thay đổi state làm React render lại.
- **Hook:** hàm đặc biệt của React bắt đầu bằng use, cho phép component dùng state/effect.
- **useEffect:** chạy việc phụ như gọi API, tạo timer; cleanup dọn timer.
- **useCallback:** giữ tham chiếu hàm ổn định, tránh tạo hàm mới không cần thiết ở mỗi render.
- **Promise.all:** chạy nhiều request đồng thời; chỉ thành công khi tất cả Promise thành công.
- **async/await:** viết code bất đồng bộ theo cách dễ đọc hơn chuỗi .then().

| 75 | *(dòng trống cuối file)* | Dòng trống cuối file: không thực thi lệnh; chỉ kết thúc file. |

**Đã giải thích 75 dòng vật lý, bao gồm dòng trống cuối file, của phiên bản nguồn được ghi trong tiêu đề.**