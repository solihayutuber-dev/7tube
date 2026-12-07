'use strict';
/* =====================================================================
   7Tube — Admin panel (faqat egasi uchun)
   Kirish: #/admin manzili, Ctrl+Shift+A yoki logotipni tez-tez 5 marta bosish.
   Ma'lumotlar Supabase'da: settings (e'lon, funksiyalar) va admin_stats() (statistika).
   Xavfsizlik serverda: o'zgartirish va statistikani faqat "admins" jadvalidagi email qila oladi.
   ===================================================================== */
(() => {
  const TL = window.TL;
  if (!TL) return;
  const { I, esc, toast, store, LANGS } = TL;
  const A = { tab: 'stats', session: loadSession(), settings: null, stats: null };
  let root = null;

  const FEATURES = [
    ['recs', 'Tavsiya etilgan videolar', "O'ng tomondagi tavsiyalar. O'chirilsa, har video 100 birlik kam limit sarflaydi (kuniga ~94 o'rniga ~1 600 video)."],
    ['analytics', 'Kanal analitikasi', '48 soat / 7 kun / 30 kun / umumiy grafiklar va kunlik daromad.'],
    ['revenue', 'Daromad (taxminiy)', "Monetizatsiya holati, RPM, video va kanal daromadi."],
    ['thumbs', 'Muqova rasmlari', "4 o'lchamdagi preview rasmlar va yuklab olish."],
    ['promo', 'BeamNG modlari reklamasi', "Bosh sahifa va o'ng tomondagi @bng_mod kartasi."],
    ['maintenance', 'Texnik ishlar rejimi', "Yoqilsa, foydalanuvchilar dasturdan foydalana olmaydi — \"Texnik ishlar olib borilmoqda\" oynasi chiqadi. Admin panel ishlayveradi."]
  ];
  const ANN_TYPES = [['info', "Ma'lumot"], ['success', 'Yangilik'], ['warning', 'Ogohlantirish']];
  const PLATFORMS = { exe: 'Kompyuter (exe)', web: 'Brauzer (sayt)', telegram: 'Telegram', '?': "Noma'lum" };

  /* ---------- Sessiya va Supabase so'rovlari ---------- */
  function loadSession() { try { return JSON.parse(store.get('admin', 'null')); } catch { return null; } }
  function saveSession(s) { A.session = s; store.set('admin', JSON.stringify(s)); }

  async function auth(grant, body) {
    const r = await fetch(`${TL.SB_URL}/auth/v1/token?grant_type=${grant}`, {
      method: 'POST', headers: { apikey: TL.SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(/invalid/i.test(j.error_description || j.msg || '') ? "Email yoki parol noto'g'ri" : (j.error_description || j.msg || j.message || 'Kirishda xato'));
    saveSession({ access: j.access_token, refresh: j.refresh_token, exp: Date.now() + ((j.expires_in || 3600) - 60) * 1000, email: j.user && j.user.email });
  }
  async function token() {
    if (!A.session) throw new Error('Avval kiring');
    if (Date.now() > A.session.exp) {
      try { await auth('refresh_token', { refresh_token: A.session.refresh }); } catch (e) { logout(); throw e; }
    }
    return A.session.access;
  }
  async function sb(p, opts = {}) {
    const tk = await token();
    const r = await fetch(TL.SB_URL + p, {
      ...opts, cache: 'no-store',
      headers: { apikey: TL.SB_KEY, Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json', ...(opts.headers || {}) }
    });
    const txt = await r.text();
    let j = null; try { j = txt ? JSON.parse(txt) : null; } catch { /* matn */ }
    if (r.status === 401) { logout(); throw new Error('Sessiya tugadi, qayta kiring'); }
    if (!r.ok) {
      const msg = (j && (j.message || j.hint || j.error)) || ('Xato ' + r.status);
      throw new Error(/forbidden/i.test(msg) ? "Ruxsat yo'q: bu email adminlar ro'yxatida emas" : msg);
    }
    return j;
  }
  function logout() { A.session = null; A.stats = null; A.settings = null; store.set('admin', 'null'); render(); }

  /* ---------- Ko'rinishlar ---------- */
  function render(el) {
    if (el) root = el;
    if (!root || TL.state.view !== 'admin') return;
    if (!TL.sbOn) { root.innerHTML = setupView(); return; }
    if (!A.session) { root.innerHTML = loginView(); setTimeout(() => { const i = root.querySelector('#admEmail'); if (i) i.focus(); }, 50); return; }
    root.innerHTML = `
      <div class="adm fade-in">
        <div class="adm-head">
          <div class="adm-title"><span class="adm-ic">${I.key}</span><div><b>Admin panel</b><small>${esc(A.session.email || '')}</small></div></div>
          <div class="adm-actions">
            <a class="btn ghost sm" href="#/">${I.play}Dasturga qaytish</a>
            <button class="btn ghost sm" data-adm="logout">${I.x}Chiqish</button>
          </div>
        </div>
        <div class="adm-tabs">
          ${[['stats', 'chart', 'Statistika'], ['ann', 'sparkles', "E'lon"], ['feat', 'list', 'Funksiyalar']].map(([k, ic, l]) =>
            `<button class="${A.tab === k ? 'on' : ''}" data-adm-tab="${k}">${I[ic]}${l}</button>`).join('')}
        </div>
        <div id="admBody"></div>
      </div>`;
    renderTab();
  }

  function setupView() {
    return `<div class="adm fade-in"><div class="card adm-setup">
      <div class="adm-title"><span class="adm-ic">${I.key}</span><div><b>Admin panel hali ulanmagan</b><small>Supabase bazasi kerak (bepul)</small></div></div>
      <ol>
        <li><b>supabase.com</b> da ro'yxatdan o'ting va yangi loyiha (project) yarating.</li>
        <li><b>SQL Editor</b> ga <code>supabase.sql</code> faylini joylang, eng pastki qatorga emailingizni yozib, <b>Run</b> bosing.</li>
        <li><b>Authentication → Users → Add user</b>: shu email va parol bilan foydalanuvchi yarating (Auto Confirm ✓).</li>
        <li><b>Authentication → Sign In / Providers</b>: "Allow new users to sign up" ni o'chiring.</li>
        <li><b>Project Settings → API</b>: Project URL va anon public kalitni <code>config.js</code> dagi <code>SUPABASE_URL</code> va <code>SUPABASE_ANON_KEY</code> ga yozing.</li>
      </ol>
    </div></div>`;
  }

  function loginView() {
    return `<div class="adm fade-in"><form class="card adm-login" data-adm-form="login">
      <div class="modal-ic">${I.key}</div>
      <h3>Admin panelga kirish</h3>
      <p>Bu bo'lim faqat dastur egasi uchun.</p>
      <input id="admEmail" type="email" placeholder="Email" autocomplete="username" required>
      <input id="admPass" type="password" placeholder="Parol" autocomplete="current-password" required>
      <button class="btn primary" type="submit">${I.key}Kirish</button>
      <div class="adm-err" id="admErr"></div>
    </form></div>`;
  }

  function renderTab() {
    const body = root && root.querySelector('#admBody');
    if (!body) return;
    if (A.tab === 'stats') return renderStats(body);
    if (A.tab === 'ann') return withSettings(body, renderAnn);
    if (A.tab === 'feat') return withSettings(body, renderFeat);
  }

  const loading = () => '<div class="sk" style="height:260px;border-radius:20px"></div>';
  const errBox = msg => `<div class="card adm-errbox">${I.alert}<span>${esc(msg)}</span><button class="btn ghost sm" data-adm="reload">Qayta urinish</button></div>`;

  async function withSettings(body, fn) {
    if (A.settings) return fn(body);
    body.innerHTML = loading();
    try {
      const rows = await sb('/rest/v1/settings?id=eq.1&select=*');
      A.settings = rows[0] || { announcement: {}, features: {} };
      fn(body);
    } catch (e) { body.innerHTML = errBox(e.message); }
  }

  /* ---------- Statistika ---------- */
  async function renderStats(body, force) {
    if (!A.stats || force) {
      body.innerHTML = loading();
      try { A.stats = await sb('/rest/v1/rpc/admin_stats', { method: 'POST', body: '{}' }); }
      catch (e) { body.innerHTML = errBox(e.message); return; }
    }
    const s = A.stats, n = v => TL.fmtNum(v || 0);
    const tiles = [
      ['users', 'c-pink', 'Bugun foydalanuvchilar', s.users_today], ['users', 'c-violet', '7 kunda', s.users_7d],
      ['users', 'c-blue', '30 kunda', s.users_30d], ['globe', 'c-green', 'Jami foydalanuvchilar', s.users_total],
      ['play', 'c-orange', 'Bugun ochilgan', s.opens_today], ['video', 'c-cyan', 'Bugun videolar', s.videos_today],
      ['eye', 'c-blue', 'Jami videolar', s.videos_total], ['search', 'c-amber', 'Bugun qidiruvlar', s.searches_today]
    ];
    // Oxirgi 30 kun (bo'sh kunlar 0)
    const map = {}; (s.daily || []).forEach(d => { map[d.day] = d; });
    const days = [];
    for (let i = 29; i >= 0; i--) { const d = new Date(Date.now() - i * 86400e3); days.push(d.toISOString().slice(0, 10)); }
    const vals = days.map(d => (map[d] ? map[d].users : 0));
    const titles = days.map((d, i) => `${TL.fmtDay(new Date(d + 'T12:00:00Z'))}: ${n(vals[i])} foydalanuvchi, ${n(map[d] ? map[d].videos : 0)} video`);
    const list = (obj, label, icon) => {
      const arr = Object.entries(obj || {}).sort((a, b) => b[1] - a[1]);
      const max = Math.max(1, ...arr.map(x => x[1]));
      return arr.length ? arr.map(([k, v]) => `<div class="adm-bar"><span class="adm-bar-l">${icon(k)}${esc(label(k))}</span>
        <span class="adm-bar-t"><i style="width:${(v / max * 100).toFixed(1)}%"></i></span><b>${n(v)}</b></div>`).join('') : '<div class="empty">Hali ma\'lumot yo\'q</div>';
    };
    body.innerHTML = `
      <div class="adm-tiles">${tiles.map(([ic, c, l, v]) => `<div class="card stat ${c}"><div class="s-ic">${I[ic]}</div><div><div class="s-val">${n(v)}</div><div class="s-lbl">${esc(l)}</div></div></div>`).join('')}</div>
      <div class="card adm-chart">
        <div class="sec-title"><span class="ic">${I.chart}</span>Kunlik foydalanuvchilar · 30 kun
          <button class="btn ghost sm adm-refresh" data-adm="refresh">${I.clock}Yangilash</button></div>
        <div class="an m-views" style="background:none;border:0;padding:0">${TL.chartHtml(vals, 'views')}
          <div class="an-axis"><span>${esc(TL.fmtDay(new Date(days[0] + 'T12:00:00Z')))}</span><span></span><span>${esc(TL.fmtDay(new Date()))}</span></div></div>
      </div>
      <div class="adm-2col">
        <div class="card"><div class="sec-title"><span class="ic">${I.globe}</span>Tillar · 30 kun</div>
          ${list(s.langs, k => (LANGS[k] ? LANGS[k].name : k), k => (LANGS[k] ? `<img class="flag" src="${TL.flagUrl(LANGS[k].flag)}" alt="">` : ''))}</div>
        <div class="card"><div class="sec-title"><span class="ic">${I.video}</span>Platformalar · 30 kun</div>
          ${list(s.platforms, k => PLATFORMS[k] || k, k => (k === 'telegram' ? I.telegram : k === 'exe' ? I.video : I.globe))}</div>
      </div>
      <p class="rev-note">${I.alert}<span>Statistika anonim: har bir qurilma tasodifiy raqam bilan sanaladi, shaxsiy ma'lumot yig'ilmaydi.</span></p>`;
    TL.bindChartHover(body.querySelector('.an-plot'), vals, titles);
  }

  /* ---------- E'lon ---------- */
  function renderAnn(body) {
    const a = A.settings.announcement || {};
    const tx = a.text || {};
    body.innerHTML = `
      <div class="card adm-form" id="admAnn">
        <div class="sec-title"><span class="ic">${I.sparkles}</span>Hamma foydalanuvchilarga e'lon</div>
        <label class="adm-row"><span><b>E'lonni ko'rsatish</b><small>O'chirsangiz, e'lon hammada yo'qoladi</small></span>
          <span class="sw"><input type="checkbox" id="annActive" ${a.active ? 'checked' : ''}><i></i></span></label>
        <div class="adm-field"><span>Turi</span>
          <div class="adm-seg">${ANN_TYPES.map(([k, l]) => `<label><input type="radio" name="annType" value="${k}" ${(a.type || 'info') === k ? 'checked' : ''}><span class="ann-dot ann-${k}"></span>${l}</label>`).join('')}</div></div>
        ${Object.entries(LANGS).map(([k, l]) => `
          <div class="adm-field"><span><img class="flag" src="${TL.flagUrl(l.flag)}" alt="">${esc(l.name)}${k === 'uz' ? ' <em>(majburiy)</em>' : ' <em>(bo\'sh qolsa — o\'zbekchasi chiqadi)</em>'}</span>
            <textarea data-ann-lang="${k}" rows="2" maxlength="300" placeholder="E'lon matni...">${esc(tx[k] || '')}</textarea></div>`).join('')}
        <div class="adm-field"><span>Havola (ixtiyoriy) — "Batafsil" tugmasi</span>
          <input id="annLink" type="url" placeholder="https://t.me/bng_mod" value="${esc(a.link || '')}"></div>
        <div class="adm-field"><span>Ko'rinishi (oldindan ko'rish)</span><div id="annPreview"></div></div>
        <div class="adm-save"><button class="btn primary" data-adm="saveAnn">${I.check}Saqlash va yuborish</button>
          <small>Foydalanuvchilarda dastur ochilganda yoki 5 daqiqa ichida chiqadi.</small></div>
      </div>`;
    annPreview();
  }
  function readAnn() {
    const f = root.querySelector('#admAnn');
    const text = {};
    f.querySelectorAll('[data-ann-lang]').forEach(t => { const v = t.value.trim(); if (v) text[t.dataset.annLang] = v; });
    return {
      active: f.querySelector('#annActive').checked,
      type: (f.querySelector('input[name="annType"]:checked') || {}).value || 'info',
      text, link: f.querySelector('#annLink').value.trim()
    };
  }
  function annPreview() {
    const box = root && root.querySelector('#annPreview');
    if (!box) return;
    const a = readAnn();
    const text = a.text.uz || Object.values(a.text)[0] || "E'lon matni shu yerda ko'rinadi";
    const ic = { success: I.check, warning: I.alert, info: I.sparkles }[a.type];
    box.innerHTML = `<div class="ann ann-${a.type}" style="opacity:${a.active ? 1 : .45}"><span class="ann-ic">${ic}</span><span class="ann-t">${esc(text)}</span>
      ${/^https:\/\//.test(a.link) ? '<span class="ann-link">Batafsil</span>' : ''}</div>`;
  }
  async function saveAnn(btn) {
    const a = readAnn(), old = A.settings.announcement || {};
    if (a.active && !a.text.uz) return toast("O'zbekcha matnni yozing", 'err');
    if (a.link && !/^https:\/\//.test(a.link)) return toast('Havola https:// bilan boshlanishi kerak', 'err');
    const same = JSON.stringify(old.text || {}) === JSON.stringify(a.text) && (old.link || '') === a.link && (old.type || 'info') === a.type;
    a.id = same && old.id ? old.id : Date.now(); // matn o'zgarsa — yopib qo'yganlarda ham qayta chiqadi
    await saveSettings(btn, { announcement: a }, "E'lon saqlandi");
  }

  /* ---------- Funksiyalar ---------- */
  function renderFeat(body) {
    const f = A.settings.features || {};
    const on = k => (k === 'maintenance' ? f.maintenance === true : f[k] !== false);
    body.innerHTML = `
      <div class="card adm-form" id="admFeat">
        <div class="sec-title"><span class="ic">${I.list}</span>Funksiyalarni yoqish / o'chirish</div>
        ${FEATURES.map(([k, l, d]) => `
          <label class="adm-row ${k === 'maintenance' ? 'danger' : ''}"><span><b>${esc(l)}</b><small>${esc(d)}</small></span>
            <span class="sw"><input type="checkbox" data-feat="${k}" ${on(k) ? 'checked' : ''}><i></i></span></label>`).join('')}
        <div class="adm-save"><button class="btn primary" data-adm="saveFeat">${I.check}Saqlash</button>
          <small>Hamma foydalanuvchilarda dastur ochilganda yoki 5 daqiqa ichida qo'llanadi.</small></div>
      </div>`;
  }
  async function saveFeat(btn) {
    const features = {};
    root.querySelectorAll('[data-feat]').forEach(i => { features[i.dataset.feat] = i.checked; });
    if (features.maintenance && !confirm("Texnik ishlar rejimi yoqilsa, hamma foydalanuvchilar dasturdan foydalana olmaydi. Davom etasizmi?")) return;
    await saveSettings(btn, { features }, 'Funksiyalar saqlandi');
  }

  async function saveSettings(btn, patch, okMsg) {
    btn.disabled = true;
    try {
      const rows = await sb('/rest/v1/settings?id=eq.1', {
        method: 'PATCH', headers: { Prefer: 'return=representation' },
        body: JSON.stringify({ ...patch, updated_at: new Date().toISOString() })
      });
      if (!rows || !rows.length) throw new Error("Ruxsat yo'q: bu email adminlar ro'yxatida emas");
      A.settings = rows[0];
      toast(okMsg);
      TL.loadRemote();
    } catch (e) { toast(e.message, 'err'); }
    btn.disabled = false;
  }

  /* ---------- Hodisalar ---------- */
  document.addEventListener('click', e => {
    if (!root || TL.state.view !== 'admin') return;
    const tab = e.target.closest('[data-adm-tab]');
    if (tab) { A.tab = tab.dataset.admTab; render(); return; }
    const b = e.target.closest('[data-adm]');
    if (!b) return;
    const act = b.dataset.adm;
    if (act === 'logout') logout();
    else if (act === 'refresh') renderStats(root.querySelector('#admBody'), true);
    else if (act === 'reload') { A.settings = null; A.stats = null; renderTab(); }
    else if (act === 'saveAnn') saveAnn(b);
    else if (act === 'saveFeat') saveFeat(b);
  });
  document.addEventListener('input', e => { if (e.target.closest && e.target.closest('#admAnn')) annPreview(); });
  document.addEventListener('change', e => { if (e.target.closest && e.target.closest('#admAnn')) annPreview(); });
  document.addEventListener('submit', async e => {
    const f = e.target.closest('[data-adm-form="login"]');
    if (!f) return;
    e.preventDefault();
    const btn = f.querySelector('button'), err = f.querySelector('#admErr');
    btn.disabled = true; err.textContent = '';
    try { await auth('password', { email: f.querySelector('#admEmail').value.trim(), password: f.querySelector('#admPass').value }); render(); }
    catch (ex) { err.textContent = ex.message; }
    btn.disabled = false;
  });

  window.TLAdmin = { render };
  // Sahifa to'g'ridan-to'g'ri #/admin bilan ochilgan bo'lsa
  if (location.hash.startsWith('#/admin')) TL.route();
})();
