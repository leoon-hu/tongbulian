(() => {
  const qe = {},
    Se = {},
    U = ["1–2 年级", "3–4 年级", "5–6 年级"],
    I = [
      ["综合练习", "20 以内加减", "100 以内加减", "乘法口诀", "找规律"],
      ["综合练习", "加减法", "乘除法", "混合运算", "单位换算"],
      ["综合练习", "小数计算", "分数计算", "百分数", "求未知数"],
    ],
    G = ["慢速", "标准", "快速"],
    W = ["先得 3 分", "先得 5 分", "先得 10 分"],
    xe = ["自动", "面对面", "左右并排", "上下同向"],
    p = (e, t) => Math.floor(Math.random() * (t - e + 1)) + e,
    D = (e) => e[p(0, e.length - 1)];
  function J(e) {
    const t = e.slice();
    for (let s = t.length - 1; s > 0; s--) {
      let a = p(0, s);
      [t[a], t[s]] = [t[s], t[a]];
    }
    return t;
  }
  const pe = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    ce = (e) => Math.round(e * 100) / 100;
  function y(e, t, s, a = 1, o = []) {
    t = ce(t);
    const n = new Set([t]);
    for (let c of [...J(o).slice(0, 2), ...J([-1, 1, -2, 2, -3, 3, 4, 5, -4]), 6, 7, 8])
      if (((c = ce(t + a * c)), c >= 0 && n.add(c), n.size === 4)) break;
    return {
      text: e,
      ans: t,
      how: s,
      choices: J([...n]),
    };
  }
  function Ae(e, t) {
    const s = p(2, 9),
      a = p(2, 9),
      o = p(2, 8),
      n = p(12, 84),
      c = p(12, 49),
      l = (i, d) =>
        y(i + " × " + d + " = ?", i * d, "把 " + i + " 个 " + d + " 相加，得到 " + i * d + "。", 1, [
          i,
          -d,
          d,
          -i,
        ]),
      f = (i, d, h) =>
        h
          ? y(
              i + d + " − " + d + " = ?",
              i,
              i + " + " + d + " = " + (i + d) + "，所以差是 " + i + "。",
              1,
              i > 15 ? [10, -10] : [],
            )
          : y(
              i + " + " + d + " = ?",
              i + d,
              "把两部分合起来，" + i + " + " + d + " = " + (i + d) + "。",
              1,
              i + d > 20 ? [10, -10] : [],
            );
    if (!e)
      switch (t) {
        case 1: {
          let i = p(1, 14);
          return f(i, p(1, 20 - i), p(0, 1));
        }
        case 2: {
          let i = p(12, 82);
          return f(i, p(9, 100 - i), p(0, 1));
        }
        case 3:
          return l(s, a);
        case 4: {
          const i = p(1, 20),
            d = p(1, 9),
            h = p(0, 1);
          let H = pe(5).map((Ee) => i + Ee * d);
          h || H.reverse();
          return y(
            H.slice(0, 4).join("，") + "，？",
            H[4],
            "每次" + (h ? "加" : "减") + " " + d + "，所以接下来是 " + H[4] + "。",
          );
        }
      }
    if (e === 1)
      switch (t) {
        case 1:
          return f(p(60, 680), p(15, 315), p(0, 1));
        case 2: {
          const i = p(3, 32);
          return p(0, 1)
            ? l(i, a)
            : y(
                i * a + " ÷ " + a + " = ?",
                i,
                i + " × " + a + " = " + i * a + "，所以商是 " + i + "。",
                1,
                [10, -10],
              );
        }
        case 3:
          switch (p(1, 4)) {
            case 1:
              return y(
                c + " + " + s + " × " + a + " = ?",
                c + s * a,
                "先乘后加，" + c + " + " + s * a + " = " + (c + s * a) + "。",
              );
            case 2:
              return y(
                "(" + n + " − " + s + ") × " + o + " = ?",
                (n - s) * o,
                "先算括号，" + (n - s) + " × " + o + " = " + (n - s) * o + "。",
              );
            case 3:
              return y(
                n + " − " + s * a + " ÷ " + a + " = ?",
                n - s,
                "先除后减，" + n + " − " + s + " = " + (n - s) + "。",
              );
            default:
              return y(
                s + " × " + a + " + " + o + " = ?",
                s * a + o,
                "先乘后加，" + s * a + " + " + o + " = " + (s * a + o) + "。",
              );
          }
        case 4: {
          const [i, d, h] = D([
              ["米", "厘米", 100],
              ["时", "分", 60],
              ["分", "秒", 60],
              ["千克", "克", 1e3],
              ["千米", "米", 1e3],
            ]),
            H = h === 1e3 ? c * 10 : c;
          return y(
            s + i + H + d + " = ? " + d,
            s * h + H,
            "1 " + i + " = " + h + " " + d + "，" + s + " × " + h + " + " + H + " = " + (s * h + H) + "。",
            10,
            [10, -10, 1],
          );
        }
      }
    switch (t) {
      case 1:
        switch (p(0, 2)) {
          case 0:
            return y(
              n / 10 + " × " + s + " = ?",
              (n * s) / 10,
              "先算 " + n + " × " + s + " = " + n * s + "，再除以 10。",
              0.1,
              [10, -10],
            );
          case 1:
            return y(
              (c * a) / 10 + " ÷ " + a / 10 + " = ?",
              c,
              "两个数同时乘 10，" + c * a + " ÷ " + a + " = " + c + "。",
            );
          default:
            return y(
              n / 10 + " + " + c / 10 + " = ?",
              (n + c) / 10,
              "对齐小数点相加，和是 " + (n + c) / 10 + "。",
              0.1,
              [10, -10],
            );
        }
      case 2: {
        const i = p(2, 16),
          d = p(2, 10),
          h = p(1, d - 1);
        return y(
          i * d + " 的 " + h + "/" + d + " = ?",
          i * h,
          "先求一份，" + i * d + " ÷ " + d + " × " + h + " = " + i * h + "。",
          1,
          [i, -i],
        );
      }
      case 3: {
        let i = D([10, 20, 25, 30, 40, 50, 60, 75, 80, 90]),
          d = p(2, 19) * 20;
        return y(
          d + " × " + i + "% = ?",
          (d * i) / 100,
          i + "% = " + i / 100 + "，" + d + " × " + i / 100 + " = " + (d * i) / 100 + "。",
          (d * i) / 100 > 20 ? 5 : 1,
        );
      }
      default: {
        const i = p(2, 28);
        return y(
          s + "x + " + c + " = " + (s * i + c) + "，x = ?",
          i,
          "先减 " + c + "，再除以 " + s + "。x = " + s * i + " ÷ " + s + " = " + i + "。",
        );
      }
    }
  }
  function je(e, t, s) {
    let a,
      o = 0;
    do a = Ae(e, t || p(1, 4));
    while (s.slice(-16).some((n) => n.q.text === a.text) && ++o < 32);
    return a;
  }
  const r = (e) => document.querySelector(e),
    v = (e) => Array.from(document.querySelectorAll(e)),
    Ce = {
      help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3.1 3.1 0 1 1 5 2.6q-2 1.3-2 2.6M12 17v.1"/>',
      audio: '<path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      off: '<path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      fast: '<path d="M4 4l7 8-7 8m9-16 7 8-7 8" stroke-width="4"/>',
      arrow: '<path d="m9 5 7 7-7 7"/>',
      back: '<path d="m15 5-7 7 7 7"/>',
      tune: '<path d="M3 6h4m6 0h8M3 18h10m6 0h2"/><circle cx="10" cy="6" r="3"/><circle cx="16" cy="18" r="3"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3.3"/>',
      cross: '<path d="M5 5l14 14M5 19 19 5" stroke-width="3"/>',
      pen: '<path d="M17 3q2-2 4 0t0 4L8 20l-6 2 2-6ZM15 6l4 4"/>',
      pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
      clock: '<circle cx="12" cy="13" r="8.7"/><path d="M12 8v5l3 2M10 1h4M18 6l2-2"/>',
      home: '<path d="M3 11 12 3l9 8v10h-6v-7H9v7H3Z"/>',
      again: '<path d="M3 4v6h6M4 9a8.5 8.5 0 1 1 .5 7"/>',
      fire: '<path fill="#ffcb3a" stroke="#f97e32" d="M4 14c0-4 2-5 3-8q2 1 2 4c3-2 4-5 3-9 6 3 8 8 8 13a8 8 0 1 1-16 0Z"/>',
      book: '<path d="M6 3H20V21H6Q3 21 3 18V6Q3 3 6 3ZM3 17h17M8 8h6m-6 4h4"/>',
    },
    L = (e) =>
      '<svg class="ic ' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      Ce[e] +
      "</svg>",
    m = (e, t) => {
      const s = r(e);
      s && (s.onclick = t);
    },
    x = (e, t) => v(e).forEach((s) => (s.onclick = () => t(s))),
    fe = (e) => qe[e] || "./assets/" + e + ".webp",
    T = (e) => '<img src="' + fe(e) + '" alt="" draggable="false">',
    A = (e) =>
      String(e)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;"),
    M = (e, t, s = "yellow") => '<button id="' + e + '" class="' + s + '">' + t + "</button>",
    w = (e, t) => (r(e).textContent = t),
    Z = [0, 1],
    _ = (e) => (e ? "wolf" : "tiger"),
    K = (e) => (e ? "蓝方" : "红方"),
    me = "math-vs-arcade-4",
    P = ["火焰虎", "闪电狼"],
    k = {
      sound: true,
      prefs: {
        mode: 0,
        g: 1,
        k: 0,
        win: 1,
        layout: 0,
        speed: 1,
        names: [...P],
      },
      logs: [],
    };
  var ue;
  try {
    const e = JSON.parse(localStorage.getItem(me));
    e &&
      Array.isArray(e.logs) &&
      e.prefs &&
      ((ue = e.prefs.names) == null ? undefined : ue.length) === 2 &&
      ([e.prefs, ...e.logs.map((t) => t.p)].forEach((t) => t.win > 2 && (t.win = 1)), Object.assign(k, e));
  } catch {}
  const g = k.prefs,
    he = {};
  let C,
    E,
    B,
    re,
    u = null,
    le = false,
    $ = 0;
  function Y(e) {
    clearTimeout(re);
    w("#toast", e);
    r("#toast").classList.toggle("show", !!e);
    e && (re = setTimeout(() => r("#toast").classList.remove("show"), 1850));
  }
  function z() {
    try {
      localStorage.setItem(me, JSON.stringify(k));
    } catch {
      le || Y("当前浏览器无法保存战绩");
      le = true;
    }
  }
  function b(e) {
    if (k.sound)
      try {
        const t = (he[e] ??= new Audio(Se[e] || "./audio/" + e + ".mp3"));
        t.volume = 0.5;
        t.currentTime = 0;
        t.play().catch(() => {});
      } catch {}
  }
  function ee() {
    v(".audio").forEach((e) => {
      e.title = k.sound ? "关闭音效" : "打开音效";
      e.setAttribute("aria-pressed", k.sound);
      e.innerHTML = L(k.sound ? "audio" : "off");
      e.onclick = () => {
        k.sound = !k.sound;
        k.sound || Object.values(he).forEach((t) => t.pause());
        ee();
        b("tap");
        z();
      };
    });
  }
  function q(e, t, s = "", a = null, o = S) {
    r("#shade").hidden && (B = document.activeElement);
    Y("");
    C = a;
    E = o;
    r("#back").hidden = !a;
    r("#modal").className = s;
    w("#heading", e);
    r("#detail").innerHTML = t;
    r("#shade").hidden = false;
    document.body.classList.add("dialog");
    r("#detail").scrollTop = 0;
    r("#close").focus({
      preventScroll: true,
    });
  }
  function S() {
    r("#shade").hidden = true;
    document.body.classList.remove("dialog");
    r("#detail").innerHTML = "";
    C = null;
    E = null;
    B != null &&
      B.isConnected &&
      B.focus({
        preventScroll: true,
      });
  }
  function te(e) {
    return e.mode
      ? "solo"
      : ["", "face", "across", "stack"][e.layout] || (innerWidth > innerHeight ? "across" : "face");
  }
  const ge = (e) =>
      e.mode
        ? "电脑" + G[e.speed]
        : {
            across: "左右并排",
            face: "面对面",
            stack: "上下同向",
          }[te(e)],
    ve = (e) => [I[e.g][e.k], W[e.win], ge(e)].map((t) => "<span>" + t + "</span>").join("");
  function F(e, t) {
    return t === 1 && e.mode ? "电脑" : e.names[t];
  }
  function N() {
    v("[data-mode]").forEach((e) => e.setAttribute("aria-pressed", +e.dataset.mode === g.mode));
    v("[data-grade]").forEach((e) => e.setAttribute("aria-pressed", +e.dataset.grade === g.g));
    v("[data-name]").forEach((e, t) => {
      const s = t && g.mode;
      e.innerHTML = "<small>" + (s ? "CPU" : "P" + (t + 1)) + "</small>" + A(F(g, t)) + (s ? "" : L("pen"));
      e.disabled = !!s;
      e.setAttribute("aria-label", s ? "电脑" : "修改" + K(t) + "昵称，当前" + g.names[t]);
    });
    r("#ruleText").innerHTML = ve(g);
    ee();
  }
  function Ne(e) {
    q(
      "修改" + K(e) + "昵称",
      '<div class="naming">' +
        T(_(e)) +
        '<input id="nickname" autocomplete="off" aria-label="昵称，最多五个字" placeholder="' +
        P[e] +
        '" maxlength="5" value="' +
        A(g.names[e]) +
        '"><p>最多 5 个字，留空恢复默认昵称</p>' +
        M("apply", "确定") +
        "</div>",
    );
    const t = r("#nickname");
    t.focus();
    t.select();
    t.onkeydown = (s) => {
      s.key === "Enter" && !s.isComposing && r("#apply").click();
    };
    m("#apply", () => {
      const s = t.value.trim().replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, "") || P[e];
      if (s === g.names[1 - e] || s === "电脑") {
        Y("请给双方取不同的昵称");
        return;
      }
      g.names[e] = s;
      z();
      S();
      N();
      b("tap");
    });
  }
  function ze() {
    const e = {
      ...g,
    };
    function t(a, o, n) {
      return (
        '<div class="options"><h3 class="optionTitle">' +
        a +
        '</h3><div class="pills">' +
        n
          .map(
            (c, l) =>
              '<button class="pill" data-field="' +
              o +
              '" data-n="' +
              l +
              '" aria-pressed="' +
              (e[o] === l) +
              '">' +
              c +
              "</button>",
          )
          .join("") +
        "</div></div>"
      );
    }
    q(
      "对战设置",
      t("题型 · " + U[g.g], "k", I[g.g]) +
        t("胜负规则", "win", W) +
        (g.mode ? t("电脑答题速度", "speed", G) : t("双人布局", "layout", xe)) +
        '<p class="muted" id="settingHint"></p>' +
        M("apply", "保存设置", "yellow full"),
    );
    function s() {
      w(
        "#settingHint",
        "先到目标分就获胜，最多比 30 题。" +
          (e.mode
            ? "电脑速度越快，答对的概率也越高。"
            : [
                "竖屏面对面，横屏左右并排。",
                "把手机平放，两人坐在屏幕两端。",
                "红方在左，蓝方在右。",
                "两人从同一侧看屏幕。",
              ][e.layout]),
      );
    }
    x("[data-field]", (a) => {
      const { field: o, n } = a.dataset;
      e[o] = +n;
      v('[data-field="' + o + '"]').forEach((c) => c.setAttribute("aria-pressed", c === a));
      s();
      b("tap");
    });
    s();
    m("#apply", () => {
      Object.assign(g, e);
      z();
      S();
      N();
      b("tap");
    });
  }
  function Fe() {
    q(
      "怎么玩",
      '<div class="guide">' +
        [
          [
            "duo",
            "同题抢答",
            "双方同时看到同一道题，先答对得 1 分。答错会锁定本题，对手可以继续抢答。两人几乎同时答对，各得 1 分。",
          ],
          [
            "power",
            "选择规则",
            "点开始按钮旁的设置条，可以挑题型和赛制。先得到约定的分数就获胜，最多比 30 题，分数相同算平局。题目慢慢想，都不会就点“揭晓答案”。",
          ],
          ["cpu", "人机对战", "你是红方，进度条走满时电脑作答。可以在对战设置里把电脑调慢。"],
          [
            "crown",
            "同屏操作",
            "点队名改昵称。手机竖屏默认面对面，横屏默认左右并排。键盘红方用 A、S、Z、X，蓝方用 J、K、N、M，按空格暂停。",
          ],
          ["cup", "赛后复盘", "点战绩，查看本机最近 12 场对战。点开题目可看过程，还可以再练一次。"],
        ]
          .map(([e, t, s]) => "<section>" + T(e) + "<div><h3>" + t + "</h3><p>" + s + "</p></div></section>")
          .join("") +
        "</div>" +
        M("ok", "知道了", "yellow full"),
    );
    m("#ok", S);
  }
  function Oe() {
    v("[data-art]").forEach((e) => (e.src = fe(e.dataset.art)));
    v("[data-ic]").forEach((e) => (e.outerHTML = L(e.dataset.ic)));
    v(".group button").forEach((e) =>
      e.insertAdjacentHTML("beforeend", '<span class="selectCheck">' + L("check") + "</span>"),
    );
    x("[data-mode]", (e) => {
      g.mode = +e.dataset.mode;
      N();
      z();
      b("tap");
    });
    x("[data-grade]", (e) => {
      const t = +e.dataset.grade;
      t !== g.g && (g.k = 0);
      g.g = t;
      N();
      z();
      b("tap");
    });
    x("[data-name]", (e) => Ne(+e.dataset.name));
    m("#config", () => {
      b("tap");
      ze();
    });
    m("#help", () => {
      b("tap");
      Fe();
    });
    m("#history", () => {
      b("tap");
      Q();
    });
    m("#start", () => we());
    m("#back", () => (C == null ? undefined : C()));
    m("#close", () => (E == null ? undefined : E()));
    m("#shade", (e) => {
      e.target === r("#shade") && (E == null || E());
    });
    N();
  }
  const be = ["aszx", "jknm"],
    j = () => performance.now();
  let O = 0;
  function we(e = g) {
    S();
    cancelAnimationFrame(O);
    cancelAnimationFrame($);
    r("#confetti").width = 0;
    u = {
      p: JSON.parse(JSON.stringify(e)),
      rows: [],
      points: [0, 0],
      streak: [0, 0],
      limit: [3, 5, 10, 0][e.win],
      total: 6e4,
      paused: false,
      phase: "ready",
      last: j(),
      left: 3e3,
      step: 0,
    };
    r("#lobby").hidden = true;
    r("#match").hidden = false;
    document.body.classList.add("playing");
    window.scrollTo(0, 0);
    const t = Z.slice(0, e.mode ? 1 : 2)
        .map(
          (n) =>
            '<section class="zone side' +
            n +
            '" aria-label="' +
            K(n) +
            '"><div class="playerHead">' +
            T(_(n)) +
            '<div class="nameBox"><b>' +
            A(F(e, n)) +
            '</b><small id="message' +
            n +
            '"></small></div><div class="tally" id="tally' +
            n +
            '"></div></div><div class="quest" id="quest' +
            n +
            '"></div><div class="answers" id="pad' +
            n +
            '"></div></section>',
        )
        .join(""),
      s = e.mode
        ? '<aside id="opponent">' +
          T("wolf") +
          "<div><b>电脑 · " +
          G[e.speed] +
          '</b><small id="cpuMsg">准备就绪</small></div><div class="think"><i></i></div><strong id="botScore">0</strong></aside>'
        : "";
    r("#match").innerHTML =
      '<div id="controls"><button id="pause" class="round" title="暂停" aria-label="暂停对战">' +
      L("pause") +
      '</button><span id="roundNo"></span><button id="reveal" class="round" style="padding: 0 16px" disabled>揭晓答案</button><span>' +
      W[e.win] +
      '</span><button class="round audio" aria-label="音效"></button></div>' +
      s +
      t;
    r("#match").className = te(e);
    ee();
    m("#pause", X);
    m("#reveal", () => He());
    const a = r("#match");
    function o(n) {
      const c = n.target.closest("[data-pick]");
      !c || c.disabled || Le(+c.dataset.side, +c.dataset.pick);
    }
    a.onpointerdown = (n) => {
      n.button === 0 && n.target.closest("[data-pick]") && (n.preventDefault(), o(n));
    };
    a.onclick = (n) => {
      (!window.PointerEvent || n.detail === 0) && o(n);
    };
    Ke();
    ne();
  }
  function Ke() {
    const e = u;
    w("#roundNo", "第 1 题");
    v(".zone").forEach((t, s) => {
      w("#message" + s, K(s) + " · 准备");
      w("#tally" + s, "0");
      r("#quest" + s).innerHTML = '<div class="waiting">准备抢答</div>';
      r("#pad" + s).innerHTML = '<b class="number">3</b>';
    });
    ye();
  }
  function ye() {
    const e = Math.max(0, Math.ceil(u.left / 1e3));
    u.step === e ||
      !e ||
      ((u.step = e),
      v(".number").forEach((t) => {
        var s;
        t.textContent = e;
        matchMedia("(prefers-reduced-motion:reduce)").matches ||
          (s = t.animate) == null ||
          s.call(
            t,
            [
              {
                transform: "scale(.72)",
              },
              {
                transform: "scale(1.1)",
              },
              {
                transform: "scale(1)",
              },
            ],
            {
              duration: 300,
            },
          );
      }),
      b("tick"));
  }
  function ke() {
    const e = u;
    v(".zone").forEach((t, s) => {
      r("#tally" + s).innerHTML = e.points[s] + "<small> 分</small>";
    });
    e.p.mode && w("#botScore", e.points[1]);
  }
  function se() {
    v(".quest").forEach((e) => {
      const t = e.querySelector("span");
      if (!t) return;
      e.style.fontSize = "";
      const s = e.clientWidth - 6,
        a = t.getBoundingClientRect().width;
      a > s &&
        s > 0 &&
        (e.style.fontSize = Math.floor((parseFloat(getComputedStyle(e).fontSize) * s) / a) + "px");
    });
  }
  function Me() {
    const e = u;
    e.p.mode &&
      e.picks[1] == null &&
      (r(".think i").style.transform = "scaleX(" + Math.min(1, e.elapsed / e.delay) + ")");
  }
  function de() {
    const e = u,
      t = e.p;
    e.q = je(t.g, t.k, e.rows);
    e.picks = [null, null];
    e.ms = [null, null];
    e.phase = "play";
    r("#reveal").disabled = false;
    e.elapsed = 0;
    e.grace = null;
    e.prevSec = -1;
    const s = e.q;
    w("#roundNo", "第 " + (e.rows.length + 1) + " 题");
    ke();
    v(".zone").forEach((a, o) => {
      a.classList.remove("scored", "missed");
      const n = e.streak[o];
      r("#message" + o).innerHTML = n > 1 ? L("fire") + "连对 " + n + " 题" : K(o) + " · 请抢答";
      const c = r("#quest" + o);
      c.className = "quest " + (s.text.length > 15 ? "long" : s.text.length > 11 ? "mid" : "");
      c.innerHTML = "<span>" + s.text.replace(/[?？]/, "<b>?</b>") + "</span>";
      r("#pad" + o).innerHTML = s.choices
        .map(
          (l, f) =>
            '<button data-side="' +
            o +
            '" data-pick="' +
            f +
            '"><kbd>' +
            be[o][f].toUpperCase() +
            "</kbd><strong>" +
            l +
            "</strong></button>",
        )
        .join("");
    });
    t.mode &&
      ((e.delay =
        p(
          ...[
            [6900, 9300],
            [4e3, 6e3],
            [1950, 3450],
          ][t.speed],
        ) *
        (1 + 0.07 * t.g)),
      (e.aiChoice = s.choices.indexOf(
        Math.random() < [0.72, 0.84, 0.95][t.speed] ? s.ans : D(s.choices.filter((a) => a !== s.ans)),
      )),
      w("#cpuMsg", "正在思考…"),
      r("#opponent").classList.remove("success", "oops"));
    se();
    Me();
    e.rows.length || b("go");
  }
  function Le(e, t) {
    const s = u;
    !s ||
      s.paused ||
      s.phase !== "play" ||
      (s.p.mode && e) ||
      (ae(j()), !(s.phase !== "play" || s.picks[e] != null || s.paused) && Te(e, t));
  }
  function Te(e, t) {
    const s = u;
    if (s.picks[e] != null || s.phase !== "play") return;
    const a = s.q,
      o = a.choices[t],
      n = o === a.ans;
    s.picks[e] = o;
    s.ms[e] = Math.round(s.elapsed);
    e === 1 && s.p.mode
      ? (w("#cpuMsg", n ? "电脑答对了" : "电脑选错了"),
        r("#opponent").classList.add(n ? "success" : "oops"),
        (r(".think i").style.transform = "scaleX(1)"))
      : (v("#pad" + e + " button").forEach((c, l) => {
          c.disabled = true;
          l === t &&
            (c.classList.add(n ? "yes" : "no"),
            (c.querySelector("kbd").innerHTML = L(n ? "check" : "cross")));
        }),
        w("#message" + e, n ? "答对了！" : "答错了，等待对手"));
    n ? s.grace === null && (s.grace = s.elapsed + (s.p.mode ? 0 : 80)) : (!s.p.mode || e === 0) && b("miss");
    ((s.p.mode && n) || s.picks.every((c) => c != null)) && He();
  }
  function He() {
    const e = u;
    if (e.phase !== "play") return;
    const t = e.q,
      s = e.picks.map((o) => o === t.ans),
      a = s.every(Boolean);
    for (const o of Z) s[o] ? (e.points[o]++, e.streak[o]++) : (e.streak[o] = 0);
    e.rows.push({
      q: t,
      answers: e.picks,
      ms: e.ms,
    });
    ke();
    e.phase = "feedback";
    r("#reveal").disabled = true;
    e.wait = s.some(Boolean) ? 1330 : 2090;
    e.ended = e.limit ? Math.max(...e.points) >= e.limit || e.rows.length >= 30 : e.total <= 0;
    s.some(Boolean) ? b(e.p.mode && s[1] ? "lost" : "right") : b("end");
    v(".zone").forEach((o, n) => {
      o.classList.add(s[n] ? "scored" : "missed");
      w(
        "#message" + n,
        s[n]
          ? a
            ? "同时答对！+1"
            : e.streak[n] > 1
              ? "连对 " + e.streak[n] + " 题！+1"
              : "抢答成功！+1"
          : s[1 - n]
            ? "对方得 1 分"
            : e.picks[n] == null
              ? "看看答案吧"
              : "本题未得分",
      );
      v("#pad" + n + " button").forEach((c, l) => {
        c.disabled = true;
        t.choices[l] === t.ans && (c.classList.add("yes"), (c.querySelector("kbd").innerHTML = L("check")));
      });
      r("#quest" + n + " span").innerHTML = t.text.replace(/[?？]/, "<b>" + t.ans + "</b>");
    });
    se();
    e.p.mode && e.picks[1] == null && w("#cpuMsg", s[0] ? "你更快！" : "还没想好");
  }
  function ae(e) {
    const t = u;
    if (!t || t.paused || t.phase === "done") return;
    const s = Math.max(0, e - t.last);
    if (((t.last = e), t.phase === "ready")) {
      t.left -= s;
      t.left <= 0 ? de() : ye();
      return;
    }
    if (t.phase === "feedback") {
      t.wait -= s;
      t.wait <= 0 && (t.ended ? Ze() : de());
      return;
    }
    const a = s;
    if (
      ((t.elapsed += a),
      Me(),
      t.p.mode && t.picks[1] == null && t.elapsed >= t.delay)
    ) {
      if (t.q.choices[t.aiChoice] === t.q.ans) {
        const o = t.elapsed - t.delay;
        t.elapsed = t.delay;
        t.limit || (t.total += o);
        t.left += o;
      }
      Te(1, t.aiChoice);
    }
    t.phase === "play" &&
      (t.grace !== null && t.elapsed >= t.grace) &&
      He();
  }
  function ne() {
    cancelAnimationFrame(O);
    !(!u || u.paused || u.phase === "done") &&
      (ae(j()), u && !u.paused && u.phase !== "done" && (O = requestAnimationFrame(ne)));
  }
  function X() {
    !u ||
      u.paused ||
      u.phase === "done" ||
      (ae(j()),
      u.phase !== "done" &&
        ((u.paused = true),
        cancelAnimationFrame(O),
        q(
          "对战暂停",
          '<div class="center">' +
            T("power") +
            "<h3>" +
            U[u.p.g] +
            " · " +
            I[u.p.g][u.p.k] +
            "</h3><p>" +
            W[u.p.win] +
            "　" +
            ge(u.p) +
            "</p>" +
            M("resume", "继续对战", "yellow full") +
            M("leave", "退出本场", "soft full") +
            "</div>",
          "pauseUI",
          null,
          R,
        ),
        m("#resume", R),
        m("#leave", () => {
          q(
            "退出本场？",
            '<div class="center"><p>未完成的比赛不会计入战绩。</p>' +
              M("cancel", "继续对战", "yellow full") +
              M("confirm", "返回首页", "soft full") +
              "</div>",
            "",
            null,
            R,
          );
          m("#cancel", R);
          m("#confirm", oe);
        })));
  }
  function R() {
    !u || !u.paused || (S(), (u.last = j()), (u.paused = false), ne());
  }
  function oe() {
    cancelAnimationFrame(O);
    cancelAnimationFrame($);
    r("#confetti").width = 0;
    u = null;
    S();
    document.body.classList.remove("playing");
    r("#match").hidden = true;
    r("#match").innerHTML = "";
    r("#lobby").hidden = false;
    N();
    window.scrollTo(0, 0);
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && X();
  });
  window.addEventListener("blur", () => X());
  window.addEventListener("resize", () => {
    u ? ((r("#match").className = te(u.p)), se()) : Be();
  });
  function Be() {
    r("#ruleText").innerHTML = ve(g);
  }
  document.addEventListener("keydown", (e) => {
    var s, a;
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    if (!r("#shade").hidden) {
      if (e.key === "Escape") (e.preventDefault(), (s = C || E) == null || s());
      else if (e.key === "Tab") {
        const o = v("#modal button:not(:disabled),#modal input").filter((c) => c.offsetWidth);
        let n = o.indexOf(document.activeElement);
        (n === -1 || (n === 0 && e.shiftKey) || (n === o.length - 1 && !e.shiftKey)) &&
          (e.preventDefault(), (a = o[e.shiftKey ? o.length - 1 : 0]) == null || a.focus());
      }
      return;
    }
    if (!u) return;
    if (["Escape", " "].includes(e.key)) {
      e.preventDefault();
      X();
      return;
    }
    const t = e.key.toLowerCase();
    for (const o of Z) {
      let n = be[o].indexOf(t);
      n >= 0 && (e.preventDefault(), Le(o, n));
    }
  });
  function Ie() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const e = r("#confetti"),
      t = e.getContext("2d"),
      s = (e.width = innerWidth),
      a = (e.height = innerHeight),
      o = j(),
      n = pe(82).map((l) => ({
        x: Math.random() * s,
        y: Math.random() * (-0.55 * a),
        v: 0.63 + Math.random() * 0.6,
        rot: Math.random() * 6,
        col: D(["#41e6ff", "#ffa537", "#ff5895", "#ffd94c", "#6cff92", "#946bff"]),
      }));
    function c() {
      const l = (j() - o) / 1e3;
      if ((t.clearRect(0, 0, s, a), !(l > 2.3))) {
        t.globalAlpha = Math.min(1, (2.3 - l) * 2);
        for (const f of n)
          (t.save(),
            t.translate(f.x + Math.sin(l * 3 + f.rot) * 55, f.y + a * (0.34 * l + 0.42 * l * l) * f.v),
            t.rotate(l * 4 + f.rot),
            (t.fillStyle = f.col),
            t.fillRect(-4, -3, 8, 10 * Math.cos(f.rot + l * 6)),
            t.restore());
        $ = requestAnimationFrame(c);
      }
    }
    c();
  }
  function Ze() {
    const e = u;
    e.phase = "done";
    cancelAnimationFrame(O);
    const t = {
      date: Date.now(),
      p: e.p,
      score: e.points,
      rows: e.rows,
    };
    k.logs.unshift(t);
    k.logs = k.logs.slice(0, 12);
    z();
    b(t.p.mode && t.score[1] > t.score[0] ? "end" : "win");
    ie(t, true);
    (!t.p.mode || t.score[0] >= t.score[1]) && Ie();
  }
  function Re(e, t) {
    const s = e.rows.filter((n) => n.answers[t] != null),
      a = s.filter((n) => n.answers[t] === n.q.ans);
    return {
      avg: a.length ? (a.reduce((n, c) => n + c.ms[t], 0) / a.length / 1e3).toFixed(2) + " 秒" : "—",
      wrong: s.length - a.length,
      right: a.length,
      rate: s.length ? Math.round((100 * a.length) / s.length) + "%" : "—",
    };
  }
  function Je(e) {
    const [t, s] = e.score;
    return t === s ? "平局！" : A(F(e.p, t > s ? 0 : 1)) + "获胜！";
  }
  function ie(e, t = false) {
    const s = t ? oe : Q,
      a = Z.map((o) => {
        const n = Re(e, o);
        return (
          '<div class="cell side' +
          o +
          '">' +
          T(_(o)) +
          "<h3>" +
          A(F(e.p, o)) +
          "</h3><strong>" +
          e.score[o] +
          " 分</strong><span>答对 " +
          n.right +
          " · 答错 " +
          n.wrong +
          "</span><span>正确率 " +
          n.rate +
          "</span></div>"
        );
      }).join("");
    q(
      "对战结果",
      '<div class="prize">' +
        T("cup") +
        "<h3>" +
        Je(e) +
        '</h3></div><p class="subtitle">' +
        U[e.p.g] +
        " · " +
        I[e.p.g][e.p.k] +
        " · 共 " +
        e.rows.length +
        ' 题</p><div class="results">' +
        a +
        '</div><p class="caption">正确率按已作答的题计算。</p><div class="row">' +
        M("review", L("book") + "看解析", "soft") +
        M("retry", L("again") + "再来一局") +
        "</div>" +
        M("return", t ? "返回首页" : "返回战绩", "link"),
      "summary",
      t ? null : Q,
      s,
    );
    m("#return", s);
    m("#review", () => V(e, t));
    m("#retry", () => we(e.p));
  }
  function Q() {
    const e = k.logs.length
      ? '<p class="muted">仅在当前浏览器保存最近 12 场比赛。</p>' +
        k.logs
          .map((t, s) => {
            const a = new Date(t.date),
              o = a.getMonth() + 1 + " 月 " + a.getDate() + " 日 " + a.toTimeString().slice(0, 5);
            return (
              '<button data-log="' +
              s +
              '" class="entry"><div><small>' +
              o +
              "　" +
              U[t.p.g] +
              " · " +
              I[t.p.g][t.p.k] +
              "</small><span>" +
              A(F(t.p, 0)) +
              "　<b>" +
              t.score.join(" : ") +
              "</b>　" +
              A(F(t.p, 1)) +
              "</span></div>" +
              L("arrow") +
              "</button>"
            );
          })
          .join("")
      : '<div class="center">' +
        T("cup") +
        "<h3>第一座奖杯等着你！</h3><p>完成一场对战后，可以在这里回看每道题。</p>" +
        M("return", "返回首页", "yellow full") +
        "</div>";
    q("我的战绩", e);
    x("[data-log]", (t) => ie(k.logs[+t.dataset.log]));
    m("#return", S);
  }
  function V(e, t, s = -1) {
    const a = () => ie(e, t),
      o = t ? oe : S,
      c = e.rows
        .map((l, f) => ({
          ...l,
          j: f,
        }))
        .filter((l) => s < 0 || l.answers[s] !== l.q.ans)
        .map(({ q: l, answers: f, j: i }) => {
          const d = Z.map(
            (h) =>
              '<span class="' +
              (f[h] === l.ans ? "good" : f[h] != null ? "bad" : "") +
              '">' +
              K(h) +
              " " +
              (f[h] ?? "未答") +
              "</span>",
          ).join("");
          return (
            '<div class="review"><div class="reviewHead"><b>' +
            l.text.replace(/[?？]/, l.ans) +
            '</b><button data-train="' +
            i +
            '">再练</button></div><div class="answerRow">' +
            d +
            "</div><p>" +
            l.how +
            "</p></div>"
          );
        })
        .join("");
    q(
      "逐题解析",
      '<div class="filters">' +
        ["全部", "红方未答对", "蓝方未答对"]
          .slice(0, e.p.mode ? 2 : 3)
          .map(
            (l, f) =>
              '<button data-filter="' + (f - 1) + '" aria-pressed="' + (s === f - 1) + '">' + l + "</button>",
          )
          .join("") +
        "</div>" +
        (c || '<div class="center">' + T("crown") + "<h3>全部答对了！</h3></div>") +
        M("return", "返回结果", "soft full"),
      "reviewUI",
      a,
      o,
    );
    x("[data-filter]", (l) => V(e, t, +l.dataset.filter));
    x("[data-train]", (l) => {
      let f = r("#detail").scrollTop;
      De(
        e.rows[+l.dataset.train].q,
        () => {
          V(e, t, s);
          r("#detail").scrollTop = f;
        },
        o,
      );
    });
    m("#return", a);
  }
  function De(e, t, s) {
    q(
      "再练一次",
      '<div class="center">' +
        T("power") +
        '<h3 class="training">' +
        e.text +
        '</h3><div class="trainGrid">' +
        J(e.choices)
          .map((a) => '<button class="soft" data-answer="' + a + '">' + a + "</button>")
          .join("") +
        '</div><p id="thought" role="status">选出正确答案，慢慢想。</p>' +
        M("return", "返回解析", "yellow full") +
        "</div>",
      "",
      t,
      s,
    );
    x("[data-answer]", (a) => {
      if (((a.disabled = true), +a.dataset.answer !== e.ans)) {
        a.classList.add("no");
        w("#thought", "再想想，试试其他答案。");
        b("miss");
        return;
      }
      v("[data-answer]").forEach((o) => (o.disabled = true));
      a.classList.add("yes");
      w("#thought", "答对了！" + e.how);
      b("right");
    });
    m("#return", t);
  }
  Oe();
})();
