# Kiểm soát cửa khẩu

- **Người làm:** chưa ghi
- **Thể loại:** nhập vai, phân loại
- **Giai đoạn kiểm thử:** Phân tích yêu cầu (`analysis`)
- **Kỹ năng luyện:** phân biệt thông tin nói rõ, ngầm hiểu và chưa rõ trong requirement

> Requirement, 36 mệnh đề và lý do chép nguyên văn từ `games/dap-chuot/data.js`. Sửa bộ đề ở một game thì nhớ sửa cả game kia.

## Cách chơi

Người chơi là sĩ quan cửa khẩu. Dòng người tị nạn xếp hàng tới văn phòng, mỗi người mang một mệnh đề về requirement. Loại thông tin của mệnh đề là quốc tịch của họ:

| Quốc tịch | Nghĩa là |
|---|---|
| Nói rõ | Chỉ ra được câu trong requirement viết điều này |
| Ngầm hiểu | Requirement không viết, nhưng ai đọc cũng hiểu như nhau. Làm khác đi là sai |
| Chưa rõ | Requirement không viết, và có nhiều cách làm hợp lý. Phải hỏi lại BA/PO |

- **Hồ sơ:** có ảnh, tên và mệnh đề. Quốc tịch ghi "Chưa xác minh", người chơi phải tự suy ra. Tên và ngoại hình là ngẫu nhiên, không gợi ý đáp án.
- **Quyết định:** đóng dấu Duyệt cho người đúng quốc tịch đang được cho phép, Từ chối những người còn lại. Bấm vào con dấu, hoặc phím `D` và `T`.
- **Một ván:** một bài, 18 người, mỗi mệnh đề xuất hiện đúng một lần.
- **Chỉ định:** cứ 6 người đổi một lần, một ván đủ cả 3 quốc tịch theo thứ tự ngẫu nhiên. Mỗi chỉ định có 2 đến 4 người đúng. Khi đổi, công điện che bàn làm việc cho tới khi người chơi bấm xác nhận. Công điện chỉ ghi tên quốc tịch, phần giải thích nằm ở bảng chỉ định bên trái.
- **Sau khi đóng dấu:**
  - Duyệt đúng: người đó đi thẳng vào thành phố.
  - Duyệt nhầm: người đó là khủng bố, đứng vào hang ổ tội phạm (góc tường sau cửa khẩu) và nói một câu mưu mô.
  - Từ chối: người đó quay về. Từ chối nhầm không có dấu hiệu gì, tới màn tổng kết mới biết.
- **Không giới hạn thời gian.** Thoát ra vào lại thì chơi tiếp từ người đang chờ xét.

## Thắng, thua và tính điểm

- **Điểm một bài:** mỗi quyết định đúng, duyệt hay từ chối, được 1 điểm. Sai không bị trừ. Tối đa 18. Trong lúc chơi không hiện điểm, vì điểm làm lộ việc từ chối nhầm.
- **Qua một bài khi:** xét hết hàng, không bị đánh bom và đạt từ 70% điểm (`DATA.passRate`), tức 13/18.
- **Thua khi:** duyệt nhầm đủ 4 người (`DATA.plotters`). Thành phố bị đánh bom, ván dừng ngay, người chưa xét không có điểm. Điểm đã có vẫn được ghi, nhưng bài không được tính là qua dù đủ 13 điểm.
- **Điểm gửi cổng sau mỗi ván:** `score` là tổng điểm tốt nhất của mọi bài, `maxScore` là tổng điểm tối đa của mọi bài (hiện là 36). `passed` là `true` khi mọi bài đều đã qua.

Hết ván, trước màn tổng kết có một thông báo:

| Trường hợp | Thông báo |
|---|---|
| Duyệt nhầm đủ 4 người | Thành phố bị đánh bom |
| Đúng cả 18 hồ sơ | Thành phố hoàn toàn an toàn và dân tị nạn thiện lành có mái ấm mới |
| Qua bài nhưng có sai | Thành phố hiện an toàn nhưng chúng ta không chắc chắn về tương lai. |
| Xét hết hàng nhưng chưa đủ điểm | Đã xét hết hàng chờ |

Màn tổng kết nói rõ đã từ chối nhầm bao nhiêu người, rồi liệt kê từng người bị từ chối nhầm và duyệt nhầm kèm quốc tịch thật và lý do.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 18 mệnh đề | Xong |
| 2 | Thanh toán hóa đơn điện: 18 mệnh đề | Xong |

## Dữ liệu và file

- `data.js`: các con số chỉnh độ khó, tên người, câu thoại, rồi tới `types` và `levels`. Thêm bài bằng cách thêm một phần tử vào `levels`:
  - `id`, `title`: mã và tên bài. Không đổi `id` sau khi đã có người chơi, vì điểm tốt nhất lưu theo `id`.
  - `requirement`: mỗi phần tử là một đoạn văn.
  - `statements`: mỗi mệnh đề có `id` không trùng trong bài, `type` là một `id` trong `types`, `text` và `reason`. Mỗi loại cần đúng 6 mệnh đề (bằng `perOrder`).
- `main.js`: luật chơi, bàn làm việc và tổng kết. `scene.js`: cảnh cửa khẩu, người và thành phố, vẽ bằng SVG. `style.css`: giao diện. `fonts.css`: font nhúng dạng base64. `assets/cover.svg`: hình trên thẻ game.
- Trạng thái lưu bằng `SkillLab.save`:
  - `level`: thứ tự bài đang mở, tính từ 0. `screen`: `intro`, `play` hoặc `result`.
  - `seed`: số quyết định ngoại hình và tên trong ván.
  - `orders`: quốc tịch được phép của từng chỉ định. `queue`: id 18 mệnh đề theo thứ tự xếp hàng.
  - `marks`: quyết định cho từng mệnh đề, `in` là duyệt, `out` là từ chối.
  - `best`: điểm cao nhất của từng bài. `passed`: các bài đã qua.
- Thư viện ngoài: không. Font: Saira Stencil One và Be Vietnam Pro 6.0.1 (Fontsource, giấy phép OFL 1.1), chỉ gồm ký tự Latin và tiếng Việt.
