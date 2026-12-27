// Nội dung các bài và các con số để chỉnh độ khó. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
//
// NỘI DUNG TẠM, CHỜ DUYỆT: các mệnh đề (statements) dưới đây do AI soạn để chạy thử game,
// chưa phải bộ mệnh đề trong de-dap-chuot.md. Khi thay bằng bộ đã duyệt thì xóa dòng draft: true của bài đó.
const DATA = {
  passRate: 0.7,
  decoys: 6,          // số con khác loại trong mỗi đợt
  maxUp: 3,           // số con ngoi lên cùng lúc, tối đa
  upBase: 3000,       // thời gian ngoi lên = upBase + upPerWord * số từ (mili giây)
  upPerWord: 400,
  spawnGap: 900,      // khoảng cách giữa hai lần ngoi lên (mili giây)

  types: [
    { id: 'noi-ro', name: 'Nói rõ', desc: 'Requirement viết thẳng ra điều này.' },
    { id: 'ngam-hieu', name: 'Ngầm hiểu', desc: 'Requirement không viết ra, nhưng đọc là suy ra được chắc chắn.' },
    { id: 'chua-ro', name: 'Chưa rõ', desc: 'Requirement chưa đủ để kết luận đúng hay sai, phải hỏi lại.' }
  ],

  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      draft: true,
      requirement: [
        'Người dùng nạp tiền điện thoại trả trước bằng tiền trong ví.',
        'Tài khoản phải được xác thực trước khi nạp tiền. Mỗi tài khoản được nạp tối đa 2.000.000đ mỗi ngày.',
        'Mỗi giao dịch nạp tiền gồm một số điện thoại nhận có 10 chữ số và một mệnh giá từ 10.000đ đến 500.000đ. Giao dịch có ba trạng thái: Đang xử lý, Thành công, Thất bại.',
        'Ví cho biết số dư hiện có và lưu lịch sử cộng tiền, trừ tiền.',
        'Chỉ nạp được cho nhà mạng đang được hỗ trợ. Nhà mạng phải phản hồi trong 60 giây, nếu không hệ thống hoàn tiền vào ví.'
      ],
      statements: [
        { id: 'r-xac-thuc', type: 'noi-ro', text: 'Tài khoản phải xác thực xong mới được nạp tiền.', reason: 'Requirement viết: tài khoản phải được xác thực trước khi nạp tiền.' },
        { id: 'r-han-muc', type: 'noi-ro', text: 'Một tài khoản nạp tối đa 2.000.000đ mỗi ngày.', reason: 'Requirement ghi đúng con số này cho mỗi tài khoản.' },
        { id: 'r-so-nhan', type: 'noi-ro', text: 'Số điện thoại nhận có 10 chữ số.', reason: 'Requirement viết: một số điện thoại nhận có 10 chữ số.' },
        { id: 'r-menh-gia', type: 'noi-ro', text: 'Mệnh giá nhỏ nhất là 10.000đ.', reason: 'Requirement viết: mệnh giá từ 10.000đ đến 500.000đ.' },
        { id: 'r-hoan-tien', type: 'noi-ro', text: 'Nhà mạng không phản hồi trong 60 giây thì tiền được hoàn vào ví.', reason: 'Câu cuối của requirement viết thẳng cách xử lý này.' },
        { id: 'r-trang-thai', type: 'noi-ro', text: 'Giao dịch có trạng thái Đang xử lý.', reason: 'Đây là một trong ba trạng thái được liệt kê.' },

        { id: 'n-so-du', type: 'ngam-hieu', text: 'Số dư ví thấp hơn mệnh giá thì không nạp được.', reason: 'Không có câu nào viết vậy, nhưng tiền nạp lấy từ ví nên ví phải đủ tiền.' },
        { id: 'n-9-so', type: 'ngam-hieu', text: 'Số điện thoại nhận có 9 chữ số bị từ chối.', reason: 'Requirement chỉ nói số nhận có 10 chữ số. Từ đó suy ra 9 chữ số là không hợp lệ.' },
        { id: 'n-600k', type: 'ngam-hieu', text: 'Không tạo được giao dịch có mệnh giá 600.000đ.', reason: 'Requirement không nhắc tới 600.000đ, nhưng số này vượt mức tối đa 500.000đ.' },
        { id: 'n-tru-tien', type: 'ngam-hieu', text: 'Nạp thành công thì số dư ví giảm.', reason: 'Requirement không viết ra, nhưng nạp bằng tiền trong ví thì số dư phải giảm.' },
        { id: 'n-cong-don', type: 'ngam-hieu', text: 'Hệ thống phải cộng dồn số tiền mỗi tài khoản đã nạp trong ngày.', reason: 'Muốn giữ đúng hạn mức mỗi ngày thì hệ thống phải biết tổng đã nạp.' },
        { id: 'n-lich-su', type: 'ngam-hieu', text: 'Khoản tiền được hoàn có trong lịch sử của ví.', reason: 'Hoàn tiền là một lần cộng tiền, mà ví lưu lịch sử cộng tiền.' },

        { id: 'c-0-gio', type: 'chua-ro', text: 'Hạn mức mỗi ngày được tính lại vào lúc 0 giờ.', reason: 'Requirement chỉ nói "mỗi ngày". Cần hỏi: tính theo ngày lịch hay đủ 24 giờ?' },
        { id: 'c-boi-so', type: 'chua-ro', text: 'Mệnh giá phải là bội số của 10.000đ.', reason: 'Requirement chỉ cho khoảng từ 10.000đ đến 500.000đ. Cần hỏi: 15.000đ có được không?' },
        { id: 'c-that-bai', type: 'chua-ro', text: 'Giao dịch thất bại vẫn tính vào hạn mức mỗi ngày.', reason: 'Requirement không nói hạn mức tính những giao dịch nào. Cần hỏi lại.' },
        { id: 'c-nguoi-khac', type: 'chua-ro', text: 'Người dùng được nạp cho số điện thoại của người khác.', reason: 'Requirement chỉ nói "số điện thoại nhận", không nói số đó phải là của ai.' },
        { id: 'c-tre', type: 'chua-ro', text: 'Nhà mạng báo thành công sau khi ví đã được hoàn tiền thì giao dịch chuyển sang Thành công.', reason: 'Requirement không nói cách xử lý khi phản hồi đến sau 60 giây. Cần hỏi lại.' },
        { id: 'c-huy', type: 'chua-ro', text: 'Người dùng hủy được giao dịch đang xử lý.', reason: 'Requirement không nhắc tới việc hủy giao dịch. Cần hỏi: có cho hủy không?' }
      ]
    },
    {
      id: 'hoa-don-dien',
      title: 'Thanh toán hóa đơn điện',
      draft: true,
      requirement: [
        'Người dùng trả hóa đơn điện bằng tiền trong ví.',
        'Hóa đơn điện được tra bằng mã khách hàng gồm đúng 13 ký tự. Mỗi hóa đơn ghi kỳ dùng điện, tổng tiền điện của kỳ đó, hạn trả và cho biết đã được trả hay chưa.',
        'Mỗi giao dịch thanh toán ghi thời điểm người dùng xác nhận trả, phí dịch vụ 1.000đ và một mã tra cứu để đối soát. Giao dịch có ba trạng thái: Đang xử lý, Thành công, Thất bại.',
        'Ví cho biết số dư hiện có và ngân hàng liên kết để nạp thêm tiền. Ví đang bị khóa thì không trả được hóa đơn.'
      ],
      statements: [
        { id: 'r-ma-kh', type: 'noi-ro', text: 'Mã khách hàng gồm đúng 13 ký tự.', reason: 'Requirement viết đúng con số này.' },
        { id: 'r-phi', type: 'noi-ro', text: 'Mỗi giao dịch có phí dịch vụ 1.000đ.', reason: 'Requirement viết: mỗi giao dịch thanh toán ghi phí dịch vụ 1.000đ.' },
        { id: 'r-khoa', type: 'noi-ro', text: 'Ví đang bị khóa thì không trả được hóa đơn.', reason: 'Câu cuối của requirement viết thẳng điều này.' },
        { id: 'r-han-tra', type: 'noi-ro', text: 'Trên hóa đơn có ghi hạn trả.', reason: 'Hạn trả nằm trong danh sách thông tin của hóa đơn.' },
        { id: 'r-ma-tra-cuu', type: 'noi-ro', text: 'Mỗi giao dịch có một mã tra cứu để đối soát.', reason: 'Requirement viết: mỗi giao dịch ghi một mã tra cứu để đối soát.' },
        { id: 'r-thoi-diem', type: 'noi-ro', text: 'Giao dịch ghi lại thời điểm người dùng xác nhận trả.', reason: 'Requirement liệt kê thời điểm này trong thông tin của giao dịch.' },

        { id: 'n-12', type: 'ngam-hieu', text: 'Nhập mã khách hàng 12 ký tự thì không tra được hóa đơn.', reason: 'Requirement chỉ nói mã gồm đúng 13 ký tự. Từ đó suy ra 12 ký tự là không hợp lệ.' },
        { id: 'n-so-du', type: 'ngam-hieu', text: 'Số dư ví thấp hơn tổng tiền điện thì không trả được hóa đơn.', reason: 'Không có câu nào viết vậy, nhưng hóa đơn trả bằng tiền trong ví nên ví phải đủ tiền.' },
        { id: 'n-khac-ma', type: 'ngam-hieu', text: 'Hai giao dịch khác nhau không được trùng mã tra cứu.', reason: 'Mã dùng để đối soát, nên trùng mã thì không biết là giao dịch nào.' },
        { id: 'n-da-tra', type: 'ngam-hieu', text: 'Trả thành công thì hóa đơn chuyển sang đã được trả.', reason: 'Hóa đơn cho biết đã được trả hay chưa, nên phải đổi theo sau khi trả xong.' },
        { id: 'n-xac-nhan', type: 'ngam-hieu', text: 'Người dùng phải có bước xác nhận khi trả hóa đơn.', reason: 'Requirement không mô tả bước này, nhưng có ghi thời điểm xác nhận thì phải có bước xác nhận.' },
        { id: 'n-tru-tien', type: 'ngam-hieu', text: 'Trả thành công thì số dư ví giảm.', reason: 'Requirement không viết ra, nhưng trả bằng tiền trong ví thì số dư phải giảm.' },

        { id: 'c-qua-han', type: 'chua-ro', text: 'Hóa đơn quá hạn vẫn trả được bằng ví.', reason: 'Requirement có hạn trả nhưng không nói quá hạn thì sao. Cần hỏi lại.' },
        { id: 'c-hoan-phi', type: 'chua-ro', text: 'Giao dịch thất bại thì người dùng được hoàn phí dịch vụ.', reason: 'Requirement không nói phí được xử lý thế nào khi giao dịch thất bại.' },
        { id: 'c-mot-phan', type: 'chua-ro', text: 'Người dùng được trả một phần tiền điện của kỳ.', reason: 'Requirement không nói phải trả đủ một lần hay được chia nhỏ. Cần hỏi lại.' },
        { id: 'c-chu-cai', type: 'chua-ro', text: 'Mã khách hàng có thể chứa chữ cái.', reason: 'Requirement chỉ nói "13 ký tự". Cần hỏi: ký tự gồm những loại nào?' },
        { id: 'c-khoa-giua', type: 'chua-ro', text: 'Ví bị khóa trong lúc giao dịch đang xử lý thì giao dịch đó vẫn được làm tiếp cho xong.', reason: 'Requirement chỉ nói ví đang khóa thì không trả được, không nói khi khóa giữa chừng.' },
        { id: 'c-ky-cu', type: 'chua-ro', text: 'Còn nợ nhiều kỳ thì phải trả hóa đơn của kỳ cũ nhất trước.', reason: 'Requirement không nói về thứ tự trả khi có nhiều hóa đơn. Cần hỏi lại.' }
      ]
    }
  ]
};
