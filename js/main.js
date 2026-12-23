/* וילה מור ולבונה, ספסופה | אתר לדוגמה
   הטקסטים מהדפים שלהם בהפסגה, בטלחופש, בוויקאנד ובמפת ספסופה (../source-text); חוות הדעת מהפסגה.
   הטלפון, הכתובת והמיקום מגוגל מפות. מקור כל תמונה: photo-sources.txt */

const photo = (k) => `img/photos/${k}.jpg`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "058-601-4322",          // מגוגל מפות ומדף הפייסבוק שלהם
  wa: "972586014322",             // אותו מספר; לא אומת שיש בו וואטסאפ
  name: "וילה מור ולבונה",
  lat: 33.01584, lng: 35.44366,   // מהסיכה בגוגל מפות
};

// תמונת הפתיחה: אותו צילום של הבריכה בשלושה אורות
const LIGHTS = ["day", "blue", "green"];
// portrait screens get a tall crop
const heroPhoto = (k) => `img/hero/pool-${k}${matchMedia("(max-aspect-ratio: 1/1)").matches ? "-tall" : ""}.jpg`;

// המפלסים: התיאור מהפסגה, הכיתובים לפי מה שרואים בתמונה
const LEVELS = {
  up: ["הקומה העליונה מכילה 3 חדרי שינה נוספים וחלל פתוח שבמרכזו שולחן סנוקר מפתה.",
    [["snooker-table", "שולחן הסנוקר"], ["snooker-roof", "החלל הפתוח מתחת לגג"], ["snooker-bar", "פינת הסנוקר"], ["room-family", "חדר שינה משפחתי"]]],
  mid: ["המפלס המרכזי מכיל סלון, מטבח, חדר שינה ראשי וחדר נוסף.",
    [["living-dining", "הסלון ופינת האוכל"], ["living-stairs", "המדרגות מהסלון"], ["kitchen", "המטבח"], ["living-sofas", "הסלון"], ["room-wide", "חדר שינה עם אמבטיה"]]],
  low: ["שתי הסוויטות, מתחם ספא משותף עם מבנה סגור ומקורה ובו ג'קוזי ספא ענק, סאונה, פינת ישיבה ובריכה בנויה מקורה ומחוממת. בנוסף תמצאו במפלס הזה פינת BBQ ופינות ישיבה עם ערסלים מפוזרים.",
    [["yard-pool", "מבנה הספא והבריכה"], ["spa-corner", "הספא"], ["pool-turquoise", "הבריכה"], ["suite-kitchen", "סוויטה"], ["yard-night", "הדשא ליד הספא"]]],
};

// הגלריה
const GALLERY = [
  ["pool-violet", "pool"], ["spa-roof", "spa"], ["living-open", "home"], ["suite-candles", "suite"], ["yard-table", "yard"], ["room-rose", "room"], ["pool-day", "pool"],
  ["snooker-table", "play"], ["house-meron", "yard"], ["spa-window", "spa"], ["suite-poppies", "suite"], ["pool-blue", "pool"], ["living-stairs", "home"], ["kids-yard", "yard"],
  ["room-mirror", "room"], ["spa-fruit", "spa"], ["pool-length", "pool"], ["games", "play"], ["suite-rose-bed", "suite"], ["yard-pool", "yard"], ["kitchen", "home"],
  ["room-tub", "room"], ["pool-green", "pool"], ["spa-sauna", "spa"], ["yard-sofas", "yard"], ["suite-tub", "suite"], ["room-chandelier", "room"], ["coffee", "home"],
  ["pool-sofas", "pool"], ["spa-stone", "spa"], ["snooker-bar", "play"], ["suite-table", "suite"], ["yard-lawn", "yard"], ["room-towels", "room"], ["living-dining", "home"],
  ["pool-turquoise", "pool"], ["spa-violet", "spa"], ["suite-lamps", "suite"], ["balcony", "yard"], ["room-family", "room"], ["living-tv", "home"], ["snooker-roof", "play"],
  ["pool-lawn", "pool"], ["spa-jacuzzi", "spa"], ["suite-living", "suite"], ["kids-swing", "yard"], ["room-rose-side", "room"], ["living-sofas", "home"], ["suite-wine", "suite"],
  ["pool-day-wine", "pool"], ["spa-night", "spa"], ["yard-swing", "yard"], ["room-kids", "room"], ["suite-roses", "suite"], ["room-wide", "room"], ["spa-corner", "spa"],
  ["yard-night", "yard"], ["suite-kitchen", "suite"], ["room-black", "room"], ["suite-window", "suite"], ["spa-blue", "spa"], ["yard-path", "yard"], ["room-dresser", "room"],
  ["suite-warm", "suite"], ["room-orchid", "room"], ["suite-bath-door", "suite"], ["room-lamp", "room"], ["suite-shower", "suite"], ["bathroom", "room"], ["suite-red", "suite"],
  ["room-three-beds", "room"], ["suite-pillows", "suite"],
];
const GAL_TABS = [["all", "הכל"], ["pool", "הבריכה"], ["spa", "הספא"], ["yard", "החצר"], ["home", "הסלון והמטבח"], ["room", "החדרים"], ["suite", "הסוויטות"], ["play", "משחקים"]];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;

