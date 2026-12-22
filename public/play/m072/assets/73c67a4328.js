(() => {
  const ke = {},
    G = ["一", "二", "三", "四", "五", "六"],
    U = [
      ["10 以内加减", "20 以内加减", "连加连减"],
      ["100 以内加减", "表内乘法", "表内除法"],
      ["三位数加减", "两位数乘一位数", "有余数的除法"],
      ["两位数乘法", "除数是两位数", "四则混合运算"],
      ["小数加减", "小数乘法", "分数加减"],
      ["分数乘除", "百分数", "求未知数"],
    ];
  function d(e, t) {
    return e + Math.floor(Math.random() * (t - e + 1));
  }
  const ae = (e) => e[d(0, e.length - 1)],
    O = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, n) => n,
      );
  function F(e) {
    const t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      let a = d(0, n);
      [t[a], t[n]] = [t[n], t[a]];
    }
    return t;
  }
  const ce = (e, t) => (t ? ce(t, e % t) : e),
    w = (e, t) => {
      const n = ce(e, t);
      return n === t ? String(e / t) : e / n + "/" + t / n;
    };
  function xe(e, t) {
    const n = (e - 1) * 3 + (t || d(1, 3)) - 1,
      a = d(0, 1);
    function l(i, o, s, u) {
      const g = String(o),
        v = [...new Set(u.map(String))].filter((b) => b !== g),
        m = F([g, ...F(v).slice(0, 2)]);
      return {
        grade: e,
        kind: n,
        text: i,
        result: g,
        tip: s,
        opts: m,
      };
    }
    function f(i, o, s = "", u = 1, g = []) {
      const v = [...g, ...[1, -1, 2, -2, 10, -10].map((m) => o + m * u)].filter((m) => m >= 0);
      return l(i + " = ?", o, s || i + " = " + o, v);
    }
    if ([0, 1, 3, 6].includes(n)) {
      const i = n === 0 ? 10 : n === 1 ? 20 : n === 3 ? 100 : 999,
        o = d(n === 6 ? 201 : n === 3 ? 22 : n === 1 ? 11 : 2, i),
        s = d(n === 6 ? 100 : 1, o - (n === 6 ? 100 : 1)),
        u = o - s,
        g = a ? s + " + " + u : o + " − " + s,
        v = a ? o : u,
        m = a ? "用减法验算，" + v + " − " + s + " = " + u : "用加法验算，" + s + " + " + v + " = " + o;
      return l(
        g + " = ?",
        v,
        m,
        [1, -1, 2, -2, 10, -10, n === 6 ? 100 : 1, n === 6 ? -100 : -1]
          .map((b) => b + v)
          .filter((b) => b >= 0 && b <= i),
      );
    }
    if (n === 2) {
      const i = d(1, 18),
        o = a ? d(1, 19 - i) : d(1, i),
        s = a ? d(1, 20 - i - o) : d(1, Math.max(1, i - o));
      if (a)
        return f(
          i + " + " + o + " + " + s,
          i + o + s,
          "先算 " + i + " + " + o + " = " + (i + o) + "，再加 " + s,
        );
      const u = d(o + s, 20);
      return f(
        u + " − " + o + " − " + s,
        u - o - s,
        "先算 " + u + " − " + o + " = " + (u - o) + "，再减 " + s,
      );
    }
    if (n === 4 || n === 5) {
      const i = d(2, 9),
        o = d(1, 9),
        s = i * o;
      return n === 4
        ? f(i + " × " + o, s, "可以想成 " + o + " 个 " + i + " 相加。", 1, [s + i, s - i, s + o])
        : l(
            s + " ÷ " + i + " = ?",
            o,
            i + " × " + o + " = " + s,
            O(9).map((u) => u + 1),
          );
    }
    if (n === 7 || n === 9) {
      const i = d(11, n === 9 ? 39 : 99),
        o = n === 9 ? d(11, 29) : d(2, 9),
        s = Math.floor(i / 10) * 10,
        u = i % 10;
      return f(
        i + " × " + o,
        i * o,
        s + " × " + o + " + " + u + " × " + o + " = " + i * o,
        n === 9 ? 10 : 1,
        [i * o + i, i * o - o, i * o + o],
      );
    }
    if (n === 8) {
      const i = d(3, 9),
        o = d(2, 9),
        s = d(1, i - 1),
        u = o * i + s;
      return l(u + " ÷ " + i + " 的余数是？", s, u + " = " + i + " × " + o + " + " + s, O(i));
    }
    if (n === 10) {
      const i = d(11, 40),
        o = d(2, 19);
      return f(o * i + " ÷ " + i, o, o + " × " + i + " = " + o * i);
    }
    if (n === 11) {
      const i = d(2, 12),
        o = d(2, 9),
        s = d(2, 9);
      return a
        ? f(i + " + " + o + " × " + s, i + o * s, "先乘后加，" + i + " + " + o * s + " = " + (i + o * s), 1, [
            (i + o) * s,
          ])
        : f(
            "(" + i + " + " + o + ") × " + s,
            (i + o) * s,
            "先算括号，" + (i + o) + " × " + s + " = " + (i + o) * s,
            1,
            [i + o * s],
          );
    }
    if (n === 12 || n === 13) {
      const i = d(12, 98),
        o = d(1, n === 12 ? i - 1 : 25),
        s = n === 13,
        u = s ? 100 : 10,
        g = s ? i * o : a ? i + o : i - o,
        v = s ? "×" : a ? "+" : "−";
      return l(
        i / 10 + " " + v + " " + o / 10 + " = ?",
        g / u,
        s
          ? "先算 " + i + " × " + o + " = " + g + "，再除以 100。"
          : "把小数点对齐，" + i + " " + v + " " + o + " = " + g + "，再除以 10。",
        [1, -1, 10, -10, 20, -20]
          .map((m) => g + m)
          .filter((m) => m > 0)
          .map((m) => m / u),
      );
    }
    if (n === 14 || n === 15) {
      const i = d(2, 8),
        o = d(2, 9);
      let s = d(1, i - 1),
        u = d(1, o - 1),
        g = w(s, i),
        v = w(u, o),
        m = s * o,
        b = u * i;
      const ne = n === 15,
        oe = ne ? (a ? "×" : "÷") : a ? "+" : "−";
      let E, L, B;
      ne
        ? ((E = a ? s * u : s * o),
          (L = a ? i * o : i * u),
          (B = a ? "分子相乘，分母相乘，再约分。" : g + " × " + w(o, u) + " = " + w(E, L)))
        : (!a && m < b && (([m, b] = [b, m]), ([g, v] = [v, g])),
          (L = i * o),
          (E = a ? m + b : m - b),
          (B = "通分后，(" + m + " " + oe + " " + b + ") ÷ " + L + " = " + w(E, L)));
      return l(
        g + " " + oe + " " + v + " = ?",
        w(E, L),
        B,
        [1, -1, 2, -2, 3, 4, 6]
          .map((K) => E + K)
          .filter((K) => K >= 0)
          .map((K) => w(K, L)),
      );
    }
    if (n === 16) {
      const i = ae([10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 90]),
        o = d(1, 15) * 20,
        s = (i * o) / 100;
      return l(
        o + " 的 " + i + "% 是？",
        s,
        o + " × " + i / 100 + " = " + s,
        [s + 5, s - 5, o - s, s + 10, s - 10, s + o / 10, s + 1].filter((u) => u > 0),
      );
    }
    const x = d(2, 9),
      y = d(2, 15),
      S = d(1, 18),
      V = x * y + S;
    return l(x + "x + " + S + " = " + V + "，x = ?", y, "x = (" + V + " − " + S + ") ÷ " + x + " = " + y, [
      y + 1,
      y - 1,
      y + 2,
      y + 3,
      y * 2,
    ]);
  }
  function Le(e, t, n) {
    let a;
    for (let l = 0; l < 100 && ((a = xe(e, t)), !!n.includes(a.text)); l++);
    n.push(a.text);
    n.length > 32 && n.shift();
    return a;
  }
  const select = (e) => document.querySelector(e),
    j = (e) => Array.from(document.querySelectorAll(e)),
    we = {
      users:
        '<circle cx="8.5" cy="7" r="4" fill="currentColor" stroke="none"/><circle cx="17" cy="8" r="3.3" fill="currentColor" stroke="none" opacity=".8"/><path d="M1 19Q1 12 8 12Q16 12 16 19V21H1M15 13Q23 11 23 19V21H18Q18 16 15 13" fill="currentColor" stroke="none"/>',
      bot: '<path d="M12 3V7M2 13V16M22 13V16"/><circle cx="12" cy="3" r="1"/><rect x="4.5" y="7" width="15" height="14" rx="4"/><path d="M9 12V13M15 12V13M10 17H14"/>',
      clock: '<circle cx="12" cy="13.5" r="8.3"/><path d="M9 2H15M12 2V5M18 8L20 6M12 9V14L15 16"/>',
      sound:
        '<path d="M3 9H6L12 4V20L6 15H3Z" fill="currentColor"/><path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>',
      mute: '<path d="M3 9H6L12 4V20L6 15H3Z" fill="currentColor"/><path d="M16 9L22 15M16 15L22 9"/>',
      x: '<path d="M5 5L19 19M19 5L5 19"/>',
      help: '<circle cx="12" cy="12" r="10" fill="#2d94ff" stroke="none"/><path stroke="#fff" d="M9 9a3 3 0 1 1 4.7 2.4Q12 12.5 12 13.7M12 17v.1"/>',
      flag: '<path d="M4 3V22" stroke="#805128"/><path d="M5 4C12 0 15 8 22 4L20 9L22 14C14 18 13 10 5 14Z" fill="#ff654a" stroke="#fd5f3f"/>',
      speed: '<path d="M4 18a9 9 0 1 1 16 0H4M12 14 17 9M6 11l1 1M12 6v1"/>',
      cap: '<path fill="currentColor" d="M1.5 9 12 4l10.5 5L12 14Z"/><path stroke-width="1.6" fill="currentColor" d="M5 13v4q7 6 14 0v-4l-7 4Z"/><path stroke-width="1.5" d="M22 10v6"/>',
      math: '<rect x="4" y="2" width="16" height="20" rx="3" fill="currentColor" stroke="none"/><path stroke="#fff" d="M8 7h8M9 12h.1M15 12h.1M9 17h.1M15 17h.1"/>',
      down: '<path d="M6 9l6 6 6-6"/>',
      arrows: '<path d="M3 5l6 7-6 7M13 5l6 7-6 7" stroke-width="4.6"/>',
      pause: '<path d="M8 5v14M16 5v14" stroke-width="4.5"/>',
      play: '<path fill="currentColor" d="M6 4v16l14-8Z"/>',
      skip: '<path d="M5 5v14l10-7ZM19 5v14"/>',
      tick: '<path stroke-width="3.2" d="M4 12l5 5 11-11"/>',
      bolt: '<path fill="currentColor" d="M14 2 4 14h7l-1 8 10-13h-7Z"/>',
      star: '<path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="currentColor"/>',
      again: '<path d="M3 4v6h6M4 9a8 8 0 1 1 1 8"/>',
      home: '<path d="M2 11l10-9 10 9M5 10v11h5v-7h4v7h5V10"/>',
      note: '<path d="M6 4h13v17H6ZM3 8h4M3 13h4M3 18h4M10 9h6M10 14h5"/>',
    },
    p = (e) =>
      e === "cup"
        ? '<svg class="ico cup" viewBox="0 0 64 64" aria-hidden="true"><use href="#cup"/></svg>'
        : '<svg class="ico ' +
          e +
          '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' +
          we[e] +
          "</svg>";
  j("i[data-svg]").forEach((e) => (e.outerHTML = p(e.dataset.svg)));
  function T(e) {
    return String(e).replace(/(\d+)\/(\d+)/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
  }
  const le = "kids_mathrally_2026",
    c = {
      m: 0,
      g: 2,
      t: 0,
      points: 5,
      laps: 1,
      speed: 1,
      sound: true,
      games: [],
      errors: [],
    };
  try {
    const e = JSON.parse(localStorage.getItem(le));
    e != null && e.games && e.errors && e.g >= 1 && e.g <= 6 && Object.assign(c, e);
  } catch {}
  const Te = ["双人对战", "人机对战", "单人练习"],
    J = ["闪电虎", "星星兔"],
    Ce = (e) => p(e ? "star" : "bolt");
  function de(e) {
    const t = select(e ? ".bunny img" : ".tiger img");
    return '<img draggable="false" alt="" src="' + (t.currentSrc || t.src) + '">';
  }
  const C = (e, t, n = "", a = "plain") =>
      '<button class="' + a + '" id="' + e + '">' + (n ? p(n) : "") + t + "</button>",
    h = (e, t) => {
      let n = select(e);
      n && (n.onclick = t);
    };
  let ue = {},
    re,
    Z,
    R,
    z = "menu",
    M = null;
  function fe(e) {
    clearTimeout(re);
    select("#note").textContent = e;
    select("#note").classList.toggle("on", !!e);
    re = setTimeout(() => select("#note").classList.remove("on"), 1700);
  }
  function q() {
    try {
      localStorage.setItem(le, JSON.stringify(c));
    } catch {}
    select("#redDot").hidden = !c.errors.length;
  }
  function k(e) {
    if (!c.sound) return;
    let t = (ue[e] ??= new Audio(ke[e] || "./audio/" + e + ".mp3"));
    t.volume = 0.6;
    t.currentTime = 0;
    t.play().catch(() => {});
  }
  function pe() {
    j(".audio").forEach((e) => {
      e.innerHTML = p(c.sound ? "sound" : "mute");
      e.setAttribute("aria-pressed", c.sound);
      e.title = c.sound ? "关闭音效" : "打开音效";
    });
  }
  j(".audio").forEach(
    (e) =>
      (e.onclick = () => {
        c.sound = !c.sound;
        c.sound || Object.values(ue).forEach((t) => t.pause());
        pe();
        k("click");
        q();
        fe(c.sound ? "音效已开启" : "音效已关闭");
      }),
  );
  function P(e) {
    z = e;
    for (let t of ["menu", "race", "result"]) select("#" + t).hidden = t !== e;
    document.body.dataset.page = e;
    fe("");
    window.scrollTo(0, 0);
  }
  function Y(e, t, n) {
    select("#curtain").hidden && (Z = document.activeElement);
    R = n;
    select("#subject").textContent = e;
    select("#body").innerHTML = t;
    select("#curtain").hidden = false;
    document.body.classList.add("open");
    select("#body").scrollTop = 0;
    select("#close").focus({
      preventScroll: true,
    });
  }
  function A(e = true) {
    if (select("#curtain").hidden) return;
    select("#curtain").hidden = true;
    document.body.classList.remove("open");
    select("#body").innerHTML = "";
    Z != null &&
      Z.isConnected &&
      Z.focus({
        preventScroll: true,
      });
    const t = R;
    R = null;
    e && (t == null || t());
  }
  h("#close", () => A());
  h("#curtain", (e) => {
    e.target === select("#curtain") && A();
  });
  function me() {
    select("#grade").innerHTML = G.map(
      (e, t) =>
        '<button data-grade="' + (t + 1) + '" aria-pressed="' + (c.g === t + 1) + '">' + e + "年级</button>",
    ).join("");
    select("#topic").innerHTML = ["综合练习", ...U[c.g - 1]]
      .map((e, t) => '<option value="' + t + '">' + e + "</option>")
      .join("");
    select("#topic").value = c.t;
    q();
  }
  function he() {
    const e = c.m === 2;
    j("[data-m]").forEach((t) => t.setAttribute("aria-pressed", c.m === +t.dataset.m));
    select("#faceoff").classList.toggle("solo", e);
    select("#versus b").innerHTML = e ? p("flag") : "VS";
    select("#speedPick").hidden = c.m !== 1;
    select("#speed").value = c.speed;
    select("#goalText").innerHTML = p("flag") + (e ? "练习目标" : "获胜目标");
    select("#goal").innerHTML = (e ? [1, 2, 3] : [3, 5, 8, 10])
      .map((t) => '<option value="' + t + '">' + (e ? "跑完 " + t + " 圈" : "先得 " + t + " 分") + "</option>")
      .join("");
    select("#goal").value = e ? c.laps : c.points;
    q();
  }
  h("#grade", (e) => {
    let t = e.target.closest("[data-grade]");
    t && ((c.g = +t.dataset.grade), (c.t = 0), k("click"), me());
  });
  h(".modes", (e) => {
    let t = e.target.closest("[data-m]");
    t && ((c.m = +t.dataset.m), k("click"), he());
  });
  for (let [e, t] of [
    ["topic", "t"],
    ["goal", ""],
    ["speed", "speed"],
  ])
    select("#" + e).onchange = (n) => {
      c[t || (c.m === 2 ? "laps" : "points")] = +n.target.value;
      k("click");
      q();
    };
  h("#how", () =>
    Y(
      "比赛玩法",
      '<div class="guide"><h3>' +
        p("users") +
        "双人对战</h3><p>两人同看一道题，蓝方点蓝色按钮，红方点红色按钮。先答对的车前进一格，先达到目标分数就获胜。答错后本题不能再选，另一方还能继续答。</p><p>电脑键盘从上到下，蓝方用 A、S、D，红方用 J、K、L。</p><h3>" +
        p("bot") +
        "人机对战</h3><p>你开蓝车，电脑开红车。进度条走完，电脑就会作答。可以在赛前调整对手速度。</p><h3>" +
        p("flag") +
        "单人练习</h3><p>一个人慢慢开。每答对一题前进一格，答对 10 题跑完一圈，跑完选好的圈数就到终点。</p><h3>" +
        p("note") +
        "错题重练</h3><p>答错或跳过的题会记入战绩。重练时独立答对，就能移出错题本。</p></div>" +
        C("understood", "知道了", "tick", "primary"),
    ),
  );
  select("#body").addEventListener("click", (e) => {
    e.target.closest("#understood") && A();
  });
  const Q = ["ASD", "JKL"];
  function I(e, t = false) {
    return '<span class="tag">' + Ce(e) + (t ? "电脑兔" : J[e]) + "</span>";
  }
  let H = 0;
  function ie(e, t) {
    return (
      '<div class="lane side' +
      t +
      '"><div class="badge">' +
      I(t, e.m === 1 && t === 1) +
      '<b id="score' +
      t +
      '">0</b></div><div class="route"><div class="fill"></div><div class="blocks">' +
      O(e.goal)
        .map(() => "<i></i>")
        .join("") +
      '</div><div class="car" id="car' +
      t +
      '">' +
      de(t) +
      '</div></div><span class="finish"></span></div>'
    );
  }
  function N(e = null) {
    cancelAnimationFrame(H);
    A(false);
    select("#result").replaceChildren();
    const t = e ? 3 : c.m,
      n = (M = {
        m: t,
        review: e,
        points: [0, 0],
        attempts: [0, 0],
        goal: t === 2 ? 10 : t === 3 ? e.length : c.points,
        k: 0,
        seen: [],
        errors: [],
        combo: 0,
        best: 0,
        phase: "count",
        locked: [false, false],
        now: 0,
        due: 0,
        lastLight: -1,
        warning: 0,
        last: performance.now(),
        paused: false,
        finished: false,
      });
    P("race");
    select("#race").dataset.mode = t;
    select("#lights").hidden = t === 3;
    select("#goalLine").innerHTML =
      t === 2
        ? p("flag") + "跑完 " + c.laps + " 圈"
        : t === 3
          ? p("note") + "错题重练"
          : p("cup") + "先得 " + n.goal + " 分";
    select("#skyline").innerHTML =
      t === 3 ? "不计时，想好再答" : G[c.g - 1] + "年级 · " + (U[c.g - 1][c.t - 1] || "综合练习");
    select(".asphalt").innerHTML = t === 3 ? "" : ie(n, 0) + (t < 2 ? ie(n, 1) : "");
    select("#exercise").textContent = "准备出发";
    select("#number").textContent = "";
    select("#state").textContent = "";
    select("#players").innerHTML = "";
    select("#robotTime").hidden = t !== 1;
    select("#info").textContent = "";
    select("#skip span").textContent = t === 0 ? "双方跳过" : "跳过本题";
    t === 3 ? _(n) : ge(n);
    H = requestAnimationFrame(ee);
  }
  function ge(e) {
    const t = Math.floor(e.now / 760);
    if (t >= 4) {
      select("#lights").hidden = true;
      _(e);
      return;
    }
    t !== e.lastLight &&
      ((e.lastLight = t),
      k(t === 3 ? "go" : "light"),
      (select("#lights").innerHTML =
        '<div class="lamps ' +
        (t === 3 ? "green" : "") +
        '">' +
        O(3)
          .map((n) => '<i class="' + (t >= n ? "lit" : "") + '"></i>')
          .join("") +
        "</div><strong>" +
        (t === 3 ? "出发！" : 3 - t) +
        "</strong>"));
  }
  function ee(e) {
    const t = M;
    if (!(!t || t.paused || t.finished)) {
      if (((t.now += Math.max(0, e - t.last)), (t.last = e), t.phase === "count")) ge(t);
      else {
        if (t.phase === "question" && t.m === 1 && !t.locked[1]) {
          const n = Math.max(0, (t.aiAt - t.now) / t.delay);
          select("#robotTime div").style.transform = "scaleX(" + n + ")";
          n || He(t);
        }
        t.phase === "answer" &&
          t.now >= t.due &&
          (t.win != null || (t.review && t.k === t.review.length) ? $(t) : _(t));
      }
      M === t && !t.finished && !t.paused && (H = requestAnimationFrame(ee));
    }
  }
  function se(e, t) {
    const n = e.m === 0 ? "<h3>" + I(t) + "</h3>" : "";
    return (
      '<div class="side' +
      t +
      ' answers">' +
      n +
      '<div class="options">' +
      e.q.opts
        .map(
          (a, l) =>
            '<button data-p="' +
            t +
            '" data-opt="' +
            l +
            '" aria-label="' +
            (e.m === 0 ? J[t] + " " : "") +
            a +
            '"><small>' +
            Q[t][l] +
            "</small><b>" +
            T(a) +
            "</b><span></span></button>",
        )
        .join("") +
      "</div></div>"
    );
  }
  function _(e) {
    e.phase = "question";
    e.locked = [false, false];
    e.k++;
    let t = e.review ? e.review[e.k - 1] : Le(c.g, c.t, e.seen);
    if (
      ((e.q = {
        ...t,
        opts: F(t.opts),
      }),
      e.m === 1)
    ) {
      const n = [10, 6, 3.4][c.speed] * (c.g >= 4 ? 1.24 : 1);
      e.delay = n * d(91, 115) * 10;
      e.aiAt = e.now + e.delay;
      select("#robotTime div").style.transform = "scaleX(1)";
    }
    select("#exercise").innerHTML = T(e.q.text);
    select("#exercise").classList.toggle("long", e.q.text.length >= 12 || e.q.text.includes("余数"));
    select("#exercise").classList.toggle("fraction", e.q.text.includes("/"));
    select("#number").textContent = "第 " + e.k + (e.review ? " / " + e.review.length : "") + " 题";
    select("#state").textContent = [
      "同题抢答",
      "电脑思考中",
      "已连对 " + e.combo + " 题",
      "已答对 " + e.points[0] + " 题",
    ][e.m];
    select("#players").innerHTML = se(e, 0) + (e.m === 0 ? se(e, 1) : "");
    select("#info").innerHTML =
      e.m === 0
        ? "蓝方选蓝色，红方选红色"
        : e.m === 1
          ? "赶在电脑前答对，蓝车就能前进！"
          : e.m === 2
            ? "每答对 10 题跑完一圈"
            : "答对后自动移出错题本";
    select("#skip").disabled = false;
    select("#race").classList.remove("resolved");
  }
  function He(e) {
    if (e.locked[1] || e.phase !== "question") return;
    const n = d(1, 100) <= [68, 82, 93][c.speed] ? e.q.result : ae(e.q.opts.filter((a) => a !== e.q.result));
    D(e, 1, e.q.opts.indexOf(n));
  }
  function ve(e) {
    const { q: t } = e;
    e.errors.some((n) => n.text === t.text) || e.errors.push(t);
    c.errors = [t, ...c.errors.filter((n) => n.text !== t.text)].slice(0, 120);
    q();
  }
  function qe(e, t) {
    if (e.m === 3) return;
    const n = e.points[t],
      a = e.m === 2 ? ((n - 1) % 10) + 1 : n;
    select("#score" + t).textContent = n;
    const l = select(".lane.side" + t),
      f = select("#car" + t);
    e.m === 2 &&
      a === 1 &&
      n > 1 &&
      (l.classList.add("snap"),
      l.style.setProperty("--pct", "0%"),
      f.offsetWidth,
      l.classList.remove("snap"));
    l.style.setProperty("--pct", (100 * a) / e.goal + "%");
    f.classList.remove("accelerate");
    f.offsetWidth;
    f.classList.add("accelerate");
  }
  function D(e, t, n) {
    if (!e || e.paused || e.finished || e.phase !== "question" || e.locked[t]) return;
    const a = e.q.opts[n] === e.q.result;
    e.locked[t] = true;
    e.attempts[t]++;
    const l = select("#players .side" + t);
    if (
      (l &&
        l.querySelectorAll("button").forEach((f, x) => {
          f.disabled = true;
          n === x &&
            (f.classList.add(a ? "yes" : "no"), (f.lastElementChild.innerHTML = p(a ? "tick" : "x")));
        }),
      a)
    ) {
      e.points[t]++;
      e.combo++;
      e.best = Math.max(e.best, e.combo);
      qe(e, t);
      e.m === 3 && ((c.errors = c.errors.filter((f) => f.text !== e.q.text)), q());
      e.m < 3 && e.points[t] >= (e.m === 2 ? c.laps * 10 : e.goal) && (e.win = t);
      W(e, t);
      return;
    }
    if (((e.combo = 0), (!t || e.m === 0) && ve(e), e.m >= 2 || e.locked[1 - t])) {
      W(e, -1);
      return;
    }
    k("miss");
    select("#state").textContent = t ? "红方答错" : "蓝方答错";
    select("#info").textContent = t
      ? "蓝方还有一次机会！"
      : e.m === 1
        ? "看看电脑怎么答"
        : "红方还有一次机会！";
    e.m === 1 && t === 0 && (e.aiAt = Math.min(e.aiAt, e.now + 1100));
  }
  function W(e, t) {
    e.phase = "answer";
    let n = e.q;
    const a = t >= 0 && (e.m !== 1 || t === 0);
    e.due =
      e.now + (e.review ? 1e10 : e.win != null ? 1450 : e.m === 2 ? (a ? 580 : 1450) : t < 0 ? 2300 : 1320);
    k(a ? "speed" : "miss");
    select("#race").classList.add("resolved");
    select("#skip").disabled = true;
    j("#players button").forEach((f) => {
      f.disabled = true;
      n.opts[+f.dataset.opt] === n.result &&
        (f.classList.add("yes"), (f.lastElementChild.innerHTML = p("tick")));
    });
    select("#exercise").innerHTML = T(n.text.replace(/[？?]/, "<em>" + n.result + "</em>"));
    const l =
      t === -2
        ? "已加入错题本"
        : t < 0
          ? "正确答案"
          : e.m === 0
            ? J[t] + " +1 分"
            : e.m === 1
              ? t
                ? "电脑兔 +1 分"
                : "闪电虎 +1 分"
              : e.m === 2 && e.points[0] % 10 === 0
                ? "跑完第 " + e.points[0] / 10 + " 圈！"
                : "答对啦！";
    select("#state").textContent = l;
    select("#info").innerHTML = T(n.tip);
    e.review &&
      ((select("#skip").disabled = false),
      (select("#skip span").textContent = e.k === e.review.length ? "完成复习" : "下一题"));
  }
  function Ae() {
    let e = M;
    if (!(!e || e.paused || e.finished)) {
      if (e.review && e.phase === "answer") {
        e.k === e.review.length ? $(e) : _(e);
        return;
      }
      e.phase === "question" && (ve(e), (e.combo = 0), W(e, -2));
    }
  }
  function te() {
    const e = M;
    if (!e || e.paused || e.finished || z !== "race") return;
    e.paused = true;
    cancelAnimationFrame(H);
    select("#lights").hidden = true;
    const t = () => {
      e.paused = false;
      e.last = performance.now();
      e.phase === "count" && (select("#lights").hidden = false);
      M === e && !e.finished && (H = requestAnimationFrame(ee));
    };
    Y(
      e.review ? "复习已暂停" : "比赛已暂停",
      '<div class="pauseMenu">' +
        C("resume", e.review ? "继续复习" : "继续比赛", "play", "primary") +
        C("restart", "重新开始", "again") +
        C("leave", "返回首页", "home") +
        "</div>",
      t,
    );
    h("#resume", () => A());
    h("#restart", () => N(e.review));
    h("#leave", Me);
  }
  function Me() {
    cancelAnimationFrame(H);
    A(false);
    M = null;
    select("#lights").hidden = true;
    P("menu");
    select("#result").replaceChildren();
  }
  h("#start", () => N());
  h("#pause", te);
  h("#skip", Ae);
  function be(e) {
    const t = e.target.closest("[data-p]");
    t && !t.disabled && D(M, +t.dataset.p, +t.dataset.opt);
  }
  select("#players").onpointerdown = (e) => {
    e.pointerType === "touch" && be(e);
  };
  select("#players").onclick = (e) => {
    e.pointerType !== "touch" && be(e);
  };
  document.addEventListener("visibilitychange", () => {
    document.hidden && te();
  });
  function ye(e, t = false) {
    return e.length
      ? '<div class="missHead"><h3>' +
          p("note") +
          "错题本 · " +
          e.length +
          " 题</h3>" +
          C("retry", t ? "再练一次" : "错题重练", "again", "primary") +
          '</div><div class="errorList">' +
          e
            .map(
              (n) =>
                "<details><summary><b>" +
                T(n.text) +
                "</b><span>看解答 " +
                p("down") +
                "</span></summary><p>答案　<strong>" +
                T(n.result) +
                "</strong></p><p>" +
                T(n.tip) +
                "</p></details>",
            )
            .join("") +
          "</div>"
      : "";
  }
  function X(e) {
    e.length && N(F(e));
  }
  function $(e) {
    if (e.finished) return;
    e.finished = true;
    cancelAnimationFrame(H);
    k("victory");
    const t = e.m < 2,
      n = e.m === 3,
      a = n
        ? e.errors.length
          ? "复习完成"
          : "全答对啦！"
        : t
          ? (e.win === 1 && e.m === 1 ? "电脑兔" : J[e.win]) + "获胜！"
          : "到终点啦！",
      l = n ? e.review.length : e.points[0] + e.errors.length;
    if (!n) {
      let y = G[c.g - 1] + "年级 · " + (U[c.g - 1][c.t - 1] || "综合练习");
      const V = new Date();
      let i = {
        m: e.m,
        label: y,
        at: V.getMonth() + 1 + "月" + V.getDate() + "日",
        a: e.points[0],
        b: e.points[1],
        win: e.win ?? 0,
        best: e.best,
        speed: c.speed,
      };
      c.games.unshift(i);
      c.games = c.games.slice(0, 30);
      q();
    }
    P("result");
    let x = t
      ? '<div class="scores"><div>' +
        I(0) +
        "<b>" +
        e.points[0] +
        "</b></div><em>:</em><div>" +
        I(1, e.m === 1) +
        "<b>" +
        e.points[1] +
        "</b></div></div>"
      : '<div class="scores solo"><div><b>' +
        e.points[0] +
        "</b>答对题数</div><div><b>" +
        (n ? l : e.best) +
        "</b>" +
        (n ? "复习题数" : "最长连对") +
        "</div><div><b>" +
        e.errors.length +
        "</b>错题数</div></div>";
    select("#result").innerHTML =
      '<div class="winner">' +
      de(e.win || 0) +
      p("cup") +
      '</div><section class="paper summary"><h2>' +
      a +
      "</h2><p>" +
      (n
        ? "答对的题已移出错题本"
        : t
          ? "共比拼 " + e.k + " 题"
          : "一共跑完 " + Math.floor(e.points[0] / 10) + " 圈") +
      "</p>" +
      x +
      '<div class="bottom">' +
      C("home", "返回首页", "home") +
      (n && !e.errors.length ? "" : C("again", n ? "继续练习" : "再赛一场", "again", "gold")) +
      "</div>" +
      ye(e.errors, n) +
      "</section>";
    h("#home", Me);
    h("#again", () => (n ? X(e.errors) : N()));
    h("#retry", () => X(e.errors));
  }
  function Se() {
    const { games: e, errors: t } = c;
    Y(
      "比赛战绩",
      '<div class="recordTabs"><button id="games">最近比赛</button><button id="errors">错题本（' +
        t.length +
        '）</button></div><div id="records"></div>',
    );
    function n(a) {
      select("#games").setAttribute("aria-pressed", !a);
      select("#errors").setAttribute("aria-pressed", a);
      select("#records").innerHTML = a
        ? t.length
          ? ye(t)
          : '<div class="empty">' + p("star") + "暂时没有错题</div>"
        : e.length
          ? e
              .map(
                (l) =>
                  '<div class="record"><div><b>' +
                  Te[l.m] +
                  " · " +
                  (l.m === 2
                    ? "跑完 " + Math.floor(l.a / 10) + " 圈"
                    : l.win === 0
                      ? "闪电虎胜"
                      : l.m === 0
                        ? "星星兔胜"
                        : "电脑兔胜") +
                  "</b><small>" +
                  l.at +
                  "　" +
                  l.label +
                  "</small></div><strong>" +
                  l.a +
                  (l.m === 2 ? " 题" : " : " + l.b) +
                  "</strong></div>",
              )
              .join("")
          : '<div class="empty">' + p("cup") + "完成一场比赛后，这里就有战绩啦！</div>";
      h("#records #retry", () => X(t));
    }
    h("#errors", () => n(true));
    h("#games", () => n(false));
    n(!e.length && t.length > 0);
  }
  h("#history", Se);
  document.addEventListener("keydown", (e) => {
    if (!select("#curtain").hidden) {
      if ((e.key === "Escape" && A(), e.key === "Tab")) {
        let n = j(".dialog button,.dialog summary").filter((l) => l.offsetParent && !l.disabled),
          a = n.indexOf(document.activeElement);
        ((a === 0 && e.shiftKey) || (a === n.length - 1 && !e.shiftKey)) &&
          (e.preventDefault(), n[e.shiftKey ? n.length - 1 : 0].focus());
      }
      return;
    }
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || z !== "race" || !M) return;
    if (e.key === "Escape") {
      te();
      return;
    }
    const t = e.code.replace(/^Key/, "").replace(/^Digit/, "");
    t.length === 1 &&
      (M.m === 0 && Q[1].includes(t)
        ? D(M, 1, Q[1].indexOf(t))
        : Q[0].includes(t)
          ? D(M, 0, Q[0].indexOf(t))
          : M.m !== 0 && "123".includes(t) && D(M, 0, +t - 1));
  });
  me();
  he();
  pe();
  P("menu");
})();
