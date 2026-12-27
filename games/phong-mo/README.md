# Phòng mổ requirement

- **Người làm:** chưa ghi
- **Thể loại:** bôi chọn chữ
- **Giai đoạn kiểm thử:** Phân tích yêu cầu (`analysis`)
- **Kỹ năng luyện:** nhận ra từng thành phần của một requirement

## Cách chơi

Bệnh nhân là món đồ trong requirement: điện thoại hoặc bóng đèn. Người chơi bôi một cụm từ rồi chọn dụng cụ ứng với nhãn của cụm đó, hoặc cầm dụng cụ trước rồi bôi. Có 6 nhãn: Mục tiêu, Đối tượng, Hành vi người dùng, Hành vi hệ thống, Điều kiện, Ràng buộc.

| Thao tác | Chuột, cảm ứng | Bàn phím |
|---|---|---|
| Chọn cụm từ | Kéo chuột qua cụm từ, hoặc bấm từ đầu rồi bấm từ cuối | `←` `→` để di chuyển, `Enter` ở từ đầu và từ cuối |
| Chọn dụng cụ | Bấm vào dụng cụ | `1` đến `6` |
| Bỏ chọn | Nút **Bỏ chọn** | `Esc` |

| Nhát rạch | Phản hồi | Tính lỗi |
|---|---|---|
| Đúng đoạn, đúng nhãn | Lấy đúng khúc đã bôi ra | Không |
| Đúng nhãn, bôi thiếu phần chính (`cot`) | Lần đầu nhắc, lần sau đau | Từ lần thứ hai |
| Đúng nhãn, dư 1 hoặc 2 từ, hoặc chỉ dư phần dẫn vào ý (`rong`) | Lần đầu nhắc, lần sau đau | Từ lần thứ hai |
| Đúng nhãn, dư từ 3 từ trở lên | Đau | 1 lỗi |
| Dính nhiều ý chưa lấy, hoặc trúng đoạn ngoài đáp án | Đau | 1 lỗi |
| Đoạn ngoài đáp án nhưng chọn có lý (`ngoai`), hoặc chỗ đã mổ | Nhắc | Không |
| Sai nhãn nhưng dễ nhầm (`nham`) | Lần đầu nhắc | Từ lần thứ hai |
| Sai nhãn | Đau, từ lần sai thứ hai của cùng một ý thì có gợi ý | 1 lỗi |

Đủ 5 lỗi thì bệnh nhân ngất, ca mổ dừng và điểm chốt tại đó. Người chơi xem kết quả luôn, hoặc **sửa bài**: game gạch chân các ý còn sót, bấm vào một ý rồi chọn dụng cụ cho nó, không cộng điểm nữa.

Từ nhát rạch đầu tiên tới khi có kết quả thì không đổi sang ca khác được.

## Thắng, thua và tính điểm

- **Điểm một ý:** lấy đúng ngay được 10, lấy đúng sau khi đã bị tính lỗi ở ý đó được 5. Ý bỏ sót hoặc lấy lúc sửa bài không có điểm. Các con số là `DUNG`, `SUA`, `MANG` ở đầu `main.js`.
- **Qua một ca khi:** bệnh nhân không ngất và đạt từ 70% điểm (`TI_LE_QUA`).
- **Thua khi:** đủ 5 lỗi. Điểm đã có vẫn được ghi, nhưng ca đó không tính là qua.
- **Điểm gửi cổng sau mỗi ca:** `score` là tổng điểm tốt nhất của mọi ca, `maxScore` là tổng điểm tối đa của mọi ca (hiện là 180). `passed` là `true` khi mọi ca đều đã qua.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 11 ý | Xong |
| 2 | Thanh toán hóa đơn điện: 7 ý, không có ý nào thuộc Mục tiêu | Xong |

## Dữ liệu và file

- `data.js`: `NHAN` là các nhãn, `LAN` là mẹo phân biệt hai nhãn dễ lẫn, `CA` là các ca mổ. Ý nghĩa từng trường của một ý ghi ở đầu file. Mỗi ca có thêm:
  - `mat`: hình bệnh nhân, `dt` là điện thoại, `den` là bóng đèn.
  - `ngoai`: các đoạn ngoài đáp án nhưng không tính lỗi khi chọn đúng nhãn `l`.
  - Mỗi đoạn `t` phải có nguyên văn trong `req`, sai thì game báo lỗi trong Console. Không đổi `id` của ca sau khi đã có người chơi.
- `main.js`: luật chơi, giao diện và phần nối với cổng ở cuối file.
- `style.css`: giao diện. `fonts.css`: font nhúng dạng base64. `assets/cover.svg`: hình trên thẻ game.
- Trạng thái lưu bằng `SkillLab.save`:
  - `v`: phiên bản luật. Đổi thang điểm thì tăng `PHIEN_BAN`, bài lưu cũ sẽ bị bỏ.
  - `ca`: thứ tự ca đang mở, tính từ 0.
  - `bai`: bài đang làm của từng ca, gồm `diem`, `loi` (số lỗi), `sua` (đang sửa bài), `ngat` (đang ở bảng báo ngất), `khau` (đã có kết quả) và `doan` (trạng thái từng ý).
  - `best`: điểm cao nhất của từng ca. `qua`: các ca đã qua.
- Thư viện ngoài: không. Font: Be Vietnam Pro (SIL OFL 1.1).
