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
    let strands = "";
    for (let i = 0; i < 105; i++) {
      const cx = 200 + (r() - .5) * 95, cy = 200 + (r() - .5) * 95, d = 20 + r() * 58, len = 1.6 + r() * 2.4;
      const x = Math.cos(len) * d, y = Math.sin(len) * d, path = `M${d.toFixed(1)} 0A${d.toFixed(1)} ${d.toFixed(1)} 0 ${len > Math.PI ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
      strands += at(cx.toFixed(1), cy.toFixed(1), Math.round(r() * 360), `<path d="${path}" fill="none" stroke="#c99f58" stroke-width="10" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${pick(r, ["#fbe9bf", "#f6dca2", "#fff3d6"])}" stroke-width="7" stroke-linecap="round"/>`);
    }
    const slice = `<path d="M-25 2C-25-19-12-27 0-27S25-19 25 2C25 9 15 8 9 5L8 20Q0 27-8 20L-9 5C-15 8-25 9-25 2Z" fill="#8a5a36"/><path d="M-17-1C-16-13-8-19 0-19S16-13 17-1Q9-4 4 0L4 17Q0 20-4 17L-4 0Q-9-4-17-1Z" fill="#e3c39a"/><path d="M-14-1Q-7-8-3-2M14-1Q7-8 3-2" fill="none" stroke="#6b4022" stroke-width="3"/>`;
    const spots = [[128, 140], [196, 112], [268, 146], [290, 214], [246, 272], [172, 288], [112, 232], [186, 196], [232, 208]];
    return enamel(`<circle cx="200" cy="200" r="150" fill="#eef0ea"/><circle cx="200" cy="200" r="122" fill="#ecd29a"/>${strands}` +
      spots.map(([x, y]) => at(x, y, Math.round(r() * 360), slice)).join("") +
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

  function bowl() {
    const r = rng(3);
    return enamel(`<circle cx="200" cy="200" r="140" fill="#e9b04a"/><path d="M80 236Q140 176 200 214T322 190Q326 330 200 336T80 236Z" fill="#cf7a30"/>` +
      scatter(r, 26, 116, (x, y) => at(x, y, 0, ring)));
  }

  const arts = { friedRice, eggSoup, mushroomPasta, sukiyaki, bowl };
  const cache = {};
  return name => {
    const key = Object.hasOwn(arts, name || "") ? name : "bowl";
    return cache[key] ||= `<svg viewBox="0 0 400 400" aria-hidden="true">${arts[key]()}</svg>`;
  };
})();
