const app = document.getElementById("app");
const timersEl = document.getElementById("timers");
const live = document.getElementById("live");

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const byId = id => RECIPES.find(r => r.id === id);

/* ---------- Saved state ---------- */
const load = (store, key, fallback) => { try { return JSON.parse(store.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (store, key, value) => { try { store.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } };
const cooked = load(localStorage, "cooked", {});            // recipe id -> last cooked time
const session = load(sessionStorage, "session", {});        // progress, kept if the phone reloads the tab
session.recipes ||= {};
session.timers ||= [];
session.filter ||= "Anything";
const keep = () => save(sessionStorage, "session", session);
const progress = r => session.recipes[r.id] ||= { serves: r.serves, have: [], step: 0 };

/* ---------- Amounts ---------- */
const FRACTIONS = [[0, ""], [1 / 8, "⅛"], [1 / 4, "¼"], [1 / 3, "⅓"], [1 / 2, "½"], [2 / 3, "⅔"], [3 / 4, "¾"], [1, ""]];
const WORD_UNITS = ["cup", "clove", "slice", "pack", "can", "stalk", "handful", "pinch", "bunch", "stick"];
function number(n) {
  if (n >= 20) return String(n >= 100 ? Math.round(n / 5) * 5 : Math.round(n));
  let whole = Math.floor(n);
  const best = FRACTIONS.reduce((a, b) => Math.abs(b[0] - (n - whole)) < Math.abs(a[0] - (n - whole)) ? b : a);
  if (best[0] === 1) whole++;
  if (!whole && !best[1]) return "⅛";
  return (whole || "") + best[1];
}
function ingredient([amount, unit, name, note], scale) {
  const n = amount == null ? null : amount * scale;
  const [one, many = one] = name.split("|");
  const u = n > 1 && WORD_UNITS.includes(unit) ? unit + (unit.endsWith("ch") ? "es" : "s") : unit;
  return { qty: n == null ? "" : `${number(n)}${u ? " " + u : ""}`, name: n != null && n <= 1 ? one : many, note };
}
function ingredientList(r) {
  const p = progress(r);
  return `<ul class="ingredients">${r.ingredients.map((item, i) => {
    const x = ingredient(item, p.serves / r.serves);
    return `<li><label><input type="checkbox" data-have="${i}" ${p.have.includes(i) ? "checked" : ""}>
      <span class="ing"><b>${esc(x.qty)}</b> ${esc(x.name)}${x.note ? `<small>${esc(x.note)}</small>` : ""}</span></label></li>`;
  }).join("")}</ul>`;
}

/* ---------- Shared bits ---------- */
const dish = r => r.photo
  ? `<div class="dish photo"><img src="${esc(r.photo)}" alt=""></div>`
  : `<div class="dish">${ART(r.art)}</div>`;
function lastCooked(r) {
  if (!cooked[r.id]) return "";
  const midnight = t => new Date(t).setHours(0, 0, 0, 0);
  const days = Math.round((midnight(Date.now()) - midnight(cooked[r.id])) / 864e5);
  return days <= 0 ? "Cooked today" : days === 1 ? "Cooked yesterday" : `Cooked ${days} days ago`;
}
const duration = m => [m >= 60 && `${Math.floor(m / 60)} hr`, m % 60 && `${m % 60} min`].filter(Boolean).join(" ");
const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const video = s => s ? `<section class="video" aria-labelledby="source-title"><h2 id="source-title">Watch the video</h2>
  <p class="source">${link(s.url, s.title)}<br>${esc(s.by)}${s.recipe ? `<br>${link(s.recipe[1], s.recipe[0])}` : ""}</p></section>` : "";
const buttons = ids => `<ul class="practice">${ids.map(byId).filter(Boolean).map(r => `<li><a class="btn line" href="#/${r.id}">${esc(r.title)}</a></li>`).join("")}</ul>`;
const stepOf = s => Array.isArray(s) ? { text: s[0], minutes: s[1] } : { text: s };

/* ---------- Home ---------- */
const QUICK = "20 min or less";
const tags = new Set(RECIPES.flatMap(r => r.tags));
const CUISINES = ["Filipino", "Italian", "Chinese", "Japanese"].filter(c => tags.has(c)); // shown first
const filters = [...new Set(["Anything", ...CUISINES, QUICK, ...tags])];
const matches = r => session.filter === "Anything" || (session.filter === QUICK ? r.minutes <= 20 : r.tags.includes(session.filter));
let picked = null;
let query = "";

function choose() {
  const pool = RECIPES.filter(matches);
  const others = pool.filter(r => r !== picked);
  if (!others.length) return pool[0];
  // Lean towards dishes that have not been cooked in the last three days.
  const rested = others.filter(r => Date.now() - (cooked[r.id] || 0) > 3 * 864e5);
  const from = rested.length ? rested : others;
  return from[Math.floor(Math.random() * from.length)];
}

function home() {
  document.title = "What to cook";
  if (!filters.includes(session.filter)) session.filter = "Anything";
  if (!picked || !matches(picked)) picked = choose();
  app.className = "home";
  app.innerHTML = `
    <header class="top"><div class="top-row"><h1 tabindex="-1">What to cook</h1><a class="btn line" href="#/learn" aria-label="Learn to cook">Learn</a></div>
      <div class="chips" role="group" aria-label="I feel like">${filters.map(f =>
        `<button class="chip" data-filter="${esc(f)}" aria-pressed="${f === session.filter}">${esc(f)}</button>`).join("")}</div>
    </header>
    <main>
      <section id="pick" aria-label="Suggested dish"></section>
      <section class="all" aria-labelledby="all-title">
        <div class="all-head"><h2 id="all-title">All recipes</h2>
          <input type="search" id="search" placeholder="Dish or ingredient" aria-label="Search by dish or ingredient" autocomplete="off" value="${esc(query)}"></div>
        <div id="list"></div>
      </section>
    </main>`;
  drawPick();
  drawList();
}
function drawPick() {
  const r = picked, only = RECIPES.filter(matches).length < 2;
  document.getElementById("pick").innerHTML = `<div class="pick ${r.color}">
    <div class="pick-art">${dish(r)}</div>
    <div class="pick-text"><h2>${esc(r.title)}</h2><p>${esc(r.summary)}</p>
      <p class="meta">${duration(r.minutes)}${lastCooked(r) ? ` · ${lastCooked(r)}` : ""}</p>
      <div class="actions"><a class="btn solid" href="#/${r.id}">Cook this</a>
      ${only ? "" : `<button class="btn line" data-act="again">Something else</button>`}</div></div></div>`;
}
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); // so "sauteed" finds "Sautéed"
function drawList() {
  const words = plain(query).split(/\s+/).filter(Boolean);
  const found = RECIPES.filter(matches).filter(r => {
    const hay = plain([r.title, r.summary, ...r.tags, ...r.ingredients.map(i => i[2])].join(" "));
    return words.every(w => hay.includes(w));
  });
  document.getElementById("list").innerHTML = found.length
    ? `<ul class="grid">${found.map(r => `<li><a class="card ${r.color}" href="#/${r.id}">${dish(r)}
        <h3>${esc(r.title)}</h3><p class="meta">${duration(r.minutes)}</p></a></li>`).join("")}</ul>`
    : `<div class="empty"><p>Nothing matches${query ? ` “${esc(query)}”` : ""}${session.filter !== "Anything" ? ` in ${esc(session.filter)}` : ""}.</p>
        <button class="btn line" data-act="clear">Show all recipes</button></div>`;
}

/* ---------- Recipe ---------- */
function recipe(r) {
  const p = progress(r);
  document.title = `${r.title} · What to cook`;
  app.className = "recipe";
  app.innerHTML = `
    <header class="hero ${r.color}"><div class="hero-in">
      <a class="back" href="#/">All recipes</a>
      <div class="hero-text"><h1 tabindex="-1">${esc(r.title)}</h1><p>${esc(r.summary)}</p>
        <p class="meta">${duration(r.minutes)} · ${r.tags.map(esc).join(", ")}${lastCooked(r) ? ` · ${lastCooked(r)}` : ""}</p></div>
      ${dish(r)}</div></header>
    <main class="cols">
      <section class="ing-col" aria-labelledby="ing-title">
        <div class="ing-head"><h2 id="ing-title">Ingredients</h2>
          <div class="serves" role="group" aria-label="Servings">
            <button data-serves="-1" aria-label="Fewer servings">−</button><span id="serves"></span>
            <button data-serves="1" aria-label="More servings">+</button></div></div>
        <div id="ings"></div>
        <button class="btn line wide" data-act="copy">Copy what I’m missing</button>
      </section>
      <section aria-labelledby="steps-title"><h2 id="steps-title">Method</h2>
        <ol class="steps">${r.steps.map(s => `<li>${esc(stepOf(s).text)}</li>`).join("")}</ol>
        ${r.chef ? `<aside class="tip"><h3>Chef’s note</h3><p>${esc(r.chef)}</p></aside>` : ""}
        ${r.tip ? `<aside class="tip"><h3>Good to know</h3><p>${esc(r.tip)}</p></aside>` : ""}
        ${r.trivia ? `<aside class="tip"><h3>Trivia</h3>${[].concat(r.trivia).map(t => `<p>${esc(t)}</p>`).join("")}</aside>` : ""}
        ${r.pairs ? `<section class="pairs" aria-labelledby="pairs-title"><h2 id="pairs-title">Goes well with</h2>${buttons(r.pairs)}</section>` : ""}
        ${video(r.source)}
      </section>
    </main>
    <div class="bar"><a class="btn go" href="#/${r.id}/cook">${p.step ? `Continue at step ${p.step + 1}` : "Start cooking"}</a></div>`;
  drawIngredients(r);
}
function drawIngredients(r) {
  const p = progress(r);
  document.getElementById("ings").innerHTML = ingredientList(r);
  document.getElementById("serves").textContent = `${p.serves} serving${p.serves === 1 ? "" : "s"}`;
  document.querySelector('[data-serves="-1"]').disabled = p.serves <= 1;
  document.querySelector('[data-serves="1"]').disabled = p.serves >= 12;
}

/* ---------- Learn ---------- */
function learn() {
  document.title = "Learn to cook";
  app.className = "home";
  app.innerHTML = `
    <header class="top"><a class="back" href="#/">What to cook</a>
      <h1 tabindex="-1">Learn to cook</h1><p>Techniques worth knowing, and why they work.</p></header>
    <main class="all"><ul class="grid lessons">${LESSONS.map(l => `<li><a class="card ${l.color}" href="#/learn/${l.id}">${dish(l)}
      <h2>${esc(l.title)}</h2><p>${esc(l.summary)}</p></a></li>`).join("")}</ul></main>`;
}
function lesson(l) {
  const points = list => `<dl class="points">${list.map(([name, text]) => `<div><dt>${esc(name)}</dt><dd>${esc(text)}</dd></div>`).join("")}</dl>`;
  const practice = (l.practice || []).map(byId).filter(Boolean);
  document.title = `${l.title} · Learn to cook`;
  app.className = "recipe";
  app.innerHTML = `
    <header class="hero ${l.color}"><div class="hero-in">
      <a class="back" href="#/learn">All lessons</a>
      <div class="hero-text"><h1 tabindex="-1">${esc(l.title)}</h1><p>${esc(l.summary)}</p>
        <p class="meta">About ${duration(l.minutes)} to practice</p></div>
      ${dish(l)}</div></header>
    <main class="cols lesson">
      <section class="ing-col" aria-labelledby="need-title"><h2 id="need-title">${esc(l.needTitle)}</h2>
        <ul class="ingredients plain">${l.need.map(i => { const x = ingredient(i, 1); return `<li><b>${esc(x.qty)}</b> ${esc(x.name)}${x.note ? `<small>${esc(x.note)}</small>` : ""}</li>`; }).join("")}</ul></section>
      <div>
        <section aria-labelledby="how-title"><h2 id="how-title">How to do it</h2>
          <ol class="steps">${l.steps.map(t => `<li>${esc(t)}</li>`).join("")}</ol></section>
        <section aria-labelledby="why-title"><h2 id="why-title">Why it works</h2>${points(l.why)}</section>
        ${l.choices ? `<section aria-labelledby="choices-title"><h2 id="choices-title">${esc(l.choicesTitle)}</h2>${points(l.choices)}</section>` : ""}
        ${l.tip ? `<aside class="tip"><h3>Good to know</h3><p>${esc(l.tip)}</p></aside>` : ""}
        ${practice.length ? `<section aria-labelledby="practice-title"><h2 id="practice-title">Use it in</h2>
          ${buttons(l.practice)}</section>` : ""}
        ${video(l.source)}
      </div>
    </main>`;
}

/* ---------- Cook mode: one step at a time ---------- */
function cook(r) {
  const p = progress(r);
  p.step = Math.min(p.step, r.steps.length - 1);
  const s = stepOf(r.steps[p.step]), last = p.step === r.steps.length - 1;
  document.title = `Step ${p.step + 1} · ${r.title}`;
  app.className = `cook ${r.color}`;
  app.innerHTML = `
    <header class="cook-top"><a class="btn line" href="#/${r.id}">Close</a>
      <button class="btn line" data-act="sheet">Ingredients</button></header>
    <div class="track" aria-hidden="true">${r.steps.map((_, i) => `<i class="${i <= p.step ? "on" : ""}"></i>`).join("")}</div>
    <main><h1 tabindex="-1">Step ${p.step + 1} of ${r.steps.length}</h1>
      <p class="now">${esc(s.text)}</p>
      ${s.minutes ? `<button class="btn solid" data-act="timer">Start ${s.minutes} min timer</button>` : ""}</main>
    <nav class="cook-nav" aria-label="Steps">
      <button class="btn line" data-act="prev" ${p.step ? "" : "disabled"}>Back</button>
      <button class="btn solid" data-act="next">${last ? "Finish" : "Next step"}</button></nav>
    <dialog id="sheet" aria-labelledby="sheet-title"><div class="ing-head"><h2 id="sheet-title">Ingredients</h2>
      <button class="btn line" data-act="close-sheet">Close</button></div>
      <p class="meta">For ${p.serves} serving${p.serves === 1 ? "" : "s"}</p>${ingredientList(r)}</dialog>`;
}
function goStep(r, by) {
  const p = progress(r);
  if (p.step + by < 0) return;
  if (p.step + by >= r.steps.length) {
    cooked[r.id] = Date.now();
    save(localStorage, "cooked", cooked);
    delete session.recipes[r.id];
    keep();
    location.hash = `#/${r.id}`;
    live.textContent = `Finished. ${r.title} is marked as cooked today.`;
    return;
  }
  p.step += by;
  keep();
  cook(r);
  focusTitle();
}

/* Keep the screen on while cooking, where the browser allows it. */
let wakeLock = null;
async function updateWakeLock() {
  const want = route().cooking && document.visibilityState === "visible";
  if (want && !wakeLock && navigator.wakeLock) {
    try {
      const lock = await navigator.wakeLock.request("screen");
      lock.addEventListener("release", () => { if (wakeLock === lock) wakeLock = null; });
      wakeLock = lock;
      if (!route().cooking) lock.release();
    } catch { /* low battery or not supported */ }
  } else if (!want && wakeLock) wakeLock.release();
}

/* ---------- Timers: keep running on every page ---------- */
let audio = null;
function unlockAudio() {
  try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch { /* no sound */ }
}
function beep() {
  navigator.vibrate?.([200, 100, 200]);
  if (!audio) return;
  [0, .25].forEach(d => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + d;
    o.frequency.value = 880;
    g.gain.setValueAtTime(.35, t);
    g.gain.exponentialRampToValueAtTime(.001, t + .2);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + .2);
  });
}
function drawTimers() {
  timersEl.innerHTML = session.timers.map((t, i) => `<div class="timer"><a href="#/${t.id}/cook">${esc(t.label)}</a>
    <b></b><button data-stop="${i}" aria-label="Stop timer for ${esc(t.label)}">Stop</button></div>`).join("");
  tick();
}
let lastBeep = 0;
function tick() {
  let ringing = false;
  session.timers.forEach((t, i) => {
    const row = timersEl.children[i], left = Math.max(0, Math.ceil((t.end - Date.now()) / 1000));
    if (!row) return;
    row.querySelector("b").textContent = left ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Time’s up";
    row.classList.toggle("done", !left);
    if (!left) {
      ringing = true;
      if (!t.told) { t.told = true; keep(); live.textContent = `Time’s up: ${t.label}`; }
    }
  });
  if (ringing && Date.now() - lastBeep > 1800) { lastBeep = Date.now(); beep(); }
}
setInterval(tick, 250);

