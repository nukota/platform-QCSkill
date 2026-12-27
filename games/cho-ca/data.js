/* SẠP CÁ, gạch từng từ. tu: [chữ, mã] ; không mã = bỏ đi không đổi nghĩa.
 can: biểu thức phải đúng, 'a+b|c' = (a và b) hoặc c. MỌI cách gạch được chấp nhận phải còn đủ khung scenario: làm gì + kết quả + khi + điều kiện. Câu chỉ nói ý MỘT lần, dài vì kể chi tiết, không lặp lại bằng 'tức là'.
 KHÔNG đưa test data vào (ví còn 20.000đ, nạp 50.000đ). Chỉ dùng con số có sẵn trong requirement.
 lech: có những mã này mà thiếu những mã kia thì câu đổi nghĩa (xét trước, để bà nói cho trúng).
 khoi: đã giữ một phần của vế này thì phải giữ cho trọn, không thì câu cụt. */
const SAP={ten:'Nạp tiền điện thoại',gia:1000,phu:2000,kien:3,noi:.61,thach:{tu:4,tile:.5,dam:1000,khong:2000,sai:3000}, // mỗi con có 'tile' khả năng bị rủ cược, tung riêng để không đếm được; đoán 'hết' mà sai thì trả thêm 'sai'; gạch từ 4 từ trở lên thì bà đố. Đoán đúng 'hết' phải thưởng nhiều hơn 'dam', để chừa sẵn một từ dễ không có lợi

req:'Người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác. Mệnh giá từ 10.000đ đến 500.000đ. Tổng tiền nạp tối đa 2.000.000đ mỗi ngày. Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán.',
ca:[
 {id:'du',mau:'Nạp tiền thất bại khi số dư nhỏ hơn mệnh giá',
  tu:[['Người dùng'],['nạp tiền','n'],['điện thoại','dt'],['sẽ'],['bị'],['thất bại','r'],['khi','k'],['số dư','sd'],['hiện có'],['trong','tr'],['ví','vi'],['nhỏ hơn','ss'],['mệnh giá','mg'],['đã chọn','ch']],
  lech:[{khong:['r'],loi:'Rồi nạp được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['sd','vi'],loi:'Cái gì nhỏ hơn mệnh giá? Con cá này hả?'},{khong:['sd'],loi:'Cái ví nhỏ hơn mệnh giá hả? Ví da hay ví vải?'},{khong:['ss'],loi:'Số dư với mệnh giá thì sao? Hơn, kém hay bằng nhau?'},{khong:['mg'],loi:'Nhỏ hơn cái gì mới được?'}],
  khoi:[['tr','vi']],can:'n',hoi:''},
 {id:'xt',mau:'Nạp tiền bị từ chối khi tài khoản chưa xác thực',
  tu:[['Người dùng'],['bấm'],['nạp tiền','n'],['bị từ chối','r'],['khi','k'],['tài khoản','tk'],['ví','vi'],['mới'],['đăng ký','dk'],['chưa','ch'],['xác thực','xt']],
  lech:[{khong:['r'],loi:'Rồi nạp được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Từ chối cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{co:['xt'],khong:['ch'],loi:'Xác thực rồi mà còn bị từ chối hả? Ngược đời dữ vậy!'},{co:['ch'],khong:['xt'],loi:'Chưa cái gì? Chưa ăn cơm hả?'},{co:['dk'],khong:['xt'],loi:'Mới đăng ký mà xác thực rồi thì vẫn nạp ngon lành chớ!'},{co:['xt'],khong:['tk','vi'],loi:'Cái gì chưa xác thực? Tài khoản hay con cá này?'}],
  khoi:[],can:'tk+ch+xt|vi+ch+xt',hoi:'Mà tài khoản đó bị sao mới được?'},
 {id:'vuot',mau:'Nạp tiền thất bại khi tổng trong ngày vượt 2.000.000đ',
  tu:[['Khách'],['nạp tiền','n'],['bị'],['thất bại','r'],['khi','k'],['tổng','t'],['số tiền','st'],['nạp','np'],['trong ngày','ng'],['vượt','v'],['quá','q'],['hạn mức','hm'],['2.000.000đ','so']],
  lech:[{khong:['r'],loi:'Rồi nạp được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['t'],loi:'Cái gì vượt? Một lần nạp hay gom hết các lần?'},{khong:['v','q'],loi:'Tổng tiền làm sao? Chưa tới, vừa đủ hay lố rồi?'},{khong:['hm','so'],loi:'Vượt cái gì? Vượt đèn đỏ hả?'},{khong:['ng'],loi:'Tính trong một ngày, một tháng hay tính cả đời?'}],
  khoi:[],can:'n',hoi:''},
 {id:'bang',mau:'Nạp tiền thành công khi số dư bằng mệnh giá',
  tu:[['Nạp tiền','n'],['vẫn'],['thành công','r'],['khi','k'],['số dư','sd'],['trong','tr'],['ví','vi'],['vừa','a'],['đúng','b'],['bằng','c'],['mệnh giá','mg'],['đã chọn','ch']],
  lech:[{khong:['r'],loi:'Rồi nạp được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thành công cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['mg'],loi:'Số dư bằng cái gì mới được?'},{khong:['sd'],loi:'Cái gì bằng mệnh giá? Con cá này hả?'},{khong:['a','b','c'],loi:'Số dư với mệnh giá thì sao? Hơn, kém hay bằng nhau?'}],
  khoi:[['tr','vi']],can:'n',hoi:''},
 {id:'nguoi',mau:'Nạp tiền thành công khi nhập số người khác',
  tu:[['Nạp tiền','n'],['vẫn'],['thành công','r'],['khi','k'],['số điện thoại','s'],['được','dc'],['nhập','nh'],['là','la'],['số','s2'],['của','cu'],['người khác','nk']],
  lech:[{khong:['r'],loi:'Rồi nạp được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thành công cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['nk'],loi:'Số của ai? Của cậu hay của người ta?'},{khong:['s','s2'],loi:'Cái gì của người khác? Ví của người khác hay số của người khác?'}],
  khoi:[['s,la','s+la'],['dc','s+nh']],can:'s+la+cu+nk|s+la+s2+nk|nh+s2+nk',hoi:'Số đó thì làm sao? Tui nghe chưa ra câu!'},
 {id:'cham',mau:'Nạp tiền thành công khi tổng trong ngày chạm 2.000.000đ',
  tu:[['Nạp tiền','n'],['vẫn'],['thành công','r'],['khi','k'],['tổng','t'],['số tiền','st'],['nạp','np'],['trong ngày','ng'],['vừa','a'],['chạm','b'],['đúng','c'],['mức'],['2.000.000đ','so']],
  lech:[{khong:['r'],loi:'Rồi nạp được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thành công cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['so'],loi:'Chạm cái gì? Chạm vô con cá hả?'},{khong:['t'],loi:'Một lần nạp mà tới 2.000.000đ hả? Mệnh giá cao nhất có 500.000đ thôi mà!'},{khong:['a','b','c'],loi:'Tổng với 2.000.000đ thì sao? Chưa tới, vừa đủ hay lố?'},{khong:['ng'],loi:'Tính trong một ngày, một tháng hay tính cả đời?'}],
  khoi:[],can:'n',hoi:''},
 // cá hiếm: câu khó, mua bằng tiền dư sau khi đủ các con kia
 {id:'hiem',hiem:1,gia:2000,phu:0,kien:2,mau:'Nạp tiền thất bại khi số dư đủ nhưng tổng trong ngày vượt hạn mức',
  hay:'Ví đủ tiền mà vẫn bị chặn thì mới chắc là do hạn mức, không phải do thiếu tiền. Nhiều người quên ghi rõ điều này.',
  tu:[['Người dùng'],['nạp tiền','n'],['vẫn'],['thất bại','r'],['khi','k'],['số dư','sd'],['trong','tr'],['ví','vi'],['đủ','du'],['trả','tra'],['mệnh giá','mg'],['nhưng','nh'],['tổng','t'],['trong ngày','ng'],['đã'],['vượt','v'],['quá','q'],['hạn mức','hm']],
  lech:[{khong:['r'],loi:'Rồi nạp được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},
   {khong:['sd','du'],loi:'Con này tui bán cho cậu hồi nãy rồi! Con hiếm là ví còn đủ tiền mà vẫn bị chặn kìa!'},{khong:['t','v','q','hm'],loi:'Ví đủ tiền mà cũng thất bại hả? Vậy ai mà nạp được nữa!'},
   {khong:['sd'],loi:'Cái gì đủ? Đủ tuổi hả?'},{khong:['du'],loi:'Số dư thì sao? Đủ hay thiếu? Thiếu mà bị chặn thì có gì lạ!'},{khong:['t'],loi:'Cái gì vượt hạn mức? Một lần nạp hay gom hết các lần?'},{khong:['v','q'],loi:'Tổng với hạn mức thì sao? Chưa tới, vừa đủ hay lố rồi?'},{khong:['hm'],loi:'Vượt cái gì? Vượt đèn đỏ hả?'},{khong:['ng'],loi:'Tính trong một ngày, một tháng hay tính cả đời?'},{khong:['nh'],loi:'Hai chuyện dính một cục, tui nghe không ra!'}],
  khoi:[['tr','vi'],['tra','mg']],can:'n',hoi:''}
]};
