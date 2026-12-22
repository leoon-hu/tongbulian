"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    w = (e) => Array.from(document.querySelectorAll(e)),
    u = (e) => '<svg class="icon" aria-hidden="true"><use href="#' + e + '"/></svg>',
    F = [
      [1, 1, "一一得一"],
      [1, 2, "一二得二"],
      [2, 2, "二二得四"],
      [1, 3, "一三得三"],
      [2, 3, "二三得六"],
      [3, 3, "三三得九"],
      [1, 4, "一四得四"],
      [2, 4, "二四得八"],
      [3, 4, "三四十二"],
      [4, 4, "四四十六"],
      [1, 5, "一五得五"],
      [2, 5, "二五一十"],
      [3, 5, "三五十五"],
      [4, 5, "四五二十"],
      [5, 5, "五五二十五"],
      [1, 6, "一六得六"],
      [2, 6, "二六十二"],
      [3, 6, "三六十八"],
      [4, 6, "四六二十四"],
      [5, 6, "五六三十"],
      [6, 6, "六六三十六"],
      [1, 7, "一七得七"],
      [2, 7, "二七十四"],
      [3, 7, "三七二十一"],
      [4, 7, "四七二十八"],
      [5, 7, "五七三十五"],
      [6, 7, "六七四十二"],
      [7, 7, "七七四十九"],
      [1, 8, "一八得八"],
      [2, 8, "二八十六"],
      [3, 8, "三八二十四"],
      [4, 8, "四八三十二"],
      [5, 8, "五八四十"],
      [6, 8, "六八四十八"],
      [7, 8, "七八五十六"],
      [8, 8, "八八六十四"],
      [1, 9, "一九得九"],
      [2, 9, "二九十八"],
      [3, 9, "三九二十七"],
      [4, 9, "四九三十六"],
      [5, 9, "五九四十五"],
      [6, 9, "六九五十四"],
      [7, 9, "七九六十三"],
      [8, 9, "八九七十二"],
      [9, 9, "九九八十一"],
    ],
    $ = null,
    he = [
      "1～4 的乘法",
      "5 的乘法",
      "6 的乘法",
      "7 的乘法",
      "8 的乘法",
      "9 的乘法",
      "交换位置",
      "填一填",
      "综合挑战",
    ],
    ee = "mountain-choo-1",
    Se = () => ({
      stars: 0,
      errors: [],
      best: Array(9).fill(-1),
      record: 0,
      scenic: -1,
      mute: false,
      place: 0,
      go: null,
      see: null,
      view: "go",
    });
  let r = Se(),
    B = true;
  var Z;
  try {
    const e = JSON.parse(localStorage.getItem(ee));
    e &&
      ((Z = e.best) == null ? undefined : Z.length) === 9 &&
      Array.isArray(e.errors) &&
      Object.assign(r, e);
  } catch {
    B = false;
  }
  function C() {
    try {
      localStorage.setItem(ee, JSON.stringify(r));
    } catch {
      B = false;
    }
  }
  function v(e) {
    const s = e.slice();
    for (let t = s.length - 1; t > 0; t--) {
      let n = Math.floor(Math.random() * (t + 1));
      [s[t], s[n]] = [s[n], s[t]];
    }
    return s;
  }
  function Le(e, s) {
    let t = Math.max(e, s);
    return (t * (t - 1)) / 2 + Math.min(e, s) - 1;
  }
  function A(e, s = false, t = 2) {
    let [n, l, o] = F[e];
    s && ([n, l] = [l, n]);
    const g = [n, l, n * l],
      d = g[t];
    let E =
      t === 2
        ? [d - l, d + n, d - n, d + l, d - 1, d + 1, n + l, d + 2, d - 2]
        : [d - 1, d + 1, d - 2, d + 2, d - 3, d + 3, d - 4, d + 4];
    const pe = t === 2 ? 81 : 9;
    let T = v([...new Set(E)].filter((W) => W !== d && W > 0 && W <= pe)).slice(0, 3);
    for (let W = 1; T.length < 3; W++) W !== d && !T.includes(W) && T.push(W);
    return {
      i: e,
      v: g,
      chant: o,
      blank: t,
      answer: d,
      choices: v([d, ...T]),
      wrong: [],
      helped: false,
    };
  }
  const I = F.map((e, s) => s);
  function ve(e, s, t = false) {
    let n;
    if (e === "review") n = v(r.errors).slice(0, 10);
    else if (e === "see") n = v(I.filter((l) => F[l][0] > 1 && F[l][0] < 6 && F[l][1] < 7)).slice(0, 10);
    else if (s < 6) {
      const l = s + 4,
        o = I.filter((g) => F[g][1] === l);
      n = v(o.concat(v(I.filter((g) => F[g][1] < l)).slice(0, 10 - l)));
    } else n = v(I.filter((l) => l >= 2)).slice(0, 10);
    t && (n = [8, ...n.filter((l) => l !== 8)]);
    return n.map((l, o) => {
      const g = e === "go" && (s === 7 || (s === 8 && o % 3 !== 0)) ? o % 2 : 2,
        d = A(l, e === "go" && (s === 6 || (s > 6 && Math.random() > 0.5)), g);
      t && !o && (d.choices = [9, 16, 12, 14]);
      return d;
    });
  }
  function We(e, s = 0, t = false) {
    return {
      mode: e,
      level: s,
      items: e === "rush" ? [A(v(I.slice(2))[0])] : ve(e, s, t),
      idx: 0,
      clean: 0,
    };
  }
  let i,
    h = "",
    q = null,
    O = false,
    _ = 0,
    G,
    R,
    z,
    m,
    K = 0,
    y = true,
    k = 0,
    V = false;
  const J = () => i.items[i.idx],
    c = () => i.mode === "rush",
    b = () => i.mode === "review",
    x = new Audio();
  x.preload = "none";
  function j() {
    x.pause();
    x.onended = null;
    w(".playing").forEach((e) => e.classList.remove("playing"));
  }
  function p(e, s) {
    if ((j(), r.mute)) {
      s && U("声音已关闭，点右上角喇叭开启");
      return;
    }
    const t = "audio/" + e + ".mp3";
    s && (s.classList.add("playing"), (x.onended = () => s.classList.remove("playing")));
    x.src = $ ? $[t] : t;
    x.play().catch((n) => {
      s && s.classList.remove("playing");
      n.name !== "AbortError" && !V && (U("请检查设备音量或音频文件"), (V = true));
    });
  }
  function te(e, s) {
    p("c" + e, s);
  }
  function U(e) {
    clearTimeout(G);
    getById("toast").textContent = e;
    getById("toast").hidden = false;
    G = setTimeout(() => (getById("toast").hidden = true), 1800);
  }
  function M() {
    getById("total").textContent = r.stars;
    getById("points").setAttribute("aria-label", "已获得 " + r.stars + " 颗星星，查看成绩");
    getById("count") &&
      ((getById("count").hidden = r.errors.length === 0), (getById("count").textContent = r.errors.length));
    getById("speaker").innerHTML = u(r.mute ? "muted" : "sound");
    getById("speaker").setAttribute("aria-label", r.mute ? "开启声音" : "关闭声音");
  }
  function se(e, s = false) {
    let [t, n] = e.v,
      l = s
        ? "min(" + Math.min(28, 164 / t, 246 / n) + "px," + 72 / n + "vw)"
        : Math.min(4.5, 13 / t, 22 / n) + "em";
    return (
      '<div class="figure"><div class="array" aria-hidden="true" style="--cols:' +
      n +
      ";font-size:" +
      l +
      '">' +
      u("star").repeat(t * n) +
      "</div><strong>" +
      t +
      " 排，每排 " +
      n +
      " 颗</strong></div>"
    );
  }
  function ne(e, s = false) {
    const t = ["×", "="];
    return (
      '<div class="equation" role="img" aria-label="' +
      e.v
        .map((l, o) => (o === e.blank && !s ? "多少" : l) + (o === 0 ? " 乘 " : o === 1 ? " 等于 " : ""))
        .join("") +
      '">' +
      e.v
        .map(
          (l, o) =>
            (o === e.blank
              ? '<span class="blank' + (s ? " filled" : "") + '">' + (s ? l : "?") + "</span>"
              : "<span>" + l + "</span>") + (t[o] ? "<em>" + t[o] + "</em>" : ""),
        )
        .join("") +
      "</div>"
    );
  }
  function ie(e = false) {
    const s = getById("progress"),
      t = getById("stage"),
      n = getById("index");
    if (((t.disabled = false), s.classList.toggle("timed", c()), c()))
      ((t.innerHTML = u("clock") + '<span id="seconds"></span>'),
        (t.dataset.do = "pause"),
        t.setAttribute("aria-label", "暂停计时"),
        (s.innerHTML = '<i class="time"></i>'),
        (n.innerHTML = "答对 <b>" + i.clean + "</b>"),
        ae());
    else {
      const o = i.mode === "see";
      t.innerHTML =
        u(o ? "pic" : b() ? "notes" : "flag") +
        (o ? "看图" : b() ? "重练" : "第 " + (i.level + 1) + " 关") +
        u("arrow");
      t.dataset.do = b() ? "leave" : o ? "scenic" : "stages";
      t.setAttribute(
        "aria-label",
        b() ? "退出重练" : o ? "看图练习设置" : "第 " + (i.level + 1) + " 关，选择关卡",
      );
      s.innerHTML = i.items
        .map((g, d) => '<i class="' + (d < i.idx + Number(e) ? "done" : d === i.idx ? "on" : "") + '"></i>')
        .join("");
      n.innerHTML = "<b>" + (i.idx + 1) + "</b> / " + i.items.length;
    }
    let l = c() ? (i.clean ? (((i.clean - 1) % 10) + 1) / 10 : 0) : (i.idx + Number(e)) / i.items.length;
    getById("scene").style.setProperty("--run", l);
  }
  function Y() {
    O = false;
    const e = J(),
      s = i.mode === "see";
    M();
    w("nav button").forEach((t) => t.setAttribute("aria-pressed", t.dataset.mode === (b() ? "go" : i.mode)));
    ie();
    getById("quiz").classList.toggle("see", s);
    getById("quiz").innerHTML = (s ? se(e) : "") + ne(e);
    getById("choices").innerHTML = e.choices
      .map(
        (t, n) =>
          '<button data-choice="' +
          t +
          '" aria-keyshortcuts="' +
          (n + 1) +
          '" ' +
          (e.wrong.includes(t) ? 'class="missed" disabled' : "") +
          ">" +
          t +
          "</button>",
      )
      .join("");
    getById("feedback").hidden = true;
    getById("tools").hidden = false;
    getById("tools").innerHTML = c()
      ? '<button data-do="pause">' +
        u("clock") +
        '暂停挑战</button><button data-do="leave">' +
        u("flag") +
        "退出挑战</button>"
      : '<button data-do="hint">' +
        u("bulb") +
        '看提示</button><button data-do="table">' +
        u("book") +
        '口诀表</button><button data-do="errors">' +
        u("notes") +
        '错题本<i id="count" hidden></i></button>';
    c() || M();
  }
  function D() {
    !b() && !c() && ((r[i.mode] = i), (r.view = i.mode), i.mode === "go" && (r.place = i.level));
    C();
  }
  function L(e, s = r.place, t = false) {
    clearTimeout(_);
    clearInterval(z);
    y = true;
    N(false);
    j();
    k = 0;
    i =
      (!t && (e === "go" || e === "see") && r[e]) ||
      We(e, e === "go" ? s : 0, e === "go" && s === 0 && !r.go && r.best[0] < 0);
    c() && ((m = 6e4), X(), (z = setInterval(P, 90)));
    D();
    Y();
  }
  function ae() {
    const e = getById("seconds");
    if (!e) return;
    e.textContent = Math.ceil(m / 1e3) + " 秒";
    const s = getById("progress").firstElementChild;
    s.style.transform = "scaleX(" + m / 6e4 + ")";
    m <= 1e4 && ((s.style.background = "#ff6347"), (e.style.color = "#ce3323"));
  }
  function P() {
    if (y || !c()) return;
    const e = performance.now();
    m = Math.max(0, m - (e - K));
    K = e;
    ae();
    m || ce();
  }
  function X() {
    !c() || !y || document.hidden || !m || h || ((K = performance.now()), (y = false));
  }
  function Fe() {
    !c() || y || (P(), (y = true));
  }
  function re() {
    clearTimeout(R);
    getById("train").classList.remove("moving");
    getById("train").offsetWidth;
    getById("train").classList.add("moving");
    R = setTimeout(() => getById("train").classList.remove("moving"), 1100);
  }
  function ye() {
    getById("burst").innerHTML = Array.from(
      {
        length: 11,
      },
      (e, s) => {
        const t = (s / 11) * Math.PI * 2;
        return (
          '<i style="--x:' +
          Math.cos(t) * 42 +
          "vw;--y:" +
          Math.sin(t) * 39 +
          "vh;--r:" +
          Math.random() * 540 +
          'deg">' +
          u("star") +
          "</i>"
        );
      },
    ).join("");
    setTimeout(() => getById("burst").replaceChildren(), 890);
  }
  function le(e) {
    if (h || O || e.disabled || (c() && (P(), !m || y))) return;
    const s = J(),
      t = +e.dataset.choice,
      n = t === s.answer,
      l = !s.wrong.length && !s.helped;
    if (n)
      (l
        ? (i.clean++,
          k++,
          r.stars++,
          b() && (r.errors = r.errors.filter((o) => o !== s.i)),
          getById("points").classList.remove("earned"),
          getById("points").offsetWidth,
          getById("points").classList.add("earned"))
        : (k = 0),
        p("ding"),
        re(),
        c() || ye(),
        M(),
        ie(true));
    else if (
      ((k = 0),
      r.errors.includes(s.i) || r.errors.unshift(s.i),
      s.wrong.push(t),
      (e.disabled = true),
      e.classList.add("missed"),
      p("oops"),
      D(),
      M(),
      !c())
    ) {
      Q(true);
      return;
    }
    O = true;
    w("#choices button").forEach((o) => {
      o.disabled = true;
      o.classList.toggle("selected", +o.dataset.choice === s.answer);
    });
    getById("quiz").querySelector(".equation").outerHTML = ne(s, true);
    getById("tools").hidden = true;
    getById("feedback").hidden = false;
    getById("feedback").innerHTML =
      u(n ? "star" : "notes") +
      "<b>" +
      (n ? (k > 1 ? k + " 连对！" : l ? "答对啦！" : "学会啦！") : "记住啦，") +
      s.chant +
      "</b>";
    !c() &&
      !b() &&
      (i.idx + 1 < i.items.length
        ? (r[i.mode] = {
            ...i,
            idx: i.idx + 1,
          })
        : oe());
    C();
    _ = setTimeout(
      () => {
        if (c()) {
          if (!m) return;
          const o = v(I.filter((g) => g !== s.i))[0];
          i.items = [A(o, Math.random() > 0.5)];
          Y();
        } else i.idx + 1 === i.items.length ? ce() : (i.idx++, D(), Y());
      },
      c() ? (n ? 440 : 1e3) : 1190,
    );
  }
  function oe() {
    i.mode === "go" &&
      ((r.best[i.level] = Math.max(i.clean, r.best[i.level])),
      (r.go = null),
      (r.place = Math.min(8, i.level + 1)));
    i.mode === "see" && ((r.scenic = Math.max(i.clean, r.scenic)), (r.see = null));
    c() && (r.record = Math.max(i.clean, r.record));
  }
  function ce() {
    clearInterval(z);
    clearTimeout(_);
    y = true;
    O = true;
    oe();
    C();
    const e = c()
        ? "时间到啦！"
        : b()
          ? "重练完成！"
          : i.mode === "see"
            ? "看图完成！"
            : "第 " + (i.level + 1) + " 关到站！",
      s = c()
        ? "本次答对 " + i.clean + " 题，最好成绩 " + r.record + " 题"
        : b()
          ? "独立答对的题已移出错题本"
          : "共 " + i.items.length + " 题，独立答对 " + i.clean + " 题";
    let t = b()
      ? r.errors.length
        ? f("接着练", "review", true)
        : ""
      : f("再玩一次", "again", i.mode !== "go" || i.level === 8);
    i.mode === "go" && i.level < 8
      ? (t += f("下一关", "next", true))
      : (t += f("返回闯关", "home", b() && !r.errors.length));
    S(
      "end",
      "star",
      e,
      '<p class="big">+' +
        i.clean +
        " 颗星</p><p>" +
        s +
        "</p>" +
        (r.errors.length ? "<small>错题本里还有 " + r.errors.length + " 道题等你复习。</small>" : "") +
        '<div class="buttons">' +
        t +
        "</div>",
      true,
    );
    p("win");
  }
  function f(e, s, t = false) {
    return '<button class="btn' + (t ? " primary" : "") + '" data-do="' + s + '">' + e + "</button>";
  }
  function S(e, s, t, n, l = false) {
    (c() && e !== "end" && (Fe(), !m)) ||
      (h || (q = document.activeElement),
      (h = e),
      (getById("shade").hidden = false),
      getById("scene").setAttribute("inert", ""),
      getById("scene").setAttribute("aria-hidden", "true"),
      (getById("title").innerHTML = u(s) + t),
      (getById("body").innerHTML = n),
      (getById("close").hidden = l),
      getById("panel").focus({
        preventScroll: true,
      }),
      (getById("panel").scrollTop = 0));
  }
  function N(e = true) {
    h &&
      ((h = ""),
      (getById("shade").hidden = true),
      getById("scene").removeAttribute("inert"),
      getById("scene").removeAttribute("aria-hidden"),
      q &&
        q.isConnected &&
        q.focus({
          preventScroll: true,
        }),
      e && (j(), X()));
  }
  function ke(e) {
    const [s, t, n] = e.v;
    return e.blank !== 2
      ? "把 " + n + " 颗星分成 " + s + " 排，每排 " + t + " 颗。"
      : s === 1
        ? "只有一排，数一数这排有几颗星。"
        : s + " 个 " + t + " 相加<br>" + Array(s).fill(t).join(" ＋ ");
  }
  function de(e) {
    return (
      '<button class="chant" data-voice="' +
      e.i +
      '" aria-label="听口诀，' +
      e.chant +
      '">' +
      u("sound") +
      e.chant +
      "</button>"
    );
  }
  function Q(e = false, s = false) {
    const t = J();
    t.helped = true;
    D();
    const n = e || s,
      [l, o, g] = t.v,
      d = n ? '<p class="formula">' + l + " × " + o + " = " + g + "</p>" + de(t) : "",
      E = n ? f("再试一次", "close", true) : f("看口诀", "reveal") + f("我会了", "close", true);
    S(
      "hint",
      e ? "notes" : "bulb",
      e ? "再想一想" : "数一数星星",
      se(t, true) +
        '<div class="tipbox">' +
        ke(t) +
        "</div>" +
        d +
        '<div class="buttons">' +
        E +
        "</div>" +
        (e ? "<p><small>已记入错题本，重练时再来拿星星吧！</small></p>" : ""),
    );
  }
  function Ie() {
    const e = J();
    e.helped = true;
    D();
    let s = '<div class="chart"><span>×</span>';
    for (let t = 1; t <= 9; t++) s += '<span data-col="' + t + '">' + t + "</span>";
    for (let t = 1; t <= 9; t++) {
      s += '<span data-row="' + t + '">' + t + "</span>";
      for (let n = 1; n <= 9; n++)
        s +=
          '<button aria-label="' +
          t +
          " 乘 " +
          n +
          " 等于 " +
          t * n +
          '" data-row="' +
          t +
          '" data-col="' +
          n +
          '">' +
          t * n +
          "</button>";
    }
    S(
      "chart",
      "book",
      "九九口诀表",
      s +
        '</div><small>点格子听口诀，横着、竖着都能读。</small><div id="saying"></div>' +
        f("继续答题", "close", true),
    );
    ue(e.v[0], e.v[1], false);
  }
  function ue(e, s, t) {
    w(".chart>*").forEach((l) => {
      let o = +l.dataset.row === e,
        g = +l.dataset.col === s;
      l.classList.toggle("tinted", o || g);
      l.classList.toggle("cell", o && g);
    });
    const n = A(Le(e, s));
    getById("saying").innerHTML = '<p class="formula">' + e + " × " + s + " = " + e * s + "</p>" + de(n);
    t && te(n.i, getById("saying").querySelector("button"));
  }
  function xe() {
    const e = r.errors,
      s = e.length
        ? "<p>共 " +
          e.length +
          " 道，点算式听口诀。</p><small>每轮最多 10 题，独立答对就能移出错题本。</small>" +
          f("开始重练", "review", true)
        : '<div class="tipbox">错题本是空的，继续加油！</div>' + f("继续答题", "close", true);
    e.includes(J().i) && ((J().helped = true), D());
    S(
      "errors",
      "notes",
      "我的错题本",
      s +
        '<div class="errlist">' +
        e
          .map((t) => {
            const [n, l, o] = F[t];
            return (
              '<button data-voice="' +
              t +
              '"><b>' +
              n +
              " × " +
              l +
              " = " +
              n * l +
              "</b><span>" +
              u("sound") +
              o +
              "</span></button>"
            );
          })
          .join("") +
        "</div>",
    );
  }
  function fe() {
    let e = he
      .map(
        (s, t) =>
          '<button data-level="' +
          t +
          '" class="' +
          (t === i.level ? "current" : "") +
          '"><b>第 ' +
          (t + 1) +
          " 关</b>" +
          s +
          "<span>" +
          u("star") +
          (r.best[t] === -1 ? "未到站" : r.best[t] + " / 10") +
          "</span></button>",
      )
      .join("");
    S(
      "levels",
      "flag",
      "选择关卡",
      '<small>每关 10 题，可以任选。切换关卡会开始新一轮。</small><div class="levels">' +
        e +
        '<button data-do="restart">' +
        u("flag") +
        "本关重来</button></div>",
    );
  }
  function ge() {
    S(
      "start",
      "clock",
      "限时挑战",
      '<p class="big">60 秒</p><div class="tipbox">每题只能答一次，答对得一颗星。<br>答错的题会收进错题本。</div><p>最好成绩　' +
        r.record +
        " 题</p>" +
        f("开始挑战", "start", true),
    );
  }
  function Je() {
    const e = r.best.filter((s) => s >= 0).length;
    S(
      "stats",
      "star",
      "我的星星",
      '<p class="big">' +
        r.stars +
        ' 颗</p><div class="record" style="grid-template-columns:1fr 1fr"><span>已到站<b>' +
        e +
        " / 9</b></span><span>看图最佳<b>" +
        Math.max(0, r.scenic) +
        " / 10</b></span></div><p>独立答对一题，收获一颗星。</p><small>" +
        (B ? "成绩和错题保存在这台设备的当前浏览器。" : "当前浏览器不允许保存，关闭网页会丢失进度。") +
        "</small>" +
        f("继续游戏", "close", true),
    );
  }
  function De() {
    const e = (s, t) => '<div class="note">' + u(s) + "<div>" + t + "</div></div>";
    S(
      "help",
      "bulb",
      "怎么玩",
      e("flag", "选择算式中问号代表的数，也能用键盘数字 1 到 4 按顺序选。每关 10 题，答对就能让火车向前开。") +
        e("star", "第一下就答对得一颗星。看过提示、口诀表或错题答案后，当前题只练习，不计星。") +
        e("pic", "看图时，数一数有几排、每排有几颗。也可以点口诀表里的格子听读。") +
        e("notes", "答错的题会收进错题本。在重练中独立答对，就能移出这道题。") +
        f("知道啦", "close", true),
    );
  }
  function H() {
    S(
      "pause",
      "clock",
      "已暂停",
      "<p>还剩 " +
        Math.ceil(m / 1e3) +
        " 秒，已答对 " +
        i.clean +
        ' 题。</p><div class="buttons">' +
        f("退出挑战", "leave") +
        f("继续挑战", "close", true) +
        "</div>",
    );
  }
  function Oe(e) {
    if (e === i.mode) {
      c() ? H() : e === "go" ? fe() : me();
      return;
    }
    if (c() || b()) {
      be(e);
      return;
    }
    e === "rush" ? ge() : L(e);
  }
  function be(e = r.view) {
    S(
      "leave",
      c() ? "clock" : "notes",
      c() ? "结束挑战？" : "结束重练？",
      "<p>" +
        (c() ? "星星和错题会保留，本轮不计入限时纪录。" : "练过的题会保留进度。") +
        '</p><div class="buttons">' +
        f("继续答题", "close") +
        f("确认退出", "exit-" + e, true) +
        "</div>",
    );
  }
  function me() {
    S(
      "scenic",
      "pic",
      "看图乘法",
      "<p>数一数小星星，每轮练习 10 题。</p><p>最好成绩　" +
        Math.max(0, r.scenic) +
        ' / 10</p><div class="buttons">' +
        f("重新开始", "restart") +
        f("继续答题", "close", true) +
        "</div>",
    );
  }
  function Me(e, s) {
    switch (e) {
      case "sound":
        r.mute = !r.mute;
        C();
        M();
        r.mute ? j() : p("tap");
        U(r.mute ? "声音已关闭" : "声音已开启");
        break;
      case "train":
        re();
        p("train");
        break;
      case "help":
        De();
        break;
      case "stats":
        Je();
        break;
      case "close":
        getById("close").hidden || N();
        break;
      case "stages":
        fe();
        break;
      case "hint":
        Q();
        break;
      case "reveal":
        Q(false, true);
        break;
      case "errors":
        xe();
        break;
      case "table":
        Ie();
        break;
      case "start":
        L("rush");
        p("train");
        break;
      case "pause":
        H();
        break;
      case "leave":
        be();
        break;
      case "scenic":
        me();
        break;
      case "review":
        L("review");
        break;
      case "home":
        L("go");
        break;
      case "again":
      case "restart":
        L(i.mode, i.level, true);
        p("train");
        break;
      case "next":
        L("go", i.level + 1, true);
        p("train");
        break;
      default:
        if (e.startsWith("exit-")) {
          let t = e.slice(5);
          t === "rush" ? (L(r.view), ge()) : L(t);
        }
    }
  }
  document.addEventListener("click", (e) => {
    const s = e.target.closest("button");
    if (e.target === getById("shade") && !getById("close").hidden) {
      N();
      return;
    }
    if (
      !s ||
      s.disabled ||
      (h && !getById("panel").contains(s)) ||
      (!h && O && s.dataset.do !== "sound" && !c())
    )
      return;
    let t = s.dataset;
    if (t.choice) return le(s);
    if (t.voice !== undefined) return te(+t.voice, s);
    if (t.row && t.col) return ue(+t.row, +t.col, true);
    if (t.level !== undefined) {
      const n = +t.level;
      n === i.level ? N() : (L("go", n, true), p("train"));
      return;
    }
    if (t.mode) {
      Oe(t.mode);
      return;
    }
    t.do &&
      (Me(t.do, s),
      ["help", "stages", "hint", "table", "errors", "stats", "pause"].includes(t.do) && p("tap"));
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey || e.altKey || e.repeat))
      if (h) {
        if ((e.key === "Escape" && !getById("close").hidden && N(), e.key === "Tab")) {
          let s = w("#panel button:not(:disabled)").filter((n) => !n.hidden),
            t = s.indexOf(document.activeElement);
          (t === -1 || (e.shiftKey && t === 0) || (!e.shiftKey && t === s.length - 1)) &&
            (e.preventDefault(), s[e.shiftKey ? s.length - 1 : 0].focus());
        }
      } else
        /^[1-4]$/.test(e.key)
          ? le(getById("choices").children[+e.key - 1])
          : e.key === "Escape" && c() && H();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden ? (j(), c() && !h && H()) : c() && !h && X();
  });
  L(r.view === "see" ? "see" : "go");
})();
