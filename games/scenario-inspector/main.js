'use strict';
// Result: "S|chi tiết" = Thành công, "F|chi tiết" = Thất bại
const rOk = r => r.startsWith('S|');
const rTxt = r => (rOk(r) ? '✅ Thành công' : '⛔ Thất bại') + ': ' + esc(r.slice(2));
const rHtml = r => `<b><span class="res ${rOk(r) ? 'rs' : 'rf'}">${rOk(r) ? '✅ Thành công' : '⛔ Thất bại'}</span><span class="rd">${esc(r.slice(2))}</span></b>`;
const ITEMS = [
  {k: 'mug', e: '☕', cls: 'spill', extra: '💦', cap: 'Ly cà phê đổ lênh láng'},
  {k: 'board', e: '📋', cls: 'fall', extra: '', cap: 'Bảng ghi chú rơi xuống đất'},
  {k: 'laptop', e: '💻', cls: 'smoke', extra: '💨', cap: 'Laptop bốc khói'},
  {k: 'plant', e: '🪴', alt: '🥀', cls: 'wilt', extra: '', cap: 'Cây cảnh héo rũ'},
  {k: 'trophy', e: '🏆', cls: 'cracked', extra: '⚡', cap: 'Cúp "QC xuất sắc" nứt đôi'},
  {k: 'lamp', e: '💡', cls: 'swing', extra: '', cap: 'Đèn bàn chập chờn'}];
const FACES = n => n >= 4 ? '😵' : n === 3 ? '😱' : n === 2 ? '😰' : n === 1 ? '😅' : null;
/* ========== TRẠNG THÁI ========== */
const S = {cleared: {}, best: {}, sel: [], screen: 'intro', c: 0, i: 0, phase: 'pitch', hearts: 3, score: 0, total: 0, log: [], pick: null, say: '', sweat: false, fb: null, wreck: 0, laugh: false, shred: false, flip: false};
const C = () => CASES[S.c], SC = () => C().sc[S.i];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];

