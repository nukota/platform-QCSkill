# Phòng mổ requirement

- **Người làm:** chưa ghi
- **Thể loại:** bôi chọn chữ
- **Giai đoạn kiểm thử:** Phân tích yêu cầu (`analysis`)
- **Kỹ năng luyện:** nhận ra từng thành phần của một requirement

> **Bản hiện tại chưa đúng luật đã chốt.** Luật đã chốt có 5 nhãn (bản này tách Hành vi thành hai nên có 6), và đủ 5 lỗi thì bệnh nhân ra đi, ca mổ thất bại (bản này cho cứu bệnh nhân rồi mổ tiếp). Phần dưới mô tả game đang chạy.

## Cách chơi

Bệnh nhân là một requirement. Người chơi bôi một cụm từ rồi chọn dụng cụ ứng với nhãn của cụm đó, hoặc cầm dụng cụ trước rồi bôi. Có 6 nhãn: Mục tiêu, Đối tượng, Hành vi người dùng, Hành vi hệ thống, Điều kiện, Ràng buộc.

| Thao tác | Chuột, cảm ứng | Bàn phím |
|---|---|---|
| Chọn cụm từ | Kéo chuột qua cụm từ, hoặc bấm từ đầu rồi bấm từ cuối | `←` `→` để di chuyển, `Enter` ở từ đầu và từ cuối |
| Chọn dụng cụ | Bấm vào dụng cụ | `1` đến `6` |
| Bỏ chọn | Nút **Bỏ chọn** | `Esc` |

| Nhát rạch | Phản hồi | Tính lỗi |
|---|---|---|
| Đúng đoạn, đúng nhãn | Lấy ý ra | Không |
| Bôi thiếu hoặc dư, đúng nhãn | Nhắc một lần, lần sau lấy giúp | Không |
| Dính nhiều ý, ngoài đáp án, hoặc đã mổ | Nhắc nhở | Không |
| Sai nhãn nhưng dễ nhầm (`nham`) | Lần đầu chỉ nhắc | Không |
| Sai nhãn | Nhịp tim tăng, từ lần sai thứ hai của cùng một ý thì có gợi ý | 1 lỗi |

Đủ 5 lỗi thì bệnh nhân ngất một lần. Người chơi đọc mẹo phân biệt rồi cứu bệnh nhân và mổ tiếp.

## Thắng, thua và tính điểm

- **Qua một ca khi:** đúng ngay lần đầu từ 70% số ý (`TI_LE_QUA`).
- **Thua khi:** không có.
- **Điểm một ca:** số ý lấy đúng mà chưa bị tính lỗi lần nào. Ý bỏ sót không có điểm.
- **Điểm gửi cổng sau mỗi lần khâu:** `score` là tổng điểm tốt nhất của mọi ca, `maxScore` là tổng số ý của mọi ca (hiện là 18). `passed` là `true` khi mọi ca đều qua.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 11 ý | Xong |
| 2 | Thanh toán hóa đơn điện: 7 ý, không có ý nào thuộc Mục tiêu | Xong |

## Dữ liệu và file

- `data.js`: `NHAN` là các nhãn, `LAN` là mẹo phân biệt hai nhãn dễ lẫn, `CA` là các ca mổ. Ý nghĩa từng trường của một ý ghi ở đầu file. Mỗi đoạn `t` phải có nguyên văn trong `req`, sai thì game báo lỗi trong Console. Không đổi `id` của ca sau khi đã có người chơi.
- `main.js`: luật chơi, giao diện và phần nối với cổng ở cuối file.
- `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`:
  - `ca`: thứ tự ca đang mở, tính từ 0.
  - `bai`: bài đang làm của từng ca, gồm `loi` (số lỗi), `khau` (đã khâu chưa) và `doan` (trạng thái từng ý).
  - `best`: số ý đúng ngay lần đầu cao nhất của từng ca.
- Thư viện ngoài: không. Font: Be Vietnam Pro (SIL OFL 1.1).
