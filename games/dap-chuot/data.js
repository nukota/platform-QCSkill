// Nội dung các bài và các con số để chỉnh độ khó. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
//
// Requirement, mệnh đề và lý do lấy nguyên văn từ de-dap-chuot.md. Id m1 đến m18 là số thứ tự trong file đó.
// File ghi trạng thái: nháp do AI soạn, CHỜ DUYỆT. Duyệt xong bài nào thì xóa dòng draft: true của bài đó.
const DATA = {
  passRate: 0.7,
  decoys: 6,          // số con khác loại trong mỗi đợt
  maxUp: 3,           // số con ngoi lên cùng lúc, tối đa
  upBase: 3000,       // thời gian ngoi lên = upBase + upPerWord * số từ (mili giây)
  upPerWord: 400,
  spawnGap: 900,      // khoảng cách giữa hai lần ngoi lên (mili giây)

  types: [
    { id: 'noi-ro', name: 'Nói rõ', desc: 'Chỉ ra được câu trong requirement viết điều này.' },
    { id: 'ngam-hieu', name: 'Ngầm hiểu', desc: 'Requirement không viết, nhưng ai đọc cũng hiểu như nhau. Làm khác đi là sai.' },
    { id: 'chua-ro', name: 'Chưa rõ', desc: 'Requirement không viết, và có nhiều cách làm hợp lý. Phải hỏi lại BA/PO.' }
  ],

  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      draft: true,
      requirement: [
        'Để người dùng nạp tiền điện thoại nhanh mà không cần ra cửa hàng, người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác. Người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Tổng tiền nạp tối đa 2.000.000đ mỗi ngày. Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.'
      ],
      statements: [
        { id: 'm1', type: 'noi-ro', text: 'Có 6 mệnh giá từ 10.000đ đến 500.000đ', reason: 'Requirement liệt kê đủ 6 mệnh giá.' },
        { id: 'm2', type: 'noi-ro', text: 'Số dư không đủ thì không nạp được', reason: '"Chỉ được thực hiện khi số dư ví đủ".' },
        { id: 'm3', type: 'noi-ro', text: 'Người dùng nạp được tiền cho số của người khác', reason: '"Của mình hoặc của người khác".' },
        { id: 'm4', type: 'noi-ro', text: 'Tổng tiền nạp trong một ngày không vượt quá 2.000.000đ', reason: '"Tối đa 2.000.000đ mỗi ngày".' },
        { id: 'm5', type: 'noi-ro', text: 'Nạp thành công thì người dùng nhận được thông báo', reason: '"Gửi thông báo cho người dùng".' },
        { id: 'm6', type: 'noi-ro', text: 'Khi nạp tiền, người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá', reason: 'Requirement viết đúng ba thao tác này.' },

        { id: 'm7', type: 'ngam-hieu', text: 'Nạp thất bại thì không bị trừ tiền ví', reason: 'Chỉ viết trường hợp thành công thì trừ tiền.' },
        { id: 'm8', type: 'ngam-hieu', text: 'Tiền được nạp đúng vào số đã nhập', reason: 'Không viết ra, nhưng nạp sang số khác là sai.' },
        { id: 'm9', type: 'ngam-hieu', text: 'Một giao dịch thành công chỉ bị trừ tiền một lần', reason: 'Không viết ra, nhưng trừ hai lần là lỗi mất tiền.' },
        { id: 'm10', type: 'ngam-hieu', text: 'Tài khoản chưa xác thực thì không nạp được tiền', reason: 'Chỉ viết người đã xác thực thì nạp được, không viết chiều ngược lại.' },
        { id: 'm11', type: 'ngam-hieu', text: 'Số điện thoại không hợp lệ thì không nạp được', reason: 'Không có số nhận hợp lệ thì không thể nạp.' },
        { id: 'm12', type: 'ngam-hieu', text: 'Giao dịch thất bại không tính vào hạn mức ngày', reason: 'Hạn mức tính trên tiền đã nạp, giao dịch thất bại thì chưa nạp được đồng nào.' },

        { id: 'm13', type: 'chua-ro', text: 'Số dư không đủ thì màn hình gợi ý nạp thêm tiền vào ví', reason: 'Không viết màn hình phản hồi thế nào khi thiếu tiền.' },
        { id: 'm14', type: 'chua-ro', text: 'Hạn mức 2.000.000đ mỗi ngày tính theo người nạp', reason: 'Cũng có thể tính theo số được nạp.' },
        { id: 'm15', type: 'chua-ro', text: 'Hạn mức ngày được tính lại từ 0 giờ', reason: 'Cũng có thể tính theo 24 giờ gần nhất.' },
        { id: 'm16', type: 'chua-ro', text: 'Thông báo nạp thành công được gửi qua SMS', reason: 'Có viết gửi thông báo, không viết gửi qua đâu.' },
        { id: 'm17', type: 'chua-ro', text: 'Thuê bao trả sau cũng nạp được tiền', reason: 'Requirement không nói tới loại thuê bao.' },
        { id: 'm18', type: 'chua-ro', text: 'Chọn sai nhà mạng thì hệ thống tự đổi theo số điện thoại đã nhập', reason: 'Cũng có thể báo lỗi để người dùng tự chọn lại.' }
      ]
    },
    {
      id: 'hoa-don-dien',
      title: 'Thanh toán hóa đơn điện',
      draft: true,
      requirement: [
        'Người dùng ví đã xác thực tài khoản có thể thanh toán hóa đơn điện bằng cách nhập mã khách hàng gồm 13 ký tự. Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán. Người dùng thanh toán toàn bộ số tiền của kỳ hóa đơn; giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán.'
      ],
      statements: [
        { id: 'm1', type: 'noi-ro', text: 'Mã khách hàng gồm 13 ký tự', reason: 'Requirement viết đúng con số này.' },
        { id: 'm2', type: 'noi-ro', text: 'Thanh toán toàn bộ số tiền của kỳ hóa đơn', reason: 'Requirement viết đúng câu này.' },
        { id: 'm3', type: 'noi-ro', text: 'Số dư ví không đủ thì không thanh toán được', reason: '"Chỉ được thực hiện khi số dư ví đủ".' },
        { id: 'm4', type: 'noi-ro', text: 'Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán', reason: 'Requirement viết đúng câu này.' },
        { id: 'm5', type: 'noi-ro', text: 'Người dùng tìm hóa đơn điện bằng mã khách hàng', reason: '"Bằng cách nhập mã khách hàng".' },
        { id: 'm6', type: 'noi-ro', text: 'Người dùng đã xác thực tài khoản thì được thanh toán hóa đơn điện', reason: 'Requirement mở đầu bằng điều kiện này.' },

        { id: 'm7', type: 'ngam-hieu', text: 'Thanh toán thất bại thì không bị trừ tiền ví', reason: 'Không viết ra, nhưng trừ tiền là lỗi mất tiền.' },
        { id: 'm8', type: 'ngam-hieu', text: 'Hóa đơn đã thanh toán thì không thanh toán lại được', reason: 'Chỉ viết hiển thị kỳ chưa thanh toán.' },
        { id: 'm9', type: 'ngam-hieu', text: 'Hóa đơn hiển thị phải là của mã khách hàng đã nhập', reason: 'Không viết ra, nhưng hiện hóa đơn của người khác là sai.' },
        { id: 'm10', type: 'ngam-hieu', text: 'Thanh toán thành công thì ví bị trừ tiền', reason: 'Có nhắc số dư phải đủ, nhưng không viết bước trừ tiền.' },
        { id: 'm11', type: 'ngam-hieu', text: 'Trả xong một kỳ thì kỳ đó không còn nằm trong danh sách chưa thanh toán', reason: 'Không viết việc đổi trạng thái sau khi trả.' },
        { id: 'm12', type: 'ngam-hieu', text: 'Mã khách hàng không tồn tại thì không thanh toán được', reason: 'Không tìm ra hóa đơn thì không có gì để trả.' },

        { id: 'm13', type: 'chua-ro', text: 'Có nhiều kỳ chưa thanh toán thì hệ thống hiển thị tất cả', reason: 'Cũng có thể chỉ hiện kỳ cũ nhất hoặc mới nhất.' },
        { id: 'm14', type: 'chua-ro', text: 'Thanh toán thành công thì người dùng nhận được SMS', reason: 'Requirement không nhắc tới thông báo.' },
        { id: 'm15', type: 'chua-ro', text: 'Mã khách hàng có thể chứa cả chữ và số', reason: 'Chỉ viết "13 ký tự", không viết loại ký tự.' },
        { id: 'm16', type: 'chua-ro', text: 'Người dùng được trả kỳ mới trước khi trả kỳ cũ', reason: 'Không viết thứ tự thanh toán giữa các kỳ.' },
        { id: 'm17', type: 'chua-ro', text: 'Hóa đơn quá hạn vẫn thanh toán được qua ví', reason: 'Requirement không nói tới hạn thanh toán.' },
        { id: 'm18', type: 'chua-ro', text: 'Mã khách hàng được lưu lại cho lần thanh toán sau', reason: 'Requirement không nói tới việc lưu mã.' }
      ]
    }
  ]
};