/* ========== HIỆU ỨNG ========== */
function fx(text, ok) {
  const f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(() => f.remove(), 400);
  const o = document.createElement('div'); o.className = 'objection' + (ok ? ' ok' : ''); o.innerHTML = `<span>${text}</span>`; document.body.appendChild(o); setTimeout(() => o.remove(), 950);
  if (navigator.vibrate) try { navigator.vibrate(ok ? 30 : [40, 30, 60]); } catch (e) {}
}
function shredCard(cb) {
  const el = document.querySelector('.scen'); if (!el) return cb();
  const st = document.createElement('div'); st.className = 'reject'; st.textContent = 'BÁC BỎ'; el.appendChild(st);
  setTimeout(() => {
    const r = el.getBoundingClientRect();
    ['l', 'r'].forEach(side => { const c = el.cloneNode(true); c.className = 'scen half ' + side; Object.assign(c.style, {left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px'}); document.body.appendChild(c); setTimeout(() => c.remove(), 1000); });
    for (let k = 0; k < 14; k++) { const b = document.createElement('span'); b.className = 'confetti'; b.style.left = (r.left + Math.random() * r.width) + 'px'; b.style.top = (r.top + Math.random() * r.height) + 'px'; b.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); b.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg'); document.body.appendChild(b); setTimeout(() => b.remove(), 1200); }
    el.style.visibility = 'hidden';
    if (navigator.vibrate) try { navigator.vibrate([20, 40, 20]); } catch (e) {}
    setTimeout(cb, 450);
  }, 420);
}
function crack() {
  const c = document.createElement('div'); c.className = 'crack';
  const x = 40 + Math.random() * 20, y = 35 + Math.random() * 20;
  const lines = Array.from({length: 9}, (_, k) => { const a = k / 9 * Math.PI * 2 + Math.random() * .4; let px = x, py = y, d = `M${x} ${y}`; for (let j = 0; j < 4; j++) { px += Math.cos(a + (Math.random() - .5) * .8) * (6 + Math.random() * 10); py += Math.sin(a + (Math.random() - .5) * .8) * (6 + Math.random() * 10); d += ` L${px.toFixed(1)} ${py.toFixed(1)}`; } return `<path d="${d}"/>`; }).join('');
  c.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines}<circle cx="${x}" cy="${y}" r="2.2"/></svg>`;
  document.body.appendChild(c); setTimeout(() => c.remove(), 1500);
  const h = document.querySelector('.hearts'); if (h) { const r = h.getBoundingClientRect(); const b = document.createElement('span'); b.className = 'heartbreak'; b.textContent = '💔'; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = r.bottom + 'px'; document.body.appendChild(b); setTimeout(() => b.remove(), 1100); }
}
function bigFx(html, cls, ms) { const o = document.createElement('div'); o.className = 'bigfx ' + cls; o.innerHTML = html; document.body.appendChild(o); setTimeout(() => o.remove(), ms || 1600); }
function shake() { const r = document.querySelector('.room'); if (r) { r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); } }
function loseHeart() { S.hearts = Math.max(0, S.hearts - 1); S.laugh = true; setTimeout(crack, 20); if (S.hearts === 0) setTimeout(() => bigFx('<span>🚪💨</span><b>Bạn bị mời ra khỏi phòng họp!</b>', 'door', 1900), 500); setTimeout(() => { const h = document.querySelector('.hearts'); if (h) { h.classList.remove('hit'); void h.offsetWidth; h.classList.add('hit'); } }, 30); }

/* ========== GIAO DIỆN ========== */
function topBar() {
  const play = S.screen === 'play';
  return `<header class="top"><span class="t">⚖️ Phiên <span>review</span></span><span class="sp"></span>${play ? `<span class="hearts" aria-label="${S.hearts} trái tim uy tín">${Array.from({length: C().hearts}, (_, k) => `<span class="${k < S.hearts ? '' : 'lost'}">❤️</span>`).join('')}</span>` : ''}</header>`;
}
const SAVED = ['cleared', 'best', 'sel', 'screen', 'c', 'i', 'phase', 'hearts', 'score', 'log', 'pick', 'say', 'sweat', 'fb', 'wreck', 'laugh', 'shred', 'flip'];
function render(anim) { SkillLab.save(Object.fromEntries(SAVED.map(k => [k, S[k]]))); document.getElementById('app').innerHTML = topBar() + ({intro: vIntro, tiers: vTiers, play: vPlay, end: vEnd, final: vFinal})[S.screen](anim); }
function vIntro() {
  return `<main><div class="card"><h1>Phiên review ⚖️</h1>
   <p>Đồng nghiệp sẽ trình bày từng test scenario và khẳng định "không có lỗi". Việc của bạn: nghe, rồi <b style="color:var(--acc)">Đồng ý</b> hoặc hô <b style="color:var(--bad)">PHẢN ĐỐI!</b></p>
   <p><b>Result</b> của mỗi scenario ghi <b>Thành công</b> hoặc <b>Thất bại</b>, kèm chi tiết.</p>
   <p>Phản đối thì phải nói rõ <b>lỗi gì</b> và đưa <b>bằng chứng</b> (câu requirement, hoặc scenario bị trùng).</p>
   <div class="types">${Object.values(TYPES).map(t => `<div><strong>${t.ic} ${t.name}</strong>${esc(t.d)}</div>`).join('')}</div>
   <p class="sm mut">Bạn có tim uy tín ❤️. Phản đối sai, đưa bằng chứng sai hay để lọt lỗi đều mất 1 tim. Có 3 cấp: Tập sự, Chính thức, Trùm review.</p>
   <button class="btn" data-act="start">Vào phòng họp</button></div></main>`;
}
function scenHtml(s, k, anim) { return `<div class="scen ${anim ? 'in' : ''}"><span class="no">Scenario ${k + 1}/${C().sc.length}</span><div class="p"><span>ACTION</span><b>${esc(s.A)}</b></div><div class="p"><span>CONDITION</span><b>${esc(s.C)}</b></div><div class="p"><span>RESULT</span>${rHtml(s.R)}</div></div>`; }
function deskHtml(end) {
  return `<div class="desk ${end ? 'big' : ''}">${ITEMS.map((it, k) => { const d = k < S.wreck || S.flip; return `<span class="it ${d ? 'dmg ' + it.cls : ''} ${d && k === S.wreck - 1 && !end ? 'new' : ''}" title="${d ? esc(it.cap) : ''}">${d && it.alt ? it.alt : it.e}${d && it.extra ? `<i>${it.extra}</i>` : ''}</span>`; }).join('')}${S.flip ? '<span class="table">┻━┻</span>' : ''}</div>`;
}
function afterList(c) {
  const DROP = {dup: 'Đã loại: trùng', mis: 'Đã loại: lệch requirement'};
  return `<div class="after"><div class="ah">📋 Bộ scenario sau khi review <span class="mut sm">(đã sửa theo đáp án)</span></div>${c.sc.map((x, k) => {
    const I = x.issue, drop = I && DROP[I.type], cc = I && I.fixC ? I.fixC : x.C, rr = I && I.fixR ? I.fixR : x.R;
    const tag = drop ? `<span class="tg drop">✂️ ${drop}</span>` : I ? '<span class="tg fix">🛠️ Đã sửa</span>' : '';
    return `<div class="ai ${drop ? 'dropped' : ''}"><span class="an">${k + 1}</span><div><div class="ac">${esc(cc)}</div><div class="ar">→ ${rTxt(rr)}</div>${tag}</div></div>`;
  }).join('')}</div>`;
}
function vPlay(anim) {
  const c = C(), o = c.opp, fin = S.i >= c.sc.length;
  const prog = c.sc.map((_, k) => `<i class="${S.log[k] ? (S.log[k].ok ? 'y' : 'n') : k === S.i ? 'on' : ''}"></i>`).join('') + `<i class="${S.log[c.sc.length] ? (S.log[c.sc.length].ok ? 'y' : 'n') : fin ? 'on' : ''}"></i>`;
  const face = S.flip ? '😵' : S.laugh ? '🤣' : FACES(S.wreck) || (S.sweat ? o[1] : o[0]);
  const ego = Math.max(0, 100 - S.wreck * 20 - (S.flip ? 100 : 0));
  const room = `<div class="room ${S.flip ? 'flipped' : ''}">${deskHtml()}<div class="opp"><span class="av ${S.sweat || S.wreck ? 'sweat' : ''} ${S.laugh ? 'laugh' : ''}">${face}</span><div style="flex:1"><div class="nm">${esc(o[2])} · ${esc(o[3])}</div><div class="ego"><span>Tự tin</span><i><b style="width:${ego}%"></b></i><em>${ego}%</em></div><div class="bub">${S.say}</div></div></div>${fin ? '' : S.shred ? '<div class="trash">🗑️ Scenario này đã bị xé làm đôi</div>' : scenHtml(SC(), S.i, anim)}</div>`;
  let ctl = '';
  if (S.phase === 'pitch') ctl = `<div class="two"><button class="big agree" data-act="agree">👍 Đồng ý</button><button class="big object" data-act="object">✋ PHẢN ĐỐI!</button></div>`;
  else if (S.phase === 'type') ctl = `<span class="ask">Lỗi gì?</span><div class="opts">${Object.entries(TYPES).map(([k, t]) => `<button class="opt" data-act="type" data-v="${k}"><span class="ic">${t.ic}</span><span><strong>${t.name}</strong><span class="d">${esc(t.d)}</span></span></button>`).join('')}</div>`;
  else if (S.phase === 'ev') {
    const s = SC();
    ctl = S.pick === 'dup'
      ? `<span class="ask">Bằng chứng: trùng với scenario nào?</span><div class="opts">${c.sc.slice(0, S.i).map((x, k) => `<button class="opt" data-act="ev" data-v="s${k}"><span class="n">${k + 1}</span><span><strong>${esc(x.C)}</strong><span class="d">→ ${rTxt(x.R)}</span></span></button>`).join('') || '<p class="mut sm">Chưa có scenario nào trước đó.</p>'}</div>`
      : `<span class="ask">Bằng chứng: câu requirement nào?</span><div class="opts">${c.req.map((r, k) => `<button class="opt" data-act="ev" data-v="${k}"><span class="n">${k + 1}</span><span>${esc(r)}</span></button>`).join('')}<button class="opt" data-act="ev" data-v="none"><span class="ic">🚫</span><span><strong>Requirement không hề nhắc tới điều này</strong></span></button></div>`;
  }
  else if (S.phase === 'final') ctl = afterList(c) + (c.final.multi
    ? `<span class="ask">Câu chốt: chọn TẤT CẢ rule chưa có scenario nào kiểm tra</span><div class="opts">${c.final.opts.map((t, k) => `<button class="opt ${S.sel.includes(k) ? 'on' : ''}" data-act="sel" data-v="${k}"><span class="ic">${S.sel.includes(k) ? '☑️' : '⬜'}</span><span><strong>${esc(t)}</strong></span></button>`).join('')}</div><button class="big object" data-act="fin" data-v="-1" ${S.sel.length ? '' : 'disabled'}>✋ CHỐT: PHẢN ĐỐI!</button>`
    : `<span class="ask">Câu chốt: độ phủ</span><div class="opts">${c.final.opts.map((t, k) => `<button class="opt" data-act="fin" data-v="${k}"><span class="ic">${t.startsWith('Đủ') ? '✅' : '⚠️'}</span><span><strong>${esc(t)}</strong></span></button>`).join('')}</div>`);
  else if (S.phase === 'fb') ctl = `<div class="fb ${S.fb.ok ? 'ok' : 'no'}"><strong>${S.fb.title}</strong>${S.fb.why}</div><button class="btn" data-act="next">${S.hearts === 0 ? 'Kết thúc phiên' : fin && S.log[c.sc.length] ? 'Kết thúc phiên' : 'Tiếp →'}</button>`;
  return `<main><div class="prog">${prog}</div>${room}<details class="req" ${S.phase === 'final' ? 'open' : ''}><summary>📄 Requirement · ${esc(c.title)}</summary><ol>${c.req.map(r => `<li>${esc(r)}</li>`).join('')}</ol></details><div class="ctl">${ctl}</div></main>`;
}
function vEnd() {
  const c = C(), caught = S.log.filter(l => l.ok).length, n = S.log.length;
  const stars = S.hearts === 0 ? 0 : S.hearts === c.hearts ? 3 : S.hearts === c.hearts - 1 ? 2 : 1;
  return `<main><div class="card"><h2>${c.icon} ${esc(c.tier)} · ${esc(c.title.split(' · ')[1])}</h2><h1>${S.hearts === 0 ? '💔 Mất hết uy tín' : stars === 3 ? '🏆 Thắng tuyệt đối' : '⚖️ Thắng vụ này'}</h1>
   <div class="score"><strong>${S.score}</strong><span class="mut">điểm · đúng ${caught}/${n} lượt</span></div><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
   <h2>📸 Hiện trường sau phiên review</h2>${deskHtml(true)}
   <p class="sm">${S.flip ? `${esc(c.opp[2])} đã ngất. Bàn bị lật. Không ai dám nộp scenario chưa review nữa.` : S.wreck ? `${esc(c.opp[2])}: ${ITEMS.slice(0, S.wreck).map(i => i.cap.toLowerCase()).join(', ')}.` : `Góc bàn của ${esc(c.opp[2])} vẫn nguyên vẹn. Hơi đáng lo.`}</p>
   <div class="sum">${S.log.map(l => `<div class="${l.ok ? '' : 'n'}"><b>${esc(l.label)}</b><br>${l.why}</div>`).join('')}</div>
   <div class="two"><button class="btn sec" data-act="retry">Chơi lại cấp này</button>${S.hearts > 0 ? `<button class="btn" data-act="nextcase">${S.c < CASES.length - 1 ? `Mở cấp ${S.c + 2} →` : 'Tổng kết'}</button>` : '<button class="btn" data-act="totiers">Chọn cấp</button>'}</div></div></main>`;
}
function vTiers() {
  return `<main><div class="card"><h1>Chọn cấp độ</h1><p class="mut sm">Thắng cấp trước (còn ít nhất 1 tim) thì mở khóa cấp sau.</p>
   <div class="opts">${CASES.map((c, k) => { const lock = k > 0 && !S.cleared[k - 1]; return `<button class="opt tier ${lock ? 'locked' : ''}" data-act="pick" data-v="${k}" ${lock ? 'disabled' : ''}><span class="ic">${lock ? '🔒' : c.icon}</span><span><strong>${c.tier}${S.best[k] != null ? ` · kỷ lục ${S.best[k]}` : ''}</strong><span class="d">${esc(c.note)} ${'❤️'.repeat(c.hearts)}</span><span class="d">Đối thủ: ${c.opp[0]} ${esc(c.opp[2])}, ${esc(c.opp[3])}</span></span></button>`; }).join('')}</div></div></main>`;
}
function vFinal() {
  const tot = CASES.reduce((a, _, k) => a + (S.best[k] || 0), 0);
  return `<main><div class="card"><h1>${S.cleared[CASES.length - 1] ? '👑 Đã hạ Trùm review!' : 'Hết phiên 🎉'}</h1><div class="score"><strong>${tot}</strong><span class="mut">tổng kỷ lục 3 cấp</span></div>
   <p>Khi review một scenario, hỏi 4 câu: <b>Trùng không?</b> <b>Đủ điều kiện chưa?</b> <b>Result có đúng rule?</b> <b>Rule đó có trong requirement không?</b> Và cuối cùng: <b>còn rule nào chưa ai test?</b></p>
   <button class="btn" data-act="totiers">Về chọn cấp</button></div></main>`;
}

/* ========== LUẬT ========== */
// Hiệu ứng chạy xong mới tính kết quả. Trong lúc chờ thì bỏ qua mọi lần bấm, nếu không bấm đúp sẽ bị tính hai lần.
let busy = false;
function later(fn, ms) { busy = true; setTimeout(() => { busy = false; fn(); }, ms); }
const maxOf = c => c.sc.reduce((n, s) => n + (s.issue ? PT.type + PT.ev : PT.agree), PT.final);
// Cổng chỉ giữ lượt cao nhất, nên gửi tổng kỷ lục của mọi cấp.
function report() {
  SkillLab.finish({
    score: CASES.reduce((n, _, k) => n + (S.best[k] || 0), 0),
    maxScore: CASES.reduce((n, c) => n + maxOf(c), 0),
    passed: CASES.every((_, k) => !!S.cleared[k])
  });
}
function startCase() { S.i = 0; S.hearts = C().hearts; S.sel = []; S.score = 0; S.log = []; S.wreck = 0; S.laugh = false; S.shred = false; S.flip = false; S.phase = 'pitch'; S.sweat = false; S.say = C().open; S.screen = 'play'; render(true); scrollTo(0, 0); setTimeout(() => { if (S.screen === 'play' && S.i === 0 && S.phase === 'pitch' && !S.log.length) { S.say = SC().pitch; render(); } }, 1800); }
function done(ok, label, why, say, sweat) { if (ok) S.laugh = false; S.log[S.i] = {ok, label, why}; S.fb = {ok, title: label, why}; S.say = say; S.sweat = sweat; S.phase = 'fb'; render(); if (!ok) shake(); }
function agree() {
  const s = SC();
  if (!s.issue) { S.score += PT.agree; done(true, '✅ Chuẩn, scenario này ổn', esc(s.why), rnd(LINES.agreeOk), false); }
  else { loseHeart(); done(false, `🐞 Để lọt lỗi ${TYPES[s.issue.type].name}`, esc(s.why), s.escaped, false); }
}
function object() {
  fx('PHẢN ĐỐI!');
  const s = SC();
  if (!s.issue) { later(() => { loseHeart(); done(false, '❌ Phản đối nhầm', `Scenario này ổn. ${esc(s.why)}`, rnd(LINES.wrongObj), false); }, 700); }
  else later(() => { S.phase = 'type'; S.say = 'Hả?! Lỗi gì, em nói thử coi!'; S.sweat = true; render(); }, 700);
}
function pickType(t) {
  const s = SC();
  if (t !== s.issue.type) { loseHeart(); S.score += 0; done(false, `❌ Sai tên lỗi: đây là ${TYPES[s.issue.type].name}`, esc(s.why), rnd(LINES.badType), false); return; }
  S.score += PT.type; S.pick = t; S.phase = 'ev'; S.say = 'Bằng chứng đâu? Không có bằng chứng là chị không nhận đâu!'.replace('chị', C().opp[2] === 'Bảo' ? 'anh' : 'chị'); render();
}
function pickEv(v) {
  const s = SC(), ev = s.issue.ev, ok = ev.includes(/^\d+$/.test(v) ? +v : v);
  if (ok) { S.score += PT.ev; fx('CHUẨN!', true); busy = true; setTimeout(() => shredCard(() => { busy = false; S.wreck++; S.shred = true; done(true, `🎯 Bắt được ${TYPES[s.issue.type].name}! +${PT.type + PT.ev}`, `${esc(s.why)}<br><span class="mut sm">💥 ${esc(ITEMS[Math.min(S.wreck, ITEMS.length) - 1].cap)}.</span>`, s.caught, true); }), 500); }
  else { loseHeart(); done(false, '❌ Bằng chứng không đúng', esc(s.why), rnd(LINES.badEv), false); }
}
function pickFinal(k) {
  const f = C().final, pick = f.multi ? S.sel.slice().sort() : [k], ok = pick.length === f.ok.length && f.ok.every(x => pick.includes(x));
  S.log[C().sc.length] = {ok, label: ok ? '🎯 Phát hiện chỗ thiếu độ phủ' : '❌ Bỏ sót chỗ thiếu độ phủ', why: f.why};
  if (ok) { S.score += PT.final; fx('PHẢN ĐỐI!'); later(() => { bigFx(C().boss ? '<b>😤💥 LẬT BÀN!</b><span class="tb">┻━┻ ┻━┻ ┻━┻</span><span>SẬP LUÔN CẢ PHÒNG HỌP!</span>' : '<b>😤💥 LẬT BÀN!</b><span class="tb">┻━┻</span><span>ĐÒN QUYẾT ĐỊNH!</span>', 'flip' + (C().boss ? ' boss' : ''), C().boss ? 2300 : 1700); S.flip = true; S.laugh = false; S.fb = {ok, title: `🎯 Đòn quyết định! +${PT.final}`, why: esc(f.why) + '<br><span class="mut sm">💥 Cả góc bàn sập, đối phương ngất xỉu.</span>'}; S.say = f.caught; S.sweat = true; S.phase = 'fb'; render(); shake(); if (navigator.vibrate) try { navigator.vibrate([60, 40, 120]); } catch (e) {} }, 700); }
  else { loseHeart(); S.fb = {ok, title: '❌ Bỏ sót chỗ thiếu', why: esc(f.why)}; S.say = f.escaped; S.sweat = false; S.phase = 'fb'; render(); shake(); }
}
function next() {
  const c = C();
  if (S.hearts === 0 || S.log[c.sc.length]) { if (S.hearts > 0) S.cleared[S.c] = true; S.best[S.c] = Math.max(S.best[S.c] || 0, S.score); S.screen = 'end'; render(); scrollTo(0, 0); report(); return; }
  S.i++; S.sweat = false; S.fb = null; S.laugh = false; S.shred = false;
  if (S.i >= c.sc.length) { S.phase = 'final'; S.say = c.final.q; render(); }
  else { S.phase = 'pitch'; S.say = SC().pitch; render(true); }
  scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t || t.disabled || busy) return;
  const a = t.dataset.act;
  if (a === 'start' || a === 'totiers') { S.screen = 'tiers'; render(); scrollTo(0, 0); }
  else if (a === 'pick') { S.c = +t.dataset.v; startCase(); }
  else if (a === 'sel') { const k = +t.dataset.v; S.sel = S.sel.includes(k) ? S.sel.filter(x => x !== k) : S.sel.concat(k); render(); }
  else if (a === 'agree') agree();
  else if (a === 'object') object();
  else if (a === 'type') pickType(t.dataset.v);
  else if (a === 'ev') pickEv(t.dataset.v);
  else if (a === 'fin') pickFinal(+t.dataset.v);
  else if (a === 'next') next();
  else if (a === 'retry') { startCase(); }
  else if (a === 'nextcase') { if (S.c < CASES.length - 1) { S.c++; startCase(); } else { S.screen = 'final'; render(); scrollTo(0, 0); } }
});

// Bài lưu không còn khớp với CASES thì chỉ giữ cấp đã mở và kỷ lục.
function restore(save) {
  if (!save || !save.cleared || !save.best) return;
  const c = CASES[save.c], fits = c && Array.isArray(save.log) && save.i <= c.sc.length && save.hearts <= c.hearts;
  if (fits) SAVED.forEach(k => { if (k in save) S[k] = save[k]; });
  else { S.cleared = save.cleared; S.best = save.best; S.screen = 'tiers'; }
  if (S.screen === 'play' && S.phase === 'pitch') S.say = SC().pitch;
}
SkillLab.ready(({save}) => { restore(save); render(); });
