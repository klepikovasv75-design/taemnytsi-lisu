/* Таємниці лісу · веб-зошит. Дані зберігаються лише на пристрої учасниці (localStorage). */
(() => {
const KEY = "taemnytsi-lisu-2027";
const UI = {
 uk: {toc:"Зміст", close:"Закрити", saved:"Збережено", prev:"← Назад", next:"Далі →", cover:"Обкладинка",
  mydata:"Мої записи", datanote:"Усе, що ти пишеш, зберігається лише на цьому телефоні чи комп’ютері. Ніхто інший його не бачить.",
  pdf:"Зберегти книгу у PDF", backup:"Зберегти записи у файл", restore:"Відкрити записи з файлу", movetitle:"Перенести записи на інший пристрій", movenote:"1) Тут натисни «Зберегти записи у файл». 2) Перешли цей файл собі (пошта, месенджер). 3) На ноутбуці чи іншому телефоні відкрий книгу і натисни «Відкрити записи з файлу». Так само зроби копію про всяк випадок раз на місяць.", delete:"Видалити мої записи",
  photo:"Додати фото", photos:"Додати фото чи картинку",
  homescreen:"Порада: додай книгу на головний екран телефона (у браузері «Поділитися» → «На екран Додому»), так записи зберігатимуться надійніше.",
  delq:"Видалити всі записи?", delt:"Ім’я, оцінки, малюнок і всі відповіді буде стерто з цього пристрою. Повернути їх можна лише з завантаженої копії.",
  cancel:"Скасувати", deleteok:"Видалити", restored:"Записи відновлено.", badfile:"Не вдалося прочитати файл копії.",
  wheeltip:"Торкнися сектора на потрібній висоті або скористайся кнопками нижче.", clear:"Очистити",
  fold:"Загнути куточок", unfold:"Розгорнути", sealed:"Залишено позаду", marked:n=>`Позначено днів: ${n}`, mnote:"Як минув місяць зі звичкою? Що допомогло, що заважало?",
  cardsIntro:"Щомісяця відкривай одну картку навмання. Нехай це буде маленька гра з собою протягом усього року.",
  forecastPh:"Тут з’явиться твій індивідуальний опис 2027 року.", title:"Таємниці лісу", toMap:"Карта подорожі", of:"з", journal:"Книга мандрів", write:"Напиши тут…", filled:(a,b)=>`Заповнено сторінок: ${a} з ${b}`, how:"Як користуватися книгою", hiTitle:"Ласкаво просимо в ліс", hi1:"Пиши просто на сторінках: торкнися рядка – і можна писати. Усе зберігається саме.", hi2:"Записи живуть лише на цьому пристрої. Час від часу завантажуй копію: «Зміст» → «Мої записи».", hi3:"Іди у своєму темпі: гортай кнопками внизу або відкрий будь-яку сторінку через «Зміст».", hiGo:"Почати подорож", prevM:"Попередній місяць", nextM:"Наступний місяць"},
 ru: {toc:"Оглавление", close:"Закрыть", saved:"Сохранено", prev:"← Назад", next:"Далее →", cover:"Обложка",
  mydata:"Мои записи", datanote:"Всё, что ты пишешь, хранится только на этом телефоне или компьютере. Никто другой этого не видит.",
  pdf:"Сохранить книгу в PDF", backup:"Сохранить записи в файл", restore:"Открыть записи из файла", movetitle:"Перенести записи на другое устройство", movenote:"1) Здесь нажми «Сохранить записи в файл». 2) Перешли этот файл себе (почта, мессенджер). 3) На ноутбуке или другом телефоне открой книгу и нажми «Открыть записи из файла». Так же делай копию на всякий случай раз в месяц.", delete:"Удалить мои записи",
  photo:"Добавить фото", photos:"Добавить фото или картинку",
  homescreen:"Совет: добавь книгу на главный экран телефона (в браузере «Поделиться» → «На экран Домой»), так записи будут храниться надёжнее.",
  delq:"Удалить все записи?", delt:"Имя, оценки, рисунок и все ответы будут стёрты с этого устройства. Вернуть их можно только из скачанной копии.",
  cancel:"Отмена", deleteok:"Удалить", restored:"Записи восстановлены.", badfile:"Не удалось прочитать файл копии.",
  wheeltip:"Коснись сектора на нужной высоте или воспользуйся кнопками ниже.", clear:"Очистить",
  fold:"Загнуть уголок", unfold:"Развернуть", sealed:"Оставлено позади", marked:n=>`Отмечено дней: ${n}`, mnote:"Как прошёл месяц с привычкой? Что помогло, что мешало?",
  cardsIntro:"Каждый месяц открывай одну карточку наугад. Пусть это будет маленькая игра с собой в течение всего года.",
  forecastPh:"Здесь появится твоё индивидуальное описание 2027 года.", title:"Тайны леса", toMap:"Карта путешествия", of:"из", journal:"Книга странствий", write:"Напиши здесь…", filled:(a,b)=>`Заполнено страниц: ${a} из ${b}`, how:"Как пользоваться книгой", hiTitle:"Добро пожаловать в лес", hi1:"Пиши прямо на страницах: коснись строки – и можно писать. Всё сохраняется само.", hi2:"Записи хранятся только на этом устройстве. Время от времени скачивай копию: «Оглавление» → «Мои записи».", hi3:"Иди в своём темпе: листай кнопками внизу или открой любую страницу через «Оглавление».", hiGo:"Начать путешествие", prevM:"Предыдущий месяц", nextM:"Следующий месяц"}
};
const COL = ["#AAB5A0","#D7C2C0","#C9B27F","#8F9877","#C9A9A6","#B7C1AC","#D2BE95","#A99BA9"];
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- state ---------- */
const START_HASH = location.hash;
let S = {v:1, lang:"uk", name:"", f:{}, w:Array(8).fill(null), tr:{}, sg:{}, cards:{}, fold:{}, draw:{}, ph:{}, page:0};
try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o && typeof o === "object") S = {...S, ...o}; } catch(e) {}
if (!Array.isArray(S.w) || S.w.length !== 8) S.w = Array(8).fill(null);
let tSave, persisted = false;
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    const el = $("#saved"); el.classList.add("on"); clearTimeout(tSave); tSave = setTimeout(() => el.classList.remove("on"), 1300);
    if (!persisted && navigator.storage && navigator.storage.persist) { persisted = true; navigator.storage.persist().catch(()=>{}); }
  } catch(e) {}
}
const T = k => UI[S.lang][k];

