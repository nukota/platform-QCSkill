/* ĐỀ BÀI: tách khỏi code.
 t = đoạn trong requirement, l = nhãn, w = vì sao
 cot = phần chữ bắt buộc phải bôi trúng (không ghi thì là cả đoạn t)
 rong = phần dẫn vào ý: bôi lan ra tới đây vẫn là dư, KHÔNG lấy được, nhưng lần đầu chỉ nhắc chứ không đau
 ob = object mà ý này thuộc về, chỉ để tham khảo khi soạn đề, game không dùng
 gy = gợi ý khi sai từ lần hai, KHÔNG được nói tên nhãn đúng
 nham = nhãn khác mà người chơi có lý do để chọn: lần đầu chỉ nhắc quy ước, không tính lỗi */
const NHAN={
 mt:{n:'Mục tiêu',q:'Yêu cầu này để đạt điều gì?',c:'#C4A7FF'},
 dt:{n:'Đối tượng (ai)',q:'Ai dùng, ai bị ảnh hưởng?',c:'#4FDCD6'},
 hn:{n:'Hành vi người dùng',q:'Người dùng bấm, nhập, chọn gì?',c:'#6FA8FF'},
 hh:{n:'Hành vi hệ thống',q:'Hệ thống tự làm gì?',c:'#A8E06A'},
 dk:{n:'Điều kiện',q:'Phải có gì trước thì mới được làm, hoặc mới xảy ra?',c:'#FFCB57'},
 rb:{n:'Ràng buộc',q:'Giá trị bị giới hạn thế nào: con số, danh sách, định dạng?',c:'#FF8FAE'}};
/* hai nhãn hay lẫn: khác nhau chỗ nào (không nói đáp án) */
const LAN=[
 {k:['dk','rb'],t:'<b>Điều kiện</b> là việc phải có trước. <b>Ràng buộc</b> là giới hạn của giá trị, như con số, danh sách, định dạng, số tiền phải trả.'},
 {k:['hn','hh'],t:'Hỏi “ai làm việc này?”. Người dùng bấm, nhập, chọn thì là <b>Hành vi người dùng</b>. App tự làm thì là <b>Hành vi hệ thống</b>.'},
 {k:['dt','hn'],t:'<b>Đối tượng</b> trả lời “ai”. <b>Hành vi người dùng</b> trả lời “làm gì”.'},
 {k:['hh','dk'],t:'<b>Hành vi hệ thống</b> là việc app làm. <b>Điều kiện</b> là việc phải xong trước đó.'},
 {k:['mt','hn'],t:'<b>Mục tiêu</b> là lý do có tính năng. <b>Hành vi người dùng</b> là thao tác cụ thể.'},
 {k:['dt','dk'],t:'<b>Đối tượng</b> chỉ nói “ai”. <b>Điều kiện</b> nói người đó phải có gì trước.'}];
