/* ================================================================
   VN INTRO + KLIMAKS ANIMASI JUDUL SEBELUM MASUK WEB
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
  if (!introEl || !INTRO_LINES.length) return;

  // Buat 10 partikel salju halus di latar belakang intro
  if (snowEl) {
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

  // SVG Ikon Segitiga Terbalik + Garis Bawah persis seperti in-game MUSICA engine
  const WAIT_CURSOR_HTML = `<span class="vn-wait-cursor" aria-hidden="true"><svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="musicaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="65%" stop-color="#b8b8b8"/><stop offset="100%" stop-color="#6e6e6e"/></linearGradient></defs><polygon points="1,2 15,2 8,11" fill="url(#musicaGrad)" stroke="#222" stroke-width="0.6"/><rect x="1.5" y="13" width="13" height="2" fill="url(#musicaGrad)" stroke="#222" stroke-width="0.4"/></svg></span>`;

  const TYPE_MS = 28;
  let idx = -1;
  let typeTimer = null;
  let titleTimer = null;
  let typing = false;
  let inTitleReveal = false;
  let muted = false;
  let currentAudio = null;
  let bgmAudio = null;
  let audioCtx = null;

  function getSeenFlag() {
    try { return sessionStorage.getItem('efIntroSeen') === '1'; }
    catch (e) { return false; }
  }
  function setSeenFlag() {
    try { sessionStorage.setItem('efIntroSeen', '1'); }
    catch (e) {}
  }

  function playChimeNote(stepIndex, isChord) {
    if (muted) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;

      if (isChord) {
        // Akord lembut saat animasi judul ef — the first tale. muncul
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

  function stopAllAudio() {
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
    if (bgmAudio) { bgmAudio.pause(); }
  }

  function playLineVoice(src, stepIndex) {
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
    if (muted) return;
    if (src) {
      const a = new Audio(src);
      currentAudio = a;
      a.addEventListener('error', () => {
        if (currentAudio === a) playChimeNote(stepIndex, false);
      }, { once: true });
      a.play().catch(() => {
        if (currentAudio === a) playChimeNote(stepIndex, false);
      });
    } else {
      playChimeNote(stepIndex, false);
    }
  }

  function typeLine(i) {
    const line = INTRO_LINES[i];

    if (line.bg) {
      bgEl.style.backgroundImage = `url("${line.bg}")`;
      bgEl.classList.add('show');
    } else {
      bgEl.classList.remove('show');
    }

    playLineVoice(line.audio, i);

    const chars = line.text.split('');
    let ci = 0;
    textEl.textContent = '';
    typing = true;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      if (ci >= chars.length) { finishTyping(); return; }
      textEl.textContent += chars[ci];
      ci++;
    }, TYPE_MS);
  }

  function finishTyping() {
    clearInterval(typeTimer);
    const line = INTRO_LINES[idx];
    if (line) {
      textEl.innerHTML = line.text.replace(/\n/g, '<br>') + WAIT_CURSOR_HTML;
    }
    typing = false;
  }

  function showTitleCardBeforeEnter() {
    inTitleReveal = true;
    boxEl.classList.remove('show');
    if (stageEl) stageEl.classList.add('fade-out');
    if (titleCardEl) titleCardEl.classList.add('show');
    playChimeNote(0, true);
    clearTimeout(titleTimer);
    titleTimer = setTimeout(() => {
      finish();
    }, 3100);
  }

  function advance() {
    if (inTitleReveal) {
      finish();
      return;
    }
    if (typing) { finishTyping(); return; }
    idx++;
    if (idx >= INTRO_LINES.length) {
      showTitleCardBeforeEnter();
      return;
    }
    typeLine(idx);
  }

  function finish() {
    clearInterval(typeTimer);
    clearTimeout(titleTimer);
    typing = false;
    inTitleReveal = false;
    setSeenFlag();
    stopAllAudio();
    if (titleCardEl) titleCardEl.classList.remove('show');
    boxEl.classList.remove('show');
    introEl.classList.add('hide');
    document.body.style.overflow = '';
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
    startBgm();
    advance();
  }

  function resetToStartOverlay() {
    clearInterval(typeTimer);
    clearTimeout(titleTimer);
    stopAllAudio();
    idx = -1;
    typing = false;
    inTitleReveal = false;
    textEl.innerHTML = '';
    if (titleCardEl) titleCardEl.classList.remove('show');
    if (stageEl) stageEl.classList.remove('fade-out');
    introEl.classList.remove('hide');
    startEl.classList.remove('hide');
    boxEl.classList.remove('show');
    if (emblemEl) emblemEl.classList.remove('show');
    document.body.style.overflow = 'hidden';
  }

  if (getSeenFlag()) {
    introEl.classList.add('hide');
  } else {
    document.body.style.overflow = 'hidden';
  }

  startEl.addEventListener('click', (e) => { e.stopPropagation(); startIntro(); });
  introEl.addEventListener('click', () => {
    if (introEl.classList.contains('hide') || !startEl.classList.contains('hide')) return;
    advance();
  });
  skipBtn.addEventListener('click', (e) => { e.stopPropagation(); finish(); });
  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    muted = !muted;
    muteBtn.classList.toggle('is-muted', muted);
    muteBtn.textContent = muted ? '✕' : '♪';
    if (muted) stopAllAudio();
  });
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      resetToStartOverlay();
    });
  }
})();

/* ── DRAG-TO-SCROLL ─────────────────────────────────────────────── */
(function () {
  document.querySelectorAll('.film-rail, .cast-scroll').forEach(rail => {
    let isDown = false, startX = 0, startScroll = 0;
    rail.addEventListener('mousedown', e => {
      isDown = true;
      startX = e.pageX;
      startScroll = rail.scrollLeft;
    });
    window.addEventListener('mouseup', () => { isDown = false; });
    window.addEventListener('mouseleave', () => { isDown = false; });
    rail.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      rail.scrollLeft = startScroll - (e.pageX - startX);
    });
  });
})();

