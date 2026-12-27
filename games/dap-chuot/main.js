// Luật chơi của Đập chuột chũi. Nội dung bài và các con số nằm ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  const live = document.getElementById('live');
  const narrow = matchMedia('(max-width: 500px)');   // điện thoại: 4 hang để cả bãi vừa màn hình
  const FEEDBACK = 900;   // thời gian hiện Đúng hoặc Sai trước khi chuột chui xuống
  const SINK = 220;       // khớp với transition của .mole trong style.css

  // state = { level, screen: 'intro' | 'ready' | 'play' | 'result', wave, score,
  //           waves: [{ type, deck: [statementId], results: { statementId: 'hit' | 'wrong' | 'missed' | 'passed' } }],
  //           best: { levelId: điểm } }
  // hit: đập đúng, wrong: đập nhầm, missed: để lọt con đúng loại, passed: bỏ qua con khác loại.
  // Con chưa có trong results là con chưa xong, nên thoát ra vào lại thì nó ngoi lên lại.
  let state;

  // Chỉ dùng trong lúc chơi, không lưu.
  let up = new Map();      // số hang -> { id, open, timer }
  let spawnTimer = 0;
  let lastHole = -1;

  const level = () => DATA.levels[state.level];
  const wave = () => state.waves[state.wave];
  const typeOf = id => DATA.types.find(t => t.id === id);
  const statement = id => level().statements.find(s => s.id === id);
  const need = lv => Math.ceil(lv.statements.length * DATA.passRate);
  const save = () => SkillLab.save(state);
  const count = (w, result) => Object.values(w.results).filter(r => r === result).length;

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ---------- Bài lưu ---------- */
  // Giữ điểm tốt nhất nếu còn hợp lệ. Ván dở không khớp với data.js hiện tại thì bỏ.
  function restore(s) {
    const best = {};
    for (const lv of DATA.levels) {
      const n = s && s.best && s.best[lv.id];
      if (Number.isInteger(n) && n >= 0) best[lv.id] = Math.min(n, lv.statements.length);
    }
    const fresh = { level: 0, screen: 'intro', wave: 0, score: 0, waves: [], best };
    const lv = s && DATA.levels[s.level];
    if (!lv) return fresh;
    if (s.screen === 'intro') return { ...fresh, level: s.level };
    const ids = lv.statements.map(x => x.id);
    const ok = Number.isInteger(s.score) && Array.isArray(s.waves) && s.waves.length === DATA.types.length && s.waves[s.wave] &&
      s.waves.every(w => typeOf(w.type) && w.results && Array.isArray(w.deck) && w.deck.every(id => ids.includes(id)));
    if (!ok) return { ...fresh, level: s.level };
    return { ...s, best, screen: s.screen === 'play' ? 'ready' : s.screen };
  }

  /* ---------- Luật ---------- */
  function openLevel(i) {
    Object.assign(state, { level: i, screen: 'intro', wave: 0, score: 0, waves: [] });
    save(); render(); scrollTo(0, 0);
  }

  function newRound() {
    const all = level().statements;
    const waves = shuffle(DATA.types).map(({ id }) => {
      const right = all.filter(s => s.type === id);
      const others = shuffle(all.filter(s => s.type !== id)).slice(0, DATA.decoys);
      return { type: id, deck: shuffle([...right, ...others]).map(s => s.id), results: {} };
    });
    Object.assign(state, { screen: 'ready', wave: 0, score: 0, waves });
    save(); render(); scrollTo(0, 0);
  }

  function startWave() {
    state.screen = 'play';
    save(); render();
    spawnTimer = setTimeout(spawn, 500);
  }

  function clearField() {
    clearTimeout(spawnTimer);
    spawnTimer = 0;
    up.forEach(m => clearTimeout(m.timer));
    up = new Map();
  }

  const waiting = () => {
    const shown = [...up.values()].map(m => m.id);
    return wave().deck.filter(id => !wave().results[id] && !shown.includes(id));
  };

  const upTime = text => DATA.upBase + DATA.upPerWord * text.trim().split(/\s+/).length;

  function spawn() {
    spawnTimer = 0;
    const [id] = waiting();
    if (!id) { if (!up.size) endWave(); return; }
    if (up.size >= DATA.maxUp) return;   // clearHole sẽ gọi lại khi có hang trống
    const free = [...root.querySelectorAll('.hole')].map((_, i) => i).filter(i => !up.has(i) && i !== lastHole);
    const hole = free[Math.floor(Math.random() * free.length)];
    lastHole = hole;
    const mole = { id, open: true, timer: setTimeout(() => settle(hole, false), upTime(statement(id).text)) };
    up.set(hole, mole);
    const el = holeEl(hole);
    el.querySelector('.sign').textContent = statement(id).text;
    const btn = el.querySelector('.mole');
    btn.className = 'mole';
    btn.disabled = false;
    btn.offsetWidth;                     // để transition chạy từ vị trí dưới hang
    btn.classList.add('up');
    spawnTimer = setTimeout(spawn, DATA.spawnGap);
  }

  // Một con chuột xong lượt: bị đập, hoặc hết giờ và tự chui xuống.
  function settle(hole, whacked) {
    const mole = up.get(hole);
    if (!mole || !mole.open || state.screen !== 'play') return;
    mole.open = false;
    clearTimeout(mole.timer);
    const right = statement(mole.id).type === wave().type;
    wave().results[mole.id] = whacked ? (right ? 'hit' : 'wrong') : (right ? 'missed' : 'passed');
    if (whacked) state.score = Math.max(0, state.score + (right ? 1 : -1));
    save();
    drawHud();

    const btn = holeEl(hole).querySelector('.mole');
    btn.disabled = true;
    if (whacked) {
      btn.classList.add('bonk', right ? 'good' : 'bad');
      const pop = document.createElement('b');
      pop.className = 'pop';
      pop.textContent = right ? '✓ Đúng, +1' : '✗ Sai, −1';
      btn.append(pop);
      live.textContent = `${right ? 'Đúng' : 'Sai'}. ${state.score} điểm.`;
    }
    mole.timer = setTimeout(() => {
      btn.classList.remove('up');
      mole.timer = setTimeout(() => clearHole(hole), SINK);
    }, whacked ? FEEDBACK : 0);
  }

  function clearHole(hole) {
    up.delete(hole);
    const btn = holeEl(hole).querySelector('.mole');
    btn.className = 'mole';
    btn.querySelectorAll('.pop').forEach(p => p.remove());
    if (!spawnTimer) spawnTimer = setTimeout(spawn, 200);
  }

  function endWave() {
    clearField();
    if (state.wave + 1 < state.waves.length) {
      state.wave++;
      state.screen = 'ready';
      save(); render();
      return;
    }
    const lv = level();
    state.screen = 'result';
    state.best[lv.id] = Math.max(state.best[lv.id] || 0, state.score);
    save();
    // Cổng chỉ lấy lượt cao nhất, nên gửi tổng điểm tốt nhất của mọi bài.
    SkillLab.finish({ ...total(), passed: DATA.levels.every(l => (state.best[l.id] || 0) >= need(l)) });
    render(); scrollTo(0, 0);
  }

  const total = () => ({
    score: DATA.levels.reduce((n, lv) => n + (state.best[lv.id] || 0), 0),
    maxScore: DATA.levels.reduce((n, lv) => n + lv.statements.length, 0)
  });

  /* ---------- Vẽ ---------- */
  const holeEl = i => root.querySelector(`[data-hole="${i}"]`);
  const requirement = () => level().requirement.map(p => `<p>${p}</p>`).join('');
  const draftNote = () => level().draft ? '<p class="draft">Mệnh đề trong bài này là nội dung tạm, đang chờ duyệt.</p>' : '';

  const MOLE = `<svg class="face" viewBox="0 0 160 112" aria-hidden="true">
    <path class="fur" d="M14 116V74C14 32 42 6 80 6s66 26 66 68v42z"/>
    <path class="belly" d="M44 116V92c0-20 14-32 36-32s36 12 36 32v24z"/>
    <g class="awake"><circle cx="54" cy="46" r="6"/><circle cx="106" cy="46" r="6"/></g>
    <path class="dizzy" d="M46 38l15 15m0-15L46 53M99 38l15 15m0-15L99 53"/>
    <path class="whisker" d="M36 68 12 62M36 76l-24 4M124 68l24-6M124 76l24 4"/>
    <ellipse class="nose" cx="80" cy="62" rx="16" ry="12"/>
    <path class="teeth" d="M71 78h18v13H71zM80 78v13"/>
  </svg>`;
  const HAMMER = `<svg class="hammer" viewBox="0 0 120 120" aria-hidden="true">
    <path class="handle" d="M56 52h14v64H56z"/><rect class="head" x="14" y="8" width="92" height="48" rx="10"/><path class="band" d="M34 8v48M86 8v48"/>
  </svg>`;

  function render() {
    root.className = state.screen;
    root.innerHTML = { intro: viewIntro, ready: viewField, play: viewField, result: viewResult }[state.screen]();
    if (state.screen === 'ready') root.querySelector('.card .btn').focus({ preventScroll: true });
  }

  function viewIntro() {
    const tabs = DATA.levels.map((lv, i) => `
      <button class="tab" data-act="level" data-i="${i}" ${i === state.level ? 'aria-current="true"' : ''}>
        <strong>Bài ${i + 1}. ${lv.title}</strong>
        <span>${lv.id in state.best ? `Tốt nhất ${state.best[lv.id]}/${lv.statements.length}` : 'Chưa chơi'}</span>
      </button>`).join('');
    return `
      <header class="hello">${MOLE}<h1>Đập chuột chũi</h1><nav class="tabs" aria-label="Chọn bài">${tabs}</nav></header>
      <div class="brief">
        <section class="paper"><h2>Requirement</h2>${requirement()}</section>
        <section class="how">
          <h2>Cách chơi</h2>
          <p>Mỗi con chuột mang một mệnh đề về requirement. Mỗi đợt chỉ đập một loại:</p>
          <dl>${DATA.types.map(t => `<dt class="tag ${t.id}">${t.name}</dt><dd>${t.desc}</dd>`).join('')}</dl>
          <p>Đập đúng loại được 1 điểm, đập nhầm bị trừ 1 điểm. Để lọt thì không bị trừ. Đạt ${need(level())}/${level().statements.length} điểm là qua bài.</p>
          <p>Bấm vào con chuột, hoặc bấm phím số ghi ở hang. Requirement luôn nằm bên cạnh khi chơi.</p>
          ${draftNote()}
          <button class="btn big" data-act="round">Đọc xong, bắt đầu</button>
        </section>
      </div>`;
  }

  function hud() {
    const w = wave();
    return `<span>Đợt ${state.wave + 1}/${state.waves.length}</span>
      <span>Còn ${w.deck.length - Object.keys(w.results).length} con</span>
      <span><strong>${state.score}</strong> điểm</span>`;
  }
  function drawHud() { root.querySelector('.hud').innerHTML = hud(); }

  function viewField() {
    const t = typeOf(wave().type);
    const holes = Array.from({ length: narrow.matches ? 4 : 6 }, (_, i) => `
      <div class="hole" data-hole="${i}">
        <div class="pit"></div>
        <div class="shaft"><button class="mole" disabled>${MOLE}<span class="sign"></span></button></div>
        <div class="mound"><kbd aria-hidden="true">${i + 1}</kbd></div>
        ${HAMMER}
      </div>`).join('');
    return `
      <aside class="paper"><h2>${level().title}</h2>${requirement()}</aside>
      <section class="arena">
        <header class="goal ${t.id}">
          <h1><small>Chỉ đập con</small> ${t.name}</h1><p>${t.desc}</p><div class="hud">${hud()}</div>
        </header>
        <div class="field">${holes}${state.screen === 'ready' ? readyCard(t) : ''}</div>
      </section>`;
  }

  function readyCard(t) {
    const resumed = Object.keys(wave().results).length > 0;
    const prev = !resumed && state.waves[state.wave - 1];
    const recap = prev ? `<p>Đợt vừa rồi: đập đúng ${count(prev, 'hit')}, đập nhầm ${count(prev, 'wrong')}, để lọt ${count(prev, 'missed')}.</p>` : '';
    return `<div class="veil"><div class="card">
      ${recap}
      <p>${resumed ? 'Đang chơi dở' : 'Tiếp theo'}, đợt ${state.wave + 1}/${state.waves.length}. Chỉ đập con mang thông tin</p>
      <h2 class="tag ${t.id}">${t.name}</h2>
      <p>${t.desc}</p>
      <button class="btn big" data-act="wave">${resumed ? 'Chơi tiếp' : `Bắt đầu đợt ${state.wave + 1}`}</button>
    </div></div>`;
  }

  function viewResult() {
    const lv = level();
    const ok = state.score >= need(lv);
    const next = state.level + 1 < DATA.levels.length;
    const sum = total();
    // Một mệnh đề có thể bị đập nhầm ở hai đợt, nên gộp lại thành một dòng.
    const wrong = lv.statements.map(s => ({ s, at: state.waves.filter(w => w.results[s.id] === 'wrong').map(w => typeOf(w.type).name) })).filter(x => x.at.length);
    const missed = lv.statements.filter(s => state.waves.some(w => w.results[s.id] === 'missed')).map(s => ({ s, at: [] }));
    const list = (title, items, none) => `
      <section class="review"><h2>${title}${items.length ? ` (${items.length})` : ''}</h2>
        ${items.length ? `<ul>${items.map(({ s, at }) => `
          <li><p class="said">${s.text}</p>
            <p><span class="tag ${s.type}">${typeOf(s.type).name}</span>${at.length ? ` <span class="was">Bạn đập khi đang tìm: ${at.join(', ')}</span>` : ''}</p>
            <p>${s.reason}</p></li>`).join('')}</ul>` : `<p>${none}</p>`}
      </section>`;
    return `
      <header class="score">
        <div>
          <h1>${state.score}/${lv.statements.length} điểm</h1>
          <p>${ok ? 'Bạn đã qua bài này.' : `Chưa qua. Cần ít nhất ${need(lv)} điểm.`}
            Tổng điểm tốt nhất của ${DATA.levels.length} bài: ${sum.score}/${sum.maxScore}.</p>
        </div>
        <div class="acts">
          <button class="btn ${ok ? 'line' : ''}" data-act="level" data-i="${state.level}">Chơi lại bài này</button>
          <button class="btn ${ok ? '' : 'line'}" data-act="level" data-i="${next ? state.level + 1 : 0}">${next ? 'Bài tiếp theo' : 'Về bài 1'}</button>
        </div>
      </header>
      <table class="waves">
        <thead><tr><th>Loại cần đập</th><th>Đập đúng</th><th>Đập nhầm</th><th>Để lọt</th></tr></thead>
        <tbody>${state.waves.map(w => `<tr><th><span class="tag ${w.type}">${typeOf(w.type).name}</span></th>
          <td>${count(w, 'hit')}</td><td>${count(w, 'wrong')}</td><td>${count(w, 'missed')}</td></tr>`).join('')}</tbody>
      </table>
      ${draftNote()}
      <div class="after">
        <aside class="paper"><h2>${lv.title}</h2>${requirement()}</aside>
        <div class="reviews">
          ${list('Đập nhầm', wrong, 'Bạn không đập nhầm con nào.')}
          ${list('Để lọt', missed, 'Bạn không để lọt con nào.')}
        </div>
      </div>`;
  }

  /* ---------- Điều khiển ---------- */
  function whack(hole) {
    const mole = up.get(hole);
    if (state.screen !== 'play' || !mole || !mole.open) return;
    settle(hole, true);
  }

  // Đập ngay khi nhấn xuống, không chờ nhả chuột.
  root.addEventListener('pointerdown', ev => {
    const hole = ev.target.closest('.mole') && ev.target.closest('.hole');
    if (hole && !ev.button) whack(Number(hole.dataset.hole));
  });

  root.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    // detail = 0: nút được kích hoạt bằng bàn phím hoặc trình đọc màn hình.
    if (btn.matches('.mole')) { if (!ev.detail) whack(Number(btn.closest('.hole').dataset.hole)); return; }
    const act = btn.dataset.act;
    if (act === 'level') openLevel(Number(btn.dataset.i));
    if (act === 'round') newRound();
    if (act === 'wave') startWave();
  });

  addEventListener('keydown', ev => {
    if (!state || ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey || ev.shiftKey) return;
    // Dùng ev.code vì bộ gõ tiếng Việt có thể đổi ev.key của phím số.
    const digit = /^(?:Digit|Numpad)([1-6])$/.exec(ev.code);
    if (digit && state.screen === 'play') { ev.preventDefault(); whack(Number(digit[1]) - 1); }
  });

  // Chuyển sang tab khác thì dừng đợt, quay lại bấm Chơi tiếp.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden || !state || state.screen !== 'play') return;
    clearField();
    if (wave().deck.every(id => wave().results[id])) return endWave();
    state.screen = 'ready';
    save(); render();
  });

  // Để cuối file: khi mở riêng game, ready gọi hàm này ngay lập tức.
  SkillLab.ready(({ save: saved }) => {
    state = restore(saved);
    // Thoát đúng lúc con cuối của đợt vừa xong: chuyển tiếp như bình thường.
    if (state.screen === 'ready' && wave().deck.every(id => wave().results[id])) endWave(); else render();
  });
})();
