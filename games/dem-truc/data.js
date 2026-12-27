/* ĐỀ BÀI. MANH = kho mảnh dùng chung cho mọi đêm; xet() đổi câu ghép thành mã tình huống hoặc lời hỏi lại */
const tien=n=>n.toLocaleString('vi-VN')+'đ';
const DE={id:'nap',ten:'Nạp tiền điện thoại',hd:'Nạp tiền',
 req:'Để người dùng nạp tiền điện thoại nhanh mà không cần ra cửa hàng, người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác. Người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Tổng tiền nạp tối đa 2.000.000đ mỗi ngày. Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.',
 vidu:{cau:[['Nạp tiền','a'],['thành công','r'],['khi số dư ví lớn hơn mệnh giá','c']],k:'du.gt',r:'ok'},
 dem:[
 {ten:'Ví',the:[{t:'Đã xác thực tài khoản',ref:'người dùng ví đã xác thực tài khoản'},{t:'Số dư đủ để thanh toán',ref:'Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán'},{t:'Trừ tiền sau khi nạp thành công',ref:'Sau khi nạp thành công, hệ thống trừ tiền ví'}],c:'#5FD9D0',
  gia:50000,man:[{id:'du',kieu:'thanh',n:'Ví còn',max:100000},{id:'xt',n:'Tài khoản',chu:['Chưa xác thực','Đã xác thực']}],goc:{du:80000,xt:1},
  tinh:{
   'du.lt':{mo:'Ví anh lạ lắm nha. Nạp xong thấy mình giàu ra!',t:'số dư ví nhỏ hơn mệnh giá',r:'no',chinh:1,dat:{du:45000},gy:'Requirement nói phải đủ số dư. Vậy lúc nào là không đủ?',dev:'Ví không đủ tiền thì lấy gì mà cho qua?',ai:'Anh Tèo',mat:0,goi:'Ví anh còn 5 nghìn mà nạp được 500 nghìn nè. Anh báo cho biết thôi, chứ anh không trả lại đâu!'},
   'xt.ko':{mo:'Cháu tui mới lập ví hồi chiều mà xài rành lắm. Tui thấy sai sai!',t:'tài khoản ví chưa xác thực',r:'no',chinh:1,dat:{xt:0},gy:'Đọc lại câu đầu của requirement. Người dùng phải là người thế nào mới được nạp?',dev:'Requirement ghi phải xác thực rồi mới được nạp mà.',ai:'Bà Năm',mat:3,goi:'Ví của cháu tui mới lập hồi chiều, chưa xác thực gì ráo mà vẫn xài nạp tiền được. Ai cho vậy?'},
   'du.eq':{mo:'App nói em thiếu tiền. Mà em đếm rồi, có thiếu đâu!',t:'số dư ví bằng mệnh giá',r:'ok',chinh:1,dat:{du:50000},gy:'“Đủ” bắt đầu tính từ con số nào?',dev:'Vừa đủ cũng là đủ. Đề đâu có nhắc phí gì thêm.',ai:'Bé Na',mat:4,goi:'Ví em còn đúng 50 nghìn, nạp 50 nghìn mà app kêu không đủ. Em dốt toán hay app dốt toán?'},
   'du.gt':{t:'số dư ví lớn hơn mệnh giá',r:'ok',dat:{du:80000},dev:'Dư tiền mà cũng chặn thì ai nạp được nữa?'},
   'xt.co':{t:'tài khoản ví đã xác thực',r:'ok',dat:{xt:1},dev:'Đã xác thực là được phép rồi mà.'}}},
 {ten:'Số điện thoại được nạp',the:[{t:'Của mình hoặc của người khác',ref:'nạp tiền cho số di động của mình hoặc của người khác'},{t:'Thuộc nhà mạng đã chọn',ref:'Người dùng chọn nhà mạng, nhập số điện thoại'}],c:'#C4A7FF',
  gia:50000,man:[{id:'so',n:'Nạp cho',chu:['Số của người khác','Số của mình','Số bị lỗi']},{id:'mang',n:'Nhà mạng đã chọn',chu:['Không phải của số này','Đúng của số này']}],goc:{so:1,mang:1},
  tinh:{
   'so.nguoi':{mo:'Mẹ vợ đang giận tôi. Tại app của mấy người đó!',t:'nạp cho số của người khác',r:'ok',chinh:1,dat:{so:0},gy:'Requirement cho nạp vào số của những ai?',dev:'Requirement cho nạp cả số của người khác đó.',ai:'Anh Tư',mat:2,goi:'Tôi nạp cho mẹ vợ mà app không cho. Giờ mẹ vợ tưởng tôi ki bo!'},
   'so.minh':{mo:'App ghét tui! Ai nó cũng cho, trừ tui!',t:'nạp cho số của mình',r:'ok',chinh:1,dat:{so:1},gy:'Requirement cho nạp vào số của những ai?',dev:'Nạp cho số của mình là được phép mà.',ai:'Cô Ba',mat:3,goi:'Nạp cho ai cũng được, tới lượt nạp cho chính tui thì báo lỗi. App ghét tui hả?'},
   'mang.co':{t:'số điện thoại thuộc nhà mạng đã chọn',r:'ok',dat:{mang:1},dev:'Đúng nhà mạng thì phải nạp được chứ.'},
   'mang.ko':{t:'số điện thoại không thuộc nhà mạng đã chọn',r:null,dat:{mang:0}},
   'so.loi':{t:'số điện thoại không hợp lệ',r:null,dat:{so:2}}}},
 {ten:'Giao dịch nạp tiền',the:[{t:'Tối đa 2.000.000đ mỗi ngày',ref:'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày'},{t:'Gửi thông báo khi nạp thành công',ref:'gửi thông báo cho người dùng'}],c:'#8FB0FF',
  gia:200000,man:[{id:'da',kieu:'thanh',n:'Hôm nay đã nạp',max:2000000}],goc:{da:500000},them:v=>`Cộng lần này: <b>${tien(v.da+200000)}</b>`,
  tinh:{
   'ngay.gt':{mo:'Chồng chị hỏi sao hôm nay tiền đi đâu hết. Chị cũng muốn hỏi app đây!',t:'tổng nạp trong ngày lớn hơn 2.000.000đ',r:'no',chinh:1,dat:{da:1900000},gy:'“Tối đa” nghĩa là không được làm gì?',dev:'Quá 2.000.000đ là phải chặn. Cho qua là em bị trừ lương đó!',ai:'Chị Hai',mat:1,goi:'Nay chị nạp 3 triệu rồi mà app vẫn cho nạp tiếp. Chồng chị hỏi tiền đâu kìa!'},
   'ngay.eq':{mo:'Tôi đọc kỹ quy định rồi mới nạp, mà app vẫn không cho. Kỳ cục!',t:'tổng nạp trong ngày bằng 2.000.000đ',r:'ok',chinh:1,dat:{da:1800000},gy:'Đúng con số 2.000.000đ thì tính là được hay không được?',dev:'Ghi “tối đa 2.000.000đ” thì nạp vừa đủ vẫn được chứ.',ai:'Anh Tư',mat:2,goi:'Tôi nạp thêm là vừa đủ 2 triệu mà app không cho. Ghi “tối đa” để làm cảnh hả?'},
   'ngay.lt':{t:'tổng nạp trong ngày nhỏ hơn 2.000.000đ',r:'ok',dat:{da:500000},dev:'Chưa tới hạn mức mà đã chặn rồi?'}}},
 {ten:'Mệnh giá',the:[{t:'6 mức từ 10.000đ đến 500.000đ',ref:'chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ'}],c:'#FF9EB5',
  gia:200000,man:[{id:'mg',n:'Mệnh giá vừa chọn',chu:['Ngoài 6 mức có sẵn','Thuộc 6 mức có sẵn']}],goc:{mg:1},
  tinh:{
   'mg.trong':{mo:'App bày nút ra cho em bấm, em bấm xong nó la em!',t:'mệnh giá thuộc 6 mức có sẵn',r:'ok',chinh:1,dat:{mg:1},gy:'Requirement liệt kê sẵn những gì cho người dùng chọn?',dev:'Chọn đúng mức có sẵn mà thất bại là sao?',ai:'Bé Na',mat:4,goi:'Em chọn mức 200 nghìn, app báo mệnh giá không hợp lệ. Nút đó do app bày ra mà!'},
   'mg.ngoai':{t:'mệnh giá không thuộc 6 mức có sẵn',r:'no',dat:{mg:0},dev:'Chỉ có 6 mức thôi, mức khác là không nhận.'}}}]};
