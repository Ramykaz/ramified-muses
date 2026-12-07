/* Picture Speaking: a grid of pictures; each opens with a timer and the tips underneath */
(() => {
  "use strict";
  const P = window.PICS, app = document.getElementById("app");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const IC = {
    look: '<circle cx="12" cy="12" r="3"/><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>',
    act: '<path d="M13 4l-2 6h5l-6 10 2-7H7z"/>',
    scale: '<path d="M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 13V9M10 2h4"/>',
    shuffle: '<path d="M3 7h4c5 0 5 10 10 10h4M3 17h4c2 0 3-1.5 4-3.5M17 7h4M18 4l3 3-3 3M18 14l3 3-3 3M13 9.5c1-1.5 2-2.5 4-2.5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    words: '<path d="M4 7h16M4 12h10M4 17h13"/>',
    ask: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
  };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
  const STEPS = [
    ["look", "1. What is it?", "Say the place and the people or things. <i>In this picture I can see… / There is / There are…</i>"],
    ["act", "2. What is happening?", "Use the present continuous. <i>A drone is carrying a box. People are…</i>"],
    ["scale", "3. Good and bad", "One advantage, one disadvantage. <i>One advantage is that… On the other hand…</i>"],
    ["me", "4. You", "Your opinion or experience. <i>In my opinion… / I would… / Last year I…</i>"],
  ];
  let filter = "All";
  let timer = null, left = 0;
  const stop = () => { if (timer) clearInterval(timer); timer = null; };

  function home() {
    stop(); document.title = "Picture Speaking";
    const tags = ["All", "Tech", "Life"];
    app.innerHTML = `
      <section class="hero"><div class="eyebrow">B1 Final Revision · Speaking</div>
        <h1>Talk about the <em>picture</em></h1>
        <p class="lede">${P.length} pictures to describe, like the speaking part of the exam. Open a picture, talk for one or two minutes, then use the tips under it.</p></section>
      <section class="card steps"><h2>The easy way: 4 steps for any picture</h2><div class="step-grid">${STEPS.map(([i, t, d]) => `<div class="step">${ic(i)}<b>${t}</b><span>${d}</span></div>`).join("")}</div></section>
      <div class="filters" role="group" aria-label="Show pictures">${tags.map(t => `<button class="btn${t === filter ? " on" : ""}" data-t="${t}" type="button">${t === "All" ? "All pictures" : t === "Tech" ? "Technology" : "Everyday life"}</button>`).join("")}<button class="btn gold" id="rnd" type="button">${ic("shuffle")} Random picture</button></div>
      <div class="pgrid">${P.map((p, i) => filter === "All" || p.tag === filter ? `<a class="pcard" href="#/p/${i + 1}"><img src="pics/${p.id}.svg" alt="" loading="lazy" width="800" height="500"><span><i>${p.tag === "Tech" ? "Technology" : "Everyday life"}</i><b>${i + 1}. ${esc(p.title)}</b></span></a>` : "").join("")}</div>`;
    app.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { filter = b.dataset.t; home(); });
    app.querySelector("#rnd").onclick = () => { location.hash = "#/p/" + (1 + Math.floor(Math.random() * P.length)); };
    scrollTo(0, 0);
  }

  function show(i) {
    stop();
    const p = P[i]; document.title = p.title + " · Picture Speaking";
    const nx = (i + 1) % P.length, pv = (i - 1 + P.length) % P.length;
    app.innerHTML = `
      <div class="ptop"><a class="link" href="#/">← All pictures</a><span class="count">${i + 1} / ${P.length}</span></div>
      <h1 class="ptitle">${esc(p.title)}</h1>
      <figure class="pic"><img src="pics/${p.id}.svg" alt="${esc(p.title)}" width="800" height="500"></figure>
      <p class="task">${esc(p.task)}</p>
      <div class="timer-row"><button class="btn teal" data-s="60" type="button">${ic("clock")} 1 minute</button><button class="btn teal" data-s="120" type="button">${ic("clock")} 2 minutes</button><span class="time" id="time" aria-live="polite"></span></div>
      <div class="nav-row"><a class="btn" href="#/p/${pv + 1}">← Previous</a><button class="btn gold" id="rnd" type="button">${ic("shuffle")} Random</button><a class="btn" href="#/p/${nx + 1}">Next →</a></div>
      <section class="card tip"><h2>${ic("bulb")} The easy way for this picture</h2><ol>${p.easy.map(t => `<li>${t}</li>`).join("")}</ol>
        <p class="steps-mini">${STEPS.map(s => `<span>${s[1]}</span>`).join("")}</p></section>
      <section class="card"><h2>${ic("words")} Words you can use</h2><div class="chips">${p.words.map(w => `<span>${esc(w)}</span>`).join("")}</div></section>
      <section class="card"><h2>${ic("chat")} Start like this</h2><ul class="say">${p.say.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
      <details class="card"><summary>${ic("scale")} Advantages and disadvantages (open after you talk)</summary><div class="two"><div><b>Advantages</b><ul>${p.adv.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div><div><b>Disadvantages</b><ul>${p.dis.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></div></details>
      <section class="card"><h2>${ic("ask")} Ask your partner</h2><ul>${p.ask.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
      <details class="card"><summary>${ic("me")} Example answer (about 1 minute)</summary><p class="model">${esc(p.model)}</p></details>`;
    const out = app.querySelector("#time");
    app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => {
      stop(); left = +b.dataset.s;
      const draw = () => { out.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Time's up!"; out.classList.toggle("up", left <= 0); };
      draw(); timer = setInterval(() => { left--; draw(); if (left <= 0) stop(); }, 1000);
    });
    app.querySelector("#rnd").onclick = () => { let r; do r = Math.floor(Math.random() * P.length); while (r === i && P.length > 1); location.hash = "#/p/" + (r + 1); };
    scrollTo(0, 0);
  }

  function route() { const m = location.hash.match(/^#\/p\/(\d+)/); const i = m ? +m[1] - 1 : -1; if (i >= 0 && i < P.length) show(i); else home(); }
  addEventListener("hashchange", route);
  const fs = document.getElementById("fsBtn");
  if (fs) fs.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); };
  route();
})();
