// Luật chơi của Kiểm soát cửa khẩu. Nội dung bài và các con số nằm ở data.js, cảnh vẽ ở scene.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  const live = document.getElementById('live');

  // state = { level, screen: 'intro' | 'play' | 'result', seed, orders: [typeId], queue: [statementId],
  //           marks: { statementId: 'in' | 'out' }, best: { levelId: điểm }, passed: { levelId: true } }
  // Người thứ i trong queue được xét theo orders[floor(i / perOrder)]. Vị trí hiện tại là số phần tử của marks.
  let state;
  let busy = false;      // đang đóng dấu hoặc đang chờ xác nhận chỉ định, chưa nhận quyết định mới
  let round = 0;         // tăng khi rời màn chơi, để các bước hẹn giờ của ván cũ tự bỏ

  const level = () => DATA.levels[state.level];
  const typeOf = id => DATA.types.find(t => t.id === id);
  const statement = id => level().statements.find(s => s.id === id);
  const need = lv => Math.ceil(lv.statements.length * DATA.passRate);
  const save = () => SkillLab.save(state);
  const index = () => Object.keys(state.marks).length;
  const orderAt = i => state.orders[Math.floor(i / DATA.perOrder)];

  // Kết quả của từng người: approved, refused là đúng. leaked là duyệt nhầm, denied là từ chối nhầm.
  function verdict(id) {
    const right = statement(id).type === orderAt(state.queue.indexOf(id));
    const mark = state.marks[id];
    if (!mark) return 'waiting';
    return mark === 'in' ? (right ? 'approved' : 'leaked') : (right ? 'denied' : 'refused');
  }
  const having = v => state.queue.filter(id => verdict(id) === v);
  const score = () => having('approved').length + having('refused').length;
  const bombed = () => having('leaked').length >= DATA.plotters;
  const over = () => bombed() || index() >= state.queue.length;

  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = rand(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function wait(ms, fn) {
    const mine = round;
    setTimeout(() => { if (mine === round) fn(); }, ms);
  }

  /* ---------- Bài lưu ---------- */
  function restore(s) {
    const best = {}, passed = {};
    for (const lv of DATA.levels) {
      const n = s && s.best && s.best[lv.id];
      if (Number.isInteger(n) && n >= 0) best[lv.id] = Math.min(n, lv.statements.length);
      if (s && s.passed && s.passed[lv.id] === true) passed[lv.id] = true;
    }
    const fresh = { level: 0, screen: 'intro', seed: 0, orders: [], queue: [], marks: {}, best, passed };
    const lv = s && DATA.levels[s.level];
    if (!lv) return fresh;
    const ids = lv.statements.map(x => x.id);
    const ok = ['play', 'result'].includes(s.screen) && Number.isInteger(s.seed) && s.marks &&
      Array.isArray(s.orders) && s.orders.length === DATA.types.length && s.orders.every(typeOf) &&
      Array.isArray(s.queue) && s.queue.length === ids.length && ids.every(id => s.queue.includes(id)) &&
      Object.keys(s.marks).every(id => ids.includes(id));
    return ok ? { ...s, best, passed } : { ...fresh, level: s.level };
  }

  /* ---------- Luật ---------- */
  function openLevel(i) {
    round++;
    Object.assign(state, { level: i, screen: 'intro', orders: [], queue: [], marks: {} });
    save(); render(); scrollTo(0, 0);
  }

  // Mỗi mệnh đề xuất hiện đúng một lần. grid[i][j] là số người loại orders[j] trong chỉ định i,
  // mỗi hàng và mỗi cột cộng lại bằng perOrder, đường chéo là số người đúng chỉ định.
  function deal() {
    const n = DATA.perOrder;
    const orders = shuffle(DATA.types).map(t => t.id);
    let grid;
    do {
      const [a, b, c] = orders.map(() => rand(...DATA.rightRange));
      const x = rand(0, n - a), y = n - a - b + c - x;
      grid = [[a, x, n - a - x], [y, b, n - b - y], [n - a - y, n - b - x, c]];
    } while (grid.flat().some(v => v < 0));
    const piles = orders.map(id => shuffle(level().statements.filter(s => s.type === id)));
    const queue = grid.flatMap(row => shuffle(row.flatMap((k, j) => piles[j].splice(0, k)))).map(s => s.id);
    return { orders, queue };
  }

  function newRound() {
    round++;
    Object.assign(state, { screen: 'play', seed: rand(0, 1e6), marks: {}, ...deal() });
    save(); render(); scrollTo(0, 0);
  }

  function decide(mark) {
    if (busy || state.screen !== 'play' || over()) return;
    busy = true;
    const i = index();
    const id = state.queue[i];
    state.marks[id] = mark;
    save();
    root.querySelector('.stamps').classList.add('off');
    stamp(mark);
    live.textContent = mark === 'in' ? 'Đã duyệt.' : 'Đã từ chối.';
    wait(780, () => leave(id));
    wait(1250, () => root.querySelector('.file').classList.add('gone'));
    if (bombed()) return wait(2100, attack);
    wait(1550, () => {
      if (over()) return wait(1600, () => { record(); showEnd(); });
      drawFile();
      if (index() % DATA.perOrder === 0) showOrder(true); else open();
    });
  }

  function open() {
    busy = false;
    root.querySelector('.stamps').classList.remove('off');
    live.textContent = `Hồ sơ ${index() + 1} trên ${state.queue.length}. ${statement(state.queue[index()]).text}`;
  }

  // Người vừa được đóng dấu rời văn phòng. Từ chối nhầm không có dấu hiệu gì khác, tới lúc tổng kết mới biết.
  function leave(id) {
    const v = verdict(id);
    if (v === 'approved') {
      Scene.gate();
      Scene.move(id, 'town', 0, 2600);
      Scene.say(id, DATA.thanks[index() % DATA.thanks.length], 1500);
    } else if (v === 'leaked') {
      const n = having('leaked').length;
      const line = n >= DATA.plotters ? DATA.schemes.at(-1) : DATA.schemes[(n - 1) % (DATA.schemes.length - 1)];
      Scene.gate();
      Scene.move(id, 'corner', n - 1, 1200);
      wait(1100, () => { Scene.say(id, line, 3200, true); live.textContent = `Người vừa qua cổng vào hang ổ tội phạm và nói: ${line}`; });
    } else {
      Scene.move(id, 'back', 0, 2600);
    }
    Scene.advance();
  }

  function attack() {
    wait(1600, () => Scene.raid());
    wait(2700, () => { Scene.blast(); record(); });
    wait(4300, showEnd);
  }

  // Ghi kết quả ván, gọi đúng một lần mỗi ván.
  function record() {
    const lv = level();
    state.screen = 'result';
    state.best[lv.id] = Math.max(state.best[lv.id] || 0, score());
    if (won()) state.passed[lv.id] = true;
    save();
    // Cổng chỉ lấy lượt cao nhất, nên gửi tổng điểm tốt nhất của mọi bài.
    SkillLab.finish({ ...total(), passed: DATA.levels.every(l => state.passed[l.id]) });
  }
  const won = () => !bombed() && score() >= need(level());
  const total = () => ({
    score: DATA.levels.reduce((n, lv) => n + (state.best[lv.id] || 0), 0),
    maxScore: DATA.levels.reduce((n, lv) => n + lv.statements.length, 0)
  });

  /* ---------- Vẽ ---------- */
  const requirement = () => level().requirement.map(p => `<p>${p}</p>`).join('');
  const tool = mark => `<svg class="tool ${mark}" viewBox="0 0 80 84" aria-hidden="true">
    <path d="M40 4c12 0 18 8 18 17 0 10-9 14-9 25v8H31v-8c0-11-9-15-9-25 0-9 6-17 18-17z" fill="#8A5632"/><path d="M33 10c-5 3-6 9-4 14" fill="none" stroke="#C58E62" stroke-width="4" stroke-linecap="round"/>
    <rect x="10" y="52" width="60" height="18" rx="4" fill="#33464F"/><rect x="6" y="70" width="68" height="10" rx="2" fill="var(--m)"/></svg>`;
  const SEAL = `<svg class="seal" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3l9 8 12-4 6 11 13 2-1 13 10 8-7 11 5 12-11 6-1 13-13 1-7 11-12-5-10 8-9-9-13 2-4-12-12-5 3-13-8-10 8-10-3-13 12-4 4-12 13 1z" fill="#A92E25"/><circle cx="50" cy="50" r="31" fill="none" stroke="#7E1F18" stroke-width="3"/><path d="M50 27l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#7E1F18"/></svg>`;

  function render() {
    busy = false;
    root.className = state.screen;
    root.innerHTML = { intro: viewIntro, play: viewPlay, result: viewResult }[state.screen]();
    if (state.screen === 'play') startShift();
  }

  function viewIntro() {
    const tabs = DATA.levels.map((lv, i) => `
      <button class="tab" data-act="level" data-i="${i}" ${i === state.level ? 'aria-current="true"' : ''}>
        <strong>Bài ${i + 1}. ${lv.title}</strong>
        <span>${lv.id in state.best ? `Tốt nhất ${state.best[lv.id]}/${lv.statements.length}${state.passed[lv.id] ? ', đã qua' : ''}` : 'Chưa chơi'}</span>
      </button>`).join('');
    return `
      <header class="hello"><h1>Kiểm soát cửa khẩu</h1><nav class="tabs" aria-label="Chọn bài">${tabs}</nav></header>
      <div class="brief">
        <div class="side">
          <section class="sheet"><h2>Requirement</h2>${requirement()}</section>
          <p class="warn">Đừng để khủng bố lọt vào thành phố!</p>
        </div>
        <section class="sheet how">
          <h2>Nhiệm vụ của sĩ quan</h2>
          <p>Mỗi người tị nạn trong hàng mang một mệnh đề về requirement. Loại thông tin của mệnh đề chính là quốc tịch của họ:</p>
          <dl>${DATA.types.map(t => `<dt><span class="tag ${t.id}">${t.name}</span></dt><dd>${t.desc}</dd>`).join('')}</dl>
          <p>Hồ sơ không ghi quốc tịch, bạn phải tự suy ra. Duyệt người đúng quốc tịch đang được cho phép, từ chối những người còn lại. Cứ ${DATA.perOrder} người thì có chỉ định mới.</p>
          <p>Người bị duyệt nhầm là khủng bố trà trộn. Đủ ${DATA.plotters} người trong hang ổ tội phạm thì thành phố bị đánh bom và ván kết thúc.</p>
          <p>Mỗi quyết định đúng được 1 điểm. Đạt ${need(level())}/${level().statements.length} điểm là qua bài. Không giới hạn thời gian.</p>
          <button class="btn" data-act="round">Bắt đầu ca trực</button>
        </section>
      </div>`;
  }

  function viewPlay() {
    return `
      <div class="scene"></div>
      <div class="desk">
        <section class="sheet order"></section>
        <section class="work">
          <div class="tray"></div>
          <div class="stamps">
            <button class="press in" data-act="in">${tool('in')}<span>Duyệt</span><kbd>D</kbd></button>
            <button class="press out" data-act="out">${tool('out')}<span>Từ chối</span><kbd>T</kbd></button>
          </div>
        </section>
        <div class="notice" hidden></div>
      </div>`;
  }

  function startShift() {
    const at = index();
    const inCorner = having('leaked');
    Scene.mount(root.querySelector('.scene'), state.queue.map((id, i) => ({ id, n: state.seed + i, i }))
      .filter(p => p.i >= at || inCorner.includes(p.id))
      .map(p => p.i >= at ? { ...p, place: 'queue', at: p.i - at } : { ...p, place: 'corner', at: inCorner.indexOf(p.id) }));
    drawFile();
    showOrder(at % DATA.perOrder === 0);
  }

  function drawOrder() {
    const t = typeOf(orderAt(index()));
    root.querySelector('.order').innerHTML = `
      <header class="${t.id}"><p>Chỉ định cấp trên số ${Math.floor(index() / DATA.perOrder) + 1}/${state.orders.length}: chỉ cho phép quốc tịch</p>
        <h2>${t.name}</h2><p>${t.desc}</p></header>
      <div class="req" tabindex="0" role="region" aria-label="Requirement"><h3>Requirement: ${level().title}</h3>${requirement()}</div>`;
  }

  function drawFile() {
    const i = index();
    root.querySelector('.tray').innerHTML = `
      <article class="sheet file">
        <header><h2>Hồ sơ nhập cảnh</h2><span>Số ${i + 1}/${state.queue.length}</span></header>
        <div class="who">${Scene.portrait(state.seed + i)}
          <dl><dt>Họ tên</dt><dd>${DATA.names[(state.seed + i) % DATA.names.length]}</dd><dt>Quốc tịch</dt><dd class="unknown">Chưa xác minh</dd></dl></div>
        <div class="claim"><h3>Thông tin khai báo</h3><p>${statement(state.queue[i]).text}</p></div>
      </article>`;
  }

  // Công điện che bàn làm việc cho tới khi người chơi xác nhận, để không ai bỏ lỡ lúc đổi chỉ định.
  function showOrder(fresh) {
    busy = true;
    const t = typeOf(orderAt(index()));
    const from = Math.floor(index() / DATA.perOrder) * DATA.perOrder;
    root.querySelector('.stamps').classList.add('off');
    drawOrder();
    notice(`<div class="wire ${t.id}" role="dialog" aria-modal="true" aria-labelledby="wire">
      <p class="from">${fresh ? 'Công điện khẩn' : 'Chỉ định đang có hiệu lực'} · Ban Quản lý Cửa khẩu</p>
      <p>Người số ${from + 1} đến ${from + DATA.perOrder}: chỉ cho phép nhập cảnh quốc tịch</p>
      <h2 id="wire">${t.name}</h2>
      <button class="btn" data-act="ack">Rõ, thi hành</button>${SEAL}</div>`);
    live.textContent = `Chỉ định mới: chỉ cho phép quốc tịch ${t.name}.`;
  }

  function notice(html) {
    const el = root.querySelector('.notice');
    el.innerHTML = html;
    el.hidden = false;
    el.querySelector('.btn').focus({ preventScroll: true });
  }

  function showEnd() {
    const all = state.queue.length;
    const [look, from, title, text] = bombed()
      ? ['alarm', 'Báo động đỏ', 'Thành phố bị đánh bom', `${DATA.plotters} người bạn duyệt nhầm đã ra tay. Ca trực dừng ở hồ sơ số ${index()}.`]
      : score() === all
        ? ['perfect', 'Ca trực hoàn hảo', 'Thành phố hoàn toàn an toàn và dân tị nạn thiện lành có mái ấm mới', `Bạn xét đúng cả ${all} hồ sơ.`]
        : won()
          ? ['unsure', 'Hết ca trực', 'Thành phố hiện an toàn nhưng chúng ta không chắc chắn về tương lai.', `Bạn xét đúng ${score()}/${all} hồ sơ, đủ điểm qua bài.`]
          : ['short', 'Hết ca trực', 'Đã xét hết hàng chờ', `Bạn xét đúng ${score()}/${all} hồ sơ, chưa đủ điểm qua bài.`];
    notice(`<div class="wire end ${look}" role="dialog" aria-modal="true" aria-labelledby="wire">
      <p class="from">${from} · Ban Quản lý Cửa khẩu</p>
      <h2 id="wire">${title}</h2>
      <p>${text}</p>
      <button class="btn" data-act="result">Xem tổng kết</button></div>`);
  }

  // Con dấu bay từ khay tới hồ sơ, ấn xuống rồi để lại vết mực.
  function stamp(mark) {
    const file = root.querySelector('.file');
    const from = root.querySelector(`.press.${mark} .tool`);
    const ink = document.createElement('b');
    ink.className = 'ink ' + mark;
    ink.textContent = mark === 'in' ? 'ĐÃ DUYỆT' : 'TỪ CHỐI';
    file.append(ink);
    const a = from.getBoundingClientRect(), b = ink.getBoundingClientRect();
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.bottom + 6;
    from.animate([
      { transform: 'none', easing: 'ease-out' },
      { transform: `translate(${dx}px,${dy - 60}px) scale(1.35) rotate(-8deg)`, offset: .38, easing: 'ease-in' },
      { transform: `translate(${dx}px,${dy}px) scale(1.25) rotate(-8deg)`, offset: .52 },
      { transform: `translate(${dx}px,${dy}px) scale(1.25) rotate(-8deg)`, offset: .62, easing: 'ease-in-out' },
      { transform: 'none' }
    ], { duration: 900 });
    wait(470, () => { ink.classList.add('on'); file.classList.add('hit'); });
  }

  function viewResult() {
    const lv = level();
    const ok = won();
    const next = state.level + 1 < DATA.levels.length;
    const sum = total();
    const [leaked, denied, waiting] = ['leaked', 'denied', 'waiting'].map(having);
    const list = (title, ids, none) => `
      <section class="review"><h2>${title}${ids.length ? ` (${ids.length})` : ''}</h2>
        ${ids.length ? `<ul>${ids.map(id => { const s = statement(id); return `
          <li><p class="said">${s.text}</p>
            <p>Quốc tịch thật: <span class="tag ${s.type}">${typeOf(s.type).name}</span>${verdict(id) === 'leaked' ? `<span class="then">Chỉ định lúc đó: ${typeOf(orderAt(state.queue.indexOf(id))).name}</span>` : ''}</p>
            <p>${s.reason}</p></li>`; }).join('')}</ul>` : `<p>${none}</p>`}
      </section>`;
    return `
      <header class="sheet total ${ok ? 'ok' : 'fail'}">
        <div>
          <h1>${score()}/${lv.statements.length} điểm</h1>
          <p>${bombed() ? 'Thành phố bị đánh bom, chưa qua bài.' : ok ? 'Thành phố an toàn, bạn đã qua bài này.' : `Chưa qua bài. Cần ít nhất ${need(lv)} điểm.`}
            Tổng điểm tốt nhất của ${DATA.levels.length} bài: ${sum.score}/${sum.maxScore}.</p>
        </div>
        <div class="acts">
          <button class="btn ${ok ? 'line' : ''}" data-act="level" data-i="${state.level}">Chơi lại bài này</button>
          <button class="btn ${ok ? '' : 'line'}" data-act="level" data-i="${next ? state.level + 1 : 0}">${next ? 'Bài tiếp theo' : 'Về bài 1'}</button>
        </div>
      </header>
      <p class="headline">${denied.length ? `Bạn đã từ chối nhầm <strong>${denied.length} người</strong> đúng yêu cầu chỉ định.` : 'Bạn không từ chối nhầm ai đúng yêu cầu chỉ định.'}</p>
      <dl class="tally">
        <div><dt>Duyệt đúng</dt><dd>${having('approved').length}</dd></div>
        <div><dt>Từ chối đúng</dt><dd>${having('refused').length}</dd></div>
        <div class="bad"><dt>Duyệt nhầm</dt><dd>${leaked.length}</dd></div>
        <div class="bad"><dt>Từ chối nhầm</dt><dd>${denied.length}</dd></div>
        ${waiting.length ? `<div><dt>Chưa kịp xét</dt><dd>${waiting.length}</dd></div>` : ''}
      </dl>
      <div class="after">
        <aside class="sheet"><h2>${lv.title}</h2>${requirement()}</aside>
        <div class="reviews">
          ${list('Từ chối nhầm', denied, 'Không có ai.')}
          ${list('Duyệt nhầm', leaked, 'Không có ai.')}
        </div>
      </div>`;
  }

  /* ---------- Điều khiển ---------- */
  function acknowledge() {
    root.querySelector('.notice').hidden = true;
    open();
    root.querySelector('.press.in').focus({ preventScroll: true });
  }

  root.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === 'level') openLevel(Number(btn.dataset.i));
    if (act === 'round') newRound();
    if (act === 'ack') acknowledge();
    if (act === 'in' || act === 'out') decide(act);
    if (act === 'result') { round++; render(); scrollTo(0, 0); }
  });

  addEventListener('keydown', ev => {
    if (!state || state.screen !== 'play' || ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    // Dùng ev.code vì bộ gõ tiếng Việt có thể đổi ev.key.
    if (ev.code === 'KeyD') decide('in');
    if (ev.code === 'KeyT') decide('out');
  });

  // Để cuối file: khi mở riêng game, ready gọi hàm này ngay lập tức.
  SkillLab.ready(({ save: saved }) => {
    state = restore(saved);
    // Thoát sau quyết định cuối nhưng trước khi ghi điểm: ghi điểm rồi vào thẳng tổng kết.
    if (state.screen === 'play' && over()) record();
    render();
  });
})();