/* ---------- text fields ---------- */
function grow(t) { if (!t.offsetParent) return; t.style.height = "auto"; const lh = parseFloat(getComputedStyle(t).lineHeight) || 36; t.style.height = Math.max((+t.dataset.r || +t.rows || 2) * lh, t.scrollHeight) + "px"; }
function fillFields(root) {
  $$("textarea[data-k], input[data-k]", root).forEach(el => {
    const k = el.dataset.k; el.value = k === "name" ? (S.name || "") : (S.f[k] || "");
    if (el.dataset.w != null && !S.f[k]) { const v = S.w[+el.dataset.w]; el.value = v == null ? "" : String(v); el.classList.toggle("fromw", v != null); }
    if (el.matches("textarea.ln") && !el.closest(".pr")) { const l = el.closest(".lang"); el.placeholder = UI[l ? l.lang : S.lang].write; }
  });
}
document.addEventListener("input", e => {
  const el = e.target; if (!el.dataset || !el.dataset.k || !el.matches("textarea, input:not([type=file])")) return;
  if (el.dataset.w != null) {   // «Зараз (0–10)» у таблиці пов'язане з колесом: число 0–10 змінює оцінку всюди
    const v = el.value.trim(), n = Number(v), i = +el.dataset.w;
    if (v === "") { delete S.f[el.dataset.k]; S.w[i] = null; }
    else if (/^\d{1,2}$/.test(v) && n <= 10) { delete S.f[el.dataset.k]; S.w[i] = n; }
    else S.f[el.dataset.k] = el.value;
    el.classList.remove("fromw"); save(); renderWheels(); return;
  }
  if (el.dataset.k === "name") { S.name = el.value; S.nameAuto = false; setBar(); } else { if (el.value) S.f[el.dataset.k] = el.value; else delete S.f[el.dataset.k]; }
  if (el.tagName === "TEXTAREA") grow(el);
  save();
});

