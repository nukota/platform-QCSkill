// Lộ trình trên trang chủ: các giai đoạn của quy trình kiểm thử đang có game, theo đúng thứ tự.
// Game chọn giai đoạn bằng trường stage trong game.js, giá trị là một id dưới đây.
// Đổi title, desc, màu hoặc thứ tự thì sửa ở đây. Đổi id thì phải sửa cả game.js của các game đang dùng.
// color: màu đậm, dùng làm nền cho chữ trắng và làm màu chữ. tint: màu nhạt cùng tông, dùng làm nền cho chữ đậm.
// Chỉ thêm giai đoạn khi đã có game cho giai đoạn đó, để lộ trình không có bước trống.
window.STAGES = [
  { id: 'analysis', title: 'Phân tích yêu cầu', desc: 'Đọc requirement, tìm điểm chưa rõ và rủi ro.', color: '#0B6E6E', tint: '#CDF1EA' },
  { id: 'design', title: 'Thiết kế kiểm thử', desc: 'Chia nhỏ nghiệp vụ, viết và review test scenario.', color: '#BF2C57', tint: '#FFDCE5' }
];