/* ── MOBILE NAV TOGGLE ──────────────────────────────────────────── */
(function () {
  const burger = document.getElementById('headerBurger');
  const nav = document.getElementById('headerNav');
  if (!burger || !nav) return;
  function closeNav() {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a, button').forEach(el => el.addEventListener('click', closeNav));
})();

// Perf dots
const perfs = document.getElementById('perfs');
for (let i = 0; i < 32; i++) {
  const d = document.createElement('div'); d.className = 'perf';
  perfs.appendChild(d);
}

// Gallery
const rail = document.getElementById('filmRail');
GALLERY_ITEMS.forEach((g, i) => {
  const fr = document.createElement('div');
  fr.className = `film-frame ${g.tone === 'cold' ? 'cold-scene' : ''}`;
  fr.innerHTML = g.imgUrl
    ? `<img src="${g.imgUrl}" alt="${g.label}">`
    : `<div class="film-frame-scene">
         <span class="film-scene-chapter">${g.chapter}</span>
         <div class="film-scene-center">
           <div class="film-scene-title">${g.title}</div>
           <div class="film-scene-sub">${g.sub}</div>
         </div>
         <div class="film-scene-meta">
           <span>${g.label}</span>
           <span>#${String(i + 1).padStart(2, '0')}</span>
         </div>
       </div>`;
  rail.appendChild(fr);
});

// Characters + Filter
const castScroll = document.getElementById('castScroll');
const filterBtns = document.querySelectorAll('#castFilters .cast-filter-btn');

function renderCast(filterValue) {
  castScroll.innerHTML = '';
  CHARACTERS.forEach((c, i) => {
    if (filterValue !== 'all' && c.tale !== filterValue) return;
    const card = document.createElement('div');
    card.className = `cast-card ${c.tale === 'first' ? 'first-tale' : 'latter-tale'}`;
    card.dataset.idx = i;
    card.innerHTML = `
      <div class="cast-img">
        ${c.imgUrl
          ? `<img src="${c.imgUrl}" alt="${c.name}">`
          : `<div class="cast-img-ph">
               <span class="cast-ph-kanji">${c.nameJP}</span>
               <span class="cast-ph-motif">${c.stats}</span>
             </div>`}
      </div>
      <div class="cast-info">
        <span class="cast-tale">${c.taleLabel}</span>
        <span class="cast-name">${c.name}</span>
        <span class="cast-name-jp">${c.nameJP}</span>
        <div class="cast-role">${c.role}</div>
      </div>`;
    card.addEventListener('click', () => openModal(i));
    castScroll.appendChild(card);
  });
}

renderCast('first');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCast(btn.dataset.filter || 'all');
  });
});

// Modal
const modalBg   = document.getElementById('charModal');
const mImgEl    = document.getElementById('mImg');
const mTaleEl   = document.getElementById('mTale');
const mNameEl   = document.getElementById('mName');
const mNameJPEl = document.getElementById('mNameJP');
const mStatsEl  = document.getElementById('mStats');
const mDescEl   = document.getElementById('mDesc');
const mQuoteEl  = document.getElementById('mQuote');

