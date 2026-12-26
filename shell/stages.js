// Lộ trình trên trang chủ: các giai đoạn của một quy trình kiểm thử, theo đúng thứ tự.
// Game chọn giai đoạn bằng trường stage trong game.js, giá trị là một id dưới đây.
// Đổi title, desc hoặc thứ tự thì sửa ở đây. Đổi id thì phải sửa cả game.js của các game đang dùng.
window.STAGES = [
  { id: 'analysis', title: 'Phân tích yêu cầu', desc: 'Đọc requirement, tìm điểm chưa rõ và rủi ro.' },
  { id: 'planning', title: 'Lập kế hoạch kiểm thử', desc: 'Chọn phạm vi, mức ưu tiên và cách kiểm thử.' },
  { id: 'design', title: 'Thiết kế kiểm thử', desc: 'Viết test scenario và test case.' },
  { id: 'setup', title: 'Chuẩn bị môi trường và dữ liệu', desc: 'Dựng môi trường, tạo dữ liệu kiểm thử.' },
  { id: 'execution', title: 'Thực thi kiểm thử', desc: 'Chạy test, so kết quả thực tế với mong đợi.' },
  { id: 'bug-report', title: 'Báo lỗi và kiểm tra lại', desc: 'Viết bug report, xác nhận lỗi đã sửa.' },
  { id: 'closure', title: 'Hồi quy và tổng kết', desc: 'Kiểm tra lại phần bị ảnh hưởng, báo cáo kết quả.' }
];
