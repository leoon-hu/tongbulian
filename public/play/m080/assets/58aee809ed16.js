(() => {
  const [V, It] = [
      [
        [
          [3, 0, 5],
          [2, 1, 3],
          [3, 2, 2],
          [4, 7, 2],
          [3, 3, 4],
          [2, 4, 6],
          [4, 5, 4],
          [5, 6, 4],
          [6, 7, 3],
          [4, 0, 7],
        ],
        [
          [2, 7, 3],
          [3, 1, 2],
          [2, 0, 5],
          [3, 4, 4],
          [4, 2, 3],
          [4, 5, 5],
          [3, 3, 6],
          [5, 7, 5],
          [6, 6, 4],
          [4, 0, 8],
        ],
        [
          [2, 0, 1, 1, 2],
          [2, 7, 2, 2, 1],
          [3, 1, 1, 5, 2],
          [2, 3, 2, 4, 3],
          [3, 5, 2, 7, 2],
          [3, 4, 3, 6, 2],
          [4, 6, 3, 0, 2],
          [4, 2, 2, 3, 4],
          [5, 7, 3, 1, 3],
          [6, 0, 3, 5, 2],
        ],
      ],
      {
        room: "fee2c28070aa",
        phone: "fedb00e6038e",
        logo: "1cfe262fd160",
        s0: "03ee5715b019",
        s1: "169daaeb65cd",
        s2: "b3d530b25806",
        s3: "d78df86237de",
        s4: "0019794ad492",
        s5: "081dfab168a9",
        s6: "f8f55afa7bbd",
        s7: "0f0085a9338a",
        chef: "8e6b6985a5d8",
        yay: "186dd7183b73",
        cup: "a16e1f2d1f69",
        bell: "d551f4147230",
      },
    ],
    m = (t) => document.querySelector(t);
  const M = (t, e) => {
      m(t).innerHTML = e;
    },
    ft = (t, e = false) => {
      var s;
      return (
        ((s = document.getElementById("inline-" + t)) == null ? undefined : s.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    k = (t) => '<img alt="" draggable="false" src="' + ft(It[t]) + '">',
    Ct = {
      minus: '<path d="M5 12h14" stroke-width="2.9"/>',
      edit: '<path d="M21 7 17 3 4 16l-1 5 5-1ZM14 6l4 4"/>',
      swap: '<path d="M4 9a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 15a8 8 0 0 1-14 3l-2-3m0 6v-6h6"/>',
      book: '<path d="M4 6a3 3 0 0 1 3-3h13v18H7a3 3 0 0 1-3-3Zm0 12a3 3 0 0 1 3-3h13M8 7h8m-8 4h5"/>',
      trash: '<path d="M3 6h18M9 3h6M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
      hand: '<path d="M9 12V4a2 2 0 1 1 4 0v6l2-1 5 2q2 .5 2 3l-1 6q0 2-2 2h-8q-2 0-4-2l-5-6c0-2 1-3 3-2l4 3Z"/><path d="M5 7Q2 6 3 3"/>',
      tray: '<path d="M2 19h20m-19-3a9 9 0 0 1 18 0zM12 7V4m-2 0h4"/>',
      star: '<path stroke="#e68308" stroke-width="1.5" fill="#ffcc25" d="M11 2.8q1-2 2 0l2.5 5 5.6.8q2.1.4.6 2l-4 4 1 5.6q.3 2-1.5 1L12 18.7 6.8 21.3q-1.9 1-1.6-1l1-5.7-4-4q-1.5-1.7.6-2l5.7-.8Z"/><path d="m5 10.4 4.5-.8 2.3-4.5" stroke="#fff5ad"/>',
      sound: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<path d="M6.9 7C6.9 1 17.4 1 17.4 7c0 4-5.4 3.5-5.4 7.5M12 20h.1" stroke-width="3.6"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      plus: '<path d="M5 12h14M12 5v14" stroke-width="2.8"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      bulb: '<path d="M8 16c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8Z" fill="#ffd037" stroke="#aa5a08" stroke-width="1.6"/><path d="M9 11l3 3 3-3" stroke="#eb8b1b"/><path d="M8 8q.5-3 3-3.6" stroke="white"/><path d="M9 19h6m-5 3h4" stroke="#96551a"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
      down: '<path d="m5 9 7 7 7-7" stroke-width="3"/>',
      back: '<path d="M3 10h11a6 6 0 1 1 0 12H8M9 4l-6 6 6 6"/>',
      reset: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
      list: '<rect x="4" y="4" width="16" height="18" rx="3" fill="#fff2d6"/><rect x="9" y="2" width="6" height="4" rx="1" fill="#fff"/><path d="m8 13 3 3 5-6"/>',
    },
    d = (t, e = 20) =>
      '<svg aria-hidden="true" width="' +
      e +
      '" height="' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
      Ct[t] +
      "</svg>",
    x = (t) => ' aria-label="' + t + '"',
    l = (t, e, s = "", n = "", o = "") =>
      '<button type="button" data-act="' +
      t +
      '" data-v="' +
      n +
      '" class="' +
      s +
      '" ' +
      o +
      ">" +
      e +
      "</button>",
    mt = "cake.primary.v1",
    y = m("#mask"),
    Y = m("#modal"),
    j = m("#sound"),
    st = ["乘法点单", "平均分配", "双拼挑战"],
    L = ["曲奇", "甜甜圈", "纸杯蛋糕", "巧克力蛋糕", "牛角包", "马卡龙", "华夫饼", "草莓"],
    S = ["块", "个", "个", "块", "个", "个", "块", "颗"],
    bt = (t) => t.reduce((e, s) => e + s, 0),
    U = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, s) => s,
      ),
    T = (t) => Math.floor(Math.random() * t),
    lt = (t) => {
      const e = t.slice();
      for (let s = e.length - 1; s > 0; s--) {
        const n = T(s + 1);
        [e[s], e[n]] = [e[n], e[s]];
      }
      return e;
    },
    vt = V.flat().length * 3;
  let c = {
    idx: 0,
    type: 0,
    custom: null,
    sound: true,
    stars: {},
    draft: {},
  };
  var pt;
  try {
    const t = JSON.parse(localStorage.getItem(mt));
    t != null && t.stars && t.draft && (pt = V[t.type]) != null && pt[t.idx] && (c = t);
  } catch {}
  let a,
    i,
    I = [],
    D,
    _,
    p = null,
    C = 0,
    g,
    W = 0;
  const tt = () => bt(Object.values(c.stars)),
    G = () => (c.custom ? "custom" : c.type + "-" + c.idx),
    St = () => (c.custom ? 0 : c.stars[G()] || 0);
  function w() {
    c.draft[G()] = i;
    try {
      localStorage.setItem(mt, JSON.stringify(c));
    } catch {}
  }
  function b(t) {
    var e;
    if (c.sound)
      try {
        const s = ft(t, true);
        j.pause();
        j.volume = 0.63;
        j.getAttribute("src") === s && j.readyState ? (j.currentTime = 0) : (j.src = s);
        (e = j.play()) == null || e.catch(() => {});
      } catch {}
  }
  function z(t, e = 2150) {
    clearTimeout(_);
    m("#toast").textContent = t;
    m("#toast").classList.add("show");
    _ = setTimeout(() => m("#toast").classList.remove("show"), e);
  }
  function X() {
    clearTimeout(_);
    m("#toast").classList.remove("show");
  }
  function Z(t, e, s = "", n = "") {
    X();
    y.hidden && (D = document.activeElement);
    y.hidden = false;
    document.body.classList.add("locked");
    Y.className = n;
    Y.innerHTML =
      '<div class="modalHead"><h2 id="caption">' +
      t +
      "</h2>" +
      l("close", d("close"), "close", "", x("关闭")) +
      '</div><div class="scroll">' +
      e +
      "</div>" +
      (s ? '<div class="mBtns">' + s + "</div>" : "");
    m(".modalHead button").focus({
      preventScroll: true,
    });
  }
  function K() {
    y.hidden ||
      ((y.hidden = true),
      (Y.innerHTML = ""),
      document.body.classList.remove("locked"),
      D != null &&
        D.isConnected &&
        D.focus({
          preventScroll: true,
        }));
  }
  const nt = (t) =>
    '<span class="stars">' +
    [1, 2, 3].map((e) => '<i class="' + (e > t ? "dim" : "") + '">' + d("star", 18) + "</i>").join("") +
    "</span>";
  function ot() {
    M(
      "#score",
      l(
        "book",
        d("star", 25) + "<b>" + tt() + "</b><span>/ " + vt + "</span>",
        "cap",
        "",
        x("已收集 " + tt() + " 颗星，打开订单簿"),
      ),
    );
    M(
      "#settings",
      l(
        "audio",
        d(c.sound ? "sound" : "mute", 22),
        "cap round",
        "",
        x(c.sound ? "关闭音效" : "开启音效") + ' aria-pressed="' + c.sound + '"',
      ) + l("help", d("help", 20), "cap round", "", x("游戏玩法")),
    );
  }
  function At(t, e) {
    const [s, n, o, r = -1, u = 0] = t,
      h = u ? [n, r] : [n],
      f = o + u,
      v = f * s,
      O = U(L.length).filter(($) => !h.includes($)),
      R = [...h, ...O.slice(0, 4 - h.length)].sort(($, Ht) => $ - Ht),
      jt = u ? "份" : S[n],
      Tt = e === 1 ? o : v,
      Et = e === 1 ? v + " ÷ " + s : f + " × " + s;
    return {
      type: e,
      tables: s,
      a: n,
      b: r,
      each: o,
      extra: u,
      per: f,
      all: v,
      unit: jt,
      answer: Tt,
      text: Et,
      menu: R,
      targets: h,
    };
  }
  function dt() {
    return {
      active: 0,
      plates: !c.custom && c.type === 0 && c.idx === 0 ? [[0, 0], [0], [0, 0, 0]] : U(a.tables).map(() => []),
      phase: "plate",
      plateMiss: false,
      mathMiss: false,
      options: [],
      wrong: [],
    };
  }
  function N(t, e, s = null, n = false, o = false) {
    var u;
    A();
    K();
    X();
    s || ((c.type = t), (c.idx = e));
    c.custom = s;
    a = At(s ? s.data : V[t][e], t);
    I = [];
    const r = c.draft[G()];
    i =
      !n &&
      r &&
      ((u = r.plates) == null ? undefined : u.length) === a.tables &&
      r.plates.every((h) => Array.isArray(h) && h.every((f) => a.menu.includes(f)))
        ? r
        : dt();
    i.phase === "done" && !o && (i = dt());
    zt();
    w();
  }
  function B() {
    return 3 - Number(i.plateMiss) - Number(i.mathMiss);
  }
  function J(t, e) {
    return i.plates[e].filter((s) => s === t).length;
  }
  const Q = (t) =>
      i.plates[t].length === a.per && J(a.a, t) === a.each && (!a.extra || J(a.b, t) === a.extra),
    gt = () => U(a.tables).find((t) => !Q(t)),
    P = () => bt(i.plates.map((t) => t.length)),
    E = (t, e) => e + S[t] + L[t];
  function Ot() {
    const t = (n) => "<b>" + n + "</b>",
      e = (n, o) => '<span class="noun">' + t(o) + " " + S[n] + k("s" + n) + L[n] + "</span>",
      s = "<span>一共 " + t(a.tables) + " 桌</span>";
    return a.type === 1
      ? "<span>把 " + e(a.a, a.all) + "</span>，<span>平均分给 " + t(a.tables) + " 桌</span>"
      : a.type === 2
        ? "<span>每桌 " + e(a.a, a.each) + "</span> 和 " + e(a.b, a.extra) + "，" + s
        : "<span>每桌放 " + e(a.a, a.each) + "</span>，" + s;
  }
  function Nt() {
    const t = c.custom ? (c.custom.random ? "随机订单" : "自选订单") : "新订单";
    M(
      "#ticket",
      '<div class="chef">' +
        k("chef") +
        '</div><div class="receipt"><div class="headrow"><h2>' +
        t +
        "</h2><span>" +
        st[a.type] +
        "</span>" +
        (c.custom ? "" : "<small>" + (c.idx + 1) + " / 10</small>") +
        '</div><div class="request">' +
        Ot() +
        "</div></div>" +
        l("book", d("book", 20) + "订单簿" + d("down", 15), "bookbtn"),
    );
  }
  const Pt = [[], [1], [2], [3], [2, 2], [3, 2], [3, 3], [2, 3, 2], [3, 2, 3], [3, 3, 3]];
  function Dt(t) {
    const e = i.plates[t],
      s = e.length;
    if (!s) return '<span class="empty">' + d("plus", 26) + "</span>";
    const n = Pt[s],
      o = [0, 36, 29, 23.5, 22.5, 21, 20, 16.3, 16, 15.8][s];
    let r = 0,
      u = "";
    for (let h = 0; h < n.length; h++)
      for (let f = 0; f < n[h]; f++) {
        const v = 50 + (f - (n[h] - 1) / 2) * (o + 1.3),
          O = 50 + (h - (n.length - 1) / 2) * (o * 1.36);
        u +=
          '<i data-slot="' +
          r +
          '" style="left:' +
          v +
          "%;top:" +
          O +
          "%;width:" +
          o +
          '%">' +
          k("s" + e[r]) +
          "</i>";
        r++;
      }
    return u;
  }
  const Yt = (t) => {
    const e = a.menu
      .filter((s) => J(s, t) > 0)
      .map((s) => E(s, J(s, t)))
      .join("，");
    return t + 1 + "号桌，" + (e || "空盘");
  };
  function Jt(t = -1) {
    var s;
    const e = i.phase !== "plate";
    if (
      ((m("#dishes").className = "count" + a.tables),
      M(
        "#dishes",
        i.plates
          .map((n, o) => {
            const r = o === i.active && !e,
              u = n.length,
              h = '<span class="tableNo">' + (o + 1) + ' 号桌</span><span class="plate">' + Dt(o) + "</span>",
              f = e
                ? '<div class="served">' + d("ok", 14) + u + " " + a.unit + "</div>"
                : '<div class="step">' +
                  l("less", d("minus", 17), "", o, x(o + 1 + "号桌拿走最后一份") + (u ? "" : " disabled")) +
                  "<strong>" +
                  u +
                  "<small> " +
                  a.unit +
                  "</small></strong>" +
                  l("more", d("plus", 17), "", o, x(o + 1 + "号桌再放一份")) +
                  "</div>";
            return (
              '<div data-desk="' +
              o +
              '" class="desk' +
              (r ? " active" : "") +
              (e ? " frozen" : "") +
              '">' +
              l("select", h, "dish", o, x(Yt(o)) + ' aria-pressed="' + r + '"' + (e ? " disabled" : "")) +
              f +
              "</div>"
            );
          })
          .join(""),
      ),
      t >= 0 && !rt())
    ) {
      const n = m('[data-desk="' + t + '"] .plate i:last-child img');
      (s = n == null ? undefined : n.animate) == null ||
        s.call(
          n,
          [
            {
              transform: "translateY(-18px) scale(.6)",
            },
            {
              transform: "translateY(3px) scale(1.07)",
              offset: 0.74,
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 260,
            easing: "ease-out",
          },
        );
    }
  }
  function Ut(t = "") {
    const e = i.phase !== "plate",
      s = e ? "每桌都摆对了！现在算一算。" : t || "点盘子选桌，点甜品摆盘",
      n = e
        ? ""
        : '<div class="tools">' +
          l("undo", d("back", 17) + "撤销", "tiny", "", I.length ? "" : "disabled") +
          l("clear", d("trash", 17) + "清空", "tiny", "", P() ? "" : "disabled") +
          "</div>";
    M(
      "#tips",
      '<div class="instruction' +
        (t ? " attention" : "") +
        '">' +
        d(e ? "ok" : "hand", 19) +
        "<span>" +
        s +
        "</span></div>" +
        n,
    );
  }
  function Xt() {
    const e =
      a.type === 1
        ? "已摆 " + P() + " / " + a.all + " " + a.unit
        : "点甜品，送到 <b>" + (i.active + 1) + " 号桌</b>";
    M(
      "#counter",
      '<div class="trayHead"><h2>' +
        d("tray", 23) +
        "甜品柜</h2><span>" +
        e +
        '</span></div><div class="sweets">' +
        a.menu
          .map((s) =>
            l(
              "put",
              k("s" + s) + "<span>" + L[s] + "</span><i>" + d("plus", 14) + "</i>",
              "sweet c" + s,
              s,
              x("给" + (i.active + 1) + "号桌放一" + S[s] + L[s]),
            ),
          )
          .join("") +
        "</div>",
    );
  }
  function Zt() {
    M(
      "#actions",
      l("hint", d("bulb", 23) + "提示", "hint") +
        l("change", d("swap", 21) + "换一单", "plain") +
        (i.phase === "plate"
          ? l("verify", k("bell") + "我摆好了", "primary")
          : l("revise", d("back", 20) + "返回摆盘", "plain review")),
    );
  }
  function zt() {
    ot();
    Nt();
    m("#app").classList.toggle("busy", a.tables > 3);
    m("#app").classList.toggle("duo", a.type === 2);
    q();
  }
  function q(t = "", e = -1) {
    const s = i.phase !== "plate";
    if ((m("#app").classList.toggle("math", s), Jt(e), Ut(t), i.phase === "done")) {
      M(
        "#tips",
        '<div class="instruction">' +
          d("ok", 20) +
          "订单已完成</div>" +
          l("book", d("book", 16) + "查看成绩", "tiny"),
      );
      ee();
      return;
    }
    s ? kt() : Xt();
    Zt();
  }
  function it() {
    I.length > 59 && I.shift();
    I.push({
      active: i.active,
      plates: i.plates.map((t) => t.slice()),
    });
  }
  function et(t, e) {
    if (i.phase !== "plate" || !a.menu.includes(t)) return;
    const s = i.plates[e];
    if (s.length >= 9) {
      z("每盘最多放 9 份，可以点减号拿走。");
      b("again");
      return;
    }
    if (a.type === 1 && P() >= a.all) {
      z("已摆满 " + a.all + " " + a.unit + "，先拿走多余的再调整。");
      b("again");
      return;
    }
    X();
    it();
    s.push(t);
    i.active = e;
    const n = a.type !== 1 && Q(e);
    if (n) {
      const o = U(a.tables)
        .map((r) => (e + r + 1) % a.tables)
        .find((r) => !Q(r));
      o !== undefined && (i.active = o);
    }
    b(n ? "ready" : "drop");
    q("", e);
    w();
  }
  function yt(t, e) {
    const s = i.plates[t];
    s.length && (it(), s.splice(e, 1), (i.active = t), b("back"), q(), w());
  }
  function Bt(t, e) {
    if (i.phase === "plate") {
      if (i.active === t && e != null) {
        yt(t, +e);
        return;
      }
      i.active = t;
      b("tap");
      q();
      w();
    }
  }
  function Qt() {
    I.length && (Object.assign(i, I.pop()), X(), b("back"), q(), w());
  }
  function Ft() {
    P() !== 0 &&
      (it(),
      (i.plates = U(a.tables).map(() => [])),
      (i.active = 0),
      b("back"),
      q(),
      w(),
      z("已清空，可以撤销。", 1300));
  }
  function at(t, e = false) {
    const n = i.plates[t].find((o) => !a.targets.includes(o));
    if (n !== undefined) return t + 1 + " 号桌的" + L[n] + "放错啦，点它拿走。";
    if (a.type === 1 && !e) {
      const o = i.plates.map((r) => r.length);
      return Math.min(...o) !== Math.max(...o)
        ? "每桌一样多才是平均分，调整一下吧。"
        : "还没分完，再给每桌分一分。";
    }
    for (const o of a.targets) {
      const r = (o === a.a ? a.each : a.extra) - J(o, t);
      if (r) return t + 1 + " 号桌" + (r > 0 ? "还差" : "多了") + E(o, Math.abs(r)) + "。";
    }
    return "摆对了，试试算一算！";
  }
  function Vt(t) {
    const e = t.answer,
      s =
        t.type === 1
          ? [t.tables, t.all - t.tables, t.all, e - 1, e + 1, e + 2, e - 2]
          : [t.per + t.tables, e - t.per, e + t.per, e - t.tables, e + t.tables, e + 1, e - 1],
      n = [...new Set([...s, e + 1, e + 2, e + 3].filter((o) => o > 0 && o !== e))];
    return lt([e, ...lt(n.slice(0, 5)).slice(0, 3)]);
  }
  function Wt() {
    var s, n;
    const t = i.plates.findIndex((o) => o.some((r) => !a.targets.includes(r))),
      e = t >= 0 ? t : gt();
    if (e !== undefined) {
      i.plateMiss = true;
      i.active = e;
      b("again");
      q(at(e));
      w();
      rt() ||
        (n = (s = m('[data-desk="' + e + '"] .plate')).animate) == null ||
        n.call(
          s,
          [
            {
              transform: "none",
            },
            {
              transform: "translateX(-6px)",
            },
            {
              transform: "translateX(6px)",
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 260,
          },
        );
      return;
    }
    i.phase = "quiz";
    i.options.length || (i.options = Vt(a));
    b("bell");
    q();
    w();
  }
  function kt() {
    const t =
      a.type === 1
        ? "每桌有多少" + a.unit + L[a.a] + "？"
        : a.type === 2
          ? "每桌 " + a.each + " ＋ " + a.extra + " ＝ " + a.per + " 份，一共多少份？"
          : "一共需要多少" + a.unit + L[a.a] + "？";
    M(
      "#counter",
      '<div class="mathHead"><h2>' +
        t +
        "</h2><strong>" +
        a.text +
        ' ＝ <i>?</i></strong></div><div class="answers">' +
        i.options
          .map((e) =>
            l(
              "answer",
              e + " " + a.unit,
              i.wrong.includes(e) ? "bad" : "",
              e,
              i.wrong.includes(e) ? "disabled" : "",
            ),
          )
          .join("") +
        '</div><p id="think" role="status">' +
        (i.wrong.length ? Gt() : "选出正确的答案，完成订单。") +
        "</p>",
    );
  }
  function Gt() {
    return a.type === 1
      ? "总数除以桌数，再数一数其中一盘。"
      : "把 " + a.tables + " 个 " + a.per + " 加起来，再试试。";
  }
  function Kt(t) {
    if (!(i.phase !== "quiz" || i.wrong.includes(t))) {
      if (t !== a.answer) {
        i.mathMiss = true;
        i.wrong.push(t);
        b("again");
        kt();
        w();
        return;
      }
      i.phase = "done";
      c.custom || (c.stars[G()] = Math.max(B(), St()));
      b(B() === 3 ? "win" : "good");
      w();
      ot();
      q();
      te();
    }
  }
  const rt = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  function Rt() {
    Z(
      "甜品店怎么玩？",
      '<div class="welcome">' +
        k("chef") +
        "<b>跟着订单摆一摆，再算一算！</b></div><h3>① 选桌，再放甜品</h3><p>粉色盘子是当前桌。点下方甜品就能放入，也能把甜品拖到任意桌。乘法和双拼订单中，一桌摆对后会自动选下一桌。</p><h3>② 调整盘子</h3><p>点盘子切换桌号。点粉色盘里的某份甜品可拿走它。加号再放一份，减号拿走最后一份。清空或摆错了，都可以撤销。</p><h3>③ 交单赚星星</h3><p>点“我摆好了”，按盘里的数量算一算。完成得 1 星，第一次摆对和第一次算对各加 1 星。每单保留最好成绩。</p><h3>自己出题</h3><p>订单簿里有三类订单，能自选桌数和甜品，也可以随机接单。自选和随机订单不计入总星数。订单进度存在当前浏览器里。</p>",
      l("close", "知道啦", "primary"),
    );
  }
  function $t() {
    const t = gt();
    let e,
      s = "";
    if (i.phase === "quiz")
      ((e =
        a.type === 1
          ? "把 " +
            E(a.a, a.all) +
            " 平均分给 " +
            a.tables +
            " 桌。每桌的数量相同，数其中一盘就能验证你的答案。"
          : "每桌有 " +
            a.per +
            " " +
            a.unit +
            "，共 " +
            a.tables +
            " 桌。把每桌的数量连加起来，也可以用乘法。"),
        (s =
          a.type === 1
            ? a.all + " ÷ " + a.tables + " ＝ ？"
            : Array(a.tables).fill(a.per).join(" ＋ ") + " ＝ ？"));
    else if (t === undefined) e = "每一桌的甜品都符合订单了。现在点“我摆好了”，选择正确答案吧！";
    else {
      const n = Q(i.active) ? t : i.active,
        o = i.plates[n].some((r) => !a.targets.includes(r));
      e =
        a.type === 1
          ? "每一轮给每桌各放一" + S[a.a] + L[a.a] + "，分完这一轮再分下一轮。"
          : a.type === 2
            ? "一盘要有 " + E(a.a, a.each) + " 和 " + E(a.b, a.extra) + "。先摆好一种，再摆另一种。"
            : "每桌要有 " + E(a.a, a.each) + "，每盘的数量应该相同。";
      s = o
        ? at(n)
        : a.type === 1
          ? "现在已摆 " + P() + " " + a.unit + "，还剩 " + (a.all - P()) + " " + a.unit + "。"
          : at(n, true);
    }
    Z(
      "小店长提示",
      '<div class="coach">' +
        k("chef") +
        "<p>" +
        e +
        "</p></div>" +
        (s ? '<div class="sum">' + s + "</div>" : ""),
      l("close", "我来试试", "primary"),
    );
  }
  function wt(t, e) {
    return (
      '<div class="tabs">' +
      st.map((s, n) => l(e, s, "", n, 'aria-pressed="' + (t === n) + '"')).join("") +
      "</div>"
    );
  }
  function ut(t = a.type) {
    C = t;
    const e = Object.keys(c.stars).length,
      s = [
        "知道每桌几份，算一共需要几份。",
        "把同一种甜品平均分给每桌。",
        "先把两种甜品摆在一起，再算总数。",
      ],
      n =
        '<div class="booksummary"><b>已完成 ' +
        e +
        " / 30 单</b><span>" +
        d("star", 20) +
        tt() +
        " / " +
        vt +
        "</span></div>" +
        wt(t, "tab") +
        '<p class="chapter">' +
        s[t] +
        '</p><div class="map">' +
        V[t]
          .map(([o, r, u, h, f], v) => {
            const O = t + "-" + v,
              ct = !c.custom && c.idx === v && c.type === t,
              R = f ? u + "＋" + f + "，" + o + "桌" : t === 1 ? u * o + "分给" + o + "桌" : u + " × " + o;
            return l(
              "open",
              "<strong>第 " +
                (v + 1) +
                " 单</strong><div>" +
                k("s" + r) +
                (f ? k("s" + h) : "") +
                "</div><small>" +
                R +
                "</small>" +
                nt(c.stars[O] || 0),
              ct ? "current" : "",
              v,
              x("第 " + (v + 1) + " 单，" + (c.stars[O] || 0) + "颗星"),
            );
          })
          .join("") +
        "</div>";
    Z(
      "我的订单簿",
      n,
      l("custom", d("edit", 18) + "自选订单", "plain") + l("random", d("swap", 18) + "随机一单", "primary"),
      "listing",
    );
  }
  function xt(t) {
    const e = T(5) + 2,
      s = T(8),
      n = (s + T(7) + 1) % 8,
      o = T(t === 2 ? 4 : 7) + 2,
      r = t === 2 ? [e, s, o, n, 1 + T(9 - o)] : [e, s, o];
    c.custom && JSON.stringify(r) === JSON.stringify(c.custom.data) && (r[0] = e === 6 ? 2 : e + 1);
    N(
      t,
      0,
      {
        type: t,
        data: r,
        random: true,
      },
      true,
    );
    b("bell");
  }
  function Mt() {
    g = {
      type: C,
      n: a.tables,
      a: a.a,
      each: Math.min(a.each, C === 2 ? 9 - (a.extra || 1) : 9),
      b: a.b < 0 ? (a.a + 1) % 8 : a.b,
      extra: a.extra || 1,
    };
    F();
  }
  function F() {
    const t = g,
      e = t.type === 2;
    function s(r) {
      const u = e ? (r === "a" ? t.b : t.a) : -1;
      return (
        "<label>" +
        k("s" + t[r]) +
        '<select aria-label="' +
        (r === "a" ? "第一种甜品" : "第二种甜品") +
        '" data-field="' +
        r +
        '">' +
        L.map(
          (h, f) =>
            '<option value="' +
            f +
            '" ' +
            (f === t[r] ? "selected" : "") +
            (f === u ? " disabled" : "") +
            ">" +
            h +
            "</option>",
        ).join("") +
        "</select></label>"
      );
    }
    function n(r, u, h, f, v) {
      return (
        '<div class="num">' +
        l("number", d("minus", 18), "", r + "-0", x("减少" + v) + (t[r] <= u ? " disabled" : "")) +
        "<b>" +
        t[r] +
        f +
        "</b>" +
        l("number", d("plus", 18), "", r + "-1", x("增加" + v) + (t[r] >= h ? " disabled" : "")) +
        "</div>"
      );
    }
    const o =
      t.type === 1
        ? "将生成 " + E(t.a, t.each * t.n) + " 平均分给 " + t.n + " 桌的题目。"
        : e
          ? "两种甜品合起来，每桌最多 9 份。"
          : "每桌最多 9 份，可设置 2 到 6 桌。";
    Z(
      "自选订单",
      wt(t.type, "customType") +
        '<div class="config"><div class="configrow"><b>用餐桌数</b>' +
        n("n", 2, 6, "桌", "桌数") +
        '</div><h3>选择每桌要放的甜品</h3><div class="configrow">' +
        s("a") +
        n("each", 1, e ? 9 - t.extra : 9, S[t.a], "第一种甜品数量") +
        "</div>" +
        (e
          ? '<div class="configrow">' +
            s("b") +
            n("extra", 1, 9 - t.each, S[t.b], "第二种甜品数量") +
            "</div>"
          : "") +
        "<p>" +
        o +
        "</p></div>",
      l("book", "返回订单簿", "plain") + l("create", "生成订单", "primary"),
    );
  }
  function _t() {
    const { type: t, n: e, a: s, each: n, b: o, extra: r } = g;
    N(
      t,
      0,
      {
        type: t,
        data: t === 2 ? [e, s, n, o, r] : [e, s, n],
      },
      true,
    );
  }
  function Lt() {
    const t = a.type === 1 ? a.each : a.all,
      e = a.text + " ＝ " + t + "（" + a.unit + "）",
      s =
        a.type === 1
          ? "每一桌都分到 " + E(a.a, a.each) + "。"
          : "一共需要 " + (a.extra ? a.all + " 份甜品" : E(a.a, a.all)) + "。",
      n = Array(a.tables).fill(a.per).join(" ＋ ") + " ＝ " + a.all;
    return (
      '<div class="sum"><strong>' +
      e +
      "</strong><div>" +
      (a.type === 2
        ? "每桌 " + a.each + " ＋ " + a.extra + " ＝ " + a.per + " 份"
        : a.type === 1
          ? "验算　" + a.each + " × " + a.tables + " ＝ " + a.all
          : n) +
      "</div></div><p>" +
      s +
      "</p>"
    );
  }
  function te() {
    const t = B(),
      e = !c.custom && Object.keys(c.stars).length === 30;
    let s =
      t === 3
        ? "摆盘和计算都一次答对！"
        : i.plateMiss && i.mathMiss
          ? "你找到了正确的摆法和答案！"
          : i.plateMiss
            ? "你的算式一次就答对了！"
            : "你一次就摆对了所有餐桌！";
    const n = '<div class="win">' + k(e ? "cup" : "yay") + nt(t) + "<h3>" + s + "</h3>" + Lt() + "</div>";
    if (
      (Z(
        e ? "30 单全部完成！" : "订单完成啦！",
        n,
        l("again", d("reset", 18) + "再做一次", "plain") +
          l(
            c.custom && !c.custom.random ? "custom" : "next",
            (c.custom ? "再出一题" : "下一单") + d("arrow", 18),
            "primary",
          ),
        "results",
      ),
      !rt() && Element.prototype.animate)
    )
      for (let o = 0; o < 19; o++) {
        const r = document.createElement("span");
        r.className = "ribbon";
        r.style.left = T(96) + "%";
        r.style.background = ["#ffc436", "#ff7897", "#73c3ff", "#4cd1b0"][o % 4];
        document.body.append(r);
        r.animate(
          [
            {
              transform: "rotate(0deg)",
            },
            {
              transform: "translateY(90vh) rotate(640deg)",
              opacity: 0,
            },
          ],
          {
            duration: 1450 + T(680),
            delay: T(340),
            fill: "both",
          },
        ).onfinish = () => r.remove();
      }
  }
  function ee() {
    const t = !!c.custom && !c.custom.random;
    M("#counter", '<div class="reviewText">' + nt(B()) + Lt() + "</div>");
    M(
      "#actions",
      l("again", d("reset", 19) + "再做一次", "plain") +
        l(t ? "custom" : "next", (t ? "再出一题" : "下一单") + d("arrow", 18), "primary"),
    );
  }
  function ae() {
    var e;
    if ((e = c.custom) != null && e.random) {
      xt(a.type);
      return;
    }
    if (c.custom) {
      C = a.type;
      Mt();
      return;
    }
    const t = c.idx === 9 ? (c.type + 1) % st.length : c.type;
    N(t, (c.idx + 1) % 10);
  }
  function se(t, e, s, n) {
    var o;
    switch (
      ([
        "put",
        "more",
        "less",
        "select",
        "answer",
        "open",
        "next",
        "change",
        "create",
        "audio",
        "undo",
        "clear",
        "verify",
        "again",
        "close",
      ].includes(t) || b("tap"),
      t)
    ) {
      case "close":
        K();
        break;
      case "book":
        ut();
        break;
      case "tab":
        ut(+e);
        break;
      case "random":
        xt(C);
        break;
      case "custom":
        i.phase === "done" && (y.hidden || Y.classList.contains("results")) && (C = a.type);
        Mt();
        break;
      case "customType":
        g.type = +e;
        g.type === 2 && (g.each = Math.min(g.each, 9 - g.extra));
        g.a === g.b && (g.b = (g.a + 1) % 8);
        F();
        break;
      case "number": {
        const [r, u] = e.split("-");
        g[r] += u === "1" ? 1 : -1;
        F();
        break;
      }
      case "create":
        _t();
        b("bell");
        break;
      case "audio":
        c.sound = !c.sound;
        j.pause();
        w();
        ot();
        b("tap");
        z(c.sound ? "音效已开启" : "音效已关闭", 1100);
        break;
      case "help":
        Rt();
        break;
      case "hint":
        $t();
        break;
      case "open":
        N(C, +e);
        b("bell");
        break;
      case "change":
      case "next":
        ae();
        b("bell");
        break;
      case "again":
        N(a.type, c.idx, c.custom, true);
        b("tap");
        break;
      case "put":
        et(+e, i.active);
        break;
      case "select":
        Bt(+e, (o = n.target.closest("[data-slot]")) == null ? undefined : o.dataset.slot);
        break;
      case "more": {
        const r = i.plates[+e];
        et(r.length ? r[r.length - 1] : a.a, +e);
        break;
      }
      case "less":
        yt(+e, -1);
        break;
      case "undo":
        Qt();
        break;
      case "clear":
        Ft();
        break;
      case "verify":
        Wt();
        break;
      case "revise":
        i.phase = "plate";
        q();
        w();
        break;
      case "answer":
        Kt(+e);
        break;
    }
  }
  document.addEventListener("change", (t) => {
    const e = t.target.dataset.field;
    e && ((g[e] = +t.target.value), F());
  });
  let H = null;
  document.addEventListener("pointerdown", (t) => {
    if (!t.isPrimary || t.button !== 0 || p) return;
    const e = t.target.closest("button:enabled");
    W = 0;
    H =
      t.pointerType === "touch" && e
        ? {
            id: t.pointerId,
            b: e,
            x: t.clientX,
            y: t.clientY,
            target: t.target,
          }
        : null;
    !(!y.hidden || i.phase !== "plate" || (e == null ? undefined : e.dataset.act) !== "put") &&
      ((p = {
        id: t.pointerId,
        b: e,
        k: +e.dataset.v,
        x: t.clientX,
        y: t.clientY,
        active: false,
      }),
      e.setPointerCapture(t.pointerId));
  });
  function qt(t, e) {
    var s;
    return (s = document.elementFromPoint(t, e)) == null ? undefined : s.closest("[data-desk]");
  }
  function A() {
    var t, e;
    p &&
      (p.active && (W = performance.now() + 350),
      p.b.classList.remove("picked"),
      (t = m("#ghost")) == null || t.remove(),
      (e = m(".over")) == null || e.classList.remove("over"),
      (p = null));
  }
  document.addEventListener("pointermove", (t) => {
    var o;
    if (t.pointerId !== (p == null ? undefined : p.id)) return;
    const e = t.clientX,
      s = t.clientY;
    if (!p.active) {
      if (Math.hypot(e - p.x, s - p.y) < 8) return;
      p.active = true;
      p.b.classList.add("picked");
      H = null;
      document.body.insertAdjacentHTML("beforeend", '<span id="ghost">' + k("s" + p.k) + "</span>");
    }
    m("#ghost").style.transform = "translate(" + (e - 27) + "px," + (s - 58) + "px) rotate(-6deg)";
    const n = qt(e, s);
    n !== m(".over") &&
      ((o = m(".over")) == null || o.classList.remove("over"), n == null || n.classList.add("over"));
    s < 35 && window.scrollBy(0, -10);
    s > innerHeight - 26 && window.scrollBy(0, 10);
  });
  document.addEventListener("pointerup", (t) => {
    if (t.pointerId === (p == null ? undefined : p.id)) {
      const s = p,
        n = qt(t.clientX, t.clientY);
      if ((A(), s.active)) {
        H = null;
        n &&
          requestAnimationFrame(() => {
            s.b.isConnected && y.hidden && et(s.k, +n.dataset.desk);
          });
        return;
      }
    }
    const e = H;
    e &&
      t.pointerId === e.id &&
      Math.hypot(t.clientX - e.x, t.clientY - e.y) < 8 &&
      e.b.contains(t.target) &&
      setTimeout(() => {
        H !== e ||
          !e.b.isConnected ||
          e.b.disabled ||
          ((H = null),
          (W = performance.now() + 250),
          e.target.dispatchEvent(
            new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
            }),
          ));
      }, 75);
  });
  document.addEventListener("pointercancel", (t) => {
    H = null;
    t.pointerId === (p == null ? undefined : p.id) && A();
  });
  document.addEventListener("lostpointercapture", (t) => {
    t.pointerId === (p == null ? undefined : p.id) && A();
  });
  document.addEventListener("click", (t) => {
    if (((H = null), t.detail && performance.now() < W)) return;
    if (t.target === y) {
      K();
      return;
    }
    const e = t.target.closest("button[data-act]");
    !e || e.disabled || (!y.hidden && !y.contains(e)) || (X(), se(e.dataset.act, e.dataset.v, e, t));
  });
  document.addEventListener("keydown", (t) => {
    if ((t.key === "Escape" && (y.hidden ? A() : K()), y.hidden || t.key !== "Tab")) return;
    const e = Array.from(Y.querySelectorAll("select:enabled,button:enabled")),
      s = e[0],
      n = e[e.length - 1];
    document.activeElement === (t.shiftKey ? s : n) && (t.preventDefault(), (t.shiftKey ? n : s).focus());
  });
  window.addEventListener("blur", A);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (A(), j.pause());
  });
  var ht;
  N(((ht = c.custom) == null ? undefined : ht.type) ?? c.type, c.idx, c.custom, false, true);
})();
