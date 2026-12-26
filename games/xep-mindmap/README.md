# Xếp hàng Mindmap

- **Người làm:** chưa ghi
- **Thể loại:** xếp thẻ kiểu ngăn xếp
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** phân rã nghiệp vụ theo object để vẽ mindmap

## Cách chơi

Mỗi object nghiệp vụ là một thùng hàng, mỗi thông tin trong requirement là một thẻ trên băng chuyền. Người chơi đọc requirement, rồi điều khiển robot xếp lần lượt từng thẻ vào thùng của object mà thẻ đó mô tả. Khi sửa, chỉ chuyển được thẻ **trên cùng** của mỗi thùng.

| Thao tác | Chuột, cảm ứng | Bàn phím |
|---|---|---|
| Di chuyển robot | | `←` `→` |
| Xếp thẻ robot đang cầm | Kéo thẻ rồi thả vào thùng | `↓` hoặc `Space`, hoặc phím số để thả thẳng vào thùng đó |
| Sửa thẻ đã xếp | Kéo thẻ trên cùng sang thùng khác, lúc nào cũng được | `↑` để gắp thẻ trên cùng, chỉ khi đã hết thẻ trong hàng đợi |
| Xem lại requirement | Nút **Xem requirement** | `R` |

Xếp hết thẻ thì hiện nút **Chốt**. Trong lúc xếp, game không báo đúng sai.

## Thắng, thua và tính điểm

- **Qua một bài khi:** đúng từ 70% số thẻ (`DATA.passRate`).
- **Thua khi:** không có. Không giới hạn thời gian, sức chứa hay số lần chuyển thẻ.
- **Điểm một bài:** số thẻ nằm đúng thùng lúc bấm **Chốt**.
- **Điểm gửi cổng sau mỗi lần Chốt:** `score` là tổng điểm tốt nhất của mọi bài, `maxScore` là tổng số thẻ của mọi bài (hiện là 21). `passed` là `true` khi mọi bài đều qua. Vì vậy người chỉ chơi một bài không được trọn điểm.

Màn tổng kết hiện số thẻ đúng của từng thùng và mindmap chuẩn, kèm lựa chọn sai của người chơi.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 4 thùng, 9 thẻ | Xong |
| 2 | Thanh toán hóa đơn điện: 3 thùng, 12 thẻ | Xong |

## Dữ liệu và file

- `data.js`: `DATA.levels` là danh sách bài. Thêm bài bằng cách thêm một phần tử:
  - `id`, `title`: mã và tên bài. Không đổi `id` sau khi đã có người chơi, vì điểm tốt nhất lưu theo `id`.
  - `requirement`: mỗi phần tử là một đoạn văn.
  - `bins`: các thùng, gồm `id`, `name`, và `main: true` cho object chính. Tối đa 4 thùng, vì `style.css` chỉ có 4 màu.
  - `cards`: các thẻ, gồm `id`, `text`, `bin` (id thùng đúng) và `source` (câu requirement làm căn cứ, không hiện trong game). Mỗi thẻ chỉ được thuộc đúng một thùng.
- `main.js`: luật chơi và phần vẽ giao diện.
- `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`:
  - `level`: thứ tự bài đang mở, tính từ 0.
  - `phase`: `intro`, `play` hoặc `result`.
  - `queue`: id các thẻ chưa xếp, thẻ đầu là thẻ robot đang cầm.
  - `bins`: id các thẻ trong từng thùng, thẻ cuối là thẻ trên cùng.
  - `lane`: thùng robot đang đứng, tính từ 0.
  - `best`: số thẻ đúng cao nhất của từng bài.
- Thư viện ngoài: không. Font: Lexend và Dela Gothic One, chỉ gồm ký tự Latin và tiếng Việt.
