"use strict";

(() => {
  const select = (e) => document.querySelector(e),
    X = (e) => Array.from(document.querySelectorAll(e)),
    b = (e, t) => (select(e).innerHTML = t),
    Te = {
      arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
      down: '<path d="m6 9 6 6 6-6" stroke-width="2.8"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      back: '<path d="m15 5-7 7 7 7"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="2.9"/>',
      x: '<path d="M6 6l12 12M6 18 18 6" stroke-width="2.8"/>',
      book: '<path d="M2 5q5-2.5 10 1 5-3.5 10-1v15q-5-3-10 0-5-3-10 0z" fill="#d4f7ff"/><path d="M12 6v14M5 9l3 .3m8 .1 3-.4"/>',
      help: '<path d="M6.8 7.5C6.8 1 17.6 1 17.6 7.6c0 4.1-5.5 3.7-5.5 7.3M12 20h.1" stroke-width="3.4"/>',
      sound: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      star: '<path d="M11 2q1-1.8 2 0l2.7 5.5 6 .9q1.9.3.5 1.9l-4.5 4.4 1.1 6.2q.2 1.8-1.5.9L12 19l-5.4 2.8q-1.8.9-1.4-1l1-6.1-4.4-4.4q-1.5-1.5.5-1.9l6-.9Z" fill="currentColor" stroke="var(--edge,currentColor)" stroke-width="1.5"/><path d="m5.4 10.3 4-.6 2.2-4.2" stroke="white" opacity=".75" stroke-width="1.6"/>',
      trophy:
        '<path d="M6 4H2q0 9 7 9m9-9h4q0 9-7 9M12 14v5m-5 2h10"/><path d="M6 3h12q0 12-6 12T6 3Z" fill="currentColor"/>',
      map: '<path d="M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3Zm6-3v15m8-12v15"/>',
      flag: '<path d="M5 21V3m0 1c6-5 9 5 16 0v9c-7 5-10-5-16 0" fill="currentColor"/>',
      notebook:
        '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M2 8h4m-4 4h4m-4 4h4m4-8h6m-6 4h4"/>',
      clock:
        '<circle cx="12" cy="13" r="8.6" fill="#e7fcff" stroke="#1d719f" stroke-width="1.8"/><path d="M12 8v5l3.5 1.6" stroke="#1166a1" stroke-width="2.4"/><path d="M9 2h6m-3 0v2" stroke="#ffb327" stroke-width="2.7"/>',
      hint: '<path d="M8 17c0-3-4-4-4-9a8 8 0 0 1 16 0c0 5-4 6-4 9Z" stroke="#d88913" fill="#ffd13b" stroke-width="1.5"/><path d="m10 12 2 2 2-2" stroke="#e8870e" stroke-width="1.6"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#1768a4"/>',
      shuffle:
        '<path d="M3 6h2c6 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c1.5 0 3-1.1 4.5-3.1M14.5 8.8C16 7 16.7 6 18 6h3m-3-3 3 3-3 3" stroke="#188dd6" stroke-width="3.1"/>',
      restart: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke="#06a588" stroke-width="3.1"/>',
      search: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
      shelf:
        '<rect x="3" y="3" width="7" height="7" rx="2" fill="currentColor"/><rect x="14" y="3" width="7" height="7" rx="2" fill="currentColor"/><rect x="3" y="14" width="7" height="7" rx="2" fill="currentColor"/><rect x="14" y="14" width="7" height="7" rx="2" fill="currentColor"/>',
      hand: '<path d="M8 12V5a2 2 0 0 1 4 0v5l6 1q3 .4 2 4l-1 4q-1 3-4 3h-4q-2 0-3-1L3 15q-1-4 2-3l3 2z" fill="#ffdf7e" stroke="#fffcf5" stroke-width="1.6"/><path d="M5 2 3 1m1 6H2m13-5 2-1" stroke="#fff"/>',
    },
    i = (e, t = 20) =>
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      Te[e] +
      "</svg>",
    d = (e, t, o = "", n = "", r = "") =>
      '<button class="' + o + '" data-go="' + e + '" data-v="' + n + '" ' + r + ">" + t + "</button>",
    me = Array.from("一二三四五六").flatMap((e) => ["上", "下"].map((t) => e + "年级" + t + "册")),
    ge = (e) => e,
    w = false,
    ue = [
      "8f00da314ab3",
      "818f4afd7455",
      "9a02a5ffee23",
      "903a23573080",
      "7d027aed00a9",
      "108f5e859d3d",
      "6cdd8508327a",
      "27af70eaabaa",
      "69b5940c46a2",
      "ba47e9c23785",
      "9236fce5026a",
      "2f92063a54b0",
    ],
    Ce = {},
    fe = [
      [100, 17],
      [200, 34],
      [250, 42],
      [250, 42],
      [250, 42],
      [250, 42],
      [250, 42],
      [250, 42],
      [220, 37],
      [180, 30],
      [180, 30],
      [120, 20],
    ],
    C = {},
    F = {};
  window.reefLesson = (e, t) => {
    C[e] = ge(t);
    F[e] && F[e](C[e]);
  };
  function qe(e) {
    return C[e]
      ? Promise.resolve(C[e])
      : w
        ? Promise.resolve((C[e] = ge(ue[e])))
        : new Promise((t, o) => {
            const n = document.createElement("script");
            F[e] = t;
            n.src = "./assets/" + ue[e] + ".js";
            n.onerror = o;
            n.onload = () => {
              C[e] || o();
            };
            document.head.appendChild(n);
          });
  }
  let c = {
      grade: 0,
      mode: 0,
      sound: true,
      voice: true,
      records: {},
    },
    a,
    l,
    s,
    p = -1,
    q = false,
    G = false,
    M = 0,
    he,
    U,
    Y,
    P;
  const ve = "tbl.reef.1",
    k = select("#overlay"),
    _ = select("#modal"),
    z = select("#voice"),
    ee = select("#fx"),
    te = (e) => {
      clearTimeout(he);
      select("#oceanMsg").textContent = e;
      select("#oceanMsg").classList.add("on");
      he = setTimeout(() => select("#oceanMsg").classList.remove("on"), 2100);
    };
  try {
    const e = JSON.parse(localStorage.getItem(ve));
    e && e.records && me[e.grade] && (c = e);
  } catch {}
  function L() {
    try {
      localStorage.setItem(ve, JSON.stringify(c));
    } catch {
      te("浏览器限制了存储，进度仅本次有效");
    }
  }
  function be(e, t) {
    var o;
    try {
      e.pause();
      e.getAttribute("src") === t && e.readyState ? (e.currentTime = 0) : (e.src = t);
      (o = e.play()) == null || o.catch(() => {});
    } catch {}
  }
  function g(e) {
    c.sound && be(ee, w ? Ce[e] : "./audio/fx/" + e + ".mp3");
  }
  function se(e, t = false) {
    w || (!t && !c.voice) || be(z, "./audio/" + a.items[e][3] + ".mp3");
  }
  z.onerror = () => te("声音没取到，检查一下网络再点一次");
  const oe = (e, t = 17) =>
      [1, 2, 3]
        .map((o) => '<span class="' + (o <= e ? "gold" : "dim") + '">' + i("star", t) + "</span>")
        .join(""),
    we = (e) =>
      [Math.floor(e / 6e4), Math.floor(e / 1e3) % 60].map((t) => String(t).padStart(2, "0")).join(":"),
    j = (e) => {
      const t = e.slice();
      for (let o = t.length - 1; o > 0; o--) {
        const n = Math.floor(Math.random() * (o + 1));
        [t[o], t[n]] = [t[n], t[o]];
      }
      return t;
    };
  function O() {
    M && ((s.ms += Date.now() - M), (M = 0), L());
  }
  function A() {
    s != null && s.started && !s.done && k.hidden && !document.hidden && !M && (M = Date.now());
  }
  function x(e, t, o = "", n = "") {
    k.hidden && (P = document.activeElement);
    O();
    k.hidden = false;
    document.body.classList.add("lock");
    _.className = n;
    _.innerHTML =
      '<div class="top"><h2 id="heading">' +
      e +
      "</h2>" +
      d("close", i("x"), "close", "", 'aria-label="关闭窗口"') +
      '</div><div class="inside">' +
      t +
      "</div>" +
      (o ? '<div class="actions">' + o + "</div>" : "");
    select(".close").focus({
      preventScroll: true,
    });
  }
  function V() {
    k.hidden ||
      ((k.hidden = true),
      document.body.classList.remove("lock"),
      (_.innerHTML = ""),
      P != null &&
        P.isConnected &&
        P.focus({
          preventScroll: true,
        }),
      A());
  }
  const ye = () => (s.mode === 0 ? a.sets.length : a.units.length),
    je = () => c.sound || (!w && c.voice);
  function J() {
    b("#book", i("book", 21) + a.name + i("down", 15));
    select("#book").setAttribute("aria-label", a.name + "，选择教材");
    b("#speaker", i(je() ? "sound" : "mute", 22));
    b("#help", i("help", 20));
    b(
      "#modes",
      ["整册闯关", "分课练习", "错字本"]
        .map((e, t) =>
          d(
            "mode",
            i(["trophy", "book", "notebook"][t], 18) +
              e +
              (t === 2 && l.wrong.length ? "<sup>" + l.wrong.length + "</sup>" : ""),
            s.mode === t ? "on" : "",
            t,
            'aria-pressed="' + (s.mode === t) + '"',
          ),
        )
        .join(""),
    );
  }
  function Se(e) {
    const t = j(e),
      o = j(e);
    let n = [];
    for (let r = 0; r < e.length; r++) n.push(...j([2 * t[r], 2 * o[r] + 1]));
    return n;
  }
  function E(e, t, o) {
    var r;
    const n = o || [a.sets[t], (r = a.units[t]) == null ? undefined : r[1]][e];
    return {
      mode: e,
      level: t,
      ids: n,
      cards: Se(n),
      cleared: [],
      bad: [],
      errors: 0,
      helps: 0,
      started: false,
      done: false,
      ms: 0,
    };
  }
  function H(e) {
    O();
    clearTimeout(U);
    clearTimeout(Y);
    z.pause();
    p = -1;
    q = false;
    s = e;
    l.states[s.mode] = s;
    c.mode = s.mode;
    V();
    L();
    Ae();
    window.scrollTo(0, 0);
    s.done && le();
  }
  async function ke(e, t = false) {
    if (!G) {
      G = true;
      try {
        const o = await qe(e);
        O();
        a = o;
        c.grade = e;
        l = c.records[e] ??= {
          wrong: [],
          stars: [{}, {}],
          states: [],
        };
        const n = t ? c.mode : 0;
        H(l.states[n] || E(n, 0));
        t || g("sail");
      } catch (o) {
        console.error(o);
        te("生字没取到，检查一下网络再试");
        a || b("#grid", d("reload", "重新加载", "primary"));
      } finally {
        G = false;
      }
    }
  }
  function Oe() {
    return a.texts[a.units[s.level][0]];
  }
  function pe() {
    if (s.mode === 2) return "错字复习";
    if (s.mode === 0) return "第 " + (s.level + 1) + " 关";
    const [e] = a.units[s.level],
      t = a.units.filter((o) => o[0] === e);
    return t.length > 1 ? "第 " + (t.indexOf(a.units[s.level]) + 1) + " / " + t.length + " 组" : "选择课文";
  }
  function Ae() {
    if (
      (J(),
      b("#level", i(s.mode === 0 ? "flag" : "shelf", 17) + "<span>" + pe() + "</span>" + i("down", 15)),
      select("#level").setAttribute("aria-label", pe() + "，打开列表"),
      (select("#source").hidden = s.mode !== 1),
      s.mode === 1)
    ) {
      const [e, t] = Oe();
      select("#source").textContent = (t.startsWith("语文园地") ? "" : e + " · ") + t;
    }
    b(
      "#tools",
      d("hint", i("hint", 25) + "提示", "tool") +
        d("shuffle", i("shuffle", 24) + "洗牌", "tool") +
        d("restart", i("restart", 24) + "重玩", "tool"),
    );
    xe();
    re();
    Z();
    A();
  }
  function xe() {
    b(
      "#progress",
      '<span class="gold">' +
        i("star", 22) +
        '</span><div class="meter"><i style="width:' +
        (100 * s.cleared.length) / s.ids.length +
        '%"></i></div><strong>' +
        s.cleared.length +
        "<small> / " +
        s.ids.length +
        "</small></strong>",
    );
  }
  function re() {
    const e = select("#grid");
    e.dataset.size = s.ids.length;
    const t = s.mode === 1 && s.ids.length === 2 && a.ban[s.ids[0]].includes(s.ids[1]);
    e.innerHTML = s.cards
      .map((o) => {
        const n = o >> 1,
          r = o % 2,
          [f, h, v] = a.items[n];
        if (s.cleared.includes(n))
          return '<span class="hole" aria-hidden="true">' + i("star", 30) + "</span>";
        const m =
            "tile " +
            (r ? "pin" : "han") +
            (r && h.length >= 5 ? " long" + h.length : "") +
            (p === o ? " picked" : ""),
          y = r ? h : f;
        return d(
          "tile",
          "<span>" + y + "</span>" + (!r && t ? "<small>" + v + "</small>" : ""),
          m,
          o,
          'aria-label="' + y + '" aria-pressed="' + (p === o) + '"',
        );
      })
      .join("");
    s.done &&
      b(
        "#tools",
        d("restart", i("restart") + "重玩", "tool") + d("result", i("trophy") + "查看成绩", "tool"),
      );
  }
  function S(e, t = "", o = 0) {
    clearTimeout(U);
    select("#prompt").className = t;
    b("#prompt", e);
    o && (U = setTimeout(Z, o));
  }
  function Z() {
    if (s.done) {
      S(d("result", i("trophy") + "本关完成，查看成绩" + i("next", 16)));
      return;
    }
    if (p >= 0) {
      const [e, t, o] = a.items[p >> 1];
      S(p % 2 ? "找出读作 <b>" + t + "</b> 的汉字" : "“" + o + "”的“" + e + "”读什么？");
      return;
    }
    S(i("hand", 20) + (s.mode === 2 ? "独立配对成功，就能移出错字本" : "点选汉字和对应的拼音，配对消除"));
  }
  function I(e) {
    return select('[data-go="tile"][data-v="' + e + '"]');
  }
  function Ee(e) {
    if (q || s.done || !s.cards.includes(e) || s.cleared.includes(e >> 1)) return;
    $();
    s.started = true;
    A();
    const t = p,
      o = I(e);
    if (t === e || t < 0 || e % 2 === t % 2) {
      t >= 0 && (I(t).classList.remove("picked"), I(t).setAttribute("aria-pressed", "false"));
      p = t === e ? -1 : e;
      p >= 0 && (o.classList.add("picked"), o.setAttribute("aria-pressed", "true"));
      g("tap");
      Z();
      return;
    }
    q = true;
    p = -1;
    const n = I(t),
      r = (e % 2 ? t : e) >> 1,
      f = t >> 1 === e >> 1,
      [h, v, m] = a.items[r];
    if ((n.classList.remove("picked"), n.setAttribute("aria-pressed", "false"), !f)) {
      s.errors++;
      s.bad.includes(r) || s.bad.push(r);
      l.wrong.includes(r) || (l.wrong.push(r), J());
      n.classList.add("miss");
      o.classList.add("miss");
      g("retry");
      S("再想一想，“" + m + "”的“" + h + "”怎么读？", "warn", 2400);
      setTimeout(() => {
        n.classList.remove("miss");
        o.classList.remove("miss");
        q = false;
      }, 475);
      L();
      return;
    }
    s.cleared.push(r);
    !s.bad.includes(r) && l.wrong.includes(r) && ((l.wrong = l.wrong.filter((N) => N !== r)), J());
    const y = s.cleared.length === s.ids.length;
    y &&
      ((s.done = true),
      O(),
      (s.score = s.errors + s.helps === 0 ? 3 : s.errors + s.helps <= 2 ? 2 : 1),
      s.mode !== 2 && (l.stars[s.mode][s.level] = Math.max(s.score, l.stars[s.mode][s.level] || 0)));
    L();
    xe();
    g("star");
    se(r);
    const de = "<b>" + h + "　" + v + "</b><span>" + m + "</span>";
    S(w ? de : d("say", i("sound", 17) + de, "replay", r), "good", y ? 0 : 2300);
    for (const N of [n, o]) {
      N.classList.add("right");
      N.disabled = true;
      const B = N.getBoundingClientRect();
      for (let D = 0; D < 6; D++) {
        const T = document.createElement("i");
        T.className = "spray";
        const ce = (2 * Math.PI * D) / 6;
        T.style.cssText =
          "left:" +
          (B.x + B.width / 2) +
          "px;top:" +
          (B.y + B.height / 2) +
          "px;--dx:" +
          Math.round(Math.cos(ce) * 55) +
          "px;--dy:" +
          Math.round(Math.sin(ce) * 50 - 23) +
          "px";
        D % 2 === 0 ? (T.innerHTML = i("star", 17)) : T.classList.add("bubble");
        document.body.append(T);
        setTimeout(() => T.remove(), 740);
      }
    }
    setTimeout(
      () => {
        re();
        q = false;
        y && (Z(), g("crown"), le());
      },
      y ? 690 : 310,
    );
  }
  function $() {
    clearTimeout(Y);
    X(".shine").forEach((e) => e.classList.remove("shine"));
  }
  function He() {
    if (s.done) return;
    $();
    s.started = true;
    A();
    const e = p < 0 ? s.ids.find((r) => !s.cleared.includes(r)) : p >> 1,
      [t, o, n] = a.items[e];
    s.helps++;
    s.bad.includes(e) || s.bad.push(e);
    for (const r of [2 * e, 2 * e + 1]) I(r).classList.add("shine");
    S("<b>" + t + "　" + o + "</b> " + n, "good", 2300);
    g("tap");
    se(e);
    Y = setTimeout($, 2e3);
    L();
  }
  function Ne() {
    if (s.done) return;
    $();
    p = -1;
    const e = s.cards.filter((o) => !s.cleared.includes(o >> 1));
    let t = j(e);
    e.join() === t.join() && t.push(t.shift());
    s.cards = s.cards.map((o) => (s.cleared.includes(o >> 1) ? o : t.shift()));
    re();
    Z();
    g("sail");
    L();
  }
  function Pe() {
    H(E(s.mode, s.level, s.ids));
    g("sail");
  }
  function Ie(e) {
    if (e === 2) return R();
    if (e === 1) return K();
    if (s.mode === 0) return ae();
    H(l.states[0] || E(0, 0));
    g("tap");
  }
  function Q(e, t) {
    const o = l.states[e];
    H((o == null ? undefined : o.level) === t && !o.done ? o : E(e, t));
    g("sail");
  }
  function Ve() {
    if (s.mode === 2) return l.wrong.length ? Me() : R();
    if (s.level + 1 === ye()) {
      s.mode === 1 ? K() : ae();
      return;
    }
    Q(s.mode, s.level + 1);
  }
  function Me() {
    if (!l.wrong.length) {
      R();
      return;
    }
    const e = [],
      t = (o) => {
        !e.includes(o) && e.every((n) => !a.ban[o].includes(n)) && e.push(o);
      };
    for (const o of j(l.wrong)) if ((t(o), e.length === 6)) break;
    if (e.length < 3) {
      for (const o of j(a.items.map((n, r) => r))) if ((t(o), e.length === 3)) break;
    }
    H(E(2, 0, e));
    g("sail");
  }
  function Ze() {
    const e = me
      .map((t, o) => {
        var f;
        const n = fe[o][1],
          r = Object.keys(((f = c.records[o]) == null ? undefined : f.stars[0]) || {}).length;
        return d(
          "book",
          "<b>" +
            t +
            (o === c.grade ? i("check", 16) : "") +
            "</b><small>" +
            fe[o][0] +
            " 字 · 已过 " +
            r +
            "/" +
            n +
            " 关</small>",
          "bookOpt " + (c.grade === o ? "chosen" : ""),
          o,
        );
      })
      .join("");
    x(
      "选择教材",
      '<p class="info">按语文课本《写字表》编排，共 12 册。</p><div class="bookGrid">' + e + "</div>",
    );
  }
  function ae() {
    var t;
    if (s.mode === 1) return K();
    if (s.mode === 2) return R();
    const e = a.sets
      .map((o, n) =>
        d(
          "stage",
          "<b>" + (n + 1) + '</b><span class="stars">' + oe(l.stars[0][n] || 0, 14) + "</span>",
          "levelOpt " + (n === s.level ? "chosen" : ""),
          n,
        ),
      )
      .join("");
    x(
      "选择关卡",
      '<p class="info">' +
        a.name +
        " · " +
        a.items.length +
        " 字　已过 " +
        Object.keys(l.stars[0]).length +
        " / " +
        a.sets.length +
        ' 关</p><div class="levelGrid">' +
        e +
        "</div>",
      "",
      "levelBox",
    );
    (t = select(".levelOpt.chosen")) == null ||
      t.scrollIntoView({
        block: "nearest",
      });
  }
  const Le = ([e, t]) => (t.startsWith("语文园地") ? "" : e + "　") + t;
  function K() {
    var o, n;
    const e = (o = l.states[1]) == null ? undefined : o.level,
      t = a.texts
        .map((r, f) => {
          const h = a.units.map(([m], y) => (m === f ? y : -1)).filter((m) => m >= 0),
            v = h.filter((m) => l.stars[1][m]).length;
          return d(
            "lesson",
            "<div><b>" +
              Le(r) +
              "</b><small>" +
              r[2].map((m) => a.items[m][0]).join(" ") +
              '</small></div><span class="pill">' +
              v +
              "/" +
              h.length +
              " 组</span>" +
              i("next", 15),
            "lessonOpt " + (h.includes(e) ? "chosen" : ""),
            f,
          );
        })
        .join("");
    x(
      "分课练习",
      '<p class="info">' +
        a.name +
        " · " +
        a.texts.length +
        ' 个课文及园地分组</p><label class="search">' +
        i("search", 19) +
        '<input id="query" placeholder="搜课名或生字" type="search" aria-label="搜课名或生字" autocomplete="off"></label><div id="lessonList">' +
        t +
        '</div><p id="none" class="info" hidden>本册没有找到，试试其他字或切换教材。</p>',
      d("books", "切换教材", "secondary") +
        (e != null ? d("unit", "接着练" + i("arrow", 16), "primary", e) : ""),
      "lessonBox",
    );
    e != null &&
      ((n = select(".lessonOpt.chosen")) == null ||
        n.scrollIntoView({
          block: "nearest",
        }));
    select("#query").oninput = (r) => {
      const f = r.target.value.replace(/\s/g, "");
      let h = 0;
      X(".lessonOpt").forEach((v) => {
        v.hidden = !v.textContent.replace(/\s/g, "").includes(f);
        v.hidden || h++;
      });
      select("#none").hidden = !!h;
      select(".inside").scrollTop = 0;
    };
  }
  function ze(e) {
    const t = a.texts[e];
    let o = 0;
    const n = a.units
      .map(([r, f], h) =>
        r !== e
          ? ""
          : d(
              "unit",
              "<div><span>第 " +
                ++o +
                " 组</span><b>" +
                f.map((v) => a.items[v][0]).join(" ") +
                '</b></div><span class="stars">' +
                oe(l.stars[1][h] || 0) +
                "</span>" +
                i("next", 17),
              "unitOpt",
              h,
            ),
      )
      .join("");
    x(
      Le(t),
      '<p class="info">' +
        a.name +
        " · 本课 " +
        t[2].length +
        " 字，点一组开始消除。</p>" +
        n +
        "<details><summary>先看生字和拼音</summary>" +
        ie(t[2]) +
        "</details>",
      d("lessons", i("back", 16) + "返回课表", "secondary"),
    );
  }
  function ie(e) {
    return (
      '<div class="wordGrid">' +
      e
        .map((t) => {
          const [o, n, r] = a.items[t],
            f = "<span>" + n + "</span><b>" + o + "</b><small>" + r + "</small>";
          return w
            ? '<div class="word">' + f + "</div>"
            : d("say", f + i("sound", 13), "word", t, 'aria-label="听例词 ' + r + '"');
        })
        .join("") +
      "</div>"
    );
  }
  function R() {
    const e = l.wrong.length;
    x(
      "错字本",
      '<p class="info">' +
        a.name +
        " · 待复习 " +
        e +
        " 字</p>" +
        (e
          ? '<p class="note">下次独立配对正确就会移出。错字不足 3 个时，会加入本册其他生字陪练。</p>' +
            ie(l.wrong)
          : '<div class="empty"><span class="gold">' +
            i("star", 59) +
            "</span><h3>本册没有待复习的错字</h3><p>配错的汉字会自动收在这里。</p></div>"),
      e
        ? d("review", "复习错字" + i("arrow", 18), "primary")
        : d("continue", "继续闯关" + i("arrow", 18), "primary"),
    );
  }
  function le() {
    const e = s.mode !== 2 && s.level + 1 === ye(),
      t =
        s.mode === 2
          ? l.wrong.length
            ? "继续复习"
            : "查看错字本"
          : e
            ? s.mode === 0
              ? "返回选关"
              : "返回课表"
            : s.mode === 0
              ? "下一关"
              : a.units[s.level][0] === a.units[s.level + 1][0]
                ? "下一组"
                : "下一课",
      o = s.mode === 2 ? "复习完成" : s.score === 3 ? "完美消除！" : "闯关成功！",
      n =
        '<div class="award">' +
        oe(s.score, 47) +
        '</div><p class="stats">配错 ' +
        s.errors +
        " 次　提示 " +
        s.helps +
        ' 次</p><h3 class="reviewTitle">本轮生字' +
        (w ? "" : " · 点卡片听例词") +
        "</h3>" +
        ie(s.ids);
    x(o, n, d("restart", "再玩一次", "secondary") + d("next", t + i("arrow", 17), "primary"), "resultBox");
  }
  function Be() {
    x(
      "怎么玩",
      '<ol class="tips"><li><b>消除一对</b>点一个汉字和它的拼音，先点哪张都行。再点一次取消，点同类卡片可以改选。</li><li><b>按教材练习</b>左上角切换年级和册次。点“整册闯关”或关卡号可跳关，点“分课练习”能搜课文和生字。点汉字看例词，多音字按例词读音配对，轻声不标调。</li><li><b>收集星星</b>没有配错或使用提示得三星。配错和提示合计 1～2 次得两星，更多得一星。</li><li><b>复习错字</b>配错的汉字进本册错字本，下一次独立答对就能移出。进度只保存在当前浏览器。</li></ol><div class="note">' +
        (w
          ? "轻量离线版含本地音效。需要听例词，请打开完整包里的 index.html。"
          : "配对成功会播放例词。右上角可分别设置音效和朗读。") +
        "</div>",
      d("close", "知道了", "primary"),
    );
  }
  function De() {
    const e = (t, o) =>
      d(
        "toggle",
        o + '<span class="toggle ' + (c[t] ? "yes" : "") + '"><i></i></span>',
        "setting",
        t,
        'role="switch" aria-checked="' + c[t] + '"',
      );
    x(
      "声音设置",
      e("sound", "游戏音效") +
        (w ? "" : e("voice", "配对成功后朗读")) +
        '<p class="note">' +
        (w
          ? "轻量版含 6 种本地游戏音效。需要点读请使用完整包。"
          : "关闭自动朗读后，仍可点结算页的生字卡重听例词。") +
        "</p>",
      d("close", "完成", "primary"),
      "compact",
    );
  }
  function Ge(e) {
    c[e] = !c[e];
    L();
    J();
    c[e] || (e === "sound" ? ee : z).pause();
    c[e] && e === "sound" && g("tap");
    const t = select('[data-go="toggle"][data-v="' + e + '"]');
    t.setAttribute("aria-checked", c[e]);
    t.querySelector(".toggle").classList.toggle("yes", c[e]);
  }
  const W = {
    books: Ze,
    book: (e) => (+e === c.grade ? V() : ke(+e)),
    mode: (e) => Ie(+e),
    levels: ae,
    stage: (e) => Q(0, +e),
    lessons: K,
    lesson: (e) => ze(+e),
    unit: (e) => Q(1, +e),
    hint: He,
    shuffle: Ne,
    restart: Pe,
    settings: De,
    toggle: Ge,
    help: Be,
    close: V,
    next: Ve,
    review: Me,
    result: le,
    continue: () => H(l.states[0] || E(0, 0)),
    say: (e) => se(+e, true),
    tile: (e) => Ee(+e),
    reload: () => location.reload(),
  };
  document.addEventListener("click", (e) => {
    var o;
    if (G || q) return;
    if (e.target === k) return V();
    const t = e.target.closest("[data-go]");
    !t ||
      t.disabled ||
      (!k.hidden && !k.contains(t)) ||
      (o = W[t.dataset.go]) == null ||
      o.call(W, t.dataset.v);
  });
  document.addEventListener("keydown", (e) => {
    if (!k.hidden && (e.key === "Escape" && V(), e.key === "Tab")) {
      const t = X("#modal button,#modal input,#modal summary").filter((r) => r.getClientRects().length),
        o = t[0],
        n = t[t.length - 1];
      document.activeElement === (e.shiftKey ? o : n) && (e.preventDefault(), (e.shiftKey ? n : o).focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden ? (O(), z.pause(), ee.pause()) : A();
  });
  window.addEventListener("pagehide", O);
  window.addEventListener("pageshow", A);
  ke(c.grade, true);
})();
