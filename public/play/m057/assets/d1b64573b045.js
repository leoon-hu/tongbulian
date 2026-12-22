(() => {
  const kt = [
      {
        g: 0,
        left: [
          {
            f: 0,
            m: 150,
          },
        ],
        right: [
          {
            f: -1,
            m: 100,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 0,
        left: [
          {
            f: 1,
            m: 120,
          },
        ],
        right: [
          {
            f: -1,
            m: 100,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 0,
        left: [
          {
            f: 2,
            m: 180,
          },
        ],
        right: [
          {
            f: -1,
            m: 100,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 0,
        left: [
          {
            f: 3,
            m: 35,
          },
        ],
        right: [
          {
            f: -1,
            m: 20,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 0,
        left: [
          {
            f: 4,
            m: 250,
          },
        ],
        right: [
          {
            f: -1,
            m: 50,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 0,
        left: [
          {
            f: 5,
            m: 165,
          },
        ],
        right: [
          {
            f: -1,
            m: 50,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 0,
        left: [
          {
            f: 0,
            m: 175,
          },
        ],
        right: [
          {
            f: -1,
            m: 100,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 0,
        left: [
          {
            f: 2,
            m: 235,
          },
        ],
        right: [
          {
            f: -1,
            m: 20,
          },
        ],
        text: "右盘再放多少克，天平才能平衡？",
        limit: 0,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 1,
            m: 100,
          },
        ],
        right: [],
        text: "正好用2个砝码，让两边一样重。",
        limit: 2,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 0,
            m: 120,
          },
        ],
        right: [],
        text: "正好用3个砝码，让两边一样重。",
        limit: 3,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 3,
            m: 40,
          },
        ],
        right: [],
        text: "正好用3个砝码，让两边一样重。",
        limit: 3,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 2,
            m: 200,
          },
        ],
        right: [],
        text: "正好用4个砝码，让两边一样重。",
        limit: 4,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 4,
            m: 185,
          },
        ],
        right: [],
        text: "正好用5个砝码，让两边一样重。",
        limit: 5,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 1,
            m: 130,
          },
        ],
        right: [],
        text: "正好用4个砝码，让两边一样重。",
        limit: 4,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 5,
            m: 260,
          },
        ],
        right: [],
        text: "正好用4个砝码，让两边一样重。",
        limit: 4,
        stock: [],
      },
      {
        g: 1,
        left: [
          {
            f: 2,
            m: 225,
          },
        ],
        right: [],
        text: "正好用5个砝码，让两边一样重。",
        limit: 5,
        stock: [],
      },
      {
        g: 2,
        left: [
          {
            f: 0,
            m: 120,
          },
        ],
        right: [
          {
            f: 1,
            m: 90,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [20, 50],
      },
      {
        g: 2,
        left: [
          {
            f: 3,
            m: 25,
          },
        ],
        right: [
          {
            f: 5,
            m: 70,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [5, 50],
      },
      {
        g: 2,
        left: [
          {
            f: 2,
            m: 155,
          },
        ],
        right: [
          {
            f: 0,
            m: 120,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [5, 20, 50],
      },
      {
        g: 2,
        left: [
          {
            f: 1,
            m: 125,
          },
        ],
        right: [
          {
            f: 2,
            m: 185,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [10, 20, 50],
      },
      {
        g: 2,
        left: [
          {
            f: 4,
            m: 230,
          },
        ],
        right: [
          {
            f: 0,
            m: 160,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [10, 20, 100],
      },
      {
        g: 2,
        left: [
          {
            f: 5,
            m: 115,
          },
        ],
        right: [
          {
            f: 2,
            m: 180,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [5, 20, 50, 100],
      },
      {
        g: 2,
        left: [
          {
            f: 0,
            m: 175,
          },
        ],
        right: [
          {
            f: 1,
            m: 115,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [10, 20, 50, 100],
      },
      {
        g: 2,
        left: [
          {
            f: 1,
            m: 110,
          },
        ],
        right: [
          {
            f: 4,
            m: 245,
          },
        ],
        text: "把砝码全分到两边，让天平平衡。",
        limit: 0,
        stock: [5, 10, 20, 50, 200],
      },
      {
        g: 3,
        left: [
          {
            f: 5,
            m: 100,
          },
        ],
        right: [],
        text: "先让天平平衡，1个礼盒重多少克？",
        limit: 0,
        stock: [],
      },
      {
        g: 3,
        left: [
          {
            f: 2,
            m: 160,
          },
        ],
        right: [],
        text: "先让天平平衡，1个梨重多少克？",
        limit: 0,
        stock: [],
      },
      {
        g: 3,
        left: [
          {
            f: 1,
            m: 65,
          },
          {
            f: 1,
            m: 65,
          },
        ],
        right: [],
        text: "先让天平平衡，1个橙子重多少克？",
        limit: 0,
        stock: [],
      },
      {
        g: 3,
        left: [
          {
            f: 0,
            m: 90,
          },
          {
            f: 0,
            m: 90,
          },
          {
            f: -1,
            m: 20,
          },
        ],
        right: [],
        text: "先让天平平衡，1个苹果重多少克？",
        limit: 0,
        stock: [],
      },
      {
        g: 3,
        left: [
          {
            f: 3,
            m: 25,
          },
          {
            f: 3,
            m: 25,
          },
          {
            f: 3,
            m: 25,
          },
        ],
        right: [],
        text: "先让天平平衡，1个草莓重多少克？",
        limit: 0,
        stock: [],
      },
      {
        g: 3,
        left: [
          {
            f: 5,
            m: 70,
          },
          {
            f: 5,
            m: 70,
          },
          {
            f: -1,
            m: 10,
          },
        ],
        right: [],
        text: "先让天平平衡，1个礼盒重多少克？",
        limit: 0,
        stock: [],
      },
      {
        g: 3,
        left: [
          {
            f: 1,
            m: 90,
          },
          {
            f: 1,
            m: 90,
          },
          {
            f: 1,
            m: 90,
          },
          {
            f: -1,
            m: 50,
          },
        ],
        right: [],
        text: "先让天平平衡，1个橙子重多少克？",
        limit: 0,
        stock: [],
      },
      {
        g: 3,
        left: [
          {
            f: 0,
            m: 115,
          },
          {
            f: 0,
            m: 115,
          },
          {
            f: 0,
            m: 115,
          },
          {
            f: -1,
            m: 20,
          },
        ],
        right: [],
        text: "先让天平平衡，1个苹果重多少克？",
        limit: 0,
        stock: [],
      },
    ],
    St = ["补足重量", "限定个数", "两边分配", "神秘称重"],
    re = [150, 120, 180, 25, 200, 100],
    nt = (t) => ({
      f: -1,
      m: t,
    }),
    u = (t) => t.reduce((r, e) => r + e.m, 0),
    Nt = (t) => (t === 4 ? "串" : "个") + vt[t],
    dt = (t) => t.map((r) => r.m).join(" ＋ ") || "0";
  let h = 0,
    l = false,
    x = 1,
    G = false,
    b = [[], []],
    C = [],
    p = "play",
    yt = false,
    xt = false,
    q = [],
    I = [],
    Q = true;
  const zt = "market.balance.v1",
    m = () => (l ? null : kt[h]),
    v = () => l || m().g === 2;
  function A(t) {
    const r = m();
    return r ? (t === 0 ? r.left : r.right) : [];
  }
  const g = (t) => A(t).concat(b[t]),
    Z = () => !l && m().g === 3,
    wt = () => m().left[0];
  function ot() {
    return l && G
      ? re.map((t, r) => ({
          m: t,
          f: r,
        }))
      : (v() && !l ? m().stock : S).map(nt);
  }
  function lt(t) {
    return l || m().g !== 2 || !b.flat().some((r) => r.m === t.m);
  }
  function ne() {
    if (l) return false;
    const t = m();
    return (t.limit && b[1].length !== t.limit) || (t.g === 2 && b[0].length + b[1].length !== t.stock.length)
      ? false
      : u(g(0)) === u(g(1));
  }
  function Pt(t, r, e = 0) {
    if (r === 0) return t === 0 ? [] : null;
    if (t < r * S[e] || t > r * 200) return null;
    for (let n = e; n < S.length; n++) {
      const i = Pt(t - S[n], r - 1, n);
      if (i) return [S[n], ...i];
    }
    return null;
  }
  function ie() {
    const t = m(),
      r = u(g(0)),
      e = u(g(1));
    if (t.g === 2) {
      const i = t.stock.filter((a) => lt(nt(a)));
      for (let a = 0; a < 2 ** i.length; a++) {
        const k = [],
          y = [];
        if ((i.forEach((o, M) => (a & (1 << M) ? k : y).push(o)), r + u(k.map(nt)) === e + u(y.map(nt))))
          return [k, y];
      }
      return null;
    }
    const n = (t.limit || 6 - t.right.length) - b[1].length;
    for (let i = t.limit ? n : 1; i <= n; i++) {
      const a = Pt(r - e, i);
      if (a) return [[], a];
    }
    return null;
  }
  function Vt() {
    const t = u(g(0));
    if (Z()) {
      const e = A(0).filter((a) => a.f >= 0),
        n = u(A(0).filter((a) => a.f === -1)),
        i = `${n ? "（" + t + " － " + n + "）" : t}${e.length > 1 ? " ÷ " + e.length : ""}`;
      return e.length === 1 && !n ? `1${Nt(e[0].f)}重 ${t} 克` : `${i} ＝ ${e[0].m}（克）`;
    }
    const r = g(0);
    return m().g === 2 ? `${dt(r)} ＝ ${dt(g(1))} ＝ ${t}（克）` : `${dt(g(1))} ＝ ${t}（克）`;
  }
  const se = {
      grid: '<g fill="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></g>',
      read: '<path fill="currentColor" d="M2 9h5l5-5v16l-5-5H2Z"/><path d="M16 8.2q3.5 3.8 0 7.6M19 5q6 7 0 14"/>',
      off: '<path fill="currentColor" d="M2 9h5l5-5v16l-5-5H2Z"/><path d="m16 10 5 5m0-5-5 5"/>',
      stop: '<rect x="5" y="5" width="14" height="14" fill="currentColor" rx="2"/>',
      undo: '<path d="M3 10h11q7 0 7 6.5V20M9 4l-6 6 6 6"/>',
      reset: '<path d="M4 9A8.6 8.6 0 1 1 4 16M3 3v7h7"/>',
      next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      help: '<circle cx="12" cy="12" r="9.6"/><path d="M8.8 9a3.3 3.3 0 1 1 4.7 2.9q-1.5.8-1.5 2m0 3h.01"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      lamp: '<path fill="#ffda4a" stroke="#e88006" d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z"/><path d="M10 21h4" stroke="#985607"/><path d="M9 8q0-2 2-2.5" stroke="white"/>',
      star: '<path d="m12 2 3 6.4 7.1 1-5.3 4.9 1.5 7.1-6.3-3.7-6.3 3.7 1.5-7.1-5.3-4.9 7.1-1Z" stroke-width="1.6" stroke="#ec940b" fill="#ffcc35"/>',
      scale:
        '<path d="M5 5h14M12 3v17M7 21h10M5.5 5 2 14a3.8 3.8 0 0 0 7 0L5.5 5Zm13 0L15 14a3.8 3.8 0 0 0 7 0L18.5 5Z" stroke-width="1.9"/>',
      book: '<path d="M12 6C8 4 5 4 2 5v13q5-1.3 10 1.3 5-2.6 10-1.3V5Q17 3.5 12 6v13.3"/>',
      check: '<path d="m4 13 5 5 11-12" stroke-width="3"/>',
      flag: '<path d="M5 21V4q3-2 8 0t7 0v10q-3 2-7 0t-8 0M5 3v1"/>',
      box: '<path d="M3 9h18l-1 11H4L3 9ZM2 9l4-6h12l4 6M9 13h6"/>',
    },
    d = (t) =>
      `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${se[t]}</svg>`,
    f = (t, r, e = "", n = "", i = "") =>
      `<button class="${e}" data-c="${t}" ${n ? 'title="' + n + '" aria-label="' + n + '"' : ""} ${i}>${r}</button>`,
    Rt = (t) => {
      var r;
      return (
        ((r = document.getElementById("snd-" + t)) == null ? undefined : r.textContent) ||
        "./audio/" + t + ".mp3"
      );
    },
    Y = new Audio(),
    z = new Audio();
  function L(t) {
    !Q || !Y.paused || ((z.src = Rt(t)), (z.volume = 0.56), z.play().catch(() => {}));
  }
  function T() {
    Y.pause();
    s("#read").innerHTML = d("read");
    s("#read").classList.remove("playing");
    s("#read").setAttribute("aria-label", "听题");
  }
  Y.onended = T;
  function ae() {
    if (s("#read").classList.contains("playing")) return T();
    z.pause();
    Y.src = Rt("q" + (l ? 33 : h + 1));
    s("#read").classList.add("playing");
    s("#read").innerHTML = d("stop");
    s("#read").setAttribute("aria-label", "停止朗读");
    Y.play().catch((t) => {
      t.name !== "AbortError" && (T(), w("请检查读题音频后重试"));
    });
  }
  let ht;
  function w(t) {
    const r = s(".toast");
    clearTimeout(ht);
    r.textContent = t;
    r.hidden = false;
    ht = setTimeout(() => (r.hidden = true), 2200);
  }
  function ct() {
    try {
      localStorage.setItem(
        zt,
        JSON.stringify({
          active: h,
          completed: q,
          retry: I,
          sound: Q,
        }),
      );
    } catch {
      w("当前进度只能在本页保留。");
    }
  }
  function oe() {
    try {
      const t = JSON.parse(localStorage.getItem(zt)),
        r = (e) => Number.isInteger(e) && e >= 0 && e < kt.length;
      if (!t || !r(t.active)) return;
      [t.completed, t.retry].every((e) => Array.isArray(e) && e.every(r)) &&
        ((q = [...new Set(t.completed)]),
        (I = [...new Set(t.retry)]),
        (Q = t.sound !== false),
        (h = t.active));
    } catch {}
  }
  const s = (t, r = document) => r.querySelector(t),
    U = (t, r = document) => [...r.querySelectorAll(t)],
    S = [5, 10, 20, 50, 100, 200],
    vt = ["苹果", "橙子", "梨", "草莓", "葡萄", "礼盒"],
    le = [
      ["#acf8ff", "#42c9ef", "#087bb6", "#075587"],
      ["#a7fe9c", "#42d37d", "#129968", "#046d52"],
      ["#ffe095", "#ffae29", "#e37907", "#a84605"],
      ["#ffb1ab", "#ff7362", "#ee4339", "#ac2722"],
      ["#bfd1ff", "#629aff", "#3461e5", "#173aa7"],
      ["#ebc8ff", "#b581fc", "#8650e1", "#552ab3"],
    ],
    $ = (t, r, e = false) =>
      `<linearGradient id="${t}" x2="${e ? 1 : 0}" y2="${e ? 0 : 1}">${r.map((n, i) => `<stop offset="${i / (r.length - 1)}" stop-color="${n}"/>`).join("")}</linearGradient>`,
    P = (t, r = "") => `<use href="#${t}" ${r}/>`;
  function ce(t, r) {
    const [e, n, i, a] = le[r];
    return (
      $("w" + t, [i, n, e, n, n, i, a], true) +
      $("stem" + t, [a, n, e, n, i], true) +
      $("top" + t, [e, n]) +
      `<g id="mass${t}" stroke-linejoin="round">
 <ellipse cx="60" cy="94" rx="50" ry="5" fill="#4b2214" opacity=".17"/>
 <path d="M16 47Q19 35 60 35T104 47L113 86Q115 97 60 98T7 86Z" stroke="${a}" stroke-width="2" fill="${a}"/>
 <path d="M18 44Q20 34 60 34T102 44L112 83C116 101 4 101 8 83Z" stroke="${a}" stroke-width="2.4" fill="url(#w${t})"/>
 <ellipse cx="60" cy="43" rx="42" ry="10" fill="url(#top${t})" stroke="${i}" stroke-width="1.5"/>
 <path fill="url(#stem${t})" stroke="${a}" stroke-width="2" d="M47 16H73L74 39Q60 46 46 39Z"/>
 <path fill="url(#stem${t})" stroke="${a}" stroke-width="2" d="M36 11Q36 5 60 5T84 11V21Q84 28 60 28T36 21Z"/>
 <ellipse fill="url(#top${t})" stroke="${n}" stroke-width="1.5" cx="60" cy="11" rx="23.4" ry="6.2"/>
 <path d="M42 11Q48 7 64 8M27 44Q34 41 42 41" fill="none" stroke="#ffffffbc" stroke-width="3.5" stroke-linecap="round"/>
 <path d="M14 83Q48 98 106 84" fill="none" stroke="#ffffff4d" stroke-width="2.5" stroke-linecap="round"/>
 <rect x="17" y="49" width="86" height="39" rx="12" fill="${a}" opacity=".78"/>
 <text x="60" y="78" font-family="Arial,Microsoft YaHei,sans-serif" font-weight="900" font-size="${t > 99 ? 28 : 32}" fill="white" text-anchor="middle">${t}<tspan font-size="19" dx="1">克</tspan></text>
 </g>`
    );
  }
  function fe() {
    const t = ["#9d4d0b", "#fba519", "#ffe992", "#ffbf32", "#ae5912"],
      r = ["#03463e", "#129177", "#79eed4", "#16b89b", "#05816c", "#024434"];
    s("#symbols").innerHTML =
      $("enamel", r, true) +
      $("beam", ["#bdfbe5", "#24c6ad", "#069881", "#007162", "#03483f"]) +
      $("gold", t, true) +
      $("trim", ["#fff9a3", "#ffd04c", "#f79513", "#db710e", "#9a420a"]) +
      $("rim", ["#fffde2", "#ffe187", "#ffc031", "#ce6c0e"]) +
      $("porcelain", ["#fffbeb", "#fff1b5"]) +
      $("plate", ["#fff17d", "#ffba32", "#e98216", "#bd550a"]) +
      $("wood", ["#ffc179", "#e7823e", "#96461f"]) +
      `<radialGradient id="bolt" cx="34%" cy="24%" r="78%"><stop stop-color="#fffde0"/><stop offset=".35" stop-color="#ffe173"/><stop offset=".75" stop-color="#ffab24"/><stop offset="1" stop-color="#c0590b"/></radialGradient>
 <radialGradient id="shadow"><stop stop-color="#6c3008" stop-opacity=".56"/><stop offset="1" stop-color="#6c3008" stop-opacity="0"/></radialGradient>
 <g id="axle"><circle r="22" stroke="#743606" stroke-width="3" fill="url(#trim)"/><circle r="16" fill="#713e11"/><circle r="11.8" fill="url(#bolt)" stroke="#ed9d19" stroke-width="1.8"/></g>
 <path id="trayShape" d="M-144 -1Q-138 47 -68 54Q0 63 68 54Q138 47 144 -1Z"/>
 <path id="rope" d="M0 0L118 176"/>
 <g id="dots"><circle cx="-96" cy="22" r="5" fill="url(#bolt)"/><circle cx="96" cy="22" r="5" fill="url(#bolt)"/></g>` +
      S.map(ce).join("");
  }
  const D = matchMedia("(max-aspect-ratio: 4/5)"),
    Bt = matchMedia("(prefers-reduced-motion:reduce)"),
    de = 420,
    Wt = 109,
    It = 262;
  let K,
    Xt,
    j = 0,
    E = 0,
    O = 0,
    N = 0,
    pt;
  function ue() {
    const t = K - Wt - 24;
    return `<ellipse cx="0" cy="${t + 2}" rx="190" ry="23" fill="url(#shadow)"/>
 <path d="M-27 -5L-36 ${t - 58}H36L27 -5Z" fill="url(#enamel)" stroke="#005343" stroke-width="3"/>
 <rect x="-22" y="51" width="10" height="${t - 113}" rx="5" fill="#b1fff4" opacity=".27"/>
 <path d="M-25 24H25V45Q0 54-25 45Z" fill="url(#gold)"/>
 <rect x="-37" y="29" width="74" height="14" rx="7" fill="url(#rim)" stroke="#b76110" stroke-width="2"/>
 <g transform="translate(0 ${t})">
 <path d="M-97 -15Q-90 -42 -65 -54L-41 -71V-82H41V-71L65 -54Q90 -42 97 -15" stroke="#05483d" stroke-width="4" fill="url(#enamel)"/>
 <rect x="-47" y="-93" width="94" height="16" rx="8" fill="url(#trim)" stroke="#9f4b0b" stroke-width="2.5"/>
 <path d="M-123 -13V-3Q-123 11 -97 12H97Q123 11 123 -3V-13Z" fill="#004037" stroke="#002f28" stroke-width="2"/>
 <path d="M-117 -15Q-122 -41 -90 -43H90Q122 -41 117 -15L122 -8Q122 3 98 3H-98Q-122 3 -122 -8Z" fill="url(#beam)" stroke="#024939" stroke-width="3"/>
 <rect x="-123" y="-13" rx="6" width="246" height="11" fill="url(#trim)" stroke="#8d4705" stroke-width="1.5"/>
 <rect x="-101" y="-75" width="202" height="64" rx="24" fill="url(#rim)" stroke="#965009" stroke-width="3"/>
 <rect x="-93" y="-68" width="186" height="49" rx="18" fill="#004941"/>
 <text id="balanceStatus" x="0" y="-31" font-size="34" text-anchor="middle" font-weight="900" fill="#fff3a6"></text>
 </g>`;
  }
  function he() {
    return `<path d="M-95 -39A103 103 0 0 1 95 -39L35 -4H-35Z" fill="url(#beam)" stroke="#00493c" stroke-width="4"/>
 <path d="M-86 -41A95 95 0 0 1 86 -41L22 -9H-22Z" fill="url(#porcelain)" stroke="#ffc947" stroke-width="5"/>
 <path d="M-15 -89Q0 -93 15 -89L2 -24H-2Z" fill="#62df97"/>
 ${Array.from(
   {
     length: 15,
   },
   (r, e) =>
     `<path transform="rotate(${(e - 7) * 8.2})" d="M0 -84v${e % 2 ? 17 : 10}" stroke="${e === 7 ? "#008267" : "#753e1d"}" stroke-linecap="round" stroke-width="${e === 7 ? 6 : 3.5}"/>`,
 ).join("")}
 <g id="arm">
 <path d="M-265 -13Q0 -27 265 -13L265 13Q0 25 -265 13Z" fill="url(#beam)" stroke="#004b3a" stroke-width="4"/>
 <path d="M-248 -9Q0 -21 248 -9" fill="none" stroke="#a6ffe8" stroke-width="4" opacity=".75"/>
 <path d="M-247 8Q0 19 247 8" fill="none" stroke="#ffc443" stroke-width="5"/>
 ${[-1, 1].map((r) => `<g transform="scale(${r} 1)"><rect x="211" y="-17" width="16" height="34" rx="4" fill="url(#gold)" stroke="#7a440c" stroke-width="2"/><circle cx="55" r="5" fill="url(#bolt)"/></g>`).join("")}
 </g>
 <path id="needle" d="M-8 -8L-3 -75L0 -89L3 -75L8 -8Z" stroke="#ac270d" stroke-width="2" fill="#fc4c2a" stroke-linejoin="round"/>
 <circle r="35" fill="url(#beam)" stroke="#004138" stroke-width="4"/>
 ${P("axle", 'transform="scale(1.29)"')}`;
  }
  function At(t) {
    const r = Xt,
      e = [-1, 1]
        .map(
          (n) => `<g transform="scale(${n} 1)">
 <path d="M0 13L126 ${r - 1}" stroke="#85430e" stroke-width="9"/>
 <path d="M0 13L126 ${r - 1}" stroke="#ffc952" stroke-width="5.6"/>
 <path d="M0 13L126 ${r - 1}" stroke="#fff4a8" stroke-width="1.8"/>
 </g>`,
        )
        .join("");
    return `<g id="pan${t}" class="pan" data-pan="${t}">
 <rect x="-150" y="23" width="300" height="${r + 40}" rx="40" fill="transparent" stroke="transparent" class="landing"/>
 ${e}${P("axle")}
 <g transform="translate(0 ${r})">
 <ellipse cy="-2" rx="146" ry="15" fill="url(#gold)" stroke="#984b05" stroke-width="3"/>
 <ellipse cy="-4" rx="133" ry="10" fill="#a75905"/>
 <g id="cargo${t}" class="cargo"></g>
 ${P("trayShape", 'fill="url(#plate)" stroke="#8e420a" stroke-width="3"')}
 <path d="M-138 2Q0 16 138 2" stroke="#a45e11" stroke-width="17" fill="none" stroke-linecap="round"/>
 <path d="M-138 0Q0 14 138 0" stroke="url(#rim)" stroke-width="15" fill="none" stroke-linecap="round"/>
 <path d="M-133 -4Q0 10 133 -4" stroke="#fff9cc" stroke-width="3" fill="none" stroke-linecap="round"/>
 <rect x="-87" y="8" width="174" height="51" rx="18" stroke="#ac5a10" stroke-width="3" fill="url(#porcelain)"/>
 ${P("dots", 'transform="translate(0 7)"')}
 <text id="mass${t}" text-anchor="middle" y="46" font-weight="900" font-size="36" fill="#6d320c"></text>
 </g></g>`;
  }
  function Dt() {
    K = D.matches ? 504 : 414;
    Xt = D.matches ? 236 : 168;
    const t = s("#scale");
    t.setAttribute("viewBox", "0 0 840 " + K);
    t.innerHTML = `<g transform="translate(${de} ${Wt})">${ue()}${he()}${At(0)}${At(1)}</g>`;
  }
  function mt() {
    const t = (j * Math.PI) / 180;
    s("#arm").setAttribute("transform", "rotate(" + j + ")");
    s("#needle").setAttribute("transform", "rotate(" + j * 4.7 + ")");
    for (let r = 0; r < 2; r++) {
      const e = r === 0 ? -It : It;
      s("#pan" + r).setAttribute("transform", `translate(${e * Math.cos(t)},${e * Math.sin(t)})`);
    }
  }
  function Ot(t) {
    let r = Math.min(0.05, (t - pt) / 1e3);
    for (pt = t; r > 0;) {
      const e = Math.min(r, 0.008333333333333333);
      r -= e;
      E += (182 * (O - j) - 16 * E) * e;
      j += E * e;
    }
    if (Math.abs(O - j) < 0.012 && Math.abs(E) < 0.19) {
      j = O;
      E = 0;
      mt();
      N = 0;
      return;
    }
    mt();
    N = requestAnimationFrame(Ot);
  }
  function pe(t, r, e) {
    const n = r - t,
      i = Math.abs(n) / Math.max(t, r, 35);
    O = n ? Math.sign(n) * (2.5 + 8.15 * Math.tanh(3.2 * i)) : 0;
    s("#balanceStatus").textContent = n === 0 ? "平衡啦" : n > 0 ? "右边重" : "左边重";
    t + r === 0 && (s("#balanceStatus").textContent = "已平衡");
    s("#balanceStatus").setAttribute("fill", n ? "#fff4bc" : "#83ffc1");
    e || Bt.matches
      ? (cancelAnimationFrame(N), (N = 0), (j = O), (E = 0), mt())
      : N || ((pt = performance.now()), (N = requestAnimationFrame(Ot)));
  }
  const it = (t) => (t === 0 ? "左盘" : "右盘");
  function Mt(t, r = false) {
    return t.f < 0 ? t.m + "克砝码" : vt[t.f] + (r ? "" : " " + t.m + "克");
  }
  function Jt(t, r, e, n, i, a = false) {
    if (t.f >= 0) {
      let k = (t.f % 3) * 216,
        y = Math.floor(t.f / 3) * 216;
      return `<svg x="${r}" y="${e}" width="${n}" height="${i}" viewBox="${k} ${y} 216 216" preserveAspectRatio="xMidYMax meet" overflow="hidden">${P("fruitSheet")}</svg>`;
    }
    return `<svg x="${r}" y="${e}" width="${n}" height="${i}" viewBox="0 0 120 100" preserveAspectRatio="xMidYMax meet">${P("mass" + t.m)}</svg>`;
  }
  function Ft(t) {
    return `<svg class="object" viewBox="0 0 120 100" aria-hidden="true">${Jt(t, 0, 0, 120, 100, true)}</svg>`;
  }
  function Zt(t) {
    const r = g(t),
      e = r.length,
      n = A(t).length,
      i = t === 0 && Z() && p === "play",
      a = e <= 3 ? e : e === 4 ? 2 : 3,
      k = r
        .map((o, M) => {
          const Lt = M >= a,
            te = Lt ? e - a : a,
            Tt = e === 1 ? 158 : e === 2 ? 117 : e === 3 ? 86 : a === 2 ? 100 : 86,
            et = e === 1 ? 151 : e < 4 ? 124 : 78,
            rt = Tt,
            Qt = ((M % a) - (te - 1) / 2) * Tt,
            Ht = 5 - (Lt ? 72 : 0),
            jt = M < n,
            Ct = jt ? "locked" : "piece",
            ee = Mt(o, i),
            qt = (jt ? "题目物品，" : "取下") + ee;
          return `<g class="item"><g pointer-events="none">${Jt(o, Qt - rt / 2, Ht - et, rt, et)}</g><rect x="${Qt - rt / 2}" y="${Ht - et}" width="${rt}" height="${et}" rx="10" fill="transparent" class="placed ${Ct}" role="button" tabindex="0" aria-label="${qt}" data-pos="${t}" data-c="${Ct}" data-index="${M - n}" data-number="${M}">
    <title>${qt}</title></rect>

    </g>`;
        })
        .join("");
    s("#cargo" + t).innerHTML = k;
    const y = i ? "？" : u(r);
    s("#mass" + t).innerHTML = y + '<tspan font-size="24" dx="5">克</tspan>';
    s("#pan" + t).classList.toggle("aim", v() && t === x);
  }
  function J(t = false) {
    Zt(0);
    Zt(1);
    const r = u(g(0)),
      e = u(g(1));
    pe(r, e, t);
    s("#totals").textContent =
      `左盘${Z() && p === "play" ? "未知" : r + "克"}，右盘${e}克，${r === e ? "两边平衡" : r > e ? "左盘重" : "右盘重"}`;
  }
  function Gt() {
    s("#stars").innerHTML = d("star") + q.length + " / 32";
    s("#mode").innerHTML = d(l ? "flag" : "scale") + (l ? "去闯关" : "自由称量");
    const t = Q ? "关闭游戏音效" : "开启游戏音效";
    for (const e of U('[data-c="sound"]'))
      ((e.innerHTML = d(Q ? "read" : "off")), (e.title = t), e.setAttribute("aria-label", t));
    s("#level").textContent = l ? "自由称量" : "第 " + (h + 1) + " 关";
    let r = l ? "选好托盘，再放水果或砝码。" : m().text;
    p === "guess" && (r = "称平了！1" + Nt(wt().f) + "重多少克？");
    p === "won" && (r = "挑战成功！两边都是 " + u(g(0)) + " 克。");
    s("#text").innerHTML = r
      .replace(/([^！，]+[！，]?)/g, "<span>$1</span>")
      .replace(/\d+/g, (e) => "<b>" + e + "</b>");
  }
  function B() {
    const t = f("undo", d("undo") + "撤回", "move", "撤回上一步", C.length ? "" : "disabled"),
      r = f("reset", d("reset") + (l ? "清空" : "重来"), "move", "重新开始"),
      e = f("hint", d("lamp") + "提示", "assistBtn"),
      n = `<div class="switch">${[0, 1].map((o) => f("side" + o, it(o), x === o ? "pick" : "", it(o), 'aria-pressed="' + (x === o) + '"')).join("")}</div>`;
    let i = "点砝码放入右盘，再点取下";
    !l && m().g === 1
      ? (i = `已放 ${b[1].length} / ${m().limit} 个砝码`)
      : v()
        ? (i = "点击加到" + it(x) + "，也可以拖放")
        : Z() && (i = "给右盘加砝码，观察指针");
    const a = `<div class="switch kind">${f("weights", "砝码", G ? "" : "pick")}${f("fruit", "水果", G ? "pick" : "")}</div>`;
    s("#toolbar").innerHTML =
      (l ? a : `<strong>${d("box")}砝码盒</strong>`) +
      (v() ? n : "") +
      `<span class="tipline">${i}</span>` +
      (v() ? "" : e);
    s("#controls").innerHTML =
      f("help", d("help") + "玩法", "move", "玩法说明") +
      f("sound", d(Q ? "read" : "off"), "move audioBtn", Q ? "关闭游戏音效" : "开启游戏音效") +
      t +
      r +
      (v() && !l ? e : "");
    const k = s("#tray"),
      y = ot();
    k.dataset.count = y.length;
    k.className = "tray";
    k.innerHTML = y
      .map((o, M) =>
        f(
          "add",
          Ft(o) + (o.f >= 0 ? `<span>${vt[o.f]} ${o.m}克</span>` : ""),
          "stock " + (o.f >= 0 ? "produce" : ""),
          Mt(o),
          `data-slot="${M}" ${lt(o) ? "" : "disabled"}`,
        ),
      )
      .join("");
    s("#rack").className = (v() ? "multi " : "") + (l ? "free" : "");
  }
  function me() {
    const t = q.length === 32 ? "全部 32 关通关！" : "天平平衡啦！";
    s("#rack").className = "result";
    s("#toolbar").innerHTML = `<strong>${d("star")}${t}</strong>`;
    s("#tray").className = "equation";
    s("#tray").textContent = Vt();
    s("#controls").innerHTML =
      f("restart", d("reset") + "再玩一次", "back") +
      f("next", (h === 31 ? "查看关卡" : "下一关") + d("next"), "forward");
  }
  function ge() {
    const t = wt(),
      r = t.m,
      e = h % 3,
      n = [r - e * 10, r + (1 - e) * 10, r + (2 - e) * 10];
    s("#rack").className = "quiz";
    s("#toolbar").innerHTML =
      `<strong>${d("scale")}算算看</strong>${f("hint", d("lamp") + "提示", "assistBtn")}`;
    s("#tray").className = "answers";
    s("#tray").innerHTML = n.map((i) => f("answer" + i, i + " 克", "candidate")).join("");
    s("#controls").innerHTML =
      f("back", d("undo") + "返回称重", "move") + '<span id="feedback" role="status"></span>';
  }
  function V(t = false) {
    J(t);
    Gt();
    p === "play" ? B() : p === "guess" ? ge() : me();
  }
  function W(t = h, r = false) {
    T();
    st();
    R();
    document.querySelectorAll(".party").forEach((e) => e.remove());
    l = r;
    G = false;
    x = 1;
    h = t;
    p = "play";
    C = [];
    b = [[], []];
    yt = false;
    xt = false;
    ct();
    V(true);
  }
  function $t() {
    C.push({
      extra: b.map((t) => t.slice()),
      side: x,
    });
    C.length > 80 && C.shift();
  }
  function Yt() {
    p = "won";
    q.includes(h) || q.push(h);
    !yt && !xt && (I = I.filter((r) => r !== h));
    ct();
    V();
    L("win");
    ye();
  }
  function Ut(t) {
    const r = u(g(1)) - u(g(0));
    if (ne()) {
      Z() ? ((p = "guess"), V(), L("hint")) : Yt();
      return;
    }
    if ((V(), l && r === 0 && u(g(0)) > 0)) {
      L("win");
      w("平衡啦！每盘都是 " + u(g(0)) + " 克。");
      return;
    }
    !l && m().g === 1 && b[1].length === m().limit
      ? w("个数已够，试着换个砝码。")
      : !l && m().g === 2 && b.flat().length === m().stock.length
        ? w("还没有平衡，试试把砝码换一边。")
        : !l && r === 0 && w("已经一样重，再看看题目要求的个数。");
    L(t);
  }
  function gt(t, r) {
    if (p !== "play") return;
    if (!v() && r === 0) {
      w("这一关只需要给右盘加砝码。");
      return;
    }
    const e = ot()[t];
    if (!(!e || !lt(e))) {
      if (!l && m().limit && b[1].length >= m().limit) {
        w("最多放 " + m().limit + " 个。点一个砝码先取下。");
        return;
      }
      if (g(r).length >= 6) {
        w("每盘最多放 6 件，先取下一件。");
        return;
      }
      T();
      R();
      $t();
      b[r].push(e);
      x = r;
      Ut("add");
    }
  }
  function bt(t, r, e) {
    if (p !== "play" || !b[t][r] || e === t) return;
    if (e !== null && !v()) {
      w("这一关只用右盘。");
      return;
    }
    if (e !== null && g(e).length >= 6) {
      w("这个托盘已满。");
      return;
    }
    T();
    R();
    $t();
    const [n] = b[t].splice(r, 1);
    e !== null && (b[e].push(n), (x = e));
    Ut(e === null ? "remove" : "tilt");
  }
  function be() {
    if (!C.length) return;
    T();
    R();
    const t = C.pop();
    b = t.extra;
    x = t.side;
    p = "play";
    V();
    L("remove");
  }
  function ke() {
    T();
    R();
    l && b.flat().length ? $t() : (C = []);
    b = [[], []];
    p = "play";
    V();
    L("tilt");
  }
  function ye() {
    if (Bt.matches) return;
    const t = document.createElement("div");
    t.className = "party";
    t.setAttribute("aria-hidden", "true");
    for (let r = 0; r < 36; r++) {
      const e = document.createElement("i");
      e.style.cssText = `left:${Math.random() * 100}%;--turn:${Math.random() * 770}deg;animation-duration:${1.1 + Math.random() * 0.6}s;animation-delay:${Math.random() * 0.3}s`;
      t.append(e);
    }
    document.body.append(t);
    setTimeout(() => t.remove(), 2150);
  }
  const H = s(".veil"),
    F = s("#sheet"),
    _ = s("main");
  let X = null;
  function R() {
    clearTimeout(ht);
    s(".toast").hidden = true;
  }
  function ft(t, r) {
    H.hidden && (X = document.activeElement);
    T();
    R();
    H.hidden = false;
    _.setAttribute("inert", "");
    _.setAttribute("aria-hidden", "true");
    F.innerHTML = `<h2 id="heading">${t}</h2>` + f("close", d("close"), "close", "关闭") + r;
    F.scrollTop = 0;
    F.focus({
      preventScroll: true,
    });
  }
  function st() {
    H.hidden ||
      ((H.hidden = true),
      _.removeAttribute("inert"),
      _.removeAttribute("aria-hidden"),
      X != null &&
        X.isConnected &&
        X.focus({
          preventScroll: true,
        }));
  }
  function ut(t) {
    let r = "";
    for (let e = t * 8; e < (t + 1) * 8; e++) {
      const n = q.includes(e);
      r += f(
        "level" + e,
        `<strong>${e + 1}</strong>${d(n ? "star" : "flag")}`,
        "entry " + (e === h && !l ? "here " : "") + (n ? "done" : ""),
        "第 " + (e + 1) + " 关" + (n ? " 已完成" : ""),
      );
    }
    ft(
      "选一关试试",
      `<div class="score">${d("star")} 已通过 ${q.length} / 32 关</div>
 <div class="categories">${St.map((e, n) => f("cat" + n, e, n === t ? "current" : "")).join("")}</div>
 <div class="grid">${r}</div>
 <div class="pair">${f("revisit", "待复习 " + I.length, "back")}${f("close", "继续称量", "forward")}</div>`,
    );
  }
  function xe() {
    const t = I.map((r) =>
      f("level" + r, "第 " + (r + 1) + " 关 · " + St[kt[r].g] + d("next"), "itemrow"),
    ).join("");
    ft(
      "待复习",
      `<p>看过提示或猜错重量的关卡会收在这里。重新独立完成一遍就能移出。</p>
 ${t || '<div class="tipbox">现在没有需要复习的关卡。</div>'}${f("map", "返回选关", "forward full")}`,
    );
  }
  function we() {
    ft(
      "怎么玩？",
      `<div class="guide"><p><b>看天平</b>重的一边会下沉，轻的一边会上升。两边一样重时，横梁水平，指针指向中间。</p>
 <p><b>放砝码</b>点下方的砝码，或拖到托盘。点自己放上的物品就能取下，题目自带的物品位置固定。</p>
 <p><b>两边分配</b>选左盘或右盘再放。也可以直接把砝码拖到另一边。神秘称重时先称平，再算每件物品的重量。</p>
 <p><b>自由称量</b>可切换水果和砝码。每盘最多放 6 件，标注的克数用于本次练习。点清空可重新开始。</p>
 <p>通过一关得一颗星。星星和待复习关卡保存在当前浏览器。</p></div>${f("close", "知道啦", "forward full")}`,
    );
  }
  function Kt() {
    !l && !I.includes(h) && (I.push(h), ct());
  }
  function ve(t = false) {
    const r = m(),
      e = u(g(0)),
      n = u(g(1));
    yt = true;
    Kt();
    let i, a;
    if (p === "guess") {
      const k = A(0).filter((o) => o.f >= 0);
      i =
        (u(A(0).filter((o) => o.f < 0))
          ? "先从左盘总重里减去砝码的重量。"
          : "两盘平衡，右盘的总重也就是左盘的总重。") +
        (k.length > 1 ? "再把总重量平均分给 " + k.length + " 件同样重的物品。" : "");
      a = Vt();
    } else {
      const k = ie();
      if (r.g === 2) {
        const y = ot().filter(lt),
          o = u(y),
          M = (e + n + o) / 2;
        i = "把两盘现在的重量和还没用的砝码全部加起来，除以 2，就是每边最后应有的重量。";
        a = `每边的目标是（${e} ＋ ${n} ＋ ${o}）÷ 2 ＝ ${M}（克）。`;
      } else
        Z()
          ? ((i =
              e > n
                ? "左边重。试着再放一个砝码。如果右盘沉下去，就换成更轻的砝码。"
                : "右边重。取下一个砝码，换小一些的试试。"),
            (a = "先从较大的砝码试起，再逐渐用小砝码调平。"))
          : ((i =
              e > n
                ? `左盘比较重。还差 ${e} － ${n} ＝ ${e - n}（克）。`
                : e < n
                  ? `右盘多了 ${n - e} 克，可以先拿下一个砝码。`
                  : "两边重量已相同，可以试试把大砝码换成几个小砝码。"),
            r.limit && (i += "这关要正好用 " + r.limit + " 个砝码。"),
            (a = ""));
      k
        ? (a += k.map((y, o) => (y.length ? `${it(o)}再放 ${y.join(" 克、")} 克。` : "")).join(" "))
        : (a += (r.g === 2 ? "现在的摆法无法分配剩下的砝码。" : "") + "先撤回一步或点重来，再试一试。");
    }
    ft(
      t ? "试试这个办法" : "想一想",
      `<div class="tipbox">${d("lamp")}${i}</div>${t ? `<p>${a}</p>` : ""}<div class="pair">${t ? "" : f("step", "再看一步", "back")}${f("close", "我来试试", "forward")}</div>`,
    );
    L("hint");
  }
  let c = null,
    at = 0;
  const Me = (t) => t.closest(".stock:not([disabled]),.piece");
  function _t(t, r) {
    const e = s("#scale").getBoundingClientRect(),
      n = ((t - e.left) * 840) / e.width,
      i = ((r - e.top) * K) / e.height;
    return n < 0 || n > 840 || i < 38 || i > K ? null : n < 326 ? 0 : n > 514 ? 1 : null;
  }
  function tt() {
    var t;
    c &&
      (c.el.classList.remove("source"),
      (t = c.ghost) == null || t.remove(),
      U(".pan").forEach((r) => r.classList.remove("over")),
      (c = null));
  }
  _.addEventListener("pointerdown", (t) => {
    if (((at = 0), c || !t.isPrimary || p !== "play" || t.button !== 0 || !H.hidden)) return;
    const r = Me(t.target);
    if (!r) return;
    const e = r.dataset.pos != null ? +r.dataset.pos : null,
      n = e === null ? +r.dataset.slot : +r.dataset.index,
      i = e === null ? ot()[n] : b[e][n];
    i &&
      ((c = {
        id: t.pointerId,
        el: r,
        pan: e,
        idx: n,
        obj: i,
        x: t.clientX,
        y: t.clientY,
      }),
      r.setPointerCapture(t.pointerId));
  });
  document.addEventListener("pointermove", (t) => {
    if (!c || t.pointerId !== c.id) return;
    if (!c.ghost) {
      if (Math.hypot(t.clientX - c.x, t.clientY - c.y) < 7) return;
      c.ghost = document.createElement("div");
      c.ghost.className = "ghost";
      c.ghost.innerHTML = Ft(c.obj);
      document.body.append(c.ghost);
      c.el.classList.add("source");
    }
    c.ghost.style.left = t.clientX + "px";
    c.ghost.style.top = t.clientY + "px";
    const r = _t(t.clientX, t.clientY);
    for (let e = 0; e < 2; e++) s("#pan" + e).classList.toggle("over", e === r && (e === 1 || v()));
  });
  document.addEventListener("pointerup", (t) => {
    if (!c || t.pointerId !== c.id) return;
    const { ghost: r, pan: e, idx: n } = c;
    if ((tt(), !r)) {
      at = performance.now() + 400;
      e === null ? gt(n, x) : bt(e, n, null);
      return;
    }
    at = performance.now() + 300;
    const i = _t(t.clientX, t.clientY);
    e === null ? (i !== null ? gt(n, i) : w("把物品拖到托盘里。")) : bt(e, n, i);
  });
  for (const t of ["pointercancel", "lostpointercapture"])
    document.addEventListener(t, (r) => {
      c && r.pointerId === c.id && tt();
    });
  document.addEventListener("click", (t) => {
    if (performance.now() < at && t.detail > 0) return;
    if (t.target === H) {
      st();
      return;
    }
    const r = t.target.closest("[data-c]");
    if (!r) {
      const n = t.target.closest(".pan");
      n && v() && p === "play" && ((x = +n.dataset.pan), B(), J(), L("tap"));
      return;
    }
    if (r.disabled || (!H.hidden && !H.contains(r))) return;
    const e = r.dataset.c;
    if (e === "read") {
      ae();
      return;
    }
    if (e === "sound") {
      Q = !Q;
      z.pause();
      ct();
      Gt();
      L("tap");
      w(Q ? "已开启游戏音效" : "游戏音效已关闭，仍可点按听题");
      return;
    }
    if (e === "add") {
      gt(+r.dataset.slot, x);
      return;
    }
    if (e === "piece") {
      bt(+r.dataset.pos, +r.dataset.index, null);
      return;
    }
    if (e === "locked") {
      const n = +r.dataset.pos;
      p === "play" && v() && ((x = n), B(), J());
      const i = A(n)[Number(r.dataset.number)],
        a = Z() && p === "play" && i.f >= 0;
      w(Mt(i, a) + (a ? "的重量还不知道，试着称一称。" : "，这是题目物品，不能取下。"));
      return;
    }
    if (e === "reset") {
      ke();
      return;
    }
    if (e === "undo" || e === "back") {
      be();
      return;
    }
    if (e === "hint" || e === "step") {
      ve(e === "step");
      return;
    }
    if (e.startsWith("answer")) {
      if (p !== "guess") return;
      Number(e.slice(6)) === wt().m
        ? (T(), Yt())
        : ((xt = true),
          Kt(),
          (r.disabled = true),
          (s("#feedback").textContent = "再想一想，每件重多少？"),
          L("retry"));
      return;
    }
    e === "close" && st();
    e === "help" && we();
    e === "map" && ut(Math.floor(h / 8));
    e === "revisit" && xe();
    e.startsWith("cat") && ut(+e.slice(3));
    e.startsWith("level") && W(+e.slice(5));
    e === "mode" && W(h, !l);
    e === "restart" && W();
    e === "next" && (h === 31 ? ut(3) : W(h + 1));
    (e === "side0" || e === "side1") && ((x = +e[4]), B(), J());
    (e === "weights" || e === "fruit") && ((G = e === "fruit"), B());
    L("tap");
  });
  document.addEventListener("keydown", (t) => {
    var r;
    if (!H.hidden) {
      if ((t.key === "Escape" && st(), t.key === "Tab")) {
        const e = U("button:not([disabled])", F),
          n = e[0],
          i = e[e.length - 1];
        t.shiftKey && (t.target === F || t.target === n) && (t.preventDefault(), i.focus());
        !t.shiftKey && t.target === i && (t.preventDefault(), n.focus());
      }
      return;
    }
    if ((t.key === "Escape" && tt(), t.target.closest(".placed") && ["Enter", " "].includes(t.key))) {
      t.preventDefault();
      t.target.dispatchEvent(
        new MouseEvent("click", {
          bubbles: true,
        }),
      );
      return;
    }
    t.ctrlKey ||
      t.metaKey ||
      t.altKey ||
      t.repeat ||
      p !== "play" ||
      (/^[1-6]$/.test(t.key) && ((r = U(".stock")[Number(t.key) - 1]) == null || r.click()),
      v() &&
        ["ArrowLeft", "ArrowRight"].includes(t.key) &&
        s('[data-c="side' + +(t.key === "ArrowRight") + '"]').click());
  });
  function Et() {
    tt();
    Dt();
    J(true);
  }
  D.addEventListener ? D.addEventListener("change", Et) : D.addListener(Et);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (tt(), T(), z.pause());
  });
  U("[data-ico]").forEach((t) => (t.innerHTML = d(t.dataset.ico)));
  oe();
  fe();
  Dt();
  W(h);
})();
