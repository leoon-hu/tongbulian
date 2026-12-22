(() => {
  function Ge(e) {
    if (!Number.isInteger(e) || e < 0 || e >= A.length) throw new RangeError("题号超出范围");
    const { theme: t, counts: s, text: i, type: l, a: r, b: u, c: M } = A[e],
      c = s.slice(),
      v = le[t],
      C = (o) => v[o] + "得了 " + c[o] + " 票",
      g = (o) => o.reduce((d, f) => d + f, 0),
      b = g(c);
    let T, N, S;
    function G(o, d, f) {
      T = o + d;
      const Y = [o, ...f, o - 1, o + 1, o - 2, o + 2, o + 3],
        X = new Set(Y.filter((U) => Number.isInteger(U) && U > 0));
      N = Array.from(X)
        .slice(0, 4)
        .map((U) => U + d);
    }
    switch (l) {
      case "max":
      case "min": {
        const o = l === "max",
          d = o ? Math.max(...c) : Math.min(...c),
          f = c.indexOf(d);
        if (f !== c.lastIndexOf(d)) throw new Error("得票并列，无法唯一作答");
        T = v[f];
        N = v.slice();
        const Y = c
          .filter((X, U) => U !== f)
          .map((X) => X + " 票")
          .join("、");
        S = C(f) + "，比其余三组的 " + Y + " 都" + (o ? "多" : "少") + "。";
        break;
      }
      case "one":
        G(c[r], "票", c);
        S = "找到" + v[r] + "对应的数字 " + c[r] + "，就知道" + C(r) + "。";
        break;
      case "plus": {
        const o = c[r],
          d = c[u];
        G(o + d, "票", [o + d - 1, o + d + 1, Math.abs(o - d)]);
        S = C(r) + "，" + C(u) + "。合起来是 " + o + " + " + d + " = " + (o + d) + "（票）。";
        break;
      }
      case "diff": {
        const o = c[r],
          d = c[u],
          f = o - d;
        G(f, "票", [f + 1, f - 1, o + d]);
        i.includes("再得")
          ? (S =
              C(r) +
              "，" +
              C(u) +
              "。" +
              o +
              " − " +
              d +
              " = " +
              f +
              "，所以" +
              v[u] +
              "再得 " +
              f +
              " 票就一样多了。")
          : (S =
              (i.includes("最多")
                ? v[r] + "最多，有 " + o + " 票。" + v[u] + "最少，有 " + d + " 票。"
                : C(r) + "，" + C(u) + "。") +
              o +
              " − " +
              d +
              " = " +
              f +
              "（票）。");
        break;
      }
      case "total":
        G(b, "人", [b - 1, b + 1, b - c[3]]);
        S = "每人只投一票，把所有票数相加就得到人数。" + c.join(" + ") + " = " + b + "（人）。";
        break;
      case "above":
      case "atleast": {
        const o = l === "above",
          d = v.map((Y, X) => X).filter((Y) => (o ? c[Y] > r : c[Y] >= r)),
          f = o ? "项" : "种";
        G(d.length, f, [1, 2, 3, 4]);
        S =
          (o ? "“超过”不包括" : "“不少于”包括") +
          "正好 " +
          r +
          " 票的情况。" +
          d.map(C).join("，") +
          "，共 " +
          d.length +
          " " +
          f +
          "。";
        break;
      }
      case "except": {
        const o = c.filter((d, f) => f !== r);
        G(g(o), "人", [b, c[r], g(o) + 1]);
        S =
          "每人只投一票，去掉" +
          v[r] +
          "的 " +
          c[r] +
          " 票，把其余三组相加。" +
          o.join(" + ") +
          " = " +
          g(o) +
          "（人）。";
        break;
      }
      case "extra": {
        const o = c[r] + M,
          d = o - c[u];
        G(d, "票", [M, o, Math.abs(c[r] - c[u])]);
        S =
          v[r] +
          "增加 " +
          M +
          " 票后有 " +
          c[r] +
          " + " +
          M +
          " = " +
          o +
          "（票），比" +
          v[u] +
          "多 " +
          o +
          " − " +
          c[u] +
          " = " +
          d +
          "（票）。";
        break;
      }
      default:
        throw new Error("无法识别题型");
    }
    for (let o = N.length - 1; o > 0; o--) {
      const d = Math.floor(Math.random() * (o + 1));
      [N[o], N[d]] = [N[d], N[o]];
    }
    return {
      theme: t,
      counts: c,
      text: i,
      choices: N,
      answer: T,
      explain: S,
    };
  }
  const getById = (e) => document.getElementById(e),
    V = (e) => Array.from(document.querySelectorAll(e)),
    m = (e) => '<svg class="icon" aria-hidden="true"><use href="#i-' + e + '"/></svg>',
    p = (e, t, s = "action") => '<button data-do="' + e + '" class="' + s + '">' + t + "</button>",
    J = (e) => '<div class="row">' + e + "</div>",
    x = (e) => '<p class="note">' + e + "</p>",
    Z = (e) => e.reduce((t, s) => t + s, 0),
    y = (e) =>
      String(e).replace(
        /[&<>"']/g,
        (t) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[t],
      ),
    be = null,
    ye = "school.stats.table.1",
    A = [
      {
        theme: 0,
        counts: [8, 6, 10, 5],
        text: "哪种水果得票最多？",
        type: "max",
      },
      {
        theme: 0,
        counts: [8, 6, 10, 5],
        text: "西瓜得了多少票？",
        type: "one",
        a: 3,
      },
      {
        theme: 0,
        counts: [8, 6, 10, 5],
        text: "苹果和香蕉一共得了多少票？",
        type: "plus",
        a: 0,
        b: 1,
      },
      {
        theme: 0,
        counts: [8, 6, 10, 5],
        text: "葡萄比香蕉多得了多少票？",
        type: "diff",
        a: 2,
        b: 1,
      },
      {
        theme: 0,
        counts: [8, 6, 10, 5],
        text: "每人只投一票，一共有多少人参加了水果调查？",
        type: "total",
      },
      {
        theme: 0,
        counts: [8, 6, 10, 5],
        text: "西瓜再得多少票，就能和苹果一样多？",
        type: "diff",
        a: 0,
        b: 3,
      },
      {
        theme: 1,
        counts: [7, 10, 5, 8],
        text: "哪项运动得票最少？",
        type: "min",
      },
      {
        theme: 1,
        counts: [7, 10, 5, 8],
        text: "足球得了多少票？",
        type: "one",
        a: 3,
      },
      {
        theme: 1,
        counts: [7, 10, 5, 8],
        text: "篮球和足球一共得了多少票？",
        type: "plus",
        a: 0,
        b: 3,
      },
      {
        theme: 1,
        counts: [7, 10, 5, 8],
        text: "羽毛球比跳绳多得了多少票？",
        type: "diff",
        a: 1,
        b: 2,
      },
      {
        theme: 1,
        counts: [7, 10, 5, 8],
        text: "得票超过七票的运动有几项？",
        type: "above",
        a: 7,
      },
      {
        theme: 1,
        counts: [7, 10, 5, 8],
        text: "每人只投一票，一共有多少人参加了运动调查？",
        type: "total",
      },
      {
        theme: 2,
        counts: [12, 8, 6, 10],
        text: "哪种动物得票最多？",
        type: "max",
      },
      {
        theme: 2,
        counts: [12, 8, 6, 10],
        text: "小狗和小兔一共得了多少票？",
        type: "plus",
        a: 1,
        b: 2,
      },
      {
        theme: 2,
        counts: [12, 8, 6, 10],
        text: "得票最多和最少的两种动物相差多少票？",
        type: "diff",
        a: 0,
        b: 2,
      },
      {
        theme: 2,
        counts: [12, 8, 6, 10],
        text: "得票不少于十票的动物有几种？",
        type: "atleast",
        a: 10,
      },
      {
        theme: 2,
        counts: [12, 8, 6, 10],
        text: "每人只投一票，一共有多少人没有选熊猫？",
        type: "except",
        a: 3,
      },
      {
        theme: 2,
        counts: [12, 8, 6, 10],
        text: "如果再有三人选小兔，小兔会比小狗多几票？",
        type: "extra",
        a: 2,
        b: 1,
        c: 3,
      },
    ],
    le = [
      ["苹果", "香蕉", "葡萄", "西瓜"],
      ["篮球", "羽毛球", "跳绳", "足球"],
      ["小猫", "小狗", "小兔", "熊猫"],
    ],
    Re = ["大家最喜欢哪种水果？", "大家最喜欢哪项运动？", "大家最喜欢哪种动物？"],
    O = [5, 8, 12, 7, 16, 19],
    Le = (e) => A[e * 6].counts.slice(),
    Me = (e, t = le[e], s = Re[e]) => ({
      title: s,
      labels: t,
      values: e === 3 ? t.map(() => 0) : Le(e),
      demo: e !== 3,
      history: [],
    }),
    Ze = () => ({
      theme: 0,
      chart: "bar",
      polls: [0, 1, 2].map((e) => Me(e)),
      muted: false,
      stars: [],
      q: 0,
      t: 0,
      wrongs: [],
    });
  let a = Ze(),
    h = "poll",
    re = true,
    j = "",
    ce,
    Ie,
    P,
    se = false;
  try {
    const e = JSON.parse(localStorage.getItem(ye));
    e &&
      e.polls[e.theme] &&
      e.polls.every(
        (t) =>
          t.values.length === t.labels.length &&
          t.values.every((s) => Number.isInteger(s) && s >= 0 && s <= 60),
      ) &&
      (a = e);
  } catch {
    re = false;
  }
  function W() {
    try {
      localStorage.setItem(ye, JSON.stringify(a));
    } catch {
      re = false;
    }
  }
  const I = () => a.polls[a.theme];
  function _(e) {
    clearTimeout(Ie);
    getById("toast").hidden = false;
    getById("toast").textContent = e;
    Ie = setTimeout(() => (getById("toast").hidden = true), 1800);
  }
  const F = new Audio(),
    $ = new Audio();
  function q(e, t = $) {
    if (a.muted) return;
    const s = "audio/" + e + ".mp3";
    t.src = be ? be[s] : s;
    t.play().catch((i) => {
      i.name !== "AbortError" && (t === F && L(), _("声音没有播放，请再点一次"));
    });
  }
  function ee() {
    getById("stars").textContent = a.stars.length;
    getById("score").setAttribute("aria-label", "学习记录，已获得 " + a.stars.length + " 颗星");
    getById("sound").innerHTML = m(a.muted ? "silent" : "speaker");
    getById("sound").setAttribute("aria-label", a.muted ? "打开声音" : "关闭声音");
  }
  function L() {
    F.pause();
    se = false;
    getById("read").classList.remove("on");
    getById("read").setAttribute("aria-label", "朗读题目");
  }
  F.onended = L;
  function Ae() {
    if (se) return L();
    a.muted && ((a.muted = false), ee(), W(), _("声音已开启"));
    se = true;
    $.pause();
    getById("read").classList.add("on");
    getById("read").setAttribute("aria-label", "停止朗读");
    q(h === "quiz" ? "q" + (a.q + 1) : h === "tally" ? "tally" : "t" + a.theme, F);
  }
  function Ee() {
    L();
    $.pause();
    a.muted = !a.muted;
    W();
    ee();
    q("tap");
    _(a.muted ? "声音已关闭" : "声音已开启");
  }
  function H(e, t, s) {
    L();
    j || (P = document.activeElement);
    j = e;
    getById("app").inert = true;
    getById("modal").hidden = false;
    getById("panel").className = "for-" + e;
    getById("heading").innerHTML = t;
    getById("inside").innerHTML = s;
    getById("panel").scrollTop = 0;
    getById("panel").focus({
      preventScroll: true,
    });
  }
  function Q() {
    j = "";
    getById("modal").hidden = true;
    getById("app").inert = false;
    P != null &&
      P.isConnected &&
      P.focus({
        preventScroll: true,
      });
  }
  function Ce(e, t, s, i) {
    ce = i;
    H("confirm", e, x(t) + J(p("close", "取消", "ghost") + p("confirm", s)));
  }
  function B(e, t = a.theme) {
    return t === 3
      ? '<i class="sticker letter" aria-hidden="true">' + String.fromCharCode(65 + e) + "</i>"
      : '<i class="sticker" aria-hidden="true" style="--x:' + (e * 100) / 3 + "%;--y:" + t * 50 + '%"></i>';
  }
  const ve = ["M5 5H31", "M18 5V31", "M18 17H29", "M8 15V31", "M3 31H33"];
  function de(e, t = false) {
    return (
      '<svg aria-hidden="true" viewBox="0 0 36 36" class="mark" fill="none" stroke="currentColor" stroke-width="2.95" stroke-linecap="round">' +
      (t ? '<path class="dotted" d="' + ve.join("") + '"/>' : "") +
      ve
        .slice(0, e)
        .map((s) => '<path d="' + s + '"/>')
        .join("") +
      "</svg>"
    );
  }
  function Se(e) {
    const t = Math.ceil(e / 5);
    return (
      '<span aria-label="' +
      e +
      ' 票" class="marks ' +
      (t > 6 ? "many" : t > 3 ? "some" : "") +
      '">' +
      (e
        ? Array.from(
            {
              length: t,
            },
            (s, i) => de(Math.min(5, e - 5 * i)),
          ).join("")
        : "<small>—</small>") +
      "</span>"
    );
  }
  function ue(e, t = true) {
    getById("topic").textContent = e;
    getById("topic").classList.toggle("long", e.length > 12);
    getById("read").hidden = !t;
    getById("themes").hidden = h !== "poll";
  }
  function je() {
    const e = I();
    ue(e.title, a.theme < 3);
    getById("records").style.setProperty("--n", e.labels.length);
    getById("records").innerHTML = e.labels
      .map((t, s) => {
        const i = y(t);
        return (
          '<div class="record color' +
          s +
          '"><button class="choice" data-add="' +
          s +
          '" aria-label="投给' +
          i +
          '一票">' +
          B(s) +
          '<b class="' +
          (t.length > 3 ? "longname" : "") +
          '">' +
          i +
          '</b></button><div class="strokes" id="strokes' +
          s +
          '"></div><div class="stepper"><button class="minus" id="minus' +
          s +
          '" data-minus="' +
          s +
          '" aria-label="' +
          i +
          '减少一票">' +
          m("minus") +
          '</button><button class="number" data-num="' +
          s +
          '" id="count' +
          s +
          '" aria-label="输入' +
          i +
          '票数"></button><button class="plus" id="plus' +
          s +
          '" data-add="' +
          s +
          '" aria-label="' +
          i +
          '增加一票">' +
          m("plus") +
          "</button></div></div>"
        );
      })
      .join("");
    getById("sample").innerHTML = a.theme === 3 ? m("pencil") + "新调查" : m("again") + "示例数据";
    fe();
  }
  function fe(e) {
    const t = I(),
      s = Z(t.values);
    if (
      ((getById("total").textContent = s),
      (getById("kind").textContent = t.demo ? "示例" : "现场"),
      getById("kind").classList.toggle("real", !t.demo),
      (getById("undo").disabled = !t.history.length),
      (getById("clear").disabled = !s),
      t.values.forEach((i, l) => {
        getById("count" + l).textContent = i;
        getById("minus" + l).disabled = !i;
        getById("plus" + l).disabled = i >= 60;
        getById("strokes" + l).innerHTML = Se(i);
      }),
      e != null)
    ) {
      const i = getById("count" + e).closest(".record");
      i.classList.remove("pop");
      i.offsetWidth;
      i.classList.add("pop");
    }
    me(e != null);
    W();
  }
  function te(e, t, s, i = "vote") {
    const l = I();
    if (e.some((r) => r > 60 || r < 0)) {
      _("每项可记录 0 到 60 票");
      return;
    }
    l.history.push([l.values.slice(), l.demo]);
    l.history.length > 200 && l.history.shift();
    l.values = e;
    l.demo = t;
    q(i);
    fe(s);
  }
  function ge(e, t) {
    const s = I(),
      i = s.values.slice();
    i[e] += t;
    te(i, s.demo, e, t > 0 ? "vote" : "undo");
  }
  function Ve() {
    const e = I();
    e.history.length && (([e.values, e.demo] = e.history.pop()), q("undo"), fe());
  }
  function Xe() {
    Ce("开始现场调查？", "将当前主题的票数清零，其他主题保持不变。清零后可点“撤销”恢复。", "确认清零", () =>
      te(
        I().values.map(() => 0),
        false,
        null,
        "undo",
      ),
    );
  }
  function Ue() {
    if (a.theme === 3) return Ye();
    const e = () => te(Le(a.theme), true);
    Z(I().values)
      ? Ce("恢复示例数据？", "本主题当前的票数将替换为示例数据。可点“撤销”恢复。", "恢复示例", e)
      : e();
  }
  function ne(e) {
    a.polls[e] && ((a.theme = e), Q(), je());
  }
  function De(e) {
    const t = I();
    K = e;
    H(
      "number",
      "修改票数",
      x("为“" + y(t.labels[e]) + "”输入 0 到 60 之间的整数。") +
        '<input id="value" inputmode="numeric" aria-label="票数" maxlength="2" value="' +
        t.values[e] +
        '"><div id="error" role="alert"></div>' +
        J(p("close", "取消", "ghost") + p("set", "确定")),
    );
    getById("value").focus();
    getById("value").select();
  }
  function ze() {
    const e = getById("value").value.trim();
    if (!/^\d{1,2}$/.test(e) || +e > 60) {
      getById("error").textContent = "票数应为 0 到 60 之间的整数。";
      return;
    }
    const t = I();
    if ((Q(), +e !== t.values[K])) {
      const s = t.values.slice();
      s[K] = +e;
      te(s, t.demo, K);
    }
  }
  let K = 0;
  function D(e) {
    L();
    j && Q();
    h = e;
    getById("app").dataset.section = h;
    V("[data-mode]")
      .filter((t) => t.tagName === "BUTTON")
      .forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.mode === h)));
    getById("survey").hidden = h !== "poll";
    getById("practice").hidden = h === "poll";
    getById("teaching").hidden = h !== "tally";
    getById("result").hidden = h === "tally";
    h === "poll" ? je() : h === "quiz" ? qe() : Je();
  }
  function Pe() {
    return h === "quiz"
      ? {
          theme: k.theme,
          labels: le[k.theme],
          values: k.counts,
        }
      : {
          theme: a.theme,
          labels: I().labels,
          values: I().values,
        };
  }
  function Qe(e) {
    const t = Math.max(...e),
      s = [1, 2, 3, 4, 5, 10].find((i) => t <= 6 * i);
    return [s, Math.max(5, Math.ceil(t / s))];
  }
  function Be({ labels: e, values: t }) {
    if (h === "quiz") return "先看项目和票数，再根据题目找出答案。";
    const s = Math.max(...t),
      i = Math.min(...t);
    if (s === 0) return "点喜欢的选项投一票，看看图表怎么变！";
    if (s === i) return "所有项目票数相同，每项都是 <b>" + s + "</b> 票。";
    const l = e.filter((u, M) => t[M] === s).map(y);
    if (l.length > 1) return l.join("、") + "并列第一，各得 <b>" + s + "</b> 票。";
    const r = e.filter((u, M) => t[M] === i).map(y);
    return (
      l[0] +
      "得票最多，" +
      (r.length === 1 ? "比" + r[0] : "比得票最少的项目") +
      "多 <b>" +
      (s - i) +
      "</b> 票。"
    );
  }
  function Ke(e, t) {
    const { theme: s, values: i, labels: l } = e,
      [r, u] = Qe(i),
      M = r * u,
      c = [h, s, ...l].join("|"),
      v = Array.from(
        {
          length: u + 1,
        },
        (g, b) => '<div class="tick" style="bottom:' + (100 * b) / u + '%"><span>' + b * r + "</span></div>",
      ).join("");
    (t && getById("bars") && getById("bars").dataset.map === c) ||
      ((getById("plot").innerHTML =
        '<div class="barData"><span class="axisName">票数</span><div class="frame"><div id="ticks"></div><div id="bars">' +
        l
          .map(
            (g, b) =>
              '<div class="slot color' +
              b +
              '"><div id="bar' +
              b +
              '" class="bar"><b></b></div><div class="xlab">' +
              B(b, s) +
              '<span class="' +
              (g.length > 3 ? "wrap" : "") +
              '">' +
              y(g) +
              "</span></div></div>",
          )
          .join("") +
        "</div></div></div>"),
      (getById("bars").dataset.map = c));
    getById("ticks").innerHTML = v;
    i.forEach((g, b) => {
      const T = getById("bar" + b);
      T.style.height = (100 * g) / M + "%";
      T.classList.toggle("zero", !g);
      T.firstElementChild.textContent = g;
      T.setAttribute("aria-label", l[b] + "，" + g + "票");
    });
  }
  function _e({ labels: e, values: t, theme: s }) {
    const i = Math.max(...t),
      l = i > 36 ? 20 : i > 20 ? 12 : 10;
    getById("plot").innerHTML =
      '<div class="pictData ' +
      (i > 36 ? "xs" : i > 20 ? "sm" : i > 10 ? "md" : "") +
      '" style="--cols:' +
      l +
      '"><div class="means">每个小图代表 1 票</div>' +
      e
        .map(
          (r, u) =>
            '<div class="pictRow color' +
            u +
            '"><b class="' +
            (r.length > 3 ? "wrap" : "") +
            '">' +
            y(r) +
            '</b><div class="tokens" style="--rows:' +
            Math.max(1, Math.ceil(t[u] / l)) +
            '" aria-hidden="true">' +
            (t[u] ? B(u, s).repeat(t[u]) : "—") +
            "</div><strong>" +
            t[u] +
            "</strong></div>",
        )
        .join("") +
      "</div>";
  }
  function Fe({ labels: e, values: t, theme: s }) {
    getById("plot").innerHTML =
      "<table><thead><tr><th>选项</th><th>正字记录</th><th>票数</th></tr></thead><tbody>" +
      e
        .map(
          (i, l) =>
            '<tr class="color' +
            l +
            '"><th><span>' +
            B(l, s) +
            y(i) +
            "</span></th><td>" +
            Se(t[l]) +
            "</td><td>" +
            t[l] +
            "</td></tr>",
        )
        .join("") +
      '</tbody><tfoot><tr><th colspan="2">合计</th><td>' +
      Z(t) +
      "</td></tr></tfoot></table>";
  }
  function me(e = false) {
    const t = Pe();
    V("[data-chart]").forEach((s) => s.setAttribute("aria-pressed", String(s.dataset.chart === a.chart)));
    a.chart === "pict" ? _e(t) : a.chart === "table" ? Fe(t) : Ke(t, e);
    getById("fact").innerHTML = Be(t);
  }
  function $e() {
    const e = I(),
      t = (r) => {
        const u = String(r);
        return '"' + (/^\s*[=+@\-]/.test(u) ? "'" : "") + u.replaceAll('"', '""') + '"';
      },
      s = [
        ["调查主题", e.title],
        ["记录类型", e.demo ? "示例" : "现场"],
        ["选项", "票数"],
        ...e.labels.map((r, u) => [r, e.values[u]]),
        ["合计", Z(e.values)],
      ],
      i = URL.createObjectURL(
        new Blob(
          [
            "\uFEFF" +
              s.map((r) => r.map(t).join(",")).join(`\r
`),
          ],
          {
            type: "text/csv;charset=utf-8",
          },
        ),
      ),
      l = document.createElement("a");
    l.download =
      "调查与统计-" + ["水果", "运动", "动物", "自定义"][a.theme] + (e.demo ? "示例" : "记录") + ".csv";
    l.href = i;
    document.body.appendChild(l);
    l.click();
    l.remove();
    setTimeout(() => URL.revokeObjectURL(i), 3e4);
  }
  let k = null,
    ie = -1,
    E = false,
    w = 0,
    ae = -1,
    z = false,
    oe = null;
  function et() {
    getById("stars").parentNode.classList.remove("gain");
    getById("stars").offsetWidth;
    getById("stars").parentNode.classList.add("gain");
  }
  function tt() {
    for (let e = 0; e < 34; e++) {
      const t = document.createElement("i");
      t.style.cssText =
        "left:" +
        (Math.random() * 94 + 3) +
        "%;--dx:" +
        (Math.random() * 156 - 78) +
        "px;animation-delay:" +
        Math.random() * 0.3 +
        "s;background:" +
        ["#ffd638", "#41c6ff", "#ff6a73", "#a583ff", "#6bdd86"][e % 5];
      getById("confetti").appendChild(t);
      setTimeout(() => t.remove(), 2450);
    }
  }
  function xe(e) {
    const t = !a.stars.includes(e);
    t && (a.stars.push(e), ee(), et());
    W();
    q("right");
    return t;
  }
  function We(e, t, s, i) {
    return (
      '<div class="title"><h2>' +
      m(e) +
      t +
      '</h2><span class="progress">第 <b>' +
      (s + 1) +
      "</b> / " +
      i +
      " 题</span></div>"
    );
  }
  function qe() {
    const e = a.q;
    L();
    R();
    ie !== e && ((k = Ge(e)), (ie = e), (E = false));
    ue(["水果喜好调查", "运动喜好调查", "动物喜好调查"][k.theme]);
    getById("practice").innerHTML =
      We("cup", "读图挑战", e, A.length) +
      '<div class="question"><b>' +
      y(k.text) +
      '</b></div><div id="answers">' +
      k.choices.map((t, s) => '<button data-answer="' + s + '">' + y(t) + "</button>").join("") +
      '</div><div class="response" id="feedback" role="status">观察统计图，选出正确答案。</div>';
    me();
    E && Oe(false);
  }
  function Oe(e) {
    E = true;
    V("#answers button").forEach((t, s) => {
      t.disabled = true;
      t.classList.toggle("correct", k.choices[s] === k.answer);
    });
    getById("feedback").className = "response success";
    getById("feedback").innerHTML =
      "<span>" +
      m("star") +
      (e ? "答对啦！+1" : "答对啦！") +
      '</span><button class="action" id="next" data-do="next">' +
      (a.q === A.length - 1 ? "看成绩" : "下一题") +
      "</button>";
    getById("fact").textContent = k.explain;
  }
  function st(e, t) {
    if (!E) {
      if ((L(), k.choices[e] !== k.answer)) {
        t.disabled = true;
        t.classList.add("incorrect");
        q("wrong");
        a.wrongs.includes(a.q) || (a.wrongs.push(a.q), W());
        getById("feedback").className = "response retry";
        getById("feedback").textContent = "再试试，注意看题目里的条件和单位。";
        return;
      }
      a.wrongs = a.wrongs.filter((s) => s !== a.q);
      Oe(xe("q" + a.q));
    }
  }
  function nt() {
    if (E) {
      if (((ie = -1), a.q === A.length - 1)) return ((a.q = 0), W(), Ne(false));
      a.q++;
      W();
      qe();
    }
  }
  function he(e, t, s = true) {
    return Array.from(
      {
        length: t,
      },
      (i, l) => '<div class="square">' + de(Math.max(0, Math.min(5, e - l * 5)), s) + "</div>",
    ).join("");
  }
  function R() {
    clearInterval(oe);
    oe = null;
  }
  function it() {
    R();
    let e = 0;
    const t = () => {
      const s = getById("strokeGuide");
      if (!s) {
        R();
        return;
      }
      e++;
      s.innerHTML = he(e, 1);
      getById("demoCount").textContent = e + " 笔 = " + e + " 票";
      V(".demoSeq div").forEach((i, l) => i.classList.toggle("focus", l === e - 1));
      e >= 5 && (R(), (getById("demo").disabled = false));
    };
    getById("demo").disabled = true;
    t();
    oe = setInterval(t, 790);
  }
  function Je() {
    L();
    R();
    const e = a.t,
      t = O[e];
    e !== ae && ((ae = e), (w = 0), (z = false));
    ue("一票一笔，学画正字");
    getById("practice").innerHTML =
      We("pencil", "正字练习", e, O.length) +
      '<div id="mission">请用正字记下 <b>' +
      t +
      '</b> 票</div><div id="ink" aria-live="polite"></div><div class="inkControls">' +
      p("backInk", m("undo") + "退一笔", "ghost") +
      p("addInk", m("pencil") + "画一笔") +
      '</div><div class="response" id="feedback" role="status"></div>';
    getById("teaching").innerHTML =
      '<div class="title"><h2>' +
      m("book") +
      '正字怎么写？</h2><button id="demo" data-do="demo" class="ghost">' +
      m("again") +
      '笔顺演示</button></div><div class="example"><div id="strokeGuide">' +
      he(5, 1) +
      '</div><b id="demoCount">5 笔 = 5 票</b></div><div class="demoSeq">' +
      [1, 2, 3, 4, 5].map((s) => "<div>" + de(s) + "<span>" + s + " 票</span></div>").join("") +
      '</div><div class="tip">' +
      m("bulb") +
      "每收到一票就画一笔，五笔写成一个“正”字。</div>";
    He();
    z && Te(false);
  }
  function He() {
    const e = O[a.t];
    getById("ink").innerHTML =
      '<div class="squares">' +
      he(w, Math.ceil(e / 5)) +
      '</div><div class="desc">已记录 <b>' +
      w +
      "</b> 票</div>";
    getById("ink").setAttribute("aria-label", "已记录 " + w + " 票");
    getById("practice").querySelector("[data-do=backInk]").disabled = w === 0;
    getById("practice").querySelector("[data-do=addInk]").disabled = w >= Math.ceil(e / 5) * 5;
    getById("feedback").className = "response";
    getById("feedback").innerHTML = p("checkInk", m("check") + "检查记录", "checkInk");
  }
  function we(e) {
    if (z) return;
    const t = O[a.t];
    w + e < 0 || w + e > Math.ceil(t / 5) * 5 || ((w += e), q(e === 1 ? "vote" : "undo"), He());
  }
  function Te(e) {
    z = true;
    V(".inkControls button").forEach((i) => (i.disabled = true));
    const t = O[a.t],
      s = t % 5;
    getById("feedback").className = "response success";
    getById("feedback").innerHTML =
      "<span>" +
      m("star") +
      (e ? "+1　" : "") +
      Math.floor(t / 5) +
      " × 5" +
      (s ? " + " + s : "") +
      " = " +
      t +
      '</span><button class="action" id="next" data-do="nextInk">' +
      (a.t === O.length - 1 ? "看成绩" : "下一题") +
      "</button>";
  }
  function at() {
    if (z) return;
    const e = O[a.t];
    if ((L(), w === e)) {
      Te(xe("t" + a.t));
      return;
    }
    q("wrong");
    getById("feedback").className = "response retry";
    getById("feedback").textContent =
      w < e ? "还差 " + (e - w) + " 笔，继续画吧！" : "多记了 " + (w - e) + " 笔，试试退一笔。";
  }
  function ot() {
    if (z) {
      if (((ae = -1), a.t === O.length - 1)) return ((a.t = 0), W(), Ne(true));
      a.t++;
      W();
      Je();
    }
  }
  function Ne(e) {
    L();
    R();
    q("finish");
    tt();
    const t = e ? O.length : A.length;
    H(
      "finish",
      m("cup") + "完成挑战！",
      '<div class="medal">' +
        m("star") +
        t +
        " / " +
        t +
        "</div>" +
        x(
          e
            ? "你已经完成 6 道正字练习，可以开始读图啦！"
            : "你已经完成全部 18 道读图题。换个主题，自己做一次调查吧！",
        ) +
        J(p("home", "返回调查", "ghost") + p(e ? "toQuiz" : "repeat", e ? "读图挑战" : "再练一次")),
    );
  }
  function lt() {
    H(
      "themes",
      "选择调查主题",
      '<div class="picklist">' +
        a.polls
          .map(
            (e, t) =>
              '<button data-theme="' +
              t +
              '" class="pick color' +
              t +
              (a.theme === t ? " selected" : "") +
              '">' +
              B(t === 3 ? 0 : t, t) +
              "<span><b>" +
              y(e.title) +
              "</b><small>" +
              (e.demo ? "示例数据" : "现场记录") +
              "　共 " +
              Z(e.values) +
              " 票</small></span>" +
              (a.theme === t ? m("check") : "") +
              "</button>",
          )
          .join("") +
        "</div>" +
        J(p("create", m("plus") + "自定义调查")) +
        x("不同主题的记录分开保存。"),
    );
  }
  function Ye() {
    const e = a.polls[3];
    H(
      "custom",
      "自定义调查",
      '<label class="field">调查问题<input id="customTitle" maxlength="20" placeholder="例如，大家最喜欢哪个季节？" value="' +
        y((e == null ? undefined : e.title) || "") +
        '"></label><div class="field">填写 2～4 个不同的选项</div><div class="fields">' +
        Array.from(
          {
            length: 4,
          },
          (t, s) =>
            '<input id="field' +
            s +
            '" aria-label="选项' +
            (s + 1) +
            '" maxlength="6" placeholder="选项 ' +
            (s + 1) +
            (s > 1 ? "（可选）" : "") +
            '" value="' +
            y((e == null ? undefined : e.labels[s]) || "") +
            '">',
        ).join("") +
        '</div><div id="error" role="alert"></div>' +
        x("每个选项最多 6 个字。只记录票数，请勿填写同学姓名。") +
        J(p("themes", "返回", "ghost") + p("begin", "开始调查")),
    );
  }
  function rt() {
    const e = getById("customTitle").value.trim(),
      t = V(".fields input")
        .map((i) => i.value.trim())
        .filter(Boolean);
    if (!e || t.length < 2 || new Set(t).size !== t.length) {
      getById("error").textContent = "请填写问题和至少两个不同的选项。";
      return;
    }
    const s = () => {
      a.polls[3] = Me(3, t, e);
      ne(3);
    };
    if (a.polls[3]) {
      const i = a.polls[3];
      if (e === i.title && JSON.stringify(t) === JSON.stringify(i.labels)) return ne(3);
      if (Z(i.values) > 0) {
        ce = s;
        H(
          "replace",
          "替换自定义调查？",
          x("原调查还保留着 " + Z(i.values) + " 票。新建后会清除这些记录，三个预设主题不受影响。") +
            J(p("themes", "返回", "ghost") + p("confirm", "替换调查")),
        );
        return;
      }
    }
    s();
  }
  function ct() {
    const e = a.stars.length,
      t = a.stars.filter((s) => s.startsWith("q")).length;
    H(
      "score",
      m("star") + "学习记录",
      '<div class="medal">' +
        e +
        ' <small>/ 24 颗星</small></div><div class="progressList"><span>正字练习 <b>' +
        (e - t) +
        " / 6</b></span><span>读图挑战 <b>" +
        t +
        " / 18</b></span></div>" +
        x("每题第一次完成，得到 1 颗星，重复练习不重复计星。") +
        x(
          re ? "票数和学习进度保存在这台设备的当前浏览器里。" : "当前浏览器无法保存记录，关闭后进度会丢失。",
        ) +
        J(p("close", "知道了")),
    );
  }
  function dt() {
    H(
      "help",
      "怎么玩？",
      '<div class="guide">' +
        [
          [
            "vote",
            "投票调查",
            "先清零，再让大家在同一台设备上轮流投票。点图片或加号加一票，点减号减一票，点票数可以直接填写。",
          ],
          ["chart", "读一读图表", "每一笔代表一票。试试切换条形图、象形图和统计表，看看哪个选项得票最多。"],
          ["pencil", "练习写正字", "每收到一票就点一次画笔。五笔写成一个“正”字，记满五票后再写下一个。"],
          ["cup", "读图挑战", "读图选答案。每人只投一票时，总票数就等于参加调查的人数。练习使用固定数据。"],
          ["download", "保存记录", "点“换主题”可新建自定义调查。点“导出”保存当前主题的 CSV 表格。"],
        ]
          .map(([e, t, s]) => "<div>" + m(e) + "<div><b>" + t + "</b><p>" + s + "</p></div></div>")
          .join("") +
        "</div>" +
        J(p("close", "开始吧")),
    );
  }
  function ut() {
    H(
      "details",
      I().demo ? "示例记录" : "现场记录",
      x(
        I().demo
          ? "这里是一组用来练习的示例数据。开始实际调查时先清零，再按同学的选择计票。"
          : "同一台设备上轮流投票，也可由一个同学统一计票。每项最多可以记录 60 票。",
      ) +
        x("每次点击图片都加一票。点票数直接输入，点“撤销”退回上一步。") +
        J(p("close", "我知道了")),
    );
  }
  function pe() {
    if (j === "finish") return D("poll");
    Q();
  }
  const ke = {
    score: ct,
    help: dt,
    themes: lt,
    read: Ae,
    sound: Ee,
    undo: Ve,
    clear: Xe,
    sample: Ue,
    export: $e,
    details: ut,
    create: Ye,
    begin: rt,
    set: ze,
    next: nt,
    close: pe,
    home: () => D("poll"),
    repeat: () => D("quiz"),
    toQuiz: () => D("quiz"),
    confirm: () => {
      const e = ce;
      Q();
      e();
    },
    addInk: () => we(1),
    backInk: () => we(-1),
    checkInk: at,
    nextInk: ot,
    demo: it,
  };
  document.addEventListener("click", (e) => {
    if (e.target === getById("modal")) return pe();
    const t = e.target.closest("button");
    if (!t || t.disabled || (j && !t.closest("#modal"))) return;
    const s = t.dataset,
      i = s.do;
    if (s.add != null) return ge(+s.add, 1);
    if (s.minus != null) return ge(+s.minus, -1);
    if (s.answer != null) return st(+s.answer, t);
    if (
      (["read", "sound", "close", "addInk", "backInk", "checkInk", "undo", "set", "confirm"].includes(i) ||
        q("tap"),
      s.mode)
    ) {
      h !== s.mode && (R(), D(s.mode));
      return;
    }
    if (s.chart) {
      a.chart = s.chart;
      me();
      h === "quiz" && E && (getById("fact").textContent = k.explain);
      W();
      return;
    }
    if (s.theme != null) return ne(+s.theme);
    if (s.num != null) return De(+s.num);
    i && ke[i] && ke[i]();
  });
  document.addEventListener("keydown", (e) => {
    var t, s;
    if (!(e.ctrlKey || e.altKey || e.metaKey)) {
      if (j && e.key === "Escape") return pe();
      if (j && e.key === "Enter" && e.target.tagName === "INPUT") {
        e.preventDefault();
        (t = getById("inside").querySelector(".action")) == null || t.click();
        return;
      }
      if (j && e.key === "Tab") {
        const i = getById("panel").querySelectorAll("button:not(:disabled),input"),
          l = i[0],
          r = i[i.length - 1];
        e.shiftKey && [l, getById("panel")].includes(document.activeElement)
          ? (e.preventDefault(), r.focus())
          : !e.shiftKey && r === document.activeElement && (e.preventDefault(), l.focus());
      }
      !j &&
        !e.repeat &&
        h === "quiz" &&
        !E &&
        /^[1-4]$/.test(e.key) &&
        ((s = V("#answers button")[+e.key - 1]) == null || s.click());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (L(), $.pause());
  });
  ee();
  D("poll");
})();
