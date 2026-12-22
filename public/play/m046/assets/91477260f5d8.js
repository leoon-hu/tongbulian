(() => {
  const getById = (e) => document.getElementById(e),
    M = [
      [60, 40, 3, "x", [60, 120, 180], 0],
      [50, 50, 2, "t", [1, 2, 4], 0],
      [40, 60, 3, "x", [60, 120, 180], 0],
      [60, 30, 2, "d", [90, 120, 180], 0],
      [70, 50, 3, "t", [2, 4, 3], 0],
      [50, 70, 4, "y", [280, 200, 240], 0],
      [60, 40, 2, "r", [40, 60, 100], 0],
      [50, 70, 3, "b", [120, 50, 70], 0],
      [70, 30, 2.5, "t", [2.5, 3, 2], 0],
      [60, 80, 1.5, "d", [140, 210, 280], 0],
      [80, 40, 3, "x", [100, 170, 240], 0],
      [80, 60, 2.5, "b", [60, 70, 80], 0],
      [60, 40, 2, "t", [1, 2, 3], 1],
      [50, 70, 2, "x", [90, 150, 210], 1],
      [70, 50, 3, "d", [360, 390, 410], -1],
      [80, 60, 2, "t", [2.5, 2, 3], -0.5],
      [60, 50, 3, "b", [40, 60, 50], 0.5],
      [50, 80, 2.5, "x", [125, 200, 300], -1],
    ],
    ge = {
      x: "找相遇点",
      y: "求路程",
      d: "求总路程",
      r: "求速度",
      b: "求速度",
      t: "求时间",
    },
    ve = ["相遇入门", "变换条件", "错时出发"],
    $ = (e) => Math.round(e * 100) / 100,
    C = (e) => Math.round(e * 10) / 10;
  function _(e) {
    return [C(e.x), C(e.d - C(e.x))];
  }
  function L(e, t = false) {
    const a = t ? Math.round(e * 3600) : Math.round(e * 60) * 60,
      r = Math.floor(a / 3600),
      i = Math.floor((a % 3600) / 60),
      d = a % 60;
    return (r ? r + "小时" : "") + (i ? i + "分" + (t ? "" : "钟") : "") + (d ? d + "秒" : "") || "0分";
  }
  function de(e) {
    const [t, a, r, i, d, f] = e,
      p = Math.abs(f),
      m = t * (r + Math.max(f, 0)),
      D = a * (r + Math.max(-f, 0)),
      b = $(m + D),
      E = f > 0 ? "红车" : "蓝车",
      g = f > 0 ? "蓝车" : "红车",
      F = (f > 0 ? t : a) * p,
      v = {
        x: m,
        y: D,
        r: t,
        b: a,
        d: b,
        t: r,
      }[i],
      X = i === "t" ? "小时" : i === "r" || i === "b" ? "千米/时" : "千米",
      Y = {
        x: "相遇时，红车行驶了多少千米？",
        y: "相遇时，蓝车行驶了多少千米？",
        r: "红车的速度是多少？",
        b: "蓝车的速度是多少？",
        d: "两地之间相距多少千米？",
        t: f ? g + "出发后，多久能相遇？" : "出发后，多久能相遇？",
      }[i];
    let re = f ? E + "先出发，" + L(p) + "后" + g + "出发。" : "两车同时出发，相向而行。";
    "rbd".includes(i) && (re += (f ? g + "出发" : "") + L(r) + "后相遇。");
    const be = r + p;
    return {
      a: t,
      b: a,
      t: r,
      k: i,
      options: d,
      l: f,
      lead: p,
      x: m,
      y: D,
      d: b,
      fast: E,
      late: g,
      solo: F,
      answer: v,
      unit: X,
      question: Y,
      intro: re,
      total: be,
    };
  }
  function xe(e, t) {
    const a = Math.max(0, t + Math.min(e.l, 0)),
      r = Math.max(0, t - Math.max(e.l, 0)),
      i = Math.min(e.x, a * e.a),
      d = Math.min(e.y, r * e.b);
    return {
      r: i,
      b: d,
      red: a,
      blue: r,
      left: Math.max(0, e.d - i - d),
    };
  }
  function ye(e) {
    return (
      (e.lead ? "先算" + e.fast + "单独行驶了多远。" : "") +
      {
        x: "先用两车共同走的路程除以速度和，算出一起行驶的时间。再用红车速度乘红车实际行驶的时间。",
        y: "两车每小时合起来行驶多少千米？先算相遇时间，再乘蓝车的速度。",
        t: "用两车开始一起行驶时相隔的距离，除以两车的速度和。",
        d: "两车各自行驶的路程相加，就是两地间的总路程。",
        b: "用两车共同走的路程除以共同用时，得到速度和，再减去红车的速度。",
        r: "用总路程除以相遇时间，得到速度和，再减去蓝车的速度。",
      }[e.k] +
      (e.t % 1 && "rbd".includes(e.k) ? " 30分钟就是0.5小时。" : "")
    );
  }
  function ke(e, t) {
    const { a, b: r, t: i, k: d, l: f, lead: p, x: m, y: D, d: b, fast: E, solo: g } = e,
      F = [];
    function v(X, Y) {
      F.push("<li><span>" + X + "</span><b>" + Y + "</b></li>");
    }
    p && v(E + "先走", (f > 0 ? a : r) + " × " + p + " ＝ " + g + " 千米");
    d !== "d" && p && v("剩余距离", b + " − " + g + " ＝ " + (b - g) + " 千米");
    d === "r" || d === "b"
      ? (v("速度和", b - g + " ÷ " + i + " ＝ " + (a + r) + " 千米/时"),
        v(
          d === "r" ? "红车速度" : "蓝车速度",
          a + r + " − " + (d === "r" ? r : a) + " ＝ " + e.answer + " 千米/时",
        ))
      : d === "d"
        ? (v("共同走完", "(" + a + " ＋ " + r + ") × " + i + " ＝ " + (b - g) + " 千米"),
          p && v("全程", g + " ＋ " + (b - g) + " ＝ " + b + " 千米"))
        : (v("速度和", a + " ＋ " + r + " ＝ " + (a + r) + " 千米/时"),
          v(
            p ? "共同用时" : "相遇时间",
            b -
              g +
              " ÷ " +
              (a + r) +
              (Math.abs(i - $(i)) < 1e-7 ? " ＝ " + $(i) + " 小时" : " ≈ " + L(i, true)),
          ),
          !t && d === "x" && f > 0 && v("红车用时", p + " ＋ " + i + " ＝ " + (i + p) + " 小时"),
          !t &&
            "xy".includes(d) &&
            v(
              d === "x" ? "红车路程" : "蓝车路程",
              (d === "x" ? a : r) +
                " × " +
                (d === "x" ? i + Math.max(f, 0) : i + Math.max(-f, 0)) +
                " ＝ " +
                e.answer +
                " 千米",
            ));
    (d !== "d" || p === 0) && v("路程核对", _(e).join(" ＋ ") + " ＝ " + b + " 千米");
    return (
      '<ol class="math">' +
      F.join("") +
      '</ol><p class="tip">' +
      (t
        ? "时间和路程按需取近似值。速度更快的车行驶得更远，相遇点更靠近慢车的起点。"
        : (i % 1 || p % 1 ? "30 分钟等于 0.5 小时。" : "") + "两车相遇时，它们走过的路程之和正好等于全程。") +
      "</p>"
    );
  }
  const l = (e) => '<svg aria-hidden="true"><use href="#' + e + '"/></svg>',
    u = (e, t, a = "", r = "") =>
      '<button class="' + a + '" data-do="' + e + '" ' + r + ">" + t + "</button>";
  let h = 0,
    o = false,
    O = [60, 40, 300],
    n,
    T = -1,
    c = "prep",
    y = 0,
    N = 1,
    P = 0,
    Z = 0,
    x = false,
    k = [],
    A = true,
    H = false,
    ie,
    q = false,
    I;
  const U = new Audio(),
    j = new Audio(),
    ue = matchMedia("(prefers-reduced-motion: reduce)");
  try {
    const e = JSON.parse(localStorage.getItem("meetmile-v1") || "{}");
    Array.isArray(e.stars) && (k = [...new Set(e.stars.filter((t) => Number.isInteger(t) && M[t]))]);
    A = e.sound !== false;
    M[e.last] && Number.isInteger(e.last) && (h = e.last);
  } catch {}
  function V() {
    try {
      localStorage.setItem(
        "meetmile-v1",
        JSON.stringify({
          stars: k,
          sound: A,
          last: h,
        }),
      );
    } catch {}
  }
  function fe(e) {
    clearTimeout(ie);
    getById("toast").hidden = false;
    getById("toast").textContent = e;
    ie = setTimeout(() => (getById("toast").hidden = true), 2050);
  }
  function pe(e) {
    var t;
    return ((t = getById("snd-" + e)) == null ? undefined : t.textContent) || "./audio/" + e + ".mp3";
  }
  function K(e) {
    A && (j.pause(), (j.src = pe(e)), (j.volume = 0.53), j.play().catch(() => {}));
  }
  function ee() {
    getById("soundBtn").setAttribute("aria-label", A ? "关闭声音" : "开启声音");
    getById("soundBtn").innerHTML = l(A ? "sound" : "mute");
    const e = document.querySelector("[data-do=read]");
    e &&
      ((e.innerHTML = l(H ? "pause" : "sound") + (H ? "停止" : o ? "讲解" : "读题")),
      e.setAttribute("aria-pressed", H));
  }
  function w() {
    U.pause();
    H = false;
    ee();
  }
  U.onended = w;
  function oe(e) {
    if (H) {
      w();
      return;
    }
    j.pause();
    H = true;
    A = true;
    V();
    ee();
    U.src = pe("q" + e);
    U.play().catch((t) => {
      t.name !== "AbortError" && (w(), fe("请再点一次播放"));
    });
  }
  const le = (e, t) => "<small>" + e + "车</small><strong>" + t + "</strong><span>千米/时</span>" + l("next");
  function Me() {
    getById("level").innerHTML = l("levels") + (o ? "选关" : "第 " + (h + 1) + " 关") + l("chev");
    getById("stars").innerHTML = l("star") + "<b>" + k.length + "</b><small>/ " + M.length + "</small>";
    getById("mode").innerHTML = l(o ? "flag" : "lab") + (o ? "回到闯关" : "自由实验");
    getById("mode").classList.toggle("active", o);
    ee();
  }
  function me() {
    const e = c === "prep" && !o;
    getById("rSign").innerHTML = le("红", n.k === "r" && e ? "?" : n.a);
    getById("bSign").innerHTML = le("蓝", n.k === "b" && e ? "?" : n.b);
  }
  function Ae() {
    let e = "";
    if (!o && n.k === "x")
      if (c === "prep")
        e = n.options
          .map((t, a) =>
            u(
              "opt",
              "<b>" + "ABC"[a] + "</b>",
              "point",
              'data-i="' +
                a +
                '" style="left:' +
                (t / n.d) * 100 +
                '%" aria-label="位置 ' +
                "ABC"[a] +
                "，离红车起点" +
                t +
                '千米"',
            ),
          )
          .join("");
      else {
        const t = (a, r) =>
          '<div class="guess ' +
          r +
          '" style="left:' +
          (n.options[a] / n.d) * 100 +
          '%"><b>' +
          "ABC"[a] +
          "</b></div>";
        e = t(T, c !== "end" ? "" : x ? "correct" : "incorrect");
        c === "end" && !x && (e += t(n.options.indexOf(n.answer), "correct"));
      }
    c === "end" && (e += '<div class="meet" style="left:' + (n.x / n.d) * 100 + '%"></div>');
    getById("markers").innerHTML = e;
  }
  function ce(e, t, a) {
    e.style.setProperty("--turn", t / e.clientWidth / a + "rad");
  }
  function W() {
    const e = xe(n, y),
      t = getById("route").clientWidth,
      a = c === "prep",
      r = c === "end",
      i = e.r / n.d,
      d = e.b / n.d;
    getById("red").style.left = i * 100 + "%";
    getById("blue").style.left = (1 - d) * 100 + "%";
    ue.matches || (ce(getById("red"), t * i, 0.106), ce(getById("blue"), -t * d, 0.093));
    getById("redTrack").style.width = i * 100 + "%";
    getById("blueTrack").style.width = d * 100 + "%";
    let f = a ? "相距" : r ? "全程" : "还剩",
      p = a && n.k === "d" ? "?" : r ? n.d : C(e.left);
    const m = "<i></i><span>" + f + " <b>" + p + "</b> 千米</span><i></i>";
    getById("gap").dataset.value !== m &&
      ((getById("gap").dataset.value = m), (getById("gap").innerHTML = m));
    const [D, b] = r ? _(n) : [C(e.r), Math.max(0, C(n.d - C(e.left) - C(e.r)))];
    getById("rNote").textContent = a ? "红车起点" : "红车 " + D + " 千米";
    getById("bNote").textContent = a ? "蓝车起点" : "蓝车 " + b + " 千米";
    getById("midNote").textContent = a
      ? n.lead
        ? n.fast + "先出发"
        : "同时出发"
      : r
        ? "两车相遇"
        : y < n.lead
          ? n.fast + "先行"
          : "相向行驶";
    const E = getById("scrollTime");
    E &&
      ((E.value = (y / n.total) * 1e3),
      (getById("now").textContent = L(y, true)),
      (getById("rt").textContent = L(e.red, true)),
      (getById("bt").textContent = L(e.blue, true)));
  }
  function J() {
    cancelAnimationFrame(P);
    P = 0;
    Z = 0;
  }
  function te(e) {
    if (c === "run") {
      if (
        (Z &&
          (y = Math.min(
            n.total,
            y + (Math.min(0.16, (e - Z) / 1e3) * N * n.total) / Math.min(9, Math.max(4.8, n.total * 2)),
          )),
        (Z = e),
        y >= n.total - 1e-8)
      ) {
        ne();
        return;
      }
      W();
      P = requestAnimationFrame(te);
    }
  }
  function z() {
    if ((w(), J(), c === "pause" && y >= n.total)) {
      ne();
      return;
    }
    c !== "pause" && (y = 0);
    c = "run";
    Q();
    K("go");
    P = requestAnimationFrame(te);
  }
  function ae() {
    c === "run" && (J(), (c = "pause"), Q());
  }
  function ne() {
    J();
    y = n.total;
    c = "end";
    x = !o && n.options[T] === n.answer;
    const e = x && !k.includes(h);
    e && (k.push(h), V());
    Q();
    K(o ? "horn" : x ? (e && k.length === M.length ? "all" : "win") : "try");
    x && !ue.matches && we();
  }
  function we() {
    const e = ["#ffe246", "#ff6960", "#15c69a", "#399eff", "#ff9732"];
    for (let t = 0; t < 30; t++) {
      const a = document.createElement("i");
      a.className = "conf";
      a.style.background = e[t % 5];
      getById("road").append(a);
      let r = 0,
        i = Math.random() * 370 - 185,
        d = -(160 + Math.random() * 200),
        f = [];
      for (let p = 0; p <= 24; p++) {
        let m = p / 20;
        f.push({
          transform:
            "translate(" + i * m + "px," + (d * m + 490 * m * m) + "px) rotate(" + m * i * 5 + "deg)",
          opacity: m < 0.7 ? 1 : Math.max(0, (1.2 - m) * 2),
        });
      }
      a.style.left = getById("route").offsetLeft + (getById("route").offsetWidth * n.x) / n.d + "px";
      a.animate(f, {
        duration: 1200,
        delay: t * 5,
        fill: "both",
      }).onfinish = () => a.remove();
    }
  }
  function S(e, t = false) {
    J();
    w();
    j.pause();
    h = e;
    o = t;
    N = 1;
    T = -1;
    c = "prep";
    y = 0;
    x = false;
    getById("toast").hidden = true;
    n = o ? he() : de(M[e]);
    Q();
    V();
  }
  function he() {
    const [e, t, a] = O;
    return de([e, t, a / (e + t), "x", [], 0]);
  }
  addEventListener("resize", W);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (w(), ae());
  });
  function Ce() {
    return (
      '<div class="options">' +
      n.options
        .map((e, t) =>
          u(
            "opt",
            "<b>" + "ABC"[t] + "</b><strong>" + e + "</strong><small>" + n.unit + "</small>",
            "option",
            'data-i="' + t + '"',
          ),
        )
        .join("") +
      "</div>"
    );
  }
  function se(e, t = false) {
    T = e;
    document.querySelectorAll("[data-do=opt]").forEach((a) => {
      const r = +a.dataset.i === T;
      a.classList.toggle("selected", r);
      a.setAttribute("aria-pressed", r);
    });
    t || ((getById("toast").hidden = true), K("pick"));
  }
  function Le() {
    let e = '<div class="sliders">';
    ["红车速度", "蓝车速度", "两地距离"].forEach((t, a) => {
      e +=
        "<label><span>" +
        t +
        ' <b id="val' +
        a +
        '">' +
        O[a] +
        "</b> " +
        (a === 2 ? "千米" : "千米/时") +
        '</span><input type="range" min="' +
        (a === 2 ? 100 : 20) +
        '" max="' +
        (a === 2 ? 600 : 100) +
        '" step="' +
        (a === 2 ? 20 : 10) +
        '" data-param="' +
        a +
        '" value="' +
        O[a] +
        '"></label>';
    });
    return e + "</div>";
  }
  const B = (...e) => '<div class="actions">' + e.join("") + "</div>";
  function Te() {
    const e = u("read", l("sound") + (o ? "讲解" : "读题"), "light"),
      t = u("hint", l("lamp") + "提示", "light");
    return (
      '<div class="ask"><div><h2>' +
      (o ? "试试不同的车速" : n.question.replace(/，(.+)$/, "，<span>$1</span>")) +
      "</h2><p>" +
      (o ? "调整速度和距离，观察相遇点的变化。" : n.intro) +
      '</p></div><div class="support">' +
      e +
      (o ? u("restore", l("replay") + "还原", "light") : t) +
      '</div></div><div class="pick">' +
      (o ? Le() : Ce()) +
      u("begin", l("flag") + (o ? "同时出发" : "出发验证"), "main") +
      "</div>"
    );
  }
  function Ee() {
    return (
      '<div class="status"><div class="elapsed">' +
      l("clock") +
      ' 已用时 <b id="now"></b></div><div class="times"><span>红车 <b id="rt"></b></span><span>蓝车 <b id="bt"></b></span></div></div><input type="range" id="scrollTime" min="0" max="1000" step="1" value="0" aria-label="拖动观察行驶过程">' +
      B(
        u("retry", l("replay") + "重置", "light"),
        u("pace", N + " 倍速", "light"),
        u("pause", l(c === "run" ? "pause" : "play") + (c === "run" ? "暂停" : "继续"), "main"),
        u("skip", l("skip") + "看结果", "light"),
      )
    );
  }
  function Se() {
    const e = o ? "两车相遇了！" : x ? "答对了！" : "再试一次吧！";
    let t = o
        ? "相遇用时" +
          (Math.abs(n.total * 3600 - Math.round(n.total * 3600)) > 1e-6 ? "约" : " ") +
          L(n.total, true)
        : "正确答案是 " +
          "ABC"[n.options.indexOf(n.answer)] +
          "（" +
          n.answer +
          " " +
          n.unit +
          "）" +
          (x ? "" : "，你选了 " + "ABC"[T]),
      a = _(n).join(" ＋ ") + " ＝ " + n.d + " 千米";
    !o && n.k === "t" && n.lead && (a = n.late + "出发后行驶了 " + L(n.t));
    const r = x
      ? u("next", (h === M.length - 1 || k.length === M.length ? "查看成绩" : "下一关") + l("next"), "main")
      : u("retry", l("replay") + (o ? "调整参数" : "重新挑战"), "main");
    return (
      '<div class="result ' +
      (x || o ? "" : "miss") +
      '" role="status"><h2>' +
      l(o ? "flag" : x ? "star" : "lamp") +
      e +
      "</h2><b>" +
      t +
      "</b><span>" +
      a +
      "</span></div>" +
      B(u("replay", l("play") + "重看", "light"), u("explain", l("lamp") + "看解法", "light"), r)
    );
  }
  function Q() {
    document.querySelectorAll(".conf").forEach((e) => e.remove());
    getById("game").dataset.phase = c;
    getById("game").classList.toggle("lab", o);
    Me();
    me();
    Ae();
    getById("panel").innerHTML = c === "prep" ? Te() : c === "end" ? Se() : Ee();
    !o && c === "prep" && se(T, true);
    W();
  }
  function R(e, t, a = false) {
    a || ((q = c === "run"), q && ae(), (I = document.activeElement));
    w();
    getById("box").innerHTML =
      u("close", l("close"), "x", 'aria-label="关闭"') + '<h2 id="title">' + e + "</h2>" + t;
    getById("mask").hidden = false;
    getById("game").inert = true;
    getById("box").focus({
      preventScroll: true,
    });
    getById("box").scrollTop = 0;
  }
  function G(e = true) {
    getById("mask").hidden = true;
    getById("game").inert = false;
    w();
    I != null &&
      I.isConnected &&
      I.focus({
        preventScroll: true,
      });
    e && q && c === "pause" && ((c = "run"), Q(), (P = requestAnimationFrame(te)));
    q = false;
  }
  function Ne() {
    let e = "";
    for (let t = 0; t < 3; t++) {
      e += "<h3>" + ve[t] + '</h3><div class="levels">';
      for (let a = t * 6; a < (t + 1) * 6; a++)
        e += u(
          "level",
          String(a + 1) + (k.includes(a) ? l("star") : ""),
          a === h && !o ? "current" : "",
          'data-i="' +
            a +
            '" aria-label="第' +
            (a + 1) +
            "关，" +
            ge[M[a][3]] +
            (k.includes(a) ? "，已通过" : "") +
            '"',
        );
      e += "</div>";
    }
    R("选择关卡", e + '<p class="tip">答对一关得一颗星，重复过关不重复计星。</p>', !getById("mask").hidden);
  }
  function je() {
    R(l("lamp") + "解题提示", "<p>" + ye(n) + "</p>" + B(u("close", "我来试试", "main")));
  }
  function De() {
    R(
      "怎么玩？",
      '<p>红车从左边出发，蓝车从右边出发。两车在各自车道里匀速行驶，到达同一位置时就相遇了。</p><p>读题后选一个答案，再点“出发验证”。找相遇点时，也可以直接点公路上的 A、B、C 路标。</p><p>点“自由实验”可以改变车速和距离。出发后拖动时间条，就能慢慢比较两车走过的路程。</p><p class="tip">行驶过程按比例加快演示。星星和关卡进度保存在这台设备上。</p>' +
        B(u("guide", l("sound") + "听玩法", "light"), u("close", "知道了", "main")),
    );
  }
  function He() {
    const e = M.findIndex((t, a) => !k.includes(a));
    R(
      l("star") + (e < 0 ? "全部通关！" : "本次成绩"),
      "<p>你已经点亮了 " +
        k.length +
        " / " +
        M.length +
        " 颗星星。" +
        (e < 0 ? "试试自己调车速，设计一道新的相遇题吧！" : "继续点亮其余关卡的星星吧！") +
        "</p>" +
        B(
          u("map", "选关", "light"),
          e < 0
            ? u("lab", "自由实验", "main")
            : u("level", "去第 " + (e + 1) + " 关", "main", 'data-i="' + e + '"'),
        ),
    );
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-do]");
    if (!t) {
      e.target === getById("mask") && G();
      return;
    }
    const a = t.dataset.do,
      r = +t.dataset.i;
    switch (a) {
      case "sound":
        A = !A;
        j.pause();
        w();
        A && K("pick");
        V();
        break;
      case "read":
        oe(o ? 20 : h + 1);
        break;
      case "guide":
        oe(19);
        break;
      case "map":
        Ne();
        break;
      case "level":
        G(false);
        S(r);
        break;
      case "lab":
        G(false);
        S(h, true);
        break;
      case "mode":
        S(h, !o);
        break;
      case "help":
        De();
        break;
      case "hint":
        je();
        break;
      case "close":
        G();
        break;
      case "restore":
        O = [60, 40, 300];
        S(h, true);
        break;
      case "opt":
        se(r);
        break;
      case "begin":
        if (!o && T < 0) {
          fe(n.k === "x" ? "请先选择一个相遇点" : "请先选一个答案");
          K("pick");
          break;
        }
        z();
        break;
      case "pace":
        N = N === 1 ? 2 : N === 2 ? 0.5 : 1;
        t.textContent = N + " 倍速";
        break;
      case "pause":
        c === "run" ? ae() : z();
        break;
      case "skip":
        ne();
        break;
      case "replay":
        z();
        break;
      case "retry":
        S(h, o);
        break;
      case "explain":
        R("一步步算一算", ke(n, o) + B(u("close", "我明白了", "main")));
        break;
      case "next":
        h === M.length - 1 || k.length === M.length ? He() : S(h + 1);
        break;
    }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "scrollTime")
      (c === "run" &&
        (J(),
        (c = "pause"),
        (getById("game").dataset.phase = "pause"),
        (document.querySelector("[data-do=pause]").innerHTML = l("play") + "继续")),
        (y = (Number(t.value) * n.total) / 1e3),
        W());
    else if (t.hasAttribute("data-param")) {
      const a = +t.dataset.param;
      O[a] = +t.value;
      getById("val" + a).textContent = t.value;
      n = he();
      me();
      W();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (getById("mask").hidden)
      !o &&
        c === "prep" &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        /^[abc123]$/i.test(e.key) &&
        se("abc123".indexOf(e.key.toLowerCase()) % 3);
    else if ((e.key === "Escape" && (G(), e.preventDefault()), e.key === "Tab")) {
      let t = getById("box").querySelectorAll("button"),
        a = t[0],
        r = t[t.length - 1];
      e.shiftKey && [a, getById("box")].includes(document.activeElement)
        ? (r.focus(), e.preventDefault())
        : !e.shiftKey && document.activeElement === r && (a.focus(), e.preventDefault());
    }
  });
  document
    .querySelectorAll(".car span")
    .forEach((e) => (e.style.backgroundImage = 'url("' + e.parentNode.querySelector("img").src + '")'));
  S(h);
})();
