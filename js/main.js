/* ef — IDN · logika halaman. Data yang bisa diedit ada di js/data.js. */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================================================================
   INTRO: monolog prolog Yuuko, lalu kartu judul, lalu masuk ke halaman
================================================================ */
(function () {
  const introEl     = document.getElementById('vnIntro');
  const bgEl        = document.getElementById('vnIntroBg');
  const snowEl      = document.getElementById('vnSnowLayer');
  const stageEl     = document.getElementById('vnIntroStage');
  const emblemEl    = document.getElementById('vnIntroEmblem');
  const titleCardEl = document.getElementById('vnTitleCard');
  const startEl     = document.getElementById('vnIntroStart');
  const boxEl       = document.getElementById('vnIntroBox');
  const textEl      = document.getElementById('vnIntroText');
  const skipBtn     = document.getElementById('vnIntroSkip');
  const muteBtn     = document.getElementById('vnIntroMute');
  const replayBtn   = document.getElementById('replayIntroBtn');
  const mainEl      = document.getElementById('main');
  if (!introEl || !INTRO_LINES.length) return;

  // Salju halus (dilewati kalau pengguna meminta gerak minimal)
  if (snowEl && !REDUCED_MOTION) {
    const flakes = [
      { left: 12, size: 2.5, dur: 11, delay: 0 },
      { left: 24, size: 2,   dur: 14, delay: 2 },
      { left: 35, size: 3,   dur: 10, delay: 4 },
      { left: 48, size: 2,   dur: 13, delay: 1 },
      { left: 58, size: 2.5, dur: 12, delay: 3 },
      { left: 69, size: 3,   dur: 9,  delay: 5 },
      { left: 78, size: 2,   dur: 15, delay: 2.5 },
      { left: 88, size: 2.5, dur: 11, delay: 1.5 },
      { left: 18, size: 1.8, dur: 16, delay: 6 },
      { left: 63, size: 2.2, dur: 13, delay: 7 }
    ];
    flakes.forEach(f => {
      const sp = document.createElement('span');
      sp.className = 'vn-flake';
      sp.style.left = f.left + '%';
      sp.style.width = f.size + 'px';
      sp.style.height = f.size + 'px';
      sp.style.animationDuration = f.dur + 's';
      sp.style.animationDelay = f.delay + 's';
      snowEl.appendChild(sp);
    });
  }

  // Ikon tunggu seperti di MUSICA (segitiga terbalik + garis bawah)
  const WAIT_CURSOR_HTML = `<span class="vn-wait-cursor" aria-hidden="true"><svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><polygon points="1,2 15,2 8,11" fill="currentColor"/><rect x="1.5" y="13" width="13" height="2" fill="currentColor"/></svg></span>`;

  // Alur seperti prolog di game: teks + voice mulai bersamaan, tunggu klik, fade singkat, kalimat berikutnya.
  const TYPE_MS = 28;          // kecepatan ketik tanpa voice (ms per huruf); juga batas tercepat
  const LINE_FADE_MS = 220;    // teks lama memudar sebelum kalimat berikutnya (sama dengan CSS)
  const VOICE_WAIT_MS = 1200;  // batas menunggu voice yang belum selesai diunduh
  let idx = -1;
  let typeTimer = null;
  let titleTimer = null;
  let typing = false;
  let inTitleReveal = false;
  let muted = false;
  let voices = null;        // per baris: Promise<{ buffer, from, length } | null>
  let voiceNode = null;     // voice yang sedang berbunyi (Web Audio)
  let voiceEl = null;       // cadangan bila voice tidak bisa disiapkan (mis. dibuka lewat file://)
  let lineToken = 0;        // naik tiap ganti baris / voice dihentikan; proses baris lama diabaikan
  let fadeTimer = null;     // terisi selama pergantian kalimat
  let bgmAudio = null;
  let audioCtx = null;
  let returnFocusEl = null;

  function getSeenFlag() {
    try { return sessionStorage.getItem('efIntroSeen') === '1'; }
    catch (e) { return false; }
  }
  function setSeenFlag() {
    try { sessionStorage.setItem('efIntroSeen', '1'); }
    catch (e) {}
  }

  function isOpen() { return !introEl.classList.contains('hide'); }
  function isStarted() { return startEl.classList.contains('hide'); }

  function setPageInert(on) {
    if (!mainEl) return;
    [mainEl, document.querySelector('.site-header'), document.querySelector('.site-footer')].forEach(el => {
      if (!el) return;
      if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
  }

  function unlockAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return true;
  }

  function playChimeNote(stepIndex, isChord) {
    if (muted) return;
    try {
      if (!unlockAudioCtx()) return;
      const now = audioCtx.currentTime;

      if (isChord) {
        // Akord lembut saat kartu judul muncul
        [523.25, 659.25, 783.99, 987.77].forEach((freq, k) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + k * 0.12);
          gain.gain.setValueAtTime(0.001, now + k * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.04, now + k * 0.12 + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + k * 0.12 + 2.8);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + k * 0.12);
          osc.stop(now + k * 0.12 + 2.9);
        });
        return;
      }

      const notes = [659.25, 783.99, 587.33, 523.25, 493.88, 587.33, 659.25];
      const freq = notes[stepIndex % notes.length];
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 2.25);
    } catch (e) {}
  }

  function startBgm() {
    if (!INTRO_BGM_URL || muted) return;
    if (!bgmAudio) {
      bgmAudio = new Audio(INTRO_BGM_URL);
      bgmAudio.loop = true;
      bgmAudio.volume = 0.25;
    }
    bgmAudio.play().catch(() => {});
  }

  // Unduh + decode semua voice di awal, dan catat letak suaranya supaya hening
  // di awal/akhir berkas tidak ikut jadi jeda antar kalimat.
  async function loadVoice(src) {
    try {
      const res = await fetch(src);
      if (!res.ok) return null;
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const buffer = await new OAC(1, 1, 44100).decodeAudioData(await res.arrayBuffer());
      const d = buffer.getChannelData(0);
      let s = 0, e = d.length - 1;
      while (s < e && Math.abs(d[s]) < 0.01) s++;
      while (e > s && Math.abs(d[e]) < 0.01) e--;
      const from = Math.max(0, s / buffer.sampleRate - 0.04);
      const to = Math.min(buffer.duration, e / buffer.sampleRate + 0.08);
      return { buffer, from, length: to - from };
    } catch (err) { return null; }
  }
  function prepareVoices() {
    if (!voices) voices = INTRO_LINES.map(l => l.audio ? loadVoice(l.audio) : Promise.resolve(null));
  }

  function stopVoice() {
    lineToken++;
    if (voiceNode) { try { voiceNode.stop(); } catch (e) {} voiceNode = null; }
    if (voiceEl) { voiceEl.pause(); voiceEl = null; }
  }

  function stopAllAudio() {
    stopVoice();
    if (bgmAudio) { bgmAudio.pause(); }
  }

  function startTyping(ms) {
    if (!typing) return;
    const chars = Array.from(INTRO_LINES[idx].text);
    let ci = 0;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      if (ci >= chars.length) { finishTyping(); return; }
      textEl.textContent += chars[ci];
      ci++;
    }, ms);
  }

  // Teks dan voice mulai bersamaan, dan huruf terakhir muncul saat suaranya habis.
  async function playLineVoice(i) {
    const token = lineToken;
    const live = () => token === lineToken;
    const line = INTRO_LINES[i];
    prepareVoices();
    const v = await Promise.race([voices[i], new Promise(res => setTimeout(res, VOICE_WAIT_MS, null))]);
    if (!live()) return;

    if (v) {
      try {
        if (!unlockAudioCtx()) throw new Error('tanpa Web Audio');
        const node = audioCtx.createBufferSource();
        node.buffer = v.buffer;
        node.connect(audioCtx.destination);
        node.start(0, v.from, v.length);
        voiceNode = node;
        startTyping(Math.max(TYPE_MS, v.length * 1000 / (Array.from(line.text).length + 1)));
        return;
      } catch (err) {}
    }

    // Cadangan: putar biasa dengan kecepatan dasar
    const el = voiceEl = new Audio(line.audio);
    let failed = false;
    const fail = () => {
      if (failed || !live()) return;
      failed = true;
      playChimeNote(i, false);
    };
    el.addEventListener('error', fail);
    el.play().catch(fail);
    startTyping(TYPE_MS);
  }

  function typeLine(i) {
    const line = INTRO_LINES[i];

    if (line.bg) {
      bgEl.style.backgroundImage = `url("${line.bg}")`;
      bgEl.classList.add('show');
    } else {
      bgEl.classList.remove('show');
    }

    stopVoice();
    clearInterval(typeTimer);
    textEl.textContent = '';
    typing = true;
    if (REDUCED_MOTION) finishTyping();

    if (line.audio && !muted) { playLineVoice(i); return; }
    playChimeNote(i, false);
    startTyping(TYPE_MS);
  }

  function finishTyping() {
    clearInterval(typeTimer);
    const line = INTRO_LINES[idx];
    if (line) {
      textEl.textContent = line.text;
      textEl.insertAdjacentHTML('beforeend', WAIT_CURSOR_HTML);
    }
    typing = false;
  }

  function showTitleCardBeforeEnter() {
    stopVoice();
    inTitleReveal = true;
    boxEl.classList.remove('show');
    if (stageEl) stageEl.classList.add('fade-out');
    if (titleCardEl) titleCardEl.classList.add('show');
    playChimeNote(0, true);
    clearTimeout(titleTimer);
    titleTimer = setTimeout(finish, REDUCED_MOTION ? 1500 : 3100);
  }

  function advance() {
    if (inTitleReveal) { finish(); return; }
    if (fadeTimer) return; // sedang berganti kalimat
    if (typing) { finishTyping(); return; } // voice tetap jalan sampai klik berikutnya
    nextLine();
  }

  function clearFade() {
    clearTimeout(fadeTimer);
    fadeTimer = null;
    textEl.classList.remove('is-leaving');
  }

  function nextLine() {
    idx++;
    if (idx >= INTRO_LINES.length) {
      showTitleCardBeforeEnter();
      return;
    }
    if (idx === 0 || REDUCED_MOTION) { typeLine(idx); return; }
    stopVoice();
    textEl.classList.add('is-leaving');
    fadeTimer = setTimeout(() => {
      textEl.textContent = '';
      clearFade();
      typeLine(idx);
    }, LINE_FADE_MS);
  }

  function finish() {
    clearInterval(typeTimer);
    clearTimeout(titleTimer);
    clearFade();
    typing = false;
    inTitleReveal = false;
    setSeenFlag();
    stopAllAudio();
    if (titleCardEl) titleCardEl.classList.remove('show');
    boxEl.classList.remove('show');
    introEl.classList.add('hide');
    document.body.style.overflow = '';
    setPageInert(false);
    const target = returnFocusEl && document.contains(returnFocusEl) ? returnFocusEl : null;
    returnFocusEl = null;
    if (target) target.focus();
    // Di HP tombol ↺ Prolog ada di menu yang tertutup: kembalikan fokus ke tombol menu
    if (target && document.activeElement !== target) {
      const burger = document.getElementById('headerBurger');
      if (burger && burger.offsetParent !== null) burger.focus();
    }
    if (document.activeElement && introEl.contains(document.activeElement)) document.activeElement.blur();
  }

  function startIntro() {
    idx = -1;
    inTitleReveal = false;
    clearTimeout(titleTimer);
    if (titleCardEl) titleCardEl.classList.remove('show');
    if (stageEl) stageEl.classList.remove('fade-out');
    introEl.classList.remove('hide');
    startEl.classList.add('hide');
    boxEl.classList.add('show');
    if (emblemEl) emblemEl.classList.add('show');
    document.body.style.overflow = 'hidden';
    introEl.focus(); // bukan tombol Lewati, supaya Enter / Spasi memajukan teks
    if (!muted) { try { unlockAudioCtx(); } catch (e) {} }
    startBgm();
    advance();
  }

  function resetToStartOverlay() {
    prepareVoices();
    clearInterval(typeTimer);
    clearTimeout(titleTimer);
    clearFade();
    stopAllAudio();
    idx = -1;
    typing = false;
    inTitleReveal = false;
    textEl.textContent = '';
    if (titleCardEl) titleCardEl.classList.remove('show');
    if (stageEl) stageEl.classList.remove('fade-out');
    introEl.classList.remove('hide');
    startEl.classList.remove('hide');
    boxEl.classList.remove('show');
    if (emblemEl) emblemEl.classList.remove('show');
    document.body.style.overflow = 'hidden';
    setPageInert(true);
    startEl.focus();
  }

  if (getSeenFlag()) {
    introEl.classList.add('hide');
  } else {
    prepareVoices();
    document.body.style.overflow = 'hidden';
    setPageInert(true);
    startEl.focus();
  }

  startEl.addEventListener('click', (e) => { e.stopPropagation(); startIntro(); });
  introEl.addEventListener('click', () => {
    if (!isOpen() || !isStarted()) return;
    advance();
  });
  skipBtn.addEventListener('click', (e) => { e.stopPropagation(); finish(); });
  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    muted = !muted;
    muteBtn.classList.toggle('is-muted', muted);
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.textContent = muted ? '✕' : '♪';
    if (muted) {
      const waiting = typing && !textEl.textContent; // voice belum sempat mulai
      stopAllAudio();
      if (waiting) startTyping(TYPE_MS);
    }
  });

  // Keyboard: Enter / Spasi / panah kanan = lanjut, Esc = lewati
  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); finish(); return; }
    if (!isStarted()) return; // tombol mulai menangani Enter/Spasi sendiri
    const onButton = e.target === skipBtn || e.target === muteBtn;
    if ((e.key === 'Enter' || e.key === ' ') && onButton) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      advance();
    }
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      returnFocusEl = replayBtn;
      resetToStartOverlay();
    });
  }
})();

