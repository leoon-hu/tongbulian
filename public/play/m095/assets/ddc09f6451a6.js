(() => {
  const Ot = {},
    d = (t) => document.querySelector(t),
    x = (t) => Array.from(document.querySelectorAll(t)),
    L = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, n) => n,
      ),
    B = (t) => Ot[t] || "./" + t,
    Ft = {
      tower:
        '<path fill="#fa6954" d="M8.5 3h7v8h-7z"/><path fill="#ffcc3e" d="M4 12h7.5v8H4z"/><path fill="#46c0fa" d="M12.5 12H20v8h-7.5z"/>',
      cube: '<path fill="#5ad9ae" d="m12 2 9 5v10l-9 5-9-5V7z"/><path fill="#7bc9ff" d="m3 7 9 5v10l-9-5z"/><path fill="#fff396" d="m3 7 9 5 9-5-9-5z"/>',
      calc: '<rect x="3" y="2" width="18" height="20" rx="4" fill="#ffac4b"/><rect x="6" y="5" width="12" height="5" rx="2" fill="#fff"/><path stroke="#894122" d="M7 16h4m-2-2v4m5-2h3"/>',
      star: '<path stroke="#de8611" fill="#ffcd21" d="M12 2 15 8.1l6.9 1-5 4.9 1.2 7-6.1-3.3L5.8 21 7 14 2 9.1l6.9-1Z"/><path stroke="#fff8bb" d="m10 9 2-4"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9q2.6 3 0 6m3-9q5 6 0 12"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      hint: '<path d="M9 17c0-4-4-5-4-9a7 7 0 0 1 14 0c0 4-4 5-4 9Z" fill="#ffc925" stroke="#ce7d11"/><path d="M8 9q0-3 3-4" stroke="#fffad5"/><path d="M9.5 20h5M11 22h2" stroke="#735441"/>',
      redo: '<path d="M4 9a8.5 8.5 0 1 1 .6 7M4 4v6h6"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      go: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      ok: '<path d="m4 12 5 5L20 6"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      pin: '<path d="M5 22V4q4-3 7 0t8 0v10q-4 3-8 0t-7 0" fill="#fa6c55" stroke="#be4b37"/>',
      swap: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
      bin: '<path d="M4 6h16M9 3h6M6 6l1 15h10l1-15M10 10v6m4-6v6"/>',
      edit: '<path d="M4 15 16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
      hand: '<path d="m9 13-3-2c-2-1-4 1-2 3l5 6c2 2 8 2 10-1 1-2 1-6 1-8L13 8V4a2 2 0 0 0-4 0z" fill="#fff"/><path d="M5 4H3M17 4h2"/>',
    },
    u = (t) =>
      `<svg class="ic ${t}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${Ft[t]}</svg>`;
  function c(t, e, n = "", o = "", r = "", i = "") {
    return `<button type="button" data-act="${t}" data-v="${o}" class="${n}" ${r ? 'aria-label="' + r + '"' : ""} ${i}>${e}</button>`;
  }
  const Et = ["积木塔", "搭数字", "加减法"],
    Jt = [10, 20, 100],
    Ht = ["tower", "cube", "calc"],
    St = "tinyblocks.home.2",
    A = d("#voice"),
    Y = d("#fx"),
    W = d("#veil"),
    P = d("article"),
    ft = d("#stage"),
    jt = d("#desk");
  let l = {
    sound: true,
    stars: [0, 0, 0],
    bests: [0, 0, 0],
    last: [null, null, null],
    limits: [20, 100, 20],
    mode: 0,
    rounds: [null, null, null],
    free: true,
    loose: [2, 3],
  };
  var Lt, Tt;
  try {
    const t = JSON.parse(localStorage.getItem(St));
    ((Lt = t == null ? undefined : t.limits) == null ? undefined : Lt.length) === 3 &&
      ((Tt = t.rounds) == null ? undefined : Tt.length) === 3 &&
      (l = t);
  } catch {}
  let a = l.mode,
    s = null,
    w = "",
    Q = null,
    R = 0,
    Ct = 0,
    rt = 0,
    qt = 0,
    pt = 0;
  const v = () => a === 1 && l.free,
    T = () => l.limits[a],
    U = () => l.stars.reduce((t, e) => t + e, 0);
  function C() {
    l.mode = a;
    try {
      localStorage.setItem(St, JSON.stringify(l));
    } catch {}
  }
  function mt(t) {
    clearTimeout(rt);
    d("output").textContent = t;
    rt = setTimeout(() => (d("output").textContent = ""), 1750);
  }
  function k(t) {
    l.sound && (Y.pause(), (Y.src = B("audio/" + t + ".mp3")), (Y.volume = 0.49), Y.play().catch(() => {}));
  }
  function M() {
    R++;
    clearTimeout(Ct);
    A.onended = A.onerror = null;
    A.pause();
    x(".speaking").forEach((t) => t.classList.remove("speaking"));
  }
  function Z(t, e, n = false) {
    const o = e == null ? undefined : e.classList.contains("speaking");
    if ((M(), o || (!n && !l.sound))) return;
    const r = R,
      i = [].concat(t);
    e == null || e.classList.add("speaking");
    const p = () => {
      R === r && (M(), mt("请再点一次喇叭"));
    };
    function y() {
      if (r !== R) return;
      if (!i.length) {
        M();
        return;
      }
      const $ = i.shift();
      A.src = B("audio/" + (typeof $ == "number" ? "n" + $ : $) + ".mp3");
      A.onended = () => {
        r === R && (Ct = setTimeout(y, 60));
      };
      A.onerror = p;
      A.play().catch(p);
    }
    y();
  }
  const I = (t = "rule", e = "点读") => c("say", u("sound"), "listen", t, e);
  function q(t, e, n) {
    M();
    j();
    w = t;
    clearTimeout(rt);
    d("output").textContent = "";
    W.hidden &&
      ((Q = document.activeElement),
      (d("main").inert = true),
      (W.hidden = false),
      document.body.classList.add("lock"));
    P.innerHTML = c("exit", u("close"), "closeBtn", "", "关闭") + `<h2 id="title">${e}</h2>${n}`;
    P.scrollTop = 0;
    P.focus({
      preventScroll: true,
    });
  }
  function N() {
    M();
    w = "";
    W.hidden = true;
    d("main").inert = false;
    P.innerHTML = "";
    document.body.classList.remove("lock");
    Q == null ||
      Q.focus({
        preventScroll: true,
      });
  }
  function ht() {
    d(".stars").innerHTML = u("star") + "<b>" + (U() > 99 ? "99+" : U()) + "</b>";
    d(".stars").setAttribute("aria-label", "我的星星，共 " + U() + " 颗");
    const t = d("[data-act=sound]");
    t.innerHTML = u(l.sound ? "sound" : "mute");
    t.setAttribute("aria-label", l.sound ? "关闭声音" : "打开声音");
  }
  function Zt() {
    document.body.dataset.mode = a;
    d("nav").innerHTML = Et.map((t, e) =>
      c("mode", u(Ht[e]) + t, "tab", e, "", 'aria-pressed="' + (a === e) + '"'),
    ).join("");
  }
  function zt() {
    const t = v()
      ? '<b class="barTitle">自由搭建</b>'
      : `<div class="progress">${u("pin")}第 ${s.step + 1} / 5 题<span class="pips">${L(5)
          .map(
            (e) =>
              '<i class="' +
              (e < s.step || (e === s.step && s.done)
                ? s.results[e]
                  ? "got"
                  : "skipped"
                : e === s.step
                  ? "at"
                  : "") +
              '"></i>',
          )
          .join("")}</span></div>`;
    d("#info").innerHTML =
      t +
      `<div class="options">${a === 1 ? c("free", u("swap") + (v() ? "目标挑战" : "自由搭建"), "small") : ""}${v() ? "" : c("limit", T() + "以内" + u("down"), "small")}</div>`;
  }
  function At() {
    const t =
        s != null && s.done ? c("record", u("star") + "成绩", "pale") : c("redo", u("redo") + "重来", "pale"),
      e = c("hint", u("hint") + "提示", "sun");
    if (v()) {
      d("#actions").innerHTML =
        c("clear", u("bin") + "清空", "pale") +
        c("set", u("edit") + "输入数字", "sun") +
        c("free", "去挑战" + u("go"), "primary");
      return;
    }
    const n = c("next", (s.step === 4 ? "看成绩" : "下一题") + u("go"), "primary");
    d("#actions").innerHTML = e + t + (s.done || a === 0 ? n : c("submit", u("ok") + "搭好了", "primary"));
  }
  function j() {
    clearTimeout(qt);
    clearTimeout(pt);
    x(".lit,.oops,.landed,.targeted").forEach((t) => t.classList.remove("lit", "oops", "landed", "targeted"));
  }
  function b(t = "", e = "") {
    const n = d("#feedback");
    n &&
      ((n.className = e),
      (n.innerHTML =
        t ||
        (a
          ? v()
            ? "点一下积木可以拿走它"
            : "搭出答案后，点「搭好了」"
          : u("hand") + "点选或拖动积木，填入问号")));
  }
  function _t() {
    const t = document.createElement("div");
    t.className = "party";
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = L(24)
      .map(
        (e) => `<i style="--d:${e * 15}deg;--len:${75 + Math.random() * 106}px;--t:${(e % 6) * 0.023}s"></i>`,
      )
      .join("");
    ft.append(t);
    setTimeout(() => t.remove(), 1110);
  }
  const E = (t, e) => t + Math.floor(Math.random() * (e - t + 1)),
    G = (t) => t[E(0, t.length - 1)],
    at = (t) => {
      let e = t.slice();
      for (let n = e.length - 1; n > 0; n--) {
        let o = E(0, n);
        [e[n], e[o]] = [e[o], e[n]];
      }
      return e;
    },
    lt = (t, e) => t[Math.floor(e / 10)][e % 10];
  function Mt(t) {
    const e = [t];
    for (; t.length > 1;) ((t = L(t.length - 1).map((n) => t[n] + t[n + 1])), e.push(t));
    return e;
  }
  function et(t, e) {
    const n = e % 10;
    return e >= 10
      ? [e - 10, "+", e - 9]
      : n === t[0].length - 1
        ? [9 + n, "−", n - 1]
        : [10 + n, "−", n + 1];
  }
  function Gt(t, e, n) {
    const o = t === 10 ? 3 : 4,
      r = (o - 1) * 10;
    let i;
    if (n && t === 20) i = [2, 3, 1, 2];
    else if (n && t === 10) i = [1, 2, 3];
    else if (n) i = [7, 14, 6, 9];
    else
      do i = L(o).map(() => E(1, t === 100 ? 19 : 4));
      while (lt(Mt(i), r) > t || new Set(i).size < 2);
    const p = Mt(i),
      y = G(L(o - 1)),
      $ = G(L(o));
    let f;
    e === 0
      ? (f = [o === 3 ? 20 : 21])
      : e === 1
        ? (f = [10 + y])
        : e === 2
          ? (f = at(L(o - 1))
              .slice(0, 2)
              .map((h) => 10 + h))
          : e === 3
            ? (f = [$])
            : (f =
                o === 3
                  ? [$, 20]
                  : [$, G([20, 21]), 10 + G([0, 1, 2].filter((h) => h !== $ && h + 1 !== $))]);
    f.some((h) => et(p, h).some((z) => typeof z == "number" && f.includes(z))) && (f = [$, 20, 21]);
    const m = {};
    for (const h of f) {
      const z = lt(p, h),
        nt = new Set([z]);
      if (n && t === 20 && e === 0) {
        m[h] = [6, 7, 8, 9];
        continue;
      }
      for (const ot of at([-2, -1, 1, 2, -3, 3, -5, 5, -10, 10]))
        if ((z + ot >= 1 && z + ot <= t && nt.add(z + ot), nt.size === 4)) break;
      m[h] = at([...nt]);
    }
    return {
      rows: p,
      holes: f,
      picks: m,
      focus: f[0],
      filled: [],
    };
  }
  function ct(t, e, n, o, r = false, i = null) {
    const p = {
      step: n,
      results: o,
      helped: false,
      miss: 0,
      done: false,
    };
    let y;
    for (let $ = 0; $ < 12; $++) {
      if (t === 0) y = Gt(e, n, r);
      else if (t === 1)
        y = {
          target: r
            ? Math.min(36, e === 10 ? 7 : e === 20 ? 14 : 36)
            : n === 4
              ? e
              : E(e === 100 ? 11 : 1, e - 1),
          blue: 0,
          amber: 0,
          start: 0,
        };
      else {
        const f = n % 2 === 0;
        let m, h;
        if (r) [m, h] = e === 10 ? [4, 3] : e === 20 ? [8, 5] : [27, 15];
        else if (e <= 10) ((m = E(f ? 1 : 3, f ? 8 : 10)), (h = E(1, f ? 10 - m : m)));
        else
          do ((m = E(f ? 3 : 10, e - (f ? 2 : 0))), (h = E(1, f ? e - m : m)));
          while ((n < 2 || n === 4) && (f ? (m % 10) + (h % 10) < 10 : m % 10 >= h % 10));
        y = {
          x: m,
          y: h,
          sign: f ? "+" : "−",
          target: f ? m + h : m - h,
          blue: Math.floor(m / 10),
          amber: m % 10,
          start: m,
        };
      }
      if (
        !i ||
        (t === 0
          ? String(y.rows[0]) !== String(i.rows[0])
          : t === 1
            ? y.target !== i.target
            : y.x !== i.x || y.y !== i.y)
      )
        break;
    }
    return Object.assign(p, y);
  }
  function D() {
    v()
      ? (s = {
          blue: l.loose[0],
          amber: l.loose[1],
          done: false,
        })
      : (s = l.rounds[a] ||= ct(a, T(), 0, [], true));
  }
  function X() {
    M();
    j();
    Qt();
    C();
  }
  function Qt() {
    ht();
    Zt();
    zt();
    a ? le() : Bt();
    At();
  }
  function It() {
    v() && (l.loose = [s.blue, s.amber]);
    C();
  }
  function Nt(t, e) {
    s.done ||
      (s.miss++,
      j(),
      b(t, "bad"),
      e && (e.classList.add("oops"), (qt = setTimeout(() => e.classList.remove("oops"), 420))),
      k("no"),
      Z("try"),
      It());
  }
  function Xt(t) {
    if (s.done || v()) return;
    s.done = true;
    const e = s.miss || s.helped ? 1 : 2;
    s.results[s.step] = e;
    l.stars[a] += e;
    C();
    ht();
    zt();
    At();
    b(u("ok") + t + "　+" + e + u("star"), "good");
    k(s.step === 4 ? "finish" : "bell");
    Z(s.step === 4 ? "end" : "win");
    _t();
  }
  function Yt() {
    if (!v()) {
      if ((s.done || (s.results[s.step] = 0), s.step === 4)) {
        const t = s.results.reduce((n, o) => n + o, 0);
        l.bests[a] = Math.max(l.bests[a], t);
        l.last[a] = {
          score: t,
          n: s.results.filter(Boolean).length,
          limit: T(),
          marks: s.results.slice(),
        };
        const e = l.last[a];
        l.rounds[a] = ct(a, T(), 0, [], false, s);
        D();
        X();
        q(
          "complete",
          "本轮成绩",
          `<div class="winner"><img alt="" src="${B("images/rocket.webp")}"><span>${e.n} / 5 题完成<b>${u("star")} ${t} 颗星</b></span></div>
  <div class="marks">${e.marks.map((n, o) => `<span>第${o + 1}题<b>${n ? n + " 星" : "跳过"}</b></span>`).join("")}</div>
  <p>独立一次答对得 2 颗星。用过提示或改正后答对得 1 颗星。</p>
  <div class="buttons">${c("limit", "换难度", "pale") + c("exit", "再来一轮", "primary")}</div>`,
        );
        k(t ? "finish" : "tap");
        return;
      }
      l.rounds[a] = ct(a, T(), s.step + 1, s.results, false, s);
      D();
      X();
      k("pop");
    }
  }
  function Ut() {
    if (s.done) {
      mt("这题已完成，点右边的按钮继续");
      return;
    }
    a === 0
      ? ((s.focus = s.holes[0]), (s.filled = []))
      : ((s.blue = Math.floor(s.start / 10)), (s.amber = s.start % 10));
    X();
    k("out");
  }
  function Wt(t) {
    a !== t && ((a = t), D(), X(), k("tap"));
  }
  function te() {
    l.free = !l.free;
    D();
    X();
    k("tap");
  }
  function ee() {
    q(
      "limit",
      "选择数字范围",
      `<div class="ranges">${Jt.map((t, e) =>
        c(
          "range",
          `<strong>${t} 以内</strong><small>${
            [
              ["三层小塔", "四层积木塔", "两位数挑战"],
              ["认识 1 到 10", "练习十和一", "挑战两位数和 100"],
              ["基础加减法", "凑十与退位", "两位数加减"],
            ][a][e]
          }</small>${u(T() === t ? "ok" : "go")}`,
          t === T() ? "chosen" : "",
          t,
        ),
      ).join("")}</div>
 <p>切换范围会开启新一轮，已经得到的星星会保留。</p>`,
    );
  }
  function se(t) {
    N();
    T() !== t && ((l.limits[a] = t), (l.rounds[a] = null), D(), X(), k("tap"));
  }
  const H = (t) => lt(s.rows, t),
    V = (t) => s.holes.includes(t) && !s.filled.includes(t),
    ne = [[0, 1, 2, 3], [4, 5, 6], [1, 3], [0]],
    oe = '<span class="studs" aria-hidden="true"><i></i><i></i></span>',
    Pt = (t) => oe + `<span class="face"><b>${t}</b></span>`;
  function Vt(t) {
    const e = Math.floor(t / 10),
      n = t % 10,
      o = V(t),
      r = o ? "?" : H(t),
      i = o ? "missing" + (s.focus === t ? " active" : "") : "c" + ne[e][n];
    return c(
      "tile",
      Pt(r),
      "brick tile " + i,
      t,
      "从下往上第" + (e + 1) + "层第" + (n + 1) + "块，" + (o ? "待填" : r),
      o ? 'data-drop="yes"' : "",
    );
  }
  function gt(t) {
    const [e, n, o] = et(s.rows, t);
    return [H(e), n, H(o)];
  }
  function S(t, e) {
    const [n, o, r] = gt(t);
    return n + " " + o + " " + r + " = " + (e ? H(t) : "?");
  }
  function tt(t, e = true) {
    var n, o;
    for (const r of et(s.rows, t))
      typeof r == "number" && ((n = d('.tile[data-v="' + r + '"]')) == null || n.classList.add("lit"));
    e && ((o = d('.tile[data-v="' + t + '"]')) == null || o.classList.add("lit"));
  }
  function bt() {
    const t = s.picks[s.focus];
    jt.innerHTML = `<div class="tray"><div id="feedback" role="status"></div><div class="answers">${t.map((e, n) => c("pick", Pt(e), "brick answer c" + [3, 2, 1, 5][n], e, "数字积木 " + e, s.done ? "disabled" : 'data-drag="pick"')).join("")}</div></div>`;
    s.done
      ? b(u("ok") + "完成啦！" + S(s.focus, true), "good")
      : b(s.holes.length > 1 ? u("hand") + "给亮着的问号选一块积木" : "");
  }
  function Bt() {
    ft.innerHTML = `<div class="rule">${I("rule", "听积木塔玩法")}<span>下面两块相加，得到上面的数</span></div>
 <div class="land"><span class="baseCloud puppy"><img class="pal" src="${B("images/pup.webp")}" draggable="false" alt=""></span><div class="pyramid size${s.rows.length}">${s.rows
   .map((t, e) => `<div class="tier">${t.map((n, o) => Vt(e * 10 + o)).join("")}</div>`)
   .reverse()
   .join(
     "",
   )}</div><span class="baseCloud craft"><img class="rocket" src="${B("images/rocket.webp")}" draggable="false" alt=""></span></div>`;
    bt();
  }
  function ae(t, e) {
    if ((j(), V(t))) {
      M();
      s.focus = t;
      x(".missing").forEach((o) => o.classList.toggle("active", +o.dataset.v === t));
      bt();
      C();
      k("tap");
      return;
    }
    if ((Z(H(t), e), et(s.rows, t).some((o) => typeof o == "number" && V(o)))) {
      b("这块积木是 " + H(t) + "，再找找缺少的数。", "tip");
      return;
    }
    t >= 10 || s.holes.includes(t)
      ? (tt(t), b(S(t, true), "tip"))
      : (e.classList.add("lit"), b("积木上的数字是 " + H(t), "tip"));
    pt = setTimeout(() => {
      j();
      !a && !w && b(s.done ? "真棒，积木塔搭好啦！" : "", s.done ? "good" : "");
    }, 2400);
  }
  function vt(t, e = s.focus) {
    if (s.done || !V(e)) return;
    j();
    M();
    e !== s.focus && ((s.focus = e), Bt());
    const n = d('.tile[data-v="' + e + '"]');
    if (t !== H(e)) {
      Nt("再试试　" + S(e, false), n);
      tt(e, false);
      return;
    }
    s.filled.push(e);
    const o = s.holes.every((i) => !V(i));
    o || (s.focus = s.holes.find(V));
    n.outerHTML = Vt(e);
    d('.tile[data-v="' + e + '"]').classList.add("landed");
    o
      ? (Xt(S(e, true)), x(".answer").forEach((i) => (i.disabled = true)), tt(e), (pt = setTimeout(j, 1100)))
      : (d('.tile[data-v="' + s.focus + '"]').classList.add("active"),
        bt(),
        b(S(e, true) + "　继续搭！", "good"),
        k("pop"),
        C());
  }
  function ie() {
    s.done || ((s.helped = true), C());
    const t = s.focus,
      [e, n, o] = gt(t);
    q(
      "hint",
      "找一找规律",
      `<p>${n === "+" ? "把问号正下方的两块积木相加。" : "从上一层的数里，减去已知的另一块。"}</p><div class="sample"><div class="levelRow"><b>${n === "+" ? "?" : e}</b></div><div class="levelRow"><b>${n === "+" ? e : t === s.rows[0].length - 1 ? o : "?"}</b><b>${n === "+" ? o : t === s.rows[0].length - 1 ? "?" : o}</b></div></div>
 <div class="formula">${S(t, false)}${I("eq", "听算式")}</div><details><summary>看看答案</summary><p>${S(t, true)}</p></details>
 <div class="buttons">${c("resume", "回去搭一搭", "primary")}</div>`,
    );
  }
  function re() {
    N();
    a || (tt(s.focus, false), b(S(s.focus, false), "tip"));
  }
  const st = () => s.blue * 10 + s.amber,
    it = "零一二三四五六七八九";
  function Dt(t) {
    return t === 100
      ? "一百"
      : t < 10
        ? it[t]
        : (t >= 20 ? it[Math.floor(t / 10)] : "") + "十" + (t % 10 ? it[t % 10] : "");
  }
  const F = (t) => s.x + " " + s.sign + " " + s.y + " = " + (t ? s.target : "?"),
    wt = (t) =>
      c(
        "remove",
        t === 10 ? "<i></i>".repeat(10) : "<i></i>",
        t === 10 ? "rod" : "unit",
        t,
        t === 10 ? "拿走一根十棒" : "拿走一个小方块",
      );
  function yt() {
    const t = st(),
      e = s.done,
      n = v()
        ? `<b>${t}</b> <span>${Dt(t)}</span> ${I("value", "听读数字")}`
        : a === 1
          ? `<span>搭出数字</span> <b>${s.target}</b> ${I("goal", "听目标数")}`
          : `<b>${F(e)}</b>${I("eq", "听算式")}`;
    ft.innerHTML = `<div class="rule numberTitle">${n}</div>
 <div class="playmat" data-drop="rod"><div class="boardLabels"><strong>${s.blue} 根十棒</strong><strong>${s.amber} 个一</strong></div>
 <div class="sets">
 <div class="decades">${
   L(s.blue)
     .map(() => wt(10))
     .join("") + ('<span class="guide">' + "<i></i>".repeat(10) + "</span>").repeat(10 - s.blue)
 }</div>
 <div class="loose">${
   L(s.amber)
     .map(() => wt(1))
     .join("") + '<i class="slot"></i>'.repeat(20 - s.amber)
 }</div></div>
 <div class="matSum"><b>${s.blue * 10}</b><span>+</span><b>${s.amber}</b><span>=</span><strong>${t}</strong>${v() ? "" : I("value", "听搭出的数")}</div></div>`;
    e && x("[data-act=remove]").forEach((o) => (o.disabled = true));
  }
  function le() {
    yt();
    const t = [10, 1, -1, -10]
      .map((e, n) =>
        c(
          "delta",
          (e > 0 ? "＋" : "−") + Math.abs(e),
          "step s" + n,
          e,
          (e > 0 ? "添加" : "拿走") + Math.abs(e),
          s.done ? "disabled" : e > 0 ? 'data-drag="delta"' : "",
        ),
      )
      .join("");
    jt.innerHTML = `<div class="tray trayRods"><div id="feedback" role="status"></div><div class="move">${t}</div>
 <div class="exchange">${c("join", u("swap") + "合成十", "join", "", "把十个一换成一根十棒") + c("split", u("swap") + "拆开十", "split", "", "把一根十棒换成十个一")}</div></div>`;
    s.done
      ? b("答对啦！" + (a === 1 ? Dt(s.target) : F(true)), "good")
      : b(v() ? "点加减按钮，或点积木拿走" : "");
    $t();
  }
  function $t() {
    for (const [t, e] of [
      ["join", s.amber >= 10],
      ["split", s.blue >= 1 && s.amber < 10],
    ]) {
      const n = d("[data-act=" + t + "]");
      n.classList.toggle("ready", e && !s.done);
      n.disabled = s.done;
    }
  }
  function J(t, e, n, o = "pop") {
    const r = t * 10 + e,
      i = v() ? 100 : T();
    if (s.done) return;
    if (t < 0 || e < 0 || r > i || e > 19) {
      const f =
        r > i
          ? "最多搭到 " + i
          : e > 19
            ? "先合成一根十棒，再添加。"
            : e < 0 && s.blue
              ? "小方块不够，先点「拆开十」。"
              : t < 0 && s.amber >= 10
                ? "先点「合成十」，再拿走十棒。"
                : "没有足够的积木可以拿走。";
      b(f, "bad");
      k("no");
      return;
    }
    const p = s.blue,
      y = s.amber;
    j();
    M();
    s.blue = t;
    s.amber = e;
    yt();
    $t();
    It();
    k(o);
    (t > p ? x(".rod").slice(p) : e > y ? x(".unit").slice(y) : []).forEach((f, m) => {
      f.style.setProperty("--lag", m * 27 + "ms");
      f.classList.add("drop");
    });
    b(
      n || (s.amber >= 10 ? "凑够了十个一，可以「合成十」啦！" : v() ? "点积木能拿走，十棒还能拆开。" : ""),
      n ? "tip" : "",
    );
  }
  function dt(t) {
    J(
      s.blue + (Math.abs(t) === 10 ? t / 10 : 0),
      s.amber + (Math.abs(t) === 1 ? t : 0),
      "",
      t < 0 ? "out" : "pop",
    );
  }
  function xt(t) {
    if (t) {
      if (s.amber < 10) {
        b("要有 10 个小方块才能合成十。", "tip");
        return;
      }
      J(s.blue + 1, s.amber - 10, "10 个一合成 1 个十，大小不变。", "join");
    } else {
      if (!s.blue || s.amber >= 10) {
        b(s.blue ? "已经有十个一，先用掉一些。" : "先添加一根十棒，再拆开它。", "tip");
        return;
      }
      J(s.blue - 1, s.amber + 10, "1 个十拆成 10 个一，大小不变。", "split");
    }
  }
  function ce() {
    v() && J(0, 0, "积木已清空。", "out");
  }
  function de() {
    q(
      "input",
      "想搭哪个数？",
      `<form id="form"><input id="input" inputmode="numeric" type="text" maxlength="8" value="${st()}" aria-label="输入0到100的整数" autocomplete="off"><p id="infoValue" role="status">输入 0 到 100 的整数。</p><div class="buttons">${c("apply", "搭出来", "primary")}</div></form>`,
    );
    d("#input").focus();
    d("#input").select();
  }
  function Kt() {
    const t = d("#input")
      .value.trim()
      .replace(/[０-９]/g, (e) => String.fromCharCode(e.charCodeAt(0) - 65248));
    if (!/^\d{1,3}$/.test(t) || Number(t) > 100) {
      d("#infoValue").textContent = "请填 0 到 100 的整数，再试一次。";
      return;
    }
    N();
    J(Math.floor(+t / 10), +t % 10, "", "pop");
    Z(+t);
  }
  function ue() {
    if (!a || v() || s.done) return;
    const t = st();
    if (s.target !== t) {
      Nt(t < s.target ? "还少了一些，试着加积木。" : "多了一些，试着拿走几块。", d(".matSum"));
      return;
    }
    if (s.amber >= 10) {
      k("tap");
      b("数量对了！先合成十，再点搭好了。", "tip");
      return;
    }
    Xt(a === 1 ? "搭对了，" + s.target + "！" : F(true));
    yt();
    $t();
    x("[data-act=delta]").forEach((e) => (e.disabled = true));
  }
  function fe() {
    s.done || ((s.helped = true), C());
    const t = s.target,
      e = Math.floor(t / 10),
      n = t % 10,
      o = s.sign === "+",
      r = !o && s.x % 10 < s.y % 10,
      i = o && (s.x % 10) + (s.y % 10) >= 10,
      p =
        a === 1
          ? "蓝色十棒代表 10，橙色小方块代表 1。先搭整十，再添几个一。"
          : `从 ${s.x} 开始，${o ? "添上" : "拿走"} ${Math.floor(s.y / 10) ? Math.floor(s.y / 10) + " 根十棒" : ""}${s.y >= 10 && s.y % 10 ? "和" : ""}${s.y % 10 ? (s.y % 10) + " 个小方块" : ""}。${i ? "当小方块凑够 10 个，点「合成十」。" : r ? "小方块不够拿，就点「拆开十」把 1 根十棒拆成 10 个一。" : ""}`;
    q(
      "hint",
      "搭一搭，算一算",
      `<div class="formula">${a === 1 ? "目标数 " + t : F(false)}${I(a === 1 ? "goal" : "eq")}</div><p>${p}</p>
 <details><summary>看看搭法</summary><p>${a === 2 ? F(true) + "。" : ""}${t} 可以搭成 ${e} 根十棒和 ${n} 个小方块。</p></details><div class="buttons">${c("exit", "我来试试", "primary")}</div>`,
    );
  }
  function pe(t, e) {
    let n;
    if ((t === "rule" && (n = a === 0 ? "tower" : a === 1 ? "place" : "calc"), t === "eq")) {
      const [o, r, i] = a === 0 ? gt(s.focus) : [s.x, s.sign, s.y];
      n = [o, r === "+" ? "plus" : "minus", i, "ask"];
    }
    t === "value" && (n = st());
    t === "goal" && (n = s.target);
    Z(n, e, true);
  }
  function me() {
    q(
      "help",
      "怎么玩",
      [
        "<p><strong>找规律</strong>　上面一块的数，等于它正下方两块积木的数相加。</p><p><strong>填问号</strong>　点选底下的数字，或把积木拖进问号。多个空位时，先点想填的空位。点已知积木能听读音。</p><p><strong>倒着想</strong>　如果问号在底层，就从上面的数减去旁边已知的数。</p>",
        "<p><strong>动手搭数</strong>　点「＋10」放一根十棒，点「＋1」放一个小方块。也可以把加号按钮拖到搭建区。点积木可以拿走它。</p><p><strong>换一换</strong>　十个一合成一个十。一个十也可以拆成十个一。搭好后，每十个一都要合成十棒。</p><p>自由搭建可直接输入 0 到 100 的数。点「目标挑战」练习搭指定的数。</p>",
        "<p><strong>先看算式</strong>　积木已搭出第一个数。做加法时添上积木，做减法时拿走积木。</p><p><strong>进位和退位</strong>　小方块满 10 个就合成十棒。不够减时，先拆开一根十棒，再取走小方块。</p><p>点「搭好了」检查答案。点「重来」可回到起始数量。</p>",
      ][a] +
        '<p>挑战每轮 5 题。独立一次答对得 2 颗星，用过提示或改正后答对得 1 颗星。切换玩法可以保留进度。</p><div class="buttons">' +
        (v() ? "" : c("say", u("sound") + "听说明", "pale", "rule")) +
        c("exit", "开始搭", "primary") +
        "</div>",
    );
  }
  function he() {
    q(
      "record",
      "我的星星",
      `<div class="winner"><img alt="" src="${B("images/pup.webp")}"><span>一共收集了<b>${u("star")} ${U()} 颗星</b></span></div>
 <div class="scores">${Et.map((t, e) => `<div>${u(Ht[e])}<b>${t}</b><strong>${l.stars[e]} 星</strong><small>最高 ${l.bests[e]} 星 / 轮</small></div>`).join("")}</div>
 <p>星星和练习进度保存在当前浏览器。每轮最多拿到 10 颗星。</p><div class="buttons">${c("exit", "继续搭", "primary")}</div>`,
    );
  }
  function ge() {
    if (s.done) {
      Yt();
      return;
    }
    q(
      "skip",
      "要跳过这道题吗？",
      '<p>跳过的题没有星星。也可以点「提示」，看看怎么搭。</p><div class="buttons">' +
        c("exit", "继续做", "pale") +
        c("advance", "跳过本题", "primary") +
        "</div>",
    );
  }
  const be = {
    help: me,
    record: he,
    exit: N,
    sound() {
      l.sound = !l.sound;
      M();
      Y.pause();
      ht();
      C();
      k("tap");
      mt(l.sound ? "声音已开启" : "自动声音已关，仍可点喇叭");
    },
    mode: Wt,
    free: te,
    range: se,
    limit: ee,
    redo: Ut,
    next: ge,
    advance() {
      N();
      Yt();
    },
    say: pe,
    pick(t) {
      vt(t);
    },
    tile: ae,
    hint() {
      a === 0 ? ie() : fe();
    },
    resume: re,
    clear: ce,
    set: de,
    apply: Kt,
    delta: dt,
    remove(t) {
      dt(-t);
    },
    join() {
      xt(true);
    },
    split() {
      xt(false);
    },
    submit: ue,
  };
  let g = null,
    K = false,
    ut = false,
    O = null,
    kt = 0;
  function _() {
    var t, e;
    (t = g == null ? undefined : g.ghost) == null || t.remove();
    (e = g == null ? undefined : g.el) == null || e.classList.remove("moving");
    g = null;
    x(".targeted").forEach((n) => n.classList.remove("targeted"));
  }
  document.addEventListener("pointerdown", (t) => {
    if (t.isPrimary === false) return;
    clearTimeout(kt);
    K = false;
    _();
    const e = t.target.closest("[data-act]");
    O =
      ut && t.pointerType === "touch" && e && !e.disabled
        ? {
            tap: e,
            id: t.pointerId,
            x: t.clientX,
            y: t.clientY,
          }
        : null;
    ut = false;
    const n = t.target.closest("[data-drag]");
    w ||
      !n ||
      n.disabled ||
      t.button !== 0 ||
      (g = {
        id: t.pointerId,
        x: t.clientX,
        y: t.clientY,
        el: n,
        kind: n.dataset.drag,
        v: +n.dataset.v,
        ghost: null,
      });
  });
  function Rt(t) {
    var o, r;
    if (!g || g.id !== t.pointerId) return;
    const e = g;
    if (!e.ghost) {
      if (Math.hypot(e.x - t.clientX, e.y - t.clientY) < 7) return;
      const i = e.el.getBoundingClientRect(),
        p = e.el.cloneNode(true);
      p.setAttribute("aria-hidden", "true");
      p.removeAttribute("data-act");
      p.removeAttribute("data-drag");
      p.classList.add("ghost");
      p.style.width = i.width + "px";
      p.style.height = i.height + "px";
      p.tabIndex = -1;
      document.body.append(p);
      e.el.classList.add("moving");
      e.ghost = p;
      K = true;
      try {
        e.el.setPointerCapture(t.pointerId);
      } catch {}
    }
    e.ghost.style.left = t.clientX + "px";
    e.ghost.style.top = t.clientY + "px";
    const n =
      (o = document.elementFromPoint(t.clientX, t.clientY)) == null ? undefined : o.closest("[data-drop]");
    n !== e.target &&
      ((r = e.target) == null || r.classList.remove("targeted"),
      (e.target = n),
      n == null || n.classList.add("targeted"));
  }
  document.addEventListener("pointermove", Rt);
  document.addEventListener("pointerup", (t) => {
    var n;
    if (O && O.id === t.pointerId) {
      const o = O;
      O = null;
      Math.hypot(t.clientX - o.x, t.clientY - o.y) < 7 &&
        o.tap ===
          ((n = document.elementFromPoint(t.clientX, t.clientY)) == null
            ? undefined
            : n.closest("[data-act]")) &&
        (kt = setTimeout(() => {
          o.tap.isConnected && !o.tap.disabled && !K && (o.tap.click(), (K = true));
        }, 85));
    }
    if (!g || g.id !== t.pointerId) return;
    Rt(t);
    const e = g;
    _();
    e.ghost && t.pointerType === "touch" && (ut = true);
    !(!e.ghost || !e.target || w) &&
      (e.kind === "pick" && e.target.dataset.drop === "yes" && vt(e.v, +e.target.dataset.v),
      e.kind === "delta" && e.target.dataset.drop === "rod" && dt(e.v));
  });
  document.addEventListener("pointercancel", (t) => {
    (g == null ? undefined : g.id) === t.pointerId && _();
  });
  document.addEventListener("click", (t) => {
    if ((clearTimeout(kt), K && t.detail)) {
      K = false;
      return;
    }
    if (t.target === W) {
      N();
      return;
    }
    const e = t.target.closest("[data-act]");
    if (!e || e.disabled || (w && !P.contains(e))) return;
    const n = e.dataset.act;
    be[n](n === "say" ? e.dataset.v : Number(e.dataset.v), e);
  });
  document.addEventListener("submit", (t) => {
    t.preventDefault();
    w === "input" && Kt();
  });
  document.addEventListener("keydown", (t) => {
    if (t.key === "Escape") {
      w ? N() : (_(), M());
      return;
    }
    if (w && t.key === "Tab") {
      const e = x("article button,article input,article summary"),
        n = e[0],
        o = e[e.length - 1];
      t.shiftKey && [n, P].includes(document.activeElement)
        ? (t.preventDefault(), o == null || o.focus())
        : !t.shiftKey && document.activeElement === o && (t.preventDefault(), n == null || n.focus());
    }
    !w &&
      a === 0 &&
      !s.done &&
      !t.altKey &&
      !t.ctrlKey &&
      !t.metaKey &&
      /^[1-4]$/.test(t.key) &&
      vt(s.picks[s.focus][Number(t.key) - 1]);
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (M(), _(), Y.pause());
  });
  D();
  X();
})();
