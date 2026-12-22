(() => {
  const st = {},
    wt = {
      slice: "M3 21 8 2c7 1 13 6 14 14L3 21ZM7 6c6 1 10 5 11 11M10 11h.01M9 16h.01M14 14h.01",
      order: "M9 4H6Q4 4 4 6v14q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-3M9 2h6v5H9zM8 12h8m-8 5h5",
      scale: "M12 3v18m-5 0h10M3 6h18M5 7 1.5 15h7L5 7M1.5 15q3.5 5 7 0M19 7l-3.5 8h7L19 7m-3.5 8q3.5 5 7 0",
      sound: "M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
      mute: "M2 9h5l5-5v16l-5-5H2zM17 10l5 5m-5 0 5-5",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3h.01",
      receipt: "M4 3l3 2 3-2 2 2 2-2 3 2 3-2v18l-3-2-3 2-2-2-2 2-3-2-3 2V3M8 10h8m-8 4h5",
      reset: "M3 4v6h6m-6 0a9 9 0 1 1 2 8",
      touch:
        "M9 13V6a1.6 1.6 0 0 1 3.2 0v5-1a1.6 1.6 0 0 1 3.2 0v1.5a1.6 1.6 0 0 1 3.2 0V13a1.6 1.6 0 0 1 3.2 0v3q0 6-5 6h-5q-2 0-4-3l-4-6q0-3 3-2l2.2 2ZM5 7a5.5 5.5 0 1 1 11 0",
      knife:
        "M15 8.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0M8.5 8.5l6 6m-2 1.5 4-4m-1.9 2.2 6.3 4.2q2.4 2.5-1 3.5l-5.7-7.4",
      plus: "M5 12h14M12 5v14",
      minus: "M5 12h14",
      close: "M6 6l12 12M6 18 18 6",
      check: "M4 12l5 5L20 6",
      stop: "M6 6h12v12H6z",
      arrow: "M4 12h16m-7-7 7 7-7 7",
      menu: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      bulb: "M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8zM10 21h4M12 17v-5m-2-2 2 2 2-2",
      star: "M12 2l3 6.4 7 1-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1z",
    };
  function f(t) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="${t === "star" || t === "stop" ? "currentColor" : "none"}" stroke-width="${t === "touch" ? 1.65 : 2.15}" stroke-linecap="round" stroke-linejoin="round"><path d="${wt[t]}"/></svg>`;
  }
  const select = (t) => document.querySelector(t),
    Q = (t) => Array.from(document.querySelectorAll(t));
  Q("[data-icon]").forEach((t) => (t.innerHTML = f(t.dataset.icon)));
  const [nt, Y, it] = [
      ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"],
      [
        [2, 1, "一人一半", "把披萨平均切成 2 份，给我其中的 1 份。", "两份中的一份就是一半。"],
        [3, 2, "朋友来做客", "平均切成 3 份，选出 2 份打包。", "把整个披萨平均分成三份，取其中两份。"],
        [4, 3, "野餐时间", "我想要四分之三，请按分母来切。", "分母是 4，分子是 3。"],
        [5, 2, "双人午餐", "切成 5 等份，给两位客人每人 1 块。", "两人各拿一块，共拿 2 块。"],
        [6, 5, "留给小猫", "平均切成 6 份，留下 1 份，其余都给我。", "6 份减去 1 份，剩下 5 份。"],
        [8, 4, "一样多", "平均切成 8 份，给我半张披萨。", "8 的一半是 4，八分之四等于二分之一。"],
        [6, 2, "换个切法", "平均切成 6 份，选出整张的三分之一。", "把 6 份分为 3 组，一组有 2 份。"],
        [8, 6, "换算大厨", "切成 8 等份，给我整张的四分之三。", "每四分之一有 2 块，3 个四分之一就是 6 块。"],
        [
          10,
          7,
          "合并订单",
          "切成 10 等份。姐姐要 3 块，弟弟要 4 块，一共选几块？",
          "3 块加 4 块，共选 7 块。",
        ],
        [9, 5, "下午茶", "平均切成 9 份，吃掉 4 份，选出剩下的部分。", "9 减去 4，还剩 5 份。"],
        [
          12,
          8,
          "全家分享",
          "平均切成 12 份，给我整张的三分之二。",
          "12 块分成 3 组，每组 4 块，2 组就是 8 块。",
        ],
        [
          12,
          9,
          "店长考验",
          "切成 12 等份，选出整张的一半，再加上整张的四分之一。",
          "半张有 6 块，四分之一张有 3 块，合起来是 9 块。",
        ],
      ],
      [
        [1, 4, 3, 4],
        [4, 6, 2, 6],
        [1, 2, 1, 4],
        [1, 6, 1, 3],
        [1, 2, 2, 4],
        [3, 4, 2, 3],
        [2, 6, 1, 3],
        [4, 8, 5, 8],
        [2, 5, 1, 2],
        [6, 8, 9, 12],
        [5, 6, 7, 9],
        [7, 12, 3, 5],
      ],
    ],
    k = select("#modal"),
    b = select("#pie"),
    ot = "pizzetta_01",
    z = matchMedia("(prefers-reduced-motion:reduce)"),
    rt = (t) => st[t] || "./audio/" + t + ".mp3",
    V = new Audio(),
    H = new Audio(),
    lt = () => ({
      n: 8,
      mask: 7,
      done: true,
      cuts: 0,
    }),
    S = () => ({
      n: 4,
      mask: 0,
      done: false,
      cuts: 0,
    });
  let p = {
    mode: 0,
    indices: [0, 0, 0],
    stars: [[], [], []],
    sound: true,
    play: lt(),
    job: S(),
  };
  function J(t) {
    return (1 << t) - 1;
  }
  function D(t) {
    let e = 0;
    for (; t;) ((e += t & 1), (t >>>= 1));
    return e;
  }
  try {
    let t = JSON.parse(localStorage.getItem(ot));
    [0, 1, 2].includes(t == null ? undefined : t.mode) &&
      [t.job, t.play].every(
        (e) => e.n >= 2 && e.n <= 12 && Number.isInteger(e.n) && e.mask >= 0 && e.mask <= J(e.n),
      ) &&
      t.stars.length === 3 &&
      t.indices.every((e) => Number.isInteger(e) && e >= 0 && e < 12) &&
      (p = t);
  } catch {}
  function T() {
    try {
      localStorage.setItem(ot, JSON.stringify(p));
    } catch {}
  }
  let s,
    c,
    v,
    at,
    x = "",
    w = false,
    r = null;
  const M = (t) => {
    !p.sound || x || ((H.volume = 0.43), (H.src = rt(t)), H.play().catch(() => {}));
  };
  function ct() {
    Q('[data-act="say"]').forEach((t) => {
      let e = t.dataset.v === x;
      t.classList.toggle("speaking", e);
      t.innerHTML = f(e ? "stop" : "sound");
      t.setAttribute("aria-label", e ? "停止朗读" : t.dataset.label);
    });
  }
  function y() {
    V.pause();
    x = "";
    ct();
  }
  function Lt(t) {
    const e = x === t;
    y();
    !e &&
      (H.pause(),
      (x = t),
      ct(),
      (V.src = rt(t)),
      V.play().catch(() => {
        x === t && (y(), h("暂时无法播放，请检查音频文件。"));
      }));
  }
  V.onended = y;
  function F(t, e) {
    return `<button data-act="say" class="listen" aria-label="${e}" data-label="${e}" data-v="${t}">${f("sound")}</button>`;
  }
  function dt() {
    let t = select("#sound");
    t.innerHTML = f(p.sound ? "sound" : "mute");
    t.title = p.sound ? "关闭游戏音效" : "开启游戏音效";
    t.setAttribute("aria-pressed", p.sound);
  }
  function h(t = "", e = false) {
    let n = select("#toast");
    clearTimeout(at);
    n.className = t ? "visible" + (e ? " error" : "") : "";
    n.textContent = t;
    t && (at = setTimeout(() => h(), 2850));
  }
  const E = (t, e) => `<span class="frac" aria-label="${e}分之${t}"><b>${t}</b><b>${e}</b></span>`,
    R = (t, e) => (e ? R(e, t % e) : t);
  function ut(t, e) {
    return nt[e] + "分之" + nt[t];
  }
  function pt() {
    const { mask: t, n: e, done: n } = s,
      a = D(t),
      i = R(a, e),
      o = a === e ? "一整张" : a === 0 ? "还没选取" : i > 1 ? "也就是 " + a / i + "/" + e / i : "";
    return `<div class="amount">
 <div class="number">${E(a, e)}<div class="labels"><div><b>分子</b><span>选中的份数</span></div><div><b>分母</b><span>平均分的总份数</span></div></div></div>
 <div class="strips" aria-hidden="true">${Array.from(
   {
     length: e,
   },
   (d, u) => `<i class="${u < a ? "chosen" : ""}"></i>`,
 ).join("")}</div>
 <div class="reading"><span>读作</span><strong>${ut(a, e)}</strong>${F("f" + e + "-" + a, "朗读分数")}${o ? `<small>${o}</small>` : ""}</div></div>`;
  }
  function Ht() {
    let { n: t, done: e } = s,
      n = c ? `<button class="sub" data-act="hint">${f("bulb")}提示</button>` : "",
      a = e ? (c ? "submit" : "recut") : "auto";
    return `<div class="steps"><strong>平均切成</strong>
 <div class="stepper"><button aria-label="减少一份" data-act="set" data-v="${t - 1}" ${t <= 2 ? "disabled" : ""}>${f("minus")}</button><span><b>${t}</b> 份</span><button aria-label="增加一份" data-act="set" data-v="${t + 1}" ${t >= 12 ? "disabled" : ""}>${f("plus")}</button></div></div>
 <div class="quick">${[2, 3, 4, 6, 8, 10, 12].map((i) => `<button data-act="set" data-v="${i}" aria-pressed="${i === t}">${i}</button>`).join("")}</div>
 <div class="actions">${n}<button class="primary" data-act="${a}">${a === "submit" ? f("check") + "提交订单" : f("knife") + (e ? "重新切分" : "一键切开")}</button></div>`;
  }
  function U() {
    let { n: t, done: e, cuts: n } = s;
    select("#tip").innerHTML = e
      ? f("touch") + "点击披萨选取，再点一次放回"
      : f("knife") + `沿虚线划向圆心<b>${D(n)} / ${t}</b>`;
  }
  function Z() {
    select("#meter").innerHTML = pt();
    select("#slicer").innerHTML = Ht();
    U();
    qt();
    T();
  }
  function j() {
    if (
      (y(),
      h(),
      (r = null),
      k.open && k.close(),
      (c = p.mode),
      (v = p.indices[c]),
      (s = c ? p.job : p.play),
      (select("main").dataset.mode = c),
      Q("nav button").forEach((t, e) => t.setAttribute("aria-pressed", e === c)),
      dt(),
      c === 2)
    )
      (It(), (select("#request").innerHTML = ""), (b.innerHTML = ""));
    else {
      if (((select("#compare").innerHTML = ""), c)) {
        let t = Y[v];
        select("#request").innerHTML =
          `<div class="ask"><div class="orderhead">${kt()}<strong>${t[2]}</strong>${F("o" + v, "朗读订单")}</div><p>${t[3]}</p></div>`;
      } else select("#request").innerHTML = "";
      Z();
    }
    T();
  }
  function B(t) {
    t < 2 || t > 12 || ((s.n = t), (s.done = false), (s.mask = s.cuts = 0), Z(), M("tick"));
  }
  function W(t) {
    if (w || !s.done || c === 2) return;
    y();
    h();
    s.mask ^= 1 << t;
    let e = s.mask & (1 << t);
    M(e ? "tap" : "pop");
    let n = b.querySelector('[data-piece="' + t + '"]');
    n.classList.toggle("active", !!e);
    n.setAttribute("aria-pressed", !!e);
    select("#meter").innerHTML = pt();
    T();
  }
  function O(t, e, n = "") {
    y();
    h();
    k.className = n;
    k.innerHTML = `<button class="round close" data-act="close" aria-label="关闭">${f("close")}</button><h2 id="dlgTitle">${t}</h2>${e}`;
    k.open || k.showModal();
    k.scrollTop = 0;
  }
  function xt() {
    O(
      "小厨师指南",
      `<div class="help">
 <p>${f("slice")}<span><b>自由切分</b>按加减号选择 2 到 12 份，或点下方数字。用手指或拖动滚轮，沿虚线从饼边划到圆心。也能一键切开。</span></p>
 <p>${f("touch")}<span><b>看懂分数</b>点一块披萨选中它，再点就放回。分母表示平均分成几份，分子表示选中了几份。</span></p>
 <p>${f("order")}<span><b>订单挑战</b>先看订单，再切分、选取并提交。点题号可以换题，完成每题可收集一颗星。</span></p>
 <p>${f("scale")}<span><b>比比大小</b>比较两张同样大的披萨中打勾的部分，选出正确的符号。</span></p></div><button data-act="close" class="primary">开始动手</button>`,
    );
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && (y(), H.pause());
  });
  const K = Math.PI * 2,
    A = (t, e) => [300 + e * Math.sin(t), 300 - e * Math.cos(t)];
  function ft(t, e, n = false) {
    let a = "";
    for (let i = 0; i < t; i++) {
      let o = (K * i) / t,
        d = o + K / t,
        u = (o + d) / 2;
      const $ = `M300 300L${A(o, 299)}A299 299 0 0 1 ${A(d, 299)}Z`,
        q = (et) => `translate(${Math.sin(u) * et}px,${-Math.cos(u) * et}px)`,
        X = !!(e & (1 << i));
      let [P, N] = A(u, t === 2 ? 152 : 205);
      const C = n ? 33 : 25;
      a += `<g class="wedge ${X ? "active" : ""}" ${n ? "" : `data-piece="${i}" tabindex="0" role="button" aria-pressed="${X}" aria-label="第 ${i + 1} 块披萨"`} style="--at:${q(Math.max(4, t * 0.83))};--lift:${q(n ? 17 : 32)}">
 <path d="${$}" transform="translate(0 5)" fill="#7c370a" stroke="#703408" stroke-width="3"/>
 <path class="cheese" d="${$}" fill="url(#pizza)" stroke="#aa521b" stroke-width="2.7" stroke-linejoin="round"/>
 <g class="mark" transform="translate(${P} ${N}) scale(${C / 25})">
 <circle r="25" cy="3" fill="#683619" opacity=".35"/><circle r="24" fill="#169360" stroke="#fff" stroke-width="5"/>
 <path d="M-11 0l7 7L11-8" fill="none" stroke="#fff" stroke-linejoin="round" stroke-linecap="round" stroke-width="6"/></g></g>`;
    }
    return a;
  }
  function Tt() {
    let { n: t, cuts: e } = s,
      n =
        '<circle cx="300" cy="305" r="299" fill="#7d320b"/><circle cx="300" cy="300" r="300" fill="url(#pizza)"/>';
    for (let a = 0; a < t; a++) {
      const i = `M300 300 L${A((K * a) / t, 300)}`;
      n += `<g class="line ${e & (1 << a) ? "cut" : ""}" data-line="${a}"><path d="${i}" stroke="#762e13" stroke-width="9" opacity=".85"/><path d="${i}" stroke="white" stroke-width="5" stroke-dasharray="11 8"/></g>`;
    }
    return (
      n +
      '<circle cx="300" cy="300" r="14" fill="#e83c25" stroke="white" stroke-width="5"/><path id="trail" stroke="#fff4bf" stroke-linecap="round" stroke-width="8" fill="none"/>'
    );
  }
  function qt() {
    b.innerHTML = s.done ? ft(s.n, s.mask) : Tt();
    b.classList.toggle("prep", !s.done);
    b.setAttribute(
      "aria-label",
      s.done ? "披萨已切成 " + s.n + " 份，可点击选取" : "沿虚线划开披萨，或点一键切开",
    );
  }
  function ht() {
    s.done = true;
    s.mask = 0;
    s.cuts = 0;
    w = false;
    r = null;
    select("main").classList.remove("busy");
    Z();
    z.matches ||
      b.animate(
        [
          {
            transform: "scale(.975)",
          },
          {
            transform: "scale(1.012)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 250,
        },
      );
    M("bell");
  }
  function mt(t) {
    s.cuts |= 1 << t;
    b.querySelector('[data-line="' + t + '"]').classList.add("cut");
  }
  async function bt() {
    if (c === 2 || w || s.done) return;
    w = true;
    r = null;
    select("main").classList.add("busy");
    let t = document.createElement("img");
    t.src = select(".wheel img").src;
    t.alt = "";
    t.className = "rolling";
    z.matches || select(".board").append(t);
    M("cut");
    for (let e = 0; e < s.n; e++)
      s.cuts & (1 << e) ||
        ((t.style.transform = `rotate(${(e * 360) / s.n}deg)`),
        mt(e),
        U(),
        await new Promise((n) => setTimeout(n, z.matches ? 7 : Math.min(190, 840 / s.n))));
    t.remove();
    ht();
  }
  function Xt(t) {
    let e = b.getBoundingClientRect();
    return [((t.clientX - e.left) / e.width) * 700 - 350, ((t.clientY - e.top) / e.height) * 700 - 350];
  }
  function I(t) {
    var d;
    const [e, n] = Xt(t),
      a = r.points[r.points.length - 1] || [e, n],
      i = Math.max(1, Math.ceil(Math.hypot(e - a[0], n - a[1]) / 18));
    for (let u = 1; u <= i; u++) r.points.push([a[0] + ((e - a[0]) * u) / i, a[1] + ((n - a[1]) * u) / i]);
    const o = r.points.map(([u, $]) => u + 300 + "," + ($ + 300));
    (d = select("#trail")) == null || d.setAttribute("d", "M" + o.join("L"));
  }
  function vt(t) {
    let e = s.n,
      n = s.cuts;
    const a = (d, u) => (Math.atan2(d, -u) * e) / K;
    let i = false,
      o = new Map();
    for (let [d, u] of t) {
      let $ = Math.hypot(d, u);
      if (($ < 69 && (i = true), $ < 94 || $ > 354)) continue;
      let q = a(d, u),
        X = Math.round(q),
        P = (e + X) % e;
      if (Math.abs(q - X) > Math.min(0.46, e * 0.074)) continue;
      let [N, C] = o.get(P) || [400, 0];
      o.set(P, [Math.min(N, $), Math.max(C, $)]);
    }
    for (let [d, [u, $]] of o) i && u < 156 && $ > 215 && mt(d);
    n === s.cuts
      ? h("沿着白色虚线，从饼边划到红点。")
      : (h(), y(), M("cut"), s.cuts === J(e) ? ht() : (T(), U()));
  }
  let L,
    _ = 0;
  b.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-piece]");
    t.isPrimary &&
      s.done &&
      e &&
      t.pointerType === "touch" &&
      (L = {
        id: t.pointerId,
        i: +e.dataset.piece,
        x: t.clientX,
        y: t.clientY,
      });
    t.pointerType === "mouse" && (_ = 0);
    !(w || s.done || r || !t.isPrimary || t.button !== 0) &&
      (t.preventDefault(),
      b.setPointerCapture(t.pointerId),
      (r = {
        id: t.pointerId,
        points: [],
      }),
      I(t));
  });
  b.addEventListener("pointermove", (t) => {
    t.pointerId === (r == null ? undefined : r.id) && I(t);
  });
  b.addEventListener("pointerup", (t) => {
    var n;
    if ((L == null ? undefined : L.id) === t.pointerId) {
      let a = L;
      L = null;
      _ = Date.now() + 350;
      Math.hypot(t.clientX - a.x, t.clientY - a.y) < 18 && W(a.i);
      return;
    }
    if (t.pointerId !== (r == null ? undefined : r.id)) return;
    I(t);
    let e = r.points;
    r = null;
    (n = select("#trail")) == null || n.removeAttribute("d");
    vt(e);
  });
  b.addEventListener("pointercancel", () => {
    var t;
    L = null;
    r = null;
    (t = select("#trail")) == null || t.removeAttribute("d");
  });
  b.addEventListener("click", (t) => {
    if (t.detail && Date.now() < _) return;
    let e = t.target.closest("[data-piece]");
    e && W(+e.dataset.piece);
  });
  b.addEventListener("keydown", (t) => {
    t.target.hasAttribute("data-piece") &&
      ["Enter", " "].includes(t.key) &&
      (t.preventDefault(), W(+t.target.dataset.piece));
  });
  const Mt = (t) => (t > 0 ? "＞" : t < 0 ? "＜" : "＝"),
    $t = () => p.stars[c].filter(Boolean).length;
  function kt() {
    return `<button class="picker" data-act="pick" aria-label="选择题目">${f("menu")}${(c === 1 ? "订单 " : "第 ") + (v + 1)} / 12</button>`;
  }
  function Et() {
    O(
      c === 1 ? "选择订单" : "选择比大小题目",
      `<p>已获得 ${$t()} / 12 颗星</p><div class="levels">${Y.map((t, e) => `<button data-act="question" data-v="${e}" class="${v === e ? "current" : ""}"><span>${e + 1}</span>${c === 1 ? t[2] : "第 " + (e + 1) + " 题"}<i class="${p.stars[c][e] ? "gold" : ""}">${f("star")}</i></button>`).join("")}</div>`,
      "book",
    );
  }
  function It() {
    const [t, e, n, a] = it[v];
    function i(o, d, u) {
      return `<div class="half"><div class="board"><svg viewBox="-50 -50 700 700" role="img" aria-label="${u}侧选中${o}块，共${d}块">${ft(d, J(o), true)}</svg></div>${E(o, d)}</div>`;
    }
    select("#compare").innerHTML =
      `<div class="compareHead">${kt()}<h2>比较打勾的部分</h2>${F("q" + v, "朗读比较题")}</div><div class="two">${i(t, e, "左")}<strong class="questionMark">?</strong>${i(n, a, "右")}</div>
 <div class="choice">${[-1, 0, 1].map((o) => `<button data-act="answer" data-v="${o}" aria-label="${["小于", "等于", "大于"][o + 1]}">${Mt(o)}</button>`).join("")}</div>`;
  }
  function Pt(t, e, n, a) {
    let i = (e * a) / R(e, a);
    return e === a
      ? "两张披萨分成了相同的份数。每一块一样大，直接比较选中的块数就行。"
      : t === n
        ? "两边选的块数相同。同样大的披萨，平均分的份数越少，每一块就越大。"
        : `把两张披萨都平均分成 ${i} 份，左边相当于选了 ${(t * i) / e} 份，右边相当于选了 ${(n * i) / a} 份。`;
  }
  function At(t) {
    const [e, n, a, i] = it[v],
      o = e * i - a * n;
    if (Math.sign(o) !== t) {
      h(
        "再试一次。" +
          (n === i
            ? "每块一样大，数一数哪边打勾的块数多。"
            : e === a
              ? "块数相同，看一看哪边的每块更大。"
              : "两张披萨一样大，比较打勾部分的总面积。"),
        true,
      );
      M("try");
      let u = select('#compare [data-v="' + t + '"]');
      z.matches ||
        u.animate(
          [
            {
              transform: "translateX(5px)",
            },
            {
              transform: "translateX(-5px)",
            },
            {
              transform: "translateX(0)",
            },
          ],
          {
            duration: 250,
          },
        );
    } else yt(E(e, n) + "<em>" + Mt(o) + "</em>" + E(a, i), Pt(e, n, a, i));
  }
  function zt() {
    const [t, e] = Y[v];
    if (s.n !== t) h("先看平均分成几份。把下方的份数调到 " + t + "。");
    else if (!s.done) h("切成 " + t + " 份后，点选要打包的披萨块。");
    else {
      const n = [
        "只选其中一块，另一块留在盘里。",
        "选两块，留一块。",
        "分子告诉你要选几块。",
        "两位客人各要一块。",
        "只剩一块不打勾就对了。",
        "把 8 块平均分给两个人，每人分几块？",
        "把 6 块平均分为 3 组，选其中一组。",
        "每组 2 块，要选 3 组。",
        "把姐姐和弟弟要的块数加起来。",
        "从 9 块里去掉 4 块。",
        "每组 4 块，要选 2 组。",
        "半张是 6 块，再加上 12 块的四分之一。",
      ];
      h(D(s.mask) === e ? "已经选对了，提交订单吧！" : n[v]);
    }
    M("tick");
  }
  function Vt() {
    let [t, e, n, a, i] = Y[v],
      o = D(s.mask);
    if (t !== s.n || e !== o) {
      M("try");
      t !== s.n
        ? h(`订单要平均切成 ${t} 份。调整份数后再切一次吧！`, true)
        : h(o > e ? "选得有点多，点一下打勾的披萨就能放回。" : "还差一些，再选几块试试。", true);
      return;
    }
    yt(E(e, t) + "<strong>" + ut(e, t) + "</strong>", i);
  }
  function yt(t, e) {
    p.stars[c][v] = 1;
    T();
    let n = $t(),
      a = (v + 1) % 12;
    if (n < 12) for (; p.stars[c][a];) a = (a + 1) % 12;
    O(
      n === 12 ? "全部完成！" : c === 1 ? "订单完成！" : "比较正确！",
      `<img class="cat" alt="" src="${st.chef || "./art/chef.webp"}"><div class="answer">${t}</div>
 <p class="explain">${e}</p><p class="won">${f("star")} 已获得 ${n} / 12 颗星</p>
 <button class="primary" data-act="${n === 12 ? "pick" : "question"}" data-v="${a}">${n === 12 ? "查看全部题目" : c === 1 ? "下一单" : "下一题"}${f("arrow")}</button>
 <button class="retry" data-act="question" data-v="${v}">${f("reset")}再来一次</button>`,
      "success",
    );
    M(n === 12 ? "win" : "yes");
  }
  function jt() {
    c === 0 &&
      (p.play = {
        ...lt(),
        mask: 0,
      });
    c === 1 && (p.job = S());
    j();
    M("pop");
  }
  const G = {
    mode(t) {
      t !== c && ((p.mode = t), j(), M("bell"), scrollTo(0, 0));
    },
    set: B,
    reset: jt,
    auto: bt,
    recut() {
      B(s.n);
    },
    answer: At,
    submit: Vt,
    pick: Et,
    hint: zt,
    question(t) {
      p.indices[c] = t;
      c === 1 && (p.job = S());
      j();
      M("bell");
      scrollTo(0, 0);
    },
    help: xt,
    close() {
      k.close();
    },
    sound() {
      p.sound = !p.sound;
      T();
      dt();
      H.pause();
      M("tap");
      h(p.sound ? "游戏音效已开启" : "音效已关闭，仍可点喇叭听朗读");
    },
  };
  document.addEventListener("click", (t) => {
    var i, o;
    let e = t.target.closest("[data-act]");
    if (t.target === k) {
      let d = k.getBoundingClientRect();
      (t.clientX < d.left || t.clientX > d.right || t.clientY < d.top || t.clientY > d.bottom) && k.close();
    }
    if (!e || e.disabled || w || r) return;
    let n = e.dataset.act,
      a = e.dataset.v;
    if (n === "say") {
      Lt(a);
      return;
    }
    h();
    y();
    (i = G[n]) == null || i.call(G, +a);
    !t.detail &&
      n === "set" &&
      ((o = select('[data-act="set"][data-v="' + a + '"]:not([disabled])')) == null || o.focus());
  });
  j();
  const m = select(".wheel");
  let g,
    tt = false;
  m.addEventListener("pointerdown", (t) => {
    w ||
      r ||
      !t.isPrimary ||
      t.button !== 0 ||
      ((tt = false),
      (g = {
        x: t.clientX,
        y: t.clientY,
        id: t.pointerId,
      }),
      m.setPointerCapture(t.pointerId));
  });
  m.addEventListener("pointermove", (t) => {
    if ((g == null ? undefined : g.id) !== t.pointerId) return;
    let e = t.clientX - g.x,
      n = t.clientY - g.y;
    if (!r && Math.hypot(e, n) < 9) return;
    r ||
      ((tt = true),
      y(),
      h(),
      s.done && B(s.n),
      (r = {
        id: t.pointerId,
        points: [],
      }),
      m.classList.add("pull"));
    const a = m.offsetWidth,
      i = m.offsetHeight;
    let o = m.parentElement.getBoundingClientRect();
    m.style.transform = `translate(${t.clientX - o.left - m.offsetLeft - a * 0.32}px,${t.clientY - o.top - m.offsetTop - i * 0.32}px)`;
    I(t);
  });
  function gt(t) {
    var n;
    if ((g == null ? undefined : g.id) !== t.pointerId) return;
    let e = r == null ? undefined : r.points;
    e && t.type === "pointerup" && I(t);
    m.classList.remove("pull");
    m.style.transform = "";
    r = null;
    g = null;
    (n = select("#trail")) == null || n.removeAttribute("d");
    e && t.type === "pointerup" && vt(e);
  }
  m.addEventListener("pointerup", gt);
  m.addEventListener("pointercancel", gt);
  m.addEventListener("click", (t) => {
    c === 2 || w || r || (t.detail && tt) || (y(), h(), s.done ? B(s.n) : bt());
  });
})();
