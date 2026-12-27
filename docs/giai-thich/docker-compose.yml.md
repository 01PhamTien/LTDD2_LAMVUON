- File nguồn: `docker-compose.yml`
- SHA nguồn: `1a4fa75bdee3ef7d10f191b4d2a0a7eacddc5aa3`
- Số dòng nguồn: 70

# Giải thích từng dòng: docker-compose.yml

Đây là file cấu hình. Nó không phải tất cả đều là câu lệnh JavaScript; các dòng YAML/JSON/Docker khai báo cách công cụ chạy dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `services:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 2 | `mongo:` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 3 | `image: mongo:8.0` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 4 | `restart: unless-stopped` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 5 | `environment:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 6 | `MONGO_INITDB_DATABASE: smartfarm` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 7 | `ports:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 8 | `- "27017:27017"` | Một phần tử trong danh sách YAML/JSON; ý nghĩa cụ thể phụ thuộc nhóm cấu hình đang chứa nó. |
| 9 | `volumes:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 10 | `- smartfarm_mongo_data:/data/db` | Một phần tử trong danh sách YAML/JSON; ý nghĩa cụ thể phụ thuộc nhóm cấu hình đang chứa nó. |
| 11 | `healthcheck:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 12 | `test: ["CMD", "mongosh", "--quiet", "--eval", "db.adminCommand('ping').ok"]` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 13 | `interval: 10s` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 14 | `timeout: 5s` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 15 | `retries: 5` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 16 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 17 | `backend:` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 18 | `build:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 19 | `context: ./backend` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 20 | `dockerfile: Dockerfile` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 21 | `restart: unless-stopped` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 22 | `environment:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 23 | `NODE_ENV: development` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 24 | `PORT: 3000` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 25 | `CORS_ORIGIN: "*"` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 26 | `DEFAULT_FARM_ID: ${DEFAULT_FARM_ID:-farm_01}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 27 | `DEFAULT_DEVICE_ID: ${DEFAULT_DEVICE_ID:-device_01}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 28 | `ALLOW_HTTP_INGEST: ${ALLOW_HTTP_INGEST:-true}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 29 | `MONGODB_URI: mongodb://mongo:27017/smartfarm` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 30 | `MQTT_URL: ${MQTT_URL:-}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 31 | `MQTT_USERNAME: ${MQTT_USERNAME:-}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 32 | `MQTT_PASSWORD: ${MQTT_PASSWORD:-}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 33 | `MQTT_TOPIC_PREFIX: ${MQTT_TOPIC_PREFIX:-smartfarm}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 34 | `FIREBASE_SERVICE_ACCOUNT_JSON: ${FIREBASE_SERVICE_ACCOUNT_JSON:-}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 35 | `ports:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 36 | `- "3000:3000"` | Một phần tử trong danh sách YAML/JSON; ý nghĩa cụ thể phụ thuộc nhóm cấu hình đang chứa nó. |
| 37 | `depends_on:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 38 | `mongo:` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 39 | `condition: service_healthy` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 40 | `healthcheck:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 41 | `test: ["CMD", "node", "-e", "fetch('http://127.0.0.1:3000/api/v1/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]` | Gửi HTTP request tới API để kiểm thử luồng tích hợp. |
| 42 | `interval: 15s` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 43 | `timeout: 5s` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 44 | `retries: 5` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 45 | `start_period: 10s` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 46 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 47 | `simulator:` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 48 | `build:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 49 | `context: ./backend` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 50 | `dockerfile: Dockerfile` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 51 | `command: ["npm", "run", "simulate"]` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 52 | `profiles: ["demo"]` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 53 | `restart: unless-stopped` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 54 | `environment:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 55 | `NODE_ENV: development` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 56 | `DEFAULT_FARM_ID: ${DEFAULT_FARM_ID:-farm_01}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 57 | `DEFAULT_DEVICE_ID: ${DEFAULT_DEVICE_ID:-device_01}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 58 | `MQTT_URL: ${MQTT_URL:-}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 59 | `MQTT_USERNAME: ${MQTT_USERNAME:-}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 60 | `MQTT_PASSWORD: ${MQTT_PASSWORD:-}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 61 | `MQTT_TOPIC_PREFIX: ${MQTT_TOPIC_PREFIX:-smartfarm}` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 62 | `SIMULATOR_API_URL: http://backend:3000/api/v1/telemetry` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 63 | `SIMULATOR_INTERVAL_MS: 5000` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 64 | `depends_on:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 65 | `backend:` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 66 | `condition: service_healthy` | Giá trị/câu lệnh cấu hình cho thành phần được mô tả ở các dòng cha; đọc cùng key cha để biết Docker, npm, CI hoặc test sử dụng nó ra sao. |
| 67 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |
| 68 | `volumes:` | Khóa YAML cấu hình Docker Compose: mô tả service, image/build, biến môi trường, cổng, phụ thuộc hoặc healthcheck. |
| 69 | `smartfarm_mongo_data:` | Dấu cú pháp mở/đóng object, array hoặc nhóm cấu hình; xác định phạm vi các thuộc tính con. |
| 70 | *(dòng trống)* | Dòng trống dùng để phân tách khối; không thực thi logic. |

**Đã lập mục giải thích cho 70 dòng vật lý.**