/* ---------- wheel & scores ---------- */
const R = 104, ang = i => (-90 - 22.5 + i * 45) * Math.PI / 180;
const pt = (r, a) => [(r * Math.cos(a)).toFixed(2), (r * Math.sin(a)).toFixed(2)];
function wedge(r1, a0, a1) { const [p1, p2] = [pt(r1, a0), pt(r1, a1)]; return `M0 0L${p1}A${r1} ${r1} 0 0 1 ${p2}Z`; }
function split(name) { const i = name.indexOf(" і ") >= 0 ? name.indexOf(" і ") : name.indexOf(" и "); return i < 0 ? [name] : [name.slice(0, i + 2), name.slice(i + 3)]; }
function wheelSVG(lang) {
  const names = SPHERES[lang]; let h = `<circle r="${R + 3}" fill="#FBF8F2" stroke="#CBA54E" stroke-width="1"/>`;
  for (let i = 0; i < 8; i++) h += `<path d="${wedge(R, ang(i), ang(i + 1))}" fill="${i % 2 ? "#F6ECEA" : "#EEF0E8"}"/>`;
  for (let i = 0; i < 8; i++) { const v = S.w[i] || 0; if (v) h += `<path d="${wedge(R * v / 10, ang(i), ang(i + 1))}" fill="${COL[i]}" opacity=".9"/>`; }
  for (let k = 1; k <= 10; k++) h += `<circle r="${R * k / 10}" fill="none" stroke="${k === 10 ? "#777B5A" : "#C9C1AE"}" stroke-width="${k === 10 || k === 5 ? 1 : .5}"/>`;
  for (let i = 0; i < 8; i++) { const [x, y] = pt(R, ang(i)); h += `<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="#777B5A" stroke-width=".8"/>`; }
  for (let k = 2; k <= 10; k += 2) h += `<text x="2" y="${-R * k / 10 + 8}" font-size="8" fill="#9C9A88">${k}</text>`;
  for (let i = 0; i < 8; i++) {
    const a = ang(i) + Math.PI / 8, c = Math.cos(a), sn = Math.sin(a), [x, y] = pt(R + 20, a), v = S.w[i];
    const anchor = Math.abs(c) < .3 ? "middle" : (c > 0 ? "start" : "end");
    const lines = split(names[i]); if (v != null) lines.push(String(v));
    const n = lines.length, y0 = +y + (sn > .5 ? 14 : sn < -.5 ? -(n - 1) * 20 - 4 : -(n - 1) * 10 + 6);
    h += `<text text-anchor="${anchor}" font-size="17" font-family="Lora" fill="#4A4A3C">` + lines.map((t, j) => `<tspan x="${x}" y="${y0 + j * 20}"${v != null && j === n - 1 ? ' font-family="Cormorant" font-size="24" font-weight="700" fill="#B68E3A"' : ""}>${esc(t)}</tspan>`).join("") + `</text>`;
    const [sx, sy] = pt(R + 4, a); h += `<circle cx="${sx}" cy="${sy}" r="4" fill="${v == null ? "#CBA54E" : COL[i]}" stroke="#CBA54E" stroke-width=".8"/>`;
  }
  return `<svg viewBox="-240 -240 480 480" role="img" aria-label="wheel">${h}<circle r="3" fill="#CBA54E"/></svg>`;
}
function stepper(i) { return `<span class="step"><button data-s="${i}" data-d="-1" aria-label="−">−</button><output data-o="${i}">${S.w[i] ?? "–"}</output><button data-s="${i}" data-d="1" aria-label="+">+</button></span>`; }
function renderWheels() {
  $$(".w-wheel").forEach(w => {
    const lang = w.closest(".lang").lang;
    w.innerHTML = wheelSVG(lang) + `<p class="tip">${esc(UI[lang].wheeltip)}</p><ul class="scores">` +
      SPHERES[lang].map((s, i) => `<li><i class="dot" style="background:${COL[i]}"></i><span>${i + 1}. ${esc(s)}</span>${stepper(i)}</li>`).join("") + `</ul>`;
  });
  $$(".w-score").forEach(s => s.innerHTML = stepper(+s.dataset.s));
  $$("input[data-w]").forEach(el => { if (el === document.activeElement || S.f[el.dataset.k]) return; const v = S.w[+el.dataset.w]; el.value = v == null ? "" : String(v); el.classList.toggle("fromw", v != null); });
}
document.addEventListener("click", e => {
  const svg = e.target.closest(".w-wheel svg");
  if (svg) {
    const r = svg.getBoundingClientRect(), k = 480 / r.width, x = (e.clientX - r.left) * k - 240, y = (e.clientY - r.top) * k - 240, d = Math.hypot(x, y);
    if (d > R + 16) return;
    let a = Math.atan2(y, x) * 180 / Math.PI + 90 + 22.5; if (a < 0) a += 360;
    const i = Math.floor(a / 45) % 8, v = Math.min(10, Math.max(1, Math.ceil(d / R * 10)));
    S.w[i] = (S.w[i] === v && v === 1) ? 0 : v; save(); renderWheels(); return;
  }
  const b = e.target.closest("[data-s]");
  if (b) { const i = +b.dataset.s, cur = S.w[i]; S.w[i] = cur == null ? (+b.dataset.d > 0 ? 1 : 0) : Math.min(10, Math.max(0, cur + +b.dataset.d)); save(); renderWheels(); }
});

/* ---------- map signs ---------- */
function renderSigns() { $$(".w-sign").forEach(s => s.classList.toggle("done", !!S.sg[s.dataset.k])); }
document.addEventListener("click", e => { const s = e.target.closest(".w-sign"); if (!s) return; S.sg[s.dataset.k] = !S.sg[s.dataset.k]; save(); renderSigns(); });
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".w-sign")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", {bubbles:true})); } });