// ---------- hero intro: the title is written by hand ----------
// The SVG in the h1 holds the Frank Ruhl Libre letters (.ink) and, in a mask, the pen's center lines in writing order:
// right to left, letter by letter: מ ו ר, then ו ל ב ו נ ה (handwriting/waypoints.json lists all 12 strokes).
// Each mask line is drawn in turn at one pen speed, so the letters appear under a glowing pen tip.
(() => {
  document.body.classList.add("opening");
  const root = document.documentElement, svg = $(".hero h1 .hw");
  const ready = () => root.classList.remove("hw-wait");
  if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return ready();
  const ink = svg.querySelector(".ink"), nib = svg.querySelector(".nib");
  const ps = [...svg.querySelectorAll("mask path")], L = ps.map((p) => p.getTotalLength() + 2);
  ps.forEach((p, i) => { p.style.strokeDasharray = `${L[i]} ${L[i]}`; p.style.strokeDashoffset = L[i]; p.style.visibility = "hidden"; });
  ink.setAttribute("mask", "url(#hwMask)"); ready();
  const speed = L.reduce((a, b) => a + b, 0) / 0.95; // font units per second: all strokes in 0.95s
  const seg = []; let t = 0.12, prev = null;
  ps.forEach((p, i) => {
    const a = p.getPointAtLength(0);
    if (prev) { const dt = Math.min(0.08, Math.max(0.025, Math.hypot(a.x - prev.x, a.y - prev.y) / (speed * 3))); seg.push({ from: prev, to: a, t0: t, t1: t + dt }); t += dt; }
    const dt = Math.max(0.05, L[i] / speed); seg.push({ i, t0: t, t1: t + dt }); t += dt;
    prev = p.getPointAtLength(L[i] - 2);
  });
  document.body.style.setProperty("--write", t.toFixed(3) + "s"); // the rest of the hero runs on the same clock (style.css)
  const end = t, ease = (x) => 0.7 * x + 0.3 * (0.5 - 0.5 * Math.cos(Math.PI * x));
  let start = null;
  const frame = (now) => {
    if (start === null) start = now;
    const s = (now - start) / 1000;
    let pt = null, op = 0;
    for (const g of seg) {
      if (s < g.t0) break;
      const k = Math.min(1, (s - g.t0) / (g.t1 - g.t0));
      if (g.i !== undefined) { const p = ps[g.i]; p.style.visibility = "visible"; p.style.strokeDashoffset = L[g.i] * (1 - ease(k)); if (k < 1) { pt = p.getPointAtLength((L[g.i] - 2) * ease(k)); op = 1; } }
      else if (k < 1) { pt = { x: g.from.x + (g.to.x - g.from.x) * k, y: g.from.y + (g.to.y - g.from.y) * k }; op = 0.55; }
    }
    if (pt) { nib.setAttribute("cx", pt.x); nib.setAttribute("cy", pt.y); }
    if (s >= end) op = Math.max(0, 1 - (s - end) / 0.35);
    nib.setAttribute("opacity", op);
    if (s < end + 0.5) requestAnimationFrame(frame); else { nib.remove(); ink.removeAttribute("mask"); }
  };
  requestAnimationFrame(frame);
})();

// ---------- header ----------
const head = $(".head");
const onScroll = () => head.classList.toggle("solid", scrollY > innerHeight * 0.75);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => openDrawer(false);
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") { openDrawer(false); closeLb(); } });

