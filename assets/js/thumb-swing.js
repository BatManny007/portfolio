/* Thumbnail swing
   The screens in each card thumbnail stay still; the things inside them (coins, the
   donut, the goat, ships, buttons, tap dots) pop in on springs when the card scrolls
   into view, overshoot and settle. Hovering a card gives them all another nudge.

   Nothing in the markup changes. The original <img> stays underneath, so crawlers,
   visitors without JS and visitors who prefer reduced motion see the plain picture.
   Each moving element is a crop of that same picture, sitting on a small patch in the
   surrounding colour that hides the original.

   To add a thumbnail: add its file name to THUMBS. Numbers are pixels in the 1400×1050
   image: [kind, x, y, width, height, corner radius, patch colour, options]. If you
   re-export a picture with things in new places, update its numbers here too. */
(() => {
  const W = 1400;

  const THUMBS = {
    'razor-multichain-home-card.jpg': [
      ['pop', 149, 286, 30, 30, 15, '#131313'],
      ['pop', 179, 448, 22, 22, 0, '#1c1c1c'],
      ['pop', 284, 448, 22, 22, 0, '#1c1c1c'],
      ['pop', 389, 448, 22, 22, 0, '#1c1c1b'],
      ['pop', 156, 609, 37, 38, 0, '#1b1c1c'],
      ['pop', 156, 665, 37, 38, 0, '#1c1c1c'],
      ['pop', 156, 720, 37, 38, 0, '#1b1c1b'],
      ['pop', 156, 776, 37, 38, 0, '#1c1c1c'],
      ['pop', 156, 831, 37, 38, 0, '#1c1c1c'],
      ['ring', 633, 244, 134, 134, 67, '#171717'],
      ['pop', 571.5, 419.5, 31, 31, 15.5, '#161717'],
      ['pop', 571.5, 466.5, 31, 31, 15.5, '#171717'],
      ['pop', 571.5, 513.5, 31, 31, 15.5, '#161716'],
      ['pop', 571.5, 560.5, 31, 31, 15.5, '#171715'],
      ['pop', 571.5, 607.5, 31, 31, 15.5, '#171717'],
      ['pop', 571.5, 655.5, 31, 31, 15.5, '#171717'],
      ['pop', 571.5, 702.5, 31, 31, 15.5, '#171717'],
      ['pop', 820, 424, 22, 22, 6, '#171716'],
      ['pop', 820, 471, 22, 22, 6, '#171715'],
      ['pop', 820, 518, 22, 22, 6, '#161616'],
      ['btn', 549, 751, 146, 42, 11, '#171717'],
      ['btn', 704, 751, 147, 42, 11, '#171717'],
      ['pop', 958, 223, 30, 30, 15, '#121211'],
      ['pop', 988, 382, 22, 22, 0, '#1c1c19'],
      ['pop', 1093, 382, 22, 22, 0, '#1c1c1c'],
      ['pop', 1198, 382, 22, 22, 0, '#1c1c1c'],
      ['pop', 965, 544, 37, 38, 0, '#1b1c1c'],
      ['pop', 965, 599, 37, 38, 0, '#1b1c1b'],
      ['pop', 965, 654, 37, 38, 0, '#1c1c1c'],
      ['pop', 965, 710, 37, 38, 0, '#1b1c1c'],
    ],
    'euphoria-tap-traders-card.jpg': [
      ['pop', 153.5, 374.5, 23, 23, 11.5, '#1a0810'],
      ['pop', 260, 447, 62, 60, 10, '#381d24', { r: -14 }],
      ['pop', 260, 503, 62, 60, 10, '#381c24', { r: -14 }],
      ['pop', 260, 616, 62, 60, 10, '#381d24', { r: -14 }],
      ['pop', 260, 672, 62, 60, 10, '#371d23', { r: -14 }],
      ['pop', 214, 575, 16, 16, 8, '#311621'],
      ['goat', 565, 259, 275, 264, 0, 'none', { src: 'goat', clip: [612, 259, 840, 259, 840, 523, 565, 523, 565, 408, 621, 408, 621, 384, 603, 372, 603, 352, 612, 352] }],
      ['pop', 768, 168, 31, 41, 0, 'none', { src: 'goat', y: -60, r: -120 }],
      ['pop', 586, 173, 35, 37, 0, 'none', { src: 'goat', y: -60, r: -120 }],
      ['pop', 809, 207, 25, 17, 0, 'none', { src: 'goat', y: -60, r: -120 }],
      ['pop', 539, 322, 44, 33, 0, 'none', { src: 'goat', y: -60, r: -120 }],
      ['pop', 578, 326, 32, 46, 0, 'none', { src: 'goat', y: -60, r: -120 }],
      ['pop', 596, 372, 24, 36, 0, 'none', { src: 'goat', y: -60, r: -120 }],
      ['pop', 628, 578, 142, 44, 0, '#311621', { r: -8 }],
      ['btn', 547, 770, 303, 54, 22, '#221017'],
      ['pop', 1040, 213, 60, 60, 30, '#322127'],
      ['pop', 1002, 486, 30, 30, 15, '#1a0911'],
      ['pop', 1002, 544, 30, 30, 15, '#190911'],
      ['pop', 1002, 620, 30, 30, 15, '#1a0911'],
      ['btn', 988, 724, 286, 54, 22, '#1a0911'],
    ],
    'cosmic-gunner-thumb.jpg': [
      ['pop', 149.5, 263, 15, 15, 7.5, '#0a0e15'],
      ['pop', 166.5, 263, 15, 15, 7.5, '#0b0d15'],
      ['pop', 182.5, 263, 15, 15, 7.5, '#0a0d15'],
      ['ship', 275, 300, 48, 45, 0, '#080b14', { y: -50 }],
      ['ship', 138, 355, 48, 45, 0, '#080b14', { y: -50 }],
      ['ship', 220, 482, 48, 45, 0, '#070a11', { y: -50 }],
      ['ship', 320, 573, 48, 45, 0, '#080910', { y: -50 }],
      ['ship', 263, 847, 71, 70, 0, '#05070c', { y: 45 }],
      ['dot', 295, 815, 8, 18, 0, '#05070c', { y: 45 }],
      ['dot', 295, 778, 8, 18, 0, '#06080d', { y: 60 }],
      ['dot', 295, 741, 8, 18, 0, '#06080d', { y: 75 }],
      ['pop', 674, 108, 18, 19, 0, '#24272e'],
      ['ship', 654, 300, 92, 104, 0, '#6857f4', { y: 40 }],
      ['pop', 568, 331.5, 41, 41, 20.5, '#6857f4', { r: 0 }],
      ['pop', 790.5, 331.5, 41, 41, 20.5, '#6857f4', { r: 0 }],
      ['btn', 553, 538, 294, 52, 25, '#070912'],
      ['ship', 664, 691, 72, 69, 0, '#05070c', { y: 45 }],
      ['pop', 1076, 186, 18, 19, 0, '#24262b'],
      ['pop', 1015, 297, 171, 64, 0, '#05070c', { r: -6 }],
      ['ship', 1034, 420, 52, 54, 0, 'linear-gradient(#07070e 30%, #ff7b5e 30%)', { y: -30, clip: [1060, 420, 1074, 427, 1076, 442, 1086, 450, 1086, 466, 1079, 474, 1041, 474, 1034, 466, 1034, 450, 1044, 442, 1046, 427] }],
      ['gift', 1165, 515, 70, 78, 0, 'linear-gradient(#6957f5 11%, #07070e 11%, #07070e 21.5%, #43de9a 21.5%)', { clip: [1178, 515, 1224, 515, 1226, 535, 1235, 537, 1231, 562, 1225, 593, 1176, 593, 1171, 562, 1165, 539, 1176, 535] }],
      ['btn', 954, 633, 294, 52, 25, '#07070c'],
    ],
    'grey-thumb.jpg': [
      ['pop', 186, 500, 38, 38, 19, '#040306'],
      ['pop', 448.5, 500, 38, 38, 19, '#040406'],
      ['pop', 183.5, 747.5, 50, 50, 25, '#1d1c20'],
      ['pop', 183.5, 857, 50, 50, 25, '#1d1d20'],
      ['pop', 824, 211.5, 61, 61, 30.5, '#1d1c20'],
      ['pop', 824, 345.5, 61, 61, 30.5, '#1d1c20'],
      ['pop', 813, 666, 32, 32, 0, '#2a1f0c'],
      ['knob', 1195, 784.5, 37, 37, 18.5, '#2c2b30', { x: 29 }],
      ['btn', 789, 837, 474, 76, 37, '#0b0b0f'],
    ],
    'grey-card-details-thumb.jpg': [
      ['dot', 463, 102.5, 26, 26, 13, '#050507'],
      ['dot', 475.6, 125, 26, 26, 13, '#09090b'],
      ['dot', 426, 408, 26, 26, 13, '#151517'],
      ['dot', 442.6, 395, 26, 26, 13, '#151517'],
      ['dot', 321, 393, 26, 26, 13, '#151517'],
      ['dot', 195, 409, 26, 26, 13, '#1b3a7b'],
      ['dot', 231, 398, 26, 26, 13, '#07070a'],
      ['dot', 217, 420, 26, 26, 13, '#08070c'],
      ['dot', 391.3, 757.5, 26, 26, 13, '#0d1011'],
      ['dot', 299.6, 279, 26, 26, 13, '#1d1e27'],
      ['dot', 303.4, 295, 26, 26, 13, '#1a1c30'],
      ['dot', 256, 296, 26, 26, 13, '#1d1e2b'],
      ['dot', 238, 296, 26, 26, 13, '#231f23'],
      ['dot', 218, 307, 26, 26, 13, '#422429'],
      ['dot', 211, 326, 26, 26, 13, '#1e2948'],
      ['dot', 199, 314, 26, 26, 13, '#212334'],
      ['dot', 242, 318.6, 26, 26, 13, '#1a1f39'],
      ['dot', 367, 297, 26, 26, 13, '#1a1c37'],
      ['dot', 427, 282, 26, 26, 13, '#1a1c36'],
      ['dot', 407, 286.7, 26, 26, 13, '#202041'],
      ['dot', 886.5, 553.5, 53, 53, 26.5, '#1b1d25'],
      ['dot', 895, 586.5, 53, 53, 26.5, '#191a2c'],
      ['dot', 794.5, 589, 53, 53, 26.5, '#1a1d25'],
      ['dot', 756, 589, 53, 53, 26.5, '#1e1e20'],
      ['dot', 715.1, 612.5, 53, 53, 26.5, '#322129'],
      ['dot', 699.5, 652.5, 53, 53, 26.5, '#1f2746'],
      ['dot', 674, 626, 53, 53, 26.5, '#1d1f26'],
      ['dot', 765, 636.5, 53, 53, 26.5, '#181d2b'],
      ['dot', 1029.5, 590.5, 53, 53, 26.5, '#1a1a36'],
      ['dot', 1155, 560.5, 53, 53, 26.5, '#191a31'],
      ['dot', 1111.5, 569, 53, 53, 26.5, '#1c1c31'],
    ],
    'prospeo-company-name-thumb.jpg': [
      ['field', 132, 141, 1136, 62, 12, '#ffffff'],
      ['shake', 124, 248, 574, 79, 18, '#fffffd'],
      ['field', 710, 257, 558, 62, 12, '#ffffff'],
      ['field', 132, 373, 1136, 62, 12, '#ffffff'],
      ['btn', 138, 694, 561, 52, 12, '#f6f6f9', { x: 40 }],
      ['field', 132, 836, 558, 62, 12, '#ffffff'],
      ['field', 710, 836, 558, 62, 12, '#ffffff'],
    ],
  };

  // Extra artwork for the goat: a cutout, and the ray background without the goat
  const EXTRA = {
    'euphoria-tap-traders-card.jpg': {
      goat: { file: 'euphoria-card-goat.png', x: 530, y: 153, w: 340, h: 370 },
      under: { file: 'euphoria-card-rays.jpg', x: 530, y: 153, w: 340, h: 370 },
    },
  };

  /* How each kind moves.
     Entrance starts from: r = degrees, s = scale, x / y = pixels away.
     Hover push: hr = degrees per second, hs = scale per second.
     at = the point it swings from. */
  const KINDS = {
    pop:   { r: -45, s: 0.25, hr: 230, hs: 1.5 },
    dot:   { r: 0, s: 0.2, hr: 0, hs: 3 },
    btn:   { r: 0, s: 0.8, hr: 16, hs: 0.7 },
    field: { r: 0, s: 0.94, y: 26, hr: 0, hs: 0.35 },
    shake: { r: -4, s: 0.9, hr: 16, hs: 0.5 },
    ship:  { r: -28, s: 0.4, hr: 210, hs: 1 },
    gift:  { r: 32, s: 0.3, hr: 170, hs: 1.4, at: '50% 90%' },
    ring:  { r: -240, s: 1, hr: 520, hs: 0 },
    knob:  { r: 0, s: 1, hr: 0, hs: 0, hx: 170 },
    goat:  { r: 16, s: 0.35, hr: 110, hs: 0.7, at: '50% 100%', skew: true },
  };

  // Spring feel. Lower damping = more bounce; higher stiffness = quicker.
  const STIFFNESS = 170;
  const ENTER_DAMPING = 10;
  const HOVER_DAMPING = 7;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window) || !window.CSS?.supports?.('width', '1cqw')) return;

  const css = document.createElement('style');
  css.textContent = `
    .swing-host { position: relative; }
    .swing-host > img { transform: none !important; }
    .swing-stage { position: absolute; inset: 0; overflow: hidden; container-type: inline-size; pointer-events: none; }
    .swing-stage > div { position: absolute; background-repeat: no-repeat; }`;
  document.head.appendChild(css);

  const cq = (px) => `${(px / W * 100).toFixed(4)}cqw`;
  const make = (x, y, w, h, r) => {
    const el = document.createElement('div');
    Object.assign(el.style, { left: cq(x), top: cq(y), width: cq(w), height: cq(h), borderRadius: cq(r) });
    return el;
  };
  const load = (src) => new Promise((ok, fail) => {
    const i = new Image();
    i.onload = ok; i.onerror = fail; i.src = src;
  });

  function setup(img, name) {
    const host = img.parentElement;
    const card = img.closest('a') || host;
    const src = img.getAttribute('src');
    const folder = src.slice(0, src.lastIndexOf('/') + 1);
    const extra = EXTRA[name] || {};
    const stage = document.createElement('div');
    stage.className = 'swing-stage';
    stage.setAttribute('aria-hidden', 'true');

    const pieces = [];
    const patches = [];
    if (extra.under) {
      const u = extra.under;
      const el = make(u.x, u.y, u.w, u.h, 0);
      el.style.background = `url("${folder}${u.file}") 0 0 / 100% 100%`;
      patches.push(el);
    }
    THUMBS[name].forEach(([kind, x, y, w, h, r, patch, opt = {}]) => {
      const move = { x: 0, y: 0, at: '50% 50%', hx: 0, ...KINDS[kind], ...opt };
      const el = make(x, y, w, h, r);
      const from = opt.src ? extra[opt.src] : { x: 0, y: 0, w: W };
      el.style.backgroundImage = `url("${opt.src ? folder + from.file : src}")`;
      el.style.backgroundSize = `${cq(from.w)} auto`;
      el.style.backgroundPosition = `${cq(from.x - x)} ${cq(from.y - y)}`;
      el.style.transformOrigin = move.at;
      const cut = [el];
      if (patch !== 'none') {
        const p = make(x - 0.5, y - 0.5, w + 1, h + 1, r);
        p.style.background = patch;
        cut.push(p);
        patches.push(p);
      }
      cut.forEach((c) => {
        if (opt.clip) {
          const pts = [];
          for (let i = 0; i < opt.clip.length; i += 2) pts.push(`${cq(opt.clip[i] - x)} ${cq(opt.clip[i + 1] - y)}`);
          c.style.clipPath = `polygon(${pts.join(', ')})`;
        }
        // Only the donut's ring turns; the total in the middle stays readable
        if (kind === 'ring') c.style.webkitMask = c.style.mask = 'radial-gradient(closest-side, transparent 78%, #000 79%)';
      });
      el.style.opacity = 0;
      // Three springs per element, all resting at 0: turn, size, distance travelled
      pieces.push({ el, move, shown: 0, wait: 0, damping: ENTER_DAMPING, push: 0,
        turn: [move.r, 0], size: [move.s - 1, 0], trip: [1, 0] });
    });
    stage.append(...patches, ...pieces.map((p) => p.el));
    host.classList.add('swing-host');
    host.appendChild(stage);

    const draw = (p, resting) => {
      const st = p.el.style;
      st.opacity = Math.min(1, p.shown / 90);
      if (resting) { st.transform = st.willChange = ''; return; }
      const { move, turn, size, trip } = p;
      st.willChange = 'transform';
      st.transform = `translate(${cq(move.x * trip[0])}, ${cq(move.y * trip[0])}) `
        + `${move.skew ? 'skewX' : 'rotate'}(${turn[0].toFixed(3)}deg) scale(${Math.max(0, 1 + size[0]).toFixed(4)})`;
    };

    let raf = 0, last = 0, entered = false;
    function tick(now) {
      const dt = Math.min(48, Math.max(0, now - last));
      last = now;
      let moving = false;
      pieces.forEach((p) => {
        if (p.wait > 0) { p.wait -= dt; moving = true; return; }
        if (p.push) {
          p.turn[1] += p.push * p.move.hr;
          p.size[1] += p.move.hs;
          if (p.move.x) p.trip[1] += p.move.hx / p.move.x;
          p.damping = HOVER_DAMPING;
          p.push = 0;
        }
        p.shown += dt;
        let still = p.shown > 90;
        [p.turn, p.size, p.trip].forEach((s, k) => {
          for (let t = dt; t > 0; t -= 4) {
            const step = Math.min(4, t) / 1000;
            s[1] += (-STIFFNESS * s[0] - p.damping * s[1]) * step;
            s[0] += s[1] * step;
          }
          const tiny = k ? 0.0008 : 0.03;
          if (Math.abs(s[0]) < tiny && Math.abs(s[1]) < tiny * 12) s[0] = s[1] = 0;
          else still = false;
        });
        if (!still) moving = true;
        draw(p, still);
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    }
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    function enter() {
      entered = true;
      const gap = Math.min(70, 900 / pieces.length);
      pieces.forEach((p, i) => { p.wait = i * gap; });
      run();
    }

    // Hold the entrance until the pictures have loaded and the card is really on show
    // (on Home that means the loader is gone and the card has started fading in).
    let inView = false, loaded = false;
    const home = card.closest('#homepage');
    const onShow = () => loaded
      && (!home || (home.classList.contains('visible') && card.classList.contains('visible')));
    const tryEnter = () => {
      if (entered || !inView) return;
      if (onShow()) { io.disconnect(); enter(); } else setTimeout(tryEnter, 100);
    };
    const io = new IntersectionObserver((entries) => {
      const was = inView;
      inView = entries[entries.length - 1].isIntersecting;
      if (inView && !was) tryEnter();
    }, { threshold: 0.35 });
    io.observe(host);

    // If anything fails to load, drop the effect and leave the plain picture
    Promise.all([src, ...Object.values(extra).map((e) => folder + e.file)].map(load))
      .then(() => { loaded = true; })
      .catch(() => { io.disconnect(); stage.remove(); });

    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !entered) return;
      const r = card.getBoundingClientRect();
      const dir = e.clientX < r.left + r.width / 2 ? 1 : -1;
      const gap = Math.min(30, 320 / pieces.length);
      pieces.forEach((p, i) => {
        p.push = dir;
        p.wait = Math.max(p.wait, i * gap);
      });
      run();
    });
  }

  function init() {
    document.querySelectorAll('.card-thumbnail img, .post-card .thumb img').forEach((img) => {
      const name = (img.getAttribute('src') || '').split('/').pop();
      if (THUMBS[name]) setup(img, name);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
