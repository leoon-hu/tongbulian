(() => {
  const getById = (e) => document.getElementById(e),
    g = (e) => '<svg class="icon" aria-hidden="true"><use href="#' + e + '"/></svg>',
    M = (e) => '<div class="row">' + e + "</div>",
    u = (e, t, n = "action") => '<button class="' + n + '" data-do="' + e + '">' + t + "</button>",
    b = (e) => '<p class="note">' + e + "</p>",
    de = (e) =>
      getById(e === "c" ? "chick" : "bunny").currentSrc || getById(e === "c" ? "chick" : "bunny").src,
    I = (e) => '<img alt="' + (e === "c" ? "鸡" : "兔") + '" src="' + de(e) + '">',
    Le = [
      [8, 22],
      [6, 20],
      [5, 12],
      [7, 24],
      [9, 26],
      [10, 36],
      [8, 20],
      [9, 32],
      [10, 26],
      [10, 22],
      [12, 38],
      [11, 28],
      [14, 44],
      [13, 46],
      [15, 42],
      [16, 58],
      [18, 52],
      [17, 44],
      [19, 68],
      [20, 62],
      [22, 58],
      [24, 84],
      [23, 54],
      [25, 76],
      [28, 88],
      [30, 74],
      [26, 92],
      [32, 104],
      [34, 86],
      [35, 94],
    ],
    ie = null,
    J = new Audio(),
    O = new Audio(),
    ue = "littleFarm.legs.v1";
  let o = 8,
    f = 22,
    r = 4,
    l = 4,
    m = 1,
    A = "",
    E,
    ae,
    Y = true,
    Q = false,
    c = {
      wins: [],
      mistakes: [],
      mute: false,
      save: null,
    };
  const fe = (e) =>
    e <= 6
      ? e
      : e <= 12
        ? Math.ceil(e / 2)
        : e <= 21
          ? Math.ceil(e / 3)
          : e <= 28
            ? Math.ceil(e / 4)
            : Math.ceil(e / 5);
  try {
    const e = JSON.parse(localStorage.getItem(ue));
    e &&
      [e.wins, e.mistakes].every(
        (t) => Array.isArray(t) && t.every((n) => Number.isInteger(n) && n >= 1 && n <= 30),
      ) &&
      (c = e);
  } catch {
    Y = false;
  }
  function P() {
    c.save = [m, o, f, r, l];
    try {
      localStorage.setItem(ue, JSON.stringify(c));
    } catch {
      Y = false;
    }
  }
  function F(e) {
    clearTimeout(ae);
    getById("toast").textContent = e;
    getById("toast").hidden = false;
    ae = setTimeout(() => (getById("toast").hidden = true), 1800);
  }
  function q(e, t = O) {
    if (c.mute) return;
    const n = "audio/" + e + ".mp3";
    t.src = ie ? ie[n] : n;
    t.play().catch((i) => {
      i.name !== "AbortError" && (t === J && C(), F("声音未能播放，请再点一次"));
    });
  }
  function Z() {
    getById("sound").innerHTML = g(c.mute ? "silent" : "speaker");
    getById("sound").setAttribute("aria-label", c.mute ? "开启声音" : "关闭声音");
  }
  function C() {
    J.pause();
    Q = false;
    getById("read").classList.remove("playing");
    getById("read").setAttribute("aria-label", "朗读题目");
  }
  J.onended = C;
  function Ae() {
    if (m) {
      if (Q) return C();
      c.mute && ((c.mute = false), Z(), P(), F("已开启声音"));
      O.pause();
      Q = true;
      getById("read").classList.add("playing");
      getById("read").setAttribute("aria-label", "停止朗读");
      q("q" + m, J);
    }
  }
  function Ce() {
    C();
    O.pause();
    c.mute = !c.mute;
    Z();
    P();
    q("tap");
    F(c.mute ? "声音已关闭" : "声音已开启");
  }
  function v(e, t, n) {
    C();
    A || (E = document.activeElement);
    A = e;
    getById("modal").hidden = false;
    getById("app").inert = true;
    getById("heading").innerHTML = t;
    getById("inside").innerHTML = n;
    getById("panel").scrollTop = 0;
    getById("panel").focus({
      preventScroll: true,
    });
    getById("panel").className = "for-" + e;
  }
  function G() {
    A = "";
    getById("modal").hidden = true;
    getById("app").inert = false;
    E != null &&
      E.isConnected &&
      E.focus({
        preventScroll: true,
      });
  }
  function Se() {
    for (let e = 0; e < 33; e++) {
      const t = document.createElement("i");
      t.style.cssText =
        "left:" +
        (Math.random() * 96 + 2) +
        "%;background:" +
        ["#ffd922", "#6fde86", "#ff8642", "#ff70ac", "#51cdff"][e % 5] +
        ";--x:" +
        (Math.random() * 170 - 85) +
        "px;animation-delay:" +
        Math.random() * 0.36 +
        "s";
      getById("confetti").appendChild(t);
      setTimeout(() => t.remove(), 2300);
    }
  }
  function oe(e, t, n) {
    const i = getById(e + "stat");
    i.classList.toggle("ok", t === n);
    i.classList.toggle("big", t >= 100 || n >= 100);
    i.querySelector("i").innerHTML = t === n ? g("check") : "<small>" + (t > n ? "多" : "少") + "</small>";
    getById("n" + e).textContent = t;
    getById("t" + e).textContent = n;
  }
  function U() {
    getById("nc").textContent = r;
    getById("nr").textContent = l;
    getById("cm").disabled = r === 0;
    getById("cp").disabled = r === o;
    getById("rm").disabled = l === 0;
    getById("rp").disabled = l === o;
    oe("h", r + l, o);
    oe("f", 2 * r + 4 * l, f);
    getById("stars").textContent = c.wins.length;
    getById("score").setAttribute("aria-label", "获得 " + c.wins.length + " 颗星，查看记录");
    getById("tally").setAttribute(
      "aria-label",
      "现在有 " + (r + l) + " 个头，" + (2 * r + 4 * l) + " 只脚，点此摆一摆",
    );
    getById("chicken")
      .querySelector(".quantity")
      .setAttribute("aria-label", "鸡有 " + r + " 只，点击输入");
    getById("rabbit")
      .querySelector(".quantity")
      .setAttribute("aria-label", "兔有 " + l + " 只，点击输入");
    P();
  }
  function me(e, t) {
    return (
      Number.isInteger(e) &&
      e >= 2 &&
      e <= 35 &&
      Number.isInteger(t) &&
      t % 2 === 0 &&
      t >= e * 2 &&
      t <= e * 4
    );
  }
  function N(e, t, n, i, d) {
    C();
    G();
    m = e;
    e ? ([o, f] = Le[e - 1]) : ((o = t), (f = n));
    r = Math.ceil(o / 2);
    l = o - r;
    2 * r + 4 * l === f && (r--, l++);
    [i, d].every((a) => Number.isInteger(a) && a >= 0 && a <= o) && ((r = i), (l = d));
    getById("qhead").textContent = o;
    getById("qfeet").textContent = f;
    getById("read").hidden = !e;
    getById("stage").textContent = e ? "第 " + e + " 关" : "自定题";
    getById("words").classList.toggle("wide", f > 99);
    U();
  }
  function V(e) {
    const t = getById(e === "c" ? "chicken" : "rabbit").querySelector(".mascot");
    t.classList.remove("jump");
    t.offsetWidth;
    t.classList.add("jump");
  }
  function pe(e, t) {
    var i;
    if (t < 0 || t > o) {
      F("每种动物最多 " + o + " 只");
      return;
    }
    const n = (e === "c" ? t - r : t - l) * (e === "c" ? 2 : 4);
    if (n && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const d = getById(e === "c" ? "chicken" : "rabbit"),
        a = document.createElement("div");
      (i = d.querySelector(".float")) == null || i.remove();
      a.className = "float";
      a.textContent = (n > 0 ? "+" : "−") + Math.abs(n) + " 只脚";
      d.appendChild(a);
      setTimeout(() => a.remove(), 940);
    }
    e === "c" ? (r = t) : (l = t);
    V(e);
    q(e === "c" ? "chick" : "bunny");
    U();
  }
  function X(e, t) {
    pe(e, (e === "c" ? r : l) + t);
  }
  function Te() {
    Z();
    const e = c.save;
    e && Number.isInteger(e[0]) && e[0] >= 0 && e[0] <= 30 && me(e[1], e[2]) ? N(...e) : N(1);
  }
  function Ne() {
    C();
    const e = r + l,
      t = r * 2 + l * 4;
    if (e !== o || t !== f) {
      m && !c.mistakes.includes(m) && c.mistakes.push(m);
      P();
      q("retry");
      const a = e !== o ? e - o : t - f,
        p =
          e !== o
            ? "现在有 " +
              e +
              " 个头，比题目" +
              (a > 0 ? "多" : "少") +
              " " +
              Math.abs(a) +
              " 个。先让鸡和兔的总只数等于 " +
              o +
              "。"
            : "头数对了！现在有 " + t + " 只脚，比题目" + (a > 0 ? "多" : "少") + " " + Math.abs(a) + " 只。",
        S =
          e !== o
            ? "试试" + (a > 0 ? "减少" : "增加") + "几只动物。"
            : a > 0
              ? "把 1 只兔换成鸡，脚就少 2 只。"
              : "把 1 只鸡换成兔，脚就多 2 只。";
      v(
        "retry",
        "再试一次",
        re(r, l) + b(p) + b(S) + M(u("pen", "摆一摆", "ghost") + u("close", "继续调整")),
      );
      return;
    }
    const n = m && !c.wins.includes(m);
    n && c.wins.push(m);
    c.mistakes = c.mistakes.filter((a) => a !== m);
    U();
    q(m === 30 ? "finish" : "correct");
    Se();
    const i = m ? (m === 30 ? u("home", "回到第一关") : u("next", "下一关")) : u("create", "再出一题"),
      d = m
        ? (n ? "获得 1 颗星！已完成 " : "这关已通过。已完成 ") + c.wins.length + " / 30 关。"
        : "头数和脚数都符合题意！";
    v(
      "win",
      g("star") + (n && c.wins.length === 30 ? "全部通关！" : "答对啦！"),
      re(r, l) + b(d) + M(u("teach", "看解法", "ghost") + i),
    );
  }
  function re(e, t) {
    return (
      '<div class="report"><div class="pets">' +
      I("c") +
      "<b>鸡 " +
      e +
      " 只</b>" +
      I("r") +
      "<b>兔 " +
      t +
      " 只</b></div><p>头数　" +
      e +
      " + " +
      t +
      " = " +
      (e + t) +
      "</p><p>脚数　" +
      e +
      " × 2 + " +
      t +
      " × 4 = " +
      (e * 2 + t * 4) +
      "</p></div>"
    );
  }
  function he(e = "c", t = 0) {
    const n = e !== "r",
      i = n ? "鸡" : "兔",
      d = n ? "兔" : "鸡",
      a = Number(o),
      p = Number(f),
      S = n ? 2 : 4,
      x = a * S,
      L = Math.abs(x - p),
      y = L / 2,
      H = n ? a - y : y,
      W = a - H,
      j = t === 0 ? 0 : t === 1 ? Math.min(1, y) : y,
      ve = x + j * (n ? 2 : -2),
      ye = n ? "多" : "少",
      we = ["先做假设", "看看相差多少", "算一算，再验算"][t],
      B = (h, w, T, se = "") =>
        '<button type="button" class="' + T + '" data-lesson="' + w + '" ' + se + ">" + h + "</button>",
      te = (h, w) => B(w, h + "0", "lesson-tab", 'aria-pressed="' + (e === h) + '"');
    let K, D;
    if (t === 0)
      ((D = "假设有 " + a + " 只" + i),
        (K =
          "<p>每只" +
          i +
          "有 " +
          S +
          " 只脚。假设全是" +
          i +
          "，就有</p><b>" +
          a +
          " × " +
          S +
          " = " +
          x +
          " 只脚</b><p>与题目的 " +
          p +
          " 只脚相比，够不够呢？</p>"));
    else if (t === 1) {
      const h = n ? p + " − " + x : x + " − " + p;
      D = j ? "试换 1 只，头数不变" : "不用换，头数不变";
      K =
        "<p>假设全是" +
        i +
        "时，" +
        (L ? (n ? "还差" : "多了") : "脚数相差") +
        "</p><b>" +
        h +
        " = " +
        L +
        " 只脚</b><p>每把 1 只" +
        i +
        "换成 1 只" +
        d +
        "，就" +
        ye +
        " 2 只脚。" +
        (L ? "一共要换几只？" : "现在正好，不用换。") +
        "</p>";
    } else
      ((D = "鸡 " + H + " 只，兔 " + W + " 只"),
        (K =
          "<p>" +
          d +
          "有 " +
          L +
          " ÷ 2 = " +
          y +
          " 只</p><p>" +
          i +
          "有 " +
          a +
          " − " +
          y +
          " = " +
          (a - y) +
          ' 只</p><div class="lesson-check"><p>头数　' +
          H +
          " + " +
          W +
          " = " +
          a +
          "</p><p>脚数　" +
          H +
          " × 2 + " +
          W +
          " × 4 = " +
          p +
          "</p></div>"));
    const ke = Array.from(
        {
          length: a,
        },
        (h, w) => {
          const T = w < j;
          return (
            '<i class="lesson-animal lesson-' +
            (T === n ? "r" : "c") +
            (T ? " lesson-changed" : "") +
            '"></i>'
          );
        },
      ).join(""),
      Me =
        t < 2
          ? B("下一步", e + (t + 1), "action")
          : '<button type="button" class="action" data-do="close">回去试试</button>',
      xe =
        '<section class="lesson"><div class="lesson-tabs">' +
        te("c", "假设全是鸡") +
        te("r", "假设全是兔") +
        '</div><p class="lesson-goal">题目给出 ' +
        a +
        " 个头，" +
        p +
        ' 只脚</p><div class="lesson-step"><span>' +
        (t + 1) +
        " / 3</span>" +
        we +
        '</div><div class="lesson-preview"><div id="lessonGrid" class="lesson-grid" aria-hidden="true" style="--lesson-count:' +
        fe(a) +
        '">' +
        ke +
        "</div><p>" +
        D +
        "<strong>" +
        ve +
        ' 只脚</strong></p></div><div class="lesson-math" aria-live="polite">' +
        K +
        '</div><div class="row lesson-actions">' +
        B("上一步", e + Math.max(0, t - 1), "ghost", t ? "" : "disabled") +
        Me +
        "</div></section>";
    v("lesson", "解题小课堂", xe);
    const R = getById("lessonGrid"),
      ne = document.createElement("template");
    for (const h of ["c", "r"]) {
      if (!R.querySelector(".lesson-" + h)) continue;
      ne.innerHTML = I(h);
      const w = ne.content.querySelector("img").getAttribute("src");
      R.style.setProperty("--lesson-" + h, "url(" + JSON.stringify(w) + ")");
    }
    j &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      R.querySelectorAll(".lesson-changed").forEach((h, w) => {
        var T;
        (t === 2 && w === 0) ||
          (T = h.animate) == null ||
          T.call(
            h,
            [
              {
                transform: "scale(.67)",
              },
              {
                transform: "scale(1.08)",
              },
              {
                transform: "scale(1)",
              },
            ],
            {
              duration: 260,
              delay: Math.min(380, 45 * w),
              easing: "ease-out",
            },
          );
      });
  }
  function qe(e) {
    const t = e.dataset.lesson;
    /^[cr][012]$/.test(t) && he(t[0], Number(t[1]));
  }
  let k = [],
    $ = false,
    be,
    ge;
  function Ee() {
    const e = ["入门农场", "进阶牧场", "经典挑战"];
    v(
      "levels",
      g("map") + "选择关卡",
      e
        .map((t, n) => {
          const i = Array.from(
            {
              length: 10,
            },
            (d, a) => {
              const p = 10 * n + a + 1;
              return (
                '<button data-level="' +
                p +
                '" class="' +
                (m === p ? "here" : "") +
                '" aria-label="第 ' +
                p +
                " 关" +
                (c.wins.includes(p) ? "，已完成" : "") +
                '">' +
                p +
                (c.wins.includes(p) ? g("star") : "") +
                "</button>"
              );
            },
          );
          return (
            '<div class="levelgroup"><h3>' + t + '</h3><div class="levels">' + i.join("") + "</div></div>"
          );
        })
        .join("") + M(u("reset", "重新摆放", "ghost") + u("create", g("pencil") + "自己出题")),
    );
  }
  function Ie() {
    const e = c.mistakes.map((t) => '<button data-level="' + t + '">第 ' + t + " 关</button>").join("");
    v(
      "records",
      g("star") + "我的星星",
      '<div class="bigscore">' +
        c.wins.length +
        " <small>/ 30</small></div>" +
        b("每关首次通过获得一颗星，重玩不重复计星。") +
        "<h3>错题重练</h3>" +
        (e ? '<div class="redo">' + e + "</div>" : b("错题本是空的！")) +
        b(Y ? "进度保存在当前浏览器。" : "无法保存到本机，关掉网页后进度会丢失。") +
        M(u("levels", "选一关", "ghost") + u("close", "继续练习")),
    );
  }
  function He() {
    const e = r + l,
      t = r * 2 + l * 4,
      n =
        e !== o
          ? "先看头数。每只动物只有 1 个头，鸡和兔的只数加起来应该等于 " + o + "。"
          : t === f
            ? "头数和脚数都对上了。再核对一下，就可以提交答案啦。"
            : t < f
              ? "头数刚好，脚数还差 " + (f - t) + "。把一只鸡换成兔，脚就多 2 只。试试要换几次？"
              : "头数刚好，脚数多了 " + (t - f) + "。把一只兔换成鸡，脚就少 2 只。试试要换几次？";
    v(
      "hint",
      g("bulb") + "想一想",
      '<div class="tips">' +
        I("c") +
        "<b>2 只脚</b>" +
        I("r") +
        "<b>4 只脚</b></div>" +
        b(n) +
        M(u("pen", "摆一摆", "ghost") + u("close", "我知道了")),
    );
  }
  function je() {
    v(
      "help",
      "怎么玩？",
      '<div class="guide">' +
        [
          ["map", "调数量", "点小鸡、小兔或 ＋ 增加数量，点 − 减少。点中间的数字可以直接输入。"],
          [
            "swap",
            "摆一摆",
            "统计牌上左边是当前数量，右边是题目目标。点进去，每点一只动物，就把它换成另一种。",
          ],
          ["book", "学解法", "想不出答案时，先看提示。还可以跟图解走三步，分别试试全是鸡、全是兔。"],
          ["star", "摘星星", "头数和脚数都符合题意时提交。点星星能重练错题，点左上角能选关。"],
          ["pencil", "自己出题", "可输入课本上的头数和脚数。自定题仅供练习，没有录音，也不计星。"],
        ]
          .map(([e, t, n]) => "<div>" + g(e) + "<div><b>" + t + "</b><p>" + n + "</p></div></div>")
          .join("") +
        "</div>" +
        M(u("close", "开始练习")),
    );
  }
  function Ke() {
    const e = r + l === o,
      t = e ? r : Math.min(r, o);
    k = Array.from(
      {
        length: o,
      },
      (n, i) => (i < t ? "c" : "r"),
    );
    v(
      "pen",
      g("swap") + "摆一摆",
      b("固定 " + o + " 个头，点动物换成另一种。") +
        '<div class="minis" id="line" style="--cols:' +
        fe(o) +
        '">' +
        k.map((n, i) => '<button data-index="' + i + '"></button>').join("") +
        '</div><div id="countLine" aria-live="polite"></div><div class="quick">' +
        u("allc", "全换成鸡", "ghost") +
        u("allr", "全换成兔", "ghost") +
        "</div>" +
        b(e ? "每换一只，脚数就变 2。" : "已按题目的总头数重新摆放。") +
        M(u("close", "取消", "ghost") + u("use", "用这个答案")),
    );
    for (const n of ["c", "r"]) getById("line").style.setProperty("--" + n, 'url("' + de(n) + '")');
    _();
  }
  function _() {
    const e = k.filter((n) => n === "c").length,
      t = e * 2 + (o - e) * 4;
    Array.from(getById("line").children).forEach((n, i) => {
      const d = k[i];
      n.className = "tiny " + d;
      n.setAttribute("aria-label", d === "c" ? "鸡，换成兔" : "兔，换成鸡");
    });
    getById("countLine").innerHTML =
      "<b>鸡 " +
      e +
      " 只　兔 " +
      (o - e) +
      ' 只</b><span class="' +
      (t === f ? "matched" : "") +
      '">' +
      t +
      " 只脚　" +
      (t === f ? "正好！" : t > f ? "多 " + (t - f) + " 只" : "差 " + (f - t) + " 只") +
      "</span>";
  }
  function ce(e) {
    const t = e === "c",
      n = t ? r : l;
    v(
      "edit",
      t ? "输入鸡的数量" : "输入兔的数量",
      b("可以填 0 到 " + o + " 之间的整数。") +
        '<input id="value" inputmode="numeric" aria-label="数量" maxlength="2" value="' +
        n +
        '"><div class="error" id="error" role="alert"></div>' +
        M(u("close", "取消", "ghost") + u(t ? "setc" : "setr", "确定")),
    );
    getById("value").focus();
    getById("value").select();
  }
  function le(e) {
    const t = getById("value").value.trim();
    if (!/^\d{1,2}$/.test(t) || +t > o) {
      getById("error").textContent = "请输入 0 到 " + o + " 之间的整数。";
      return;
    }
    G();
    pe(e, +t);
  }
  function De() {
    v(
      "create",
      g("pencil") + "自己出题",
      b("输入头数和脚数，试试课本上的题。") +
        '<div class="form"><label>头数<input id="heads" inputmode="numeric" maxlength="2" value="' +
        (m ? 35 : o) +
        '">个</label><label>脚数<input id="feet" inputmode="numeric" maxlength="3" value="' +
        (m ? 94 : f) +
        '">只</label></div><div id="error" class="error" role="alert"></div>' +
        b("头数可填 2～35。脚数是头数的 2 到 4 倍之间的偶数，可以全是鸡或全是兔。") +
        M(u("random", "随机一题", "ghost") + u("begin", "开始练习")),
    );
  }
  function $e() {
    const e = Math.floor(Math.random() * 33) + 3,
      t = 2 * e + 2 * (1 + Math.floor(Math.random() * (e - 1)));
    getById("heads").value = e;
    getById("feet").value = t;
    getById("error").textContent = "";
  }
  function _e() {
    const e = getById("heads").value.trim(),
      t = getById("feet").value.trim(),
      n = Number(e),
      i = Number(t);
    let d = "";
    if (
      (!/^\d+$/.test(e) || n < 2 || n > 35
        ? (d = "头数请填 2 到 35 之间的整数。")
        : (!/^\d+$/.test(t) || !me(n, i)) &&
          (d = n + " 个头时，脚数须填 " + 2 * n + " 到 " + 4 * n + " 之间的偶数。"),
      d)
    ) {
      getById("error").textContent = d;
      return;
    }
    N(0, n, i);
  }
  function ee() {
    if (A === "lesson" && $) return (($ = false), v("win", ge, be));
    G();
  }
  function Je() {
    $ = A === "win";
    $ && ((be = getById("inside").innerHTML), (ge = getById("heading").innerHTML));
    he();
  }
  const z = {
    levels: Ee,
    stats: Ie,
    pen: Ke,
    hint: He,
    help: je,
    read: Ae,
    create: De,
    begin: _e,
    random: $e,
    teach: Je,
    submit: Ne,
    close: ee,
    sound: Ce,
    tapc: () => X("c", 1),
    tapr: () => X("r", 1),
    numc: () => ce("c"),
    numr: () => ce("r"),
    setc: () => le("c"),
    setr: () => le("r"),
    reset: () => N(m, o, f),
    use: () => {
      r = k.filter((e) => e === "c").length;
      l = o - r;
      G();
      U();
      V("c");
      V("r");
    },
    allc: () => {
      k.fill("c");
      _();
    },
    allr: () => {
      k.fill("r");
      _();
    },
    home: () => N(1),
    next: () => N(m + 1),
  };
  document.addEventListener("click", (e) => {
    var x;
    if (e.target === getById("modal")) return ee();
    const t = e.target.closest("button");
    if (!t || t.disabled || (A && !t.closest("#modal"))) return;
    const { do: n, delta: i, kind: d, index: a, level: p, lesson: S } = t.dataset;
    if (i) return X(d, +i);
    if (a !== undefined) {
      const L = +a,
        y = k[L] === "c" ? "r" : "c";
      k[L] = y;
      q(y === "c" ? "chick" : "bunny");
      _();
      return;
    }
    if ((["sound", "read", "tapc", "tapr", "submit", "setc", "setr", "close"].includes(n) || q("tap"), p))
      return N(+p);
    if (S) return qe(t);
    (x = z[n]) == null || x.call(z);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.altKey || e.metaKey || e.ctrlKey)) {
      if (e.key === "Escape" && A) return ee();
      if (e.key === "Enter" && e.target.tagName === "INPUT") {
        e.preventDefault();
        getById("inside").querySelector(".action").click();
        return;
      }
      if (A && e.key === "Tab") {
        const t = getById("panel").querySelectorAll("button:not(:disabled),input"),
          n = t[0],
          i = t[t.length - 1];
        e.shiftKey &&
          [n, getById("panel")].includes(document.activeElement) &&
          (e.preventDefault(), i.focus());
        !e.shiftKey && i === document.activeElement && (e.preventDefault(), n.focus());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (O.pause(), C());
  });
  Te();
})();