/* ---------- tracker ---------- */
function trackerHTML(t) {
  const k = t.dataset.k, months = t.dataset.months.split("|"), data = S.tr[k] || {};
  const now = new Date(); let m = +(t.dataset.m ?? (now.getFullYear() === 2027 ? now.getMonth() : 0)); t.dataset.m = m;
  const dim = [31,28,31,30,31,30,31,31,30,31,30,31][m], marks = data[m] || [];
  const tabs = months.map((mn, j) => `<button data-tm="${j}" class="${j === m ? "on" : ""}">${esc(mn)}${(data[j] || []).length ? `<i>${data[j].length}</i>` : ""}</button>`).join("");
  // справжній календар 2027: тиждень з понеділка, вихідні виділені
  const lg = t.closest(".lang").lang, wd = lg === "ru" ? ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"] : ["Пн","Вт","Ср","Чт","Пт","Сб","Нд"];
  const first = (new Date(2027, m, 1).getDay() + 6) % 7;
  let days = wd.map((w, i) => `<span class="twd${i > 4 ? " we" : ""}">${w}</span>`).join("") + "<span class=\"tpad\"></span>".repeat(first);
  for (let d = 1; d <= dim; d++) { const we = (first + d - 1) % 7 > 4; days += `<button data-td="${d}" class="${marks.includes(d) ? "on" : ""}${we ? " we" : ""}" aria-pressed="${marks.includes(d)}">${d}</button>`; }
  let pr = "<table>" + months.map((mn, j) => `<tr><td style="text-align:left;width:22mm">${esc(mn)}</td>` + Array.from({length:31}, (_, d) => `<td class="${(data[j] || []).includes(d + 1) ? "x" : ""}"></td>`).join("") + "</tr>").join("") + "</table>";
  const lang = t.closest(".lang").lang;
  const nk = `${k}.m${m}`, notes = months.map((mn, j) => S.f[`${k}.m${j}`] ? `<p><b>${esc(mn)}:</b> ${esc(S.f[`${k}.m${j}`])}</p>` : "").join("");
  return `<div class="tmonths"><button class="tarr" data-tmv="-1" aria-label="${UI[lang].prevM}">‹</button>${tabs}<button class="tarr" data-tmv="1" aria-label="${UI[lang].nextM}">›</button></div><div class="tdays">${days}</div><p class="tsum">${UI[lang].marked(marks.length)}</p>
   <label class="tnote"><span>${esc(UI[lang].mnote)}</span><textarea class="ln" data-k="${nk}" data-r="3" rows="3">${esc(S.f[nk] || "")}</textarea></label><div class="tprint">${pr}${notes ? `<div class="tnotes">${notes}</div>` : ""}</div>`;
}
function renderTrackers() { $$(".w-tracker").forEach(t => t.innerHTML = trackerHTML(t)); $$(".w-tracker textarea").forEach(grow); }
document.addEventListener("click", e => {
  const t = e.target.closest(".w-tracker"); if (!t) return;
  const tv = e.target.closest("[data-tmv]");
  if (tv) { const m = (+t.dataset.m + +tv.dataset.tmv + 12) % 12; $$(`.w-tracker[data-k="${t.dataset.k}"]`).forEach(x => x.dataset.m = m); renderTrackers(); return; }
  const tm = e.target.closest("[data-tm]"), td = e.target.closest("[data-td]");
  if (tm) { $$(`.w-tracker[data-k="${t.dataset.k}"]`).forEach(x => x.dataset.m = tm.dataset.tm); renderTrackers(); }
  if (td && !td.classList.contains("off")) {
    const k = t.dataset.k, m = +t.dataset.m, d = +td.dataset.td; S.tr[k] = S.tr[k] || {}; const a = S.tr[k][m] || [];
    S.tr[k][m] = a.includes(d) ? a.filter(x => x !== d) : [...a, d].sort((p, q) => p - q); save(); renderTrackers();
  }
});

/* ---------- photos ---------- */
function readImage(file, max = 900, q = .78) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas");
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
      x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL("image/jpeg", q)); };
    im.onerror = () => { URL.revokeObjectURL(url); rej(); }; im.src = url;
  });
}
function renderPhotos() {
  $$(".w-photos").forEach(w => {
    const k = w.dataset.k, a = S.ph[k] || [], max = +w.dataset.max || 1, lang = w.closest(".lang").lang;
    w.innerHTML = a.map((src, i) => `<figure><img src="${src}" alt=""><button class="px" data-pi="${i}" aria-label="×">×</button></figure>`).join("") +
      (a.length < max ? `<label class="ib padd"><span>+ ${esc(UI[lang][max > 1 ? "photos" : "photo"])}</span><input type="file" accept="image/*"></label>` : "");
  });
}
document.addEventListener("change", async e => {
  if (e.target.closest(".w-draw")) return;
  const inp = e.target, w = inp.closest(".w-photos"); if (!w || !inp.files || !inp.files[0]) return;
  try { const d = await readImage(inp.files[0]); const k = w.dataset.k; S.ph[k] = [...(S.ph[k] || []), d].slice(0, +w.dataset.max || 1); save(); renderPhotos(); } catch(_) {}
});
document.addEventListener("click", e => { const x = e.target.closest(".w-photos .px"); if (!x) return; const k = x.closest(".w-photos").dataset.k; S.ph[k] = (S.ph[k] || []).filter((_, i) => i !== +x.dataset.pi); if (!S.ph[k].length) delete S.ph[k]; save(); renderPhotos(); });

