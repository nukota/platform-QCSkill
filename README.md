# QC SkillLab: cổng mini-game

Cổng chứa nhiều mini-game luyện kỹ năng kiểm thử, xếp theo lộ trình của một quy trình kiểm thử thật. Mỗi game là một trang web nhỏ nằm trọn trong thư mục riêng, nên nhiều người làm song song mà không đụng code của nhau.

Đây là prototype: dữ liệu hardcode, không backend, không đăng nhập, không bước build. Danh sách game hiện có nằm trong `games/registry.js`.

## Chạy thử

Mở `index.html` bằng trình duyệt. Không cần cài gì.

Nếu game dùng `import` hoặc `fetch` file trong máy, trình duyệt sẽ chặn khi mở trực tiếp. Khi đó chạy `npx serve` trong thư mục này rồi mở địa chỉ được in ra.

## Cấu trúc

```
skilllab/
├── index.html          Trang cổng
├── shell/              Code của cổng: lộ trình, khung chơi, tiến độ, leaderboard
│   ├── stages.js       Các giai đoạn trong lộ trình
│   ├── fonts.css       Font chữ Dela Gothic One và Lexend, nhúng sẵn
│   ├── hero.svg        Hình ở đầu trang chủ và màn hình nhập tên
│   ├── covers.js       Danh sách hình minh họa cổng vẽ sẵn
│   └── covers/         Các hình đó, mỗi game một file SVG
├── sdk/
│   ├── sdk.js          Cầu nối giữa game và cổng
│   └── README.md       Quy ước giữa game và cổng
├── games/
│   ├── registry.js     Danh sách game hiện trên cổng
│   ├── _template/      Game mẫu, copy để bắt đầu
│   └── <ten-game>/     Mỗi game một thư mục
├── README.md           File này
├── AGENTS.md           Quy tắc cho AI viết code
└── CLAUDE.md           Trỏ Claude Code tới AGENTS.md
```

Cổng mở game trong `iframe`. CSS, biến và vòng lặp của game không ảnh hưởng cổng hay game khác, và dừng hẳn khi người chơi thoát.

## Lộ trình

Trang chủ xếp game theo 2 giai đoạn đang có game, khai báo trong `shell/stages.js`. Người chơi được chơi từ giai đoạn nào cũng được, không bị khóa.

Game hiện thành lưới 1 đến 4 cột tùy độ rộng màn hình, mỗi game một thẻ có hình minh họa. Các thẻ giai đoạn phía trên dùng để lọc. Hình lấy từ trường `cover` trong `game.js`, nếu không có thì lấy hình cổng vẽ sẵn trong `shell/covers/`, nếu vẫn không có thì hiện `icon`.

| Thứ tự | `stage` | Giai đoạn |
|---|---|---|
| 1 | `analysis` | Phân tích yêu cầu |
| 2 | `design` | Thiết kế kiểm thử |

Mỗi giai đoạn có màu riêng (`color` và `tint` trong `shell/stages.js`), dùng chung cho thẻ game, trang Tiến độ và thanh trên cùng khi chơi. Có game cho bước khác của quy trình, ví dụ thực thi hay báo lỗi, thì thêm một dòng vào file đó.

## Leaderboard

- Điểm một game là tỉ lệ `score / maxScore` của lượt tốt nhất, quy về thang 100. Điểm tổng cộng mọi game lại.
- Game không cần viết thêm code, chỉ cần gọi `SkillLab.finish`.
- Điểm lưu trong từng trình duyệt, nên bảng chỉ so được những người chơi trên cùng một máy và cùng trình duyệt. Xếp hạng giữa nhiều máy cần có backend.

## Thêm một game

1. Copy `games/_template/` thành `games/<ten-game>/`. Tên thư mục viết thường, không dấu, nối bằng gạch ngang, ví dụ `keo-tha-bug`.
2. Điền `README.md` trong thư mục đó: cách chơi, cách tính điểm, các màn.
3. Sửa `game.js`: đặt `id` trùng tên thư mục, điền `title`, `desc` và chọn `stage` theo bảng trên. Nên thêm hình minh họa bằng trường `cover`.
4. Thêm `'<ten-game>',` vào `games/registry.js`.
5. Viết game trong thư mục của mình. Dùng công nghệ nào cũng được, miễn theo [quy ước với cổng](sdk/README.md).

Nếu khai báo sai, trang chủ của cổng hiện tên game và lý do. Các game khác vẫn chạy bình thường.

## Quy tắc khi làm chung

- **Chỉ sửa trong thư mục game của mình.** Ngoại lệ duy nhất là thêm một dòng vào `games/registry.js`.
- **Không dùng code của game khác.** Cần thì copy sang thư mục mình.
- **Muốn đổi `shell/` hoặc `sdk/`:** báo cả nhóm trước, vì thay đổi ở đây ảnh hưởng mọi game.

## Trước khi báo xong

- [ ] Mở riêng `games/<ten-game>/index.html` thì chơi được.
- [ ] Mở từ cổng thì chơi được, chơi xong có kết quả ở trang Tiến độ và Leaderboard.
- [ ] Đang chơi dở, thoát ra rồi vào lại thì chơi tiếp được.
- [ ] Console của trình duyệt không có lỗi.
- [ ] `README.md` của game khớp với game hiện tại.
