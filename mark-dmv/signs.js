// Simple SVG road-sign drawings for the practice test. Shapes and colors follow MUTCD conventions.
(function () {
  const W = 'viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img"';
  const t = (txt, y, size, fill, weight) =>
    `<text x="100" y="${y}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="${weight || 700}" font-size="${size}" fill="${fill}">${txt}</text>`;
  const octagon = (fill, stroke) =>
    `<polygon points="59,8 141,8 192,59 192,141 141,192 59,192 8,141 8,59" fill="${stroke}"/><polygon points="62,15 138,15 185,62 185,138 138,185 62,185 15,138 15,62" fill="${fill}"/>`;
  const diamond = (fill, border) =>
    `<polygon points="100,4 196,100 100,196 4,100" fill="${border || '#111'}"/><polygon points="100,13 187,100 100,187 13,100" fill="${fill}"/>`;
  const rect = (fill, border, w, h) => {
    const x = (200 - w) / 2, y = (200 - h) / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${border}"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="6" fill="${fill}"/>`;
  };
  const prohibit = `<circle cx="100" cy="105" r="62" fill="none" stroke="#c8102e" stroke-width="14"/><line x1="56" y1="61" x2="144" y2="149" stroke="#c8102e" stroke-width="14"/>`;
  const light = (top, mid, bot, label) =>
    `<rect x="62" y="6" width="76" height="188" rx="14" fill="#222"/>` +
    `<circle cx="100" cy="44" r="24" fill="${top}"/><circle cx="100" cy="100" r="24" fill="${mid}"/><circle cx="100" cy="156" r="24" fill="${bot}"/>` +
    (label ? `<text x="168" y="104" font-family="Arial" font-size="15" fill="#333" text-anchor="middle">${label}</text>` : '');
  const OFF = '#444';
  const arrowUp = (c) => `<path d="M100 40 L135 85 H112 V160 H88 V85 H65 Z" fill="${c}"/>`;

  const S = {
    // ---- shapes only (no words) ----
    'shape-octagon': octagon('#c8102e', '#fff'),
    'shape-triangle': `<polygon points="8,20 192,20 100,185" fill="#c8102e"/><polygon points="40,38 160,38 100,145" fill="#fff"/>`,
    'shape-pentagon': `<polygon points="100,6 192,80 192,194 8,194 8,80" fill="#111"/><polygon points="100,16 184,84 184,186 16,186 16,84" fill="#c6e000"/>`,
    'shape-circle': `<circle cx="100" cy="100" r="94" fill="#111"/><circle cx="100" cy="100" r="88" fill="#ffd100"/>`,
    'shape-diamond': diamond('#ffd100'),
    'shape-pennant': `<polygon points="6,30 6,170 196,100" fill="#111"/><polygon points="14,42 14,158 178,100" fill="#ffd100"/>`,
    'shape-rect-vertical': rect('#fff', '#111', 130, 180),
    'shape-crossbuck': `<g transform="rotate(35 100 100)"><rect x="-5" y="82" width="210" height="36" fill="#111"/><rect x="0" y="86" width="200" height="28" fill="#fff"/></g><g transform="rotate(-35 100 100)"><rect x="-5" y="82" width="210" height="36" fill="#111"/><rect x="0" y="86" width="200" height="28" fill="#fff"/></g>`,
    'shape-slow-moving': `<polygon points="100,10 192,180 8,180" fill="#c8102e"/><polygon points="100,42 165,164 35,164" fill="#ff7a00"/>`,
    'shape-orange-diamond': diamond('#ff7a00'),

    // ---- full signs ----
    'stop': octagon('#c8102e', '#fff') + t('STOP', 118, 52, '#fff'),
    'yield': `<polygon points="8,20 192,20 100,185" fill="#c8102e"/><polygon points="40,38 160,38 100,145" fill="#fff"/>` + t('YIELD', 78, 26, '#c8102e'),
    'do-not-enter': `<circle cx="100" cy="100" r="94" fill="#fff"/><circle cx="100" cy="100" r="88" fill="#c8102e"/><rect x="30" y="88" width="140" height="24" fill="#fff"/>` + t('DO NOT', 66, 22, '#fff') + t('ENTER', 150, 22, '#fff'),
    'wrong-way': `<rect x="4" y="44" width="192" height="112" rx="8" fill="#c8102e"/><rect x="12" y="52" width="176" height="96" rx="4" fill="none" stroke="#fff" stroke-width="4"/>` + t('WRONG', 95, 34, '#fff') + t('WAY', 135, 34, '#fff'),
    'school': `<polygon points="100,6 192,80 192,194 8,194 8,80" fill="#111"/><polygon points="100,16 184,84 184,186 16,186 16,84" fill="#c6e000"/>` +
      `<g fill="#111"><circle cx="78" cy="88" r="11"/><circle cx="124" cy="94" r="9"/><path d="M66 102 h24 l6 44 h-8 l-4 32 h-8 l-2 -30 l-2 30 h-8 l-4 -32 h-8 z"/><path d="M114 106 h20 l5 36 h-7 l-3 28 h-6 l-2 -26 l-2 26 h-6 l-3 -28 h-7 z"/></g>`,
    'rr-advance': `<circle cx="100" cy="100" r="94" fill="#111"/><circle cx="100" cy="100" r="88" fill="#ffd100"/><line x1="38" y1="38" x2="162" y2="162" stroke="#111" stroke-width="12"/><line x1="162" y1="38" x2="38" y2="162" stroke="#111" stroke-width="12"/>` + t('R', 112, 40, '#111') .replace('x="100"', 'x="52"') + t('R', 112, 40, '#111').replace('x="100"', 'x="148"'),
    'crossbuck': `<g transform="rotate(35 100 100)"><rect x="-5" y="82" width="210" height="36" fill="#111"/><rect x="0" y="86" width="200" height="28" fill="#fff"/><text x="100" y="108" text-anchor="middle" font-family="Arial" font-weight="700" font-size="20">RAILROAD</text></g><g transform="rotate(-35 100 100)"><rect x="-5" y="82" width="210" height="36" fill="#111"/><rect x="0" y="86" width="200" height="28" fill="#fff"/><text x="100" y="108" text-anchor="middle" font-family="Arial" font-weight="700" font-size="20">CROSSING</text></g>`,
    'no-passing': `<polygon points="6,30 6,170 196,100" fill="#111"/><polygon points="14,42 14,158 178,100" fill="#ffd100"/>` + `<text x="70" y="95" text-anchor="middle" font-family="Arial" font-weight="700" font-size="24">NO</text><text x="72" y="125" text-anchor="middle" font-family="Arial" font-weight="700" font-size="22">PASSING</text><text x="62" y="152" text-anchor="middle" font-family="Arial" font-weight="700" font-size="22">ZONE</text>`,
    'keep-right': rect('#fff', '#111', 130, 180) + `<path d="M72 150 C72 120 72 110 92 100 L120 86" stroke="#111" stroke-width="10" fill="none"/><path d="M132 80 L108 74 L120 98 Z" fill="#111"/><ellipse cx="76" cy="60" rx="20" ry="26" fill="none" stroke="#111" stroke-width="8"/>`,
    'no-u-turn': rect('#fff', '#111', 160, 180) + `<path d="M120 160 V90 a25 25 0 0 0 -50 0 V120" stroke="#111" stroke-width="14" fill="none"/><path d="M54 116 L86 116 L70 146 Z" fill="#111"/>` + prohibit,
    'no-right-turn': rect('#fff', '#111', 160, 180) + `<path d="M82 165 V100 a14 14 0 0 1 14 -14 H120" stroke="#111" stroke-width="14" fill="none"/><path d="M118 70 L146 86 L118 102 Z" fill="#111"/>` + prohibit,
    'no-left-turn': rect('#fff', '#111', 160, 180) + `<path d="M118 165 V100 a14 14 0 0 0 -14 -14 H80" stroke="#111" stroke-width="14" fill="none"/><path d="M82 70 L54 86 L82 102 Z" fill="#111"/>` + prohibit,
    'speed-limit-25': rect('#fff', '#111', 130, 180) + t('SPEED', 52, 24, '#111') + t('LIMIT', 80, 24, '#111') + t('25', 160, 70, '#111'),
    'signal-ahead': diamond('#ffd100') + `<rect x="84" y="50" width="32" height="100" rx="6" fill="#111"/><circle cx="100" cy="68" r="10" fill="#c8102e"/><circle cx="100" cy="100" r="10" fill="#ffd100"/><circle cx="100" cy="132" r="10" fill="#1aa34a"/>`,
    'stop-ahead': diamond('#ffd100') + `<path d="M100 165 V80" stroke="#111" stroke-width="10"/><path d="M84 92 L100 70 L116 92 Z" fill="#111"/><polygon points="88,32 112,32 126,46 126,70 112,84 88,84 74,70 74,46" fill="#c8102e"/>`,
    'merge': diamond('#ffd100') + `<path d="M110 165 V40" stroke="#111" stroke-width="14"/><path d="M60 150 C60 120 100 110 104 90" stroke="#111" stroke-width="10" fill="none"/><path d="M94 46 L110 22 L126 46 Z" fill="#111"/>`,
    'lane-ends': diamond('#ffd100') + `<path d="M80 165 V40" stroke="#111" stroke-width="12"/><path d="M125 165 V110 L95 70 V40" stroke="#111" stroke-width="12" fill="none"/>`,
    'two-way': diamond('#ffd100') + `<path d="M80 160 V60" stroke="#111" stroke-width="10"/><path d="M66 70 L80 46 L94 70 Z" fill="#111"/><path d="M120 40 V140" stroke="#111" stroke-width="10"/><path d="M106 130 L120 154 L134 130 Z" fill="#111"/>`,
    'divided-begins': diamond('#ffd100') + `<path d="M100 170 V130 M100 130 C70 110 70 90 70 30 M100 130 C130 110 130 90 130 30" stroke="#111" stroke-width="10" fill="none"/><ellipse cx="100" cy="75" rx="12" ry="34" fill="#111"/>`,
    'curve-right': diamond('#ffd100') + `<path d="M80 165 V110 C80 80 100 70 120 60" stroke="#111" stroke-width="12" fill="none"/><path d="M110 40 L140 52 L118 78 Z" fill="#111"/>`,
    'winding': diamond('#ffd100') + `<path d="M90 168 C 70 140, 130 125, 100 100 S 70 70, 110 50" stroke="#111" stroke-width="11" fill="none"/><path d="M98 36 L128 42 L110 66 Z" fill="#111"/>`,
    'slippery': diamond('#ffd100') + `<rect x="78" y="60" width="44" height="40" rx="8" fill="#111"/><path d="M70 130 C80 110 90 150 100 130 M100 150 C110 130 120 170 130 150" stroke="#111" stroke-width="6" fill="none"/>`,
    'pedestrian': diamond('#ffd100') + `<circle cx="100" cy="52" r="12" fill="#111"/><path d="M92 68 h16 l10 44 h-8 l-6 52 h-10 l-2 -46 l-6 46 h-10 l4 -52 h-6 z" fill="#111"/>`,
    'deer': diamond('#ffd100') + `<path d="M60 120 L70 100 L120 96 L135 80 L132 62 L140 70 L146 60 L144 82 L150 90 L138 100 L130 112 L134 150 H126 L120 118 L82 120 L78 150 H70 L72 124 Z" fill="#111"/>`,
    'work-zone': diamond('#ff7a00') + `<circle cx="110" cy="56" r="11" fill="#111"/><path d="M98 70 l-24 40 l10 6 l12 -18 l4 30 l-16 38 h12 l14 -32 l10 32 h12 l-12 -40 l-2 -30 z" fill="#111"/><path d="M60 160 h40 l-6 -24 h-26 z" fill="#111"/>`,
    'flagger': diamond('#ff7a00') + `<circle cx="100" cy="50" r="11" fill="#111"/><path d="M90 64 h20 l4 50 h-8 l-2 52 h-8 l-2 -40 l-2 40 h-8 l-2 -52 h-6 z" fill="#111"/><path d="M110 70 L140 60 L144 66 L114 80 Z" fill="#111"/><rect x="138" y="44" width="16" height="22" fill="#111"/>`,
    'slow-moving': `<polygon points="100,10 192,180 8,180" fill="#c8102e"/><polygon points="100,42 165,164 35,164" fill="#ff7a00"/>`,
    'hospital': rect('#1e4fa3', '#fff', 170, 170) + `<rect x="40" y="40" width="120" height="120" fill="#fff"/>` + t('H', 132, 96, '#1e4fa3'),
    'interstate': `<path d="M30 40 C30 20 60 18 100 30 C140 18 170 20 170 40 L170 70 C170 130 130 170 100 190 C70 170 30 130 30 70 Z" fill="#fff"/><path d="M38 44 C38 28 64 26 100 38 C136 26 162 28 162 44 L162 62 H38 Z" fill="#c8102e"/><path d="M38 66 H162 V72 C162 126 128 160 100 180 C72 160 38 126 38 72 Z" fill="#1e4fa3"/>` + t('95', 138, 56, '#fff'),

    // ---- traffic signals ----
    'light-red': light('#e0262e', OFF, OFF),
    'light-yellow': light(OFF, '#ffc400', OFF),
    'light-green': light(OFF, OFF, '#22b14c'),
    'light-flash-red': light('#e0262e', OFF, OFF) + `<g stroke="#e0262e" stroke-width="4"><line x1="140" y1="30" x2="160" y2="22"/><line x1="140" y1="44" x2="164" y2="44"/><line x1="140" y1="58" x2="160" y2="66"/><line x1="60" y1="30" x2="40" y2="22"/><line x1="60" y1="44" x2="36" y2="44"/><line x1="60" y1="58" x2="40" y2="66"/></g>`,
    'light-flash-yellow': light(OFF, '#ffc400', OFF) + `<g stroke="#ffc400" stroke-width="4"><line x1="140" y1="86" x2="160" y2="78"/><line x1="140" y1="100" x2="164" y2="100"/><line x1="140" y1="114" x2="160" y2="122"/><line x1="60" y1="86" x2="40" y2="78"/><line x1="60" y1="100" x2="36" y2="100"/><line x1="60" y1="114" x2="40" y2="122"/></g>`,
    'light-green-arrow': `<rect x="62" y="6" width="76" height="188" rx="14" fill="#222"/><circle cx="100" cy="44" r="24" fill="${OFF}"/><circle cx="100" cy="100" r="24" fill="${OFF}"/><circle cx="100" cy="156" r="24" fill="#0b2a12"/><path d="M84 156 H108 M100 144 L114 156 L100 168" stroke="#22b14c" stroke-width="7" fill="none" transform="rotate(180 100 156)"/>`,
    'light-yellow-arrow': `<rect x="62" y="6" width="76" height="188" rx="14" fill="#222"/><circle cx="100" cy="44" r="24" fill="${OFF}"/><circle cx="100" cy="100" r="24" fill="#2b2200"/><path d="M84 100 H112 M98 88 L84 100 L98 112" stroke="#ffc400" stroke-width="7" fill="none"/><circle cx="100" cy="156" r="24" fill="${OFF}"/>`,
    'lane-x': `<rect x="40" y="40" width="120" height="120" fill="#111"/><line x1="60" y1="60" x2="140" y2="140" stroke="#e0262e" stroke-width="16"/><line x1="140" y1="60" x2="60" y2="140" stroke="#e0262e" stroke-width="16"/>`,
    'ped-hand': `<rect x="30" y="30" width="140" height="140" rx="10" fill="#111"/><path d="M78 150 V100 l-12 -10 l6 -8 l14 10 V58 a6 6 0 0 1 12 0 V90 V50 a6 6 0 0 1 12 0 V90 V54 a6 6 0 0 1 12 0 V92 V64 a6 6 0 0 1 12 0 V120 c0 20 -10 30 -24 30 z" fill="#ff7a00"/>`,

    // ---- pavement markings (top-down) ----
    'mark-double-yellow': `<rect width="200" height="200" fill="#555"/><rect x="88" width="7" height="200" fill="#ffd100"/><rect x="105" width="7" height="200" fill="#ffd100"/>` + `<rect x="10" y="0" width="5" height="200" fill="#fff"/><rect x="185" y="0" width="5" height="200" fill="#fff"/>`,
    'mark-broken-yellow': `<rect width="200" height="200" fill="#555"/>` + [0, 1, 2, 3].map(i => `<rect x="97" y="${i * 55 + 5}" width="7" height="30" fill="#ffd100"/>`).join('') + `<rect x="10" width="5" height="200" fill="#fff"/><rect x="185" width="5" height="200" fill="#fff"/>`,
    'mark-solid-broken-yellow': `<rect width="200" height="200" fill="#555"/><rect x="88" width="7" height="200" fill="#ffd100"/>` + [0, 1, 2, 3].map(i => `<rect x="105" y="${i * 55 + 5}" width="7" height="30" fill="#ffd100"/>`).join('') + `<rect x="10" width="5" height="200" fill="#fff"/><rect x="185" width="5" height="200" fill="#fff"/>` + `<path d="M150 160 V60 M140 78 L150 58 L160 78" stroke="#fff" stroke-width="4" fill="none"/><text x="150" y="190" text-anchor="middle" font-family="Arial" font-size="13" fill="#fff">YOU</text>`,
    'mark-broken-white': `<rect width="200" height="200" fill="#555"/>` + [0, 1, 2, 3].map(i => `<rect x="97" y="${i * 55 + 5}" width="7" height="30" fill="#fff"/>`).join('') + `<rect x="10" width="5" height="200" fill="#fff"/><rect x="185" width="5" height="200" fill="#fff"/>`,
    'mark-solid-white': `<rect width="200" height="200" fill="#555"/><rect x="97" width="7" height="200" fill="#fff"/><rect x="10" width="5" height="200" fill="#fff"/><rect x="185" width="5" height="200" fill="#fff"/>`,
    'mark-center-turn': `<rect width="200" height="200" fill="#555"/><rect x="62" width="6" height="200" fill="#ffd100"/>` + [0, 1, 2, 3].map(i => `<rect x="72" y="${i * 55 + 5}" width="6" height="30" fill="#ffd100"/><rect x="122" y="${i * 55 + 5}" width="6" height="30" fill="#ffd100"/>`).join('') + `<rect x="132" width="6" height="200" fill="#ffd100"/><path d="M90 130 V95 a10 10 0 0 0 -10 -10 M80 78 L70 85 L80 92" stroke="#fff" stroke-width="4" fill="none"/><path d="M110 70 V105 a10 10 0 0 0 10 10 M120 108 L130 115 L120 122" stroke="#fff" stroke-width="4" fill="none"/>`,
    'mark-diamond-lane': `<rect width="200" height="200" fill="#555"/><polygon points="100,30 125,100 100,170 75,100" fill="none" stroke="#fff" stroke-width="6"/><rect x="10" width="5" height="200" fill="#fff"/><rect x="185" width="5" height="200" fill="#fff"/>`,
  };

  window.SIGN = function (key) {
    if (!S[key]) return '';
    return `<svg ${W} class="sign-svg" aria-label="road sign">${S[key]}</svg>`;
  };
  window.SIGN_KEYS = Object.keys(S);
})();