/* ---------- drawing ---------- */
function setupDraw(box) {
  const lang = box.closest(".lang").lang;
  box.innerHTML = `<canvas width="800" height="600"></canvas><span class="dh">${esc(box.dataset.hint || "")}</span><button class="ib dclear">${esc(UI[lang].clear)}</button>
   <label class="ib dphoto"><span>+ ${esc(UI[lang].photo)}</span><input type="file" accept="image/*"></label>`;
  const cv = $("canvas", box), cx = cv.getContext("2d"), k = box.dataset.k;
  const paint = () => { cx.clearRect(0, 0, 800, 600); if (S.draw[k]) { const im = new Image(); im.onload = () => cx.drawImage(im, 0, 0); im.src = S.draw[k]; } $(".dh", box).hidden = !!S.draw[k]; };
  box._paint = paint; paint();
  let on = false, lx = 0, ly = 0;
  const p = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 800 / r.width, (e.clientY - r.top) * 600 / r.height]; };
  cv.addEventListener("pointerdown", e => { on = true; [lx, ly] = p(e); cv.setPointerCapture(e.pointerId); $(".dh", box).hidden = true; });
  cv.addEventListener("pointermove", e => { if (!on) return; const [x, y] = p(e); cx.strokeStyle = "#5d6046"; cx.lineWidth = 4; cx.lineCap = cx.lineJoin = "round"; cx.beginPath(); cx.moveTo(lx, ly); cx.lineTo(x, y); cx.stroke(); [lx, ly] = [x, y]; });
  const end = () => { if (!on) return; on = false; S.draw[k] = cv.toDataURL("image/png"); save(); $$(`.w-draw[data-k="${k}"]`).forEach(b => b !== box && b._paint && b._paint()); };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  $(".dphoto input", box).addEventListener("change", async e => {
    const f = e.target.files[0]; e.target.value = ""; if (!f) return;
    try { const im = new Image(); im.onload = () => { cx.fillStyle = "#fff"; cx.fillRect(0, 0, 800, 600); const s = Math.min(800 / im.width, 600 / im.height);
      cx.drawImage(im, (800 - im.width * s) / 2, (600 - im.height * s) / 2, im.width * s, im.height * s); S.draw[k] = cv.toDataURL("image/jpeg", .8); save();
      $(".dh", box).hidden = true; $$(`.w-draw[data-k="${k}"]`).forEach(b => b !== box && b._paint && b._paint()); };
      im.src = await readImage(f, 1200, .85); } catch(_) {}
  });
  $(".dclear", box).addEventListener("click", () => { delete S.draw[k]; save(); $$(`.w-draw[data-k="${k}"]`).forEach(b => b._paint && b._paint()); });
}

/* ---------- folded corner ---------- */
function setupFold(f) {
  const lang = f.closest(".lang").lang, k = f.dataset.k;
  f.innerHTML = `<div class="fcard"><div class="fq">${esc(f.dataset.q)}</div><textarea class="ln" data-k="${k}" data-r="4" rows="4"></textarea><div class="flap"><i class="seal"><svg viewBox="-12 -12 24 24" width="26" height="26"><path d="M0-11 2.6-2.6 11 0 2.6 2.6 0 11-2.6 2.6-11 0-2.6-2.6Z" fill="#F7F1E2"/></svg></i><span>${esc(UI[lang].sealed)}</span></div></div>
   <p class="fhint">${esc(f.dataset.h)}</p><button class="ib fbtn"></button>`;
  const upd = () => { f.classList.toggle("folded", !!S.fold[k]); $(".fbtn", f).textContent = S.fold[k] ? UI[lang].unfold : UI[lang].fold; };
  f._upd = upd; upd();
  $(".fbtn", f).addEventListener("click", () => { S.fold[k] = !S.fold[k]; save(); $$(".w-fold").forEach(x => x._upd && x._upd()); });
}

/* ---------- surprise cards ---------- */
function starPath(r) { let p = ""; for (let k = 0; k < 8; k++) { const a = Math.PI / 4 * k - Math.PI / 2, rr = k % 2 ? r * .3 : r; p += (k ? "L" : "M") + (rr * Math.cos(a)).toFixed(2) + " " + (rr * Math.sin(a)).toFixed(2); } return p + "Z"; }
const BACK = `<svg viewBox="-50 -50 100 100"><circle r="44" fill="none" stroke="#CBA54E" stroke-width="1"/><circle r="40" fill="none" stroke="#CBA54E" stroke-width=".4"/>` +
  Array.from({length:12}, (_, i) => `<circle cx="${(30 * Math.cos(i * Math.PI / 6)).toFixed(1)}" cy="${(30 * Math.sin(i * Math.PI / 6)).toFixed(1)}" r="1.4" fill="#CBA54E"/>`).join("") +
  `<path d="${starPath(18)}" fill="#CBA54E"/></svg>`;