const CA=[
 {id:'nap',mat:'dt',ten:'Nạp tiền điện thoại',
  // đoạn ngoài đáp án nhưng người chơi có lý: không tính lỗi
  ngoai:[{l:'dt',t:['người dùng','hệ thống'],w:'Đúng là nói về ai, nhưng chỉ nhắc lại người đã nêu. Không cần lấy, cũng không tính lỗi.'},{l:'hn',t:['có thể nạp tiền','có thể nạp tiền cho','nạp tiền','có thể nạp tiền cho số di động'],w:'Đúng là việc người dùng làm, nhưng câu sau mới kể rõ từng thao tác. Lấy ở câu đó.'}],
  req:'Để người dùng nạp tiền điện thoại nhanh mà không cần ra cửa hàng, người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác. Người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Tổng tiền nạp tối đa 2.000.000đ mỗi ngày. Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.',
  doan:[
   {t:'nạp tiền điện thoại nhanh mà không cần ra cửa hàng',cot:'nhanh mà không cần ra cửa hàng',rong:'Để người dùng nạp tiền điện thoại nhanh mà không cần ra cửa hàng',l:'mt',ob:null,gy:'Để ý chữ “Để” đứng đầu câu và chữ “nhanh”. Đoạn này kể thao tác, hay nói vì sao cần tính năng?',w:'Đây là lợi ích người dùng nhận được, tức là lý do có tính năng này.'},
   {t:'người dùng ví',l:'dt',ob:null,gy:'Trong đoạn này có động từ nào không? Nếu không, nó đang gọi tên cái gì?',w:'Đây là người sử dụng tính năng.'},
   {t:'đã xác thực tài khoản',cot:'đã xác thực',l:'dk',ob:'Ví',nham:['rb'],gy:'Để ý chữ “đã”. Chưa xác thực thì có nạp được không?',w:'Phải xác thực trước rồi mới được nạp.'},
   {t:'số di động của mình hoặc của người khác',cot:'của mình hoặc của người khác',rong:'có thể nạp tiền cho số di động của mình hoặc của người khác',l:'dt',ob:'Số điện thoại được nạp',nham:['rb'],gy:'Thử hỏi: tiền cuối cùng vào số của ai?',w:'Đoạn này nói tiền nạp vào số của ai, tức là ai bị ảnh hưởng.'},
   {t:'chọn nhà mạng, nhập số điện thoại và chọn mệnh giá',rong:'Người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá',l:'hn',ob:'Giao dịch nạp tiền',gy:'Tìm các động từ trong đoạn: chọn, nhập, chọn. Ai đang làm mấy việc đó?',w:'Đây là các thao tác người dùng làm trong một lần nạp, nên tính là một ý.'},
   {t:'10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ',l:'rb',ob:'Mệnh giá',nham:['dk'],gy:'Người dùng có gõ được 30.000đ không? Vì sao?',w:'Mệnh giá chỉ được là 1 trong 6 giá trị này. Đây là danh sách giới hạn giá trị.'},
   {t:'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày',cot:'tối đa 2.000.000đ mỗi ngày',l:'rb',ob:'Giao dịch nạp tiền',nham:['dk'],gy:'Để ý chữ “tối đa” và con số đi kèm.',w:'"Tối đa" đặt ra một con số giới hạn. Con số này sau đó vẫn dùng để viết điều kiện kiểm thử.'},
   {t:'khi số dư ví đủ để thanh toán',cot:'số dư ví đủ',rong:'Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán',l:'dk',ob:'Ví',nham:['rb'],gy:'Để ý chữ “khi” và “chỉ được”. Nếu số dư chưa đủ thì giao dịch có chạy không?',w:'Phải đủ số dư trước thì giao dịch mới được thực hiện.'},
   {t:'Sau khi nạp thành công',cot:'nạp thành công',l:'dk',ob:'Giao dịch nạp tiền',gy:'Để ý chữ “Sau khi”. Việc này xảy ra trước hay sau lúc trừ tiền?',w:'Nạp thành công trước thì hệ thống mới trừ tiền và gửi thông báo.'},
   {t:'trừ tiền ví',rong:'hệ thống trừ tiền ví',l:'hh',ob:'Ví',gy:'Có ai bấm nút để trừ tiền không, hay tiền tự bị trừ?',w:'Đây là việc hệ thống tự làm. Tách riêng với gửi thông báo vì hai việc này kiểm tra riêng được.'},
   {t:'gửi thông báo cho người dùng',cot:'gửi thông báo',l:'hh',ob:'Giao dịch nạp tiền',gy:'Thông báo này do ai gửi đi?',w:'Đây là việc hệ thống tự làm. Có thể tiền đã trừ mà thông báo không tới, nên cần kiểm tra riêng.'}]},
 {id:'dien',mat:'den',ten:'Thanh toán hóa đơn điện',
  ngoai:[{l:'dt',t:['người dùng','hệ thống'],w:'Đúng là nói về ai, nhưng chỉ nhắc lại người đã nêu. Không cần lấy, cũng không tính lỗi.'}],
  req:'Người dùng ví đã xác thực tài khoản có thể thanh toán hóa đơn điện bằng cách nhập mã khách hàng gồm 13 ký tự. Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán. Người dùng phải thanh toán toàn bộ số tiền của kỳ hóa đơn. Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán.',
  thieu:'Đoạn này không nói thẳng Mục tiêu. Nếu điều đó ảnh hưởng tới phạm vi kiểm thử thì hỏi lại PO/BA.',
  doan:[
   {t:'Người dùng ví',l:'dt',ob:null,gy:'Trong đoạn này có động từ nào không? Nếu không, nó đang gọi tên cái gì?',w:'Đây là người sử dụng tính năng.'},
   {t:'đã xác thực tài khoản',cot:'đã xác thực',l:'dk',ob:'Ví',nham:['rb'],gy:'Để ý chữ “đã”. Chưa xác thực thì có thanh toán được không?',w:'Phải xác thực trước rồi mới được thanh toán.'},
   {t:'thanh toán hóa đơn điện bằng cách nhập mã khách hàng',cot:'nhập mã khách hàng',rong:'có thể thanh toán hóa đơn điện bằng cách nhập mã khách hàng',l:'hn',ob:'Hóa đơn điện',gy:'Tìm động từ trong đoạn: thanh toán, nhập. Ai đang làm?',w:'Đây là việc người dùng làm.'},
   {t:'gồm 13 ký tự',cot:'13 ký tự',rong:'mã khách hàng gồm 13 ký tự',l:'rb',ob:'Mã khách hàng',nham:['dk'],gy:'Nhập 12 ký tự thì sao? Đoạn này đang nói gì về cái mã?',w:'Mã khách hàng phải dài đúng 13 ký tự. Đây là giới hạn về định dạng.'},
   {t:'tra cứu và hiển thị kỳ hóa đơn chưa thanh toán',rong:'Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán',l:'hh',ob:'Hóa đơn điện',gy:'Ai đi tra cứu và hiển thị? Đọc lại chữ đứng đầu câu.',w:'Đây là việc hệ thống tự làm. Tra cứu xong thì hiển thị, nên tính là một ý.'},
   {t:'toàn bộ số tiền của kỳ hóa đơn',cot:'toàn bộ số tiền',rong:'Người dùng phải thanh toán toàn bộ số tiền của kỳ hóa đơn',l:'rb',ob:'Hóa đơn điện',nham:['dk','hn'],gy:'Trả một nửa có được không? Đoạn này đang nói gì về số tiền?',w:'Không được trả một phần. Đây là giới hạn về số tiền phải trả.'},
   {t:'khi số dư ví đủ để thanh toán',cot:'số dư ví đủ',rong:'Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán',l:'dk',ob:'Ví',nham:['rb'],gy:'Để ý chữ “khi” và “chỉ được”. Nếu số dư chưa đủ thì giao dịch có chạy không?',w:'Phải đủ số dư trước thì giao dịch mới được thực hiện.'}]}];
/* tỉ lệ điểm để qua một ca */
const TI_LE_QUA=.7;
