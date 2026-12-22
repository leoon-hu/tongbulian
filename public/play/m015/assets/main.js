(() => {
  const rt = (() => {
      const e = (c) => [c, 1];
      function t(c, d) {
        if (!d) return null;
        if (!c) return e(0);
        d < 0 && ((c = -c), (d = -d));
        let b = Math.abs(c),
          m = d;
        for (; m;) {
          const k = b % m;
          b = m;
          m = k;
        }
        return [c / b, d / b];
      }
      function n([c, d], b, [m, k]) {
        switch (b) {
          case "+":
            return t(c * k + d * m, d * k);
          case "−":
            return t(c * k - d * m, d * k);
          case "×":
            return t(c * m, d * k);
          case "÷":
            return t(c * k, d * m);
          default:
            return null;
        }
      }
      const s = ([c, d]) => (c < 0 ? "−" : "") + Math.abs(c) + (d === 1 ? "" : "/" + d),
        i = ["+", "×", "−", "÷", "−", "÷"],
        r = [1, 2, 12, 25, 12, 25];
      function f(c, d = false) {
        if (!c.length) return null;
        let b = null,
          m = 1 / 0;
        const k = [];
        function Ie(q, ie) {
          if (q.length === 1) {
            q[0][0] === 24 * q[0][1] && ie < m && ((b = k.slice()), (m = ie));
            return;
          }
          for (let Q = 0; Q < q.length - 1; Q++)
            for (let Y = Q + 1; Y < q.length; Y++)
              for (let I = 0; I < 6; I++) {
                if (ie + r[I] >= m) continue;
                const Se = I < 4 ? Q : Y,
                  re = I < 4 ? Y : Q,
                  le = i[I],
                  ce = n(q[Se], le, q[re]);
                if (!ce) continue;
                const U = ce[0],
                  de = ce[1];
                if ((d && (U < 0 || de !== 1)) || (q.length === 2 && U !== 24 * de)) continue;
                const Ve =
                  ie +
                  r[I] +
                  (de !== 1 ? 1e7 : 0) +
                  (U < 0 ? 1e6 : 0) +
                  (U === 0 ? 5e3 : 0) +
                  Math.max(0, Math.abs(U / de) - 24) +
                  ((le === "×" || le === "÷") && Math.abs(q[re][0]) === q[re][1] ? 1 : 0);
                if (Ve >= m) continue;
                const we = q.slice();
                we.splice(Y, 1);
                we[Q] = ce;
                k.push({
                  i: Se,
                  j: re,
                  op: le,
                });
                Ie(we, Ve);
                k.pop();
              }
        }
        Ie(c, 0);
        return b;
      }
      const g =
          "AAE8DQl9TVl/VmxoJAEGMABEAAww//DVa9XVV/pV9bZynV/W9kCD/8//XVqP1W+TW+nq/qyr+r/988XW6jr6vq+ryvyP93DwwC6vq+j6v2f97/zgs+D2j1fyDP/DUPlP6P8A/pPwP/8DAD8/Dww8w//DVY1fZV+XV5fl2Tl9bIvKD+08/fUa+Xl2vW6fa+n6v2fxL//fmp/la/W2vmPZ/J//PzQ2/W6fazm/4j/MPp2Pm/p/6j/8PE/r8jz+w8o+r/+/8D/+Pzz/Pz///Wp6TqG/mY8q5/J/b85Pw8Pmm+np+Hq/q9Q+L/yz/gq8oa/Y+n8r8+/8rm/myryr/+8/nKvyv+78zv6j+7zzv+7//PM8AMD/kq6jq4Po9vJf6P8IP/jqGga+b6v6vy7//vmykKjKvy7zzvCDq/6vP//q/6vP//ID/PD8w/AwMgCBjGMk4g6vO48/vpyoCvKv+7//PoDqA4v/zzqwwPP8DwjzwP8PwDMAQo+A6j6P+DP/DgDoPCj8/PqP6P//z4DP8PCz8w88DAMADIAw8Po/Ivz8PAMPPz8A/AAwA4P8DP/DwA//DMD/ADAAMAz/AM/zw/Awz/w/8P/z//D",
        j = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
        C = [[], [], []];
      let A = 0;
      for (let c = 1; c <= 13; c++)
        for (let d = c; d <= 13; d++)
          for (let b = d; b <= 13; b++)
            for (let m = b; m <= 13; m++, A++) {
              const k = (j.indexOf(g[Math.floor(A / 3)]) >> ((A % 3) * 2)) & 3;
              k && C[k - 1].push([c, d, b, m]);
            }
      return {
        val: e,
        calc: n,
        fmt: s,
        solve: f,
        decks: (c) => C[c].map((d) => d.slice()),
      };
    })(),
    p = (e) => document.querySelector(e),
    pe = (e) => Array.from(document.querySelectorAll(e)),
    lt = (e) => "./" + e,
    ct = {
      trophy:
        '<path fill="#ffb41d" stroke="#ffe063" d="M7 6H2q-.2 7 6.5 7M17 6h5q.2 7-6.5 7M12 14v5M7 21h10l-2-2H9Z"/><path fill="#ffcb32" stroke="#fff298" d="M6 3h12v5q0 7-6 7T6 8Z"/><path fill="#fff9c1" stroke="none" d="m12 5-1 2-2.3.35 1.7 1.68-.4 2.3 2-1.2 2 1.2-.4-2.3 1.7-1.68L13 7Z"/>',
      speaker: '<path d="m3 9 4 0 5-5v16l-5-5H3Z"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      quiet: '<path d="M3 9h4l5-5v16l-5-5H3Z M16.5 9.5l5 5m0-5-5 5"/>',
      help: '<path stroke-width="2.8" d="M7.5 8c.1-5.8 9-6.1 9-.3 0 3.8-4.5 3-4.5 7m0 4.3v.2"/>',
      cards:
        '<rect x="10" y="4.2" width="11" height="16" rx="2" transform="rotate(12 15 12)"/><path d="m7 4-3 .7Q2 5 2.5 7L5 19q.3 1 2 1"/> <path fill="currentColor" stroke="none" d="m15.8 8-3 3.5 1.6 4.2 3.3-3.3Z"/>',
      clock: '<circle cx="12" cy="13.5" r="8.2"/><path d="M12 9v5l3 1.8M10 2h4M18 7l2-2"/>',
      bolt: '<path fill="currentColor" stroke-width="1.4" d="m14 2-11 12h8l-1 8 11-13h-8z"/>',
      down: '<path d="m6 9 6 6 6-6"/>',
      right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      undo: '<path d="M4 11h10a6 6 0 0 1 0 12" transform="translate(0 -2)"/><path d="m9 4-6 5 6 5"/>',
      reset: '<path d="M3.6 10a8.5 8.5 0 1 1 1.1 7M3.4 4.8v5.6H9"/>',
      lamp: '<path fill="#ffe77a" stroke="currentColor" d="M8 16c0-3-3-3.5-3-7A7 7 0 0 1 19 9c0 3.5-3 4-3 7Z"/><path d="M9.5 19.4h5M11 22h2m-1-6v-5m-2-1.8 2 2 2-2"/>',
      pen: '<path d="M13 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-7M9 12l9-9q1.3-1.2 3 1 1 1 0 2l-9 9-4 1Z"/>',
      bars: '<path stroke-width="3.8" d="M5 18v-4M12 18V9M19 18V4"/>',
      close: '<path d="M6 6l12 12M6 18 18 6"/>',
      done: '<path d="m4 12 5 5L20 6"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      pause: '<path stroke-width="4" d="M8 5v14M16 5v14"/>',
      play: '<path fill="currentColor" d="m6 4 13 8-13 8Z"/>',
      heart:
        '<path fill="currentColor" stroke="none" d="M12 22C9 19 1 14 1 8a5.9 5.9 0 0 1 11-3 5.9 5.9 0 0 1 11 3c0 6-8 11-11 14Z"/>',
      spade:
        '<path fill="currentColor" stroke="none" d="M12 1C10 4 1 9 1 14a5.5 5.5 0 0 0 10 3c-.3 2-1.8 4.5-3.3 5.5h8.6c-1.5-1-3-3.5-3.3-5.5a5.5 5.5 0 0 0 10-3C23 9 14 4 12 1Z"/>',
      diamond: '<path fill="currentColor" stroke="none" d="m12 0 10 12-10 12L2 12Z"/>',
      club: '<path fill="currentColor" stroke="none" d="M9 10a5 5 0 1 1 6 0 5 5 0 1 1-2 7q.5 3.5 3.4 5.5H7.6Q10.5 20.5 11 17a5 5 0 1 1-2-7Z"/>',
      star: '<path fill="currentColor" stroke="none" d="M12 0q1.7 10.5 12 12-10.3 1.5-12 12Q10.3 13.5 0 12 10.3 10.5 12 0"/>',
      hand: '<path d="M8 13V4a2 2 0 0 1 4 0v6c0-2 3-2.5 3-.2v1c0-2 3-2.3 3 0v1c0-2 3-2 3 0v4c0 3-2.7 5.9-6 5.9h-1c-3.2 0-5.3-.9-7.1-3.7l-3.7-5c-1-1.9 1.1-3.5 2.7-2.2l2.1 2"/>',
      plus: '<path d="M12 4v16M4 12h16"/>',
      minus: '<path d="M4 12h16"/>',
      times: '<path d="M5.7 5.7l12.6 12.6M5.7 18.3 18.3 5.7"/>',
      divide: '<path d="M4 12h16M12 4.5v.3M12 19.2v.3"/>',
    },
    l = (e, t = 22) =>
      `<svg aria-hidden="true" class="ic i-${e}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${ct[e]}</svg>`,
    u = (e, t, n = "", s = "", i = "", r = "") =>
      `<button type="button" class="${n}" data-act="${e}" data-v="${s}" ${i ? 'aria-label="' + i + '" title="' + i + '"' : ""} ${r}>${t}</button>`,
    Be = (e, t) => p('[data-act="' + e + '"]' + (t == null ? "" : '[data-v="' + t + '"]')),
    Pe = ["+", "−", "×", "÷"],
    dt = ["加", "减", "乘", "除"],
    ut = ["plus", "minus", "times", "divide"],
    xe = ["heart", "spade", "diamond", "club"],
    Z = ["简单", "进阶", "高手"],
    Ge = ["1–10，使用加法和乘法就能解", "1–10，巧用减法、除法或括号", "1–13，部分题要用到分数"],
    ee = [60, 180, 300],
    Re = "magic.four.24.v1",
    { val: G, calc: Xe, fmt: K, solve: R, decks: ht } = rt,
    Le = (e, t = false) => ({
      nums: e,
      custom: t,
      path: [],
      guided: false,
      won: false,
    }),
    ve = [0, 1, 2].map(ht),
    N = (e) => (e[0] < 0 || e[1] !== 1 ? "(" + K(e) + ")" : K(e)),
    Ye = (e) => Array.isArray(e) && e.length === 4 && e.every((t) => Number.isInteger(t) && t > 0 && t <= 13),
    pt = (e) => {
      e = e.slice();
      for (let t = e.length - 1; t > 0; t--) {
        const n = Math.floor(Math.random() * (t + 1));
        [e[t], e[n]] = [e[n], e[t]];
      }
      return e;
    },
    Ue = (e) => e[0] === 24 * e[1],
    ge = (e) =>
      e
        .slice()
        .sort((t, n) => t - n)
        .join(",");
  function Fe(e, { i: t, j: n, op: s }) {
    const i = e[t],
      r = e[n];
    if (!Number.isInteger(t) || !Number.isInteger(n) || t === n || !i || !r || !Pe.includes(s)) return null;
    const f = Xe(i.v, s, r.v);
    if (!f) return null;
    const g = (H, c) =>
        H.rank < (s === "+" || s === "−" ? 1 : 2) ||
        (c && ((s === "−" && H.rank === 1) || (s === "÷" && H.rank === 2)))
          ? "(" + H.text + ")"
          : H.text,
      j = g(i, false) + s + g(r, true),
      C = N(i.v) + " " + s + " " + N(r.v) + " = " + K(f),
      A = e.slice();
    A.splice(Math.max(t, n), 1);
    A[Math.min(t, n)] = {
      v: f,
      text: j,
      rank: s === "+" || s === "−" ? 1 : 2,
      s: "star",
    };
    return {
      items: A,
      msg: C,
    };
  }
  function O(e, t) {
    const n = [];
    let s = e.map((i, r) => ({
      v: G(i),
      text: String(i),
      rank: 3,
      s: xe[r],
    }));
    for (const i of t) {
      const r = Fe(s, i);
      if (!r) throw Error("Invalid move");
      n.push(r.msg);
      s = r.items;
    }
    return {
      items: s,
      steps: n,
    };
  }
  function Ee(e) {
    if (!Ye(e.nums) || !Array.isArray(e.path) || e.path.length > 3 || !R(e.nums.map(G))) return false;
    const t = O(e.nums, e.path).items;
    return !!e.won === (t.length === 1 && Ue(t[0].v));
  }
  const o = {
      sound: true,
      level: 0,
      practice: Le([2, 3, 4, 6]),
      total: 0,
      solo: 0,
      high: {},
      recent: [],
      used: [[], [], []],
      time: 60,
    },
    ye = (e) => Number.isSafeInteger(e) && e >= 0;
  let qe = true;
  var Oe;
  try {
    const e = JSON.parse(localStorage.getItem(Re));
    if (e && [0, 1, 2].includes(e.level) && Ee(e.practice)) {
      o.level = e.level;
      o.practice = e.practice;
      o.sound = e.sound !== false;
      for (const t of ["total", "solo"]) ye(e[t]) && (o[t] = e[t]);
      ee.includes(e.time) && (o.time = e.time);
      for (const t of ee)
        for (let n = 0; n < 3; n++) {
          const s = n + "-" + t;
          ye((Oe = e.high) == null ? undefined : Oe[s]) && (o.high[s] = e.high[s]);
        }
      Array.isArray(e.recent) && (o.recent = e.recent.filter((t) => Ee(t) && t.won).slice(0, 12));
      Array.isArray(e.used) &&
        (o.used = ve.map((t, n) =>
          Array.isArray(e.used[n]) ? e.used[n].filter((s) => ye(s) && s < t.length) : [],
        ));
    }
  } catch {
    qe = false;
  }
  const ne = () => {
      try {
        localStorage.setItem(Re, JSON.stringify(o));
      } catch {
        qe = false;
      }
    },
    ft = ve[0].findIndex((e) => ge(e) === "2,3,4,6");
  !o.used[0].length && o.level === 0 && ge(o.practice.nums) === "2,3,4,6" && o.used[0].push(ft);
  let a = null,
    y = "",
    De = "",
    F = null,
    M,
    Ze,
    fe = 0,
    me = -1,
    v = [],
    T = [],
    w = [],
    x = "",
    P = null;
  const h = () => (a ? a.round : o.practice),
    be = (e, t) => e + "-" + t,
    _e = () => (a ? a.level : o.level),
    je = (e) => Math.floor(e / 60) + " 分钟";
  function Ce(e, t) {
    const n = ve[e],
      s = a ? a.used : o.used[e];
    s.length >= n.length && (s.length = 0);
    const i = new Set(s);
    let r = [];
    for (let g = 0; g < n.length; g++) !i.has(g) && ge(n[g]) !== t && r.push(g);
    if (!r.length) return ((s.length = 0), Ce(e, t));
    const f = r[Math.floor(Math.random() * r.length)];
    s.push(f);
    return pt(n[f]);
  }
  function Te(e) {
    const t = p("#notice");
    t.textContent = e;
    t.hidden = false;
    clearTimeout(Ze);
    Ze = setTimeout(() => (t.hidden = true), 2100);
  }
  const $e = new Map();
  function z(e) {
    if (o.sound)
      try {
        M == null || M.pause();
        $e.has(e) || $e.set(e, new Audio(lt("audio/" + e + ".mp3")));
        M = $e.get(e);
        M.currentTime > 0 && (M.currentTime = 0);
        M.volume = 0.66;
        M.play().catch(() => {});
      } catch {}
  }
  function ze() {
    w = [];
    x = "";
    P = null;
  }
  function X(e = "") {
    ze();
    const t = h(),
      n = O(t.nums, t.path);
    v = n.items;
    T = n.steps;
    at(e);
    ne();
  }
  function ue(e, t = false) {
    const n = ge(h().nums);
    a && t && !h().won && a.skips.push(h().nums);
    const s = Le(e || Ce(_e(), n), !!e);
    a ? ((a.round = s), (a.nextIn = 0)) : (o.practice = s);
    W();
    X("flip");
    z("deal");
  }
  function mt(e) {
    !v[e] ||
      v.length < 2 ||
      h().won ||
      (w.includes(e) ? (w = w.filter((t) => t !== e)) : w.length < 2 ? w.push(e) : (w[1] = e), et());
  }
  function vt(e) {
    !Pe.includes(e) || v.length < 2 || h().won || ((x = x === e ? "" : e), et());
  }
  function et() {
    for (const e of pe(".flipping,.dealing")) e.classList.remove("flipping", "dealing");
    if (w.length === 2 && x) {
      gt();
      return;
    }
    z("tick");
    se();
    ae();
    oe();
  }
  function gt() {
    const [e, t] = w,
      n = h(),
      s = {
        i: e,
        j: t,
        op: x,
      },
      i = Fe(v, s);
    if (!i) {
      Te("0 不能作除数，换一种运算吧");
      x = "";
      z("miss");
      se();
      ae();
      oe();
      return;
    }
    n.path.push(s);
    ze();
    v = i.items;
    T.push(i.msg);
    const r = v.length === 1;
    n.won = r && Ue(v[0].v);
    n.won &&
      (o.total++,
      n.guided || o.solo++,
      o.recent.unshift({
        ...n,
        level: _e(),
        race: !!a,
      }),
      (o.recent.length = Math.min(12, o.recent.length)),
      a && (a.hits++, (a.nextIn = 880)));
    ne();
    at("merge", Math.min(e, t));
    z(n.won ? "win" : r ? "miss" : "merge");
    n.won && (yt(), a || ot());
  }
  function Ke(e = false, t = 1) {
    const n = h();
    n.won ||
      (e ? (n.path = []) : n.path.length && n.path.splice(Math.max(0, n.path.length - t), t),
      W(),
      X(),
      z("undo"));
  }
  function Ne(e, t) {
    o.time = t;
    a = {
      level: e,
      seconds: t,
      remaining: t * 1e3,
      hits: 0,
      skips: [],
      used: [],
      done: false,
      nextIn: 0,
    };
    a.round = Le(Ce(e, ""));
    fe = performance.now();
    me = -1;
    W();
    X("flip");
    z("start");
  }
  function He() {
    if (!a || y || a.done) return false;
    const e = performance.now(),
      t = Math.max(0, e - fe);
    fe = e;
    a.remaining = Math.max(0, a.remaining - t);
    st();
    return a.remaining <= 0
      ? (tt(), false)
      : a.nextIn > 0 && ((a.nextIn -= t), a.nextIn <= 0)
        ? (ue(), false)
        : true;
  }
  function tt() {
    if (!a || a.done) return;
    a.done = true;
    const e = be(a.level, a.seconds);
    a.best = a.hits > (o.high[e] || 0);
    o.high[e] = Math.max(o.high[e] || 0, a.hits);
    ne();
    z(a.hits ? "win" : "miss");
    it();
  }
  function bt() {
    a = null;
    W();
    X();
  }
  function E() {
    !a || y || a.done || (He(), a.done || qt());
  }
  setInterval(() => {
    a && !y && !a.done && He();
  }, 80);
  function nt() {
    const e = a ? "本轮" : "已完成";
    p("#toolbar").innerHTML =
      u(
        "stats",
        l("trophy", 26) + `<span>${e}</span><b>${a ? a.hits : o.total}</b>题`,
        "score glass",
        "",
        "我的成绩",
      ) +
      "<div>" +
      u(
        "sound",
        l(o.sound ? "speaker" : "quiet"),
        "circle glass",
        "",
        o.sound ? "关闭声音" : "开启声音",
        'aria-pressed="' + o.sound + '"',
      ) +
      u("help", l("help", 24), "circle glass", "", "游戏说明") +
      "</div>";
  }
  function kt() {
    if (
      (nt(), a)
    )
      ((p("#ribbon").innerHTML =
        `<span class="badge">${l("bars", 18)}${Z[a.level]}</span><div id="timer"></div>` +
        u("pause", l("pause", 16) + "暂停", "set")),
        (me = -1),
        st());
    else {
      const e = h();
      p("#ribbon").innerHTML =
        u(
          "difficulty",
          l("bars", 18) + (e.custom ? "难度" : Z[o.level]) + l("down", 16),
          "badge",
          "",
          "选择难度",
        ) +
        '<h2><span class="intro">每张牌用一次，</span>算出 <b>24</b></h2>' +
        u("custom", l("pen", 19) + "自选牌", "set");
    }
  }
  function st() {
    const e = Math.ceil(a.remaining / 1e3);
    if (e === me) return;
    me = e;
    const t = p("#timer");
    t.className = e <= 10 ? "urgent" : "";
    t.innerHTML =
      l("clock") + String(Math.floor(e / 60)).padStart(2, "0") + ":" + String(e % 60).padStart(2, "0");
  }
  function Mt({ s: e, v: t, rank: n }, s, i) {
    const r = K(t),
      f = e === "heart" || e === "diamond",
      g = e === "star",
      j =
        r.length > 6
          ? "tiny"
          : r.length > 4
            ? "small"
            : r.length > 2
              ? "condensed"
              : r.length > 1
                ? "double"
                : "",
      C = l(e, 24),
      A = t[1] === 1 ? r : '<span class="fraction"><b>' + K(G(t[0])) + "</b><b>" + t[1] + "</b></span>";
    return u(
      "pick",
      `<span class="corner">${C}</span><strong class="${j}">${A}</strong><span class="corner tail">${C}</span><span class="order"></span>`,
      "card " + (g ? "wild" : f ? "red" : "ink") + " " + i,
      s,
      "第 " + (s + 1) + " 张牌，" + r,
      `style="--index:${s}" ${v.length === 1 ? "disabled" : ""}`,
    );
  }
  function wt(e, t) {
    p("#hand").innerHTML = v
      .map((n, s) => Mt(n, s, e === "flip" ? "flipping" : e === "deal" ? "dealing" : t === s ? "fusing" : ""))
      .join("");
    p("#operators").innerHTML = Pe.map((n, s) =>
      u("op", l(ut[s], 44), "op op" + s, n, dt[s], v.length === 1 ? "disabled" : ""),
    ).join("");
    se();
    ae();
  }
  function se() {
    for (const [e, t] of pe(".card").entries()) {
      const n = w.indexOf(e);
      t.classList.toggle("selected", n >= 0);
      t.setAttribute("aria-pressed", n >= 0);
      t.classList.toggle("suggested", !!P && (P.i === e || P.j === e) && n < 0);
      t.querySelector(".order").textContent = n >= 0 ? n + 1 : "";
    }
    for (const e of pe(".op")) {
      const t = e.dataset.v === x;
      e.classList.toggle("selected", t);
      e.classList.toggle("suggested", !!P && P.op === e.dataset.v && !x);
      e.setAttribute("aria-pressed", t);
    }
  }
  const We = (e) => (e != null ? N(v[e].v) : "？");
  function ae() {
    const e = p("#guide"),
      [t, n] = w;
    let s = "";
    h().won
      ? (s = `<div class="good">${l("done")} ${v[0].text} = 24</div>`)
      : v.length === 1
        ? (s = `<span class="callout">得到 ${K(v[0].v)}，撤销一步再试试</span>`)
        : w.length || x
          ? (s = `<div class="partial"><b>${We(t)}</b><em>${x || "？"}</em><b>${We(n)}</b></div><span>${x ? (t == null ? "选择第一张牌" : "再选一张牌") : "选择运算符"}</span>`)
          : P
            ? (s = `<span class="callout">${l("lamp", 20)} 试一试　${N(v[P.i].v)} ${P.op} ${N(v[P.j].v)}</span>`)
            : T.length
              ? (s = u("steps", T[T.length - 1] + l("next", 17), "last", "", "查看计算步骤"))
              : (s = `<div class="instruction">${l("hand", 20)}点数字 ${l("right", 17)} 选运算符 ${l("right", 17)} 再点数字</div>`);
    e.innerHTML = s;
  }
  function oe() {
    const t = (T.length || w.length || x || P) && !h().won ? "" : "disabled";
    p("#actions").innerHTML =
      u("undo", l("undo") + "撤销", "tool", "", "撤销", t) +
      u("reset", l("reset") + "重来", "tool", "", "重新计算", t) +
      (a
        ? u("steps", l("cards") + "步骤", "tool")
        : u(h().won ? "won" : "hint", h().won ? l("trophy") + "答案" : l("lamp") + "提示", "tool hint")) +
      u("deal", l("cards", 25) + (a ? "跳过" : "抽新牌"), "gold", "", "", a && h().won ? "disabled" : "");
  }
  function at(e, t) {
    kt();
    wt(e, t);
    oe();
  }
  function yt() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const e = p("#hand").getBoundingClientRect();
    for (let t = 0; t < 38; t++) {
      const n = document.createElement("i"),
        s = Math.PI * 2 * Math.random(),
        i = (0.15 + Math.random() * 0.38) * Math.min(innerWidth, 840);
      if (
        ((n.className = "spark"),
        (n.innerHTML = l("star", 10 + Math.random() * 15)),
        (n.style.cssText =
          "left:" +
          innerWidth / 2 +
          "px;top:" +
          (e.top + e.height / 2) +
          "px;color:" +
          ["#ffdb68", "#79f1f4", "#ff8ccf", "#fff"][t % 4]),
        document.body.append(n),
        !n.animate)
      ) {
        n.remove();
        continue;
      }
      const r = Math.cos(s) * i,
        f = Math.sin(s) * i - 35,
        g = n.animate(
          [
            {
              transform: "scale(.2)",
            },
            {
              transform: "translate(" + r + "px," + f + "px) rotate(150deg)",
              offset: 0.7,
            },
            {
              transform: "translate(" + r * 1.25 + "px," + (f + 65) + "px) scale(.3)",
              opacity: 0,
            },
          ],
          {
            duration: 800 + Math.random() * 500,
            easing: "cubic-bezier(.18,.8,.4,1)",
          },
        );
      g.onfinish = () => n.remove();
    }
  }
  const B = p("#layer"),
    L = (e, t, n = "") => u(e, t, "gold major", n),
    te = (e, t, n = "") => u(e, t, "minor", n),
    ke = (e) => '<ol class="rows">' + e.map((t) => "<li>" + t + "</li>").join("") + "</ol>",
    Me = (e) =>
      '<div class="chips">' + e.map((t, n) => "<b>" + l(xe[n], 12) + t + "</b>").join("") + "</div>";
  function $(e, t, n, s = "close") {
    y || (F = document.activeElement);
    p("#notice").hidden = true;
    y = e;
    De = s;
    p("#game").inert = true;
    B.hidden = false;
    document.body.classList.add("locked");
    B.innerHTML = `<section role="dialog" aria-modal="true" class="dialog ${e}" aria-labelledby="panelTitle"><div class="heading"><h2 id="panelTitle">${t}</h2>${u(s, l("close"), "cross", "", "关闭")}</div><div class="inside">${n}</div></section>`;
    p(".cross").focus({
      preventScroll: true,
    });
  }
  function W() {
    y &&
      ((y = ""),
      (B.hidden = true),
      (B.innerHTML = ""),
      (p("#game").inert = false),
      document.body.classList.remove("locked"),
      F != null &&
        F.isConnected &&
        F.focus({
          preventScroll: true,
        }));
    fe = performance.now();
  }
  function Qe() {
    $(
      "difficulty",
      "选择难度",
      Z.map((e, t) =>
        u(
          "level",
          `<div><strong>${e}</strong><small>${ve[t].length} 组</small><p>${Ge[t]}</p></div>${l(o.level === t && !h().custom ? "done" : "next")}`,
          "levelChoice " + (o.level === t && !h().custom ? "on" : ""),
          t,
        ),
      ).join("") + '<p class="info">切换难度会抽取一组新牌。每组牌都有解。</p>',
    );
  }
  let D = [],
    S = 0;
  function $t() {
    $(
      "custom",
      "自选牌",
      `<p>依次选 4 个数，可以重复。点上方的牌可以修改。</p><div id="slots"></div><div id="keypad">${Array.from(
        {
          length: 13,
        },
        (e, t) => u("num", t + 1, "", t + 1),
      ).join("")}${u("clear", "清空")}</div><div id="customMsg" role="status"></div>${L("use", "开始计算")}`,
    );
    he();
  }
  function he() {
    p("#slots").innerHTML = [0, 1, 2, 3]
      .map((n) =>
        u(
          "slot",
          l(xe[n], 16) + (D[n] || "？"),
          S === n ? "target" : "",
          n,
          "第 " + (n + 1) + " 张牌 " + (D[n] || "未选"),
        ),
      )
      .join("");
    const e = D.filter(Boolean).length === 4,
      t = e && R(D.map(G));
    p("#customMsg").textContent = e
      ? t
        ? "这组牌可以算出 24！"
        : "这组牌算不出 24，点上面的牌换个数吧。"
      : "A 算 1，J、Q、K 分别算 11、12、13。";
    p("#customMsg").className = e ? (t ? "yes" : "warn") : "";
    Be("use").disabled = !t;
  }
  function At() {
    $(
      "help",
      "怎么玩？",
      `<h3>四张牌，一个目标</h3><p>每张牌都要用一次。用加、减、乘、除，把四张牌合成一张 24。花色不影响计算，先算哪两张就相当于先给它们加括号。</p>
 <h3>跟我试一次</h3>${Me([2, 3, 4, 6])}<p>依次点 <b>2、＋、4</b>，两张牌合成 6。再点 <b>6、×、3</b> 得到 18，最后用 18 加上剩下的 6。</p>
 <div class="formula">(2 + 4) × 3 + 6 = 24</div>
 <p>也可以先点两张牌再点运算符。减法和除法按先后顺序算，再点同一张牌可以取消选择。分数如 1/3 表示三分之一。</p>
 <h3>换难度和自选牌</h3><p>牌桌左上角可以选难度，点“自选牌”能输入自己的牌。没有思路就点“提示”，想换一组就点“抽新牌”。</p>
 <p class="info">电脑键盘用 1–4 选择从左到右的牌，用 +、−、*、/ 运算。Z 撤销，R 重来，Esc 关闭窗口。</p>${L("close", "知道了")}`,
    );
  }
  function Je(e = false) {
    const t = h();
    t.guided = true;
    ne();
    let n = t.path.length,
      s,
      i;
    do {
      if (((s = O(t.nums, t.path.slice(0, n))), (i = R(s.items.map((j) => j.v))), i)) break;
      n--;
    } while (n >= 0);
    if (!(i != null && i.length)) return;
    const r = t.path.length - n,
      f = O(t.nums, t.path.slice(0, n).concat(i)),
      g = r ? `<p>按当前结果已经凑不出 24，先撤销 ${r} 步，再试试下面的算法。</p>` : "";
    if (e)
      $(
        "helpSteps",
        "一种解法",
        g +
          Me(t.nums) +
          ke(f.steps) +
          `<div class="formula">${f.items[0].text} = 24</div>` +
          L("try", r ? "退回 " + r + " 步再试" : "我来试试", r),
      );
    else {
      const { i: j, j: C, op: A } = i[0],
        H = N(s.items[j].v),
        c = N(s.items[C].v),
        d = Xe(s.items[j].v, A, s.items[C].v),
        b = f.steps[n + 1],
        m =
          i.length === 1
            ? "就差最后一步了！"
            : b
              ? `试着把这两张牌合成 ${K(d)}，看看剩下的数能不能凑出 24。`
              : "";
      $(
        "hint",
        "下一步提示",
        g +
          `<div class="formula big">${H} ${A} ${c} = ？</div><p>${m}</p>` +
          L("try", r ? "退回 " + r + " 步再试" : "我来试试", r) +
          te("answer", "查看剩余步骤"),
      );
    }
  }
  function Pt(e) {
    const t = h();
    e && t.path.splice(t.path.length - e, e);
    W();
    X();
    P = R(v.map((n) => n.v))[0];
    se();
    ae();
    oe();
  }
  function xt() {
    const e = h();
    $(
      "history",
      "计算步骤",
      Me(e.nums) +
        (T.length ? ke(T) : "<p>还没有计算步骤。先选一张牌试试吧。</p>") +
        (!e.won && T.length && !a ? te("undo", "撤销上一步") : "") +
        L("close", "回到牌桌"),
    );
  }
  function ot() {
    $(
      "victory",
      "成功算出 24！",
      `<div class="award">${l("trophy", 64)}</div><div class="formula">${v[0].text} = 24</div>${ke(T)}${L("deal", l("cards") + "再抽一组")}`,
    );
  }
  function Lt() {
    const e = ee
        .map(
          (n) =>
            "<tr><th>" +
            je(n) +
            "</th>" +
            Z.map((s, i) => "<td>" + (o.high[be(i, n)] ?? "—") + "</td>").join("") +
            "</tr>",
        )
        .join(""),
      t = o.recent
        .map((n) => {
          const s = O(n.nums, n.path);
          return (
            "<li><span>" +
            (n.race ? "挑战" : n.custom ? "自选" : "练习") +
            "</span>" +
            s.items[0].text +
            " = 24</li>"
          );
        })
        .join("");
    $(
      "stats",
      "我的成绩",
      `<div class="statsRow"><div><b>${o.total}</b>累计完成</div><div><b>${o.solo}</b>未看提示</div></div>
 ${t ? '<h3>最近完成的算式</h3><ul class="recents">' + t + "</ul>" : ""}<p class="info">练习进度和记录保存在当前浏览器。完成同一组自选牌会按次数统计。</p>${L("close", "返回")}`,
    );
  }
  let J = 0,
    _ = 60;
  function Ae() {
    const e = (t, n, s, i) =>
      `<div class="opts">${n.map((r, f) => u(t, r, s[f] === i ? "on" : "", s[f])).join("")}</div>`;
    $(
      "raceSetup",
      "限时挑战",
      `<p>算对一组得 1 分，自动抽下一组。可以跳过，不提供提示。自由练习进度会保留。</p>
 <h3>挑战难度</h3>${e("raceLV", Z, [0, 1, 2], J)}<p class="info">${Ge[J]}</p>
 <h3>挑战时长</h3>${e("raceTime", ee.map(je), ee, _)}
 <div class="personal">${l("trophy")} 个人最佳　${o.high[be(J, _)] || 0} 题</div>${L("start", l("play", 18) + "开始挑战")}`,
    );
  }
  function qt() {
    $(
      "pause",
      "挑战暂停",
      `<div class="formula">还剩 ${Math.ceil(a.remaining / 1e3)} 秒</div><p>${Z[a.level]} · 已答对 ${a.hits} 题，跳过 ${a.skips.length} 题。</p>` +
        L("close", l("play", 17) + "继续挑战") +
        te("end", "结束挑战"),
    );
  }
  function it() {
    const e = a,
      t = e.skips.length + (e.round.won ? 0 : 1);
    $(
      "raceEnd",
      e.best ? "刷新了个人纪录！" : "挑战结束",
      `<div class="award">${l("trophy", 64)}</div><div class="formula big">答对 ${e.hits} 题</div><p class="center">${Z[e.level]} · ${je(e.seconds)}　个人最佳 ${o.high[be(e.level, e.seconds)]} 题</p>` +
        (t ? te("skips", "查看未完成的 " + t + " 组牌") : "") +
        L("again", "再挑战一次") +
        te("home", "返回自由练习"),
      "home",
    );
  }
  function Dt() {
    const t = [...a.skips, ...(h().won ? [] : [h().nums])]
      .map((n, s) => `<li><b>${s + 1}</b><span>${n.join("　")}</span>${u("review", "看解法", "", s)}</li>`)
      .join("");
    $("review", "未完成的牌", `<ul class="skips">${t}</ul>` + L("score", "返回成绩"), "score");
  }
  function jt(e) {
    const t = a.skips[e] || h().nums,
      n = O(t, R(t.map(G)));
    $(
      "reviewHand",
      "一种解法",
      Me(t) + ke(n.steps) + `<div class="formula">${n.items[0].text} = 24</div>` + L("skips", "返回列表"),
      "skips",
    );
  }
  function V(e, t) {
    if (((p("#notice").hidden = true), !y && a && !He())) return;
    const n = Number(t);
    switch (e) {
      case "pick":
        mt(n);
        break;
      case "op":
        vt(t);
        break;
      case "undo":
        Ke();
        break;
      case "reset":
        Ke(true);
        break;
      case "deal":
        (!a || !h().won) && ue(null, !!a);
        break;
      case "steps":
        xt();
        break;
      case "won":
        ot();
        break;
      case "difficulty":
        Qe();
        break;
      case "level":
        n === o.level && !h().custom ? W() : ((o.level = n), ue());
        break;
      case "sound":
        o.sound = !o.sound;
        nt();
        ne();
        o.sound ? z("tick") : M == null || M.pause();
        Te(o.sound ? "声音已开启" : "声音已关闭");
        break;
      case "stats":
        Lt();
        break;
      case "help":
        At();
        break;
      case "custom":
        D = [];
        S = 0;
        $t();
        break;
      case "slot":
        S = n;
        he();
        break;
      case "num":
        D[S] = n;
        S = [0, 1, 2, 3].find((i) => !D[i]) ?? (S + 1) % 4;
        z("tick");
        he();
        break;
      case "clear":
        D = [];
        S = 0;
        he();
        break;
      case "use":
        Ye(D) && R(D.map(G)) && ue(D.slice());
        break;
      case "hint":
        Je();
        break;
      case "answer":
        Je(true);
        break;
      case "try":
        Pt(n);
        break;
      case "race":
        a ? E() : ((J = o.level), (_ = o.time), Ae());
        break;
      case "raceLV":
        J = n;
        Ae();
        break;
      case "raceTime":
        _ = n;
        Ae();
        break;
      case "start":
        Ne(J, _);
        break;
      case "again":
        Ne(a.level, a.seconds);
        break;
      case "pause":
        E();
        break;
      case "practice":
        a ? E() : Qe();
        break;
      case "end":
        tt();
        break;
      case "home":
        bt();
        break;
      case "score":
        it();
        break;
      case "skips":
        Dt();
        break;
      case "review":
        jt(n);
        break;
      case "close":
        W();
        document.hidden && E();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    var i;
    if (e.target === B && y) {
      V(De);
      return;
    }
    const t = e.target.closest("button");
    if (!t || t.disabled || (y && !B.contains(t))) return;
    const { act: n, v: s } = t.dataset;
    V(n, s);
    !e.detail &&
      !y &&
      !t.isConnected &&
      ((i = Be(n, s)) == null ||
        i.focus({
          preventScroll: true,
        }));
  });
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
    if (e.key === "Escape") {
      y ? V(De) : a ? E() : (ze(), se(), ae(), oe());
      return;
    }
    if (y) {
      if (e.key === "Tab") {
        const s = pe("#layer button:not(:disabled)");
        ((e.shiftKey && document.activeElement === s[0]) ||
          (!e.shiftKey && document.activeElement === s[s.length - 1])) &&
          (e.preventDefault(), s[e.shiftKey ? s.length - 1 : 0].focus());
      }
      return;
    }
    const t = e.key.toLowerCase();
    /^[1-4]$/.test(t) && V("pick", Number(t) - 1);
    const n = {
      "+": "+",
      "-": "−",
      "−": "−",
      "*": "×",
      x: "×",
      "/": "÷",
    }[t];
    n && (e.preventDefault(), V("op", n));
    t === "z" && V("undo");
    t === "r" && V("reset");
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (M == null || M.pause(), E());
  });
  window.addEventListener("pagehide", E);
  X("deal");
  qe || Te("当前浏览器可能无法保存成绩");
})();
