// Nội dung các bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
// Mỗi thẻ chỉ được thuộc đúng một thùng. source là câu requirement làm căn cứ, để duyệt nội dung, không hiện trong game.
const DATA = {
  passRate: 0.7,
  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      requirement: [
        'Người dùng nạp tiền điện thoại trả trước bằng tiền trong ví.',
        'Tài khoản phải được xác thực trước khi nạp tiền. Mỗi tài khoản được nạp tối đa 2.000.000đ mỗi ngày.',
        'Mỗi giao dịch nạp tiền gồm một số điện thoại nhận có 10 chữ số và một mệnh giá từ 10.000đ đến 500.000đ. Giao dịch có ba trạng thái: Đang xử lý, Thành công, Thất bại.',
        'Ví cho biết số dư hiện có và lưu lịch sử cộng tiền, trừ tiền.',
        'Chỉ nạp được cho nhà mạng đang được hỗ trợ. Nhà mạng phải phản hồi trong 60 giây, nếu không hệ thống hoàn tiền vào ví.'
      ],
      bins: [
        { id: 'giao-dich', name: 'Giao dịch nạp tiền', main: true },
        { id: 'tai-khoan', name: 'Tài khoản' },
        { id: 'vi', name: 'Ví' },
        { id: 'nha-mang', name: 'Nhà mạng' }
      ],
      cards: [
        { id: 'so-nhan', bin: 'giao-dich', text: 'Số điện thoại nhận, 10 chữ số', source: 'Mỗi giao dịch nạp tiền gồm một số điện thoại nhận có 10 chữ số.' },
        { id: 'menh-gia', bin: 'giao-dich', text: 'Mệnh giá từ 10.000đ đến 500.000đ', source: 'Mỗi giao dịch nạp tiền gồm một mệnh giá từ 10.000đ đến 500.000đ.' },
        { id: 'trang-thai', bin: 'giao-dich', text: 'Trạng thái: Đang xử lý, Thành công, Thất bại', source: 'Giao dịch có ba trạng thái: Đang xử lý, Thành công, Thất bại.' },
        { id: 'xac-thuc', bin: 'tai-khoan', text: 'Đã xác thực hay chưa', source: 'Tài khoản phải được xác thực trước khi nạp tiền.' },
        { id: 'han-muc', bin: 'tai-khoan', text: 'Hạn mức nạp 2.000.000đ mỗi ngày', source: 'Mỗi tài khoản được nạp tối đa 2.000.000đ mỗi ngày.' },
        { id: 'so-du', bin: 'vi', text: 'Số dư hiện có', source: 'Ví cho biết số dư hiện có.' },
        { id: 'lich-su', bin: 'vi', text: 'Lịch sử cộng tiền, trừ tiền', source: 'Ví lưu lịch sử cộng tiền, trừ tiền.' },
        { id: 'ho-tro', bin: 'nha-mang', text: 'Đang được hỗ trợ hay không', source: 'Chỉ nạp được cho nhà mạng đang được hỗ trợ.' },
        { id: 'phan-hoi', bin: 'nha-mang', text: 'Thời gian phản hồi tối đa 60 giây', source: 'Nhà mạng phải phản hồi trong 60 giây.' }
      ]
    },
    {
      id: 'hoa-don-dien',
      title: 'Thanh toán hóa đơn điện',
      requirement: [
        'Người dùng trả hóa đơn điện bằng tiền trong ví.',
        'Hóa đơn điện được tra bằng mã khách hàng gồm đúng 13 ký tự. Mỗi hóa đơn ghi kỳ dùng điện, tổng tiền điện của kỳ đó, hạn trả và cho biết đã được trả hay chưa.',
        'Mỗi giao dịch thanh toán ghi thời điểm người dùng xác nhận trả, phí dịch vụ 1.000đ và một mã tra cứu để đối soát. Giao dịch có ba trạng thái: Đang xử lý, Thành công, Thất bại.',
        'Ví cho biết số dư hiện có và ngân hàng liên kết để nạp thêm tiền. Ví đang bị khóa thì không trả được hóa đơn.'
      ],
      bins: [
        { id: 'giao-dich', name: 'Giao dịch thanh toán', main: true },
        { id: 'hoa-don', name: 'Hóa đơn điện' },
        { id: 'vi', name: 'Ví' }
      ],
      cards: [
        { id: 'thoi-diem', bin: 'giao-dich', text: 'Thời điểm người dùng xác nhận trả', source: 'Mỗi giao dịch thanh toán ghi thời điểm người dùng xác nhận trả.' },
        { id: 'phi', bin: 'giao-dich', text: 'Phí dịch vụ 1.000đ', source: 'Mỗi giao dịch thanh toán ghi phí dịch vụ 1.000đ.' },
        { id: 'ma-tra-cuu', bin: 'giao-dich', text: 'Mã tra cứu để đối soát', source: 'Mỗi giao dịch thanh toán ghi một mã tra cứu để đối soát.' },
        { id: 'trang-thai', bin: 'giao-dich', text: 'Trạng thái: Đang xử lý, Thành công, Thất bại', source: 'Giao dịch có ba trạng thái: Đang xử lý, Thành công, Thất bại.' },
        { id: 'ma-kh', bin: 'hoa-don', text: 'Mã khách hàng, đúng 13 ký tự', source: 'Hóa đơn điện được tra bằng mã khách hàng gồm đúng 13 ký tự.' },
        { id: 'ky', bin: 'hoa-don', text: 'Kỳ dùng điện', source: 'Mỗi hóa đơn ghi kỳ dùng điện.' },
        { id: 'tong-tien', bin: 'hoa-don', text: 'Tổng tiền điện của kỳ', source: 'Mỗi hóa đơn ghi tổng tiền điện của kỳ đó.' },
        { id: 'han-tra', bin: 'hoa-don', text: 'Hạn trả', source: 'Mỗi hóa đơn ghi hạn trả.' },
        { id: 'da-tra', bin: 'hoa-don', text: 'Đã được trả hay chưa', source: 'Mỗi hóa đơn cho biết đã được trả hay chưa.' },
        { id: 'so-du', bin: 'vi', text: 'Số dư hiện có', source: 'Ví cho biết số dư hiện có.' },
        { id: 'lien-ket', bin: 'vi', text: 'Ngân hàng liên kết để nạp thêm', source: 'Ví cho biết ngân hàng liên kết để nạp thêm tiền.' },
        { id: 'khoa', bin: 'vi', text: 'Đang hoạt động hay bị khóa', source: 'Ví đang bị khóa thì không trả được hóa đơn.' }
      ]
    }
  ]
};
