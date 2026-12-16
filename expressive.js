/* Пробний виразний варіант: у кожної локації свій «живий» ефект */
(() => {
  const R = (a, b) => a + Math.random() * (b - a);
  const ff = (box, n) => { for (let i = 0; i < n; i++) { const s = document.createElement("span"); s.className = "ff";
    s.style.cssText = `left:${R(5,95)}%;top:${R(15,90)}%;--d:${R(5,10)}s;--dl:${-R(0,10)}s;--x:${R(-40,40)|0}px;--y:${R(-70,-20)|0}px`; box.appendChild(s); } };
  const snow = (box, n) => { for (let i = 0; i < n; i++) { const s = document.createElement("span"); s.className = "snow";
    s.style.cssText = `left:${R(0,100)}%;--d:${R(7,14)}s;--dl:${-R(0,14)}s;--s:${R(3,7)}px;--x:${R(-30,30)|0}px`; box.appendChild(s); } };
  const spark = (box, n) => { for (let i = 0; i < n; i++) { const s = document.createElement("span"); s.className = "spark";
    s.innerHTML = '<svg viewBox="-10 -10 20 20"><path d="M0-10 1.8-1.8 10 0 1.8 1.8 0 10-1.8 1.8-10 0-1.8-1.8Z"/></svg>';
    s.style.cssText = `left:${R(4,96)}%;top:${R(8,92)}%;--d:${R(2.5,5)}s;--dl:${-R(0,5)}s;--s:${R(10,22)|0}px`; box.appendChild(s); } };
  const WINGP = "M20 12C16 2 5-1 2 5c-2 5 3 8 8 7-5 2-7 8-3 10 4 1 9-4 13-10Z";
  const fly = (box, n) => { for (let i = 0; i < n; i++) { const s = document.createElement("span"); s.className = "bfly";
    const w = `<svg viewBox="0 0 20 24" preserveAspectRatio="none"><path d="${WINGP}" fill="rgba(255,236,180,.16)" stroke="#E8CB7A" stroke-width=".9"/><path d="M17 11C13 6 8 5 6 7M15 14c-3 2-5 5-5 7" fill="none" stroke="#E8CB7A" stroke-width=".45" opacity=".8"/></svg>`;
    s.innerHTML = `<i class="w l">${w}</i><i class="w r">${w}</i>`;
    s.style.cssText = `left:${R(2,75)}%;top:${R(4,32)}%;--d:${R(14,22)}s;--dl:${-R(0,20)}s;--x:${R(60,150)|0}px;--y:${R(-80,40)|0}px;--f:${R(.35,.55).toFixed(2)}s;--sz:${R(38,48)|0}px`;
    box.appendChild(s); } };
  const mk = (box, cls, css, html = "") => { const s = document.createElement("span"); s.className = cls; s.style.cssText = css; s.innerHTML = html; box.appendChild(s); return s; };
  const LEAF = '<svg viewBox="-10 -14 20 28"><path d="M0-13C7-8 8 4 0 13C-8 4-7-8 0-13Z" fill="rgba(226,194,110,.18)" stroke="#E2C26E" stroke-width=".9"/><path d="M0-11V12M0-3 4-7M0 3-4-1M0 7 3 4" stroke="#E2C26E" stroke-width=".6" fill="none"/></svg>';
  const leaves = (box, n) => { for (let i = 0; i < n; i++) mk(box, "leaf", `left:${R(0,95)}%;--d:${R(9,16)}s;--dl:${-R(0,16)}s;--x:${R(-60,60)|0}px;--r:${R(200,540)|0}deg;--sz:${R(14,22)|0}px`, LEAF); };
  const embers = (box, n) => { for (let i = 0; i < n; i++) mk(box, "ember", `left:${R(30,70)}%;--d:${R(3,6)}s;--dl:${-R(0,6)}s;--x:${R(-70,70)|0}px;--s:${R(3,6)}px`); };
  const bokeh = (box, n) => { const C = ["255,214,120", "255,190,110", "250,230,170", "220,240,190"];
    for (let i = 0; i < n; i++) mk(box, "bokeh", `left:${R(0,95)}%;top:${R(5,90)}%;--d:${R(4,8)}s;--dl:${-R(0,8)}s;--s:${R(14,46)|0}px;--c:${C[i % 4]}`); };
  const rays = box => { for (let i = 0; i < 3; i++) mk(box, "ray", `left:${15 + i * 28}%;--dl:${-i * 2.6}s;--w:${R(40,90)|0}px`); };
  const motes = (box, n) => { for (let i = 0; i < n; i++) mk(box, "mote", `left:${R(0,100)}%;top:${R(0,100)}%;--d:${R(10,18)}s;--dl:${-R(0,18)}s;--x:${R(-50,50)|0}px;--y:${R(-60,60)|0}px;--s:${R(2,4)}px`); };
  const lightpath = box => { const row = document.createElement("div"); row.className = "lpath";
    for (let i = 0; i < 9; i++) mk(row, "lp", `left:${6 + i * 11}%;bottom:${Math.abs(4 - i) * 5}px;--dl:${i * .35}s`); box.appendChild(row); };
  const meteors = (box, n) => { for (let i = 0; i < n; i++) mk(box, "meteor", `left:${R(30,100)}%;top:${R(0,40)}%;--d:${R(5,9)}s;--dl:${-R(0,9)}s`); };
  const gsnow = (box, n) => { for (let i = 0; i < n; i++) mk(box, "gsnow", `left:${R(0,100)}%;--d:${R(8,15)}s;--dl:${-R(0,15)}s;--s:${R(3,6)}px;--x:${R(-40,40)|0}px`); };
  const flowers = (box, n) => { const row = document.createElement("div"); row.className = "flowers";
    for (let i = 0; i < n; i++) { const f = document.createElement("span"); f.className = "flw";
      const p = [0, 72, 144, 216, 288].map(a => `<path d="M0 0C-5-4-5-13 0-16C5-13 5-4 0 0Z" transform="rotate(${a})"/>`).join("");
      f.innerHTML = `<svg viewBox="-20 -20 40 62"><path d="M0 3C1 16-2 28 0 42" stroke="#C9A44E" stroke-width=".9" fill="none"/><path d="M0 28C5 22 10 23 12 19C7 19 3 22 0 28Z" fill="none" stroke="#C9A44E" stroke-width=".8"/><g class="pet">${p}<circle r="2.6"/></g></svg>`;
      f.style.cssText = `left:${(i + .5) * 100 / n}%;--dl:${-i * 1.1}s;--sz:${R(26,34)|0}px`; row.appendChild(f); }
    box.appendChild(row); };
  const FX = {
    brama: h => { snow(h, 34); },                       // сніг
    skrynka: h => { spark(h, 12); motes(h, 14); },      // іскри й пилинки світла
    zayve: h => { flowers(h, 5); ff(h, 5); },           // квіти наливаються світлом, кілька світлячків (листя прибрано – Света)
    galyavyna: h => { bokeh(h, 16); ff(h, 6); },        // теплі вогники-кулі
    perekhrestya: h => { rays(h); motes(h, 18); },      // промені крізь туман
    likhtar: h => { embers(h, 34); },                   // іскри від ліхтаря
    mist: h => { lightpath(h); ff(h, 5); },             // доріжка вогників
    skrynya: h => { spark(h, 8); motes(h, 22); },
    observatoriya: h => { spark(h, 20); meteors(h, 3); }, // мерехтіння й падаючі зорі
  };

  document.querySelectorAll(".head.withsvg").forEach(h => { if (h.querySelector(".w-arch img")) h.classList.add("withimg"); });
  document.querySelectorAll(".head.withimg").forEach(h => {
    h.insertAdjacentHTML("afterbegin", '<div class="mist"></div>');
    const img = h.querySelector("img"), key = img ? (img.getAttribute("src").match(/img\/([a-z]+)/) || [])[1] : "";
    (FX[key] || (x => ff(x, 12)))(h);
  });
  document.querySelectorAll(".final .pgbody").forEach(c => { ff(c, 10); spark(c, 10); });   // фінал: світлячки й золоті іскри
  document.querySelectorAll(".cover .pgbody").forEach(c => {
    const svg = c.querySelector("svg.full");
    if (svg) { const d = svg.querySelector("defs") || svg; d.insertAdjacentHTML("beforeend",
      '<linearGradient id="nightbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F1A1F"/><stop offset=".55" stop-color="#1B2C24"/><stop offset="1" stop-color="#2A3A2C"/></linearGradient>'); }
    const lg = c.closest(".lang"), gold = !!(lg && lg.id === "L-ru");
    if (gold) c.classList.add("cv-gold");
    c.insertAdjacentHTML("beforeend", '<img class="cvimg" alt="" src="img/cover-' + (gold ? "gold" : "blue") + '.jpg"><div class="cvfx"></div>');
    const fx = c.querySelector(".cvfx");
    // зірочки на ліхтариках і місяці (координати в % від картинки)
    [[26,22],[94,25],[11,48],[17,39],[65,52],[49,17],[44,14],[55,10],[51,61],[60,20]].forEach(([x, y], i) =>
      mk(fx, "spark big", `left:${x}%;top:${y}%;--d:${R(2.2,4)}s;--dl:${-R(0,4)}s;--s:${R(14,26)|0}px`, '<svg viewBox="-10 -10 20 20"><path d="M0-10 1.8-1.8 10 0 1.8 1.8 0 10-1.8 1.8-10 0-1.8-1.8Z"/></svg>'));
    spark(c, 12); motes(c, 14);
  });
  document.body.classList.add("cv-blue");
})();
