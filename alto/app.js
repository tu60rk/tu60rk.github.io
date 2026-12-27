const $ = (id) => document.getElementById(id);
const paths = {
  memory:
    "M4 13a5 5 0 0 1 1-8 4 4 0 0 1 7 0 4 4 0 0 1 7 0 5 5 0 0 1 1 8 5 5 0 0 1-8 6 5 5 0 0 1-8-6M12 5v14M8 9q0 3 4 3M16 14q0-3 3-3M5 13l3 2",
  pause: "M8 5v14m8-14v14",
  gear: "M10 3h4l.7 2.4 2 .9 2.3-1 2 3.5-2 2v2.4l2 2-2 3.5-2.3-1-2 .9L14 21h-4l-.7-2.4-2-.9-2.3 1-2-3.5 2-2v-2.4l-2-2 2-3.5 2.3 1 2-.9zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  home: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  inbox: "M3 14L6 4h12l3 10v6H3z M3 14h5l2 3h4l2-3h5",
  plane:
    "M22 3c-1.2-1.2-3.1-.1-4 1L13 9 4 7 2 9l8 4-4 5-3-.2-1 1 4 2 2 2 1-1-.3-3 5-4 4 8 2-2-2-9 5-5c1-1 1-3-.7-3Z",
  rules:
    "M4 6h5m5 0h6M4 18h10m5 0h1M4 12h1m5 0h10 M14 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M10 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M19 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  plug: "M13 8l5-5M16 11l5-5M10 6l8 8M11 7l-6 6q-2 2 1 5t5 1l6-6M6 18l-4 4",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  bell: "M18 9a6 6 0 1 0-12 0C6 15 3 15 3 17h18c0-2-3-2-3-8M10 20q2 3 4 0",
  check: "M4 12l5 5L20 6",
  cal: "M3 6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2z M7 2v5M17 2v5M3 10h18",
  mic: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11v1a7 7 0 0 0 14 0v-1M12 19v3",
  send: "M21 3L3 10l8 3 3 8zM11 13L21 3",
  edit: "M15 5l4 4M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15z",
  close: "M6 6l12 12M6 18L18 6",
  help: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17v.1",
  reset: "M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6",
  hotel: "M4 21V4h11v17M15 10h5v11M2 21h20M8 8h3m-3 4h3m-3 9v-5h3v5",
  shield: "M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6",
  mail: "M3 5h18v14H3z M3 5l9 8 9-8",
  plus: "M12 5v14M5 12h14",
  play: "M8 5l11 7-11 7z",
  chat: "M5 4h14q2 0 2 2v10q0 2-2 2h-9l-5 3v-3q-2 0-2-2V6q0-2 2-2z M8 10h8m-8 4h5",
  pin: "M19 10q0 5-7 12-7-7-7-12a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  star: "M11 2q1 8 9 9-8 1-9 10-1-9-9-10 8-1 9-9zM20 2v5m-2.5-2.5h5",
  eye: "M2 12Q12 -3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  copy: "M9 9h12v12H9z M5 15H3V3h12v2",
};
function i(k, s = 19) {
  let inside = {
    logo: '<path fill="currentColor" d="M12 0c1.7 7.7 4.3 10.3 12 12-7.7 1.7-10.3 4.3-12 12C10.3 16.3 7.7 13.7 0 12 7.7 10.3 10.3 7.7 12 0Z"/><circle cx="12" cy="12" r="2.7" fill="#262455"/>',
    tg: '<circle cx="12" cy="12" r="12" fill="#26a6e2"/><path fill="#fff" d="M5 11.6l13-5.1q1.2-.5.9 1l-2 10q-.2 1-1.2.5L10 14q-.6-.5 0-1l5-4-7 4.1-3-.9q-.8-.3 0-.6Z"/>',
    gmail:
      '<path fill="#4285f4" d="M1 7v12h4V9z"/><path fill="#34a853" d="M19 9v10h4V7z"/><path fill="#ea4335" d="M5 5l7 5 7-5v5l-7 5-7-5z"/><path fill="#b92319" d="M1 7V5q0-3 4 0v5z"/><path fill="#fbbc04" d="M19 5q4-3 4 0v2l-4 3z"/>',
  }[k];
  return (
    '<svg width="' +
    s +
    '" height="' +
    s +
    '" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    (inside ||
      '<path stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="' +
        paths[k] +
        '"/>') +
    "</svg>"
  );
}
const wave =
  '<svg class="wave" viewBox="0 0 700 225" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="l"><stop stop-color="#9582ff" stop-opacity="0"/><stop offset=".46" stop-color="#d5bcff" stop-opacity=".55"/><stop offset=".76" stop-color="#e1dfff"/><stop offset="1" stop-color="#81d4ff"/></linearGradient></defs>' +
  Array.from(
    { length: 50 },
    (_, j) =>
      '<path fill="none" stroke="url(#l)" stroke-width=".92" opacity="' +
      (0.25 + 0.35 * Math.sin(j / 16)) +
      '" d="M-20 ' +
      (97 + j * 3) +
      " C280 " +
      (70 + j * 4) +
      " 302 " +
      (266 - j * 5) +
      " 465 " +
      (110 + j * 0.95) +
      " S625 " +
      (-54 + j * 5.7) +
      " 750 " +
      (36 + j * 2.7) +
      '"/>',
  ).join("") +
  '<g fill="#e1e3ff">' +
  [
    [559, 49, 6],
    [640, 147, 4],
    [474, 47, 3],
    [587, 186, 3],
  ]
    .map(
      ([x, y, r]) =>
        '<path transform="translate(' +
        x +
        " " +
        y +
        ") scale(" +
        r +
        ')" d="M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1-1 0Q-.1-.1 0-1"/>',
    )
    .join("") +
  "</g></svg>";