function renderCards() {
  $$(".w-cards").forEach(w => {
    const k = w.dataset.k, open = S.cards[k] || [], lang = w.closest(".lang").lang;
    $$(".card3", w).forEach(c => c.classList.toggle("open", open.includes(+c.dataset.ci)));
    const intro = w.parentNode.querySelector(".w-cards-intro"); if (intro) intro.textContent = UI[lang].cardsIntro;
  });
}
document.addEventListener("click", e => {
  const c = e.target.closest(".card3"); if (!c) return;
  const k = c.closest(".w-cards").dataset.k, i = +c.dataset.ci, a = S.cards[k] || [];
  S.cards[k] = a.includes(i) ? a.filter(x => x !== i) : [...a, i]; save(); $$(`.w-cards[data-k="${k}"] .card3[data-ci="${i}"]`).forEach(x => x.classList.toggle("open"));
});

/* ---------- forecast ---------- */
function renderForecast() {
  const fmt = t => t.trim().replace(/—/g, "–").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean).map(x =>
    x.length < 60 && !/[.!?…]$/.test(x) ? `<h3 class="fh">${esc(x.replace(/:$/, ""))}</h3>` : `<p>${esc(x).replace(/\n/g, "<br>")}</p>`).join("");
  const igl = t => esc(t).replace(/@([A-Za-z0-9_.]+)/g, '<a class="ig" href="https://www.instagram.com/$1/" target="_blank" rel="noopener">@$1</a>');
  $$(".w-forecast").forEach(f => { const lang = f.closest(".lang").lang; const txt = S.fc && (S.fc[lang] || S.fc.uk || S.fc.ru);
    f.innerHTML = txt ? fmt(txt) : `<p class="ph">${esc(UI[lang].forecastPh)}</p>`;
    // особиста сторінка «Обсерваторії»: підводка, назва рамки, малюнок (з зашифрованого посилання)
    const x = S.fc && S.fc.x && S.fc.x[lang], pg = f.closest(".pgbody");
    if (x && pg) {
      const ins = $$(".head .intro", pg);
      if (x.intro && ins.length) { ins.forEach((p, i) => i ? p.remove() : null); ins[0].outerHTML = x.intro.map(t => `<p class="intro">${igl(t)}</p>`).join(""); }
      const h2 = $(".forecast h2", pg); if (x.frame && h2) h2.textContent = x.frame;
      const wr = $(".deco-wreath", pg); if (x.witch && wr) wr.parentElement.outerHTML = '<div class="witchbox"><img src="img/decor/witch.svg" alt=""></div>';
    }
  });
}

