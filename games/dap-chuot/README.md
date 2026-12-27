# Đập chuột chũi

- **Người làm:** chưa ghi
- **Thể loại:** phản xạ
- **Giai đoạn kiểm thử:** Phân tích yêu cầu (`analysis`)
- **Kỹ năng luyện:** phân biệt thông tin nói rõ, ngầm hiểu và chưa rõ trong requirement

> Requirement, 36 mệnh đề và lý do trong `data.js` lấy nguyên văn từ `de-dap-chuot.md`.

## Cách chơi

Người chơi đọc requirement bao lâu tùy thích rồi mới bắt đầu. Mỗi con chuột ngoi lên mang một mệnh đề về requirement. Một ván có 3 đợt, thứ tự ngẫu nhiên, mỗi đợt chỉ đập một loại:

| Loại | Nghĩa là |
|---|---|
| Nói rõ | Chỉ ra được câu trong requirement viết điều này |
| Ngầm hiểu | Requirement không viết, nhưng ai đọc cũng hiểu như nhau. Làm khác đi là sai |
| Chưa rõ | Requirement không viết, và có nhiều cách làm hợp lý. Phải hỏi lại BA/PO |

- **Điều khiển:** bấm vào con chuột, hoặc bấm phím số ghi ở hang. Có 6 hang, màn hình điện thoại có 4 hang.
- **Mỗi đợt:** 12 con, gồm 6 con đúng loại và 6 con khác loại lấy ngẫu nhiên. Tối đa 3 con cùng lúc.
- **Thời gian ngoi lên:** 3,6 giây cộng 0,48 giây cho mỗi từ, nên mệnh đề dài ở lại lâu hơn. Thanh nhỏ trên bảng của mỗi con cho biết nó còn ở lại bao lâu.
- **Đổi đợt:** game không dừng. Thanh mục tiêu phía trên đổi màu, góc bãi chuột hiện chữ báo loại mới, và bãi trống 2,4 giây để kịp đọc.
- **Thanh thời gian của ván:** chia thành 3 đoạn, vạch giữa hai đoạn là mốc đổi đợt. Đợt chưa tới thì để trắng, không lộ loại. Khi bãi trống, game tua nhanh tới con tiếp theo nên thanh có thể nhảy lên một đoạn.
- Requirement luôn nằm bên cạnh khi chơi.
- Chuyển sang tab khác hoặc thoát ra thì ván dừng lại. Vào lại và bấm **Chơi tiếp**, những con chưa xong ngoi lên lại từ đầu.

## Thắng, thua và tính điểm

- **Điểm một bài:** đập đúng loại cộng 1, đập sai loại trừ 1, không lúc nào xuống dưới 0. Để lọt không bị trừ. Tối đa 18.
- **Qua một bài khi:** đạt từ 70% điểm (`DATA.passRate`), tức 13/18.
- **Thua khi:** không có thua giữa chừng.
- **Điểm gửi cổng sau mỗi ván:** `score` là tổng điểm tốt nhất của mọi bài, `maxScore` là tổng điểm tối đa của mọi bài (hiện là 36). `passed` là `true` khi mọi bài đều qua. Vì vậy người chỉ chơi một bài không được trọn điểm.

Màn tổng kết liệt kê con đập nhầm và con để lọt, kèm loại đúng và lý do.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 18 mệnh đề | Xong |
| 2 | Thanh toán hóa đơn điện: 18 mệnh đề | Xong |

## Dữ liệu và file

- `data.js`: các con số chỉnh độ khó ở đầu file, rồi tới `types` và `levels`. Thêm bài bằng cách thêm một phần tử vào `levels`:
  - `id`, `title`: mã và tên bài. Không đổi `id` sau khi đã có người chơi, vì điểm tốt nhất lưu theo `id`.
  - `requirement`: mỗi phần tử là một đoạn văn.
  - `statements`: mỗi mệnh đề có `id` không trùng trong bài, `type` là một `id` trong `types`, `text` và `reason`. Mỗi loại cần 6 mệnh đề, và mỗi mệnh đề chỉ được thuộc đúng một loại. Mọi mệnh đề đều viết thành câu khẳng định, vì câu hỏi làm lộ loại Chưa rõ.
- `main.js`: luật chơi và vẽ màn hình. `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`:
  - `level`: thứ tự bài đang mở, tính từ 0.
  - `screen`: `intro`, `ready` (chờ bấm bắt đầu hoặc chơi tiếp), `play` hoặc `result`.
  - `wave`: đợt hiện tại, tính từ 0. `score`: điểm của ván đang chơi.
  - `waves`: 3 đợt của ván. Mỗi đợt có `type`, `deck` (id 12 mệnh đề theo thứ tự ngoi lên) và `results` (kết quả từng con: `hit`, `wrong`, `missed`, `passed`).
  - `best`: điểm cao nhất của từng bài.
- Thư viện ngoài: không. Font: Lexend và Dela Gothic One, chỉ gồm ký tự Latin và tiếng Việt.
