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
      ['pop', 260, 447, 62, 60, 10, '#311621', { r: -14 }],
      ['pop', 260, 503, 62, 60, 10, '#311621', { r: -14 }],
      ['pop', 260, 616, 62, 60, 10, '#311621', { r: -14 }],
      ['pop', 260, 672, 62, 60, 10, '#311621', { r: -14 }],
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
      ['ship', 263, 847, 71, 70, 0, '#05070c', { y: 45, r: 0 }],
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

  // Extra artwork for the goat: a cutout, the ray background without the goat, and the
  // whole screen with no rays at all, which covers them until the goat has landed
  const EXTRA = {
    'euphoria-tap-traders-card.jpg': {
      goat: { file: 'euphoria-card-goat.png', x: 530, y: 153, w: 340, h: 370 },
      under: { file: 'euphoria-card-rays.jpg', x: 530, y: 153, w: 340, h: 370 },
      cover: { file: 'euphoria-card-dark.jpg', x: 525, y: 148, w: 349, h: 754, r: 30, color: '#1b0911' },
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
  const RAYS_DELAY = 420;  // ms after the goat starts rising before the rays glow in

  /* Cosmic Gunner's first screen is a paused game, so it plays for a few seconds and
     then pauses. The round starts and ends on the exact frame in the picture, which is
     why hovering can un-pause it without a jump. Positions are pixels in the picture,
     times are seconds. */
  const GAME = {
    'cosmic-gunner-thumb.jpg': {
      length: 4.8,
      fall: 95,           // enemy speed, pixels per second
      bullet: 620,        // bullet speed
      nose: 848,          // where bullets leave the ship
      field: [120, 291, 356, 640],
      enemies: [3, 4, 5, 6], ship: 7, bullets: [10, 9, 8],  // places in the THUMBS list
      hits: [[0, 0.58], [3, 1.4], [2, 2.3], [1, 3.3]],      // [which enemy, when]
      path: [[0, 0], [0.35, 0], [1.15, 45.5], [1.45, 45.5], [2.05, -54.5], [2.35, -54.5],
        [3.05, -136.5], [3.35, -136.5], [4.35, 0], [4.8, 0]], // ship: [when, how far sideways]
      kills: { box: [233, 261, 28, 19], x: 236, value: 48 },
      time: { box: [301, 261, 46, 19], x: 302.6, value: 72.4 },
      pause: [395, 261, 20],
    },
  };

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

  function makeGame(conf, stage, pieces) {
    const { length, fall, bullet, nose, hits } = conf;
    const foes = conf.enemies.map((i) => pieces[i].el);
    const rows = conf.enemies.map((i) => pieces[i].mid);
    const ship = pieces[conf.ship].el;
    const shots = conf.bullets.map((i) => pieces[i].el);
    const shotRows = conf.bullets.map((i) => pieces[i].mid);
    const [fx, fy, fw, fh] = conf.field;
    const field = make(fx, fy, fw, fh, 0);
    field.style.overflow = 'hidden';
    const intoField = (el, x, y) => {
      el.style.position = 'absolute';
      el.style.left = cq(x - fx); el.style.top = cq(y - fy);
      el.style.opacity = 0;
      field.appendChild(el);
      return el;
    };
    const at = (el, x, y, extra = '') => { el.style.transform = `translate(${cq(x)}, ${cq(y)})${extra}`; };

    // The next wave, which ends up where the picture shows the enemies
    const wave = foes.map((el, i) => intoField(el.cloneNode(), pieces[conf.enemies[i]].x, pieces[conf.enemies[i]].y));
    const extraShots = [0, 1, 2].map((k) => {
      const src = pieces[conf.bullets[k]];
      return { el: intoField(src.el.cloneNode(), src.x, src.y), row: src.mid };
    });
    const sparks = Array.from({ length: 8 }, (_, i) => {
      const el = make(0, 0, 7, 7, 7);
      el.style.background = i % 2 ? '#ffc24a' : '#ff6a4d';
      return intoField(el, fx, fy);
    });
    stage.insertBefore(field, pieces[0].el);

    const label = ({ box, x }) => {
      const el = make(...box, 0);
      Object.assign(el.style, { background: '#0a0d16', color: '#f7f7fb', whiteSpace: 'nowrap',
        font: `600 ${cq(17.4)}/${cq(box[3])} "Space Grotesk", Inter, sans-serif`, textIndent: cq(x - box[0]) });
      stage.appendChild(el);
      return el;
    };
    const kills = label(conf.kills), time = label(conf.time);
    const count = (k, t) => { kills.textContent = k; time.textContent = `${t.toFixed(1)}s`; };
    // Start a round behind, so the first pause lands on the numbers in the picture
    let baseKills = conf.kills.value - hits.length, baseTime = conf.time.value - length;
    count(baseKills, baseTime);

    const [px, py, pr] = conf.pause;
    const ring = make(px - pr, py - pr, pr * 2, pr * 2, pr);
    ring.style.background = 'rgba(255,255,255,.45)';
    ring.style.opacity = 0;
    stage.appendChild(ring);

    const ease = (t) => t * t * (3 - 2 * t);
    const shipAt = (t) => {
      let i = 1;
      while (i < conf.path.length - 1 && t > conf.path[i][0]) i++;
      const [t0, a] = conf.path[i - 1], [t1, b] = conf.path[i];
      return a + (b - a) * ease(Math.min(1, Math.max(0, (t - t0) / (t1 - t0))));
    };

    function frame(t) {
      at(ship, shipAt(t), 0); // straight sideways, no tilt, as in the game

      sparks.forEach((el) => { el.style.opacity = 0; });
      extraShots.forEach(({ el }) => { el.style.opacity = 0; });
      hits.forEach(([i, when], n) => {
        const mid = pieces[conf.enemies[i]].x + pieces[conf.enemies[i]].w / 2;
        const hitRow = rows[i] + fall * when;
        const after = t - when;
        // The enemy falls, then bursts
        at(foes[i], 0, fall * Math.min(t, when), after > 0 ? ` scale(${(1 + after * 3).toFixed(3)})` : '');
        foes[i].style.opacity = after > 0 ? Math.max(0, 1 - after / 0.16) : 1;
        if (after > 0 && after < 0.42) {
          const far = 46 * (1 - (1 - after / 0.42) ** 3);
          sparks.forEach((el, k) => {
            const a = (k / sparks.length) * Math.PI * 2 + n;
            at(el, mid - 3.5 - fx + Math.cos(a) * far, hitRow - 3.5 - fy + Math.sin(a) * far);
            el.style.opacity = 1 - after / 0.42;
          });
        }
        // Three shots in a line, the first landing exactly on time
        if (n && after < 0) {
          extraShots.forEach(({ el, row }, k) => {
            const y = hitRow + 15 - bullet * after + k * 37;
            if (y > nose) return;
            at(el, conf.path[0][1] + mid - (pieces[conf.bullets[k]].x + pieces[conf.bullets[k]].w / 2), y - row);
            el.style.opacity = 1;
          });
        }
      });
      wave.forEach((el, i) => { at(el, 0, -fall * (length - t)); el.style.opacity = 1; });

      // The three shots in the picture: first they fly off, and at the end they are fired again
      const toGo = bullet * (length - t);
      shots.forEach((el, k) => {
        const flying = t < hits[0][1];
        at(el, 0, flying ? -bullet * t : toGo);
        el.style.opacity = flying || shotRows[k] + toGo < nose ? 1 : 0;
      });
      count(baseKills + hits.filter(([, when]) => t >= when).length, baseTime + t);
    }

    function pause() {
      [...foes, ...shots, ship].forEach((el) => { el.style.transform = ''; el.style.opacity = 1; });
      [...wave, ...sparks, ...extraShots.map((e) => e.el)].forEach((el) => { el.style.opacity = 0; });
      baseKills += hits.length; baseTime += length;
      // Back on the picture's own numbers? Show the picture itself.
      const same = baseKills === conf.kills.value;
      kills.style.visibility = time.style.visibility = same ? 'hidden' : '';
      ring.animate([{ opacity: 1, transform: 'scale(.55)' }, { opacity: 0, transform: 'scale(1.35)' }],
        { duration: 450, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    }

    let raf = 0;
    return {
      play() {
        if (raf) return;
        let t = 0, last = performance.now();
        kills.style.visibility = time.style.visibility = '';
        const loop = (now) => {
          t += Math.min(48, Math.max(0, now - last)) / 1000;
          last = now;
          if (t >= length) { raf = 0; pause(); return; }
          frame(t);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      },
    };
  }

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
      pieces.push({ el, move, x, y, w, mid: y + h / 2, done: false, shown: 0, wait: 0, damping: ENTER_DAMPING, push: 0,
        turn: [move.r, 0], size: [move.s - 1, 0], trip: [1, 0] });
    });
    let cover = null;
    if (extra.cover) {
      const c = extra.cover;
      cover = make(c.x, c.y, c.w, c.h, c.r);
      cover.style.background = `${c.color} url("${folder}${c.file}") 0 0 / 100% 100%`;
      cover.style.transition = 'opacity .6s cubic-bezier(0.23, 1, 0.32, 1)';
      patches.push(cover);
    }
    stage.append(...patches, ...pieces.map((p) => p.el));
    const conf = GAME[name];
    const game = conf ? makeGame(conf, stage, pieces) : null;
    const actors = conf ? [...conf.enemies, conf.ship, ...conf.bullets].map((i) => pieces[i]) : [];
    let played = false;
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
        if (p.done && !p.push) return;
        if (p.push) {
          p.done = false;
          p.turn[1] += p.push * p.move.hr;
          p.size[1] += p.move.hs;
          if (p.move.x) p.trip[1] += p.move.hx / p.move.x;
          p.damping = HOVER_DAMPING;
          p.push = 0;
        }
        p.shown += dt;
        if (cover && p.move.skew && p.shown > RAYS_DELAY) { cover.style.opacity = 0; cover = null; }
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
        p.done = still;
        draw(p, still);
      });
      // Once the ship, enemies and bullets have landed, the round begins
      if (game && !played && actors.every((p) => p.done)) { played = true; game.play(); }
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
    if (game && document.fonts) {
      const font = document.createElement('link');
      font.rel = 'stylesheet';
      font.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600&text=0123456789.s&display=swap';
      document.head.appendChild(font);
    }
    Promise.all([src, ...Object.values(extra).map((e) => folder + e.file)].map(load))
      .then(() => { loaded = true; })
      .catch(() => { io.disconnect(); stage.remove(); });

    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !entered) return;
      const r = card.getBoundingClientRect();
      const dir = e.clientX < r.left + r.width / 2 ? 1 : -1;
      const gap = Math.min(30, 320 / pieces.length);
      if (played) game.play();
      pieces.forEach((p, i) => {
        if (actors.includes(p)) return;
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