function openModal(i) {
  const c = CHARACTERS[i];
  const isFT = c.tale === 'first';

  mImgEl.innerHTML = c.imgUrl
    ? `<img src="${c.imgUrl}" alt="${c.name}">`
    : `<div class="modal-img-ph">
         <div class="modal-img-ph-kanji">${c.nameJP}</div>
         <div class="modal-img-ph-sub">${c.birth}</div>
       </div>`;

  mTaleEl.textContent = c.taleLabel;
  mTaleEl.className = `modal-tale ${isFT ? 'ft' : 'lt'}`;
  mNameEl.textContent = c.name;
  mNameJPEl.textContent = c.nameJP;
  mDescEl.textContent = c.desc;
  mQuoteEl.textContent = c.quote;

  mStatsEl.innerHTML = [
    ['Pengisi Suara (CV)', c.cv],
    ['Tanggal Lahir',      c.birth],
    ['Tinggi / Berat',     c.stats],
    ['Motif Karakter',     c.motif],
  ].map(([l, v]) => `
    <div>
      <div class="modal-stat-label">${l}</div>
      <div class="modal-stat-val">${v}</div>
    </div>`).join('');

  modalBg.classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
modalBg.addEventListener('click', e => { if (e.target === modalBg) closeModal(); });
function closeModal() { modalBg.classList.remove('open'); document.body.style.overflow = ''; }

// Staff table
const tbody = document.getElementById('staffBody');
STAFF.forEach((s, i) => {
  const init = s.name.replace(/[\[\]]/g, '').trim().split(' ').map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${String(i + 1).padStart(2, '0')}</td>
    <td>
      <div class="staff-name-cell">
        <div class="staff-avatar">
          ${s.avatarUrl
            ? `<img src="${s.avatarUrl}" alt="${s.name}">`
            : `<div class="staff-avatar-init">${init}</div>`}
        </div>
        <span class="staff-name-text">${s.name}</span>
      </div>
    </td>
    <td><span class="staff-role-text">${s.role}</span></td>
    <td><span class="staff-note-text">${s.note}</span></td>`;
  tbody.appendChild(tr);
});

// Progress bars
const progBars = document.getElementById('progBars');
PROGRESS.forEach(p => {
  const div = document.createElement('div'); div.className = 'prog-item'; div.dataset.pct = p.pct;
  div.innerHTML = `
    <div class="prog-head">
      <span class="prog-label">${p.label}</span>
      <span class="prog-pct">${p.pct}%</span>
    </div>
    <div class="prog-track">
      <div class="prog-fill${p.color === 'cold' ? ' cold' : ''}"></div>
    </div>
    ${p.sub ? `<div class="prog-sub">${p.sub}</div>` : ''}`;
  progBars.appendChild(div);
});

// Chapters
const chapList = document.getElementById('chapList');
const bClass = { done: 'b-done', wip: 'b-wip', queue: 'b-queue' };
const bText  = { done: 'Selesai', wip: 'Berjalan', queue: 'Antrian' };
const fmtNum = n => n.toLocaleString('id-ID');
CHAPTERS.forEach(ch => {
  const status = ch.done <= 0 ? 'queue' : ch.done >= ch.total ? 'done' : 'wip';
  const pct = Math.floor(100 * ch.done / ch.total);
  const row = document.createElement('div'); row.className = 'chap-row';
  row.innerHTML = `
    <span class="chap-n">${ch.n}</span>
    <div class="chap-info">
      <span class="chap-t">${ch.title}</span>
      <span class="chap-sub">${ch.sub}</span>
      <span class="chap-count">${fmtNum(ch.done)} / ${fmtNum(ch.total)} baris · ${pct}%</span>
    </div>
    <span class="chap-badge ${bClass[status]}">${bText[status]}</span>`;
  chapList.appendChild(row);
});

// Cara Main
const playGrid = document.getElementById('playGrid');
PLAY_PATHS.forEach(p => {
  const card = document.createElement('article');
  card.className = `play-card play-${p.id}`;
  card.innerHTML = `
    <div class="play-head">
      <span class="play-label">${p.label}</span>
      <span class="chap-badge b-wip">${p.status}</span>
    </div>
    <h3 class="play-title">${p.title}</h3>
    <p class="play-needs">${p.needs}</p>
    <ul class="play-points">${p.points.map(x => `<li>${x}</li>`).join('')}</ul>
    ${p.url
      ? `<a class="play-dl" href="${p.url}">Unduh</a>`
      : `<span class="play-dl is-disabled" aria-disabled="true">Unduhan menyusul</span>`}`;
  playGrid.appendChild(card);
});

/* ── INTERSECTION OBSERVER ──────────────────────────────────── */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      obs.unobserve(e.target);
    }
  });
}, { threshold: .1 });

document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => obs.observe(el));

// Progress animate on scroll
const progObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('ran');
      e.target.querySelector('.prog-fill').style.width = e.target.dataset.pct + '%';
      progObs.unobserve(e.target);
    }
  });
}, { threshold: .3 });

document.querySelectorAll('.prog-item').forEach(el => progObs.observe(el));