/* ── GESER DENGAN MOUSE (rail galeri & tokoh) ─────────────────── */
(function () {
  document.querySelectorAll('.rail').forEach(rail => {
    let isDown = false, moved = false, startX = 0, startScroll = 0;
    rail.addEventListener('mousedown', e => {
      isDown = true; moved = false;
      startX = e.pageX;
      startScroll = rail.scrollLeft;
    });
    window.addEventListener('mouseup', () => { isDown = false; });
    rail.addEventListener('mousemove', e => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      if (!moved) return;
      e.preventDefault();
      rail.scrollLeft = startScroll - dx;
    });
    // Jangan anggap seretan sebagai klik kartu
    rail.addEventListener('click', e => {
      if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
    }, true);
  });
})();

/* ── MENU HP ──────────────────────────────────────────────────── */
(function () {
  const burger = document.getElementById('headerBurger');
  const nav = document.getElementById('siteNav');
  const backdrop = document.getElementById('navBackdrop');
  if (!burger || !nav || !backdrop) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const items = [...nav.querySelectorAll('a, button')];
  const isOpen = () => nav.classList.contains('open');

  // Bagian aktif = bagian terakhir yang atasnya sudah lewat sepertiga layar
  function markActive() {
    const line = window.innerHeight / 3;
    let current = null;
    links.forEach(a => {
      const sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.getBoundingClientRect().top <= line) current = a;
    });
    links.forEach(a => {
      if (a === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  function setOpen(open) {
    if (open) markActive();
    nav.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open); // kunci scroll
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  burger.addEventListener('click', () => setOpen(!isOpen()));
  backdrop.addEventListener('click', () => { setOpen(false); burger.focus(); });
  items.forEach(el => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { setOpen(false); burger.focus(); return; }
    if (e.key !== 'Tab') return;
    // Fokus berputar di dalam menu: item pertama ... item terakhir, tombol tutup
    const ring = [...items, burger];
    const at = ring.indexOf(document.activeElement);
    e.preventDefault();
    const step = e.shiftKey ? -1 : 1;
    ring[at < 0 ? 0 : (at + step + ring.length) % ring.length].focus();
  });
  // Layar dilebarkan / HP diputar ke ukuran desktop: menu ditutup
  window.matchMedia('(max-width: 760px)').addEventListener('change', e => { if (!e.matches) setOpen(false); });
})();

/* ── GALERI ───────────────────────────────────────────────────── */
const rail = document.getElementById('filmRail');
GALLERY_ITEMS.forEach((g, i) => {
  const fr = document.createElement('article');
  fr.className = 'film-frame';
  fr.innerHTML = g.imgUrl
    ? `<img src="${g.imgUrl}" alt="" loading="lazy">
       <div class="film-caption">
         <span class="label film-caption-label">${g.chapter}</span>
         <h3 class="film-caption-title">${g.title}</h3>
         <p class="film-caption-sub" lang="ja">${g.sub}</p>
       </div>`
    : `<div class="film-frame-scene">
         <span class="label">${g.chapter}</span>
         <div class="film-scene-center">
           <h3 class="film-scene-title">${g.title}</h3>
           <p class="film-scene-sub" lang="ja">${g.sub}</p>
         </div>
         <div class="film-scene-meta">
           <span>${g.label}</span>
           <span>${String(i + 1).padStart(2, '0')} / ${String(GALLERY_ITEMS.length).padStart(2, '0')}</span>
         </div>
       </div>`;
  rail.appendChild(fr);
});

/* ── TOKOH + FILTER ───────────────────────────────────────────── */
const castScroll = document.getElementById('castScroll');
const filterBtns = document.querySelectorAll('#castFilters .chip');

function renderCast(filterValue) {
  castScroll.innerHTML = '';
  CHARACTERS.forEach((c, i) => {
    if (filterValue !== 'all' && c.tale !== filterValue) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `cast-card ${c.tale === 'first' ? 'first-tale' : 'latter-tale'}`;
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = `
      <span class="cast-img">
        ${c.imgUrl
          ? `<img src="${c.imgUrl}" alt="" loading="lazy">`
          : `<span class="cast-img-ph" lang="ja" aria-hidden="true">${c.nameJP}</span>`}
      </span>
      <span class="cast-info">
        <span class="label cast-tale">${c.taleLabel}</span>
        <span class="cast-name">${c.name}</span>
        <span class="cast-name-jp" lang="ja">${c.nameJP}</span>
        <span class="cast-role">${c.role}</span>
      </span>`;
    card.addEventListener('click', () => openModal(i, card));
    castScroll.appendChild(card);
  });
}

renderCast('first');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    renderCast(btn.dataset.filter || 'all');
  });
});

