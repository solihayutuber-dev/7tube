'use strict';
(() => {
  /* ================= Asosiy sozlamalar ================= */
  const CFG = window.APP_CONFIG || {};
  const LANGS = window.LANGS, I18N = window.I18N;
  const tg = window.Telegram && window.Telegram.WebApp;
  const inTg = !!(tg && tg.initData);
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');

  const store = {
    get(k, d = null) { try { const v = localStorage.getItem('tl_' + k); return v === null ? d : v; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('tl_' + k, v); } catch { /* ignore */ } }
  };

  /* ================= Ikonkalar ================= */
  const I = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    like: '<svg viewBox="0 0 24 24"><path d="M7 10v11H3V10h4z"/><path d="M7 10l4-8a3 3 0 0 1 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.1 21H7"/></svg>',
    comment: '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8"/><path d="M22 21a7 7 0 0 0-4-6.3"/></svg>',
    video: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="15" height="14" rx="3"/><path d="m17 10 5-3v10l-5-3z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 10h18M8 2v4M16 2v4"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    tag: '<svg viewBox="0 0 24 24"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    key: '<svg viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M16 7l3 3M18 5l2 2"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>',
    external: '<svg viewBox="0 0 24 24"><path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>',
    image: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
    text: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    alert: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>',
    check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M6 4v16l14-8z"/></svg>',
    dollar: '<svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    telegram: '<svg viewBox="0 0 24 24"><path d="M21.2 4.2 2.9 11.3c-.8.3-.8 1.4 0 1.7l4.5 1.6 1.7 5.4c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.4c.6.4 1.4.1 1.6-.6l3-15.1c.2-.9-.6-1.6-1.4-1.3z"/><path d="m7.4 14.6 9.8-6.9-7.2 8.4"/></svg>',
    car: '<svg viewBox="0 0 24 24"><path d="M3 13l2.2-5.2A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.3L21 13v4a1 1 0 0 1-1 1h-1.2M3 13v4a1 1 0 0 0 1 1h1.2M3 13h18M9.3 18h5.4"/><circle cx="7.3" cy="18" r="2"/><circle cx="16.7" cy="18" r="2"/></svg>',
    bug: '<svg viewBox="0 0 24 24"><rect x="7" y="8" width="10" height="13" rx="5"/><path d="M12 8V6M9 6.5 7.5 4M15 6.5 16.5 4M3 13h4M17 13h4M4 19l3-2M20 19l-3-2M4 7l3 2M20 7l-3 2"/></svg>'
  };

  /* ================= Holat ================= */
  const state = {
    lang: detectLang(),
    theme: document.documentElement.dataset.theme || 'dark',
    apiKey: store.get('apiKey', '') || CFG.API_KEY || '',
    view: 'home', video: null, channel: null, category: null, recs: null, uploads: null, snapPrev: null,
    anTab: store.get('anTab', '48h'), anMetric: store.get('anMetric', 'views'),
    results: null, query: '', token: 0
  };

  function detectLang() {
    const saved = store.get('lang');
    if (LANGS[saved]) return saved;
    const tgLang = inTg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code;
    const code = (tgLang || navigator.language || 'uz').slice(0, 2).toLowerCase();
    return LANGS[code] ? code : 'uz';
  }

  const t = k => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
  const L = () => LANGS[state.lang];
  const flagUrl = code => `https://flagcdn.com/${code.toLowerCase()}.svg`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ================= Formatlash ================= */
  // uz/ky/kk uchun o'zimizning formatlash (locale.js), ru/en uchun brauzerniki
  const X = () => (window.LOCAL || {})[state.lang];
  const numLocale = () => (X() ? 'ru' : L().locale); // bo'shliq bilan ajratish, vergul kasr: 241 896 / 4,4
  const fmtNum = n => new Intl.NumberFormat(numLocale()).format(+n);
  const fmtDec = (n, d = 1) => new Intl.NumberFormat(numLocale(), { maximumFractionDigits: d }).format(n);
  function fmtCompact(n) {
    n = +n;
    const x = X();
    if (!x) return new Intl.NumberFormat(L().locale, { notation: 'compact', maximumFractionDigits: 1 }).format(n);
    const a = Math.abs(n);
    if (a >= 1e9) return fmtDec(n / 1e9) + ' ' + x.units[2];
    if (a >= 1e6) return fmtDec(n / 1e6) + ' ' + x.units[1];
    if (a >= 1e3) return fmtDec(n / 1e3) + ' ' + x.units[0];
    return fmtNum(n);
  }
  function tzParts(date) {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: L().tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
    const g = ty => +p.find(z => z.type === ty).value;
    return { y: g('year'), m: g('month'), d: g('day'), h: g('hour'), mi: g('minute') };
  }
  function fmtDate(iso) {
    const x = X();
    if (!x) return new Intl.DateTimeFormat(L().locale, { dateStyle: 'long', timeZone: L().tz }).format(new Date(iso));
    const p = tzParts(new Date(iso));
    return x.date.replace('{y}', p.y).replace('{d}', p.d).replace('{M}', x.months[p.m - 1]);
  }
  function fmtDateTime(iso) {
    if (!X()) return new Intl.DateTimeFormat(L().locale, { dateStyle: 'long', timeStyle: 'short', timeZone: L().tz }).format(new Date(iso));
    const p = tzParts(new Date(iso));
    return `${fmtDate(iso)}, ${String(p.h).padStart(2, '0')}:${String(p.mi).padStart(2, '0')}`;
  }

  function utcOffset(iso) {
    try {
      const p = new Intl.DateTimeFormat('en-US', { timeZone: L().tz, timeZoneName: 'shortOffset' }).formatToParts(new Date(iso));
      return (p.find(x => x.type === 'timeZoneName') || {}).value.replace('GMT', 'UTC');
    } catch { return ''; }
  }
  function fmtRel(iso) {
    const diff = (new Date(iso) - Date.now()) / 1000;
    const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    const x = X();
    if (x) {
      const ago = -diff;
      if (ago < 60) return x.now;
      for (const [u, s] of units) if (ago >= s) return x.ago.replace('{n}', Math.round(ago / s)).replace('{u}', x.rel[u]);
    }
    const rtf = new Intl.RelativeTimeFormat(L().locale, { numeric: 'auto' });
    for (const [u, s] of units) if (Math.abs(diff) >= s) return rtf.format(Math.round(diff / s), u);
    return rtf.format(Math.round(diff), 'second');
  }
  function countryName(code) {
    const x = X();
    if (x && x.countries[code]) return x.countries[code];
    try { return new Intl.DisplayNames([x ? x.fallback : L().locale], { type: 'region' }).of(code); } catch { return code; }
  }
  function parseDur(iso) {
    const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(iso || '');
    if (!m) return '';
    const h = +(m[2] || 0) + +(m[1] || 0) * 24, mi = +(m[3] || 0), s = +(m[4] || 0);
    if (!h && !mi && !s) return '';
    const pad = n => String(n).padStart(2, '0');
    return h ? `${h}:${pad(mi)}:${pad(s)}` : `${mi}:${pad(s)}`;
  }

  /* ================= Kunlik limit hisoblagichi =================
     Har bir API kalit uchun alohida saqlanadi (kalitning o'zi emas, qisqa xeshi).
     Google limiti AQSH Tinch okeani vaqti bilan yarim tunda yangilanadi. */
  const QUOTA_LIMIT = 10000, VIDEO_COST = 106;
  const MAX_VIDEOS = Math.floor(QUOTA_LIMIT / VIDEO_COST);
  const COST = { search: 100 };

  const quotaDay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  function keyId(k) { let h = 5381; for (const c of k) h = ((h << 5) + h + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); }
  function quotaAll() { try { return JSON.parse(store.get('quota', '{}')) || {}; } catch { return {}; } }
  function quota() {
    const day = quotaDay();
    const q = quotaAll()[keyId(state.apiKey || '')];
    return q && q.day === day ? q : { day, used: 0, videos: 0, searches: 0 };
  }
  function saveQuota(q) {
    const all = quotaAll(), day = quotaDay();
    for (const k in all) if (all[k].day !== day) delete all[k]; // eski kunlarni tozalash
    all[keyId(state.apiKey)] = q;
    store.set('quota', JSON.stringify(all));
    renderQuota();
  }
  function addQuota(field, n) {
    if (!state.apiKey) return;
    const q = quota(); q[field] = (q[field] || 0) + n; saveQuota(q);
  }
  function nextReset() {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric', month: 'numeric', day: 'numeric', timeZoneName: 'shortOffset' }).formatToParts(new Date());
    const g = ty => parts.find(p => p.type === ty).value;
    const off = parseInt(g('timeZoneName').replace('GMT', '') || '0', 10);
    return new Date(Date.UTC(+g('year'), +g('month') - 1, +g('day') + 1, -off));
  }
  const maskKey = k => k ? k.slice(0, 4) + '•••••' + k.slice(-4) : '—';

  function renderQuota() {
    const q = quota();
    const left = Math.max(0, QUOTA_LIMIT - q.used);
    const vids = Math.floor(left / VIDEO_COST);
    const pct = left / QUOTA_LIMIT;
    const lvl = pct > .5 ? 'ok' : pct > .2 ? 'mid' : 'low';
    const btn = $('#quotaBtn');
    btn.className = 'quota-pill ' + lvl;
    btn.title = t('quotaTitle');
    btn.innerHTML = `<svg class="ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="ring-bg"/><circle cx="18" cy="18" r="15" class="ring-fg" stroke-dasharray="${(pct * 94.25).toFixed(2)} 94.25"/></svg>
      <span class="q-num">${vids}</span><span class="q-of">/ ${MAX_VIDEOS}</span>`;

    if (!$('#quotaModal').classList.contains('open')) return;
    const lang = L();
    $('#quotaBox').innerHTML = `
      <div class="modal-ic">${I.chart}</div>
      <h3>${esc(t('quotaTitle'))}</h3>
      <p>${t('quotaIntro')}</p>
      <div class="q-bar ${lvl}"><span style="width:${(100 - pct * 100).toFixed(1)}%"></span></div>
      <div class="q-bar-lbl"><span>${fmtNum(q.used)} / ${fmtNum(QUOTA_LIMIT)}</span><span>${Math.round(pct * 100)}%</span></div>
      <div class="q-grid">
        <div class="q-cell"><small>${esc(t('videosLeft'))}</small><b>${vids} / ${MAX_VIDEOS}</b></div>
        <div class="q-cell"><small>${esc(t('unitsUsed'))}</small><b>${fmtNum(q.used)}</b></div>
        <div class="q-cell"><small>${esc(t('videosToday'))}</small><b>${fmtNum(q.videos || 0)}</b></div>
        <div class="q-cell"><small>${esc(t('searchesToday'))}</small><b>${fmtNum(q.searches || 0)}</b></div>
      </div>
      <div class="q-row">${I.clock}<span>${esc(t('resetAt'))}: <b>${esc(fmtDateTime(nextReset()))}</b> <span class="muted">(${esc(lang.timeLabel)})</span></span></div>
      <div class="q-row">${I.key}<span>${esc(t('curKey'))}: <b class="mono">${esc(maskKey(state.apiKey))}</b></span></div>
      <div class="q-row muted">${I.bolt}<span>${esc(t('costNote'))}</span></div>
      <div class="q-tip">${I.sparkles}<span>${esc(t('tip'))}</span></div>
      <div class="modal-actions">
        <button class="btn ghost" type="button" data-qclose>${esc(t('close'))}</button>
        <button class="btn primary" type="button" data-newkey>${I.key}${esc(t('newKey'))}</button>
      </div>`;
  }
  function openQuotaModal() { $('#quotaModal').classList.add('open'); renderQuota(); }
  const closeQuotaModal = () => $('#quotaModal').classList.remove('open');

  /* ================= Daromad taxmini =================
     API haqiqiy daromadni bermaydi — bu ochiq ma'lumotlarga asoslangan taxmin.
     Asosiy RPM (USD, AQSH auditoriyasi, uzun video) kategoriya bo'yicha: [min, max] */
  const CAT_RPM = {
    1: [2, 5], 2: [4, 9], 10: [1, 3], 15: [2, 5], 17: [2, 5], 19: [3, 7], 20: [1.5, 4], 22: [2, 5],
    23: [1.5, 4], 24: [1.5, 4], 25: [2, 5], 26: [3, 7], 27: [4, 9], 28: [4, 10], 29: [2, 5]
  };
  // Auditoriya davlati koeffitsiyenti (AQSH = 1)
  const COUNTRY_K = {
    US: 1, CA: .8, AU: .8, GB: .8, NZ: .7, IE: .7, DE: .75, CH: .8, NO: .8, SE: .7, DK: .7, NL: .7, AT: .65, BE: .6, FI: .6,
    FR: .5, IT: .4, ES: .4, PT: .3, PL: .3, CZ: .3, JP: .5, KR: .5, SG: .6, AE: .45, SA: .4, IL: .4,
    RU: .1, UA: .15, BY: .08, KZ: .1, UZ: .06, KG: .05, TJ: .05, TM: .05, AZ: .08, GE: .1, AM: .08,
    TR: .15, IN: .1, PK: .07, BD: .06, ID: .1, PH: .1, VN: .1, TH: .15, MY: .2, BR: .2, MX: .2, AR: .15, CO: .15, EG: .1
  };
  const LANG_K = { en: .6, ru: .1, uz: .06, kk: .1, ky: .05, tg: .05, tr: .15, de: .75, fr: .5, es: .25, pt: .2, it: .4, ja: .5, ko: .5, ar: .3, hi: .1, id: .1, pl: .3, uk: .15 };
  const FINANCE_RE = /financ|invest|crypto|bitcoin|trading|forex|stock|business|money|insurance|loan|mortgage|real estate|moliya|biznes|pul ishlash|kripto|инвест|финанс|крипт|бизнес|трейд|деньг|заработ|акци|ипотек|страхов/i;

  function durSeconds(iso) {
    const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(iso || '');
    return m ? (+(m[1] || 0)) * 86400 + (+(m[2] || 0)) * 3600 + (+(m[3] || 0)) * 60 + (+(m[4] || 0)) : 0;
  }

  function estimateRevenue(v, c) {
    const sn = v.snippet, factors = [];
    const sec = durSeconds(v.contentDetails && v.contentDetails.duration);
    const text = `${sn.title} ${sn.description || ''} ${(sn.tags || []).join(' ')}`;
    const isShorts = sec > 0 && (sec <= 60 || (sec <= 180 && /#shorts?\b/i.test(text)));
    const isFinance = FINANCE_RE.test(`${sn.title} ${(sn.tags || []).join(' ')}`);
    const kids = !!(v.status && v.status.madeForKids);

    // Auditoriya: kanal davlati, bo'lmasa video tili
    let k = .2, audience = null;
    const country = c && c.snippet && c.snippet.country;
    const lang = (sn.defaultAudioLanguage || sn.defaultLanguage || '').slice(0, 2).toLowerCase();
    if (country) { k = COUNTRY_K[country] != null ? COUNTRY_K[country] : .2; audience = { type: 'country', code: country }; }
    else if (lang && LANG_K[lang] != null) { k = LANG_K[lang]; audience = { type: 'lang', code: lang }; }
    factors.push({ key: 'audience', audience });

    let [lo, hi] = isFinance ? [8, 16] : (CAT_RPM[sn.categoryId] || [2, 5]);
    if (isShorts) { [lo, hi] = [.03, .1]; factors.push({ key: 'fShorts' }); }
    else if (sec >= 480) { lo *= 1.2; hi *= 1.3; factors.push({ key: 'fLong' }); }
    else factors.push({ key: 'fNormal' });
    if (isFinance && !isShorts) factors.push({ key: 'fFinance' });
    if (kids) { lo *= .35; hi *= .45; factors.push({ key: 'fKids' }); }
    lo *= k; hi *= k;

    // Monetizatsiya holati (YPP sharti: kamida 1000 obunachi)
    let status = 'unknown';
    if (country === 'RU') status = 'ru';
    else if (c && c.statistics && !c.statistics.hiddenSubscriberCount) status = +c.statistics.subscriberCount >= 1000 ? 'yes' : 'no';
    const paid = status === 'yes' || status === 'unknown';
    const views = +(v.statistics && v.statistics.viewCount) || 0;
    const chViews = +(c && c.statistics && c.statistics.viewCount) || 0;
    return {
      status, lo, hi,
      vLo: paid ? views / 1000 * lo : 0, vHi: paid ? views / 1000 * hi : 0,
      cLo: paid ? chViews / 1000 * lo * (isShorts ? 1 : .8) : 0, cHi: paid ? chViews / 1000 * hi * (isShorts ? 1 : .8) : 0,
      factors
    };
  }

  // Har doim "$" belgisi bilan (brauzerdagi "US$" o'rniga): $1,80 · $435 · $17,3 ming
  function fmtUsd(n) {
    if (n >= 10000) return '$' + fmtCompact(n);
    const d = n < 10 ? 2 : 0;
    return '$' + new Intl.NumberFormat(numLocale(), { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  }

  function renderRevenue() {
    const box = $('#revBox');
    if (!box || !state.video) return;
    if (!feat('revenue')) { box.innerHTML = ''; return; }
    if (state.channel === null) { box.innerHTML = '<div class="sk" style="height:210px;border-radius:20px"></div>'; return; }
    const r = estimateRevenue(state.video, state.channel || null);
    const badge = {
      yes: ['yes', I.check, t('monYes')], no: ['no', I.alert, t('monNo')],
      ru: ['no', I.alert, t('monRU')], unknown: ['unk', I.alert, t('monUnknown')]
    }[r.status];
    const range = (a, b) => a === 0 && b === 0 ? fmtUsd(0) : `${fmtUsd(a)} – ${fmtUsd(b)}`;
    const chip = f => {
      if (f.key === 'audience') {
        const a = f.audience;
        const val = !a ? esc(t('notSpecified'))
          : a.type === 'country' ? `<img class="flag" src="${flagUrl(a.code)}" alt="">${esc(countryName(a.code))} <span class="muted">· ${esc(t('byCountry'))}</span>`
          : `${esc(langName(a.code))} <span class="muted">· ${esc(t('byLang'))}</span>`;
        return `<span class="rchip">${I.globe}${esc(t('fAudience'))}: ${val}</span>`;
      }
      return `<span class="rchip">${I.tag}${esc(t(f.key))}</span>`;
    };
    box.innerHTML = `
      <div class="card rev fade-in">
        <div class="sec-title"><span class="ic c-green-ic">${I.dollar}</span>${esc(t('revTitle'))}</div>
        <div class="mon-badge ${badge[0]}">${badge[1]}<span>${esc(badge[2])}</span></div>
        <div class="rev-grid">
          <div class="rev-cell"><small>${esc(t('rpm'))}</small><b>${fmtUsd(r.lo)} – ${fmtUsd(r.hi)}</b></div>
          <div class="rev-cell main"><small>${esc(t('videoEarn'))}</small><b>${range(r.vLo, r.vHi)}</b></div>
          <div class="rev-cell"><small>${esc(t('channelEarn'))}</small><b>${range(r.cLo, r.cHi)}</b></div>
        </div>
        <div class="rev-factors">${r.factors.map(chip).join('')}</div>
        <p class="rev-note">${I.alert}<span>${esc(t('revNote'))}</span></p>
      </div>`;
  }
  function langName(code) {
    const x = X();
    if (x && x.langs[code]) return x.langs[code];
    try { return new Intl.DisplayNames([x ? x.fallback : L().locale], { type: 'language' }).of(code); } catch { return code; }
  }

  /* ================= Kanal analitikasi (48 soat / umumiy) =================
     API tarixiy statistikani bermaydi. Shuning uchun:
     1) so'nggi 50 ta videoning ko'rishlari va yoshidan 48 soatlik soatma-soat taxmin quriladi;
     2) har ochilganda kanal raqamlari eslab qolinadi — keyingi safar haqiqiy o'sish bilan aniqlashtiriladi. */
  // Video ko'rishlari egri chizig'i: tezlik ~ (t + T0)^(K-1). T0 birinchi soatlardagi keskin "tikka"ni yumshatadi.
  const DECAY_K = 0.35, DECAY_T0 = 6;
  const decayG = t => Math.pow(t + DECAY_T0, DECAY_K) - Math.pow(DECAY_T0, DECAY_K);

  function snapsAll() { try { return JSON.parse(store.get('snap', '{}')) || {}; } catch { return {}; } }
  function recordSnap(c) {
    const all = snapsAll(), now = Date.now(), list = all[c.id] || [];
    const st = c.statistics || {};
    // Kamida 1 soat, ko'pi bilan 14 kun oldingi eng yangi yozuv — haqiqiy o'sishni hisoblash uchun
    const prev = list.filter(x => now - x.t >= 3600e3 && now - x.t <= 14 * 86400e3).pop() || null;
    const snap = { t: now, v: +st.viewCount || 0, s: st.hiddenSubscriberCount ? null : +st.subscriberCount };
    if (list.length && now - list[list.length - 1].t < 10 * 60e3) list[list.length - 1] = snap; else list.push(snap);
    all[c.id] = list.slice(-30);
    const ids = Object.keys(all);
    if (ids.length > 300) ids.sort((a, b) => all[a][all[a].length - 1].t - all[b][all[b].length - 1].t).slice(0, ids.length - 300).forEach(k => delete all[k]);
    store.set('snap', JSON.stringify(all));
    return prev;
  }

  async function loadUploads(chId, tok) {
    try {
      const pl = await yt('playlistItems', { part: 'contentDetails', playlistId: 'UU' + chId.slice(2), maxResults: 50 });
      const ids = (pl.items || []).map(i => i.contentDetails && i.contentDetails.videoId).filter(Boolean);
      const vr = ids.length ? await yt('videos', { part: 'snippet,statistics', id: ids.join(',') }) : { items: [] };
      if (tok !== state.token) return;
      state.uploads = vr.items || [];
    } catch {
      if (tok !== state.token) return;
      state.uploads = [];
    }
    renderAnalytics();
  }

  // Davrlar: soatlar soni va bitta nuqta (ustun) necha soatlik
  const PERIODS = {
    '48h': { hours: 48, step: 1, lbl: 'anLast48', tab: 'an48' },
    '7d': { hours: 168, step: 24, lbl: 'anLast7', tab: 'an7' },
    '30d': { hours: 720, step: 24, lbl: 'anLast30', tab: 'an30' }
  };

  function computeAnalytics(P) {
    const c = state.channel;
    if (!c) return null;
    const now = Date.now(), st = c.statistics || {};
    const totalViews = +st.viewCount || 0;
    const subs = st.hiddenSubscriberCount ? null : +st.subscriberCount;
    const subRatio = subs != null && totalViews ? subs / totalViews : null;
    const ageH = Math.max(48, (now - new Date(c.snippet.publishedAt)) / 3600e3);
    const recent = (state.uploads || []).slice().sort((a, b) => new Date(a.snippet.publishedAt) - new Date(b.snippet.publishedAt)).slice(-24);
    const base = { subs, subRatio, totalViews, ageD: ageH / 24, videoCount: +st.videoCount || 0, recent };
    if (!P) return base;

    const N = P.hours / P.step, buckets = new Array(N).fill(0), per = [];
    let recentSum = 0;
    for (const v of state.uploads || []) {
      const V = +(v.statistics && v.statistics.viewCount) || 0;
      const T = (now - new Date(v.snippet.publishedAt)) / 3600e3;
      if (T <= 0 || !V) continue;
      recentSum += V;
      let g = 0;
      const GT = decayG(T);
      for (let b = 0; b < N; b++) { // b = 0 — eng yangi nuqta
        const end = T - b * P.step;
        if (end <= 0) break;
        const x = V * (decayG(end) - decayG(Math.max(0, end - P.step))) / GT;
        buckets[N - 1 - b] += x; g += x;
      }
      per.push({ v, g });
    }
    const restPerBucket = Math.max(0, totalViews - recentSum) / ageH * 0.6 * P.step; // eski videolar "dumi"
    for (let i = 0; i < N; i++) buckets[i] += restPerBucket;
    let total = buckets.reduce((x, y) => x + y, 0), mode = 'est', since = null;

    const p = state.snapPrev;
    if (p && totalViews >= p.v) {
      const gH = (now - p.t) / 3600e3;
      since = { h: gH, dv: totalViews - p.v, ds: subs != null && p.s != null ? subs - p.s : null };
      const real = since.dv / gH * P.hours;
      if (total > 0) { const f = real / total; for (let i = 0; i < N; i++) buckets[i] *= f; per.forEach(x => { x.g *= f; }); }
      else buckets.fill(real / N);
      total = real; mode = 'real';
    }
    const subsTotal = since && since.ds != null ? since.ds / since.h * P.hours : (subRatio != null ? total * subRatio : null);
    const sum = arr => arr.reduce((x, y) => x + y, 0);
    const half = Math.floor(N / 2);
    per.sort((x, y) => y.g - x.g);
    return Object.assign(base, {
      buckets, total, mode, since, subsTotal, N,
      second: sum(buckets.slice(N - half)), first: sum(buckets.slice(0, half)),
      top: per.slice(0, 3)
    });
  }

  const rangeUsd = (a, b) => (a === 0 && b === 0 ? fmtUsd(0) : `${fmtUsd(a)} – ${fmtUsd(b)}`);
  const fmtHours = h => `${h < 10 ? fmtDec(h) : Math.round(h)} ${t('hUnit')}`;
  function fmtDay(date) {
    const x = X();
    if (!x) return new Intl.DateTimeFormat(L().locale, { day: 'numeric', month: 'long', timeZone: L().tz }).format(date);
    const p = tzParts(date);
    return x.day.replace('{d}', p.d).replace('{M}', x.months[p.m - 1]);
  }
  const hoursAgo = n => { const x = X(); return x ? x.ago.replace('{n}', n).replace('{u}', x.rel.hour) : new Intl.RelativeTimeFormat(L().locale, { numeric: 'auto' }).format(-n, 'hour'); };

  function renderAnalytics() {
    const box = $('#anBox');
    if (!box) return;
    if (!feat('analytics')) { box.innerHTML = ''; return; }
    if (!feat('revenue') && state.anMetric === 'money') state.anMetric = 'views';
    if (state.uploads === null) { box.innerHTML = '<div class="sk" style="height:300px;border-radius:18px"></div>'; return; }
    const tab = PERIODS[state.anTab] || state.anTab === 'all' ? state.anTab : '48h';
    const P = PERIODS[tab] || null;
    const a = computeAnalytics(P);
    if (!a) { box.innerHTML = ''; return; }
    const r = estimateRevenue(state.video, state.channel);
    const paid = r.status === 'yes' || r.status === 'unknown';
    const lo = paid ? r.lo : 0, hi = paid ? r.hi : 0, mid = (lo + hi) / 2;
    const m = state.anMetric;
    const sign = n => (n >= 0 ? '+' : '−') + fmtNum(Math.abs(Math.round(n)));
    const fmtVal = v => (m === 'money' ? fmtUsd(v) : fmtNum(Math.round(v)));
    const trendHtml = (now, prev) => {
      const pct = prev > 0 ? (now - prev) / prev * 100 : 0;
      return Math.abs(pct) >= 0.5 ? `<span class="an-trend ${pct >= 0 ? 'up' : 'down'}">${pct >= 0 ? '▲' : '▼'} ${fmtDec(Math.abs(pct))}%</span>` : '';
    };

    let big, cells, bars, barTitles, axis, chartTitle = '', list = '';
    if (P) {
      // Ko'rishlar soni → tanlangan o'lchov (ko'rish / obunachi / $)
      const subsK = a.subsTotal != null && a.total > 0 ? a.subsTotal / a.total : null;
      const one = n => (m === 'money' ? rangeUsd(n / 1000 * lo, n / 1000 * hi)
        : m === 'subs' ? (subsK == null ? esc(t('hidden')) : sign(n * subsK)) : fmtNum(Math.round(n)));
      const bar = n => (m === 'money' ? n / 1000 * mid : m === 'subs' ? n * (subsK || 0) : n);
      const days = P.hours / 24;
      big = one(a.total);
      if (tab === '48h') {
        cells = [[t('perDay'), one(a.total / days), true], [t('last24'), one(a.second) + trendHtml(a.second, a.first)], [t('prev24'), one(a.first)]];
      } else {
        let bi = 0; a.buckets.forEach((v, i) => { if (v > a.buckets[bi]) bi = i; });
        const bestDate = new Date(Date.now() - (a.N - 1 - bi) * 86400e3);
        cells = [
          [t('perDay'), one(a.total / days) + trendHtml(a.second, a.first), true],
          [t('bestDay'), `${one(a.buckets[bi])}<small class="an-cell-sub">${esc(fmtDay(bestDate))}</small>`],
          tab === '7d' ? [t('perMonth'), one(a.total / days * 30)] : [t('perWeek'), one(a.total / days * 7)]
        ];
      }
      bars = a.buckets.map(bar);
      if (P.step === 1) {
        barTitles = bars.map((v, i) => `${i === a.N - 1 ? t('nowLbl') : hoursAgo(a.N - 1 - i)}: ${fmtVal(v)}`);
        axis = [t('ago48'), '24 ' + t('hUnit'), t('nowLbl')];
      } else {
        const dateOf = i => new Date(Date.now() - (a.N - 1 - i) * 86400e3);
        barTitles = bars.map((v, i) => `${fmtDay(dateOf(i))}: ${fmtVal(v)}`);
        axis = [fmtDay(dateOf(0)), fmtDay(dateOf(Math.floor(a.N / 2))), fmtDay(dateOf(a.N - 1))];
      }
      if (a.top.length) list = `
        <div class="an-sub">${esc(t('topVideos'))} · ${esc(t(P.lbl))}</div>
        <div class="an-top">${a.top.map(x => `
          <a class="an-top-row" href="#/v/${x.v.id}">
            <img src="${(x.v.snippet.thumbnails.default || x.v.snippet.thumbnails.medium || {}).url || ''}" alt="" loading="lazy">
            <span class="an-top-t">${esc(x.v.snippet.title)}</span>
            <b>${m === 'views' ? '+' + fmtNum(Math.round(x.g)) : one(x.g)}</b>
          </a>`).join('')}</div>`;
    } else {
      const totals = { views: fmtNum(a.totalViews), subs: a.subs == null ? esc(t('hidden')) : fmtNum(a.subs), money: rangeUsd(r.cLo, r.cHi) };
      big = totals[m];
      const perD = { views: a.totalViews / a.ageD, subs: a.subs == null ? null : a.subs / a.ageD };
      if (m === 'money') cells = [[t('perDay'), rangeUsd(r.cLo / a.ageD, r.cHi / a.ageD), true], [t('perMonth'), rangeUsd(r.cLo / a.ageD * 30, r.cHi / a.ageD * 30)], [t('avgPerVideo'), rangeUsd(r.cLo / Math.max(1, a.videoCount), r.cHi / Math.max(1, a.videoCount))]];
      else if (m === 'subs') cells = perD.subs == null ? [[t('perDay'), esc(t('hidden'))]] : [[t('perDay'), '+' + fmtNum(Math.round(perD.subs)), true], [t('perMonth'), '+' + fmtNum(Math.round(perD.subs * 30))], [t('totalVideos'), fmtNum(a.videoCount)]];
      else cells = [[t('perDay'), fmtNum(Math.round(perD.views)), true], [t('perMonth'), fmtNum(Math.round(perD.views * 30))], [t('avgPerVideo'), fmtNum(Math.round(a.totalViews / Math.max(1, a.videoCount)))]];
      const rv = a.recent.map(v => +(v.statistics && v.statistics.viewCount) || 0);
      bars = rv.map(n => (m === 'money' ? n / 1000 * mid : m === 'subs' ? n * (a.subRatio || 0) : n));
      barTitles = a.recent.map((v, i) => `${v.snippet.title} — ${fmtVal(bars[i])}`);
      axis = a.recent.length ? [fmtDate(a.recent[0].snippet.publishedAt), '', fmtDate(a.recent[a.recent.length - 1].snippet.publishedAt)] : ['', '', ''];
      chartTitle = `<div class="an-sub">${esc(t('recentUploads'))}</div>`;
    }

    const badge = P
      ? (a.mode === 'real' ? `<span class="an-badge real">${I.check}${esc(t('trackedBadge'))}</span>` : `<span class="an-badge">${I.alert}${esc(t('estBadge'))}</span>`)
      : (m === 'money' ? `<span class="an-badge">${I.alert}${esc(t('estBadge'))}</span>` : '');
    const metricBtn = (key, label, icon) => `<button class="an-m ${m === key ? 'on' : ''} m-${key}" data-anmetric="${key}">${I[icon]}${esc(label)}</button>`;
    const tabBtn = (key, label) => `<button class="${tab === key ? 'on' : ''}" data-antab="${key}">${esc(label)}</button>`;

    box.innerHTML = `
      <div class="an m-${m}">
        <div class="an-top-bar">
          <div class="an-tabs">${tabBtn('48h', t('an48'))}${tabBtn('7d', t('an7'))}${tabBtn('30d', t('an30'))}${tabBtn('all', t('anAll'))}</div>
          <div class="an-metrics">
            ${metricBtn('views', t('views'), 'eye')}${metricBtn('subs', t('subscribers'), 'users')}${feat('revenue') ? metricBtn('money', t('mMoney'), 'dollar') : ''}
          </div>
        </div>
        <div class="an-head">
          <div>
            <div class="an-lbl">${esc(P ? t(P.lbl) : t('anAll'))} · ${esc(m === 'views' ? t('views') : m === 'subs' ? t('subscribers') : t('mMoney'))} ${badge}</div>
            <div class="an-big">${big}</div>
          </div>
          <div class="an-cells">${cells.map(([l, v, hl]) => `<div class="an-cell ${hl ? 'hl' : ''}"><small>${esc(l)}</small><b>${v}</b></div>`).join('')}</div>
        </div>
        ${chartTitle}
        ${chartHtml(bars, m)}
        <div class="an-axis"><span>${esc(axis[0])}</span><span>${esc(axis[1])}</span><span>${esc(axis[2])}</span></div>
        ${P && a.since ? `<div class="an-since">${I.clock}<span>${esc(t('sinceLast').replace('{h}', fmtHours(a.since.h)))}: <b>+${fmtNum(a.since.dv)}</b> ${esc(t('viewsShort'))}${a.since.ds != null ? ` · <b>${sign(a.since.ds)}</b> ${esc(t('subscribers').toLowerCase())}` : ''}</span></div>` : ''}
        ${list}
        ${P ? `<p class="rev-note">${I.alert}<span>${esc(t('anNote'))}</span></p>` : ''}
      </div>`;
    bindChartHover(box.querySelector('.an-plot'), bars, barTitles);
  }

  /* ---------- Silliq grafik (YouTube Studio uslubida) ---------- */
  const CH_W = 1000, CH_H = 200, CH_TOP = 14, CH_BOT = 4;
  const chartY = (v, maxY) => CH_TOP + (1 - v / maxY) * (CH_H - CH_TOP - CH_BOT);

  // Monoton kubik egri chiziq: silliq, lekin noldan pastga "sho'ng'imaydi"
  function monoPath(pts) {
    const n = pts.length;
    if (n < 2) return '';
    const dx = [], m = [], tg = new Array(n);
    for (let i = 0; i < n - 1; i++) { dx[i] = pts[i + 1][0] - pts[i][0]; m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i]; }
    tg[0] = m[0]; tg[n - 1] = m[n - 2];
    for (let i = 1; i < n - 1; i++) tg[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (m[i] === 0) { tg[i] = 0; tg[i + 1] = 0; continue; }
      const a = tg[i] / m[i], b = tg[i + 1] / m[i], s = a * a + b * b;
      if (s > 9) { const k = 3 / Math.sqrt(s); tg[i] = k * a * m[i]; tg[i + 1] = k * b * m[i]; }
    }
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const h = dx[i] / 3, [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      d += ` C${(x0 + h).toFixed(1)},${(y0 + tg[i] * h).toFixed(1)} ${(x1 - h).toFixed(1)},${(y1 - tg[i + 1] * h).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`;
    }
    return d;
  }

  function chartHtml(vals, metric) {
    if (!vals.length) return '<div class="an-plot empty"></div>';
    const max = Math.max(...vals, 0);
    const maxY = max > 0 ? max * 1.12 : 1;
    const n = vals.length;
    const pts = vals.map((v, i) => [n === 1 ? CH_W / 2 : i / (n - 1) * CH_W, chartY(v, maxY)]);
    const line = monoPath(pts);
    const area = `${line} L${CH_W},${CH_H} L0,${CH_H} Z`;
    const yl = v => (metric === 'money' ? fmtUsd(v) : fmtCompact(Math.round(v)));
    const grid = [0.25, 0.5, 0.75].map(f => { const y = chartY(maxY * f, maxY).toFixed(1); return `<line x1="0" x2="${CH_W}" y1="${y}" y2="${y}"/>`; }).join('');
    return `
      <div class="an-plot" style="--maxy:${maxY}">
        <svg viewBox="0 0 ${CH_W} ${CH_H}" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="anGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style="stop-color:var(--mc);stop-opacity:.38"/><stop offset="1" style="stop-color:var(--mc);stop-opacity:0"/>
          </linearGradient></defs>
          <g class="an-grid">${grid}</g>
          <path class="an-area" d="${area}" fill="url(#anGrad)"/>
          <path class="an-line" d="${line}" vector-effect="non-scaling-stroke"/>
        </svg>
        <div class="an-ylab" style="top:${(chartY(max, maxY) / CH_H * 100).toFixed(1)}%">${yl(max)}</div>
        <div class="an-ylab" style="top:${(chartY(max / 2, maxY) / CH_H * 100).toFixed(1)}%">${yl(max / 2)}</div>
        <div class="an-vline"></div><div class="an-dot"></div><div class="an-tip"></div>
      </div>`;
  }

  function bindChartHover(plot, vals, titles) {
    if (!plot || !vals.length) return;
    const max = Math.max(...vals, 0), maxY = max > 0 ? max * 1.12 : 1, n = vals.length;
    const vline = plot.querySelector('.an-vline'), dot = plot.querySelector('.an-dot'), tip = plot.querySelector('.an-tip');
    const show = e => {
      const rect = plot.getBoundingClientRect();
      const i = n === 1 ? 0 : Math.max(0, Math.min(n - 1, Math.round((e.clientX - rect.left) / rect.width * (n - 1))));
      const xp = n === 1 ? 50 : i / (n - 1) * 100;
      const yp = chartY(vals[i], maxY) / CH_H * 100;
      plot.classList.add('hover');
      vline.style.left = dot.style.left = xp + '%';
      dot.style.top = yp + '%';
      tip.textContent = titles[i];
      tip.style.left = Math.min(Math.max(xp, 12), 88) + '%';
    };
    plot.addEventListener('pointermove', show);
    plot.addEventListener('pointerdown', show);
    plot.addEventListener('pointerleave', () => plot.classList.remove('hover'));
  }

  /* ================= YouTube API ================= */
  class AppError extends Error { constructor(key, detail) { super(detail || key); this.key = key; this.detail = detail; } }

  async function yt(endpoint, params) {
    if (!state.apiKey) { openKeyModal(); throw new AppError('noKey'); }
    const url = new URL('https://www.googleapis.com/youtube/v3/' + endpoint);
    Object.entries({ ...params, key: state.apiKey }).forEach(([k, v]) => v != null && url.searchParams.set(k, v));
    let res, data;
    try { res = await fetch(url); data = await res.json(); } catch { throw new AppError('netErr'); }
    const reason = !res.ok && data && data.error && data.error.errors && data.error.errors[0] && data.error.errors[0].reason;
    if (reason === 'quotaExceeded' || reason === 'dailyLimitExceeded') {
      const q = quota(); q.used = Math.max(q.used, QUOTA_LIMIT); saveQuota(q);
      openQuotaModal();
      throw new AppError('quota');
    }
    addQuota('used', COST[endpoint] || 1);
    if (!res.ok) {
      if (reason === 'keyInvalid' || (data && data.error && /API key/i.test(data.error.message))) { openKeyModal(); }
      throw new AppError('apiErr', data && data.error && data.error.message);
    }
    return data;
  }

  // Qidiruv + har bir video uchun statistika (ko'rishlar, davomiylik)
  async function searchVideos(q, max, excludeId) {
    const sr = await yt('search', { part: 'snippet', type: 'video', maxResults: max, q });
    const ids = (sr.items || []).map(i => i.id && i.id.videoId).filter(id => id && id !== excludeId);
    if (!ids.length) return [];
    const vr = await yt('videos', { part: 'snippet,statistics,contentDetails', id: ids.join(',') });
    return vr.items || [];
  }

  // YouTube havolasidan video ID ni ajratib olish
  function extractVideoId(input) {
    const s = input.trim();
    if (!/youtu\.?be|youtube/i.test(s)) return null;
    try {
      const u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s);
      const host = u.hostname.replace(/^(www|m|music)\./, '');
      let id = null;
      if (host === 'youtu.be') id = u.pathname.slice(1, 12);
      else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
        id = u.searchParams.get('v');
        const m = u.pathname.match(/^\/(?:shorts|embed|live|v|e)\/([\w-]{11})/);
        if (!id && m) id = m[1];
      }
      return id && /^[\w-]{11}$/.test(id) ? id : null;
    } catch { return null; }
  }

  /* ================= Statik matnlar, til, mavzu ================= */
  function applyStatic() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $('#searchInput').placeholder = t('searchPh');
    $('#themeBtn').title = t('theme');
    $('#keyBtn').title = t('settings');
    renderLangMenu();
    renderQuota();
    renderContact();
  }

  function renderLangMenu() {
    const cur = L();
    $('#langBtn').innerHTML = `<img class="flag" src="${flagUrl(cur.flag)}" alt=""><span class="lang-code">${cur.short}</span><span class="chev">${I.chevron}</span>`;
    $('#langMenu').innerHTML = Object.entries(LANGS)
      .filter(([code]) => code !== state.lang)
      .map(([code, l]) => `<button class="lang-item" role="menuitem" data-lang="${code}"><img class="flag" src="${flagUrl(l.flag)}" alt="">${l.name}<small>${l.short}</small></button>`)
      .join('');
  }

  /* ---------- BeamNG.drive modlari reklama kartasi ---------- */
  function promoCard(extra = '') {
    if (!feat('promo')) return '';
    const url = CFG.PROMO_URL || 'https://t.me/bng_mod';
    const handle = '@' + url.replace(/^https?:\/\/t\.me\//, '').replace(/\/.*$/, '');
    return `
      <a class="promo ${extra}" href="${esc(url)}" target="_blank" rel="noopener" data-tg>
        <div class="promo-ic">${I.car}</div>
        <div class="promo-body">
          <b>${esc(t('promoTitle'))}</b>
          <p>${esc(t('promoText'))}</p>
          <div class="promo-tags"><span>${I.sparkles}${esc(t('promoTag1'))}</span><span>${I.download}${esc(t('promoTag2'))}</span></div>
          <span class="promo-btn">${I.telegram}${esc(t('promoBtn'))} · ${esc(handle)}</span>
        </div>
      </a>`;
  }

  /* ---------- Aloqa (texnik yordam) ---------- */
  const tgUser = () => String(CFG.CONTACT_TELEGRAM || 'uztim').replace(/^@/, '');
  function renderContact() {
    const u = tgUser();
    $('#contactBtn').innerHTML = `${I.telegram}<span>${esc(t('contactBtn'))}</span>`;
    $('#contactBtn').title = t('contactTitle');
    $('#contactCard').innerHTML = `
      <div class="cc-head">
        <div class="cc-ic">${I.telegram}</div>
        <b>${esc(t('contactTitle'))}</b>
        <button class="cc-x" type="button" data-cclose aria-label="close">${I.x}</button>
      </div>
      <p>${esc(t('contactText'))}</p>
      <div class="cc-tags">
        <span>${I.bug}${esc(t('cBug'))}</span><span>${I.sparkles}${esc(t('cIdea'))}</span><span>${I.comment}${esc(t('cHelp'))}</span>
      </div>
      <a class="cc-profile" href="https://t.me/${esc(u)}" target="_blank" rel="noopener" data-tg>
        <span class="cc-ava">${esc(u.charAt(0).toUpperCase())}</span>
        <span><b>@${esc(u)}</b><small>Telegram</small></span>
      </a>
      <a class="btn cc-btn" href="https://t.me/${esc(u)}" target="_blank" rel="noopener" data-tg>${I.telegram}${esc(t('writeTg'))}</a>`;
  }

  function setLang(code) {
    if (!LANGS[code] || code === state.lang) return;
    state.lang = code;
    store.set('lang', code);
    applyStatic();
    rerender();
  }

  function setTheme(th) {
    state.theme = th;
    document.documentElement.dataset.theme = th;
    store.set('theme', th);
    $('#themeBtn').innerHTML = th === 'dark' ? I.sun : I.moon;
    const bg = th === 'dark' ? '#08090e' : '#f4f5fa';
    document.querySelector('meta[name="theme-color"]').content = bg;
    if (inTg) { try { tg.setHeaderColor(bg); tg.setBackgroundColor(bg); } catch { /* old client */ } }
  }

  /* ================= Bosh sahifa ================= */
  function renderHome() {
    state.view = 'home';
    const feats = [
      ['chart', 'f1t', 'f1d', 'linear-gradient(135deg,#3b82f6,#06b6d4)'],
      ['users', 'f2t', 'f2d', 'linear-gradient(135deg,#ff2d55,#ff6b3d)'],
      ['image', 'f3t', 'f3d', 'linear-gradient(135deg,#8b5cf6,#d946ef)']
    ];
    const title = t('welcomeTitle').split(' ');
    const last = title.splice(-2).join(' ');
    app.innerHTML = `
      <section class="hero fade-in">
        <div class="hero-badge">${I.sparkles} YouTube Data API v3</div>
        <h1>${esc(title.join(' '))} <span class="gr">${esc(last)}</span></h1>
        <p>${esc(t('welcomeText'))}</p>
        <div class="features">
          ${feats.map(([ic, ti, d, g], i) => `
            <div class="card feature fade-in" style="animation-delay:${.1 + i * .08}s">
              <div class="f-ic" style="background:${g}">${I[ic]}</div>
              <h3>${esc(t(ti))}</h3><p>${esc(t(d))}</p>
            </div>`).join('')}
        </div>
        <div class="promo-wrap fade-in" style="animation-delay:.4s">${promoCard('wide')}</div>
      </section>`;
  }

  /* ================= Video sahifa ================= */
  async function loadVideo(id) {
    const tok = ++state.token;
    state.view = 'video';
    state.video = null; state.channel = null; state.category = null; state.recs = null; state.uploads = null; state.snapPrev = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderVideoSkeleton(id);
    try {
      const vr = await yt('videos', { part: 'snippet,statistics,contentDetails,status', id });
      if (tok !== state.token) return;
      const v = vr.items && vr.items[0];
      if (!v) { toast(t('notFound'), 'err'); renderHome(); return; }
      state.video = v;
      addQuota('videos', 1);
      track('video');
      renderVideo();

      yt('channels', { part: 'snippet,statistics,brandingSettings', id: v.snippet.channelId })
        .then(r => {
          if (tok !== state.token) return;
          state.channel = (r.items && r.items[0]) || false;
          if (state.channel) state.snapPrev = recordSnap(state.channel);
          renderChannel();
          if (state.channel && feat('analytics')) loadUploads(state.channel.id, tok);
        })
        .catch(e => { if (tok === state.token) { state.channel = false; renderChannel(); handleErr(e); } });
      loadCategory(tok);
      if (feat('recs')) {
        searchVideos(recQuery(v.snippet), 20, v.id)
          .then(list => { if (tok === state.token) { state.recs = list.slice(0, 16); renderRecs(); } })
          .catch(() => { if (tok === state.token) { state.recs = []; renderRecs(); } });
      } else { state.recs = []; renderRecs(); }
    } catch (e) {
      if (tok === state.token) { handleErr(e); renderHome(); }
    }
  }

  function recQuery(sn) {
    if (sn.tags && sn.tags.length) return sn.tags.slice(0, 3).join(' ');
    return sn.title.replace(/[#|[\](){}"“”«»!?.,:;–—_/\\-]+/g, ' ').split(/\s+/).filter(w => w.length > 1).slice(0, 6).join(' ');
  }

  async function loadCategory(tok) {
    const v = state.video;
    if (!v || !v.snippet.categoryId) return;
    try {
      const r = await yt('videoCategories', { part: 'snippet', id: v.snippet.categoryId, hl: state.lang });
      if (tok !== state.token) return;
      state.category = (r.items && r.items[0] && r.items[0].snippet.title) || '—';
    } catch { state.category = '—'; }
    const el = $('#catVal');
    if (el) el.textContent = state.category;
  }

  // Sahifa qobig'i: player alohida turadi, shuning uchun til almashganda video qayta yuklanmaydi
  function renderVideoSkeleton(id) {
    app.innerHTML = `
      <div class="layout">
        <div class="main-col">
          <div class="player" id="playerSlot" data-id="${id}">${playerIframe(id)}</div>
          <div class="main-col" id="videoBody">
            <div class="sk" style="height:30px;width:70%"></div>
            <div class="meta-grid">${'<div class="sk" style="height:72px"></div>'.repeat(3)}</div>
            <div class="stats">${'<div class="sk" style="height:128px"></div>'.repeat(4)}</div>
            <div class="sk" style="height:260px;border-radius:20px"></div>
          </div>
        </div>
        <aside class="card side" id="recsBox">${promoCard()}<div class="sec-title"><span class="ic">${I.sparkles}</span>${esc(t('recommended'))}</div>${recSkeleton()}</aside>
      </div>`;
  }

  const recSkeleton = () => `<div class="side-list">${'<div class="vcard"><div class="vthumb sk"></div><div class="vinfo" style="flex:1"><div class="sk" style="height:13px"></div><div class="sk" style="height:13px;width:70%"></div><div class="sk" style="height:11px;width:45%"></div></div></div>'.repeat(7)}</div>`;

  function statCard(icon, color, label, value, full) {
    return `<div class="card stat ${color}">
      <div class="s-ic">${I[icon]}</div>
      <div><div class="s-val">${value}</div><div class="s-lbl">${esc(label)}</div>${full ? `<div class="s-full">${full}</div>` : ''}</div>
    </div>`;
  }

  function renderVideo() {
    const v = state.video;
    if (!v) return;
    const sn = v.snippet, st = v.statistics || {};
    const views = +st.viewCount || 0;
    const likes = st.likeCount != null ? +st.likeCount : null;
    const comments = st.commentCount != null ? +st.commentCount : null;
    const er = views ? (((likes || 0) + (comments || 0)) / views * 100) : 0;
    const dur = parseDur(v.contentDetails && v.contentDetails.duration);
    const lang = L();

    const slot = $('#playerSlot');
    if (!slot || slot.dataset.id !== v.id) renderVideoSkeleton(v.id);

    $('#videoBody').innerHTML = `
          <div class="v-head fade-in">
            <h1>${esc(sn.title)}</h1>
            <div class="v-actions">
              <a class="btn primary" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" data-ext>${I.play}${esc(t('watchYT'))}</a>
              <button class="btn ghost" data-copy="https://youtu.be/${v.id}">${I.copy}${esc(t('copyLink'))}</button>
            </div>
          </div>

          <div class="meta-grid">
            <div class="card meta">
              <div class="m-ic tint c-violet">${I.tag}</div>
              <div><div class="m-lbl">${esc(t('category'))}</div><div class="m-val" id="catVal">${esc(state.category || '…')}</div></div>
            </div>
            <div class="card meta">
              <div class="m-ic tint c-orange">${I.calendar}</div>
              <div>
                <div class="m-lbl">${esc(t('published'))}</div>
                <div class="m-val">${esc(fmtDateTime(sn.publishedAt))}</div>
                <div class="m-sub"><img class="flag" src="${flagUrl(lang.flag)}" alt="">${esc(lang.timeLabel)} · ${esc(utcOffset(sn.publishedAt))}</div>
              </div>
            </div>
            <div class="card meta">
              <div class="m-ic tint c-cyan">${I.clock}</div>
              <div><div class="m-lbl">${esc(t('duration'))}</div><div class="m-val">${dur || 'LIVE'}</div><div class="m-sub">${esc(fmtRel(sn.publishedAt))}</div></div>
            </div>
          </div>

          <div class="stats">
            ${statCard('eye', 'c-blue', t('views'), fmtCompact(views), fmtNum(views))}
            ${statCard('like', 'c-pink', t('likes'), likes == null ? esc(t('hidden')) : fmtCompact(likes), likes == null ? '' : fmtNum(likes))}
            ${statCard('comment', 'c-green', t('comments'), comments == null ? esc(t('hidden')) : fmtCompact(comments), comments == null ? '' : fmtNum(comments))}
            ${statCard('bolt', 'c-amber', t('er'), er.toFixed(2) + '%', likes != null && views ? `1 / ${fmtNum(Math.round(views / Math.max(likes, 1)))}` : '')}
          </div>

          <div id="revBox"></div>

          <div id="channelBox"></div>

          <div class="card">
            <div class="sec-title"><span class="ic">${I.text}</span>${esc(t('description'))}</div>
            ${sn.description ? `<div class="desc-text" id="descText">${formatDesc(sn.description)}</div>
              <button class="btn ghost sm desc-toggle" id="descToggle" hidden>${esc(t('showMore'))}</button>` : `<div class="empty">${esc(t('noDesc'))}</div>`}
            ${sn.tags && sn.tags.length ? `<div class="tags"><div class="tags-title">${I.tag}${esc(t('tags'))} · ${sn.tags.length}</div>${sn.tags.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>` : ''}
          </div>

          ${feat('thumbs') ? `<div class="card">
            <div class="sec-title"><span class="ic">${I.image}</span>${esc(t('thumbnails'))}</div>
            <div class="thumbs">${renderThumbs(v)}</div>
          </div>` : ''}`;

    // Tavsif uzunligini tekshirish
    const d = $('#descText');
    if (d && d.scrollHeight > d.clientHeight + 10) { d.classList.add('long'); $('#descToggle').hidden = false; }

    renderChannel();
    renderRecs();
  }

  const playerIframe = (id, start) =>
    `<iframe src="https://www.youtube.com/embed/${id}?rel=0${start != null ? `&start=${start}&autoplay=1` : ''}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;

  // Tavsifdagi havolalar, xeshteglar va vaqt belgilarini bosiladigan qilish
  function formatDesc(text) {
    const urlRe = /(https?:\/\/[^\s<]+)/g;
    return text.split(urlRe).map((part, i) => {
      if (i % 2 === 1) return `<a href="${esc(part)}" target="_blank" rel="noopener" data-ext>${esc(part)}</a>`;
      return esc(part)
        .replace(/(^|\s)(#[\p{L}\p{N}_]+)/gu, '$1<span class="hash">$2</span>')
        .replace(/(^|[\s(])((?:(\d{1,2}):)?(\d{1,2}):(\d{2}))(?=$|[\s),.\-–—])/gm, (m, pre, ts, h, mi, s) => {
          const sec = (+h || 0) * 3600 + +mi * 60 + +s;
          return `${pre}<span class="ts" data-t="${sec}">${ts}</span>`;
        });
    }).join('');
  }

  function renderThumbs(v) {
    const th = v.snippet.thumbnails || {};
    const sizes = [
      ['maxres', 1280, 720], ['standard', 640, 480], ['high', 480, 360], ['medium', 320, 180]
    ];
    return sizes.map(([key, w, h]) => {
      const x = th[key];
      const url = x ? x.url : `https://i.ytimg.com/vi/${v.id}/${{ maxres: 'maxresdefault', standard: 'sddefault', high: 'hqdefault', medium: 'mqdefault' }[key]}.jpg`;
      const W = x ? x.width : w, H = x ? x.height : h;
      return `<div class="thumb">
        <div class="thumb-img">${x ? `<img loading="lazy" src="${url}" alt="${key}">` : `<span class="na">${esc(t('unavailable'))}</span>`}</div>
        <div class="thumb-foot">
          <div><b>${key}</b><small>${W} × ${H}</small></div>
          ${x ? `<div class="btns">
            <a class="btn ghost sm" href="${url}" target="_blank" rel="noopener" data-ext title="${esc(t('open'))}">${I.external}</a>
            <button class="btn primary sm" data-dl="${url}" data-name="${v.id}_${key}.jpg">${I.download}${esc(t('download'))}</button>
          </div>` : ''}
        </div>
      </div>`;
    }).join('');
  }

  function renderChannel() {
    renderRevenue();
    const box = $('#channelBox');
    if (!box) return;
    const c = state.channel;
    if (c === null) { box.innerHTML = '<div class="sk" style="height:250px;border-radius:20px"></div>'; return; }
    if (c === false) { box.innerHTML = ''; return; }
    const sn = c.snippet, st = c.statistics || {};
    const logo = (sn.thumbnails.high || sn.thumbnails.medium || sn.thumbnails.default).url;
    const chUrl = `https://www.youtube.com/channel/${c.id}`;
    const country = sn.country;
    const subs = st.hiddenSubscriberCount ? null : +st.subscriberCount;
    const cs = (icon, color, label, val, full) =>
      `<div class="ch-stat ${color}"><div class="cs-top">${I[icon]}${esc(label)}</div><div class="cs-val">${val}</div>${full ? `<div class="cs-full">${full}</div>` : ''}</div>`;

    box.innerHTML = `
      <div class="card channel fade-in">
        <div class="ch-body">
          <div class="ch-head">
            <img class="ch-logo" src="${logo}" alt="" referrerpolicy="no-referrer">
            <div class="ch-name-wrap">
              <a class="ch-name" href="${chUrl}" target="_blank" rel="noopener" data-ext>${esc(sn.title)}</a>
              <div class="ch-handle">${esc(sn.customUrl || '')}</div>
            </div>
            <a class="btn ghost sm" href="${chUrl}" target="_blank" rel="noopener" data-ext>${I.external}${esc(t('open'))}</a>
          </div>
          <div id="anBox"></div>
          <div class="ch-stats">
            ${cs('users', 'c-pink', t('subscribers'), subs == null ? esc(t('hidden')) : fmtCompact(subs), subs == null ? '' : fmtNum(subs))}
            ${cs('eye', 'c-blue', t('totalViews'), fmtCompact(st.viewCount || 0), fmtNum(st.viewCount || 0))}
            ${cs('video', 'c-violet', t('totalVideos'), fmtNum(st.videoCount || 0), '')}
            ${cs('calendar', 'c-orange', t('channelCreated'), esc(fmtDate(sn.publishedAt)), esc(fmtRel(sn.publishedAt)))}
            ${cs('globe', 'c-green', t('channelCountry'), country ? `<img class="flag" src="${flagUrl(country)}" alt="">${esc(countryName(country))}` : esc(t('notSpecified')), '')}
          </div>
          ${channelExtra(c)}
        </div>
      </div>`;
    const cd = $('#chDescText');
    if (cd && cd.scrollHeight > cd.clientHeight + 10) { cd.classList.add('long'); $('#chDescToggle').hidden = false; }
    renderAnalytics();
  }

  // Kanal kalit so'zlari: 'bir "ikki so'z" uch' → ['bir', 'ikki so'z', 'uch']
  function channelKeywords(c) {
    const raw = (c.brandingSettings && c.brandingSettings.channel && c.brandingSettings.channel.keywords) || '';
    const out = [];
    raw.replace(/"([^"]+)"|(\S+)/g, (m, q, w) => { const k = (q || w).trim(); if (k && !out.includes(k)) out.push(k); return m; });
    return out;
  }

  // Kanal tavsifi va teglari (brandingSettings allaqachon olingan — qo'shimcha limit sarflanmaydi)
  function channelExtra(c) {
    const desc = (c.snippet.description || '').trim();
    const kw = channelKeywords(c);
    return `<div class="ch-extra">
      <div class="tags-title">${I.text}${esc(t('chDesc'))}</div>
      ${desc ? `<div class="desc-text" id="chDescText">${formatDesc(desc)}</div>
        <div class="ch-extra-btns">
          <button class="btn ghost sm desc-toggle" id="chDescToggle" hidden>${esc(t('showMore'))}</button>
          <button class="btn ghost sm" data-copy="${esc(desc)}">${I.copy}${esc(t('copyDesc'))}</button>
        </div>` : `<div class="empty">${esc(t('noDesc'))}</div>`}
      <div class="tags ch-tags">
        <div class="tags-title">${I.tag}${esc(t('chTags'))} · ${kw.length}
          ${kw.length ? `<button class="btn ghost sm" data-copy="${esc(kw.join(', '))}">${I.copy}${esc(t('copyTags'))}</button>` : ''}
        </div>
        ${kw.length ? kw.map(x => `<span class="tag">${esc(x)}</span>`).join('') : `<div class="empty">${esc(t('noChTags'))}</div>`}
      </div>
    </div>`;
  }

  function videoCard(v) {
    const th = v.snippet.thumbnails || {};
    const img = (th.medium || th.high || th.default || {}).url || '';
    const dur = parseDur(v.contentDetails && v.contentDetails.duration);
    const views = v.statistics && v.statistics.viewCount;
    return `<a class="vcard" href="#/v/${v.id}">
      <div class="vthumb"><img loading="lazy" src="${img}" alt="">${dur ? `<span class="dur">${dur}</span>` : ''}</div>
      <div class="vinfo">
        <div class="vtitle">${esc(v.snippet.title)}</div>
        <div class="vch">${esc(v.snippet.channelTitle)}</div>
        <div class="vmeta">${views != null ? `${fmtCompact(views)} ${esc(t('viewsShort'))} · ` : ''}${esc(fmtRel(v.snippet.publishedAt))}</div>
      </div>
    </a>`;
  }

  function renderRecs() {
    const box = $('#recsBox');
    if (!box) return;
    const head = promoCard() + `<div class="sec-title"><span class="ic">${I.sparkles}</span>${esc(t('recommended'))}</div>`;
    if (state.recs === null) { box.innerHTML = head + recSkeleton(); return; }
    box.innerHTML = head + (state.recs.length
      ? `<div class="side-list">${state.recs.map(videoCard).join('')}</div>`
      : `<div class="empty">${esc(t('noRec'))}</div>`);
  }

  /* ================= Qidiruv natijalari ================= */
  async function runSearch(q) {
    const tok = ++state.token;
    state.view = 'results'; state.query = q; state.results = null;
    $('#searchInput').value = q; updateClear();
    renderResults();
    try {
      addQuota('searches', 1);
      track('search');
      const list = await searchVideos(q, 24);
      if (tok !== state.token) return;
      state.results = list;
    } catch (e) {
      if (tok !== state.token) return;
      handleErr(e); state.results = [];
    }
    renderResults();
  }

  function renderResults() {
    const r = state.results;
    app.innerHTML = `
      <div class="fade-in">
        <div class="results-head"><h2>${esc(t('results'))}</h2><span>«${esc(state.query)}»${r && r.length ? ` · ${r.length}` : ''}</span></div>
        ${r === null
          ? `<div class="grid">${'<div class="card" style="padding:10px"><div class="sk" style="aspect-ratio:16/9"></div><div class="sk" style="height:14px;margin-top:12px"></div><div class="sk" style="height:12px;width:60%;margin-top:8px"></div></div>'.repeat(8)}</div>`
          : r.length ? `<div class="grid">${r.map(videoCard).join('')}</div>` : `<div class="card empty">${esc(t('noResults'))}</div>`}
      </div>`;
  }

  /* ================= Masofaviy sozlamalar (admin paneldan) =================
     Supabase'dagi "settings" jadvalidan e'lon va funksiyalar holati o'qiladi.
     Statistika uchun anonim hodisalar yuboriladi: tasodifiy qurilma raqami, til, platforma. */
  const SB_URL = String(CFG.SUPABASE_URL || '').replace(/\/+$/, '');
  const SB_KEY = String(CFG.SUPABASE_ANON_KEY || '');
  const sbOn = /^https:\/\//.test(SB_URL) && SB_KEY.length > 20;
  state.remote = (() => { try { return JSON.parse(store.get('remote', 'null')) || { announcement: {}, features: {} }; } catch { return { announcement: {}, features: {} }; } })();

  // Funksiya yoqilganmi (sukut bo'yicha hammasi yoqilgan, texnik ishlar rejimi esa o'chiq)
  const feat = k => { const f = state.remote.features || {}; return k === 'maintenance' ? f.maintenance === true : f[k] !== false; };

  // Yangi "sb_publishable_" kalit faqat apikey sarlavhasida yuboriladi; eski JWT (eyJ...) kalit Bearer bilan ham
  const sbHeaders = () => SB_KEY.startsWith('eyJ') ? { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY } : { apikey: SB_KEY };

  async function loadRemote() {
    if (!sbOn) return;
    try {
      const r = await fetch(`${SB_URL}/rest/v1/settings?id=eq.1&select=announcement,features,updated_at`, { headers: sbHeaders(), cache: 'no-store' });
      if (!r.ok) return;
      const row = (await r.json())[0];
      if (!row) return;
      const changed = JSON.stringify(row) !== JSON.stringify(state.remote);
      state.remote = row;
      store.set('remote', JSON.stringify(row));
      if (changed) { renderAnnouncement(); if (state.view !== 'admin') route(); }
    } catch { /* oflayn — eski sozlamalar bilan ishlaymiz */ }
  }

  function deviceId() {
    let d = store.get('device');
    if (!d) { d = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/-/g, '').slice(0, 32); store.set('device', d); }
    return d;
  }
  function platform() {
    if (inTg) return 'telegram';
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || sessionStorage.getItem('tl_src') === 'exe') return 'exe';
    return 'web';
  }
  function track(kind) {
    if (!sbOn) return;
    fetch(`${SB_URL}/rest/v1/events`, {
      method: 'POST', keepalive: true,
      headers: { ...sbHeaders(), 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ device: deviceId(), kind, lang: state.lang, platform: platform() })
    }).catch(() => {});
  }

  // E'lon banneri
  function annText(a) {
    const tx = a.text || {};
    return tx[state.lang] || tx.uz || Object.values(tx).find(Boolean) || '';
  }
  function renderAnnouncement() {
    const el = $('#announce');
    const a = state.remote.announcement || {};
    const text = annText(a);
    if (!a.active || !text || store.get('annClosed') === String(a.id)) { el.innerHTML = ''; el.hidden = true; return; }
    const link = /^https:\/\//.test(a.link || '') ? a.link : '';
    const ic = { success: I.check, warning: I.alert, info: I.sparkles }[a.type] || I.sparkles;
    el.hidden = false;
    el.innerHTML = `<div class="ann ann-${esc(a.type || 'info')}">
      <span class="ann-ic">${ic}</span><span class="ann-t">${esc(text)}</span>
      ${link ? `<a class="ann-link" href="${esc(link)}" target="_blank" rel="noopener" data-ext>${esc(t('annMore'))}</a>` : ''}
      <button class="ann-x" type="button" data-annclose aria-label="close">${I.x}</button></div>`;
  }

  function renderMaintenance() {
    state.view = 'maintenance';
    const u = tgUser();
    app.innerHTML = `<section class="maint fade-in card">
      <div class="maint-ic">${I.key}</div>
      <h2>${esc(t('maintTitle'))}</h2><p>${esc(t('maintText'))}</p>
      <a class="btn cc-btn" href="https://t.me/${esc(u)}" target="_blank" rel="noopener" data-tg>${I.telegram}@${esc(u)}</a>
    </section>`;
  }

  /* ================= Marshrutlash (#/v/ID, #/s/so'rov, #/admin) ================= */
  function route() {
    const h = location.hash.slice(1);
    let m;
    if (h.startsWith('/admin')) {
      state.token++; state.view = 'admin';
      if (window.TLAdmin) window.TLAdmin.render(app); else app.innerHTML = '';
    }
    else if (feat('maintenance')) { state.token++; renderMaintenance(); }
    else if ((m = h.match(/^\/v\/([\w-]{11})/))) loadVideo(m[1]);
    else if ((m = h.match(/^\/s\/(.+)/))) runSearch(decodeURIComponent(m[1]));
    else { state.token++; renderHome(); }
    updateBack();
  }

  function go(hash) {
    if (location.hash === hash) route(); else location.hash = hash;
  }

  function rerender() {
    if (state.view === 'video' && state.video) { renderVideo(); loadCategory(state.token); }
    else if (state.view === 'results') renderResults();
    else if (state.view === 'home') renderHome();
    else route();
    renderAnnouncement();
  }

  function updateBack() {
    if (!inTg || !tg.BackButton) return;
    const home = !location.hash || location.hash === '#/' || location.hash === '#';
    home ? tg.BackButton.hide() : tg.BackButton.show();
  }

  /* ================= Yordamchilar ================= */
  function toast(msg, type = 'ok') {
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.innerHTML = (type === 'err' ? I.alert : I.check) + `<span>${esc(msg)}</span>`;
    $('#toasts').appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3200);
  }

  function handleErr(e) {
    if (!(e instanceof AppError)) { console.error(e); toast(t('apiErr'), 'err'); return; }
    if (e.key === 'noKey') { toast(t('noKey'), 'err'); return; }
    toast(t(e.key) + (e.key === 'apiErr' && e.detail ? ': ' + e.detail.replace(/<[^>]+>/g, '') : ''), 'err');
  }

  function openLink(url) {
    if (inTg && tg.openLink) tg.openLink(url);
    else window.open(url, '_blank', 'noopener');
  }

  async function downloadImg(url, name) {
    if (inTg && typeof tg.downloadFile === 'function') {
      try { tg.downloadFile({ url, file_name: name }); return; } catch { /* fallback */ }
    }
    try {
      const r = await fetch(url);
      if (!r.ok) throw 0;
      const blob = await r.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    } catch { openLink(url); }
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    toast(t('copied'));
  }

  /* ================= API kaliti oynasi ================= */
  function openKeyModal(clear) {
    $('#keyInput').value = clear === true ? '' : state.apiKey;
    $('#keyModal').classList.add('open');
    setTimeout(() => $('#keyInput').focus(), 150);
  }
  const closeKeyModal = () => $('#keyModal').classList.remove('open');

  function saveKey() {
    const k = $('#keyInput').value.trim();
    if (!k) return;
    state.apiKey = k;
    store.set('apiKey', k);
    closeKeyModal();
    renderQuota(); // yangi kalit — yangi hisob; eski kalit — o'z hisobi davom etadi
    toast(t('keySaved'));
    if (location.hash && location.hash !== '#/') route();
  }

  const updateClear = () => $('#searchClear').classList.toggle('show', !!$('#searchInput').value);

  /* ================= Hodisalar ================= */
  function bind() {
    $('#searchIcon').innerHTML = I.search;
    $('#searchClear').innerHTML = I.x;
    $('#keyBtn').innerHTML = I.key;
    $('#keyModalIc').innerHTML = I.key;
    $('.s-btn').insertAdjacentHTML('afterbegin', `<i class="sb-ic">${I.search}</i>`);

    $('#searchForm').addEventListener('submit', e => {
      e.preventDefault();
      const q = $('#searchInput').value.trim();
      if (!q) return;
      $('#searchInput').blur();
      const id = extractVideoId(q);
      go(id ? '#/v/' + id : '#/s/' + encodeURIComponent(q));
    });
    $('#searchInput').addEventListener('input', updateClear);
    $('#searchInput').addEventListener('paste', () => {
      setTimeout(() => { if (extractVideoId($('#searchInput').value)) $('#searchForm').requestSubmit(); }, 0);
    });
    $('#searchClear').addEventListener('click', () => { $('#searchInput').value = ''; updateClear(); $('#searchInput').focus(); });

    $('#themeBtn').addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'));
    $('#keyBtn').addEventListener('click', openKeyModal);
    $('#keySave').addEventListener('click', saveKey);
    $('#keyCancel').addEventListener('click', closeKeyModal);
    $('#keyInput').addEventListener('keydown', e => { if (e.key === 'Enter') saveKey(); });
    $('#keyModal').addEventListener('click', e => { if (e.target.id === 'keyModal') closeKeyModal(); });

    $('#quotaBtn').addEventListener('click', openQuotaModal);
    $('#quotaModal').addEventListener('click', e => {
      if (e.target.id === 'quotaModal' || e.target.closest('[data-qclose]')) closeQuotaModal();
      if (e.target.closest('[data-newkey]')) { closeQuotaModal(); openKeyModal(true); }
    });
    // Boshqa oynada sarflangan limit ham shu yerda ko'rinsin; kun almashsa yangilansin
    window.addEventListener('storage', e => { if (e.key === 'tl_quota') renderQuota(); });
    setInterval(renderQuota, 60000);

    $('#langBtn').addEventListener('click', e => { e.stopPropagation(); $('#lang').classList.toggle('open'); });
    $('#langMenu').addEventListener('click', e => {
      const b = e.target.closest('[data-lang]');
      if (!b) return;
      $('#lang').classList.remove('open');
      setLang(b.dataset.lang);
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('#lang')) $('#lang').classList.remove('open');

      if (e.target.closest('[data-annclose]')) {
        store.set('annClosed', String((state.remote.announcement || {}).id));
        renderAnnouncement(); return;
      }
      // Yashirin kirish: logotipni 2 soniya ichida 5 marta bosish → admin panel
      if (e.target.closest('.brand .logo')) {
        const now = Date.now();
        state.logoTaps = (state.logoTaps || []).filter(x => now - x < 2000).concat(now);
        if (state.logoTaps.length >= 5) { e.preventDefault(); state.logoTaps = []; location.hash = '#/admin'; return; }
      }

      if (e.target.closest('#contactBtn')) { $('#contact').classList.toggle('open'); return; }
      if (e.target.closest('[data-cclose]') || !e.target.closest('#contact')) $('#contact').classList.remove('open');
      const tgl = e.target.closest('a[data-tg]');
      if (tgl && inTg) { e.preventDefault(); tg.openTelegramLink ? tg.openTelegramLink(tgl.href) : openLink(tgl.href); return; }

      const ext = e.target.closest('a[data-ext]');
      if (ext && inTg) { e.preventDefault(); openLink(ext.href); return; }

      const at = e.target.closest('[data-antab]');
      if (at) { state.anTab = at.dataset.antab; store.set('anTab', state.anTab); renderAnalytics(); return; }
      const am = e.target.closest('[data-anmetric]');
      if (am) { state.anMetric = am.dataset.anmetric; store.set('anMetric', state.anMetric); renderAnalytics(); return; }

      const dl = e.target.closest('[data-dl]');
      if (dl) { downloadImg(dl.dataset.dl, dl.dataset.name); return; }

      const cp = e.target.closest('[data-copy]');
      if (cp) { copyText(cp.dataset.copy); return; }

      const ts = e.target.closest('[data-t]');
      if (ts && state.video) {
        $('#playerSlot').innerHTML = playerIframe(state.video.id, +ts.dataset.t);
        $('#playerSlot').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      if (e.target.id === 'descToggle' || e.target.id === 'chDescToggle') {
        const d = $(e.target.id === 'descToggle' ? '#descText' : '#chDescText');
        const open = d.classList.toggle('open');
        e.target.textContent = t(open ? 'showLess' : 'showMore');
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeKeyModal(); closeQuotaModal(); $('#lang').classList.remove('open'); $('#contact').classList.remove('open'); }
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) { e.preventDefault(); location.hash = '#/admin'; return; }
      if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); $('#searchInput').focus(); }
    });

    window.addEventListener('hashchange', route);
  }

  /* ================= Ishga tushirish ================= */
  function init() {
    if (inTg) {
      tg.ready();
      tg.expand();
      if (tg.BackButton) tg.BackButton.onClick(() => (history.length > 1 ? history.back() : (location.hash = '#/')));
    }
    if (new URLSearchParams(location.search).get('src') === 'exe') sessionStorage.setItem('tl_src', 'exe');
    bind();
    setTheme(state.theme);
    applyStatic();
    renderAnnouncement();
    route();
    if (!state.apiKey && !feat('maintenance') && !/^#\/admin/.test(location.hash)) setTimeout(openKeyModal, 400);
    loadRemote();
    setInterval(loadRemote, 5 * 60000); // 5 daqiqada bir yangi e'lon/sozlamalarni tekshirish
    track('open');

    // Exe rejimi: server oyna ochiq ekanini shu "puls" orqali biladi, oyna yopilsa o'zi to'xtaydi
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      const ping = () => fetch('/__ping', { cache: 'no-store' }).catch(() => {});
      ping(); setInterval(ping, 10000);
    }

    if ('serviceWorker' in navigator && !inTg && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  // Admin panel (admin.js) uchun ichki yordamchilar
  window.TL = {
    state, store, t, I, esc, toast, chartHtml, bindChartHover, fmtNum, fmtCompact, fmtDay, fmtDateTime, flagUrl,
    countryName, langName, LANGS, SB_URL, SB_KEY, sbOn, loadRemote, feat, renderAnnouncement, annText, route
  };

  init();
})();
