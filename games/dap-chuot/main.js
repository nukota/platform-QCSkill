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
  let plans = [];          // lịch ngoi lên của từng đợt, xem plan()
  let clock = 0;           // thời gian đã trôi trong đợt hiện tại (mili giây)
  let frame = 0;
  let lastTick = 0;
  let toastTimer = 0;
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

  const upTime = text => DATA.upBase + DATA.upPerWord * text.trim().split(/\s+/).length;

  // Lịch cố định của một đợt, để thanh thời gian biết trước độ dài và các mốc đổi đợt.
  // Tính như thể không con nào bị đập sớm, nên không bao giờ quá maxUp con cùng lúc.
  function plan(w, i) {
    const slots = Array(DATA.maxUp).fill(0);
    const starts = {};
    const lead = i ? DATA.switchTime : 500;
    let at = lead;
    for (const id of w.deck) {
      const k = slots.indexOf(Math.min(...slots));
      starts[id] = Math.max(at, slots[k]);
      slots[k] = starts[id] + upTime(statement(id).text) + FEEDBACK + SINK;
      at = starts[id] + DATA.spawnGap;
    }
    return { lead, starts, end: Math.max(...slots) };
  }

  const waiting = () => {
    const shown = [...up.values()].map(m => m.id);
    return wave().deck.filter(id => !wave().results[id] && !shown.includes(id));
  };
  const nextStart = () => Math.min(...waiting().map(id => plans[state.wave].starts[id]));
  const waveDone = () => wave().deck.every(id => wave().results[id]);

  // Chạy ván từ đợt hiện tại. Đợt đang dở thì tua về lúc con chưa xong đầu tiên sắp ngoi lên.
  function run() {
    plans = state.waves.map(plan);
    clock = Object.keys(wave().results).length ? Math.max(0, nextStart() - 500) : 0;
    state.screen = 'play';
    save(); render();
    lastTick = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    const p = plans[state.wave];
    clock += Math.min(Math.max(0, now - lastTick), 200);
    lastTick = now;
    // Bãi đang trống thì tua nhanh tới con tiếp theo hoặc tới cuối đợt, người chơi không phải chờ.
    if (!up.size && clock >= p.lead) clock = Math.max(clock, waiting().length ? nextStart() - 400 : p.end);
    const id = waiting().find(x => p.starts[x] <= clock);
    if (id) spawn(id);
    if (clock >= p.end && !up.size && waveDone()) {
      if (!nextWave()) return finishRound();
      clock = 0;
      drawGoal();
      showToast();
    }
    drawTime();
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(toastTimer);
    up.forEach(m => clearTimeout(m.timer));
    up = new Map();
  }

  function nextWave() {
    if (state.wave + 1 >= state.waves.length) return false;
    state.wave++;
    save();
    return true;
  }

  function spawn(id) {
    const free = [...root.querySelectorAll('.hole')].map((_, i) => i).filter(i => !up.has(i) && i !== lastHole);
    if (!free.length) return;            // thử lại ở nhịp sau
    const hole = free[Math.floor(Math.random() * free.length)];
    lastHole = hole;
    const time = upTime(statement(id).text);
    up.set(hole, { id, open: true, timer: setTimeout(() => settle(hole, false), time) });
    const btn = holeEl(hole).querySelector('.mole');
    btn.querySelector('.text').textContent = statement(id).text;
    btn.style.setProperty('--time', time + 'ms');
    btn.className = 'mole';
    btn.disabled = false;
    btn.offsetWidth;                     // để transition chạy từ vị trí dưới hang
    btn.classList.add('up');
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
  }

  function finishRound() {
    stop();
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
    if (state.screen === 'ready' || state.screen === 'play') drawTime();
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
          <p>Mỗi con chuột mang một mệnh đề về requirement. Một ván có ${DATA.types.length} đợt, mỗi đợt chỉ đập một loại:</p>
          <dl>${DATA.types.map(t => `<dt class="tag ${t.id}">${t.name}</dt><dd>${t.desc}</dd>`).join('')}</dl>
          <p>Đập đúng loại được 1 điểm, đập nhầm bị trừ 1 điểm. Để lọt thì không bị trừ. Đạt ${need(level())}/${level().statements.length} điểm là qua bài.</p>
          <p>Hết đợt thì loại cần đập tự đổi và game chạy tiếp, nên hãy để ý các mốc trên thanh thời gian. Thanh nhỏ trên bảng của mỗi con cho biết nó còn ở lại bao lâu.</p>
          <p>Bấm vào con chuột, hoặc bấm phím số ghi ở hang.</p>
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

  function goal() {
    const t = typeOf(wave().type);
    return `<h1><small>Chỉ đập con</small> ${t.name}</h1><p>${t.desc}</p><div class="hud">${hud()}</div>`;
  }
  function drawGoal() {
    const el = root.querySelector('.goal');
    el.className = 'goal ' + wave().type;
    el.innerHTML = goal();
  }

  // Thanh thời gian của ván: mỗi đợt một đoạn, dài theo thời gian của đợt. Vạch giữa hai đoạn là mốc đổi đợt.
  // Đợt chưa tới thì để trắng, không lộ loại sắp phải đập.
  function timeBar() {
    return `<div class="time" role="img" aria-label="Thời gian ván đấu, ${state.waves.length} đợt">${state.waves.map((w, i) => `
      <div class="leg" style="flex-grow:${Math.round(plans[i].end)}"><span>Đợt ${i + 1}</span><div class="rail"><div class="fill"></div></div></div>`).join('')}</div>`;
  }
  function drawTime() {
    root.querySelectorAll('.leg').forEach((el, i) => {
      const part = i < state.wave ? 1 : i > state.wave ? 0 : Math.min(1, clock / plans[i].end);
      el.className = `leg ${i <= state.wave ? state.waves[i].type : ''} ${i === state.wave ? 'now' : ''}`;
      el.querySelector('.fill').style.transform = `scaleX(${part})`;
    });
  }

  function showToast() {
    const t = typeOf(wave().type);
    const el = root.querySelector('.toast');
    el.className = 'toast ' + t.id;
    el.innerHTML = `Đổi đợt! Giờ chỉ đập <strong>${t.name}</strong>`;
    el.offsetWidth;                      // chạy lại animation cho lần đổi sau
    el.classList.add('show');
    live.textContent = el.textContent;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
  }

  function viewField() {
    plans = state.waves.map(plan);
    const holes = Array.from({ length: narrow.matches ? 4 : 6 }, (_, i) => `
      <div class="hole" data-hole="${i}">
        <div class="pit"></div>
        <div class="shaft"><button class="mole" disabled>${MOLE}<span class="sign"><span class="text"></span><i class="life"></i></span></button></div>
        <div class="mound"><kbd aria-hidden="true">${i + 1}</kbd></div>
        ${HAMMER}
      </div>`).join('');
    return `
      <aside class="paper"><h2>${level().title}</h2>${requirement()}</aside>
      <section class="arena">
        <header class="goal ${wave().type}">${goal()}</header>
        ${timeBar()}
        <div class="field">${holes}<div class="toast"></div>${state.screen === 'ready' ? readyCard() : ''}</div>
      </section>`;
  }

  // Chỉ hiện trước đợt đầu tiên, hoặc khi vào lại ván đang dở.
  function readyCard() {
    const t = typeOf(wave().type);
    const resumed = state.wave > 0 || Object.keys(wave().results).length > 0;
    return `<div class="veil"><div class="card">
      <p>${resumed ? 'Đang chơi dở' : 'Bắt đầu'}, đợt ${state.wave + 1}/${state.waves.length}. Chỉ đập con mang thông tin</p>
      <h2 class="tag ${t.id}">${t.name}</h2>
      <p>${t.desc}</p>
      <button class="btn big" data-act="run">${resumed ? 'Chơi tiếp' : 'Bắt đầu'}</button>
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
    if (act === 'run') run();
  });

  addEventListener('keydown', ev => {
    if (!state || ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey || ev.shiftKey) return;
    // Dùng ev.code vì bộ gõ tiếng Việt có thể đổi ev.key của phím số.
    const digit = /^(?:Digit|Numpad)([1-6])$/.exec(ev.code);
    if (digit && state.screen === 'play') { ev.preventDefault(); whack(Number(digit[1]) - 1); }
  });

  // Chuyển sang tab khác thì dừng ván, quay lại bấm Chơi tiếp.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden || !state || state.screen !== 'play') return;
    stop();
    if (waveDone() && !nextWave()) return finishRound();
    state.screen = 'ready';
    save(); render();
  });

  // Để cuối file: khi mở riêng game, ready gọi hàm này ngay lập tức.
  SkillLab.ready(({ save: saved }) => {
    state = restore(saved);
    // Thoát đúng lúc con cuối của đợt vừa xong: chuyển tiếp như bình thường.
    if (state.screen === 'ready' && waveDone() && !nextWave()) finishRound(); else render();
  });
})();
