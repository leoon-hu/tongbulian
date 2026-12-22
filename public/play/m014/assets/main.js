(() => {
  const re = {},
    select = (e) => document.querySelector(e),
    H = (e) => Array.from(document.querySelectorAll(e)),
    ke = {
      magnify: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5M7.5 10.5h6m-3-3v6",
      picture:
        "M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M3 16l5-5 5 5 4-4 4 4M15 8a1.25 1.25 0 1 0 2.5 0A1.25 1.25 0 0 0 15 8",
      find: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5M8.5 8.5l4 4m0-4-4 4",
      edit: "M20 13v5q0 3-3 3H6q-3 0-3-3V7q0-3 3-3h6M8 16l1-4 10-10 3 3-10 10zM16 5l3 3",
      book: "M6 3h13v18H6q-2 0-2-2V5q0-2 2-2m13 14H6q-2 0-2 2M9 8h6M9 12h4",
      sound: "M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
      mute: "M2 9h5l5-5v16l-5-5H2zM17 10l5 5m-5 0 5-5",
      stop: "M6 6h12v12H6z",
      gear: "M10 2h4l.6 2.8 2.3 1.3 2.8-.8 2 3.5-2.1 2v2.5l2.1 2-2 3.4-2.8-.8-2.3 1.3L14 22h-4l-.6-2.8-2.3-1.3-2.8.8-2-3.4 2.1-2v-2.5l-2.1-2 2-3.5 2.8.8 2.3-1.3ZM15.3 12A3.3 3.3 0 1 1 8.7 12a3.3 3.3 0 0 1 6.6 0",
      keys: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M6 8h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 16h8",
      check: "M4 12l5 5L20 6",
      arrow: "M4 12h16m-7-7 7 7-7 7",
      next: "M5 5l7 7-7 7m8-14 7 7-7 7",
      bulb: "M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8zM10 21h4M12 17v-5m-2-2 2 2 2-2",
      back: "M9 4h11q2 0 2 2v12q0 2-2 2H9l-7-8zM12 9l6 6M12 15l6-6",
      star: "M10.9 2.8a1.2 1.2 0 0 1 2.2 0L16 8l5.1.9a1.2 1.2 0 0 1 .6 2.1L18 15l.7 5.1a1.2 1.2 0 0 1-1.8 1.3L12 19l-4.9 2.4a1.2 1.2 0 0 1-1.8-1.3L6 15l-3.7-4a1.2 1.2 0 0 1 .6-2.1L8 8z",
      close: "M6 6l12 12M6 18 18 6",
      flag: "M5 21V4c5-4 9 3 15-1v11c-6 4-10-3-15 1",
      reset: "M3 4v6h6m-6 0a9 9 0 1 1 2 8",
      swap: "M3 8h17l-4-4m5 12H4l4 4",
      hand: "M9 13V6a1.6 1.6 0 0 1 3.2 0v5-1a1.6 1.6 0 0 1 3.2 0v1.5a1.6 1.6 0 0 1 3.2 0V13a1.6 1.6 0 0 1 3.2 0v3q0 6-5 6h-5q-2 0-4-3l-4-6q0-3 3-2l2.2 2ZM5 7a5.5 5.5 0 1 1 11 0",
      trophy: "M7 3h10v6q0 6-5 6T7 9zM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 3v6m-5 0h10",
    };
  function f(e) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="${["star", "stop"].includes(e) ? "currentColor" : "none"}" stroke-width="${e === "star" ? 1.3 : 2.1}" stroke-linecap="round" stroke-linejoin="round"><path d="${ke[e]}"/></svg>`;
  }
  H("[data-icon]").forEach((e) => (e.innerHTML = f(e.dataset.icon)));
  const le = "times-grove.2",
    h = select("#modal"),
    X = new Audio(),
    A = new Audio(),
    Q = select("#sound"),
    oe = select("#problem"),
    x = select("#response"),
    de = select("#top"),
    Le = (e) => re[e] || "./art/" + e + ".webp",
    ue = (e) => re[e] || "./audio/" + e + ".mp3",
    we = ["berry", "orange", "apple", "blue"],
    E = (e) => Number(e),
    ce = (e, t) => e + " × " + t + " = " + e * t;
  let a = {
    v: 2,
    mode: 0,
    rounds: [null, null, null, null],
    last: 0,
    sound: true,
    limit: 9,
    total: 10,
    book: {},
    free: {
      type: 0,
      values: [""],
      result: null,
      small: false,
      flip: false,
    },
  };
  var ie;
  try {
    let e = JSON.parse(localStorage.getItem(le));
    (e == null ? undefined : e.v) === 2 &&
      [0, 1, 2, 3].includes(e.mode) &&
      ((ie = e.rounds) == null ? undefined : ie.length) === 4 &&
      e.free &&
      e.book &&
      [5, 9].includes(e.limit) &&
      [5, 10, 20].includes(e.total) &&
      (a = e);
  } catch {}
  let i,
    r,
    u = [],
    m = 0,
    b = false,
    j = "",
    ne,
    xe = true;
  function g() {
    try {
      localStorage.setItem(le, JSON.stringify(a));
    } catch {
      xe = false;
    }
  }
  function L(e = "") {
    clearTimeout(ne);
    select("#toast").textContent = e;
    select("#toast").classList.toggle("visible", !!e);
    e && (ne = setTimeout(() => L(), 2800));
  }
  function p(e) {
    a.sound && !j && ((A.volume = 0.38), (A.src = ue(e)), A.play().catch(() => {}));
  }
  function fe() {
    H('[data-act="say"]').forEach((e) => {
      const t = j === e.dataset.v;
      e.setAttribute("aria-label", t ? "停止朗读" : e.title);
      e.classList.toggle("playing", t);
      e.innerHTML = f(t ? "stop" : "sound");
    });
  }
  function R(e, t) {
    return `<button class="read" data-act="say" data-v="${e}" title="${t}" aria-label="${t}">${f("sound")}</button>`;
  }
  function k() {
    X.pause();
    j = "";
    fe();
  }
  function He(e) {
    let t = j;
    k();
    t !== e &&
      (A.pause(),
      (j = e),
      fe(),
      (X.src = ue(e)),
      X.play().catch(() => {
        j === e && (k(), L("请检查朗读文件能否正常播放"));
      }));
  }
  X.onended = k;
  function K() {
    Q.innerHTML = f(a.sound ? "sound" : "mute");
    Q.setAttribute("aria-pressed", a.sound);
    Q.title = a.sound ? "关闭音效" : "开启音效";
    let e = Object.keys(a.book).length,
      t = select("#badge");
    t.hidden = e === 0;
    t.textContent = e;
  }
  function U(e, t = 1 / 0) {
    let n = [];
    for (let s = 1; s * s <= e; s++) e % s === 0 && e / s <= t && n.push([s, e / s]);
    return n;
  }
  function qe(e) {
    for (let t = e.length - 1; t > 0; t--) {
      let n = Math.floor(Math.random() * (t + 1));
      [e[t], e[n]] = [e[n], e[t]];
    }
    return e;
  }
  function z(e, t) {
    let n = a.limit,
      s = [],
      l = [],
      o = new Set();
    const c = (d, y) => ({
      kind: 0,
      a: d,
      b: y,
      fruit: 0,
      key: "p" + d + "-" + y,
    });
    for (let d = 1; d <= n; d++) for (let y = 1; y <= n; y++) e ? o.add(d * y) : l.push(c(d, y));
    e &&
      (l = [...o].map((d) => ({
        kind: 1,
        p: d,
        limit: n,
        key: "f" + n + "-" + d,
      })));
    t && s.push(e ? l.find((d) => d.p === 12) : c(3, 4));
    let M = new Set(s.map((d) => d.key)),
      $ = s[s.length - 1];
    function ae(d) {
      return $
        ? e
          ? U(d.p, n).length < 2
            ? 2
            : 0
          : +(d.a === $.a) + +(d.b === $.b) + (d.a * d.b === $.a * $.b ? 4 : 0)
        : 0;
    }
    for (; s.length < a.total;) {
      let d = qe(l.filter((w) => !M.has(w.key)));
      if (!d.length) {
        M.clear();
        continue;
      }
      !e && s.length < 4 && d.sort((w, C) => +(w.a > 5 || w.b > 6) - +(C.a > 5 || C.b > 6));
      $ && (!e || s.length < 3) && (d = d.slice(0, Math.min(10, d.length)).sort((w, C) => ae(w) - ae(C)));
      const y = d.find((w) => w.key !== ($ == null ? undefined : $.key)) || d[0];
      s.push({
        ...y,
        fruit: s.length % 4,
      });
      M.add(y.key);
      $ = y;
    }
    return _(s);
  }
  function _(e) {
    return {
      items: e,
      index: 0,
      stars: 0,
      first: 0,
      missed: 0,
      phase: "input",
      values: [],
      tries: 0,
      hint: false,
    };
  }
  function pe() {
    i = a.rounds[a.mode];
    r = i == null ? undefined : i.items[i.index];
  }
  function q(e) {
    k();
    L();
    h.open && h.close();
    a.mode = e;
    e !== 3 && (a.last = e);
    e < 2 && !a.rounds[e] && (a.rounds[e] = z(e, true));
    e === 3 && !a.rounds[3] && (a.mode = a.last);
    pe();
    select("main").dataset.mode = a.mode;
    H("nav button").forEach((t, n) => t.setAttribute("aria-pressed", a.mode === n));
    K();
    m = 0;
    b = false;
    a.mode === 2 ? W() : F();
    g();
    (i == null ? undefined : i.phase) === "end" && te();
    window.scrollTo(0, 0);
  }
  function N(e, t, n = "") {
    k();
    L();
    h.className = n;
    h.innerHTML = `<button class="close" data-act="close" aria-label="关闭">${f("close")}</button><h2 id="dialog-title">${e}</h2>${t}`;
    h.open || h.showModal();
    h.scrollTop = 0;
  }
  function Te() {
    i.phase = "end";
    g();
    F();
    te();
    p("win");
  }
  function Y(e = false) {
    if ((e && (me(), i.missed++), i.index === i.items.length - 1)) {
      Te();
      return;
    }
    i.index++;
    i.phase = "input";
    i.tries = 0;
    i.hint = false;
    i.values = [];
    m = 0;
    b = false;
    pe();
    F();
    g();
    p("next");
  }
  function me() {
    a.book[r.key] = {
      ...r,
    };
    K();
    g();
  }
  function Ae() {
    if (a.mode === 3) {
      if (!Object.keys(a.book).length) {
        q(a.last);
        return;
      }
      a.rounds[3] = _(Object.values(a.book));
    } else a.rounds[a.mode] = z(a.mode, false);
    q(a.mode);
    p("reset");
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && (k(), A.pause());
  });
  function Z(e, t) {
    return Array.from(
      {
        length: e,
      },
      (n, s) => t(s),
    ).join("");
  }
  function ve(e, t = false) {
    const n = t ? (e.a <= 3 ? e.a : e.a === 4 ? 2 : 3) : e.a <= 4 ? e.a : e.a <= 6 ? 3 : e.a <= 8 ? 4 : 5,
      s = Math.ceil(e.a / n),
      l = e.b === 1 ? 1 : e.b <= 4 ? 2 : 3,
      o = Le(we[e.fruit]),
      c = Z(e.b, () => `<img alt="" draggable="false" src="${o}">`);
    return `<div class="scene" ${t ? "" : 'data-act="zoom" title="点图放大"'} role="img" aria-label="${e.a} 盘水果，每盘 ${e.b} 颗" style="--cols:${n};--rows:${s};--per:${l}"><div class="plates">${Z(e.a, (M) => (t ? `<button class="plate" aria-label="标记第 ${M + 1} 盘" aria-pressed="false" data-act="mark"><div>${c}</div></button>` : `<div class="plate"><div>${c}</div></div>`))}</div></div>`;
  }
  function he(e, t, n, s, l, o) {
    return `<label class="part ${t}">
 <input inputmode="none" type="text" autocomplete="off" aria-label="${s}" pattern="[0-9]*" data-slot="${e}" maxlength="${n}" value="${l || ""}" placeholder="?" ${o ? "readonly" : ""}><span>${s}</span></label>`;
  }
  function be() {
    const e = i.phase === "ok",
      t = i.phase === "end",
      n = t ? 100 : ((i.index + Number(e)) * 100) / i.items.length,
      s = i.items.length;
    de.innerHTML = `<div class="progress"><strong>${f("flag")}${a.mode === 3 ? "重练" : "第"} <b>${i.index + 1}</b><small>/ ${s} 题</small></strong>
 <div class="track" role="progressbar" aria-label="本轮进度" aria-valuemin="0" aria-valuemax="${s}" aria-valuenow="${t ? s : i.index + Number(e)}"><div style="width:${n}%"></div>${Z(s, (l) => `<i class="${l === i.index && !e && !t ? "now" : ""}"></i>`)}</div>
 <span class="score" aria-label="获得 ${i.stars} 颗星">${f("star")} ${i.stars}</span></div>`;
  }
  function S(e = "", t = "") {
    const n = i.phase === "input";
    if (((x.className = t), n)) {
      let s = r.kind ? `输入 1～${r.limit} 的两个乘数` : "点数字键填空，也可以用电脑键盘";
      x.innerHTML = `<div class="note">${f(t ? "bulb" : "hand")}<span>${e || s}</span></div><button data-act="skip" class="skip">跳过${f("next")}</button>`;
    } else {
      if (i.phase === "end") {
        x.innerHTML = `<strong>本轮已完成，共获得 ${i.stars} 颗星！</strong>`;
        return;
      }
      let [s, l] = i.values.map(E);
      x.innerHTML = `<div class="good">${f("check")} 答对了！ <strong>${ce(s, l)}</strong>${R("m" + s + l, "朗读算式")}</div>`;
    }
  }
  function Ee() {
    if (a.mode === 2) {
      je();
      return;
    }
    if (i.phase !== "input") return;
    i.hint = true;
    g();
    p("hint");
    let e;
    if (r.kind) {
      let t = U(r.p, r.limit),
        n = E(i.values[0]);
      if (n && n <= r.limit && r.p % n === 0 && r.p / n <= r.limit)
        e = `试试用 ${r.p} 除以 ${n}，商就是另一个乘数。`;
      else {
        let [s] = t[t.length - 1];
        e = `先填 ${s}，再想 ${s} 乘几等于 ${r.p}。`;
      }
    } else e = `共有 ${r.a} 盘，每盘 ${r.b} 颗。把 ${r.a} 个 ${r.b} 相加。`;
    S(e, "notice");
  }
  function F() {
    const e = i.phase !== "input",
      t = i.values;
    be();
    let n = (o, c) => he(o, o === 2 ? "product" : "factor", o === 2 ? 2 : 1, c, t[o], e),
      s = r.kind ? "哪两个数相乘等于下面的数？" : "数一数，写出乘法算式",
      l = r.kind
        ? `<div class="tree"><div class="target">${r.p}</div>
 <svg class="fork" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0 V18 Q150 35 132 35 H35 Q17 35 17 54 V90 M150 18 Q150 35 168 35 H265 Q283 35 283 54 V90" fill="none" stroke="#8fc6ef" stroke-width="6" stroke-linecap="round"/></svg></div>`
        : ve(r);
    if (
      ((oe.innerHTML = `<div class="task"><h2>${s}</h2>${R(r.kind ? "f" + r.p : "see", "朗读题目")}${!r.kind && r.a > 3 ? `<button data-act="zoom" aria-label="放大图片" title="放大图片" class="read">${f("magnify")}</button>` : ""}</div>
 ${l}
 <div class="equation ${r.kind ? "pair" : ""}">${n(0, "第一个乘数")}<em>×</em>${n(1, "第二个乘数")}${r.kind ? "" : `<em>=</em>${n(2, "积")}`}</div>`),
      (u = H(".part input")),
      !e)
    ) {
      let o = u.findIndex((c) => !c.value);
      m = Math.max(0, o);
      b = o < 0;
      V();
    }
    S();
    B();
  }
  function se() {
    if (i.phase === "ok") {
      Y();
      return;
    }
    if (i.phase === "end") {
      te();
      return;
    }
    let [e, t, n] = u.map((c) => E(c.value)),
      s = true,
      l = 0,
      o = "";
    if (
      (r.kind
        ? Math.max(e, t) > r.limit
          ? ((s = false), (l = e > r.limit ? 0 : 1), (o = "这道题的两个乘数都要在 1～" + r.limit + " 之间。"))
          : e * t !== r.p &&
            ((s = false),
            (l = r.p % e === 0 && r.p / e <= r.limit ? 1 : 0),
            (o = `${ce(e, t)}，${e * t > r.p ? "大于" : "小于"} ${r.p}，再试试。`))
        : (r.a === e && r.b === t) || (r.a === t && r.b === e)
          ? n !== e * t && ((s = false), (l = 2), (o = `乘数都对了！再算一算 ${e} × ${t}。`))
          : ((s = false), (l = e === r.a || e === r.b ? 1 : 0), (o = "两个乘数要对应盘数和每盘的颗数。")),
      !s)
    ) {
      i.tries++;
      me();
      p("no");
      I(l);
      u[l].classList.add("wrong");
      S(o, "error");
      G.matches ||
        u[l].animate(
          [
            {
              transform: "translateX(-5px)",
            },
            {
              transform: "translateX(5px)",
            },
            {
              transform: "translateX(-3px)",
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 260,
          },
        );
      return;
    }
    !i.tries && !i.hint && i.first++;
    i.stars++;
    i.phase = "ok";
    a.mode === 3 && delete a.book[r.key];
    g();
    K();
    p("yes");
    u.forEach((c) => {
      c.readOnly = true;
      c.classList.remove("hot", "wrong");
      c.classList.add("correct");
    });
    be();
    S();
    B();
    G.matches ||
      (select(".score").animate(
        [
          {
            transform: "scale(1.35) rotate(-8deg)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 410,
        },
      ),
      H(".plate,.target").forEach((M, $) =>
        M.animate(
          [
            {
              translate: "0 0",
            },
            {
              translate: "0 -6px",
            },
            {
              translate: "0 0",
            },
          ],
          {
            duration: 340,
            delay: $ * 37,
          },
        ),
      ));
  }
  function W() {
    const e = a.free;
    de.innerHTML = `<div class="tabs"><button data-act="type" data-v="0" aria-pressed="${!e.type}">输入积，找乘数</button><button data-act="type" data-v="1" aria-pressed="${!!e.type}">输入乘数，求积</button></div>`;
    const t = (n, s, l) => he(n, "large", s, l, e.values[n]);
    oe.innerHTML = `<div class="finder"><h2>${e.type ? "输入两个 1～99 的乘数" : "想看看哪个数的乘法组成？"}</h2>
 <div class="freeeq ${e.type ? "double" : ""}">${e.type ? t(0, 2, "第一个乘数") + "<em>×</em>" + t(1, 2, "第二个乘数") : t(0, 4, "输入积，范围 1 至 9999")}<span id="preview"></span></div></div>
 <div id="combinations"></div>`;
    u = H(".part input");
    x.className = "";
    x.innerHTML = "";
    m = Math.min(m, u.length - 1);
    b = !!u[m].value;
    V();
    O();
    B();
  }
  function O() {
    const e = a.free,
      t = e.result,
      n = select("#combinations");
    if (((select("#preview").textContent = e.type ? "= " + (t || "?") : ""), !t)) {
      n.innerHTML = `<div class="examples"><p>${e.type ? "填好第一个乘数，再点第二个输入框。" : "输入 1～9999 的整数，或试试下面的数。"}</p><div>${(e.type ? ["3×4", "6×6", "7×8", "9×9"] : ["12", "18", "24", "36"]).map((l) => `<button data-act="example" data-v="${l}">${l}</button>`).join("")}</div></div>`;
      x.innerHTML = "交换两个乘数的位置，积不变。";
      return;
    }
    let s = U(t, e.small ? 9 : 1 / 0);
    n.innerHTML = `<div class="filters"><strong>共 ${s.length} 组</strong><button data-act="small" aria-pressed="${e.small}">${e.small ? f("check") : ""}只看九九表</button><button data-act="swap">${f("swap")}交换乘数</button></div>
 <div class="results" tabindex="0">${
   s.length
     ? s
         .map(([l, o]) => {
           const [c, M] = e.flip ? [o, l] : [l, o];
           return `<div class="resultItem"><strong>${c} × ${M} = ${t}</strong>${l <= 9 && o <= 9 ? R("m" + c + M, "朗读算式") : ""}</div>`;
         })
         .join("")
     : '<p>九九表中没有这样的组合。<button data-act="small">查看全部</button></p>'
 }</div>`;
    x.innerHTML = "相同的两个乘数交换顺序只算一组。";
  }
  function $e() {
    const e = a.free;
    e.result = e.values.map(E).reduce((t, n) => t * n, 1);
    e.flip = e.type && E(e.values[0]) > E(e.values[1]);
    b = true;
    m = 0;
    e.small = false;
    V();
    O();
    B();
    g();
    p("yes");
  }
  function je() {
    N(
      "怎么找乘法组成？",
      '<div class="explain"><h3>已知积，找乘数</h3><p>输入一个正整数，点「查看组成」。比如 12 有 1 × 12、2 × 6、3 × 4 三组。点「只看九九表」就能筛选出两个乘数都不超过 9 的组合。</p><h3>已知乘数，求积</h3><p>点「输入乘数，求积」，依次填写两个 1～99 的整数，点「计算结果」。</p><p>九九表内的算式还可以点喇叭朗读。</p></div><button class="primary" data-act="close">知道了</button>',
    );
  }
  function ee(e) {
    a.free = {
      type: e,
      values: e ? ["", ""] : [""],
      result: null,
      flip: false,
      small: false,
    };
    m = 0;
    W();
    g();
  }
  const G = matchMedia("(prefers-reduced-motion:reduce)");
  select(".keys").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "erase"]
    .map(
      (e) =>
        `<button data-act="key" data-v="${e}" ${e === "erase" ? 'aria-label="退格"' : ""}>${e === "erase" ? f("back") : e === "clear" ? "清空" : e}</button>`,
    )
    .join("");
  function T() {
    return a.mode !== 2 && i.phase !== "input";
  }
  function V() {
    u.forEach((e, t) => e.classList.toggle("hot", !T() && t === m));
  }
  function I(e) {
    T() || !u[e] || ((m = e), (b = true), V());
  }
  function B() {
    let e = T();
    H(".keys button").forEach((n) => (n.disabled = e));
    select(".tip").disabled = e;
    select(".tip").innerHTML = f("bulb") + (a.mode === 2 ? "玩法" : "提示");
    let t = select("#confirm");
    t.innerHTML = e
      ? f("arrow") + (i.phase === "end" || i.index === i.items.length - 1 ? "查看成绩" : "下一题")
      : a.mode === 2
        ? a.free.result
          ? f("reset") + "重新输入"
          : f("find") + (a.free.type ? "计算结果" : "查看组成")
        : f("check") + "确认答案";
  }
  function P(e) {
    p("no");
    a.mode === 2 ? L(e) : S(e, "error");
  }
  function D() {
    let e = a.mode === 2 ? a.free : i;
    e.values = u.map((t) => t.value);
    u.forEach((t) => t.classList.remove("wrong"));
    a.mode === 2 ? e.result && ((e.result = null), O(), B()) : S();
    V();
    g();
  }
  function ge(e) {
    if (T()) return;
    k();
    L();
    let t = u[m];
    if (e === "clear") {
      a.mode === 2 ? ee(a.free.type) : (u.forEach((s) => (s.value = "")), (m = 0), (b = false), D());
      p("erase");
      return;
    }
    if (e === "erase") {
      !t.value && m > 0 && (t = u[--m]);
      t.value = t.value.slice(0, -1);
      b = false;
      D();
      p("erase");
      return;
    }
    if (!/^\d$/.test(e)) return;
    let n = b ? "" : t.value;
    if (!n && e === "0") {
      P("请从 1～9 开始输入。");
      return;
    }
    if (n.length >= t.maxLength) {
      P("这一格最多填 " + t.maxLength + " 位。点输入框可重填。");
      return;
    }
    t.value = n + e;
    b = false;
    t.value.length === t.maxLength && m < u.length - 1 && (m++, (b = true));
    D();
    p("tap");
    G.matches ||
      t.animate(
        [
          {
            transform: "scale(1.065)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 140,
        },
      );
  }
  function ye() {
    if (T()) {
      se();
      return;
    }
    const e = u.findIndex((t) => !t.value || +t.value <= 0);
    if (e >= 0) {
      I(e);
      P("还有空格，请先填上数字。");
      return;
    }
    a.mode === 2 ? (a.free.result ? (ee(a.free.type), p("reset")) : $e()) : se();
  }
  function Se() {
    const e = (t, n, s, l) =>
      t
        .map(
          (o) =>
            `<button data-act="option" data-key="${s}" data-v="${o}" aria-pressed="${o === n}">${s === "limit" ? "1～" : ""}${o}${l}</button>`,
        )
        .join("");
    N(
      "练习设置",
      `<div class="settings">
 <h3>乘数范围</h3><div>${e([5, 9], a.limit, "limit", "")}</div>
 <h3>每轮题量</h3><div>${e([5, 10, 20], a.total, "total", " 题")}</div>
 <p>开始新一轮会重新生成两种练习的题目，错题本会保留。</p>
 <h3>输入方法</h3><p>点输入框，再按数字。用电脑时，可按方向键切换空格，按回车提交。错题和跳过的题都会进入错题本。</p>
 </div><button class="primary" data-act="saveSettings">开始新一轮</button>`,
    );
  }
  function Me() {
    const e = Object.values(a.book),
      t = e
        .map(
          (n) =>
            `<div><span>${n.kind ? "找乘数" : "看图列式"}</span><b>${n.kind ? "? × ? = " + n.p : n.a + " 盘，每盘 " + n.b + " 颗"}</b>${R(n.kind ? "f" + n.p : "see", "朗读题目")}</div>`,
        )
        .join("");
    N(
      "错题本",
      e.length
        ? `<p>共 ${e.length} 题，重练答对后会自动移出。</p><div class="mistakes">${t}</div><button class="primary" data-act="review">开始重练 ${f("arrow")}</button>`
        : `<img alt="" class="puppy" src="${select(".cub").src}"><h3>错题本是空的</h3><p>做错或跳过的题会出现在这里。</p><button data-act="close" class="primary">继续练习</button>`,
    );
  }
  function ze() {
    if (!Object.keys(a.book).length) {
      Me();
      return;
    }
    a.rounds[3] = _(Object.values(a.book));
    q(3);
    p("open");
  }
  function Oe() {
    let e = (t) => +h.querySelector('[data-key="' + t + '"][aria-pressed="true"]').dataset.v;
    a.limit = e("limit");
    a.total = e("total");
    a.rounds = [z(0, false), z(1, false), null, null];
    q(a.mode === 1 ? 1 : 0);
    p("open");
  }
  function te() {
    const e = Object.keys(a.book).length,
      t = a.mode === 3 && !e;
    N(
      t ? "错题全部练会啦！" : "本轮练习完成",
      `<img class="puppy" src="${select(".cub").src}" alt="">
 <div class="total">${f("star")} ${i.stars} / ${i.items.length}</div>
 <div class="recap"><div><b>${i.first}</b>独立答对</div><div><b>${i.stars - i.first}</b>提示或订正后答对</div><div><b>${i.missed}</b>跳过</div></div>
 <button class="primary" data-act="${t ? "return" : "retry"}">${f("reset")}${t ? "返回练习" : "再练一轮"}</button>
 ${e ? `<button class="link" data-act="review">去错题本重练（${e}）</button>` : ""}`,
      "summary",
    );
  }
  const J = {
    zoom() {
      N(
        "放大数一数",
        "<p>数完一盘就点一下，再点可取消标记。</p>" +
          ve(r, true) +
          '<button class="primary" data-act="close">返回算式</button>',
        "zoomed",
      );
    },
    mark(e, t) {
      const n = t.getAttribute("aria-pressed") === "true";
      t.setAttribute("aria-pressed", !n);
      p(n ? "erase" : "tap");
    },
    mode(e) {
      a.mode !== e && (q(e), p("open"));
    },
    next() {
      Y();
    },
    skip() {
      T() || Y(true);
    },
    key: ge,
    enter: ye,
    hint: Ee,
    book: Me,
    review: ze,
    retry: Ae,
    return() {
      var t;
      let e = a.last;
      ((t = a.rounds[e]) == null ? undefined : t.phase) === "end" && (a.rounds[e] = z(e, false));
      q(e);
    },
    sound() {
      a.sound = !a.sound;
      A.pause();
      K();
      g();
      p("tap");
      L(a.sound ? "游戏音效已开启" : "音效已关闭，仍可点喇叭朗读");
    },
    settings: Se,
    saveSettings: Oe,
    option(e, t) {
      H('[data-key="' + t.dataset.key + '"]').forEach((n) => n.setAttribute("aria-pressed", n === t));
      p("tap");
    },
    close() {
      h.close();
    },
    type(e) {
      a.free.type !== e && (ee(e), p("open"));
    },
    example(e, t) {
      a.free.values = t.dataset.v.split("×");
      W();
      $e();
    },
    small() {
      a.free.small = !a.free.small;
      O();
      g();
      p("tap");
    },
    swap() {
      a.free.flip = !a.free.flip;
      O();
      g();
      p("tap");
    },
  };
  h.addEventListener("close", k);
  document.addEventListener("click", (e) => {
    var o;
    const t = e.target.closest("[data-slot]");
    if (t) {
      I(+t.dataset.slot);
      return;
    }
    if (e.target === h && e.clientX) {
      const c = h.getBoundingClientRect();
      (e.clientX < c.left || e.clientX > c.right || e.clientY < c.top || e.clientY > c.bottom) && h.close();
    }
    const n = e.target.closest("[data-act]");
    if (!n || n.disabled) return;
    const s = n.dataset.act,
      l = n.dataset.v;
    if (s === "say") {
      He(l);
      return;
    }
    k();
    L();
    (o = J[s]) == null || o.call(J, s === "key" ? l : +l, n);
  });
  document.addEventListener("focusin", (e) => {
    e.target.matches("[data-slot]") && I(+e.target.dataset.slot);
  });
  document.addEventListener("input", (e) => {
    const t = +e.target.dataset.slot;
    !u[t] ||
      T() ||
      ((m = t),
      (b = false),
      (u[t].value = u[t].value.replace(/\D/g, "").replace(/^0+/, "").slice(0, u[t].maxLength)),
      u[t].value.length === u[t].maxLength && m < u.length - 1 && (m++, (b = true)),
      D());
  });
  document.addEventListener("keydown", (e) => {
    if (h.open || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.key;
    if (/^\d$/.test(t) || t === "Backspace" || t === "Delete") {
      e.preventDefault();
      e.target.closest("button") && e.target.closest("button").blur();
      ge(t === "Backspace" ? "erase" : t === "Delete" ? "clear" : t);
      return;
    }
    if (t === "Enter") {
      if (
        e.target.closest("button") &&
        e.target.matches(":focus-visible") &&
        !e.target.closest('[data-act="enter"]')
      )
        return;
      e.preventDefault();
      e.repeat || (k(), L(), ye());
    } else
      ["ArrowLeft", "ArrowRight", "x", "*", "="].includes(t) &&
        (e.preventDefault(), I(Math.min(u.length - 1, Math.max(0, m + (t === "ArrowLeft" ? -1 : 1)))));
  });
  q(a.mode);
})();