/* ── MODAL TOKOH ──────────────────────────────────────────────── */
const modalBg   = document.getElementById('charModal');
const modalBox  = modalBg.querySelector('.modal-box');
const mImgEl    = document.getElementById('mImg');
const mTaleEl   = document.getElementById('mTale');
const mNameEl   = document.getElementById('mName');
const mNameJPEl = document.getElementById('mNameJP');
const mStatsEl  = document.getElementById('mStats');
const mDescEl   = document.getElementById('mDesc');
const mQuoteEl  = document.getElementById('mQuote');
const modalCloseBtn = document.getElementById('modalClose');
let modalReturnFocus = null;

function openModal(i, trigger) {
  const c = CHARACTERS[i];
  const isFT = c.tale === 'first';

  mImgEl.innerHTML = (c.fullUrl || c.imgUrl)
    ? `<img src="${c.fullUrl || c.imgUrl}" alt="${c.name}">`
    : `<div class="modal-img-ph" lang="ja" aria-hidden="true">${c.nameJP}</div>`;

  mTaleEl.textContent = c.taleLabel;
  mTaleEl.className = `label modal-tale ${isFT ? 'ft' : 'lt'}`;
  mNameEl.textContent = c.name;
  mNameJPEl.textContent = c.nameJP;
  mDescEl.textContent = c.desc;
  mQuoteEl.textContent = c.quote;

  mStatsEl.innerHTML = [
    ['Pengisi Suara (CV)', c.cv],
    ['Tanggal Lahir',      c.birth],
    ['Tinggi / Berat',     c.stats],
    ['Motif Karakter',     c.motif],
  ].map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('');

  modalReturnFocus = trigger || null;
  modalBg.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function closeModal() {
  if (modalBg.hidden) return;
  modalBg.hidden = true;
  document.body.style.overflow = '';
  if (modalReturnFocus) modalReturnFocus.focus();
  modalReturnFocus = null;
}

modalCloseBtn.addEventListener('click', closeModal);
modalBg.addEventListener('click', e => { if (e.target === modalBg) closeModal(); });
document.addEventListener('keydown', e => {
  if (modalBg.hidden) return;
  if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
  if (e.key === 'Tab') {
    // Fokus tetap di dalam modal
    const f = [...modalBox.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ── TIM ──────────────────────────────────────────────────────── */
const staffGrid = document.getElementById('staffGrid');

function staffInitials(name) {
  return name.replace(/[\[\]]/g, '').trim().split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
}
/* Warna tetap per nama: hash sederhana memilih satu dari 6 nada redup yang serasi dengan palet malam. */
const STAFF_HUES = [35, 210, 345, 185, 265, 95];   // amber, biru salju, mawar, teal, ungu, hijau lumut
function staffHue(name) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return STAFF_HUES[h % STAFF_HUES.length];
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

STAFF.forEach(s => {
  const li = el('li', 'staff-card');

  const avatar = el('span', 'staff-avatar');
  avatar.setAttribute('aria-hidden', 'true');
  const showInitials = () => {
    avatar.textContent = staffInitials(s.name);
    avatar.style.setProperty('--avatar-hue', staffHue(s.name));
    avatar.classList.add('is-initials');
  };
  if (s.avatar) {
    const img = el('img');
    img.src = s.avatar; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    img.width = 72; img.height = 72;
    img.addEventListener('error', () => { img.remove(); showInitials(); }, { once: true });
    avatar.appendChild(img);
  } else {
    showInitials();
  }

  const head = el('div', 'staff-head');
  const who = el('div', 'staff-who');
  who.append(el('h3', 'staff-name', s.name), el('p', 'staff-role', s.role));
  if (s.status) {
    const done = /selesai/i.test(s.status);
    who.appendChild(el('span', `badge staff-status ${done ? 'b-done' : 'b-wip'}`, s.status));
  }
  head.append(avatar, who);
  li.appendChild(head);

  if (s.parts && s.parts.length) {
    const ul = el('ul', 'staff-parts');
    ul.setAttribute('aria-label', 'Bagian yang dikerjakan');
    s.parts.forEach(p => ul.appendChild(el('li', 'staff-part', p)));
    li.appendChild(ul);
  }
  if (s.bio) li.appendChild(el('p', 'staff-bio', s.bio));

  const links = (s.links || []).filter(l => l && /^https?:\/\//i.test(l.url || ''));
  if (links.length) {
    const ul = el('ul', 'staff-links');
    links.forEach(l => {
      const a = el('a', 'staff-link', l.label || l.url);
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', `${l.label || 'Tautan'} — ${s.name} (tab baru)`);
      const item = el('li'); item.appendChild(a); ul.appendChild(item);
    });
    li.appendChild(ul);
  }
  staffGrid.appendChild(li);
});

/* ── PROGRESS ─────────────────────────────────────────────────── */
const progBars = document.getElementById('progBars');
PROGRESS.forEach(p => {
  const hasPct = typeof p.pct === 'number';
  const div = document.createElement('div'); div.className = 'prog-item' + (hasPct ? '' : ' is-status');
  div.dataset.pct = hasPct ? p.pct : 0;
  const track = hasPct
    ? `<div class="prog-track" role="progressbar" aria-label="${p.label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p.pct}">
      <div class="prog-fill${p.color === 'cold' ? ' cold' : ''}"></div>
    </div>`
    : `<div class="prog-track is-indeterminate" aria-hidden="true"><div class="prog-fill${p.color === 'cold' ? ' cold' : ''}"></div></div>`;
  div.innerHTML = `
    <div class="prog-head">
      <span class="label prog-label">${p.label}</span>
      ${hasPct ? `<span class="prog-pct">${p.pct}%</span>` : `<span class="badge b-wip">${p.status || 'Berjalan'}</span>`}
    </div>
    ${track}
    ${p.sub ? `<p class="prog-sub">${p.sub}</p>` : ''}`;
  progBars.appendChild(div);
});

/* ── BAB ──────────────────────────────────────────────────────── */
const chapList = document.getElementById('chapList');
const bClass = { done: 'b-done', wip: 'b-wip', queue: 'b-queue' };
const bText  = { done: 'Selesai', wip: 'Berjalan', queue: 'Antrian' };
const fmtNum = n => n.toLocaleString('id-ID');
CHAPTERS.forEach(ch => {
  const status = ch.done <= 0 ? 'queue' : ch.done >= ch.total ? 'done' : 'wip';
  const row = document.createElement('div'); row.className = 'chap-row';
  row.innerHTML = `
    <span class="chap-n">${ch.n}</span>
    <div class="chap-info">
      <span class="chap-t">${ch.title}</span>
      <span class="chap-sub">${ch.sub}</span>
    </div>
    <span class="badge ${bClass[status]}">${bText[status]}</span>`;
  chapList.appendChild(row);
});

/* ── MUNCUL SAAT DIGULIR ──────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const progItems = document.querySelectorAll('.prog-item');
function fillBar(el) {
  el.classList.add('ran');
  if (!el.classList.contains('is-status')) el.querySelector('.prog-fill').style.width = el.dataset.pct + '%';
}

if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
  revealEls.forEach(el => el.classList.add('vis'));
  progItems.forEach(fillBar);
} else {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); }
    });
  }, { threshold: .1 });
  revealEls.forEach(el => obs.observe(el));

  const progObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { fillBar(e.target); progObs.unobserve(e.target); }
    });
  }, { threshold: .3 });
  progItems.forEach(el => progObs.observe(el));
}
