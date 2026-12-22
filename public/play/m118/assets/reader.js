"use strict";

(() => {
  const Ht = [
      [
        "b7d38b8fd4a6",
        "f8e64d553ce2",
        "99bba4fe6196",
        "30b46ec8e28b",
        "586312df4265",
        "b2f4e5509121",
        "8dc8a712dfd3",
        "47aa2c38da06",
        "37e2ca41dd6a",
        "df7ae45ea8d5",
        "c34a1244ae29",
        "0ec70e6aafaf",
        "b3ccec08e4da",
        "a4d5faa72f9c",
        "79e78550e0db",
        "78c65cd79aa8",
        "9ea122b86956",
        "0de26164845f",
        "8d01802c70e9",
        "15c3c1896119",
        "797df1d8740e",
        "4a12a8dbf032",
        "195732969db9",
        "10eaf208cc16",
        "997d8cbed324",
        "f048ae919aaa",
        "3d0fa5f49c36",
        "f1f3aab43271",
        "98ecaed598b8",
        "ba352c4f642c",
        "915dfb91644c",
        "30402e1fbe58",
        "a92ea63d8620",
        "12e0a909742b",
        "b2190e1e5745",
        "6b11743de7eb",
        "6f7eeeaecc58",
        "d728a67753a2",
        "c1739a8c8076",
        "3a3033bd2666",
        "0b573a9cdf0c",
        "594d74935b5b",
        "bdb28c622518",
        "6755536d67c9",
        "0e13e59023c9",
        "16a640b62e8c",
        "f879544a2989",
        "d013633268f1",
        "c023b758cb3e",
        "1824032479e0",
        "24eb1ef84b4e",
        "ea202be37503",
        "9d74ccbceb20",
        "1bb903ba390f",
        "47eb2ac49f66",
        "6a0f6b88dabd",
        "80cd565fa503",
        "8b7a9273ff66",
        "a0dda094f672",
        "f2bdcf08ba8c",
        "fed2c195600d",
        "95eb98b5874b",
        "9e5263ce31b3",
        "4103d9cf9863",
        "c29ce3f631f5",
        "81b133c87a5c",
        "495e2d2c1922",
        "6abce09b814b",
        "6f6a2825060e",
        "6b1043a9d063",
        "a8be2ef68d27",
        "c70dc421ad37",
        "be79fa12f449",
        "cc81c2ab3435",
        "116715ccf176",
        "b80e4ece98b8",
        "baefcae43130",
        "86cd493596fe",
        "f63266d547ff",
        "a4bbf3f20d11",
        "d6a8d0fa3245",
        "1271b62cd95a",
        "5cb386876b01",
        "13d8b9244d04",
        "351c7c40531e",
        "a1bc4b1d220b",
        "41ea6fcd862f",
        "2c33b399b0fb",
        "3c86c0577f60",
        "169e516d8644",
        "5834f6465efe",
        "f77e29c786f2",
        "25dec1e76178",
        "883ec902aac5",
        "1a4ff7c78ef0",
        "ed887af397a1",
        "b12af6b8c340",
        "3648c6abb870",
        "81348b402621",
        "3f976ef9563e",
        "8f819d009397",
        "9d29d16ab209",
        "5214c4fe4cf1",
        "44104396a580",
        "65ba7fd63df5",
        "c0d07c5179dd",
        "6ab4f86fb954",
        "0ca4ff7c1f6a",
        "c572fc889dc3",
        "369f6f2855db",
        "321a94e32ddd",
        "b6f19b126d83",
        "1e3ad2d01dbf",
        "8d0ba81c80c8",
        "c2645036bc71",
        "0661767826d5",
        "c96ef3d46505",
        "a6c77ed78815",
        "0b31e2e609a9",
        "7bb7417e0a35",
        "c2dbad68d39d",
        "f7426f3bab81",
        "7fd83bc35b1a",
        "9be27dc5b839",
      ],
      [
        "时针。走一大格是一小时。",
        "分针。走一小格是一分钟，一大格是五分钟。",
        "秒针。走一圈是六十秒，就是一分钟。",
        "分针走一圈，时针走一大格，一小时等于六十分钟。",
        "分针走一大格，是五分钟。",
        "请选出正确时间。",
      ],
    ],
    select = (t) => document.querySelector(t),
    et = (t) => [...document.querySelectorAll(t)],
    Dt = (t, e = 22, n = 24, s = "") =>
      `<svg class="${s}" width="${e}" height="${e}" viewBox="0 0 ${n} ${n}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,
    Ut = {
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
    ie = "M16 2L20.6 10.5 30 12 23 19 24.6 29 16 24.3 7.4 29 9 19 2 12 11.4 10.5Z",
    It = {
      star: `<path d="${ie}" fill="#ffba0f" stroke="#ed900b" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 2L20.6 10.5 30 12 16 16 2 12 11.4 10.5Z" fill="#ffec6a"/><path d="M16 2V16L2 12 11.4 10.5Z" fill="#fff399"/><path d="M16 16L9 19 7.4 29 16 24Z" fill="#ffda21"/><path d="M16 16L30 12 23 19 24.6 29Z" fill="#ff980f"/>`,
      cup: '<path d="M9 6H2q0 11 10 11m11-11h7q0 11-10 11M16 16v10M10 26h12" stroke="#e98113" stroke-width="3"/><path d="M6 3h20L24 14Q16 27 8 14Z" fill="#ffb115" stroke="#ed8d0e" stroke-width="1.4"/><path d="M8 4h7v13Q9 15 8 4" fill="#ffdd4b"/><path d="M7 3h18" stroke="#ffe97f" stroke-width="3"/><path d="M9 26h14l2 4H7z" fill="#ee7633"/><path d="M16 5l1.6 3.1 3.4.5-2.5 2.5.6 3.4L16 13l-3.1 1.5.6-3.4L11 8.6l3.4-.5z" fill="white"/>',
      book: '<path fill="#2c66d3" d="M5 5q0-3 4-3h17v27H9q-4 0-4-4z"/><path d="M9 23h16v4H9q-3-2 0-4" fill="white"/><path fill="#6698ff" d="M5 5q0-3 4-3h18v20H9q-3 0-4 3z"/><path d="M10 2v20" stroke="#386edf" stroke-width="2"/><path d="M15 8h8M15 12h6" stroke="white" stroke-width="2"/><path d="M17 24h5v7l-2.5-2-2.5 2" fill="#ff7658"/>',
      compass:
        '<circle cx="16" cy="16" r="15" fill="#fb9911"/><circle cx="16" cy="15" r="14" fill="#ffdb45"/><circle cx="16" cy="15" r="10.8" fill="#fff" stroke="#ed9e23" stroke-width="1"/><path d="M23 7l-4 11-6-6Z" fill="#ff6451"/><path d="M9 23l4-11 6 6Z" fill="#167ae6"/><circle cx="16" cy="15" r="2" fill="#19468a"/>',
    },
    d = (t, e = 21) =>
      It[t] ? Dt('<g stroke="none">' + It[t] + "</g>", e, 32, "ico " + t) : Dt(`<path d="${Ut[t]}"/>`, e),
    K = (t, e) => ((t % e) + e) % e,
    pt = (t) => K(t, 1440),
    nt = (t) => K(t, 720),
    st = (t) => String(t).padStart(2, "0"),
    it = (t) => Math.floor(pt(t) / 60),
    g = (t) => Math.floor(pt(t) % 60),
    J = (t, e = false) => (e ? st(it(t)) : String(it(t) % 12 || 12)),
    M = (t, e = false) => J(t, e) + ":" + st(g(t)),
    F = (t, e = false) => [it(t) + (e ? 24 : 0), 48 + g(t)],
    ae = (t) => {
      const e = it(t);
      return e < 6 ? "凌晨" : e < 9 ? "早上" : e < 12 ? "上午" : e < 14 ? "中午" : e < 18 ? "下午" : "晚上";
    },
    oe = (t) =>
      J(t) + "时" + (g(t) === 0 ? "整" : g(t) === 30 ? "半" : (g(t) < 10 ? "零" : "") + g(t) + "分"),
    ut = (t, e) => K(t - e + 180, 360) - 180,
    Ft = (t, e = 0) => [nt(t + e / 60) / 2, (g(t) + e / 60) * 6, e * 6];
  function re(t) {
    const e = g(t),
      n = J(t);
    let s = e === 0 ? "时针指向 " + n : "时针走过 " + n,
      i = e % 5 ? "分针从 12 走了 " + e + " 小格" : "分针指向 " + (e / 5 || 12);
    return [s, i];
  }
  function le(t) {
    const e = g(t),
      n = J(t),
      s = Math.floor(e / 5),
      i = e
        ? "时针在 " + n + " 和 " + J(t + 60) + " 之间，先读 " + n + " 时。"
        : "时针指向 " + n + "，分针指向 12。",
      a = e
        ? e % 5 === 0
          ? "分针指向 " + s + "，" + s + " × 5 = " + e + " 分。"
          : "分针从 12 起走了 " +
            (s ? s + " 大格又 " : "") +
            (e % 5) +
            " 小格，" +
            (s ? s + " × 5 ＋ " + (e % 5) + " = " : "共 ") +
            e +
            " 分。"
        : "";
    return i + a + "所以是 " + oe(t) + "。";
  }
  const b = (t, e) => t + Math.floor(Math.random() * (e - t + 1));
  function ht(t) {
    let e = t.slice();
    for (let n = e.length - 1; n > 0; n--) {
      let s = b(0, n);
      [e[n], e[s]] = [e[s], e[n]];
    }
    return e;
  }
  function Zt(t, e, n, s) {
    let i = new Set([t]);
    for (let a of ht(e)) {
      let r = n(t + a);
      if ((s(r) && i.add(r), i.size === 4)) return ht([...i]);
    }
    throw Error("选项不足");
  }
  const Tt = ["认识时钟", "认读挑战", "拨钟挑战", "算时间"],
    Et = (t) => (t === 3 ? ["算时长", "算结束", "算开始"] : ["整时半时", "5 分刻度", "精确到分"]);
  function ce(t, e, n) {
    if (t === 3) {
      let l = b(6, 18) * 60 + b(0, 11) * 5,
        u = e ? b(2 + n, 6 + n) * 5 : (n === 0 ? b(2, 6) : n < 3 ? b(7, 14) : b(15, 28)) * 5,
        v = l + u,
        y = [u, v, l][e],
        T = e === 2 ? v : l;
      const D = Zt(
        y,
        [-60, -30, -15, -10, -5, 5, 10, 15, 30, 60],
        (k) => k,
        (k) => k > 0 && k < (e ? 1440 : 210),
      );
      return {
        mode: t,
        lv: e,
        a: l,
        span: u,
        end: v,
        ans: y,
        start: T,
        options: D,
      };
    }
    const s = [30, 5, 1][e];
    let i = b(0, 719 / s - 1) * s;
    e === 2 && i % 5 === 0 && (i += b(1, 4));
    e === 1 && i % 30 === 0 && (i += 5 * b(1, 5));
    e === 0 && (i = Math.floor(i / 60) * 60 + (n % 2) * 30);
    const a = t === 2 ? nt(i + ht([-120, -60, 60, 120])[0] + (e === 0 ? 30 : e === 1 ? 15 : b(2, 27))) : i,
      r = t === 1 ? Zt(i, [-60, 60, -s, s, -2 * s, 2 * s, 30, -30], nt, () => true) : [];
    return {
      mode: t,
      lv: e,
      ans: i,
      start: a,
      options: r,
    };
  }
  function de(t, e) {
    const n = [],
      s = new Set();
    for (let i = 0; i < 5; i++) {
      let a, r;
      do ((a = ce(t, e, i)), (r = t === 3 ? a.a + "_" + a.end : a.ans));
      while (s.has(r));
      n.push(a);
      s.add(r);
    }
    return n;
  }
  function Wt(t) {
    return t.mode === 1
      ? "钟面上是几点几分？"
      : t.mode === 2
        ? "请拨到 " + M(t.ans)
        : [
            "从 " + M(t.a, true) + " 到 " + M(t.end, true) + "，经过多少分钟？",
            "从 " + M(t.a, true) + " 开始，" + t.span + " 分钟后是几点？",
            "现在是 " + M(t.end, true) + "，" + t.span + " 分钟前是几点？",
          ][t.lv];
  }
  const ct = (t, e) => (t.mode === 3 && !t.lv ? e + " 分钟" : M(e, t.mode === 3)),
    fe = (t, e) => (t.mode === 2 ? nt(e) === t.ans : t.ans === e);
  function Jt(t) {
    if (t.mode !== 3) return le(t.ans);
    const e = t.a,
      n = t.end,
      s = Math.ceil(e / 60) * 60,
      i = M(e, true),
      a = M(n, true),
      r = s - e,
      l = n - s;
    if (!t.lv)
      return l < 0
        ? "两个时刻在同一小时里，" + g(n) + " − " + g(e) + " = " + t.span + "（分钟）。"
        : r === 0 || l === 0
          ? i +
            " 到 " +
            a +
            "，分针走了 " +
            (t.span >= 60 ? Math.floor(t.span / 60) + " 圈" : "") +
            (t.span >= 60 && t.span % 60 ? "又 " : "") +
            (t.span % 60 ? (t.span % 60) + " 小格" : "") +
            "，共 " +
            t.span +
            " 分钟。"
          : "先从 " +
            i +
            " 到 " +
            M(s, true) +
            "，用 " +
            r +
            " 分钟。再到 " +
            a +
            "，用 " +
            l +
            " 分钟。合计 " +
            r +
            " ＋ " +
            l +
            " = " +
            t.span +
            "（分钟）。";
    const u =
      (Math.floor(t.span / 60) ? Math.floor(t.span / 60) + " 小时 " : "") +
      (t.span % 60 ? (t.span % 60) + " 分钟" : "");
    return t.lv === 1
      ? "从 " + i + " 往后走 " + u + "，结束时刻是 " + a + "。每满 60 分钟就进 1 小时。"
      : "从 " + a + " 往前拨 " + u + "，开始时刻是 " + i + "。分钟不够减时可以借 1 小时作 60 分钟。";
  }
  Object.assign(Ut, {
    clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 3",
    target: "M21 10a9 9 0 1 1-7-7m2 8a4.4 4.4 0 1 1-3-3M12 12l7-7m-1 1 1-4 1 2 3 1-5 1",
    move: "M9 12V4q0-4 3-2l1 9V9q1-3 3 0l1 3q0-4 3-2l1 4q1 8-6 8h-3q-3 0-5-3L3 13q0-3 3-2l3 3",
    calc: "M5 2h14q2 0 2 2v16q0 2-2 2H5q-2 0-2-2V4q0-2 2-2zM7 7h10M8 12h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1",
    dice: "M4 3h16l1 17-17 1L3 4zM8 8h.1M16 8h.1M8 16h.1M16 16h.1M12 12h.1",
    alarm: "M21 13a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 8v5l3 2M6 2 2 6m16-4 4 4M6 20l-1 2m13-2 1 2",
    screen: "M4 4h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zm3 16h10M7 10v4m5-6v6m5-4v4",
    play: "M7 4l12 8-12 8z",
    less: "M4 12h16",
    add: "M4 12h16M12 4v16",
    pause: "M8 4v16m8 0V4",
    sun: "M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m11 11 1.5 1.5M5 19l1.5-1.5m11-11L19 5",
    moon: "M21 15a9.5 9.5 0 0 1-12-12 9.5 9.5 0 1 0 12 12z",
    hear: "M3 13V9a9 9 0 0 1 18 0v7a3 3 0 0 1-3 3h-2v-9h5M3 10h5v9H6q-3 0-3-3z",
    bell: "M9 3a3 3 0 0 1 6 0m-9 7a6 6 0 0 1 12 0v3l3 5H3l3-5zm4 11q2 2 4 0",
  });
  const h = (t, e, n = "", s = "", i = "") =>
      `<button type="button" class="${n}" data-do="${t}" ${s ? 'aria-label="' + s + '" title="' + s + '"' : ""} ${i}>${e}</button>`,
    vt = (t, e, n, s = "") => h(t, e, s + (n ? " chosen" : ""), "", 'aria-pressed="' + n + '"'),
    Gt = "little.harbor.v1",
    I = select("#dial"),
    At = select("#panel"),
    L = select("#modal"),
    at = select("#fx"),
    W = select("#voice"),
    Nt = (t) => {
      var e;
      return ((e = window.__audio) == null ? undefined : e[t]) || "./audio/" + t + ".mp3";
    };
  let o = {
    at: 610,
    format: 0,
    marks: true,
    muted: false,
    mode: 0,
    stars: 0,
    rounds: 0,
    miss: [],
    sets: {},
    lv: [0, 0, 0, 0],
  };
  try {
    const t = JSON.parse(localStorage.getItem(Gt));
    t != null &&
      t.sets &&
      Array.isArray(t == null ? undefined : t.miss) &&
      t != null &&
      t.lv &&
      Object.assign(o, t);
  } catch {}
  let f = o.mode,
    C = o.lv[f],
    w = null,
    Y = -1,
    m = null,
    E = 0,
    mt = 0,
    $ = null,
    R = -1,
    A = 0;
  const Ct = () => f + "." + C,
    x = () => w || o.sets[Ct()],
    p = () => {
      var t;
      return (t = x()) == null ? undefined : t.set[x().i];
    };
  let Bt,
    dt,
    U = 0,
    $t = "",
    B = null,
    z = null;
  function Vt(t) {
    clearTimeout(Bt);
    let e = select("#toast");
    e.textContent = t;
    e.hidden = false;
    Bt = setTimeout(() => (e.hidden = true), 2050);
  }
  let zt = false;
  function H() {
    try {
      localStorage.setItem(Gt, JSON.stringify(o));
    } catch {
      zt || Vt("浏览器只允许临时保存进度");
      zt = true;
    }
  }
  function X(t) {
    o.muted || ((at.src = Nt(t)), at.play().catch(() => {}));
  }
  function V() {
    if ((U++, W.pause(), (W.onended = null), (W.onerror = null), z)) {
      try {
        z.stop();
      } catch {}
      z = null;
    }
    et(".speaking").forEach((t) => t.classList.remove("speaking"));
    $t = "";
  }
  const wt = new Map();
  async function ue(t) {
    if (wt.has(t)) return wt.get(t);
    const e = t.startsWith("data:")
        ? Uint8Array.from(atob(t.split(",")[1]), (s) => s.charCodeAt(0)).buffer
        : await (await fetch(t)).arrayBuffer(),
      n = await B.decodeAudioData(e);
    wt.set(t, n);
    return n;
  }
  async function P(t, e) {
    const n = $t;
    if ((V(), n === e)) return;
    $t = e;
    at.pause();
    const s = U,
      i = select('[data-do="' + e + '"]');
    i == null || i.classList.add("speaking");
    const a = t.map((u) => Nt(Ht[0][u])),
      r = () => {
        U === s && V();
      },
      l = () => {
        U === s && (V(), Vt("音频暂时不能播放，请检查浏览器声音设置"));
      };
    try {
      if (location.protocol === "file:" && !window.__audio) throw 0;
      B ??= new (window.AudioContext || window.webkitAudioContext)();
      await B.resume();
      const u = await Promise.all(a.map(ue));
      if (U !== s) return;
      const v = u.map((k, Z) => {
          const O = k.getChannelData(0);
          let q = 0,
            _ = O.length;
          for (; q < _ && Math.abs(O[q]) < 0.004;) q++;
          for (; _ > q && Math.abs(O[_ - 1]) < 0.004;) _--;
          return O.subarray(Math.max(0, q - 350), Math.min(_ + 440, O.length));
        }),
        y = t.map((k, Z) =>
          Math.round(
            B.sampleRate *
              (!Z || k >= 122
                ? 0
                : k <= 47 && t[Z - 1] >= 119
                  ? 0.052
                  : k >= 119 || (k >= 48 && t[Z - 1] >= 48)
                    ? 0.158
                    : 0.047),
          ),
        ),
        T = B.createBuffer(
          1,
          v.reduce((k, Z, O) => k + Z.length + y[O], 0),
          B.sampleRate,
        );
      let D = 0;
      v.forEach((k, Z) => {
        D += y[Z];
        T.copyToChannel(k, 0, D);
        D += k.length;
      });
      z = B.createBufferSource();
      z.buffer = T;
      z.connect(B.destination);
      z.onended = r;
      z.start();
    } catch {
      let v = function () {
        if (U === s) {
          if (u === a.length) return r();
          W.onended = v;
          W.onerror = l;
          W.src = a[u++];
          W.play().catch(l);
        }
      };
      if (U !== s) return;
      let u = 0;
      v();
    }
  }
  function ot(t, e) {
    V();
    L.hidden && (dt = document.activeElement);
    L.innerHTML = `<section class="window" role="dialog" aria-modal="true" aria-labelledby="mtitle"><div class="line"><h2 id="mtitle">${t}</h2>${h("close", d("close"), "circle", "关闭")}</div><div class="content">${e}</div></section>`;
    L.hidden = false;
    document.body.classList.add("lock");
    select("main").setAttribute("inert", "");
    L.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function G() {
    L.hidden = true;
    L.innerHTML = "";
    document.body.classList.remove("lock");
    select("main").removeAttribute("inert");
    dt == null ||
      dt.focus({
        preventScroll: true,
      });
    V();
  }
  function St() {
    select(".left").innerHTML =
      h("history", d("star", 24) + "<b>" + o.stars + "</b>", "score", "星星和错题本") +
      h(
        "history",
        d("book", 23) + "<span>错题本</span>" + (o.miss.length ? "<sup>" + o.miss.length + "</sup>" : ""),
        "bookbtn",
        "练习记录和错题本",
      );
    select(".right").innerHTML =
      h("sound", d(o.muted ? "mute" : "sound"), "circle", o.muted ? "开启音效" : "关闭音效") +
      h("help", d("help", 23), "circle", "玩法说明");
    select("#nav").innerHTML = Tt.map((t, e) =>
      vt("mode:" + e, d(["clock", "target", "move", "calc"][e], 23) + t, f === e),
    ).join("");
  }
  const yt = (t, e) => [Math.sin((Math.PI * t) / 180) * e, -Math.cos((Math.PI * t) / 180) * e];
  function he() {
    const t = [],
      e = [],
      n = [],
      s = [];
    for (let a = 0; a < 60; a++) {
      const r = a * 6,
        l = a % 5 === 0;
      if (
        (n.push(
          `<path transform="rotate(${r})" d="M0 -162v${l ? 12 : 6}" stroke="${l ? "#133d62" : "#90aec1"}" stroke-width="${l ? 4.4 : 2.4}"/>`,
        ),
        !l)
      )
        continue;
      const [u, v] = yt(r, 126),
        [y, T] = yt(r, 175);
      t.push(`<text x="${u}" y="${v + 11}">${a / 5 || 12}</text>`);
      e.push(`<text x="${y}" y="${T + 6}">${st(a)}</text>`);
    }
    for (let a = 0; a < 8; a++) {
      const [r, l] = yt(22.5 + a * 45, 199);
      s.push(
        `<g transform="translate(${r} ${l})"><circle r="5.8" fill="#ce7718"/><circle cy="-1" r="5" fill="url(#metal)"/><path stroke="#cf7a1b" stroke-width="2" d="M-2 1l4-4"/></g>`,
      );
    }
    const i = [
      ["ocean", "#31ceff", "#176bd1"],
      ["navy", "#1e8bbc", "#123e91"],
      ["gold", "#fff196", "#f7951d"],
      ["metal", "#fffce2", "#ffc14e"],
      ["blue", "#49a0ff", "#1958e4"],
      ["red", "#ff9179", "#ff423f"],
    ];
    I.innerHTML = `<svg id="face" viewBox="-219 -216 438 440" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>${i.map(([a, r, l]) => `<linearGradient id="${a}" x1="0" y1="0" x2="${["red", "blue"].includes(a) ? 1 : 0}" y2="${["red", "blue"].includes(a) ? 0 : 1}"><stop stop-color="${r}"/><stop offset="1" stop-color="${l}"/></linearGradient>`).join("")}
 <radialGradient id="paper" cx=".53" cy=".53" r=".52"><stop offset=".72" stop-color="#fff"/><stop offset=".93" stop-color="#fffef5"/><stop offset="1" stop-color="#f9e1b0"/></radialGradient>
 </defs>
 <circle cy="5" r="213" fill="url(#navy)" stroke="#143d84" stroke-width="3"/>
 <circle cy="-1" r="212" fill="url(#ocean)" stroke="#1563ae" stroke-width="3"/>
 <circle r="208" fill="none" stroke="#92eeff" stroke-width="3" opacity=".85"/>
 <circle r="205" fill="url(#gold)" stroke="#196aa2" stroke-width="2"/>
 <circle r="201" fill="none" stroke="#fff4b2" opacity=".7" stroke-width="3"/>
 <circle r="191" fill="#d98419"/><circle cy="1" r="189" fill="#1e5987"/>
 <circle r="186" fill="url(#paper)"/>
 <circle r="165" fill="#fff" stroke="#ffe4b1" stroke-width="1.4"/>
 <g stroke-linecap="round">${s.join("")}${n.join("")}</g>
 <g class="numerals" fill="#133860" text-anchor="middle">${t.join("")}</g>
 <g class="minutes" fill="#cf5521" text-anchor="middle">${e.join("")}</g>
 <g id="progress"><circle r="157" fill="none" stroke="#0ed1af" stroke-width="10" stroke-linecap="round" opacity=".38" pathLength="60" transform="rotate(-90)" id="sweep"/></g>
 <g id="minuteDot"><circle r="5.5" cy="-158" fill="#f84738" stroke="#fff" stroke-width="1.5"/></g>
 <g class="hand" id="hourHand"><g transform="scale(.95 .76)"><path d="M-11 21L-9-64H-15Q-19-64-16-69L-3-92Q0-97 3-92L16-69Q19-64 15-64H9L11 21Q11 34 0 34Q-11 34-11 21Z" fill="url(#blue)" stroke="#1047b9" stroke-width="2.6"/><path d="M-4-6L-4-66" stroke="#8be2ff" stroke-width="3" stroke-linecap="round"/></g></g>
 <g class="hand" id="minHand"><g transform="scale(.96 .75)"><path d="M-6 26L-5-113H-10Q-14-113-11-119L-2-140Q0-145 2-140L11-119Q14-113 10-113H5L6 26Q6 35 0 35Q-6 35-6 26" stroke="#cc3129" stroke-width="2.5" fill="url(#red)"/><path d="M-2-15L-2-116" stroke="#ffbea2" stroke-linecap="round" stroke-width="2.4"/></g></g>
 <g id="secondHand"><path stroke="#079778" stroke-width="3.2" stroke-linecap="round" d="M0 -154v9M0 -104v150"/><circle r="7" cy="45" fill="#10ce95" stroke="#098f76" stroke-width="2"/></g>
 <circle cy="2" r="17" fill="#213b70"/><circle r="15" fill="url(#gold)" stroke="#a56618" stroke-width="1.2"/><circle r="10" fill="url(#metal)"/><ellipse cx="-3" cy="-4" rx="5" ry="3.7" fill="#fff"/>
 </svg>`;
  }
  const Q = () => f === 0 || (f === 2 && p() && !p().answer && !x().over);
  function kt(t, e = 0, n = false, s = null) {
    var r, l, u;
    A = t;
    const i = Ft(t, e);
    ["hourHand", "minHand", "secondHand"].forEach((v, y) =>
      select("#" + v).setAttribute("transform", "rotate(" + i[y] + ")"),
    );
    select("#secondHand").style.display = n ? "" : "none";
    select("#minuteDot").setAttribute("transform", "rotate(" + i[1] + ")");
    select("#minuteDot").style.display = "";
    select("#sweep").style.display = s === null ? "none" : "";
    s !== null && select("#sweep").setAttribute("stroke-dasharray", s + " 60");
    const a =
      f === 0
        ? o.marks
        : f === 3 ||
          C === 0 ||
          ((r = p()) == null ? undefined : r.hint) ||
          ((l = p()) == null ? undefined : l.answer);
    select(".minutes").style.display = a ? "" : "none";
    I.classList.toggle("draggable", !!Q());
    I.setAttribute(
      "aria-label",
      f === 1 && !((u = p()) != null && u.answer)
        ? "请观察钟面"
        : "模拟钟表 " + M(t) + (Q() ? "。可以拖动蓝色时针或红色分针" : ""),
    );
  }
  function jt(t) {
    const e = select("#face").getBoundingClientRect(),
      n = t.clientX - e.left - e.width / 2,
      s = e.top + (e.height * 216) / 440 - t.clientY;
    return [K((Math.atan2(n, s) * 180) / Math.PI, 360), (Math.hypot(n, s) * 440) / e.height];
  }
  function Mt() {
    clearInterval(E);
    E = 0;
    cancelAnimationFrame(mt);
    mt = 0;
    $ = null;
  }
  function N() {
    Mt();
    V();
    rt();
    Y = -1;
  }
  function rt() {
    m && (select("#face").classList.remove("hourActive", "minActive"), (m = null), H());
  }
  function S(t, e = true) {
    Mt();
    V();
    f
      ? Q() && ((p().value = nt(t)), kt(p().value), (select("#given").textContent = M(p().value)))
      : ((o.at = pt(t)), (R = -1), (Y = -1), j());
    e && H();
  }
  I.addEventListener("pointerdown", (t) => {
    if (!Q() || m || t.button !== 0) return;
    const [e, n] = jt(t);
    if (n < 17 || n > 193) return;
    t.preventDefault();
    ($ || E) && S(o.at);
    const [s, i] = Ft(A),
      a = Math.abs(ut(e, s)),
      r = Math.abs(ut(e, i)),
      l = n <= 86 && (a < r || (a <= 14 && r <= 14));
    m = {
      id: t.pointerId,
      hour: l,
      start: A,
      a: e,
      turn: 0,
      move: false,
      tick: A,
      atHand: l ? a < 18 : r < 15,
    };
    I.setPointerCapture(t.pointerId);
    select("#face").classList.add(l ? "hourActive" : "minActive");
  });
  function Kt(t) {
    if (!m || t.pointerId !== m.id) return;
    const [e, n] = jt(t);
    if (n < 16 || ((m.turn += ut(e, m.a)), (m.a = e), !m.move && Math.abs(m.turn) < 2.8)) return;
    m.move = true;
    const s = m.start + (m.hour ? Math.round(m.turn / 30) * 60 : Math.round(m.turn / 6));
    s !== m.tick && ((m.hour || K(s, 5) === 0) && X("tick"), S(s, false), (m.tick = s));
  }
  I.addEventListener("pointermove", Kt);
  I.addEventListener("pointerup", (t) => {
    if (!m || t.pointerId !== m.id) return;
    Kt(t);
    const { move: e, hour: n, atHand: s } = m;
    if ((rt(), !e && f === 0 && s)) _t(n ? 0 : 1);
    else if (!e && !s && Q()) {
      const [i, a] = jt(t);
      if (a >= 112 && a < 145) {
        const r = Math.round(i / 30) % 12;
        S(A + (K(r - Math.floor(A / 60) + 6, 12) - 6) * 60);
      } else a >= 145 && a < 187 && S(A + Math.round(ut(i, g(A) * 6) / 6));
    }
  });
  I.addEventListener("lostpointercapture", rt);
  I.addEventListener("pointercancel", rt);
  const Rt = [
    ["起床", 420],
    ["上学", 475],
    ["午餐", 720],
    ["运动", 990],
    ["阅读", 1140],
    ["睡觉", 1260],
  ];
  function qt() {
    return `<div class="stepper">${[60, 5, 1]
      .map((t, e) => {
        const n = ["1时", "5分", "1分"][e];
        return `<div>${h("plus:-" + t, d("less", 17), "", "减" + n)}${n}${h("plus:" + t, d("add", 17), "", "加" + n)}</div>`;
      })
      .join("")}</div>`;
  }
  function me() {
    select("#routine").hidden = false;
    select("#routine").innerHTML =
      `<div class="routineTitle">${d("sun", 24)}小鸭的一天</div><div class="dayList">${Rt.map(([t, e], n) => h("routine:" + n, `<i style="background-position:${(n % 3) * 50}% ${n < 3 ? 0 : 100}%"></i><span>${t}<b>${M(e, true)}</b></span>`, "activity")).join("")}</div>`;
    select("#under").innerHTML =
      `<div class="guide">${["时针", "分针", "秒针"].map((t, e) => h("lesson:" + e, "<i></i>" + t, "pointerBtn", t + "讲解")).join("")}<span></span>${h("ticks", "分钟刻度<i></i>", "switch", "显示或隐藏分钟刻度", 'role="switch" aria-checked="' + o.marks + '"')}</div>`;
    At.innerHTML = `<div class="line"><h2>${d("screen", 23)}电子钟</h2><div id="formats">${[12, 24].map((t, e) => vt("fmt:" + e, t + "时制", o.format === e)).join("")}</div></div>
 <div class="digital"><div id="mer"></div><div class="digits"><strong id="hours"></strong><span>:</span><strong id="mins"></strong></div>${h("say", d("sound", 25), "speak", "听时间")}</div>
 <div id="sense" aria-live="polite"></div>${qt()}
 <div class="fast">${h("now", d("alarm", 19) + "现在时间") + h("roll", d("dice", 18) + "随机时间") + h("demo", d("play", 17) + "走针演示", "blue")}</div>
 <div class="note">${d("move", 16)}轻点指针听讲解，拖动指针拨时间</div>`;
    j();
  }
  let Xt = "",
    Pt = "";
  function j(t = 0, e = null) {
    const n = o.at,
      s = it(n);
    kt(n, t, !!E || (!!$ && $.type === 0), e);
    const i = s < 6 || s >= 18;
    document.body.classList.toggle("night", i);
    const a = ae(n);
    (!select("#mer").childElementCount || a !== Xt) &&
      ((select("#mer").innerHTML = d(i ? "moon" : "sun", 23) + a), (Xt = a));
    select("#hours").textContent = J(n, !!o.format);
    select("#mins").textContent = st(g(n));
    const [r, l] = re(n);
    let u = `<span>${r}</span>，<em>${l}</em>`;
    E && (u = "实时时间 · " + st(Math.floor(t)) + " 秒");
    Y !== -1 && (u = Ht[1][Y]);
    $ && (u = $.caption);
    (Pt !== u || !select("#sense").innerHTML) && ((select("#sense").innerHTML = u), (Pt = u));
    {
      et(".activity").forEach((T, D) => T.classList.toggle("chosen", D === R));
      et(".pointerBtn").forEach((T, D) => T.classList.toggle("picked", D === Y));
      const v = select('[data-do="now"]'),
        y = select('[data-do="demo"]');
      v.classList.contains("active") !== !!E &&
        (v.classList.toggle("active", !!E),
        (v.innerHTML = E ? d("pause", 18) + "暂停走时" : d("alarm", 19) + "现在时间"));
      y.classList.contains("active") !== !!$ &&
        (y.classList.toggle("active", !!$),
        (y.innerHTML = $ ? d("stop", 17) + "停止演示" : d("play", 17) + "走针演示"));
    }
  }
  function pe() {
    if (E) {
      S(o.at);
      return;
    }
    N();
    R = -1;
    const t = () => {
      let e = new Date();
      o.at = e.getHours() * 60 + e.getMinutes();
      j(e.getSeconds());
    };
    E = setInterval(t, 500);
    t();
    H();
  }
  function _t(t) {
    if ((N(), t === 2)) {
      te(0);
      return;
    }
    Y = t;
    j();
    P([108 + t], "lesson:" + t);
  }
  function ve() {
    if ($) {
      S(o.at);
      return;
    }
    N();
    j();
    ot(
      "走针演示",
      `<p class="muted">选一段时间，观察三根指针怎么走。</p>${[
        ["秒针走一圈", "1 分钟 = 60 秒"],
        ["分针走一大格", "5 分钟 = 5 小格"],
        ["分针走一圈", "1 小时 = 60 分钟"],
      ]
        .map(([t, e], n) =>
          h(
            "walk:" + n,
            `<i>${d("play", 18)}</i><div>${t}<small>${e}</small></div>${d("next", 19)}`,
            "demobtn",
          ),
        )
        .join("")}<p class="muted">演示会加速播放，随时可以停止。</p>`,
    );
  }
  function te(t) {
    G();
    N();
    const e = o.at,
      n = [1, 5, 60][t],
      s = [6e3, 4300, 7600][t],
      i = performance.now();
    R = -1;
    Y = [2, 4, 3][t];
    $ = {
      type: t,
      caption: "",
    };
    P([[110, 112, 111][t]], "demo");
    const a = (r) => {
      const l = Math.min(Math.max(0, (r - i) / s), 1),
        u = l * n;
      if (
        ((o.at = pt(e + Math.floor(u))),
        ($.caption =
          t === 0
            ? "加速演示 · 秒针走了 " + Math.floor(u * 60) + " 秒"
            : "加速演示 · 走过 " + Math.floor(u) + " 分钟"),
        select("#sweep").setAttribute("transform", "rotate(" + ((t === 0 ? 0 : g(e) * 6) - 90) + ")"),
        j((u % 1) * 60, t === 0 ? u * 60 : u),
        l < 1)
      ) {
        mt = requestAnimationFrame(a);
        return;
      }
      Mt();
      j();
      H();
      X("tick");
    };
    mt = requestAnimationFrame(a);
  }
  function ke(t) {
    S(Rt[t][1]);
    R = t;
    j();
    P(F(o.at, o.format), "routine:" + t);
  }
  function Me() {
    ot(
      "小鸭教你认钟",
      `<div class="tips">${["先认短针", "再看长针", "数一数秒针", "两针一起走"].map((e, n) => `<div><div><b>${e}</b><p>${Ht[1][n]}</p></div>${h("talk:" + (108 + n), d("sound", 21), "circle", "听" + e)}</div>`).join("")}</div><p class="muted">两针重叠时，拖靠近中心的部分调小时，拖外端调分钟。时针在两个数字之间，就读刚走过的数字。</p>`,
    );
  }
  function ge() {
    f &&
      !x() &&
      (o.sets[Ct()] = {
        i: 0,
        set: de(f, C),
        over: false,
      });
  }
  const Yt = (t) => [t.mode, t.lv, t.a, t.end, t.ans].join("-");
  function be(t) {
    return f === 1
      ? [113]
      : f === 2
        ? [114, ...F(t.ans < 60 ? t.ans + 720 : t.ans, true)]
        : t.lv === 0
          ? [119, ...F(t.a, true), 120, ...F(t.end, true), 121]
          : [...F(t.start, true), 48 + t.span, t.lv === 1 ? 122 : 123];
  }
  function gt() {
    select("#routine").hidden = true;
    select("#routine").innerHTML = "";
    document.body.classList.remove("night");
    const t = x(),
      e = p(),
      n = e.answer;
    if (t.over) {
      $e();
      return;
    }
    e.value === undefined && (e.value = e.start);
    let s =
      f === 1
        ? "先读时针，再看分针"
        : f === 2
          ? "拖动指针，也可以用加减按钮"
          : "参考钟面 · " + (C === 2 ? "结束时刻" : "开始时刻") + " " + M(e.start, true);
    n && f === 2 && (s = "正确钟面 · " + M(e.ans));
    select("#under").innerHTML = `<div class="guide label">${d(f === 2 ? "move" : "clock", 18)}${s}</div>`;
    kt(n && f === 2 ? e.ans : e.value);
    let i = "";
    if (n) {
      const r = n.ok;
      i = `<div class="feedback ${r ? "yes" : "no"}"><div class="line"><b>${d(r ? "ok" : "close", 20)}${r ? "答对啦！" : "正确答案 " + ct(e, e.ans)}</b>
  ${r ? (e.hint ? "<small>借助提示完成</small>" : w ? "<small>已订正</small>" : d("star", 25)) : "<small>你答了 " + ct(e, n.input) + "</small>"}</div><p>${Jt(e)}</p>
  ${f !== 3 ? h("answerVoice", d("sound", 17) + "听答案", "textBtn") : ""}</div>
  ${h("next", (t.i === t.set.length - 1 ? "查看成绩" : "下一题") + d("next", 17), "blue full")}`;
    } else
      f === 2
        ? (i = `<div class="given">已拨到 <b id="given">${M(e.value)}</b></div>${qt()}${h("confirm", "确认拨好了" + d("ok", 20), "blue full")}`)
        : (i = `<div class="choices">${e.options.map((r, l) => h("pick:" + l, ct(e, r))).join("")}</div>`);
    let a =
      f === 1
        ? "短针刚走过哪个数，就先读几时。分针每走一大格是 5 分钟。"
        : f === 2
          ? "把蓝色短针拨到 " +
            J(e.ans) +
            " 附近，红色长针从 12 顺时针数 " +
            g(e.ans) +
            " 小格，留意有没有跨过整点。"
          : [
              "把开始和结束都换成从零时起的分钟数，用后者减去前者。",
              "从开始时刻往后数，满 60 分钟进 1 小时。",
              "从结束时刻往回数，1 小时可以换成 60 分钟。",
            ][C];
    At.innerHTML = `<div class="line"><h2>${d(["", "target", "move", "calc"][f], 23)}${w ? "错题重练" : Tt[f]}</h2>
 ${w ? h("exit", "退出重练", "textBtn") : h("restart", d("reset", 16) + "换一组", "textBtn")}</div>
 ${
   w
     ? ""
     : `<div class="levels">${Et(f)
         .map((r, l) => vt("level:" + l, r, l === C))
         .join("")}</div>`
 }
 <div class="progress"><small>第 ${t.i + 1} / ${t.set.length} 题</small><div>${t.set.map((r, l) => `<i class="${r.answer ? (r.answer.ok ? "good" : "bad") : l === t.i ? "at" : ""}"></i>`).join("")}</div><b>答对 ${
   t.set.filter((r) => {
     var l;
     return (l = r.answer) == null ? undefined : l.ok;
   }).length
 }</b></div>
 <div class="quiztitle"><h3>${Wt(e)}</h3>${h("question", d("sound", 19), "circle", "听题目")}</div>
 ${!n && e.hint ? `<div class="cue">${a}</div>` : ""}
 ${i}${n ? "" : h("hint", d("hint", 17) + (e.hint ? "再听提示" : "给我提示"), "textBtn helpme")}`;
  }
  function Qt(t) {
    const e = p();
    if (!e || e.answer || x().over) return;
    N();
    const n = fe(e, t);
    e.answer = {
      ok: n,
      input: t,
    };
    const s = Yt(e);
    if (((o.miss = o.miss.filter((a) => Yt(a) !== s)), !n || e.hint)) {
      const { answer: a, hint: r, value: l, ...u } = e;
      o.miss.unshift({
        ...u,
        last: t,
        used: !!r,
      });
      o.miss = o.miss.slice(0, 48);
    } else w || o.stars++;
    x().i === x().set.length - 1 && !w && o.rounds++;
    H();
    St();
    gt();
    X(n ? "right" : "try");
    n && ne(12);
    const i = select('[data-do="next"]');
    i &&
      i.getBoundingClientRect().bottom > innerHeight - 14 &&
      i.scrollIntoView({
        block: "end",
      });
  }
  function we() {
    const t = p();
    t.answer || ((t.hint = true), H(), gt(), P([f === 3 ? 115 : f === 1 ? 109 : 108], "hint"));
  }
  function ye() {
    var e;
    const t = x();
    (e = p()) != null &&
      e.answer &&
      (V(),
      t.i < t.set.length - 1 ? t.i++ : ((t.over = true), X("win"), ne(35)),
      H(),
      gt(),
      window.scrollTo(0, 0));
  }
  function $e() {
    const t = x().set,
      e = t.filter((s) => s.answer.ok).length,
      n = t.filter((s) => s.answer.ok && !s.hint).length;
    select("#under").innerHTML =
      `<div class="guide label">${d("flag", 19)}${w ? "本次重练结束" : "本轮挑战完成"}</div>`;
    kt(f === 2 ? p().ans : p().start);
    At.innerHTML = `${
      w
        ? ""
        : `<div class="levels">${Et(f)
            .map((s, i) => vt("level:" + i, s, i === C))
            .join("")}</div>`
    }<div class="summary">${d(e === t.length ? "cup" : "star", 59)}
 <h2>${e === t.length ? "全部答对啦！" : "完成本次练习"}</h2>
 <p>本次答对 <strong>${e} / ${t.length}</strong> 题</p>
 <p>${w ? "独立答对的题已从错题本移出" : "获得 " + n + " 颗星，独立答对 1 题得 1 颗星。"}</p>
 ${h(w ? "exit" : "fresh", w ? "回到原来的练习" : "再来一组" + d("reset", 18), "blue full")}
 ${h("history", d("book", 22) + "我的错题本（" + o.miss.length + "）", "textBtn")}
 </div>`;
  }
  function Le() {
    ot(
      "星星与错题本",
      `<div class="records"><div>${d("star", 30)}<strong>${o.stars}</strong> 颗星</div><div>${d("cup", 30)}完成 <strong>${o.rounds}</strong> 轮</div></div>
 <p class="muted">答错或用过提示的题会收在这里，独立答对后移出。同一道错题重练不重复加星。</p>
 ${
   o.miss.length
     ? o.miss
         .map(
           (
             t,
             e,
           ) => `<article class="record"><div class="line"><b>${Tt[t.mode]} · ${Et(t.mode)[t.lv]}</b>${h("retry:" + e, "重练" + d("next", 15), "textBtn")}</div>
 <p>${t.mode === 1 ? "钟面认读" : Wt(t)}　上次填写 ${ct(t, t.last)}${t.used ? "（用过提示）" : ""}</p>
 <details><summary>查看解析</summary>${Jt(t)}</details></article>`,
         )
         .join("")
     : '<div class="empty">' + d("book", 58) + "<h3>暂时没有错题</h3>去完成一次挑战吧！</div>"
 }`,
    );
  }
  function xe(t) {
    const e = o.miss[t];
    e &&
      (G(),
      N(),
      (f = e.mode),
      (C = e.lv),
      (w = {
        i: 0,
        set: [
          {
            ...e,
            options: ht(e.options),
          },
        ],
        over: false,
      }),
      lt());
  }
  function ee() {
    f && (L.hidden || G(), delete o.sets[Ct()], lt());
  }
  function He() {
    if (x().over || !x().set.some((t) => t.answer || t.hint)) {
      ee();
      return;
    }
    ot(
      "换一组题？",
      `<p>本轮进度会重新开始，已经获得的星星和错题会保留。</p>${h("fresh", "换一组", "blue full")}${h("close", "继续本轮", "textBtn center")}`,
    );
  }
  function Te() {
    ot(
      "乐园玩法",
      `<div class="helpText"><h3>认识时钟</h3><p>拖动短时针调小时，拖动长分针调分钟。点内圈数字能设置小时，点外圈刻度能调整分钟。分针经过 12，时针也会跟着变化。</p>
 <h3>听时间，观察走针</h3><p>点电子钟旁的喇叭听报时。点下方的“时针”“分针”“秒针”听讲解。点“现在时间”就会按设备时间走动。点“走针演示”可以加速观察一分钟、五分钟或一小时。</p>
 <h3>动手挑战</h3><p>认读和拨钟挑战用普通十二小时钟面，不区分上午和下午。算时间使用同一天内的 24 时制。每组 5 题，每种难度都单独记录进度。</p>
 <h3>怎样收集星星</h3><p>独立答对 1 题得 1 颗星。错题和用过提示的题会自动加入错题本，最多保留 48 题。记录只在当前浏览器保存，清理网站数据后会消失。</p><p>右上角喇叭只控制操作音效，报时与解题语音可主动点播。</p></div>`,
    );
  }
  function ne(t) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (let e = 0; e < t; e++) {
        const n = document.createElement("i");
        n.style.cssText =
          "left:" +
          b(6, 94) +
          "%;background:" +
          ["#ffcb27", "#ff7271", "#24a3fc", "#3dd7a7"][e % 4] +
          ";animation-delay:" +
          b(0, 200) +
          "ms";
        select("#party").append(n);
        setTimeout(() => n.remove(), 1800);
      }
  }
  function lt() {
    N();
    R = -1;
    L.hidden || G();
    St();
    document.body.dataset.mode = f;
    f ? (ge(), gt()) : me();
    H();
    window.scrollTo(0, 0);
  }
  function Ot(t) {
    f = t;
    C = o.lv[f];
    w = null;
    o.mode = t;
    lt();
  }
  function ft(t) {
    const [e, n] = t.split(":"),
      s = Number(n);
    switch (e) {
      case "mode":
        Ot(s);
        X("tap");
        break;
      case "history":
        Le();
        break;
      case "help":
        Te();
        break;
      case "duck":
        Me();
        break;
      case "close":
        G();
        break;
      case "talk":
        P([s], t);
        break;
      case "sound":
        o.muted = !o.muted;
        at.pause();
        H();
        St();
        o.muted || X("tap");
        Vt(o.muted ? "操作音效已关闭，报时仍可点播" : "操作音效已开启");
        break;
      case "say":
        P(F(o.at, o.format), t);
        break;
      case "ticks":
        o.marks = !o.marks;
        H();
        select('[data-do="ticks"]').setAttribute("aria-checked", String(o.marks));
        select(".minutes").style.display = o.marks ? "" : "none";
        break;
      case "fmt":
        V();
        o.format = s;
        H();
        et("#formats button").forEach((i, a) => {
          i.classList.toggle("chosen", a === s);
          i.setAttribute("aria-pressed", String(a === s));
        });
        j();
        break;
      case "lesson":
        _t(s);
        break;
      case "plus":
        Q() && (S(A + s), X("tick"));
        break;
      case "routine":
        ke(s);
        break;
      case "now":
        pe();
        break;
      case "roll":
        S(o.at + b(1, 287) * 5);
        X("tap");
        break;
      case "demo":
        ve();
        break;
      case "walk":
        te(s);
        break;
      case "level":
        C = s;
        o.lv[f] = s;
        lt();
        break;
      case "pick":
        Qt(p().options[s]);
        break;
      case "confirm":
        Qt(p().value);
        break;
      case "next":
        ye();
        break;
      case "question":
        P(be(p()), t);
        break;
      case "answerVoice":
        P(F(p().ans < 60 ? p().ans + 720 : p().ans, true), t);
        break;
      case "hint":
        we();
        break;
      case "fresh":
        ee();
        break;
      case "restart":
        He();
        break;
      case "retry":
        xe(s);
        break;
      case "exit":
        Ot(o.mode);
        break;
    }
  }
  let Lt = null,
    xt = null,
    tt = null;
  function bt() {
    clearTimeout(Lt);
    clearInterval(xt);
    Lt = xt = null;
  }
  document.addEventListener("pointerdown", (t) => {
    bt();
    tt = null;
    const e = t.target.closest('button[data-do^="plus:"]');
    !e ||
      !Q() ||
      (t.button === 0 &&
        (e.setPointerCapture(t.pointerId),
        t.pointerType === "touch" && (t.preventDefault(), (tt = e), ft(e.dataset.do)),
        (Lt = setTimeout(() => {
          tt = e;
          ft(e.dataset.do);
          xt = setInterval(() => ft(e.dataset.do), 138);
        }, 435))));
  });
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) document.addEventListener(t, bt);
  window.addEventListener("blur", bt);
  document.addEventListener("click", (t) => {
    if (t.target === L) {
      G();
      return;
    }
    const e = t.target.closest("button[data-do]");
    if (!(!e || e.disabled || (!L.hidden && !L.contains(e)))) {
      if (e === tt && t.detail) {
        tt = null;
        return;
      }
      select("#toast").hidden = true;
      ft(e.dataset.do);
    }
  });
  document.addEventListener("keydown", (t) => {
    if (L.hidden) {
      if (Q() && t.key.startsWith("Arrow")) {
        const e = {
          ArrowLeft: -1,
          ArrowRight: 1,
          ArrowDown: -60,
          ArrowUp: 60,
        }[t.key];
        e && (t.preventDefault(), S(A + e));
      }
    } else if ((t.key === "Escape" && G(), t.key === "Tab")) {
      const e = et("#modal button,#modal summary"),
        n = e[e.length - 1];
      document.activeElement === n && !t.shiftKey
        ? (t.preventDefault(), e[0].focus())
        : document.activeElement === e[0] && t.shiftKey && (t.preventDefault(), n.focus());
    }
  });
  function se() {
    V();
    bt();
    at.pause();
    rt();
    $ && (Mt(), (Y = -1), j());
    H();
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && se();
  });
  window.addEventListener("pagehide", se);
  he();
  lt();
})();