// ---------- the light in the pool ----------
// One frame in three lights. The choice also sets --glow, the color of the lit level in the house drawing (style.css).
(() => {
  const box = $(".hero .slides"), btns = $$(".lights [data-light]"), pics = {};
  LIGHTS.forEach((k) => { const d = document.createElement("div"); d.className = "slide"; pics[k] = d; box.append(d); });
  const load = (k) => { if (!pics[k].style.backgroundImage) pics[k].style.backgroundImage = `url(${heroPhoto(k)})`; };
  let on = "blue", t;
  const go = (k) => {
    on = k; load(k); document.body.dataset.light = k;
    LIGHTS.forEach((x) => pics[x].classList.toggle("on", x === k));
    btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.light === k));
  };
  go("blue");
  addEventListener("load", () => LIGHTS.forEach(load));
  btns.forEach((b) => (b.onclick = () => { clearInterval(t); go(b.dataset.light); }));
  // changes by itself until someone picks a light; rests while the opening is off screen
  if (!reduce) t = setInterval(() => { if (scrollY < innerHeight * 0.7 && !document.hidden) go(LIGHTS[(LIGHTS.indexOf(on) + 1) % LIGHTS.length]); }, 6500);
})();

// ---------- the house, level by level ----------
(() => {
  const box = $(".lv-pic"), txt = $(".lv-txt"), cap = $(".lv-cap"), num = $(".lv-num"), panel = $("#lv-panel");
  const parts = $$(".cut .lv"), tabs = $$(".lv-tabs button");
  // two layers that take turns, so one photo fades into the next
  const layers = [new Image(), new Image()];
  layers.forEach((im) => { im.alt = ""; box.prepend(im); });
  let lv = "low", i = 0, top = 0;
  const show = (n) => {
    const list = LEVELS[lv][1]; i = (n + list.length) % list.length;
    top = 1 - top;
    const im = layers[top], old = layers[1 - top];
    im.onload = () => { if (layers[top] !== im) return; im.classList.add("on"); old.classList.remove("on"); };
    im.src = photo(list[i][0]); im.alt = list[i][1]; old.alt = "";
    cap.textContent = list[i][1]; num.textContent = `${i + 1} / ${list.length}`;
  };
  const pick = (k) => {
    lv = k; txt.textContent = LEVELS[k][0];
    parts.forEach((g) => { const on = g.dataset.lv === k; g.classList.toggle("on", on); g.setAttribute("aria-pressed", on); });
    tabs.forEach((b) => { const on = b.dataset.lv === k; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on) panel.setAttribute("aria-labelledby", b.id); });
    show(0);
  };
  parts.forEach((g) => {
    g.addEventListener("click", () => pick(g.dataset.lv));
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(g.dataset.lv); } });
  });
  tabs.forEach((b, n) => {
    b.onclick = () => pick(b.dataset.lv);
    b.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); const to = tabs[(n + d + tabs.length) % tabs.length]; pick(to.dataset.lv); to.focus();
    });
  });
  $(".prev", box).onclick = () => show(i - 1);
  $(".next", box).onclick = () => show(i + 1);
  let x0 = null;
  box.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx > 0 ? 1 : -1)); x0 = null; });
  pick("low");
})();

// ---------- gallery (tabs) + lightbox ----------
const gal = $(".gal"), FIRST = 9, tabs = $(".gal-tabs"), moreBtn = $("#more");
let shown = GALLERY.map(([k]) => k), expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button role="tab" data-tab="${id}" aria-selected="${i === 0}">${t}<small>${id === "all" ? GALLERY.length : GALLERY.filter((g) => g[1] === id).length}</small></button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלת תמונה"><img src="${photo(k)}" alt="" loading="lazy"></button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("button", tabs).forEach((x) => x.setAttribute("aria-selected", x === b));
  drawGal(b.dataset.tab);
});
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
const lb = $(".lb"), lbImg = $(".lb img"), lbCnt = $(".lb .cnt");
let li = 0, lastFocus;
const showLb = (n) => { li = (n + shown.length) % shown.length; lbImg.src = photo(shown[li]); lbCnt.textContent = `${li + 1} / ${shown.length}`; };
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lastFocus && lastFocus.focus(); }
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; lastFocus = b; showLb(+b.dataset.i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); });
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b> · בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b> · עזיבה: <b>${heDate(cout)}</b> · ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "הזמינו עכשיו" opens the contact card ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), inner = $("#contact .narrow"), home = inner.parentNode;
  let lastFocus = null;
  const open = (from) => {
    lastFocus = from;
    box.appendChild(inner);                       // the same form, moved in: dates and fields stay as filled
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(inner); }, 250);
    lastFocus && lastFocus.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- contact form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const fmt = (v) => (v ? v.split("-").reverse().join(".") : "");
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${fmt(f.get("cin"))}${f.get("cout") ? " עד " + fmt(f.get("cout")) : ""}`);
  if (f.get("guests")) lines.push("מספר אורחים: " + f.get("guests"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "mor-velevona-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

// active link in drawer
const secs = $$("main section[id]");
const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$(".drawer a.l").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach((s) => io2.observe(s));
$("#year").textContent = new Date().getFullYear();
