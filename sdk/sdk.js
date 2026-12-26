// Cầu nối giữa game và cổng. Cách dùng: xem sdk/README.md.
// Mọi game đều nạp file này, nên không sửa khi đang làm một game.
(function () {
  'use strict';
  const inPortal = window.parent !== window;
  const folder = decodeURIComponent(location.pathname.split('/').slice(-2)[0]);
  const DEV_KEY = 'skilllab-dev:' + folder;

  // JSON hóa trước khi gửi để dữ liệu ở cổng và khi chạy riêng luôn giống nhau.
  const plain = value => JSON.parse(JSON.stringify(value === undefined ? null : value));
  const send = (type, data) => window.parent.postMessage({ skilllab: 1, type, data: plain(data) }, '*');

  // Khi mở riêng game (không qua cổng), hiện thông báo thay cho cổng.
  function devNote(text) {
    console.info('[SkillLab]', text);
    let el = document.getElementById('skilllab-dev-note');
    if (!el) {
      el = document.createElement('div');
      el.id = 'skilllab-dev-note';
      el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;background:#1E1E1E;color:#fff;' +
        'padding:8px 12px;border-radius:8px;font:13px/1.4 system-ui,sans-serif;pointer-events:none';
      document.body.appendChild(el);
    }
    el.textContent = 'Chạy riêng: ' + text;
    clearTimeout(devNote.timer);
    devNote.timer = setTimeout(() => el.remove(), 4000);
  }

  function readDevSave() {
    try { return JSON.parse(localStorage.getItem(DEV_KEY)); } catch (e) { return null; }
  }

  window.SkillLab = {
    ready(start) {
      if (!inPortal) return start({ player: 'Người chơi thử', save: readDevSave() });
      window.addEventListener('message', function onInit(ev) {
        if (ev.source !== window.parent || !ev.data || ev.data.skilllab !== 1 || ev.data.type !== 'init') return;
        window.removeEventListener('message', onInit);
        start(ev.data.data);
      });
      send('ready');
    },

    save(state) {
      if (inPortal) return send('save', state);
      try { localStorage.setItem(DEV_KEY, JSON.stringify(plain(state))); } catch (e) { console.warn('[SkillLab] Không lưu được:', e); }
    },

    finish(result) {
      const r = result || {};
      const ok = Number.isFinite(r.score) && Number.isFinite(r.maxScore) && r.maxScore > 0 &&
        r.score >= 0 && r.score <= r.maxScore && typeof r.passed === 'boolean';
      if (!ok) throw new Error('SkillLab.finish cần { score, maxScore, passed }, với 0 <= score <= maxScore và passed là true/false.');
      const clean = { score: r.score, maxScore: r.maxScore, passed: r.passed };
      if (inPortal) return send('finish', clean);
      devNote(`kết thúc ${clean.score}/${clean.maxScore}, ${clean.passed ? 'đạt' : 'chưa đạt'}`);
    },

    exit() {
      if (inPortal) return send('exit');
      devNote('game gọi exit(), trên cổng sẽ quay về danh sách game');
    }
  };
})();
