# Quy ước giữa game và cổng

Đây là nguồn chính thức cho mọi quy ước kỹ thuật giữa game và cổng. Ví dụ chạy được: `games/_template/`.

## File bắt buộc trong `games/<ten-game>/`

| File | Vai trò |
|---|---|
| `game.js` | Khai báo game với cổng |
| `index.html` | Trang chạy game, phải nạp `../../sdk/sdk.js` trước code của game |
| `README.md` | Mô tả game cho người và AI |

Các file khác tùy người làm game. Game mẫu tách `data.js` (nội dung), `main.js` (luật chơi) và `style.css`. Ảnh và âm thanh nên để trong `assets/`.

## `game.js`

File này chạy ở trang cổng, không chạy trong game. Chỉ gọi `registerGame`, không viết code khác.

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Có | Trùng tên thư mục |
| `title` | Có | Tên game |
| `desc` | Có | Một câu nói người chơi phải làm gì |
| `stage` | Có | Giai đoạn trong lộ trình, là một `id` trong `shell/stages.js`, ví dụ `'design'` |
| `kind` | Không | Thể loại, ví dụ `'Platformer'` |
| `cover` | Không | Hình minh họa trên thẻ game ở trang Lộ trình, là đường dẫn tính từ thư mục game, ví dụ `'assets/cover.svg'`. Nên dùng tỉ lệ 8:5, từ 640×400, không chứa chữ quan trọng |
| `icon` | Không | Một emoji, hiện thay hình minh họa khi game chưa có hình hoặc hình bị lỗi |
| `author` | Không | Người làm |

## Lệnh SDK

### `SkillLab.ready(start)`

Gọi một lần khi trang game đã nạp xong. `start` nhận `{ player, save }`:

- `player`: tên người chơi, dạng chuỗi. Người dùng tự nhập, nên hiển thị bằng `textContent`.
- `save`: giá trị của lần gọi `SkillLab.save` gần nhất, hoặc `null`.

Nếu sau 5 giây game chưa gọi `ready`, cổng hiện cảnh báo.

### `SkillLab.save(state)`

Lưu bài chơi dở, ghi đè lần lưu trước. `state` phải chuyển được sang JSON, nên không chứa hàm hay phần tử HTML.

- Gọi ngay khi trạng thái đổi. Người chơi có thể thoát bất cứ lúc nào và game không được báo trước.
- Không gọi trong từng khung hình của vòng lặp. Với platformer, lưu khi qua checkpoint hoặc qua màn.
- `SkillLab.save(null)` xóa bài chơi dở. `finish` không tự xóa.

### `SkillLab.finish({ score, maxScore, passed })`

Ghi một lượt chơi vào trang Tiến độ và Leaderboard. Gọi đúng một lần khi mỗi lượt kết thúc, kể cả khi thua.

- `score`, `maxScore`: số, với `0 <= score <= maxScore` và `maxScore > 0`. Sai thì SDK báo lỗi.
- `passed`: `true` nếu qua, `false` nếu chưa.
- Game không có điểm: gửi `score` là 1 hoặc 0, `maxScore: 1`.
- Kỷ lục là lượt có tỉ lệ `score / maxScore` cao nhất. Leaderboard quy tỉ lệ này về thang 100, nên `maxScore` lớn hay nhỏ không làm game được cộng nhiều điểm hơn.

Lệnh này không đóng game. Game tự hiện màn hình kết thúc của mình.

### `SkillLab.exit()`

Đóng game và về danh sách. Cổng luôn có sẵn nút quay lại, nên nút thoát trong game là tùy chọn.

## Khi mở riêng game

Mở thẳng `games/<ten-game>/index.html` thì bốn lệnh vẫn chạy: tên người chơi là "Người chơi thử", bài chơi dở lưu riêng, còn `finish` và `exit` hiện thông báo ở góc màn hình. Không cần viết code riêng cho trường hợp này.

## Giới hạn

- Không đọc hay sửa trang cổng qua `window.parent` hoặc `window.top`.
- Không dùng `localStorage` hay `sessionStorage`. Mọi game chung một vùng lưu trữ nên có thể ghi đè nhau.
- Khung chơi co giãn theo cửa sổ, nên game cần tự vừa với kích thước đó.