function london() {
  let bld = (x, y, n, c) =>
    Array.from({ length: n }, (_, j) => {
      let h = 12 + Math.floor((25 * (1 + Math.sin(j * 4.4))) / 2);
      return (
        '<rect fill="' +
        c +
        '" x="' +
        (x + j * 19) +
        '" y="' +
        (y - h) +
        '" width="18" height="' +
        h +
        '"/>'
      );
    }).join("");
  let tower =
    '<g fill="#373a77"><path d="M0 0h24v69H0zM-2 0l4-16L7 0M17 0l5-16L26 0M6 0l6-22L18 0"/><path fill="#72699e" d="M4 0h16v59H4z"/><path fill="#ffc888" d="M6 5h3v10H6zm9 0h3v10h-3zM6 29h3v10H6zm9 0h3v10h-3z"/><path fill="#3c427b" d="M0 19h24v5H0zM3 69V54q9-14 18 0v15z"/></g>';
  return `<div class="city"><svg viewBox="0 0 420 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Лондон. Вечер над Темзой"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#9296ef"/><stop offset=".56" stop-color="#f9bdc2"/><stop offset="1" stop-color="#ffe4ba"/></linearGradient><linearGradient id="river" x2="0" y2="1"><stop stop-color="#aa97cc"/><stop offset="1" stop-color="#7168a8"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0h420v180H0z"/><circle cx="284" cy="92" r="49" fill="#fff1ce"/><path d="M0 64h128q-5-8-27-7-21-19-55 0Q12 50 0 56M202 36h76q-6-4-20-4-13-10-28 0-22-1-28 4M343 52h77V39q-19-6-38 6-29-1-39 7" fill="#fff" opacity=".36"/>
<path stroke="#fff" stroke-dasharray="4 5" fill="none" d="M64 107Q132 35 289 30"/><path fill="#423f80" transform="translate(304 29) rotate(-13)" d="M-16-2l3-1 4 2h6l-7-9 4 .3L4-2l9 .3q7 1.7 0 3.4L4 2l-10 8-4 .4L-3 1h-6l-4 2-3-1 2-2Z"/>
${bld(-10, 147, 24, "#ae88a9")}<g stroke="#906f99" fill="none"><circle cx="145" cy="104" r="34" stroke-width="2"/>${Array.from({ length: 16 }, (_, j) => '<g transform="rotate(' + 22.5 * j + ' 145 104)"><path d="M145 104V70" stroke-width=".55"/><rect x="143" y="68" width="4" height="4" rx="1" fill="#907597"/></g>').join("")}<path d="M135 145l10-41 10 41" stroke-width="3"/></g>
<path fill="#8278ac" d="M199 143l16-78 3 78M338 143l6-52 10-10 9 62M373 142l3-72 9 10 6 62"/>${bld(-12, 153, 24, "#766ba0")}
<path d="M0 148h420v32H0z" fill="url(#river)"/><g stroke="#ffdbbc" stroke-linecap="round" opacity=".78">${Array.from({ length: 12 }, (_, j) => '<path d="M' + (236 + 31 * Math.cos(j * 2.6)) + " " + (150 + j * 2.6) + "h" + (37 + 22 * Math.sin(j * 7)) + '"/>').join("")}</g>
<path d="M126 136 Q208 136 235 85Q289 155 343 85Q370 133 430 135M126 132Q208 132 235 81Q289 151 343 81Q370 129 430 131" stroke="#484a8b" stroke-width="2" fill="none"/>
<path fill="#434479" d="M0 134h420v6H0zM235 92h108v5H235z"/><path fill="#9784ae" d="M235 93h108v1H235z"/>
<g transform="translate(223 80)">${tower}</g><g transform="translate(331 80)">${tower}</g>
<path fill="#303568" d="M0 166V94h9l5-18 6 18 3-4 4 14 18 1V78h3l4-21 4 21h3v45h29v-8l5-6 5 6v8h24l4-18 4 18 23 3 7-12 6 12 12 2v24z"/>
<g fill="#454379"><path d="M65 147V76h-3l6-14h3l6-29 6 29h3l6 14h-3v71z"/><path stroke="#33396a" d="M77 26v14"/><path fill="#68609b" d="M69 100h16v47H69zM67 77h20v20H67z"/><circle cx="77" cy="87" r="8" fill="#ffdfaa"/><path stroke="#463e75" d="M77 80v7l4 2m-9 14v41m5-41v41m5-41v41" stroke-width="1.5"/></g>
<path d="M0 163L188 148v7L0 178zM420 150l-56 4v4l56 5z" fill="#30366d"/>
<path d="M0 166l190-12M329 150l80 1m-393 25 139-13M357 170h63M111 178l82-9" stroke="#575693" stroke-width="3"/><g fill="#ffce91">${Array.from({ length: 16 }, (_, j) => '<rect x="' + (3 + j * 9) + '" y="132" width="3" height="7"/>').join("")}</g></svg></div>`;
}
const flights = [
  [
    "08:15 – 09:45",
    "VLC – LHR · прямой · 2 ч 30 мин",
    "Багаж 23 кг · обмен за 40 €",
    185,
  ],
  [
    "11:10 – 12:45",
    "VLC – LGW · прямой · 2 ч 35 мин",
    "Ручная кладь · без возврата",
    119,
  ],
  [
    "14:35 – 16:05",
    "VLC – LHR · прямой · 2 ч 30 мин",
    "Багаж 23 кг · возврат до вылета",
    240,
  ],
];
const hotels = [
  [
    "Thames House",
    "Вестминстер · 9 минут пешком",
    "Завтрак · отмена до 16 января",
    210,
  ],
  [
    "Southbank Loft",
    "Саут-Банк · 18 минут пешком",
    "Без завтрака · без возврата",
    159,
  ],
  [
    "Abbey Court",
    "Вестминстер · 5 минут пешком",
    "Завтрак · отмена до 17 января",
    265,
  ],
];
const mails = [
  [
    "Елена Воронова",
    "08:45",
    "Бюджет на первый квартал",
    "Елена ждёт вашего решения по смете до 11:00. В новой версии отдельно указаны расходы на командировки.",
    "Илья, добрый день! Направила обновлённую смету на первый квартал. Отдельно вынесла расходы на командировки. Получится посмотреть и ответить до 11:00?",
    [
      "Елена, спасибо. Посмотрю обновлённую смету и вернусь с решением до 11:00.",
      "Елена, спасибо за обновление. Пришлите, пожалуйста, разбивку командировочных по проектам. Это поможет мне принять решение по смете.",
    ],
  ],
  [
    "Максим Орлов",
    "08:20",
    "Встреча в Лондоне",
    "Максим предлагает встретиться 18 января в 15:00 рядом с Вестминстером.",
    "Илья, удобно ли встретиться 18 января в 15:00 по лондонскому времени в нашем офисе в Вестминстере? Могу предложить и утро следующего дня.",
    [
      "Максим, спасибо. Подтверждаю встречу 18 января в 15:00 по лондонскому времени. Пришлите, пожалуйста, точный адрес.",
      "Максим, добрый день! Давайте рассмотрим утро 19 января. Будет удобно в 10:00 по Лондону?",
    ],
  ],
];
const names = ["Совет акционеров", "Проект «Север»", "Акционеры · почта"];
const defaults = () => ({
  log: [],
  model: 0,
  joined: false,
  tone: null,
  timePref: 0,
  hotelPref: 0,
  tgDraft: "",
  draftTone: 1,
  skipTone: false,
  recall: true,
  rules: [
    { id: 0, n: 3, t: 15, on: true },
    { id: 1, n: 1, t: 30, on: false },
    { id: 2, n: 3, t: 15, on: true },
  ],
  sources: [true, false, true],
  ack: false,
  snooze: 0,
  mins: 0,
  drafts: ["", ""],
  f: 0,
  h: 0,
  chosen: false,
  digest: true,
});
let st = defaults(),
  pg = "home",
  filter = "Все",
  timer,
  modal = $("modal");
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const btn = (a, t, ic = "", cl = "") =>
  `<button class="btn ${cl}" data-a="${a}">${ic ? i(ic, 17) : ""}${t}</button>`;
const link = (a, t) => `<button class="click" data-a="${a}">${t}</button>`;
const pair = (n, v) =>
  `<div class="pair"><span class="muted">${n}</span><strong>${v}</strong></div>`;
const tag = (t, c = "", ic = "") =>
  `<span class="pill ${c}">${ic ? i(ic, 14) : ""}${t}</span>`;
const warn = (t) =>
  `<div class="hint">${i("shield", 17)}<span>${t}</span></div>`;
