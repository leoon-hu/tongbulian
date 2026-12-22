(() => {
  const he = {
      book: "M12 6Q8 2 2 5v15q6-3 10 0 4-3 10 0V5q-6-3-10 1v14",
      help: "M10 9a2.3 2.3 0 1 1 3 2.2q-1 .5-1 2.3M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
      sound: "M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m0-5-5 5",
      money:
        "M14 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M5 8h.1M8 8l2 2 2-2m-2 2v4m-2-2h4M22 16a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0",
      cart: "M2 4h3l3 12h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0m9 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
      cash: "M3 17v-5l3-6h12l3 6v5M3 16h18v5H3ZM8 6V2h8v4M9 10h.1m3 0h.1m3 0h.1M8 13h.1m4 0h.1m4 0h.1",
      swap: "M3 8h17l-5-5M21 16H4l5 5",
      star: "M12 2l3.2 6.5 7.1 1-5.1 5 1.2 7.1-6.4-3.4-6.4 3.4 1.2-7.1-5.1-5 7.1-1Z",
      down: "M6 9l6 6 6-6",
      close: "M6 6l12 12M18 6 6 18",
      wallet: "M20 9V7H5a2 2 0 1 1 0-4h13v4M3 5v13a2 2 0 0 0 2 2h15v-4m2-6h-5a3 3 0 1 0 0 6h5zM17 13h.1",
      undo: "M9 5 3 11l6 6M4 11h10q7 0 7 8",
      trash: "M3 6h18M9 5V3h6v2M5 6l1 15h12l1-15M10 10v7m4-7v7",
      bulb: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4M9 10l3 2 3-2m-3 2v5",
      check: "m4 12 5 5L20 6",
      next: "M4 12h16m-7-7 7 7-7 7",
      back: "M3 4v6h6M3 10a9 9 0 1 1 1 7",
      stop: "M6 6h12v12H6z",
      bag: "M5 7h14l2 14H3ZM9 10V6a3 3 0 0 1 6 0v4",
      count: "M4 3h16v18H4zM8 7h8M8 12h.1m4 0h.1m4 0h.1M8 16h.1m4 0h.1m4 0h.1",
    },
    l = (e) => `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico ${e}"><path d="${he[e]}"/></svg>`,
    select = (e) => document.querySelector(e),
    $ = (e) => Array.from(document.querySelectorAll(e)),
    P = null,
    S = (e) => (P ? P[e] : e),
    O = {
      products: [
        [1, "故事书", 800, 1000],
        [29, "彩铅", 1200, 2000],
        [2, "雨伞", 2300, 5000],
        [33, "书包", 5600, 10000],
        [6, "台灯", 3500, 5000],
        [3, "运动鞋", 10000, 12000],
        [15, "草莓蛋糕", 650, 1000],
        [12, "苹果", 320, 500],
        [14, "牛奶", 450, 500],
        [17, "果汁", 780, 1000],
        [4, "葡萄", 1260, 2000],
        [36, "草帽", 1850, 2000],
        [0, "铅笔", 125, 200],
        [27, "橡皮", 88, 100],
        [21, "糖果", 57, 100],
        [28, "胶带", 236, 500],
        [13, "香蕉", 342, 500],
        [9, "瓶装水", 195, 200],
      ],
      exchange: [
        [
          [3],
          "1 张 10 元能换几张 5 元？",
          "2 张",
          "5 张",
          "10 张",
          "把 5 元一张一张加起来，看看几张正好是 10 元。",
        ],
        [[2], "1 张 20 元能换几张 10 元？", "2 张", "4 张", "10 张", "想一想，几个 10 加起来是 20？"],
        [[4], "1 张 5 元能换几枚 1 元？", "5 枚", "2 枚", "10 枚", "1 枚 1 元，2 枚 2 元，接着往下数。"],
        [
          [1],
          "1 张 50 元能换几张 10 元？",
          "5 张",
          "10 张",
          "2 张",
          "从 10 元开始，每次多数 10 元，数到 50 元。",
        ],
        [
          [2, 2, 3],
          "这些钱能换成哪一张纸币？",
          "50 元",
          "20 元",
          "100 元",
          "先把两张 20 元合起来，再加上 10 元。",
        ],
        [
          [0],
          "1 张 100 元能换几张 20 元？",
          "5 张",
          "2 张",
          "10 张",
          "先算两张 20 元有多少，再一张一张往上加。",
        ],
        [[6], "1 元能换几枚 5 角？", "2 枚", "5 枚", "10 枚", "1 元等于 10 角，想想几个 5 角能凑成 10 角。"],
        [[7], "5 角能换几枚 1 角？", "5 枚", "2 枚", "10 枚", "每枚是 1 角，从 1 角开始数到 5 角。"],
        [
          [5, 5, 7],
          "2 元 5 角一共是多少角？",
          "25 角",
          "205 角",
          "15 角",
          "先把 2 元换成 20 角，再加上 5 角。",
        ],
        [[3], "10 元一共是多少角？", "100 角", "10 角", "50 角", "1 元是 10 角，10 元就是 10 个 10 角。"],
        [
          [7, 7, 7],
          "15 角是几元几角？",
          "1 元 5 角",
          "5 元 1 角",
          "1 元 1 角",
          "每 10 角凑成 1 元，看看还剩几角。",
        ],
        [[4], "5 元能换几枚 5 角？", "10 枚", "5 枚", "2 枚", "每 1 元能换 2 枚 5 角，5 元能换几个 2 枚呢？"],
        [[8], "1 角能换几枚 1 分？", "10 枚", "5 枚", "100 枚", "从 1 分开始数，10 分就能凑满 1 角。"],
        [[6], "1 元等于多少分？", "100 分", "10 分", "1000 分", "1 元等于 10 角，每角又有 10 分。"],
        [[9], "5 分能换几枚 1 分？", "5 枚", "2 枚", "10 枚", "每枚 1 分，几枚就是几分。"],
        [[7, 9], "5 角 5 分是多少分？", "55 分", "10 分", "505 分", "先把 5 角换成分，再加 5 分。"],
        [
          [8, 8, 10, 11],
          "23 分是几角几分？",
          "2 角 3 分",
          "3 角 2 分",
          "2 元 3 分",
          "每 10 分换 1 角，换完还剩几分？",
        ],
        [
          [6, 8, 9],
          "1 元 1 角 5 分是多少分？",
          "115 分",
          "16 分",
          "105 分",
          "1 元是 100 分，1 角是 10 分。最后别漏了 5 分。",
        ],
      ],
      recognition: [
        [[5], 500, 1000],
        [[4], 100, 5000],
        [[3], 100, 10000],
        [[2], 1000, 5000],
        [[1], 500, 2000],
        [[0], 1000, 5000],
        [[7], 500, 5],
        [[8], 100, 1],
        [[6], 10, 1],
        [[6, 7], 600, 105],
        [[4, 8, 8], 5200, 502],
        [[3, 5, 7, 8], 1015, 1150],
        [[11], 10, 100],
        [[10], 20, 200],
        [[9], 50, 500],
        [[8, 9], 60, 105],
        [[7, 10, 11], 503, 80],
        [[5, 8, 9, 10], 170, 107],
      ],
    },
    J = ["认钱币", "去购物", "找零钱", "换一换"],
    te = ["money", "cart", "cash", "swap"],
    T = ["整元", "元角", "元角分"],
    v = [1e4, 5e3, 2e3, 1e3, 500, 100, 100, 50, 10, 5, 2, 1],
    pe = ["人民大会堂", "布达拉宫", "桂林山水", "长江三峡·夔门", "泰山", "西湖·三潭印月"],
    ve = ["壹佰圆", "伍拾圆", "贰拾圆", "拾圆", "伍圆", "壹圆"],
    me = [
      "2 张 50 元合起来正好是 100 元。",
      "5 张 10 元合起来是 50 元。",
      "2 张 10 元合起来是 20 元。",
      "2 张 5 元合起来是 10 元。",
      "5 张 1 元合起来是 5 元。",
      "1 元可以换 10 枚 1 角。",
      "和 1 元纸币的面值相同。",
      "2 枚 5 角能换 1 元。",
      "1 角等于 10 分。",
      "2 枚 5 分能换 1 角。",
      "5 枚 2 分能换 1 角。",
      "10 枚 1 分能换 1 角。",
    ],
    r = (e) =>
      (e >= 100 ? Math.floor(e / 100) + "元" : "") +
        (e % 100 >= 10 ? (Math.floor(e / 10) % 10) + "角" : "") +
        (e % 10 ? (e % 10) + "分" : "") || "0元",
    ne = (e) => r(e).replace(/([元角分])/g, "<small>$1</small>"),
    B = (e) => r(v[e]) + (e < 6 ? "纸币" : "硬币");
  function Y(e) {
    for (let t = e.length - 1; t; t--) {
      let n = Math.floor(Math.random() * (t + 1));
      [e[t], e[n]] = [e[n], e[t]];
    }
    return e;
  }
  function I(e) {
    const t = v[e],
      n = t >= 100 ? t / 100 : t >= 10 ? t / 10 : t,
      a = t >= 100 ? "元" : t >= 10 ? "角" : "分";
    return e < 6
      ? `<div class="note n${e}" aria-hidden="true"><img src="${S("art/view" + e + ".webp")}" alt=""><strong>${n}<small>元</small></strong><b>${ve[e]}</b></div>`
      : `<div class="coin n${e}" aria-hidden="true"><strong>${n}<small>${a}</small></strong><b>✦</b></div>`;
  }
  const se = "bear-market-rmb-v1",
    ae = (e = false) => ({
      order: e ? Y([0, 1, 2, 3, 4, 5]) : [0, 1, 2, 3, 4, 5],
      pos: 0,
      won: false,
      basket: [],
      wrong: [],
      opts: Y([0, 1, 2]),
    });
  let o = {
    mode: 1,
    level: 1,
    fx: true,
    runs: {},
    best: {},
  };
  try {
    let e = JSON.parse(localStorage.getItem(se));
    e && J[e.mode] && T[e.level] && e.runs && e.best && (o = e);
  } catch {}
  const C = () => {
    try {
      localStorage.setItem(se, JSON.stringify(o));
    } catch {}
  };
  let c,
    h,
    E,
    i,
    M,
    b,
    p,
    f,
    w,
    q,
    k,
    j,
    W,
    X = 0;
  const z = () => i.basket.reduce((e, t) => e + v[t], 0),
    y = () => i.pos + Number(i.won),
    ie = () => J[c] + " · " + T[h],
    u = (e, t, n = "", a = "") => `<button data-act="${e}" class="${a}">${n ? l(n) : ""}${t}</button>`,
    V = (e = "listen", t = "听题") => u(e, t, "sound", "listen"),
    x = new Audio(),
    H = new Audio();
  let N = 0,
    m;
  function g() {
    N++;
    x.pause();
    x.onended = null;
    x.onerror = null;
    m && ((m.innerHTML = l("sound") + m.dataset.txt), m.classList.remove("playing"), (m = null));
  }
  function U(e, ...t) {
    const n = e === m;
    if ((g(), n)) return;
    H.pause();
    m = e;
    m.dataset.txt = e.textContent;
    m.innerHTML = l("stop") + "停止";
    m.classList.add("playing");
    let a = N;
    const d = () => {
      a === N && (g(), le("朗读未能播放，请检查音频文件"));
    };
    function A() {
      if (a === N) {
        if (!t.length) return g();
        x.src = S("audio/" + t.shift() + ".mp3");
        x.onended = A;
        x.onerror = d;
        x.play().catch(d);
      }
    }
    A();
  }
  function L(e) {
    !o.fx || m || ((H.volume = 0.58), (H.src = S("audio/" + e + ".mp3")), H.play().catch(() => {}));
  }
  function oe() {
    select("#sound").innerHTML = l(o.fx ? "sound" : "mute");
    select("#sound").setAttribute("aria-label", o.fx ? "关闭音效" : "开启音效");
    select("#sound").title = o.fx ? "关闭音效" : "开启音效";
  }
  let _;
  function le(e) {
    const t = select("#toast");
    t.hidden = false;
    t.textContent = e;
    clearTimeout(_);
    _ = setTimeout(() => (t.hidden = true), 1900);
  }
  function re() {
    if (
      (g(),
      ({ mode: c, level: h } = o),
      (E = c + "-" + h),
      (i = o.runs[E] || (o.runs[E] = ae())),
      (M = h * 6 + i.order[i.pos]),
      (b = c === 1 || c === 2),
      (p = c === 2),
      b)
    )
      ((f = O.products[M]), (k = p ? f[3] - f[2] : f[2]), (j = ["item" + M]), p && j.push("paid" + f[3]));
    else if (c === 0) {
      let [e, ...t] = O.recognition[M];
      w = e;
      k = e.reduce((n, a) => n + v[a], 0);
      q = [k, ...t].map(r);
      j = [w.length === 1 ? "pick" : "sum"];
    } else {
      let e = O.exchange[M];
      w = e[0];
      q = e.slice(2, 5);
      j = ["swap" + M];
    }
    if (
      ((select("#tabs").innerHTML = J.map(
        (e, t) => `<button data-mode="${t}" aria-pressed="${c === t}">${l(te[t])}${e}</button>`,
      ).join("")),
      (select("#level").innerHTML = T[h] + l("down")),
      select("#level").setAttribute("aria-label", "选择难度，当前" + T[h]),
      (select(".arena").className = "arena " + (b ? "trade" : "quiz") + " lv" + h),
      fe(),
      b)
    ) {
      select("#tray").innerHTML =
        `<div class="total"><div>${p ? "已找" : "已选"}<strong id="cash"></strong></div><div>${u("undo", "撤销", "undo")}${u("clear", "清空", "trash")}</div></div><div id="chips"></div>`;
      const e = [7, 9, 12][h];
      select("#wallet").innerHTML =
        `<div class="headline"><h2>${l(p ? "cash" : "wallet")}${p ? "收银台" : "我的钱包"}</h2><span>点击钱币，可重复选择</span></div><div class="purse">${v
          .slice(0, e)
          .map((t, n) => `<button class="unit" aria-label="加入${B(n)}" data-add="${n}">${I(n)}</button>`)
          .join("")}</div>`;
    } else
      ((select("#tray").innerHTML =
        `<div class="pile p${w.length}">${w.map((e) => `<div class="unit" role="img" aria-label="${B(e)}">${I(e)}</div>`).join("")}</div>`),
        (select("#wallet").innerHTML =
          `<div class="headline"><h2>${l("check")}选一选</h2><span>点击正确答案</span></div><div class="answers">${i.opts.map((e, t) => `<button data-answer="${e}"><b>${"ABC"[t]}</b>${q[e]}<span></span></button>`).join("")}</div>`));
    F();
    C();
  }
  function fe() {
    if (b) {
      const [e, t, n, a] = f;
      select("#tag").innerHTML =
        `<div class="product"><img alt="" src="${S("art/item" + e + ".webp")}" fetchpriority="high"><div><h2>${t}</h2><strong>${ne(n)}</strong></div></div><div class="request">${p ? "已付 " + r(a) : "请付正好的钱"}${V()}</div>`;
    } else {
      const e = c === 0 ? (w.length === 1 ? "这是多少钱？" : "这些钱一共是多少？") : O.exchange[M][1];
      select("#tag").innerHTML = `<h2>${e}</h2>${V()}`;
    }
  }
  function F() {
    if (
      ((select("#count").innerHTML = `第 <b>${i.pos + 1}</b> / 6 题`),
      (select("#track").innerHTML = i.order
        .map((t, n) => `<i class="${n < y() ? "done" : n === i.pos ? "now" : ""}"></i>`)
        .join("")),
      (select("#stars").innerHTML = l("star") + y()),
      select("#stars").setAttribute("aria-label", "本轮获得 " + y() + " 颗星，查看记录"),
      b)
    ) {
      select("#cash").innerHTML = ne(z());
      const t = [...new Set(i.basket)];
      select("#chips").innerHTML = t.length
        ? t
            .map(
              (n) =>
                `<button data-less="${n}" class="chip n${n}" aria-label="减去一${n < 6 ? "张" : "枚"}${B(n)}"><i></i>${r(v[n])} × ${i.basket.filter((a) => a === n).length}<b>−</b></button>`,
            )
            .join("")
        : `<span>${l("bag")}${p ? "从收银台选钱，找给顾客" : "从钱包选钱，放到这里"}</span>`;
      $("[data-less],[data-add]").forEach((n) => (n.disabled = i.won));
      $("#tray [data-act]").forEach((n) => (n.disabled = i.won || !t.length));
    } else
      $("[data-answer]").forEach((t) => {
        let n = +t.dataset.answer,
          a = i.wrong.includes(n),
          d = i.won && !n;
        t.classList.toggle("wrong", a);
        t.classList.toggle("right", d);
        t.disabled = a || i.won;
        t.lastElementChild.innerHTML = a ? l("close") : d ? l("check") : "";
      });
    const e = i.pos === 5;
    if (
      ((select("#actions").innerHTML =
        `<div id="feedback" role="status" hidden></div><div class="buttons">${i.won ? u("next", e ? "查看成绩" : "下一题", e ? "star" : "next", "primary") : u("hint", "提示", "bulb", "hint") + (b ? u("submit", p ? "确认找零" : "确认付款", "check", "primary") : "")}</div>`),
      i.won)
    ) {
      let t = b
        ? p
          ? r(f[3]) + " − " + r(f[2]) + " = " + r(k)
          : "正好是 " + r(k) + "，付款成功！"
        : "答对啦！答案是 " + q[0] + "。";
      R(t, "right");
    }
  }
  function R(e, t = "tip") {
    let n = select("#feedback");
    n.hidden = false;
    n.className = t;
    n.textContent = e;
    requestAnimationFrame(() => {
      const a = select("#actions"),
        d = a.getBoundingClientRect();
      d.bottom > innerHeight &&
        d.height < innerHeight * 0.75 &&
        a.scrollIntoView({
          block: "nearest",
          behavior: "instant",
        });
    });
    select("#live").textContent = e;
  }
  function Z() {
    F();
    C();
    L("tap");
    select("#live").textContent = (p ? "已找" : "已选") + r(z());
  }
  function ce() {
    if (c === 3) return O.exchange[M][5];
    if (c === 0)
      return w.length === 1
        ? "先看面值数字，再看它旁边的单位是元、角还是分。"
        : "先把相同面值的钱合起来，再算 " + w.map((n) => r(v[n])).join(" + ") + "。";
    let e = k,
      t = [];
    for (let n = 0; n < v.length; n++) {
      const a = Math.floor(e / v[n]);
      e %= v[n];
      a && t.push(r(v[n]) + (a === 1 ? "" : " × " + a));
    }
    return (p ? r(f[3]) + " 减去 " + r(f[2]) + "。" : "") + "可以选 " + t.join(" + ") + "。";
  }
  function de(e) {
    if (i.won) return;
    if ((g(), b && z() !== k)) {
      let n = k - z();
      R((n > 0 ? "还差 " : "多了 ") + r(Math.abs(n)) + "，再试试吧。", "err");
      L("retry");
      return;
    }
    if (!b && e !== 0) {
      i.wrong.push(e);
      F();
      C();
      R("再想一想。" + ce(), "err");
      L("retry");
      return;
    }
    i.won = true;
    o.best[E] = Math.max(o.best[E] || 0, y());
    F();
    C();
    L(y() === 6 ? "crown" : "star");
    const t = select("#stars").getBoundingClientRect();
    for (let n = 0; n < 12; n++) {
      const a = document.createElement("i");
      a.className = "sparkle";
      a.style.cssText = `left:${t.left + t.width / 2}px;top:${t.top + 12}px;--dx:${Math.cos(n * 0.524) * 85}px;--dy:${Math.sin(n * 0.524) * 64}px`;
      a.innerHTML = l("star");
      document.body.appendChild(a);
      setTimeout(() => a.remove(), 850);
    }
  }
  let D;
  function G() {
    g();
    W = "";
    select("#mask").hidden = true;
    document.body.classList.remove("open");
    select("main").removeAttribute("inert");
    D &&
      D.isConnected &&
      D.focus({
        preventScroll: true,
      });
  }
  function K(e, t, n) {
    g();
    W || (D = document.activeElement);
    W = e;
    select("#modal").className = e;
    select("#modal").innerHTML =
      `<div class="dhead"><h2 id="dialogtitle">${t}</h2><button aria-label="关闭" data-act="close">${l("close")}</button></div>${n}`;
    select("#mask").hidden = false;
    document.body.classList.add("open");
    select("main").setAttribute("inert", "");
    select("#modal").scrollTop = 0;
    select("#modal").focus({
      preventScroll: true,
    });
  }
  function be() {
    K(
      "guide",
      "钱币图鉴",
      `<div class="rule"><div>1 元 = 10 角 = 100 分<br>1 角 = 10 分</div>${V("units", "听换算")}</div><div id="display"></div><div class="catalog">${v.map((e, t) => `<button data-view="${t}" aria-label="${B(t)}" class="unit">${I(t)}</button>`).join("")}</div><p class="noteText">点钱币看大图。认钱要看数字和单位，不能只看颜色。图案和大小仅供教学。分币现在较少使用。</p>`,
    );
    ue(X);
  }
  function ue(e) {
    g();
    X = e;
    $("[data-view]").forEach((t) => t.setAttribute("aria-pressed", +t.dataset.view === e));
    select("#display").innerHTML =
      `<div class="unit">${I(e)}</div><div class="detail"><h3>${B(e)}</h3>${e < 6 ? "<span>背面景物 · " + pe[e] + "</span>" : ""}<p>${me[e]}</p>${V("explain", "听讲解")}</div>`;
  }
  function ee(e = false) {
    const t = y() === 6;
    K(
      "score",
      e ? "小熊超市 · 本轮完成" : "我的星星",
      `<div class="result">${l("star")}<h3>${ie()}</h3><p>${t ? "太棒了，集齐了 6 颗星！" : "本轮收集了 " + y() + " 颗星"}</p></div><div class="records"><b>最佳成绩</b>${T.map((n) => "<span>" + n + "</span>").join("")}${J.map((n, a) => `<b>${n}</b>${T.map((d, A) => `<span>${o.best[a + "-" + A] || 0} / 6</span>`).join("")}`).join("")}</div><div class="dfoot">${t ? u("again", "再玩一轮", "back", "outline") + u("move", h < 2 ? "下一难度" : "换个玩法", "next", "primary") : u("restart", "重玩本轮", "back", "outline") + u("close", "继续游戏", "next", "primary")}</div>`,
    );
  }
  function ge() {
    K(
      "rules",
      "怎么玩？",
      `<div class="how">${["看清钱币上的数字和单位。有好几张或好几枚时，先把它们加起来。", "看商品价格，从钱包里选钱，凑好后点“确认付款”。同一种钱可以点很多次。", "用顾客付的钱减去商品价格，从收银台选出要找回的钱。", "按照问题，把一种面值换成另一种，换完后总金额要一样。"].map((e, t) => `<div>${l(te[t])}<p><b>${J[t]}${t === 3 ? V("swapRules", "听说明") : ""}</b>${e}</p></div>`).join("")}</div><p class="noteText">点已选的钱可减去一张或一枚。每题答对得 1 颗星，提示不扣星。进度保存在当前浏览器中。点星星可查看成绩或重玩。</p>${u("close", "知道啦", "", "primary")}`,
    );
  }
  function Me() {
    K(
      "levels",
      "选择难度",
      T.map(
        (e, t) =>
          `<button data-level="${t}" aria-pressed="${t === h}"><span><b>${e}</b>${["只用元，练习整数金额", "加入角，练习生活购物", "加入分，挑战精细换算"][t]}</span><span>${l("star")}${o.best[c + "-" + t] || 0} / 6</span></button>`,
      ).join("") + '<p class="noteText">每种玩法和难度单独保存进度。星星表示该难度的最佳成绩。</p>',
    );
  }
  function Q(e = false) {
    G();
    re();
    L("sail");
    e && window.scrollTo(0, 0);
  }
  const we = {
    guide: be,
    rules: ge,
    swapRules: (e) => U(e, "swap"),
    levels: Me,
    close: G,
    score: () => ee(),
    explain: (e) => U(e, "money" + X),
    units: (e) => U(e, "guide"),
    listen: (e) => U(e, ...j),
    sound: () => {
      o.fx = !o.fx;
      oe();
      C();
      H.pause();
      L("tap");
      le(o.fx ? "操作音效已开启" : "已关闭音效，仍可听题");
    },
    undo: () => {
      i.basket.pop();
      Z();
    },
    clear: () => {
      i.basket = [];
      Z();
    },
    hint: () => {
      L("tap");
      R(ce());
    },
    submit: () => de(),
    next: () => {
      if (i.pos === 5) return ee(true);
      Object.assign(i, {
        pos: i.pos + 1,
        won: false,
        basket: [],
        wrong: [],
        opts: Y([0, 1, 2]),
      });
      Q(true);
    },
    restart: () =>
      K(
        "restart",
        "重新开始本轮？",
        `<p>将清空“${ie()}”的本轮进度，最佳成绩会保留。</p><div class="dfoot">${u("close", "取消", "", "outline")}${u("again", "重新开始", "", "primary")}</div>`,
      ),
    again: () => {
      o.runs[E] = ae(true);
      Q(true);
    },
    move: () => {
      h === 2 && (o.mode = (c + 1) % 4);
      o.level = (h + 1) % 3;
      Q(true);
    },
  };
  document.addEventListener("click", (e) => {
    if (e.target === select("#mask")) return G();
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const n = t.dataset;
    if ("mode" in n) +n.mode !== c && ((o.mode = +n.mode), Q(true));
    else if ("level" in n) ((o.level = +n.level), Q(true));
    else if ("view" in n) ue(+n.view);
    else if ("add" in n) {
      const a = +n.add;
      i.basket.push(a);
      Z();
      const d = select('[data-less="' + a + '"]');
      d && ((select("#chips").scrollTop = d.offsetTop), d.classList.add("pop"));
    } else
      "less" in n
        ? (i.basket.splice(i.basket.lastIndexOf(+n.less), 1), Z())
        : "answer" in n
          ? de(+n.answer)
          : n.act && we[n.act](t);
  });
  document.addEventListener("keydown", (e) => {
    if (W) {
      if (e.key === "Escape") return G();
      if (e.key === "Tab") {
        let t = $("#modal button"),
          n = t[0],
          a = t.at ? t.at(-1) : t[t.length - 1];
        e.shiftKey && [n, select("#modal")].includes(document.activeElement)
          ? (a.focus(), e.preventDefault())
          : !e.shiftKey && document.activeElement === a && (n.focus(), e.preventDefault());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (g(), H.pause());
  });
  $("[data-icon]").forEach((e) => e.insertAdjacentHTML("afterbegin", l(e.dataset.icon)));
  oe();
  re();
})();
