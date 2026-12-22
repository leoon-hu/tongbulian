"use strict";

(() => {
  const Ye = [
      [
        ["铅笔", "支", 100, 1],
        ["橡皮", "块", 50, 3],
        ["练习本", "本", 250, 2],
        ["直尺", "把", 200, 3],
        ["彩铅", "盒", 1200, 1],
        ["剪刀", "把", 450, 3],
        ["胶棒", "支", 180, 3],
        ["笔袋", "个", 1500, 4],
        ["书包", "个", 3800, 4],
        ["钢笔", "支", 960, 1],
        ["便利贴", "本", 125, 2],
        ["卷笔刀", "个", 300, 3],
        ["圆珠笔", "支", 135, 1],
        ["图画本", "本", 520, 2],
        ["胶带座", "个", 680, 3],
        ["毛笔", "支", 800, 1],
        ["字典", "本", 1980, 2],
        ["水彩笔", "盒", 1675, 1],
      ],
      [
        "8be511a9ba95",
        "259fbb978262",
        "6c89065add62",
        "dda40fb6be36",
        "14f9ca460098",
        "521792a3197d",
        "3badc3b2757d",
        "a375ba972ff8",
        "ca5a845e5e8f",
        "9f93607d1199",
        "7d34b49c0b29",
        "a6feab136212",
        "f019dc8f8bb9",
        "2b8d2b26daad",
        "32ed25bb5862",
        "52fa8006092d",
        "783d41e2aec9",
        "906305c680a7",
        "ee940ad4eac8",
        "75168a7f47e9",
        "d1753f2e0b0b",
        "637bfac32bbc",
        "cd137e43dc6c",
        "604acf837ff6",
        "09f5a88e07c6",
        "762a0d69ed5a",
        "8d605487f330",
        "74c4089a825d",
        "34b162983695",
      ],
      [
        "欢迎光临松鼠文具店！",
        "按清单选文具，别忘了核对数量。",
        "单价乘数量，再把每种文具的小计相加。",
        "请点选钱币。可以正好付清，也可以多付再找零。",
        "付出的钱减去总价，就是找回的钱。",
        "高价减低价，算出相差多少钱。",
        "先算剩下多少钱，再看够买几件。",
        "一元等于十角，一角等于十分。单位相同再计算。",
        "答对啦，送你一颗星！",
        "再检查一下单位和数量。",
        "交易成功，收好小票！",
      ],
    ],
    select = (e) => document.querySelector(e),
    qe = (e) => [...document.querySelectorAll(e)],
    ge = (e, t = 22, s = 24, n = "") =>
      `<svg class="${n}" width="${t}" height="${t}" viewBox="0 0 ${s} ${s}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,
    He = {
      next: "M9 5l7 7-7 7",
      close: "M6 6l12 12M6 18 18 6",
      back: "M20 12H4m7-7-7 7 7 7",
      down: "M5 9l7 7 7-7",
      sound: "M3 9h4l5-5v16l-5-5H3zm13 0q3 3 0 6m3-10q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6",
      stop: "M6 5h12v14H6z",
      lock: "M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5zm7 4v2",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 4.4 2.6Q12 12 12 14m0 3v.1",
      pin: "M12 22S4 14.5 4 9a8 8 0 1 1 16 0c0 5.5-8 13-8 13zm3-13a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
      note: "M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M11 8h5m-5 5h4",
      pen: "M15 5l4 4M3 21l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16zm10 0h8",
      ok: "M4 12l5 5L20 6",
      hint: "M8.5 17c0-4-4-4-4-9a7.5 7.5 0 0 1 15 0c0 5-4 5-4 9zM10 21h4m-2-4v-6m-3-2 3 3 3-3",
      reset: "M3 11a9 9 0 1 1 3 8M3 4v7h7",
      undo: "M9 4l-6 6 6 6m-6-6h11q7 0 7 10",
      del: "M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7",
      flag: "M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0",
      erase: "M3 15l10-12 9 7-10 11H9zm4-5 9 7m-6 4h11",
      home: "M2 12 12 3l10 9m-17-1v10h5v-7h4v7h5V11",
      map: "M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15m8-12v15",
    },
    Xe = "M16 2L20.6 10.5 30 12 23 19 24.6 29 16 24.3 7.4 29 9 19 2 12 11.4 10.5Z",
    Me = {
      star: `<path d="${Xe}" fill="#ffba0f" stroke="#ed900b" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 2L20.6 10.5 30 12 16 16 2 12 11.4 10.5Z" fill="#ffec6a"/><path d="M16 2V16L2 12 11.4 10.5Z" fill="#fff399"/><path d="M16 16L9 19 7.4 29 16 24Z" fill="#ffda21"/><path d="M16 16L30 12 23 19 24.6 29Z" fill="#ff980f"/>`,
      cup: '<path d="M9 6H2q0 11 10 11m11-11h7q0 11-10 11M16 16v10M10 26h12" stroke="#e98113" stroke-width="3"/><path d="M6 3h20L24 14Q16 27 8 14Z" fill="#ffb115" stroke="#ed8d0e" stroke-width="1.4"/><path d="M8 4h7v13Q9 15 8 4" fill="#ffdd4b"/><path d="M7 3h18" stroke="#ffe97f" stroke-width="3"/><path d="M9 26h14l2 4H7z" fill="#ee7633"/><path d="M16 5l1.6 3.1 3.4.5-2.5 2.5.6 3.4L16 13l-3.1 1.5.6-3.4L11 8.6l3.4-.5z" fill="white"/>',
      book: '<path fill="#2c66d3" d="M5 5q0-3 4-3h17v27H9q-4 0-4-4z"/><path d="M9 23h16v4H9q-3-2 0-4" fill="white"/><path fill="#6698ff" d="M5 5q0-3 4-3h18v20H9q-3 0-4 3z"/><path d="M10 2v20" stroke="#386edf" stroke-width="2"/><path d="M15 8h8M15 12h6" stroke="white" stroke-width="2"/><path d="M17 24h5v7l-2.5-2-2.5 2" fill="#ff7658"/>',
      compass:
        '<circle cx="16" cy="16" r="15" fill="#fb9911"/><circle cx="16" cy="15" r="14" fill="#ffdb45"/><circle cx="16" cy="15" r="10.8" fill="#fff" stroke="#ed9e23" stroke-width="1"/><path d="M23 7l-4 11-6-6Z" fill="#ff6451"/><path d="M9 23l4-11 6 6Z" fill="#167ae6"/><circle cx="16" cy="15" r="2" fill="#19468a"/>',
    },
    l = (e, t = 21) =>
      Me[e] ? ge('<g stroke="none">' + Me[e] + "</g>", t, 32, "ico " + e) : ge(`<path d="${He[e]}"/>`, t),
    [Fe, Je, _e] = Ye,
    Q = Fe.map(([e, t, s, n], a) => ({
      name: e,
      unit: t,
      price: s,
      group: n,
      id: a,
    })),
    je = [1e4, 5e3, 2e3, 1e3, 500, 100, 50, 10, 5, 2, 1],
    ce = ["整元", "元角", "元角分"],
    et = ["全部", "书写", "本册", "工具", "收纳"],
    oe = ["算总价", "找零钱", "比价格", "够买几件", "综合练习"],
    de = Q.map((e) => e.id),
    ie = (e) => Q[e].price,
    M = (e) =>
      Object.entries(e)
        .filter(([, t]) => t > 0)
        .map(([t, s]) => ({
          ...Q[t],
          qty: s,
          subtotal: s * ie(t),
        })),
    W = (e) => M(e).reduce((t, s) => t + s.qty, 0),
    q = (e) => M(e).reduce((t, s) => t + s.subtotal, 0);
  const u = (e) => String(Math.floor(e / 100)) + "." + String(e % 100).padStart(2, "0"),
    g = (e) => u(e) + " 元",
    ae = (e) => (e >= 100 ? e / 100 + "元" : e >= 10 ? e / 10 + "角" : e + "分");
  function se(e) {
    return (
      [Math.floor(e / 100), Math.floor(e / 10) % 10, e % 10]
        .map((s, n) => (s ? s + "元角分"[n] : ""))
        .join("") || "0元"
    );
  }
  function Te(e, t = false) {
    const s = String(e).normalize("NFKC").trim();
    if (t) return /^\d{1,6}$/.test(s) ? Number(s) : null;
    if (!/^(?:\d{1,6}(?:\.\d{0,2})?|\.\d{1,2})$/.test(s)) return null;
    const [n, a = ""] = s.split(".");
    return Number(n) * 100 + Number(a.padEnd(2, "0"));
  }
  const D = (e, t) => e + Math.floor(Math.random() * (t - e + 1));
  function Y(e) {
    const t = [...e];
    for (let s = t.length - 1; s > 0; s--) {
      let n = D(0, s);
      [t[n], t[s]] = [t[s], t[n]];
    }
    return t;
  }
  function Be(e) {
    return e[D(0, e.length - 1)];
  }
  const X = (e) => [100, 10, 1][e];
  function pe(e, t, s, n = de) {
    let a = n.filter((f) => ie(f) % X(e) === 0);
    const c = e ? a.filter((f) => ie(f) % X(e - 1) !== 0) : a,
      o = Be(c.length ? c : a),
      m = Y([o, ...Y(a.filter((f) => f !== o)).slice(0, t - 1)]);
    return Object.fromEntries(m.map((f) => [f, D(1, s)]));
  }
  function tt(e, t) {
    const s = [];
    for (let n of M(e)) {
      const a = n.qty - (t[n.id] || 0);
      a && s.push(n.name + (a > 0 ? "少了" : "多了") + Math.abs(a) + n.unit);
    }
    for (let n of M(t)) e[n.id] || s.push("清单里没有" + n.name);
    return s;
  }
  function st(e) {
    return Be([100, 500, 1e3, 2e3, 5e3, 1e4, 15e3, 2e4, 25e3, 3e4].filter((s) => s > e).slice(0, 2));
  }
  function nt(e, t) {
    let s = pe(e, t === 0 ? 2 : t < 3 ? 3 : 4, t < 2 ? 1 : t < 4 ? 2 : 3),
      n = M(s).map((c) => c.id),
      a = Y([...n, ...Y(de.filter((c) => !s[c])).slice(0, 9 - n.length)]);
    return {
      d: e,
      j: t,
      target: s,
      shown: a,
      cart: {},
      clean: true,
    };
  }
  function it(e, t, s) {
    const n = t === 4 ? [0, 1, 2, 3, 1][s] : t;
    let a = pe(e, n === 2 || n === 3 || s % 2 ? 2 : 3, n === 2 || s < 1 ? 1 : 3),
      c = M(a),
      o = q(a),
      m = o,
      f = 0,
      k = "这些文具一共要收多少钱？",
      b = Ce(a),
      V = "元";
    if (n === 1)
      ((f = st(o)),
        (m = f - o),
        (k = "顾客付了 " + g(f) + "，应找回多少钱？"),
        b.push("实付减总价　" + u(f) + " − " + u(o) + " = " + g(m)));
    else if (n === 2) {
      const [h, v] = c.slice().sort((B, K) => B.price - K.price);
      k = v.name + "比" + h.name + "贵多少钱？";
      m = v.price - h.price;
      b = ["用较高的单价减去较低的单价。", u(v.price) + " − " + u(h.price) + " = " + g(m)];
    } else if (n === 3) {
      const [h, v] = c;
      m = D(1, 6);
      f = h.subtotal + m * v.price + D(0, v.price / X(e) - 1) * X(e);
      V = v.unit;
      k =
        "有 " +
        g(f) +
        "，买了 " +
        h.qty +
        h.unit +
        h.name +
        " 后，剩下的钱最多还能买几" +
        v.unit +
        v.name +
        "？";
      const B = f - h.subtotal;
      b = [
        "先算" + h.name + "的钱　" + u(h.price) + " × " + h.qty + " = " + g(h.subtotal),
        "还剩　" + u(f) + " − " + u(h.subtotal) + " = " + g(B),
        m +
          v.unit +
          v.name +
          "要 " +
          g(m * v.price) +
          "，再多买一" +
          v.unit +
          "要 " +
          g((m + 1) * v.price) +
          "，钱就不够了。",
      ];
      a = {
        [h.id]: h.qty,
        [v.id]: 1,
      };
    }
    return {
      t: n,
      d: e,
      cart: a,
      answer: m,
      prompt: k,
      bill: f,
      unit: V,
      steps: b,
    };
  }
  function Ce(e) {
    const t = M(e),
      s = t
        .filter((n) => n.qty > 1)
        .map((n) => n.name + "　" + u(n.price) + " × " + n.qty + " = " + g(n.subtotal));
    t.length > 1 && s.push("合计　" + t.map((n) => u(n.subtotal)).join(" ＋ ") + " = " + g(q(e)));
    s.length || s.push(t[0].name + "一" + t[0].unit + "，单价就是总价。");
    return s;
  }
  function $e(e, t) {
    const s = [],
      n = new Set();
    for (let a = 0; a < 5; a++) {
      let c, o;
      do ((c = t < 0 ? nt(e, a) : it(e, t, a)), (o = JSON.stringify(c.target || c.cart)));
      while (n.has(o));
      s.push(c);
      n.add(o);
    }
    return {
      d: e,
      type: t,
      set: s,
      index: 0,
      over: false,
    };
  }
  const Se = (e) => [20, 22, 23, 24][e],
    at = (e) => (e.t === 3 ? e.answer + e.unit : g(e.answer));
  Object.assign(He, {
    cart: "M2 4h3l3 12h10l4-9H6M9 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0m10 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0",
    basket: "M2 9h20l-3 12H5zM7 9l4-6m6 6-4-6m-3 10v4m4-4v4",
    receipt: "M5 22V2l3 2 4-2 4 2 3-2v20l-3-2-4 2-4-2zM9 8h6M9 12h6m-6 4h3",
    calc: "M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2zM8 7h8M8 12h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1",
    plus: "M5 12h14M12 5v14",
    minus: "M5 12h14",
    cash: "M3 5h18v14H3zM12 9a3 3 0 1 0 .1 0M6 12h.1m12 0h.1",
    dice: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zm3 5h.1m8 0h.1M12 12h.1M8 16h.1m8 0h.1",
    list: "M9 4h10v17H4V4h4m0 0V2h7v4H8zm0 7 1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3",
    shop: "M3 10l2-7h14l2 7q-2 5-6 1-3 4-6 0-4 4-6-1m2 4v7h14v-7m-9 7v-6h4v6",
    prev: "M15 5l-7 7 7 7",
    bell: "M3 18l3-5v-3a6 6 0 1 1 12 0v3l3 5H3zm7 3q2 2 4 0M12 2v2",
    backspace: "M9 4h13v16H9L2 12zM12 9l6 6m0-6-6 6",
  });
  const r = (e, t, s = "", n = "", a = "") =>
      `<button type="button" data-do="${e}" class="${s}" ${n ? 'aria-label="' + n + '" title="' + n + '"' : ""} ${a}>${t}</button>`,
    I = (e, t, s, n = "") => r(e, t, n + (s ? " on" : ""), "", 'aria-pressed="' + s + '"'),
    x = (e, t = "听一听", s = 18) => r("hear:" + e, l("sound", s), "read", t),
    ne = (e, t = "") =>
      `<i aria-hidden="true" class="pic ${e >= 9 ? "more" : ""} ${t}" style="background-position:${(e % 3) * 50}% ${Math.floor((e % 9) / 3) * 50}%"></i>`,
    Re = "squirrel.store.v1",
    ue = select("#game"),
    C = select("#layer"),
    G = select("#fx"),
    O = select("#voice");
  let i = {
    mode: 0,
    stars: 0,
    bills: [],
    miss: [],
    orders: {},
    drills: {},
    lev: 0,
    diff: 0,
    type: 4,
    sound: true,
    free: {
      cart: {},
      clean: true,
    },
  };
  try {
    let e = JSON.parse(localStorage.getItem(Re));
    e != null && e.free && e.orders && e.drills && Array.isArray(e.miss) && Object.assign(i, e);
  } catch {}
  let Z = 0,
    w = 0,
    j = "",
    we,
    P,
    U = 0,
    re = -1,
    xe = false,
    p = "",
    $ = null;
  const F = () => i.diff + "." + i.type;
  function z() {
    return $ || (i.mode === 1 ? i.orders[i.lev] : i.drills[F()]);
  }
  function y() {
    if (i.mode === 0) return i.free;
    let e = z();
    return e.set[e.index];
  }
  function N() {
    try {
      localStorage.setItem(Re, JSON.stringify(i));
    } catch {
      xe || E("当前浏览器只能临时保存");
      xe = true;
    }
  }
  function E(e) {
    let t = select("#toast");
    t.textContent = e;
    t.hidden = false;
    clearTimeout(we);
    we = setTimeout(() => (t.hidden = true), 2100);
  }
  const ze = (e) => {
    var t;
    return ((t = window.__tracks) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
  };
  function L(e) {
    i.sound && ((G.src = ze(e)), G.play().catch(() => {}));
  }
  function S() {
    O.pause();
    U++;
    re = -1;
    qe(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  function rt(e, t) {
    const s = re;
    if ((S(), s === e)) return;
    G.pause();
    re = e;
    const n = U;
    t == null || t.classList.add("speaking");
    const a = () => {
      n === U && (S(), E("音频未能播放，可以直接看文字。"));
    };
    O.onended = () => {
      n === U && S();
    };
    O.onerror = a;
    O.src = ze(Je[e]);
    O.play().catch(a);
  }
  function J() {
    S();
    C.hidden = true;
    C.innerHTML = "";
    j = "";
    document.body.classList.remove("locked");
    select("main").removeAttribute("inert");
    P == null ||
      P.focus({
        preventScroll: true,
      });
  }
  function T(e, t, s) {
    S();
    select("#toast").hidden = true;
    C.hidden && (P = document.activeElement);
    j = e;
    document.body.classList.add("locked");
    select("main").setAttribute("inert", "");
    C.innerHTML = `<section class="modal ${e}" role="dialog" aria-modal="true" aria-labelledby="title"><div class="bar"><h2 id="title">${t}</h2>${r("close", l("close", 20), "circle", "关闭")}</div><div class="content">${s}</div></section>`;
    C.hidden = false;
    C.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function Ve() {
    select("#record").innerHTML =
      r("records", l("star", 25) + "<strong>" + i.stars + "</strong>", "total", "我的星星") +
      r("records", l("receipt", 20) + "<span>记录</span>", "records", "小票和错题本");
    select("#tools").innerHTML =
      r("sound", l(i.sound ? "sound" : "mute", 21), "circle", i.sound ? "关闭操作音效" : "开启操作音效") +
      r("help", l("help", 22), "circle", "玩法说明");
    select("#modes").innerHTML = ["自由购物", "采购闯关", "收银挑战"]
      .map((e, t) => I("mode:" + t, l(["basket", "list", "calc"][t], 20) + e, i.mode === t))
      .join("");
  }
  function H(e = false) {
    S();
    C.hidden || J();
    i.mode === 1 && (i.orders[i.lev] ??= $e(i.lev, -1));
    i.mode === 2 && (i.drills[F()] ??= $e(i.diff, i.type));
    Ve();
    document.body.dataset.mode = i.mode;
    select("#dock").innerHTML = "";
    i.mode && z().over ? vt() : i.mode === 2 ? ft() : ee();
    N();
    e && window.scrollTo(0, 0);
  }
  const De = (e) =>
      `<div class="track"><strong>第 ${e.index + 1} / ${e.set.length} ${e.type < 0 ? "单" : "题"}</strong><span>${e.set.map((t, s) => `<i class="${t.done ? (t.clean ? "fine" : "tried") : s === e.index ? "now" : ""}"></i>`).join("")}</span></div>`,
    fe = (e, t) => `<div class="levels">${ce.map((s, n) => I(e + ":" + n, s, t === n)).join("")}</div>`,
    me = (e) => `<section class="steps">${e.map((t) => "<p>" + t + "</p>").join("")}</section>`,
    _ = (e) => `<div class="tip">${x(e, "听提示", 17)}<span>${_e[e - 18]}</span></div>`;
  function he() {
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
      for (let e = 0; e < 30; e++) {
        const t = document.createElement("i");
        t.style.cssText =
          "left:" +
          D(3, 97) +
          "%;background:" +
          ["#ffc329", "#f78760", "#56c6ff", "#17c7a1"][e % 4] +
          ";animation-delay:" +
          D(0, 350) +
          "ms";
        select("#confetti").append(t);
        setTimeout(() => t.remove(), 2100);
      }
  }
  const Ne = '<img class="bag" src="./art/basket.webp" alt="" draggable="false" width="110" height="110">';
  function lt(e) {
    let t = Q[e],
      s = y().cart[e] || 0;
    return `<article class="item ${s ? "picked" : ""}">${r("add:" + e, ne(e) + "<strong>" + t.name + '</strong><div class="pr"><span><small>¥</small>' + u(t.price) + "</span><i>" + l("plus", 19) + "</i></div>", "buy", "加入" + t.name + "，每" + t.unit + se(t.price) + (s ? "，已选" + s + t.unit : ""))}${x(e, "听" + t.name + "单价", 16)}${s ? "<em>×" + s + "</em>" : ""}</article>`;
  }
  function ve(e, t = false, s = false) {
    return M(e)
      .map(
        (n) =>
          `<div class="row">${ne(n.id)}<div><strong>${n.name}</strong><small>¥${u(n.price)} / ${n.unit}</small></div>${t ? '<div class="amount">' + r("minus:" + n.id, l("minus", 17), "", "少选一" + n.unit + n.name) + "<b>" + n.qty + "</b>" + r("add:" + n.id, l("plus", 17), "", "再选一" + n.unit + n.name) + "</div>" : "<b>× " + n.qty + "</b>"}${s ? "<strong>¥" + u(n.subtotal) + "</strong>" : ""}</div>`,
      )
      .join("");
  }
  function Ie(e) {
    const t = W(e.cart);
    return `<div class="cartlist">${t ? ve(e.cart, true) : '<div class="empty">' + Ne + "<h3>购物篮还是空的</h3><p>" + (i.mode ? "按清单把文具放进来吧" : "点文具旁的 ＋ 加入购物篮") + "</p>" + (i.mode ? "" : r("random", l("dice", 19) + "随机选几件", "secondary")) + "</div>"}</div><div class="under"><div class="flex"><span>${t ? "一共多少钱？" : "待计算总价"}</span><strong>¥ ？</strong></div>${r("checkout", l("cash") + (e.checkout ? "继续结算" : "去结算") + l("next", 18), "primary wide" + (t ? "" : " idle"))}</div>`;
  }
  const We = () => r("clear", l("del", 16) + "清空", "clear");
  function le() {
    let e = y(),
      t = W(e.cart);
    T(
      "bagbox",
      l("basket") + "购物篮 <small>" + t + " 件</small>",
      (t ? '<div class="rside">' + We() + "</div>" : "") + Ie(e),
    );
  }
  function ct(e) {
    return `<div class="mission panel"><div class="flex">${De(z())}${fe("lev", i.lev)}</div><div class="targets"><b>采购单${x(19, "听采购提示", 15)}</b>${M(
      e.target,
    )
      .map(
        (t) =>
          '<span class="' +
          (e.cart[t.id] === t.qty ? "hit" : "") +
          '">' +
          (e.cart[t.id] === t.qty ? l("ok", 14) : "") +
          t.name +
          " × " +
          t.qty +
          "</span>",
      )
      .join("")}</div></div>`;
  }
  function ee() {
    let e = y(),
      t = W(e.cart),
      s = i.mode ? e.shown : de.filter((o) => !Z || Q[o].group === Z),
      n = Math.ceil(s.length / 9);
    w >= n && (w = 0);
    let a = i.mode
        ? ""
        : '<div class="categories">' + et.map((o, m) => I("cat:" + m, o, Z === m)).join("") + "</div>",
      c =
        n > 1
          ? '<div class="paging">' +
            r("flip", l("prev", 19), "", "上一页") +
            "<b>" +
            (w + 1) +
            " <span>/ " +
            n +
            "</span></b>" +
            r("flip", l("next", 19), "", "下一页") +
            "</div>"
          : "";
    ue.innerHTML =
      (i.mode ? ct(e) : "") +
      `<div class="store"><section class="panel shelf">${a}<div class="grid">${s
        .slice(w * 9, w * 9 + 9)
        .map(lt)
        .join(
          "",
        )}</div>${c}</section><aside class="panel"><div class="bar"><h2>${l("basket", 24)}购物篮<small>${t} 件</small></h2>${t ? We() : ""}</div>${Ie(e)}</aside></div>`;
    select("#dock").innerHTML =
      `<div>${r("bag", Ne + "<span><b>购物篮 <em>" + t + "</em></b><small>" + (t ? "点这里调整数量" : "挑选喜欢的文具") + "</small></span>", "view")}${!i.mode && !t ? r("random", l("dice", 20), "shuffle", "随机选几件") : ""}${r("checkout", (e.checkout ? "继续结算" : "去结算") + l("next", 17), "primary")}</div>`;
  }
  function ot(e, t, s) {
    var b, V, h;
    let n = y(),
      a = n.cart,
      c = (b = s == null ? undefined : s.closest(".item")) == null ? undefined : b.querySelector(".pic"),
      o = c == null ? undefined : c.getBoundingClientRect(),
      m = j === "bagbox",
      f = ((V = select(".cartlist")) == null ? undefined : V.scrollTop) || 0,
      k = ((h = select(".content")) == null ? undefined : h.scrollTop) || 0;
    if (e === "add") {
      if (a[t] >= 9) {
        E("每种文具最多选 9 件");
        return;
      }
      a[t] = (a[t] || 0) + 1;
    } else
      e === "minus"
        ? --a[t] <= 0 && delete a[t]
        : e === "random"
          ? (n.cart = pe(1, 3, 2))
          : ((n.cart = {}), i.mode || (n.clean = true));
    if (
      (delete n.checkout,
      L(e === "add" || e === "random" ? "put" : "back"),
      ee(),
      N(),
      (select(".cartlist").scrollTop = f),
      m && (le(), (select(".content").scrollTop = k)),
      o && !matchMedia("(prefers-reduced-motion:reduce)").matches && c.animate)
    ) {
      let v = select(
          matchMedia("(max-width:760px)").matches ? "#dock .bag" : "aside h2",
        ).getBoundingClientRect(),
        B = c.cloneNode(true);
      B.style.cssText +=
        ";position:fixed;z-index:12;pointer-events:none;left:" +
        o.left +
        "px;top:" +
        o.top +
        "px;width:" +
        o.width +
        "px;";
      document.body.append(B);
      let K = v.x - o.x,
        ke = v.y - o.y;
      B.animate(
        [
          {
            transform: "translate(0,0)",
          },
          {
            transform: "translate(" + K * 0.5 + "px," + (ke * 0.5 - 55) + "px) scale(.85)",
          },
          {
            transform: "translate(" + K + "px," + ke + "px) scale(.25)",
            opacity: 0.3,
          },
        ],
        {
          duration: 410,
          easing: "ease-in-out",
        },
      ).onfinish = () => B.remove();
    }
  }
  const R = (e) => e.paid.reduce((t, s) => t + s, 0),
    Ee = (e) => (p && e === "元" && p.length <= 7 ? se(Te(p)) : "");
  function Oe(e = "元") {
    return `<div class="display"><small id="readout">${Ee(e)}</small><output id="entry" aria-live="polite">${p}</output><span>${e}</span></div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, e === "元" ? "." : "C", 0, "del"].map((t) => r("num:" + t, t === "del" ? l("backspace", 23) : t, "key", t === "del" ? "删除一位" : t === "C" ? "清除" : "")).join("")}</div><div class="warning" id="warning" role="status"></div>`;
  }
  function be(e) {
    const t = select("#entry");
    if (t) {
      if (e === "del") p = p.slice(0, -1);
      else if (e === "C") p = "";
      else if (e === ".")
        !p.includes(".") && t.nextElementSibling.textContent === "元" && (p = (p || "0") + ".");
      else if (/^\d$/.test(e)) {
        if (p.includes(".") ? p.split(".")[1].length === 2 : p.length >= 6) return;
        p = p === "0" ? e : p + e;
      }
      t.textContent = p;
      select("#readout").textContent = Ee(t.nextElementSibling.textContent);
      select("#warning").textContent = "";
    }
  }
  function te(e) {
    let t = select("#warning");
    if (!t) return E(e);
    t.textContent = e;
    (t.getBoundingClientRect().bottom > innerHeight || t.getBoundingClientRect().top < 0) &&
      t.scrollIntoView({
        block: "nearest",
      });
  }
  function Ze(e) {
    return (
      '<div class="actions">' +
      r("tips", l("hint", 19) + "提示", "secondary") +
      r("submit", e, "primary") +
      "</div>"
    );
  }
  function dt() {
    let e = y(),
      t = W(e.cart);
    if (i.mode) {
      let s = tt(e.target, e.cart);
      if (s.length) {
        T("checklist", l("list") + "再核对一下", _(19) + me(s) + r("close", "继续挑选", "primary wide"));
        return;
      }
    }
    if (!t) {
      j === "bagbox" && J();
      E("先选一件文具吧");
      return;
    }
    e.checkout ??= {
      step: "total",
      paid: [],
    };
    p = "";
    A();
  }
  function A() {
    let e = y(),
      t = e.checkout,
      s = t.step,
      n = q(e.cart),
      a = R(t),
      c = s === "total" ? 20 : s === "pay" ? 21 : 22,
      o = ["算总价", "选钱付款", "算找零"][c - 20],
      m = `<div class="flow">${["算总价", "付款", "找零"].map((k, b) => '<span class="' + (b === c - 20 ? "current" : b < c - 20 ? "done" : "") + '">' + (b + 1) + " " + k + "</span>").join(l("next", 14))}</div>`,
      f = "";
    if (s === "pay") {
      let k = je
        .map((b, V) => r("money:" + b, "<span>" + ae(b) + "</span>", "yuan y" + V, "放入" + ae(b)))
        .join("");
      f = `<div class="pays"><span>应付<b>¥${u(n)}</b></span><span>已放入<b id="paid">¥${u(a)}</b></span></div><div class="flex paytools"><b>点选钱币，可重复选</b>${x(21, "听付款方法")}${r("undo", l("undo", 16) + "撤回")}${r("resetpay", "清零")}</div><div class="wallet">${k}</div><div id="notes"></div><div class="warning" id="warning" role="status"></div>${r("pay", "确认付款", "primary wide")}`;
    } else {
      const k = s === "total";
      f =
        (k
          ? '<div class="billrows">' + ve(e.cart) + "</div>"
          : '<div class="pays"><span>应付<b>¥' +
            u(n) +
            "</b></span><span>已付<b>¥" +
            u(a) +
            "</b></span></div>") +
        '<div class="ask">' +
        (k ? "这些文具一共多少钱？" : "应该找回多少钱？") +
        x(c, "听计算提示") +
        "</div>" +
        Oe() +
        Ze("确认答案");
    }
    T("payment", l("cash") + o, m + f + r("edit", s === "change" ? "重新选钱" : "返回购物篮", "return"));
    s === "pay" && Ge();
    N();
  }
  function Ge() {
    let e = y().checkout,
      t = R(e);
    select("#paid").textContent = "¥" + u(t);
    select("#notes").innerHTML =
      je
        .filter((s) => e.paid.includes(s))
        .map((s) => "<span>" + ae(s) + " × " + e.paid.filter((n) => n === s).length + "</span>")
        .join("") || "还没有放入钱币";
    select("#warning").textContent = "";
  }
  function pt(e, t) {
    let s = y(),
      n = s.checkout;
    if (e === "undo") n.paid.pop();
    else if (e === "resetpay") n.paid = [];
    else if (e === "money") {
      if (R(n) >= q(s.cart)) {
        te("钱已经够啦，点确认付款吧！");
        return;
      }
      n.paid.push(t);
      L("coin");
    } else {
      let a = R(n),
        c = q(s.cart);
      if (a < c) {
        te("还差 " + se(c - a) + "，再放一些钱吧。");
        L("retry");
        return;
      }
      if (a === c) {
        Ke();
        return;
      }
      n.step = "change";
      p = "";
      L("put");
      A();
      return;
    }
    Ge();
    N();
  }
  function ut(e = false) {
    let t = y(),
      s = i.mode === 2,
      n = s ? Se(t.t) : t.checkout.step === "total" ? 20 : 22;
    e && ((t.clean = false), N());
    const a = s
      ? t.steps
      : n === 20
        ? Ce(t.cart)
        : [u(R(t.checkout)) + " − " + u(q(t.cart)) + " = " + g(R(t.checkout) - q(t.cart))];
    T(
      "hints",
      l("hint") + (e ? "跟着算一算" : "想一想"),
      _(n) +
        _(25) +
        (e ? me(a) : r("solve", "看详细算式（本题不计星）", "return")) +
        r("resume", "继续答题", "primary wide"),
    );
  }
  function Qe() {
    let e = y(),
      t = i.mode === 2,
      s = e.checkout;
    const n = Te(p, t && e.t === 3);
    if (n === null) {
      te("请先输入答案");
      return;
    }
    let a = t ? e.answer : s.step === "total" ? q(e.cart) : R(s) - q(e.cart);
    if (n !== a) {
      e.clean = false;
      t &&
        !$ &&
        !e.recorded &&
        ((e.recorded = true),
        i.miss.unshift({
          ...e,
          wrong: p,
          uid: Date.now(),
        }),
        (i.miss = i.miss.slice(0, 30)));
      N();
      be("C");
      te("再试试，检查一下数量和单位。");
      select("#warning").insertAdjacentHTML("beforeend", x(27, "听提醒", 15));
      L("retry");
      return;
    }
    if (((p = ""), t)) {
      mt(e);
      return;
    }
    if (s.step === "total") {
      s.step = "pay";
      L("right");
      A();
      return;
    }
    Ke();
  }
  function Ae(e) {
    return `<div class="ticket"><div class="tickethead">松鼠文具店 · 购物小票</div><small>${e.time}　共 ${W(e.cart)} 件</small>${ve(e.cart, false, true)}<div class="billtotal">${["合计", "实付", "找回"].map((t, s) => "<p><span>" + t + "</span><b>¥" + u([e.sum, e.paid, e.paid - e.sum][s]) + "</b></p>").join("")}</div><div class="conversion">${e.paid === e.sum ? "正好付清，无需找零" : "找回 " + se(e.paid - e.sum)}</div></div>`;
  }
  function Ke() {
    let e = y();
    if (!e.checkout || e.done) return;
    let t = {
      time: new Date().toLocaleString("zh-CN", {
        hour12: false,
      }),
      cart: {
        ...e.cart,
      },
      sum: q(e.cart),
      paid: R(e.checkout),
      clean: e.clean,
    };
    e.clean && i.stars++;
    i.bills.unshift(t);
    i.bills = i.bills.slice(0, 15);
    delete e.checkout;
    i.mode === 1
      ? ((e.done = true), Ue())
      : (i.free = {
          cart: {},
          clean: true,
        });
    H(true);
    T(
      "result",
      l("star", 26) + "结算成功" + x(28, "听店员祝贺"),
      '<div class="reward">' +
        (t.clean ? "独立算对，获得 1 颗星！" : "认真检查，完成了这一单！") +
        "</div>" +
        Ae(t) +
        r("close", i.mode === 0 ? "再逛逛" : z().over ? "查看闯关成绩" : "下一单", "primary wide"),
    );
    L("bell");
    he();
  }
  const Pe = () =>
    $
      ? '<div class="flex"><h3>错题重练</h3>' + r("exit", "退出重练", "secondary") + "</div>"
      : `<div class="flex controls">${fe("diff", i.diff)}<div class="kinds">${[4, 0, 1, 2, 3].map((e) => I("kind:" + e, e === 4 ? "综合" : e === 3 ? "算预算" : oe[e], e === i.type)).join("")}</div></div>`;
  function ft() {
    const e = z(),
      t = y(),
      s = M(t.cart);
    let n = Pe(),
      a = s
        .map(
          (o, m) =>
            `<div class="sample">${ne(o.id)}<div><h3>${o.name}${x(o.id, "听" + o.name + "价格", 16)}</h3><span>¥${u(o.price)} / ${o.unit}</span></div>${t.t === 2 ? "" : "<b>× " + (t.t === 3 && m === 1 ? "？" : o.qty) + "</b>"}</div>`,
        )
        .join(""),
      c = `<div class="rightmsg"><h3>${l("star", 25)}${t.clean ? "答对了！＋1 星" : "订正完成"}${t.clean ? x(26, "听表扬") : ""}</h3><b>${at(t)}</b></div>${me(t.steps)}${r("next", e.index === e.set.length - 1 ? "查看成绩" : "下一题" + l("next", 18), "primary wide")}`;
    ue.innerHTML = `<div class="panel register">${n}<div class="work"><section class="question"><div class="flex">${De(e)}<b>${oe[t.t]}</b></div><p>${t.prompt} ${x(Se(t.t), "听解题提示")}</p><div class="examples">${a}</div></section><section class="answer">${t.done ? c : Oe(t.unit) + Ze("提交答案")}</section></div></div>`;
  }
  function mt(e) {
    e.done ||
      ((e.done = true),
      (e.clean = e.clean !== false),
      e.clean && i.stars++,
      $ && e.clean && (i.miss = i.miss.filter((t) => t.uid !== e.uid)),
      H(),
      L("right"),
      e.clean && he(),
      ht());
  }
  function ht() {
    let e = select(".answer");
    e &&
      e.getBoundingClientRect().bottom > innerHeight &&
      e.scrollIntoView({
        block: "nearest",
      });
  }
  function Ue() {
    const e = z();
    e.index >= e.set.length - 1 ? (e.over = true) : e.index++;
  }
  function vt() {
    let e = z(),
      t = e.set.filter((s) => s.clean).length;
    ue.innerHTML = `<section class="panel summary">${$ ? "" : i.mode === 1 ? fe("lev", i.lev) : Pe()}${l("cup", 80)}<h2>${$ ? "重练" : i.mode === 1 ? "采购闯关" : "收银挑战"}完成！</h2><div>${e.set.map((s) => '<span class="' + (s.clean ? "" : "grey") + '">' + l("star", 34) + "</span>").join("")}</div><p>共完成 ${e.set.length} ${i.mode === 1 ? "单" : "题"}，独立算对 ${t} ${i.mode === 1 ? "单" : "题"}。</p><div class="actions">${r("records", "查看记录", "secondary")}${$ ? r("exit", "返回挑战", "primary") : r("restart", "再来一组", "primary")}</div>${!$ && e.d < 2 ? r("harder", "挑战「" + ce[e.d + 1] + "」" + l("next", 15), "return") : ""}</section>`;
  }
  function Le(e = 0) {
    let t =
        '<div class="levels">' +
        I("record:0", "购物小票 " + i.bills.length, !e) +
        I("record:1", "收银错题 " + i.miss.length, !!e) +
        "</div>",
      s = e
        ? i.miss
            .map((n, a) =>
              r(
                "miss:" + a,
                "<span><b>" +
                  oe[n.t] +
                  " · " +
                  ce[n.d] +
                  "</b><small>" +
                  n.prompt +
                  "</small></span>" +
                  l("next", 18),
                "history",
              ),
            )
            .join("")
        : i.bills
            .map((n, a) =>
              r(
                "bill:" + a,
                ne(M(n.cart)[0].id) +
                  "<span><b>" +
                  W(n.cart) +
                  " 件文具 · ¥" +
                  u(n.sum) +
                  "</b><small>" +
                  n.time +
                  "</small></span>" +
                  l("next", 18),
                "history",
              ),
            )
            .join("");
    T(
      "records",
      l("star", 26) + "我的记录 · " + i.stars + " 星",
      t +
        (s ||
          '<p class="nohistory">' + (e ? "收银挑战还没有错题。" : "完成一笔购物，就会收到小票。") + "</p>") +
        "<small>仅保存在本浏览器，最多保留 15 张小票和 30 道错题。</small>",
    );
  }
  function bt(e) {
    let t = i.miss[e];
    T(
      "wrong",
      l("book") + "错题本",
      "<p>" +
        t.prompt +
        "</p>" +
        M(t.cart)
          .map(
            (s, n) =>
              "<p>" +
              s.name +
              "　¥" +
              u(s.price) +
              " / " +
              s.unit +
              (t.t === 3 && n === 1 ? "" : "　× " + s.qty) +
              "</p>",
          )
          .join("") +
        "<small>上次填写　" +
        t.wrong +
        " " +
        t.unit +
        '</small><div class="actions">' +
        r("record:1", "返回", "secondary") +
        r("practice:" + e, "重做这道题", "primary") +
        "</div>",
    );
  }
  function yt() {
    T(
      "guide",
      l("help", 24) + "怎么玩？",
      `<h3>01　自由购物</h3><p>点文具加入购物篮，点小喇叭听单价。点购物篮可调整数量，每种最多 9 件。用小数填金额，例如 2 元 5 角可以写 2.5 或 2.50。</p>${_(25)}<h3>02　采购闯关</h3><p>对照清单选购。算好总价，用练习钱币付款，付多了就要算找零。每组 5 单，不涉及真实支付。</p><h3>03　收银挑战</h3><p>练习总价、找零、比价和预算。整元、元角、元角分分别保存进度。答错的题可以点左上角星星找回来。</p><h3>星星和声音</h3><p>每单或每题一次算对得 1 星。可以听提示，查看详细算式或答错后本次不计星。错题重练独立答对后会移出错题本。右上角只控制操作音效。</p>${r("close", "知道了", "primary wide")}`,
    );
  }
  function ye() {
    if (j === "hints") {
      i.mode === 2 ? J() : A();
      return;
    }
    J();
  }
  function kt(e) {
    var a, c;
    let [t, s] = e.dataset.do.split(":"),
      n = Number(s);
    if (t === "hear") {
      rt(n, e);
      return;
    }
    switch ((S(), t)) {
      case "sound":
        i.sound = !i.sound;
        G.pause();
        Ve();
        N();
        E(i.sound ? "操作音效已开启" : "操作音效已关闭，仍可点读");
        L("put");
        break;
      case "help":
        yt();
        break;
      case "records":
        Le();
        break;
      case "record":
        Le(n);
        break;
      case "bill":
        T("past", l("receipt") + "购物记录", Ae(i.bills[n]) + r("record:0", "返回记录", "secondary wide"));
        break;
      case "miss":
        bt(n);
        break;
      case "practice": {
        const o = i.miss[n];
        $ = {
          d: o.d,
          type: o.t,
          index: 0,
          set: [
            {
              ...o,
              done: false,
              clean: true,
            },
          ],
        };
        i.mode = 2;
        p = "";
        H(true);
        break;
      }
      case "exit":
        $ = null;
        p = "";
        H(true);
        break;
      case "close":
      case "resume":
        ye();
        break;
      case "mode":
        i.mode = n;
        w = Z = 0;
        p = "";
        $ = null;
        H(true);
        break;
      case "cat":
        Z = n;
        w = 0;
        ee();
        break;
      case "flip":
        w = 1 - w;
        ee();
        select(".shelf").getBoundingClientRect().top < 0 && select(".shelf").scrollIntoView();
        break;
      case "add":
      case "minus":
      case "random":
      case "clear":
        ot(t, n, e);
        break;
      case "lev":
      case "diff":
      case "kind":
        i[t === "kind" ? "type" : t] = n;
        p = "";
        w = 0;
        H();
        break;
      case "bag":
        le();
        break;
      case "checkout":
        dt();
        break;
      case "edit":
        y().checkout.step === "change" ? ((y().checkout.step = "pay"), A()) : le();
        break;
      case "money":
      case "pay":
      case "undo":
      case "resetpay":
        pt(t, n);
        break;
      case "tips":
      case "solve":
        ut(t === "solve");
        break;
      case "num":
        be(s);
        break;
      case "submit":
        Qe();
        break;
      case "next":
        Ue();
        p = "";
        H(true);
        z().over && (L("bell"), he());
        break;
      case "restart":
      case "harder": {
        t === "harder" && i[i.mode === 1 ? "lev" : "diff"]++;
        i.mode === 1
          ? (t === "restart" || ((a = i.orders[i.lev]) != null && a.over)) && delete i.orders[i.lev]
          : (t === "restart" || ((c = i.drills[F()]) != null && c.over)) && delete i.drills[F()];
        p = "";
        H(true);
        break;
      }
    }
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button[data-do]");
    t ? kt(t) : e.target === C && ye();
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey || e.altKey)) {
      if (e.key === "Escape" && j) {
        e.preventDefault();
        ye();
        return;
      }
      if (e.key === "Tab" && j) {
        let t = qe("#layer button"),
          s = t[0],
          n = t[t.length - 1];
        e.shiftKey && document.activeElement === s
          ? (e.preventDefault(), n.focus())
          : !e.shiftKey && document.activeElement === n && (e.preventDefault(), s.focus());
        return;
      }
      !select("#entry") ||
        (j && j !== "payment") ||
        (/^[\d.]$/.test(e.key) || e.key === "Backspace" || e.key === "Delete"
          ? (e.preventDefault(), be(e.key === "Backspace" ? "del" : e.key === "Delete" ? "C" : e.key))
          : e.key === "Enter" &&
            !e.repeat &&
            (!e.target.matches("button") ||
              e.target.classList.contains("key") ||
              (p && e.target.closest(".bar"))) &&
            (e.preventDefault(), Qe()));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (S(), G.pause());
  });
  H();
})();
