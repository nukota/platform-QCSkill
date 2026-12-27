// Cảnh phía trên màn hình: hàng người, văn phòng, góc khuất và thành phố. Chỉ vẽ, không chứa luật chơi.
// Cảnh là một SVG cao 300 đơn vị, bề rộng tính theo tỉ lệ khung để hình không bị méo.
const Scene = (function () {
  'use strict';
  const H = 300;
  const SKIN = ['#F3CDA8', '#E2AC80', '#C68A5E', '#96613F', '#6E452E'];
  const HAIR = ['#2A2024', '#5A3825', '#8C5A33', '#B9B4AC', '#3B3A46'];
  const COAT = ['#B5573F', '#4F7A86', '#7D8B4E', '#C9963F', '#7A5C74', '#5B6C8F', '#A3785A'];
  const PANTS = ['#3C4450', '#584A42', '#4A5546'];

  let box, W, B, corner, people, extra;

  // Ngoại hình chỉ phụ thuộc số thứ tự và seed của ván, không liên quan tới loại thông tin, để không lộ đáp án.
  function look(n) {
    let x = (n + 1) * 2654435761 >>> 0;
    const pick = list => { x = (x ^ x << 13) >>> 0; x = (x ^ x >>> 17) >>> 0; x = (x ^ x << 5) >>> 0; return list[x % list.length]; };
    return { skin: pick(SKIN), hair: pick(HAIR), coat: pick(COAT), pants: pick(PANTS), top: pick(['short', 'long', 'bun', 'cap', 'beanie', 'curly']),
      wear: pick(['', 'glasses', 'scarf', '']), bag: pick(['case', 'pack', 'bundle', '']), scale: pick([.92, .97, 1, 1.05]) };
  }

  // Gốc tọa độ nằm ở giữa hai bàn chân. Người cao khoảng 94 đơn vị, mặt quay sang phải.
  function figure(p) {
    const hair = {
      short: `<path d="M-13-76c-2-16 24-20 27-4-9 0-13-2-17-4-2 5-5 8-10 8z"/>`,
      long: `<path d="M-14-58c-4-34 26-36 28-21-8 0-12-2-16-4-2 6-4 10-3 25z"/>`,
      bun: `<circle cx="-11" cy="-90" r="6"/><path d="M-13-74c-2-18 24-22 27-6-9 0-13-2-17-4-2 5-5 9-10 10z"/>`,
      curly: `<circle cx="-9" cy="-83" r="7"/><circle cx="1" cy="-88" r="8"/><circle cx="10" cy="-84" r="6"/><circle cx="-12" cy="-74" r="5"/>`,
      cap: `<path d="M-13-72v-6h6v8z"/><path fill="${p.pants}" d="M-13-78c0-17 26-17 26-1l9 3-1 3-34-2z"/>`,
      beanie: `<circle cx="0" cy="-96" r="4" fill="#E9DCC0"/><path fill="${p.coat}" d="M-13-82c0-17 27-17 27 0z"/><rect x="-15" y="-84" width="30" height="7" rx="3.5" fill="#E9DCC0"/>`
    }[p.top];
    const wear = {
      glasses: `<g fill="none" stroke="#1D2B33" stroke-width="1.6"><circle cx="3" cy="-73" r="3.6"/><circle cx="11" cy="-73" r="3.2"/><path d="M-1-73h-9"/></g>`,
      scarf: `<path fill="#E9DCC0" d="M-10-62h20v7H-1l-2 14h-7z"/>`
    }[p.wear] || '';
    const bag = {
      case: `<path fill="none" stroke="#1D2B33" stroke-width="2" d="M13-27v-5h8v5"/><rect x="7" y="-27" width="20" height="17" rx="2" fill="#7B4B2A"/><path stroke="#5A351C" stroke-width="2" d="M12-27v17M22-27v17"/>`,
      pack: `<rect x="-24" y="-57" width="13" height="28" rx="5" fill="#5F6B4A"/><rect x="-23" y="-62" width="12" height="6" rx="3" fill="#CDBE9C"/>`,
      bundle: `<circle cx="19" cy="-29" r="10" fill="#D8C7A3"/><path fill="#D8C7A3" d="M15-39l-4-6 8 3 7-4-3 8z"/>`
    }[p.bag] || '';
    const back = p.bag === 'pack' ? bag : '';
    return `<g transform="scale(${p.scale})">${back}
      <g fill="${p.pants}"><path class="leg a" d="M-9-30h9l-1 28h5v3h-13z"/><path class="leg b" d="M0-30h9l0 28h5v3H1z"/></g>
      <path fill="${p.coat}" d="M-13-54q1-8 9-8h8q8 0 9 8l3 29h-31z"/>
      <path fill="none" stroke="#1D2B33" stroke-opacity=".28" stroke-width="7" stroke-linecap="round" d="M-1-53l4 17 11 6"/>
      <path fill="none" stroke="${p.coat}" stroke-width="5.5" stroke-linecap="round" d="M-1-53l4 17 9 5"/>
      <circle cx="15" cy="-30" r="3.4" fill="${p.skin}"/>
      <path fill="${p.skin}" d="M-4-66h9v8h-9z"/><circle cx="1" cy="-74" r="12" fill="${p.skin}"/>
      <path fill="${p.skin}" d="M12-74l4 4-4 1z"/>
      <circle cx="4" cy="-74" r="1.6" fill="#1D2B33"/><circle cx="10" cy="-74" r="1.6" fill="#1D2B33"/>
      <path class="calm" fill="none" stroke="#1D2B33" stroke-width="1.5" stroke-linecap="round" d="M4-67h5"/>
      <g class="evil" fill="none" stroke="#1D2B33" stroke-width="2" stroke-linecap="round"><path d="M0-80l6 3M14-80l-5 3"/><path d="M1-68q6 5 10-1"/></g>
      ${wear}<g fill="${p.hair}">${hair}</g>${p.bag === 'pack' ? '' : bag}</g>`;
  }

  const portrait = n => `<svg class="portrait" viewBox="-23 -97 46 54" aria-hidden="true"><rect x="-23" y="-97" width="46" height="54" fill="#B9CBD0"/>${figure({ ...look(n), scale: 1, bag: '' })}</svg>`;

  /* ---------- Nền ---------- */
  function building(x, w, h, color, i) {
    const top = 252 - h;
    let win = '';
    for (let r = 0; r < Math.floor((h - 18) / 19); r++) for (let c = 0; c < Math.floor((w - 8) / 14); c++)
      win += `<rect x="${x + 8 + c * 14}" y="${top + 12 + r * 19}" width="7" height="10" fill="${(r * 5 + c * 3 + i * 7) % 4 ? '#FFD98A' : '#33505E'}"/>`;
    const roof = [`<path d="M${x} ${top}l${w / 2}-18 ${w / 2} 18z" fill="#A9523C"/>`, `<path d="M${x + w * .6} ${top}v-16h9v16z" fill="${color}"/>`,
      `<path d="M${x + w / 2 - 1} ${top}v-24h2v24z" fill="#33505E"/>`, `<path d="M${x + 5} ${top}v-9h${w - 10}v9z" fill="#33505E"/>`][i % 4];
    const cut = 252 - h * (.34 + (i * 37 % 30) / 100);
    const ruin = `M${x} 252V${cut}l${w * .18} -9 ${w * .14} 14 ${w * .2} -20 ${w * .16} 17 ${w * .14} -8 ${w * .18} 19V252z`;
    return `<g class="whole"><rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${color}"/>${roof}${win}</g>
      <g class="ruin"><path d="${ruin}" fill="#3A3B40"/><path d="M${x + w * .3} 236v-14h9v14zM${x + w * .62} 230v-12h8v12z" fill="#F0702E"/></g>`;
  }

  function city(from) {
    const colors = ['#C7785A', '#5E8291', '#D7A45C', '#7E6B86', '#8FA08A'];
    let out = '';
    for (let x = from, i = 0; x < W + 20; i++) {
      const w = 46 + i * 29 % 34;
      out += building(x, w, 84 + i * 53 % 88, colors[i % 5], i);
      x += w + 4;
    }
    return out;
  }

  const tent = (x, s, c) => `<g transform="translate(${x} 236) scale(${s})"><path d="M-34 0L0-36 34 0z" fill="${c}"/><path d="M-9 0L0-36 9 0z" fill="#3C4A4C"/></g>`;

  function backdrop() {
    const smoke = [.62, .78, .92].map((k, i) => `<g class="smoke" style="--d:${i * .3}s"><circle cx="${W * k}" cy="120" r="24"/><circle cx="${W * k + 20}" cy="88" r="30"/><circle cx="${W * k - 8}" cy="52" r="36"/></g>`).join('');
    const wall = corner.w + 26;
    let bricks = '';
    for (let r = 0; r < 5; r++) for (let x = r % 2 * 13; x < wall - 14; x += 26) bricks += `<path d="M${corner.x - 16 + x} ${178 + r * 14}h22"/>`;
    return `
      <rect width="${W}" height="${H}" fill="#F3C08B"/><rect width="${W}" height="110" fill="#EFA978"/><rect width="${W}" height="52" fill="#D98B72"/>
      <circle cx="${B * .55}" cy="118" r="34" fill="#FFE3A6"/>
      <path d="M0 190Q${B * .25} 120 ${B * .5} 176T${B * 1.1} 160L${W} 190V260H0z" fill="#B9826B"/>
      <path d="M0 214Q${B * .3} 176 ${B * .62} 212T${B * 1.2} 200V260H0z" fill="#8E7A62"/>
      ${tent(B * .12, .8, '#E8DCC0')}${tent(B * .3, 1, '#C9B68F')}${tent(B * .47, .7, '#DDD0B2')}
      <g class="city">${city(B + 74)}</g>${smoke}
      <path d="M0 236H${B}V262H0z" fill="#A58D6B"/>
      <rect y="250" width="${W}" height="50" fill="#5C6266"/><path d="M0 250H${W}" stroke="#83898B" stroke-width="5"/>
      <path d="M0 290H${W}" stroke="#D9CFAF" stroke-width="3" stroke-dasharray="26 20"/>
      <g class="nook"><rect x="${corner.x - 20}" y="166" width="${wall}" height="84" fill="#7A4437"/><g stroke="#5E3128" stroke-width="2">${bricks}</g>
        <rect x="${corner.x - 24}" y="160" width="${wall + 8}" height="8" fill="#4B2A23"/></g>
      <g class="booth" transform="translate(${B} 0)">
        <path d="M-58 132H58V250H-58z" fill="#2F5A62"/><path d="M-58 214H58V250H-58z" fill="#234750"/>
        <path d="M-70 132l10-16H60l10 16z" fill="#1D2B33"/>
        <rect x="-50" y="82" width="100" height="28" rx="3" fill="#F4F1E6" stroke="#1D2B33" stroke-width="3"/><path d="M-34 110v8M34 110v8" stroke="#1D2B33" stroke-width="4"/>
        <text y="102" text-anchor="middle" font-family="Saira Stencil" font-size="16" fill="#1D2B33">CỬA KHẨU</text>
        <rect x="-48" y="146" width="58" height="56" fill="#FFE9B5" stroke="#1D2B33" stroke-width="3"/>
        <g><path d="M-38 202c0-20 8-24 19-24s19 4 19 24z" fill="#37506B"/><circle cx="-20" cy="169" r="11" fill="#D9A47A"/><path d="M-33 166c1-15 25-15 26-1z" fill="#23364B"/><path d="M-35 166h20v3h-20z" fill="#1D2B33"/><circle cx="-26" cy="171" r="1.5"/><path d="M-22 156l2-4 2 4z" fill="#F2C14E"/></g>
        <rect x="-54" y="201" width="70" height="7" fill="#1D2B33"/>
        <rect x="22" y="152" width="28" height="98" fill="#1D3A42"/><circle cx="28" cy="204" r="2.5" fill="#F2C14E"/>
        <rect x="66" y="204" width="10" height="48" fill="#1D2B33"/>
        <g class="arm"><path d="M71 212h54" stroke="#F4F1E6" stroke-width="8"/><path d="M71 212h54" stroke="#C5382C" stroke-width="8" stroke-dasharray="10 10"/><circle cx="71" cy="212" r="7" fill="#1D2B33"/></g>
      </g>`;
  }

  /* ---------- Người ---------- */
  const spot = p => ({
    queue: [B - 84 - p.at * 44, 256],
    corner: [corner.x + p.at * corner.gap, 254],
    town: [W + 40, 272],
    back: [-60, 284],
    raid: [W * .8 + p.at * 16, 262]
  })[p.place];

  function put(p, ms) {
    const [x, y] = spot(p);
    p.el.style.transitionDuration = ms + 'ms';
    p.el.style.transform = `translate(${x}px,${y}px)`;
    p.el.classList.toggle('left', p.place === 'back');
    p.el.classList.toggle('plot', p.place === 'corner' || p.place === 'raid');
    clearTimeout(p.timer);
    p.el.classList.toggle('walk', ms > 0);
    if (ms) p.timer = setTimeout(() => p.el.classList.remove('walk'), ms);
  }

  // list: [{ id, n, place: 'queue' | 'corner', at }]. n quyết định ngoại hình.
  function mount(el, list) {
    box = el;
    people = new Map(list.map(p => [p.id, { ...p }]));
    extra = '';
    draw();
  }

  function draw() {
    if (!box || !box.isConnected) return;
    W = Math.round(H * box.clientWidth / Math.max(1, box.clientHeight));
    const slim = W < 760;
    B = Math.round(W * (slim ? .36 : .45));
    const gap = slim ? 25 : 34;
    corner = { x: B + (slim ? 100 : 156), gap, w: gap * (DATA.plotters - 1) + 26 };
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${backdrop()}<g class="people"></g>
      <g class="blast"><circle cx="${W * .7}" cy="190" r="60"/><circle cx="${W * .86}" cy="160" r="80"/><circle cx="${W * .79}" cy="210" r="46"/></g></svg>
      <div class="flash"></div><div class="talk"></div><p class="count" style="left:${(corner.x - 20 + corner.w / 2 + 13) / W * 100}%"></p>`;
    box.className = 'scene ' + extra;
    const layer = box.querySelector('.people');
    for (const p of people.values()) {
      p.el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      p.el.setAttribute('class', 'person');
      p.el.innerHTML = `<g class="turn">${figure(look(p.n))}</g>`;
      layer.append(p.el);
      put(p, 0);
    }
    count();
  }

  function count() {
    const n = [...people.values()].filter(p => p.place === 'corner' || p.place === 'raid').length;
    const el = box.querySelector('.count');
    el.textContent = `Hang ổ tội phạm: ${n}/${DATA.plotters}`;
    el.classList.toggle('hot', n >= DATA.plotters - 1);
  }

  function move(id, place, at, ms) {
    const p = people.get(id);
    if (!p) return;
    Object.assign(p, { place, at });
    p.el.parentNode.append(p.el);        // người đang đi nằm trên những người đứng yên
    put(p, ms);
    count();
    if (place === 'town' || place === 'back') setTimeout(() => { if (people.get(id) === p) { p.el.remove(); people.delete(id); } }, ms);
  }

  function advance() {
    for (const p of people.values()) if (p.place === 'queue' && p.at > 0) { p.at--; put(p, 620); }
  }

  function gate() {
    const arm = box.querySelector('.arm');
    arm.classList.add('open');
    setTimeout(() => arm.classList.remove('open'), 1500);
  }

  function say(id, text, ms, evil) {
    const p = people.get(id);
    if (!p) return;
    const el = document.createElement('p');
    el.className = 'bubble' + (evil ? ' evil' : '');
    el.textContent = text;
    const talk = box.querySelector('.talk');
    talk.querySelectorAll('.bubble').forEach(b => b.remove());
    talk.append(el);
    const px = box.clientWidth / W;
    const half = el.offsetWidth / 2 + 8;
    const x = (p.place === 'town' ? B + 110 : spot(p)[0]) * px;
    const left = Math.min(Math.max(x, half), box.clientWidth - half);
    el.style.left = left + 'px';
    el.style.setProperty('--tip', x - left + 'px');
    setTimeout(() => el.remove(), ms);
  }

  function raid() {
    for (const p of people.values()) if (p.place === 'corner') { p.place = 'raid'; put(p, 1100); }
  }

  function blast() {
    for (const p of [...people.values()]) if (p.place === 'raid') { p.el.remove(); people.delete(p.id); }
    extra = 'ruined';
    box.classList.add('ruined', 'boom');
    box.querySelector('.count').textContent = '';
    box.querySelector('.talk').textContent = '';
  }

  addEventListener('resize', draw);
  return { mount, move, advance, gate, say, raid, blast, portrait };
})();
