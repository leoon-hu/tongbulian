(() => {
  const x = [10, 6, 7, 8, 9, 10, 11, 12, 14, 15, 18, 20, 30, 40, 50, 60, 80, 100, 37, 46, 58, 69, 83, 97].map(
    (e, t) => ({
      target: e,
      pairs: [8, 8, 8, 10, 10, 12][t % 6],
    }),
  );
  function ve(e) {
    let t = e >>> 0;
    return (r) => {
      t = (t + 2654435769) >>> 0;
      let s = Math.imul(t ^ (t >>> 16), 569420461);
      s = Math.imul(s ^ (s >>> 15), 1935289751);
      return Math.floor((((s ^ (s >>> 15)) >>> 0) * r) / 4294967296);
    };
  }
  function ge(e, t, r, s) {
    const o = e.length,
      i = e.slice();
    let u = i.slice(),
      M = 1 / 0;
    for (let C = 0; C < 48; C++) {
      if (C === 47 && s) {
        const c = e.map((p, N) => N).sort((p, N) => e[p] - e[N]);
        c.forEach((p, N) => {
          i[p] = e[c[(N + (o >> 1)) % o]];
        });
      } else
        for (let c = o - 1; c > 0; --c) {
          const p = r(c + 1),
            N = i[p];
          i[p] = i[c];
          i[c] = N;
        }
      let k = 0;
      for (let c = 0; c < o; ++c) {
        const p = i[c];
        s && p === e[c] && (k += 4096);
        c % 4 && (k += p === i[c - 1] ? 16 : p + i[c - 1] === t ? 2 : 0);
        c >= 4 && (k += p === i[c - 4] ? 16 : p + i[c - 4] === t ? 2 : 0);
        c >= 4 && c % 4 && p === i[c - 5] && k++;
        c >= 4 && c % 4 !== 3 && p === i[c - 3] && k++;
      }
      if ((k < M && ((u = i.slice()), (M = k)), !M)) break;
    }
    return u;
  }
  function be(e, t, r = 1) {
    if (!Number.isInteger(e) || e < 5 || e > 100 || ![8, 10, 12].includes(t))
      throw new RangeError("目标数应为 5 至 100 的整数，棋盘可选 8、10 或 12 对。");
    const s = ve(r),
      o = [];
    let i = t,
      u = e >> 1;
    for (; i > 0;) {
      const M = Math.min(i, u);
      for (let C = 0; C < M; ++C) {
        const k = Math.floor((C * u) / M),
          c = Math.floor(((C + 1) * u) / M),
          p = 1 + k + s(c - k);
        o.push(p, e - p);
      }
      i -= M;
      u = (e - 1) >> 1;
    }
    return ge(o, e, s, false);
  }
  function Ae(e, t = 1) {
    if (e.length < 2) return e.slice();
    const r = (2 * e.reduce((s, o) => s + o, 0)) / e.length;
    return ge(e, r, ve(t), true);
  }
  const select = (e) => document.querySelector(e),
    O = (e) => Array.from(document.querySelectorAll(e)),
    m = {
      audio:
        '<svg class="ic audio" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h4l6-5v18l-6-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q6 7 0 14"/></svg>',
      mute: '<svg class="ic mute" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M2 8h4l6-5v18l-6-5H2z" fill="currentColor"/><path d="M16 9l6 6m0-6-6 6"/></svg>',
      star: '<svg class="ic star" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M10.2 2.9q1.8-3.1 3.6 0l2.1 4.6 5.2.8q2.8.4.9 2.5l-4 4 1.1 5.1q.5 3.2-2.1 1.7l-5-2.6-5 2.6q-2.6 1.5-2.1-1.7L6 14.8l-4-4Q.1 8.7 2.9 8.3l5.2-.8z" fill="#ffcb24" stroke="#ff9e20" stroke-width="1.3"/><path d="m4.5 10 5-1L12 4" stroke="#fffbbd" stroke-width="2.1"/><path d="m6.8 19 5.2-4 5.2 4" stroke="#ffae23" fill="#ffae23"/></svg>',
      x: '<svg class="ic x" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="m5 5 14 14m0-14L5 19" stroke-width="3"/></svg>',
      clock:
        '<svg class="ic clock" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M10 2h4m-2 0v3m6 2 2-2"/><circle cx="12" cy="13" r="8.5" fill="#dbfffd"/><path d="M12 8v5l3 2" stroke="#ff714c" stroke-width="2.5"/></svg>',
      down: '<svg class="ic down" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path stroke-width="3.5" d="m5 9 7 7 7-7"/></svg>',
      go: '<svg class="ic go" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M4 12h16m-7-7 7 7-7 7" stroke-width="3"/></svg>',
      pause:
        '<svg class="ic pause" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M8 5v14m8-14v14" stroke-width="5"/></svg>',
      hint: '<svg class="ic hint" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M9 16C9 13 5 13 5 8a7 7 0 1 1 14 0c0 5-4 5-4 8" fill="#ffeb63" stroke="#ffdc64"/><path d="M10 18h4m-3 3h2" stroke="#fffbd2" stroke-width="2.9"/><path d="M12 15v-4l-3-3m3 3 3-3" stroke="#ef8b14" stroke-width="1.8"/></svg>',
      hear: '<svg class="ic hear" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M2 14v-1a10 10 0 0 1 20 0v2" stroke-width="3" stroke="#c4fbff"/><rect x="1" y="11" width="7" height="10" rx="3" fill="#ffbd28" stroke="#fffac2"/><rect x="16" y="11" width="7" height="10" rx="3" fill="#ffbd28" stroke="#fffac2"/></svg>',
    },
    we = {
      voice: "./audio/9c7508c489.mp3",
      pop1: "./audio/6fe04c0dbb.mp3",
      pop2: "./audio/dbe5a99fc7.mp3",
      pop3: "./audio/7a26c97b75.mp3",
      pop4: "./audio/2583b2d3b1.mp3",
      tap: "./audio/63c07fa716.mp3",
      miss: "./audio/56050ca318.mp3",
      hint: "./audio/9615ec5a18.mp3",
      shuffle: "./audio/8a9e92581e.mp3",
      win: "./audio/80c40f43dd.mp3",
    },
    z = select("#field"),
    y = select("#mask"),
    L = select("#modal"),
    b = select("#voice"),
    D = select("#fx"),
    J = select("#app"),
    ke = "aqua.sum.game.v1",
    te = matchMedia("(prefers-reduced-motion:reduce)"),
    f = (e, t, r = "", s = "") => `<button data-cmd="${e}" data-value="${s}" class="${r}">${t}</button>`,
    Ne = ["泡泡浅滩", "珊瑚花园", "海星沙洲", "深海宝藏"],
    re = () => Math.floor(Math.random() * 2147483646) + 2;
  let a = {
    mode: "adventure",
    level: 0,
    saves: [],
    practice: null,
    best: x.map(() => 0),
    sound: true,
    records: {},
  };
  function de(e) {
    if (
      !e ||
      !Array.isArray(e.cells) ||
      ![8, 10, 12].includes(e.pairs) ||
      e.cells.length !== e.pairs * 2 ||
      !Number.isInteger(e.target) ||
      e.target < 5 ||
      e.target > 100 ||
      !Array.isArray(e.logs) ||
      !Array.isArray(e.errors)
    )
      return false;
    const t = e.cells.filter(Boolean).map((r) => r.n);
    return (
      t.length % 2 === 0 &&
      t.every(
        (r) =>
          Number.isInteger(r) &&
          r > 0 &&
          r < e.target &&
          t.filter((s) => s === r).length === t.filter((s) => s === e.target - r).length &&
          (2 * r !== e.target || t.filter((s) => s === r).length % 2 === 0),
      )
    );
  }
  var me, he;
  try {
    const e = JSON.parse(localStorage.getItem(ke));
    e &&
      x[e.level] &&
      ((me = e.best) == null ? undefined : me.length) === 24 &&
      (he = e.saves) != null &&
      he.every((t, r) => !t || (de(t) && t.target === x[r].target && t.pairs === x[r].pairs)) &&
      ["practice", "adventure"].includes(e.mode) &&
      (!e.practice || de(e.practice)) &&
      e.records &&
      (a = e);
  } catch {}
  let h = a.mode,
    n = null,
    g = null,
    H = [],
    ue,
    F,
    $ = 0,
    v = 6e4,
    S,
    j = "",
    T = true,
    fe = false,
    Q = 0;
  const d = () => h === "speed",
    R = () => n.cells.filter(Boolean),
    _ = () => !d() && !R().length;
  function G(e) {
    const t = select("#notice");
    t.textContent = e;
    t.classList.add("show");
    clearTimeout(ue);
    ue = setTimeout(() => t.classList.remove("show"), 1600);
  }
  function A() {
    try {
      localStorage.setItem(ke, JSON.stringify(a));
    } catch {
      fe || ((fe = true), G("浏览器未开启存档，本次进度仅在当前页面保留。"));
    }
  }
  function w(e) {
    !a.sound || !b.paused || ((D.src = we[e]), D.play().catch(() => {}));
  }
  function Te() {
    if (!b.paused) {
      b.pause();
      return;
    }
    D.pause();
    b.src = we.voice;
    b.play().catch(() => G("请允许浏览器播放声音。"));
  }
  for (const e of ["play", "pause", "ended"])
    b.addEventListener(e, () => {
      for (const t of O("[data-cmd=hear]"))
        (t.classList.toggle("playing", !b.paused),
          (t.querySelector("span").textContent = b.paused ? "听玩法" : "停止"));
    });
  function ye(e) {
    const t = (e[0] + e[4]) % 4;
    return e.map((r, s) => ({
      n: r,
      id: s + 1,
      c: [1, 2, 3, 0, 3, 0, 1, 2, 2, 3, 0, 1, 0, 1, 2, 3, 1, 0, 3, 2, 3, 2, 1, 0][s] ^ t,
    }));
  }
  function se(e, t, r = false) {
    return {
      target: e,
      pairs: t,
      cells: ye(be(e, t, r ? 1 : re())),
      combo: 0,
      high: 0,
      total: 0,
      miss: 0,
      hints: 0,
      logs: [],
      errors: [],
    };
  }
  function ne() {
    y.hidden ||
      (b.pause(),
      (y.hidden = true),
      (J.inert = false),
      document.body.classList.remove("locked"),
      (L.innerHTML = ""),
      (j = ""),
      S != null &&
        S.isConnected &&
        !S.disabled &&
        S.focus({
          preventScroll: true,
        }));
  }
  function B(e, t, r = "window", s = true) {
    d() && ce();
    y.hidden && (S = document.activeElement);
    j = r;
    J.inert = true;
    y.hidden = false;
    document.body.classList.add("locked");
    L.className = r;
    L.innerHTML = `<div class="cap"><h2 id="heading">${e}</h2>${s ? '<button class="exit" data-cmd="close" aria-label="关闭">' + m.x + "</button>" : ""}</div>${t}`;
    L.scrollTop = 0;
    L.focus({
      preventScroll: true,
    });
  }
  function ae() {
    j === "result" || j === "timesup" || j === "pause" || (ne(), _() ? le() : d() && (v <= 0 ? X() : V()));
  }
  function Be() {
    select("#level").classList.remove("urgent");
    for (const e of O("[data-tab]")) e.setAttribute("aria-pressed", String(e.dataset.tab === h));
    select("#sound").innerHTML = a.sound ? m.audio : m.mute;
    select("#sound").setAttribute("aria-label", a.sound ? "关闭音效" : "开启音效");
    select("#level").innerHTML = d()
      ? m.clock + '<span id="time">60 秒</span>'
      : (h === "adventure" ? "第 " + (a.level + 1) + " 关" : "自由练习") + m.down;
    select("#level").setAttribute(
      "aria-label",
      d() ? "暂停挑战" : h === "adventure" ? "打开关卡地图" : "练习设置",
    );
    select("#target").textContent = n.target;
    select(".goal").classList.toggle("triple", n.target === 100);
    select("#tools button[data-cmd=hint]").innerHTML = d()
      ? m.pause + "<span>暂停</span>"
      : m.hint + "<span>提示</span>";
    J.dataset.mode = h;
    J.dataset.rows = n.pairs / 2;
  }
  function xe() {
    d()
      ? ((select("#score").textContent = "已消 " + n.total + " 对"), W())
      : ((select("#score").innerHTML = `${n.total} <small>/ ${n.pairs} 对</small>`),
        (select(".track i").style.width = (n.total / n.pairs) * 100 + "%"));
  }
  function P(e, t = "") {
    const r = select("#message");
    r.innerHTML = e;
    r.className = t;
  }
  function ie() {
    P("点两个数，凑成 <b>" + n.target + "</b>");
  }
  function oe() {
    z.innerHTML = n.cells.map((e, t) => `<div class="slot" data-slot="${t}"></div>`).join("");
    z.style.setProperty("--rows", n.pairs / 2);
    for (const [e, t] of n.cells.entries()) {
      if (!t) continue;
      const r = document.createElement("button");
      r.className = "tile c" + t.c;
      r.dataset.id = t.id;
      r.dataset.value = t.n;
      r.setAttribute("aria-pressed", "false");
      r.textContent = t.n;
      z.children[e].append(r);
    }
    E();
  }
  function I(e) {
    return z.querySelector('[data-id="' + e + '"]');
  }
  function E() {
    for (const e of R()) {
      let t = I(e.id);
      t && (t.setAttribute("aria-pressed", String(e.id === g)), t.classList.toggle("lit", H.includes(e.id)));
    }
  }
  function U(e, t) {
    Q++;
    clearInterval(F);
    $ = 0;
    ne();
    b.pause();
    n = t;
    h = e;
    T = true;
    g = null;
    H = [];
    d() ? (v = 6e4) : ((a.mode = h), h === "practice" ? (a.practice = n) : (a.saves[a.level] = n));
    Be();
    xe();
    ie();
    oe();
    A();
    d() && V();
    _() && le();
  }
  function K(e, t = false) {
    const r = x[e];
    a.level = e;
    U("adventure", (!t && a.saves[e]) || se(r.target, r.pairs, e === 0 && !a.saves[0]));
  }
  function q(e, t, r = 230, s = {}) {
    return te.matches || !(e != null && e.animate)
      ? null
      : e.animate(t, {
          duration: r,
          easing: "ease-out",
          ...s,
        });
  }
  function Se(e) {
    if (te.matches || !e.animate) return;
    const t = e.getBoundingClientRect(),
      r = e.cloneNode(true);
    r.removeAttribute("data-id");
    r.removeAttribute("aria-pressed");
    r.disabled = true;
    r.setAttribute("aria-hidden", "true");
    r.style.cssText = `position:fixed;top:${t.top}px;left:${t.left}px;width:${t.width}px;height:${t.height}px;pointer-events:none;z-index:10;font-size:${getComputedStyle(e).fontSize};--b:${z.offsetWidth}px`;
    document.body.append(r);
    q(
      r,
      [
        {
          transform: "scale(1)",
        },
        {
          transform: "scale(1.07)",
          filter: "brightness(1.36)",
          offset: 0.31,
        },
        {
          transform: "scale(.12)",
          opacity: 0,
        },
      ],
      236,
    ).onfinish = () => r.remove();
    for (let s = 0; s < 8; s++) {
      const o = document.createElement("i"),
        i = (Math.PI * s) / 4,
        u = t.width * (0.48 + Math.random() * 0.26);
      o.className = "drop";
      o.style.left = t.left + t.width / 2 + "px";
      o.style.top = t.top + t.height / 2 + "px";
      o.style.width = o.style.height = 5 + Math.random() * 11 + "px";
      document.body.append(o);
      q(
        o,
        [
          {
            transform: "scale(.35)",
          },
          {
            opacity: 1,
            offset: 0.42,
          },
          {
            transform: `translate(${Math.cos(i) * u}px,${Math.sin(i) * u - 9}px) scale(.8)`,
            opacity: 0,
          },
        ],
        405,
        {
          delay: 65,
          fill: "both",
        },
      ).onfinish = () => o.remove();
    }
  }
  function ze() {
    const e = new Map(R().map((t) => [t.id, I(t.id).getBoundingClientRect()]));
    for (let t = 0; t < 4; t++) {
      let r = n.cells.length - 4 + t;
      for (let s = r; s >= 0; s -= 4) {
        const o = n.cells[s];
        if (o) {
          if (s !== r) {
            n.cells[r] = o;
            n.cells[s] = null;
            const i = I(o.id);
            z.children[r].append(i);
            const u = e.get(o.id).top - i.getBoundingClientRect().top;
            q(
              i,
              [
                {
                  transform: "translateY(" + u + "px)",
                },
                {
                  transform: "translateY(0)",
                },
              ],
              198,
              {
                delay: 80,
                fill: "backwards",
              },
            );
          }
          r -= 4;
        }
      }
    }
  }
  function Ee(e, t) {
    for (const r of [e, t]) {
      const s = I(r.id);
      Se(s);
      s.remove();
      n.cells[n.cells.indexOf(r)] = null;
    }
    if (
      ((g = null),
      (H = []),
      E(),
      n.total++,
      n.combo++,
      (n.high = Math.max(n.high, n.combo)),
      n.logs.push([e.n, t.n]),
      w("pop" + Math.min(4, n.combo)),
      P(
        `${e.n} + ${t.n} = ${n.target} <em>${n.combo > 1 ? n.combo + " 连击！" : "答对啦！"}</em>`,
        "correct",
      ),
      q(
        select("#buddy"),
        [
          {
            transform: "translateY(0)",
          },
          {
            transform: "translateY(-8px) rotate(5deg)",
          },
          {
            transform: "translateY(0)",
          },
        ],
        410,
      ),
      ze(),
      xe(),
      R().length)
    )
      A();
    else {
      const r = Q;
      T = false;
      !d() && h === "adventure" && (a.best[a.level] = Math.max(a.best[a.level], Me()));
      A();
      setTimeout(
        () => {
          if (r === Q)
            if (((T = true), d())) {
              if (v <= 0) return;
              n.cells = ye(be(n.target, 8, re()));
              oe();
            } else (w("win"), le());
        },
        te.matches ? 85 : 445,
      );
    }
  }
  function $e(e) {
    if (!T || !y.hidden || _()) return;
    if (d() && $ && performance.now() >= $) {
      X();
      return;
    }
    const t = n.cells.find((s) => (s == null ? undefined : s.id) === e);
    if (!t) return;
    if (((H = []), g === e)) {
      g = null;
      E();
      ie();
      w("tap");
      return;
    }
    if (g === null) {
      g = t.id;
      E();
      w("tap");
      P(t.n + " + <b>?</b> = " + n.target, "sum");
      return;
    }
    const r = n.cells.find((s) => (s == null ? undefined : s.id) === g);
    if (r) {
      if (r.n + t.n === n.target) {
        Ee(r, t);
        return;
      }
      n.miss++;
      n.combo = 0;
      n.errors.push([r.n, t.n]);
      n.errors.length > 12 && n.errors.shift();
      P(
        `${r.n} + ${t.n} = ${r.n + t.n} <em>${r.n + t.n > n.target ? "大了" : "小了"}，再试试</em>`,
        "incorrect",
      );
      g = null;
      E();
      w("miss");
      for (const s of [t, r])
        q(
          I(s.id),
          [
            {
              transform: "translateX(0)",
            },
            {
              transform: "translateX(-6px)",
              filter: "brightness(.8)",
            },
            {
              transform: "translateX(5px)",
            },
            {
              transform: "translateX(0)",
            },
          ],
          275,
        );
      A();
    }
  }
  function Ie() {
    if (d()) {
      Z();
      return;
    }
    const e = R();
    if (!e.length) return;
    const t = e.find((s) => s.id === g) || e[0],
      r = e.find((s) => s.id !== t.id && s.n === n.target - t.n);
    r &&
      (n.hints++, (H = [t.id, r.id]), E(), P(`${n.target} − ${t.n} = <b>${r.n}</b>`, "sum"), w("hint"), A());
  }
  function qe() {
    if (!T || _()) return;
    const e = R(),
      t = Ae(
        e.map((i) => i.n),
        re(),
      ),
      r = t.map(
        (i) =>
          e.splice(
            e.findIndex((u) => u.n === i),
            1,
          )[0],
      );
    let s = 0;
    if (!n.cells.filter(Boolean).some((i, u) => i.n !== t[u])) {
      G("剩下的数字可以直接配对啦！");
      return;
    }
    n.cells = n.cells.map((i) => (i ? r[s++] : null));
    g = null;
    H = [];
    w("shuffle");
    oe();
    ie();
    for (let i of O("#field .tile"))
      q(
        i,
        [
          {
            opacity: 0.3,
            transform: "scale(.7) rotate(-9deg)",
          },
          {
            opacity: 1,
            transform: "none",
          },
        ],
        270,
      );
    A();
  }
  function Me() {
    return 1 + +!n.miss + +!n.hints;
  }
  function Ce(e) {
    return (
      '<span class="stars">' +
      [0, 1, 2].map((t) => '<i class="' + (t < e ? "got" : "") + '">' + m.star + "</i>").join("") +
      "</span>"
    );
  }
  function pe() {
    const e = a.best.reduce((r, s) => r + s, 0);
    let t =
      '<div class="row total">' +
      m.star +
      " 已得 " +
      e +
      " / 72 颗星 · 通过 " +
      a.best.filter(Boolean).length +
      " 关</div>";
    for (const [r, s] of Ne.entries()) {
      t += `<h3>${s} <small>${["10 以内", "20 以内", "整十目标", "百以内进阶"][r]}</small></h3><div class="levels">`;
      for (let o = 6 * r; o < 6 * r + 6; o++) {
        const i = x[o],
          u = a.saves[o];
        t += f(
          "enter",
          `<strong>${o + 1}</strong><span>凑 ${i.target}</span>${a.best[o] ? Ce(a.best[o]) : "<small>" + (u != null && u.total ? "继续" : i.pairs + " 对") + "</small>"}`,
          "levelcell " + (o === a.level ? "current" : ""),
          o,
        );
      }
      t += "</div>";
    }
    B("闯关地图", t, "map");
  }
  function ee(e) {
    var s, o;
    const t = e ? a.speedTarget || 10 : ((s = a.practice) == null ? undefined : s.target) || 10,
      r = e ? 8 : ((o = a.practice) == null ? undefined : o.pairs) || 8;
    B(
      e ? "60 秒挑战" : "自由练习",
      `<p>${e ? "60 秒内尽量多消几对，清空就换新盘。每个目标数单独记录成绩。" : "输入 5 到 100 的整数，练习你想凑的数。"}</p>
 <label for="custom">目标数</label><div class="row num">${f("adjust", "−", "adjust", -1)}<input id="custom" aria-label="目标数" type="text" maxlength="3" inputmode="numeric" value="${t}" autocomplete="off">${f("adjust", "+", "adjust", 1)}</div>
 <div class="presets">${[5, 10, 15, 20, 50, 100].map((i) => f("preset", i, "", i)).join("")}</div>
 <div class="error" id="error" role="alert"></div>
 ${e ? '<div class="row total" id="record"></div>' : '<label>棋盘大小</label><div class="sizes">' + [8, 10, 12].map((i) => f("size", i + " 对", i === r ? "on" : "", i)).join("") + "</div>"}
 <div class="group">${!e && a.practice && a.practice.cells.some(Boolean) ? f("continuePractice", "继续上次", "plain") : ""}${f("start", e ? "开始挑战" : "开始新练习", "primary", +e)}</div>`,
      e ? "rush" : "custom",
    );
    select("#custom").oninput = Y;
    Y();
  }
  function Y() {
    const e = select("#custom").value.normalize("NFKC").trim(),
      t = /^\d+$/.test(e) ? Number(e) : 0,
      r = t >= 5 && t <= 100;
    select("#error").textContent = r ? "" : "请填入 5 到 100 之间的整数。";
    for (let s of O(".presets button")) s.classList.toggle("on", Number(s.dataset.value) === t);
    select("#record") &&
      (select("#record").textContent = r ? "凑 " + t + " 的最高纪录为 " + (a.records[t] || 0) + " 对" : "");
    return r ? t : null;
  }
  function Le(e) {
    const t = Y();
    if (!t) return;
    const r = e ? 8 : Number(select(".sizes .on").dataset.value);
    e && (a.speedTarget = t);
    w("shuffle");
    U(e ? "speed" : "practice", se(t, r));
  }
  function He() {
    if (h === "adventure") {
      K(a.level, true);
      return;
    }
    U(h, se(n.target, n.pairs));
  }
  function Re() {
    B(
      "重新开始？",
      '<p>这一盘将换成新题。已收集的星星都会保留。</p><div class="group">' +
        f("close", "继续玩", "plain") +
        f("restart", "换一盘", "primary") +
        "</div>",
    );
  }
  function Ke() {
    B(
      "怎么玩",
      `<div class="example"><b>6</b> + <b>4</b> = <strong>10</strong></div>
 <h3>找两个数相加</h3><p>如果目标是 10，就点 6 和 4。两个方块可以不相邻，颜色不影响答案。再点一次选中的方块可以取消。</p>
 <h3>连击和星星</h3><p>连续配对就有连击，选错会中断。闯关时清空棋盘得一颗星，没有选错、没有使用提示各加一颗。每关保留最高星数。</p>
 <h3>两种玩法</h3><p>点击关卡名称可以选关。自由练习可以自己定目标数和棋盘大小。换玩法时，这一盘会留着，下次接着玩。</p>
 <div class="group">${f("hear", m.hear + "<span>听玩法</span>", "plain")}${f("close", "我知道了", "primary")}</div>`,
    );
  }
  function je() {
    let e = [...new Set(n.logs.map(([r, s]) => Math.min(r, s) + " + " + Math.max(r, s) + " = " + n.target))];
    const t = [
      ...new Set(
        n.errors.map(
          ([r, s]) =>
            r + " + " + s + " = " + (r + s) + "，换成 " + r + " + " + (n.target - r) + " = " + n.target,
        ),
      ),
    ];
    return (
      `<div class="report"><b>${n.total} 对<small>成功消除</small></b><b>${n.high} 次<small>最高连击</small></b><b>${n.miss} 次<small>选错次数</small></b></div>` +
      (t.length
        ? '<h3>再想一想</h3><div class="mistakes">' +
          t
            .slice(-3)
            .map((r) => "<p>" + r + "</p>")
            .join("") +
          "</div>"
        : "") +
      (e.length && !d()
        ? '<details><summary>看看这盘的凑数方法</summary><div class="matches">' +
          e.map((r) => "<span>" + r + "</span>").join("") +
          "</div></details>"
        : "")
    );
  }
  function le() {
    const e = h === "adventure",
      t = a.level === x.length - 1,
      r = e ? "第 " + (a.level + 1) + " 关通过！" : "清空棋盘啦！";
    B(
      r,
      `<div class="badge">${e ? Ce(Me()) : m.star}</div>${je()}
 <div class="group">${f("restart", "再玩一次", "plain")}${e ? f(t ? "map" : "next", t ? "闯关地图" : "下一关 " + m.go, "primary") : f("practice", "换个目标", "primary")}</div>
 ${f(e ? "map" : "back", e ? "选择其他关卡" : "回到闯关", "under")}`,
      "result",
      false,
    );
  }
  function ce() {
    $ && (v = Math.max(0, $ - performance.now()));
    $ = 0;
    clearInterval(F);
  }
  function W() {
    $ && (v = Math.max(0, $ - performance.now()));
    select("#time") && (select("#time").textContent = Math.ceil(v / 1e3) + " 秒");
    select(".track i").style.width = v / 600 + "%";
    select("#level").classList.toggle("urgent", d() && v <= 1e4);
  }
  function V() {
    if (d()) {
      if ((ne(), clearInterval(F), v <= 0)) {
        X();
        return;
      }
      $ = performance.now() + v;
      W();
      F = setInterval(() => {
        W();
        v <= 0 && X();
      }, 100);
    }
  }
  function Z() {
    if (!(!d() || !y.hidden)) {
      if ((ce(), v <= 0)) {
        X();
        return;
      }
      B(
        "挑战暂停",
        "<p>还剩 " +
          Math.ceil(v / 1e3) +
          " 秒，已经消除了 " +
          n.total +
          ' 对。</p><div class="group">' +
          f("back", "退出挑战", "plain") +
          f("resume", "继续挑战", "primary") +
          "</div>",
        "pause",
        false,
      );
    }
  }
  function X() {
    if (!d() || j === "timesup") return;
    ce();
    v = 0;
    W();
    Q++;
    T = false;
    const e = a.records[n.target] || 0;
    a.records[n.target] = Math.max(e, n.total);
    A();
    w("win");
    B(
      "时间到！",
      `<div class="row total">${m.star}${n.total > e ? "新纪录！ " : ""}凑 ${n.target} 最高 ${a.records[n.target]} 对</div>${je()}
 <div class="group">${f("back", "回到闯关", "plain")}${f("restart", "再挑战一次", "primary")}</div>${f("speed", "更换目标数", "under")}`,
      "timesup",
      false,
    );
  }
  const De = {
    map: pe,
    practice: () => ee(false),
    resume: V,
    help: Ke,
    close: ae,
    hear: Te,
    hint: Ie,
    shuffle: qe,
    again: Re,
    restart: He,
    start: Le,
    audio() {
      a.sound = !a.sound;
      D.pause();
      Pe();
      a.sound && w("tap");
      A();
      G(a.sound ? "音效已开启" : "音效已关闭，仍可听玩法");
    },
    size(e) {
      for (const t of O(".sizes button")) t.classList.toggle("on", Number(t.dataset.value) === e);
    },
    adjust(e) {
      select("#custom").value = Math.min(100, Math.max(5, Number(select("#custom").value || 0) + e || 5));
      Y();
    },
    preset(e) {
      select("#custom").value = e;
      Y();
    },
    continuePractice: () => U("practice", a.practice),
    level() {
      d() ? Z() : h === "practice" ? ee(false) : pe();
    },
    enter: (e) => {
      var t;
      return K(e, ((t = a.saves[e]) == null ? undefined : t.total) === x[e].pairs);
    },
    next: () => {
      var e;
      return K(
        a.level + 1,
        ((e = a.saves[a.level + 1]) == null ? undefined : e.total) === x[a.level + 1].pairs,
      );
    },
    back() {
      K(a.level);
    },
  };
  function Pe() {
    select("#sound").innerHTML = a.sound ? m.audio : m.mute;
    select("#sound").setAttribute("aria-label", a.sound ? "关闭音效" : "开启音效");
  }
  document.addEventListener("click", (e) => {
    if ((select("#notice").classList.remove("show"), e.target === y)) {
      ae();
      return;
    }
    const t = e.target.closest("button");
    if (!t || t.disabled || (!y.hidden && !L.contains(t))) return;
    if (t.matches("#field .tile")) {
      b.pause();
      $e(+t.dataset.id);
      return;
    }
    const r = t.dataset.cmd;
    !r ||
      (!T && y.hidden) ||
      (r !== "hear" && b.pause(),
      ["help", "enter", "next", "map", "close", "again", "speed", "practice"].includes(r) && w("tap"),
      De[r](Number(t.dataset.value || 0)));
  });
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!y.hidden) {
      if (e.key === "Escape") {
        j === "pause" ? V() : ae();
        return;
      }
      if (e.key === "Enter" && e.target.id === "custom") {
        e.preventDefault();
        Le(j === "rush");
        return;
      }
      if (e.key === "Tab") {
        const r = L.querySelectorAll("button,input,summary"),
          s = r[r.length - 1];
        (document.activeElement === L || document.activeElement === (e.shiftKey ? r[0] : s)) &&
          (e.preventDefault(), (e.shiftKey ? s : r[0]).focus());
      }
      return;
    }
    if ((e.key === "Escape" && (g !== null ? $e(g) : d() && Z()), !e.target.matches("#field .tile"))) return;
    const t = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -4,
      ArrowDown: 4,
    }[e.key];
    if (t) {
      e.preventDefault();
      for (let r = +e.target.parentNode.dataset.slot + t; r >= 0 && r < n.cells.length; r += t)
        if (n.cells[r]) {
          I(n.cells[r].id).focus();
          break;
        }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (b.pause(), D.pause(), d() && Z());
  });
  h === "practice" && a.practice ? U("practice", a.practice) : K(a.level);
})();
