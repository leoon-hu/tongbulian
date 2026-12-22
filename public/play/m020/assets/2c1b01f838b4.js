(() => {
  const fe = ["+", "−", "×", "÷"],
    Me = ["加法", "减法", "乘法", "除法"],
    je = ["add", "sub", "mul", "div"],
    Oe = [
      ["20 以内", "100 以内", "1000 以内", "10000 以内"],
      ["20 以内", "100 以内", "1000 以内", "10000 以内"],
      ["乘法口诀", "两位 × 一位", "两位 × 两位", "三位 × 两位"],
      ["表内除法", "两位 ÷ 一位", "三位 ÷ 一位", "三位 ÷ 两位"],
    ],
    qe = [
      ["不限进位", "不进位", "要进位"],
      ["不限退位", "不退位", "要退位"],
      [],
      ["随机余数", "整除", "有余数"],
    ],
    Ye = ["个", "十", "百", "千", "万", "十万"],
    q = (e) => Ye[e] + "位",
    g = (e) => String(e).length,
    R = (e, t) => Math.floor(e / 10 ** t) % 10,
    le = ({ op: e, a: t, b: o }) => [t + o, t - o, t * o, Math.floor(t / o)][e],
    Ie = ({ op: e, a: t, b: o }) => t + " " + fe[e] + " " + o,
    De = (e) => Ie(e) + " = " + le(e) + (e.op === 3 && e.a % e.b ? " …… " + (e.a % e.b) : ""),
    Z = (e) => [e.op, e.a, e.b].join("."),
    z = (e, t) => Math.floor(Math.random() * (t - e + 1)) + e;
  function Ze(e) {
    for (let t = 0; t < Math.max(g(e.a), g(e.b)); t++) {
      let o = R(e.a, t),
        a = R(e.b, t);
      if (e.op === 0 ? o + a >= 10 : o < a) return true;
    }
    return false;
  }
  function Be(e, t, o = 0, a = []) {
    for (let i = 0; i < 9e3; i++) {
      let l, p;
      if (e <= 1) {
        let b = [20, 100, 1e3, 1e4][t],
          w = [1, 11, 101, 1001][t];
        if (
          (e === 0
            ? ((l = z(w, b - 1)), (p = z(t && l <= b - w && i < 500 ? w : 1, b - l)))
            : ((l = z(w, b)), (p = z(t && l > w && i < 500 ? w : 1, l))),
          o &&
            Ze({
              a: l,
              b: p,
              op: e,
            }) !==
              (o === 2))
        )
          continue;
      } else if (e === 2)
        ((l = z([2, 10, 10, 100][t], [9, 99, 99, 999][t])), (p = z(t >= 2 ? 10 : 2, t >= 2 ? 99 : 9)));
      else {
        p = z(t === 3 ? 10 : 2, t === 3 ? 99 : 9);
        let b = [0, 10, 100, 100][t],
          w = [81, 99, 999, 999][t];
        const k = t === 0 || o === 1 ? 0 : z(o === 2 ? 1 : 0, p - 1);
        let L = z(t === 0 ? 2 : Math.ceil((b - k) / p), t === 0 ? 9 : Math.floor((w - k) / p));
        l = p * L + k;
      }
      let M = {
        op: e,
        a: l,
        b: p,
      };
      if (!a.includes(Z(M)) || i > 8500) return M;
    }
    throw Error("无法出题");
  }
  function Ce(e) {
    let t = [];
    e >= 1e3 && (t.push(e - (e % 1e3)), (e %= 1e3), e && e < 100 && t.push(0));
    e >= 100 && (t.push(e - (e % 100)), (e %= 100), e && e < 10 && t.push(0));
    (e || !t.length) && t.push(t.length && e >= 10 && e < 20 ? "t" + (e - 10) : e);
    return t.map(String);
  }
  function he(e) {
    return [...Ce(e.a), je[e.op], ...Ce(e.b), "ask"];
  }
  function et(e) {
    let { op: t, a: o, b: a } = e,
      i = le(e),
      l = Math.max(g(i), g(o) + 1, g(a) + 1),
      p = 3;
    const M = [],
      b = [],
      w = [],
      k = [],
      L = [];
    let H = (h, f) => h + "_" + f;
    function n(h, f, r, d = "") {
      M.push({
        r: h,
        x: f,
        v: r,
        style: d,
      });
      l = Math.max(l, f + 1);
    }
    function N(h, f, r = 0, d = "") {
      for (let v = 0; v < g(f); v++) n(h, v + r, R(f, v), d);
    }
    function C(h, f, r, d, v, T = "") {
      const m = {
        r: h,
        x: f,
        val: String(r),
        id: H(h, f),
        name: d,
        hint: v,
        style: T,
      };
      w.push(m);
      M.push(m);
      p = Math.max(p, h + 1);
      l = Math.max(l, f + 1);
      return m.id;
    }
    function O(h, f, r, d, v, T = "part") {
      let m = [];
      for (let A = 0; A < g(f); A++) m.push(C(h, r + A, R(f, A), d + " · " + q(A + r), v, T));
      return m;
    }
    function G(h, f, r, d = "") {
      L.push({
        r: h,
        x: f,
        n: r,
        kind: d,
      });
    }
    function I(h, f) {
      k.push({
        text: h,
        ids: f,
      });
    }
    if (t < 3) {
      let h = Math.max(g(o), g(a));
      if ((N(0, o), N(1, a), n(1, h, fe[t], "op"), G(2, 0, l), t === 0 || t === 1)) {
        let f = 0;
        for (let r = 0; r < h; r++) {
          let d = R(o, r),
            v = R(a, r),
            T,
            m = f,
            A,
            E;
          t === 0
            ? ((T = d + v + m),
              (f = +(T >= 10)),
              (E = `把${q(r)}上的 ${d} 和 ${v} 相加${m ? "，别忘了再加上进来的 1" : ""}。满十就往左进 1。`),
              (A = `${q(r)}，${d} + ${v}${m ? " + 1" : ""} = ${T}。写 ${T % 10}${f ? "，向" + q(r + 1) + "进 1" : ""}。`))
            : ((f = +(d - m < v)),
              (T = d - m + f * 10 - v),
              (E = `${q(r)}上原来有 ${d}${m ? "，已经借给右边 1，要先减 1" : ""}。不够减，就向左边借 1 当作 10。`),
              (A = `${q(r)}，${m ? "先减去借给右边的 1。" : ""}${f ? "不够减，向" + q(r + 1) + "借 1 当 10。" : ""}${d}${m ? " − 1" : ""}${f ? " + 10" : ""} − ${v} = ${T}。`));
          r + 1 < h &&
            b.push({
              x: r + 1,
              id: "n" + (r + 1),
              needed: !!f,
            });
          const W = [];
          r < g(i) ? W.push(C(2, r, R(i, r), q(r), E)) : (A += "最前面的 0 不写。");
          I(A, W);
        }
        if (g(i) > h) {
          const r = "把最后进来的 1 写在最左边。";
          I(r, [C(2, h, 1, q(h), r)]);
        }
      } else {
        const f = a >= 10;
        for (let r = 0; r < g(a); r++) {
          let d = R(a, r),
            v = o * d,
            T = 2 + r,
            m = 0,
            A = f ? (r === 0 ? "第一行积" : "第二行积") : "积";
          if (d === 0 || !o) {
            I(`${o} × ${d} = 0，${q(r)}写 0。`, O(T, 0, r, A, "任何数与 0 相乘都得 0。", f ? "part" : ""));
            continue;
          }
          for (let E = 0; E < g(o); E++) {
            let W = R(o, E),
              oe = W * d + m,
              be = `用 ${d} 乘 ${W}${m ? "，再加上进来的 " + m : ""}。${r ? "这一行从十位开始写。" : "满十要进位。"}`,
              ne = `${r ? "乘十位" : "乘个位"}，${W} × ${d}${m ? " + " + m : ""} = ${oe}。在${q(r + E)}写 ${oe % 10}`;
            m = Math.floor(oe / 10);
            I(ne + (m ? "，向左进 " + m : "") + "。", [
              C(T, E + r, oe % 10, A + " · " + q(E + r), be, f ? "part" : ""),
            ]);
          }
          m &&
            I("把进来的 " + m + " 写在这一行最左边。", [
              C(T, g(v) - 1 + r, m, A + " · " + q(g(v) - 1 + r), "别漏了最后一次进位。", f ? "part" : ""),
            ]);
        }
        if (f) {
          G(4, 0, l);
          let r = o * (a % 10),
            d = o * (a - (a % 10));
          I(
            `第二行从十位起写，表示 ${d}。两行相加，${r} + ${d} = ${i}。`,
            O(4, i, 0, "总积", "把上面两行按数位相加，别忘了进位。", ""),
          );
        }
      }
    } else {
      const h = g(o),
        f = o % a;
      l = h + g(a) + 1;
      N(1, o);
      N(1, a, h + 1, "divisor");
      G(1, 0, h, "divide");
      let r = Math.floor(o / 10 ** (g(i) - 1));
      for (let d = g(i) - 1, v = 0; d >= 0; d--, v++) {
        let T = Math.floor(r / a),
          m = T * a,
          A = r - m,
          E = 2 + v * 2;
        const W = `想一想，${r} 里面最多有几个 ${a}？${r < a ? "不够除时要在商里写 0 占位。" : ""}`,
          oe = C(0, d, T, "商 · " + q(d), W);
        I(`用 ${r} 除以 ${a}，在商的${q(d)}写 ${T}。`, [oe]);
        const be = O(E, m, d, "乘积", `用刚写的商乘除数 ${a}，把积对齐写在下面。`);
        I(`${T} × ${a} = ${m}，把 ${m} 写在 ${r} 下方。`, be);
        G(E + 1, d, Math.max(g(r), g(m)));
        const ne =
          !d || A
            ? O(
                E + 1,
                A,
                d,
                d ? "相减的差" : "余数",
                `用 ${r} 减去刚写的积。差要小于除数 ${a}。`,
                d ? "part" : "",
              )
            : [];
        if (d) {
          let we = R(o, d - 1),
            Se = 10 * A + we,
            Xe = C(E + 1, d - 1, we, "落下的数字", "把被除数的" + q(d - 1) + "数字照着落下来。", "part");
          I(`${r} − ${m} = ${A}。再落下 ${we}，接下来用 ${Se} 除以 ${a}。`, [...ne, Xe]);
          r = Se;
        } else
          I(`${r} − ${m} = ${f}。${f ? "余数 " + f + " 比除数 " + a + " 小。" : "正好除尽，余数写 0。"}`, ne);
      }
    }
    return {
      items: M,
      notes: b,
      path: w,
      steps: k,
      lines: L,
      cols: l,
      rows: p,
      labels: t !== 3,
      q: e,
    };
  }
  const getById = (e) => document.getElementById(e),
    ee = getById("mask"),
    Y = getById("dialog"),
    j = getById("work"),
    x = (e) => `<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#${e}"/></svg>`,
    $ = (e, t, o = "", a = "") => `<button type="button" data-action="${e}" class="${o}" ${a}>${t}</button>`,
    tt = (e) =>
      `<svg viewBox="0 0 24 24" aria-hidden="true">${['<path d="M3 12h18M12 3v18"/>', '<path d="M3 12h18"/>', '<path d="m5 5 14 14M5 19 19 5"/>', '<path d="M3 12h18M12 4v.4m0 15v.4"/>'][e]}</svg>`,
    ze = "kids.column.v1";
  let u = {
      op: 0,
      sound: true,
      levels: [1, 1, 1, 1],
      rules: [0, 0, 0, 0],
      runs: {},
      wrongs: [],
    },
    S = null,
    s,
    y,
    Ee,
    Le = "",
    re,
    se = 0,
    pe = 0,
    D = 0,
    ge = 0;
  try {
    const e = JSON.parse(localStorage.getItem(ze));
    e && e.runs && e.wrongs && e.levels && e.rules && (u = e);
  } catch {}
  function ot() {
    try {
      localStorage.setItem(ze, JSON.stringify(u));
    } catch {}
  }
  function Te(e) {
    clearTimeout(Ee);
    getById("toast").textContent = e;
    Ee = setTimeout(() => (getById("toast").textContent = ""), 1800);
  }
  function ae(e) {
    return "./" + e;
  }
  const st = {
    0: "audio/words/abd52b690242.mp3",
    1: "audio/words/290432f30d4b.mp3",
    2: "audio/words/2184ebed3ad1.mp3",
    3: "audio/words/92463573a7f4.mp3",
    4: "audio/words/ae5327381931.mp3",
    5: "audio/words/5993bfa2aaca.mp3",
    6: "audio/words/9add2310f186.mp3",
    7: "audio/words/f5ca0e71ad7d.mp3",
    8: "audio/words/a18f7b66dd59.mp3",
    9: "audio/words/da77e29d9a5a.mp3",
    10: "audio/words/172bb33730a4.mp3",
    11: "audio/words/5f21f94748f9.mp3",
    12: "audio/words/c757c1ee0313.mp3",
    13: "audio/words/495d7ee0a999.mp3",
    14: "audio/words/da5988dd10fe.mp3",
    15: "audio/words/69ca7480843d.mp3",
    16: "audio/words/2eb5f96d7d58.mp3",
    17: "audio/words/9d3c525af7bd.mp3",
    18: "audio/words/2b862f533a4b.mp3",
    19: "audio/words/4eb63d65e6fa.mp3",
    20: "audio/words/af0d25556275.mp3",
    21: "audio/words/bd8fc3b148df.mp3",
    22: "audio/words/44c248abed0c.mp3",
    23: "audio/words/6bf01fc79b0e.mp3",
    24: "audio/words/cda3c6aba78e.mp3",
    25: "audio/words/9f352eb645b7.mp3",
    26: "audio/words/99db6636bdc3.mp3",
    27: "audio/words/83d9a867664a.mp3",
    28: "audio/words/d71b105dec24.mp3",
    29: "audio/words/7cee92a67031.mp3",
    30: "audio/words/0b1f7e83cf71.mp3",
    31: "audio/words/c3e727edd384.mp3",
    32: "audio/words/7c6b46bf0874.mp3",
    33: "audio/words/9dd7bf7f4e62.mp3",
    34: "audio/words/9ebd374b6bcf.mp3",
    35: "audio/words/642bb2e1977c.mp3",
    36: "audio/words/5061bb083404.mp3",
    37: "audio/words/cab188e94647.mp3",
    38: "audio/words/d55f5a5995fa.mp3",
    39: "audio/words/f17a99bd63a6.mp3",
    40: "audio/words/4f22be2ba81c.mp3",
    41: "audio/words/92c80f45a232.mp3",
    42: "audio/words/d783956919f7.mp3",
    43: "audio/words/2de480fe4acb.mp3",
    44: "audio/words/11e6547ea066.mp3",
    45: "audio/words/47cd853bade3.mp3",
    46: "audio/words/bc5948011a67.mp3",
    47: "audio/words/d00c0504a0b0.mp3",
    48: "audio/words/fd0d92fb8a26.mp3",
    49: "audio/words/242d9c0cb10b.mp3",
    50: "audio/words/81ece5abe437.mp3",
    51: "audio/words/dfdfa4d0f606.mp3",
    52: "audio/words/7259f8359917.mp3",
    53: "audio/words/e1beafd26d87.mp3",
    54: "audio/words/618816d7aeb8.mp3",
    55: "audio/words/0d1991ce66dd.mp3",
    56: "audio/words/a9f752dbcca9.mp3",
    57: "audio/words/86aa5a018e4d.mp3",
    58: "audio/words/b5e0e106f53a.mp3",
    59: "audio/words/780bfafe0793.mp3",
    60: "audio/words/752f3e991a10.mp3",
    61: "audio/words/c94e582f437d.mp3",
    62: "audio/words/4981de01d08e.mp3",
    63: "audio/words/d8f19f39b14e.mp3",
    64: "audio/words/2f5de28d1ff1.mp3",
    65: "audio/words/a4581335ffde.mp3",
    66: "audio/words/f9276ed9d424.mp3",
    67: "audio/words/7a186df24189.mp3",
    68: "audio/words/fb8a2bc4e18e.mp3",
    69: "audio/words/5c521811919b.mp3",
    70: "audio/words/d73b231b3c82.mp3",
    71: "audio/words/667bb7758b5d.mp3",
    72: "audio/words/89fbc3557008.mp3",
    73: "audio/words/a6a31c248e71.mp3",
    74: "audio/words/92edac237cd2.mp3",
    75: "audio/words/a8579f777e00.mp3",
    76: "audio/words/b8614e32f7df.mp3",
    77: "audio/words/99e9951f199b.mp3",
    78: "audio/words/8d3185488f6a.mp3",
    79: "audio/words/7c42e561ff8c.mp3",
    80: "audio/words/19846938adae.mp3",
    81: "audio/words/291974b0bb0a.mp3",
    82: "audio/words/61d3b9153438.mp3",
    83: "audio/words/0659a94b50c5.mp3",
    84: "audio/words/c60e5f489d47.mp3",
    85: "audio/words/3770bf1bcbd3.mp3",
    86: "audio/words/4ffc9e15756c.mp3",
    87: "audio/words/891b2e5e1dac.mp3",
    88: "audio/words/acce6b826c79.mp3",
    89: "audio/words/df6163c49824.mp3",
    90: "audio/words/7f2c9d217f74.mp3",
    91: "audio/words/13e6d0f4f734.mp3",
    92: "audio/words/be0a7166c750.mp3",
    93: "audio/words/e9e821d39074.mp3",
    94: "audio/words/23366552b19c.mp3",
    95: "audio/words/a57509d8c6e4.mp3",
    96: "audio/words/253fb02d1bf7.mp3",
    97: "audio/words/ba13dd5bce51.mp3",
    98: "audio/words/a9dbd0d822a5.mp3",
    99: "audio/words/8dca673de030.mp3",
    100: "audio/words/f908f1e427da.mp3",
    1e3: "audio/words/ad3ee617377a.mp3",
    200: "audio/words/001540f4c5f4.mp3",
    2e3: "audio/words/12bf23ab8d61.mp3",
    300: "audio/words/855969460b69.mp3",
    3e3: "audio/words/2d6dfabf2e47.mp3",
    400: "audio/words/a882968dc655.mp3",
    4e3: "audio/words/ba44a950be19.mp3",
    500: "audio/words/75eb155dc036.mp3",
    5e3: "audio/words/eb647252e44a.mp3",
    600: "audio/words/971a4447f73a.mp3",
    6e3: "audio/words/bbe35bc129ab.mp3",
    700: "audio/words/02cbd73a93b8.mp3",
    7e3: "audio/words/2e2c585e61cf.mp3",
    800: "audio/words/7ac6d12c6609.mp3",
    8e3: "audio/words/b1ef4cf7458e.mp3",
    900: "audio/words/67f1d4cbf630.mp3",
    9e3: "audio/words/ee2c572cd793.mp3",
    t0: "audio/words/47cc26b93ba0.mp3",
    t1: "audio/words/997be50be8f3.mp3",
    t2: "audio/words/1292da8b9a07.mp3",
    t3: "audio/words/86de881fc66c.mp3",
    t4: "audio/words/7e84951dde3c.mp3",
    t5: "audio/words/80a0b1496fa8.mp3",
    t6: "audio/words/a2a68c99544d.mp3",
    t7: "audio/words/a80609c2845a.mp3",
    t8: "audio/words/86b6a72681e2.mp3",
    t9: "audio/words/8cac7930d1dd.mp3",
    add: "audio/words/27876aae3c25.mp3",
    sub: "audio/words/19af7811a665.mp3",
    mul: "audio/words/cd9e30b76160.mp3",
    div: "audio/words/c91ce7adcbce.mp3",
    ask: "audio/words/2c65056c682e.mp3",
  };
  let V,
    K,
    U = 0,
    me = false,
    ve = [],
    B;
  const ce = new Map();
  function P(e) {
    B && B.pause();
    !(!u.sound || me) &&
      ((B = new Audio(ae("audio/fx/" + e + ".mp3"))),
      (B.volume = e === "tap" ? 0.31 : 0.5),
      B.play().catch(() => {}));
  }
  function Ae(e) {
    me = e;
    const t = getById("hear");
    t &&
      ((t.innerHTML = x(e ? "pause" : "speaker") + (e ? "停止" : "听题")),
      t.classList.toggle("playing", e),
      t.setAttribute("aria-pressed", String(e)));
  }
  function J() {
    U++;
    K && ((K.onended = K.onerror = null), K.pause(), (K = null));
    for (let e of ve) {
      e.onended = null;
      try {
        e.stop();
      } catch {}
    }
    ve = [];
    Ae(false);
  }
  function He(e, t) {
    if (U !== e) return;
    K = new Audio();
    function o() {
      U === e && (J(), Te("没能播放，请再点一次听题"));
    }
    function a() {
      if (U === e) {
        if (!t.length) {
          J();
          return;
        }
        K.src = ae(t.shift());
        K.play().catch(o);
      }
    }
    K.onended = a;
    K.onerror = o;
    a();
  }
  async function at() {
    const e = me;
    if ((J(), e)) return;
    B && B.pause();
    const t = U,
      o = he(s.q).map((i) => st[i]);
    Ae(true);
    const a = window.AudioContext || window.webkitAudioContext;
    if (!a || (location.protocol === "file:" && !ae(o[0]).startsWith("data:"))) return He(t, o);
    try {
      V = V || new a();
      await V.resume();
      const i = await Promise.all(
        o.map(
          async (p) => (
            ce.has(p) ||
              ce.set(
                p,
                (async () => {
                  const M = await fetch(ae(p));
                  if (!M.ok) throw Error();
                  return await V.decodeAudioData(await M.arrayBuffer());
                })(),
              ),
            ce.get(p)
          ),
        ),
      );
      if (t !== U) return;
      let l = V.currentTime + 0.03;
      i.forEach((p, M) => {
        const b = V.createBufferSource();
        b.buffer = p;
        b.connect(V.destination);
        ve.push(b);
        M === i.length - 1 &&
          (b.onended = () => {
            U === t && J();
          });
        const w = p.getChannelData(0);
        let k = 0,
          L = w.length - 1;
        for (; k < L && Math.abs(w[k]) < 0.003;) k++;
        for (; L > k && Math.abs(w[L]) < 0.003;) L--;
        const H = Math.max(0, k / p.sampleRate - 0.035),
          n = Math.min(p.duration, L / p.sampleRate + 0.05);
        b.start(l, H, n - H);
        l +=
          n -
          H +
          (["add", "sub", "mul", "div", "ask"].includes(he(s.q)[M + 1]) || je.includes(he(s.q)[M])
            ? 0.088
            : 0);
      });
    } catch {
      ce.clear();
      t === U && He(t, o);
    }
  }
  function ie(e) {
    return {
      q: e,
      at: 0,
      done: false,
      values: {},
      notes: {},
      errors: [],
      failed: false,
      assist: false,
      history: [],
    };
  }
  function rt() {
    return [u.op, u.levels[u.op], u.rules[u.op]].join(":");
  }
  function Re(e = []) {
    return Be(u.op, u.levels[u.op], u.rules[u.op], e);
  }
  function _() {
    let e = rt();
    if (!u.runs[e]) {
      let t =
        e === "0:1:0"
          ? {
              op: 0,
              a: 47,
              b: 36,
            }
          : e === "1:1:0"
            ? {
                op: 1,
                a: 72,
                b: 38,
              }
            : e === "2:1:0"
              ? {
                  op: 2,
                  a: 24,
                  b: 3,
                }
              : e === "3:1:0"
                ? {
                    op: 3,
                    a: 84,
                    b: 4,
                  }
                : Re();
      u.runs[e] = {
        round: [],
        current: ie(t),
        used: [Z(t)],
      };
    }
    return u.runs[e];
  }
  const ye = () => _().round.filter((e) => e.star).length;
  function Ke() {
    u.wrongs.some((e) => Z(s.q) === Z(e)) || u.wrongs.unshift(s.q);
  }
  function Q() {
    J();
    s = (S == null ? undefined : S.current) || _().current;
    y = et(s.q);
    j.scrollTop = 0;
    getById("app").classList.toggle("many", y.rows >= 5);
    de();
  }
  function Pe(e) {
    if (s.done || !ee.hidden) return;
    let t = y.path,
      o = t[s.at];
    s.values[o.id] = String(e);
    s.history.push(o.id);
    s.history.length > 75 && s.history.shift();
    s.errors = s.errors.filter((i) => i !== o.id);
    let a = s.at;
    for (let i = 1; i <= t.length; i++) {
      let l = (a + i) % t.length,
        p = t[l].id;
      if (!(p in s.values) || s.errors.includes(p)) {
        s.at = l;
        break;
      }
    }
    F();
    P("tap");
  }
  function We() {
    if (s.done) return;
    const e = y.path,
      t = e[s.at].id;
    let o = t;
    (!(t in s.values) && ((o = [...s.history].reverse().find((a) => a in s.values)), !o)) ||
      ((s.at = e.findIndex((a) => a.id === o)),
      delete s.values[o],
      (s.history = s.history.filter((a) => a !== o)),
      (s.errors = s.errors.filter((a) => a !== o)),
      F(),
      P("tap"));
  }
  function it() {
    s.done ||
      (Object.assign(s, {
        values: {},
        at: 0,
        history: [],
        notes: {},
        errors: [],
      }),
      F(),
      P("tap"));
  }
  function dt(e) {
    if (s.done) return;
    const t = "n" + e;
    s.notes[t] = !s.notes[t];
    s.errors = s.errors.filter((o) => o !== t);
    F();
    P("tap");
  }
  function nt() {
    if (s.done) return ct();
    const e = y.path,
      t = e.findIndex((o) => !(o.id in s.values));
    if (t !== -1) {
      s.at = t;
      F();
      Te("还有空格，先填蓝框里的数字吧");
      return;
    }
    s.errors = e.filter((o) => s.values[o.id] !== o.val).map((o) => o.id);
    for (const o of y.notes) s.notes[o.id] && !o.needed && s.errors.push(o.id);
    if (s.errors.length) {
      const o = e.findIndex((a) => s.errors.includes(a.id));
      o >= 0 && (s.at = o);
      s.failed = true;
      Ke();
      de();
      P("retry");
      return;
    }
    s.done = true;
    !s.assist && !s.failed && (u.wrongs = u.wrongs.filter((o) => Z(o) !== Z(s.q)));
    S ||
      _().round.push({
        q: s.q,
        star: !s.failed && !s.assist,
      });
    de();
    ut();
    P(!S && _().round.length >= 10 ? "crown" : "star");
  }
  function ke() {
    const e = _(),
      t = Re(e.used);
    e.used.push(Z(t));
    e.used.length > 22 && e.used.shift();
    e.current = ie(t);
    Q();
  }
  function ct() {
    if (S) {
      let e = S.type;
      S = null;
      Q();
      e === "book" && u.wrongs.length && Fe();
      return;
    }
    if (_().round.length === 10) return wt();
    ke();
    P("sail");
  }
  function Ne(e) {
    u.op = e;
    S = null;
    Q();
    P("tap");
  }
  function ut() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const e = ["#ffba36", "#f56a52", "#24c78f", "#3d8bff", "#9268ef"];
    for (let t = 0; t < 30; t++) {
      const o = document.createElement("i");
      o.style.color = e[t % 5];
      o.style.setProperty("--x", Math.round((Math.random() - 0.5) * 480) + "px");
      o.style.setProperty("--y", Math.round(-80 - Math.random() * 126) + "px");
      getById("celebrate").append(o);
      setTimeout(() => o.remove(), 1100);
    }
  }
  function xe(e) {
    const t = e == null ? undefined : e.firstElementChild;
    if (!(t != null && t.classList.contains("math"))) return;
    const o = t.classList.contains("division") ? 1.07 : 0.98,
      a = y.labels ? 0.55 : 0,
      i = (e.clientWidth - 8) / (y.cols + 0.36),
      l = (e.clientHeight - 6) / (y.rows * o + a),
      p = e === j ? (y.rows > 4 ? 37 : 34) : 24,
      M = Math.min(104, i, Math.max(p, l));
    if ((t.style.setProperty("--cell", Math.max(16, M).toFixed(2) + "px"), e === j)) {
      const b = t.querySelector(".focus") || t.querySelector(".ok");
      if (b) {
        let w = b.getBoundingClientRect(),
          k = e.getBoundingClientRect(),
          L = Math.min(35, k.height * 0.19);
        w.bottom > k.bottom - 1
          ? (e.scrollTop += w.bottom - k.bottom + L)
          : w.top < k.top + 1 && (e.scrollTop -= k.top + L - w.top);
      }
      Ue();
    }
  }
  function Ue() {
    j.parentNode.classList.toggle("above", j.scrollTop > 2);
    j.parentNode.classList.toggle("below", j.scrollTop + j.clientHeight < j.scrollHeight - 2);
  }
  j.addEventListener("scroll", Ue, {
    passive: true,
  });
  function Qe(e, t = -1) {
    const { cols: o, rows: a, lines: i, path: l, notes: p, items: M, labels: b } = y,
      w = t >= 0;
    let k = w ? y.steps[t].ids : [];
    const L = (n, N, C = 1) => `grid-column:${o - N - C + 1} / span ${C};grid-row:${n + 1 + (b ? 1 : 0)}`;
    let H = `<div class="math ${b ? "labels" : "division"} ${g(le(s.q)) >= o ? "wide" : ""}" style="--cols:${o}">`;
    if (b)
      for (let n = 0; n < o; n++)
        (n < o - 1 || g(le(s.q)) === o) && (H += `<span class="column" style="${L(-1, n)}">${q(n)}</span>`);
    for (const n of M) {
      let N = L(n.r, n.x);
      if (!n.id) {
        H += `<span class="num ${n.style}" style="${N}">${n.v}</span>`;
        continue;
      }
      const C = l.indexOf(n);
      if (w) {
        H += `<span class="square ${k.includes(n.id) ? "glow" : ""}" style="${N}">${n.val}</span>`;
        continue;
      }
      const O = s.values[n.id] ?? "",
        G = s.errors.includes(n.id);
      let I =
        "square " +
        n.style +
        (O ? " written" : "") +
        (s.done ? " ok" : C === s.at ? " focus" : "") +
        (G ? " miss" : "");
      H += $(
        "cell-" + C,
        O,
        I,
        `style="${N}" ${s.done ? "disabled" : ""} aria-label="${n.name}，${O || "待填"}${G ? "，需要修改" : ""}"`,
      );
    }
    for (let n of i) H += `<span class="stroke ${n.kind}" style="${L(n.r, n.x, n.n)}"></span>`;
    for (let n of p) {
      let N = s.q.op === 0 ? "1" : "•",
        C = q(n.x) + (s.q.op === 0 ? "进位" : "退位") + "标记";
      const O = w || s.done ? n.needed : !!s.notes[n.id];
      (w && !n.needed) ||
        (w
          ? (H += `<span class="note on" style="${L(0, n.x)};display:grid;place-items:center">${N}</span>`)
          : (H += $(
              "note-" + n.x,
              O ? N : "",
              "note" + (O ? " on" : "") + (s.errors.includes(n.id) ? " miss" : ""),
              `style="${L(0, n.x)}" title="${C}" aria-label="${C}" aria-pressed="${O}" ${s.done ? "disabled" : ""}`,
            )));
    }
    e.innerHTML = H + "</div>";
    xe(e);
  }
  function lt() {
    const e = y.path[s.at];
    let t = "";
    s.done
      ? (t = `${s.failed ? "改对了！" : s.assist ? "练习完成！" : "答对啦！"} ${De(s.q)}`)
      : s.errors.length
        ? (t = s.errors.every((o) => o.startsWith("n"))
            ? "多标了小圆圈，再点一下就能取消"
            : "检查一下红色格子，再试一次")
        : y.path.every((o) => o.id in s.values)
          ? (t = "填好了，点“检查答案”吧！")
          : s.q.op < 2
            ? (t = `请填${e.name}${y.notes.length ? "，点小圆圈标" + (s.q.op === 0 ? "进位" : "退位") : ""}`)
            : (t = "请填" + e.name);
    getById("status").innerHTML = (s.done ? x("check") : x("pencil")) + t + x("help");
    getById("status").className = s.errors.length ? "bad" : "";
  }
  function F() {
    Qe(j);
    lt();
    ot();
  }
  function de() {
    const e = s.q.op,
      t = ["#3091f8", "#25bd8d", "#ff982c", "#9673e7"];
    getById("tabs").innerHTML = Me.map((a, i) =>
      $(
        "op-" + i,
        `<i style="--tone:${t[i]}">${tt(i)}</i>${a}`,
        e === i ? "active" : "",
        'aria-pressed="' + (e === i) + '"',
      ),
    ).join("");
    getById("level").innerHTML = x("chart") + (S ? "选难度" : Oe[e][u.levels[e]]) + x("down");
    getById("sound").innerHTML = x(u.sound ? "speaker" : "mute");
    getById("sound").setAttribute("aria-pressed", String(u.sound));
    getById("count").textContent = u.wrongs.length;
    getById("count").hidden = !u.wrongs.length;
    let o = _().round;
    getById("progress").innerHTML = S
      ? `<strong>${S.type === "book" ? "错题重练" : "自定义练习"}</strong>${$("leave", "返回练习" + x("arrow"))}`
      : `<div class="meter">第 <b>${o.length + (s.done ? 0 : 1)}</b> / 10 题</div><div class="dashes" aria-hidden="true">${Array.from(
          {
            length: 10,
          },
          (a, i) => `<i class="${o[i] ? (o[i].star ? "done" : "fixed") : o.length === i ? "now" : ""}"></i>`,
        ).join("")}</div><div class="stars" aria-label="获得 ${ye()} 颗星">${x("mark")}${ye()}</div>`;
    getById("tools").innerHTML =
      $("hear", x("speaker") + "听题", "", 'id="hear"') +
      $("hint", x("bulb") + (s.done ? "看步骤" : "提示")) +
      (S
        ? $("custom", x("pencil") + "出题")
        : s.done
          ? $("again", x("change") + "再练一次")
          : $("skip", x("change") + "换一题"));
    Ae(me);
    getById("submit").innerHTML = s.done
      ? (S
          ? S.type === "book" && u.wrongs.length
            ? "继续复习"
            : "返回练习"
          : o.length === 10
            ? "查看成绩"
            : "下一题") + x("arrow")
      : x("check") + "检查答案";
    getById("submit").classList.toggle("next", s.done);
    document.querySelectorAll(".key").forEach((a) => (a.disabled = s.done));
    F();
  }
  function pt() {
    getById("keys").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "erase"]
      .map((e) =>
        typeof e == "number"
          ? $("digit-" + e, e, "key")
          : $(e, e === "clear" ? "清空" : x("back"), "key " + e, e === "erase" ? 'aria-label="退格"' : ""),
      )
      .join("");
  }
  function X() {
    ee.hidden = true;
    Le = "";
    Y.innerHTML = "";
    getById("app").removeAttribute("inert");
    document.body.style.overflow = "";
    re != null &&
      re.isConnected &&
      re.focus({
        preventScroll: true,
      });
  }
  function te(e, t, o) {
    J();
    ee.hidden && (re = document.activeElement);
    ee.hidden = false;
    Le = e;
    document.body.style.overflow = "hidden";
    getById("app").setAttribute("inert", "");
    Y.innerHTML = `<h2 id="dialogName">${t}${$("close", x("cross"), "close", 'aria-label="关闭"')}</h2>${o}`;
    Y.scrollTop = 0;
    Y.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function $e(e = false) {
    const t = s.q.op;
    e && ((se = u.levels[t]), (pe = u.rules[t]));
    const o = (i, l, p) =>
        i
          .map((M, b) => $(p + "-" + b, M, b === l ? "chosen" : "", 'aria-pressed="' + (b === l) + '"'))
          .join(""),
      a =
        qe[t].length && !(t === 3 && !se)
          ? `<h3>${t === 3 ? "余数" : t === 1 ? "退位" : "进位"}</h3><div class="choices rule">${o(qe[t], pe, "rule")}</div>`
          : "";
    te(
      "level",
      Me[t] + "练习",
      `<div class="choices">${o(Oe[t], se, "choose")}</div>${a}<p><small>每组 10 题。不同难度分别记录进度，随时可以切换。</small></p><div class="row">${$("start", "开始练习", "primary")}</div>`,
    );
  }
  function ft(e) {
    e && (D = s.q.op);
    te(
      "custom",
      "自定义出题",
      `<div class="pickOps">${Me.map((t, o) => $("ctype-" + o, t, D === o ? "chosen" : "")).join("")}</div><div class="partrow"><input type="text" inputmode="numeric" placeholder="${[47, 72, 24, 84][D]}" aria-label="第一个数" maxlength="5" id="a"><span id="sign">${fe[D]}</span><input type="text" inputmode="numeric" placeholder="${[36, 38, 3, 4][D]}" aria-label="第二个数" maxlength="5" id="b"></div><small id="bounds"></small><p role="alert" id="cerror"></p><div class="row">${$("random", "随机填入", "secondary")}${$("make", "练习这道题", "primary")}</div>`,
    );
    Je(D);
  }
  function Je(e) {
    D = e;
    Y.querySelectorAll(".pickOps button").forEach((t, o) => {
      t.classList.toggle("chosen", o === e);
      t.setAttribute("aria-pressed", String(o === e));
    });
    getById("sign").textContent = fe[e];
    getById("bounds").textContent = [
      "两个数都可填 0～9999 的整数。",
      "被减数和减数为 0～9999 的整数，结果不能是负数。",
      "第一个数可填 0～999，第二个数可填 0～99。",
      "被除数可填 0～9999，除数可填 1～99。",
    ][e];
    getById("a").placeholder = [47, 72, 24, 84][e];
    getById("b").placeholder = [36, 38, 3, 4][e];
    getById("cerror").textContent = "";
  }
  function _e() {
    let e = D,
      t = getById("a").value.trim(),
      o = getById("b").value.trim(),
      a = Number(t),
      i = Number(o);
    if (!/^\d+$/.test(t) || !/^\d+$/.test(o)) return (getById("cerror").textContent = "请输入两个非负整数。");
    if (e === 3 && !i) return (getById("cerror").textContent = "除数不能是 0。");
    if (a > (e === 2 ? 999 : 9999) || i > (e > 1 ? 99 : 9999))
      return (getById("cerror").textContent = "数字太大了，请按照上面的范围填写。");
    if (e === 1 && a < i) return (getById("cerror").textContent = "第一个数要大于或等于第二个数。");
    S = {
      type: "custom",
      current: ie({
        op: e,
        a,
        b: i,
      }),
    };
    X();
    Q();
  }
  function Fe() {
    const e = u.wrongs;
    te(
      "book",
      "错题本" + (e.length ? " · " + e.length : ""),
      e.length
        ? `<p><small>点题目重练，一次独立答对后就会移出。</small></p>${e.map((t, o) => $("review-" + o, Ie(t) + "<span>重练 →</span>", "wrongItem")).join("")}`
        : `<div class="tips"><img src="${ae("art/bdb1cf804649.webp")}" alt=""><p>这里暂时没有错题。答错或提前看了完整步骤的题会收在这里。</p></div><div class="row">${$("close", "继续练习", "primary")}</div>`,
    );
  }
  function mt() {
    te(
      "guide",
      "怎样练习",
      `<div class="guide"><p>点选空格后，用数字键填写。电脑上可以用方向键移动，用退格键擦除，按回车检查。</p><p>加、减法从个位算起。点点小圆圈标记进位 1 或退位点，再点一次取消。标记可以省略。</p><p>乘两位数时先乘个位，再从十位写第二行积，最后把两行相加。</p><p>除法先写一位商，再乘、减、落下下一位。除尽时，最后一行写 0。</p></div><p>每组 10 题。第一次独立答对得 1 颗星。看提示不扣星，提前看完整步骤会把题收进错题本。</p><div class="row">${$("close", "知道了", "primary")}</div>`,
    );
  }
  function bt() {
    if (s.done) return ue(0);
    const e = y.path[s.at];
    te(
      "hint",
      "小提示",
      `<div class="tips"><img src="${ae("art/bdb1cf804649.webp")}" alt=""><div><strong>${e.name}</strong><p>${e.hint}</p></div></div><p><small>看完整步骤会显示答案，这道题会收进错题本。</small></p><div class="row">${$("explain", "看完整步骤", "secondary")}${$("close", "我再试试", "primary")}</div>`,
    );
  }
  function ue(e) {
    ge = e;
    !s.done && !s.assist && ((s.assist = true), Ke(), de());
    const t = y.steps.length;
    te(
      "explain",
      "竖式讲解 · 第 " + (e + 1) + " / " + t + " 步",
      `<div class="explain" id="example"></div><p class="guide">${y.steps[e].text}</p>${e === t - 1 ? '<p class="formula">' + De(s.q) + "</p>" : ""}<div class="row">${$(e ? "prev" : "close", e ? "上一步" : "返回", "secondary")}${$(e === t - 1 ? "close" : "step", e === t - 1 ? "看懂了" : "下一步 " + x("arrow"), "primary")}</div>`,
    );
    Qe(getById("example"), e);
  }
  function wt() {
    let e = ye();
    te(
      "finish",
      "本组练习完成",
      `<div class="medals">${[1, 5, 9].map((t) => '<span class="' + (e >= t ? "" : "mute") + '">' + x("mark") + "</span>").join("")}</div><div class="center"><p class="formula">获得 ${e} / 10 颗星</p><p>${e === 10 ? "全部一次答对，太棒了！" : "已完成 10 道题，其中 " + e + " 道一次答对。"}</p></div><div class="row">${u.wrongs.length ? $("book", "错题本", "secondary") : ""}${$("more", "再练一组", "primary")}</div>`,
    );
  }
  function Ge(e) {
    const [t, o] = e.split("-"),
      a = Number(o);
    if (t === "hear") return at();
    switch ((["note", "cell", "digit", "erase", "clear"].includes(t) || J(), t)) {
      case "sound":
        u.sound = !u.sound;
        B && B.pause();
        de();
        P("tap");
        Te(u.sound ? "游戏音效已开" : "游戏音效已关，仍可听题");
        break;
      case "level":
        return $e(true);
      case "choose":
        se = a;
        return $e();
      case "rule":
        pe = a;
        return $e();
      case "start": {
        const i = s.q.op;
        u.levels[i] = se;
        u.rules[i] = i === 3 && !se ? 0 : pe;
        X();
        Ne(i);
        break;
      }
      case "op":
        return Ne(a);
      case "cell":
        s.at = a;
        F();
        break;
      case "digit":
        return Pe(a);
      case "note":
        return dt(a);
      case "erase":
        return We();
      case "clear":
        return it();
      case "guide":
        return mt();
      case "custom":
        return ft(true);
      case "ctype":
        return Je(a);
      case "random": {
        const i = Be(D, u.levels[D], u.rules[D]);
        getById("a").value = i.a;
        getById("b").value = i.b;
        getById("cerror").textContent = "";
        break;
      }
      case "make":
        return _e();
      case "book":
        return Fe();
      case "review":
        S = {
          type: "book",
          current: ie(u.wrongs[a]),
        };
        X();
        Q();
        break;
      case "leave":
        S = null;
        Q();
        break;
      case "hint":
        return bt();
      case "explain":
        return ue(0);
      case "prev":
        return ue(ge - 1);
      case "step":
        return ue(ge + 1);
      case "close":
        return X();
      case "skip":
        ke();
        P("sail");
        break;
      case "again":
        S = {
          type: "custom",
          current: ie(s.q),
        };
        Q();
        break;
      case "more":
        _().round = [];
        X();
        ke();
        break;
      case "check":
        return nt();
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === ee) return X();
    const t = e.target.closest("button[data-action]");
    t && !t.disabled && (ee.hidden || Y.contains(t)) && Ge(t.dataset.action);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.metaKey || e.ctrlKey || e.altKey)) {
      if (!ee.hidden) {
        if (e.key === "Escape") return X();
        if (
          (e.key === "Enter" &&
            Le === "custom" &&
            e.target.tagName === "INPUT" &&
            (e.preventDefault(), e.target.id === "a" ? getById("b").focus() : _e()),
          e.key === "Tab")
        ) {
          const t = [...Y.querySelectorAll("input,button")],
            o = t.indexOf(document.activeElement);
          e.preventDefault();
          t[(o + t.length + (e.shiftKey ? -1 : 1)) % t.length].focus();
        }
        return;
      }
      if (
        e.key === "Enter" &&
        !e.repeat &&
        (e.target.tagName !== "BUTTON" || e.target.classList.contains("key") || e.target.id === "submit")
      )
        return (e.preventDefault(), Ge("check"));
      if (!s.done) {
        if (/^\d$/.test(e.key)) {
          e.preventDefault();
          Pe(+e.key);
          const t = document.querySelector('[data-action="digit-' + e.key + '"]');
          t.classList.add("press");
          setTimeout(() => t.classList.remove("press"), 120);
          return;
        }
        if (
          ((e.key === "Backspace" || e.key === "Delete") && (e.preventDefault(), We()),
          e.key.startsWith("Arrow"))
        ) {
          e.preventDefault();
          const t = y.path[s.at],
            o =
              {
                ArrowLeft: 1,
                ArrowRight: -1,
              }[e.key] || 0,
            a =
              {
                ArrowUp: -1,
                ArrowDown: 1,
              }[e.key] || 0;
          let i = y.path
            .filter((l) => (o ? l.r === t.r && (l.x - t.x) * o > 0 : (l.r - t.r) * a > 0))
            .sort(
              (l, p) =>
                (Math.abs(l.r - t.r) - Math.abs(p.r - t.r)) * 10 + Math.abs(l.x - t.x) - Math.abs(p.x - t.x),
            )[0];
          i && ((s.at = y.path.indexOf(i)), F());
        }
      }
    }
  });
  function Ve() {
    xe(j);
    xe(getById("example"));
  }
  window.addEventListener("resize", Ve);
  window.ResizeObserver && new ResizeObserver(Ve).observe(j);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (J(), B && B.pause());
  });
  pt();
  Q();
})();
