// Game mẫu: bấm nút đủ số lần là xong. Chỉ để minh họa đủ 4 lệnh của SDK, hãy thay bằng game của bạn.
const root = document.getElementById('game');
let state;

// 1. Bắt đầu: nhận tên người chơi và bài chơi dở (null nếu chưa có).
SkillLab.ready(({ player, save }) => {
  state = save || { clicks: 0 };
  render(player);
});

function render(player) {
  const done = state.clicks >= DATA.target;
  root.innerHTML = `
    <h1></h1>
    <p>${done ? 'Xong rồi!' : 'Bấm nút cho đủ số lần.'}</p>
    <p class="count">${state.clicks}/${DATA.target}</p>
    <button id="main">${done ? 'Chơi lại' : 'Bấm'}</button>
    <button id="exit">Thoát</button>`;
  root.querySelector('h1').textContent = `Chào ${player}`;   // chữ người dùng nhập: dùng textContent

  root.querySelector('#main').onclick = () => {
    if (done) {
      state = { clicks: 0 };
      SkillLab.save(null);          // xóa bài chơi dở để chơi lại từ đầu
    } else {
      state.clicks++;
      SkillLab.save(state);         // 2. Lưu ngay mỗi khi trạng thái đổi
      if (state.clicks === DATA.target) {
        // 3. Kết thúc: gọi đúng một lần cho mỗi lượt chơi
        SkillLab.finish({ score: state.clicks, maxScore: DATA.target, passed: true });
      }
    }
    render(player);
  };
  root.querySelector('#exit').onclick = () => SkillLab.exit();   // 4. Quay về danh sách game
}
