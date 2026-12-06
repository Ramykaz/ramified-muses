/* Amazing Family 4 Fun Pack: vocabulary games (unit filters you can blend) and a / an / some / any games. */
(() => {
  const { W, UNITS } = window.JR4;
  const G = window.JR4G;
  const app = document.getElementById("app");

  // ---------- helpers
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[rnd(a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  // ---------- icons (UI only)
  const I = {
    pic: '<path d="M4 6h16v12H4z"/><circle cx="9" cy="10" r="1.6"/><path d="M4 16l5-4 4 3 3-2 4 3"/>',
    find: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    tr: '<path d="M4 7h9M8.5 5v2M6 7c0 3 2 5 5 6M11 7c0 3-2 5-5 7"/><path d="M13 19l3.5-8 3.5 8M14.2 16.5h4.6"/>',
    clue: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    spell: '<path d="M4 18l4-12 4 12M5.5 14h5"/><path d="M14 18V8h3.5a2.5 2.5 0 0 1 0 5H14h4a2.5 2.5 0 0 1 0 5z"/>',
    memory: '<rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="3" y="13" width="8" height="7" rx="1.5"/><rect x="13" y="13" width="8" height="7" rx="1.5"/>',
    speed: '<circle cx="12" cy="13" r="8"/><path d="M12 13l3-3M10 2h4"/>',
    ear: '<path d="M7 10a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 10a2 2 0 0 1 4 0"/>',
    sort: '<path d="M4 6h7v5H4zM13 6h7v5h-7z"/><path d="M12 14v6M9 17l3 3 3-3"/>',
    aan: '<path d="M3 17l3.5-9L10 17M4.3 14h4.4"/><path d="M14 17v-6M14 13a3 3 0 0 1 6 0v4"/>',
    some: '<circle cx="7" cy="9" r="3"/><circle cx="16" cy="8" r="3"/><circle cx="11" cy="16" r="3"/>',
    basket: '<path d="M3 10h18l-2 10H5z"/><path d="M8 10l4-6 4 6"/>',
    fridge: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 9h12M9 5v2M9 12v3"/>',
    build: '<rect x="3" y="14" width="6" height="6" rx="1"/><rect x="10" y="14" width="6" height="6" rx="1"/><rect x="6.5" y="7" width="6" height="6" rx="1"/><path d="M19 8v6M16 11h6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    type: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    again: '<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/>',
    speak: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
    fire: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  };
  const ic = (n, cls) => `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  // ---------- sound
  let soundOn = store.get("jr4p-sound", true), ctx;
  const beep = (notes) => {
    if (!soundOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      let t = ctx.currentTime;
      for (const [f, d] of notes) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.start(t); o.stop(t + d + .02); t += d * .8;
      }
    } catch (e) {}
  };
  const sfx = { ok: () => beep([[660, .1], [880, .16]]), bad: () => beep([[220, .22]]), tap: () => beep([[520, .05]]), win: () => beep([[523, .12], [659, .12], [784, .12], [1047, .3]]) };
  const canSay = "speechSynthesis" in window;
  const say = t => { if (!canSay) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = .85; speechSynthesis.speak(u); } catch (e) {} };

  // ---------- words
  const ABSTRACT = new Set(["now", "today", "yesterday", "tomorrow", "before", "after", "online", "offline", "like", "good idea", "yummy", "hungry", "magic", "smell", "noon", "lesson", "homework", "look", "write", "noise", "walk"]);
  const NOPIC = new Set(["u5f", "u6w", "u7d", "u7e"]);
  const groupName = {};
  for (const u of UNITS) for (const [id, name] of u.cats) groupName[id] = name;
  const ALL = [], seen = new Set();
  for (const x of W) {
    const k = x[1].toLowerCase(); if (seen.has(k)) continue; seen.add(k);
    ALL.push({ g: x[0], u: +x[0][1], w: x[1], pic: x[2], how: x[3], tr: x[4], clue: x[5] });
  }
  const canPic = x => x.pic && !NOPIC.has(x.g) && !ABSTRACT.has(x.w);

  let sel = new Set(store.get("jr4p-units", [1, 2, 3, 4, 5, 6, 7]));
  if (!sel.size) sel = new Set([1, 2, 3, 4, 5, 6, 7]);
  const pool = () => ALL.filter(x => sel.has(x.u));
  const picPool = () => pool().filter(canPic);

  // distractors: same group first (harder), then the rest; no repeated words or pictures
  const others = (ans, list, n, key) => {
    const out = [], used = new Set([ans[key]]), usedPic = new Set([ans.pic]);
    const ok = x => x !== ans && !used.has(x[key]) && !(ans.pic && usedPic.has(x.pic));
    for (const src of [shuffle(list.filter(x => x.g === ans.g)), shuffle(list)]) {
      for (const x of src) { if (out.length >= n) break; if (ok(x)) { out.push(x); used.add(x[key]); if (x.pic) usedPic.add(x.pic); } }
    }
    return out;
  };
  const deck = (list, n) => { let out = []; while (out.length < n && list.length) out = out.concat(shuffle(list)); return out.slice(0, n); };

  // ---------- grammar sentences
  const startsVowelSound = o => o[2] === "an";
  const why = {
    a: o => o[3] || `One thing, and <b>${esc(o[0])}</b> starts with a consonant sound, so we use <b>a</b>.`,
    an: o => o[3] || `One thing, and <b>${esc(o[0])}</b> starts with a vowel sound (a, e, i, o, u), so we use <b>an</b>.`,
  };
  const kindWord = (k, x) => k === "many" ? `<b>${esc(x)}</b> is more than one (plural)` : `<b>${esc(x)}</b> is a thing we can't count`;
  // A sentence: {text with ___, ans, pic, why, w:{wrong: reason}, kind, type}
  const SENT = [];
  const add = (s) => SENT.push(s);
  for (const kind of ["many", "much"]) {
    for (const [x, pic, place, noGot] of G[kind]) {
      const be = kind === "many" ? "are" : "is", neg = kind === "many" ? "aren't" : "isn't", Be = cap(be);
      const kw = kindWord(kind, x);
      const aWrong = { a: `We use <b>a</b> for one thing only. ${kw}.`, an: `We use <b>an</b> for one thing only. ${kw}.` };
      add({ t: `There ${be} ___ ${x} ${place}.`, a: "some", pic, type: "pos", kind, why: `A positive sentence, and ${kw}: use <b>some</b>.`, w: { any: "Any goes in negative sentences and questions. This sentence is positive, so we use <b>some</b>.", ...aWrong } });
      if (!noGot) add({ t: `I've got ___ ${x}.`, a: "some", pic, type: "pos", kind, why: `A positive sentence, and ${kw}: use <b>some</b>.`, w: { any: "Any goes in negative sentences and questions. This sentence is positive, so we use <b>some</b>.", ...aWrong } });
      add({ t: `There ${neg} ___ ${x} ${place}.`, a: "any", pic, type: "neg", kind, why: `A negative sentence (${neg}): use <b>any</b>.`, w: { some: `Some goes in positive sentences. This sentence is negative (${neg}), so we use <b>any</b>.`, ...aWrong } });
      if (!noGot) add({ t: `I haven't got ___ ${x}.`, a: "any", pic, type: "neg", kind, why: "A negative sentence (haven't got): use <b>any</b>.", w: { some: "Some goes in positive sentences. This sentence is negative (haven't got), so we use <b>any</b>.", ...aWrong } });
      add({ t: `${Be} there ___ ${x} ${place}?`, a: "any", pic, type: "q", kind, why: `A question, and ${kw}: use <b>any</b>.`, w: { some: "Some goes in positive sentences. This is a question, so we use <b>any</b>.", ...aWrong } });
      if (!noGot) add({ t: `Have you got ___ ${x}?`, a: "any", pic, type: "q", kind, why: `A question, and ${kw}: use <b>any</b>.`, w: { some: "Some goes in positive sentences. This is a question, so we use <b>any</b>.", ...aWrong } });
    }
  }
  for (const o of G.one) {
    const a = o[2], other = a === "a" ? "an" : "a", n = o[0];
    const w = { [other]: other === "an" ? "We say <b>an</b> only before a vowel sound." : "We say <b>a</b> only before a consonant sound.",
      some: `It is only one ${esc(n)}. For one thing we use a or an, not some.`, any: `It is only one ${esc(n)}. For one thing we use a or an, not any.` };
    add({ t: `There is ___ ${n} in the picture.`, a, pic: o[1], type: "one", kind: "one", why: why[a](o), w });
    add({ t: `I've got ___ ${n}.`, a, pic: o[1], type: "one", kind: "one", why: why[a](o), w });
    add({ t: `Is there ___ ${n} in the picture?`, a, pic: o[1], type: "one", kind: "one", why: why[a](o) + " Questions about one thing use a or an too.", w });
  }

  // ---------- game packs
  const VOCAB = [
    { id: "picpop", name: "Picture Pop", icon: "pic", col: "c1", desc: "See the picture. Tap the word." },
    { id: "findpic", name: "Find the Picture", icon: "find", col: "c2", desc: "Read the word. Tap the right picture." },
    { id: "listen", name: "Listen and Tap", icon: "ear", col: "c3", desc: "Listen to the word. Tap the picture." },
    { id: "turkish", name: "Turkish Twist", icon: "tr", col: "c4", desc: "Türkçe → English and English → Türkçe." },
    { id: "clue", name: "Clue Detective", icon: "clue", col: "c5", desc: "Read the clue. Which word is it?" },
    { id: "spell", name: "Spell It", icon: "spell", col: "c6", desc: "Tap the letters in the right order." },
    { id: "memory", name: "Memory Match", icon: "memory", col: "c2", desc: "Turn the cards. Find the picture and its word." },
    { id: "speed", name: "Speed Yes or No", icon: "speed", col: "c1", desc: "60 seconds! Is the word right for the picture?" },
    { id: "sort", name: "Word Sort", icon: "sort", col: "c3", desc: "Put each word in the right box." },
  ];
  const GRAM = [
    { id: "aan", name: "A or An?", icon: "aan", col: "c1", desc: "Apple, banana, unicorn… Is it a or an?" },
    { id: "someany", name: "Some or Any?", icon: "some", col: "c2", desc: "Positive, negative or a question?" },
    { id: "mixed", name: "Big Mix", icon: "check", col: "c3", desc: "a, an, some and any all in one game." },
    { id: "basket", name: "Basket Sort", icon: "basket", col: "c4", desc: "Put it in the a, an or some basket." },
    { id: "fridge", name: "Fridge Detective", icon: "fridge", col: "c5", desc: "Look in the fridge. Is there any milk?" },
    { id: "rightwrong", name: "Right or Wrong?", icon: "eye", col: "c6", desc: "Find the mistakes in the sentences." },
    { id: "builder", name: "Sentence Builder", icon: "build", col: "c1", desc: "Put the words in order. One word is extra!" },
    { id: "typeit", name: "Type It", icon: "type", col: "c2", desc: "Write a, an, some or any in the gap." },
  ];
  const PACKS = Object.fromEntries([...VOCAB, ...GRAM].map(p => [p.id, p]));

  // ---------- home
  function home() {
    stopTimer();
    document.title = "Amazing Family 4 Fun Pack";
    app.innerHTML = "";
    const hero = h("section", "hero");
    hero.innerHTML = `<p class="eyebrow">Junior 4 · Amazing Family 4 · Units 1 to 7</p>
      <h1>Fun <em>Pack</em></h1>
      <p class="lede">Choose your units, then pick a game. You can mix units together!</p>`;
    app.append(hero);

    const uBox = h("section", "units");
    uBox.innerHTML = `<div class="units-h"><b>Units</b><span id="ucount"></span></div>`;
    const row = h("div", "chips");
    const allBtn = h("button", "chip all", "All units");
    allBtn.type = "button";
    row.append(allBtn);
    const btns = UNITS.map((u, i) => {
      const b = h("button", "chip", `<b>${i + 1}</b><span>${esc(u.name.split(" · ")[1])}</span>`);
      b.type = "button"; b.dataset.u = i + 1; row.append(b); return b;
    });
    uBox.append(row);
    app.append(uBox);
    const sync = () => {
      btns.forEach(b => b.setAttribute("aria-pressed", sel.has(+b.dataset.u)));
      allBtn.setAttribute("aria-pressed", sel.size === 7);
      const n = pool().length;
      uBox.querySelector("#ucount").textContent = sel.size === 7 ? `All units · ${n} words` : `Unit${sel.size > 1 ? "s" : ""} ${[...sel].sort().join(" + ")} · ${n} words`;
      store.set("jr4p-units", [...sel]);
    };
    btns.forEach(b => b.onclick = () => {
      const u = +b.dataset.u;
      if (sel.size === 7) sel = new Set([u]);          // from "all", the first tap picks one unit
      else if (sel.has(u)) { if (sel.size > 1) sel.delete(u); }
      else sel.add(u);
      sfx.tap(); sync();
    });
    allBtn.onclick = () => { sel = new Set([1, 2, 3, 4, 5, 6, 7]); sfx.tap(); sync(); };
    sync();
    const tip = h("p", "tip", "Tap a unit to play only that unit. Tap more units to mix them.");
    uBox.append(tip);

    const sec = (title, sub, list) => {
      const s = h("section", "packs");
      s.innerHTML = `<div class="sec-h"><h2>${title}</h2><p>${sub}</p></div>`;
      const grid = h("div", "grid");
      for (const p of list) {
        const c = h("button", "pack " + p.col, `<span class="pk-i">${ic(p.icon)}</span><span class="pk-t"><b>${esc(p.name)}</b><span>${esc(p.desc)}</span></span>`);
        c.type = "button"; c.onclick = () => start(p.id); grid.append(c);
      }
      s.append(grid); return s;
    };
    app.append(sec("Vocabulary games", "These games use the words from the units you chose.", VOCAB));
    const g = sec("a, an, some, any", "Grammar games with lots of practice. They use food, animals and things from all the units.", GRAM);
    const lesson = h("button", "pack lesson", `<span class="pk-i">${ic("book")}</span><span class="pk-t"><b>Mini lesson first</b><span>How do we use a, an, some and any?</span></span>`);
    lesson.type = "button"; lesson.onclick = () => showLesson();
    g.querySelector(".grid").prepend(lesson);
    app.append(g);
    window.scrollTo(0, 0);
  }

  function showLesson(back) {
    stopTimer();
    app.innerHTML = "";
    const top = gameTop("Mini lesson", null, back);
    app.append(top.el);
    const L = h("section", "lesson-card");
    L.innerHTML = `
      <div class="rule r1"><h3><span class="tag">a</span><span class="tag">an</span> one thing</h3>
        <p><b>an</b> before a vowel sound: <b>a, e, i, o, u</b></p>
        <div class="ex"><span>🍎 an apple</span><span>🥚 an egg</span><span>🐘 an elephant</span><span>🦉 an owl</span><span>☂️ an umbrella</span></div>
        <p><b>a</b> before other sounds</p>
        <div class="ex"><span>🍌 a banana</span><span>🥕 a carrot</span><span>🐻 a bear</span><span>🍕 a pizza</span></div>
        <p class="note">Be careful! <b>a unicorn</b> 🦄 (you-nicorn) and <b>a big apple</b> 🍎 (big starts with b).</p></div>
      <div class="rule r2"><h3><span class="tag">some</span> positive sentences</h3>
        <p>For more than one thing, or things we can't count (milk, bread, water).</p>
        <div class="ex"><span>🥚 There are some eggs.</span><span>🥛 There is some milk.</span><span>🍪 I've got some cookies.</span></div></div>
      <div class="rule r3"><h3><span class="tag">any</span> negatives and questions</h3>
        <div class="ex"><span>🧀 There isn't any cheese.</span><span>🍎 There aren't any apples.</span><span>🍯 Is there any honey?</span><span>🫒 Are there any olives?</span></div>
        <p class="note">One thing in a question? Use a or an: <b>Is there an apple?</b></p></div>
      <div class="rule r4"><h3>Count it or not?</h3>
        <div class="two"><div><b>We can count</b><p>apple → apples, egg → eggs, carrot → carrots</p><p>is <b>a/an</b> + one, <b>are some/any</b> + many</p></div>
        <div><b>We can't count</b><p>milk, water, bread, cheese, juice, honey, rice</p><p><b>is some / isn't any</b>, never a or an</p></div></div></div>`;
    app.append(L);
    const go = h("div", "end-btns");
    const p1 = h("button", "btn primary", `Play A or An? ${ic("next")}`); p1.onclick = () => start("aan");
    const p2 = h("button", "btn primary", `Play Some or Any? ${ic("next")}`); p2.onclick = () => start("someany");
    go.append(p1, p2); app.append(go);
    window.scrollTo(0, 0);
  }

  // ---------- game frame
  let timer = null;
  const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
  function gameTop(title, id, onBack) {
    const el = h("div", "gtop");
    const b = h("button", "iconbtn", ic("back")); b.type = "button"; b.setAttribute("aria-label", "Back to the games");
    b.onclick = onBack || home;
    const t = h("div", "gtitle", `<b>${esc(title)}</b><span class="gsub"></span>`);
    const st = h("div", "gstat", "");
    el.append(b, t, st);
    return { el, sub: t.querySelector(".gsub"), stat: st };
  }
  const statHTML = (score, streak) => `<span class="pill">${ic("star", "gold")}${score}</span>` + (streak >= 2 ? `<span class="pill hot">${ic("fire")}${streak}</span>` : "");

  // A round of question objects. Each q: {top (html), opts:[{html, ok, label}], cols, after(okBool, chosen) -> html, say, onShow}
  function runRound(id, qs, opts = {}) {
    stopTimer();
    const pack = PACKS[id];
    let i = 0, score = 0, streak = 0, best = 0; const miss = [];
    app.innerHTML = "";
    const top = gameTop(pack.name, id);
    app.append(top.el);
    const bar = h("div", "progress", "<i></i>"); app.append(bar);
    const stage = h("section", "stage"); app.append(stage);
    if (opts.head) app.insertBefore(opts.head, stage);
    const show = () => {
      if (i >= qs.length) return finish(id, score, qs.length, miss, best);
      const q = qs[i];
      top.sub.textContent = `${i + 1} of ${qs.length}`;
      top.stat.innerHTML = statHTML(score, streak);
      bar.firstChild.style.width = (i / qs.length * 100) + "%";
      stage.innerHTML = ""; delete stage.dataset.done;
      const card = h("div", "qcard");
      card.innerHTML = q.top;
      stage.append(card);
      if (q.say) { const sp = h("button", "iconbtn say", ic("speak")); sp.type = "button"; sp.setAttribute("aria-label", "Listen"); sp.onclick = () => say(q.say); card.append(sp); }
      const fb = h("div", "fb"); fb.hidden = true;
      const done = (ok, chosenLabel) => {
        if (ok) { score++; streak++; best = Math.max(best, streak); sfx.ok(); }
        else { streak = 0; sfx.bad(); miss.push(q.review || q.top); }
        top.stat.innerHTML = statHTML(score, streak);
        fb.className = "fb " + (ok ? "good" : "bad");
        fb.innerHTML = `<div class="fb-h">${ic(ok ? "check" : "x")}<b>${ok ? pick(["Great!", "Well done!", "Super!", "Yes!", "Brilliant!", "Correct!"]) : "Oops!"}</b></div><div class="fb-b">${q.after(ok, chosenLabel)}</div>`;
        const nx = h("button", "btn primary next", (i + 1 < qs.length ? "Next" : "See my stars") + " " + ic("next"));
        nx.type = "button"; nx.onclick = () => { i++; show(); };
        fb.append(nx); fb.hidden = false;
        setTimeout(() => { nx.focus({ preventScroll: true }); fb.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 30);
        if (q.sayAfter) say(q.sayAfter);
      };
      if (q.custom) q.custom(stage, done);
      else {
        const grid = h("div", "opts " + (q.cols || ""));
        for (const o of q.opts) {
          const b = h("button", "opt", o.html); b.type = "button";
          b.onclick = () => {
            if (grid.dataset.done) return; grid.dataset.done = 1;
            [...grid.children].forEach((c, k) => { if (q.opts[k].ok) c.classList.add("right"); });
            if (!o.ok) b.classList.add("wrong");
            done(o.ok, o.label);
          };
          grid.append(b);
        }
        stage.append(grid);
      }
      stage.append(fb);
      if (q.onShow) q.onShow();
    };
    show();
  }

  function finish(id, score, total, miss, best, extra) {
    stopTimer();
    const pct = total ? score / total : 0;
    const stars = extra && extra.stars != null ? extra.stars : pct >= .9 ? 3 : pct >= .6 ? 2 : pct > 0 ? 1 : 0;
    app.innerHTML = "";
    const pack = PACKS[id];
    const top = gameTop(pack.name, id); app.append(top.el);
    const box = h("section", "end");
    box.innerHTML = `<div class="stars">${[0, 1, 2].map(k => `<span class="${k < stars ? "on" : ""}">${ic("star")}</span>`).join("")}</div>
      <h2>${stars === 3 ? "Amazing!" : stars === 2 ? "Great job!" : "Good try!"}</h2>
      <p class="big">${extra && extra.line ? extra.line : `${score} out of ${total}`}</p>
      ${best >= 3 ? `<p class="muted">Best streak: ${best} in a row</p>` : ""}`;
    app.append(box);
    if (miss && miss.length) {
      const r = h("details", "review");
      r.innerHTML = `<summary>Look again (${miss.length})</summary>`;
      const list = h("div", "rev-list");
      for (const m of miss) list.append(h("div", "rev", m));
      r.append(list); app.append(r);
    }
    const btns = h("div", "end-btns");
    const a = h("button", "btn primary", `${ic("again")} Play again`); a.type = "button"; a.onclick = () => start(id);
    const b = h("button", "btn", `${ic("home")} All games`); b.type = "button"; b.onclick = home;
    btns.append(a, b); app.append(btns);
    if (stars >= 2) { sfx.win(); confetti(); }
    window.scrollTo(0, 0);
  }

  // ---------- vocabulary questions
  const pic = x => `<span class="emo">${x.pic}</span>`;
  const trLine = x => `<span class="tr">${esc(x.w)} = ${esc(x.tr)}</span>`;
  const review = x => `<span class="rv-pic">${x.pic && canPic(x) ? x.pic : ""}</span><b>${esc(x.w)}</b> <span class="muted">${esc(x.tr)}</span>`;

  const V = {
    picpop() {
      const L = picPool();
      return deck(L, 10).map(x => {
        const o = shuffle([x, ...others(x, L, 3, "w")]);
        return { top: `<p class="ask">What's this?</p>${pic(x)}${x.how === "-" ? `<p class="hint">${esc(x.clue)}</p>` : ""}`, cols: "c2", opts: o.map(y => ({ html: esc(y.w), ok: y === x, label: y.w })), after: () => trLine(x), sayAfter: x.w, review: review(x) };
      });
    },
    findpic() {
      const L = picPool();
      return deck(L, 10).map(x => {
        const o = shuffle([x, ...others(x, L, 3, "w")]);
        return { top: `<p class="ask">Find the picture</p><p class="word">${esc(x.w)}</p>`, say: x.w, cols: "c4 pics", opts: o.map(y => ({ html: `<span class="emo sm">${y.pic}</span>`, ok: y === x, label: y.w })), after: (ok, c) => (ok ? "" : `You chose <b>${esc(c)}</b>. `) + trLine(x), review: review(x) };
      });
    },
    listen() {
      const L = picPool();
      return deck(L, 10).map(x => {
        const o = shuffle([x, ...others(x, L, 3, "w")]);
        return { top: `<p class="ask">Listen and tap the picture</p><button class="bigsay" type="button" data-w="${esc(x.w)}">${ic("speak")}<span>Play the word</span></button>${canSay ? "" : `<p class="word">${esc(x.w)}</p>`}`,
          onShow() { const b = app.querySelector(".bigsay"); b.onclick = () => say(x.w); setTimeout(() => say(x.w), 250); },
          cols: "c4 pics", opts: o.map(y => ({ html: `<span class="emo sm">${y.pic}</span>`, ok: y === x, label: y.w })), after: () => trLine(x), review: review(x) };
      });
    },
    turkish() {
      const L = pool().filter(x => x.tr);
      return deck(L, 10).map((x, k) => {
        const o = shuffle([x, ...others(x, L, 3, k % 2 ? "tr" : "w")]);
        if (k % 2 === 0) return { top: `<p class="ask">How do you say it in English?</p><p class="word tr-w">${esc(x.tr)}</p>`, cols: "c2", opts: o.map(y => ({ html: esc(y.w), ok: y === x, label: y.w })), after: () => (canPic(x) ? `<span class="emo xs">${x.pic}</span> ` : "") + trLine(x), sayAfter: x.w, review: review(x) };
        return { top: `<p class="ask">What is it in Turkish?</p><p class="word">${esc(x.w)}</p>`, say: x.w, cols: "c2", opts: o.map(y => ({ html: esc(y.tr), ok: y === x, label: y.tr })), after: () => (canPic(x) ? `<span class="emo xs">${x.pic}</span> ` : "") + trLine(x), review: review(x) };
      });
    },
    clue() {
      const L = pool().filter(x => x.clue);
      return deck(L, 10).map(x => {
        const o = shuffle([x, ...others(x, L, 3, "w")]);
        return { top: `<p class="ask">Clue Detective</p><p class="clue">${esc(x.clue)}</p>`, cols: "c2", opts: o.map(y => ({ html: esc(y.w), ok: y === x, label: y.w })), after: () => (canPic(x) ? `<span class="emo xs">${x.pic}</span> ` : "") + trLine(x), sayAfter: x.w, review: review(x) };
      });
    },
    spell() {
      let L = pool().filter(x => /^[a-z ]+$/i.test(x.w) && x.w.replace(/ /g, "").length <= 11 && x.w.replace(/ /g, "").length >= 3);
      return deck(L, 8).map(x => ({
        top: `<p class="ask">Spell it!</p>${canPic(x) ? pic(x) : `<p class="clue">${esc(x.clue)}</p>`}<p class="hint">${esc(x.tr)}</p>`, say: x.w, review: review(x),
        after: ok => (ok ? "No mistakes! " : "") + trLine(x),
        custom(stage, done) {
          const target = x.w.toLowerCase(), letters = [...target].filter(c => c !== " ");
          let pos = 0, errs = 0;
          const slots = h("div", "slots");
          for (const c of target) slots.append(h("span", c === " " ? "gap" : "slot", ""));
          const tiles = h("div", "tiles");
          shuffle(letters.map((c, k) => ({ c, k }))).forEach(t => {
            const b = h("button", "tile", esc(t.c)); b.type = "button";
            b.onclick = () => {
              if (b.disabled || stage.dataset.done) return;
              if (t.c === letters[pos]) {
                b.disabled = true; b.classList.add("used");
                const s = [...slots.querySelectorAll(".slot")][pos]; s.textContent = t.c; s.classList.add("in");
                pos++; sfx.tap();
                if (pos === letters.length) { stage.dataset.done = 1; slots.classList.add(errs ? "ok2" : "ok"); done(errs === 0); }
              } else {
                errs++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); sfx.bad();
                if (errs >= 3) { const s = [...slots.querySelectorAll(".slot")][pos]; s.classList.add("peek"); s.textContent = letters[pos]; }
              }
            };
            tiles.append(b);
          });
          stage.append(slots, tiles);
        },
      }));
    },
  };

  function memory() {
    stopTimer();
    const L = picPool(); const picked = [], usedPic = new Set();
    for (const x of shuffle(L)) { if (picked.length >= 6) break; if (!usedPic.has(x.pic)) { picked.push(x); usedPic.add(x.pic); } }
    const cards = shuffle(picked.flatMap((x, k) => [{ k, html: `<span class="emo sm">${x.pic}</span>` }, { k, html: `<span class="mw">${esc(x.w)}</span>` }]));
    app.innerHTML = "";
    const top = gameTop("Memory Match", "memory"); app.append(top.el);
    let tries = 0, found = 0, open = [], lock = false;
    const upd = () => { top.sub.textContent = `${found} of ${picked.length} pairs`; top.stat.innerHTML = `<span class="pill">${ic("memory")}${tries}</span>`; };
    upd();
    const grid = h("div", "mem");
    cards.forEach(c => {
      const b = h("button", "mcard", `<span class="back">${ic("star")}</span><span class="front">${c.html}</span>`); b.type = "button";
      b.onclick = () => {
        if (lock || b.classList.contains("open")) return;
        b.classList.add("open"); open.push([b, c]); sfx.tap();
        if (open.length === 2) {
          tries++; lock = true;
          const [[b1, c1], [b2, c2]] = open;
          if (c1.k === c2.k) {
            setTimeout(() => { b1.classList.add("match"); b2.classList.add("match"); found++; sfx.ok(); say(picked[c1.k].w); open = []; lock = false; upd();
              if (found === picked.length) setTimeout(() => finish("memory", found, picked.length, [], 0, { stars: tries <= 9 ? 3 : tries <= 13 ? 2 : 1, line: `All ${picked.length} pairs in ${tries} tries` }), 700); }, 350);
          } else setTimeout(() => { b1.classList.remove("open"); b2.classList.remove("open"); open = []; lock = false; upd(); }, 900);
          upd();
        }
      };
      grid.append(b);
    });
    app.append(grid);
    const list = h("p", "tip center", "Find each picture and its word.");
    app.append(list);
    window.scrollTo(0, 0);
  }

  function speed() {
    stopTimer();
    const L = picPool();
    app.innerHTML = "";
    const top = gameTop("Speed Yes or No", "speed"); app.append(top.el);
    const bar = h("div", "progress time", "<i></i>"); app.append(bar);
    const stage = h("section", "stage"); app.append(stage);
    let score = 0, wrongN = 0, streak = 0, best = 0, left = 60; const miss = [];
    const intro = h("div", "qcard", `<p class="ask">60 seconds!</p><p class="clue">Look at the picture and the word. Tap <b>Yes</b> if they match and <b>No</b> if they don't.</p>`);
    const go = h("button", "btn primary next", `Start ${ic("next")}`); go.type = "button";
    stage.append(intro, go);
    go.onclick = () => {
      let q;
      const nextQ = () => {
        const x = pick(L), match = Math.random() < .5;
        const y = match ? x : (others(x, L, 1, "w")[0] || x);
        q = { x, y, match: y === x };
        stage.innerHTML = "";
        const card = h("div", "qcard flash", `${pic(x)}<p class="word">${esc(y.w)}</p>`);
        const row = h("div", "opts c2 yn");
        const yes = h("button", "opt yes", `${ic("check")} Yes`), no = h("button", "opt no", `${ic("x")} No`);
        yes.type = no.type = "button";
        const ans = v => {
          if (v === q.match) { score++; streak++; best = Math.max(best, streak); sfx.ok(); }
          else { wrongN++; streak = 0; sfx.bad(); miss.push(review(q.x) + (q.match ? "" : ` <span class="muted">(not ${esc(q.y.w)})</span>`)); }
          top.stat.innerHTML = statHTML(score, streak);
          nextQ();
        };
        yes.onclick = () => ans(true); no.onclick = () => ans(false);
        row.append(yes, no); stage.append(card, row);
      };
      top.stat.innerHTML = statHTML(0, 0);
      nextQ();
      timer = setInterval(() => {
        left--; top.sub.textContent = `${left} s`;
        bar.firstChild.style.width = ((60 - left) / 60 * 100) + "%";
        if (left <= 0) { const t = score + wrongN; finish("speed", score, t, miss, best, { stars: score >= 25 && wrongN <= 3 ? 3 : score >= 15 ? 2 : 1, line: `${score} right, ${wrongN} wrong` }); }
      }, 1000);
      top.sub.textContent = `${left} s`;
    };
    window.scrollTo(0, 0);
  }

  function sortGame() {
    const P = pool();
    const groups = [...new Set(P.map(x => x.g))].filter(g => P.filter(x => x.g === g).length >= 3);
    const gs = shuffle(groups).slice(0, groups.length >= 3 && Math.random() < .5 ? 3 : 2);
    const items = deck(P.filter(x => gs.includes(x.g)), 12);
    const qs = items.map(x => ({
      top: `<p class="ask">Which box?</p>${canPic(x) ? pic(x) : ""}<p class="word">${esc(x.w)}</p>`, say: x.w, cols: gs.length === 3 ? "c3 bins" : "c2 bins",
      opts: gs.map(g => ({ html: `${ic("basket")}<span>${esc(groupName[g])}</span>`, ok: g === x.g, label: groupName[g] })),
      after: () => `<b>${esc(x.w)}</b> goes in <b>${esc(groupName[x.g])}</b>. ` + trLine(x), review: review(x) + ` <span class="muted">→ ${esc(groupName[x.g])}</span>`,
    }));
    runRound("sort", qs);
  }

  // ---------- grammar questions
  const fill = (t, w) => esc(t).replace("___", `<u>${esc(w)}</u>`);
  const gap = t => esc(t).replace("___", `<span class="gapw">?</span>`);
  const gq = (s, choices) => ({
    top: `<span class="emo sm">${s.pic}</span><p class="sent">${gap(s.t)}</p>`, cols: choices.length === 4 ? "c4 words" : "c2 words",
    opts: choices.map(c => ({ html: `<b>${c}</b>`, ok: c === s.a, label: c })),
    after: (ok, c) => `<p class="sent sm">${fill(s.t, s.a)}</p>` + (ok ? s.why : (s.w[c] || "") + " " + s.why),
    review: `<span class="rv-pic">${s.pic}</span>${fill(s.t, s.a)}`,
  });
  const balanced = (list, n, keyFn) => { // spread over types so no one kind takes over
    const by = {}; for (const s of list) (by[keyFn(s)] = by[keyFn(s)] || []).push(s);
    const keys = Object.keys(by), out = []; const bags = keys.map(k => shuffle(by[k]));
    let k = 0; while (out.length < n) { const b = bags[k % bags.length]; if (b.length) out.push(b.pop()); k++; if (bags.every(b => !b.length)) break; }
    return shuffle(out);
  };
  const GR = {
    aan() {
      const anL = shuffle(G.one.filter(o => o[2] === "an")), aL = shuffle(G.one.filter(o => o[2] === "a"));
      const traps = shuffle(G.one.filter(o => o[3])).slice(0, 2);
      const list = shuffle([...traps, ...anL.filter(o => !o[3]).slice(0, 5), ...aL.filter(o => !o[3]).slice(0, 5)]);
      return list.map(o => ({
        top: `<span class="emo">${o[1]}</span><p class="sent"><span class="gapw">?</span> ${esc(o[0])}</p>`, cols: "c2 words",
        opts: ["a", "an"].map(c => ({ html: `<b>${c}</b>`, ok: c === o[2], label: c })),
        after: () => `<p class="sent sm">${o[2]} ${esc(o[0])}</p>` + why[o[2]](o), sayAfter: `${o[2]} ${o[0]}`,
        review: `<span class="rv-pic">${o[1]}</span><b>${o[2]} ${esc(o[0])}</b>`,
      }));
    },
    someany() { return balanced(SENT.filter(s => s.kind !== "one"), 12, s => s.type + s.kind).map(s => gq(s, ["some", "any"])); },
    mixed() { return balanced(SENT, 14, s => s.kind === "one" ? s.a : s.type).map(s => gq(s, ["a", "an", "some", "any"])); },
    basket() {
      const one = shuffle(G.one.filter(o => !o[3])), many = shuffle(G.many), much = shuffle(G.much);
      const one1 = (o) => ({ w: o[0], pic: o[1], a: o[2], kind: "one", o });
      const many2 = many.filter(o => o[0] !== "fish" && o[0] !== "sheep");
      const items = shuffle([...one.filter(o => o[2] === "a").slice(0, 3).map(one1), ...one.filter(o => o[2] === "an").slice(0, 3).map(one1),
        ...many2.slice(0, 3).map(o => ({ w: o[0], pic: o[1], a: "some", kind: "many" })), ...much.slice(0, 3).map(o => ({ w: o[0], pic: o[1], a: "some", kind: "much" }))]);
      return items.map(x => ({
        top: `<p class="ask">Which basket?</p><span class="emo">${x.pic}</span><p class="word">${esc(x.w)}</p>`, cols: "c3 bins",
        opts: ["a", "an", "some"].map(c => ({ html: `${ic("basket")}<span><b>${c}</b> ...</span>`, ok: c === x.a, label: c })),
        after: () => `<p class="sent sm">${x.a} ${esc(x.w)}</p>` + (x.kind === "one" ? why[x.a](x.o) : x.kind === "many" ? `<b>${esc(x.w)}</b> is more than one, so <b>some ${esc(x.w)}</b>. Not a or an.` : `We can't count <b>${esc(x.w)}</b>, so <b>some ${esc(x.w)}</b>. Never a or an.`),
        review: `<span class="rv-pic">${x.pic}</span><b>${x.a} ${esc(x.w)}</b>`,
      }));
    },
    rightwrong() {
      return balanced(SENT, 12, s => s.type).map(s => {
        const right = Math.random() < .5;
        const choices = s.kind === "one" ? ["a", "an", "some"].filter(c => c !== s.a) : (s.a === "some" ? ["any", "a"] : ["some", "a"]);
        const shown = right ? s.a : choices[rnd(choices.length)];
        return {
          top: `<span class="emo sm">${s.pic}</span><p class="sent">${fill(s.t, shown)}</p><p class="ask">Is this sentence right?</p>`, cols: "c2 yn",
          opts: [{ html: `${ic("check")} Right`, ok: right, label: "right" }, { html: `${ic("x")} Wrong`, ok: !right, label: "wrong" }],
          after: () => right ? `Yes, it's right! ${s.why}` : `It's wrong. <b>${shown}</b> is not right here.<p class="sent sm">${fill(s.t, s.a)}</p>${s.w[shown] || s.why}`,
          review: `<span class="rv-pic">${s.pic}</span>${fill(s.t, s.a)}`,
        };
      });
    },
    builder() {
      return balanced(SENT, 8, s => s.type).map(s => {
        const full = s.t.replace("___", s.a);
        const words = full.split(" ");
        const wrongW = s.kind === "one" ? (s.a === "a" ? "an" : "a") : (s.a === "some" ? "any" : "some");
        return {
          top: `<span class="emo sm">${s.pic}</span><p class="ask">Make the sentence. One word is extra!</p>`, review: `<span class="rv-pic">${s.pic}</span>${esc(full)}`,
          after: (ok) => (ok ? "" : `<p class="sent sm">${esc(full)}</p>`) + s.why + ` The extra word was <b>${wrongW}</b>.`,
          custom(stage, done) {
            const line = h("div", "line"), tiles = h("div", "tiles words");
            const placed = [];
            const all = shuffle([...words.map(w => ({ w })), { w: wrongW, extra: 1 }]);
            const ctl = h("div", "ctl");
            const undo = h("button", "btn", `${ic("undo")} Undo`), check = h("button", "btn primary", `${ic("check")} Check`);
            undo.type = check.type = "button"; check.disabled = true;
            const draw = () => {
              line.innerHTML = placed.length ? "" : `<span class="ph">Tap the words…</span>`;
              placed.forEach(p => line.append(h("span", "lw", esc(p.t.w))));
              check.disabled = placed.length !== words.length;
            };
            all.forEach(t => {
              const b = h("button", "tile wtile", esc(t.w)); b.type = "button";
              b.onclick = () => { if (stage.dataset.done || b.disabled || placed.length >= words.length) return; b.disabled = true; b.classList.add("used"); placed.push({ t, b }); sfx.tap(); draw(); };
              tiles.append(b);
            });
            undo.onclick = () => { if (stage.dataset.done) return; const p = placed.pop(); if (p) { p.b.disabled = false; p.b.classList.remove("used"); draw(); } };
            check.onclick = () => {
              if (stage.dataset.done) return; stage.dataset.done = 1;
              const ok = placed.map(p => p.t.w).join(" ") === full;
              line.classList.add(ok ? "ok" : "no"); undo.disabled = check.disabled = true;
              done(ok);
            };
            ctl.append(undo, check);
            draw();
            stage.append(line, tiles, ctl);
          },
        };
      });
    },
    typeit() {
      let showCh = store.get("jr4p-typech", false);
      return balanced(SENT, 12, s => s.kind === "one" ? s.a : s.type).map(s => ({
        top: `<span class="emo sm">${s.pic}</span><p class="sent">${gap(s.t)}</p>`, review: `<span class="rv-pic">${s.pic}</span>${fill(s.t, s.a)}`,
        after: (ok, c) => `<p class="sent sm">${fill(s.t, s.a)}</p>` + (ok ? s.why : (s.w[c] ? s.w[c] + " " : (c ? `<b>${esc(c)}</b> is not right here. ` : "")) + s.why),
        custom(stage, done) {
          const f = h("form", "typeform");
          f.innerHTML = `<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="a, an, some or any" aria-label="Your answer" enterkeyhint="done"><button class="btn primary" type="submit">${ic("check")} Check</button>`;
          const inp = f.querySelector("input");
          const tg = h("button", "link-btn", ""); tg.type = "button";
          const ch = h("div", "chips small");
          ["a", "an", "some", "any"].forEach(c => { const b = h("button", "chip", c); b.type = "button"; b.onclick = () => { inp.value = c; inp.focus(); }; ch.append(b); });
          const sync = () => { ch.hidden = !showCh; tg.innerHTML = `${ic("eye")} ${showCh ? "Hide the choices" : "Show the choices"}`; };
          tg.onclick = () => { showCh = !showCh; store.set("jr4p-typech", showCh); sync(); };
          sync();
          f.onsubmit = e => {
            e.preventDefault(); if (stage.dataset.done) return;
            const v = inp.value.trim().toLowerCase().replace(/[^a-z]/g, "");
            if (!v) { inp.focus(); return; }
            stage.dataset.done = 1; inp.disabled = true; f.querySelector("button").disabled = true;
            inp.classList.add(v === s.a ? "ok" : "no");
            done(v === s.a, v);
          };
          stage.append(f, tg, ch);
          setTimeout(() => inp.focus({ preventScroll: true }), 50);
        },
      }));
    },
  };

  function fridge() {
    const F = shuffle(G.fridge);
    const inside = F.slice(0, 7), out = F.slice(7);
    const head = h("div", "fridge");
    head.innerHTML = `<div class="fr-h">${ic("fridge")}<b>What's in the fridge?</b></div><div class="fr-in">${inside.map(x => `<span class="fr-it"><span class="emo xs">${x[2] ? x[1].repeat(3) : x[1]}</span><small>${esc(x[0])}</small></span>`).join("")}</div>`;
    const qItems = shuffle([...shuffle(inside).slice(0, 5).map(x => [x, true]), ...shuffle(out).slice(0, 5).map(x => [x, false])]);
    const qs = qItems.map(([x, has], k) => {
      const many = !!x[2], n = x[0];
      const shortA = many ? (has ? "Yes, there are." : "No, there aren't.") : (has ? "Yes, there is." : "No, there isn't.");
      const fullA = many ? (has ? `There are some ${n}.` : `There aren't any ${n}.`) : (has ? `There is some ${n}.` : `There isn't any ${n}.`);
      const where = has ? "is in the fridge" : "is not in the fridge";
      const whyMany = many ? `<b>${esc(n)}</b> is more than one, so <b>are / aren't</b>.` : `We can't count <b>${esc(n)}</b>, so <b>is / isn't</b>.`;
      if (k % 2 === 0) {
        const q = many ? `Are there any ${n}?` : `Is there any ${n}?`;
        return { top: `<span class="emo sm">${x[1]}</span><p class="sent">${esc(q)}</p>`, cols: "c2 words",
          opts: ["Yes, there is.", "No, there isn't.", "Yes, there are.", "No, there aren't."].map(c => ({ html: esc(c), ok: c === shortA, label: c })),
          after: () => `The ${esc(n)} ${where}. ${whyMany}<p class="sent sm">${esc(q)} ${esc(shortA)}</p>`, review: `<span class="rv-pic">${x[1]}</span>${esc(q)} <b>${esc(shortA)}</b>` };
      }
      return { top: `<span class="emo sm">${x[1]}</span><p class="sent">There <span class="gapw">?</span> ${esc(n)} in the fridge.</p>`, cols: "c2 words",
        opts: ["is some", "isn't any", "are some", "aren't any"].map(c => ({ html: esc(c), ok: fullA.startsWith("There " + c), label: c })),
        after: () => `The ${esc(n)} ${where}. ${whyMany} ${has ? "Positive: <b>some</b>." : "Negative: <b>any</b>."}<p class="sent sm">${esc(fullA.replace(".", ""))} in the fridge.</p>`, review: `<span class="rv-pic">${x[1]}</span>${esc(fullA)}` };
    });
    runRound("fridge", qs, { head });
  }

  // ---------- start
  function start(id) {
    sfx.tap();
    if (id === "memory") return memory();
    if (id === "speed") return speed();
    if (id === "sort") return sortGame();
    if (id === "fridge") return fridge();
    if (V[id]) return runRound(id, V[id]());
    if (GR[id]) return runRound(id, GR[id]());
  }

  // ---------- confetti
  function confetti() {
    const c = document.getElementById("confetti"); if (!c) return;
    const x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight; c.hidden = false;
    const cols = ["#E2725B", "#1A8A8F", "#7C5CBF", "#E39B2B", "#C9A84C", "#5E8C4F"];
    const ps = Array.from({ length: 120 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, r: 4 + Math.random() * 5, vy: 2 + Math.random() * 3, vx: -1 + Math.random() * 2, a: Math.random() * 6, col: pick(cols) }));
    let f = 0;
    const tick = () => { x.clearRect(0, 0, c.width, c.height); for (const p of ps) { p.x += p.vx; p.y += p.vy; p.a += .1; x.fillStyle = p.col; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); } if (++f < 150) requestAnimationFrame(tick); else { x.clearRect(0, 0, c.width, c.height); c.hidden = true; } };
    tick();
  }

  // ---------- top tools
  const sb = document.getElementById("soundBtn");
  const syncSound = () => { sb.innerHTML = ic(soundOn ? "speak" : "mute"); sb.setAttribute("aria-label", soundOn ? "Sound on" : "Sound off"); sb.setAttribute("aria-pressed", soundOn); };
  sb.onclick = () => { soundOn = !soundOn; store.set("jr4p-sound", soundOn); syncSound(); if (soundOn) sfx.tap(); };
  syncSound();
  document.getElementById("brand").onclick = e => { e.preventDefault(); home(); };
  window.__jr4 = { SENT, ALL, start, home, sel: () => sel };
  home();
})();
