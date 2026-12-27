'use strict';
const TYPES = {
  dup: {ic: '👯', name: 'Duplicate', d: 'Trùng với một scenario đã trình bày trước đó.'},
  miss: {ic: '🧩', name: 'Missing Condition', d: 'Thiếu điều kiện để ra được Result đó.'},
  logic: {ic: '🔀', name: 'Incorrect Logic', d: 'Ghi Thành công mà đúng ra phải Thất bại, hoặc ngược lại.'},
  mis: {ic: '📄', name: 'Requirement Mismatch', d: 'Kiểm tra thứ requirement không hề nói tới.'}};
const CASES = [
 {tier: 'Tập sự', icon: '🟢', hearts: 3, note: '4 scenario, lỗi lộ rõ, requirement ngắn.',
  title: 'Cấp 1 · Chuyển tiền đến ví khác', opp: ['🧑‍💻', '😰', 'Bảo', 'dev kiêm test'],
  open: 'Anh là dev nhưng test cũng được nha. Bộ này anh viết trong lúc chờ build, <b>chắc chắn ổn</b>.',
  req: ['Người dùng ví đã xác thực tài khoản có thể chuyển tiền đến ví khác bằng số điện thoại của ví nhận.',
    'Mỗi lần chuyển tối thiểu 10.000đ.',
    'Số dư ví phải đủ để chuyển.'],
  sc: [
   {A: 'Chuyển tiền', C: 'Số dư ví nhỏ hơn số tiền muốn chuyển', R: 'F|Báo "Số dư không đủ"', pitch: 'Số dư không đủ thì chặn, cơ bản thôi.', issue: null, why: 'Đúng câu 3.'},
   {A: 'Chuyển tiền', C: 'Chuyển 5.000đ', R: 'S|Trừ tiền ví, báo chuyển thành công', pitch: 'Chuyển ít tiền thì càng dễ thành công chứ sao.', issue: {type: 'logic', ev: [1], fixR: 'F|Báo "Số tiền chuyển tối thiểu 10.000đ"'}, why: 'Câu 2 bắt tối thiểu 10.000đ, chuyển 5.000đ phải Thất bại.', caught: 'Ủa có mức tối thiểu hả? Anh đọc lướt quá…', escaped: 'Thấy chưa, chuyển 5 nghìn cũng được, thân thiện ghê.'},
   {A: 'Chuyển tiền', C: 'Số dư ví nhỏ hơn số tiền muốn chuyển', R: 'F|Báo "Số dư không đủ"', pitch: 'Cái này quan trọng nên anh viết thêm lần nữa cho chắc.', issue: {type: 'dup', ev: ['s0']}, why: 'Giống y scenario 1.', caught: 'Ờ… anh bấm Ctrl+V hai lần.', escaped: 'Test hai lần cho chắc ăn mà!'},
   {A: 'Chuyển tiền', C: 'Ví nhận là ví của người nước ngoài', R: 'F|Báo "Không hỗ trợ chuyển quốc tế"', pitch: 'Anh nghĩ xa xíu: chuyển cho người nước ngoài thì chặn.', issue: {type: 'mis', ev: ['none']}, why: 'Requirement không nói gì về quốc tịch của ví nhận.', caught: 'Ờ ha, requirement đâu có nói vụ đó…', escaped: 'Tính năng mới đó, PO chắc mừng lắm.'}],
  final: {q: 'Xong rồi đó. Bộ này đủ hết rồi đúng không?', opts: ['Thiếu: chưa xác thực thì không chuyển được', 'Thiếu: số dư không đủ thì không chuyển được', 'Thiếu: chuyển dưới 10.000đ bị chặn', 'Đủ hết rồi'], ok: [0], why: 'Không scenario nào thử tài khoản chưa xác thực (câu 1).', caught: 'Thôi được rồi, em thắng. Anh quay về code đây…', escaped: 'Đủ rồi mà, anh nói rồi!'}},
 {tier: 'Chính thức', icon: '🟡', hearts: 3, note: '5 scenario, đủ loại lỗi, có bẫy scenario đúng mà trông như sai.',
  title: 'Cấp 2 · Nạp tiền điện thoại', opp: ['👩‍💼', '😰', 'Chị Lan', 'senior QC'],
  open: 'Bộ scenario này chị viết trong 10 phút, chắc chắn <b>không có lỗi nào</b>. Em cứ nghe chị trình bày nha.',
  req: ['Người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác.',
    'Người dùng chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ.',
    'Giao dịch nạp tiền chỉ được thực hiện khi số dư ví đủ để thanh toán.',
    'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày.',
    'Nạp thành công thì hệ thống trừ tiền ví và gửi thông báo cho người dùng.'],
  sc: [
   {A: 'Nạp tiền điện thoại', C: 'Hôm nay đã nạp 1.800.000đ, chọn mệnh giá 200.000đ', R: 'S|Trừ tiền ví, gửi thông báo', pitch: 'Nạp sát nút hạn mức luôn, chị test biên đó.', issue: null, why: '1.800.000 + 200.000 = đúng 2.000.000đ, vẫn trong hạn mức (câu 4). Đây là bẫy: trông như vượt mà thật ra không.'},
   {A: 'Nạp tiền điện thoại', C: 'Số dư ví nhỏ hơn mệnh giá đã chọn', R: 'F|Báo "Số dư không đủ"', pitch: 'Số dư không đủ thì chặn. Quá chuẩn luôn.', issue: null, why: 'Đúng câu 3.'},
   {A: 'Nạp tiền điện thoại', C: 'Số dư ví không đủ để trả mệnh giá', R: 'F|Báo "Số dư không đủ"', pitch: 'Scenario này hoàn toàn mới nha, chị viết kỹ lắm!', issue: {type: 'dup', ev: ['s1']}, why: 'Cùng điều kiện với scenario 2, chỉ khác cách viết.', caught: 'Ơ… ờ thì… chị copy rồi sửa chữ chút xíu thôi mà…', escaped: 'Hehe, thêm một scenario cho bộ test dày dặn.'},
   {A: 'Nạp tiền điện thoại', C: 'Hôm nay đã nạp 2.000.000đ, chọn mệnh giá 10.000đ', R: 'S|Trừ tiền ví, gửi thông báo', pitch: 'Mệnh giá nhỏ xíu thì chắc chắn nạp được rồi.', issue: {type: 'logic', ev: [3], fixR: 'F|Báo "Vượt hạn mức 2.000.000đ/ngày"'}, why: 'Đã nạp đủ 2.000.000đ thì nạp thêm là vượt hạn mức ở câu 4, Result phải là Thất bại.', caught: 'Khoan… 2 triệu cộng 10 nghìn… á, vượt hạn mức thật!', escaped: 'Duyệt rồi nha. Lên production mà khách nạp vượt hạn mức thì… chắc không ai để ý đâu.'},
   {A: 'Nạp tiền điện thoại', C: 'Nạp vào lúc 23 giờ đêm', R: 'F|Báo "Ngoài giờ giao dịch"', pitch: 'Cái này chị nghĩ thêm cho chu đáo: nạp khuya thì chặn.', issue: {type: 'mis', ev: ['none']}, why: 'Requirement không có câu nào giới hạn giờ nạp.', caught: 'Ờ ha… requirement đâu có nói giờ giấc gì. Chị tưởng tượng hơi xa.', escaped: 'Vậy là thêm được tính năng mới nhờ chị. PO chắc bất ngờ lắm.'}],
  final: {q: 'Chị trình bày xong rồi đó. Bộ này test <b>đủ hết</b> requirement rồi đúng không?', opts: ['Thiếu: nạp vừa đúng 2.000.000đ trong ngày vẫn được', 'Thiếu: chỉ được chọn mệnh giá trong danh sách 6 mức', 'Thiếu: số dư không đủ thì không nạp được', 'Đủ hết rồi'], ok: [1], why: 'Câu 2 giới hạn 6 mệnh giá, nhưng không scenario nào thử mệnh giá ngoài danh sách.', caught: 'Trời… quên mất cái mệnh giá. Thôi, em thắng rồi.', escaped: 'Đó, chị đã nói là đủ mà!'}},
 {tier: 'Trùm review', icon: '💀', hearts: 2, boss: true, note: '7 scenario, lỗi tinh vi, câu chốt có 2 chỗ thiếu, chỉ 2 tim.',
  title: 'Cấp 3 · Thanh toán hóa đơn điện', opp: ['👩‍🏫', '😱', 'Chị Hằng', 'trưởng nhóm QC'],
  open: 'Chị làm QC 10 năm rồi. Bộ này chị <b>đã tự review hai lần</b>. Em mà tìm ra lỗi thì chị mời cả team đi ăn.',
  req: ['Người dùng ví đã xác thực tài khoản có thể thanh toán hóa đơn điện.',
    'Người dùng nhập mã khách hàng gồm 13 ký tự.',
    'Hệ thống tra cứu và hiển thị các kỳ hóa đơn chưa thanh toán.',
    'Nếu có nhiều kỳ chưa thanh toán, người dùng phải thanh toán kỳ cũ nhất trước.',
    'Người dùng thanh toán toàn bộ số tiền của kỳ hóa đơn.',
    'Kỳ hóa đơn chỉ được thanh toán khi số dư ví đủ để thanh toán.',
    'Thanh toán thành công thì hệ thống trừ tiền ví và gửi biên nhận cho người dùng.'],
  sc: [
   {A: 'Tra cứu hóa đơn', C: 'Nhập mã khách hàng 14 ký tự', R: 'F|Báo "Mã khách hàng phải gồm 13 ký tự"', pitch: 'Mở màn bằng giá trị biên cho em xem.', issue: null, why: 'Ngay trên biên của câu 2.'},
   {A: 'Thanh toán hóa đơn', C: 'Số dư 300.000đ, kỳ hóa đơn 450.000đ', R: 'F|Báo "Số dư không đủ"', pitch: 'Số liệu cụ thể, ai chạy cũng ra.', issue: null, why: 'Đúng câu 6, dữ liệu rõ ràng.'},
   {A: 'Thanh toán hóa đơn', C: 'Có 2 kỳ chưa thanh toán, chọn trả kỳ mới nhất', R: 'S|Trừ tiền kỳ mới nhất, gửi biên nhận', pitch: 'Khách thích trả kỳ nào thì trả, linh hoạt chứ.', issue: {type: 'logic', ev: [3], fixR: 'F|Báo "Vui lòng thanh toán kỳ cũ nhất trước"'}, why: 'Câu 4 bắt trả kỳ cũ nhất trước, chọn kỳ mới nhất phải Thất bại.', caught: 'Kỳ cũ nhất trước… sao chị bỏ sót câu đó được nhỉ…', escaped: 'Linh hoạt là tốt. Kế toán điện lực chắc… sẽ hiểu thôi.'},
   {A: 'Thanh toán hóa đơn', C: 'Số dư bằng đúng số tiền của kỳ', R: 'S|Số dư còn 0đ, gửi biên nhận', pitch: 'Số dư vừa khít, nhìn là thấy nguy hiểm rồi ha?', issue: null, why: 'Số dư bằng đúng số tiền là đủ (câu 6). Bẫy: chị Hằng cố tình làm em nghi ngờ.'},
   {A: 'Thanh toán hóa đơn', C: 'Số dư ví ít hơn số tiền của kỳ hóa đơn', R: 'F|Báo "Số dư không đủ"', pitch: 'Scenario tổng quát cho trường hợp thiếu tiền nè.', issue: {type: 'dup', ev: ['s1']}, why: 'Cùng điều kiện với scenario 2: scenario 2 là ví dụ cụ thể của đúng trường hợp này.', caught: 'Ờ… cái tổng quát với cái cụ thể là một… chị biết mà, chị thử em thôi.', escaped: 'Hai scenario, độ phủ gấp đôi!'},
   {A: 'Thanh toán hóa đơn', C: 'Kỳ hóa đơn đã quá hạn hơn 30 ngày', R: 'F|Báo "Hóa đơn quá hạn, vui lòng thanh toán tại quầy"', pitch: 'Hóa đơn quá hạn thì phải ra quầy, thực tế lắm đó.', issue: {type: 'mis', ev: ['none']}, why: 'Nghe rất thực tế, nhưng requirement không nói gì về hóa đơn quá hạn. Muốn có rule này phải hỏi PO.', caught: 'Thực tế thì đúng… nhưng requirement không có thật. Chị chịu.', escaped: 'Đó, kinh nghiệm 10 năm mới nghĩ ra được.'},
   {A: 'Thanh toán hóa đơn', C: 'Đã xác thực, chỉ có 1 kỳ chưa thanh toán', R: 'S|Trừ tiền ví, gửi biên nhận', pitch: 'Luồng chính, chỉ 1 kỳ, đơn giản gọn gàng.', issue: {type: 'miss', ev: [5], fixC: 'Đã xác thực, chỉ có 1 kỳ chưa thanh toán, số dư đủ'}, why: 'Thiếu điều kiện số dư đủ (câu 6). Không có nó thì không biết Thành công hay Thất bại.', caught: 'Số dư… chị quên ghi số dư. Không thể tin được…', escaped: 'Gọn gàng mà, cần gì ghi số dư.'}],
  final: {multi: true, q: 'Chị review hai lần rồi, <b>không thể thiếu</b> được. Em chọn hết những rule chưa có scenario nào xem nào?', opts: ['Chưa xác thực thì không thanh toán được', 'Mã khách hàng sai độ dài bị chặn', 'Phải trả kỳ cũ nhất trước', 'Trả một phần số tiền bị chặn', 'Thanh toán thành công thì gửi biên nhận'], ok: [0, 3], why: 'Không scenario nào thử tài khoản chưa xác thực (câu 1), cũng không scenario nào thử trả một phần số tiền (câu 5).', caught: 'Hai chỗ… thôi chị đi đặt bàn cho cả team…', escaped: 'Thấy chưa, 10 năm kinh nghiệm đâu phải đùa.'}}];
const PT = {agree: 10, type: 10, ev: 10, final: 20};
const LINES = {
  agreeOk: ['Đúng không, chuẩn mà!', 'Thấy chưa, scenario này đẹp.', 'Biết ngay mà.'],
  wrongObj: ['Phản đối cái gì? Scenario này đúng mà!', 'Ủa, chỗ nào sai đâu? Chỉ ra coi!', 'Hông có đâu nha, đọc lại requirement đi.'],
  badEv: ['Bằng chứng đó đâu có liên quan!', 'Câu đó nói chuyện khác mà?', 'Không thuyết phục nha.'],
  badType: ['Lỗi kiểu đó hả? Hông phải đâu.', 'Gọi tên sai rồi, không nhận!']};
