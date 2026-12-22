(() => {
  const getById = (e) => document.getElementById(e),
    y = getById("wheel"),
    F = getById("lesson"),
    w = getById("pop"),
    ke = {
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 010 8m3-11a10 10 0 010 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0l6-6",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14m0 3v.1",
      close: "M5 5l14 14M5 19 19 5",
      down: "M5 9l7 7 7-7",
      next: "M4 12h16m-6-7 7 7-7 7",
      back: "M20 12H4m6-7-7 7 7 7",
      check: "M4 12l5 5L20 6",
      spin: "M3 4v6h6M3.4 10a9 9 0 0 1 16-3M21 20v-6h-6m5.6 0a9 9 0 0 1-16 3",
      lamp: "M9 18h6q0-2 2-4a7 7 0 1 0-10 0q2 2 2 4M10 21h4M9 9l3 3 3-3m-3 3v5",
      pause: "M8 6v12m8-12v12",
      flag: "M4 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0",
      compass: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M8 16l2-6 6-2-2 6Z",
      calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M8 3v4m8-4v4m-12 3h16M8 15h1m5 0h1",
    },
    d = (e) => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${ke[e]}"/></svg>`,
    l = (e, t, n = "", s = "") => `<button class="${n}" data-act="${e}" ${s}>${t}</button>`,
    ne = (e) =>
      `<i aria-hidden="true" class="toy" style="--x:${((e % 4) * 100) / 3}%;--y:${e < 4 ? 0 : 100}%"></i>`,
    J = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (n, s) => t(s),
      ),
    c = (e, t = 7) => ((e % t) + t) % t,
    M = 360 / 7,
    k = (e) => "星期" + "一二三四五六日"[c(e)],
    _ = () => c(new Date().getDay() - 1),
    de = (e) => "./audio/" + e + ".mp3",
    se = () => matchMedia("(prefers-reduced-motion:reduce)").matches,
    G = ["基础关", "进阶关", "跨周关"],
    xe = [
      [1, -1, 2, -2, 3, -3, 1, -1],
      [4, -4, 5, -5, 6, -6, 7, -7],
      [8, -9, 10, -12, 14, 15, -16, 20, -21, 23, 28],
    ],
    ze = (e) =>
      ({
        1: "明天",
        "-1": "昨天",
        2: "后天",
        "-2": "前天",
      })[e] || Math.abs(e) + " 天" + (e > 0 ? "后" : "前"),
    Te = (e) => (e > 0 ? "p" : "m") + Math.abs(e),
    P = (e) => Math.floor(Math.random() * e);
  function ee(e) {
    let t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      let s = P(n + 1);
      [t[n], t[s]] = [t[s], t[n]];
    }
    return t;
  }
  let u = {
      sound: true,
      rounds: 0,
      bests: [0, 0, 0],
    },
    Q = true;
  const fe = "week.whirl.v1";
  try {
    const e = JSON.parse(localStorage.getItem(fe));
    e &&
      Array.isArray(e.bests) &&
      e.bests.length === 3 &&
      e.bests.every((t) => Number.isInteger(t) && t >= 0 && t <= 7) &&
      Number.isSafeInteger(e.rounds) &&
      (u = e);
  } catch {
    Q = false;
  }
  function V() {
    try {
      localStorage.setItem(fe, JSON.stringify(u));
      Q = true;
    } catch {
      Q = false;
    }
  }
  const I = new Audio(),
    S = new Audio();
  let X = 0,
    le = 0,
    ue = 0,
    ie = 0,
    j = 0,
    A = false,
    h = null,
    H = false,
    f = "quiz",
    p = 0,
    ce = {},
    $ = {
      base: _(),
      count: 3,
    },
    r,
    o;
  function ae(e) {
    clearTimeout(le);
    getById("toast").textContent = e;
    getById("toast").classList.add("shown");
    le = setTimeout(() => getById("toast").classList.remove("shown"), 2100);
  }
  function Z() {
    getById("sound").innerHTML = d(u.sound ? "sound" : "mute");
    getById("sound").title = u.sound ? "关闭声音" : "开启声音";
    getById("sound").setAttribute("aria-label", getById("sound").title);
    getById("sound").setAttribute("aria-pressed", u.sound);
  }
  function v(e = "tap") {
    u.sound && ((S.volume = e === "tick" ? 0.48 : 0.59), (S.src = de(e)), S.play().catch(() => {}));
  }
  function g() {
    X++;
    I.onended = null;
    I.onerror = null;
    I.pause();
    let e = getById("listen");
    e &&
      ((e.innerHTML = d("sound")),
      e.classList.remove("on"),
      e.setAttribute("aria-label", f === "quiz" ? "听题目" : "听星期"));
  }
  function z(e, t = false) {
    if ((g(), !u.sound)) return;
    const n = X;
    let s = 0,
      a = t ? getById("listen") : null;
    a && ((a.innerHTML = d("pause")), a.classList.add("on"), a.setAttribute("aria-label", "停止朗读"));
    function m() {
      if (X === n) {
        if (s >= e.length) {
          g();
          return;
        }
        I.onended = m;
        I.onerror = () => {
          X === n && (g(), ae("录音未能播放，请检查音频文件。"));
        };
        I.src = de(e[s++]);
        I.play().catch((b) => {
          X === n && b.name !== "AbortError" && g();
        });
      }
    }
    m();
  }
  function pe() {
    var e;
    if ((e = getById("listen")) != null && e.classList.contains("on")) {
      g();
      return;
    }
    u.sound || ((u.sound = true), Z(), V());
    z(f === "quiz" ? ["b" + o.base, Te(o.n)] : ["d" + $.base], true);
  }
  const Ae = [
    ["#ffcb9d", "#ff986b"],
    ["#ffef9d", "#ffd04e"],
    ["#c0f4a6", "#80dea0"],
    ["#a3f2f7", "#55d3e4"],
    ["#b6d9ff", "#85afff"],
    ["#e4cbff", "#c39bfa"],
    ["#ffcce1", "#ff98bf"],
  ];
  function He() {
    getById("bulbs").innerHTML = J(28, (t) => `<i style="--a:${(t * 360) / 28}deg"></i>`).join("");
    let e = (t) => [500 + 433 * Math.sin((t * Math.PI) / 180), 500 - 433 * Math.cos((t * Math.PI) / 180)];
    getById("slices").innerHTML =
      `<defs>${Ae.map(([t, n], s) => `<radialGradient id="c${s}" gradientUnits="userSpaceOnUse" cx="500" cy="500" r="435"><stop stop-color="${t}" offset=".15"/><stop stop-color="${n}" offset="1"/></radialGradient>`).join("")}</defs>` +
      J(
        7,
        (t) =>
          `<path d="M500 500 L${e((t - 0.5) * M)} A433 433 0 0 1 ${e((t + 0.5) * M)}Z" fill="url(#c${t})"/>`,
      ).join("");
    getById("days").innerHTML = J(
      7,
      (t) =>
        `<div class="orbit" id="o${t}" style="--theta:${t * M}deg">${l("day:" + t, ne(t) + `<span>${k(t)}</span>`, "day", `id="day${t}" aria-label="${k(t)}"`)}<b class="stepDot" hidden></b></div>`,
    ).join("");
  }
  function C() {
    return f === "free" ? $.base : o.base;
  }
  function D() {
    return f === "quiz" && (r.finished || o.won || r.review || o.wrong.length > 0);
  }
  function R(e) {
    j = e;
    y.style.setProperty("--rot", e + "deg");
  }
  function he(e, t, n, s = null) {
    if (A) return;
    const a = j,
      m = -e * M - a;
    let b = s === null ? c(m + 180, 360) - 180 : -M * s;
    t && (b = c(m, 360) + 720);
    let T = se() ? 0 : t ? 1760 : Math.max(180, Math.min(740, Math.abs(b) * 2.2 + 120));
    const q = performance.now();
    A = true;
    y.classList.add("turning");
    F.setAttribute("aria-busy", "true");
    t && v("roll");
    function x() {
      R(-e * M);
      A = false;
      y.classList.remove("turning");
      F.removeAttribute("aria-busy");
      t && S.pause();
      n();
    }
    function U(O) {
      let oe = Math.max(0, Math.min((O - q) / T, 1));
      R(a + b * (1 - (1 - oe) ** 3));
      oe < 1 ? (ue = requestAnimationFrame(U)) : x();
    }
    !T || Math.abs(b) < 0.05 ? x() : (ue = requestAnimationFrame(U));
  }
  function L() {
    clearTimeout(ie);
    H = false;
    for (let e = 0; e < 7; e++) {
      const t = getById("o" + e),
        n = t.querySelector(".stepDot");
      t.classList.remove("mark", "landed");
      n.hidden = true;
      n.classList.remove("last");
    }
  }
  function be(e, t, n) {
    let s = getById("o" + c(e)),
      a = s.querySelector(".stepDot");
    s.classList.add(n ? "landed" : "mark");
    a.textContent = t;
    a.hidden = false;
    a.classList.toggle("last", n);
  }
  function me(e, t, n) {
    L();
    H = true;
    g();
    let s = Math.abs(t) % 7,
      a = Math.sign(t),
      m = 0;
    const b = () => {
      if ((be(e + m * a, m, m === s), m && v("tick"), m === s)) {
        H = false;
        n();
        return;
      }
      m++;
      se() ? b() : (ie = setTimeout(b, 420));
    };
    b();
  }
  function K(e) {
    const t = Math.abs(e),
      n = t % 7,
      s = Math.floor(t / 7);
    if (!t) return "走 0 格，星期不变。";
    if (!n) return t + " 天正好是 " + s + " 周，星期不变。";
    const a = e > 0 ? "顺时针" : "逆时针";
    return s
      ? t + " 天 = " + s + " 周 + " + n + " 天，" + a + "走 " + n + " 格。"
      : "今天算第 0 格，" + a + "走 " + n + " 格。";
  }
  function ge(e, t = false) {
    const n = c(e.base + e.n);
    let s = c(n + (P(2) ? 1 : -1)),
      a = c(e.base - e.n);
    (a === n || a === s) && (a = c(n + (s === c(n + 1) ? -1 : 1)));
    e.choices = t ? [c(n - 2), n, c(n + 1)] : ee([s, n, a]);
  }
  function W(e, t = false, n = null) {
    const s = t ? [1, -1, 2, -2, 3, -3, 1] : ee(xe[e]).slice(0, 7);
    let a = t ? [2, 0, 5, 1, 4, 6, 3] : ee([0, 1, 2, 3, 4, 5, 6]);
    return {
      at: 0,
      qs: (
        n ||
        s.map((b, T) => ({
          n: b,
          base: a[T],
        }))
      ).map(({ base: b, n: T }, q) => {
        const x = {
          n: T,
          base: b,
          won: false,
          wrong: [],
          helped: false,
        };
        ge(x, t && q === 0);
        return x;
      }),
      review: !!n,
      finished: false,
    };
  }
  function N(e, t = p, n = null) {
    A ||
      h ||
      (L(),
      g(),
      (f = e),
      (p = t),
      document.body.classList.toggle("exploring", f === "free"),
      n && (ce[p] = n),
      (r = ce[p] ??= W(p)),
      (o = r.qs[r.at]),
      R(-C() * M),
      B());
  }
  function E(e, t = false, n = null, s = "") {
    if (!A) {
      if (((e = c(e)), g(), D())) {
        R(-C() * M);
        r.finished || z(["d" + e]);
        !o.won && !r.finished && ae("先答完这一题，再转动转盘。");
        return;
      }
      L();
      he(
        e,
        t,
        () => {
          const a = C();
          f === "quiz" ? ((o.base = e), a !== e && ge(o)) : ($.base = e);
          B();
          s && getById("result") && (getById("result").textContent = s);
          f === "quiz" && t ? ve() : z(["d" + e]);
        },
        n,
      );
    }
  }
  function ve() {
    u.sound && pe();
  }
  function Ie() {
    if (f === "quiz" && r.finished) {
      te();
      return;
    }
    if (f === "quiz" && o.won) {
      $e();
      return;
    }
    if (D()) {
      Me();
      return;
    }
    E(C() + 1 + P(6), true);
  }
  function je() {
    const e = f === "quiz" && r.finished,
      t = f === "quiz" && o.won && !e,
      n = e ? "再来" : t ? (r.at + 1 === r.qs.length ? "成绩" : "下一题") : D() ? "提示" : "转一转";
    getById("hub").innerHTML = d(t ? "next" : D() && !e ? "lamp" : "spin") + n;
    getById("hub").setAttribute("aria-label", n);
    for (let s = 0; s < 7; s++) getById("day" + s).setAttribute("aria-pressed", C() === s);
  }
  function B() {
    if (
      (getById("quiz").setAttribute("aria-pressed", f === "quiz"),
      getById("free").setAttribute("aria-pressed", f === "free"),
      je(),
      f === "free")
    )
      Ne();
    else if (r.finished) Ee();
    else if ((Ce(), o.won)) {
      const e = Math.abs(o.n) % 7;
      for (let t = 0; t <= e; t++) be(o.base + Math.sign(o.n) * t, t, t === e);
    }
  }
  function we() {
    return l(
      "listen",
      d("sound"),
      "listen",
      'id="listen" aria-label="' + (f === "quiz" ? "听题目" : "听星期") + '"',
    );
  }
  function Ce() {
    const e = o,
      t = c(e.base + e.n),
      n = r.qs.length,
      s = r.at;
    let a = e.won
        ? "答对了！" + K(e.n)
        : e.wrong.length
          ? "再试一次，注意数的方向哦。"
          : r.review
            ? "把上次的难题再做一遍吧。"
            : "转盘指向哪天，哪天就是“今天”。",
      m = r.qs
        .map(
          (q, x) => `<i class="${q.won ? (q.wrong.length ? "fixed" : "good") : x === s ? "now" : ""}"></i>`,
        )
        .join(""),
      b = e.choices
        .map((q, x) => {
          let U = e.won && q === t,
            O = e.wrong.includes(q);
          return l(
            "choose:" + q,
            `<b>${"ABC"[x]}</b>${k(q)}<i>${U ? d("check") : O ? d("close") : ""}</i>`,
            "option" + (U ? " correct" : O ? " incorrect" : ""),
            e.won || O ? "disabled" : "",
          );
        })
        .join(""),
      T = e.won
        ? l("next", (s + 1 === n ? "看成绩" : "下一题") + d("next"), "primary")
        : l("hint", d("lamp") + "提示", "tip");
    F.innerHTML = `<div class="meta">${l("levels", (r.review ? "错题练习" : G[p]) + d("down"), "grade", 'aria-label="选择难度"')}<div class="progress">${m}</div><span class="number">第 <b>${s + 1}</b> / ${n} 题</span></div>
 <div class="ask"><p>今天是<b>${k(e.base)}</b>${we()}</p><h2><em>${ze(e.n)}</em>是星期几？</h2></div>
 <div class="choices">${b}</div><div class="controls"><div id="note" aria-live="polite" class="${e.won ? "ok" : e.wrong.length ? "wrong" : ""}">${a}</div>${T}</div>`;
  }
  function Me() {
    if (f !== "quiz" || o.won || H) return;
    const e = o;
    e.helped = true;
    getById("note").className = "";
    getById("note").textContent = K(e.n);
    me(e.base, e.n, () => {
      let t = c(e.base + e.n);
      z(["d" + t]);
    });
  }
  function De(e) {
    if (!(f !== "quiz" || o.won || o.wrong.includes(e))) {
      if ((L(), g(), e !== c(o.base + o.n))) {
        o.wrong.push(e);
        B();
        v("miss");
        z(["retry"]);
        return;
      }
      o.won = true;
      B();
      v("right");
      z(["yes", "d" + e]);
      qe(20);
    }
  }
  function $e() {
    if (!(f !== "quiz" || !o.won || r.finished))
      if ((L(), g(), r.at + 1 < r.qs.length)) {
        const e = r.qs[++r.at];
        he(e.base, true, () => {
          o = e;
          B();
          ve();
        });
      } else
        ((r.finished = true),
          r.review || (u.rounds++, (u.bests[p] = Math.max(u.bests[p], ye())), V()),
          B(),
          v("finish"),
          z(["done"]),
          qe(57));
  }
  function ye() {
    return r.qs.filter((e) => e.won && !e.wrong.length).length;
  }
  function Ee() {
    let e = ye(),
      t = r.qs.length,
      n = r.qs.filter((a) => a.helped).length;
    const s =
      e < t
        ? l("review", "再练错题", "light")
        : p < 2
          ? l("advance", "下一关", "light")
          : l("free", "自由探索", "light");
    F.innerHTML = `<div class="col">${ne(7)}<h2>${r.review ? "错题练习" : G[p]}完成！</h2><p>一次答对 ${e} / ${t} 题，${n} 题用了提示。</p><p>${!r.review && e >= 5 ? "拿到了" + G[p] + "奖章！" : r.review ? "再来挑战整轮吧！" : "一次答对 5 题就能获得奖章。"}</p><div class="row">${s}${l("restart", d("spin") + "再玩一轮", "primary")}</div>${l("levels", "选择关卡" + d("down"), "mini")}</div>`;
  }
  function te() {
    N("quiz", p, W(p));
    v();
  }
  function Ne() {
    let e = $.base;
    const t = ["昨天", "今天", "明天"];
    F.innerHTML = `<div class="study"><p>今天是 <b>${k(e)}</b> ${we()}</p>
 <div class="days3">${t.map((n, s) => l("day:" + c(e + s - 1), n + "<strong>" + k(e + s - 1) + "</strong>", "cardsmall" + (s === 1 ? " current" : ""))).join("")}</div>
 <div class="stepping">${l("sub", "−", "light", 'aria-label="减少一天"')}<input id="amount" type="text" inputmode="numeric" maxlength="3" value="${$.count}" aria-label="相隔天数，零到九百九十九">天${l("add", "+", "light", 'aria-label="增加一天"')}</div>
 <div class="row">${l("jump:-1", d("back") + "算几天前", "light")}${l("jump:1", "算几天后" + d("next"), "primary")}</div>
 <div class="rule" role="status" id="result">一周有 7 天，星期日过后是星期一。</div>
 ${l("today", d("calendar") + "回到今天", "mini")}</div>`;
    getById("amount").oninput = (n) => {
      L();
      getById("result").textContent = "选好天数，再算一算是星期几。";
      n.target.value = n.target.value.replace(/[^0-9]/g, "").slice(0, 3);
      n.target.value !== "" && ($.count = Number(n.target.value));
    };
    getById("amount").onblur = (n) => {
      n.target.value = $.count;
    };
    getById("amount").onkeydown = (n) => {
      n.key === "Enter" && n.target.blur();
    };
  }
  function Pe(e) {
    const t = $.base,
      n = e * $.count,
      s = c(t + n);
    let a = k(t) + "的 " + Math.abs(n) + " 天" + (e === 1 ? "后" : "前") + "是" + k(s) + "。";
    n || (a = "相隔 0 天，仍然是" + k(s) + "。");
    getById("result").textContent = K(n);
    me(t, n, () => {
      H = true;
      ie = setTimeout(
        () => {
          H = false;
          E(s, false, n % 7, a + (Math.abs(n) >= 7 ? K(n) : ""));
        },
        se() ? 0 : 430,
      );
    });
  }
  function qe(e) {
    getById("party").innerHTML = J(
      e,
      (t) =>
        `<i style="left:${P(94)}%;--dx:${P(270) - 135}px;background:${["#ff9c28", "#ff6073", "#ffdf29", "#40d3bf", "#9983fd"][t % 5]};animation-delay:${P(450)}ms"></i>`,
    ).join("");
  }
  function Y() {
    w.close && w.open ? w.close() : w.removeAttribute("open");
    document.body.classList.remove("lock", "old");
    g();
  }
  function re(e, t) {
    g();
    w.innerHTML =
      `<div class="row"><h2 id="caption">${e}</h2>${l("close", d("close"), "close", 'aria-label="关闭"')}</div>` +
      t;
    document.body.classList.add("lock");
    w.showModal ? w.showModal() : (w.setAttribute("open", ""), document.body.classList.add("old"));
  }
  function Se() {
    const e = ["昨天、明天和相隔 2～3 天", "相隔 4～7 天", "相隔 8～28 天，先去掉整周"];
    re(
      "选择闯关难度",
      `<div class="levels">${G.map((t, n) => l("level:" + n, "<b>" + t + "</b><small>" + e[n] + "</small>" + (n === p ? d("check") : ""), "", `aria-pressed="${p === n}"`)).join("")}</div>
 <p>每关 7 题。切换关卡后，可以回来接着答。</p>${l("fresh", "重新开始本关", "primary")}`,
    );
  }
  function Re() {
    re(
      "星期转盘怎么玩？",
      `<p><strong>拨转盘</strong>　红色指针指向今天。点选星期、拖动圆盘或按「转一转」都能换一个今天。</p>
 <p><strong>趣味闯关</strong>　在三个选项中找答案。第一次作答后，转盘会固定到本题结束。点提示，看从今天出发要走几格。</p>
 <p><strong>记住方向</strong>　今天算第 0 格。算几天后顺时针走，算几天前逆时针走。每走 7 格，都回到原来的星期。</p>
 <p><strong>自由探索</strong>　可以输入 0～999 天，点「算几天前」或「算几天后」看结果。「回到今天」使用设备的本地日期。</p>${l("guide", d("sound") + "听一听", "primary")}`,
    );
  }
  function Be() {
    re(
      "我的奖章册",
      `<div class="reward">${G.map((e, t) => `<div><div class="medal ${u.bests[t] >= 5 ? "" : "locked"}">${ne([0, 6, 7][t])}</div><b>${e}</b><small>最佳 ${u.bests[t]} / 7</small></div>`).join("")}</div>
 <p>已完成 ${u.rounds} 轮。每轮 7 题，至少 5 题第一次就答对，即可收集该关奖章。错题复习不计入最佳成绩。</p><p>${Q ? "奖章和最佳成绩保存在当前浏览器。" : "浏览器没有开启本地存储，成绩只保留到本次页面关闭。"}</p>${l("close", "继续游戏", "primary")}`,
    );
  }
  function Le(e) {
    const t = y.getBoundingClientRect();
    return (Math.atan2(e.clientX - (t.x + t.width / 2), t.y + t.height / 2 - e.clientY) * 180) / Math.PI;
  }
  function Ue(e) {
    if (A || h || e.target.closest("#hub") || e.button !== 0 || !e.isPrimary) return;
    e.preventDefault();
    const t = Le(e);
    y.setPointerCapture(e.pointerId);
    const n = e.target.closest(".day");
    h = {
      id: e.pointerId,
      prev: t,
      dist: 0,
      selected: n ? Number(n.dataset.act.split(":")[1]) : c(Math.round((t - j) / M)),
      orig: j,
    };
    D() || (L(), g(), y.classList.add("dragging"));
  }
  function Oe(e) {
    if (!h || h.id !== e.pointerId || D()) return;
    const t = Le(e);
    if (((h.dist += c(t - h.prev + 180, 360) - 180), (h.prev = t), Math.abs(h.dist) > 2.5)) {
      const n = Math.round(j / M);
      R(h.orig + h.dist);
      Math.round(j / M) !== n && v("tick");
    }
  }
  function Xe(e) {
    if (!h || h.id !== e.pointerId) return;
    let t = h;
    if (
      ((h = null),
      y.classList.remove("dragging"),
      y.hasPointerCapture(e.pointerId) && y.releasePointerCapture(e.pointerId),
      e.type !== "pointerup")
    ) {
      R(-C() * M);
      return;
    }
    Math.abs(t.dist) < 4 ? E(t.selected) : E(c(-Math.round(j / M)));
  }
  y.addEventListener("pointerdown", Ue);
  y.addEventListener("pointermove", Oe);
  for (let e of ["pointerup", "pointercancel", "lostpointercapture"]) y.addEventListener(e, Xe);
  function Ye(e) {
    let [t, n] = e.split(":"),
      s = Number(n);
    if (t === "sound") {
      u.sound = !u.sound;
      V();
      Z();
      u.sound ? v() : (g(), S.pause());
      ae(u.sound ? "声音已开启" : "声音已关闭");
      return;
    }
    if (!(A || h)) {
      if (t === "close") {
        Y();
        return;
      }
      if (t === "guide") {
        u.sound || ((u.sound = true), V(), Z());
        z(["guide"]);
        return;
      }
      if (t === "choose") {
        De(s);
        return;
      }
      if (t === "hint") {
        Me();
        return;
      }
      if (t === "next") {
        $e();
        return;
      }
      if (t === "spin") {
        Ie();
        return;
      }
      if (t === "day") {
        E(s);
        return;
      }
      if (t === "listen") {
        f === "quiz" && H && L();
        pe();
        return;
      }
      if (t === "jump") {
        Pe(s);
        return;
      }
      if (t === "today") {
        E(_(), false, null, "设备上的今天是" + k(_()) + "。");
        return;
      }
      if (t === "add" || t === "sub") {
        L();
        getById("result").textContent = "选好天数，再算一算是星期几。";
        $.count = Math.min(999, Math.max(0, $.count + (t === "add" ? 1 : -1)));
        getById("amount").value = $.count;
        v();
        return;
      }
      switch ((H && L(), t)) {
        case "quiz":
        case "free":
          N(t);
          v();
          break;
        case "help":
          Re();
          break;
        case "awards":
          Be();
          break;
        case "levels":
          Se();
          break;
        case "level":
          Y();
          N("quiz", s);
          v();
          break;
        case "fresh":
          Y();
          te();
          break;
        case "restart":
          te();
          break;
        case "advance":
          N("quiz", p + 1);
          v();
          break;
        case "review":
          N(
            "quiz",
            p,
            W(
              p,
              false,
              r.qs.filter((a) => a.wrong.length),
            ),
          );
          v();
          break;
      }
    }
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button[data-act]");
    !t || t.disabled || (t.classList.contains("day") && e.detail > 0) || Ye(t.dataset.act);
  });
  w.addEventListener("cancel", (e) => {
    e.preventDefault();
    Y();
  });
  w.addEventListener("click", (e) => {
    if (e.target !== w) return;
    const t = w.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && Y();
  });
  document.addEventListener("keydown", (e) => {
    h ||
      A ||
      w.hasAttribute("open") ||
      e.target.nodeName === "INPUT" ||
      ((e.key === "ArrowLeft" || e.key === "ArrowRight") &&
        !D() &&
        (e.preventDefault(), E(C() + (e.key === "ArrowRight" ? 1 : -1))));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (g(), S.pause(), L());
  });
  getById("quiz").innerHTML = d("flag") + "趣味闯关";
  getById("free").innerHTML = d("compass") + "自由探索";
  getById("help").innerHTML = d("help");
  Z();
  He();
  N("quiz", 0, W(0, true));
})();