/* ---------- Routing ---------- */
function route() {
  const [, id, mode] = location.hash.split("/");
  const r = byId(id);
  const learning = id === "learn";
  return { r, cooking: !!r && mode === "cook", learning, l: learning && LESSONS.find(x => x.id === mode), home: !r && !learning };
}
const focusTitle = () => app.querySelector("h1")?.focus({ preventScroll: true });
function render() {
  const { r, cooking, learning, l } = route();
  if (cooking) cook(r); else if (r) recipe(r); else if (l) lesson(l); else if (learning) learn(); else home();
  updateWakeLock();
}
let homeScroll = 0;
let wasHome = route().home;
window.addEventListener("scroll", () => { if (wasHome && route().home) homeScroll = scrollY; }, { passive: true });
window.addEventListener("hashchange", () => {
  render();
  wasHome = route().home;
  scrollTo(0, wasHome ? homeScroll : 0);
  focusTitle();
});
document.addEventListener("visibilitychange", updateWakeLock);

/* ---------- Events ---------- */
document.addEventListener("click", async e => {
  const b = e.target.closest("button");
  if (!b) return;
  const { r } = route(), d = b.dataset;
  if (d.filter) {
    session.filter = d.filter; keep();
    app.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    picked = choose(); // a fresh random dish on every tap, even on the same filter
    drawPick(); drawList();
    live.textContent = picked.title;
  } else if (d.serves) {
    const p = progress(r);
    p.serves = Math.min(12, Math.max(1, p.serves + Number(d.serves))); keep();
    drawIngredients(r);
  } else if (d.stop) {
    session.timers.splice(Number(d.stop), 1); keep(); drawTimers();
  } else if (d.act === "again") {
    picked = choose(); drawPick();
    live.textContent = picked.title;
    app.querySelector('[data-act="again"]')?.focus({ preventScroll: true });
  } else if (d.act === "clear") {
    query = ""; session.filter = "Anything"; keep(); home(); focusTitle();
  } else if (d.act === "copy") {
    const p = progress(r);
    const missing = r.ingredients.filter((_, i) => !p.have.includes(i)).map(i => { const x = ingredient(i, p.serves / r.serves); return `${x.qty} ${x.name}`.trim(); });
    let label = "You have everything";
    if (missing.length) {
      try { await navigator.clipboard.writeText(`${r.title}\n${missing.map(m => "- " + m).join("\n")}`); label = `Copied ${missing.length} item${missing.length === 1 ? "" : "s"}`; }
      catch { label = "Couldn’t copy. Check browser permissions"; }
    }
    b.textContent = live.textContent = label;
    setTimeout(() => { b.textContent = "Copy what I’m missing"; }, 2500);
  } else if (d.act === "timer") {
    unlockAudio();
    const p = progress(r), s = stepOf(r.steps[p.step]);
    session.timers.push({ id: r.id, label: `${r.title}, step ${p.step + 1}`, end: Date.now() + s.minutes * 6e4 });
    keep(); drawTimers();
  } else if (d.act === "prev") goStep(r, -1);
  else if (d.act === "next") goStep(r, 1);
  else if (d.act === "sheet") document.getElementById("sheet").showModal();
  else if (d.act === "close-sheet") document.getElementById("sheet").close();
});
document.addEventListener("click", e => { if (e.target.id === "sheet") e.target.close(); });
document.addEventListener("input", e => { if (e.target.id === "search") { query = e.target.value.trim(); drawList(); } });
document.addEventListener("change", e => {
  if (!e.target.dataset.have) return;
  const p = progress(route().r), i = Number(e.target.dataset.have);
  p.have = e.target.checked ? [...p.have, i] : p.have.filter(x => x !== i);
  keep();
});
document.addEventListener("keydown", e => {
  const { r, cooking } = route();
  if (!cooking || document.getElementById("sheet")?.open) return;
  if (e.key === "ArrowRight" && progress(r).step < r.steps.length - 1) goStep(r, 1);
  if (e.key === "ArrowLeft") goStep(r, -1);
});

render();
drawTimers();
