# Đêm trực phát hành

- **Người làm:** chưa ghi
- **Thể loại:** ghép câu
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** viết đủ scenario cho một requirement, nhất là giá trị biên

> Game này giữ vai trò của **Viết scenario** trong kế hoạch ban đầu, với luật chơi khác. Kế hoạch có 2 bài, hiện mới có 1, còn thiếu Thanh toán hóa đơn điện.

## Cách chơi

Requirement được chia thành 4 nhánh của một mindmap. Ở mỗi nhánh, người chơi ghép các mảnh **làm gì, kết quả, cái gì, thế nào, so với gì** thành scenario và ghi vào sổ, tối đa 5 câu. Sau đó bấm **Phát hành, đi ngủ**.

- Lần phát hành đầu tiên của mỗi nhánh được tính điểm, hiện ngay cho người chơi và chốt luôn. Sau đó sửa sổ và phát hành lại bao nhiêu lần cũng được, nhưng điểm không đổi.
- Tình huống chính bị bỏ sót thì khách hàng nhắn tin trong đêm. Câu sai kết quả hoặc mơ hồ thì dev nhắn tin. Mỗi đêm chỉ đọc được 2 tin.
- Lần đầu người nhắn chỉ than chung chung, lần sau mới nói rõ.
- Không có tin nhắn nào thì nhánh đó xong. Từ lần phát hành thứ hai có thể bấm **Chịu thua, xem đáp án**.
- Xong cả 4 nhánh thì có một câu tự viết. Câu này người chơi tự so với câu mẫu, không tính điểm.

Chơi bằng chuột, cảm ứng, hoặc phím `Tab` và `Enter`.

## Thắng, thua và tính điểm

- **Qua khi:** đạt từ 70% số điểm (`TI_LE_QUA`).
- **Thua khi:** không có.
- **Điểm:** `score` là số tình huống chính bắt được ngay lần phát hành đầu tiên của mỗi nhánh, `maxScore` là tổng số tình huống chính (hiện là 8). Điểm gửi về cổng đúng một lần, ngay khi cả 4 nhánh đều đã phát hành lần đầu. **Trực lại từ đầu** chỉ để luyện thêm: điểm đã chốt giữ nguyên và không gửi lại.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 4 nhánh, 8 tình huống chính | Xong |
| 2 | Thanh toán hóa đơn điện | Chưa làm |

## Dữ liệu và file

- `data.js`:
  - `DE.dem`: các nhánh. `the` là thẻ trên mindmap, `ref` phải có nguyên văn trong `req`. `tinh` là các tình huống: `chinh: 1` là tình huống chính, `r` là kết quả đúng (`ok`, `no`, hoặc `null` nếu requirement chưa nói), `mo` và `goi` là lời than lần đầu và lần sau, `gy` là gợi ý, `dat` là số liệu cho câu cuối.
  - `MANH`: kho mảnh ghép.
- `main.js`: luật chơi, giao diện và phần nối với cổng ở cuối file. Hàm `xet` đổi câu ghép thành mã tình huống và đang viết riêng cho bài Nạp tiền, nên thêm bài mới phải sửa cả hàm này.
- `style.css`: giao diện, theme sáng. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`:
  - `d`: nhánh đang mở. `pha`: `ngay`, `viet` (câu cuối) hoặc `het` (tổng kết).
  - `luu`: sổ và số lần phát hành của từng nhánh.
  - `ketqua`: kết quả các nhánh đã xong. `bao`, `tinCu`: tin nhắn của đêm trước. `goiY`: số gợi ý đã dùng.
  - `diem`: điểm đã chốt của từng nhánh (`dung`, `tong`), không bị xóa khi trực lại từ đầu. `daGui`: đã gửi điểm về cổng chưa.
  - Thoát giữa đêm thì lần phát hành đó vẫn được tính.
- Thư viện ngoài: không. Font: Be Vietnam Pro (SIL OFL 1.1).
