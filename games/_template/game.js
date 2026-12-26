// Thông tin hiện trên cổng. File này chạy ở trang cổng, nên chỉ gọi registerGame, không viết gì khác.
registerGame({
  id: '_template',                  // bắt buộc, trùng tên thư mục
  title: 'Tên game',                // bắt buộc
  desc: 'Một câu nói người chơi phải làm gì.', // bắt buộc
  stage: 'analysis',                // bắt buộc: giai đoạn trong lộ trình, chọn id trong shell/stages.js
  kind: 'Kéo thả',                  // tùy chọn: thể loại
  icon: '🎮',                       // tùy chọn: một emoji
  author: 'Tên người làm'           // tùy chọn
});
