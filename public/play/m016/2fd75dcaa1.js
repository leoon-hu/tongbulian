(() => {
  const De = [
      [
        [12, 3, 0],
        [8, 2, 1],
        [12, 4, 2],
        [15, 3, 3],
        [16, 4, 4],
        [18, 3, 0],
      ],
      [
        [10, 2, 0],
        [12, 4, 1],
        [15, 5, 2],
        [18, 3, 3],
        [20, 5, 4],
        [24, 4, 0],
      ],
      [
        [18, 6],
        [24, 3],
        [35, 5],
        [42, 7],
        [56, 8],
        [81, 9],
      ],
      [
        [7, 2],
        [14, 4],
        [23, 5],
        [34, 6],
        [45, 7],
        [62, 8],
      ],
      [
        [84, 4],
        [96, 3],
        [126, 3],
        [248, 4],
        [408, 4],
        [618, 6],
      ],
      [
        [96, 12],
        [156, 13],
        [360, 24],
        [432, 18],
        [875, 25],
        [936, 36],
      ],
      [
        [6.4, 2],
        [7.5, 5],
        [1.2, 4],
        [3.6, 0.6],
        [4.8, 1.2],
        [0.72, 0.9],
      ],
      [
        [
          [1, 2],
          [2, 1],
        ],
        [
          [2, 3],
          [4, 1],
        ],
        [
          [3, 4],
          [1, 2],
        ],
        [
          [2, 5],
          [4, 5],
        ],
        [
          [4, 1],
          [2, 3],
        ],
        [
          [5, 6],
          [5, 12],
        ],
      ],
      [
        [24, 6, "24块饼干，每盒6块，能装几盒？", "盒", "exact"],
        [36, 4, "4个同价蛋糕共36元，每个多少元？", "元", "exact"],
        [19, 4, "19块饼干，每盒4块，能装满几盒？", "盒", "floor"],
        [19, 4, "19个面包，每袋最多装4个，至少要几袋？", "袋", "ceil"],
        [45, 3, "3天卖45盒，平均每天卖几盒？", "盒", "exact"],
        [4.5, 0.5, "4.5升牛奶，每瓶0.5升，能装几瓶？", "瓶", "exact"],
      ],
    ],
    E = [
      "./art/a5e4e2ef6d.webp",
      "./art/52cea16730.webp",
      "./art/90185b7b8f.webp",
      "./art/ed3fe33f96.webp",
      "./art/0c3bfd39a4.webp",
      "./art/0ac9d2d859.webp",
      "./art/5a750c7d44.webp",
      "./art/2739469fb4.webp",
      "./art/826cc119d9.webp",
      "./art/f47ea6fd2a.webp",
      "./art/fcc8611b57.webp",
      "./art/490a6697a2.webp",
      "./art/0a753e41eb.webp",
      "./art/5e55656d5f.webp",
      "./art/52da251f0e.webp",
      "./art/78e062017c.webp",
    ],
    ze = [
      "./audio/d01.mp3",
      "./audio/d02.mp3",
      "./audio/d03.mp3",
      "./audio/d04.mp3",
      "./audio/d05.mp3",
      "./audio/d06.mp3",
      "./audio/d07.mp3",
      "./audio/d08.mp3",
      "./audio/d09.mp3",
      "./audio/d10.mp3",
      "./audio/d11.mp3",
      "./audio/d12.mp3",
      "./audio/d13.mp3",
      "./audio/d14.mp3",
      "./audio/d15.mp3",
      "./audio/d16.mp3",
      "./audio/d17.mp3",
      "./audio/d18.mp3",
      "./audio/d19.mp3",
      "./audio/d20.mp3",
      "./audio/d21.mp3",
      "./audio/d22.mp3",
      "./audio/d23.mp3",
      "./audio/d24.mp3",
      "./audio/d25.mp3",
      "./audio/d26.mp3",
      "./audio/d27.mp3",
      "./audio/d28.mp3",
      "./audio/d29.mp3",
      "./audio/d30.mp3",
      "./audio/d31.mp3",
      "./audio/d32.mp3",
      "./audio/d33.mp3",
      "./audio/d34.mp3",
      "./audio/d35.mp3",
      "./audio/d36.mp3",
      "./audio/d37.mp3",
      "./audio/d38.mp3",
      "./audio/d39.mp3",
      "./audio/d40.mp3",
      "./audio/d41.mp3",
      "./audio/d42.mp3",
      "./audio/d43.mp3",
      "./audio/d44.mp3",
      "./audio/d45.mp3",
      "./audio/d46.mp3",
      "./audio/d47.mp3",
      "./audio/d48.mp3",
      "./audio/d49.mp3",
      "./audio/d50.mp3",
      "./audio/d51.mp3",
      "./audio/d52.mp3",
      "./audio/d53.mp3",
      "./audio/d54.mp3",
    ],
    He = {
      tap: "./audio/fx/tap.mp3",
      star: "./audio/fx/star.mp3",
      sail: "./audio/fx/sail.mp3",
      retry: "./audio/fx/retry.mp3",
      crown: "./audio/fx/crown.mp3",
      shore: "./audio/fx/shore.mp3",
    },
    p = (e) => document.querySelector(e),
    j = p("main"),
    Ee = p("header"),
    L = p("dialog"),
    te = p("#note"),
    he = {
      star: '<path fill="#ffcb25" stroke="#ee8c14" d="M10.6 3a1.55 1.55 0 0 1 2.8 0l2.1 4.55 5.1.65a1.55 1.55 0 0 1 .9 2.65l-3.8 3.6.95 5.1a1.55 1.55 0 0 1-2.3 1.58L12 18.65l-4.35 2.48a1.55 1.55 0 0 1-2.3-1.58l.95-5.1-3.8-3.6a1.55 1.55 0 0 1 .9-2.65l5.1-.65Z"/><path stroke="white" d="m11 8 1-2"/>',
      volume:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
      silent: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      fs: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
      shrink: '<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4.2 2.5Q12 12.6 12 14m0 3v.1"/>',
      back: '<path d="m14 5-7 7 7 7"/>',
      next: '<path d="m10 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12m0-12L6 18"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',
      book: '<g transform="rotate(-10 12 12)" stroke="#9450d5"><rect x="4" y="2" width="16" height="20" rx="3" fill="#bb83ff"/><path d="M20 18H7a2 2 0 0 0 0 4h13Z" fill="#fff"/><path fill="#ffeb85" stroke="#fff4bd" d="m12 5 1.1 2.7 3 .2-2.2 2 .6 3L12 11.3l-2.5 1.6.6-3-2.2-2 3-.2Z"/></g>',
      pencil:
        '<g transform="rotate(9 12 12)" stroke="#dc782a"><rect width="15" height="19" x="4" y="3" rx="3" fill="#ffbb3c"/><path stroke="#fff" d="M8 8h6m-6 4h4"/><path d="m11 20 1-5 7-8 4 3-8 9Z" fill="#ff796a" stroke="#b65139"/></g>',
      trophy:
        '<path d="M6 6H2q1 8 6 7m10-7h4q-1 8-6 7M12 15v5m-4 1h8" stroke="#df8622"/><path fill="#ffce29" stroke="#df8622" d="M5 3h14q0 13-7 13T5 3Z"/><path d="M8 6q0 3 1 4" stroke="white"/>',
      loop: '<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
      flag: '<path d="M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
    };
  function f(e) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${he[e]}</svg>`;
  }
  function g(e, t = "") {
    return `<img class="${t}" alt="" src="${E[e]}" draggable="false">`;
  }
  function r(e, t, i = "", n = "", o = "") {
    return `<button type="button" class="${i}" data-do="${e}" ${n ? `aria-label="${n}" title="${n}"` : ""} ${o}>${t}</button>`;
  }
  function Z(e, t, i) {
    return r(e, f(t), "circle", i);
  }
  Object.assign(he, {
    map: '<path d="m2 6 7-3 7 3 6-3v15l-6 3-7-3-7 3Z" fill="#fcdf9e" stroke="#d47e22" stroke-width="1.5"/><path stroke-width="1.4" stroke="#d89648" d="M9 3v15M16 6v15"/><path d="M13 16q-8-7-5-11c2-4 8-4 10 0q3 4-5 11" stroke="#c64b2d" stroke-width="1.2" fill="#ff6c3d"/><circle cx="13" cy="7" r="2.3" fill="white" stroke="none"/>',
    duel: '<path fill="#5bc1eb" stroke="#3382bc" stroke-width="1.2" d="M2 4h5l14 15-3 3L3 8Z"/><path d="m21 14-8 8" stroke="#e48b32" stroke-width="2.4"/><path fill="#ff7451" stroke="#e95839" stroke-width="1.2" d="M22 4h-5L3 19l3 3L21 8Z"/><path d="m3 14 8 8" stroke="#ffb833" stroke-width="2.4"/>',
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    skip: '<path d="M3 6v12l9-6Zm12 0v12l7-6Z" fill="currentColor" stroke-width="1.5"/>',
  });
  const $ = (e) =>
    Array.from(
      {
        length: e,
      },
      (t, i) => i,
    );
  function be(e) {
    const t = [...e];
    for (let i = t.length - 1; i > 0; i--) {
      const n = Math.floor(Math.random() * (i + 1));
      [t[i], t[n]] = [t[n], t[i]];
    }
    return t;
  }
  const $e = "tbl.division.bakery.1",
    ae = [
      "平均分一分",
      "按份装盒",
      "口诀速算",
      "有余数除法",
      "一位数除法",
      "两位数除法",
      "小数除法",
      "分数除法",
      "生活应用",
    ],
    R = ["入门 · 分一分", "进阶 · 算一算", "挑战 · 灵活用"],
    ve = [7, 13, 8, 9, 10, 11, 3, 6, 14],
    Xe = ["饼干", "甜甜圈", "草莓", "蛋糕", "马卡龙"],
    Be = ["块", "个", "颗", "个", "个"],
    ie = ["小兔", "小熊", "小猫", "熊猫"],
    X = $(9).map((e) => $(6).map((t) => e * 6 + t)),
    F = (e) => Math.floor(e / 6),
    Oe = (e) => De[F(e)][e % 6],
    B = (e) => c.stars.includes(e),
    x = (e) => X[e].filter(B).length,
    re = () => ({
      stars: [],
      first: [],
      helped: [],
      miss: [],
      sound: true,
      cursor: 0,
    });
  let c = re(),
    ue = false,
    M,
    s,
    pe,
    y = null;
  try {
    const e = JSON.parse(localStorage.getItem($e));
    e &&
      [e.stars, e.first, e.miss].every(Array.isArray) &&
      Number.isInteger(e.cursor) &&
      e.cursor >= 0 &&
      e.cursor < 54 &&
      (c = {
        ...re(),
        ...e,
      });
  } catch {}
  function Q(e) {
    te.textContent = e;
    clearTimeout(pe);
    te.classList.add("show");
    pe = setTimeout(() => te.classList.remove("show"), 1900);
  }
  function T() {
    try {
      localStorage.setItem($e, JSON.stringify(c));
    } catch {
      ue || ((ue = true), Q("本机浏览器限制了存储，进度仅在本页面内保留"));
    }
  }
  const A = new Audio(),
    z = new Audio();
  function w(e) {
    c.sound && ((z.src = He[e]), (z.volume = 0.46), z.play().catch(() => {}));
  }
  function q() {
    var e;
    A.pause();
    (e = p(".reading")) == null || e.classList.remove("reading");
  }
  function Ce(e, t) {
    const i = t.classList.contains("reading");
    if ((q(), i)) return;
    A.src = ze[e];
    t.classList.add("reading");
    const n = () => t.classList.remove("reading");
    A.onended = n;
    A.play().catch((o) => {
      n();
      o.name !== "AbortError" && Q("录音暂时无法播放，可以直接看文字");
    });
  }
  function ge() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (p("#burst").innerHTML = $(27)
        .map(
          (e) =>
            `<i style="left:${Math.random() * 100}%;--t:${Math.random() * 0.48}s;--x:${Math.random() * 220 - 110}px">${f("star")}</i>`,
        )
        .join(""));
  }
  function P() {
    L.open && L.close();
    q();
  }
  function S(e, t) {
    q();
    L.innerHTML = `<div class="cap"><h2 id="ttl">${e}</h2>${Z("close", "close", "关闭")}</div><div class="inner">${t}</div>`;
    L.open || L.showModal();
    L.scrollTop = 0;
  }
  function O() {
    Ee.innerHTML =
      r(
        "album",
        f("star") + "<b>" + c.stars.length + "</b><small>/ 54</small>",
        "counter",
        "我的星星和奖状",
      ) +
      `<div class="tools">${Z("sound", c.sound ? "volume" : "silent", c.sound ? "关闭游戏音效" : "开启游戏音效")}${Z("how", "help", "玩法说明")}${document.fullscreenEnabled ? Z("fs", document.fullscreenElement ? "shrink" : "fs", document.fullscreenElement ? "退出全屏" : "全屏展示") : ""}</div>`;
    p("nav").innerHTML =
      r("map", f("map") + "选关") +
      r("teams", f("duel") + "双人赛") +
      r("book", f("book") + "错题本" + (c.miss.length ? `<sup>${c.miss.length}</sup>` : ""));
  }
  function Ye() {
    S(
      "甜品屋怎么玩",
      `<div class="welcome">${g(3)}<p>小店长，快来帮客人分甜点！每答对一道新题，就会得到一颗星星。</p></div>
 <ul><li><b>平均分一分</b>　点盘子或拖动甜点，每次放一个。点“分一轮”，所有客人各得一个。</li>
 <li><b>按份装盒</b>　选出每盒需要的数量，再点“装一盒”。</li>
 <li><b>算一算</b>　有余数时，商和余数都要填。竖式题从高位开始，跟着提示写商。</li>
 <li><b>遇到困难</b>　先看提示，也可以打开解析。复习时独立答对就能移出错题本。</li></ul>
 <p class="muted">题目可以点读。关闭游戏音效不影响点读。单人学习进度保存在本机浏览器。</p>${r("close", "开店啦", "mainBtn full")}`,
    );
  }
  function Ze() {
    S(
      "甜品屋关卡",
      `<p class="muted">每关 6 题，可自由选关。再次进入未通关的关卡，可以接着完成剩下的题。</p>
 ${R.map(
   (e, t) =>
     `<h3>${e}</h3><div class="levels">${$(3)
       .map((i) => {
         const n = t * 3 + i;
         return r(
           "level:" + n,
           g(ve[n]) +
             `<b>${ae[n]}</b><small>${f(x(n) === 6 ? "ok" : "star")} ${x(n)} / 6</small><i>${n + 1}</i>`,
           n === F(c.cursor) ? "current" : "",
         );
       })
       .join("")}</div>`,
 ).join("")}
 ${r("album", f("trophy") + "星星与奖状", "link full")}`,
    );
  }
  function Ae() {
    const e = c.stars.length;
    S(
      "我的甜品屋",
      `<div class="stats"><div>${f("star")}<b>${e} / 54</b>收集星星</div><div>${f("trophy")}<b>${$(9).filter((t) => x(t) === 6).length} / 9</b>完成关卡</div></div>
 <p class="muted">有 ${c.first.length} 题第一次就独立答对。点亮每一排的 18 颗星，可以领取相应的奖状。</p>
 <div class="list">${R.map((t, i) => {
   const n = $(3).reduce((d, l) => d + x(i * 3 + l), 0),
     o = n === 18;
   return r(
     o ? "cert:" + i : "level:" + (i * 3 + $(3).find((d) => x(i * 3 + d) < 6)),
     g([7, 10, 15][i]) + `<b>${t}</b><span>${o ? "领奖状" : n + " / 18"}</span>` + f("next"),
   );
 }).join("")}</div>
 ${e === 54 ? r("cert:3", f("trophy") + "领取全能店长奖状", "mainBtn full") : ""}
 <div class="row">${r("map", "选择关卡", "link")}${r("clear", "重置进度", "link dim")}</div>`,
    );
  }
  function we() {
    S(
      "错题本",
      c.miss.length
        ? `<p>还有 ${c.miss.length} 道题等你练习。</p><p class="muted">每次最多复习 6 题。复习时一次独立答对，题目就会移出错题本。</p>
 <div class="list">${ae
   .map((e, t) => {
     const i = c.miss.filter((n) => F(n) === t).length;
     return i ? r("review:" + t, g(ve[t]) + `<b>${e}</b><span>${i} 题</span>` + f("next")) : "";
   })
   .join("")}</div>${r("review", "开始复习", "mainBtn full")}`
        : `<div class="empty">${g(5)}<h3>暂时没有错题</h3><p>单人答错或直接看解析的题目会自动收到这里。</p>${r("close", "知道了", "mainBtn")}</div>`,
    );
  }
  function Ve() {
    S(
      "双人接单赛",
      `<div class="welcome">${g(4)}<p>红蓝两队轮流接单，在同一台设备上玩。每队各 3 题，每关各 1 题。</p></div>
 <p class="muted">答对得 1 分，每题一次机会。双方可以点读题目。比赛不影响单人进度。</p><div class="list">${R.map((e, t) => r("duel:" + t, g([7, 10, 15][t]) + `<b>${e}</b><span>第 ${t * 3 + 1}～${t * 3 + 3} 关</span>` + f("next"))).join("")}</div>`,
    );
  }
  function J(e, t, i = 0) {
    P();
    M = {
      mode: e,
      ids: t,
      index: i,
      n: 0,
      right: 0,
      fresh: 0,
      pts: [0, 0],
    };
    ye();
  }
  function fe(e, t = false) {
    const i = X[e].filter((n) => !B(n));
    J("solo", t || !i.length ? X[e] : i, e);
  }
  function ne() {
    const e = F(c.cursor),
      t = X[e],
      i = t.filter((d) => !B(d)),
      n = i.length ? i : t,
      o = Math.max(0, n.indexOf(c.cursor));
    J("solo", n.slice(o).concat(n.slice(0, o)), e);
  }
  function Qe(e) {
    const t = c.miss.filter((i) => e === undefined || F(i) === e).slice(0, 6);
    t.length ? J("review", t) : we();
  }
  function Pe(e) {
    J(
      "pk",
      $(3).flatMap((t) => be(X[e * 3 + t]).slice(0, 2)),
      e,
    );
  }
  const k = () => M.mode === "pk";
  function ye() {
    q();
    O();
    const { n: e, ids: t, mode: i } = M,
      n = t[e],
      o = F(n),
      d = Oe(n),
      [l, u, a, h, m] = d;
    s = {
      id: n,
      l: o,
      a: l,
      b: u,
      row: d,
      food: a,
      used: [],
      pick: [],
      packages: 0,
      errors: 0,
      hint: false,
      over: false,
      phase: 0,
      piles: Array.from(
        {
          length: o === 0 ? u : 0,
        },
        () => 0,
      ),
    };
    o !== 7 &&
      ((s.rest = o === 6 ? 0 : l % u),
      (s.quot = o === 6 ? Number((l / u).toFixed(5)) : Math.floor(l / u)),
      (s.correct = m === "ceil" ? Math.ceil(l / u) : s.quot));
    o < 2 && ((s.name = Xe[a]), (s.unit = Be[a]));
    (o === 4 || o === 5) && (s.steps = nt(l, u));
    o === 7 && (s.correct = D(l[0] * u[1], l[1] * u[0]));
    i === "solo" && ((c.cursor = n), T());
    p("#shop").className = o === 0 ? "share" : "work";
    o === 0 ? Ge() : o === 1 ? tt() : We();
    window.scrollTo(0, 0);
  }
  function U() {
    const { mode: e, n: t, ids: i, pts: n } = M,
      o = k(),
      d = o ? "双人赛" : e === "review" ? "错题复习" : "第 " + (s.l + 1) + " 关",
      l = i.map((u, a) => `<i class="${a === t ? "active" : a < t ? "past" : ""}"></i>`).join("");
    return `<div class="badge">${r("map", d + f("down"), "chapter")}<b>${ae[s.l]}</b><span class="dots">${l}</span><small>${t + 1} / ${i.length}</small></div>${o ? `<div class="match"><span class="${t % 2 ? "" : "now"}">红队 ${n[0]}</span>${t % 2 ? "蓝队" : "红队"}接单<span class="${t % 2 ? "now" : ""}">蓝队 ${n[1]}</span></div>` : ""}`;
  }
  const W = () => r("say", f("volume"), "say", "朗读题目"),
    V = '<div class="msg" role="status"></div>';
  function Ke() {
    return k()
      ? r("leave", "结束比赛", "link")
      : r("hint", f("bulb") + "提示", "hint") + r("answer", "看解析", "link");
  }
  function v(e, t = false) {
    const i = p(".msg");
    i.classList.toggle("bad", t);
    i.innerHTML = e;
  }
  function ke() {
    !k() && !c.helped.includes(s.id) && (c.helped.push(s.id), T());
  }
  function de() {
    s.errors++;
    ke();
    !k() && ((c.miss = c.miss.filter((e) => e !== s.id)), c.miss.push(s.id), T(), O());
  }
  function G(e, t) {
    if (!s.over) {
      if (e || k()) return _(e);
      de();
      w("retry");
      v(t, true);
    }
  }
  function _(e, t = false) {
    if (s.over) return;
    s.over = true;
    q();
    const { mode: i, pts: n, n: o, ids: d } = M,
      l = e && !B(s.id) && !k(),
      u = e && !s.errors && !s.hint;
    k()
      ? e && n[o % 2]++
      : (t && de(),
        l && (c.stars.push(s.id), M.fresh++),
        u &&
          (M.right++,
          !c.helped.includes(s.id) && !c.first.includes(s.id) && c.first.push(s.id),
          i === "review" && (c.miss = c.miss.filter((b) => b !== s.id))),
        i === "solo" && (c.cursor = d[o + 1] ?? $(54).find((b) => !B(b)) ?? 0),
        T(),
        O());
    e ? (w("star"), ge()) : w(t ? "tap" : "retry");
    const a = t
        ? "一起来看解析"
        : k()
          ? e
            ? (o % 2 ? "蓝队" : "红队") + "得 1 分"
            : "再接再厉！"
          : l
            ? "答对啦，星星 +1"
            : "答对啦！",
      h = o === d.length - 1 ? "查看成绩" : k() ? (o % 2 ? "交给红队" : "交给蓝队") : "下一题";
    p("#shop").className = "work";
    const m = s.l < 2 ? xe() : s.steps ? Ie(s.steps.length) : "";
    j.innerHTML = `<section class="card result">${U()}<h2>${e ? f("star") : ""}${a}</h2>${m}
 <div class="equation answer">${qe(true)}</div>
 <div class="explain">${ot()}</div>${t ? '<p class="muted">已收入错题本，复习时一次独立答对就能移出。</p>' : ""}
 <div class="row">${W()}${r("next", h + f("next"), "mainBtn")}</div></section>`;
    window.scrollTo(0, 0);
  }
  function Re() {
    s.over && (++M.n < M.ids.length ? ye() : Je());
  }
  function Je() {
    q();
    w("crown");
    ge();
    const {
        mode: e,
        index: t,
        pts: [i, n],
        ids: o,
        right: d,
        fresh: l,
      } = M,
      u = k(),
      a = e === "solo",
      h = c.stars.length === 54,
      m = Math.floor(t / 3),
      b = a && $(3).every((Fe) => x(m * 3 + Fe) === 6),
      C = u
        ? i === n
          ? "平分秋色！"
          : i > n
            ? "红队胜利！"
            : "蓝队胜利！"
        : a
          ? x(t) === 6
            ? "第 " + (t + 1) + " 关通过啦！"
            : "本轮练习完成！"
          : "复习完成！",
      Y = u ? "红队 " + i + " 分　蓝队 " + n + " 分" : "本轮一次独立答对 " + d + " / " + o.length + " 题",
      je = u
        ? r("duel:" + t, "再赛一轮", "mainBtn")
        : a
          ? x(t) < 6
            ? r("level:" + t, "补齐本关", "mainBtn")
            : t < 8
              ? r("level:" + (t + 1), "下一关" + f("next"), "mainBtn")
              : r("map", "选择关卡", "mainBtn")
          : r(c.miss.length ? "book" : "back", c.miss.length ? "继续复习" : "返回闯关", "mainBtn");
    j.innerHTML = `<section class="card final">${g(15)}<h2>${C}</h2><p>${Y}</p>${u ? "" : `<p>${f("star")} 本轮收集 ${l} 颗新星星</p>`}
 ${b || (!u && h) ? r("cert:" + (h ? 3 : m), f("trophy") + "领取奖状", "link") : ""}
 <div class="row">${je}${a ? r("again", "再来一次", "quiet") : u ? r("back", "返回闯关", "quiet") : ""}</div></section>`;
  }
  function Ue() {
    if (s.over) return;
    ke();
    s.hint = true;
    const { l: e, a: t, b: i } = s;
    if (e === 1 && !s.phase) return v("每盒放 " + i + " 个。先点选 " + i + " 个甜点，再点“装一盒”。");
    if (e < 3) return v("想一想，" + i + " 乘几等于 " + t + "？");
    if (e === 3) return v("找一个最接近 " + t + " 又不超过它的 " + i + " 的倍数。余数要比 " + i + " 小。");
    if (s.steps) return v("看 " + s.steps[s.used.length].top + " 里面最多有几个 " + i + "，不够分时商写 0。");
    if (e === 6)
      return v(
        i % 1
          ? "把除数的小数点移到末尾，被除数的小数点也要向右移相同的位数。"
          : "整数部分不够除时，先在商的个位写 0。商的小数点要与被除数的小数点对齐。",
      );
    if (e === 7) return v("除以一个不为 0 的数，可以改成乘这个数的倒数。");
    v(
      s.row[4] === "ceil"
        ? "剩下的面包也要装进袋子。"
        : s.row[4] === "floor"
          ? "题目问的是装满的盒数，最后不满一盒不算。"
          : "找到总量，再看是平均分了几份，还是每份是多少。",
    );
  }
  function H(e = 1, t = "") {
    return $(e)
      .map(() => g(s.food + 7, t))
      .join("");
  }
  function Ge() {
    const { a: e, b: t, name: i, unit: n } = s;
    j.innerHTML = `<section class="ticket">${U()}<div class="order"><h2><em>${e}</em> ${n}${i}，平均分给 <em>${t}</em> 位客人</h2>${W()}</div>
 <p id="tipline" role="status"></p></section>
 <div class="guests g${t}">${$(t)
   .map(
     (o) => `<div class="guest">
 ${r("give:" + o, g(3 + o, "animal") + '<span class="plate"></span><span class="qty"></span>', "target", "分给" + ie[o], `data-guest="${o}"`)}
 ${r("minus:" + o, "−", "minus", "从" + ie[o] + "收回一个")}</div>`,
   )
   .join("")}</div>
 <div class="tray"><div class="trayBar"><span id="left"></span>${r("undo", f("back") + "撤回", "tiny") + r("clearTray", f("loop") + "重分", "tiny")}</div><div class="treats"></div></div>
 <div class="orderBtns">${r("each", "分一轮", "aqua") + r("verify", "检查分法" + f("ok"), "mainBtn")}</div>`;
    N();
  }
  const K = () => s.a - s.piles.reduce((e, t) => e + t, 0);
  function N(e = "") {
    const t = K();
    document.querySelectorAll(".guest").forEach((i, n) => {
      const o = s.piles[n],
        d = i.querySelector(".plate");
      d.innerHTML = o ? (o <= 6 ? H(o) : H() + "<b>×" + o + "</b>") : "<span>+</span>";
      d.dataset.size = o;
      i.querySelector(".qty").innerHTML = o + " " + s.unit;
      i.querySelector(".minus").hidden = !o;
      i.querySelector(".target").setAttribute("aria-label", ie[n] + "已有" + o + s.unit + "，点一下再分一个");
    });
    p("#left").innerHTML = "还剩 <b>" + t + "</b> " + s.unit;
    p(".treats").className = "treats " + (s.a > 12 ? "dense" : "");
    p(".treats").innerHTML = t ? H(t, "piece") : "<span>分完啦，检查一下吧！</span>";
    p('[data-do="each"]').disabled = t < s.b;
    for (const i of ["undo", "clearTray"]) p('[data-do="' + i + '"]').disabled = !s.used.length;
    p("#tipline").textContent =
      e || (t ? "点盘子或拖动" + s.name + "，让每人分得一样多。" : "每位客人分到的数量一样吗？");
    p("#tipline").classList.toggle("bad", !!e);
  }
  function oe(e) {
    if (K() < e.length) {
      N("已经分完啦，点减号可以收回。");
      return;
    }
    s.used.push([...s.piles]);
    e.forEach((t) => s.piles[t]++);
    N();
    w("sail");
    for (const t of e) {
      const i = document.querySelectorAll(".plate")[t];
      i.animate &&
        !matchMedia("(prefers-reduced-motion:reduce)").matches &&
        i.animate(
          [
            {
              scale: 1,
            },
            {
              scale: 1.11,
            },
            {
              scale: 1,
            },
          ],
          {
            duration: 240,
          },
        );
    }
  }
  function _e(e) {
    s.piles[e] < 1 || (s.used.push([...s.piles]), s.piles[e]--, N());
  }
  function et() {
    if (K()) {
      N("还有 " + K() + " " + s.unit + "没分完，请把它们都分出去。");
      w("retry");
      return;
    }
    if (!s.piles.every((e) => e === s.quot)) {
      if (k()) return _(false);
      de();
      w("retry");
      N("数量还不一样。点减号收回多的，再分给少的。");
      return;
    }
    Me();
  }
  function Me() {
    s.phase = 1;
    w("shore");
    p("#shop").className = "work";
    We();
  }
  function tt() {
    j.innerHTML = `<section class="card pack">${U()}
 <div class="order"><h2>${s.a} ${s.unit}${s.name}，每盒装 ${s.b} ${s.unit}</h2>${W()}</div><p>点选甜点，再点“装一盒”。</p>
 <div class="packed"></div><div class="candyGrid"></div><div class="selection"></div>${V}
 <div class="row">${r("clearPick", "重选", "quiet") + r("wrap", "装一盒", "mainBtn")}</div></section>`;
    Le();
  }
  function Le() {
    const e = s.a - s.packages * s.b;
    p(".packed").innerHTML = s.packages ? g(13).repeat(s.packages) : "<span>装好的礼盒放这里</span>";
    p(".candyGrid").innerHTML = $(e)
      .map((t) => r("pick:" + t, H(), "candy", "第" + (t + 1) + "个甜点", 'aria-pressed="false"'))
      .join("");
    le();
  }
  function le() {
    document.querySelectorAll(".candy").forEach((e, t) => {
      e.setAttribute("aria-pressed", String(s.pick.includes(t)));
    });
    p(".selection").innerHTML = `本盒已选 <b>${s.pick.length}</b> / ${s.b} ${s.unit}`;
  }
  function st(e) {
    s.pick.includes(e) ? (s.pick = s.pick.filter((t) => t !== e)) : s.pick.push(e);
    le();
    v("");
  }
  function it() {
    if (!s.pick.length) {
      v("请先点选甜点。");
      return;
    }
    if (s.pick.length !== s.b) {
      G(false, "这一盒需要 " + s.b + " " + s.unit + "，现在选了 " + s.pick.length + " " + s.unit + "。");
      return;
    }
    if ((s.packages++, (s.pick = []), w("sail"), s.packages === s.quot)) return Me();
    v("");
    Le();
  }
  function xe() {
    const { l: e, quot: t, b: i } = s,
      n = e === 0 ? i : t,
      o = e === 0 ? t : i;
    return `<div class="model" style="--many:${n}">${$(n)
      .map((d) => `<div>${g(e === 0 ? d + 3 : 13)}<span>${H(o)}</span></div>`)
      .join("")}</div>`;
  }
  function ce(e) {
    var n, o;
    if (!y || y.id !== e.pointerId) return;
    const t = y.ghost;
    t.style.left = e.clientX + "px";
    t.style.top = e.clientY + "px";
    const i =
      (n = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : n.closest("[data-guest]");
    i !== y.zone &&
      ((o = y.zone) == null || o.classList.remove("hot"), i == null || i.classList.add("hot"), (y.zone = i));
  }
  function Se(e, t = false) {
    if (!y || y.id !== e.pointerId) return;
    ce(e);
    const { ghost: i, zone: n } = y;
    y = null;
    i.remove();
    n == null || n.classList.remove("hot");
    !t && n
      ? oe([+n.dataset.guest])
      : t || (p("#tipline").textContent = "把" + s.name + "拖到盘子里，或直接点盘子。");
  }
  document.addEventListener("pointerdown", (e) => {
    var n;
    const t = e.target.closest(".piece");
    if (!t || y || e.button !== 0) return;
    e.preventDefault();
    const i = t.cloneNode();
    i.className = "dragged";
    document.body.appendChild(i);
    y = {
      ghost: i,
      id: e.pointerId,
    };
    (n = t.setPointerCapture) == null || n.call(t, e.pointerId);
    ce(e);
  });
  document.addEventListener("pointermove", ce);
  document.addEventListener("pointerup", (e) => Se(e));
  document.addEventListener("pointercancel", (e) => Se(e, true));
  function Ne(e, t) {
    return t ? Ne(t, e % t) : e;
  }
  function D(e, t) {
    const i = Ne(e, t);
    return t === i ? String(e / i) : e / i + "/" + t / i;
  }
  function I(e) {
    const [t, i] = String(e).split("/");
    return !i || i === "1"
      ? t
      : `<span class="frac" aria-label="${i}分之${t}"><span>${t}</span><span>${i}</span></span>`;
  }
  function nt(e, t) {
    let i = [],
      n = 0,
      o = String(e);
    for (let d = 0; d < o.length; d++) {
      const l = n * 10 + Number(o[d]);
      if (!i.length && l < t && d < o.length - 1) {
        n = l;
        continue;
      }
      const u = Math.floor(l / t);
      n = l - u * t;
      i.push({
        top: l,
        digit: u,
        sub: u * t,
        rem: n,
        col: d,
      });
    }
    return i;
  }
  const se = (e) => [...String(e)].map((t) => `<i>${t}</i>`).join("");
  function Ie(e) {
    const { a: t, b: i, steps: n } = s,
      o = String(t),
      d = n
        .map(
          (u, a) =>
            `<span class="dv ${a === e ? "focus" : ""}" style="grid-column:${u.col + 2};grid-row:1">${a < e ? u.digit : a === e ? "?" : ""}</span>`,
        )
        .join("");
    let l = "";
    n.slice(0, e).forEach((u, a) => {
      const h = 2 + (a === 0 ? 0 : u.col - String(u.top).length + 1),
        m = u.col + 3,
        b = n[a + 1];
      if (
        ((l += `<span class="subtr" style="grid-column:${h}/${m};grid-row:${a * 2 + 3}">${se(u.sub)}</span>`),
        b || a === n.length - 1)
      ) {
        const C = b ? b.top : u.rem,
          Y = b ? m + 1 : m;
        l += `<span class="partial ${a === e - 1 ? "lit" : ""}" style="grid-column:${Y - String(C).length}/${Y};grid-row:${a * 2 + 4}">${se(C)}</span>`;
      }
    });
    return `<div class="division" style="--digits:${o.length}">${d}<span class="divisor">${i}</span><span class="dividend">${se(t)}</span>${l}</div>`;
  }
  function qe(e = false) {
    const { a: t, b: i, l: n, quot: o, rest: d, correct: l, row: u } = s,
      a = n === 7 ? I(t.join("/")) + " ÷ " + I(i.join("/")) : t + " ÷ " + i;
    return e
      ? n === 7
        ? a + " = " + I(l)
        : d
          ? a + " = " + o + " …… " + d
          : a + " = " + l
      : a + " = <b>?</b>";
  }
  function ot() {
    const { a: e, b: t, l: i, correct: n, quot: o, rest: d, unit: l, name: u, food: a, row: h } = s;
    return i === 0
      ? `${e} ${l}${u}平均分给 ${t} 位客人，每人分到 <b>${n} ${l}</b>。每人一样多，正好分完。`
      : i === 1
        ? `每盒放 ${t} ${l}，一共装 <b>${n} 盒</b>。用乘法检查，${n} × ${t} = ${e}。`
        : i === 2
          ? "想口诀“" +
            ["三六十八", "三八二十四", "五七三十五", "六七四十二", "七八五十六", "九九八十一"][s.id % 6] +
            "”。<br>" +
            t +
            " × " +
            n +
            " = " +
            e +
            "，所以商是 " +
            n +
            "。"
          : i === 3
            ? `余数 ${d} 小于除数 ${t}，验算一下<br>${t} × ${o} ＋ ${d} = ${e}。`
            : s.steps
              ? `用乘法验算，${n} × ${t} = ${e}。${s.steps.some((m) => m.digit === 0) ? "不够商 1 的数位要写 0 占位。" : ""}`
              : i === 6
                ? t < 1 || !Number.isInteger(t)
                  ? "被除数和除数同时扩大到原来的 10 倍，商不变。<br>" +
                    Number((e * 10).toFixed(4)) +
                    " ÷ " +
                    Math.round(t * 10) +
                    " = " +
                    n +
                    "。"
                  : "商的小数点和被除数的小数点对齐。<br>验算　" + n + " × " + t + " = " + e + "。"
                : i === 7
                  ? '除以一个非零数，就乘这个数的倒数。<div class="detailMath">' +
                    I(e.join("/")) +
                    " × " +
                    I(t[1] + "/" + t[0]) +
                    " = " +
                    I(n) +
                    "</div>"
                  : [
                      "每 6 块装一盒，能装 <b>4 盒</b>。",
                      "总价除以数量，得到单价。每个蛋糕 <b>9 元</b>。",
                      "能装满 <b>4 盒</b>。余下 3 块不够装满一盒，不计入满盒数。",
                      "4 袋装满后还剩 3 个面包，也要装进袋子。<br>4 ＋ 1 = 5，至少要 <b>5 袋</b>。",
                      "把总销量按天数平均分，平均每天卖 <b>15 盒</b>。",
                      "4.5 升里有 9 个 0.5 升，所以能装 <b>9 瓶</b>。",
                    ][s.id % 6];
  }
  function at() {
    const { a: e, b: t, l: i, correct: n, quot: o } = s,
      d = Number(n);
    let l;
    if (i === 7) {
      const [a, h] = e,
        [m, b] = t;
      l = [
        D(a * m, h * b),
        D(h * m, a * b),
        D(a * b + 1, h * m),
        D(a * b, h * m + 1),
        "1/2",
        "2",
        "1/4",
        "3/4",
      ];
    } else
      i === 6
        ? (l = [d * 10, d / 10, d + 1, d + 0.1, d + 2].map((a) => Number(a.toFixed(5))))
        : (l = [d + 1, d - 1, t, d + 2, d + 3, d * 2]);
    const u = [...new Set(l.map(String))].filter((a) => a !== String(n) && a !== "0").slice(0, 3);
    s.options = be([String(n), ...u]);
    return `<div class="choices">${s.options.map((a, h) => r("choose:" + h, I(a) + (i === 8 ? " " + s.row[3] : ""), "option")).join("")}</div>`;
  }
  function me() {
    return `<div class="pad">${$(10)
      .map((e) => r("digit:" + ((e + 1) % 10), String((e + 1) % 10), "num"))
      .join("")}</div>`;
  }
  function We() {
    const { l: e, a: t, b: i, row: n } = s;
    let o = "";
    s.steps
      ? (o = `<div class="order"><h2>${t} ÷ ${i}</h2>${W()}</div><div id="long"></div>${V}${me()}`)
      : e === 3
        ? ((s.field = 0),
          (s.values = ["", ""]),
          (o = `<div class="order"><h2>写出商和余数</h2>${W()}</div><div class="rem"></div>${V}${me()}
 <div class="row">${r("erase", f("back") + "退格", "quiet")}${r("confirm", "提交答案", "mainBtn")}</div>`))
        : (o = `<div class="order"><h2>${e === 0 ? "每人分到几" + s.unit + "？" : e === 1 ? "一共装了几盒？" : e === 8 ? "读题，选答案" : e === 7 ? "乘倒数，求出商" : e === 6 ? "小数除法" : "想口诀，算除法"}</h2>${W()}</div>${e < 2 ? xe() : ""}
 ${e === 8 ? `<div class="story">${g([7, 10, 7, 13, 13, 14][s.id % 6])}<p>${n[2]}</p></div>` : `<div class="equation">${qe()}</div>`}
 ${V}${at()}`);
    j.innerHTML = `<section class="card math t${e}">${U()}${o}<div class="actions">${Ke()}</div></section>`;
    s.steps && Te();
    e === 3 && ee();
    window.scrollTo(0, 0);
  }
  function Te() {
    const e = s.used.length,
      t = s.steps[e],
      i = ["个", "十", "百"][s.steps.length - 1 - e];
    p("#long").innerHTML = Ie(e) + `<p>看 ${t.top} ÷ ${s.b}，商的<b>${i}位</b>填几？</p>`;
  }
  function ee() {
    p(".rem").innerHTML =
      `${s.a} ÷ ${s.b} = ${r("focus:0", s.values[0] || "商", s.field === 0 ? "selected" : "", "填写商")} … ${r("focus:1", s.values[1] || "余", s.field === 1 ? "selected" : "", "填写余数")}`;
  }
  function rt(e) {
    if (!s.over)
      if (s.steps) {
        const t = s.used.length,
          i = s.steps[t];
        if (e === i.digit) {
          if ((s.used.push(e), s.used.length === s.steps.length)) return _(true);
          w("sail");
          Te();
          v("");
        } else {
          const n = e > i.digit;
          G(
            false,
            n
              ? `${s.b} × ${e} = ${s.b * e}，超过 ${i.top} 了。试试更小的数。`
              : `减完还剩 ${i.top - s.b * e}，还能再分。试试更大的数。`,
          );
        }
      } else s.l === 3 && ((s.values[s.field] = String(e)), (s.field = 1), ee(), v(""), w("tap"));
  }
  function dt() {
    s.values[s.field] || (s.field = 0);
    s.values[s.field] = "";
    ee();
  }
  function lt() {
    if (s.values.includes("")) return v("请把商和余数都填好。");
    const [e, t] = s.values.map(Number);
    G(
      e === s.quot && t === s.rest,
      t >= s.b
        ? "余数必须小于除数 " + s.b + "。"
        : `${s.b} × ${e} + ${t} = ${s.b * e + t}，还不等于 ${s.a}。`,
    );
  }
  function ct(e, t) {
    const i = s.options[e] === String(s.correct);
    !i && !k() && ((t.disabled = true), t.classList.add("no"));
    G(
      i,
      s.l === 8
        ? "再读一遍，想想题目要算的是什么。"
        : s.l === 7
          ? "先把除数换成它的倒数，再用乘法计算。"
          : "试着用乘法验算，再选一次。",
    );
  }
  function ut(e) {
    const t = ["分配小能手", "计算小能手", "应用小能手", "全能甜品店长"];
    if (e === 3 ? c.stars.length !== 54 : $(3).some((a) => x(3 * e + a) < 6)) return;
    S(
      t[e],
      `<label>获奖人 <input maxlength="10" placeholder="填写姓名（可选）" autocomplete="off"></label><img alt="除法甜品屋奖状" id="proof"><p class="subtle">姓名只用于本机制作奖状。也可以长按图片保存。</p>${r("download", "保存奖状", "mainBtn full")}`,
    );
    const i = [4, 3].map((a) => {
        const h = new Image();
        h.src = E[a];
        return h;
      }),
      n = document.createElement("canvas"),
      o = n.getContext("2d");
    n.width = 1280;
    n.height = 932;
    function d(a, h, m, b = "#704123") {
      o.textAlign = "center";
      o.font = `bold ${m}px "KaiTi","STKaiti","Microsoft YaHei",sans-serif`;
      o.fillStyle = b;
      o.fillText(a, 640, h, 1080);
    }
    function l() {
      o.fillStyle = "#fff6db";
      o.fillRect(0, 0, 1280, 932);
      for (let a of [24, 40, 52])
        ((o.lineWidth = a === 24 ? 12 : 3),
          (o.strokeStyle = a === 40 ? "#d1522b" : "#eb9a42"),
          o.strokeRect(a, a, 1280 - 2 * a, 932 - 2 * a));
      for (const [a, h] of [
        [75, 4],
        [983, 3],
      ]) {
        const m = i[h === 4 ? 0 : 1];
        m.complete && m.naturalWidth && o.drawImage(m, a, 83, 220, 210);
      }
      d("除 法 甜 品 屋", 158, 49);
      d(t[e], 321, 114, "#cc5428");
      d((p("input").value.trim() || "小店长") + " 同学", 458, 67);
      d(
        e === 3 ? "完成九关挑战，集齐五十四颗星星。" : "完成" + R[e].split(" ")[0] + "挑战，集齐十八颗星星。",
        566,
        47,
      );
      d("善观察，勤思考，特颁此状！", 646, 47);
      d("◆　　◆　　◆", 736, 25, "#d19732");
      d(new Date().toLocaleDateString("zh-CN"), 820, 34);
      p("#proof").src = n.toDataURL("image/png");
    }
    p("input").oninput = l;
    l();
    const u = p("#proof");
    Promise.all(i.map((a) => a.decode()))
      .then(() => {
        u.isConnected && l();
      })
      .catch(() => {});
  }
  const pt = {
    map: Ze,
    album: Ae,
    book: we,
    review: Qe,
    teams: Ve,
    duel: Pe,
    cert: ut,
    how: Ye,
    close: P,
    back: ne,
    level: (e) => fe(e),
    again: () => fe(M.index, true),
    sound: () => {
      c.sound = !c.sound;
      T();
      O();
      z.pause();
      Q(c.sound ? "已开启游戏音效" : "游戏音效已关闭，仍可点读");
      w("tap");
    },
    fs: async () => {
      try {
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        Q("当前浏览器暂不支持全屏");
      }
    },
    download: () => {
      const e = document.createElement("a");
      e.download = "除法甜品屋奖状.png";
      e.href = p("#proof").src;
      e.click();
    },
    clear: () =>
      S(
        "重置进度",
        `<p>确定要清空本机的星星、关卡和错题记录吗？清空后不能恢复。</p><div class="row">${r("album", "保留进度", "mainBtn")}${r("reset", "确认清空", "link")}</div>`,
      ),
    reset: () => {
      const e = c.sound;
      c = re();
      c.sound = e;
      T();
      ne();
    },
    leave: () =>
      S(
        "结束比赛？",
        `<p>本场比分不会保存。</p><div class="row">${r("close", "继续比赛", "mainBtn")}${r("back", "返回闯关", "link")}</div>`,
      ),
    answer: () =>
      S(
        "查看解析？",
        `<p>这道题会加入错题本，等自己答对再领星星。</p><div class="row">${r("close", "再想想", "mainBtn")}${r("reveal", "看解析", "link")}</div>`,
      ),
    reveal: () => {
      P();
      _(false, true);
    },
    give: (e) => oe([e]),
    each: () => oe($(s.b)),
    minus: _e,
    undo: () => {
      s.used.length && ((s.piles = s.used.pop()), N());
    },
    clearTray: () => {
      s.used.push([...s.piles]);
      s.piles.fill(0);
      N();
    },
    verify: et,
    wrap: it,
    pick: st,
    clearPick: () => {
      s.pick = [];
      le();
      v("");
    },
    choose: ct,
    next: Re,
    hint: Ue,
    digit: rt,
    erase: dt,
    focus: (e) => {
      s.field = e;
      ee();
    },
    confirm: lt,
    say: (e, t) => Ce(s.id, t),
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-do]");
    if (!t || t.disabled || y) return;
    const [i, n] = t.dataset.do.split(":");
    ["level", "duel", "review", "again"].includes(i)
      ? w("shore")
      : [
          "sound",
          "say",
          "choose",
          "reveal",
          "next",
          "give",
          "digit",
          "each",
          "confirm",
          "verify",
          "wrap",
        ].includes(i) || w("tap");
    pt[i](n === undefined ? undefined : +n, t);
  });
  document.addEventListener("keydown", (e) => {
    if (L.open || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const t = /^[0-9]$/.test(e.key)
        ? "digit:" + e.key
        : e.key === "Backspace"
          ? "erase"
          : e.key === "Enter"
            ? "confirm"
            : e.key === "ArrowRight"
              ? "next"
              : "",
      i = t && j.querySelector('[data-do="' + t + '"]');
    i && (e.preventDefault(), i.click());
  });
  document.addEventListener("fullscreenchange", O);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (q(), z.pause());
  });
  L.addEventListener("click", (e) => {
    if (e.target !== L) return;
    const t = L.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && P();
  });
  p("#cafe").innerHTML =
    `<picture><source media="(max-aspect-ratio: 9/10)" srcset="${E[1]}"><img src="${E[0]}" fetchpriority="high" alt=""></picture>`;
  p("h1").innerHTML = `<img src="${E[2]}" fetchpriority="high" alt="除法甜品屋">`;
  p("nav").innerHTML =
    r("map", f("map") + "选关") + r("teams", f("duel") + "双人赛") + r("book", f("book") + "错题本");
  ne();
})();
