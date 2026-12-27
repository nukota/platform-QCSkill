# Chợ cá scenario

- **Người làm:** chưa ghi
- **Thể loại:** gạch từ, trả giá
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** viết scenario ngắn gọn mà vẫn đủ nghĩa

## Cách chơi

Mỗi con cá là một câu scenario dài dòng, giá tính theo số từ. Người chơi bấm vào từ để gạch, giá giảm theo, rồi trả giá để mua. Câu còn lại phải đủ khung: **làm gì + kết quả + khi + điều kiện**. Chơi bằng chuột, cảm ứng, hoặc phím `Tab` và `Enter`. Hướng dẫn tự mở ở lần chơi đầu, xem lại bằng nút **Hướng dẫn**.

Trong game, mỗi ô chữ tính là một từ, ví dụ "nạp tiền" là một từ.

- **Trả giá:** mỗi từ 1.000đ. Bà bán cá nghe hiểu thì bán theo giá đó.
- **Trả bậy:** gạch tới mức câu thiếu ý hoặc đổi nghĩa thì bà hỏi lại và tăng giá con đó 2.000đ. Trả bậy 3 lần là mất con cá.
- **Cược:** câu đã gạch từ 4 từ trở lên thì có 50% khả năng bà rủ cược xem câu còn bớt được nữa không. Có thể không cược và mua luôn.

| Cược | Đúng | Sai |
|---|---|---|
| Còn bớt được, chọn một từ để bỏ | Bớt tiền từ đó và thêm 1.000đ | Trả đủ giá gốc của con cá. Không đủ tiền thì mất con cá |
| Hết bớt được rồi | Bớt 2.000đ | Trả thêm 3.000đ |

- **Cá hiếm:** mua đủ 6 con thường mà ví còn ít nhất 20.000đ thì mới mở. Mỗi từ 2.000đ, trả bậy 2 lần là mất, không có cược.
- **Hết tiền:** được bỏ một con để mua con khác.

Tiền ban đầu tính tự động từ đề (`noi`), không đủ mua hết theo giá gốc.

## Thắng, thua và tính điểm

- **Điểm:** số tiền bớt được trên 6 con thường, tính bằng nghìn đồng. Tối đa là số từ gạch được khi mọi câu đều gọn hết cỡ (hiện là 36). Tiền thắng cược giúp bù chỗ chưa gạch hết, nhưng không vượt điểm tối đa. Tiền phạt trả bậy bị trừ vào điểm. Cá hiếm không cộng điểm.
- **Qua khi:** mua đủ 6 con thường.
- **Chưa qua khi:** về nhà mà thiếu cá.
- **Gửi cổng khi:** bấm về nhà, mỗi lượt đi chợ một lần.

Màn tổng kết so câu gốc, câu người chơi trả và câu gọn nhất, tô rõ từ thừa và từ thiếu.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 6 cá thường, 1 cá hiếm | Xong |

Mỗi lần bấm **Đi chợ lại** thì thứ tự 6 con thường được xáo.

## Dữ liệu và file

- `data.js`: `SAP` là sạp cá. Ý nghĩa từng trường của một con cá ghi ở đầu file. Thêm:
  - `gia`, `phu`, `kien`: tiền một từ, tiền tăng khi trả bậy, số lần trả bậy tối đa.
  - `noi`: ví ban đầu nằm ở đâu giữa tổng giá gọn nhất (0) và tổng giá gốc (1).
  - `thach`: luật cược. `tu` là số từ phải gạch, `tile` là khả năng bị rủ, `dam` và `khong` là tiền thưởng, `sai` là tiền phạt.
  - Con cuối cùng trong `ca` luôn là cá hiếm (`hiem: 1`). `mau` phải là một cách gạch gọn nhất.
- `main.js`: luật chơi, giao diện và phần nối với cổng ở cuối file.
- `style.css`: giao diện. `fonts.css`: font nhúng dạng base64. `assets/cover.svg`: hình trên thẻ game.
- Trạng thái lưu bằng `SkillLab.save` là lượt đang chơi: `vi` (tiền còn), `cur` (con đang xem), `noi` và `mat` (lời và nét mặt bà bán cá), `xong` (đang ở màn tổng kết), `ca` (thứ tự cá, theo `id`), `S` (trạng thái từng con: `rm` là các từ đã gạch, `st` là đã mua, mất hay bỏ, `loi` là các lần trả bậy, `thach` là cược đang mở).
- Thư viện ngoài: không. Font: Be Vietnam Pro (SIL OFL 1.1).
