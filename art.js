/* Top-down dish drawings. Each function returns SVG shapes for a 400x400 canvas.
   Recipes without their own drawing or photo get ART.bowl. */
const ART = (() => {
  // Seeded random, so a dish looks the same every time.
  const rng = seed => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const scatter = (r, n, radius, draw) => {
    let out = "";
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * radius;
      out += draw((200 + Math.cos(a) * d).toFixed(1), (200 + Math.sin(a) * d).toFixed(1), Math.round(r() * 360), i);
    }
    return out;
  };
  const at = (x, y, rot, s) => `<g transform="translate(${x} ${y}) rotate(${rot})">${s}</g>`;
  const pick = (r, list) => list[Math.floor(r() * list.length)];

  const shadow = `<ellipse cx="206" cy="216" rx="182" ry="178" fill="#000" opacity=".2"/>`;
  const enamel = inner => `${shadow}<circle cx="200" cy="200" r="184" fill="#fdfefb"/>
    <circle cx="200" cy="200" r="180" fill="none" stroke="#2446a8" stroke-width="7"/>
    <circle cx="200" cy="200" r="150" fill="#dfe6e2"/>${inner}`;
  const ring = `<circle r="8" fill="none" stroke="#4f9a3d" stroke-width="5"/><circle r="4" fill="#d9efb4"/>`;

  const mushroom = `<path d="M-25 2C-25-19-12-27 0-27S25-19 25 2C25 9 15 8 9 5L8 20Q0 27-8 20L-9 5C-15 8-25 9-25 2Z" fill="#8a5a36"/><path d="M-17-1C-16-13-8-19 0-19S16-13 17-1Q9-4 4 0L4 17Q0 20-4 17L-4 0Q-9-4-17-1Z" fill="#e3c39a"/><path d="M-14-1Q-7-8-3-2M14-1Q7-8 3-2" fill="none" stroke="#6b4022" stroke-width="3"/>`;
  // A tangle of pasta.
  function nest(r, colors, edge = "#c99f58") {
    let out = "";
    for (let i = 0; i < 105; i++) {
      const cx = 200 + (r() - .5) * 95, cy = 200 + (r() - .5) * 95, d = 20 + r() * 58, len = 1.6 + r() * 2.4;
      const x = Math.cos(len) * d, y = Math.sin(len) * d, path = `M${d.toFixed(1)} 0A${d.toFixed(1)} ${d.toFixed(1)} 0 ${len > Math.PI ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
      out += at(cx.toFixed(1), cy.toFixed(1), Math.round(r() * 360), `<path d="${path}" fill="none" stroke="${edge}" stroke-width="10" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${pick(r, colors)}" stroke-width="7" stroke-linecap="round"/>`);
    }
    return out;
  }
  const plate = inner => enamel(`<circle cx="200" cy="200" r="150" fill="#eef0ea"/>${inner}`);
  const lacquer = inner => `${shadow}<circle cx="200" cy="200" r="184" fill="#241c1e"/><circle cx="200" cy="200" r="172" fill="#a92b20"/><circle cx="200" cy="200" r="158" fill="#7e1d16"/>${inner}`;
  const rice = r => `<circle cx="200" cy="200" r="146" fill="#ece6d6"/>` + scatter(r, 330, 140, (x, y, a) => at(x, y, a, `<rect x="-9" y="-4" width="18" height="8" rx="4" fill="${pick(r, ["#fff", "#fbf8ee", "#f5f0e0"])}" stroke="#d8cfb8" stroke-width=".8"/>`));
  const parsley = (r, n, radius) => scatter(r, n, radius, (x, y, a) => at(x, y, a, `<path d="M0-8Q7-4 3 1Q8 6 0 8Q-8 6-3 1Q-7-4 0-8Z" fill="${pick(r, ["#3f8a3a", "#62a94e"])}"/>`));
  const pepper = (r, n, radius, size = 2) => scatter(r, n, radius, (x, y) => `<circle cx="${x}" cy="${y}" r="${size}" fill="#33251c"/>`);
  const onion = `<path d="M-24 10Q0-22 24 10" fill="none" stroke="#c9a56a" stroke-width="9" stroke-linecap="round"/><path d="M-24 10Q0-22 24 10" fill="none" stroke="#f8ebc6" stroke-width="6" stroke-linecap="round"/>`;
  const beefSlice = (dark, mid) => `<path d="M-42-10Q-32-28-12-18T22-20T44-2Q40 20 20 15T-14 19T-42-10Z" fill="${dark}"/><path d="M-32-6Q-16-16-4-6T22-7T36 0M-24 7Q-8 0 6 8T28 8" fill="none" stroke="${mid}" stroke-width="4" stroke-linecap="round"/>`;
  const drumstick = (skin, light) => `<path d="M22-7L56-11Q66-18 68-7Q74 2 66 8Q60 16 53 7L22 8Z" fill="#fbf1dc" stroke="#d9c49c" stroke-width="2"/><path d="M-46 0Q-44-32-10-29Q18-25 32-8V9Q18 26-10 29Q-44 32-46 0Z" fill="${skin}"/><path d="M-32-8Q-24-20-6-18" fill="none" stroke="${light}" stroke-width="7" stroke-linecap="round"/>`;
  const bayLeaf = `<path d="M-32 0Q0-22 32 0Q0 22-32 0Z" fill="#6f7f3a"/><path d="M-36 0H30M-12 0L-4-8M-12 0L-4 8M6 0L13-6M6 0L13 6" fill="none" stroke="#a9b56a" stroke-width="2.5" stroke-linecap="round"/>`;
  const clove = `<path d="M-13 5Q-12-10 1-13Q14-8 12 6Q0 13-13 5Z" fill="#f3dca6" stroke="#c89b55" stroke-width="2"/>`;
  const citrus = `<path d="M-28-8Q0-20 28-8Q22 20 0 20T-28-8Z" fill="#f4c21f"/><path d="M-21-7Q0-15 21-7Q15 13 0 13T-21-7Z" fill="#fff0a3"/><path d="M0-9V11M-10-9L-5 9M10-9L5 9" stroke="#f4d24d" stroke-width="2.5"/>`;
  const adoboSauce = `<circle cx="200" cy="200" r="142" fill="#4d2411"/><circle cx="200" cy="203" r="136" fill="#6d3517"/><path d="M92 170Q120 90 214 82" fill="none" stroke="#93532a" stroke-width="7" stroke-linecap="round"/>`;

  function friedRice() {
    const r = rng(7);
    return enamel(`<circle cx="200" cy="200" r="140" fill="#dfa94e"/>` +
      scatter(r, 330, 134, (x, y, a) => at(x, y, a, `<rect x="-10" y="-4" width="20" height="8" rx="4" fill="${pick(r, ["#fff3d0", "#fbe3a8", "#f6d58b", "#fff9e6"])}" stroke="#c98f38" stroke-width=".8"/>`)) +
      scatter(r, 13, 115, (x, y, a) => at(x, y, a, `<path d="M-20-6Q-10-20 6-13T21 3Q12 17-4 12T-20-6Z" fill="#ffc62e"/><path d="M-10-4Q0-10 9-2" fill="none" stroke="#ffe07d" stroke-width="4" stroke-linecap="round"/>`)) +
      scatter(r, 13, 122, (x, y, a) => at(x, y, a, `<rect x="-9" y="-9" width="18" height="18" rx="3" fill="#d9525a"/><path d="M-5-4H5" stroke="#f3a3a0" stroke-width="3" stroke-linecap="round"/>`)) +
      scatter(r, 13, 122, (x, y, a) => at(x, y, a, `<rect x="-7" y="-7" width="14" height="14" rx="2" fill="#f07f22"/>`)) +
      scatter(r, 20, 126, (x, y) => at(x, y, 0, `<circle r="8" fill="#5aa845"/><circle cx="-2" cy="-3" r="2.5" fill="#a8dc86"/>`)) +
      scatter(r, 15, 120, (x, y) => at(x, y, 0, ring)));
  }

  function eggSoup() {
    const r = rng(21);
    let ribbons = "";
    for (let i = 0; i < 30; i++) {
      const d = 22 + r() * 98, a = r() * 360, len = 45 + r() * 70, w = 5 + r() * 11;
      const e = len * Math.PI / 180, x = Math.cos(e) * d, y = Math.sin(e) * d, k = d * (1 + (r() - .5) * .5);
      ribbons += at(200, 200, a, `<path d="M${d} 0Q${(k * Math.cos(e / 2) * 1.15).toFixed(1)} ${(k * Math.sin(e / 2) * 1.15).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${pick(r, ["#fff6cf", "#ffe88f", "#fffbe8", "#ffdc62"])}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" opacity=".93"/>`);
    }
    return enamel(`<circle cx="200" cy="200" r="142" fill="#d98a1c"/><circle cx="200" cy="203" r="136" fill="#eba32c"/>${ribbons}` +
      scatter(r, 14, 118, (x, y) => at(x, y, 0, `<circle r="6" fill="#ffcf5e" opacity=".8" stroke="#c97a10" stroke-width="1.5"/>`)) +
      scatter(r, 20, 100, (x, y) => at(x, y, 0, ring)));
  }

  function mushroomPasta() {
    const r = rng(5);
    const strands = nest(r, ["#fbe9bf", "#f6dca2", "#fff3d6"]);
    const spots = [[128, 140], [196, 112], [268, 146], [290, 214], [246, 272], [172, 288], [112, 232], [186, 196], [232, 208]];
    return enamel(`<circle cx="200" cy="200" r="150" fill="#eef0ea"/><circle cx="200" cy="200" r="122" fill="#ecd29a"/>${strands}` +
      spots.map(([x, y]) => at(x, y, Math.round(r() * 360), mushroom)).join("") +
      scatter(r, 30, 118, (x, y, a) => at(x, y, a, `<path d="M0-8Q7-4 3 1Q8 6 0 8Q-8 6-3 1Q-7-4 0-8Z" fill="${pick(r, ["#3f8a3a", "#62a94e"])}"/>`)) +
      scatter(r, 45, 126, (x, y) => `<circle cx="${x}" cy="${y}" r="2" fill="#3a2a20"/>`));
  }

  function sukiyaki() {
    const r = rng(11);
    const beef = at(0, 0, 0, `<path d="M-46-10Q-34-30-14-18T22-20T48-4Q44 20 22 15T-14 19T-46-10Z" fill="#a8433f"/><path d="M-36-8Q-20-18-6-7T24-8T40 0M-28 5Q-12-2 4 7T32 7" fill="none" stroke="#f5cfc0" stroke-width="4" stroke-linecap="round"/>`);
    const tofu = `<rect x="-25" y="-20" width="50" height="40" rx="5" fill="#fff6e0"/><path d="M-14-10V10M0-10V10M14-10V10" stroke="#c98d47" stroke-width="5" stroke-linecap="round"/>`;
    const shiitake = `<circle r="28" fill="#5b3a26"/><circle r="22" fill="#74492d"/><path d="M0-17V17M-15-9L15 9M-15 9L15-9" stroke="#f3dcb5" stroke-width="6" stroke-linecap="round"/>`;
    const onion = `<rect x="-29" y="-6" width="58" height="12" rx="5" fill="#5da14a"/><rect x="-29" y="-6" width="21" height="12" rx="5" fill="#eaf4cf"/>`;
    const napa = `<path d="M-32 14Q-42-14-16-24T26-20T34 12Q12 30-32 14Z" fill="#b9d66f"/><path d="M-24 10Q-4-2 24-12M-8 4L-14-12M6-3L4-17" fill="none" stroke="#f6fbe2" stroke-width="6" stroke-linecap="round"/>`;
    let enoki = "", noodles = "";
    for (let i = 0; i < 16; i++) {
      const a = -34 + i * 4.5;
      enoki += `<g transform="rotate(${a.toFixed(1)})"><path d="M0 0V${-46 - (i % 3) * 6}" stroke="#f8ecd0" stroke-width="4"/><circle cy="${-48 - (i % 3) * 6}" r="5" fill="#fffaf0" stroke="#d9c08d"/></g>`;
    }
    for (let i = 0; i < 13; i++) noodles += `<path d="M${(-34 + r() * 14).toFixed(0)} ${(-20 + i * 3.4).toFixed(0)}q17 ${(-16 + r() * 32).toFixed(0)} 34 0t34 0" fill="none" stroke="${i % 2 ? "#e9e2d2" : "#cfc4ae"}" stroke-width="4.5" stroke-linecap="round"/>`;
    return `${shadow}<rect x="2" y="168" width="396" height="64" rx="26" fill="#22282b"/><rect x="13" y="185" width="22" height="30" rx="10" fill="#000" opacity=".45"/><rect x="365" y="185" width="22" height="30" rx="10" fill="#000" opacity=".45"/>
      <circle cx="200" cy="200" r="174" fill="#22282b"/><circle cx="200" cy="200" r="160" fill="#3b4448"/><circle cx="200" cy="200" r="152" fill="#4a2413"/><circle cx="200" cy="203" r="146" fill="#6b3518"/>` +
      at(118, 122, -35, napa) + at(158, 96, 5, napa) + at(100, 168, -70, napa) +
      at(236, 98, 15, tofu) + at(282, 132, 48, tofu) + at(240, 142, 15, tofu) +
      at(312, 206, 80, noodles) + at(270, 206, 80, noodles) +
      at(270, 316, 25, enoki) +
      at(196, 312, 0, shiitake) + at(142, 294, 20, shiitake) + at(170, 252, 50, shiitake) +
      at(92, 226, 65, onion) + at(110, 234, 65, onion) + at(100, 258, 58, onion) +
      at(168, 160, -20, beef) + at(214, 192, 10, beef) + at(168, 206, -8, beef) + at(228, 232, 24, beef) +
      scatter(r, 26, 138, (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#f6c169" opacity=".75"/>`);
  }

  const leaf = `<path d="M0-30Q24-12 17 12Q8 26 0 28Q-8 26-17 12Q-24-12 0-30Z" fill="#3f8a3a"/><path d="M0-22V36M0-6L10-12M0-6L-10-12M0 8L11 2M0 8L-11 2" fill="none" stroke="#9fd07a" stroke-width="3" stroke-linecap="round"/>`;

  function sinigang() {
    const r = rng(17);
    const pork = `<path d="M-34-14Q-22-30 4-26T36-8Q38 16 16 24T-28 18Q-40 4-34-14Z" fill="#b9805c"/><path d="M-26-12Q-4-24 26-8" fill="none" stroke="#f6dcc0" stroke-width="8" stroke-linecap="round"/><path d="M-22 6Q2-4 26 8" fill="none" stroke="#97603f" stroke-width="4" stroke-linecap="round"/>`;
    const radish = `<circle r="25" fill="#e3e8d4"/><circle r="21" fill="#fbfcf3"/><path d="M0-14V14M-12-7L12 7M-12 7L12-7" stroke="#e6ebd8" stroke-width="2.5" stroke-linecap="round"/>`;
    const tomato = `<path d="M-26-6Q0-24 26-6Q18 22 0 22T-26-6Z" fill="#d8402c"/><path d="M-15-2Q0-11 15-2Q9 12 0 12T-15-2Z" fill="#f08a62"/><path d="M-6 2v4M1 0v5M7 2v4" stroke="#ffe3a6" stroke-width="3" stroke-linecap="round"/>`;
    const bean = `<path d="M-28 3Q0-7 28 3" fill="none" stroke="#3f7d33" stroke-width="10" stroke-linecap="round"/><path d="M-24 1Q0-8 24 1" fill="none" stroke="#7fbb58" stroke-width="3" stroke-linecap="round"/>`;
    const chili = `<path d="M-46 0Q-16-15 44 4Q-10 18-46 0Z" fill="#6fae35"/><path d="M-34-1Q-10-8 16-1" fill="none" stroke="#c0e386" stroke-width="3" stroke-linecap="round"/><path d="M-45 0L-60-7" stroke="#3f6b22" stroke-width="6" stroke-linecap="round"/>`;
    return enamel(`<circle cx="200" cy="200" r="142" fill="#bd9a4c"/><circle cx="200" cy="203" r="136" fill="#dcc07a"/>` +
      scatter(r, 26, 126, (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#f3dfa0" opacity=".8"/>`) +
      at(104, 176, -60, leaf) + at(118, 134, -25, leaf) + at(158, 104, 15, leaf) + at(292, 262, 130, leaf) + at(262, 296, 165, leaf) +
      at(232, 116, 12, bean) + at(240, 134, 4, bean) + at(228, 150, 16, bean) + at(130, 280, 40, bean) + at(118, 262, 48, bean) +
      at(182, 164, -12, pork) + at(236, 206, 28, pork) + at(166, 226, 8, pork) +
      at(292, 158, 0, radish) + at(306, 200, 20, radish) + at(114, 222, 40, radish) + at(212, 286, 10, radish) +
      at(274, 118, 35, tomato) + at(168, 292, -20, tomato) + at(226, 248, 160, tomato) +
      at(274, 236, -38, chili));
  }

  function butoButo() {
    const r = rng(29);
    const bone = `<path d="M-42-8Q-34-32-8-28T30-26T44 4Q38 30 12 26T-26 26T-42-8Z" fill="#a9704f"/><path d="M-32-6Q-24-20-6-18M10 18Q28 16 32 2" fill="none" stroke="#d29c78" stroke-width="6" stroke-linecap="round"/><path d="M-20-6Q-14-18 0-12T20-10Q26 2 14 8T-8 12T-20-6Z" fill="#f7ecd6"/><ellipse cx="1" cy="0" rx="8" ry="6" fill="#b9745a"/>`;
    let kernels = "";
    for (let i = 0; i < 14; i++) kernels += `<rect x="-5" y="-30" width="10" height="14" rx="4" fill="${i % 2 ? "#ffd447" : "#f9c22b"}" stroke="#d99a16" stroke-width="1" transform="rotate(${(i * 360 / 14).toFixed(1)})"/>`;
    const corn = `<circle r="27" fill="#e0a51f"/>${kernels}<circle r="16" fill="#f8eabb"/><circle r="8" fill="#e6d08e"/>`;
    const potato = `<path d="M-28-10Q-14-26 10-22T30 4Q22 24-4 22T-28-10Z" fill="#e2bd62"/><path d="M-20-8Q-8-19 9-16T22 2Q14 14-4 13T-20-8Z" fill="#f7dd95"/>`;
    const pechay = `<path d="M-6 34Q-12 8-6-4Q-32-10-24-34Q0-54 24-34Q32-10 6-4Q12 8 6 34Z" fill="#3f8f3f"/><path d="M-6 34Q-10 8-3-22H3Q10 8 6 34Q0 40-6 34Z" fill="#eef6d8"/><path d="M0-14L-13-26M0-14L13-26" stroke="#b9dc95" stroke-width="3" stroke-linecap="round"/>`;
    const cabbage = `<path d="M-34 12Q-34-20 0-24T34 12Q0 28-34 12Z" fill="#cfe39a"/><path d="M-24 8Q-20-10 0-13T24 8M-12 9Q-8-2 0-3T12 9" fill="none" stroke="#f5fae0" stroke-width="5" stroke-linecap="round"/>`;
    return enamel(`<circle cx="200" cy="200" r="142" fill="#c99b45"/><circle cx="200" cy="203" r="136" fill="#e8c878"/>` +
      scatter(r, 28, 126, (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#f8e4a6" opacity=".85"/>`) +
      at(108, 160, -50, pechay) + at(142, 118, -20, pechay) + at(292, 268, 130, pechay) +
      at(212, 104, 5, cabbage) + at(128, 270, -130, cabbage) +
      at(272, 134, 10, corn) + at(306, 186, 0, corn) + at(188, 296, 20, corn) +
      at(110, 218, 20, potato) + at(240, 286, -30, potato) + at(230, 150, 60, potato) +
      at(174, 178, -14, bone) + at(242, 212, 40, bone) + at(170, 240, 12, bone) +
      scatter(r, 14, 124, (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#33251c"/>`) +
      scatter(r, 14, 118, (x, y) => at(x, y, 0, ring)));
  }

  function sisig() {
    const r = rng(41);
    const lime = `<circle r="21" fill="#4f8f2f"/><circle r="17" fill="#ffc658"/><path d="M0-14V14M-12-7L12 7M-12 7L12-7" stroke="#fff0bd" stroke-width="2.5"/><circle r="3" fill="#fff0bd"/>`;
    return `${shadow}<circle cx="200" cy="200" r="184" fill="#8a5630"/><circle cx="200" cy="200" r="176" fill="#a96d3f"/><path d="M52 110Q200 96 348 110M28 170Q200 158 372 170M28 236Q200 248 372 236M56 296Q200 308 344 296" fill="none" stroke="#8f5a33" stroke-width="4"/>
      <circle cx="200" cy="200" r="154" fill="#1f2426"/><circle cx="200" cy="200" r="142" fill="#363e41"/><circle cx="200" cy="200" r="124" fill="#7b4020"/>` +
      scatter(r, 250, 120, (x, y, a) => at(x, y, a, `<rect x="-10" y="-8" width="20" height="16" rx="4" fill="${pick(r, ["#a85a2c", "#c47a3f", "#8f4722", "#d99a5c"])}"/><path d="M-6-3H6" stroke="${pick(r, ["#f3d3a4", "#e6b27a", "#6f3417"])}" stroke-width="4" stroke-linecap="round"/>`)) +
      scatter(r, 40, 116, (x, y, a) => at(x, y, a, `<path d="M-8 3Q0-8 8 3" fill="none" stroke="${pick(r, ["#b04a86", "#e3b3d2", "#f6e3ee"])}" stroke-width="4" stroke-linecap="round"/>`)) +
      scatter(r, 18, 114, (x, y) => at(x, y, 0, `<circle r="6.5" fill="none" stroke="#d8281c" stroke-width="4.5"/><circle r="2.5" fill="#ffe3a6"/>`)) +
      scatter(r, 14, 114, (x, y) => at(x, y, 0, ring)) +
      at(196, 192, 0, `<path d="M-54-12Q-50-50-12-46T44-34Q66-6 46 24T-6 50Q-34 52-46 30T-54-12Z" fill="#fffdf6" stroke="#e2c08a" stroke-width="3"/><circle cx="-2" r="24" fill="#ffb41f"/><path d="M-15-8Q-9-17 1-17" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round"/>`) +
      at(284, 252, 15, lime) + at(256, 284, 50, lime);
  }

  function mangoFloat() {
    const r = rng(13);
    const slice = `<path d="M-27 9Q-20-17 4-17T28 7Q4-3-27 9Z" fill="#ffa51f"/><path d="M-19 1Q-10-11 5-11T21 0" fill="none" stroke="#ffd062" stroke-width="4" stroke-linecap="round"/>`;
    let fans = "";
    for (let row = 0; row < 5; row++) for (let i = 0; i < 5; i++) fans += at(96 + i * 52, 98 + row * 52, row % 2 ? 172 : -8, slice);
    const crumbs = (n, lo, hi) => { let s = ""; for (let i = 0; i < n; i++) s += at((lo + r() * (hi - lo)).toFixed(1), (lo + r() * (hi - lo)).toFixed(1), Math.round(r() * 360), `<path d="M-4-3L4-4L5 3L-3 4Z" fill="${pick(r, ["#b9742f", "#d4954d", "#9a5b22"])}"/>`); return s; };
    return `<rect x="34" y="42" width="344" height="344" rx="46" fill="#000" opacity=".2"/><rect x="26" y="26" width="348" height="348" rx="44" fill="#fdfefb"/>
      <rect x="31" y="31" width="338" height="338" rx="40" fill="none" stroke="#2446a8" stroke-width="7"/><rect x="54" y="54" width="292" height="292" rx="24" fill="#dfe6e2"/>
      <rect x="60" y="60" width="280" height="280" rx="20" fill="#f3dfae"/><rect x="64" y="64" width="272" height="272" rx="18" fill="#fff6dc"/>${fans}${crumbs(130, 74, 326)}`;
  }

  function sansrival() {
    const r = rng(53);
    const cashew = `<path d="M-15 7Q-19-11 0-13T16 6Q13 14 7 8Q3-1-3 1Q-5 12-15 7Z" fill="#e8bd78" stroke="#b9803c" stroke-width="2"/><path d="M-10-1Q-6-8 2-8" fill="none" stroke="#fae3b4" stroke-width="3" stroke-linecap="round"/>`;
    const swirl = `<circle r="17" fill="#ecd08c"/><circle r="14" fill="#fff3cd"/><path d="M-8 2Q-6-9 3-7T5 5T-2 1" fill="none" stroke="#e2c27a" stroke-width="3" stroke-linecap="round"/>`;
    let rim = "", lines = "";
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      rim += at((200 + Math.cos(a) * 98).toFixed(1), (200 + Math.sin(a) * 98).toFixed(1), i * 30, swirl + at(0, 0, 90, cashew));
    }
    for (let i = 0; i < 6; i++) lines += `<path d="M200 ${88 + i * 8}A${112 - i * 8} ${112 - i * 8} 0 1 1 199 ${88 + i * 8}" fill="none" stroke="#f0d997" stroke-width="2"/>`;
    return enamel(`<circle cx="204" cy="208" r="132" fill="#000" opacity=".14"/><circle cx="200" cy="200" r="130" fill="#d9a65c"/>` +
      Array.from({ length: 150 }, () => {
        const a = r() * Math.PI * 2, d = 117 + r() * 14;
        return at((200 + Math.cos(a) * d).toFixed(1), (200 + Math.sin(a) * d).toFixed(1), Math.round(r() * 360), `<path d="M-7-4L5-6L8 3L-3 6Z" fill="${pick(r, ["#e8bd78", "#c98f45", "#f3d6a0", "#b9803c"])}"/>`);
      }).join("") +
      `<circle cx="200" cy="200" r="118" fill="#fbe7b2"/>${lines}${rim}` +
      scatter(r, 60, 62, (x, y, a) => at(x, y, a, `<path d="M-6-4L5-5L7 3L-3 5Z" fill="${pick(r, ["#e8bd78", "#c98f45", "#f3d6a0", "#b9803c"])}"/>`)));
  }

  function bolognese() {
    const r = rng(61);
    return plate(`<circle cx="200" cy="200" r="122" fill="#e3bd78"/>${nest(r, ["#fbe3b0", "#f6d592", "#ffefc9"])}
      <path d="M118 196Q112 138 168 126T262 140T284 210T232 276T146 262T118 196Z" fill="#8f2c16"/><path d="M130 194Q126 148 172 138T252 150T270 208T226 262T154 250T130 194Z" fill="#b23c1e"/>` +
      scatter(r, 95, 66, (x, y, a) => at(x, y, a, `<path d="M-8-4Q-2-10 6-6T8 5Q0 10-7 6Z" fill="${pick(r, ["#7a3a20", "#8f4a2a", "#63301b", "#c4502b"])}"/>`)) +
      scatter(r, 12, 60, (x, y, a) => at(x, y, a, `<rect x="-5" y="-5" width="10" height="10" rx="2" fill="#ec8a2e"/>`)) +
      scatter(r, 42, 58, (x, y, a) => at(x, y, a, `<path d="M-7 0H7" stroke="#fff3cf" stroke-width="3.5" stroke-linecap="round"/>`)) +
      at(188, 184, -40, leaf) + at(218, 196, 50, leaf));
  }

  function carbonara() {
    const r = rng(67);
    return plate(`<circle cx="200" cy="200" r="122" fill="#eec565"/>${nest(r, ["#ffe9a8", "#ffdf8a", "#fff2c6"], "#d3a03c")}` +
      scatter(r, 24, 108, (x, y, a) => at(x, y, a, `<rect x="-16" y="-8" width="32" height="16" rx="4" fill="#a83e2c"/><path d="M-12-2H12" stroke="#f3c3a0" stroke-width="5" stroke-linecap="round"/>`)) +
      scatter(r, 60, 104, (x, y, a) => at(x, y, a, `<path d="M-7 0H7" stroke="#fffbe9" stroke-width="3.5" stroke-linecap="round"/>`)) + pepper(r, 75, 124, 2.4));
  }

  function aglioOlio() {
    const r = rng(71);
    return plate(`<circle cx="200" cy="200" r="126" fill="#e2b94f"/>${nest(r, ["#fbe7b4", "#f5da98", "#fff1cd"])}` +
      scatter(r, 24, 108, (x, y, a) => at(x, y, a, `<path d="M-12 5Q-11-11 1-12T12 5Q0 11-12 5Z" fill="#f4cf7c" stroke="#c78f35" stroke-width="2.5"/>`)) +
      scatter(r, 46, 116, (x, y, a) => at(x, y, a, `<path d="M-5-3L4-4L5 3L-3 4Z" fill="#cf2e1b"/>`)) + parsley(r, 42, 116));
  }

  function oyakodon() {
    const r = rng(73);
    const chicken = `<path d="M-24-8Q-14-24 6-19T26 2Q20 20-2 19T-24-8Z" fill="#c98a4e"/><path d="M-14-7Q-4-15 9-9" fill="none" stroke="#f3cf9b" stroke-width="6" stroke-linecap="round"/>`;
    return lacquer(rice(r) + `<path d="M92 190Q84 110 166 98T296 132T300 236T222 304T118 278T92 190Z" fill="#e9a21f"/><path d="M104 190Q98 122 170 110T284 142T288 230T218 290T128 268T104 190Z" fill="#ffc93f"/>` +
      scatter(r, 20, 84, (x, y, a) => at(x, y, a, `<path d="M-26 0Q-8-18 8-4T30 4Q14 18-4 10T-26 0Z" fill="${pick(r, ["#fff8e2", "#ffe384", "#ffb62a"])}" opacity=".9"/>`)) +
      scatter(r, 9, 82, (x, y, a) => at(x, y, a, onion)) +
      [[150, 150], [214, 134], [264, 178], [138, 214], [204, 200], [250, 244], [178, 264]].map(([x, y]) => at(x, y, Math.round(r() * 360), chicken)).join("") +
      scatter(r, 20, 86, (x, y) => at(x, y, 0, ring)));
  }

  function gyudon() {
    const r = rng(79);
    let ginger = "";
    for (let i = 0; i < 18; i++) ginger += at((200 + (r() - .5) * 32).toFixed(1), (188 + (r() - .5) * 32).toFixed(1), Math.round(r() * 180), `<path d="M-15 0Q0-5 15 0" fill="none" stroke="${pick(r, ["#e0334f", "#f0637a", "#c2203c"])}" stroke-width="5" stroke-linecap="round"/>`);
    return lacquer(rice(r) + [[126, 156], [178, 122], [242, 124], [286, 168], [290, 224], [246, 270], [184, 286], [128, 252], [106, 204], [160, 176], [222, 164], [248, 212], [206, 240], [154, 222], [198, 200]].map(([x, y], i) =>
      at(x, y, Math.round(r() * 360), beefSlice(i % 2 ? "#7a4026" : "#8f4f30", "#d09a70")) + (i % 2 ? at(x + 12, y + 8, Math.round(r() * 360), onion) : "")).join("") + ginger +
      scatter(r, 16, 104, (x, y) => at(x, y, 0, ring)));
  }

  function teriyaki() {
    const r = rng(83);
    const strip = `<rect x="-15" y="-52" width="30" height="104" rx="13" fill="#6e2f10"/><rect x="-12" y="-49" width="24" height="98" rx="11" fill="#a9501c"/><path d="M-4-38Q-7 0-3 34" fill="none" stroke="#e99a4a" stroke-width="5" stroke-linecap="round"/>`;
    const floret = `<path d="M-6 6L-5 28H6L7 6Z" fill="#a9cf6c"/><circle cx="-12" cy="0" r="13" fill="#3c8436"/><circle cx="12" cy="0" r="13" fill="#3c8436"/><circle cy="-11" r="15" fill="#4c9a43"/><circle cx="-5" cy="-14" r="4" fill="#7fc067"/><circle cx="9" cy="-4" r="4" fill="#7fc067"/>`;
    let meat = "";
    for (let i = 0; i < 6; i++) meat += at(118 + i * 33, 226 - i * 3, 8, strip);
    return plate(`<path d="M86 236Q92 168 200 166T318 218T276 290T132 296T86 236Z" fill="#8a4117"/>${meat}` +
      at(140, 122, -20, floret) + at(186, 104, 5, floret) + at(234, 108, 15, floret) + at(276, 134, 35, floret) +
      scatter(r, 50, 58, (x, y, a) => at(x, +y + 24, a, `<ellipse rx="5" ry="3" fill="#fff0c9"/>`)));
  }

  function tonkatsu() {
    const r = rng(89);
    let cabbage = "", cutlet = "";
    for (let i = 0; i < 90; i++) cabbage += at((206 + (r() - .5) * 150).toFixed(1), (122 + (r() - .5) * 62).toFixed(1), Math.round(r() * 180), `<path d="M-24 0Q-4-12 24 2" fill="none" stroke="${pick(r, ["#dcecb0", "#c3dd86", "#f2f8dc"])}" stroke-width="5" stroke-linecap="round"/>`);
    for (let i = 0; i < 6; i++) {
      const h = [44, 54, 58, 58, 52, 42][i];
      let crumbs = "";
      for (let k = 0; k < 22; k++) crumbs += at(((r() - .5) * 28).toFixed(1), ((r() - .5) * h * 1.8).toFixed(1), Math.round(r() * 360), `<path d="M-5-2L4-4L5 2L-3 4Z" fill="${pick(r, ["#f3c36b", "#b96d1e", "#ffdc94"])}"/>`);
      cutlet += at(110 + i * 37, 226, 5, `<rect x="-17" y="${-h}" width="34" height="${h * 2}" rx="11" fill="#a9601a"/><rect x="-14" y="${-h + 3}" width="28" height="${h * 2 - 6}" rx="9" fill="#dd9736"/>${crumbs}`);
    }
    return plate(`<ellipse cx="206" cy="122" rx="98" ry="48" fill="#a9c96b"/>${cabbage}${cutlet}<path d="M96 222Q116 196 136 224T176 224T216 226T256 224T300 226" fill="none" stroke="#4a1d0d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` + at(318, 158, 30, citrus));
  }

  function porkAdobo() {
    const r = rng(97);
    const cube = `<rect x="-28" y="-24" width="56" height="48" rx="9" fill="#5f2b12"/><rect x="-25" y="-21" width="50" height="42" rx="7" fill="#96502a"/><path d="M-22-11H22" stroke="#f0c993" stroke-width="9" stroke-linecap="round"/><path d="M-20 7H18" stroke="#c98a58" stroke-width="5" stroke-linecap="round"/>`;
    return enamel(adoboSauce + at(116, 236, 50, bayLeaf) + at(282, 122, -30, bayLeaf) + at(228, 296, 12, bayLeaf) +
      [[150, 128], [216, 114], [118, 180], [186, 178], [252, 168], [302, 196], [164, 238], [232, 230], [282, 258], [172, 292]].map(([x, y]) => at(x, y, Math.round(r() * 90 - 45), cube)).join("") +
      [[184, 146], [218, 200], [130, 214], [268, 214], [204, 266]].map(([x, y]) => at(x, y, Math.round(r() * 360), clove)).join("") + pepper(r, 20, 126, 4));
  }

  function chickenAdobo() {
    const r = rng(101);
    const d = drumstick("#a5562a", "#dc9455");
    return enamel(adoboSauce + at(112, 202, 80, bayLeaf) + at(290, 222, -60, bayLeaf) + at(206, 300, 5, bayLeaf) +
      at(170, 126, -12, d) + at(230, 176, 165, d) + at(170, 214, 10, d) + at(232, 262, 190, d) +
      [[116, 156], [282, 140], [118, 254], [206, 192], [280, 282], [166, 264]].map(([x, y]) => at(x, y, Math.round(r() * 360), clove)).join("") + pepper(r, 22, 126, 4) +
      scatter(r, 12, 116, (x, y) => at(x, y, 0, ring)));
  }

  function bolaBola() {
    const r = rng(103);
    const ball = () => {
      let s = `<circle cx="2" cy="4" r="32" fill="#000" opacity=".15"/><circle r="31" fill="#8a4a1f"/><circle cx="-2" cy="-3" r="27" fill="#b56a30"/><path d="M-17-9Q-11-20 2-20" fill="none" stroke="#e2a262" stroke-width="6" stroke-linecap="round"/>`;
      for (let i = 0; i < 9; i++) s += `<circle cx="${((r() - .5) * 38).toFixed(1)}" cy="${((r() - .5) * 38).toFixed(1)}" r="3" fill="${pick(r, ["#ee8a2f", "#5f9f42", "#7c3f1a"])}"/>`;
      return s;
    };
    return plate([[112, 160], [168, 112], [234, 108], [290, 150], [306, 214], [270, 270], [206, 298], [140, 280], [102, 224]].map(([x, y]) => at(x, y, 0, ball())).join("") +
      `<circle cx="202" cy="200" r="52" fill="#fdfefb" stroke="#2446a8" stroke-width="5"/><circle cx="202" cy="200" r="42" fill="#c92f16"/><path d="M174 190Q184 168 208 168" fill="none" stroke="#f0764a" stroke-width="6" stroke-linecap="round"/>` +
      [[190, 206], [212, 190], [220, 214], [200, 222]].map(([x, y]) => at(x, y, 20, `<path d="M-4-3L4-3L4 3L-4 3Z" fill="#ffc04a"/>`)).join(""));
  }

  function bistek() {
    const r = rng(107);
    const big = s => `<circle r="${s}" fill="none" stroke="#c4a068" stroke-width="13"/><circle r="${s}" fill="none" stroke="#fbf0d2" stroke-width="9"/><circle r="${s - 1}" fill="none" stroke="#e6d0a0" stroke-width="2"/>`;
    return enamel(`<circle cx="200" cy="200" r="142" fill="#56290f"/><circle cx="200" cy="203" r="136" fill="#7d4119"/>` +
      [[130, 138], [196, 112], [262, 134], [300, 186], [288, 246], [228, 286], [160, 284], [110, 240], [102, 186], [164, 180], [226, 176], [250, 222], [186, 234]].map(([x, y], i) => at(x, y, Math.round(r() * 360), beefSlice(i % 2 ? "#a8643c" : "#b87449", "#e8bd92"))).join("") +
      at(162, 156, 0, big(32)) + at(238, 150, 0, big(26)) + at(256, 218, 0, big(34)) + at(182, 236, 0, big(30)) + at(206, 192, 0, big(20)) + at(126, 218, 0, big(19)) + pepper(r, 40, 122, 2.6));
  }

  function tinola() {
    const r = rng(109);
    const d = drumstick("#e0b478", "#fae3b8");
    const papaya = `<path d="M-32-10Q0 14 32-10Q26 22 0 23T-32-10Z" fill="#a9cd74"/><path d="M-26-6Q0 14 26-6Q20 16 0 17T-26-6Z" fill="#e4f0b8"/>`;
    return enamel(`<circle cx="200" cy="200" r="142" fill="#cdb25a"/><circle cx="200" cy="203" r="136" fill="#ebd88e"/>` +
      scatter(r, 28, 126, (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#faedb4" opacity=".9"/>`) +
      at(126, 142, 30, papaya) + at(284, 146, -50, papaya) + at(110, 226, 110, papaya) + at(286, 254, -130, papaya) + at(204, 302, 10, papaya) +
      at(180, 142, -14, d) + at(232, 204, 170, d) + at(168, 246, 8, d) +
      scatter(r, 58, 124, (x, y, a) => at(x, y, a, `<ellipse rx="10" ry="6.5" fill="${pick(r, ["#3f8a3a", "#2f7431", "#62a94e"])}"/>`)) +
      scatter(r, 18, 112, (x, y, a) => at(x, y, a, `<rect x="-14" y="-2.5" width="28" height="5" rx="2" fill="#f6d77a" stroke="#c79a35"/>`)));
  }

  function mushrooms() {
    const r = rng(131);
    const spots = [[138, 136], [196, 112], [256, 130], [298, 176], [296, 236], [252, 280], [192, 296], [134, 270], [104, 216], [108, 168], [166, 176], [224, 172], [250, 218], [204, 236], [152, 226]];
    return plate(`<circle cx="200" cy="202" r="126" fill="#d9a552" opacity=".75"/>` +
      spots.map(([x, y]) => at(x, y, Math.round(r() * 360), `<g transform="scale(1.12)">${mushroom}</g>`)).join("") +
      scatter(r, 26, 118, (x, y, a) => at(x, y, a, `<path d="M-5-4L4-5L6 3L-3 5Z" fill="${pick(r, ["#fff0c4", "#e8b04e"])}" stroke="#b87c28"/>`)) +
      parsley(r, 40, 120) + pepper(r, 34, 124, 2.2));
  }

  function sesameCabbage() {
    const r = rng(137);
    const shred = scatter(r, 260, 112, (x, y, a) => at(x, y, a, `<path d="M-26 0Q-4-13 26 3" fill="none" stroke="${pick(r, ["#dcecb0", "#c3dd86", "#f2f8dc", "#e9f4c8"])}" stroke-width="5" stroke-linecap="round"/>`));
    const drizzle = `M112 176Q150 130 178 176T240 170T296 176M108 222Q146 178 180 222T244 216T300 222M136 264Q168 226 200 264T266 256`;
    return plate(`<circle cx="200" cy="200" r="122" fill="#a9c96b"/>${shred}<path d="${drizzle}" fill="none" stroke="#b98a4a" stroke-width="17" stroke-linecap="round"/><path d="${drizzle}" fill="none" stroke="#e3bd84" stroke-width="12" stroke-linecap="round"/>` +
      scatter(r, 85, 112, (x, y, a) => at(x, y, a, `<ellipse rx="5" ry="3" fill="${pick(r, ["#fff6da", "#f6dfa8"])}" stroke="#c39a55" stroke-width=".8"/>`)));
  }

  function greenBeans() {
    const r = rng(139);
    const bean = c => `<path d="M-46 4Q0-12 46 2" fill="none" stroke="#2f6428" stroke-width="15" stroke-linecap="round"/><path d="M-46 4Q0-12 46 2" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M-34-1Q-14-7 4-6" fill="none" stroke="#a9d47c" stroke-width="3" stroke-linecap="round"/><path d="M14-4l5 4M24-2l4 4M-24 3l5 3" stroke="#6b5a26" stroke-width="2.5" stroke-linecap="round"/>`;
    let pile = "";
    for (let i = 0; i < 46; i++) pile += at((200 + (r() - .5) * 128).toFixed(1), (200 + (r() - .5) * 150).toFixed(1), Math.round(-28 + r() * 56), bean(pick(r, ["#5c9e3e", "#4c8b36", "#6bad48"])));
    return plate(pile + scatter(r, 46, 92, (x, y, a) => at(x, y, a, `<path d="M-5-4L4-5L6 3L-3 5Z" fill="${pick(r, ["#fff0c4", "#f0cf83", "#e0b25a"])}" stroke="#b98a3c" stroke-width=".8"/>`)));
  }

  // For the lessons.
  function garlicNoodles() {
    const r = rng(127);
    return lacquer(`<circle cx="200" cy="200" r="132" fill="#c98a35"/>${nest(r, ["#f5cf80", "#eebf64", "#fbdd9c"], "#b57a2a")}` +
      scatter(r, 60, 112, (x, y, a) => at(x, y, a, `<path d="M-5-4L4-5L6 3L-3 5Z" fill="${pick(r, ["#fff0c4", "#d99a3a", "#f7dc9a"])}" stroke="#b87c28"/>`)) +
      scatter(r, 26, 108, (x, y, a) => at(x, y, a, `<path d="M-6-3L5-5L6 4L-4 5Z" fill="#fffaf0"/>`)) +
      scatter(r, 22, 110, (x, y) => at(x, y, 0, ring)) + pepper(r, 45, 122, 2.4) + at(150, 262, -20, clove) + at(174, 274, 40, clove));
  }


  function velveting() {
    const r = rng(113);
    return `${shadow}<rect x="318" y="180" width="80" height="40" rx="16" fill="#7a4a29"/><circle cx="200" cy="200" r="176" fill="#1f2426"/><circle cx="200" cy="200" r="166" fill="#353d41"/><circle cx="200" cy="200" r="122" fill="#434d52"/><path d="M62 170Q84 82 176 58" fill="none" stroke="#6b777d" stroke-width="8" stroke-linecap="round"/>` +
      [[142, 160], [204, 134], [264, 164], [276, 226], [222, 270], [154, 256], [118, 212], [176, 206], [228, 206]].map(([x, y], i) => at(x, y, Math.round(r() * 360), beefSlice(i % 2 ? "#a05a3c" : "#8b4a30", "#e6b592") + `<path d="M-28-11Q-18-20-8-14" fill="none" stroke="#fff3e2" stroke-width="5" stroke-linecap="round" opacity=".85"/>`)).join("") +
      scatter(r, 20, 118, (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#f1c56d" opacity=".7"/>`) +
      `<path d="M236 214L372 52M252 226L392 78" stroke="#d9a862" stroke-width="11" stroke-linecap="round"/>`;
  }

  function bowl() {
    const r = rng(3);
    return enamel(`<circle cx="200" cy="200" r="140" fill="#e9b04a"/><path d="M80 236Q140 176 200 214T322 190Q326 330 200 336T80 236Z" fill="#cf7a30"/>` +
      scatter(r, 26, 116, (x, y) => at(x, y, 0, ring)));
  }

  const arts = { friedRice, eggSoup, mushroomPasta, sukiyaki, sinigang, butoButo, sisig, mangoFloat, sansrival, bolognese, carbonara, aglioOlio, oyakodon, gyudon,
    teriyaki, tonkatsu, porkAdobo, chickenAdobo, bolaBola, bistek, tinola, mushrooms, sesameCabbage, greenBeans, garlicNoodles, velveting, bowl };
  const cache = {};
  return name => {
    const key = Object.hasOwn(arts, name || "") ? name : "bowl";
    return cache[key] ||= `<svg viewBox="0 0 400 400" aria-hidden="true">${arts[key]()}</svg>`;
  };
})();