DE.dem=[2,0,1,3].map(i=>DE.dem[i]);DE.batDau=1; // thứ tự theo mindmap, bắt đầu từ Ví

/* k: mã, t: chữ; b=1: cần thêm "so với gì" */
const MANH={
 a:{n:'Làm gì',v:[['chuyen','Chuyển tiền'],['nap','Nạp tiền'],['nut','Nút Nạp tiền']]},
 r:{n:'Kết quả',v:[['no','thất bại'],['dung','hiển thị đúng'],['ok','thành công']]},
 s:{n:'Cái gì',v:[['tk','tài khoản ví'],['tong','tổng nạp trong ngày'],['mg','mệnh giá'],['sdt','số điện thoại'],['du','số dư ví']]},
 h:{n:'Thế nào',v:[['minh','là của mình'],['gt','lớn hơn',1],['ko','chưa xác thực'],['kt','không thuộc',1],['lt','nhỏ hơn',1],['hl','hợp lý'],['nguoi','là của người khác'],['co','đã xác thực'],['eq','bằng',1],['th','thuộc',1]]},
 o:{n:'So với gì',v:[['muc','6 mức có sẵn'],['mg','mệnh giá'],['mang','nhà mạng đã chọn'],['tr','2.000.000đ'],['du','số dư ví']]}};
/* tỉ lệ tình huống chính bắt được ngay lần phát hành đầu tiên để qua */
const TI_LE_QUA=.7;
