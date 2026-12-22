(() => {
  const [ot, kt] = [
      [
        [
          [8, 4],
          [3, 7],
          [6, 4],
          [1, 3],
          [9, 5],
          [2, 8],
          [7, 1],
          [3, 9],
        ],
        [
          [10, 2],
          [1, 9],
          [11, 3],
          [0, 8],
          [12, 2],
          [1, 11],
          [10, 0],
          [0, 12],
        ],
        [
          [5, 3, 4],
          [3, 3, 6],
          [7, 4, 7],
          [3, 9, 6],
          [8, 6, 1],
          [2, 9, 1],
          [10, 0, 8],
          [0, 0, 12],
        ],
      ],
      {
        wide: "80ff7a812593",
        tall: "d35cc70a2c13",
        logo: "6a95c25b5690",
        bunny: "cd68cbf10100",
        bear: "ae558f7e29f0",
        kitten: "51108274ec39",
        trophy: "5878a03fd8b1",
        f0: "164bc2ff6c32",
        f1: "dcd584833115",
        f2: "3a350d57c0cc",
        f3: "e7b9b72562a6",
        map: "77625fda30eb",
        bulb: "abbad5812188",
        screen: "a1c32c2bfed5",
        edit: "56281793e7f1",
        star: "4f6da0b3c5b2",
        basket: "30e264ae9f5e",
        barn: "aae88f6ea1c5",
        straw: "b39c6ccc2e4c",
      },
    ],
    select = (t) => document.querySelector(t),
    xt = (t) => Array.from(document.querySelectorAll(t)),
    E = (t, e) => {
      select(t).innerHTML = e;
    },
    rt = (t, e = false) => {
      var s;
      return (
        ((s = document.getElementById("inline-" + t)) == null ? undefined : s.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    v = (t, e = "") => '<img alt="" draggable="false" class="' + e + '" src="' + rt(kt[t]) + '">',
    Mt = {
      down: '<path d="m5 9 7 7 7-7"/>',
      undo: '<path d="M4 9h10c9 0 9 11 0 11h-3M9 4 4 9l5 5"/>',
      play: '<path fill="currentColor" d="M7 4l13 8L7 20Z"/>',
      pause: '<path fill="currentColor" d="M6 5h3v14H6zM15 5h3v14h-3z"/>',
      plus: '<path d="M4 12h16M12 4v16"/>',
      minus: '<path d="M4 12h16"/>',
      swap: '<path d="M3 7h17l-4-4M21 17H4l4 4"/>',
      hand: '<path d="M9 12V4a2 2 0 0 1 4 0v6l2-1 5 2q2 .5 2 3l-1 6q-.2 2-2 2h-8q-2 0-4-2l-5-6c0-2 1-3 3-2l4 3Z"/><path d="M5 7Q2 6 3 3"/>',
      sound: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<path d="M7 7a5 5 0 0 1 10 0c0 4-5 4-5 8M12 20h.1" stroke-width="3.4"/>',
      close: '<path d="M6 6l12 12M18 6 6 18" stroke-width="3"/>',
      ok: '<path d="M4 12l5 5 11-11" stroke-width="3"/>',
      next: '<path d="M4 12h16M13 5l7 7-7 7" stroke-width="3"/>',
      back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
      redo: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
      leaf: '<path fill="currentColor" d="M5 17C1 7 12 5 21 3c0 10-3 18-13 16l9-11Z"/><path d="m3 21 11-10"/>',
      star: '<path d="M10.6 3q1.4-2.8 2.8 0l2.6 4.9 5.2.8q2.3.4.4 2.4L18 15l.9 5q.2 2.5-2.4 1.2L12 19l-4.5 2.2Q5 22.4 5 20l1-5-3.6-3.9Q.5 9 2.8 8.7L8 7.9Z" stroke-width="1.8"/>',
    },
    h = (t, e = 22) =>
      '<svg width="' +
      e +
      '" height="' +
      e +
      '" viewBox="0 0 24 24" aria-hidden="true" stroke-width="2.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
      Mt[t] +
      "</svg>",
    T = (t) => ' aria-label="' + t + '"',
    l = (t, e, s = "", n = "", o = "") =>
      '<button type="button" class="' +
      s +
      '" data-act="' +
      t +
      '" data-v="' +
      n +
      '" ' +
      o +
      ">" +
      e +
      "</button>";
  const it = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    ct = "fruit.transfer.primary.v1",
    C = select("#shade"),
    U = select("#dialog"),
    j = select("#sound"),
    tt = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, s) => s,
      ),
    y = ["小兔", "小熊", "小猫"],
    dt = ["bunny", "bear", "kitten"],
    et = ["苹果", "橘子", "草莓", "梨"],
    Lt = ["两箱入门", "两箱进阶", "三箱挑战"],
    Et = (t) => String(t),
    Ct = (t) => ot[Math.floor(t / 8)][t % 8],
    At = () => (c.extra ? c.extra.group : Math.floor(c.k / 8)),
    N = () => (c.extra ? "extra" : Et(c.k)),
    S = (t) => (t.f === 2 ? "颗" : "个");
  let c = {
    k: 0,
    sound: true,
    stars: {},
    sessions: {},
    extra: null,
  };
  try {
    const t = JSON.parse(localStorage.getItem(ct));
    t != null && t.stars && t.sessions && Number.isInteger(t.k) && t.k >= 0 && t.k < 24 && (c = t);
  } catch {}
  let a,
    Q,
    k = -1,
    lt = 0,
    q,
    B = 0,
    L = 0,
    f = null,
    st = 0,
    x = "";
  const qt = () => Object.values(c.stars).reduce((t, e) => t + e, 0),
    St = () => Object.keys(c.stars).length,
    A = () => a.start.length,
    I = (t) => Math.max(...t) - Math.min(...t);
  function V(t) {
    return t.slice();
  }
  function jt(t, e) {
    const s = M(t).min,
      n = [I(t), s + 1, s - 1, s + 2, s - 2].filter((i, r, d) => i !== s && i > 0 && d.indexOf(i) === r),
      o = [s, ...n.slice(0, 2)].sort((i, r) => i - r);
    return {
      start: V(t),
      now: V(t),
      f: e,
      history: [],
      phase: "play",
      opts: o,
      wrong: [],
    };
  }
  function Y() {
    try {
      localStorage.setItem(ct, JSON.stringify(c));
    } catch {}
  }
  function m(t) {
    var e;
    if (c.sound)
      try {
        const s = rt(t, true);
        j.pause();
        j.volume = 0.58;
        j.getAttribute("src") === s && j.readyState ? (j.currentTime = 0) : (j.src = s);
        (e = j.play()) == null || e.catch(() => {});
      } catch {}
  }
  function G(t, e, s = "", n = "") {
    K();
    z();
    C.hidden && (Q = document.activeElement);
    C.hidden = false;
    document.body.classList.add("locked");
    U.className = n;
    U.innerHTML =
      '<div class="dhead"><h2 id="heading">' +
      t +
      "</h2>" +
      l("close", h("close"), "close", "", T("关闭")) +
      '</div><div class="pages">' +
      e +
      "</div>" +
      (s ? '<div class="actions">' + s + "</div>" : "");
    select(".close").focus({
      preventScroll: true,
    });
  }
  function X() {
    K();
    !C.hidden &&
      ((C.hidden = true),
      (U.innerHTML = ""),
      document.body.classList.remove("locked"),
      Q != null &&
        Q.isConnected &&
        Q.focus({
          preventScroll: true,
        }));
  }
  function M(t) {
    if (!Array.isArray(t) || (t.length !== 2 && t.length !== 3)) throw new RangeError("请设置两箱或三箱。");
    let e = 0;
    for (const i of t) {
      if (!Number.isInteger(i) || i < 0 || i > 12) throw new RangeError("每箱的数量应为 0 到 12 的整数。");
      e += i;
    }
    const s = [];
    if (e % t.length)
      return {
        total: e,
        avg: null,
        min: null,
        steps: s,
      };
    const n = e / t.length,
      o = t.slice();
    for (;;) {
      const i = Math.max(...o);
      if (i === n) break;
      const r = o.indexOf(i),
        d = o.indexOf(Math.min(...o));
      o[r]--;
      o[d]++;
      s.push([r, d]);
    }
    return {
      total: e,
      avg: n,
      min: s.length,
      steps: s,
    };
  }
  function ut(t, e) {
    if (![0, 1, 2].includes(t)) throw new RangeError("无效的题组。");
    const s = Array.isArray(e)
        ? e
            .slice()
            .sort((r, d) => r - d)
            .join(",")
        : "",
      n = [];
    if (t === 2)
      for (let r = 0; r <= 12; r++)
        for (let d = r; d <= 12; d++)
          for (let u = d; u <= 12; u++) r !== u && (r + d + u) % 3 === 0 && n.push([r, d, u]);
    else {
      const r = t === 0,
        d = r ? 9 : 12;
      for (let u = r ? 1 : 0; u <= d; u++)
        for (let g = r ? 2 : 8; g <= (r ? 6 : 12) && u + g <= d; g += 2) n.push([u, u + g]);
    }
    const o = s ? n.filter((r) => r.join(",") !== s) : n,
      i = o[Math.floor(Math.random() * o.length)];
    for (let r = i.length - 1; r > 0; r--) {
      const d = Math.floor(Math.random() * (r + 1)),
        u = i[r];
      i[r] = i[d];
      i[d] = u;
    }
    return i;
  }
  function O(t, e = null, s = false) {
    X();
    z();
    k = -1;
    x = "";
    c.k = t;
    c.extra = e;
    const n = e ? e.values : Ct(t),
      o = e ? e.f : Math.floor(t / 2) % 4;
    (s || !c.sessions[N()] || c.sessions[N()].phase === "done") && (c.sessions[N()] = jt(n, o));
    a = c.sessions[N()];
    Y();
    W();
  }
  function pt() {
    const t = c.extra ? (c.extra.random ? "随机题" : "自选题") : "第 " + (c.k + 1) + " 关";
    E("#map", l("map", v("map") + "<span>" + t + "</span>" + h("down"), "cap", "", T("关卡地图，" + t)));
    E(
      "#settings",
      l(
        "sound",
        h(c.sound ? "sound" : "mute"),
        "circle",
        "",
        T(c.sound ? "关闭音效" : "打开音效") + ' aria-pressed="' + c.sound + '"',
      ) + l("help", h("help"), "circle", "", T("游戏说明")),
    );
  }
  function ft() {
    const t = A() === 2 ? "两" : "三",
      e =
        a.phase === "done"
          ? "分得一样多，挑战成功！"
          : a.phase === "quiz"
            ? "分好啦！每箱都是 <b>" + a.now[0] + "</b> " + S(a) + "。"
            : "怎样移，能让" + t + "箱" + et[a.f] + "<b>一样多</b>？";
    E("#mission", "<h2>" + h("leaf") + "<span>" + e + "</span>" + h("leaf") + "</h2>");
  }
  function F(t) {
    const e = a.now[t],
      s = t === k,
      n = a.phase === "play",
      o = n && k !== -1 && !s && e < 12,
      i = s ? "选中" : o ? "放这里" : y[t],
      r =
        '<span class="animal">' +
        v(dt[t]) +
        '</span><span class="name">' +
        i +
        "</span><strong>" +
        e +
        "<small> " +
        S(a) +
        "</small></strong>",
      d = tt(12)
        .map(
          (g) => '<i class="slot' + (g < e ? " occupied" : "") + '">' + (g < e ? v("f" + a.f) : "") + "</i>",
        )
        .join(""),
      u =
        T(
          y[t] +
            "的箱子，" +
            e +
            S(a) +
            et[a.f] +
            (n ? (o ? "，移到这里" : A() === 2 ? "，点一下移给对方" : "，点一下选择") : ""),
        ) +
        ' data-box="' +
        t +
        '" aria-pressed="' +
        s +
        '"' +
        (n ? "" : " disabled");
    return l(
      "box",
      '<span class="lid">' +
        r +
        '</span><span class="wood"><span class="pockets">' +
        d +
        '</span><i class="rivet"></i></span>',
      "crate c" + t + (s ? " from" : "") + (o ? " to" : ""),
      t,
      u,
    );
  }
  function Tt() {
    const t = I(a.now);
    return t ? "<span>相差</span><b>" + t + "</b><span>" + S(a) + "</span>" : h("ok") + "一样多";
  }
  function Bt() {
    const t = I(a.now),
      e = (s) =>
        l(
          "send",
          h(s ? "back" : "next"),
          "way direction" + s,
          s,
          T("从" + y[s] + "移一" + S(a) + "给" + y[1 - s]) +
            (!a.now[s] || a.now[1 - s] === 12 ? " disabled" : ""),
        );
    return (
      '<div class="middle"><div class="gap' +
      (t ? "" : " even") +
      '">' +
      Tt() +
      "</div>" +
      (t ? e(0) + e(1) : '<div class="balanced">' + v("star") + "</div>") +
      "</div>"
    );
  }
  function Z() {
    select("#app").className = (A() === 3 ? "trio " : "") + a.phase;
    E("#board", A() === 2 ? F(0) + Bt() + F(1) : a.now.map((t, e) => F(e)).join(""));
  }
  function ht() {
    const t = a.history.length && a.phase !== "done" ? "" : " disabled";
    if (a.phase === "done") {
      E(
        "#manage",
        '<div class="best">' +
          mt(bt()) +
          "<span>移了 " +
          a.history.length +
          " 次，最少移 " +
          M(a.start).min +
          " 次</span></div>",
      );
      return;
    }
    const e = l("undo", h("undo") + "撤销", "mini", "", t) + l("reset", h("redo") + "重来", "mini", "", t);
    E(
      "#manage",
      '<div class="record"><span>已移 <b>' + a.history.length + "</b> 次</span><i></i>" + e + "</div>",
    );
  }
  function R() {
    const t = A() === 2,
      e = M(a.start),
      s = S(a);
    if (a.phase === "play") {
      let n = t ? "点水果或箭头，每次移 1 " + s : "先点有水果的箱子，再点要送到的箱子";
      k !== -1 && (n = "从" + y[k] + "的箱子拿 1 " + s + "，要放到哪箱？");
      E(
        "#guide",
        '<div class="instruction' +
          (x ? " warn" : "") +
          '">' +
          (x ? "" : h("hand", 20)) +
          "<span>" +
          (x || n) +
          "</span></div>",
      );
    } else if (a.phase === "quiz") {
      const n = t
        ? "原来两箱相差 " + I(a.start) + " " + s + "，最少要移几次？"
        : "原来各有 " + a.start.join("、") + " " + s + "，最少要移几次？";
      E(
        "#guide",
        '<div class="query"><b>' +
          n +
          '</b><div class="choices">' +
          a.opts
            .map((o) =>
              l(
                "answer",
                o + " 次",
                a.wrong.includes(o) ? "incorrect" : "",
                o,
                a.wrong.includes(o) ? "disabled" : "",
              ),
            )
            .join("") +
          "</div></div>",
      );
    } else {
      const n = a.start,
        o = t
          ? "（" + Math.max(...n) + " − " + Math.min(...n) + "）÷ 2 = " + e.min + "（次）"
          : "（" + n.join(" + ") + "）÷ 3 = " + e.avg + "（" + s + "）";
      E(
        "#guide",
        '<div class="solved"><b>' +
          o +
          "</b><span>" +
          (t
            ? "从多的移给少的，每移 1 " + s + "，差就缩小 2 " + s + "。"
            : "把各箱超出 " + e.avg + " " + s + " 的部分相加，一共要移 " + e.min + " 次。") +
          "</span></div>",
      );
    }
  }
  function at() {
    const t = (n, o, i) => l(n, v(i) + o, "action");
    let s =
      t("hint", "提示", "bulb") +
      t("demo", "看演示", "screen") +
      t("custom", "自己出题", "edit") +
      l("change", h("swap") + "换一题", "action swap");
    a.phase === "quiz" &&
      (s = a.wrong.length
        ? '<div class="remind">' +
          (A() === 2 ? "每移一次，差会少 2，试试用差除以 2。" : "想想哪些箱子要拿出水果，合起来有几个？") +
          "</div>"
        : l("demo", v("screen") + "看演示", "action"));
    a.phase === "done" &&
      (s =
        l("again", h("redo") + "再玩一次", "action") +
        t("demo", "看演示", "screen") +
        l("change", (c.extra ? "再来一题" : c.k === 23 ? "关卡地图" : "下一关") + h("next"), "action swap"));
    E("#tools", s);
  }
  function W() {
    pt();
    ft();
    Z();
    ht();
    R();
    at();
  }
  function mt(t) {
    return (
      '<span class="stars">' +
      tt(3)
        .map((e) => v("star", e < t ? "" : "off"))
        .join("") +
      "</span>"
    );
  }
  function bt() {
    return 1 + +!a.wrong.length + +(M(a.start).min === a.history.length);
  }
  function It(t) {
    if (a.phase === "play") {
      if (A() === 2) {
        D(t, 1 - t);
        return;
      }
      if (((x = ""), k === t)) ((k = -1), m("tap"));
      else if (k !== -1) {
        D(k, t);
        return;
      } else a.now[t] ? ((k = t), m("tap")) : ((x = "这里是空箱子，先选有水果的箱子。"), m("oops"));
      Z();
      R();
    }
  }
  function D(t, e, s = null) {
    if (a.phase !== "play" || t === e) return;
    if (!a.now[t] || a.now[e] >= 12) {
      x = a.now[e] >= 12 ? "这箱已装满，每箱最多放 12 " + S(a) + "。" : "这箱空啦，换一箱试试。";
      m("oops");
      R();
      return;
    }
    const n = s || select(".c" + t + " .pockets").children[a.now[t] - 1].getBoundingClientRect(),
      o = M(a.now).min;
    a.now[t]--;
    a.now[e]++;
    a.history.push([t, e]);
    const i = M(a.now).min;
    k = -1;
    x = "";
    i
      ? (i > o
          ? (x =
              A() === 2
                ? "相差更多啦！试试从多的一箱往少的一箱移。"
                : "离平均数更远了，试试从最多的箱子往最少的箱子移。")
          : i === o
            ? (x = "这次要移的总次数没变，试试比较最多和最少的箱子。")
            : A() === 2 && (x = ""),
        m(i >= o ? "oops" : "move"))
      : ((a.phase = "quiz"), m("ready"));
    Y();
    ft();
    Z();
    ht();
    R();
    at();
    const r = select(".c" + e + " .pockets").children[a.now[e] - 1].querySelector("img");
    if (r != null && r.animate && !it()) {
      const d = r.getBoundingClientRect(),
        u = n.left + n.width / 2 - d.left - d.width / 2,
        g = n.top + n.height / 2 - d.top - d.height / 2;
      r.animate(
        [
          {
            transform: "translate(" + u + "px," + g + "px) scale(1.03)",
          },
          {
            transform: "translate(" + u * 0.5 + "px," + (g * 0.5 - (s ? 15 : 55)) + "px) scale(1.12)",
            offset: 0.5,
          },
          {
            transform: "translate(0,0)",
          },
        ],
        {
          duration: s ? 220 : 400,
          easing: "ease-in-out",
        },
      );
    }
  }
  function $(t = false) {
    if (!(a.phase === "done" || !a.history.length)) {
      if (t) ((a.history = []), (a.now = V(a.start)));
      else {
        const [e, s] = a.history.pop();
        a.now[e]++;
        a.now[s]--;
      }
      a.phase = "play";
      k = -1;
      x = "";
      m("back");
      W();
      Y();
    }
  }
  function zt(t) {
    if (!(a.phase !== "quiz" || !a.opts.includes(t) || a.wrong.includes(t))) {
      if (t !== M(a.start).min) {
        a.wrong.push(t);
        m("oops");
        R();
        at();
        Y();
        return;
      }
      if (
        ((a.phase = "done"),
        c.extra || (c.stars[c.k] = Math.max(c.stars[c.k] || 0, bt())),
        m("win"),
        W(),
        Y(),
        !it() && Element.prototype.animate)
      )
        for (let e = 0; e < 24; e++) {
          const s = document.createElement("i");
          s.className = "confetti";
          s.style.left = Math.random() * 99 + "%";
          s.style.background = ["#f55436", "#ffca29", "#9de345", "#40becd"][e % 4];
          document.body.append(s);
          s.animate(
            [
              {
                transform: "translateY(-4vh) rotate(0)",
              },
              {
                transform: "translateY(106vh) rotate(670deg)",
              },
            ],
            {
              duration: 1300 + Math.random() * 1e3,
              delay: Math.random() * 290,
              fill: "both",
            },
          ).onfinish = () => s.remove();
        }
    }
  }
  function Nt() {
    G(
      "怎样移多补少？",
      '<div class="intro">' +
        v("basket") +
        "<b>每次移 1 个，让每箱一样多。</b></div><h3>两箱怎么移？</h3><p>点有水果的那一箱，或点中间的箭头，就能向另一箱移 1 个。也可以按住水果，拖到另一箱。</p><h3>三箱怎么移？</h3><p>先点要拿出水果的箱子，再点接收的箱子。点同一箱能取消选择，也可以直接拖动水果。</p><h3>怎样得到三颗星？</h3><p>分好并答对最后一题得 1 星，用最少的移动次数加 1 星，最后一题一次答对再加 1 星。撤销的移动不计数。</p><p>可以自由选关，点“看演示”不会改变自己的摆法。进度只保存在当前浏览器。自选和随机练习不计入总星数。</p>",
      l("close", "我知道了", "primary"),
    );
  }
  function _(t = At()) {
    lt = t;
    const e = Lt.map((n, o) =>
        l(
          "tab",
          v(["basket", "barn", "straw"][o]) + "<b>" + n + "</b>",
          "tab",
          o,
          'aria-pressed="' + (t === o) + '"',
        ),
      ).join(""),
      s = ot[t]
        .map((n, o) => {
          const i = t * 8 + o,
            r = !c.extra && i === c.k,
            d = c.stars[i] || 0;
          return l(
            "level",
            "<strong>第 " +
              (i + 1) +
              " 关</strong><div>" +
              v("f" + (Math.floor(i / 2) % 4)) +
              n.join(" · ") +
              "</div>" +
              mt(d),
            "node" + (r ? " active" : "") + (d ? " passed" : ""),
            i,
            T("第 " + (i + 1) + " 关，" + d + " 颗星"),
          );
        })
        .join("");
    G(
      "果园关卡",
      '<div class="progress"><b>完成 ' +
        St() +
        " / 24 关</b><span>" +
        v("star") +
        qt() +
        ' / 72</span></div><div class="tabs">' +
        e +
        '</div><div class="nodes">' +
        s +
        "</div>",
      l("custom", "自己出题", "secondary") + l("random", "随机一题", "primary"),
      "atlas",
    );
  }
  function gt(t) {
    const e = ut(t, a.start);
    O(
      c.k,
      {
        values: e,
        f: (a.f + 1 + Math.floor(Math.random() * 3)) % 4,
        group: t,
        random: true,
      },
      true,
    );
  }
  function vt() {
    q = {
      f: a.f,
      values: a.start.slice(),
      third: a.start[2] ?? 3,
    };
    wt();
  }
  function wt() {
    const { f: t, values: e } = q,
      s = e.length === 3,
      n = [2, 3]
        .map((p) =>
          l(
            "size",
            p === 2 ? "分给两位伙伴" : "分给三位伙伴",
            "",
            p,
            'aria-pressed="' + (e.length === p) + '"',
          ),
        )
        .join(""),
      o = et.map((p, w) => l("fruit", v("f" + w) + p, "", w, 'aria-pressed="' + (t === w) + '"')).join(""),
      i = e
        .map(
          (p, w) =>
            '<div class="editRow">' +
            v(dt[w]) +
            "<b>" +
            y[w] +
            "</b>" +
            l("minus", h("minus"), "stepper", w, T("减少" + y[w] + "的数量") + (p === 0 ? " disabled" : "")) +
            "<span>" +
            p +
            "</span>" +
            l("plus", h("plus"), "stepper", w, T("增加" + y[w] + "的数量") + (p === 12 ? " disabled" : "")) +
            "</div>",
        )
        .join(""),
      r = M(e),
      d = S(q),
      u = !r.min;
    let g = "共有 " + r.total + " " + d + "，能正好分成 " + e.length + " 份。";
    r.avg === null
      ? (g =
          "共 " +
          r.total +
          " " +
          d +
          "，分成 " +
          e.length +
          " 份还剩 " +
          (r.total % e.length) +
          " " +
          d +
          "。请调整数量。")
      : r.min === 0 && (g = "已经一样多啦，试试改变一箱的数量。");
    G(
      "自己出题",
      '<div class="sizeTabs">' +
        n +
        '</div><div class="fruitTabs">' +
        o +
        "</div>" +
        i +
        '<p class="valid' +
        (u ? " bad" : "") +
        '" role="status">' +
        g +
        "</p>",
      l("randomEdit", "随机数量", "secondary") + l("create", "开始挑战", "primary", "", u ? "disabled" : ""),
      "editor",
    );
  }
  function Ht(t, e) {
    const s = q.values;
    switch (t) {
      case "size":
        e === 3 && s.length === 2 ? s.push(q.third) : e === 2 && s.length === 3 && (q.third = s.pop());
        break;
      case "fruit":
        q.f = e;
        break;
      case "minus":
        s[e] = Math.max(0, s[e] - 1);
        break;
      case "plus":
        s[e] = Math.min(12, s[e] + 1);
        break;
      case "randomEdit":
        q.values = ut(s.length === 3 ? 2 : Math.floor(Math.random() * 2), s);
        break;
    }
    wt();
    const n = select('#dialog button[data-act="' + t + '"][data-v="' + e + '"]');
    n &&
      n.focus({
        preventScroll: true,
      });
  }
  function Yt() {
    const t = V(q.values);
    if (!M(t).min) return;
    const e = t.length === 3 ? 2 : I(t) <= 6 ? 0 : 1;
    O(
      c.k,
      {
        values: t,
        f: q.f,
        group: e,
        random: false,
      },
      true,
    );
  }
  function Ot() {
    var t;
    (t = c.extra) != null && t.random ? gt(c.extra.group) : c.extra ? vt() : c.k === 23 ? _() : O(c.k + 1);
  }
  function Rt() {
    const t = M(a.now),
      e = A() === 2,
      s = S(a),
      n = t.steps[0][0],
      o = t.steps[0][1],
      i = e
        ? "试着从" +
          y[n] +
          "的箱子拿 1 " +
          s +
          "给" +
          y[o] +
          "。一箱少 1 " +
          s +
          "，另一箱多 1 " +
          s +
          "，差就会缩小 2 " +
          s +
          "。"
        : "把三箱加起来有 " + t.total + " " + s + "。先算 " + t.total + " ÷ 3，找出每箱该有多少。",
      r = e
        ? "现在相差 " + I(a.now) + " " + s + "，还要移几次？"
        : "试试从" + y[n] + "的箱子移给" + y[o] + "。";
    G(
      "小提示",
      '<div class="intro">' + v("bulb") + "<b>" + i + '</b></div><div class="guideBox">' + r + "</div>",
      l("demo", "看演示", "secondary") + l("close", "我来试试", "primary"),
    );
  }
  function K() {
    clearTimeout(B);
    B = 0;
  }
  function Dt() {
    L = 0;
    G(
      "分步演示",
      '<div id="lesson"></div>',
      l("prevStep", h("back", 18) + "上一步", "secondary") +
        l("auto", h("play", 17) + "播放", "primary") +
        l("nextStep", "下一步" + h("next", 18), "secondary"),
      "lesson",
    );
    H();
  }
  function H() {
    const t = M(a.start),
      e = V(a.start),
      s = S(a),
      n = e.length === 2,
      o = L === t.min;
    let i = "从原来的数量开始。";
    for (let p = 0; p < L; p++) {
      const [w, J] = t.steps[p];
      e[w]--;
      e[J]++;
      i = "第 " + (p + 1) + " 步，" + y[w] + "给" + y[J] + " 1 " + s + "。";
    }
    L || (i = n ? "先比一比，两箱相差 " + I(e) + " " + s + "。" : "先算出三箱平分后，每箱有多少。");
    const r = n
        ? "（" + Math.max(...a.start) + " − " + Math.min(...a.start) + "）÷ 2 = " + t.min + "（次）"
        : "（" + a.start.join(" + ") + "）÷ 3 = " + t.avg + "（" + s + "）",
      d = a.start.map((p) => p - t.avg).filter((p) => p > 0),
      u = n
        ? o
          ? "每次移 1 " + s + "，相差的数量就减少 2 " + s + "。"
          : "每移 1 " + s + "，一箱减 1，另一箱加 1。"
        : "超出平均数的部分共 " +
          (d.length > 1 ? d.join(" + ") + " = " : "") +
          t.min +
          " " +
          s +
          "，最少移 " +
          t.min +
          " 次。",
      g = e
        .map((p, w) => {
          const J = tt(Math.max(...a.start))
            .map(
              (P) =>
                '<i class="' +
                (P < t.avg ? (P < p ? "full" : "missing") : P < p ? "extra" : "") +
                '">' +
                (P < p ? v("f" + a.f) : "") +
                "</i>",
            )
            .join("");
          return (
            '<div class="line"><span>' +
            y[w] +
            '</span><div class="bar" style="--cut:' +
            (100 * t.avg) / Math.max(...a.start) +
            '%">' +
            J +
            "</div><b>" +
            p +
            "</b></div>"
          );
        })
        .join("");
    E(
      "#lesson",
      '<div class="stepHead"><b>' +
        i +
        "</b><small>" +
        L +
        " / " +
        t.min +
        '</small></div><div class="lines">' +
        g +
        '</div><div class="legend"><i></i>绿色虚线表示每箱的目标数量</div><p class="focus">' +
        (o
          ? "一样多啦，每箱 " + t.avg + " " + s + "！"
          : n
            ? "现在相差 " + I(e) + " " + s
            : "每箱目标为 " + t.avg + " " + s) +
        '</p><div class="reason"><b>' +
        r +
        "</b><p>" +
        u +
        "</p></div>",
    );
    select("[data-act=prevStep]").disabled = !L;
    select("[data-act=nextStep]").disabled = o;
    E("[data-act=auto]", B ? h("pause", 17) + "暂停" : o ? h("redo", 17) + "重播" : h("play", 16) + "播放");
  }
  function nt(t) {
    K();
    L = Math.max(0, Math.min(M(a.start).min, L + t));
    H();
  }
  function Kt() {
    if (B) {
      K();
      H();
      return;
    }
    const t = M(a.start).min;
    L === t && (L = 0);
    function e() {
      if (C.hidden || !select("#lesson")) {
        K();
        return;
      }
      L++;
      L === t ? ((B = 0), m("ready")) : ((B = setTimeout(e, 1180)), m("move"));
      H();
    }
    B = setTimeout(e, 880);
    H();
  }
  function z() {
    var t, e;
    f &&
      (f.active && (st = performance.now() + 380),
      f.b.classList.remove("lifting"),
      (t = select(".over")) == null || t.classList.remove("over"),
      (e = select("#ghost")) == null || e.remove(),
      (f = null));
  }
  function yt(t, e) {
    var s;
    return (s = document.elementFromPoint(t, e)) == null ? undefined : s.closest("[data-box]");
  }
  document.addEventListener("pointerdown", (t) => {
    var s;
    if (t.button !== 0 || !t.isPrimary || f) return;
    st = 0;
    const e = t.target.closest("[data-box]");
    !e ||
      !C.hidden ||
      a.phase !== "play" ||
      !a.now[+e.dataset.box] ||
      ((f = {
        id: t.pointerId,
        b: e,
        x: t.clientX,
        y: t.clientY,
        i: +e.dataset.box,
        active: false,
      }),
      (s = e.setPointerCapture) == null || s.call(e, t.pointerId));
  });
  document.addEventListener("pointermove", (t) => {
    var o;
    if (t.pointerId !== (f == null ? undefined : f.id)) return;
    const e = t.clientX,
      s = t.clientY;
    if (!f.active) {
      if (Math.hypot(e - f.x, s - f.y) < 8) return;
      f.active = true;
      f.b.classList.add("lifting");
      document.body.insertAdjacentHTML("beforeend", '<div id="ghost">' + v("f" + a.f) + "</div>");
    }
    select("#ghost").style.transform =
      "translate(" + e + "px," + s + "px) translate(-50%,-65%) rotate(-10deg)";
    const n = yt(e, s);
    n !== select(".over") &&
      ((o = select(".over")) == null || o.classList.remove("over"),
      n !== f.b && (n == null || n.classList.add("over")));
  });
  document.addEventListener("pointerup", (t) => {
    var i;
    if (t.pointerId !== (f == null ? undefined : f.id)) return;
    const { i: e, active: s } = f,
      n = yt(t.clientX, t.clientY),
      o = (i = select("#ghost")) == null ? undefined : i.getBoundingClientRect();
    if ((z(), s && n && +n.dataset.box !== e)) {
      const r = +n.dataset.box;
      requestAnimationFrame(() => {
        C.hidden && n.isConnected && D(e, r, o);
      });
    }
  });
  for (const t of ["pointercancel", "lostpointercapture"])
    document.addEventListener(t, (e) => {
      e.pointerId === (f == null ? undefined : f.id) && z();
    });
  window.addEventListener("blur", z);
  function Qt(t, e, s) {
    switch (
      ([
        "box",
        "send",
        "undo",
        "reset",
        "answer",
        "hint",
        "again",
        "change",
        "random",
        "level",
        "create",
        "sound",
        "close",
      ].includes(t) || m("tap"),
      t)
    ) {
      case "box":
        It(e);
        break;
      case "send":
        D(e, 1 - e);
        break;
      case "undo":
        $();
        break;
      case "reset":
        $(true);
        break;
      case "hint":
        m("hint");
        Rt();
        break;
      case "demo":
        Dt();
        break;
      case "auto":
        Kt();
        break;
      case "prevStep":
        nt(-1);
        break;
      case "nextStep":
        nt(1);
        break;
      case "answer":
        zt(e);
        break;
      case "help":
        Nt();
        break;
      case "close":
        X();
        break;
      case "sound":
        c.sound = !c.sound;
        Y();
        j.pause();
        pt();
        m("tap");
        break;
      case "map":
        _();
        break;
      case "tab":
        _(e);
        break;
      case "level":
        m("start");
        O(e);
        break;
      case "change":
        m("start");
        Ot();
        break;
      case "again":
        m("start");
        O(c.k, c.extra, true);
        break;
      case "custom":
        vt();
        break;
      case "create":
        m("start");
        Yt();
        break;
      case "size":
      case "fruit":
      case "minus":
      case "plus":
      case "randomEdit":
        Ht(t, e);
        break;
      case "random":
        m("start");
        gt(lt);
        break;
    }
  }
  document.addEventListener("click", (t) => {
    if (t.detail && performance.now() < st) return;
    if (t.target === C) {
      X();
      return;
    }
    const e = t.target.closest("button[data-act]");
    !e || e.disabled || (!C.hidden && !C.contains(e)) || Qt(e.dataset.act, +e.dataset.v, e);
  });
  document.addEventListener("keydown", (t) => {
    if (C.hidden) {
      if (!t.repeat && !t.ctrlKey && !t.metaKey && !t.altKey) {
        if (t.key === "Escape") {
          z();
          k = -1;
          x = "";
          Z();
          R();
          return;
        }
        a.phase === "play" &&
          A() === 2 &&
          (t.key === "ArrowRight" && (t.preventDefault(), D(0, 1)),
          t.key === "ArrowLeft" && (t.preventDefault(), D(1, 0)));
        t.key === "Backspace" && a.phase !== "done" && (t.preventDefault(), $());
      }
    } else if ((t.key === "Escape" && X(), t.key === "Tab")) {
      const e = xt("#dialog button:enabled"),
        s = e[0],
        n = e[e.length - 1];
      document.activeElement === (t.shiftKey ? s : n) && (t.preventDefault(), (t.shiftKey ? n : s).focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (z(), j.pause(), B && (K(), H()));
  });
  c.sessions[N()] ? ((a = c.sessions[N()]), W()) : O(0);
})();
