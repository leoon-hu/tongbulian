(() => {
  const Nt = [
      [
        ["浩浩有多高？", 128],
        ["朵朵有多高？", 121],
        ["小明有多高？", 135],
        ["可可有多高？", 124],
        ["阳阳有多高？", 142],
        ["小雨有多高？", 138],
      ],
      [
        ["浩浩重多少千克？", 27],
        ["朵朵重多少千克？", 23],
        ["小明重多少千克？", 32],
        ["可可重多少千克？", 26],
        ["阳阳重多少千克？", 36],
        ["小雨重多少千克？", 33],
      ],
      [
        ["1米28厘米等于多少厘米？", 128, "1 米 28 厘米", "厘米"],
        ["3千克等于多少克？", 3000, "3 千克", "克"],
        ["140厘米等于多少分米？", 14, "140 厘米", "分米"],
        ["2千克50克等于多少克？", 2050, "2 千克 50 克", "克"],
        ["1米5厘米等于多少厘米？", 105, "1 米 5 厘米", "厘米"],
        ["4000克等于多少千克？", 4, "4000 克", "千克"],
      ],
      [
        ["体检一共用了几分钟？", 10, 480, 490],
        ["体检一共用了几分钟？", 25, 495, 520],
        ["体检一共用了几分钟？", 15, 535, 550],
        ["体检一共用了几分钟？", 32, 568, 600],
        ["体检一共用了几分钟？", 45, 592, 637],
        ["体检一共用了几分钟？", 70, 645, 715],
      ],
      [
        ["照这样算，一分钟跳多少次？", 78, 10, 13],
        ["照这样算，一分钟跳多少次？", 72, 15, 18],
        ["照这样算，一分钟跳多少次？", 84, 30, 42],
        ["照这样算，一分钟跳多少次？", 90, 10, 15],
        ["照这样算，一分钟跳多少次？", 84, 15, 21],
        ["照这样算，一分钟跳多少次？", 78, 20, 26],
      ],
      [
        ["浩浩长高了几厘米？", 6, 122, 128],
        ["朵朵长高了几厘米？", 5, 116, 121],
        ["小明长高了几厘米？", 9, 126, 135],
        ["可可长高了几厘米？", 7, 117, 124],
        ["阳阳长高了几厘米？", 8, 134, 142],
        ["小雨长高了几厘米？", 6, 132, 138],
      ],
      [
        ["第1行第2列开口朝哪？", 2, 1, 2],
        ["第2行第3列开口朝哪？", 0, 2, 3],
        ["第3行第1列开口朝哪？", 3, 3, 1],
        ["第2行第4列开口朝哪？", 1, 2, 4],
        ["第3行第2列开口朝哪？", 2, 3, 2],
        ["第4行第3列开口朝哪？", 3, 4, 3],
      ],
      [
        ["一班有几人？", 12, [12, 16, 10]],
        ["哪个班人数最多？", 1, [14, 20, 16]],
        ["二班比一班多几人？", 6, [12, 18, 14]],
        ["一班和三班共几人？", 30, [14, 10, 16]],
        ["三个班一共有几人？", 42, [16, 14, 12]],
        ["平均每班有几人？", 16, [12, 16, 20]],
      ],
      [
        ["还有几人没体检？", 15, "全班 38 人", "已体检 23 人", "人"],
        ["共需几分钟？", 24, "每人 3 分钟", "8 人依次体检", "分钟"],
        ["每组分到几张？", 9, "36 张体检表", "平均分给 4 组", "张"],
        ["至少需要几辆车？", 5, "要接 26 人", "每辆最多坐 6 人", "辆"],
        ["到150厘米还差几厘米？", 12, "小雨的身高", "1 米 38 厘米", "厘米"],
        ["平均身高是多少？", 128, "3 人的身高", "121、128、135 厘米", "厘米"],
      ],
    ],
    At = [
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19,
      19, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43,
    ],
    T = [
      "./art/c0571b390b.webp",
      "./art/42f84443c3.webp",
      "./art/4787beb3df.webp",
      "./art/770b7c5f68.webp",
      "./art/f18289bbfc.webp",
      "./art/672ed45a02.webp",
      "./art/337e6a65dd.webp",
      "./art/3d464cbebe.webp",
      "./art/cfc2a97443.webp",
      "./art/7a22e20509.webp",
      "./art/06d0dc874b.webp",
      "./art/c70b6d94f0.webp",
      "./art/af162d25c9.webp",
      "./art/38048463d2.webp",
      "./art/275aa2dab5.webp",
      "./art/3e9319b5a2.webp",
      "./art/16ab22d866.webp",
      "./art/39ad787781.webp",
    ],
    Ft = [
      "./audio/c01.mp3",
      "./audio/c02.mp3",
      "./audio/c03.mp3",
      "./audio/c04.mp3",
      "./audio/c05.mp3",
      "./audio/c06.mp3",
      "./audio/c07.mp3",
      "./audio/c08.mp3",
      "./audio/c09.mp3",
      "./audio/c10.mp3",
      "./audio/c11.mp3",
      "./audio/c12.mp3",
      "./audio/c13.mp3",
      "./audio/c14.mp3",
      "./audio/c15.mp3",
      "./audio/c16.mp3",
      "./audio/c17.mp3",
      "./audio/c18.mp3",
      "./audio/c19.mp3",
      "./audio/c20.mp3",
      "./audio/c21.mp3",
      "./audio/c22.mp3",
      "./audio/c23.mp3",
      "./audio/c24.mp3",
      "./audio/c25.mp3",
      "./audio/c26.mp3",
      "./audio/c27.mp3",
      "./audio/c28.mp3",
      "./audio/c29.mp3",
      "./audio/c30.mp3",
      "./audio/c31.mp3",
      "./audio/c32.mp3",
      "./audio/c33.mp3",
      "./audio/c34.mp3",
      "./audio/c35.mp3",
      "./audio/c36.mp3",
      "./audio/c37.mp3",
      "./audio/c38.mp3",
      "./audio/c39.mp3",
      "./audio/c40.mp3",
      "./audio/c41.mp3",
      "./audio/c42.mp3",
      "./audio/c43.mp3",
      "./audio/c44.mp3",
    ],
    Pt = {
      tap: "./audio/fx/tap.mp3",
      star: "./audio/fx/star.mp3",
      sail: "./audio/fx/sail.mp3",
      retry: "./audio/fx/retry.mp3",
      crown: "./audio/fx/crown.mp3",
      shore: "./audio/fx/shore.mp3",
    },
    select = (t) => document.querySelector(t),
    P = select("main"),
    Zt = select("header"),
    k = select("dialog"),
    at = select("#note"),
    $t = {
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
  function m(t) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${$t[t]}</svg>`;
  }
  function I(t, e = "") {
    return `<img class="${e}" alt="" src="${T[t]}" draggable="false">`;
  }
  function c(t, e, i = "", s = "", n = "") {
    return `<button type="button" class="${i}" data-do="${t}" ${s ? `aria-label="${s}" title="${s}"` : ""} ${n}>${e}</button>`;
  }
  function X(t, e, i) {
    return c(t, m(e), "circle", i);
  }
  Object.assign($t, {
    map: '<path d="m2 6 7-3 7 3 6-3v15l-6 3-7-3-7 3Z" fill="#fcdf9e" stroke="#d47e22" stroke-width="1.5"/><path stroke-width="1.4" stroke="#d89648" d="M9 3v15M16 6v15"/><path d="M13 16q-8-7-5-11c2-4 8-4 10 0q3 4-5 11" stroke="#c64b2d" stroke-width="1.2" fill="#ff6c3d"/><circle cx="13" cy="7" r="2.3" fill="white" stroke="none"/>',
    duel: '<path fill="#5bc1eb" stroke="#3382bc" stroke-width="1.2" d="M2 4h5l14 15-3 3L3 8Z"/><path d="m21 14-8 8" stroke="#e48b32" stroke-width="2.4"/><path fill="#ff7451" stroke="#e95839" stroke-width="1.2" d="M22 4h-5L3 19l3 3L21 8Z"/><path d="m3 14 8 8" stroke="#ffb833" stroke-width="2.4"/>',
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    skip: '<path d="M3 6v12l9-6Zm12 0v12l7-6Z" fill="currentColor" stroke-width="1.5"/>',
  });
  const y = (t) =>
    Array.from(
      {
        length: t,
      },
      (e, i) => i,
    );
  function lt(t) {
    const e = [...t];
    for (let i = e.length - 1; i > 0; i--) {
      const s = Math.floor(Math.random() * (i + 1));
      [e[i], e[s]] = [e[s], e[i]];
    }
    return e;
  }
  const Mt = "math.clinic.v1",
    ct = ["浩浩", "朵朵", "小明", "可可", "阳阳", "小雨"],
    et = [
      "身高测量",
      "体重读数",
      "单位换算",
      "体检用时",
      "脉搏计数",
      "成长记录",
      "视力方位",
      "体检统计",
      "综合挑战",
    ],
    it = ["读数与换算", "时间与变化", "方位与统计"],
    It = [9, 10, 11, 12, 13, 14, 17, 15, 16],
    Z = y(9).map((t) => y(6).map((e) => t * 6 + e)),
    J = (t) => Math.floor(t / 6),
    dt = (t) => Nt[J(t)][t % 6],
    q = (t) => u.stars.includes(t),
    j = (t) => Z[t].filter(q).length,
    ut = () => ({
      stars: [],
      first: [],
      helped: [],
      miss: [],
      sound: true,
      cursor: 0,
    });
  let u = ut(),
    gt = false,
    S,
    a,
    wt,
    $ = null;
  try {
    const t = JSON.parse(localStorage.getItem(Mt));
    t &&
      [t.stars, t.first, t.miss].every(Array.isArray) &&
      Number.isInteger(t.cursor) &&
      t.cursor >= 0 &&
      t.cursor < 54 &&
      (u = {
        ...ut(),
        ...t,
      });
  } catch {}
  function R(t) {
    at.textContent = t;
    clearTimeout(wt);
    at.classList.add("show");
    wt = setTimeout(() => at.classList.remove("show"), 1900);
  }
  function H() {
    try {
      localStorage.setItem(Mt, JSON.stringify(u));
    } catch {
      gt || ((gt = true), R("本机浏览器限制了存储，进度仅在本页面内保留"));
    }
  }
  const _ = new Audio(),
    A = new Audio();
  function Y(t) {
    u.sound && ((A.src = Pt[t]), (A.volume = 0.46), A.play().catch(() => {}));
  }
  function z() {
    var t;
    _.pause();
    (t = select(".reading")) == null || t.classList.remove("reading");
  }
  function Bt(t, e) {
    const i = e.classList.contains("reading");
    if ((z(), i)) return;
    _.src = Ft[At[t]];
    e.classList.add("reading");
    const s = () => e.classList.remove("reading");
    _.onended = s;
    _.play().catch((n) => {
      s();
      n.name !== "AbortError" && R("录音暂时无法播放，可以直接看文字");
    });
  }
  function kt() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (select("#burst").innerHTML = y(27)
        .map(
          (t) =>
            `<i style="left:${Math.random() * 100}%;--t:${Math.random() * 0.48}s;--x:${Math.random() * 220 - 110}px">${m("star")}</i>`,
        )
        .join(""));
  }
  function V() {
    k.open && k.close();
    z();
  }
  function x(t, e) {
    z();
    k.innerHTML = `<div class="cap"><h2 id="ttl">${t}</h2>${X("close", "close", "关闭")}</div><div class="inner">${e}</div>`;
    k.open || k.showModal();
    k.scrollTop = 0;
  }
  function B() {
    Zt.innerHTML =
      c(
        "album",
        m("star") + "<b>" + u.stars.length + "</b><small>/ 54</small>",
        "counter",
        "我的星星和奖状",
      ) +
      `<div class="tools">${X("sound", u.sound ? "volume" : "silent", u.sound ? "关闭游戏音效" : "开启游戏音效")}${X("how", "help", "玩法说明")}${document.fullscreenEnabled ? X("fs", document.fullscreenElement ? "shrink" : "fs", document.fullscreenElement ? "退出全屏" : "全屏展示") : ""}</div>`;
    select("nav").innerHTML =
      c("map", m("map") + "选站") +
      c("report", m("pencil") + "记录单") +
      c("teams", m("duel") + "双人赛") +
      c("book", m("book") + "错题本" + (u.miss.length ? `<sup>${u.miss.length}</sup>` : ""));
  }
  function Xt() {
    x(
      "体检员小手册",
      `<div class="welcome">${I(17)}<p>欢迎来到数学体检中心！帮同学们完成体检记录，答对新题获得星星，收集 6 位同学的身高、体重和成长记录。</p></div>
 <ul><li><b>量身高</b>　看横板下沿指向的刻度。可以拖动横板，也能点“再量一次”。</li>
 <li><b>称体重</b>　从指针旁的整十刻度开始数，每小格表示 1 千克。</li>
 <li><b>做记录</b>　有的题点选答案，有的题用数字键填写。方向题按指定的行和列找开口。</li>
 <li><b>集星星</b>　答错或查看解析的题目会进入错题本。复习时一次独立答对就能移出。</li></ul>
 <p class="muted">人物和数据都是虚构的，仅用于数学练习。进度保存在本机。关闭音效后仍能点读。</p>
 ${document.fullscreenEnabled ? c("fs", m("fs") + "切换全屏", "link full") : ""}${c("close", "开始体检", "mainBtn full")}`,
    );
  }
  function _t() {
    x(
      "选择体检站",
      `<p class="muted">每站 6 题。点击任意站点开始，回来可以接着做。</p>
 ${it
   .map(
     (t, e) =>
       `<h3>${t}</h3><div class="levels">${y(3)
         .map((i) => {
           const s = e * 3 + i;
           return c(
             "level:" + s,
             I(It[s]) +
               `<b>${et[s]}</b><small>${m(j(s) === 6 ? "ok" : "star")} ${j(s)} / 6</small><i>${s + 1}</i>`,
             s === J(u.cursor) ? "current" : "",
           );
         })
         .join("")}</div>`,
   )
   .join("")}
 ${c("album", m("trophy") + "星星与奖状", "link full")}`,
    );
  }
  function Kt() {
    const t = u.stars.length;
    x(
      "我的体检员档案",
      `<div class="stats"><div>${m("star")}<b>${t} / 54</b>收集星星</div><div>${m("trophy")}<b>${y(9).filter((e) => j(e) === 6).length} / 9</b>完成站点</div></div>
 <p class="muted">有 ${u.first.length} 题第一次就独立答对。点亮每一排的 18 颗星，可以领取相应的奖状。</p>
 <div class="list">${it
   .map((e, i) => {
     const s = y(3).reduce((o, r) => o + j(i * 3 + r), 0),
       n = s === 18;
     return c(
       n ? "cert:" + i : "level:" + (i * 3 + y(3).find((o) => j(i * 3 + o) < 6)),
       I([9, 12, 15][i]) + `<b>${e}</b><span>${n ? "领奖状" : s + " / 18"}</span>` + m("next"),
     );
   })
   .join("")}</div>
 ${t === 54 ? c("cert:3", m("trophy") + "领取全能体检员奖状", "mainBtn full") : ""}
 <div class="row">${c("map", "选择体检站", "link")}${c("clear", "重置进度", "link dim")}</div>`,
    );
  }
  function xt() {
    x(
      "错题本",
      u.miss.length
        ? `<p>还有 ${u.miss.length} 道题等你练习。</p><p class="muted">每次最多复习 6 题。复习时一次独立答对，题目就会移出错题本。</p>
 <div class="list">${et
   .map((t, e) => {
     const i = u.miss.filter((s) => J(s) === e).length;
     return i ? c("review:" + e, I(It[e]) + `<b>${t}</b><span>${i} 题</span>` + m("next")) : "";
   })
   .join("")}</div>${c("review", "开始复习", "mainBtn full")}`
        : `<div class="empty">${I(17)}<h3>暂时没有错题</h3><p>单人答错或直接看解析的题目会自动收到这里。</p>${c("close", "知道了", "mainBtn")}</div>`,
    );
  }
  function Rt() {
    x(
      "双人体检赛",
      `<div class="welcome">${I(16)}<p>红蓝两队轮流答题，在同一台设备上玩。每队各 3 题，每站各 1 题。</p></div>
 <p class="muted">答对得 1 分，每题一次机会。双方可以点读题目。比赛不影响单人进度。</p><div class="list">${it.map((t, e) => c("duel:" + e, I([9, 12, 15][e]) + `<b>${t}</b><span>第 ${e * 3 + 1}～${e * 3 + 3} 站</span>` + m("next"))).join("")}</div>`,
    );
  }
  function st(t, e, i = 0) {
    V();
    S = {
      mode: t,
      ids: e,
      index: i,
      n: 0,
      right: 0,
      fresh: 0,
      pts: [0, 0],
    };
    Yt();
  }
  function Lt(t, e = false) {
    const i = Z[t].filter((s) => !q(s));
    st("solo", e || !i.length ? Z[t] : i, t);
  }
  function U() {
    const t = J(u.cursor),
      e = Z[t],
      i = e.filter((o) => !q(o)),
      s = i.length ? i : e,
      n = Math.max(0, s.indexOf(u.cursor));
    st("solo", s.slice(n).concat(s.slice(0, n)), t);
  }
  function Vt(t) {
    const e = u.miss.filter((i) => t === undefined || J(i) === t).slice(0, 6);
    e.length ? st("review", e) : xt();
  }
  function Ut(t) {
    st(
      "pk",
      y(3).flatMap((e) => lt(Z[t * 3 + e]).slice(0, 2)),
      t,
    );
  }
  const M = () => S.mode === "pk";
  function Yt() {
    ht();
    z();
    B();
    const { n: t, ids: e, mode: i } = S,
      s = e[t],
      n = J(s),
      o = dt(s),
      [r, l, d, f, v] = o,
      w = s % 6,
      g = ["厘米", "千克", f, "分钟", "次", "厘米", "", w === 1 ? "" : "人", v][n];
    a = {
      title: r,
      correct: l,
      a: d,
      b: f,
      j: w,
      unit: g,
      id: s,
      l: n,
      typed: [2, 5, 8].includes(n),
      value: "",
      errors: 0,
      hint: false,
      over: false,
      count: 0,
    };
    i === "solo" && ((u.cursor = s), H());
    le();
    window.scrollTo(0, 0);
  }
  function Wt() {
    const { mode: t, n: e, ids: i, pts: s } = S,
      n = M(),
      o = n ? "双人赛" : t === "review" ? "错题复习" : "第 " + (a.l + 1) + " 站",
      r = i.map((l, d) => `<i class="${d === e ? "active" : d < e ? "past" : ""}"></i>`).join("");
    return `<div class="badge">${c("map", o + m("down"), "chapter")}<b>${et[a.l]}</b><span class="dots">${r}</span><small>${e + 1} / ${i.length}</small></div>${n ? `<div class="match"><span class="${e % 2 ? "" : "now"}">红队 ${s[0]}</span>${e % 2 ? "蓝队" : "红队"}答题<span class="${e % 2 ? "now" : ""}">蓝队 ${s[1]}</span></div>` : ""}`;
  }
  const St = () => c("say", m("volume"), "say", "朗读题目");
  function nt(t, e = false) {
    const i = select(".msg");
    i.classList.toggle("bad", e);
    i.innerHTML = t;
  }
  function Dt() {
    !M() && !u.helped.includes(a.id) && (u.helped.push(a.id), H());
  }
  function jt() {
    a.errors++;
    Dt();
    !M() && ((u.miss = u.miss.filter((t) => t !== a.id)), u.miss.push(a.id), H(), B());
  }
  function Ct(t, e) {
    if (!a.over) {
      if (t || M()) return Ot(t);
      jt();
      Y("retry");
      nt(e, true);
    }
  }
  function Ot(t, e = false) {
    if (a.over) return;
    a.over = true;
    z();
    ht();
    const { mode: i, pts: s, n, ids: o } = S,
      r = t && !q(a.id) && !M(),
      l = t && !a.errors && !a.hint;
    M()
      ? t && s[n % 2]++
      : (e && jt(),
        r && (u.stars.push(a.id), S.fresh++),
        l &&
          (S.right++,
          !u.helped.includes(a.id) && !u.first.includes(a.id) && u.first.push(a.id),
          i === "review" && (u.miss = u.miss.filter((v) => v !== a.id))),
        i === "solo" && (u.cursor = o[n + 1] ?? y(54).find((v) => !q(v)) ?? 0),
        H(),
        B());
    t ? (Y("star"), kt()) : Y(e ? "tap" : "retry");
    const d = e
        ? "一起来看解析"
        : M()
          ? t
            ? (n % 2 ? "蓝队" : "红队") + "得 1 分"
            : "再接再厉！"
          : r
            ? "答对啦，星星 +1"
            : "答对啦！",
      f = n === o.length - 1 ? "查看成绩" : M() ? (n % 2 ? "交给红队" : "交给蓝队") : "下一题";
    Se();
    select(".paper").classList.add("result");
    select(".paper").innerHTML = `${Wt()}<h2>${t ? m("star") : ""}${d}</h2>
 <div class="answer">${zt(a.correct)}</div>
 <div class="why">${ne()}</div>${t && !M() && ot.includes(a.l) ? c("report", m("ok") + " 已填入记录单 · " + vt() + " / 18", "recorded") : ""}${e ? '<p class="muted">已加入错题本，复习时一次独立答对可移出。</p>' : ""}
 <div class="row">${St()}${c("next", f + m("next"), "mainBtn")}</div>`;
    window.scrollTo(0, 0);
  }
  function Qt() {
    a.over && (++S.n < S.ids.length ? Yt() : te());
  }
  function te() {
    z();
    Y("crown");
    kt();
    const {
        mode: t,
        index: e,
        pts: [i, s],
        ids: n,
        right: o,
        fresh: r,
      } = S,
      l = M(),
      d = t === "solo",
      f = u.stars.length === 54,
      v = Math.floor(e / 3),
      w = d && y(3).every((N) => j(v * 3 + N) === 6),
      g = l
        ? i === s
          ? "平分秋色！"
          : i > s
            ? "红队胜利！"
            : "蓝队胜利！"
        : d
          ? j(e) === 6
            ? "第 " + (e + 1) + " 站通过啦！"
            : "本轮练习完成！"
          : "复习完成！",
      D = l ? "红队 " + i + " 分　蓝队 " + s + " 分" : "本轮一次独立答对 " + o + " / " + n.length + " 题",
      O = l
        ? c("duel:" + e, "再赛一轮", "mainBtn")
        : d
          ? j(e) < 6
            ? c("level:" + e, "补齐本站", "mainBtn")
            : e < 8
              ? c("level:" + (e + 1), "下一站" + m("next"), "mainBtn")
              : c("map", "选择体检站", "mainBtn")
          : c(u.miss.length ? "book" : "back", u.miss.length ? "继续复习" : "返回闯关", "mainBtn");
    P.className = "complete";
    P.innerHTML = `<section class="card final">${I(16)}<h2>${g}</h2><p>${D}</p>${l ? "" : `<p>${m("star")} 本轮收集 ${r} 颗新星星</p>`}
 ${w || (!l && f) ? c("cert:" + (f ? 3 : v), m("trophy") + "领取奖状", "link") : ""}
 <div class="row">${O}${d ? c("again", "再来一次", "quiet") : l ? c("back", "返回闯关", "quiet") : ""}</div></section>`;
  }
  const ft = ["向右", "向下", "向左", "向上"],
    K = ["一班", "二班", "三班"],
    ee = [
      "放大尺上每小格是 1 厘米",
      "表盘上每小格是 1 千克",
      "填入换算后的数",
      "从开始时刻算到结束时刻",
      "假设每段时间跳的次数相同",
      "用今年的身高减去去年的身高",
      "行从上往下数，列从左往右数",
      "看清纵轴，每格代表 2 人",
      "根据记录填写答案",
    ],
    qt = [
      "1 米 = 100 厘米",
      "1 千克 = 1000 克",
      "1 分米 = 10 厘米",
      "1 千克 = 1000 克",
      "1 米 = 100 厘米",
      "1000 克 = 1 千克",
    ],
    ie = [
      "用全班人数减去已经体检的人数。",
      "依次体检，每个人都要用同样长的时间。",
      "把体检表分成同样多的 4 份。",
      "分车后如果还有余下的人，就要再安排一辆。",
      "先把 1 米 38 厘米换成厘米。",
      "把三人的身高相加，再除以人数。",
    ],
    se = [
      "38 − 23 = 15（人）。用总人数减去已经体检的人数。",
      "3 × 8 = 24（分钟）。每人 3 分钟，8 人依次体检。",
      "36 ÷ 4 = 9（张）。4 组各拿 9 张，正好分完。",
      "26 ÷ 6 = 4（辆）……2（人）。4 辆车坐满后还有 2 人，所以至少要 5 辆。",
      "1 米 38 厘米 = 138 厘米。<br>150 − 138 = 12（厘米）。",
      "（121 ＋ 128 ＋ 135）÷ 3<br> = 384 ÷ 3 = 128（厘米）。",
    ];
  function zt(t) {
    return a.l === 6
      ? '<b class="pointer" style="--turn:' + t + '">➜</b> ' + ft[t]
      : a.l === 7 && a.j === 1
        ? K[t]
        : "<b>" + t + "</b> <small>" + a.unit + "</small>";
  }
  function ne() {
    const { correct: t, a: e, b: i, l: s, j: n } = a;
    if (s === 0 || s === 1) {
      const o = s ? 10 : 5,
        r = Math.floor(t / o) * o;
      return (
        (s ? "红色指针" : "横板下沿") +
        (r === t
          ? "正好指向 " + t + " " + a.unit + " 的刻度。"
          : "在 " +
            r +
            " " +
            a.unit +
            " 之后的第 " +
            (t - r) +
            " 个小格。<br>" +
            r +
            " ＋ " +
            (t - r) +
            " = " +
            t +
            "（" +
            a.unit +
            "）。")
      );
    }
    if (s === 2)
      return (
        qt[n] +
        "。<br>" +
        [
          "100 ＋ 28 = 128",
          "3 × 1000 = 3000",
          "140 ÷ 10 = 14",
          "2000 ＋ 50 = 2050",
          "100 ＋ 5 = 105",
          "4000 ÷ 1000 = 4",
        ][n] +
        "（" +
        i +
        "）。"
      );
    if (s === 3) {
      const o = 60 - (e % 60);
      return t <= o
        ? C(e) + " 到 " + C(i) + "，分针走了 " + t + " 小格，正好是 " + t + " 分钟。"
        : "先到 " +
            C(e + o) +
            "，用了 " +
            o +
            " 分钟，再到 " +
            C(i) +
            "，用了 " +
            (t - o) +
            " 分钟。<br>" +
            o +
            " ＋ " +
            (t - o) +
            " = " +
            t +
            "（分钟）。";
    }
    return s === 4
      ? "1 分钟是 60 秒，有 " +
          60 / e +
          " 个 " +
          e +
          " 秒。<br>" +
          i +
          " × " +
          60 / e +
          " = " +
          t +
          "（次）。"
      : s === 5
        ? "今年的身高减去去年的身高。<br>" + i + " − " + e + " = " + t + "（厘米）。"
        : s === 6
          ? "从上往下找第 " + e + " 行，再从左往右找第 " + i + " 列。两条线交叉处的开口" + ft[t] + "。"
          : s === 7
            ? [
                "一班的条形有 6 格，6 × 2 = 12（人）。",
                "二班的条形最高，有 20 人。",
                "二班有 18 人，一班有 12 人。<br>18 − 12 = 6（人）。",
                "一班有 14 人，三班有 16 人。<br>14 ＋ 16 = 30（人）。",
                "把三个班的人数加起来。<br>16 ＋ 14 ＋ 12 = 42（人）。",
                "总人数除以班级数。<br>（12 ＋ 16 ＋ 20）÷ 3 = 16（人）。",
              ][n]
            : se[n];
  }
  function pt() {
    const { l: t, a: e, b: i, j: s, correct: n } = a;
    return t === 0 && n % 5 === 0
      ? "红线正对着长刻度，直接读旁边的数。"
      : t === 0
        ? "看放大尺的红线。从 " + Math.floor(n / 5) * 5 + " 开始，往上数小格。"
        : t === 1
          ? "从 " + Math.floor(n / 10) * 10 + " 开始，沿顺时针方向数到红色指针。"
          : t === 2
            ? qt[s] + "。先把单位变成一样的。"
            : t === 3
              ? (e % 60) + n >= 60
                ? "先算离下一个整点还有几分钟，再往后数。"
                : "看分针走了几小格，每小格是 1 分钟。"
              : t === 4
                ? "1 分钟是 60 秒，先算 60 秒里有几个 " + e + " 秒。"
                : t === 5
                  ? "把两个以厘米为单位的身高相减，大数减小数。"
                  : t === 6
                    ? "横着一排是行，竖着一排是列。看交叉处哪一边没有封口。"
                    : t === 7
                      ? [
                          "看第一根条形的顶端对着哪个数。",
                          "最高的条形对应人数最多的班。",
                          "用二班的人数减去一班的人数。",
                          "只把一班和三班的人数加起来。",
                          "把三根条形代表的人数相加。",
                          "将三个班的总人数除以 3。",
                        ][s]
                      : ie[s];
  }
  function oe() {
    a.over || M() || (Dt(), (a.hint = true), a.l === 6 && Et(), nt(pt()));
  }
  function ae() {
    const { l: t, j: e, correct: i } = a;
    let s;
    if (t === 6) s = [3, 1, 2, 0];
    else if (t === 7 && e === 1) s = [0, 1, 2];
    else {
      const n =
        t === 3
          ? [5, -5, 10]
          : t === 4
            ? [6, 12, -6]
            : t === 7
              ? [2, -2, 4]
              : [1, -1, i % 5 === 0 ? 5 : Math.round(i / 5) * 5 - i];
      s = lt([...new Set([i, ...[...n, -2, 2, 3].map((o) => i + o).filter((o) => o > 0)])].slice(0, 4));
    }
    a.options = s;
    return `<div class="choices ${s.length === 3 ? "three" : ""}">${s.map((n, o) => c("choose:" + o, zt(n), "option")).join("")}</div>`;
  }
  function re() {
    return `<div class="field"><output>?</output> ${a.unit}${c("erase", m("back") + "退格", "del")}</div><div class="keys">${y(
      10,
    )
      .map((t) => c("digit:" + ((t + 1) % 10), String((t + 1) % 10), "num"))
      .join("")}</div>`;
  }
  function le() {
    const { l: t, j: e, typed: i } = a;
    P.className = "active s" + t + (i ? " entry" : "");
    const s = M()
      ? c("leave", "结束比赛", "link")
      : c("hint", m("bulb") + "提示", "hint") + c("answer", "看解析", "link");
    P.innerHTML = `<section class="playfield" aria-label="${et[t]}">${pe()}</section>
 <section class="board"><span class="clip"></span><div class="paper">
 ${Wt()}<div class="order"><h2>${a.title}</h2>${St()}</div>
 <div class="msg" role="status">${ee[t]}</div>
 ${i ? re() : ae()}
 <div class="actions">${s}${i ? c("submit", "提交" + m("ok"), "mainBtn") : ""}</div></div></section>`;
    t === 0 && ve();
  }
  function ce(t, e) {
    if (a.over) return;
    let i = a.options[t] === a.correct;
    !i && !M() && (e.classList.add("no"), (e.disabled = true));
    Ct(i, a.l === 6 ? "再试一次，仔细看开口的方向。" : pt());
  }
  function de(t) {
    if (!(a.over || !a.typed)) {
      if (((a.failed || a.value === "0") && (a.value = ""), (a.failed = false), a.value.length >= 4))
        return nt("最多填 4 位数，可以先退格。", true);
      a.value += t;
      select("output").textContent = a.value;
      Y("tap");
    }
  }
  function ue() {
    a.failed = false;
    a.value = a.value.slice(0, -1);
    select("output").textContent = a.value || "?";
  }
  function fe() {
    if (!a.value) return nt("先点数字填写答案。");
    a.failed = Number(a.value) !== a.correct;
    Ct(!a.failed, pt());
  }
  function pe() {
    return [he, ye, ge, mt, Le, Me, Ie, xe, We][a.l]();
  }
  const G = `<defs>
<linearGradient id="stand" x2="0" y2="1"><stop stop-color="#faffff"/><stop offset=".42" stop-color="#c1f2fb"/><stop offset="1" stop-color="#69c9e6"/></linearGradient>
<linearGradient id="teal" x2="0" y2="1"><stop stop-color="#4ae2d3"/><stop offset=".55" stop-color="#0dbec2"/><stop offset="1" stop-color="#048cad"/></linearGradient>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff68d"/><stop offset=".45" stop-color="#ffd739"/><stop offset="1" stop-color="#ff921c"/></linearGradient>
<linearGradient id="ivory" x2="1" y2="0"><stop stop-color="#f6ffff"/><stop offset=".65" stop-color="#fff"/><stop offset="1" stop-color="#d7f5ff"/></linearGradient>
<radialGradient id="shade"><stop stop-color="#075074" stop-opacity=".4"/><stop offset="1" stop-color="#006984" stop-opacity="0"/></radialGradient>
</defs>`,
    E = (t, e = "") =>
      `<svg viewBox="0 0 400 360" class="device" ${e ? 'role="img" aria-label="' + e + '"' : 'aria-hidden="true"'}>${t}</svg>`,
    h = (t, e, i, s, n, o, r = "none", l = 1) =>
      `<rect x="${t}" y="${e}" width="${i}" height="${s}" rx="${n}" fill="${o}" stroke="${r}" stroke-width="${l}"/>`,
    L = (t, e, i, s, n = "#22587a", o = 2) =>
      `<line x1="${t}" y1="${e}" x2="${i}" y2="${s}" stroke="${n}" stroke-width="${o}" stroke-linecap="round"/>`,
    b = (t, e, i, s = 16, n = "#184e71", o = "middle") =>
      `<text x="${t}" y="${e}" text-anchor="${o}" font-size="${s}" fill="${n}" font-weight="800">${i}</text>`,
    W = (t, e, i, s, n = "none", o = 1) =>
      `<circle cx="${t}" cy="${e}" r="${i}" fill="${s}" stroke="${n}" stroke-width="${o}"/>`;
  function Q(t, e, i, s, n, o = "kid") {
    return `<img src="${T[t]}" alt="" draggable="false" class="${o}" style="left:${(e - n / 2) / 4}%;top:${i / 3.6}%;width:${n / 4}%;height:${s / 3.6}%">`;
  }
  function me(t = 0) {
    return `<g transform="translate(${t} 0)"><ellipse fill="url(#shade)" cx="150" cy="341" rx="161" ry="19"/>
 ${h(21, 309, 258, 36, 17, "url(#teal)", "#138eac", 2)}${h(22, 303, 256, 31, 15, "url(#stand)", "#fff", 2)}
 ${h(36, 306, 228, 18, 10, "#54d4d3", "#20abaa", 2)}
 <ellipse cx="171" cy="319" rx="61" ry="7" fill="url(#shade)"/>
 ${[0, 1, 2].map((e) => W(235 + e * 9, 338, 2, "#b2fffa")).join("")}</g>`;
  }
  function he() {
    const { correct: t, j: e } = a,
      i = 319 - t * 1.78;
    let s =
      G +
      me() +
      h(28, 11, 68, 306, 12, "url(#teal)", "#0d96ab", 2) +
      h(33, 16, 57, 298, 8, "url(#ivory)", "#c7f7fe", 2);
    for (let l = 0; l <= 165; l += 5) {
      const d = 319 - l * 1.78;
      l !== 0 &&
        ((s += L(l % 10 ? 81 : 73, d, 89, d, "#267699", l % 10 ? 1.2 : 2)),
        l % 10 === 0 && (s += b(68, d + 4.8, l, 14, "#195177", "end")));
    }
    s += h(30, 289, 64, 27, 9, "url(#teal)") + b(62, 308, "厘米", 14, "white");
    const n = Math.floor(t / 5) * 5 + 10,
      o = 68 + (n - t) * 10;
    s += `<path d="M230 ${i} Q266 ${i} 276 ${o} H297" stroke="#ff7140" stroke-width="3" stroke-dasharray="5 4" fill="none"/>`;
    s +=
      h(269, 26, 122, 228, 20, "#037eae") +
      h(269, 21, 122, 228, 20, "url(#teal)", "#fff", 3) +
      b(330, 45, "放大尺", 16, "white");
    s += h(275, 53, 110, 188, 13, "url(#ivory)");
    for (let l = 0; l <= 15; l++) {
      const d = 68 + l * 10,
        f = n - l;
      s += L(316, d, l % 5 ? 329 : 339, d, "#2b617e", l % 5 ? 1.7 : 2.7);
      l % 5 === 0 && (s += b(360, d + 6, f, 18));
    }
    s += L(316, 63, 316, 223, "#327f9d", 1.6);
    s += `<g class="readout"><path d="M282 ${o - 6}H296V${o - 12}L315 ${o}L296 ${o + 12}V${o + 6}H282Z" fill="#ff512e"/>
 ${L(313, o, 335, o, "#f44425", 2.4)}</g>`;
    const r = `<g class="slider" style="--offset:${i}px">
 ${h(91, -16, 146, 16, 6, "url(#sun)", "#f39014", 1.5)}
 ${h(91, -14, 140, 3, 2, "#fff697") + L(85, 0, 233, 0, "#ed5721", 2)}
 ${h(77, -28, 36, 40, 9, "url(#sun)", "#ee851b", 2)}
 <path d="M77 -7L67 0L77 7Z" fill="#ef4a2f"/>
 ${[0, 1, 2].map((l) => L(89 + l * 6, -15, 89 + l * 6, -3, "#ec821c", 2.6)).join("")}
 ${h(64, -33, 178, 49, 2, "transparent")}</g>`;
    return (
      E(s, "身高尺，放大后每小格表示一厘米") +
      Q(3 + e, 172, i, t * 1.78, 150) +
      E(r) +
      c("againMeasure", m("loop") + "再量一次", "sceneBtn")
    );
  }
  function ve() {
    const t = select(".slider");
    t.addEventListener("pointerdown", (e) => {
      var i;
      $ ||
        a.over ||
        e.button !== 0 ||
        (e.preventDefault(),
        ($ = {
          id: e.pointerId,
          start: e.clientY,
          bar: t,
        }),
        (i = t.setPointerCapture) == null || i.call(t, e.pointerId),
        t.classList.add("moving"));
    });
  }
  document.addEventListener("pointermove", (t) => {
    if (($ == null ? undefined : $.id) !== t.pointerId) return;
    const e = ((t.clientY - $.start) * 360) / (select(".device").getBoundingClientRect().height || 360);
    $.bar.style.setProperty("--move", Math.max((a.correct - 155) * 1.78, Math.min(0, e)) + "px");
    select(".readout").style.opacity = e < -3 ? 0 : 1;
  });
  function Tt(t) {
    if (($ == null ? undefined : $.id) !== t.pointerId) return;
    const e = $.bar;
    $ = null;
    e.classList.remove("moving");
    e.style.removeProperty("--move");
    select(".readout").style.opacity = 1;
    Y("sail");
  }
  document.addEventListener("pointerup", Tt);
  document.addEventListener("pointercancel", Tt);
  function be() {
    const t = select(".playfield");
    t.classList.remove("animate");
    t.offsetWidth;
    t.classList.add("animate");
    Y("sail");
  }
  function ye() {
    const { correct: t, j: e } = a;
    let i = G + '<ellipse cx="106" cy="325" rx="104" ry="17" fill="url(#shade)"/>';
    i +=
      h(10, 272, 184, 55, 18, "url(#teal)", "#0783a4", 2) +
      h(10, 266, 184, 35, 16, "url(#stand)", "#fff", 2) +
      h(24, 271, 156, 19, 10, "#6ad8da") +
      b(102, 319, "体重秤", 15, "white");
    i +=
      W(269, 153, 128, "#087ca4") +
      W(269, 146, 128, "url(#teal)", "#fff", 3) +
      W(269, 146, 117, "#faffff", "#047fa1", 2) +
      W(269, 146, 109, "#fffdf2", "#d2e8e5", 2);
    const s = (n, o) => [269 + Math.sin((n * Math.PI) / 180) * o, 146 - Math.cos((n * Math.PI) / 180) * o];
    for (let n = 0; n <= 50; n++) {
      const o = -125 + 5 * n;
      if (((i += L(...s(o, n % 5 ? 95 : 87), ...s(o, 102), "#1d5779", n % 5 === 0 ? 3.5 : 1.7)), !(n % 5))) {
        const [r, l] = s(o, 73);
        i += b(r, l + 5, n, 17);
      }
    }
    i += b(269, 203, "千克", 20, "#226282") + b(269, 222, "kg", 14, "#4c8da2");
    i +=
      `<g class="needle" style="--angle:${t * 5 - 125}deg"><path d="M269 43L276 151L269 168L262 151Z" fill="#fe4c36"/></g>` +
      W(269, 146, 12, "url(#sun)", "#f46728", 2) +
      W(269, 146, 5, "#fdfded");
    return (
      E(i, "体重秤，每小格表示一千克") +
      Q(3 + e, 87, 71, 213, 125) +
      c("againMeasure", m("loop") + "再称一次", "sceneBtn")
    );
  }
  function ge() {
    const { j: t, a: e, b: i } = a;
    return `<div class="conversion display">${I(t === 0 || t === 2 || t === 4 ? 9 : 10)}<div class="lineVal">${e}</div>${I(11)}<div class="lineVal"><b>?</b> ${i}</div></div>`;
  }
  function C(t) {
    return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  }
  function tt(t, e, i) {
    let s = W(t, 158, 94, "#087fa3") + W(t, 153, 94, i, "#fff", 3) + W(t, 153, 83, "#fffffa", "#308699", 2);
    const n = (o, r) => [t + Math.sin((o * Math.PI) / 30) * r, 153 - Math.cos((o * Math.PI) / 30) * r];
    for (let o = 0; o < 60; o++) {
      const r = o % 5 === 0;
      if (((s += L(...n(o, r ? 69 : 74), ...n(o, 77), "#286082", r ? 2.8 : 1)), r)) {
        const [l, d] = n(o, 57);
        s += b(l, d + 5, o / 5 || 12, 16);
      }
    }
    return (
      s +
      L(t, 153, ...n(e / 12, 37), "#105a79", 6) +
      L(t, 153, ...n(e, 48), "#f05e28", 4) +
      W(t, 153, 5, "#ffd632", "#ed8821", 2)
    );
  }
  function mt() {
    const { a: t, b: e } = a;
    let i = G + tt(101, t, "url(#teal)") + tt(299, e, "url(#sun)");
    for (let s of [0, 1]) {
      const n = 101 + 198 * s;
      i +=
        h(n - 53, 13, 106, 36, 18, s ? "#f2782f" : "#087f99", "#fff", 2) +
        b(n, 38, s ? "结束" : "开始", 19, "white") +
        h(n - 58, 257, 116, 43, 14, "#f7ffff", "#8adfd8", 3) +
        b(n, 287, C(s ? e : t), 26);
    }
    return E(i, "开始 " + C(t) + "，结束 " + C(e)) + c("scan", m("loop") + "走一遍", "sceneBtn center");
  }
  let F = 0;
  function ht() {
    cancelAnimationFrame(F);
    F = 0;
  }
  function we() {
    if (a.over) return;
    const { a: t, b: e } = a,
      i = select(".playfield"),
      s = performance.now();
    ht();
    const n = (o) => {
      const r = t + Math.floor((e - t) * Math.min(1, (o - s) / 3100)),
        l =
          G +
          tt(101, t, "url(#teal)") +
          tt(299, r, "url(#sun)") +
          b(101, 39, "开始", 20) +
          b(299, 39, r < e ? "计时中" : "结束", 20) +
          h(48, 258, 106, 43, 14, "white") +
          h(246, 258, 106, 43, 14, "white") +
          b(101, 287, C(t), 26) +
          b(299, 287, C(r), 26);
      i.querySelector("svg").innerHTML = l;
      r < e ? (F = requestAnimationFrame(n)) : ((F = 0), (i.innerHTML = mt()), Y("sail"));
    };
    F = requestAnimationFrame(n);
  }
  function Le() {
    const { a: t, b: e } = a;
    return `<div class="monitor display">${I(13, "pulse")}
 <div class="screen"><span>脉搏记录</span><strong>${t} 秒　${e} 次</strong>
 <svg viewBox="0 0 270 50" aria-hidden="true"><path d="M1 30H40L50 18L60 36L68 4L78 45L88 26L99 30H166L176 18L186 36L194 4L204 45L214 26L225 30H269" stroke="#65f8dc" stroke-width="4" stroke-linejoin="round" fill="none"/></svg></div>
 <div class="timeline">${y(60 / t)
   .map(() => "<span>" + t + "秒</span>")
   .join("")}</div>
 ${c("split", "拼满 1 分钟", "miniBtn")}</div>`;
  }
  function $e() {
    if (a.over) return;
    const t = 60 / a.a;
    a.count = a.count === t ? 0 : a.count + 1;
    document.querySelectorAll(".timeline span").forEach((e, i) => e.classList.toggle("on", i < a.count));
    select('[data-do="split"]').textContent =
      a.count === t
        ? "已满 1 分钟 · 重来"
        : a.count
          ? "已拼 " + a.count * a.a + " 秒，再拼一段"
          : "拼满 1 分钟";
    Y("sail");
  }
  function Me() {
    const { a: t, b: e, j: i } = a;
    let s = G;
    for (const [n, o] of [t, e].entries()) {
      const r = n ? 296 : 105,
        l = 282 - o * 1.64;
      s +=
        h(r - 83, 266, 166, 27, 14, "url(#teal)", "#fff", 2) +
        h(r - 84, 260, 168, 23, 12, "url(#stand)", "#fff", 2);
      s += h(r - 68, l - 42, 136, 37, 15, "#fff", "#45bdcf", 2) + b(r, l - 16, o + " 厘米", 21);
      s += L(r - 77, l, r + 77, l, n ? "#fb7320" : "#328aa1", 3);
      s +=
        h(r - 55, 303, 110, 36, 18, n ? "#007fa0" : "#2d7797", "#fff", 2) +
        b(r, 327, n ? "今年" : "去年", 18, "white");
    }
    return (
      E(s, ct[i] + "去年" + t + "厘米，今年" + e + "厘米") +
      Q(3 + i, 105, 282 - t * 1.64, t * 1.64, 130) +
      Q(3 + i, 296, 282 - e * 1.64, e * 1.64, 130)
    );
  }
  function Ie() {
    const { a: t, b: e, correct: i } = a,
      s = lt([0, 1, 2, 3, 3, 0, 1, 2, 2, 1, 0, 3, 3, 2, 1, 0]);
    s[(t - 1) * 4 + e - 1] = i;
    return `<div class="eye display"><div class="eyecap">方位视力表</div>
 <div class="gridE"><small>行 / 列</small>${y(4)
   .map((o) => "<small>" + (o + 1) + "</small>")
   .join("")}${y(4)
   .map(
     (o) =>
       "<small>" +
       (o + 1) +
       "</small>" +
       y(4)
         .map((r) => {
           const l = o * 4 + r,
             d = s[l];
           return c(
             "focusCell:" + l,
             `<svg viewBox="0 0 30 30" style="--turn:${d}" aria-hidden="true"><path fill="currentColor" d="M0 0h30v6H6v6h24v6H6v6h24v6H0Z"/></svg>`,
             "eyeCell",
             "第" + (o + 1) + "行，第" + (r + 1) + "列，开口" + ft[d],
           );
         })
         .join(""),
   )
   .join("")}</div></div>`;
  }
  function ke(t) {
    a.over || Ht(Math.floor(t / 4), t % 4);
  }
  function Ht(t, e) {
    document.querySelectorAll(".eyeCell").forEach((i, s) => {
      const n = Math.floor(s / 4) === t,
        o = s % 4 === e;
      i.classList.toggle("stripe", n || o);
      i.classList.toggle("mark", n && o);
    });
  }
  function Et() {
    Ht(a.a - 1, a.b - 1);
  }
  function xe() {
    const { a: t } = a;
    let e =
      G +
      h(14, 12, 372, 334, 23, "#0496aa") +
      h(15, 6, 370, 333, 22, "#fff", "#33bdbf", 5) +
      b(200, 40, "完成体检的人数", 21);
    e += b(44, 61, "人数", 15);
    for (let i = 0; i <= 20; i += 2) {
      const s = 292 - i * 10.6;
      e += L(68, s, 364, s, i ? "#cae7f2" : "#428eb0", 1.8) + b(49, s + 6, i, 16);
    }
    e += L(68, 68, 68, 292, "#428eb0", 2);
    t.forEach((i, s) => {
      const n = 124 + 91 * s,
        o = 292 - i * 10.6;
      e +=
        h(n - 27, o, 54, 292 - o, 5, ["url(#teal)", "url(#sun)", "#689aec"][s]) +
        b(n, 320, K[s], 17) +
        `<g class="barCount">${b(n, o - 6, i, 17)}</g>`;
    });
    return (
      E(e, t.map((i, s) => K[s] + i + "人").join("，")) +
      y(3)
        .map((i) => c("barPick:" + i, "", "touchBar b" + i, K[i] + "，显示读数"))
        .join("")
    );
  }
  function Ye(t) {
    a.over || document.querySelectorAll(".barCount")[t].classList.toggle("marked");
  }
  function We() {
    const { a: t, b: e, j: i } = a;
    return `<div class="story display">${I(17)}<span class="storytitle">${["体检进度", "排队体检", "分发体检表", "安排车辆", "身高目标", "小组记录"][i]}</span><div>${t}</div><div>${e}</div></div>`;
  }
  function Se() {
    a.l === 6 && Et();
    a.l === 3 && (select(".playfield").innerHTML = mt());
    a.l === 7 && document.querySelectorAll(".barCount").forEach((t) => t.classList.add("marked"));
    a.l === 4 &&
      (document.querySelectorAll(".timeline span").forEach((t) => t.classList.add("on")),
      (select('[data-do="split"]').textContent = "合计 60 秒"));
    document.querySelectorAll(".playfield button").forEach((t) => (t.disabled = true));
  }
  const ot = [0, 1, 5],
    rt = ["身高", "体重", "长高"],
    Jt = ["厘米", "千克", "厘米"],
    vt = () => ot.reduce((t, e) => t + j(e), 0);
  function De() {
    const t = vt(),
      e = ct
        .map(
          (i, s) =>
            `<tr><th scope="row"><span class="student"><i>${I(s + 3)}</i>${i}</span></th>${ot
              .map((n, o) => {
                const r = n * 6 + s;
                return (
                  "<td>" +
                  (q(r)
                    ? "<b>" + dt(r)[1] + "</b>"
                    : c("fill:" + r, "＋", "fill", "记录" + i + "的" + rt[o])) +
                  "</td>"
                );
              })
              .join("")}</tr>`,
        )
        .join("");
    x(
      "体检记录单",
      `<p class="muted">${t === 18 ? "记录完成！找一找，谁比去年长得最多？" : "已记录 " + t + " / 18 项。点“＋”去做题，答对后自动填入。"}</p>
 <table class="sheet"><thead><tr><th>同学</th>${rt.map((i, s) => `<th scope="col">${i}<small>（${Jt[s]}）</small></th>`).join("")}</tr></thead><tbody>${e}</tbody></table>
 <p class="muted">第 1、2、6 站的练习记录，仅含虚构人物。</p>
 ${c("previewSheet", "保存记录单", "mainBtn full")}`,
    );
  }
  function je(t) {
    u.cursor = t;
    U();
  }
  async function Ce() {
    const t = select("table.sheet");
    try {
      let r = function (f, v, w, g, D) {
          o.fillStyle = D;
          o.fillRect(f, v, w, g);
        },
        l = function (f, v, w, g, D = "#12496c") {
          o.fillStyle = D;
          o.textAlign = "center";
          o.textBaseline = "middle";
          o.font = "bold " + g + 'px "Microsoft YaHei","PingFang SC",sans-serif';
          o.fillText(f, v, w);
        };
      var e = r,
        i = l;
      const s = Array.from(t.querySelectorAll("img"));
      if ((await Promise.all(s.map((f) => f.decode())), !t.isConnected || !k.open)) return;
      const n = document.createElement("canvas"),
        o = n.getContext("2d");
      n.width = 1120;
      n.height = 1380;
      r(0, 0, n.width, n.height, "#cef3fa");
      r(20, 20, 1080, 1340, "#fff");
      r(30, 30, 1060, 165, "#087f98");
      l("数学体检中心 · 体检记录单", 560, 112, 60, "white");
      l("姓名 _______________", 285, 263, 33);
      l("已记录 " + vt() + " / 18 项", 835, 263, 33);
      const d = [62, 355, 589, 823, 1057];
      r(60, 328, 999, 847, "#70bacb");
      for (let f = 0; f < 4; f++) {
        const v = d[f + 1] - d[f] - 2,
          w = d[f] + v / 2;
        r(d[f], 330, v, 96, "#d3f5f8");
        l(f ? rt[f - 1] + "（" + Jt[f - 1] + "）" : "同学", w, 380, 31);
        for (let g = 0; g < 6; g++) {
          const D = 428 + g * 124;
          if ((r(d[f], D, v, 122, g % 2 ? "#f3fbfd" : "white"), f)) {
            const O = ot[f - 1] * 6 + g;
            q(O) && l(dt(O)[1], w, D + 63, 46, "#017c7d");
          } else {
            const O = s[g],
              N = O.naturalWidth,
              Gt = O.naturalHeight,
              bt = Math.min(N, Gt * 0.44),
              yt = (104 * N) / bt;
            o.drawImage(O, 0, 0, N, bt, 136 - yt / 2, D + 9, yt, 104);
            l(ct[g], 251, D + 62, 34);
          }
        }
      }
      l("想一想，谁比去年长得最多？__________", 560, 1243, 36);
      l("数学练习 · 人物与数据均为虚构", 560, 1311, 27, "#518098");
      x(
        "保存记录单",
        `<img alt="数学体检中心记录单" id="proof"><p class="subtle">可长按图片保存，空白处可以打印后填写。</p><div class="row">${c("report", "返回", "link")}${c("download", "保存图片", "mainBtn")}</div>`,
      );
      select("#proof").dataset.sheet = "1";
      select("#proof").src = n.toDataURL("image/png");
    } catch {
      t != null && t.isConnected && k.open && x("图片暂未准备好", c("report", "返回记录单", "quiet"));
    }
  }
  function Oe(t) {
    const e = ["测量小能手", "记录小能手", "分析小能手", "全能小体检员"];
    if (t === 3 ? u.stars.length !== 54 : y(3).some((d) => j(3 * t + d) < 6)) return;
    x(
      e[t],
      `<label>获奖人 <input maxlength="10" placeholder="填写姓名（可选）" autocomplete="off"></label><img alt="数学体检中心奖状" id="proof"><p class="subtle">姓名只用于本机制作奖状。也可以长按图片保存。</p>${c("download", "保存奖状", "mainBtn full")}`,
    );
    const i = [17, 16].map((d) => {
        const f = new Image();
        f.src = T[d];
        return f;
      }),
      s = document.createElement("canvas"),
      n = s.getContext("2d");
    s.width = 1280;
    s.height = 932;
    function o(d, f, v, w = "#125172") {
      n.textAlign = "center";
      n.font = `bold ${v}px "KaiTi","STKaiti","Microsoft YaHei",sans-serif`;
      n.fillStyle = w;
      n.fillText(d, 640, f, 1080);
    }
    function r() {
      n.fillStyle = "#f0fffc";
      n.fillRect(0, 0, 1280, 932);
      for (let d of [24, 40, 52])
        ((n.lineWidth = d === 24 ? 12 : 3),
          (n.strokeStyle = d === 40 ? "#079caa" : "#2d92c2"),
          n.strokeRect(d, d, 1280 - 2 * d, 932 - 2 * d));
      for (const [d, f] of [
        [75, 17],
        [983, 16],
      ]) {
        const v = i[f === 17 ? 0 : 1];
        v.complete && v.naturalWidth && n.drawImage(v, d, 83, 220, 210);
      }
      o("数 学 体 检 中 心", 158, 49);
      o(e[t], 321, 114, "#cc5428");
      o((select("input").value.trim() || "小体检员") + " 同学", 458, 67);
      o(t === 3 ? "完成九站挑战，集齐五十四颗星星。" : "完成" + it[t] + "挑战，集齐十八颗星星。", 566, 47);
      o("认真观察，仔细计算，特颁此状！", 646, 47);
      o("◆　　◆　　◆", 736, 25, "#d19732");
      o(new Date().toLocaleDateString("zh-CN"), 820, 34);
      select("#proof").src = s.toDataURL("image/png");
    }
    select("input").oninput = r;
    r();
    const l = select("#proof");
    Promise.all(i.map((d) => d.decode()))
      .then(() => {
        l.isConnected && r();
      })
      .catch(() => {});
  }
  const qe = {
    report: De,
    fill: je,
    previewSheet: Ce,
    map: _t,
    album: Kt,
    book: xt,
    review: Vt,
    teams: Rt,
    duel: Ut,
    cert: Oe,
    how: Xt,
    close: V,
    back: U,
    level: (t) => Lt(t),
    again: () => Lt(S.index, true),
    sound: () => {
      u.sound = !u.sound;
      H();
      B();
      A.pause();
      R(u.sound ? "已开启游戏音效" : "游戏音效已关闭，仍可点读");
      Y("tap");
    },
    fs: async () => {
      try {
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        R("当前浏览器暂不支持全屏");
      }
    },
    download: () => {
      const t = document.createElement("a");
      t.download = select("#proof").dataset.sheet ? "数学体检中心记录单.png" : "数学体检中心奖状.png";
      t.href = select("#proof").src;
      t.click();
    },
    clear: () =>
      x(
        "重置进度",
        `<p>确定要清空本机的星星、关卡和错题记录吗？清空后不能恢复。</p><div class="row">${c("album", "保留进度", "mainBtn")}${c("reset", "确认清空", "link")}</div>`,
      ),
    reset: () => {
      const t = u.sound;
      u = ut();
      u.sound = t;
      H();
      U();
    },
    leave: () =>
      x(
        "结束比赛？",
        `<p>本场比分不会保存。</p><div class="row">${c("close", "继续比赛", "mainBtn")}${c("back", "返回闯关", "link")}</div>`,
      ),
    answer: () =>
      x(
        "查看解析？",
        `<p>这道题会加入错题本，等自己答对再领星星。</p><div class="row">${c("close", "再想想", "mainBtn")}${c("reveal", "看解析", "link")}</div>`,
      ),
    reveal: () => {
      V();
      Ot(false, true);
    },
    againMeasure: be,
    scan: we,
    split: $e,
    focusCell: ke,
    barPick: Ye,
    choose: ce,
    next: Qt,
    hint: oe,
    digit: de,
    erase: ue,
    submit: fe,
    say: (t, e) => Bt(a.id, e),
  };
  document.addEventListener("click", (t) => {
    const e = t.target.closest("[data-do]");
    if (!e || e.disabled || $) return;
    const [i, s] = e.dataset.do.split(":");
    ["level", "duel", "review", "again"].includes(i)
      ? Y("shore")
      : ["sound", "say", "choose", "reveal", "next", "digit", "submit", "againMeasure", "split"].includes(
          i,
        ) || Y("tap");
    qe[i](s === undefined ? undefined : +s, e);
  });
  document.addEventListener("keydown", (t) => {
    var s, n;
    if (
      k.open ||
      t.metaKey ||
      t.ctrlKey ||
      t.altKey ||
      t.repeat ||
      (t.key === "Enter" &&
        (s = document.activeElement) != null &&
        s.matches("button") &&
        !(a.typed && (n = document.activeElement) != null && n.classList.contains("num")))
    )
      return;
    const e = /^[0-9]$/.test(t.key)
        ? "digit:" + t.key
        : t.key === "Backspace"
          ? "erase"
          : t.key === "Enter"
            ? "submit"
            : t.key === "ArrowRight"
              ? "next"
              : "",
      i = e && P.querySelector('[data-do="' + e + '"]');
    i && (t.preventDefault(), i.click());
  });
  document.addEventListener("fullscreenchange", B);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (z(), A.pause());
  });
  k.addEventListener("click", (t) => {
    if (t.target !== k) return;
    const e = k.getBoundingClientRect();
    (t.clientX < e.left || t.clientX > e.right || t.clientY < e.top || t.clientY > e.bottom) && V();
  });
  select("#room").innerHTML =
    `<picture><source media="(max-aspect-ratio: 1/1)" srcset="${T[1]}"><img src="${T[0]}" fetchpriority="high" alt=""></picture>`;
  select("h1").innerHTML = `<img src="${T[2]}" fetchpriority="high" alt="数学体检中心">`;
  U();
})();
