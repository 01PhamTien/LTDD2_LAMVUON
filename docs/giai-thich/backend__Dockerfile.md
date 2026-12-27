- File nguồn: `backend/Dockerfile`
- SHA nguồn: `2bda8439d4fbf32d982f4372c19c877db45f0efb`
- Số dòng nguồn: 15

# Giải thích từng dòng: backend/Dockerfile

File này khai báo cấu hình build/runtime. Các dòng không phải JavaScript (JSON/Dockerfile) được giải thích theo cú pháp và vai trò cấu hình, không gọi nhầm chúng là hàm hay biến.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `FROM node:22.13.1-slim` | Chọn image nền Node.js cho container. |
| 2 | *(dòng trống)* | Dòng trống để phân tách cấu hình. |
| 3 | `ENV NODE_ENV=production` | Đặt biến môi trường mặc định bên trong image. |
| 4 | `WORKDIR /app` | Đặt thư mục làm việc của container. |
| 5 | *(dòng trống)* | Dòng trống để phân tách cấu hình. |
| 6 | `COPY package*.json ./` | Sao chép file/thư mục từ dự án vào image Docker. |
| 7 | `RUN npm install --omit=dev && npm cache clean --force` | Chạy lệnh trong quá trình build image. |
| 8 | *(dòng trống)* | Dòng trống để phân tách cấu hình. |
| 9 | `COPY src ./src` | Sao chép file/thư mục từ dự án vào image Docker. |
| 10 | `COPY scripts ./scripts` | Sao chép file/thư mục từ dự án vào image Docker. |
| 11 | *(dòng trống)* | Dòng trống để phân tách cấu hình. |
| 12 | `USER node` | Chạy ứng dụng bằng user được chỉ định thay vì root. |
| 13 | `EXPOSE 3000` | Khai báo cổng ứng dụng trong container. |
| 14 | `CMD ["npm", "start"]` | Lệnh mặc định chạy khi container khởi động. |
| 15 | *(dòng trống)* | Dòng trống để phân tách cấu hình. |

**Đã lập mục giải thích cho 15 dòng vật lý.**