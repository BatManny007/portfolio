/**
 * lang-trip.js — changing language feels like a trip.
 * After a language is picked, the menu becomes a small night postcard of that place:
 * the Bat-Signal switches on, a bat flies past the landmark, then the card clears itself.
 * i18n.js calls window.langTrip.go(dropdown, lang); pages without this file are unaffected.
 */
(function () {
  const HOLD = 2600;               // how long a postcard stays up
  const PHOTO_WAIT = 800;          // then the flat drawing is used instead
  const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* ── Drawing helpers ── */
  const rect = (x, y, w, h, c, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${extra}/>`;
  const path = (d, c, extra = '') => `<path d="${d}" fill="${c}" ${extra}/>`;
  const line = (d, c, w = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // Grid of small windows
  const windows = (x, y, cols, rows, dx, dy, c, w = 2, h = 3) => {
    let s = '';
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      if ((r * 3 + i * 5) % 4 !== 1) s += rect(x + i * dx, y + r * dy, w, h, c);
    }
    return s;
  };

  /* ── Scenes. viewBox 280 x 190, ground line at y=146 ── */
  const SCENES = {
    en: {
      hello: 'Hello', place: 'London', sky: ['#071B3A', '#1F6E9C'], far: '#134A73', ground: '#04101F',
      art(c) {
        const m = '#0A2340', l = '#1B4B73', g = '#FFD36B';
        return path('M112 146V120H132V100L136 92L140 100V96H158V100L162 92L166 100V118H204V146Z', m)
          + [172, 180, 188, 196].map((x) => path(`M${x} 118L${x + 2} 109L${x + 4} 118Z`, m)).join('')
          + windows(116, 125, 11, 2, 8, 9, g)
          + windows(139, 103, 3, 2, 8, 8, g)
          + path('M232 146V124H280V146Z', m) + windows(237, 129, 6, 2, 8, 8, g)
          + rect(203, 68, 26, 78, m) + rect(203, 68, 6, 78, l)
          + line('M213 76V142M218 76V142M223 76V142', l)
          + rect(200, 42, 32, 27, m) + rect(200, 42, 7, 27, l)
          + rect(204, 34, 24, 8, m) + rect(207, 36, 3, 5, g) + rect(214.5, 36, 3, 5, g) + rect(222, 36, 3, 5, g)
          + path('M202 34L213 14L216 3L219 14L230 34Z', m) + path('M202 34L213 14L216 3L212 34Z', l)
          + `<circle cx="217" cy="55.5" r="9.5" fill="${g}"/>`
          + line('M217 55.5V49M217 55.5L221.5 58', m, 1.6);
      },
      ride: rect(0, -15, 30, 15, '#E5343D', 'rx="2"') + rect(2, -13, 26, 4, '#FFE7A8') + rect(2, -7, 20, 3.5, '#FFE7A8')
        + '<circle cx="7" cy="0" r="2.6" fill="#04101F"/><circle cx="23" cy="0" r="2.6" fill="#04101F"/>'
    },
    fr: {
      hello: 'Bonjour', place: 'Paris', sky: ['#1A1145', '#8A4FA8'], far: '#4B2C78', ground: '#0D0824',
      art() {
        const m = '#24164F', l = '#5A3A96', g = '#FFD36B';
        const house = (x, w, h) => path(`M${x} 146V${146 - h}L${x + 4} ${136 - h}H${x + w - 4}L${x + w} ${146 - h}V146Z`, m)
          + windows(x + 5, 151 - h, Math.floor((w - 6) / 7), Math.floor((h - 4) / 8), 7, 8, g);
        return house(112, 30, 24) + house(143, 26, 32) + house(246, 36, 28)
          + path('M176 146C194 122 206 84 209 36H215C218 84 230 122 248 146H231C228 131 221 124 212 124C203 124 196 131 193 146Z', m)
          + path('M176 146C194 122 206 84 209 36H211C209 84 200 122 184 146Z', l)
          + line('M197 113L227 124M227 113L197 124M203 90L221 109M221 90L203 109M206 66L218 86M218 66L206 86M208.500 46L216 64M215.500 46L208 64', l, 1.2)
          + rect(194, 110, 36, 4, l) + rect(202, 86, 20, 3.500, l) + rect(207, 35, 10, 3, l)
          + rect(211.200, 18, 1.600, 18, m)
          + `<circle cx="212" cy="18" r="2.4" fill="${g}"/>`
          + [[199, 112], [212, 112], [225, 112], [206, 87.500], [218, 87.500]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.300" fill="${g}"/>`).join('');
      },
      ride: path('M0 -6H40L35 2H5Z', '#F4F0FF') + rect(8, -12, 22, 6, '#C9B8F2', 'rx="1.5"') + windows(10, -10.500, 5, 1, 4, 1, '#FFB84D', 2.500, 3)
    },
    es: {
      hello: 'Hola', place: 'Barcelona', sky: ['#3A0F3D', '#E0605A'], far: '#8E3055', ground: '#1C0820',
      art() {
        const m = '#3B1238', l = '#8A3A5C', g = '#FFD36B';
        const spire = (x, top, w) => path(`M${x - w} 146V112C${x - w} 92 ${x - 3} ${top + 24} ${x - 1.500} ${top}H${x + 1.500}C${x + 3} ${top + 24} ${x + w} 92 ${x + w} 112V146Z`, m)
          + path(`M${x - w} 146V112C${x - w} 92 ${x - 3} ${top + 24} ${x - 1.500} ${top}H${x}C${x - 1} ${top + 24} ${x - w + 4} 92 ${x - w + 4} 112V146Z`, l)
          + [0, 1, 2, 3, 4].map((i) => rect(x - 0.500, top + 26 + i * 9, 2, 4.500, g)).join('')
          + `<circle cx="${x}" cy="${top}" r="2.4" fill="${g}"/>`;
        return path('M108 146V126H124V116H146V130H168V146Z', m) + windows(112, 131, 7, 1, 8, 8, g) + windows(127, 120, 3, 1, 7, 8, g)
          + path('M250 146V122H280V146Z', m) + windows(256, 127, 3, 2, 8, 8, g)
          + spire(211, 16, 11)
          + line('M211 5V14M207.500 8.500H214.500', g, 1.600)
          + spire(182, 48, 8) + spire(240, 48, 8) + spire(197, 36, 8) + spire(225, 36, 8)
          + path('M170 146V120L183 110L197 118L211 104L225 118L239 110L252 120V146Z', m)
          + [[184, 7], [211, 9], [238, 7]].map(([x, w]) => path(`M${x - w} 146V134Q${x} ${134 - w * 2} ${x + w} 134V146Z`, g)).join('');
      },
      ride: path('M0 -2V-7L6 -8L10 -13H21L26 -8L32 -7V-2Z', '#17131C') + rect(0, -5.500, 9, 3.500, '#FFC928') + rect(23, -5.500, 9, 3.500, '#FFC928')
        + path('M9 -8L11.500 -11.500H15V-8ZM17 -8V-11.500H20.500L23.500 -8Z', '#FFE7A8') + rect(13, -15.500, 5, 2.500, '#7CF29A', 'rx="1"')
        + '<circle cx="7" cy="-1" r="2.8" fill="#000"/><circle cx="25" cy="-1" r="2.8" fill="#000"/>'
    },
    de: {
      hello: 'Hallo', place: 'Berlin', sky: ['#062B2C', '#2E9C7C'], far: '#17614F', ground: '#03171A',
      art() {
        const m = '#0A3436', l = '#1F6A60', g = '#FFD36B';
        const horse = (x) => path(`M${x} 60V52L${x - 3} 49L${x - 1} 45L${x + 3} 47L${x + 4} 51H${x + 9}V60H${x + 7}V55H${x + 2}V60Z`, m);
        return path('M127.500 146L129 62H131L132.500 146Z', '#17614F') + '<circle cx="130" cy="64" r="6.500" fill="#17614F"/>'
          + line('M130 58V36', '#17614F', 1.400) + '<circle cx="130" cy="36" r="1.600" fill="#FF6B5E"/>'
          + windows(126, 63, 3, 1, 3.500, 1, g, 1.800, 1.800)
          + rect(158, 90, 108, 56, '#E0A03C')
          + [156, 174, 192, 222, 240, 258].map((x) => rect(x, 88, 9, 58, m) + rect(x, 88, 2.500, 58, l)).join('')
          + rect(150, 76, 124, 14, m) + rect(150, 76, 124, 3, l)
          + rect(176, 62, 72, 14, m) + rect(176, 62, 72, 2.500, l)
          + rect(184, 68, 56, 3, g, 'opacity="0.8"')
          + horse(192) + horse(202) + horse(212)
          + path('M222 60V54H234V60ZM227 54V42L230 39L233 42V54Z', m) + '<circle cx="230" cy="37.500" r="2.500" fill="#0A3436"/>'
          + line('M234 58V32M231 35H237', m, 1.600)
          + rect(150, 142, 124, 4, l);
      },
      ride: rect(0, -15, 46, 14, '#FFCB2E', 'rx="3"') + rect(3, -12, 40, 5, '#0A3436') + rect(22, -15, 1.500, 14, '#0A3436')
        + line('M14 -15L18 -20L22 -15', '#FFCB2E', 1.200)
        + '<circle cx="9" cy="-0.500" r="2" fill="#000"/><circle cx="37" cy="-0.500" r="2" fill="#000"/>'
    },
    ja: {
      hello: 'こんにちは', place: '富士山', sky: ['#14153F', '#D9577F'], far: '#63366E', ground: '#0E0A24',
      art() {
        const m = '#2B1E55', l = '#4B3480', r = '#E4404E', d = '#1A1138', g = '#FFD36B';
        const tier = (y, w) => rect(246 - w * 0.550, y, w * 1.100, 11, d) + rect(246 - 5, y + 3, 10, 6, g)
          + path(`M${246 - w - 5} ${y + 1}Q${246 - w * 0.700} ${y - 2} ${246 - w * 0.550} ${y - 7}H${246 + w * 0.550}Q${246 + w * 0.700} ${y - 2} ${246 + w + 5} ${y + 1}Z`, r);
        return path('M84 146C128 124 152 84 166 54Q178 48 192 54C206 84 236 124 280 142V146Z', m)
          + path('M84 146C128 124 152 84 166 54L172 52C160 88 136 126 112 146Z', l)
          + path('M166 54Q178 48 192 54C195 61 199 68 203 75L195 71L189 81L181 70L174 83L167 72L156 76C160 69 163 61 166 54Z', '#FFF3F6')
          + tier(136, 22) + tier(119, 19) + tier(102, 16) + tier(85, 13.500)
          + line('M246 78V60M243 66H249M243.500 70H248.500', r, 1.600);
      },
      ride: path('M0 -1V-11H44C54 -11 62 -5 64 -1Z', '#F6F8FF') + rect(0, -4, 60, 1.800, '#2F6BFF') + windows(4, -9, 9, 1, 5, 1, '#2B1E55', 3, 2.600)
        + path('M47 -9H50C53 -8.500 55 -7.500 56.500 -6.200H47Z', '#2B1E55')
    }
  };

  /* Same bat as the cursor and loader */
  const WING_R = 'M902.106 391.105C846.92 440.772 768.74 453.189 736.548 453.189H715.854V598.052C722.752 600.351 742.067 602.191 764.141 591.154C786.216 580.117 810.13 604.95 819.327 618.747C823.926 602.651 846.92 563.561 902.106 535.968C957.292 508.375 1003.28 547.465 1019.38 570.459C1030.87 542.866 1063.53 476.643 1102.16 432.494C1140.79 388.345 1210.23 386.506 1240.12 391.105C1224.02 372.709 1178.45 337.028 1136.65 315.224C1090.12 290.958 1019.38 273.834 977.987 273.834C975.687 292.23 957.292 341.437 902.106 391.105Z';
  const WING_L = 'M530.383 391.105C585.569 440.772 663.749 453.189 695.941 453.189H716.636V598.052C709.737 600.351 690.422 602.191 668.348 591.154C646.274 580.117 622.36 604.95 613.162 618.747C608.563 602.651 585.569 563.561 530.383 535.968C475.197 508.375 429.209 547.465 413.113 570.459C401.616 542.866 368.964 476.643 330.334 432.494C291.704 388.345 222.261 386.506 192.369 391.105C208.465 372.709 254.036 337.028 295.843 315.224C342.369 290.958 413.113 273.834 454.502 273.834C456.802 292.23 475.197 341.437 530.383 391.105Z';
  const BODY = 'M752.198 383.913C752.198 412.056 754.703 438.53 764.777 458.264V589.393C743.648 617.83 725.224 646.055 713.756 665.086C702.162 645.845 683.459 617.205 662.038 588.451L662.038 459.616C672.701 439.748 675.315 412.702 675.315 383.913C678.227 392.649 695.585 408.374 713.756 408.375C731.928 408.374 749.285 392.649 752.198 383.913Z';
  // Bat centred on 0,0 and `width` units wide
  const bat = (width, cls) => `<g transform="scale(${width / 1048}) translate(-716 -470)"><path class="${cls}-r" d="${WING_R}"/><path class="${cls}-l" d="${WING_L}"/><path d="${BODY}"/></g>`;

  const STARS = [[18, 22], [44, 12], [112, 20], [138, 40], [150, 12], [176, 26], [256, 20], [268, 52], [122, 66], [20, 84], [246, 44], [96, 10]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 0.8 : 1.300}" fill="#fff" opacity="${i % 2 ? 0.5 : 0.85}"/>`).join('');
  const FAR = 'M0 146V118H14V108H30V122H42V98H54V114H70V104H76V96H88V120H104V110H120V124H140V116H156V126H176V118H190V128H214V114H232V122H254V108H268V118H280V146Z';

  /* ── Realistic scenes: cut-out photos in layers. Languages without one use the drawing above ── */
  const IMG = new URL('../images/lang-trip/', document.currentScript.src).href;
  // Each layer is [file, x, width, height] and stands on the ground line at y=150.
  // back rises first and least, near rises last and most, which gives the depth.
  const PHOTOS = {
    en: {
      sky: 'en-sky', night: '#050D1C',
      back: [['en-palace', 114, 114, 49.7]],
      near: [['en-tower', 223, 24, 135.7]],
      ride: ['en-bus', 25, 14], road: true
    },
    fr: {
      sky: 'fr-sky', night: '#0A0720',
      back: [['fr-houses-left', 128, 29.5, 42.4], ['fr-houses-right', 214, 69, 59.5]],
      near: [['fr-tower', 160, 71, 132.3]],
      ride: ['fr-boat', 70, 10],
      sparks: [[196, 40], [192, 62], [199, 74], [188, 96], [203, 98], [181, 124], [211, 128], [195, 20]]
    },
    es: {
      sky: 'es-sky', night: '#14060F',
      back: [['es-houses-left', 134, 31, 50], ['es-houses-right', 246, 38, 58.7]],
      near: [['es-church', 162, 86, 132.6]],
      ride: ['es-taxi', 32, 11.3], road: true
    },
    de: {
      sky: 'de-sky', night: '#041211',
      back: [['de-tvtower', 124, 12.6, 122]],
      near: [['de-gate', 145, 126, 90.5]],
      ride: ['de-tram', 62, 12.4], road: true
    },
    ja: {
      sky: 'ja-sky', night: '#0A0820',
      back: [['ja-fuji', 66, 262, 86]],
      near: [['ja-pagoda', 216, 58, 88.7]],
      ride: ['ja-train', 104, 10], road: true, petals: true
    }
  };
  const filesOf = (p) => [p.sky, ...p.back.map((l) => l[0]), ...p.near.map((l) => l[0]), p.ride[0]];

  function photoArt(p, id) {
    const im = (f, x, y, w, h) => `<image href="${IMG}${f}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
    const stand = (layers) => layers.map(([f, x, w, h]) => im(f, x, 150.4 - h, w, h)).join('');
    const sparks = (p.sparks || []).map(([x, y], i) => `<circle class="lt-spark" cx="${x}" cy="${y}" r="0.9" style="animation-delay:${700 + (i * 370) % 1100}ms"/>`).join('');
    const petals = p.petals ? Array.from({ length: 14 }, (_, i) =>
      `<g transform="translate(${120 + (i * 47) % 165} ${(i * 31) % 90})"><ellipse class="lt-petal" rx="1.7" ry="1" style="animation-delay:${(i * 230) % 1500}ms"/></g>`).join('') : '';
    return {
      sky: im(p.sky, 0, -36, 280, 187),
      city: `<g class="lt-mid">${stand(p.back)}</g><g class="lt-landmark lt-near">${stand(p.near)}${sparks}</g>`,
      ground: `<g clip-path="url(#${id}w)"><g opacity="0.75" filter="url(#${id}f)"><g transform="translate(0 300) scale(1 -1)">${stand(p.back)}${stand(p.near)}</g></g></g>
        <rect y="150" width="280" height="40" fill="url(#${id}d)"/>${p.road ? `<rect y="149.6" width="280" height="4.4" fill="${p.night}" opacity="0.92"/>` : ''}`,
      ride: im(p.ride[0], 0, (p.road ? -5.4 : 0) - p.ride[2], p.ride[1], p.ride[2]),
      petals
    };
  }
  const loading = {};
  const ready = {};
  // Fetch photos only once someone reaches for the language menu
  function preload() {
    Object.keys(PHOTOS).forEach((lang) => {
      loading[lang] = loading[lang] || Promise.all(filesOf(PHOTOS[lang]).map((f) => new Promise((ok, fail) => {
        const i = new Image();
        i.onload = ok;
        i.onerror = fail;
        i.src = IMG + f + '.webp';
      }))).then(() => { ready[lang] = true; }, () => { loading[lang] = null; });
    });
  }
  ['pointerover', 'focusin', 'click'].forEach((type) => document.addEventListener(type, (e) => {
    if (e.target.closest?.('.lang-dropdown, #hamburger')) preload();
  }, { passive: true }));

  let uid = 0;
  const caption = (lang) => `<p class="lt-caption" lang="${lang}"><span>${SCENES[lang].hello}</span><span>${SCENES[lang].place}</span></p>`;

  function photoSVG(lang) {
    const id = 'lt' + (++uid);
    const { night } = PHOTOS[lang];
    const p = photoArt(PHOTOS[lang], id);
    return `<svg viewBox="0 0 280 190" focusable="false">
      <defs>
        <clipPath id="${id}w"><rect y="150" width="280" height="40"/></clipPath>
        <filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2 1.2"/></filter>
        <filter id="${id}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
        <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night}" stop-opacity="0.15"/><stop offset="0.5" stop-color="${night}" stop-opacity="0.62"/><stop offset="1" stop-color="${night}" stop-opacity="0.9"/></linearGradient>
        <linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="22" y1="150" x2="70" y2="50"><stop offset="0" stop-color="#FFF3C4" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0.1"/></linearGradient>
        <!-- Moonlight on the bat: a pale copy sits just above the black one, so only its top edges show -->
        <linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DF"/><stop offset="0.45" stop-color="#E4DDF0" stop-opacity="0.8"/><stop offset="0.85" stop-color="#C9C6E6" stop-opacity="0"/></linearGradient>
        <radialGradient id="${id}h"><stop offset="0" stop-color="#FFF6D2"/><stop offset="0.72" stop-color="#FFE9A6" stop-opacity="0.92"/><stop offset="1" stop-color="#FFD978" stop-opacity="0.55"/></radialGradient>
        <radialGradient id="${id}o"><stop offset="0.3" stop-color="#FFE9A6" stop-opacity="0.4"/><stop offset="1" stop-color="#FFE9A6" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="280" height="190" fill="${night}"/>
      ${p.sky}
      <g class="lt-signal">
        <path d="M20 150L45 60L95 44L26 150Z" fill="url(#${id}b)" filter="url(#${id}g)"/>
        <ellipse cx="70" cy="50" rx="50" ry="40" fill="url(#${id}o)"/>
        <ellipse cx="70" cy="50" rx="27" ry="21" fill="url(#${id}h)" filter="url(#${id}g)"/>
        <g transform="translate(70 50)" fill="#15101F">${bat(40, 'lt-still')}</g>
      </g>
      ${p.city}
      ${p.ground}
      <g class="lt-ride lt-slow"><g transform="translate(0 158)">${p.ride}</g></g>
      ${p.petals}
      <g class="lt-flight"><g class="lt-bob"><g transform="translate(0 -0.8)" fill="url(#${id}m)">${bat(46, 'lt-wing')}</g><g fill="#07060D">${bat(46, 'lt-wing')}</g></g></g>
    </svg>${caption(lang)}`;
  }

  function sceneSVG(lang) {
    if (ready[lang]) return photoSVG(lang);
    const s = SCENES[lang];
    const id = 'lt' + (++uid);
    return `<svg viewBox="0 0 280 190" focusable="false">
      <defs>
        <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient>
        <linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="24" y1="146" x2="70" y2="50"><stop offset="0" stop-color="#FFF3C4" stop-opacity="0.65"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0.18"/></linearGradient>
      </defs>
      <rect width="280" height="150" fill="url(#${id}s)"/>
      ${STARS}
      <g class="lt-signal">
        <path d="M20 146L46.500 62L92.500 45L28 146Z" fill="url(#${id}b)"/>
        <ellipse cx="70" cy="50" rx="27" ry="21" fill="#FFF0B0"/>
        <g transform="translate(70 50)" fill="#0B0B12">${bat(40, 'lt-still')}</g>
      </g>
      <path class="lt-far" d="${FAR}" fill="${s.far}"/>
      <g class="lt-landmark">${s.art()}</g>
      <rect y="146" width="280" height="44" fill="${s.ground}"/>
      <g class="lt-ride"><g transform="translate(0 145)">${s.ride}</g></g>
      <g class="lt-flight"><g class="lt-bob" fill="#54DAFF">${bat(46, 'lt-wing')}</g></g>
    </svg>${caption(lang)}`;
  }

  /* ── Styles (kept here so a page only needs this one file) ── */
  const css = `
  .lang-trip {
    position: absolute; top: calc(100% + 10px); right: 0; z-index: 210;
    width: min(280px, calc(100vw - 104px)); aspect-ratio: 280 / 190;
    border-radius: 12px; overflow: hidden; background: #050810;
    box-shadow: 0 16px 48px rgba(0,0,0,0.7);
    opacity: 0; transform: scale(0.95); transform-origin: top right;
    transition: opacity 200ms ${EASE_OUT}, transform 250ms ${EASE_OUT};
  }
  .lang-trip::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14); pointer-events: none; }
  #mobile-nav .lang-trip { top: auto; bottom: calc(100% + 10px); right: 24px; transform-origin: bottom right; }
  .lang-trip.is-in { opacity: 1; transform: none; }
  .lang-trip svg { display: block; width: 100%; height: 100%; }
  .lt-caption {
    position: absolute; left: 16px; right: 16px; bottom: 0; height: 21%;
    display: flex; align-items: center; justify-content: space-between; margin: 0;
    font: 500 14px/1 'Orbitron', 'Hiragino Sans', 'Noto Sans JP', sans-serif; color: #fff;
  }
  .lt-caption span + span { font-size: 12px; color: rgba(255,255,255,0.74); }

  .lt-landmark { animation: lt-rise 700ms ${EASE_OUT} 60ms backwards; }
  .lt-far      { animation: lt-rise 700ms ${EASE_OUT} backwards; }
  .lt-mid      { animation: lt-rise 750ms ${EASE_OUT} 40ms backwards; }
  .lt-near     { animation: lt-rise-near 850ms ${EASE_OUT} 90ms backwards; }
  .lt-petal    { fill: #FFC2D8; opacity: 0; animation: lt-petal 2400ms linear infinite; }
  .lt-spark    { fill: #FFFBE6; opacity: 0; animation: lt-spark 700ms ease-in-out infinite alternate; }
  .lt-signal   { animation: lt-signal 700ms steps(1, end) 200ms backwards; }
  .lt-ride     { animation: lt-ride 3400ms linear both; }
  .lt-slow     { animation-name: lt-ride-slow; }
  .lt-flight   { animation: lt-flight 2100ms cubic-bezier(0.45, 0.05, 0.55, 0.95) 250ms both; }
  .lt-bob      { animation: lt-bob 440ms ease-in-out infinite alternate; }
  .lt-wing-r, .lt-wing-l { transform-box: fill-box; animation: 220ms ease-in-out infinite alternate; }
  .lt-wing-r { transform-origin: 0% 70%; animation-name: lt-flap-r; }
  .lt-wing-l { transform-origin: 100% 70%; animation-name: lt-flap-l; }
  .lt-caption span { animation: lt-word 350ms ${EASE_OUT} 180ms backwards; }
  .lt-caption span + span { animation-delay: 240ms; }

  @keyframes lt-rise   { from { transform: translateY(22px); opacity: 0; } }
  @keyframes lt-rise-near { from { transform: translateY(48px); opacity: 0; } }
  @keyframes lt-petal { 0% { transform: translate(14px, -8px) rotate(0deg); opacity: 0; } 20%, 75% { opacity: 0.9; } 100% { transform: translate(-34px, 58px) rotate(260deg); opacity: 0; } }
  @keyframes lt-spark { 0%, 60% { opacity: 0; } 100% { opacity: 1; } }
  @keyframes lt-ride-slow { from { transform: translateX(-20px); } to { transform: translateX(120px); } }
  @keyframes lt-signal { 0% { opacity: 0; } 20% { opacity: 0.7; } 35% { opacity: 0.1; } 55% { opacity: 1; } }
  @keyframes lt-ride   { from { transform: translateX(-66px); } to { transform: translateX(290px); } }
  @keyframes lt-flight {
    0%   { transform: translate(-30px, 118px) rotate(-14deg) scale(0.7); }
    45%  { transform: translate(128px, 84px) rotate(-6deg) scale(1.15); }
    100% { transform: translate(312px, 14px) rotate(-22deg) scale(0.6); }
  }
  @keyframes lt-bob    { from { transform: translateY(-2.5px); } to { transform: translateY(2.5px); } }
  @keyframes lt-flap-r { from { transform: rotate(-30deg); } to { transform: rotate(26deg); } }
  @keyframes lt-flap-l { from { transform: rotate(30deg); } to { transform: rotate(-26deg); } }
  @keyframes lt-word   { from { opacity: 0; filter: blur(5px); } }

  @media (prefers-reduced-motion: reduce) {
    .lang-trip { transform: none; transition: opacity 200ms ease; }
    .lang-trip * { animation: none !important; }
    .lt-ride { transform: translateX(96px); }
    .lt-slow { transform: translateX(50px); }
    .lt-flight { transform: translate(132px, 74px); }
  }`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ── Text wipe: only words that are on screen, so long pages stay smooth ── */
  function visibleText() {
    return Array.from(document.querySelectorAll('[data-i18n], .lang-current')).filter((el) => {
      if (!el.textContent.trim() || el.closest('.lang-trip')) return false;
      const r = el.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) return false;
      return !el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    });
  }

  function wipe(el) {
    // Buttons keep their shape: only the label inside is animated
    let target = el;
    if (el.matches('a.cta-btn, .contact-btn, .filter-btn') && !el.children.length) {
      target = document.createElement('span');
      target.style.display = 'inline-block';
      target.textContent = el.textContent;
      el.replaceChildren(target);
    }
    if (reduce.matches) {
      target.animate([{ opacity: 0.3 }, {}], { duration: 200, easing: 'ease' });
      return;
    }
    const mask = 'linear-gradient(90deg, #000 40%, transparent 60%)';
    const base = { maskImage: mask, webkitMaskImage: mask, maskSize: '250% 100%', webkitMaskSize: '250% 100%', maskRepeat: 'no-repeat', webkitMaskRepeat: 'no-repeat' };
    target.animate([
      { ...base, filter: 'blur(6px)', maskPosition: '100% 0', webkitMaskPosition: '100% 0' },
      { ...base, filter: 'blur(0px)', maskPosition: '0% 0', webkitMaskPosition: '0% 0' }
    ], { duration: 450, easing: EASE_OUT });
  }

  /* ── Playing a postcard ── */
  let card = null;
  let timer = 0;
  let turn = 0;

  function clear() {
    turn++;                        // cancels a card that is still waiting for photos
    clearTimeout(timer);
    if (!card) return;
    const old = card;
    card = null;
    old.classList.remove('is-in');
    setTimeout(() => old.remove(), 260);
  }

  // The words change at once; the card waits a moment for its photos on a slow connection
  function go(dropdown, lang) {
    if (!dropdown || !SCENES[lang]) return;
    clear();
    visibleText().forEach(wipe);
    if (ready[lang]) { show(dropdown, lang); return; }
    preload();
    const mine = turn;
    const open = () => { if (mine === turn) { turn++; show(dropdown, lang); } };
    loading[lang].then(open);
    setTimeout(open, PHOTO_WAIT);
  }

  function show(dropdown, lang) {
    const el = document.createElement('div');
    el.className = 'lang-trip';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = sceneSVG(lang);
    dropdown.appendChild(el);
    card = el;
    el.getBoundingClientRect();      // commit the start state so the transition runs
    el.classList.add('is-in');

    // Always timed: the mouse is usually resting right here after picking a language,
    // so hovering must not hold the card open.
    timer = setTimeout(clear, HOLD);
  }

  // Opening the list again, clicking elsewhere, or Escape puts the card away
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-option') && !card?.contains(e.target)) clear();
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') clear(); });

  window.langTrip = { go };
})();