/* ---------- pages & navigation ---------- */
const pagesOf = lang => $$(`#L-${lang} > .pg`);
const pageHas = pg => $$("[data-k]", pg).some(el => { const k = el.dataset.k; return k === "name" ? !!S.name : !!(S.f[k] || S.tr[k] || S.sg[k] || S.draw[k] || (S.cards[k] || []).length || (S.ph[k] || []).length); }) || (!!$(".w-wheel", pg) && S.w.some(v => v != null));
function setBar() {
  const nm = (S.name || "").trim();
  $("#barTitle").textContent = nm ? `${T("journal")}: ${nm}` : T("title");
  document.title = T("title") + " · 2027";
}
function renderTOC() {
  const ps = pagesOf(S.lang); let last = "";
  $("#toc").innerHTML = ps.map((p, i) => {
    let t = p.dataset.title === "cover" ? T("cover") : p.dataset.title;
    const rep = t === last; last = t; if (rep) return "";
    return `<li><a href="#p${i}" data-go="${i}" class="${i === S.page || (ps[S.page] && ps[S.page].dataset.title === t && !rep && i < S.page && ps.slice(i, S.page + 1).every(x => x.dataset.title === t)) ? "cur" : ""} ${pageHas(p) ? "has" : ""}"><i>${i + 1}</i>${esc(t)}</a></li>`;
  }).join("");
  const n = ps.filter(p => p.dataset.title !== "cover" && pageHas(p)).length;
  $("#prog").textContent = T("filled")(n, ps.length - 1);
}
function show(i, scroll = true) {
  const ps = pagesOf(S.lang); i = Math.max(0, Math.min(ps.length - 1, i | 0)); S.page = i;
  $$(".pg.on").forEach(p => p.classList.remove("on")); ps[i].classList.add("on");
  $("#prev").disabled = i === 0; $("#next").disabled = i === ps.length - 1;
  $("#pos").innerHTML = `<span class="pb">☰</span> ${i + 1} ${T("of")} ${ps.length}`;
  $$("textarea", ps[i]).forEach(grow);
  if (scroll) window.scrollTo(0, 0);
  if (location.hash !== "#p" + i) history.replaceState(null, "", "#p" + i);
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {}
}
function setLang(l) {
  S.lang = l; document.documentElement.lang = l;
  if (S.nameAuto && S.ln && S.ln[l]) S.name = S.ln[l];   // ім'я з особистого посилання – мовою зошита
  $("#L-uk").hidden = l !== "uk"; $("#L-ru").hidden = l !== "ru";
  $$(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === l));
  $$("[data-hl]").forEach(b => b.classList.toggle("on", b.dataset.hl === l));
  $$("[data-ui]").forEach(el => { if (!el.closest(".lang")) el.textContent = T(el.dataset.ui); });
  $("#prev").textContent = T("prev"); $("#next").textContent = T("next");
  fillFields($(`#L-${l}`)); setBar(); show(S.page, false);
}
$$(".langs button").forEach(b => b.addEventListener("click", () => { setLang(b.dataset.lang); save(); }));
$("#prev").onclick = () => show(S.page - 1); $("#next").onclick = () => show(S.page + 1);
addEventListener("hashchange", () => { const m = location.hash.match(/^#p(\d+)$/); if (m && +m[1] !== S.page) show(+m[1]); });
document.addEventListener("keydown", e => { if (e.target.closest("input, textarea, [contenteditable]")) return; if (e.key === "ArrowRight") show(S.page + 1); if (e.key === "ArrowLeft") show(S.page - 1); });

/* ---------- drawer & data ---------- */
const openDr = () => { renderTOC(); $("#drawer").classList.add("on"); $("#veil").classList.add("on"); };
const closeAll = () => { $("#drawer").classList.remove("on"); $$(".modal").forEach(m => m.classList.remove("on")); $("#veil").classList.remove("on"); };
const modal = id => { $("#drawer").classList.remove("on"); $$(".modal").forEach(m => m.classList.toggle("on", m.id === id)); $("#veil").classList.add("on"); };
const msg = t => { $("#msgT").textContent = t; modal("mMsg"); };
$("#menuBtn").onclick = openDr; $("#pos").onclick = openDr; $("#closeDr").onclick = closeAll; $("#veil").onclick = closeAll;
$$("[data-close]").forEach(b => b.onclick = closeAll);
/* на сторінках локацій – посилання назад до карти */
$$(".lang").forEach(L => { const ps = $$(":scope > .pg", L), mi = ps.findIndex(p => p.querySelector(".stop"));
  if (mi < 0) return;
  ps.forEach((p, i) => { const k = p.querySelector(".head .kicker");
    if (i > mi && k && /Локац/.test(k.textContent)) {
      const b = document.createElement("button"); b.className = "tomap"; b.textContent = "← " + UI[L.lang].toMap;
      b.onclick = () => show(mi); p.querySelector(".pgbody").prepend(b); } }); });
/* карта: торкнись локації – перейди до неї */
document.addEventListener("click", e => {
  const st = e.target.closest(".stop"); if (!st || e.target.closest(".w-sign")) return;
  const h = st.querySelector("h3"); if (!h) return;
  const i = pagesOf(S.lang).findIndex(p => p.dataset.title === h.textContent.trim());
  if (i >= 0) show(i);
});
$("#toc").addEventListener("click", e => { const a = e.target.closest("[data-go]"); if (!a) return; e.preventDefault(); closeAll(); show(+a.dataset.go); });
$("#bkBtn").onclick = () => {
  const blob = new Blob([JSON.stringify({app:"taemnytsi-lisu-2027", saved:new Date().toISOString(), data:S}, null, 1)], {type:"application/json"});
  const a = document.createElement("a"); const d = new Date();
  a.href = URL.createObjectURL(blob); a.download = `taemnytsi-lisu-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
};
$("#rsFile").addEventListener("change", async e => {
  const file = e.target.files[0]; e.target.value = ""; if (!file) return;
  try { const o = JSON.parse(await file.text()); const d = o.data || o; if (!d || typeof d.f !== "object") throw 0;
    S = {...S, ...d}; save(); renderAll(); setLang(S.lang); msg(T("restored")); } catch(_) { msg(T("badfile")); }
});
$("#delBtn").onclick = () => modal("mDel");
$("#doDel").onclick = () => { try { localStorage.removeItem(KEY); } catch(_) {} location.hash = ""; location.reload(); };
$("#pdfBtn").onclick = () => { closeAll(); setTimeout(() => window.print(), 300); };
// особиста друкована книга (ім'я + прогноз): f/<id>.<мова>.pdf.bin, зашифрована тим самим ключем, що й посилання
const ub64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const myPdfUrl = l => S.fc && S.fc.id && S.fc.k ? `f/${S.fc.id}.${l}.pdf.bin` : null;
async function checkMyPdf() {
  for (const b of $$(".sv-mine")) {
    const l = b.closest(".lang") ? b.closest(".lang").lang : S.lang, u = myPdfUrl(l);
    if (!u) { b.hidden = true; continue; }
    try { const r = await fetch(u, {method: "HEAD", cache: "no-store"}); b.hidden = !r.ok; } catch (_) { b.hidden = true; }
  }
}
async function getMyPdf(b) {
  const l = b.closest(".lang") ? b.closest(".lang").lang : S.lang, old = b.textContent;
  try {
    b.disabled = true; b.textContent = "…";
    const buf = new Uint8Array(await (await fetch(myPdfUrl(l), {cache: "no-store"})).arrayBuffer());
    const key = await crypto.subtle.importKey("raw", ub64(S.fc.k), "AES-GCM", false, ["decrypt"]);
    const pdf = await crypto.subtle.decrypt({name: "AES-GCM", iv: buf.slice(0, 12)}, key, buf.slice(12));
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([pdf], {type: "application/pdf"}));
    a.download = (l === "ru" ? "Тайны леса" : "Таємниці лісу") + (S.name ? " – " + S.name : "") + ".pdf";
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  } catch (e) { console.warn("my pdf", e); }
  b.disabled = false; b.textContent = old;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (!b) return; if (b.dataset.act === "mypdf") { getMyPdf(b); return; } if (b.dataset.act === "print") $("#pdfBtn").click(); else if (b.dataset.act === "backup") { openDr(); setTimeout(() => { const m = $("#drawer .movebox"); m.scrollIntoView({block: "center"}); m.classList.add("flash"); setTimeout(() => m.classList.remove("flash"), 1600); }, 350); } });
addEventListener("beforeprint", () => {
  $$(".lang").forEach(l => l.classList.toggle("printing", l.id === "L-" + S.lang));
  $$(`#L-${S.lang} textarea`).forEach(t => { let d = t.nextElementSibling; if (!d || !d.classList.contains("pt")) { d = document.createElement("div"); d.className = "pt"; t.after(d); } d.textContent = t.value; });
});

/* ---------- personal link: #f=<id>.<key> ---------- */
async function openPersonal() {
  const m = START_HASH.match(/^#f=([0-9a-f]+)\.([A-Za-z0-9_-]+)$/); if (!m) return;
  try {
    const ub = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
    const r = await fetch(`f/${m[1]}.json`, {cache: "no-store"}); if (!r.ok) throw 0; const o = await r.json();
    const key = await crypto.subtle.importKey("raw", ub(m[2]), "AES-GCM", false, ["decrypt"]);
    const d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: "AES-GCM", iv: ub(o.iv)}, key, ub(o.ct))));
    const isNew = !S.fc || S.fc.id !== m[1];
    S.fc = {uk: d.uk || "", ru: d.ru || "", x: d.x || null, id: m[1], k: m[2]};
    // ім'я з посилання – окремо для кожної мови (name_uk / name_ru); нове посилання завжди ставить своє ім'я
    S.ln = {uk: d.name_uk || d.name || "", ru: d.name_ru || d.name || ""};
    const auto = !S.name || isNew || Object.values(S.ln).includes(S.name) || S.nameAuto;
    if (auto && S.ln[S.lang]) { S.name = S.ln[S.lang]; S.nameAuto = true; }
    save(); fillFields(document); renderForecast(); setBar(); show(0);
  } catch (e) { console.warn('personal link', e); }
}

