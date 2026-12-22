(() => {
  function oe(e, t) {
    if (![e, t].every((s) => Number.isInteger(s) && s >= 1 && s <= 9))
      throw new RangeError("乘数应为 1 到 9 的整数");
    return e <= t ? [e, t] : [t, e];
  }
  function B(e, t) {
    const [s, n] = oe(e, t),
      a = "零一二三四五六七八九",
      f = s * n,
      l = Math.floor(f / 10),
      u = f % 10;
    let d;
    l ? (f === 10 ? (d = "一十") : (d = (l > 1 ? a[l] : "") + "十" + (u ? a[u] : ""))) : (d = "得" + a[u]);
    return [(n * (n - 1)) / 2 + s - 1, a[s] + a[n] + d];
  }
  function k(e) {
    const t = e.slice();
    for (let s = t.length - 1; s > 0; s--) {
      const n = Math.floor(Math.random() * (s + 1));
      [t[s], t[n]] = [t[n], t[s]];
    }
    return t;
  }
  function E(e, t, s = 2) {
    if ((oe(e, t), ![0, 1, 2].includes(s))) throw new RangeError("空格位置应为 0、1 或 2");
    const n = [e, t, e * t][s],
      a = s === 2 ? 81 : 9,
      f = s === 2 ? [n - e, n + e, n - t, n + t, e + t, n - 1, n + 1] : [n - 1, n + 1, n - 2, n + 2, e, t],
      l = [n - 2, n + 2, n - 3, n + 3, n - 4, n + 4],
      u = [n];
    for (const d of k(f).concat(l))
      if ((d >= 1 && d <= a && !u.includes(d) && u.push(d), u.length === 4)) break;
    return {
      a: e,
      b: t,
      blank: s,
      choices: k(u),
    };
  }
  function Ce(e) {
    if (!Number.isInteger(e) || e < 1 || e > 9) throw new RangeError("关卡应为 1 到 9 的整数");
    const t = (a) =>
      Array.from(
        {
          length: a,
        },
        (f, l) => [l + 1, a],
      );
    if (e === 1) {
      const a = [1, 2, 3, 4].flatMap(t).filter(([l, u]) => l !== 3 || u !== 4);
      return [
        {
          a: 3,
          b: 4,
          blank: 2,
          choices: [8, 12, 15, 10],
        },
        ...k(a).map(([l, u]) => E(l, u)),
      ];
    }
    if (e <= 6) {
      const a = e + 3,
        f = t(a);
      if (a < 8) {
        const l = t(a - 1).filter(([u]) => u > 1);
        f.push(...k(l).slice(0, 8 - a));
      }
      return k(f).map(([l, u]) => E(l, u));
    }
    const s = k([2, 3, 4, 5, 6, 7, 8, 9]),
      n = e === 7 ? Array(8).fill(2) : k(e === 8 ? [0, 1, 0, 1, 0, 1, 0, 1] : [0, 1, 0, 1, 2, 2, 2, 2]);
    return s.map((a, f) => {
      const l = a >= 4 ? 2 : 1,
        u = e === 7 ? a - 1 : a,
        d = l + Math.floor(Math.random() * (u - l + 1)),
        x = e === 7 || Math.random() < 0.5;
      return E(x ? a : d, x ? d : a, n[f]);
    });
  }
  const getById = (e) => document.getElementById(e),
    C = (e) => Array.from(document.querySelectorAll(e)),
    m = (e) => '<svg class="icon" aria-hidden="true"><use href="#' + e + '"/></svg>',
    p = (e, t, s = "action") => '<button data-op="' + e + '" class="' + s + '">' + t + "</button>",
    se = null,
    ie = "multiply.milo.v1",
    X = new Audio(),
    K = new Audio(),
    Se = () => ({
      total: 0,
      high: 0,
      muted: false,
      best: {},
      wear: [0, 0, 0],
      miss: {},
      rounds: {},
      current: 1,
      practice: 3,
    });
  let o = Se(),
    z = true;
  try {
    const e = JSON.parse(localStorage.getItem(ie));
    e && e.rounds && e.best && Array.isArray(e.wear) && Object.assign(o, e);
  } catch {
    z = false;
  }
  function L() {
    try {
      localStorage.setItem(ie, JSON.stringify(o));
    } catch {
      z = false;
    }
  }
  function T(e, t = false) {
    if (o.muted) return;
    const s = t ? K : X,
      n = "audio/" + e + ".mp3";
    s.src = se ? se[n] : n;
    s.play().catch((a) => {
      a.name !== "AbortError" && V("声音暂时无法播放，请再点一次");
    });
  }
  let ne,
    P,
    G,
    w,
    le,
    y = 0,
    A,
    H = false,
    W = null,
    b = "",
    c = "trip",
    i,
    ce,
    fe = "trip",
    ae = "trip";
  const j = () => i.deck[i.at],
    U = () => Object.keys(o.best).length,
    ue = () =>
      c === "rush"
        ? "看准再出手！"
        : c === "review"
          ? "这次一定行！"
          : c === "learn"
            ? "我们一起练！"
            : "一起给我充电吧！";
  function V(e) {
    getById("toast").textContent = e;
    getById("toast").hidden = false;
    clearTimeout(ne);
    ne = setTimeout(() => (getById("toast").hidden = true), 1900);
  }
  function R(e, t = "yes") {
    clearTimeout(P);
    getById("msg").textContent = e;
    getById("bot").className = "";
    getById("bot").offsetWidth;
    getById("bot").className = t;
    P = setTimeout(() => {
      getById("bot").className = "";
      getById("msg").textContent = ue();
    }, 2e3);
  }
  function D(e = 16) {
    const t = ["#ffd94a", "#4ceaff", "#fc669e", "#8fea57", "#896dfa"];
    for (let s = 0; s < e; s++) {
      const n = document.createElement("i");
      n.style.cssText =
        "left:" +
        (7 + Math.random() * 86) +
        "%;background:" +
        t[s % 5] +
        ";animation-delay:" +
        Math.random() * 0.24 +
        "s;--x:" +
        (Math.random() * 180 - 90) +
        "px";
      getById("spray").appendChild(n);
      setTimeout(() => n.remove(), 2200);
    }
  }
  function S() {
    getById("total").textContent = o.total;
    getById("stars").setAttribute("aria-label", "我的星星 " + o.total + "，查看成绩");
    getById("music").innerHTML = m(o.muted ? "silent" : "speaker");
    getById("music").setAttribute("aria-label", o.muted ? "开启声音" : "关闭声音");
    const e = Object.keys(o.miss).length;
    getById("badge").hidden = !e;
    getById("badge").textContent = e > 99 ? "99+" : e;
    getById("ngear").textContent = U() + "/9";
  }
  function Ze() {
    o.muted = !o.muted;
    X.pause();
    K.pause();
    L();
    S();
    T("tap");
    V(o.muted ? "声音已关闭" : "声音已开启");
  }
  function $(e, t) {
    o.muted && ((o.muted = false), S(), L(), V("点读已开启声音"));
    T("c" + B(e, t)[0], true);
  }
  function g(e, t, s, n = null, a = false) {
    getById("modal").hidden && (A = document.activeElement);
    c === "rush" && w && Y();
    b = e;
    W = n;
    getById("heading").innerHTML = t;
    getById("body").innerHTML = s;
    getById("modal").hidden = false;
    getById("panel").className = a ? "wide" : "";
    getById("app").inert = true;
    getById("panel").scrollTop = 0;
    getById("panel").focus({
      preventScroll: true,
    });
  }
  function N(e = false) {
    const t = W;
    b = "";
    W = null;
    getById("modal").hidden = true;
    getById("app").inert = false;
    K.pause();
    A != null &&
      A.isConnected &&
      A.focus({
        preventScroll: true,
      });
    e && (t ? t() : c === "rush" && y > 0 && ve());
  }
  function J(e, t) {
    return {
      n: e,
      deck: t,
      at: 0,
      score: 0,
      helped: false,
      errors: [],
    };
  }
  function h(e = "trip", t, s = false) {
    if (
      (clearInterval(w),
      (w = null),
      (y = 0),
      clearTimeout(G),
      (H = false),
      N(),
      e !== "review" && e !== "rush" && (ae = e),
      (c = e),
      c === "trip" || c === "learn")
    ) {
      const n = c === "learn",
        a = n ? "practice" : "current";
      t = t || o[a];
      o[a] = t;
      const f = c + t;
      let l = o.rounds[f];
      if (s || !l || l.at >= l.deck.length) {
        const u = n ? k([1, 2, 3, 4, 5, 6, 7, 8, 9]).map((d) => E(d, t)) : Ce(t);
        o.rounds[f] = l = J(t, u);
      }
      i = l;
    } else
      c === "review"
        ? ((ce = ae),
          (i = J(
            0,
            k(Object.values(o.miss))
              .slice(0, 10)
              .map((n) => E(...n)),
          )))
        : ((i = J(0, [])), ge(), (y = 6e4));
    clearTimeout(P);
    getById("bot").className = "";
    getById("msg").textContent = ue();
    L();
    he();
    c === "rush" && ve();
  }
  function de(e) {
    return [e.a, e.b, e.a * e.b];
  }
  function pe(e, t = false) {
    const s = de(e).map((n, a) =>
      a === e.blank
        ? t
          ? '<span class="solved">' + n + "</span>"
          : '<span class="unknown">?</span>'
        : "<span>" + n + "</span>",
    );
    getById("formula").innerHTML = s[0] + "<em>×</em>" + s[1] + "<em>=</em>" + s[2];
  }
  function me(e = false) {
    const t = c === "rush",
      s = c === "trip" ? "第 " + i.n + " 关" : c === "learn" ? i.n + " 的乘法" : "错题重练";
    getById("level").innerHTML = t
      ? m("bolt") + '<span><b id="seconds">' + Math.ceil(y / 1e3) + "</b> 秒</span>"
      : m(c === "review" ? "notebook" : c === "learn" ? "goal" : "flag") + s + m("arrow");
    getById("level").disabled = t;
    getById("counter").innerHTML = t
      ? "答对 <b>" + i.score + "</b> 题"
      : "<b>" + (i.at + (e ? 0 : 1)) + "</b> / " + i.deck.length;
    getById("meter").className = t ? "clock" : "";
    getById("meter").innerHTML = t
      ? '<i class="now" id="fuel"></i>'
      : i.deck
          .map((n, a) => '<i class="' + (a < i.at ? "earned" : a === i.at && !e ? "now" : "") + '"></i>')
          .join("");
    t && _();
  }
  function he() {
    const e = j();
    C("[data-mode]").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.mode === c)));
    S();
    me();
    pe(e);
    getById("picks").innerHTML = e.choices
      .map(
        (t) =>
          '<button data-v="' +
          t +
          '"' +
          (i.errors.includes(t) ? ' class="missed" disabled' : "") +
          ">" +
          t +
          "</button>",
      )
      .join("");
    getById("helpers").hidden = c === "rush";
    getById("feedback").hidden = true;
  }
  function Ie(e) {
    const t = [e.a, e.b, e.blank].join("-");
    o.miss[t] = [e.a, e.b, e.blank];
    return t;
  }
  function be() {
    i.helped = true;
    L();
  }
  function Oe(e) {
    if (H || b || e.disabled) return;
    if (c === "rush" && Q() <= 0) return q();
    const t = j(),
      s = Number(e.dataset.v),
      n = de(t)[t.blank],
      a = s === n,
      f = c === "rush";
    if (!a && (Ie(t), (i.helped = true), i.errors.push(s), S(), L(), R("再想一想！", "no"), T("retry"), !f))
      return ((e.disabled = true), (e.className = "missed"), Ne(true));
    const l = a && !i.helped;
    l &&
      (i.score++,
      o.total++,
      c === "review" && delete o.miss[[t.a, t.b, t.blank].join("-")],
      getById("stars").classList.remove("pop"),
      getById("stars").offsetWidth,
      getById("stars").classList.add("pop"));
    a &&
      (T("right"),
      R(l ? ["太棒啦！", "能量满满！", "算得真快！", "充电成功！"][i.score % 4] : "学会啦！"),
      l && i.score % 5 === 0 && D(12));
    H = true;
    pe(t, true);
    C("#picks button").forEach((x) => {
      x.disabled = true;
      +x.dataset.v === n
        ? ((x.className = "hit"), (x.innerHTML += m("check")))
        : !a && x === e && (x.className = "missed");
    });
    i.at++;
    i.helped = false;
    i.errors = [];
    const u = !f && i.at === i.deck.length,
      d = u && c === "trip" && o.best[i.n] === undefined;
    u && c === "trip" && (o.best[i.n] = Math.max(o.best[i.n] || 0, i.score));
    me(true);
    S();
    L();
    f
      ? (getById("msg").textContent = a ? "答对啦！" : "记入错题本")
      : ((getById("feedback").innerHTML =
          m(l ? "star" : "check") + "<b>" + B(t.a, t.b)[1] + (l ? "　+1" : "　答对啦") + "</b>"),
        (getById("helpers").hidden = true),
        (getById("feedback").hidden = false));
    G = setTimeout(
      () => {
        if (((H = false), u)) return De(d);
        f && i.at >= i.deck.length && ge();
        he();
      },
      f ? (a ? 450 : 920) : 1150,
    );
  }
  function ge() {
    const e = [];
    for (let t = 1; t <= 9; t++) for (let s = 1; s <= 9; s++) e.push(E(t, s));
    i.deck = k(e);
    i.at = 0;
  }
  function Q() {
    return w ? Math.max(0, le - performance.now()) : y;
  }
  function _() {
    const e = Q();
    getById("seconds").textContent = Math.ceil(e / 1e3);
    getById("fuel").style.transform = "scaleX(" + e / 6e4 + ")";
    getById("fuel").className = e > 1e4 ? "now" : "last";
  }
  function Y() {
    y = Q();
    clearInterval(w);
    w = null;
    _();
  }
  function ve() {
    if (!(w || c !== "rush")) {
      if (y <= 0) return q();
      le = performance.now() + y;
      w = setInterval(() => {
        _();
        Q() <= 0 && q();
      }, 90);
    }
  }
  function q() {
    y = 0;
    clearInterval(w);
    w = null;
    clearTimeout(G);
    H = false;
    _();
    const e = i.score > o.high;
    o.high = Math.max(o.high, i.score);
    L();
    T("finish");
    D(30);
    g(
      "endrush",
      e ? "刷新纪录！" : "挑战结束！",
      I("60 秒内答对", i.score, " 题", "最高纪录为 " + o.high + " 题") +
        v(p("home", "返回闯关", "ghost") + p("start", "再来一次")),
      () => h(),
    );
  }
  const ke = [
      "",
      "极光飞翼",
      "星星光环",
      "蓝焰引擎",
      "赤焰飞翼",
      "行星光环",
      "金焰引擎",
      "幻彩飞翼",
      "闪电光环",
      "彩虹引擎",
    ],
    F = (e) => (e - 1) % 3,
    Re = [
      [],
      ["#084fa5", "#218ff2", "#51efff"],
      ["#b36500", "#ffae0e", "#fff275"],
      ["#005fdd", "#19cfff", "#b7ffff"],
      ["#b92d25", "#ff6617", "#ffdd40"],
      ["#462aa9", "#8c5cff", "#fcb4ff"],
      ["#ff5414", "#ffc519", "#fffe99"],
      ["#3b249d", "#9b5ef6", "#fea1ff"],
      ["#00569c", "#1abcea", "#abffff"],
      ["#bd2586", "#fe74ab", "#fff163"],
    ];
  function ee(e, t = false) {
    const [s, n, a] = Re[e];
    let f = "",
      l;
    const u = (d) => d + '<g transform="translate(100) scale(-1 1)">' + d + "</g>";
    if (F(e) === 0) {
      const d =
        '<path d="M47 66 22 42 -9 31 Q-17 28 -13 37 L-5 50 0 53 -8 52 -2 63 24 72Z" fill="' +
        s +
        '"/><path d="M44 63 21 44 -10 33 -2 48 29 59 1 56 3 61 26 69Z" fill="' +
        n +
        '"/><path d="M20 45 -10 33 -1 44 30 56ZM1 56 4 59 20 62Z" fill="' +
        a +
        '"/><path d="M-8 35 10 42 M-2 46 9 51" stroke="white" stroke-linecap="round" stroke-width="1.6"/><path d="M-4 49 -1 53 28 64 27 60Z" fill="#caf7ff"/>' +
        (e === 7
          ? '<path d="M0 39 -6 21 21 40 29 51Z" fill="' +
            n +
            '"/><path d="M-3 25 3 38 16 40Z" fill="' +
            a +
            '"/>'
          : "");
      f = u(d);
      l = "-18 12 136 66";
    } else
      F(e) === 1
        ? ((f =
            '<g transform="rotate(' +
            (e === 5 ? -19 : -6) +
            ' 43 9)"><ellipse cx="43" cy="9" rx="34" ry="7.7" stroke="' +
            s +
            '" stroke-width="5" fill="none"/><ellipse cx="43" cy="8.7" rx="34" ry="7.7" stroke="' +
            n +
            '" stroke-width="4" fill="none"/><ellipse cx="43" cy="8.2" rx="34" ry="7.7" stroke="' +
            a +
            '" stroke-width="2" fill="none"/><path d="M10 8 Q14 2 32 1" fill="none" stroke="white" stroke-width="1.4"/>' +
            (e === 5
              ? '<circle cx="73" cy="6" r="7" fill="#7d43db"/><circle cx="72" cy="5" r="5" fill="#ff9df3"/><circle cx="70.4" cy="4" r="1.9" fill="#fff"/>'
              : e === 8
                ? '<path d="M69 0H78L73 7H79L65 20 69 11H64Z" fill="#ffdb26" stroke="#fc9504"/>'
                : '<path d="M71 -1 74 5 81 6 76 11 77 18 71 15 65 18 66 11 61 6 68 5Z" fill="#ffdc38" stroke="#e98906"/>') +
            '<path d="M9 8 11 13 16 14 11 16 9 21 7 16 2 14 7 13Z" fill="#fffacd"/></g>'),
          (l = "-1 -11 89 44"))
        : ((f = u(
            '<g class="thrust"><path fill="' +
              s +
              '" d="M24 89 Q12 98 15 115 L21 110 20 116 39 94Z"/><path fill="' +
              n +
              '" d="M24 90 17 111 22 106 23 110 36 93Z"/><path fill="' +
              a +
              '" d="M26 91 21 105 31 94Z"/><path fill="white" d="M25 91 23 99 31 94Z"/></g>',
          )),
          (l = "10 84 80 37"));
    return '<svg aria-hidden="true" viewBox="' + (t ? l : "0 0 100 100") + '">' + f + "</svg>";
  }
  function we(e = o.wear) {
    return e
      .filter(Boolean)
      .map((t) => ee(t))
      .join("");
  }
  function ye() {
    getById("model").querySelector(".parts").innerHTML = we();
    getById("bay").classList.toggle("wings", !!o.wear[0]);
  }
  function Me(e) {
    const t = document.createElement("span");
    t.className = "look";
    t.innerHTML = '<span class="parts">' + we(e) + "</span>";
    const s = document.createElement("img");
    s.src = getById("model").querySelector("img").currentSrc || getById("model").querySelector("img").src;
    s.alt = "";
    t.appendChild(s);
    return t.outerHTML;
  }
  function Be(e) {
    if (!(e in o.best)) return;
    const t = F(e);
    if (((o.wear[t] = o.wear[t] === e ? 0 : e), T("install"), ye(), R("新造型，真帅！"), L(), b === "gear")) {
      xe();
      return;
    }
    b === "win" && ((getById("reward").innerHTML = Te(e, false)), o.wear.includes(e) && D(12));
  }
  function xe() {
    const e = ke
      .map((t, s) =>
        s
          ? '<button class="tile part ' +
            (o.wear.includes(s) ? "worn" : "") +
            '" data-gear="' +
            s +
            '" ' +
            (s in o.best ? 'aria-pressed="' + o.wear.includes(s) + '"' : "disabled") +
            ">" +
            ee(s, true) +
            "<b>" +
            t +
            "</b><small>" +
            (s in o.best ? (o.wear.includes(s) ? "已装备" : "点击装备") : "第 " + s + " 关解锁") +
            "</small></button>"
          : "",
      )
      .join("");
    g(
      "gear",
      m("tool") + "装备库",
      '<div class="hanger">' +
        Me(o.wear) +
        "<div><b>已解锁 " +
        U() +
        ' / 9</b><p>飞翼、光环、引擎各选一件。再点一次可卸下。</p></div></div><div class="grid">' +
        e +
        "</div>" +
        v(p("close", "返回练习")),
    );
  }
  function Te(e, t) {
    const s = o.wear.includes(e);
    return (
      '<div class="tryout">' +
      Me(o.wear) +
      '</div><div class="gift">' +
      ee(e, true) +
      "<div><small>" +
      (s ? "已装备" : t ? "新装备解锁" : "本关装备") +
      "</small><b>" +
      ke[e] +
      '</b></div><button class="ghost" data-gear="' +
      e +
      '">' +
      (s ? "卸下装备" : "立即装配") +
      "</button></div>"
    );
  }
  const v = (e) => '<div class="row">' + e + "</div>",
    M = (e) => '<p class="note">' + e + "</p>",
    I = (e, t, s, n) =>
      '<div class="summary"><span>' +
      e +
      "</span><b>" +
      t +
      "<small>" +
      s +
      "</small></b><p>" +
      n +
      "</p></div>",
    Le = (e) =>
      '<div class="grid">' +
      Array.from(
        {
          length: 9,
        },
        (t, s) => e(s + 1),
      ).join("") +
      "</div>",
    Ke = [
      "",
      "1～4 的口诀",
      "5 的口诀",
      "6 的口诀",
      "7 的口诀",
      "8 的口诀",
      "9 的口诀",
      "交换乘数",
      "填上乘数",
      "综合挑战",
    ];
  function De(e) {
    T("finish");
    D(36);
    const t = c === "trip",
      s = c === "review",
      n = i.n,
      a = s ? "重练完成" : t ? "第 " + n + " 关完成！" : "专项练习完成！",
      f = s
        ? Object.keys(o.miss).length
          ? "还有 " + Object.keys(o.miss).length + " 道错题要练"
          : "错题本清空啦！"
        : i.score === i.at
          ? "每题都一次答对，太棒啦！"
          : "再练一次，争取拿满星星！",
      l = I("本轮独立答对", i.score, " / " + i.at + " 题", f),
      u = t ? '<div id="reward">' + Te(n, e) + "</div>" : "",
      d = s
        ? (Object.keys(o.miss).length ? p("review", "继续重练", "ghost") : "") + p("home", "返回练习")
        : t
          ? p("again", "再练一遍", "ghost") + (n < 9 ? p("next", "下一关") : p("home", "返回闯关"))
          : p("again", "再练一遍", "ghost") + p("practice", "换个乘数");
    g("win", m("star") + a, l + u + v(d), te);
  }
  function te() {
    if (c === "review") return h(ce);
    if (c === "learn") return h("learn");
    if (b === "win" && c === "trip" && i.n === 9)
      return h(
        "trip",
        Array.from(
          {
            length: 9,
          },
          (e, t) => t + 1,
        ).find((e) => !(e in o.best)) || 1,
      );
    h();
  }
  function je() {
    const e = Le((t) => {
      const s = o.rounds["trip" + t],
        n = o.best[t],
        a =
          s && s.at > 0 && s.at < s.deck.length
            ? "已完成 " + s.at + "/" + s.deck.length
            : n !== undefined
              ? "最佳 " + n + "/" + s.deck.length
              : "未挑战";
      return (
        '<button data-stage="' +
        t +
        '" class="tile ' +
        (c === "trip" && t === i.n ? "active" : "") +
        '"><b>第 ' +
        t +
        " 关</b><span>" +
        Ke[t] +
        "</span><small>" +
        (n !== undefined ? m("star") : "") +
        a +
        "</small></button>"
      );
    });
    g("levels", m("rocket") + "选择关卡", M("每过一关就能解锁一件新装备。") + e);
  }
  function O() {
    g(
      "practice",
      m("goal") + "专项练习",
      M("选一个乘数，练习它与 1 到 9 相乘。") +
        Le((e) => {
          const t = o.rounds["learn" + e];
          return (
            '<button data-practice="' +
            e +
            '" class="tile ' +
            (c === "learn" && e === i.n ? "active" : "") +
            '"><strong>× ' +
            e +
            "</strong><small>" +
            (t && t.at > 0 && t.at < 9 ? "继续 " + t.at + "/9" : "练 9 题") +
            "</small></button>"
          );
        }),
      c === "learn" && i.at === i.deck.length ? te : null,
    );
  }
  function Qe() {
    g(
      "time",
      m("bolt") + "限时挑战",
      I("挑战时间", 60, " 秒", "最高纪录为 " + o.high + " 题") +
        M("看准答案再点！每题只有一次机会，答错会显示正确答案并记入错题本。") +
        v(p("start", "开始挑战")),
    );
  }
  function Ee() {
    g(
      "pause",
      m("pause") + "挑战已暂停",
      I("剩余时间", Math.ceil(y / 1e3), " 秒", "已答对 " + i.score + " 题") +
        v(p("leave", "退出挑战", "ghost") + p("resume", "继续挑战")),
    );
  }
  function He(e = "trip") {
    fe = e;
    g(
      "leave",
      "退出限时挑战？",
      M("本次挑战不计入最高纪录，获得的星星会保留。") +
        v(p("quit", "确认退出", "ghost") + p("resume", "继续挑战")),
    );
  }
  function _e(e) {
    if (c === "rush") return e === "rush" ? (Y(), Ee()) : He(e);
    e === "rush" && Qe();
    e === "learn" && O();
    e === "trip" && (c === "trip" ? je() : h("trip"));
  }
  function Ne(e = false) {
    be();
    const { a: t, b: s, blank: n } = j(),
      a = Array.from(
        {
          length: t,
        },
        () => "<div>" + m("bolt").repeat(s) + "</div>",
      ).join(""),
      f =
        n === 2
          ? "每排有 " + s + " 格能量，一共 " + t + " 排。"
          : n === 0
            ? "每排 " + s + " 格，" + t * s + " 格能量排几排？"
            : "把 " + t * s + " 格能量平均分成 " + t + " 排，每排几格？",
      l = Array(t).fill(s).join(" + ");
    g(
      "hint",
      m("bulb") + (e ? "再想一想" : "数数能量格"),
      M(f) +
        '<div class="array" style="--n:' +
        Math.max(t, s, 4) +
        '">' +
        a +
        '</div><div class="math">' +
        (t > 1 ? l + " = " + t * s : "1 排就是 " + s + " 格") +
        '</div><div class="chant"><span>' +
        t +
        " × " +
        s +
        " = " +
        t * s +
        "</span><b>" +
        B(t, s)[1] +
        "</b></div>" +
        M("这题练会就好，下一题再拿星星。") +
        v(p("voice", m("speaker") + "听口诀", "ghost") + p("back", "我来试试")),
    );
  }
  function re() {
    const e = Object.values(o.miss),
      t = e
        .map(
          ([s, n, a]) =>
            "<div>" +
            [s, n, s * n]
              .map((f, l) => (l === 1 ? " × " : l === 2 ? " = " : "") + (l === a ? "<b>?</b>" : f))
              .join("") +
            "</div>",
        )
        .join("");
    g(
      "book",
      m("notebook") + "错题本",
      e.length
        ? M("还有 " + e.length + " 道题。重练时独立答对，就能移出错题本。") +
            '<div class="mistakes">' +
            t +
            "</div>" +
            v(
              (c === "review" ? p("home", "返回练习", "ghost") : "") +
                p("review", "重练 " + Math.min(e.length, 10) + " 题"),
            )
        : '<div class="empty">' + m("star") + "<b>还没有错题</b></div>" + v(p("close", "继续练习")),
    );
  }
  function Ae(e, t) {
    C(".table [data-a]").forEach((s) => {
      const n = +s.dataset.a,
        a = +s.dataset.b;
      s.className = n === e && a === t ? "chosen" : n === e || a === t ? "line" : "";
      s.setAttribute("aria-pressed", String(n === e && a === t));
    });
    getById("readout").innerHTML =
      m("speaker") + "<b>" + e + " × " + t + " = " + e * t + "</b><span>" + B(e, t)[1] + "</span>";
    getById("readout").dataset.chant = "" + e + t;
  }
  function Je() {
    be();
    let e = "<span>×</span>";
    for (let t = 1; t < 10; t++) e += "<span>" + t + "</span>";
    for (let t = 1; t <= 9; t++) {
      e += "<span>" + t + "</span>";
      for (let s = 1; s <= 9; s++)
        e +=
          '<button aria-label="' +
          t +
          " 乘 " +
          s +
          " 等于 " +
          t * s +
          '" data-a="' +
          t +
          '" data-b="' +
          s +
          '">' +
          t * s +
          "</button>";
    }
    g(
      "table",
      m("book") + "九九乘法表",
      M("点数字听口诀。看过口诀表，本题不计星。") +
        '<div class="table">' +
        e +
        '</div><button id="readout" data-op="readout"></button>' +
        v(p("close", "继续练习")),
      null,
      true,
    );
    Ae(j().a, j().b);
  }
  function Pe() {
    g(
      "stats",
      m("star") + "我的成绩",
      I("累计获得", o.total, " 颗星", "完成 " + U() + " / 9 关") +
        M("每题不用提示或口诀表，第一次就答对，可获得 1 颗星。重练也能得星。") +
        M(z ? "进度保存在当前设备的浏览器里。" : "浏览器未开启本地存储，关闭后进度可能丢失。") +
        v(p("close", "知道了")),
    );
  }
  function We() {
    g(
      "help",
      "怎么玩？",
      '<div class="guide">' +
        [
          ["rocket", "闯关充电", "选出问号代表的数。完成一关解锁一件装备，点装备库给我换造型。"],
          ["goal", "专项练习", "选一个乘数练 9 题。点题目上方的关卡或乘数，就能换一组题。"],
          ["star", "收集星星", "不看提示或口诀表，第一次答对得 1 星。错题本里独立答对一次就能消除错题。"],
          ["speaker", "听听口诀", "点看提示或口诀表，再点读口诀。点右上角的喇叭可以静音。"],
        ]
          .map(([e, t, s]) => "<div>" + m(e) + "<div><b>" + t + "</b><p>" + s + "</p></div></div>")
          .join("") +
        "</div>" +
        v(p("close", "去练习")),
    );
  }
  const Z = {
    music: Ze,
    help: We,
    stats: Pe,
    gear: xe,
    pet: () => R(["你好呀！", "小手击个掌！", "一起加油！"][Math.floor(Math.random() * 3)]),
    levels: () => (c === "review" ? re() : c === "learn" ? O() : je()),
    hint: Ne,
    book: re,
    table: Je,
    voice: () => $(j().a, j().b),
    readout: () => {
      const [e, t] = getById("readout").dataset.chant;
      $(+e, +t);
    },
    close: () => N(true),
    back: () => N(true),
    review: () => h("review"),
    again: () => h(c, i.n, true),
    next: () => h("trip", i.n + 1),
    practice: O,
    home: te,
    start: () => {
      h("rush");
      T("start");
    },
    pause: () => {
      Y();
      Ee();
    },
    leave: () => He(),
    resume: () => N(true),
    quit: () => {
      h("trip");
      fe === "learn" && O();
    },
  };
  document.addEventListener("click", (e) => {
    if (e.target === getById("modal")) return N(true);
    const t = e.target.closest("button");
    if (!t || t.disabled || (b && !t.closest("#modal"))) return;
    const s = t.dataset,
      n = s.op;
    if (!(H && !b && !["pause", "leave", "music"].includes(n))) {
      if (s.v) return Oe(t);
      if (s.a) {
        const a = +s.a,
          f = +s.b;
        Ae(a, f);
        return $(a, f);
      }
      if (s.gear) return Be(+s.gear);
      if ((["music", "start", "readout", "voice", "close", "back"].includes(n) || T("tap"), s.mode))
        return _e(s.mode);
      if (s.stage) return h("trip", +s.stage);
      if (s.practice) return h("learn", +s.practice);
      n && Z[n] && Z[n]();
    }
  });
  document.addEventListener("keydown", (e) => {
    var t;
    if (!(e.altKey || e.ctrlKey || e.metaKey)) {
      if (e.key === "Escape") {
        b ? N(true) : c === "rush" && Z.pause();
        return;
      }
      if (b && e.key === "Tab") {
        const s = C("#panel button:not(:disabled)"),
          n = s[0],
          a = s[s.length - 1];
        e.shiftKey && [n, getById("panel")].includes(document.activeElement)
          ? (e.preventDefault(), a.focus())
          : !e.shiftKey && document.activeElement === a && (e.preventDefault(), n.focus());
      }
      !b && !e.repeat && /^[1-4]$/.test(e.key) && ((t = C("#picks button")[+e.key - 1]) == null || t.click());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (c === "rush" && !b && Z.pause(), X.pause(), K.pause());
  });
  window.addEventListener("pagehide", () => {
    c === "rush" && !b && Z.pause();
  });
  ye();
  h("trip");
})();
