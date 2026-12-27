- File nguồn: `.gitignore`
- SHA nguồn: `43e232dc4461f40c1f7daf46a4d42c2192fa9deb`
- Số dòng nguồn: 22

# Hướng dẫn đọc từng dòng: .gitignore

File này thuộc nhóm cấu hình/tài liệu. Không phải dòng nào cũng là lệnh chạy; bảng dưới giải thích vai trò từng dòng trong công cụ hoặc quy trình dự án.

| Dòng | Nội dung gốc | Giải thích |
|---:|---|---|
| 1 | `node_modules/` | Mẫu ignore: Git bỏ qua file/thư mục khớp mẫu này để không commit dependency, file sinh tự động hoặc secret. |
| 2 | `.env` | Mẫu ignore: Git bỏ qua file/thư mục khớp mẫu này để không commit dependency, file sinh tự động hoặc secret. |
| 3 | `.env.*` | Mẫu ignore: Git bỏ qua file/thư mục khớp mẫu này để không commit dependency, file sinh tự động hoặc secret. |
| 4 | `!.env.example` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 5 | `!.env.*.example` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 6 | `.expo/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 7 | `dist/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 8 | `build/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 9 | `coverage/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 10 | `.DS_Store` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 11 | `Thumbs.db` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 12 | `*.log` | Mẫu ignore: Git bỏ qua file/thư mục khớp mẫu này để không commit dependency, file sinh tự động hoặc secret. |
| 13 | `backend/node_modules/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 14 | `backend/firebase-service-account.json` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 15 | `mobile/node_modules/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 16 | `mobile/.expo/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 17 | `mobile/android/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 18 | `mobile/ios/` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 19 | `mobile/google-services.json` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 20 | `wokwi/secrets.h` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 21 | `wokwi/credentials.h` | Nội dung hướng dẫn/giải thích trong tài liệu; đọc cùng tiêu đề và đoạn liền kề để hiểu quy trình. |
| 22 | *(dòng trống)* | Dòng trống dùng để phân tách mục; không thực thi code. |

**Đã lập mục giải thích cho 22 dòng vật lý.**