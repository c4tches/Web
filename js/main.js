/* ============================================
   ZENO · Bloodmoon Anime
   ============================================ */
(() => {
  const $  = (s, c = document) => c.querySelector(s);

  /* -------- Custom cursor (desktop only) -------- */
  const cursorDot  = $('#cursorDot');
  const cursorRing = $('#cursorRing');
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (supportsHover && cursorDot && cursorRing) {
    let cx = 0, cy = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', (e) => {
      cx = e.clientX; cy = e.clientY;
      cursorDot.style.transform = `translate(${cx - 3}px, ${cy - 3}px)`;
    });
    const lerp = () => {
      rx += (cx - rx) * 0.18;
      ry += (cy - ry) * 0.18;
      cursorRing.style.transform = `translate(${rx - 15}px, ${ry - 15}px)`;
      requestAnimationFrame(lerp);
    };
    requestAnimationFrame(lerp);
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('a, button, input, .lk, .p-btn, .p-bar');
      if (t) cursorRing.classList.add('hover');
    });
    document.addEventListener('mouseout', (e) => {
      const t = e.target.closest('a, button, input, .lk, .p-btn, .p-bar');
      if (t) cursorRing.classList.remove('hover');
    });
  }

  /* -------- FX background: petals + bats -------- */
  const fxBg = $('#fxBg');
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const isTouch = window.matchMedia('(hover: none), (max-width: 520px)').matches;

  function makePetal() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.classList.add('petal');
    svg.setAttribute('viewBox', '0 0 24 24');
    const size = 10 + Math.random() * 14;
    svg.style.width = size + 'px';
    svg.style.height = size + 'px';
    svg.style.left = (Math.random() * 100) + 'vw';
    svg.style.top  = (-Math.random() * 80) + 'vh';
    svg.style.opacity = (0.35 + Math.random() * 0.45).toFixed(2);
    const fallDur = (8 + Math.random() * 10).toFixed(1);
    const swayDur = (2.5 + Math.random() * 2).toFixed(1);
    svg.style.animationDuration = `${fallDur}s, ${swayDur}s`;
    svg.style.animationDelay = `${(-Math.random() * 12).toFixed(1)}s, ${(-Math.random() * 4).toFixed(1)}s`;
    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#i-petal');
    svg.appendChild(use);
    return svg;
  }
  function makeBat() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.classList.add('bat');
    svg.setAttribute('viewBox', '0 0 24 24');
    const size = 14 + Math.random() * 22;
    svg.style.width = size + 'px';
    svg.style.height = size + 'px';
    svg.style.top = (5 + Math.random() * 80) + 'vh';
    svg.style.opacity = (0.3 + Math.random() * 0.45).toFixed(2);
    const driftDur = (14 + Math.random() * 12).toFixed(1);
    svg.style.animationDuration = `${(0.4 + Math.random() * 0.3).toFixed(2)}s, ${driftDur}s`;
    svg.style.animationDelay = `0s, ${(-Math.random() * 18).toFixed(1)}s`;
    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#i-skull');
    svg.appendChild(use);
    return svg;
  }
  if (fxBg) {
    const petalCount = isTouch ? 14 : 28;
    const batCount   = isTouch ? 4  : 8;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < petalCount; i++) frag.appendChild(makePetal());
    for (let i = 0; i < batCount; i++)   frag.appendChild(makeBat());
    fxBg.appendChild(frag);
  }

  /* -------- View counter (localStorage) -------- */
  const VKEY = 'zeno_views_v2';
  let views = parseInt(localStorage.getItem(VKEY), 10);
  if (!Number.isFinite(views) || views < 1337) views = 1337 + Math.floor(Math.random() * 30);
  views += 1;
  localStorage.setItem(VKEY, String(views));
  const vc = $('#viewCount');
  if (vc) vc.textContent = views.toLocaleString('en-US');

  /* -------- Splash → Enter -------- */
  const splash = $('#splash');
  const page   = $('#page');
  const player = $('#player');
  const audio  = $('#audio');

  function enter() {
    if (!splash || splash.classList.contains('fade')) return;
    splash.classList.add('fade');
    setTimeout(() => {
      splash.style.display = 'none';
      page.setAttribute('aria-hidden', 'false');
      page.classList.add('show');
      player.setAttribute('aria-hidden', 'false');
      player.classList.add('show');
      if (audio) {
        audio.load();
        audio.volume = (parseInt($('#volSlider').value, 10) || 55) / 100;
        const p = audio.play();
        if (p && p.catch) p.catch(() => { /* user can hit play */ });
      }
    }, 520);
  }
  if (splash) {
    splash.addEventListener('click', enter, { once: true });
    splash.addEventListener('touchend', enter, { once: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') enter();
    }, { once: true });
  }

  /* -------- Music player -------- */
  const playBtn   = $('#playBtn');
  const playIcon  = $('#playIcon');
  const volIcon   = $('#volIcon');
  const volSlider = $('#volSlider');
  const pBar      = $('.p-bar');
  const pFill     = $('#pFill');
  const pTime     = $('#pTime');

  function setIcon(svg, id) {
    if (!svg) return;
    const u = svg.querySelector('use');
    if (u) u.setAttribute('href', id);
  }
  function setPlayIcon(playing) { setIcon(playIcon, playing ? '#i-pause' : '#i-play'); }
  function setVolIcon(v) { setIcon(volIcon, v <= 0 ? '#i-vol-mute' : '#i-vol'); }

  function fmt(t) {
    if (!isFinite(t)) return '0:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  if (playBtn && audio) {
    playBtn.addEventListener('click', () => {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    });
  }
  if (audio) {
    audio.addEventListener('play',  () => setPlayIcon(true));
    audio.addEventListener('pause', () => setPlayIcon(false));
    audio.addEventListener('timeupdate', () => {
      if (!isFinite(audio.duration)) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      if (pFill) pFill.style.width = pct + '%';
      if (pTime) pTime.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
    });
  }
  if (pBar && audio) {
    pBar.addEventListener('click', (e) => {
      const rect = pBar.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      if (isFinite(audio.duration)) audio.currentTime = ratio * audio.duration;
    });
  }
  if (volSlider && audio) {
    volSlider.addEventListener('input', () => {
      const v = parseInt(volSlider.value, 10);
      audio.volume = v / 100;
      audio.muted = v <= 0;
      setVolIcon(v);
    });
    setVolIcon(parseInt(volSlider.value, 10));
  }

  /* -------- Subtle parallax tilt on card (desktop) -------- */
  if (supportsHover) {
    const card = document.querySelector('.card');
    if (card) {
      let raf = 0;
      document.addEventListener('mousemove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (e.clientX - cx) / rect.width;
          const dy = (e.clientY - cy) / rect.height;
          card.style.transform = `perspective(1100px) rotateX(${(-dy * 1.4).toFixed(2)}deg) rotateY(${(dx * 1.4).toFixed(2)}deg)`;
          raf = 0;
        });
      });
    }
  }

  /* -------- Right-click protection (light) -------- */
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('img, video')) e.preventDefault();
  });
})();
