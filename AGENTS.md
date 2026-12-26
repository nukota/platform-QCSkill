# Hướng dẫn cho AI

Cổng mini-game luyện kỹ năng kiểm thử. HTML, CSS và JavaScript thuần, không build, không backend, dữ liệu hardcode. Mỗi game nằm trong `games/<ten-game>/` và chạy trong `iframe`.

## Đọc trước khi code

1. `README.md`: cấu trúc dự án và các bước thêm game.
2. `sdk/README.md`: quy ước bắt buộc giữa game và cổng.
3. `games/<ten-game>/README.md`: luật chơi của game được giao. Đây là yêu cầu cần làm theo.

## Phạm vi được sửa

| Việc được giao | Được sửa | Không sửa |
|---|---|---|
| Làm hoặc sửa một game | `games/<ten-game>/`, và một dòng của game đó trong `games/registry.js` | `shell/`, `sdk/`, `index.html`, `_template/`, game khác |
| Sửa cổng hoặc SDK | `shell/`, `sdk/`, `index.html` | Thư mục game, trừ `_template/` khi quy ước thay đổi |

Nếu việc được giao cần sửa ngoài phạm vi, dừng lại và nói rõ lý do với người dùng.

## Quy tắc

- Không tự nghĩ ra game mới hay luật chơi mới. `README.md` của game còn trống hoặc chưa rõ thì hỏi người dùng.
- Giao tiếp với cổng chỉ qua `SkillLab.ready`, `save`, `finish`, `exit`. Không dùng `localStorage`, `window.parent`, `window.top`.
- `stage` của game do người dùng chọn. Chưa biết thì hỏi, không tự thêm giai đoạn mới vào `shell/stages.js`.
- `game.js` chỉ chứa một lời gọi `registerGame({...})`.
- Nội dung màn chơi để trong `data.js`, luật chơi để trong `main.js`.
- Giữ cho game chạy được khi mở file trực tiếp: dùng thẻ `<script src>` thường, không dùng `import` hay `fetch` file cục bộ. Nếu bắt buộc phải dùng, ghi vào `README.md` của game.
- Thư viện ngoài đặt trong thư mục của game đó và ghi tên, phiên bản vào `README.md` của game.
- Chữ hiển thị cho người chơi và tài liệu viết bằng tiếng Việt. Tên biến và hàm viết bằng tiếng Anh.
- Đổi luật chơi, cách tính điểm hay cấu trúc dữ liệu thì cập nhật `README.md` của game cùng lúc.
- Đổi SDK thì cập nhật `sdk/README.md` và `_template/` cùng lúc.

## Kiểm tra trước khi báo xong

Chạy danh sách "Trước khi báo xong" trong `README.md` bằng trình duyệt thật. Mục nào chưa kiểm tra được thì nói rõ, không báo là đã đạt.
