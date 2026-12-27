# Scenario Inspector

- **Người làm:** chưa ghi
- **Thể loại:** phản biện
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** review test scenario của người khác

> Đây là ý tưởng mới, không có trong 6 game của kế hoạch ban đầu.

## Cách chơi

Đồng nghiệp trình bày từng scenario và khẳng định không có lỗi. Người chơi **Đồng ý** hoặc **Phản đối**. Khi phản đối phải chọn đúng loại lỗi, rồi đưa bằng chứng là câu requirement hoặc scenario bị trùng. Cuối mỗi cấp có một câu hỏi về rule chưa được kiểm tra.

Bốn loại lỗi: Duplicate, Missing Condition, Incorrect Logic, Requirement Mismatch. Chơi bằng chuột, cảm ứng, hoặc phím `Tab` và `Enter`.

## Thắng, thua và tính điểm

- **Mất 1 tim khi:** phản đối nhầm, chọn sai loại lỗi, sai bằng chứng, để lọt lỗi, hoặc sai câu cuối.
- **Qua một cấp khi:** hết cấp mà còn ít nhất 1 tim. Qua cấp trước mới mở cấp sau.
- **Thua khi:** hết tim.
- **Điểm một cấp:** đồng ý đúng 10, đúng loại lỗi 10, đúng bằng chứng 10, đúng câu cuối 20 (`PT`).
- **Điểm gửi cổng sau mỗi lượt chơi một cấp:** `score` là tổng kỷ lục của mọi cấp, `maxScore` là tổng điểm tối đa (hiện là 320). `passed` là `true` khi đã qua mọi cấp.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Chuyển tiền đến ví khác: 4 scenario, 3 tim | Xong |
| 2 | Nạp tiền điện thoại: 5 scenario, 3 tim | Cần xem lại đáp án |
| 3 | Thanh toán hóa đơn điện: 7 scenario, 2 tim | Xong |

**Cần xem lại ở cấp 2:**
- Scenario 1 không ghi số dư đủ nhưng được coi là đúng, trong khi cấp 3 bắt lỗi Missing Condition cho đúng kiểu thiếu này.
- Mô tả ghi "đủ loại lỗi" nhưng cấp này không có lỗi Missing Condition.

## Dữ liệu và file

- `data.js`:
  - `CASES`: các cấp. `req` là các câu requirement, `sc` là các scenario. `R` bắt đầu bằng `S|` (thành công) hoặc `F|` (thất bại). `issue` là `null` nếu scenario đúng; nếu sai thì có `type`, `ev` (bằng chứng: số thứ tự câu requirement tính từ 0, `'s0'` là scenario đầu tiên, `'none'` là requirement không nhắc tới) và bản sửa `fixC`, `fixR`. `final` là câu hỏi cuối.
  - `TYPES`: loại lỗi. `PT`: điểm. `LINES`: lời thoại.
- `main.js`: luật chơi, giao diện và phần nối với cổng.
- `style.css`: giao diện.
- Trạng thái lưu bằng `SkillLab.save`: các trường trong `SAVED` của `main.js`. Quan trọng nhất là `cleared` (cấp đã qua), `best` (kỷ lục từng cấp), `c` và `i` (cấp và scenario đang chơi), `hearts`, `score`, `log`.
- Thư viện ngoài: không. Dùng font hệ thống.
