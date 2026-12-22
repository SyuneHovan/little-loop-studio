/* ============================================================
   Illustrated "photos" for the sample toys.
   Real uploaded photos (from the Add toy page) replace these.
   ============================================================ */
const Art = (() => {
  const INK = '#3B2A20';
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };
  // draw a shape in color + a crochet-stitch texture overlay
  const knit = (shape, color, extra = '') =>
    `<${shape} fill="${color}" ${extra}/><${shape} fill="url(#st)" ${extra}/>`;
  const E = (cx, cy, rx, ry, rot = 0) =>
    `ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}`;
  const C = (cx, cy, r) => `circle cx="${cx}" cy="${cy}" r="${r}"`;
  const P = d => `path d="${d}"`;

  const eyes = (y = 178, gap = 36, closed = false) => closed
    ? `<path d="M${200 - gap - 10} ${y} q10 9 20 0 M${200 + gap - 10} ${y} q10 9 20 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="${200 - gap}" cy="${y}" rx="9" ry="11" fill="${INK}"/><ellipse cx="${200 + gap}" cy="${y}" rx="9" ry="11" fill="${INK}"/>
       <circle cx="${203 - gap}" cy="${y - 4}" r="3.2" fill="#fff"/><circle cx="${203 + gap}" cy="${y - 4}" r="3.2" fill="#fff"/>`;
  const cheeks = (y = 200, gap = 60, col = '#E8A0A0') =>
    `<ellipse cx="${200 - gap}" cy="${y}" rx="14" ry="8" fill="${col}" opacity=".75"/><ellipse cx="${200 + gap}" cy="${y}" rx="14" ry="8" fill="${col}" opacity=".75"/>`;
  const smile = (y = 200, w = 8) => `<path d="M${200 - w} ${y} q${w} ${w} ${w * 2} 0" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const leaf = (x, y, rot, col) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0 q9 -11 0 -24 q-9 13 0 24z" fill="${col}"/><path d="M0 -2 v-18" stroke="${shade(col, -30)}" stroke-width="1.4"/></g>`;

  const baseBody = (a, opt = {}) => {
    const b = a.body, b2 = shade(b, -16);
    return `
      ${knit(E(158, 336, 32, 20), b2)}${knit(E(242, 336, 32, 20), b2)}
      ${knit(E(200, 282, opt.bodyRx || 82, opt.bodyRy || 68), b)}
      ${a.belly ? knit(E(200, 292, 50, 44), a.belly) : ''}
      ${knit(E(126, 276, 20, 34, 22), b2)}${knit(E(274, 276, 20, 34, -22), b2)}`;
  };

  const kinds = {
    bunny(a) {
      const b = a.body, ear = a.ear || b;
      return `
        ${baseBody(a)}
        ${a.bag ? `<path d="M146 236 Q200 262 262 300" stroke="${a.bag}" stroke-width="7" fill="none" stroke-linecap="round"/>` : ''}
        ${knit(E(200, 168, 96, 84), b)}
        ${knit(E(110, 205, 27, 74, 14), ear)}${knit(E(290, 205, 27, 74, -14), ear)}
        ${a.leaves ? [[104, 182, -10], [108, 222, 14], [116, 258, -8], [296, 182, 10], [292, 222, -14], [284, 258, 8]].map(l => leaf(l[0], l[1], l[2], a.leaves)).join('') : ''}
        ${eyes(184, 34)}${cheeks(206, 56)}
        <ellipse cx="200" cy="198" rx="8" ry="6" fill="#D88C93"/>${smile(208, 7)}
        ${a.cap ? `${knit(P('M96 138 Q100 46 200 40 Q300 46 304 138 Q250 152 200 150 Q150 152 96 138Z'), a.cap)}
          <path d="M96 138 Q150 156 200 154 Q250 156 304 138" stroke="${shade(a.cap, -28)}" stroke-width="5" fill="none" stroke-linecap="round"/>
          ${[[150, 92, 13], [212, 70, 10], [256, 104, 12], [184, 118, 8], [120, 124, 7]].map(s => `<circle cx="${s[0]}" cy="${s[1]}" r="${s[2]}" fill="${a.spots}"/>`).join('')}` : ''}
        ${a.bag ? `${knit(P('M232 282 h50 a10 10 0 0 1 10 10 v28 a12 12 0 0 1 -12 12 h-46 a12 12 0 0 1 -12 -12 v-28 a10 10 0 0 1 10 -10z'), a.bag)}
          ${knit(P('M226 286 h62 v14 q-31 16 -62 0z'), shade(a.bag, -18))}<circle cx="257" cy="304" r="5" fill="${a.spots || '#F3EBD8'}"/>` : ''}`;
    },
    bear(a) {
      const b = a.body, b2 = shade(b, -18);
      return `
        ${knit(C(124, 98, 32), b)}${knit(C(276, 98, 32), b)}
        <circle cx="124" cy="98" r="17" fill="${a.belly}"/><circle cx="276" cy="98" r="17" fill="${a.belly}"/>
        ${baseBody(a)}
        ${knit(E(200, 168, 98, 84), b)}
        ${knit(E(200, 204, 38, 27), a.belly)}
        <ellipse cx="200" cy="192" rx="12" ry="8" fill="${INK}"/>
        <path d="M200 200 v8 M190 210 q10 7 20 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
        ${eyes(166, 40, a.sleepy)}${cheeks(196, 64)}
        ${a.pot ? `${knit(P('M168 268 q-10 0 -10 12 v34 q0 20 42 20 q42 0 42 -20 v-34 q0 -12 -10 -12z'), a.pot)}
          <rect x="160" y="258" width="80" height="16" rx="8" fill="${shade(a.pot, -30)}"/>
          <path d="M176 274 q4 14 0 22 M224 274 q4 10 0 18" stroke="#F7D27A" stroke-width="7" stroke-linecap="round" fill="none"/>
          <text x="200" y="314" font-family="Fredoka, sans-serif" font-weight="600" font-size="18" text-anchor="middle" fill="#5A3A14">HONEY</text>` : ''}
        ${a.nightcap ? `${knit(P('M128 108 Q190 40 286 92 Q300 40 342 52 Q300 70 290 120 Q210 92 128 108Z'), a.nightcap)}<circle cx="344" cy="54" r="15" fill="#F3EBD8"/>` : ''}`;
    },
    cat(a) {
      const b = a.body;
      return `
        <path d="M262 312 Q340 320 330 250 Q324 214 300 222" stroke="${shade(b, -16)}" stroke-width="26" fill="none" stroke-linecap="round"/>
        ${knit(P('M114 128 L124 52 L184 96Z'), b)}${knit(P('M286 128 L276 52 L216 96Z'), b)}
        <path d="M126 112 L131 72 L164 98Z M274 112 L269 72 L236 98Z" fill="#E8B4B4"/>
        ${baseBody(a)}
        ${a.moon ? `<path d="M222 252 a34 34 0 1 0 0 62 a26 26 0 1 1 0 -62z" fill="${a.moon}"/>` : ''}
        ${knit(E(200, 168, 98, 80), b)}
        ${eyes(170, 38)}${cheeks(194, 64)}
        <path d="M193 186 h14 l-7 8z" fill="#D88C93"/>
        <path d="M200 194 v6 M190 204 q5 5 10 0 q5 5 10 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M128 186 h-34 M130 198 l-32 8 M272 186 h34 M270 198 l32 8" stroke="${INK}" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/>
        ${a.star ? `<path d="M152 98 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2z" fill="${a.moon}"/>` : ''}`;
    },
    frog(a) {
      const b = a.body;
      return `
        ${baseBody(a, { bodyRx: 86 })}
        ${knit(C(144, 112, 36), b)}${knit(C(256, 112, 36), b)}
        ${knit(E(200, 176, 108, 74), b)}
        <circle cx="144" cy="110" r="22" fill="#FFFDF8"/><circle cx="256" cy="110" r="22" fill="#FFFDF8"/>
        <circle cx="148" cy="114" r="12" fill="${INK}"/><circle cx="252" cy="114" r="12" fill="${INK}"/>
        <circle cx="151" cy="109" r="4" fill="#fff"/><circle cx="255" cy="109" r="4" fill="#fff"/>
        <path d="M150 192 Q200 232 250 192" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
        ${cheeks(190, 76)}
        ${a.crown ? `<path d="M168 82 L172 46 L188 66 L200 40 L212 66 L228 46 L232 82Z" fill="${a.crown}" stroke="${shade(a.crown, -40)}" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="200" cy="70" r="5" fill="#D9634F"/>` : ''}`;
    },
    strawberry(a) {
      const b = a.body;
      const seeds = [[160, 220], [200, 210], [240, 220], [146, 262], [186, 252], [228, 256], [262, 268], [168, 296], [208, 300], [244, 302], [190, 334], [226, 330]];
      return `
        <path d="M200 40 v34" stroke="#B9A88F" stroke-width="5"/>
        <circle cx="200" cy="36" r="24" fill="none" stroke="#C9C2B8" stroke-width="7"/>
        <circle cx="200" cy="36" r="24" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="2"/>
        ${knit(P('M200 360 C108 330 84 196 126 148 C156 112 244 112 274 148 C316 196 292 330 200 360Z'), b)}
        ${seeds.map(s => `<ellipse cx="${s[0]}" cy="${s[1]}" rx="4" ry="6" fill="${a.seed}"/>`).join('')}
        ${knit(P('M200 96 L232 116 L270 112 L246 140 L220 128 L200 150 L180 128 L154 140 L130 112 L168 116Z'), a.leaf)}
        ${eyes(206, 30)}${cheeks(226, 52, '#F2B7A8')}${smile(222, 7)}`;
    },
    dragon(a) {
      const b = a.body, w = a.wing;
      return `
        <path d="M250 320 Q330 340 340 280 Q346 250 330 238" stroke="${shade(b, -14)}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M330 236 l20 -16 -2 26z" fill="${w}"/>
        ${knit(P('M132 250 Q64 196 52 238 Q70 246 66 266 Q86 262 92 282 Q112 270 132 286Z'), w)}
        ${knit(P('M268 250 Q336 196 348 238 Q330 246 334 266 Q314 262 308 282 Q288 270 268 286Z'), w)}
        ${[[160, 86], [200, 76], [240, 86]].map(s => `<path d="M${s[0] - 13} ${s[1] + 10} L${s[0]} ${s[1] - 18} L${s[0] + 13} ${s[1] + 10}Z" fill="${w}"/>`).join('')}
        ${knit(P('M128 116 L118 62 L158 96Z'), a.horn)}${knit(P('M272 116 L282 62 L242 96Z'), a.horn)}
        ${baseBody(a)}
        ${[268, 286, 304].map(y => `<path d="M168 ${y} q32 8 64 0" stroke="${shade(a.belly, -26)}" stroke-width="3" fill="none"/>`).join('')}
        ${knit(E(200, 170, 98, 82), b)}
        ${knit(E(200, 208, 46, 28), shade(b, 14))}
        <circle cx="186" cy="204" r="4" fill="${INK}"/><circle cx="214" cy="204" r="4" fill="${INK}"/>
        ${smile(218, 10)}
        ${eyes(166, 40)}${cheeks(190, 70)}
        ${a.leafHat ? `<path d="M200 90 q-4 -24 8 -34" stroke="#6B4A2E" stroke-width="6" fill="none" stroke-linecap="round"/>${leaf(214, 70, 60, '#5E8A5A')}` : ''}`;
    },
    spiral(a) {
      const g = a.body, dk = shade(g, -24), lt = shade(g, 10);
      let out = `<defs><clipPath id="cc"><path d="M200 84 L292 304 L108 304Z"/></clipPath></defs>
        <path d="M200 96 C182 54 218 54 200 96" fill="none" stroke="${a.loop}" stroke-width="5" stroke-linecap="round"/>
        ${knit(P('M186 292 h28 v30 q0 6 -6 6 h-16 q-6 0 -6 -6z'), a.trunk)}
        ${knit(P('M200 92 L282 296 L118 296Z'), g)}<g clip-path="url(#cc)">`;
      for (let k = 0; k < 5; k++) {
        const yL = 312 - k * 50, yR = yL - 34;
        out += `<path d="M90 ${yL - 6} L310 ${yR - 6}" stroke="${dk}" stroke-width="4"/>`;
        for (let i = 0; i < 9; i++) {
          const x = 102 + i * 24, y = yL + (yR - yL) * ((x - 90) / 220);
          out += `<path d="M${x - 12} ${y - 4} a12 13 0 0 0 24 0z" fill="${lt}" stroke="${dk}" stroke-width="1.5"/>`;
        }
      }
      out += `</g><path d="M193 92 l7 -14 7 14 -15 -9 h16z" fill="${a.star}"/>`;
      return out;
    },
    cone(a) {
      const y = a.body, dk = shade(y, -24), gold = a.gold;
      const tiers = [[96, 130, 30, 3], [126, 176, 46, 4], [168, 226, 62, 5], [216, 282, 80, 6]];
      let out = `<path d="M200 92 C176 36 224 36 200 92" fill="none" stroke="${a.loop}" stroke-width="5" stroke-linecap="round"/>`;
      out += knit(P('M184 280 h32 v36 q0 6 -6 6 h-20 q-6 0 -6 -6z'), shade(y, -10));
      tiers.slice().reverse().forEach(([top, base, half, n]) => {
        out += knit(P(`M200 ${top} L${200 + half} ${base} L${200 - half} ${base}Z`), y);
        const step = (half * 2) / n, r = step / 2;
        for (let i = 0; i < n; i++) {
          const cx = 200 - half + step * (i + .5);
          out += `<path d="M${cx - r} ${base - 2} A${r} ${r * 1.1} 0 0 0 ${cx + r} ${base - 2}Z" fill="${shade(y, 8)}" stroke="${dk}" stroke-width="1.5"/>`;
          out += `<circle cx="${cx}" cy="${base + r * .7}" r="3.4" fill="${gold}" stroke="${shade(gold, -40)}" stroke-width=".8"/>`;
        }
      });
      out += `<circle cx="200" cy="92" r="11" fill="${gold}" stroke="${shade(gold, -40)}" stroke-width="1.5"/><path d="M192 94 h16" stroke="${shade(gold, -50)}" stroke-width="2"/><circle cx="200" cy="99" r="2" fill="${shade(gold, -60)}"/>`;
      return out;
    },
    tree(a) {
      const g = a.body, w = a.white, gold = a.gold, dk = shade(g, -22);
      const scallops = (y, x0, x1, n) => {
        const step = (x1 - x0) / n, r = step / 2;
        let gr = '', wh = '';
        for (let i = 0; i < n; i++) {
          const cx = x0 + step * (i + .5);
          gr += `<path d="M${cx - r} ${y} A${r} ${r * 1.15} 0 0 0 ${cx + r} ${y}Z" fill="${shade(g, 8)}" stroke="${dk}" stroke-width="1.5"/>`;
          wh += `<path d="M${cx - r * .78} ${y - 2} A${r * .78} ${r * .8} 0 0 0 ${cx + r * .78} ${y - 2}Z" fill="${w}"/>`;
        }
        return gr + wh;
      };
      const tier = (top, base, half) => knit(P(`M200 ${top} L${200 + half} ${base} L${200 - half} ${base}Z`), g);
      const dot = (x, y, gld) => gld ? `<circle cx="${x}" cy="${y}" r="4.5" fill="${gold}" stroke="${shade(gold, -40)}" stroke-width="1"/>` : `<circle cx="${x}" cy="${y}" r="4" fill="${w}"/>`;
      const dots = [[196, 104, 1], [190, 126, 0], [208, 128, 1], [182, 172, 0], [214, 164, 1], [200, 186, 0], [170, 196, 1], [228, 196, 0], [160, 250, 1], [186, 236, 0], [210, 250, 1], [234, 236, 0], [176, 274, 0], [222, 280, 1], [252, 270, 0], [146, 276, 1]];
      return `
        <path d="M200 84 C178 40 222 40 200 84" fill="none" stroke="${w}" stroke-width="5" stroke-linecap="round"/>
        ${knit(P('M184 300 h32 v34 q0 6 -6 6 h-20 q-6 0 -6 -6z'), dk)}
        ${tier(212, 300, 100)}${scallops(300, 100, 300, 4)}
        ${tier(150, 226, 76)}${scallops(226, 124, 276, 3)}
        ${tier(80, 160, 52)}${scallops(160, 148, 252, 2)}
        ${dots.map(d => dot(d[0], d[1], d[2])).join('')}`;
    },
    moth(a) {
      const p = a.body, g = a.green, c = a.cream, r = a.rust, t = a.tan;
      const wing = (sx) => {
        const X = x => 200 + (x - 200) * sx;
        const fw = `M${X(190)} 170 L${X(62)} 96 Q${X(54)} 156 ${X(90)} 218 L${X(190)} 206Z`;
        const hw = `M${X(190)} 208 Q${X(118)} 210 ${X(98)} 262 Q${X(104)} 306 ${X(146)} 304 Q${X(184)} 292 ${X(194)} 240Z`;
        return `
          ${knit(P(hw), p)}
          <path d="M${X(190)} 210 Q${X(160)} 214 ${X(150)} 228 L${X(176)} 244 Q${X(188)} 236 ${X(194)} 240Z" fill="${c}"/>
          <path d="M${X(150)} 230 L${X(176)} 246" stroke="${g}" stroke-width="7"/>
          <path d="${hw}" fill="none" stroke="${shade(p, -24)}" stroke-width="4"/>
          <circle cx="${X(140)}" cy="270" r="11" fill="${r}"/><circle cx="${X(140)}" cy="270" r="6" fill="${c}"/>
          ${knit(P(fw), p)}
          <path d="M${X(84)} 112 Q${X(76)} 160 ${X(102)} 206" stroke="${g}" stroke-width="13" fill="none"/>
          <path d="M${X(96)} 118 Q${X(90)} 160 ${X(114)} 204" stroke="${g}" stroke-width="7" fill="none" stroke-dasharray="4 4"/>
          <path d="M${X(112)} 124 Q${X(106)} 162 ${X(128)} 204" stroke="${c}" stroke-width="5" fill="none" stroke-dasharray="1 7" stroke-linecap="round"/>
          <path d="${fw}" fill="none" stroke="${shade(p, -24)}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="${X(148)}" cy="166" r="11" fill="${r}"/><circle cx="${X(148)}" cy="166" r="6" fill="${c}"/>`;
      };
      return `
        <circle cx="200" cy="42" r="18" fill="none" stroke="#A88A5A" stroke-width="5"/>
        <path d="M200 60 V128" stroke="#A88A5A" stroke-width="4" stroke-dasharray="6 3"/>
        ${wing(1)}${wing(-1)}
        ${knit(P('M186 176 Q200 168 214 176 L210 284 Q200 300 190 284Z'), p)}
        <path d="M187 196 h26 M188 222 h24 M189 246 h22" stroke="${g}" stroke-width="8"/>
        <path d="M188 210 h24 M189 236 h22" stroke="${c}" stroke-width="5"/>
        <ellipse cx="200" cy="168" rx="17" ry="9" fill="${c}"/>
        <path d="M194 136 Q180 110 162 88 M206 136 Q220 110 238 88" stroke="${t}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="185" cy="118" r="6" fill="#B98955"/><circle cx="178" cy="108" r="6" fill="#B98955"/>
        <circle cx="215" cy="118" r="6" fill="#B98955"/><circle cx="222" cy="108" r="6" fill="#B98955"/>
        ${knit(C(200, 148, 18), p)}
        <path d="M190 140 Q200 132 210 140 M192 148 Q200 140 208 148" stroke="${g}" stroke-width="3" fill="none"/>
        <path d="M194 152 L200 146 L206 152" stroke="${r}" stroke-width="2.5" fill="none"/>`;
    },
    vest(a) {
      const b = a.body, lite = shade(b, 14), deep = shade(b, -10), band = shade(b, -16), dot = shade(b, 36);
      const dots = (d, w) => `<path d="${d}" stroke="${band}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${dot}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-dasharray="1 6" opacity=".75"/>`;
      // a simple dress form behind the vest
      const form = `<path d="M188 40 q12 -22 24 0 v22 h-24z" fill="#D9B48A"/><path d="M150 70 Q200 52 250 70 L262 330 L138 330Z" fill="#F3EFE8"/>`;
      if (a.back) return `${form}
        ${knit(P('M104 106 Q120 86 160 80 Q200 92 240 80 Q280 86 296 106 Q284 160 302 196 L300 300 L100 300 L98 196 Q116 160 104 106Z'), b)}
        ${dots('M104 108 Q118 160 99 198', 9)}${dots('M296 108 Q282 160 301 198', 9)}
        ${dots('M160 82 Q200 98 240 82', 14)}
        ${dots('M150 96 L136 296', 13)}${dots('M250 96 L264 296', 13)}
        ${dots('M98 306 L302 306', 26)}
        <circle cx="206" cy="300" r="7" fill="#C9A27A"/><circle cx="226" cy="312" r="7" fill="#C9A27A"/>
        <circle cx="206" cy="300" r="2" fill="${band}"/><circle cx="226" cy="312" r="2" fill="${band}"/>`;
      return `${form}
        ${knit(P('M104 106 Q120 86 162 80 L238 80 Q280 86 296 106 Q284 160 302 196 L300 296 Q200 330 100 296 L98 196 Q116 160 104 106Z'), deep)}
        ${knit(P('M238 80 Q280 86 296 106 Q284 160 302 196 L300 296 Q240 316 150 318Z'), b)}
        ${dots('M226 54 L232 86 L150 312', 14)}
        ${knit(P('M162 80 Q120 86 104 106 Q116 160 98 196 L100 296 Q170 320 252 318Z'), lite)}
        ${dots('M174 54 L168 86 L252 312', 14)}
        ${dots('M174 54 Q200 64 226 54', 12)}
        ${dots('M104 108 Q118 160 99 198', 9)}${dots('M296 108 Q282 160 301 198', 9)}
        ${dots('M100 300 Q200 334 300 300', 22)}`;
    },
  };

  const props = a => `
    <g transform="translate(332 330)">
      <circle r="34" fill="${a.yarn}"/>
      <path d="M-30 -12 Q0 -34 30 -8 M-34 6 Q0 -20 32 12 M-26 22 Q4 2 24 28" stroke="${shade(a.yarn, -26)}" stroke-width="3" fill="none"/>
      <path d="M-28 20 Q-90 50 -150 30" stroke="${a.yarn}" stroke-width="3" fill="none"/>
    </g>
    <g transform="translate(66 330) rotate(-38)"><rect x="-4" y="-46" width="8" height="92" rx="4" fill="#C9A27A"/><path d="M-4 -46 q4 -10 8 0" fill="#C9A27A"/><rect x="-6" y="6" width="12" height="40" rx="6" fill="${a.handle || '#8FAE7E'}"/></g>`;

  const views = [
    { vb: '0 0 400 400', label: 'front view', bg: 0 },
    { vb: '86 34 228 228', label: 'close-up of the face', bg: 1 },
    { vb: '20 20 360 360', label: 'three-quarter view', bg: 2, tilt: -6 },
    { vb: '176 206 168 168', label: 'detail', bg: 1 },
    { vb: '0 0 400 400', label: 'back view', bg: 0 },
  ];

  function svg(a, v = 0) {
    const view = views[v] || views[0];
    const bg = ['#EFEBE5', '#EAE5DE', '#F1EDE7'][view.bg % 3];
    const toy = (kinds[a.kind] || kinds.bear)(view.label === 'back view' ? { ...a, back: true } : a);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.vb}">
      <defs><pattern id="st" width="10" height="9" patternUnits="userSpaceOnUse"><path d="M1.5 1.5 L5 7 L8.5 1.5" stroke="#000" stroke-opacity=".05" fill="none" stroke-width="1.5" stroke-linecap="round"/></pattern>
      <radialGradient id="glow" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect x="-50" y="-50" width="500" height="500" fill="${bg}"/>
      <ellipse cx="200" cy="356" rx="118" ry="15" fill="#3B2A20" opacity=".07"/>
      <g ${view.tilt ? `transform="rotate(${view.tilt} 200 260)"` : ''}>${toy}</g>
      
    </svg>`;
  }
  const url = (a, v) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(a, v).replace(/\s+/g, ' '));
  return { url, views };
})();