function show(title, html) {
  modal.innerHTML = `<div class="between dtop"><h2 id="modalTitle">${title}</h2><button class="icon" data-a="close" aria-label="Закрыть">${i("close", 22)}</button></div><div class="dcontent">${html}</div>`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function toast(t) {
  clearTimeout(timer);
  $("toast").textContent = t;
  $("toast").className = "toast show";
  timer = setTimeout(() => ($("toast").className = "toast"), 3400);
}
function done(t) {
  modal.close();
  render();
  if (t) toast(t);
}
function go(p) {
  modal.close();
  pg = p;
  filter = "Все";
  render();
  window.scrollTo(0, 0);
}
const clock = (min = st.mins) =>
  String((9 + Math.floor(min / 60)) % 24).padStart(2, "0") +
  ":" +
  String(min % 60).padStart(2, "0");
const important = () => st.sources[0] && st.rules[0].on;
const count = () =>
  Number(important() && !st.ack) +
  (st.sources[2] ? st.drafts.filter((x) => !x).length : 0);
const amount = () => flights[st.f][3] + 2 * hotels[st.h][3];
const brand =
  '<div class="brand">' + i("logo", 31) + "Alto <span>ДЕМО</span></div>";
const nav = [
  ["home", "Сегодня"],
  ["inbox", "Входящие"],
  ["chat", "Ассистент"],
  ["memory", "Память"],
  ["plug", "Настройки"],
];
const active = () => ({ plane: "chat", rules: "plug" })[pg] || pg;
function frame() {
  $("side").innerHTML =
    brand +
    '<div class="navlabel eyebrow">Рабочий день</div>' +
    nav
      .map(
        ([ic, n]) =>
          `<button class="navItem ${active() == ic ? "active" : ""}" data-a="go:${ic}">${i(ic === "plug" ? "gear" : ic, 20)}${n}${ic == "inbox" ? '<span class="num">' + count() + "</span>" : ""}</button>`,
      )
      .join("") +
    `<div class="more"><button class="navItem" data-a="invite">${i("mail")}Первый вход</button><button class="navItem" data-a="help">${i("help")}Как пройти демо</button><button class="navItem" data-a="reset">${i("reset")}Начать заново</button><div class="id"><div class="avatar">ИВ</div><div>Илья Власов<br><small>Руководитель</small></div></div></div>`;
  $("mobile").innerHTML =
    `<div class="mtop">${brand}<div class="row"><button class="icon" aria-label="Как пройти демо" data-a="help">${i("help", 22)}</button><button class="icon" aria-label="Начать заново" data-a="reset">${i("reset", 20)}</button></div></div><div class="mbot">${nav.map(([ic, n]) => `<button class="${active() == ic ? "active" : ""}" data-a="go:${ic}">${i(ic === "plug" ? "gear" : ic, 21)}${n}</button>`).join("")}</div>`;
}
function header(h) {
  return `<header class="head"><div><h1>${h}</h1><div class="date">${i("cal", 16)}Пн, 11 января <span>·</span> ${clock()}</div></div><div class="headerBtns">${pg == "home" && !st.joined ? btn("invite", "Первый вход", "mail", "entrance") : ""}<button class="btn notif" data-a="notifications" aria-label="Уведомления">${i("bell", 20)}${important() && !st.ack ? "<b></b>" : ""}</button></div></header>`;
}
function ask() {
  return `<form class="ask" id="ask"><button class="icon" type="button" aria-label="Диктовка и примеры команд" data-a="mic">${i("mic", 21)}</button><input name="command" aria-label="Команда для Alto" maxlength="400" placeholder="Спросите Alto или задайте правило" autocomplete="off"><button type="submit" class="btn primary" aria-label="Выполнить команду">${i("send", 17)}<span>Спросить</span></button></form>`;
}
function source(ic, name, meta, badge = "") {
  return `<div class="source"><span class="logos ${ic}">${i(ic, 23)}</span><div class="grow"><strong>${name}</strong><div class="tiny">${meta}</div></div>${badge}</div>`;
}
function next() {
  let r = st.rules[0];
  return (
    st.snooze ||
    (Math.floor(st.mins / r.t) < r.n
      ? (Math.floor(st.mins / r.t) + 1) * r.t
      : 0)
  );
}
function pending() {
  return st.ack
    ? "Принято · повторов больше не будет"
    : st.snooze
      ? "Отложено до " + clock(st.snooze)
      : next()
        ? "Следующее напоминание в " + clock(next())
        : "Лимит повторов исчерпан";
}
function critical() {
  if (!important()) return "";
  return `<article class="panel alert">${source("tg", "Совет акционеров", "Telegram · 08:57", st.ack ? tag("Принято", "ok", "check") : st.snooze ? tag("Отложено", "purple", "clock") : tag("Срочно", "red", "bell"))}<h3>Сообщение от акционера</h3><p class="muted">Александр Ветров написал в приоритетный чат.</p><div class="hint ${st.ack ? "good" : ""}">${i(st.ack ? "check" : "clock", 17)}${pending()}</div><div class="actions">${btn("tg", st.tgDraft ? "Черновик" : "Ответить", "edit", "primary")}${st.ack ? btn("unack", "Вернуть", "reset") : btn("ack", "Принято", "check") + link("snooze", "Отложить")}${link("source", "Источник")}</div></article>`;
}
function mailCard(j) {
  if (!st.sources[2]) return "";
  let m = mails[j];
  return `<article class="panel slim">${source("gmail", m[0], "Gmail · " + m[1], st.drafts[j] ? tag("Черновик", "ok", "check") : tag(j ? "Встреча" : "До 11:00", j ? "" : "purple"))}<h3>${m[2]}</h3><p class="muted">${m[3]}</p><div class="actions">${btn("draft:" + j, st.drafts[j] ? "Открыть черновик" : "Подготовить ответ", "edit", "soft")}${link("mail:" + j, "Читать письмо")}</div></article>`;
}
function tripCard() {
  return `<article class="panel travel">${london()}<div class="travelbody"><div class="between"><h3>Лондон</h3>${tag("18–20 янв.", "purple")}</div><div class="tripline">${i("plane", 17)}Валенсия — Лондон</div><div class="tripline">${i("hotel", 17)}${st.chosen ? hotels[st.h][0] : "Вестминстер"} · 2 ночи</div><div class="line" style="margin:15px 0"></div><div class="between"><span class="small">${st.chosen ? "Ваш выбор" : "Перелёт и отель"}</span><strong>${st.chosen ? amount() + " €" : "от 437 €"}</strong></div>${btn("go:plane", st.chosen ? "Посмотреть выбор" : "Сравнить варианты", "", "full")}</div></article>`;
}
function home() {
  let c = count();
  return (
    header("Доброе утро, Илья") +
    `<section class="hero">${wave}<div class="eyebrow">${i("star", 21)} ${st.digest ? "Утренняя сводка" : "Обзор дня"}</div><h2>${c ? "Из 48 сообщений " + (c == 1 ? "одно требует" : c + " требуют") + " внимания" : important() || st.sources[2] ? "Все важные сообщения разобраны" : "Выберите источники для сводки"}</h2>${ask()}</section><div class="grid"><section><div class="titleline"><h2>В фокусе</h2>${link("go:inbox", "Все входящие")}</div><div class="stack">${critical() + mailCard(0) + mailCard(1) || shortcut("go:plug", "plug", "Настроить источники", "Почта и Telegram")}</div></section><section><div class="titleline"><h2>Командировка</h2>${link("go:plane", "Детали")}</div><div class="stack">${tripCard()}<button class="panel tip" data-a="mic"><span class="tileicon">${i("mic", 21)}</span><span class="grow">Настроить одной фразой<small>Попробуйте изменить напоминания</small></span></button>${shortcut("go:memory", "memory", "Память Alto", st.recall ? "Посмотреть свои предпочтения" : "Сейчас на паузе")}</div></section></div>`
  );
}
function inbox() {
  let content =
    (filter != "Почта" ? critical() : "") +
    (filter != "Telegram" ? mailCard(0) + mailCard(1) : "");
  return (
    header("Входящие") +
    `<div class="stack"><div class="row">${["Все", "Telegram", "Почта"].map((f) => '<button class="chip ' + (f == filter ? "active" : "") + '" data-a="filter:' + f + '">' + f + "</button>").join("")}</div><div class="small">Только важные события · 45 обычных сообщений скрыты</div>${content || '<div class="panel empty">Для этого фильтра нет важных сообщений. ' + link("go:plug", "Настроить") + "</div>"}</div>`
  );
}
function trips() {
  return (
    header("Поездка в Лондон") +
    `<div class="stack"><div class="panel tripbanner">${london()}<div><div class="small">18–20 января 2027 · 1 пассажир</div><h2>Валенсия — Лондон</h2><p class="muted">Встреча в Вестминстере 18 января в 15:00. Время местное. Расчёт включает рейс туда и две ночи.</p></div></div><div class="between tripPrefs"><span class="hint">${i("memory", 18)}${
      st.recall
        ? [1, 2]
            .filter((j) => st[memKeys[j]] !== null)
            .map((j) => preferences[j][2][st[memKeys[j]]])
            .join(" · ") || "Нет предпочтений"
        : "Память на паузе"
    }</span>${link("go:memory", "Изменить")}</div><div class="tripopts">${[flights, hotels].map((arr, j) => `<section class="optiongroup"><h3 class="row">${i(j ? "hotel" : "plane")}${j ? "Отель · за ночь" : "Перелёт · в одну сторону"}</h3>${arr.map((v, k) => `<button aria-pressed="${(j ? st.h : st.f) == k}" data-a="${j ? "h" : "f"}:${k}" class="choice ${(j ? st.h : st.f) == k ? "sel" : ""}"><span class="grow"><strong>${v[0]}</strong>${favorite(j, k) ? '<span class="match">По вашим предпочтениям</span>' : ""}<span class="tiny">${v[1]}</span><span class="tiny">${v[2]}</span></span><b>${v[3]} €</b></button>`).join("")}</section>`).join("")}</div>${st.f == 2 ? '<div class="sub" style="color:#a12727;background:#fff0ee">Этот рейс прилетает после встречи в 15:00. Выберите более ранний вылет.</div>' : st.f == 1 ? '<div class="sub">До встречи остаётся 2 ч 15 мин. Проверьте время в пути из Гатвика и запас на паспортный контроль.</div>' : ""}<div class="panel total"><div><div class="small">${flights[st.f][3]} € + 2 × ${hotels[st.h][3]} € · со сборами</div><h2>Итого ${amount()} €</h2></div>${st.f == 2 ? btn("f:0", "Выбрать утренний рейс", "", "primary") : btn("review", st.chosen ? "Маршрут сохранён" : "Проверить выбор", st.chosen ? "check" : "", "primary")}</div>${warn("Цены, рейсы и отели вымышлены. В рабочей версии вы проверяете условия и оплачиваете на сайте поставщика.")}</div>`
  );
}
const sw = (a, v, n) =>
  `<button aria-label="${n}" role="switch" aria-checked="${v}" class="switch ${v ? "on" : ""}" data-a="${a}"><span></span></button>`;
function rules() {
  return (
    header("Правила") +
    `<div class="settings"><section class="hero">${wave}<h2 style="margin-top:0">Как напоминать о важном?</h2>${ask()}<div style="margin-top:14px"><button data-a="mic" style="color:white;font-size:.92rem">Примеры команд</button></div></section>${st.rules.map((r, j) => `<div class="panel"><div class="between"><div class="row">${i(j == 2 ? "gmail" : "tg", 22)}<h3>${names[j]}</h3></div>${tag(!st.sources[j] ? "Нет доступа" : r.on ? "Активно" : "На паузе", st.sources[j] && r.on ? "ok" : "")}</div><p class="muted">${j == 1 ? "Все новые сообщения" : "Сообщения акционеров"} · ${r.n ? r.n + " повт. с интервалом " + r.t + " мин" : "Без повторов"} · до подтверждения</p><div class="actions">${st.sources[j] ? btn("edit:" + j, "Изменить", "edit") + link("toggle:" + j, r.on ? "Приостановить" : "Включить") : btn("go:plug", "Открыть источники", "plug")}</div></div>`).join("")}<div class="panel"><div class="between"><h3>Утренняя сводка</h3>${sw("digest", st.digest, "Утренняя сводка")}</div><p class="muted">По будням в 09:00 · Мадрид · уведомление в Alto</p></div></div>`
  );
}
const models = [
  ["OpenAI API", "Ключ API клиента"],
  ["Claude API", "Ключ API клиента"],
  ["OpenRouter", "Ключ API клиента"],
  ["Ollama", "Локальная модель клиента"],
  ["ChatGPT", "Доступ по подписке нужно проверить"],
];
const tones = ["Кратко", "Деловой стиль", "Подробно"];
const replies = [
  "Александр, проверю цифры и вернусь со сроком.",
  "Александр, добрый день! Уточню у финансовой команды, когда будет готов отчёт, и сообщу вам срок.",
  "Александр, добрый день! Уточню у команды, какие показатели ещё требуют проверки. Затем пришлю вам статус и ожидаемую дату готовности отчёта.",
];
const preferences = [
  ["Ответы Александру", "tg", tones],
  [
    "Время вылета",
    "plane",
    ["Не раньше 08:00", "Не раньше 10:00", "В первой половине дня"],
  ],
  [
    "Отели",
    "hotel",
    ["С бесплатной отменой", "С завтраком", "До 200 € за ночь"],
  ],
];
function pick(items, action, value) {
  return items
    .map(
      (s, k) =>
        `<button class="choice ${value === k ? "sel" : ""}" data-a="${action}:${k}" aria-pressed="${value === k}"><span class="grow">${s}</span>${k === value ? i("check") : ""}</button>`,
    )
    .join("");
}
function shortcut(a, ic, title, body) {
  return `<button class="choice" data-a="${a}"><span class="tileicon">${i(ic, 21)}</span><span class="grow"><strong>${title}</strong><span class="small">${body}</span></span></button>`;
}
const providerName = () =>
  st.model === null ? "Не подключён" : models[st.model][0];
const blocked = () =>
  show(
    "Подключите свой ИИ",
    "<p>Для нового черновика выберите модель. Ваши правила и напоминания остаются активными и без неё.</p>" +
      btn("connect", "Выбрать провайдера", "star", "primary"),
  );
// Invitation and sign-in are a tour with fixed example data. No credential fields.
let setup;
function invitation(state = "valid") {
  const invalid = state === "expired";
  show(
    "Первый вход",
    `<div class="welcome"><span class="tileicon">${i("logo", 28)}</span>
 <div class="eyebrow">Alto · Пример приглашения</div>
 <h2>${invalid ? "Срок приглашения истёк" : "Илья, добро пожаловать"}</h2>
 <p>${invalid ? "Попросите администратора прислать новую ссылку на ваш рабочий адрес." : "Создать рабочий аккаунт можно только по личному приглашению."}</p></div>
 <div class="sub">${pair("Получатель", "ilya@example.com")}${pair("Приглашение", invalid ? "Недействительно" : "Одноразовое · 24 часа")}</div>
 ${invalid ? btn("invite", "Посмотреть действующее приглашение", "", "primary") : btn("verify", "Принять приглашение", "mail", "primary") + link("expired", "Что будет, если ссылка истекла?")}
 ${warn("Это демонстрация. Здесь нет регистрации и проверки личности. Демо доступно без приглашения.")}`,
  );
}
function verify() {
  show(
    "Подтвердите рабочую почту",
    `<p>Для входа нужен именно тот аккаунт, которому адресовано приглашение.</p>
 <div class="sub row"><div class="avatar">ИВ</div><div><strong>Илья Власов</strong><br>ilya@example.com</div></div>
 ${btn("identity:Google", "Продолжить с Google", "", "primary")}${btn("identity:Microsoft", "Продолжить с Microsoft")}
 ${link("mismatch", "Показать вход с другой почтой")}
 ${warn("В демо выбор сервиса только имитирует подтверждение адреса.")}`,
  );
}
function providers(wizard = false) {
  const current = wizard ? setup.model : st.model;
  show(
    "Ваш ИИ",
    `${wizard ? '<div class="row">' + tag("Первый вход", "purple") + '<span class="small">Почта подтверждена · ' + setup.identity + "</span></div>" : ""}
 <p>Выберите своего провайдера. Облачные запросы оплачиваются с вашего аккаунта у провайдера.</p>
 ${models.map(([name, method], k) => `<button class="choice ${k === current ? "sel" : ""}" data-a="${wizard ? "onmodel" : "model"}:${k}"><span class="tileicon">${i(k === 3 ? "home" : "star")}</span><span class="grow"><strong>${name}</strong><span class="small">${method}</span></span>${k === current ? i("check") : ""}</button>`).join("")}
 ${wizard ? link("skip", "Продолжить без ИИ") : current !== null ? link("disconnect", "Отключить ИИ") : ""}
 ${warn("Здесь используются только примеры. Реальные ключи, пароли и адреса серверов не нужны.")}`,
  );
}
function confirmModel(j, wizard) {
  const back = wizard ? "startAI" : "connect";
  if (j === 4)
    return show(
      "Доступ через ChatGPT",
      `<p>Возможность использовать подписку в Alto ещё не подтверждена. В пилоте можно выбрать API с отдельной оплатой или локальную модель.</p>${btn(back, "Вернуться к выбору", "", "primary")}`,
    );
  show(
    models[j][0],
    `<div class="sub">${pair("Подключение", j === 3 ? "Локальный сервер" : "Личный ключ API")}${pair("Режим", "Демонстрация")}</div>
 <p>${j === 3 ? "Для фоновой работы компьютер с Ollama должен быть включён и доступен." : "В рабочей версии потребуется ваш ключ API. Подписка на чат не покрывает этот вариант подключения."}</p>
 ${warn("В демо Alto не запрашивает секреты и не обращается к провайдеру. Расходов нет.")}
 ${btn((wizard ? "setOnModel:" : "setModel:") + j, "Подключить в демо", "check", "primary")}${link(back, "Сменить провайдера")}`,
  );
}
function onboarding() {
  show(
    "Доступ к сообщениям",
    `<p>Отметьте источники для утренней сводки и уведомлений.</p>
 ${[2, 0, 1].map((j) => `<div class="between"><div class="row">${i(j === 2 ? "gmail" : "tg", 22)}<span>${j === 2 ? "Gmail · рабочая почта" : names[j]}</span></div>${sw("setupSource:" + j, setup.sources[j], names[j])}</div>`).join("")}
 ${warn("Только выбранные источники. Текст Telegram не передаётся модели. Ответы и бронирования подтверждаете вы.")}
 ${btn("setupStyle", "Продолжить", "", "primary")}${link("startAI", "К выбору ИИ")}`,
  );
}
function setupStyle() {
  show(
    "Последний штрих",
    `<div class="sub">${pair("Ваш ИИ", setup.model === null ? "Без ИИ" : models[setup.model][0])}${pair("Источников", setup.sources.filter(Boolean).length)}${pair("Уведомления", "В Alto")}</div>
 ${
   setup.sources[0] && setup.model !== null
     ? `<p>Как предлагать ответы Александру из чата «Совет акционеров»? Это предпочтение можно изменить в разделе «Память».</p>
    ${pick([...tones, "Пока не запоминать"], "onTone", setup.tone ?? 3)}`
     : "<p>Подключить ИИ и изменить список источников можно в настройках в любое время.</p>"
 }
 ${btn("finish", "Открыть Alto", "check", "primary")}${link("setupAccess", "Изменить источники")}`,
  );
}
function tgDraft(k = st.tone ?? 1, existing = false) {
  if (!st.sources[0])
    return show("Чат отключён", btn("go:plug", "К настройкам", "plug"));
  if (st.model === null && !existing) return blocked();
  const value = existing ? st.tgDraft : replies[k];
  show(
    "Ответ в Telegram",
    `${source("tg", "Александр Ветров", "Совет акционеров")}
 <div class="sub"><span class="small">Пример запроса</span><p>Когда будет готов финансовый отчёт?</p></div>
 <div class="row">${tones.map((t, j) => `<button data-a="tone:${j}" aria-pressed="${k === j}" class="chip ${j === k ? "active" : ""}">${t}</button>`).join("")}</div>
 ${st.recall && st.tone === k ? '<div class="hint violet">' + i("memory", 16) + "Стиль из вашей памяти</div>" : ""}
 <form id="tgform" data-tone="${k}" class="stack"><label>Черновик<textarea required name="answer" maxlength="1200" rows="4" id="tgtext">${esc(value)}</textarea></label>
 <div class="small">Отредактируйте или продиктуйте свой ответ с клавиатуры.</div>
 <div class="actions"><button type="submit" class="btn primary">${i("check", 16)}Сохранить черновик</button>${link("close", "Отмена")}</div></form>
 ${warn("Пример на вымышленных данных. Ничего не отправляется. Черновик не отключает напоминания.")}`,
  );
}
function rememberTone(k) {
  render();
  if (st.tone === k || st.skipTone || !st.recall)
    return done("Черновик готов. Не отправлен.");
  show(
    "Запомнить стиль ответа?",
    `<p>Черновик сохранён. Предлагать стиль «${tones[k]}» в новых ответах Александру?</p>
 <div class="sub">${pair("Контакт", "Александр Ветров")}${pair("Стиль", tones[k])}</div>
 ${warn("Сохранится только предпочтение. Текст переписки не попадёт в память.")}
 ${btn("remember:" + k, "Запомнить", "memory", "primary")}${btn("later", "Только сейчас")}${link("ignoreTone", "Не предлагать снова")}`,
  );
}
const memKeys = ["tone", "timePref", "hotelPref"];
function memory() {
  let saved = memKeys.filter((k) => st[k] != null).length;
  return (
    header("Память") +
    `<div class="stack">
 <section class="hero">${wave}<div class="eyebrow">${i("memory", 20)}Персонализация</div><h2>Что Alto учитывает для вас</h2>
 <div class="row">${btn("recall", st.recall ? "Приостановить память" : "Включить память", st.recall ? "pause" : "play")}<span>Сохранено · ${saved}</span></div></section>
 <div class="hint">${i("shield", 18)}${st.recall ? "Alto запоминает предпочтения только после вашего согласия. Правила уведомлений меняются отдельно." : "Память на паузе. Сохранённые предпочтения временно не применяются."}</div>
 ${preferences
   .map(([title, ic, options], j) => {
     const val = st[memKeys[j]];
     return `<section class="panel mem"><div class="source"><span class="tileicon">${i(ic, 21)}</span><div class="grow"><h3>${title}</h3><div class="small">${val === null ? "Предпочтение не задано" : options[val]}</div></div></div>
 <div class="actions">${btn("memedit:" + j, val === null ? "Добавить" : "Изменить", val === null ? "plus" : "edit", "soft")}${val !== null ? link("forget:" + j, "Удалить") : ""}</div></section>`;
   })
   .join("")}
 <div class="actions">${btn("go:plane", "Применить к поездке", "plane")}${btn("go:rules", "Правила", "rules")}${st.skipTone ? link("askTone", "Снова предлагать запоминать стиль") : ""}</div>
 </div>`
  );
}
function editMemory(j) {
  const [title, ic, options] = preferences[j];
  show(
    title,
    `<p>Выберите предпочтение. Сохранение заменит предыдущий выбор.</p>${pick(options, "changePref:" + j, st[memKeys[j]])}${link("close", "Отмена")}`,
  );
}
function prefer(j, k) {
  const [title, ic, options] = preferences[j];
  show(
    "Сохранить в памяти?",
    `<div class="sub">${pair(title, options[k])}</div><p>Alto учтёт это при следующей рекомендации. Вы можете удалить запись в любой момент.</p>${btn("setPref:" + j + ":" + k, "Сохранить", "check", "primary")}${link("close", "Отмена")}`,
  );
}
function favorite(j, k) {
  if (!st.recall) return false;
  const pref = j ? st.hotelPref : st.timePref;
  if (pref === null) return false;
  return j
    ? pref === 2
      ? k === 1
      : k !== 1
    : k !== 2 && (pref !== 1 || k !== 0);
}
function assistant() {
  return (
    header("Ассистент") +
    `<section class="hero">${wave}<div class="eyebrow">${i("logo", 20)}Alto · ${providerName()}</div><h2>Что сделать для вас?</h2>${ask()}</section>
 <div class="stack offset"><div class="between"><h2>Диалог</h2>${st.log.length ? link("clearChat", "Очистить") : ""}</div>
 ${
   st.log.length
     ? st.log
         .slice(-3)
         .map(
           ([q, a]) =>
             `<div class="bubble usertext">${esc(q)}</div><div class="bubble"><strong>Alto</strong><p>${esc(a)}</p></div>`,
         )
         .join("")
     : ""
 }
 <div class="bubble" ${st.log.length ? "hidden" : ""}><strong>Alto</strong><p>${"Могу подготовить ответ, изменить правило или подобрать варианты поездки. Попробуйте одну из команд ниже."}</p></div>
 <div class="row">${btn("recap", "Что сегодня важно?", "star", "soft")}${btn("mic", "Примеры команд", "mic", "soft")}${btn("go:rules", "Правила", "rules")}</div>
 <h2>Навыки</h2><div class="skills">
 ${shortcut("tg", "tg", "Ответить Александру", "Выберите стиль и проверьте черновик")}
 ${shortcut("go:plane", "plane", "Подобрать поездку", "Рейсы и отели с учётом предпочтений")}
 ${shortcut("sample:0", "bell", "Изменить напоминания", "Проверить и подтвердить правило")}
 ${shortcut("go:memory", "memory", "Посмотреть память", "Ответы, перелёты и отели")}
 </div></div>`
  );
}
function notifications() {
  show(
    "Уведомления Alto",
    `${
      important()
        ? `<div class="stack">${source("tg", names[0], "Александр Ветров · " + clock(), st.ack ? tag("Принято", "ok") : tag("Срочно", "red"))}<p>${pending()}</p>
 <div class="actions">${st.ack ? btn("unack", "Вернуть в работу") : btn("ack", "Принято", "check", "primary") + btn("snooze", "Отложить", "clock")}</div>
 ${!st.ack && next() ? link("fast", "Показать следующий повтор") : ""}</div>`
        : '<div class="small">Нет активных уведомлений совета.</div>'
    }
 ${st.digest && st.sources[2] ? shortcut("mail:0", "gmail", "Сводка на 09:00", "Бюджет на первый квартал · до 11:00") : ""}
 ${btn("go:rules", "Настроить уведомления", "rules")}<div class="small">Время в демо меняется по кнопке. Уведомления остаются внутри макета.</div>`,
  );
}
function sources() {
  return (
    header("Настройки") +
    `<div class="settings">
 <section class="panel"><div class="between"><h3 class="row">${i("star", 21)}Мой ИИ</h3>${tag("Демо", "purple")}</div>
 <div><strong>${providerName()}</strong><p class="small">${st.model === null ? "Без ИИ продолжают работать правила и напоминания." : "Используется выбранный вами провайдер. В демо нет обращений к моделям и расходов."}</p></div>
 <div>${btn("connect", st.model === null ? "Подключить ИИ" : "Сменить провайдера", "plug", "soft")}</div></section>
 ${shortcut("go:rules", "rules", "Правила и уведомления", "Критичные сообщения, расписание и повторы")}
 <section class="panel"><h3 class="row">${i("tg", 23)}Telegram</h3>
 ${[0, 1].map((j) => `<div class="between"><div><strong>${names[j]}</strong><div class="small">${st.sources[j] ? "Только новые события" : "Доступ закрыт"}</div></div>${sw("src:" + j, st.sources[j], names[j])}</div>`).join("")}
 ${warn("Только выбранные чаты. Содержимое Telegram не передаётся ИИ. Варианты ответа показаны на примере.")}</section>
 <section class="panel"><div class="between"><h3 class="row">${i("gmail", 23)}Рабочая почта</h3>${sw("src:2", st.sources[2], "Почта Gmail")}</div><p class="muted">Gmail · сводка и черновики для проверки. Отправка вручную.</p></section>
 ${shortcut("invite", "mail", "Первый вход по приглашению", "Посмотреть, как начинается работа с Alto")}
 ${shortcut("privacy", "shield", "Данные и доступ", "Память, подтверждения и ограничения демо")}
 </div>`
  );
}

function render() {
  frame();
  $("page").innerHTML =
    {
      home,
      inbox,
      plane: trips,
      rules,
      plug: sources,
      chat: assistant,
      memory,
    }[pg]() +
    `<div class="note">${i("shield", 16)}Демо · вымышленные данные · без доступа к вашим аккаунтам</div>`;
}
function drafts(j, k = 0) {
  if (st.model === null && k !== 2) return blocked();
  if (!st.sources[2])
    return show("Почта отключена", btn("go:plug", "Настройки"));
  let m = mails[j];
  show(
    "Ответ на письмо",
    source("gmail", m[0], m[2]) +
      `<div class="row">${["Кратко", "С уточнением"].map((s, b) => '<button class="chip ' + (k == b ? "active" : "") + '" data-a="variant:' + j + ":" + b + '">' + s + "</button>").join("")}</div><textarea maxlength="1800" aria-label="Ваш ответ" id="reply" rows="6">${esc(k == 2 ? st.drafts[j] : m[5][k])}</textarea><div class="actions">${btn("saveDraft:" + j, "Сохранить черновик", "check", "primary")}${btn("close", "Отмена")}</div>` +
      warn("Черновик останется в демо. Отправить письмо можете только вы."),
  );
}

const samples = [
  "Напоминай про Совет акционеров каждые 10 минут, максимум 5 раз",
  "Подготовь ответ Елене по бюджету",
  "Подбери рейс и отель в Лондоне на 18–20 января",
  "Ответь Александру в Telegram",
  "Запомни, что я предпочитаю отели с завтраком",
];
function examples() {
  show(
    "Настройка одной фразой",
    `<p>На телефоне нажмите микрофон на клавиатуре и продиктуйте команду. Или выберите пример.</p><form class="stack" id="micform"><textarea aria-label="Текст команды" name="command" rows="3" placeholder="Введите или надиктуйте команду" maxlength="400"></textarea><button class="btn primary" type="submit">Показать результат</button></form>${samples.map((s, k) => '<button class="fill" data-a="sample:' + k + '">' + i(k == 0 ? "bell" : k == 1 ? "mail" : k == 2 ? "plane" : k == 3 ? "tg" : "memory", 19) + "<span>" + s + "</span></button>").join("")}<div class="small">Демо распознаёт эти сценарии и числа. Записи голоса нет. Пожалуйста, не вводите реальные данные.</div>`,
  );
  modal.querySelector("textarea").focus();
}
let proposal;
function preview(r) {
  let j = r.id;
  if (!st.sources[j])
    return show(
      "Сначала разрешите доступ",
      `<p>Источник «${names[j]}» отключён. Изменить это можно вручную.</p>` +
        btn("go:plug", "К источникам", "plug", "primary"),
    );
  proposal = { ...r };
  let old = st.rules[j];
  show(
    "Проверить правило",
    `<p>Так будут обрабатываться новые сообщения после подтверждения.</p><div class="sub">${pair("Источник", names[j])}${pair("Статус", r.on ? "Активно" : "На паузе")}${pair("Канал", "Alto")}${pair("Интервал", r.t + " мин")}${pair("Повторов", String(r.n))}${pair("Остановка", "По кнопке «Принято»")}</div><div class="small">Сейчас · ${old.on ? "включено" : "на паузе"}, ${old.n} повт. через ${old.t} мин. Доступ к другим чатам не изменится.</div><div class="actions">${btn("apply", "Подтвердить", "check", "primary")}${btn("fix", "Изменить", "edit")}${link("close", "Отмена")}</div>`,
  );
}
function edit(r) {
  show(
    "Настроить напоминания",
    `<h3>${names[r.id]}</h3><form id="ruleform" class="stack" data-id="${r.id}"><div class="formcols"><label>Интервал, мин<input name="minutes" type="number" min="1" max="120" required value="${r.t}"></label><label>Повторов<input name="repeats" type="number" min="0" max="10" required value="${r.n}"></label></div><label class="row"><input type="checkbox" name="on" style="width:18px;height:18px" ${r.on ? "checked" : ""}> Правило включено</label><p class="small">Выберите от 0 до 10 повторов с интервалом от 1 до 120 минут.</p><button class="btn primary">Проверить изменения</button></form>`,
  );
}
function command(s) {
  let v = s
    .trim()
    .toLowerCase()
    .replaceAll("ё", "е")
    .replace(/пять\b/gu, "5")
    .replace(/пять раз/g, "5 раз")
    .replace(/три раза/g, "3 раза")
    .replace(/десять минут/g, "10 минут")
    .replace(/пятнадцать минут/g, "15 минут");
  if (!v) return examples();
  if (pg === "chat") {
    st.log.push([s.trim(), "Выберите подходящий вариант."]);
    render();
  }
  if (/запомни|предпочита/.test(v)) {
    if (/завтрак/.test(v)) return prefer(2, 1);
    if (/отмен/.test(v)) return prefer(2, 0);
    if (/александр/.test(v))
      return prefer(0, /крат|корот/.test(v) ? 0 : /подроб/.test(v) ? 2 : 1);
    return go("memory");
  }
  if (/памят|помнишь/.test(v)) return go("memory");
  if (/ответ|черновик|напиши/.test(v) && /александр|telegram|телеграм/.test(v))
    return handle("tg");
  if (/важн|план на|что сегодня|срочн/.test(v) && !/напом/.test(v)) {
    let recap =
      [
        important() && !st.ack ? "Александр написал в Совет акционеров." : null,
        st.sources[2] && !st.drafts[0]
          ? "Елена ждёт решения по бюджету до 11:00."
          : null,
        st.sources[2] && !st.drafts[1]
          ? "Максим предложил встречу в Лондоне."
          : null,
      ]
        .filter(Boolean)
        .join(" ") || "Сейчас нет важных событий.";
    if (pg === "chat") {
      st.log.at(-1)[1] = recap;
      return render();
    }
    return show(
      "Важное на сегодня",
      "<p>" +
        recap +
        "</p>" +
        btn("go:inbox", "Посмотреть входящие", "", "primary"),
    );
  }

  if (/рейс|билет|отел|лондон|командиров/.test(v))
    return show(
      "Поиск поездки",
      `<p>Для демо доступна поездка из Валенсии в Лондон на 18–20 января. Сравнить 3 рейса и 3 отеля рядом с местом встречи?</p>` +
        btn("go:plane", "Сравнить варианты", "plane", "primary"),
    );
  if (/ответ|письм.*бюджет|черновик/.test(v) && !/напомин/.test(v))
    return drafts(/максим|встреч/.test(v) ? 1 : 0);
  if (/сводк/.test(v) && /отключ|включ/.test(v)) {
    let enable = !/отключ/.test(v);
    return show(
      "Изменить расписание?",
      "<p>" +
        (enable ? "Включить" : "Отключить") +
        " сводку в Alto по будням в 09:00?</p>" +
        btn("setDigest:" + Number(enable), "Подтвердить", "check", "primary") +
        btn("close", "Отмена"),
    );
  }
  if (/правил/.test(v) && !/мин|раз|отключ|включ/.test(v)) return go("rules");
  let t = v.match(/(\d+)\s*мин/),
    n = v.match(/(\d+)\s*(раз|повт)/);
  if (/отключ|выключ|пауз|напом|уведом|включ/.test(v) || t || n) {
    if (
      /через/.test(v) &&
      t &&
      !n &&
      !/кажд|акционер|совет|север|почт/.test(v)
    ) {
      let delay = Number(t[1]);
      if (delay >= 1 && delay <= 120 && important() && !st.ack)
        return show(
          "Отложить напоминание?",
          `<p>Совет акционеров · напомнить один раз в ${clock(st.mins + delay)}. Само правило не изменится.</p>` +
            btn("delay:" + delay, "Подтвердить", "check", "primary"),
        );
      return go("rules");
    }
    let j = /север/.test(v)
      ? 1
      : /почт|письм/.test(v)
        ? 2
        : /совет|телеграм|telegram|александр/.test(v)
          ? 0
          : -1;
    let applyTo = (k) => ({
      ...st.rules[k],
      t: t ? +t[1] : st.rules[k].t,
      n: n ? +n[1] : st.rules[k].n,
      on: !/отключ|выключ|пауз/.test(v),
    });
    if ((t && (+t[1] < 1 || +t[1] > 120)) || (n && +n[1] > 10))
      return show(
        "Проверьте значения",
        "<p>Интервал от 1 до 120 минут, до 10 повторов.</p>" +
          btn("mic", "Изменить команду"),
      );
    if (j < 0 || (/почт|письм/.test(v) && /совет|телеграм|telegram/.test(v))) {
      pendingRules = names.map((_, k) => applyTo(k));
      return show(
        "К какому источнику применить?",
        names
          .map((s, k) => btn("pickrule:" + k, s, k == 2 ? "gmail" : "tg"))
          .join(""),
      );
    }
    return preview(applyTo(j));
  }
  if (pg === "chat") {
    st.log.at(-1)[1] =
      "В демо доступны сводка, ответы, поездки и правила. Попробуйте «Что сегодня важно?»";
    return render();
  }
  return examples();
}
let pendingRules = [];
function handle(raw) {
  let [a, b, c] = raw.split(":"),
    j = +b;
  switch (a) {
    case "go":
      return go(b);
    case "close":
      return modal.close();
    case "recap":
      return command("Что сегодня важно?");
    case "filter":
      filter = b;
      return render();
    case "mic":
      return examples();
    case "sample":
      return command(samples[j]);
    case "ack":
      st.ack = true;
      st.snooze = 0;
      return done("Принято. Напоминания остановлены.");
    case "unack":
      st.ack = false;
      return done("Поручение снова в работе");
    case "snooze":
      return show(
        "Когда напомнить?",
        `<p>Сообщение Александра Ветрова · Совет акционеров</p>` +
          [15, 30, 60]
            .map((m) =>
              btn(
                "delay:" + m,
                "Через " + m + " мин · " + clock(st.mins + m),
                "clock",
              ),
            )
            .join("") +
          '<div class="small">Действует только для этого события.</div>',
      );
    case "delay":
      st.snooze = st.mins + j;
      return done("Напоминание отложено до " + clock(st.snooze));
    case "fast":
      if (next() && !st.ack) {
        st.mins = next();
        st.snooze = 0;
        render();
      }
      return notifications();
    case "source":
      return show(
        "Источник уведомления",
        source("tg", names[0], "Александр Ветров · 08:57") +
          '<p>Новое сообщение от контакта из списка акционеров. Его текст не отображается в сводке.</p><div class="sub">В рабочей версии при наличии ссылки вы откроете сообщение в Telegram. В демо реального чата нет.</div>' +
          btn("tg", "Ответить", "edit") +
          btn("edit:0", "Настроить повторы", "rules"),
      );
    case "mail":
      return show(
        mails[j][2],
        source("gmail", mails[j][0], "Сегодня · " + mails[j][1]) +
          "<p>" +
          mails[j][4] +
          "</p>" +
          btn(
            "draft:" + j,
            st.drafts[j] ? "Открыть черновик" : "Подготовить ответ",
            "edit",
            "primary",
          ),
      );
    case "draft":
      return drafts(j, st.drafts[j] ? 2 : 0);
    case "variant":
      return drafts(j, +c);
    case "saveDraft":
      if (!$("reply").value.trim()) {
        return $("reply").focus();
      }
      st.drafts[j] = $("reply").value.trim();
      return done("Черновик сохранён в демо. Письмо не отправлено.");
    case "edit":
      return edit(st.rules[j]);
    case "toggle":
      return preview({ ...st.rules[j], on: !st.rules[j].on });
    case "fix":
      return edit(proposal);
    case "pickrule":
      return preview(pendingRules[j]);
    case "apply":
      if (proposal && st.sources[proposal.id]) {
        st.rules[proposal.id] = { ...proposal };
        proposal = null;
        modal.close();
        go("rules");
        toast("Правило сохранено в демо");
      }
      return;
    case "setDigest":
      st.digest = !!j;
      return done("Настройка сводки сохранена");
    case "digest":
      st.digest = !st.digest;
      render();
      return toast(st.digest ? "Сводка включена" : "Сводка приостановлена");
    case "src":
      return show(
        st.sources[j] ? "Отключить источник?" : "Добавить в разрешённые?",
        `<p>Источник «${j == 2 ? "Рабочая почта" : names[j]}». ${st.sources[j] ? "Уведомления прекратятся." : "Будут доступны новые события. Включите правило, чтобы получать уведомления."}</p>` +
          btn("confirmSrc:" + j, "Подтвердить", "check", "primary") +
          btn("close", "Отмена"),
      );
    case "confirmSrc":
      st.sources[j] = !st.sources[j];
      return done("Доступ изменён только в демо");
    case "f":
    case "h":
      st[a] = j;
      st.chosen = false;
      return render();
    case "review":
      return show(
        "Проверка маршрута",
        `<div class="sub">${pair("18 января · VLC – LON", flights[st.f][0])}${pair("Перелёт", flights[st.f][3] + " €")}${pair(hotels[st.h][0], 2 * hotels[st.h][3] + " €")}${pair("Всего", amount() + " €")}</div><p>Обратный билет не включён. Перед покупкой проверьте документы, время прибытия и условия отмены.</p>${warn("Выбор сохраняется только в прототипе. Бронирования и списания денег не произойдёт.")}<div class="actions">${btn("choose", "Сохранить выбор", "check", "primary")}${btn("close", "Изменить")}</div>`,
      );
    case "choose":
      st.chosen = true;
      go("home");
      return toast("Выбор сохранён. Бронь не оформлена.");
    case "reset":
      return show(
        "Начать демо заново?",
        `<p>Вернутся исходные сообщения, правила и варианты поездки. Черновики в макете будут удалены.</p>${btn("restart", "Начать заново", "reset", "primary")}${btn("close", "Отмена")}`,
      );
    case "restart":
      st = defaults();
      go("home");
      return;
    case "invite":
      return invitation();
    case "expired":
      return invitation("expired");
    case "verify":
      return verify();
    case "mismatch":
      return show(
        "Этот адрес не приглашён",
        "<p>Ссылка выдана на ilya@example.com. Выберите этот аккаунт или попросите новое приглашение у администратора.</p>" +
          btn("verify", "Выбрать другой аккаунт", "mail", "primary"),
      );
    case "identity":
      setup = {
        identity: b,
        model: st.model,
        sources: [...st.sources],
        tone: st.tone,
      };
      return providers(true);
    case "startAI":
      return providers(true);
    case "skip":
      setup.model = null;
      return onboarding();
    case "onmodel":
      return confirmModel(j, true);
    case "setOnModel":
      setup.model = j;
      return onboarding();
    case "setupSource":
      setup.sources[j] = !setup.sources[j];
      return onboarding();
    case "setupAccess":
      return onboarding();
    case "setupStyle":
      return setupStyle();
    case "onTone":
      setup.tone = j === 3 ? null : j;
      return setupStyle();
    case "finish":
      Object.assign(st, {
        sources: [...setup.sources],
        model: setup.model,
        tone: setup.sources[0] && setup.model !== null ? setup.tone : st.tone,
        joined: true,
      });
      setup = null;
      go("home");
      return toast("Демо настроено. Аккаунт не создавался.");
    case "connect":
      return providers();
    case "model":
      return confirmModel(j, false);
    case "setModel":
      st.model = j;
      return done("Демо · выбран " + providerName());
    case "disconnect":
      return show(
        "Отключить ИИ?",
        "<p>Новые черновики станут недоступны. Правила и напоминания продолжат работать.</p>" +
          btn("off", "Отключить", "", "primary") +
          btn("close", "Отмена"),
      );
    case "off":
      st.model = null;
      return done("ИИ отключён в демо");
    case "privacy":
      return show(
        "Данные и доступ",
        `<p>Публичный макет работает на вымышленных данных. Не вводите настоящие секреты или переписку.</p><div class="sub stack"><strong>В рабочей версии</strong><span>Создание аккаунта только по приглашению на рабочую почту.</span><span>Явное согласие на изменения правил и памяти. Вы сами отправляете ответы и оплачиваете поездки.</span></div><p>Все изменения в макете исчезнут при обновлении страницы.</p>${btn("reset", "Сбросить демо", "reset")}`,
      );
    case "tg":
      return tgDraft(
        st.tgDraft ? st.draftTone : ((st.recall ? st.tone : null) ?? 1),
        !!st.tgDraft,
      );
    case "tone":
      return tgDraft(j);
    case "remember":
      st.tone = j;
      return done("Стиль сохранён в разделе «Память»");
    case "later":
      return done("Черновик готов. Стиль не сохранён.");
    case "ignoreTone":
      st.skipTone = true;
      return done("Предложение отключено. Вернуть его можно в памяти.");
    case "askTone":
      st.skipTone = false;
      return done("Предложения включены");
    case "recall":
      st.recall = !st.recall;
      return done(st.recall ? "Память включена" : "Память приостановлена");
    case "memedit":
      return editMemory(j);
    case "changePref":
      return prefer(j, +c);
    case "setPref":
      st[memKeys[j]] = +c;
      return done("Предпочтение сохранено в демо");
    case "forget":
      return show(
        "Удалить из памяти?",
        `<p>${preferences[j][0]} · ${preferences[j][2][st[memKeys[j]]]}</p><p class="small">Готовые черновики и выбранные поездки останутся без изменений.</p>${btn("erase:" + j, "Удалить", "", "danger")}${btn("close", "Отмена")}`,
      );
    case "erase":
      st[memKeys[j]] = null;
      return done("Предпочтение удалено");
    case "notifications":
      return notifications();
    case "clearChat":
      st.log = [];
      return render();
    case "help":
      return show(
        "Попробуйте Alto",
        `
 ${shortcut("invite", "mail", "Войти по приглашению", "Пример активации рабочего аккаунта")}
 ${shortcut("tg", "tg", "Подготовить ответ", "Сохранить стиль переписки с Александром")}
 ${shortcut("go:memory", "memory", "Проверить память", "Изменить предпочтения или поставить на паузу")}
 ${shortcut("mic", "mic", "Настроить одной фразой", "Использовать диктовку на клавиатуре")}
 ${shortcut("go:plane", "plane", "Подобрать поездку", "Сравнить рейсы и отели")}
 ${warn("Все сценарии демонстрационные. Сообщения не отправляются, бронирования не создаются.")}`,
      );
  }
}

document.addEventListener("click", (e) => {
  let b = e.target.closest("button[data-a]");
  if (b) {
    e.preventDefault();
    handle(b.dataset.a);
  }
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  let f = e.target;
  if (f.id === "tgform") {
    let t = f.elements.answer.value.trim();
    if (!t) return f.elements.answer.focus();
    st.tgDraft = t;
    st.draftTone = Number(f.dataset.tone);
    return rememberTone(st.draftTone);
  }
  if (f.id == "ruleform") {
    return preview({
      id: +f.dataset.id,
      n: +f.elements.repeats.value,
      t: +f.elements.minutes.value,
      on: f.elements.on.checked,
    });
  }
  command(f.querySelector("input,textarea").value);
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    let r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      modal.close();
  }
});
render();
if (location.hash === "#invite") invitation();
