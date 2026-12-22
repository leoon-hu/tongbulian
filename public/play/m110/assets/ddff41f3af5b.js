"use strict";

(() => {
  const select = (e) => document.querySelector(e),
    be = (e) => Array.from(document.querySelectorAll(e)),
    m = (e, t) => (select(e).innerHTML = t),
    U = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, n) => t(n),
      ).join(""),
    ge = (e, t, s) => Math.max(t, Math.min(e, s)),
    Be = {
      review:
        '<path d="M18 19H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12v7M4 17c0-1 .9-2 2-2h4m-2-8h6m-6 4h2"/><path d="m13 16 6-6 2 2-6 6-3 1z" fill="currentColor"/>',
      volume:
        '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14" stroke-width="2.4"/>',
      muted:
        '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke-width="2.6"/>',
      help: '<circle cx="12" cy="12" r="9.3"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2M12 17h.05" stroke-width="2.4"/>',
      map: '<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15"/>',
      star: '<path fill="#ffcd34" stroke="#e99c14" stroke-width="1.6" d="M10.8 2q1.2-2 2.4 0l2.7 5.4 5.8.8q2 .3.6 2L18 14.6l1 6q.2 2.3-1.8 1.2L12 19l-5.2 2.8Q4.7 23 5 20.5l1-5.9-4.2-4.3q-1.4-1.6.5-2l5.9-.9Z"/><path d="m5 10 4.6-.6 2.3-4.6" stroke="#fff9bd"/>',
      bulb: '<path d="M8 16c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8Z" fill="#ffda53" stroke="#df9122"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#bb7716"/>',
      book: '<path fill="#f4aa49" stroke="#a8652c" stroke-width="1.5" d="M4 5Q4 2 7 2h13v18H7q-3 0-3-3Z"/><path d="M19 17H7a2 2 0 0 0 0 4h13" stroke="#98633a" stroke-width="1.5" fill="#fff"/><path d="M8 3v13m4-9h5" stroke="#fff2c7" stroke-width="1.65"/>',
      sun: '<circle cx="12" cy="12" r="6.1" fill="#ffcc38" stroke="#f9a21a" stroke-width="1.5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6 20 4" stroke="#ff9e16" stroke-width="2.4"/><path d="M8 11q.7-2.3 3-3" stroke="white" stroke-width="1.5"/>',
      moon: '<path d="M10 2a10 10 0 1 0 12 12A9 9 0 0 1 10 2Z" fill="#9783f7" stroke="#7562d3" stroke-width="1.35"/><path fill="#ffc439" stroke="none" d="m18 1 1.4 3.7 3.6 1.2-3.6 1.3L18 11l-1.5-3.8L13 6l3.6-1.3Z"/>',
      bottle:
        '<path d="M6 4h12v3q0 1 2 4v8q0 3-3 3H7q-3 0-3-3v-8q2-3 2-4Z" fill="#a9e6fd" stroke="#3795c7" stroke-width="1.6"/><path d="M7 12v6" stroke="white" stroke-width="2.4"/><rect x="5" y="2" width="14" height="4" rx="1.7" fill="#ecfcff" stroke="#3795c7" stroke-width="1.6"/><path d="M16 12h3m-2 3h2m-3 3h3" stroke-width="1.4" stroke="#3590bc"/>',
      play: '<path d="M6 4Q6 2 8 3l13 8q1.5 1 0 2L8 21q-2 1-2-1Z" fill="currentColor" stroke-width="1"/>',
      pause:
        '<g fill="currentColor" stroke="none"><rect x="4" y="3" width="6" height="18" rx="2"/><rect x="14" y="3" width="6" height="18" rx="2"/></g>',
      step: '<path d="M5 5v14l10-7Z" fill="currentColor"/><path d="M19 5v14" stroke-width="3"/>',
      replay: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke-width="2.5"/>',
      next: '<path d="m9 5 7 7-7 7" stroke-width="2.7"/>',
      arrow: '<path d="M4 12h16m-6-6 6 6-6 6" stroke-width="2.5"/>',
      cross: '<path d="m6 6 12 12M6 18 18 6" stroke-width="2.6"/>',
      yes: '<path d="m4 12 5 5L20 6" stroke-width="3.2"/>',
      speed: '<path d="M3 6l7 6-7 6m10-12 7 6-7 6" stroke-width="2.7"/>',
      adjust:
        '<path d="M3 6h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="6" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
      flag: '<path d="M5 22V3" stroke="#ac6a28" stroke-width="2.5"/><path d="M5 4q4-3 8-1.2t8 .1l-3 5 3 5q-4 2-8 0T5 14Z" fill="#fc7353" stroke="#ec5937" stroke-width="1.45"/>',
      plus: '<path d="M4 12h16M12 4v16" stroke-width="2.6"/>',
      minus: '<path d="M4 12h16" stroke-width="2.6"/>',
      down: '<path d="m5 9 7 7 7-7" stroke-width="2.6"/>',
      leaf: '<path fill="#98da50" stroke="#449f34" stroke-width="1.5" d="M5 18Q0 6 14 5q4 0 7-3 2 22-16 16Z"/><path d="M2 22 15 10" stroke="#469d34"/>',
    },
    l = (e, t = 20) =>
      '<svg viewBox="0 0 24 24" width="' +
      t +
      '" height="' +
      t +
      '" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      Be[e] +
      "</svg>";
  function o(e, t, s = "", n = "", a = "") {
    return '<button data-cmd="' + e + '" data-val="' + n + '" class="' + s + '" ' + a + ">" + t + "</button>";
  }
  const le = (e, t, s, n = "btnIcon") => o(e, l(t, 21), n, "", 'title="' + s + '" aria-label="' + s + '"'),
    [pe, k] = [
      {
        0: "e902444da95a",
        1: "a9d50b9d52d0",
        2: "7bb1138920c3",
        3: "2c52430fd722",
        4: "7751ddeca315",
        5: "e3b1715c3ebc",
        6: "ae31006a3748",
        7: "1c6b8ee0aaab",
        8: "479851ff33b2",
        9: "373e0528e5e1",
        10: "2bd140693a2d",
        11: "d7478f536f0a",
        12: "4275de9732a3",
        13: "91df1b037f52",
        14: "6281afaf416b",
        15: "85224d6401de",
        16: "e29a4c333cd3",
        17: "bd695d42b055",
        18: "947d087888fe",
        19: "0a5d9d29e164",
        20: "4cf05d2b523d",
        21: "aaf61b588171",
        22: "4f3d811cf97d",
        23: "3b2bf04f577c",
        help: "1742a4dee8bd",
        good: "0f2b20033268",
        end: "d90e39082e34",
        back: "8e2ee6caccad",
        oops: "a9503c939777",
      },
      [
        [9, 3, 1],
        [7, 3, 1],
        [10, 2, 0],
        [8, 5, 2],
        [12, 4, 2],
        [15, 6, 3],
        [10, 3, 1],
        [16, 5, 3],
        [13, 4, 2],
        [18, 7, 3],
        [17, 5, 3],
        [20, 6, 2],
        [5, 5, 2],
        [12, 4, 0],
        [14, 4, 4],
        [6, 8, 3],
        [10, 2, 3],
        [21, 6, 1],
        [24, 7, 4],
        [28, 8, 5],
        [30, 8, 3],
        [31, 9, 6],
        [36, 11, 7],
        [40, 10, 8],
      ],
    ],
    ke = "snail.grove.math.v1",
    ce = ["草地起步", "森林探险", "奇妙发现", "山顶挑战"];
  let r = {
    level: 0,
    custom: [9, 3, 1],
    sound: true,
    speed: 1,
    wins: [],
  };
  try {
    const e = JSON.parse(localStorage.getItem(ke));
    e &&
      Number.isInteger(e.level) &&
      e.level >= -1 &&
      e.level < k.length &&
      Array.isArray(e.wins) &&
      [1, 2, 4].includes(e.speed) &&
      Array.isArray(e.custom) &&
      e.custom.length === 3 &&
      e.custom.every((t, s) => Number.isInteger(t) && t >= (s === 2 ? 0 : 1) && t <= (s === 0 ? 40 : 12)) &&
      (r = e);
  } catch {}
  const ye = (e) => Number.isInteger(e) && e >= 0 && e < k.length;
  r.wins = [...new Set(r.wins.filter(ye))];
  r.errors = (Array.isArray(r.errors) ? r.errors : []).filter(
    (e) =>
      e &&
      ye(e.level) &&
      Number.isSafeInteger(e.count) &&
      e.count >= 1 &&
      Number.isInteger(e.guess) &&
      e.guess >= 0 &&
      e.guess <= 50,
  );
  function K() {
    try {
      localStorage.setItem(ke, JSON.stringify(r));
    } catch {}
  }
  let L = "",
    me = 0;
  const ee = select("#voice"),
    E = select("#sfx"),
    we = (e) => {
      var t;
      return (
        ((t = document.getElementById("mp-" + e)) == null ? undefined : t.textContent) ||
        "./audio/" + e + ".mp3"
      );
    };
  function oe(e = "tap") {
    r.sound && (E.pause(), (E.src = we("fx/" + e)), (E.volume = 0.49), E.play().catch(() => {}));
  }
  function Me(e) {
    clearTimeout(me);
    select("#toast").textContent = e;
    select("#toast").classList.add("show");
    me = setTimeout(() => select("#toast").classList.remove("show"), 1660);
  }
  const xe = (e, t) => o("read", l("volume", 18) + t, "listen", e, 'aria-label="' + t + '"');
  function Le() {
    be("[data-cmd=read]").forEach((e) => {
      const t = e.dataset.val === L;
      e.classList.toggle("playing", t);
      e.setAttribute("aria-pressed", t);
      e.querySelector("svg").outerHTML = l(t ? "pause" : "volume", 18);
    });
  }
  function A() {
    L && (ee.pause(), (L = ""), Le());
  }
  ee.onended = A;
  function Q(e, t = false) {
    const s = L === e;
    A();
    !((s && !t) || !pe[e] || (t && !r.sound)) &&
      (E.pause(),
      (L = e),
      Le(),
      (ee.src = we(pe[e])),
      ee.play().catch(() => {
        L === e && (A(), t || Me("请检查音频文件是否完整"));
      }));
  }
  function re() {
    const e = o(
      "review",
      l("review", 21) + "<span>错题本</span>" + (r.errors.length ? "<em>" + r.errors.length + "</em>" : ""),
      "reviewBtn",
      "",
      'aria-label="错题本，待重练 ' + r.errors.length + ' 道"',
    );
    m(
      "#util",
      o("map", l("map") + "<span>选关</span>", "mapBtn", "", 'aria-label="选择关卡"') +
        e +
        o(
          "stats",
          l("star", 22) + "<b>" + r.wins.length + "</b><small>/ " + k.length + "</small>",
          "stars",
          "",
          'aria-label="我的星星，已得 ' + r.wins.length + ' 颗"',
        ) +
        le("sound", r.sound ? "volume" : "muted", r.sound ? "关闭音效" : "开启音效") +
        le("help", "help", "玩法说明"),
    );
  }
  function Fe(e, t, s) {
    return t >= e ? 1 : s >= t ? 0 : 1 + Math.ceil((e - t) / (t - s));
  }
  function Ve(e, t, s) {
    const n = [];
    let a = 0;
    for (let i = 1; i <= e; i++) {
      const u = Math.min(e, a + t);
      if (
        (n.push({
          day: i,
          from: a,
          to: u,
          night: false,
          end: u === e,
        }),
        u === e)
      )
        break;
      const f = Math.max(0, u - s);
      if (
        (n.push({
          day: i,
          from: u,
          to: f,
          night: true,
          end: f === 0,
        }),
        !f)
      )
        break;
      a = f;
    }
    return n;
  }
  const de = (e) => (e ? "第 " + e + " 天" : "爬不出去");
  function Ze(e, t) {
    const [s, n, a] = t,
      i = !e || r.level < 0 || (r.level >= 12 && r.level < 18),
      u = i ? 3 : 4,
      f = Math.max(1, (e || Math.ceil(s / n)) - (Math.abs(s + n * 2 + a + 1) % u)),
      b = Array.from(
        {
          length: u,
        },
        (X, H) => f + H,
      );
    i && b.push(0);
    return b;
  }
  const Ae = () => (r.level < 0 ? "自由实验" : "第 " + (r.level + 1) + " 关"),
    w = () => r.level >= 0,
    Ne = () => (w() ? k[r.level] : r.custom),
    Oe = () => (p ? "第 " + p + " 天到达瓶口" : "每天都会回到瓶底");
  let y = [],
    p = 0,
    g = [],
    c = 0,
    h = 0,
    O = 0,
    D,
    I = 0,
    v = false,
    F = false,
    S = false,
    M = [],
    R = false;
  const B = select("#scene"),
    Ye = select("#actor"),
    ze = select("#marker"),
    Xe = select("#track"),
    qe = window.matchMedia("(prefers-reduced-motion:reduce)").matches,
    q = () => c >= g.length;
  function Je(e) {
    return Number(e.toFixed(1));
  }
  function ue(e) {
    const t = (100 * e) / y[0] + "%";
    Ye.style.bottom = t;
    ze.style.bottom = t;
    Xe.style.height = t;
    const s = Je(e) + " 厘米";
    select("#height").textContent !== s && (select("#height").textContent = s);
  }
  function Ee() {
    const e = y[0],
      t = B.clientHeight > 475 ? 14 : B.clientHeight > 376 ? 11 : 9,
      s = [1, 2, 3, 4, 5, 6, 8, 10].find((n) => Math.ceil(e / n) <= t);
    m(
      "#ruler",
      U(e + 1, (n) => {
        const a = n === 0 || n === e || (n % s === 0 && e - n >= s * 0.74);
        return (
          '<div class="tick ' +
          (a ? "label " : "") +
          (n === e ? "last" : "") +
          '" style="bottom:' +
          (100 * n) / e +
          '%">' +
          (a ? "<b>" + n + "</b>" : "") +
          "<i></i></div>"
        );
      }),
    );
  }
  function je() {
    const [e, t, s] = y;
    m(
      "#levelbar",
      o("map", l("flag", 20) + Ae() + l("down", 14), "level") +
        (w() ? '<span class="chapter">' + ce[Math.floor(r.level / 6)] + "</span>" : "") +
        o("custom", l("adjust", 17) + "自定义", "custom"),
    );
    m("#title", "小蜗牛第几天能爬出瓶子？");
    m("#speak", w() ? xe(String(r.level), "听题") : "");
    m(
      "#givens",
      [
        [e, "瓶子高", "bottle"],
        [t, "白天上爬", "sun"],
        [s, "夜晚下滑", "moon"],
      ]
        .map(
          ([n, a, i]) =>
            '<div class="given ' +
            i +
            '"><div>' +
            l(i, 22) +
            a +
            "</div><strong>" +
            n +
            "</strong><small>厘米</small></div>",
        )
        .join(""),
    );
    m(
      "#picktitle",
      "<h3>" +
        (Y ? l("review", 19) + "错题重练" : "选一选") +
        "</h3>" +
        o("hint", l("bulb", 18) + "提示", "hint"),
    );
    T.max = g.length;
    G();
    Ee();
    W();
  }
  function W() {
    const e = Ze(p, y);
    m(
      "#options",
      e
        .map((s, n) => {
          const a = M.includes(s),
            i = s === p && S;
          return o(
            "pick",
            "<i>" + (a ? l("cross", 17) : i ? l("yes", 17) : "ABCD"[n]) + "</i><span>" + de(s) + "</span>",
            i ? "yes" : a ? "no" : "",
            s,
            S || a ? "disabled" : "",
          );
        })
        .join(""),
    );
    let t = "";
    if (S) {
      const s = w() && r.wins.length === k.length;
      t =
        "<b>" +
        l("star", 19) +
        (w() ? (s ? "集齐 24 颗星！" : "答对啦！") : "回答正确！") +
        "</b>" +
        o("explain", "看解析", "smallink") +
        o(
          s ? "stats" : w() ? "next" : "custom",
          (s ? "看成绩" : w() ? "下一关" : "再出题") + l("arrow", 16),
          "primary small",
        );
      Y
        ? (t =
            "<b>" +
            l("yes", 17) +
            (V ? "已掌握！" : "答对啦！") +
            "</b>" +
            o("explain", "看解析", "smallink") +
            We())
        : V &&
          (t =
            "<b>" +
            l("yes", 17) +
            "已移出错题本</b>" +
            o("explain", "看解析", "smallink") +
            o(s ? "stats" : "next", s ? "看成绩" : "下一关", "primary small"));
    } else if (M.length) {
      const s = M[M.length - 1];
      t =
        '<b class="wrong">' +
        (p && s && s < p
          ? "那天还没到瓶口哦。"
          : p
            ? "想想最后一天还会下滑吗？"
            : "比一比上爬和下滑的距离。") +
        "</b>" +
        o("hint", "再想想" + l("next", 14), "smallink");
    } else
      q()
        ? (t = "<b>演示结束，选出你的答案吧！</b>" + o("explain", "看解析", "smallink"))
        : Y
          ? (t = "<b>这次一次答对，就能移出错题本。</b>")
          : w() || (t = "<b>调整数字，看看答案怎样变化。</b>");
    m("#feedback", t);
  }
  function Ke(e) {
    S ||
      M.includes(e) ||
      (e === p ? ((S = true), Pe(), Q("good", true), Se()) : (Re(e), M.push(e), Q("oops", true)),
      W(),
      select("#feedback").getBoundingClientRect().bottom > innerHeight &&
        select("#feedback").scrollIntoView({
          block: "nearest",
        }));
  }
  function Se() {
    if (qe) return;
    const e = ["#ffab36", "#fff570", "#70e47f", "#ff766b", "#82b7ff", "#ff97cc"];
    m(
      "#burst",
      U(
        30,
        (t) =>
          '<i style="left:' +
          Math.random() * 98 +
          "%;--rot:" +
          Math.floor(Math.random() * 500) +
          "deg;background:" +
          e[t % 6] +
          ";animation-delay:" +
          Math.random() * 0.35 +
          's"></i>',
      ),
    );
  }
  function Ce() {
    m("#speed", l("speed", 17) + r.speed + "×");
    select("#speed").setAttribute("aria-label", "速度 " + r.speed + " 倍，点击切换");
  }
  function G() {
    const e = q(),
      t = v ? "暂停" : e ? "再演示一次" : h > 0 || c > 0 ? "继续演示" : "开始演示";
    m(
      "#controls",
      o("play", l(v ? "pause" : e ? "replay" : "play", 19) + t, "primary") +
        o("step", l("step", 18) + "走一步", "step", "", e || (v && F) ? "disabled" : "") +
        o("reset", l("replay", 19) + "<span>重置</span>", "reset", "", 'aria-label="重置演示"'),
    );
    Ce();
  }
  function P(e, t) {
    Qe(e, t);
    const s = !!(e != null && e.night),
      n = (e == null ? undefined : e.day) || 1,
      a = q();
    B.classList.toggle("night", s);
    B.classList.toggle("arrived", a && !!p);
    B.classList.toggle("moving", t && v);
    m("#phase", l(s ? "moon" : "sun", 21) + "第 " + n + " 天 · " + (s ? "夜晚" : "白天"));
    const i = a
      ? Oe()
      : t
        ? v
          ? s
            ? y[2]
              ? "正在下滑"
              : "原地休息"
            : "正在上爬"
          : "已暂停"
        : e
          ? "第 " + n + " 天" + (s ? "夜晚" : "白天")
          : "准备出发";
    m("#diary", l("book", 23) + "<strong>爬行日记</strong><span>看记录" + l("next", 15) + "</span>");
    const u = t ? e.from + " 厘米 → " + e.to + " 厘米" : Ge(e);
    m("#report", "<b>" + i + "</b><span>" + u + "</span>");
  }
  function fe(e = false) {
    C();
    c = 0;
    h = 0;
    O = 0;
    I = 0;
    F = false;
    R = false;
    e || (x = 0);
    ue(0);
    P(null, false);
    G();
    m("#burst", "");
    W();
  }
  function Te(e, t = false) {
    A();
    C();
    r.level = e;
    K();
    S = false;
    M = [];
    Y = t;
    V = false;
    y = Ne();
    g = Ve(...y);
    p = Fe(...y);
    c = 0;
    h = 0;
    re();
    je();
    fe();
  }
  function C() {
    cancelAnimationFrame(D);
    v = false;
    I = 0;
    B.classList.remove("moving");
    h > 0 && P(g[c], true);
    G();
  }
  function _(e = false) {
    if ((q() && fe(true), v && !e)) {
      C();
      return;
    }
    v && C();
    v = true;
    F = e;
    O = 0;
    I = 0;
    G();
    D = requestAnimationFrame(ie);
  }
  function ie(e) {
    if (!v) return;
    const t = Math.min(I ? e - I : 0, 75) * r.speed;
    if (((I = e), O > 0)) {
      O -= t;
      D = requestAnimationFrame(ie);
      return;
    }
    const s = g[c];
    h || (P(s, true), L || oe(s.night ? "slide" : "climb"));
    h = Math.min(1, h + Math.max(0.001, t / (F ? 740 : 1160)));
    const a = qe ? +(h >= 1) : h * h * (3 - 2 * h);
    if ((ue(s.from + (s.to - s.from) * a), Ie(c + h), h >= 1)) {
      if ((c++, (x = Math.max(x, c)), (h = 0), P(s, false), q() || F)) {
        C();
        q() && (p ? (Se(), L || Q("end", true)) : L || Q("back", true), W());
        return;
      }
      O = 620;
    }
    D = requestAnimationFrame(ie);
  }
  const T = select("#seek"),
    He = select("#rewind");
  let x = 0,
    Y = false,
    V = false;
  He.innerHTML = l("step", 16) + "上一步";
  select("#openBook").innerHTML = l("book", 18) + "日记";
  function Ie(e = c) {
    T.value = e;
    T.style.setProperty("--percent", (100 * e) / g.length + "%");
    He.disabled = e <= 0;
  }
  function Qe(e, t) {
    Ie(c + h);
    T.setAttribute(
      "aria-valuetext",
      e
        ? "第 " + e.day + " 天" + (e.night ? "夜晚" : "白天") + (t ? "进行中" : "，" + e.to + " 厘米")
        : "出发，0 厘米",
    );
  }
  function ne(e) {
    if (!g.length) return;
    A();
    E.pause();
    cancelAnimationFrame(D);
    v = false;
    F = false;
    R = false;
    O = I = h = 0;
    c = ge(Math.round(e), 0, g.length);
    x = Math.max(x, c);
    const t = g[c - 1];
    ue(t ? t.to : 0);
    m("#burst", "");
    P(t, false);
    G();
    W();
  }
  function De() {
    ne(h ? c : c - 1);
  }
  T.addEventListener("pointerdown", () => {
    v && C();
  });
  T.addEventListener("input", () => ne(T.valueAsNumber));
  T.addEventListener("keydown", (e) => {
    const t = {
      ArrowLeft: h ? c : c - 1,
      ArrowDown: h ? c : c - 1,
      ArrowRight: c + 1,
      ArrowUp: c + 1,
      Home: 0,
      End: g.length,
      PageUp: c + 2,
      PageDown: c - 2,
    };
    Object.hasOwnProperty.call(t, e.key) && (e.preventDefault(), ne(t[e.key]));
  });
  const he = (e) => r.errors.find((t) => t.level === e);
  function Re(e) {
    if (!w()) return;
    let t = he(r.level);
    t ||
      ((t = {
        level: r.level,
        count: 0,
        guess: e,
      }),
      r.errors.unshift(t));
    M.length || t.count++;
    t.guess = e;
    K();
    re();
  }
  function Pe() {
    w() &&
      (r.wins.includes(r.level) || r.wins.push(r.level),
      (V = !!he(r.level) && !M.length),
      V && (r.errors = r.errors.filter((e) => e.level !== r.level)),
      K(),
      re());
  }
  function Ue() {
    const e = r.errors
        .map((n) => {
          const [a, i, u] = k[n.level];
          return (
            '<div class="miss"><div><h3>第 ' +
            (n.level + 1) +
            " 关 <small>答错 " +
            n.count +
            " 次</small></h3><p>瓶高 " +
            a +
            " · 白天爬 " +
            i +
            " · 夜里滑 " +
            u +
            ' 厘米</p><p class="lastGuess">上次错选「' +
            de(n.guess) +
            "」</p></div>" +
            o("retry", "重练", "secondary", n.level, 'aria-label="重练第 ' + (n.level + 1) + ' 关"') +
            "</div>"
          );
        })
        .join(""),
      t = '<p class="reviewTip">固定关卡答错后会收进这里。重新做这道题，一次答对就能移出错题本。</p>',
      s =
        '<div class="blank reviewBlank"><img src="' +
        select("#snail").getAttribute("src") +
        '" alt=""><h3>没有待重练的题</h3></div>';
    Z(
      "错题本" + (e ? " · " + r.errors.length + " 题" : ""),
      (e ? "" : s) + t + e,
      o("close", "返回游戏", "secondary") +
        (e
          ? o("retry", "开始重练" + l("arrow", 17), "primary", r.errors[0].level)
          : o("map", "去选关", "primary")),
    );
  }
  function We() {
    const e = r.errors.findIndex((t) => t.level !== r.level);
    return e >= 0
      ? o("retry", "下一题" + l("arrow", 16), "primary small", r.errors[e].level)
      : V
        ? o("map", "去选关" + l("arrow", 16), "primary small")
        : o("retry", "再练一次", "primary small", r.level);
  }
  function ae(e, t, s) {
    return (
      "<td>" +
      o(
        "jump",
        t,
        "timeCell" + (c === e && !h ? " current" : ""),
        e,
        'aria-label="回看' + s + "，" + t + ' 厘米"',
      ) +
      "</td>"
    );
  }
  function Ge(e) {
    if (!e) return "从瓶底 0 厘米出发。拖动时间轴，看看高度怎样变化。";
    if (e.end && e.night) return "滑回了 0 厘米，第二天又从瓶底出发。";
    const t = Math.abs(e.from - e.to);
    return e.from + (e.night ? " − " : " ＋ ") + t + " ＝ " + e.to + " 厘米" + (e.end ? "，已爬出！" : "");
  }
  const z = select("#curtain"),
    te = select("#pop");
  let J,
    j = [];
  function Z(e, t, s = "") {
    A();
    z.hidden && ((J = document.activeElement), (R = v), v && C());
    z.hidden = false;
    document.body.classList.add("locked");
    te.innerHTML =
      '<div class="cap"><h2 id="pTitle">' +
      e +
      "</h2>" +
      le("close", "cross", "关闭") +
      '</div><div class="scroll">' +
      t +
      "</div>" +
      (s ? '<div class="actions">' + s + "</div>" : "");
    te.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function N(e = true) {
    z.hidden ||
      (A(),
      (z.hidden = true),
      (te.innerHTML = ""),
      document.body.classList.remove("locked"),
      J != null &&
        J.isConnected &&
        J.focus({
          preventScroll: true,
        }),
      e && R && !q() && _(F),
      (R = false));
  }
  function $e() {
    const e = ce
      .map(
        (t, s) =>
          '<div class="group"><h3>' +
          l("leaf", 18) +
          t +
          '</h3><div class="levels">' +
          U(6, (n) => {
            const a = 6 * s + n,
              i = r.wins.includes(a);
            return o(
              "load",
              "<b>" + (a + 1) + "</b>" + (i ? l("star", 16) : "<i></i>"),
              (a === r.level ? "here " : "") + (i ? "passed" : ""),
              a,
              'aria-label="第 ' + (a + 1) + " 关" + (i ? " 已完成" : "") + '"',
            );
          }) +
          "</div></div>",
      )
      .join("");
    Z(
      "选择关卡",
      e,
      o("custom", l("adjust", 18) + "自定义题目", "secondary") + o("close", "继续游戏", "primary"),
    );
  }
  function _e() {
    const e = r.wins;
    Z(
      "我的星星",
      '<div class="total">' +
        l("star", 42) +
        e.length +
        "<small>/ " +
        k.length +
        '</small></div><p class="center">' +
        (e.length === k.length ? "全部过关！你是蜗牛数学小达人。" : "每一关第一次答对，点亮一颗星。") +
        "</p>" +
        ce
          .map((t, s) => {
            const n = e.filter((a) => Math.floor(a / 6) === s).length;
            return (
              '<div class="barRow">' +
              t +
              '<div><div style="width:' +
              (100 * n) / 6 +
              '%"></div></div>' +
              n +
              " / 6</div>"
            );
          })
          .join(""),
      o("map", "查看关卡", "secondary") +
        o(
          e.length === k.length ? "custom" : "next",
          e.length === k.length ? "自定义挑战" : "继续挑战",
          "primary",
        ),
    );
  }
  function et() {
    Z(
      "怎么玩？",
      '<div class="helpTop"><img src="' +
        select("#snail").getAttribute("src") +
        '" alt="">' +
        xe("help", "听玩法") +
        "</div>" +
        [
          "看瓶高、白天上爬和夜晚下滑的距离，猜一猜第几天能爬出瓶子。",
          "点“开始演示”看完整过程。每个白天或夜晚算一步，可以单步前进、后退或拖动时间轴。",
          "蜗牛脚下的虚线表示当前高度。到达瓶口就成功，当天夜里不再下滑。",
          "点“日记”查看折线图，点表格里的数字就能回到那一步。点“自定义”还能自己出题。",
          "固定关卡答错就会记入错题本。重做时第一次就答对，这道题就会移出。",
        ]
          .map((e, t) => '<p class="guide"><b>' + (t + 1) + "</b>" + e + "</p>")
          .join("") +
        '<p class="muted">关卡进度保存在当前浏览器。关闭音效后仍可主动点读。</p>',
      o("close", "我知道了", "primary"),
    );
  }
  function ve(e) {
    const [t, s, n] = y,
      a = s - n,
      i = t - s,
      u = p - 1;
    let f = "";
    const b = (X, H) => '<div class="reason"><h3>' + X + "</h3><p>" + H + "</p></div>";
    e
      ? s >= t
        ? (f = b("比一比", "瓶子高 " + t + " 厘米，白天一次能爬 " + s + " 厘米。第一天白天就能碰到瓶口吗？"))
        : s <= n
          ? (f = b(
              "看看第二天的起点",
              "第一天白天爬到 " +
                s +
                " 厘米，夜里要向下滑 " +
                n +
                " 厘米。瓶底是 0 厘米，第二天会从哪里出发？",
            ))
          : (f =
              b(
                "先算完整的一天一夜",
                "白天爬 " +
                  s +
                  " 厘米，夜里滑 " +
                  n +
                  " 厘米，一天一夜前进 <b>" +
                  s +
                  " − " +
                  n +
                  " ＝ " +
                  a +
                  " 厘米</b>。",
              ) +
              b("留出最后一个白天", "最后一天只需要向上爬。想想看，先爬到多少厘米，第二天白天就能到瓶口？"))
      : ((f = '<div class="answer">' + l(p ? "flag" : "bulb", 26) + de(p) + "</div>"),
        p === 1
          ? (f += b(
              "第一天就够了",
              "白天能爬 " + s + " 厘米，瓶子只有 " + t + " 厘米。小蜗牛爬到 " + t + " 厘米就出去了。",
            ))
          : p
            ? (f +=
                b("① 一天一夜前进多少？", "<b>" + s + " − " + n + " ＝ " + a + " 厘米</b>") +
                b(
                  "② 留出最后一个白天",
                  "要先爬到至少 <b>" +
                    t +
                    " − " +
                    s +
                    " ＝ " +
                    i +
                    " 厘米</b>。" +
                    (i % a
                      ? "<br>" +
                        i +
                        " ÷ " +
                        a +
                        " ＝ " +
                        Math.floor(i / a) +
                        " 余 " +
                        (i % a) +
                        "，还差一点，要再过一个晚上。"
                      : "<br>" + i + " ÷ " + a + " ＝ " + u + "，正好需要 " + u + " 个完整的昼夜。"),
                ) +
                b(
                  "③ 到瓶口就停",
                  "经过 " +
                    u +
                    " 个昼夜，已经爬到 " +
                    u * a +
                    " 厘米。第 " +
                    p +
                    " 天只要再爬 " +
                    (t - u * a) +
                    " 厘米就出去了，夜里不会再下滑。",
                ))
            : (f += b(
                "每天都回到起点",
                "白天爬 " +
                  s +
                  " 厘米，够不到 " +
                  t +
                  " 厘米高的瓶口。夜里下滑的距离大于或等于白天爬的距离，每天早上都从瓶底重新出发，所以爬不出去。",
              )));
    Z(
      e ? "给你一点提示" : "解题方法",
      f,
      o("demo", "看演示", "secondary") + o("close", e ? "再想一想" : "明白啦", "primary"),
    );
  }
  function tt(e) {
    const t = y[0],
      s = Math.max(e.length, 4),
      n = 294 / s,
      a = (f) => 91 - (79 * f) / t,
      i = e.length > 40 ? 1.6 : e.length > 20 ? 2.6 : 4,
      u = e
        .map((f, b) => {
          const X = f.night ? "#856ad2" : "#ef971e",
            H = 29 + b * n;
          return (
            '<path d="M' +
            H +
            " " +
            a(f.from) +
            " L" +
            (H + n) +
            " " +
            a(f.to) +
            '" stroke="' +
            X +
            '" stroke-width="' +
            (i < 2 ? 1.5 : 2.4) +
            '" stroke-linecap="round"/><circle cx="' +
            (H + n) +
            '" cy="' +
            a(f.to) +
            '" r="' +
            i +
            '" fill="' +
            X +
            '"/>'
          );
        })
        .join("");
    return (
      '<div class="graph"><div><b>高度变化</b><span>' +
      l("sun", 15) +
      "白天</span><span>" +
      l("moon", 15) +
      '夜晚</span></div><svg viewBox="0 0 332 104" role="img" aria-label="蜗牛爬行高度变化折线图，数值见下表"><g fill="#4d6c64" font-size="12" text-anchor="end"><text x="21" y="16">' +
      t +
      '</text><text x="21" y="95">0</text></g><path d="M29 12H326" stroke="#68bda5" stroke-dasharray="4 4"/><path d="M29 12V91H326" stroke="#bdcec7" fill="none"/>' +
      u +
      '<circle cx="29" cy="91" r="3.5" fill="#27946d"/></svg></div>'
    );
  }
  function st() {
    const e = g.slice(0, x),
      t = U(Math.ceil(e.length / 2), (s) => {
        const n = e[s * 2],
          a = e[s * 2 + 1],
          i = "第 " + n.day + " 天";
        return (
          "<tr><th>" +
          i +
          "</th>" +
          ae(s * 2, n.from, i + "出发时") +
          ae(s * 2 + 1, n.to, i + "白天") +
          (a ? ae(s * 2 + 2, a.to, i + "夜晚") : "<td>" + (n.end ? "<b>已爬出</b>" : "待观察") + "</td>") +
          "</tr>"
        );
      });
    Z(
      "爬行日记",
      '<div class="tagline">' +
        Ae() +
        " · 瓶高 " +
        y[0] +
        " 厘米</div>" +
        (x
          ? tt(e) +
            "<table><caption>高度单位为厘米，点数字回看这一步</caption><thead><tr><th>天数</th><th>出发时</th><th>白天后</th><th>夜晚后</th></tr></thead><tbody>" +
            t +
            "</tbody></table>"
          : '<div class="blank"><img src="' +
            select("#snail").getAttribute("src") +
            '" alt=""><p>我从 0 厘米出发。<br>走完一个白天，就有第一条记录啦！</p></div>') +
        (x === g.length
          ? '<p class="endinfo">' +
            (p ? "第 " + p + " 天爬到瓶口，成功啦！" : "每晚都回到 0 厘米，爬不出瓶子。") +
            "</p>"
          : ""),
      (x === g.length || S ? o("explain", "看解析", "secondary") : "") +
        o(q() ? "close" : "demo", q() ? "返回游戏" : c || h ? "继续演示" : "开始演示", "primary"),
    );
  }
  function rt() {
    j = y.slice();
    Z(
      "自己出题",
      j
        .map(
          (e, t) =>
            '<div class="edit"><label for="edit' +
            t +
            '">' +
            l(["bottle", "sun", "moon"][t]) +
            ["瓶子高", "白天上爬", "夜晚下滑"][t] +
            '<strong id="label' +
            t +
            '">' +
            e +
            " 厘米</strong></label><div>" +
            o("less", l("minus"), "adjust", t, 'aria-label="减少一厘米"') +
            '<input type="range" id="edit' +
            t +
            '" data-id="' +
            t +
            '" min="' +
            (t === 2 ? 0 : 1) +
            '" max="' +
            (t === 0 ? 40 : 12) +
            '" value="' +
            e +
            '">' +
            o("more", l("plus"), "adjust", t, 'aria-label="增加一厘米"') +
            "</div></div>",
        )
        .join("") + '<p class="muted">自由实验不计星星。试试把夜晚下滑的距离调大一些。</p>',
      o("random", "随机一题", "secondary") + o("apply", "开始实验" + l("arrow", 18), "primary"),
    );
    se();
  }
  function se() {
    j.forEach((e, t) => {
      const s = select("#edit" + t);
      s.value = e;
      s.style.setProperty("--filled", (100 * (e - +s.min)) / (+s.max - +s.min) + "%");
      select("#label" + t).textContent = e + " 厘米";
      s.previousElementSibling.disabled = e <= +s.min;
      s.nextElementSibling.disabled = e >= +s.max;
    });
  }
  function $(e, t = false) {
    N(false);
    Te(e, t);
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", (e) => {
    if (e.target === z) {
      N();
      return;
    }
    const t = e.target.closest("[data-cmd]");
    if (!t || t.disabled) return;
    const { cmd: s, val: n } = t.dataset,
      a = +n;
    if (s === "read") {
      Q(n);
      return;
    }
    switch (
      (["speed"].includes(s) || A(), ["play", "pick", "step", "sound", "speed"].includes(s) || oe(), s)
    ) {
      case "map":
        $e();
        break;
      case "load":
        $(a);
        break;
      case "play":
        _();
        break;
      case "step":
        _(true);
        break;
      case "demo":
        N(false);
        _();
        break;
      case "prevStep":
        De();
        break;
      case "review":
        Ue();
        break;
      case "retry":
        $(a, true);
        break;
      case "jump":
        N(false);
        ne(a);
        B.scrollIntoView({
          block: "nearest",
        });
        break;
      case "speed":
        r.speed = r.speed === 4 ? 1 : r.speed * 2;
        Ce();
        K();
        break;
      case "reset":
        S = false;
        V = false;
        M = [];
        Y && !he(r.level) && ((Y = false), je());
        fe();
        break;
      case "sound":
        r.sound = !r.sound;
        E.pause();
        K();
        re();
        oe();
        Me(r.sound ? "已开启音效" : "音效已关闭，仍可点读");
        break;
      case "pick":
        Ke(a);
        break;
      case "record":
      case "log":
        st();
        break;
      case "stats":
        _e();
        break;
      case "hint":
        ve(true);
        break;
      case "explain":
        ve(false);
        break;
      case "help":
        et();
        break;
      case "close":
        N();
        break;
      case "next": {
        let i = r.level;
        for (let u = 1; u <= k.length && ((i = (r.level + u) % k.length), !!r.wins.includes(i)); u++);
        $(i);
        break;
      }
      case "custom":
        rt();
        break;
      case "less":
      case "more":
        j[a] = ge(j[a] + (s === "less" ? -1 : 1), a === 2 ? 0 : 1, a === 0 ? 40 : 12);
        se();
        break;
      case "random":
        j = [
          6 + Math.floor(Math.random() * 30),
          2 + Math.floor(Math.random() * 9),
          Math.floor(Math.random() * 6),
        ];
        se();
        break;
      case "apply":
        r.custom = j.slice();
        $(-1);
        break;
    }
  });
  te.addEventListener("input", (e) => {
    e.target.type === "range" && ((j[+e.target.dataset.id] = +e.target.value), se());
  });
  document.addEventListener("keydown", (e) => {
    if (!z.hidden) {
      if (e.key === "Escape") N();
      else if (e.key === "Tab") {
        const t = be("#pop button:not(:disabled),#pop input");
        ((e.shiftKey && document.activeElement === t[0]) ||
          (!e.shiftKey && document.activeElement === t[t.length - 1])) &&
          (e.preventDefault(), t[e.shiftKey ? t.length - 1 : 0].focus());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (A(), E.pause(), v && C());
  });
  window.addEventListener("resize", () => {
    Ee();
  });
  m(
    "#fireflies",
    U(
      29,
      (e) =>
        '<i style="left:' +
        ((e * 13 + 7) % 98) +
        "%;top:" +
        ((e * 31 + 2) % 89) +
        "%;animation-delay:-" +
        e * 0.35 +
        's"></i>',
    ),
  );
  Te(r.level);
})();