/* ---------- start ---------- */
function renderAll() { fillFields(document); renderWheels(); renderSigns(); renderTrackers(); renderCards(); renderForecast(); renderPhotos(); $$(".w-draw").forEach(setupDraw); $$(".w-fold").forEach(setupFold); fillFields(document); }
renderAll();
const hm = location.hash.match(/^#p(\d+)$/); if (hm) S.page = +hm[1];
setLang(S.lang === "ru" ? "ru" : "uk");
openPersonal().then(checkMyPdf);
function hi() { modal("mHi"); }
$("#hiGo").onclick = () => { S.seen = 1; save(); closeAll(); };
$$("#mHi [data-hl]").forEach(b => b.onclick = () => { setLang(b.dataset.hl); save(); });
$("#howBtn").onclick = hi;
if (!S.seen) hi();
/* панель «Назад / Далі» ховається, коли гортаєш униз, і повертається, коли вгору або в кінці сторінки */
let lastY = scrollY;
addEventListener("scroll", () => {
  const y = scrollY, nav = $(".nav"), end = y + innerHeight > document.documentElement.scrollHeight - 80;
  if (end || y < 60 || y < lastY - 6) nav.classList.remove("hide"); else if (y > lastY + 6) nav.classList.add("hide");
  lastY = y;
}, {passive: true});
addEventListener("resize", () => $$(".pg.on textarea").forEach(grow));
})();
