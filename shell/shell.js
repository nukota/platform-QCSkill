// Cổng: đọc danh sách game, mở game trong iframe, lưu tiến độ.
// Cổng không biết luật chơi của bất kỳ game nào. Quy ước với game: xem sdk/README.md.
(function () {
  'use strict';
  const KEY = 'skilllab-portal-v1';
  const READY_TIMEOUT = 5000;
  const app = document.getElementById('app');

  /* ---------- Lưu trữ ---------- */
  // { player, players: { [tên]: { [gameId]: { save, runs: [{ score, maxScore, passed, at }] } } } }
  let store = { player: '', players: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && raw.players) store = raw;
  } catch (e) { console.warn('Không đọc được tiến độ đã lưu:', e); }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); return true; }
    catch (e) { console.warn('Không lưu được tiến độ:', e); return false; }
  }
  const emptyRecord = () => ({ save: null, runs: [] });
  const readRecord = (player, id) => (Object.hasOwn(store.players, player) && store.players[player][id]) || emptyRecord();
  function writeRecord(player, id, change) {
    if (!Object.hasOwn(store.players, player)) {
      Object.defineProperty(store.players, player, { value: {}, enumerable: true, writable: true, configurable: true });
    }
    const rec = readRecord(player, id);
    change(rec);
    store.players[player][id] = rec;
    return persist();
  }
  const ratio = r => r.score / r.maxScore;
  const hasPassed = runs => runs.some(r => r.passed);
  const bestRun = runs => runs.reduce((best, r) => (!best || ratio(r) > ratio(best) ? r : best), null);

  /* ---------- Nạp thông tin game ---------- */
  const STAGES = window.STAGES;
  const COVERS = window.COVERS || [];
  const games = [];       // game hợp lệ, theo thứ tự giai đoạn rồi tới thứ tự trong registry
  const problems = [];    // { folder, message }

  function loadGame(folder) {
    return new Promise(resolve => {
      const el = document.createElement('script');
      let info = null;
      el.src = `games/${encodeURIComponent(folder)}/game.js`;
      el.registerGame = meta => { info = meta; };
      el.onerror = () => resolve({ folder, error: `Không tìm thấy games/${folder}/game.js.` });
      el.onload = () => {
        if (!info) return resolve({ folder, error: 'game.js không gọi registerGame({...}), hoặc bị lỗi cú pháp.' });
        if (info.id !== folder) return resolve({ folder, error: `id trong game.js là "${info.id}", cần trùng tên thư mục "${folder}".` });
        const missing = ['title', 'desc', 'stage'].filter(k => typeof info[k] !== 'string' || !info[k].trim());
        if (missing.length) return resolve({ folder, error: `game.js thiếu ${missing.join(', ')}.` });
        if (!STAGES.some(s => s.id === info.stage)) {
          return resolve({ folder, error: `stage "${info.stage}" không có trong shell/stages.js. Chọn một trong: ${STAGES.map(s => s.id).join(', ')}.` });
        }
        resolve({ folder, info });
      };
      document.head.appendChild(el);
    });
  }
  // Mỗi game.js gọi hàm này. currentScript cho biết lời gọi đến từ thư mục nào.
  window.registerGame = meta => document.currentScript.registerGame(meta);

  /* ---------- Tạo giao diện ---------- */
  // Luôn dùng textContent, nên chữ do game khai báo không chạy được như HTML.
  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...children.flat().filter(c => c != null && c !== false));
    return el;
  }
  const stageOf = g => STAGES.find(s => s.id === g.stage);
  const stageStyle = s => `--stage:${s.color};--tint:${s.tint}`;   // màu của giai đoạn, shell.css dùng lại
  const playUrl = g => '#/play/' + encodeURIComponent(g.id);
  const fmtDate = iso => new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });

  function page(active, ...body) {
    const link = (href, text, key) => h('a', { href, 'aria-current': active === key && 'page' }, text);
    app.replaceChildren(
      h('header', { class: 'top' },
        h('a', { class: 'brand', href: '#/' }, 'QC SkillLab'),
        h('nav', {}, link('#/', 'Lộ trình', 'home'), link('#/progress', 'Tiến độ', 'progress'), link('#/leaderboard', 'Leaderboard', 'leaderboard')),
        h('button', { class: 'btn quiet who', onclick: () => { store.player = ''; persist(); render(); } }, `${store.player} · Đổi tên`)),
      h('main', { class: 'wrap' }, body));
  }

  function viewName() {
    const input = h('input', { id: 'name', maxlength: 40, autocomplete: 'nickname', required: true });
    const submit = ev => {
      ev.preventDefault();
      const name = input.value.trim();
      if (!name) return input.focus();
      store.player = name;
      persist();
      render();
    };
    app.replaceChildren(h('main', { class: 'welcome' },
      h('form', { class: 'panel', onsubmit: submit },
        h('img', { src: 'shell/hero.svg', alt: '' }),
        h('h1', {}, 'QC SkillLab'),
        h('p', { class: 'muted' }, 'Tiến độ được lưu theo tên trên trình duyệt này.'),
        h('label', { for: 'name' }, 'Tên người chơi'),
        input,
        h('button', { class: 'btn' }, 'Vào chơi'))));
    input.focus();
  }

  // Hình minh họa: ưu tiên cover của game, rồi tới hình cổng vẽ sẵn, cuối cùng là icon trên nền màu.
  function coverOf(g) {
    const src = g.cover ? `games/${encodeURIComponent(g.id)}/${g.cover}`
      : COVERS.includes(g.id) ? `shell/covers/${encodeURIComponent(g.id)}.svg` : null;
    const icon = () => h('span', { class: 'icon' }, g.icon || '🎮');
    const img = src && h('img', { src, alt: '', onerror: () => img.replaceWith(icon()) });
    return h('span', { class: 'cover', 'aria-hidden': 'true' }, img || icon());
  }

  function statusChip(rec, showScore) {
    const best = bestRun(rec.runs);
    const [kind, text] = hasPassed(rec.runs) ? ['passed', '✓ Đã qua'] : best ? ['failed', 'Chưa qua']
      : rec.save != null ? ['playing', 'Đang chơi dở'] : ['new', 'Chưa chơi'];
    return h('span', { class: 'status ' + kind }, showScore && best ? `${text} · ${best.score}/${best.maxScore}` : text);
  }
  const stageChip = s => h('span', { class: 'stage-chip', style: stageStyle(s) }, `${STAGES.indexOf(s) + 1}. ${s.title}`);

  function gameCard(g) {
    const stage = stageOf(g);
    return h('li', {}, h('a', { class: 'game', href: playUrl(g), style: stageStyle(stage) },
      coverOf(g),
      h('span', { class: 'game-body' },
        stageChip(stage),
        h('strong', {}, g.title),
        h('span', {}, g.desc),
        h('span', { class: 'game-foot' },
          h('span', { class: 'muted' }, [g.kind, g.author].filter(Boolean).join(' · ')),
          statusChip(readRecord(store.player, g.id), true)))));
  }

  let stageFilter = '';   // giai đoạn đang lọc, rỗng là tất cả. Giữ nguyên khi chơi xong quay lại.

  function viewHome() {
    const passedIn = list => list.filter(g => hasPassed(readRecord(store.player, g.id).runs)).length;
    const result = h('section', { class: 'result', 'aria-live': 'polite' });
    const step = (id, mark, title, list, stage) => {
      const passed = passedIn(list);
      const done = list.length > 0 && passed === list.length;
      return h('li', {}, h('button', { type: 'button', class: 'step', style: stage && stageStyle(stage), 'data-stage': id, onclick: () => { stageFilter = id; showGames(); } },
        h('span', { class: 'mark', 'aria-hidden': 'true' }, done ? '✓' : mark),
        h('span', { class: 'step-title' }, title),
        h('span', { class: 'small' }, list.length ? `Đã qua ${passed}/${list.length} game` : 'Chưa có game'),
        h('span', { class: 'meter', 'aria-hidden': 'true' }, h('span', { style: `width:${list.length ? passed / list.length * 100 : 0}%` })),
        stage && h('span', { class: 'thumbs' }, list.map(coverOf))));
    };
    const steps = h('ol', { class: 'steps', 'aria-label': 'Lọc game theo giai đoạn' },
      step('', '★', 'Tất cả', games),
      STAGES.map((s, i) => step(s.id, String(i + 1), s.title, games.filter(g => g.stage === s.id), s)));

    function showGames() {
      const stage = STAGES.find(s => s.id === stageFilter);
      const list = stage ? games.filter(g => g.stage === stage.id) : games;
      steps.querySelectorAll('.step').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stage === stageFilter)));
      result.replaceChildren(
        h('div', {}, h('h2', {}, stage ? stage.title : 'Tất cả game'),
          h('p', { class: 'muted' }, stage ? stage.desc : `${games.length} game, xếp theo thứ tự các giai đoạn.`)),
        list.length ? h('ul', { class: 'games' }, list.map(gameCard))
          : h('div', { class: 'empty' }, h('strong', {}, stage ? 'Giai đoạn này chưa có game' : 'Chưa có mini-game nào')));
    }
    showGames();
    page('home',
      h('div', { class: 'hero' },
        h('div', { class: 'hero-text' }, h('h1', {}, 'Lộ trình kiểm thử'),
          h('p', {}, 'Chọn một giai đoạn để lọc game, hoặc chơi luôn game bất kỳ. Không có giai đoạn nào bị khóa.')),
        h('img', { src: 'shell/hero.svg', alt: '' })),
      problems.length > 0 && h('section', { class: 'problems', role: 'alert' },
        h('strong', {}, `${problems.length} game chưa nạp được`),
        h('ul', {}, problems.map(p => h('li', {}, h('b', {}, p.folder), ': ' + p.message)))),
      steps, result);
  }

  const table = (heads, rows) => h('div', { class: 'scroll' }, h('table', {},
    h('thead', {}, h('tr', {}, heads.map(t => h('th', {}, t)))),
    h('tbody', {}, rows)));

  function viewProgress() {
    const rows = games.map(g => {
      const rec = readRecord(store.player, g.id);
      const { runs } = rec;
      const best = bestRun(runs);
      const last = runs[runs.length - 1];
      return h('tr', {},
        h('td', {}, stageChip(stageOf(g))),
        h('td', {}, h('a', { href: playUrl(g) }, g.title)),
        h('td', {}, statusChip(rec)),
        h('td', {}, best ? `${best.score}/${best.maxScore}` : '–'),
        h('td', {}, String(runs.length)),
        h('td', {}, last ? fmtDate(last.at) : '–'));
    });
    page('progress',
      h('h1', {}, 'Tiến độ'),
      rows.length ? table(['Giai đoạn', 'Game', 'Trạng thái', 'Tốt nhất', 'Số lượt', 'Lần gần nhất'], rows)
        : h('div', { class: 'empty' }, h('strong', {}, 'Chưa có mini-game nào')));
  }

  // Điểm một game = tỉ lệ của lượt tốt nhất, quy về thang 100, để game có maxScore khác nhau vẫn so được.
  // Điểm tổng = cộng điểm của mọi game. Bằng điểm thì cùng hạng.
  function ranking(list) {
    const rows = Object.keys(store.players).map(player => {
      const played = list.map(g => readRecord(player, g.id).runs).filter(runs => runs.length);
      return {
        player,
        played: played.length,
        passed: played.filter(hasPassed).length,
        points: played.reduce((sum, runs) => sum + Math.round(ratio(bestRun(runs)) * 100), 0)
      };
    }).filter(r => r.played).sort((a, b) => b.points - a.points || a.player.localeCompare(b.player, 'vi'));
    rows.forEach((r, i) => { r.rank = i && rows[i - 1].points === r.points ? rows[i - 1].rank : i + 1; });
    return rows;
  }

  function viewLeaderboard(id) {
    const picked = games.find(g => g.id === id);
    const list = picked ? [picked] : games;
    const select = h('select', { id: 'board', onchange: ev => { location.hash = '#/leaderboard/' + encodeURIComponent(ev.target.value); } },
      h('option', { value: '' }, 'Tất cả game'),
      games.map(g => h('option', { value: g.id, selected: g === picked }, g.title)));
    const rows = ranking(list).map(r => h('tr', { class: r.player === store.player && 'me' },
      h('td', {}, h('span', { class: r.rank <= 3 ? `rank top${r.rank}` : 'rank' }, String(r.rank))),
      h('td', { class: 'name' }, r.player + (r.player === store.player ? ' (bạn)' : '')),
      h('td', {}, `${r.points}/${list.length * 100}`),
      h('td', {}, `${r.passed}/${list.length}`)));
    page('leaderboard',
      h('div', {}, h('h1', {}, 'Leaderboard'),
        h('p', { class: 'muted' }, 'Mỗi game tối đa 100 điểm, tính theo lượt tốt nhất. Bảng này chỉ gồm những người đã chơi trên trình duyệt này.')),
      games.length > 0 && h('div', { class: 'filter' }, h('label', { for: 'board' }, 'Xếp hạng theo'), select),
      rows.length ? table(['Hạng', 'Người chơi', 'Điểm', 'Game đã qua'], rows)
        : h('div', { class: 'empty' }, h('strong', {}, 'Chưa có ai trên bảng xếp hạng'), h('p', { class: 'muted' }, 'Chơi xong một game là có điểm ở đây.')));
  }

  /* ---------- Khung chơi ---------- */
  let session = null;   // game đang mở: { frame, onMessage, timer }
  function closeGame() {
    if (session) clearTimeout(session.timer);
    session = null;     // iframe bị gỡ khi vẽ trang mới, nên vòng lặp và âm thanh của game cũng dừng
  }

  function viewPlay(id) {
    const g = games.find(x => x.id === id);
    if (!g) {
      return page('home', h('div', { class: 'empty' }, h('strong', {}, 'Không tìm thấy game này'), h('a', { class: 'btn', href: '#/' }, 'Về danh sách game')));
    }
    const player = store.player;
    const note = h('span', { class: 'note', role: 'status' });
    const frame = h('iframe', { title: g.title, src: `games/${encodeURIComponent(id)}/index.html`, allow: 'fullscreen; autoplay' });
    frame.addEventListener('load', () => frame.focus());   // để game nhận bàn phím ngay
    const saved = ok => { if (!ok) note.textContent = 'Trình duyệt không cho lưu tiến độ.'; return ok; };

    const handlers = {
      ready() {
        clearTimeout(session.timer);
        note.textContent = '';
        frame.contentWindow.postMessage({ skilllab: 1, type: 'init', data: { player, save: readRecord(player, id).save } }, '*');
      },
      save(state) { saved(writeRecord(player, id, rec => { rec.save = state; })); },
      finish(r) {
        const before = bestRun(readRecord(player, id).runs);
        const run = { score: r.score, maxScore: r.maxScore, passed: r.passed, at: new Date().toISOString() };
        if (saved(writeRecord(player, id, rec => { rec.runs.push(run); }))) {
          note.textContent = `Đã lưu kết quả ${r.score}/${r.maxScore}` + (before && ratio(run) > ratio(before) ? ', kỷ lục mới!' : '');
        }
      },
      exit() { location.hash = '#/'; }
    };
    session = {
      frame,
      onMessage: m => { if (Object.hasOwn(handlers, m.type)) handlers[m.type](m.data); },
      timer: setTimeout(() => { note.textContent = 'Game chưa phản hồi. Kiểm tra index.html đã nạp sdk.js và gọi SkillLab.ready chưa.'; }, READY_TIMEOUT)
    };
    app.replaceChildren(h('div', { class: 'play', style: stageStyle(stageOf(g)) },
      h('header', { class: 'bar' }, h('a', { class: 'btn quiet', href: '#/' }, '← Danh sách game'), h('strong', {}, g.title), note),
      frame));
  }

  window.addEventListener('message', ev => {
    if (!session || ev.source !== session.frame.contentWindow || !ev.data || ev.data.skilllab !== 1) return;
    session.onMessage(ev.data);
  });

  /* ---------- Điều hướng: #/  #/progress  #/leaderboard/<id>  #/play/<id> ---------- */
  function render() {
    closeGame();
    if (!store.player) return viewName();
    const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
    const gameId = decodeURIComponent(id || '');
    if (view === 'play') return viewPlay(gameId);
    if (view === 'leaderboard') return viewLeaderboard(gameId);
    if (view === 'progress') return viewProgress();
    viewHome();
  }
  window.addEventListener('hashchange', render);

  Promise.all((window.GAMES || []).map(loadGame)).then(results => {
    results.forEach(r => r.error ? problems.push({ folder: r.folder, message: r.error }) : games.push(r.info));
    const order = g => STAGES.findIndex(s => s.id === g.stage);
    games.sort((a, b) => order(a) - order(b));
    render();
  });
  if (!window.GAMES) problems.push({ folder: 'registry.js', message: 'file bị lỗi cú pháp hoặc thiếu window.GAMES.' });
})();
