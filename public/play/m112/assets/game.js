(() => {
  const getById = (e) => document.getElementById(e),
    F = getById("panel"),
    T = getById("table"),
    Pe = getById("stage"),
    b = getById("pop"),
    xe = (e) => "./assets/" + e + ".webp",
    Le = (e) => "./audio/" + e + ".mp3",
    qe = {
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
    l = (e) => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${qe[e]}"/></svg>`,
    o = (e, t, s = "", n = "") => `<button class="${s}" data-act="${e}" ${n}>${t}</button>`;
  Object.assign(qe, {
    pie: "M10 3A9 9 0 1 0 21 14H10ZM14 2v8h8A9 9 0 0 0 14 2Z",
    share:
      "M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM1.5 21v-1a6.5 6.5 0 0 1 13 0v1M16 5a3.6 3.6 0 0 1 0 7m2 3q4 1 4 6",
    star: "M12 2l3 6 7 1-5 5 1.2 7L12 18l-6.2 3L7 14 2 9l7-1Z",
    layer: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
    undo: "M4 11h11a5 5 0 0 1 0 10H9M9 6l-5 5 5 5",
    redo: "M3 10A9 9 0 1 1 5 18M3 4v6h6",
    play: "M6 4l13 8L6 20z",
    swap: "M3 7h17l-4-4m5 14H4l4 4",
    cut: "M9 7a3.3 3.3 0 1 1-6.6 0A3.3 3.3 0 0 1 9 7ZM9 17a3.3 3.3 0 1 1-6.6 0A3.3 3.3 0 0 1 9 17ZM8.4 9l12 11M8.4 15l12-11",
    food: "M4 3v6q0 3 4 3t4-3V3M8 3v18M19 21V3q-4 4-3 10h3",
    plus: "M4 12h16M12 4v16",
    minus: "M4 12h16",
  });
  const J = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, n) => t(n),
      ).join(""),
    D = ["披萨", "西瓜", "巧克力", "吐司"],
    Oe = ["张", "块", "块", "片"],
    Be = [2, 3, 4, 5, 6, 8],
    A = [
      [6, 2],
      [9, 3],
      [8, 4],
      [12, 3],
      [12, 4],
      [8, 2],
      [10, 2],
      [6, 3],
    ],
    U = (e, t = "", s = "") => `<img draggable="false" class="${s}" src="${xe(e)}" alt="${t}">`,
    pe = (e) => document.querySelector('[data-act="' + e + '"]'),
    Q = (e = "listen", t = "听讲解") => o(e, l("sound"), "say", 'aria-label="' + t + '" title="' + t + '"'),
    ne = (e, t) => `<span class="frac" aria-label="${t}分之${e}"><b>${e}</b><b>${t}</b></span>`,
    H = (e) => "<strong>" + e + "</strong>",
    Te = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    te = (e) => Math.floor(Math.random() * e),
    Qe = (e) => {
      const t = e.slice();
      for (let s = t.length - 1; s > 0; s--) {
        const n = te(s + 1);
        [t[s], t[n]] = [t[n], t[s]];
      }
      return t;
    };
  let w = 0,
    u = {
      sound: true,
      stars: [],
    },
    ae = true;
  const Ae = "share-kitchen-v1";
  try {
    let e = JSON.parse(localStorage.getItem(Ae));
    Array.isArray(e == null ? undefined : e.stars) &&
      e.stars.length <= 15 &&
      e.stars.every((t) => Number.isInteger(t) && t >= 0 && t < 15) &&
      (u = e);
  } catch {
    ae = false;
  }
  function fe() {
    try {
      localStorage.setItem(Ae, JSON.stringify(u));
      ae = true;
    } catch {
      ae = false;
    }
  }
  let ye,
    _ = new Audio(),
    z = new Audio(),
    R = 0,
    q = null,
    he = 0,
    g = false,
    S = null,
    $ = null;
  function K(e) {
    clearTimeout(ye);
    getById("toast").textContent = e;
    getById("toast").classList.add("show");
    ye = setTimeout(() => getById("toast").classList.remove("show"), 2300);
  }
  function ve() {
    getById("sound").innerHTML = l(u.sound ? "sound" : "mute");
    getById("sound").setAttribute("aria-pressed", u.sound);
    getById("sound").setAttribute("aria-label", (getById("sound").title = u.sound ? "关闭声音" : "打开声音"));
  }
  function c(e = "tap") {
    u.sound && ((_.volume = 0.56), (_.src = Le(e)), _.play().catch(() => {}));
  }
  function h() {
    R++;
    z.onended = z.onerror = null;
    z.pause();
    q &&
      (q.classList.remove("playing"),
      (q.innerHTML = l("sound")),
      q.setAttribute("aria-label", q.title),
      (q = null));
  }
  function y(e, t = null) {
    const s = q && t === q;
    if ((h(), s || (t && !u.sound && ((u.sound = true), ve(), fe()), !u.sound))) return;
    const n = R,
      i = [e].flat();
    t &&
      ((q = t),
      q.classList.add("playing"),
      (q.innerHTML = l("pause")),
      q.setAttribute("aria-label", "停止朗读"));
    function a() {
      if (n === R) {
        if (!i.length) {
          h();
          return;
        }
        z.onended = a;
        z.onerror = () => {
          n === R && (h(), K("请检查音频文件是否齐全。"));
        };
        z.src = Le(i.shift());
        z.play().catch(() => {
          n === R && h();
        });
      }
    }
    a();
  }
  function Z() {
    var e;
    clearTimeout(he);
    g = false;
    h();
    _.pause();
    S && S();
    S = null;
    $ && ((e = $.clone) == null || e.remove(), ($ = null));
  }
  function me() {
    Te() ||
      (getById("party").innerHTML = J(
        28,
        (e) =>
          `<i style="--x:${te(98)}%;--dx:${te(220) - 110}px;--delay:${te(260)}ms;background:${["#ffab16", "#ff6151", "#2fba9a", "#488cff", "#ffe443"][e % 5]}"></i>`,
      ));
  }
  const ce = (e, t = 252) => [300 + t * Math.sin(e), 300 - t * Math.cos(e)];
  function Xe(e, t, s = false) {
    const n = e < 2,
      i = (Math.PI * 2) / t,
      a = (r) => r + (s && r === 1 ? 0.42 : 0);
    return Array.from(
      {
        length: t,
      },
      (r, d) => {
        const m = a(d),
          V = a(d + 1),
          re = (m + V) / 2;
        if (n) {
          let G = i * m,
            W = i * V,
            E = i * re,
            j = ce(G),
            M = ce(W),
            C = ce(E, t === 2 ? 112 : 154);
          return {
            outline: `M300 300L${j}A252 252 0 ${W - G > Math.PI ? 1 : 0} 1 ${M}Z`,
            line: "M300 300L" + j,
            x: C[0],
            y: C[1],
            tx: Math.sin(E),
            ty: -Math.cos(E),
            ax: 0,
            ay: t === 2 ? 108 : 153,
            spin: (-E * 180) / Math.PI,
          };
        }
        const O = 70 + (460 * m) / t,
          B = (460 * (V - m)) / t;
        return {
          outline: `M${O} 120h${B}v360h-${B}Z`,
          line: d ? `M${O} 120v360` : "",
          x: O + B / 2,
          y: 300,
          tx: (d - (t - 1) / 2) * 0.62,
          ty: 0,
          ax: 300 - O - B / 2,
          ay: 0,
          spin: 0,
        };
      },
    );
  }
  const He = (e, t, s, n = [], i = false) => {
    const a = e < 2,
      r = Xe(e, t, i),
      d = s === "whole",
      m = s === "judge",
      [V, re, O, B] = a ? [47, 47, 506, 506] : [69, 119, 462, 362],
      G = `<defs><pattern id="skin" x="0" y="0" width="600" height="600" patternUnits="userSpaceOnUse"><image x="${V}" y="${re}" width="${O}" height="${B}" preserveAspectRatio="none" href="${xe("f" + e)}"/></pattern></defs>`,
      W = r
        .map((M, C) => {
          let ee = n.includes(C),
            be = (d ? 0 : m ? 8 : a ? 13 : 12) + (ee && a ? 14 : 0),
            Ne = m
              ? ""
              : `role="button" tabindex="0" aria-label="${d ? "按虚线等分" : "第 " + (C + 1) + " 份"}" data-act="slice:${C}" aria-pressed="${ee}"`;
          return `<g class="piece ${ee ? "picked" : ""}" ${Ne} style="--dx:${M.tx * be}px;--dy:${M.ty * be + (ee && !a ? -22 : 0)}px;--ax:${M.ax}px;--ay:${M.ay}px;--spin:${M.spin}deg;--lag:${C * 60}ms"><path d="${M.outline}" fill="url(#skin)" class="shape"/><path d="${M.outline}" class="rim"/><g class="choiceMark" transform="translate(${M.x},${M.y})"><circle r="24" fill="#0ba881" stroke="#fff" stroke-width="5"/><path d="M-11 0l7 7 15-15" fill="none" stroke="white" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
        })
        .join(""),
      E = r.map((M) => M.line).join(""),
      j = d
        ? `<g class="cuts" fill="none" stroke-linecap="round"><path stroke="#653017" stroke-opacity=".78" stroke-width="10" d="${E}"/><path stroke="#fffdf3" stroke-width="6" stroke-dasharray="12 12" d="${E}"/>${a ? '<circle cx="300" cy="300" r="9" fill="white" stroke="#894721" stroke-width="4"/>' : ""}</g>`
        : "";
    return `<div class="dish ${a ? "round" : "oblong"}" id="plate"><svg viewBox="0 0 600 600" role="group" aria-label="${D[e]}，${t} 份" class="meal ${s}">${G}${W}${j}</svg></div>`;
  };
  let k = {
    k: 0,
    d: 4,
    split: false,
    sel: [],
  };
  function oe() {
    const { k: e, d: t, sel: s, split: n } = k;
    T.innerHTML = He(e, t, n ? "open" : "whole", s);
    const i = s.length;
    let a = n
      ? i
        ? "选了 " + H(i) + " 份，占整个" + D[e] + "的 " + ne(i, t)
        : "每一份是整个" + D[e] + "的 " + ne(1, t)
      : "把 1 " + Oe[e] + D[e] + "平均分成 " + H(t) + " 份";
    F.innerHTML = `<div class="setting"><h2>选一种食物</h2>${Q("listen", "听操作提示")}</div>
 <div class="foods">${D.map((r, d) => o("food:" + d, U("t" + d) + r, "sample", 'aria-pressed="' + (d === e) + '"')).join("")}</div>
 <h2>分成几等份？</h2>
 <div class="numbers">${Be.map((r) => o("parts:" + r, r, "num", 'aria-pressed="' + (t === r) + '"')).join("")}</div>
 <div class="hint result" aria-live="polite">${l("lamp")}<span>${a}</span>${n ? Q("fraction", "听分数读音") : ""}</div>
 <div class="actions">${n ? o("whole", l("redo") + "拼回去", "light") + o("stack", l("layer") + "叠一叠", "primary") : o("cut", l("cut") + "开始等分", "primary")}</div>`;
    n && T.insertAdjacentHTML("beforeend", '<p class="dishTip">点选或取消，看看占几分之几</p>');
  }
  function Me() {
    k.split = true;
    k.sel = [];
    h();
    oe();
    c("split");
    getById("plate").classList.add("opening");
    y("f" + k.d + "1");
  }
  function ke(e) {
    const t = w === 0 ? k : I(),
      s = t.sel;
    s.includes(e) ? s.splice(s.indexOf(e), 1) : s.push(e);
    w ? (h(), X()) : (oe(), y(s.length ? "f" + t.d + s.length : "empty"));
    c();
  }
  function Ye() {
    h();
    g = true;
    c("tick");
    const e = getById("plate"),
      t = pe("stack");
    e.classList.remove("opening");
    e.classList.add("stacked");
    t.innerHTML = l("layer") + "展开";
    y("stack");
    T.querySelector(".dishTip").textContent = "每一块都能完全重合，一样大！";
    S = () => {
      e.classList.remove("stacked");
      t.innerHTML = l("layer") + "叠一叠";
      T.querySelector(".dishTip").textContent = "点选或取消，看看占几分之几";
    };
    he = setTimeout(() => {
      g = false;
      S == null || S();
      S = null;
    }, 5100);
  }
  const de = ["小猫", "小兔", "小熊", "熊猫"];
  let x = 0,
    Y = [],
    L = [],
    N = false;
  function ge(e) {
    x = (e + A.length) % A.length;
    Y = Array(A[x][1]).fill(0);
    L = [];
    N = false;
  }
  ge(0);
  function Se(e, t, s = 0, n = true, i = true) {
    let a = e - t.reduce((d, m) => d + m, 0);
    const r = t.length;
    return `<div class="tray ${n ? "" : "simple"}" style="--cols:${r}">
 <div class="basket ${a > 8 ? "big" : ""}"><div class="fruitRow">${a ? J(a, () => U("b" + s, s ? "香蕉" : "苹果", "fruit")) : "<b>全部分完啦</b>"}</div>${n ? '<span class="left">还剩 ' + a + (s ? " 根" : " 个") + "</span>" : ""}</div>
 <div class="bowls">${t.map((d, m) => o("give:" + m, U("a" + m, de[m], "avatar") + `<span class="bowl" data-size="${Math.min(d, 6)}">${J(d, () => U("b" + s, "", "fruit"))}</span><span class="tally">${de[m]} <b>${d}</b> ${s ? "根" : "个"}</span>`, "guest", 'aria-label="给' + de[m] + "分水果，已有" + d + '个" ' + (i ? "" : "disabled"))).join("")}</div></div>`;
  }
  function P() {
    let [e, t] = A[x],
      s = e - L.length;
    T.innerHTML = Se(e, Y, x % 2, true, !N && !g);
    let n = g
      ? "每次给每人一个，轮流分。"
      : N
        ? "每人分到 " + H(e / t) + (x % 2 ? " 根，是全部的 " : " 个，是全部的 ") + ne(1, t)
        : s
          ? "拖动水果，或点盘子放入一个。"
          : "都分完了，每人一样多吗？";
    F.innerHTML = `<div class="setting"><h2>把水果分给小伙伴</h2>${Q("listen", "听分配方法")}</div>
 <div class="question">${H(e)} ${x % 2 ? "根" : "个"}${x % 2 ? "香蕉" : "苹果"}，平均分给 ${H(t)} 人，<br>每人能分到多少？${Q("problem", "听题目")}</div>
 <div class="tools">${o("undo", l("undo") + "撤回", "lite", !L.length || g || N ? "disabled" : "")}${o("reset", l("redo") + "重分", "lite")}${o("auto", l("play") + "演示", "lite", g ? "disabled" : "")}</div>
 <div class="hint" aria-live="polite">${l("lamp")}<span>${n}</span></div>
 <div class="actions">${N ? o("nextSet", "再分一次" + l("next"), "primary") : o("nextSet", l("swap") + "换一题", "light") + o("check", l("check") + "检查", "primary", g ? "disabled" : "")}</div>`;
  }
  function Ie(e) {
    if (N || g) return;
    const [t, s] = A[x];
    if (L.length === t) {
      K("已经分完啦，点检查或撤回。");
      return;
    }
    h();
    Y[e]++;
    L.push(e);
    c("drop");
    P();
    pe("give:" + e).classList.add("bump");
  }
  function Ee() {
    const [e, t] = A[x];
    if (Y.every((s) => s === e / t)) ((N = true), P(), c("right"), y("same"), me());
    else {
      let s =
        L.length < e ? "还有 " + (e - L.length) + " 个水果没分完。" : "每人拿得不一样多，试试撤回或重分。";
      F.querySelector(".hint span").textContent = s;
      c("miss");
      y("retry");
    }
  }
  function Ve() {
    Z();
    ge(x);
    g = true;
    const [e, t] = A[x];
    function s() {
      Y[L.length % t]++;
      L.push(L.length % t);
      c("drop");
      P();
      L.length === e ? ((g = false), Ee()) : (he = setTimeout(s, Te() ? 80 : 430));
    }
    s();
  }
  T.addEventListener("pointerdown", (e) => {
    if (w !== 1 || g || $ || !e.isPrimary || e.button !== 0 || !e.target.closest(".basket .fruit")) return;
    e.preventDefault();
    h();
    const t = e.target.cloneNode();
    t.className = "dragging";
    document.body.appendChild(t);
    T.setPointerCapture(e.pointerId);
    $ = {
      id: e.pointerId,
      clone: t,
      el: e.target,
    };
    e.target.style.opacity = ".35";
    Ce(e);
  });
  function Ce(e) {
    var t, s, n;
    !$ ||
      $.id !== e.pointerId ||
      (($.clone.style.left = e.clientX + "px"),
      ($.clone.style.top = e.clientY + "px"),
      (t = document.querySelector(".over")) == null || t.classList.remove("over"),
      (n = (s = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : s.closest(".guest")) ==
        null || n.classList.add("over"));
  }
  T.addEventListener("pointermove", Ce);
  function De(e) {
    var s, n;
    if (!$ || $.id !== e.pointerId) return;
    const t = (s = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : s.closest(".guest");
    (n = document.querySelector(".over")) == null || n.classList.remove("over");
    $.clone.remove();
    $.el.style.opacity = "";
    $ = null;
    e.type === "pointerup" && (t ? Ie(Number(t.dataset.act.split(":")[1])) : K("拖到盘子里，或直接点盘子。"));
  }
  for (let e of ["pointerup", "pointercancel", "lostpointercapture"]) T.addEventListener(e, De);
  const $e = ["辨等分", "算一算", "选几份"];
  function Re(e) {
    const t = e % 5,
      s = {
        id: e,
        type: Math.floor(e / 5),
        sel: [],
        tried: [],
        won: false,
      };
    if (e < 5)
      ((s.k = [0, 2, 1, 3, 0][t]),
        (s.d = [2, 3, 4, 4, 6][t]),
        (s.uneven = t % 2 === 1 || t === 4),
        (s.options = ["一样大", "不一样大"]),
        (s.ans = +s.uneven),
        (s.prompt = "每一份都一样大吗？"),
        (s.explain = s.uneven ? "有大有小，没有平均分。" : "每一份都一样大，分成了 " + s.d + " 等份。"),
        (s.voice = "fair"));
    else if (e < 10) {
      const [n, i] = A[[0, 2, 6, 3, 1][t]];
      s.t = n;
      s.d = i;
      s.prompt = H(n) + " 个水果，平均分成 " + H(i) + " 份，每份几个？";
      const a = n / i;
      s.options = Qe([a - 1, a, a + 1]).map((r) => r + " 个");
      s.ans = s.options.indexOf(a + " 个");
      s.explain = n + " ÷ " + i + " = " + a + "，每份 " + a + " 个。";
      s.voice = "q" + n + "x" + i;
    } else
      ((s.k = [1, 3, 0, 2, 0][t]),
        (s.d = [2, 3, 4, 5, 8][t]),
        (s.n = [1, 1, 3, 2, 5][t]),
        (s.prompt = "请在图中选出整体的 " + ne(s.n, s.d)),
        (s.explain = "平均分成 " + s.d + " 份，选中其中的 " + s.n + " 份。"),
        (s.voice = ["take", "f" + s.d + s.n]));
    return s;
  }
  let p = 0,
    f,
    se = {};
  const I = () => f.qs[f.at];
  function ue(e, t = null) {
    p = e;
    f = {
      qs: (
        t ||
        Array.from(
          {
            length: 5,
          },
          (s, n) => e * 5 + n,
        )
      ).map(Re),
      at: 0,
      end: false,
      review: !!t,
    };
    se[e] = f;
  }
  ue(0);
  function we() {
    return (
      '<div class="levels">' +
      $e.map((e, t) => o("level:" + t, e, "", 'aria-pressed="' + (t === p) + '"')).join("") +
      "</div>"
    );
  }
  function X() {
    const e = I(),
      t = f.qs.length,
      s = f.at;
    if (f.end) {
      const a = f.qs.filter((r) => !r.tried.length).length;
      T.innerHTML = `<div class="finish">${U("a0", "小猫厨师")}<div>${J(3, () => l("star"))}</div></div>`;
      F.innerHTML =
        we() +
        `<div class="final"><h2>${f.review ? "错题练习" : $e[p]}完成！</h2><p>一次答对 ${H(a)} / ${t} 题</p><p>共收集 ${H(u.stars.length)} / 15 颗星</p></div><div class="actions">${a < t ? o("review", "练错题", "light") : o("restart", "再玩一次", "light")}${o("advance", p === 2 ? "回第一关" : "下一关" + l("next"), "primary")}</div>`;
      return;
    }
    p === 1
      ? (T.innerHTML = Se(e.t, Array(e.d).fill(e.won ? e.t / e.d : 0), s % 2, false, false))
      : (T.innerHTML = He(e.k, e.d, p ? "open" : "judge", e.sel, e.uneven));
    const n = e.options
        ? e.options
            .map((a, r) =>
              o(
                "answer:" + r,
                a,
                "opt " + (e.won && e.ans === r ? "ok" : e.tried.includes(r) ? "bad" : ""),
                e.won || e.tried.includes(r) ? "disabled" : "",
              ),
            )
            .join("")
        : o("clear", "清空", "light", e.won ? "disabled" : "") +
          o("submit", "确定", "primary", e.won ? "disabled" : ""),
      i = e.won
        ? "答对了！" + e.explain
        : e.tried.length
          ? "再想一想。" +
            ["比较每一份的大小。", "可以轮流分一分。", "分母表示等分的份数，分子表示选中的份数。"][p]
          : ["看大小，不能只数块数。", "想想每个盘子里要放几个。", "点图中的小块，再点确定。"][p];
    F.innerHTML =
      we() +
      `<div class="quizLine"><span>${f.review ? "错题练习" : "第"} ${s + 1} / ${t} 题</span><div>${f.qs.map((a) => `<i class="${a.won ? "yes" : a === e ? "now" : ""}"></i>`).join("")}</div>${Q("listen", "听题目")}</div>
 <div class="prompt">${e.prompt}</div><div class="answers">${n}</div>
 <div class="feedback ${e.won ? "ok" : e.tried.length ? "bad" : ""}" aria-live="polite"><span>${i}</span>${e.won ? o("nextQ", (s === t - 1 ? "看成绩" : "下一题") + l("next"), "primary") : p === 2 ? "已选 " + e.sel.length + " 份" : ""}</div>`;
  }
  function Ue(e) {
    const t = I();
    if (t.won) return;
    if (t.type === 2 && !t.sel.length) {
      K("点选图中的食物。");
      y("empty");
      return;
    }
    (p === 2 ? t.n === t.sel.length : e === t.ans)
      ? ((t.won = true),
        u.stars.includes(t.id) || (u.stars.push(t.id), fe(), (getById("score").textContent = u.stars.length)),
        c("right"),
        me(),
        y("good"))
      : (t.tried.push(e), c("miss"), y("again"));
    X();
  }
  function _e() {
    I().won &&
      (f.at === f.qs.length - 1
        ? ((f.end = true), c("finish"), y(f.review ? "good" : "done"), me())
        : (f.at++, c(), y(I().voice)),
      X());
  }
  function ie() {
    Pe.className = ["cut", "share", "quiz"][w];
    document.querySelectorAll("nav button").forEach((e, t) => e.setAttribute("aria-pressed", w === t));
    [oe, P, X][w]();
  }
  function ze(e, t) {
    Z();
    b.innerHTML = `<div class="setting"><h2 id="caption">${e}</h2>${o("close", l("close"), "hudbtn", 'aria-label="关闭"')}</div>${t}`;
    document.body.classList.add("lock");
    b.showModal ? b.showModal() : (b.setAttribute("open", ""), document.body.classList.add("old"));
    b.scrollTop = 0;
  }
  function le() {
    h();
    b.close && b.open ? b.close() : b.removeAttribute("open");
    document.body.classList.remove("lock", "old");
    b.innerHTML = "";
  }
  function Fe() {
    ze(
      "怎样才是等分？",
      `<div class="lesson"><p>一个物体平均分，每份一样大。<br>一些物品平均分，每份一样多。</p>${Q("lesson", "听等分讲解")}</div>
 <p><b>切一切</b>　选食物和份数，再点「开始等分」。点选小块，看看它们占整体的几分之几。点「叠一叠」比较大小。</p>
 <p><b>分一分</b>　把水果拖到盘子，或点一个盘子放入一个水果。要全部分完，每人一样多。</p>
 <p><b>闯一闯</b>　每关 5 题。比一比、算一算、点选几份，每答对一道新题就有一颗星。</p>${o("close", "我知道了", "primary full")}`,
    );
  }
  function Je() {
    ze(
      "我的星星",
      `<div class="bigstar">${l("star")}${u.stars.length} / 15</div>${$e.map((e, t) => o("go:" + t, `<b>${e}</b><div>${J(5, (s) => '<span class="' + (u.stars.includes(t * 5 + s) ? "have" : "") + '">' + l("star") + "</span>")}</div>${l("next")}`, "rank")).join("")}<p>每题最多收集一颗星。${ae ? "星星保存在当前浏览器里。" : "本机未开启存储，关闭页面后记录会消失。"}</p>${o("close", "继续学习", "primary full")}`,
    );
  }
  function Ze(e, t) {
    const [s, n] = e.split(":"),
      i = Number(n);
    if (s === "sound") {
      u.sound = !u.sound;
      ve();
      fe();
      h();
      _.pause();
      c();
      K(u.sound ? "声音已开启" : "声音已关闭");
      return;
    }
    if (!$) {
      if (s === "close") {
        le();
        return;
      }
      if (s === "lesson") {
        y("lesson", t);
        return;
      }
      if (s === "mode") {
        Z();
        w = i;
        ie();
        c();
        return;
      }
      if (s === "awards" || s === "help") {
        w === 1 && g && (Z(), P());
        s === "help" ? Fe() : Je();
        return;
      }
      if (s === "reset" || s === "nextSet") {
        Z();
        ge(x + (s === "nextSet" ? 1 : 0));
        P();
        c();
        return;
      }
      if (g && s === "stack") {
        Z();
        c();
        return;
      }
      if (!g)
        switch (s) {
          case "listen":
            y(w === 0 ? (k.split ? "pick" : "cut") : w === 1 ? "share" : I().voice, t);
            break;
          case "fraction":
            y("f" + k.d + (k.sel.length || 1), t);
            break;
          case "problem":
            y("q" + A[x].join("x"), t);
            break;
          case "food":
          case "parts":
          case "whole":
            h();
            s === "food" && (k.k = i);
            s === "parts" && (k.d = i);
            k.split = false;
            k.sel = [];
            oe();
            c();
            break;
          case "cut":
            Me();
            break;
          case "slice":
            w === 0 ? (k.split ? ke(i) : Me()) : w === 2 && p === 2 && !I().won && ke(i);
            break;
          case "stack":
            Ye();
            break;
          case "give":
            Ie(i);
            break;
          case "undo":
            L.length && (h(), Y[L.pop()]--, c(), P());
            break;
          case "auto":
            Ve();
            break;
          case "check":
            Ee();
            break;
          case "go":
          case "level":
          case "advance": {
            s === "go" && le();
            h();
            w = 2;
            p = s === "advance" ? (p + 1) % 3 : i;
            !se[p] || (s === "advance" && se[p].end) ? ue(p) : (f = se[p]);
            ie();
            c();
            break;
          }
          case "answer":
          case "submit":
            Ue(i || 0);
            break;
          case "clear":
            h();
            I().sel = [];
            X();
            c();
            break;
          case "nextQ":
            _e();
            break;
          case "review":
          case "restart":
            h();
            ue(p, s === "review" ? f.qs.filter((a) => a.tried.length).map((a) => a.id) : null);
            X();
            c();
            break;
        }
    }
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("[data-act]");
    t && !t.disabled && Ze(t.dataset.act, t);
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target.closest(".piece[data-act]");
    if ((e.key === "Enter" || e.key === " ") && t) {
      e.preventDefault();
      Ze(t.dataset.act, t);
      const s = pe(t.dataset.act);
      s == null ||
        s.focus({
          preventScroll: true,
        });
    }
  });
  b.addEventListener("cancel", (e) => {
    e.preventDefault();
    le();
  });
  b.addEventListener("click", (e) => {
    if (e.target !== b) return;
    let t = b.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && le();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (Z(), ie());
  });
  document.querySelectorAll("[data-icon]").forEach((e) => (e.outerHTML = l(e.dataset.icon)));
  getById("score").textContent = u.stars.length;
  ve();
  ie();
})();
