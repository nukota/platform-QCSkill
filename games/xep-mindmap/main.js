// Luật chơi của Xếp hàng Mindmap. Nội dung bài nằm ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  const reqBox = document.getElementById('req');
  const live = document.getElementById('live');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // state = { level, phase: 'intro' | 'play' | 'result', queue: [cardId], bins: { binId: [cardId] }, lane, best: { levelId: số thẻ đúng } }
  // queue[0] là thẻ nhân vật đang cầm. Phần tử cuối của mỗi thùng là thẻ trên cùng.
  let state;
  let drag = null;

  const level = () => DATA.levels[state.level];
  const card = id => level().cards.find(c => c.id === id);
  const passed = (score, lv) => score >= lv.cards.length * DATA.passRate;
  const save = () => SkillLab.save(state);

  // Bài lưu từ bản dữ liệu cũ có thể không còn khớp với data.js.
  function isValid(s) {
    const lv = s && s.best && DATA.levels[s.level];
    if (!lv) return false;
    if (s.phase === 'intro') return true;
    if (!Array.isArray(s.queue) || !s.bins || !lv.bins.every(b => Array.isArray(s.bins[b.id]))) return false;
    const ids = [...s.queue, ...lv.bins.flatMap(b => s.bins[b.id])];
    return ids.length === lv.cards.length && lv.cards.every(c => ids.includes(c.id));
  }

  /* ---------- Luật ---------- */
  function openLevel(i) {
    Object.assign(state, { level: i, phase: 'intro', queue: [], bins: {}, lane: 0 });
    save(); render(); scrollTo(0, 0);
  }

  function start() {
    const queue = level().cards.map(c => c.id);
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    Object.assign(state, { phase: 'play', queue, bins: Object.fromEntries(level().bins.map(b => [b.id, []])), lane: 0 });
    save(); render(); scrollTo(0, 0);
  }

  // from = null: xếp thẻ đang cầm. from = id thùng: chuyển thẻ trên cùng của thùng đó.
  function place(from, lane) {
    const to = level().bins[lane];
    const source = from ? state.bins[from] : state.queue;
    if (!source.length || from === to.id) return render();
    const id = from ? source.pop() : source.shift();
    state.bins[to.id].push(id);
    state.lane = lane;
    save(); render(!from);
    thud(lane);
    live.textContent = `Đã xếp "${card(id).text}" vào ${to.name}. ` +
      (state.queue.length ? `Thẻ tiếp theo: ${card(state.queue[0]).text}` : 'Hết thẻ, có thể chốt.');
  }

  // Hết thẻ trên băng chuyền và robot đang trống tay: gắp thẻ trên cùng của thùng đang đứng.
  // Thẻ gắp lên quay lại đầu hàng đợi, nên thả lại bằng mọi cách như thẻ bình thường.
  function lift() {
    const bin = level().bins[state.lane];
    if (state.queue.length || !state.bins[bin.id].length) return;
    const id = state.bins[bin.id].pop();
    state.queue.push(id);
    save(); render();
    live.textContent = `Đã gắp "${card(id).text}" khỏi ${bin.name}.`;
  }

  function walk(lane) {
    if (lane < 0 || lane >= level().bins.length || lane === state.lane) return;
    state.lane = lane;
    save(); render();
    live.textContent = `Thùng ${level().bins[lane].name}`;
  }

  const binOf = id => level().bins.find(b => state.bins[b.id].includes(id));
  const countCorrect = () => level().cards.filter(c => binOf(c.id).id === c.bin).length;

  function finish() {
    if (state.phase !== 'play' || state.queue.length) return;
    state.phase = 'result';
    state.best[level().id] = Math.max(state.best[level().id] || 0, countCorrect());
    save();
    // Cổng chỉ lấy lượt cao nhất, nên gửi tổng điểm tốt nhất của mọi bài.
    SkillLab.finish({ ...total(), passed: DATA.levels.every(lv => passed(state.best[lv.id] || 0, lv)) });
    render(); scrollTo(0, 0);
  }

  const total = () => ({
    score: DATA.levels.reduce((n, lv) => n + (state.best[lv.id] || 0), 0),
    maxScore: DATA.levels.reduce((n, lv) => n + lv.cards.length, 0)
  });

  /* ---------- Vẽ ---------- */
  const requirement = () => level().requirement.map(p => `<p>${p}</p>`).join('');
  const box = (id, cls, attrs = '') => `<div class="box ${cls}" data-key="${id}" ${attrs}>${card(id).text}</div>`;

  function render(beltMoved) {
    const old = new Map([...root.querySelectorAll('[data-key]')].map(el => [el.dataset.key, el.getBoundingClientRect()]));
    root.className = state.phase;
    root.innerHTML = { intro: viewIntro, play: viewPlay, result: viewResult }[state.phase]();
    if (state.phase === 'play') { putWalker(); glide(old, beltMoved); }
    if (state.phase === 'result') drawBranches();
  }

  function viewIntro() {
    const tabs = DATA.levels.map((lv, i) => `
      <button class="tab" data-act="level" data-i="${i}" ${i === state.level ? 'aria-current="true"' : ''}>
        <strong>Bài ${i + 1}. ${lv.title}</strong>
        <span>${lv.id in state.best ? `Tốt nhất ${state.best[lv.id]}/${lv.cards.length}` : `${lv.bins.length} thùng, ${lv.cards.length} thẻ`}</span>
      </button>`).join('');
    return `
      <header class="hello">${ROBOT}<h1>Xếp hàng Mindmap</h1>
        <nav class="tabs" aria-label="Chọn bài">${tabs}</nav></header>
      <div class="brief">
        <section class="paper"><h2>Requirement</h2>${requirement()}</section>
        <section class="how">
          <h2>Cách chơi</h2>
          <p>Xếp từng thẻ trên băng chuyền vào thùng của object mà thẻ đó mô tả. Đúng từ ${DATA.passRate * 100}% số thẻ là qua bài.</p>
          <dl>
            <dt>Chuột</dt><dd>Kéo thẻ rồi thả vào thùng</dd>
            <dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Di chuyển robot</dd>
            <dt><kbd>↓</kbd> <kbd>Space</kbd></dt><dd>Thả thẻ xuống thùng</dd>
            <dt><kbd>1</kbd> đến <kbd>${level().bins.length}</kbd></dt><dd>Thả ngay vào thùng số đó</dd>
            <dt><kbd>↑</kbd></dt><dd>Gắp thẻ lên để sửa, khi băng chuyền đã hết thẻ</dd>
            <dt><kbd>R</kbd></dt><dd>Xem lại requirement</dd>
          </dl>
          <p class="note"><strong>Lưu ý:</strong> chỉ chuyển được thẻ nằm trên cùng. Muốn lấy thẻ nằm dưới, phải chuyển các thẻ đè lên nó đi trước.</p>
          <button class="btn" data-act="start">Bắt đầu xếp</button>
        </section>
      </div>`;
  }

  const ROBOT = `<svg viewBox="0 0 230 126" aria-hidden="true">
    <path class="ink" d="M115 6v20" /><rect class="wheel" x="83" y="2" width="64" height="14" rx="6" />
    <path class="arm out" d="M68 68C36 66 22 84 22 122M162 68c32-2 46 16 46 54" />
    <path class="arm" d="M68 68C36 66 22 84 22 122M162 68c32-2 46 16 46 54" />
    <rect class="head-box" x="59" y="21" width="112" height="78" rx="28" />
    <rect class="screen" x="73" y="35" width="84" height="48" rx="20" />
    <g class="eyes"><circle cx="97" cy="55" r="8" /><circle cx="133" cy="55" r="8" /></g>
    <path class="smile" d="M106 69q9 7 18 0" />
  </svg>`;

  // Nắp thùng carton đang mở. Phần thân thùng vẽ bằng CSS để cao thêm được khi có nhiều thẻ.
  const FLAPS = `<svg class="flaps" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true">
    <path class="mouth" d="M4 45 11 27h78l7 18z" /><path class="back" d="M11 27 15 4h70l4 23z" />
    <path class="side" d="M4 45 0.6 30 8 11l3 16zM96 45l3.4-15L92 11l-3 16z" />
  </svg>`;

  function viewPlay() {
    const lv = level();
    const [held, ...belt] = state.queue;
    const placed = lv.cards.length - state.queue.length;
    const bins = lv.bins.map((b, i) => {
      const pile = state.bins[b.id].slice().reverse();
      return `
        <section class="bin c${i} ${i === state.lane ? 'on' : ''}" data-lane="${i}" aria-label="Thùng ${b.name}">
          ${FLAPS}
          <div class="crate">${pile.map((id, k) => box(id, k ? 'under' : 'grab', k ? '' : `data-from="${b.id}"`)).join('') || '<p class="hint">Thùng trống</p>'}</div>
          <div class="front"><kbd aria-label="Phím ${i + 1}">${i + 1}</kbd><h2>${b.name}<small>${b.main ? 'Object chính, ' : ''}${pile.length} thẻ</small></h2></div>
        </section>`;
    }).join('');
    return `
      <header class="head">
        <h1>Bài ${state.level + 1}. ${lv.title}</h1>
        <span class="count">Đã xếp ${placed}/${lv.cards.length}</span>
        <span class="tip">Chỉ chuyển được thẻ trên cùng của mỗi thùng</span>
        <button class="btn quiet" data-act="req">Xem requirement <kbd>R</kbd></button>
      </header>
      <div class="belt" role="group" aria-label="Băng chuyền, còn ${belt.length} thẻ">
        <div class="track"></div>
        <div class="row">${belt.map(id => box(id, '')).join('')}</div>
        ${belt.length ? '' : `<p class="last">${held ? 'Băng chuyền hết thẻ. Thả thẻ robot đang cầm rồi chốt.' : 'Hết thẻ. Cần sửa thì bấm <kbd>↑</kbd> để robot gắp thẻ trên cùng, hoặc kéo thẻ đó sang thùng khác.'}</p>`}
        ${held ? '' : '<button class="btn go" data-act="finish">Chốt</button>'}
      </div>
      <div class="aisle">
        <div class="walker" data-key="*walker">${ROBOT}</div>
        ${held ? `<div class="hand">${box(held, 'grab held', 'data-from=""')}</div>` : ''}
      </div>
      <div class="bins n${lv.bins.length}">${bins}</div>`;
  }

  function viewResult() {
    const lv = level();
    const score = countCorrect();
    const ok = passed(score, lv);
    const next = state.level + 1 < DATA.levels.length;
    const sum = total();
    const branches = lv.bins.map((b, i) => {
      const own = lv.cards.filter(c => c.bin === b.id);
      const right = own.filter(c => binOf(c.id).id === b.id).length;
      const extra = state.bins[b.id].length - right;
      // Mọi thẻ nằm đúng chỗ theo đáp án. Thẻ xếp nhầm có hai dòng: mệnh đề sai in mờ, rồi mệnh đề đúng.
      const leaves = own.map(c => {
        const at = binOf(c.id);
        return at.id === b.id
          ? `<li class="leaf"><b aria-label="Bạn xếp đúng">✓</b><span>${c.text}</span></li>`
          : `<li class="leaf missed">
              <p class="was"><b aria-label="Bạn xếp sai">✗</b><span>${at.name}: ${c.text}</span></p>
              <p><b aria-label="Đáp án đúng">✓</b><span><strong>${b.name}</strong>: ${c.text}</span></p></li>`;
      }).join('');
      return `<section class="branch c${i}">
        <h3 class="node">${b.name}<small>Đúng ${right}/${own.length} thẻ${extra ? `, lẫn ${extra} thẻ sai` : ''}</small></h3>
        <ul>${leaves}</ul></section>`;
    });
    const half = Math.ceil(branches.length / 2);
    return `
      <header class="score">
        <div>
          <h1>${score}/${lv.cards.length} thẻ đúng thùng</h1>
          <p>${ok ? 'Bạn đã qua bài này.' : `Chưa qua. Cần đúng ít nhất ${Math.ceil(lv.cards.length * DATA.passRate)} thẻ.`}
            Tổng điểm tốt nhất của ${DATA.levels.length} bài: ${sum.score}/${sum.maxScore}.</p>
        </div>
        <div class="acts">
          <button class="btn ${ok ? 'line' : ''}" data-act="level" data-i="${state.level}">Làm lại bài này</button>
          <button class="btn ${ok ? '' : 'line'}" data-act="level" data-i="${next ? state.level + 1 : 0}">${next ? 'Bài tiếp theo' : 'Về bài 1'}</button>
        </div>
      </header>
      <h2>Mindmap chuẩn</h2>
      ${score < lv.cards.length ? '<p>Mọi thẻ dưới đây đã nằm đúng object. Ở thẻ bạn xếp nhầm, dòng mờ có dấu ✗ là lựa chọn của bạn, dòng có dấu ✓ là đáp án đúng.</p>' : ''}
      <div class="map">
        <svg class="wires" aria-hidden="true"></svg>
        <div class="side left">${branches.slice(half).join('')}</div>
        <div class="root">${lv.title}</div>
        <div class="side right">${branches.slice(0, half).join('')}</div>
      </div>`;
  }

  // Đặt nhân vật và thẻ đang cầm ngay trên thùng đang chọn.
  function putWalker() {
    const aisle = root.querySelector('.aisle').getBoundingClientRect();
    const bin = root.querySelector(`[data-lane="${state.lane}"]`).getBoundingClientRect();
    const x = bin.left + bin.width / 2 - aisle.left;
    for (const el of root.querySelectorAll('.walker, .hand')) {
      const half = el.offsetWidth / 2;
      el.style.left = Math.min(Math.max(x, half), aisle.width - half) - half + 'px';
    }
  }

  // Mọi thứ có data-key trượt từ vị trí cũ sang vị trí mới.
  function glide(old, beltMoved) {
    if (calm.matches) return;
    for (const el of root.querySelectorAll('[data-key]')) {
      const a = old.get(el.dataset.key);
      if (!a) continue;
      const b = el.getBoundingClientRect();
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) + Math.abs(dy) < 1) continue;
      el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.3,1)' });
    }
    if (beltMoved) root.querySelector('.track').animate([{ backgroundPositionX: '0px' }, { backgroundPositionX: '-76px' }], { duration: 260, easing: 'ease-out' });
  }

  // Thùng lún nhẹ khi thẻ rơi vào.
  function thud(lane) {
    if (calm.matches) return;
    root.querySelector(`[data-lane="${lane}"]`).animate(
      [{ transform: 'none' }, { transform: 'scale(1.02,.965)' }, { transform: 'none' }], { duration: 200, delay: 200, easing: 'ease-out' });
  }

  function drawBranches() {
    const map = root.querySelector('.map');
    const o = map.querySelector('.wires').getBoundingClientRect();
    const c = map.querySelector('.root').getBoundingClientRect();
    const curve = (x1, y1, x2, y2) => { const m = (x1 + x2) / 2; return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; };
    let paths = '';
    for (const br of map.querySelectorAll('.branch')) {
      const left = !!br.closest('.left');
      const n = br.querySelector('.node').getBoundingClientRect();
      const cls = [...br.classList].find(x => /^c\d/.test(x));
      const y = n.top + n.height / 2 - o.top;
      paths += `<path class="${cls} thick" d="${curve((left ? c.left : c.right) - o.left, c.top + c.height / 2 - o.top, (left ? n.right : n.left) - o.left, y)}"/>`;
      for (const li of br.querySelectorAll('.leaf')) {
        const r = li.getBoundingClientRect();
        paths += `<path class="${cls}" d="${curve((left ? n.left : n.right) - o.left, y, (left ? r.right : r.left) - o.left, r.top + r.height / 2 - o.top)}"/>`;
      }
    }
    map.querySelector('.wires').innerHTML = paths;
  }

  addEventListener('resize', () => {
    if (!state) return;
    if (state.phase === 'play') putWalker();
    if (state.phase === 'result') drawBranches();
  });

  /* ---------- Nút ---------- */
  root.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === 'start') start();
    if (act === 'finish') finish();
    if (act === 'level') openLevel(Number(btn.dataset.i));
    if (act === 'req') toggleRequirement();
  });

  function toggleRequirement() {
    if (reqBox.open) return reqBox.close();
    reqBox.innerHTML = `<h2 id="req-title">${level().title}</h2>${requirement()}<form method="dialog"><button class="btn">Đóng <kbd>R</kbd></button></form>`;
    reqBox.showModal();
  }

  // Đóng requirement xong thì bỏ focus khỏi nút, để Space lại thả thẻ thay vì mở lại requirement.
  reqBox.addEventListener('close', () => document.activeElement.blur());

  /* ---------- Bàn phím ---------- */
  addEventListener('keydown', ev => {
    if (!state || state.phase !== 'play' || drag || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    // Dùng ev.code vì bộ gõ tiếng Việt có thể đổi ev.key của phím chữ và phím số.
    if (ev.code === 'KeyR') {
      ev.preventDefault();
      if (!ev.repeat) toggleRequirement();
      return;
    }
    if (reqBox.open) return;
    const digit = /^(?:Digit|Numpad)([1-9])$/.exec(ev.code);
    if (digit && !ev.shiftKey) {
      const lane = Number(digit[1]) - 1;
      if (!ev.repeat && state.queue.length && lane < level().bins.length) { ev.preventDefault(); place(null, lane); }
      return;
    }
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
      ev.preventDefault();
      walk(state.lane + (ev.key === 'ArrowLeft' ? -1 : 1));
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      if (!ev.repeat) lift();
    } else if (ev.key === 'ArrowDown' || (ev.key === ' ' && !ev.target.closest('button'))) {
      ev.preventDefault();
      if (!ev.repeat && state.queue.length) place(null, state.lane);
    }
  });

  /* ---------- Kéo thả (chuột và cảm ứng) ---------- */
  const laneAt = (x, y) => {
    const bin = [...root.querySelectorAll('[data-lane]')].find(el => {
      const r = el.getBoundingClientRect();
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    });
    return bin ? Number(bin.dataset.lane) : -1;
  };

  // Kéo thẻ đang bị đè: rung các thẻ phía trên và nói phải làm gì.
  function explainBlocked(el) {
    const above = [...el.parentElement.querySelectorAll('.box')].filter(b => b.offsetTop < el.offsetTop);
    root.querySelectorAll('.bubble').forEach(b => b.remove());
    const bubble = document.createElement('p');
    bubble.className = 'bubble';
    bubble.textContent = `Thẻ này đang bị đè. Chuyển ${above.length} thẻ phía trên sang thùng khác trước.`;
    bubble.style.top = el.offsetTop + el.offsetHeight + 8 + 'px';
    el.closest('.bin').append(bubble);
    live.textContent = bubble.textContent;
    setTimeout(() => bubble.remove(), 3500);
    if (calm.matches) return;
    for (const b of above) {
      b.animate([0, -6, 6, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380 });
    }
  }

  root.addEventListener('pointerdown', ev => {
    const covered = ev.target.closest('.under');
    if (covered && !drag && !ev.button) return explainBlocked(covered);
    const el = ev.target.closest('.grab');
    if (!el || drag || ev.button) return;
    ev.preventDefault();
    if (document.activeElement) document.activeElement.blur();
    el.getAnimations().forEach(a => a.finish());
    el.setPointerCapture(ev.pointerId);
    el.classList.add('dragging');
    drag = { el, id: ev.pointerId, from: el.dataset.from || null, x: ev.clientX, y: ev.clientY + scrollY };
  });

  root.addEventListener('pointermove', ev => {
    if (!drag || ev.pointerId !== drag.id) return;
    if (ev.clientY > innerHeight - 40) scrollBy(0, 12);
    if (ev.clientY < 40) scrollBy(0, -12);
    drag.el.style.transform = `translate(${ev.clientX - drag.x}px,${ev.clientY + scrollY - drag.y}px) rotate(-2deg)`;
    const lane = laneAt(ev.clientX, ev.clientY);
    root.querySelectorAll('[data-lane]').forEach(b => b.classList.toggle('over', Number(b.dataset.lane) === lane));
  });

  function drop(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    const { from } = drag;
    const lane = ev.type === 'pointerup' ? laneAt(ev.clientX, ev.clientY) : -1;
    drag = null;
    if (lane < 0) render(); else place(from, lane);
  }
  root.addEventListener('pointerup', drop);
  root.addEventListener('pointercancel', drop);

  // Để cuối file: khi mở riêng game, ready gọi hàm này ngay lập tức.
  SkillLab.ready(({ save: saved }) => {
    state = isValid(saved) ? saved : { level: 0, phase: 'intro', queue: [], bins: {}, lane: 0, best: {} };
    render();
  });
})();
