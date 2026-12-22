(() => {
  const p = [
      [3, "+", 5, 8],
      [2, "+", 4, 6],
      [5, "+", 4, 9],
      [1, "+", 3, 4],
      [4, "+", 3, 7],
      [3, "+", 2, 5],
      [2, "+", 7, 9],
      [4, "+", 4, 8],
      [6, "+", 1, 7],
      [2, "+", 1, 3],
      [5, "−", 2, 3],
      [6, "−", 4, 2],
      [8, "−", 3, 5],
      [7, "−", 6, 1],
      [9, "−", 2, 7],
      [6, "−", 3, 3],
      [4, "−", 4, 0],
      [8, "−", 2, 6],
      [9, "−", 4, 5],
      [10, "−", 3, 7],
      [6, "+", 4, 10],
      [5, "+", 5, 10],
      [0, "+", 10, 10],
      [8, "+", 2, 10],
      [1, "+", 9, 10],
      [9, "+", 1, 10],
      [4, "+", 6, 10],
      [3, "+", 7, 10],
      [2, "+", 8, 10],
      [7, "+", 3, 10],
      [2, "+", 2, 4],
      [2, "+", 3, 5],
      [10, "−", 10, 0],
      [4, "+", 2, 6],
      [8, "−", 6, 2],
      [2, "+", 5, 7],
      [6, "+", 3, 9],
      [10, "−", 1, 9],
      [6, "−", 1, 5],
      [7, "−", 7, 0],
      [12, "+", 4, 16],
      [10, "+", 3, 13],
      [12, "+", 2, 14],
      [17, "+", 2, 19],
      [16, "+", 1, 17],
      [15, "+", 3, 18],
      [17, "+", 1, 18],
      [10, "+", 7, 17],
      [11, "+", 7, 18],
      [16, "+", 3, 19],
      [16, "−", 1, 15],
      [19, "−", 6, 13],
      [15, "−", 3, 12],
      [17, "−", 6, 11],
      [17, "−", 4, 13],
      [18, "−", 3, 15],
      [13, "−", 2, 11],
      [13, "−", 1, 12],
      [17, "−", 3, 14],
      [19, "−", 8, 11],
      [9, "+", 7, 16],
      [9, "+", 4, 13],
      [8, "+", 9, 17],
      [8, "+", 5, 13],
      [8, "+", 7, 15],
      [8, "+", 3, 11],
      [9, "+", 2, 11],
      [9, "+", 6, 15],
      [8, "+", 6, 14],
      [9, "+", 3, 12],
      [13, "−", 7, 6],
      [17, "−", 8, 9],
      [16, "−", 9, 7],
      [16, "−", 8, 8],
      [13, "−", 8, 5],
      [11, "−", 9, 2],
      [13, "−", 9, 4],
      [17, "−", 9, 8],
      [11, "−", 4, 7],
      [12, "−", 5, 7],
      [4, "+", 9, 13],
      [7, "+", 5, 12],
      [5, "+", 9, 14],
      [6, "+", 6, 12],
      [4, "+", 8, 12],
      [7, "+", 6, 13],
      [3, "+", 8, 11],
      [3, "+", 9, 12],
      [7, "+", 9, 16],
      [4, "+", 7, 11],
      [16, "−", 7, 9],
      [16, "+", 4, 20],
      [7, "+", 4, 11],
      [12, "−", 6, 6],
      [14, "−", 6, 8],
      [15, "−", 9, 6],
      [14, "+", 6, 20],
      [18, "−", 9, 9],
      [12, "+", 7, 19],
      [9, "+", 5, 14],
      [100, "−", 80, 20],
      [20, "+", 40, 60],
      [20, "+", 70, 90],
      [50, "−", 20, 30],
      [10, "+", 60, 70],
      [70, "−", 60, 10],
      [100, "−", 60, 40],
      [30, "+", 30, 60],
      [50, "+", 50, 100],
      [80, "−", 60, 20],
      [91, "+", 2, 93],
      [45, "+", 1, 46],
      [52, "+", 6, 58],
      [54, "+", 4, 58],
      [84, "+", 1, 85],
      [23, "+", 4, 27],
      [51, "+", 5, 56],
      [21, "+", 6, 27],
      [52, "+", 1, 53],
      [72, "+", 1, 73],
      [44, "−", 1, 43],
      [79, "−", 3, 76],
      [26, "−", 5, 21],
      [49, "−", 7, 42],
      [68, "−", 1, 67],
      [97, "−", 1, 96],
      [76, "−", 5, 71],
      [34, "−", 4, 30],
      [38, "−", 4, 34],
      [98, "−", 4, 94],
      [55, "+", 6, 61],
      [57, "+", 7, 64],
      [89, "+", 3, 92],
      [79, "+", 4, 83],
      [24, "+", 9, 33],
      [84, "+", 8, 92],
      [87, "+", 5, 92],
      [43, "+", 7, 50],
      [36, "+", 6, 42],
      [74, "+", 9, 83],
      [80, "−", 7, 73],
      [21, "−", 2, 19],
      [53, "−", 4, 49],
      [70, "−", 6, 64],
      [26, "−", 7, 19],
      [70, "−", 7, 63],
      [40, "−", 5, 35],
      [21, "−", 8, 13],
      [34, "−", 5, 29],
      [81, "−", 8, 73],
      [33, "+", 40, 73],
      [11, "+", 10, 21],
      [84, "+", 10, 94],
      [27, "+", 50, 77],
      [13, "+", 50, 63],
      [13, "+", 70, 83],
      [53, "+", 10, 63],
      [26, "+", 50, 76],
      [31, "+", 50, 81],
      [18, "+", 30, 48],
      [54, "−", 30, 24],
      [34, "−", 10, 24],
      [81, "−", 30, 51],
      [97, "−", 70, 27],
      [36, "−", 20, 16],
      [56, "−", 40, 16],
      [71, "−", 40, 31],
      [91, "−", 30, 61],
      [81, "−", 70, 11],
      [89, "−", 60, 29],
      [46, "+", 24, 70],
      [49, "+", 26, 75],
      [45, "+", 29, 74],
      [37, "+", 16, 53],
      [29, "+", 57, 86],
      [29, "+", 49, 78],
      [35, "+", 48, 83],
      [38, "+", 37, 75],
      [15, "+", 17, 32],
      [34, "+", 57, 91],
      [46, "−", 18, 28],
      [82, "−", 34, 48],
      [81, "−", 76, 5],
      [60, "−", 41, 19],
      [92, "−", 67, 25],
      [60, "−", 59, 1],
      [74, "−", 68, 6],
      [96, "−", 48, 48],
      [72, "−", 18, 54],
      [95, "−", 69, 26],
      [90, "−", 88, 2],
      [18, "+", 13, 31],
      [84, "−", 20, 64],
      [46, "+", 22, 68],
      [49, "−", 42, 7],
      [56, "−", 28, 28],
      [48, "+", 43, 91],
      [42, "+", 25, 67],
      [58, "−", 31, 27],
      [35, "+", 15, 50],
      [1, "×", 3, 3],
      [7, "×", 3, 21],
      [7, "×", 2, 14],
      [9, "×", 2, 18],
      [2, "×", 2, 4],
      [2, "×", 3, 6],
      [3, "×", 2, 6],
      [4, "×", 3, 12],
      [1, "×", 2, 2],
      [5, "×", 3, 15],
      [2, "×", 4, 8],
      [3, "×", 5, 15],
      [2, "×", 5, 10],
      [5, "×", 5, 25],
      [7, "×", 4, 28],
      [9, "×", 4, 36],
      [4, "×", 4, 16],
      [8, "×", 5, 40],
      [8, "×", 4, 32],
      [7, "×", 5, 35],
      [3, "×", 7, 21],
      [6, "×", 7, 42],
      [5, "×", 6, 30],
      [9, "×", 6, 54],
      [9, "×", 7, 63],
      [6, "×", 6, 36],
      [5, "×", 7, 35],
      [8, "×", 6, 48],
      [2, "×", 6, 12],
      [8, "×", 7, 56],
      [5, "×", 8, 40],
      [1, "×", 8, 8],
      [7, "×", 9, 63],
      [7, "×", 8, 56],
      [3, "×", 8, 24],
      [5, "×", 9, 45],
      [8, "×", 9, 72],
      [9, "×", 9, 81],
      [8, "×", 8, 64],
      [1, "×", 9, 9],
      [2, "×", 7, 14],
      [4, "×", 9, 36],
      [4, "×", 6, 24],
      [6, "×", 5, 30],
      [5, "×", 4, 20],
      [6, "×", 8, 48],
      [5, "×", 2, 10],
      [8, "×", 3, 24],
      [4, "×", 5, 20],
      [9, "×", 5, 45],
      [16, "÷", 2, 8],
      [18, "÷", 3, 6],
      [14, "÷", 2, 7],
      [2, "÷", 2, 1],
      [10, "÷", 2, 5],
      [9, "÷", 3, 3],
      [21, "÷", 3, 7],
      [27, "÷", 3, 9],
      [8, "÷", 2, 4],
      [3, "÷", 3, 1],
      [10, "÷", 5, 2],
      [35, "÷", 5, 7],
      [20, "÷", 4, 5],
      [36, "÷", 4, 9],
      [15, "÷", 5, 3],
      [20, "÷", 5, 4],
      [24, "÷", 4, 6],
      [28, "÷", 4, 7],
      [30, "÷", 5, 6],
      [12, "÷", 4, 3],
      [42, "÷", 7, 6],
      [28, "÷", 7, 4],
      [30, "÷", 6, 5],
      [6, "÷", 6, 1],
      [18, "÷", 6, 3],
      [56, "÷", 7, 8],
      [14, "÷", 7, 2],
      [24, "÷", 6, 4],
      [42, "÷", 6, 7],
      [35, "÷", 7, 5],
      [81, "÷", 9, 9],
      [56, "÷", 8, 7],
      [64, "÷", 8, 8],
      [72, "÷", 9, 8],
      [16, "÷", 8, 2],
      [40, "÷", 8, 5],
      [27, "÷", 9, 3],
      [36, "÷", 9, 4],
      [54, "÷", 9, 6],
      [8, "÷", 8, 1],
      [6, "×", 3, 18],
      [7, "×", 7, 49],
      [12, "÷", 6, 2],
      [6, "×", 2, 12],
      [6, "÷", 2, 3],
      [21, "÷", 7, 3],
      [36, "÷", 6, 6],
      [3, "×", 4, 12],
      [45, "÷", 5, 9],
      [6, "×", 4, 24],
    ],
    ke = {},
    select = (e) => document.querySelector(e),
    se = (e) => Array.from(document.querySelectorAll(e)),
    A = (e) =>
      Array.from(
        {
          length: e,
        },
        (n, a) => a,
      ),
    Q = (e) => ke[e] || "./" + e,
    u = (e, n = "") => `<img alt="" class="${n}" src="${Q("images/" + e + ".webp")}" draggable="false">`,
    we = {
      pause:
        '<rect x="5" y="3" width="5" height="18" rx="2" fill="currentColor" stroke="none"/><rect x="14" y="3" width="5" height="18" rx="2" fill="currentColor" stroke="none"/>',
      play: '<path d="M6 4.5v15q0 1.6 1.6.6l12-7.2q1.3-.9 0-1.8l-12-7.2Q6 3 6 4.5Z" fill="currentColor"/>',
      volume: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9q2.6 3 0 6m3-9q5 6 0 12"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m-5 0 5-5"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      left: '<path d="m15 5-7 7 7 7"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      cross: '<path d="m6 6 12 12M6 18 18 6"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      repeat: '<path d="M4 9a8.5 8.5 0 1 1 .6 7M4 4v6h6"/>',
      book: '<rect x="5" y="3" width="15" height="18" rx="3" fill="#78b8ff"/><path d="M3 7h4M3 12h4m-4 5h4"/><path d="M11 8h5m-5 4h3" stroke="white"/>',
      flame:
        '<path fill="#ff7932" stroke="#ff5621" stroke-width="1" d="M12 1c1 6-4 7-5 11-2-1-2-4-2-4C-1 19 8 23 12 23c9 0 12-9 6-16 0 0 0 4-2 5 2-8-4-11-4-11Z"/><path stroke="none" fill="#ffe052" d="M12 11c1 4-4 5-4 8 0 5 9 5 9 0 0-3-2-3-5-8Z"/>',
      pencil:
        '<path fill="#ffce48" stroke="#a76822" d="M4 15 16 3a1.5 1.5 0 0 1 2 0l3 3a1.5 1.5 0 0 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
    },
    c = (e) =>
      `<svg aria-hidden="true" class="ico ${e}" viewBox="0 0 24 24" stroke-width="2.4" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">${we[e]}</svg>`,
    l = (e, n, a = "green", s = "") => `<button data-a="${e}" data-v="${s}" class="${a}">${n}</button>`,
    M = ["10以内加减", "20以内加减", "100以内加减", "表内乘法", "表内除法", "四则混合"],
    P = M.map((e, n) =>
      A(p.length).filter((a) => {
        const [s, i, d, h] = p[a];
        return n <= 2
          ? ["+", "−"].includes(i) && Math.max(s, d, h) <= [10, 20, 100][n]
          : n === 3
            ? i === "×"
            : n === 4
              ? i === "÷"
              : true;
      }),
    ),
    oe = (e, n) => Math.floor(Math.random() * (n - e + 1)) + e;
  function y(e) {
    const n = Array.from(e);
    for (let a = n.length - 1; a > 0; a--) {
      const s = oe(0, a);
      [n[a], n[s]] = [n[s], n[a]];
    }
    return n;
  }
  const ie = (e) => p[e].slice(0, 3).join(" "),
    K = (e) => ie(e) + " = " + p[e][3];
  function Me(e) {
    const [n, a, s, i] = p[e];
    return a === "÷"
      ? `想乘法，${s} × ${i} = ${n}，所以商是 ${i}。`
      : a === "×"
        ? `把 ${n} 个 ${s} 加起来，得到 ${i}。`
        : a === "−"
          ? n % 10 < s % 10 && n % 10 > 0 && n > 10
            ? `先算 ${n} − ${n % 10} = ${n - (n % 10)}，再减 ${s - (n % 10)}。`
            : `用加法检查，${i} + ${s} = ${n}。`
          : (n % 10) + (s % 10) >= 10
            ? `先算 ${n} + ${10 - (n % 10)} = ${n + 10 - (n % 10)}，再加 ${s - 10 + (n % 10)}。`
            : `用减法检查，${i} − ${s} = ${n}。`;
  }
  function ye(e, n) {
    const [a, s, i, d] = p[e],
      h = new Set([d]),
      _ =
        s === "÷"
          ? 9
          : s === "×"
            ? 81
            : Math.max(a, i, d) <= 10 && n === 0
              ? 10
              : Math.max(a, i, d) <= 20 && n === 1
                ? 20
                : 100,
      ee = s === "÷" || s === "×" ? 1 : 0,
      be = y([
        d - 1,
        d + 1,
        d + 2,
        d - 2,
        d + 3,
        d - 3,
        d + 10,
        d - 10,
        s === "×" ? d + a : d + 4,
        s === "×" ? d - i : d - 4,
      ]);
    for (const F of be) if ((F >= ee && F <= _ && h.add(F), h.size === 4)) break;
    for (; h.size < 4;) h.add(oe(ee, _));
    return y(h);
  }
  const re = "molemath_1",
    J = select("#guide"),
    f = select("#lawn"),
    w = select("#voice"),
    x = select("#fx"),
    m = select("#veil"),
    N = select("article"),
    L = select("#stage");
  let o = {
    range: 1,
    wrong: {},
    sound: true,
    best: {},
    duration: 60,
    round: null,
  };
  try {
    let e = JSON.parse(localStorage.getItem(re));
    e && e.wrong && e.best && M[e.range] && (o = e);
  } catch {}
  const G = () => {
    try {
      localStorage.setItem(re, JSON.stringify(o));
    } catch {}
  };
  let t = null,
    S = 0,
    W = 0,
    $ = 0,
    C = 0,
    R = 0;
  let H = null,
    te = 0,
    v = 0,
    b = false,
    de = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const O = () =>
    Object.keys(o.wrong)
      .map(Number)
      .sort((e, n) => o.wrong[n].t - o.wrong[e].t);
  function j() {
    const e = O().length;
    if (
      ((select("#count").hidden = !e),
      (select("#count").textContent = e),
      (select("[data-a=mute]").innerHTML = c(o.sound ? "volume" : "mute")),
      select("[data-a=mute]").setAttribute("aria-label", o.sound ? "关闭音效" : "开启音效"),
      (select("#range").textContent = M[o.range]),
      (select("#score").textContent = t.score),
      (select("#chain").textContent = t.streak),
      (select("[data-a=race]").hidden = t.mode === "plain"),
      t.mode === "speed")
    ) {
      const n = Math.max(0, Math.ceil(t.left / 1e3));
      L.dataset.value !== String(n) && ((L.dataset.value = n), (L.innerHTML = u("timer") + `<b>${n}</b>秒`));
      L.classList.toggle("urgent", n <= 10);
    } else
      ((L.dataset.value = ""),
        L.classList.remove("urgent"),
        (L.innerHTML = `<span>${t.mode === "again" ? "重练" : "第"}</span><b>${Math.min(t.pool.length, t.n + 1)}</b><span>/ ${t.pool.length} 题</span>`));
  }
  function le(e) {
    const n = select("output");
    clearTimeout(te);
    n.textContent = e;
    te = setTimeout(() => (n.textContent = ""), 1800);
  }
  function E(e) {
    o.sound && (x.pause(), (x.src = Q("audio/" + e + ".mp3")), (x.volume = 0.5), x.play().catch(() => {}));
  }
  function k() {
    W++;
    w.onended = w.onerror = null;
    w.pause();
    se(".playing").forEach((e) => e.classList.remove("playing"));
  }
  function ne(e, n) {
    const a = n.classList.contains("playing");
    if ((k(), a)) return;
    const s = W;
    n.classList.add("playing");
    w.src = Q("audio/s" + String(e).padStart(3, "0") + ".mp3");
    const i = () => {
      s === W && (k(), le("请再点一次听题"));
    };
    w.onended = () => {
      s === W && k();
    };
    w.onerror = i;
    w.play().catch(i);
  }
  function D() {
    o.round = t.done ? null : t;
    G();
  }
  function ce(e = false) {
    const n = t.spots || [];
    let a;
    if (e) a = [0, 2, 4, 7];
    else
      do a = y(A(9)).slice(0, 4);
      while (
        new Set(a.map((s) => Math.floor(s / 3))).size < 3 ||
        new Set(a.map((s) => s % 3)).size < 2 ||
        a.filter((s) => n.includes(s)).length > 2
      );
    t.spots = a;
    t.faces = e ? [0, 1, 2, 3] : y(A(4));
    t.opts = e ? [12, 14, 13, 15] : ye(t.id, o.range);
  }
  function z(e = "", n = "") {
    J.className = n;
    e
      ? (J.innerHTML = e)
      : (J.innerHTML =
          u("mallet") +
          (t.mode === "again"
            ? "错题重练，找出正确答案"
            : t.mode === "speed"
              ? "看准答案，地鼠会换洞哦！"
              : "敲一敲，找出正确答案！"));
  }
  function pe() {
    f.innerHTML = A(9)
      .map((e) => {
        const n = t.spots.indexOf(e),
          a = t.opts[n],
          s = t.faces[n],
          i = u("hole", "dirt");
        if (n < 0) return `<div class="burrow empty" aria-hidden="true">${i}</div>`;
        const d = t.bad.includes(a);
        return `<button class="burrow full${d ? " tried" : ""}" data-a="hit" data-v="${a}" aria-label="答案 ${a}" ${d ? "disabled" : ""}>${i}<span class="tunnel"><span class="mole f${s}">${u("m" + s)}<b>${a}</b></span></span>${u("hole", "lip")}</button>`;
      })
      .join("");
  }
  function Y() {
    k();
    b = false;
    f.classList.remove("picked", "hide");
    const [e, n, a] = p[t.id];
    select("#math").innerHTML = `<span>${e}</span><i>${n}</i><span>${a}</span><i>=</i><strong>?</strong>`;
    select("#math").className = String(e).length + String(a).length > 3 ? "long" : "";
    pe();
    j();
    z();
    t.bad.length && t.mode !== "speed" && z("再试试，仔细看运算符号。", "bad");
    t.mode === "speed" && (C = performance.now() + 3400);
    D();
  }
  function ue(e = false) {
    if (t.n >= t.pool.length) {
      if (t.mode !== "speed") {
        B();
        return;
      }
      t.pool.push(...y(P[o.range]));
    }
    t.id = t.pool[t.n];
    t.bad = [];
    t.solved = false;
    ce(e);
    Y();
  }
  function fe() {
    clearInterval($);
    $ = 0;
    clearTimeout(S);
    S = 0;
  }
  function g(e = "plain", n = null, a = false) {
    fe();
    k();
    ge(false);
    let s = n || y(P[o.range]);
    if (
      (e === "plain" && (s = a ? [63, ...s.filter((i) => i !== 63).slice(0, 9)] : s.slice(0, 10)), !s.length)
    ) {
      g();
      return;
    }
    t = {
      mode: e,
      pool: s,
      n: 0,
      score: 0,
      right: 0,
      streak: 0,
      peak: 0,
      bad: [],
      miss: [],
      done: false,
      left: o.duration * 1e3,
    };
    ue(a);
    a || E(e === "speed" ? "go" : "pop");
    e === "speed" && me();
  }
  function me() {
    clearInterval($);
    R = performance.now() + t.left;
    C = performance.now() + 3400;
    $ = setInterval(Ee, 85);
  }
  function Ee() {
    if (!m.hidden || t.done || t.mode !== "speed") return;
    const e = performance.now(),
      n = Math.ceil(t.left / 1e3);
    t.left = Math.max(0, R - e);
    const a = Math.ceil(t.left / 1e3);
    if ((a !== n && (j(), D(), a <= 5 && a > 0 && !b && E("tick")), !t.left)) {
      B();
      return;
    }
    if (e >= C && !b) {
      if (
        f.matches(":active") ||
        (f.contains(document.activeElement) && document.activeElement.matches(":focus-visible"))
      ) {
        C = e + 900;
        return;
      }
      Le();
    }
  }
  function Le() {
    if (de) {
      C = 1 / 0;
      return;
    }
    b = true;
    f.classList.add("hide");
    S = setTimeout(() => {
      f.classList.remove("hide");
      ce();
      pe();
      b = false;
      C = performance.now() + 3200;
      D();
      w.paused && E("pop");
    }, 210);
  }
  function he() {
    $ && (t.left = Math.max(0, R - performance.now()));
    fe();
    k();
    x.pause();
    f.classList.remove("hide");
    t.done || D();
  }
  function xe() {
    const e = o.wrong[t.id];
    o.wrong[t.id] = {
      t: Date.now(),
      times: ((e == null ? undefined : e.times) || 0) + 1,
    };
    t.miss.includes(t.id) || t.miss.push(t.id);
  }
  function Se(e, n, a) {
    const s = document.createElement("span");
    s.className = "impact";
    s.innerHTML =
      u("mallet", "smack") +
      `<span class="points">${n ? (a ? "+" + a : c("check")) : c("cross")}</span>` +
      (n
        ? A(9)
            .map((i) => `<i style="--deg:${i * 40}deg;--c:${["#ffaf11", "#ff5538", "#fffdd4"][i % 3]}"></i>`)
            .join("")
        : "");
    e.append(s);
    setTimeout(() => s.remove(), 730);
  }
  function X() {
    clearTimeout(S);
    f.classList.remove("hide");
    t.n++;
    ue();
  }
  function Te(e, n) {
    if (b || t.done || t.solved || !m.hidden || !t.opts.includes(e) || t.bad.includes(e)) return;
    if (t.mode === "speed" && performance.now() >= R) {
      B();
      return;
    }
    k();
    b = true;
    const a = e === p[t.id][3],
      s = t.mode === "speed",
      i = a && !t.bad.length ? 10 : 0;
    if ((n.classList.add(a ? "good" : "wrong"), Se(n, a, i), a)) {
      if (
        (i &&
          (t.right++,
          t.streak++,
          (t.peak = Math.max(t.peak, t.streak)),
          (t.score += 10),
          delete o.wrong[t.id]),
        (t.solved = true),
        E(t.streak && t.streak % 3 === 0 ? "streak" : "hit"),
        z(
          c("check") +
            " " +
            K(t.id) +
            (t.streak >= 3 ? "　" + t.streak + " 连击！" : i ? "　答对啦！" : "　改对啦！"),
          "goodMsg",
        ),
        (select("#math strong").textContent = e),
        (select("#math strong").className = "solved"),
        f.classList.add("picked"),
        i)
      ) {
        const d = select(".score");
        d.classList.remove("bounce");
        d.offsetWidth;
        d.classList.add("bounce");
      }
    } else if ((E("miss"), t.bad.length || xe(), t.bad.push(e), (t.streak = 0), s)) {
      t.solved = true;
      const d = p[t.id][3];
      select('.full[data-v="' + d + '"]').classList.add("good");
      z("正确答案　" + K(t.id), "bad");
      select("#math strong").textContent = d;
    } else
      ((n.disabled = true),
        z(
          t.bad.length >= 2 ? "正确答案是 " + p[t.id][3] + "，敲一下它吧！" : e + " 不对哦，再算一算！",
          "bad",
        ),
        t.bad.length >= 2 && select('.full[data-v="' + p[t.id][3] + '"]').classList.add("hinted"));
    if ((t.solved && select("#math").classList.add("answered"), j(), D(), !t.solved)) {
      S = setTimeout(() => {
        n.classList.add("tried");
        n.classList.remove("wrong");
        b = false;
      }, 420);
      return;
    }
    S = setTimeout(
      () => {
        f.classList.add("hide");
        S = setTimeout(X, de ? 5 : 175);
      },
      s ? (a ? 340 : 850) : 790,
    );
  }
  function B() {
    if (t.done) return;
    he();
    b = false;
    t.done = true;
    const e = t.mode + "-" + o.range + "-" + o.duration;
    t.mode === "speed" &&
      ((t.record = t.score > (o.best[e] || 0)), (o.best[e] = Math.max(t.score, o.best[e] || 0)));
    o.round = null;
    G();
    ve();
    E("end");
  }
  function V() {
    if ((ge(false), t.done)) {
      ve();
      return;
    }
    if (t.mode === "speed" && t.left <= 0) {
      B();
      return;
    }
    t.solved ? X() : Y();
    t.mode === "speed" && !t.done && me();
  }
  let Z = "",
    q = o.duration;
  function T(e, n, a = "normal") {
    var s;
    m.hidden &&
      ((H = document.activeElement),
      he(),
      (select("main").inert = true),
      document.body.classList.add("locked"));
    Z = a;
    m.hidden = false;
    N.innerHTML = `${a === "summary" ? "" : l("return", c("cross"), "close")}<h2 id="subject">${e}</h2>${n}`;
    (s = select(".close")) == null || s.setAttribute("aria-label", "关闭");
    N.scrollTop = 0;
    N.focus({
      preventScroll: true,
    });
  }
  function ge(e = true) {
    k();
    Z = "";
    m.hidden = true;
    N.innerHTML = "";
    document.body.classList.remove("locked");
    select("main").inert = false;
    e &&
      (H == null ||
        H.focus({
          preventScroll: true,
        }));
  }
  function Ne() {
    T(
      "选择口算范围",
      `<p>点选后开始新一轮练习，错题会保留。</p><div class="ranges">${M.map((e, n) => l("choose", `<b>${["10", "20", "100", "×", "÷", "±"][n]}</b><span>${e}<small>${P[n].length} 道题</small></span>${n === o.range ? c("check") : c("right")}`, "line" + (o.range === n ? " chosen" : ""), n)).join("")}</div>`,
    );
  }
  function Oe() {
    T(
      "怎么玩",
      `<div class="demo">${u("mallet")}<b>3 + 5 = 8</b></div>
 <p><strong>轻松练习</strong>　每轮 10 题，敲举着正确答案的地鼠。首次答对得 10 分，答错可以接着试。</p>
 <p><strong>听题和重练</strong>　点蓝色小喇叭听算式。错题会自动收进错题本，重练首次答对就能移出。</p>
 ${l("return", "知道啦", "green wide")}`,
    );
  }
  function I() {
    T(
      "游戏暂停",
      `<div class="demo">${u("m0", "mini")}<b>${t.score} 分</b></div><p class="center">${t.mode === "speed" ? "还剩 " + Math.ceil(t.left / 1e3) + " 秒" : t.mode === "again" ? "错题重练" : M[o.range]}　·　最高 ${t.peak} 连击</p>
 ${l("return", c("play") + "继续游戏", "green wide")}<div class="row">${l("restart", c("repeat") + "重新开始", "pale") + l("range", "更换范围", "pale")}</div>${l("help", "玩法说明", "info")}`,
      "pause",
    );
  }
  function ae() {
    if (t.mode !== "plain") {
      T(
        "回到轻松练习？",
        `<p>将开始新一轮 ${M[o.range]} 练习，错题会保留。</p><div class="row">${l("return", "继续本轮", "pale") + l("practice", "开始练习")}</div>`,
      );
      return;
    }
    const e = o.best["speed-" + o.range + "-" + q] || 0;
    T(
      "限时挑战",
      `<div class="demo">${u("timer")}<b>${M[o.range]}</b></div><p>看准答案再敲！地鼠会换洞，每答对一题得 10 分。暂停时不会计时。</p><div class="row">${[30, 60, 90].map((n) => l("duration", n + " 秒", q === n ? "green" : "pale", n)).join("")}</div><p class="center">${q} 秒最好成绩　<strong>${e} 分</strong></p>${l("startRace", c("play") + "开始挑战", "orange wide")}`,
    );
  }
  function U() {
    const e = O(),
      n = Math.max(1, Math.ceil(e.length / 5));
    v = Math.min(v, n - 1);
    T(
      "错题本" + (e.length ? " · " + e.length + " 题" : ""),
      e.length
        ? `<p>点算式看方法。重练时一次答对，就能移出错题本。</p>
 <div class="list">${e
   .slice(v * 5, v * 5 + 5)
   .map(
     (a) =>
       `<details><summary>${ie(a)} = ? <small>错过 ${o.wrong[a].times} 次</small>${c("down")}</summary><div><b>${K(a)}</b><p>${Me(a)}</p>${l("voice", c("volume") + "听题", "pale", a)}</div></details>`,
   )
   .join("")}</div>
 ${n > 1 ? `<div class="pager">${l("prev", c("left"), "pale")}${v + 1} / ${n}${l("next", c("right"), "pale")}</div>` : ""}
 ${l("review", "重练 " + Math.min(10, e.length) + " 题", "green wide")}`
        : `<div class="demo">${u("star")}<b>暂时没有错题</b></div><p>打错的算式会记在这里，方便下次再练。</p>${l("return", "知道了", "green wide")}`,
    );
  }
  function ve() {
    const e = t.mode === "speed",
      n = t.n + (e && t.solved ? 1 : 0),
      a = t.right;
    let s = t.miss.filter((h) => o.wrong[h]);
    const i = o.best["speed-" + o.range + "-" + o.duration] || 0,
      d = e ? (t.record ? "新纪录！" : "时间到！") : a === n ? "全对啦！" : "本轮完成！";
    T(
      d,
      `<div class="summaryScore">${u("star")}<b>${t.score}</b> 分</div><div class="results"><div><b>${a} / ${n}</b>首次答对</div><div><b>${t.peak}</b>最高连击</div><div><b>${n ? Math.round((a * 100) / n) : 0}%</b>正确率</div></div>
 <p class="center">${e ? o.duration + " 秒 · 最好成绩 " + i + " 分" : t.mode === "again" ? "错题本还剩 " + O().length + " 题" : M[o.range] + " · " + (s.length ? "再练一练错题吧！" : "继续保持！")}</p>
 ${s.length ? l("retry", "重练本轮错题（" + s.length + "）", "orange wide") : ""}
 ${l("restart", c("repeat") + "再玩一轮", "green wide")}
 <div class="row">${l("range", "换个范围", "pale") + (t.mode === "again" ? l("practice", "轻松练习", "pale") : "")}</div>`,
      "summary",
    );
  }
  const Ce = {
    hit: Te,
    range: Ne,
    help: Oe,
    pause: I,
    race: ae,
    notes() {
      v = 0;
      U();
    },
    mute() {
      o.sound = !o.sound;
      G();
      j();
      x.pause();
      o.sound && E("tap");
      le(o.sound ? "游戏音效已开启" : "游戏音效已关闭，仍可点听题");
    },
    speak(e, n) {
      ne(t.id, n);
    },
    voice: ne,
    return: V,
    choose(e) {
      o.range = e;
      g();
    },
    duration(e) {
      q = e;
      ae();
    },
    startRace() {
      o.duration = q;
      g("speed");
    },
    practice() {
      g();
    },
    restart() {
      t.mode === "again" && O().length
        ? g("again", y(O()).slice(0, 10))
        : g(t.mode === "speed" ? "speed" : "plain");
    },
    prev() {
      v = Math.max(0, v - 1);
      U();
    },
    next() {
      v++;
      U();
    },
    review() {
      g("again", O().slice(0, 10));
    },
    retry() {
      g("again", y(t.miss.filter((e) => o.wrong[e])));
    },
  };
  select(".fire").innerHTML = c("flame");
  select("[data-a=pause]").innerHTML = c("pause");
  select("[data-a=speak]").innerHTML = c("volume");
  select("[data-a=range]").insertAdjacentHTML("beforeend", c("down"));
  select("[data-a=notes]").insertAdjacentHTML("afterbegin", c("book"));
  document.addEventListener("click", (e) => {
    if (e.target === m && Z !== "summary") {
      V();
      return;
    }
    const n = e.target.closest("[data-a]");
    if (!n || n.disabled || (!m.hidden && !N.contains(n))) return;
    const a = n.dataset.a;
    a !== "hit" && a !== "speak" && a !== "voice" && E("tap");
    Ce[a](+n.dataset.v, n);
  });
  document.addEventListener("keydown", (e) => {
    if (!m.hidden) {
      if ((e.key === "Escape" && Z !== "summary" && V(), e.key === "Tab")) {
        const n = se("article button,article summary").filter((i) => i.offsetWidth),
          a = n[0],
          s = n[n.length - 1];
        e.shiftKey && (document.activeElement === a || document.activeElement === N)
          ? (e.preventDefault(), s == null || s.focus())
          : !e.shiftKey && document.activeElement === s && (e.preventDefault(), a == null || a.focus());
      }
      return;
    }
    e.key === "Escape" && I();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (k(), x.pause(), m.hidden && !t.done && t.mode === "speed" && I());
  });
  window.addEventListener("pagehide", () => {
    m.hidden && !t.done && t.mode === "speed" && I();
  });
  o.round && o.round.mode !== "speed" && p[o.round.id]
    ? ((t = o.round), Y(), t.mode === "speed" ? I() : t.solved && X())
    : g("plain", null, o.range === 1);
})();
