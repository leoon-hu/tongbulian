(() => {
  const Ae = [
      [
        {
          h: [120, 140, 110, 130],
          view: 0,
          focus: [1],
          text: "小明的身高是多少？",
          options: ["120 厘米", "130 厘米", "140 厘米", "110 厘米"],
          answer: 2,
          hint: "找到小明的头顶，向左看刻度。",
          why: "小明的身高是 140 厘米。",
          ask: ["kid1", "measure"],
          speak: ["kid1", 140, "cm"],
          step: 10,
          ids: false,
        },
        {
          h: [130, 120, 140, 150],
          view: 1,
          focus: [0],
          text: "小花的身高是多少？",
          options: ["140 厘米", "130 厘米", "150 厘米", "120 厘米"],
          answer: 1,
          hint: "从小花的直条顶端向左看刻度。",
          why: "小花的身高是 130 厘米。",
          ask: ["kid0", "measure"],
          speak: ["kid0", 130, "cm"],
          step: 10,
          ids: false,
        },
        {
          h: [140, 110, 130, 120],
          view: 0,
          focus: [],
          text: "谁的身高是 120 厘米？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 3,
          hint: "先找对应的刻度，再看是哪位同学。",
          why: "小刚的身高是 120 厘米。",
          ask: ["read"],
          speak: ["kid3", 120, "cm"],
          step: 10,
          ids: true,
        },
        {
          h: [150, 130, 120, 140],
          view: 2,
          focus: [2],
          text: "小雨的身高是多少？",
          options: ["130 厘米", "120 厘米", "150 厘米", "140 厘米"],
          answer: 1,
          hint: "先找到小雨，再看同一列的身高。",
          why: "小雨的身高是 120 厘米。",
          ask: ["kid2", "measure"],
          speak: ["kid2", 120, "cm"],
          step: 10,
          ids: false,
        },
        {
          h: [125, 145, 135, 115],
          view: 0,
          focus: [2],
          text: "小雨的身高是多少？",
          options: ["135 厘米", "115 厘米", "125 厘米", "145 厘米"],
          answer: 0,
          hint: "找到小雨的头顶，向左看刻度。",
          why: "130 再往上 1 小格，正好是 135 厘米。",
          ask: ["kid2", "measure"],
          speak: ["kid2", 135, "cm"],
          step: 5,
          ids: false,
        },
        {
          h: [105, 130, 125, 140],
          view: 1,
          focus: [0],
          text: "小花的身高是多少？",
          options: ["125 厘米", "130 厘米", "105 厘米", "140 厘米"],
          answer: 2,
          hint: "从小花的直条顶端向左看刻度。",
          why: "100 再往上 1 小格，正好是 105 厘米。",
          ask: ["kid0", "measure"],
          speak: ["kid0", 105, "cm"],
          step: 5,
          ids: false,
        },
        {
          h: [120, 135, 110, 145],
          view: 1,
          focus: [],
          text: "谁的身高是 145 厘米？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 3,
          hint: "先找对应的刻度，再看是哪位同学。",
          why: "小刚的身高是 145 厘米。",
          ask: ["read"],
          speak: ["kid3", 145, "cm"],
          step: 5,
          ids: true,
        },
        {
          h: [130, 115, 125, 135],
          view: 2,
          focus: [],
          text: "谁的身高是 115 厘米？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 1,
          hint: "在身高一行找对应的数，再看上方的姓名。",
          why: "小明的身高是 115 厘米。",
          ask: ["read"],
          speak: ["kid1", 115, "cm"],
          step: 5,
          ids: true,
        },
        {
          h: [115, 150, 135, 120],
          view: 0,
          focus: [1],
          text: "小明的身高是几米几厘米？",
          options: ["1 米 50 厘米", "1 米 15 厘米", "1 米 20 厘米", "1 米 35 厘米"],
          answer: 0,
          hint: "1 米是 100 厘米，把整米和零头分开。",
          why: "150 厘米 = 1 米 50 厘米。",
          ask: ["read"],
          speak: [1, "m", 50, "cm"],
          step: 5,
          ids: false,
        },
        {
          h: [135, 120, 125, 145],
          view: 1,
          focus: [],
          text: "谁的身高是 1 米 35 厘米？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 0,
          hint: "把 1 米换成 100 厘米，再加上零头。",
          why: "1 米 35 厘米 = 135 厘米，对应小花。",
          ask: ["read"],
          speak: ["kid0", 135, "cm"],
          step: 5,
          ids: true,
        },
        {
          h: [145, 130, 115, 140],
          view: 2,
          focus: [2],
          text: "小雨的身高是几米几厘米？",
          options: ["1 米 45 厘米", "1 米 15 厘米", "1 米 40 厘米", "1 米 30 厘米"],
          answer: 1,
          hint: "1 米是 100 厘米，把整米和零头分开。",
          why: "115 厘米 = 1 米 15 厘米。",
          ask: ["read"],
          speak: [1, "m", 15, "cm"],
          step: 5,
          ids: false,
        },
        {
          h: [125, 135, 150, 155],
          view: 1,
          focus: [3],
          text: "小刚的身高是几米几厘米？",
          options: ["1 米 50 厘米", "1 米 25 厘米", "1 米 35 厘米", "1 米 55 厘米"],
          answer: 3,
          hint: "1 米是 100 厘米，把整米和零头分开。",
          why: "155 厘米 = 1 米 55 厘米。",
          ask: ["read"],
          speak: [1, "m", 55, "cm"],
          step: 5,
          ids: false,
        },
      ],
      [
        {
          h: [120, 140, 130, 110],
          view: 0,
          focus: [],
          text: "哪位同学最高？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 1,
          hint: "从同一条起点线往上看，谁的头顶最高？",
          why: "小明身高 140 厘米，是四人中最高的。",
          ask: ["high"],
          speak: ["kid1", 140, "cm"],
          step: 10,
          ids: true,
        },
        {
          h: [140, 130, 110, 120],
          view: 1,
          focus: [],
          text: "哪位同学最矮？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 2,
          hint: "比一比直条的长度，哪一根最短？",
          why: "小雨身高 110 厘米，是四人中最矮的。",
          ask: ["low"],
          speak: ["kid2", 110, "cm"],
          step: 10,
          ids: true,
        },
        {
          h: [150, 120, 140, 130],
          view: 0,
          focus: [0, 1],
          text: "小花比小明高多少厘米？",
          options: ["50 厘米", "40 厘米", "10 厘米", "30 厘米"],
          answer: 3,
          hint: "用较高的身高减去较矮的身高。",
          why: "150 − 120 = 30（厘米），相差 30 厘米。",
          ask: ["diff"],
          speak: [150, "minus", 120, "equal", 30, "cm"],
          step: 10,
          ids: false,
        },
        {
          h: [120, 110, 130, 150],
          view: 1,
          focus: [3, 2],
          text: "小刚比小雨高多少厘米？",
          options: ["50 厘米", "30 厘米", "20 厘米", "40 厘米"],
          answer: 2,
          hint: "用较高的身高减去较矮的身高。",
          why: "150 − 130 = 20（厘米），相差 20 厘米。",
          ask: ["diff"],
          speak: [150, "minus", 130, "equal", 20, "cm"],
          step: 10,
          ids: false,
        },
        {
          h: [130, 145, 115, 140],
          view: 1,
          focus: [],
          text: "谁的身高排第二高？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 3,
          hint: "先找最高的，再看剩下的三位。",
          why: "小刚身高 140 厘米，只比小明矮。",
          ask: ["read"],
          speak: ["kid3", 140, "cm"],
          step: 5,
          ids: true,
        },
        {
          h: [125, 135, 145, 120],
          view: 0,
          focus: [2, 0],
          text: "小雨比小花高多少厘米？",
          options: ["30 厘米", "20 厘米", "35 厘米", "50 厘米"],
          answer: 1,
          hint: "用较高的身高减去较矮的身高。",
          why: "145 − 125 = 20（厘米），相差 20 厘米。",
          ask: ["diff"],
          speak: [145, "minus", 125, "equal", 20, "cm"],
          step: 5,
          ids: false,
        },
        {
          h: [135, 125, 140, 130],
          view: 2,
          focus: [],
          text: "身高至少有 135 厘米的有几人？",
          options: ["1 人", "2 人", "3 人", "4 人"],
          answer: 1,
          hint: "等于 135 厘米的也要算进去。",
          why: "小花、小雨符合条件，共 2 人。",
          ask: ["read"],
          speak: [2],
          step: 5,
          ids: false,
        },
        {
          h: [140, 155, 120, 145],
          view: 1,
          focus: [],
          text: "最高和最矮的同学相差多少厘米？",
          options: ["10 厘米", "35 厘米", "5 厘米", "50 厘米"],
          answer: 1,
          hint: "用较高的身高减去较矮的身高。",
          why: "155 − 120 = 35（厘米），相差 35 厘米。",
          ask: ["read"],
          speak: [155, "minus", 120, "equal", 35, "cm"],
          step: 5,
          ids: false,
        },
        {
          h: [125, 135, 145, 150],
          view: 0,
          focus: [2, 1],
          text: "小雨比小明高多少厘米？",
          options: ["15 厘米", "45 厘米", "10 厘米", "30 厘米"],
          answer: 2,
          hint: "用较高的身高减去较矮的身高。",
          why: "145 − 135 = 10（厘米），相差 10 厘米。",
          ask: ["diff"],
          speak: [145, "minus", 135, "equal", 10, "cm"],
          step: 5,
          ids: false,
        },
        {
          h: [135, 140, 125, 135],
          view: 1,
          focus: [],
          text: "身高正好是 135 厘米的有几人？",
          options: ["4 人", "1 人", "2 人", "3 人"],
          answer: 2,
          hint: "找出顶端正好在目标刻度的直条。",
          why: "小花、小刚符合条件，共 2 人。",
          ask: ["read"],
          speak: [2],
          step: 5,
          ids: false,
        },
        {
          h: [130, 145, 155, 125],
          view: 2,
          focus: [],
          text: "小花再长高 15 厘米，就和谁一样高？",
          options: ["小花", "小明", "小雨", "小刚"],
          answer: 1,
          hint: "把小花的身高加上 15 厘米。",
          why: "130 + 15 = 145（厘米），正好和小明一样高。",
          ask: ["read"],
          speak: ["kid1", 145, "cm"],
          step: 5,
          ids: true,
        },
        {
          h: [140, 125, 150, 115],
          view: 1,
          focus: [],
          text: "最高和最矮的同学相差多少厘米？",
          options: ["35 厘米", "45 厘米", "5 厘米", "15 厘米"],
          answer: 0,
          hint: "用较高的身高减去较矮的身高。",
          why: "150 − 115 = 35（厘米），相差 35 厘米。",
          ask: ["read"],
          speak: [150, "minus", 115, "equal", 35, "cm"],
          step: 5,
          ids: false,
        },
      ],
      [
        {
          h: [130, 140, 110, 120],
          targets: [0],
          start: [100, 140, 110, 120],
          view: 1,
          step: 10,
          focus: [0],
          ask: ["look", "check"],
        },
        {
          h: [120, 150, 130, 140],
          targets: [1],
          start: [120, 100, 130, 140],
          view: 1,
          step: 10,
          focus: [1],
          ask: ["look", "check"],
        },
        {
          h: [150, 130, 140, 110],
          targets: [3],
          start: [150, 130, 140, 100],
          view: 1,
          step: 10,
          focus: [3],
          ask: ["look", "check"],
        },
        {
          h: [130, 110, 150, 140],
          targets: [2],
          start: [130, 110, 100, 140],
          view: 1,
          step: 10,
          focus: [2],
          ask: ["look", "check"],
        },
        {
          h: [125, 130, 145, 120],
          targets: [0],
          start: [100, 130, 145, 120],
          view: 1,
          step: 5,
          focus: [0],
          ask: ["look", "check"],
        },
        {
          h: [115, 135, 120, 140],
          targets: [1, 2],
          start: [115, 100, 100, 140],
          view: 1,
          step: 5,
          focus: [1],
          ask: ["look", "check"],
        },
        {
          h: [155, 130, 110, 145],
          targets: [0, 3],
          start: [100, 130, 110, 100],
          view: 1,
          step: 5,
          focus: [0],
          ask: ["look", "check"],
        },
        {
          h: [125, 115, 150, 140],
          targets: [1, 3],
          start: [125, 100, 150, 100],
          view: 1,
          step: 5,
          focus: [1],
          ask: ["look", "check"],
        },
        {
          h: [135, 140, 115, 125],
          targets: [0, 2, 3],
          start: [100, 140, 100, 100],
          view: 1,
          step: 5,
          focus: [0],
          ask: ["look", "check"],
        },
        {
          h: [130, 135, 120, 155],
          targets: [0, 1, 2],
          start: [100, 100, 100, 155],
          view: 1,
          step: 5,
          focus: [0],
          ask: ["look", "check"],
        },
        {
          h: [110, 150, 145, 125],
          targets: [0, 1, 2, 3],
          start: [100, 100, 100, 100],
          view: 1,
          step: 5,
          focus: [0],
          ask: ["look", "check"],
        },
        {
          h: [145, 115, 155, 135],
          targets: [0, 1, 2, 3],
          start: [100, 100, 100, 100],
          view: 1,
          step: 5,
          focus: [0],
          ask: ["look", "check"],
        },
      ],
    ],
    Ne = {},
    o = (e) => document.querySelector(e),
    he = (e) => Array.from(document.querySelectorAll(e)),
    q = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, n) => n,
      ),
    _ = (e) => Ne[e] || "./" + e,
    He = {
      grid: '<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" fill="currentColor" stroke-width=".6"/>',
      ruler:
        '<path fill="#ffd055" stroke="#c97b18" stroke-width="1.7" d="M2 16 16 2l6 6-14 14z"/><path stroke="#a96625" stroke-width="1.7" d="m6 13 3 3m0-6 2 2m1-5 3 3m0-6 2 2"/>',
      children:
        '<g stroke="#b25737" stroke-width="1.4"><circle fill="#ffbc80" cx="12" cy="8" r="5"/><path fill="#f17a56" d="M4 21a8 7 0 0 1 16 0Z"/></g>',
      compare:
        '<g stroke-width="1.5"><rect x="2.5" y="11" rx="1.5" width="7" height="10" fill="#ff8c6f" stroke="#d85540"/><rect x="13" y="3" rx="1.5" width="8" height="18" fill="#60bdff" stroke="#3185ce"/></g>',
      pencil:
        '<path d="M3 21 5 14 16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L10 19Z" fill="#ffca46" stroke="#bc6717" stroke-width="1.6"/><path d="m14 5 5 5-3-3zm-9 9 5 5-7 2Z" fill="#fffac7" stroke="#bc6717" stroke-width="1.5"/>',
      tune: '<path stroke="#7f5fbc" stroke-width="2.7" d="M3 6h18M3 12h18M3 18h18"/><g stroke="white" stroke-width="1.5"><circle cx="8" cy="6" r="3" fill="#ff9f29"/><circle cx="16" cy="12" r="3" fill="#8973f3"/><circle cx="10" cy="18" r="3" fill="#f2766b"/></g>',
      table: '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 9h20m-20 6h20M9 9v12"/>',
      eye: '<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
      chev: '<path d="m6 14 6-6 6 6"/>',
      loop: '<path d="M3 11a9 9 0 0 1 16-4l1 2M21 4v6h-6M21 13a9 9 0 0 1-16 4l-1-2M3 20v-6h6"/>',
      calc: '<rect x="3" y="2" width="18" height="20" rx="4" fill="#ffac4b"/><rect x="6" y="5" width="12" height="5" rx="2" fill="#fff"/><path stroke="#894122" d="M7 16h4m-2-2v4m5-2h3"/>',
      star: '<path stroke="#de8611" fill="#ffcd21" d="M12 2 15 8.1l6.9 1-5 4.9 1.2 7-6.1-3.3L5.8 21 7 14 2 9.1l6.9-1Z"/><path stroke="#fff8bb" d="m10 9 2-4"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9q2.6 3 0 6m3-9q5 6 0 12"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      hint: '<path d="M9 17c0-4-4-5-4-9a7 7 0 0 1 14 0c0 4-4 5-4 9Z" fill="#ffc925" stroke="#ce7d11"/><path d="M8 9q0-3 3-4" stroke="#fffad5"/><path d="M9.5 20h5M11 22h2" stroke="#735441"/>',
      redo: '<path d="M4 9a8.5 8.5 0 1 1 .6 7M4 4v6h6"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      go: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      ok: '<path d="m4 12 5 5L20 6"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      pin: '<path d="M5 22V4q4-3 7 0t8 0v10q-4 3-8 0t-7 0" fill="#fa6c55" stroke="#be4b37"/>',
      swap: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
      bin: '<path d="M4 6h16M9 3h6M6 6l1 15h10l1-15M10 10v6m4-6v6"/>',
      edit: '<path d="M4 15 16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
      hand: '<path d="m9 13-3-2c-2-1-4 1-2 3l5 6c2 2 8 2 10-1 1-2 1-6 1-8L13 8V4a2 2 0 0 0-4 0z" fill="#fff"/><path d="M5 4H3M17 4h2"/>',
    },
    r = (e) =>
      `<svg class="ic ${e}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${He[e]}</svg>`;
  function c(e, t, n = "", a = "", u = "", d = "") {
    return `<button type="button" data-act="${e}" data-v="${a}" class="${n}" ${u ? 'aria-label="' + u + '"' : ""} ${d}>${t}</button>`;
  }
  const Q = ["读身高", "比一比", "画图表", "自由调节"],
    ee = ["ruler", "compare", "pencil", "tune"],
    fe = ["入门", "进阶", "挑战"],
    pe = "garden.height.1",
    H = o("#voice"),
    Z = o("#fx"),
    j = o("#veil"),
    W = o("article"),
    T = o("#stage"),
    ve = o("#desk"),
    p = ["小花", "小明", "小雨", "小刚"],
    x = q(4),
    me = [120, 140, 110, 130];
  let l = {
    sound: true,
    mode: 0,
    levels: [0, 0, 0],
    won: {},
    review: [],
    custom: me.slice(),
  };
  var de, ue;
  try {
    const e = JSON.parse(localStorage.getItem(pe));
    ((de = e == null ? undefined : e.levels) == null ? undefined : de.length) === 3 &&
      e.won &&
      Array.isArray(e.review) &&
      ((ue = e.custom) == null ? undefined : ue.length) === 4 &&
      (l = e);
  } catch {}
  let i = l.mode,
    s,
    E = "",
    Y,
    U = 0,
    ge,
    F,
    f;
  const S = () => Object.keys(l.won).length;
  function C() {
    try {
      localStorage.setItem(pe, JSON.stringify(l));
    } catch {}
  }
  function ke(e) {
    clearTimeout(F);
    o("output").textContent = e;
    F = setTimeout(() => (o("output").textContent = ""), 1750);
  }
  function y(e) {
    l.sound && (Z.pause(), (Z.src = _("audio/" + e + ".mp3")), (Z.volume = 0.49), Z.play().catch(() => {}));
  }
  function v() {
    U++;
    clearTimeout(ge);
    H.onended = H.onerror = null;
    H.pause();
    he(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  function w(e, t, n = false) {
    const a = t == null ? undefined : t.classList.contains("speaking");
    if ((v(), a || (!n && !l.sound))) return;
    const u = U,
      d = [].concat(e);
    t == null || t.classList.add("speaking");
    const h = () => {
      U === u && (v(), ke("请再点一次喇叭"));
    };
    function A() {
      if (u !== U) return;
      if (!d.length) {
        v();
        return;
      }
      const G = d.shift();
      H.src = _("audio/" + (typeof G == "number" ? "n" + G : G) + ".mp3");
      H.onended = () => {
        u === U && (ge = setTimeout(A, 60));
      };
      H.onerror = h;
      H.play().catch(h);
    }
    A();
  }
  function K(e, t, n) {
    v();
    E = e;
    clearTimeout(F);
    o("output").textContent = "";
    j.hidden &&
      ((Y = document.activeElement),
      (o("main").inert = true),
      (j.hidden = false),
      document.body.classList.add("lock"));
    W.innerHTML = c("exit", r("close"), "closeBtn", "", "关闭") + `<h2 id="title">${t}</h2>${n}`;
    W.scrollTop = 0;
    W.focus({
      preventScroll: true,
    });
  }
  function I() {
    v();
    E = "";
    j.hidden = true;
    o("main").inert = false;
    W.innerHTML = "";
    document.body.classList.remove("lock");
    Y == null ||
      Y.focus({
        preventScroll: true,
      });
  }
  function P() {
    o(".stars").innerHTML = r("star") + "<b>" + S() + "</b>";
    o(".stars").setAttribute("aria-label", "我的星星，共 " + S() + " 颗");
    const e = o("[data-act=sound]");
    e.innerHTML = r(l.sound ? "sound" : "mute");
    e.setAttribute("aria-label", l.sound ? "关闭声音" : "打开声音");
  }
  function De() {
    document.body.dataset.mode = i;
    o("nav").innerHTML = Q.map((e, t) =>
      c("mode", r(ee[t]) + e, "tab", t, "", 'aria-pressed="' + (i === t) + '"'),
    ).join("");
  }
  function Ce() {
    const e = document.createElement("div");
    e.className = "party";
    e.setAttribute("aria-hidden", "true");
    e.innerHTML = q(24)
      .map(
        (t) => `<i style="--d:${t * 15}deg;--len:${75 + Math.random() * 106}px;--t:${(t % 6) * 0.023}s"></i>`,
      )
      .join("");
    ve.append(e);
    setTimeout(() => e.remove(), 1110);
  }
  const te = (e, t = "") => `<img class="${t}" alt="" draggable="false" src="${_("images/" + e + ".webp")}">`,
    Ze = ["身高墙", "条形图", "统计表"],
    b = () => i === 2,
    g = () => i === 3,
    m = () => b() && !s.done,
    Re = (e) => (e === 100 ? "1 米" : "1 米 " + (e - 100) + " 厘米"),
    $ = (e) => e / 1.6 + "%",
    V = (e) => m() && s.q.targets.includes(e),
    J = (e) => s.all || g() || m() || s.reveal === e,
    se = (e) => `<span class="pip"></span>${p[e]}`,
    oe = (e) => "kid k" + e;
  function ce() {
    const e = m()
        ? '<b class="chartTitle">' + r("compare") + "身高条形统计图</b>"
        : '<div class="switch">' +
          Ze.map((n, a) => c("view", n, "", a, n, 'aria-pressed="' + (s.view === a) + '"')).join("") +
          "</div>",
      t = m()
        ? c("undo", r("redo") + "重置", "soft")
        : g()
          ? c("shuffle", r("loop") + "换一组", "soft")
          : s.view === 2
            ? ""
            : c(
                "show",
                r("eye") + (s.all ? "隐藏数值" : "显示数值"),
                "soft",
                "",
                "",
                'aria-pressed="' + s.all + '"',
              );
    return '<div class="chartControls">' + e + t + "</div>";
  }
  function Ee() {
    const e = (t, n) =>
      '<td class="k' + n + '">' + c("kid", t, "tableKey", n, p[n] + "，" + s.h[n] + "厘米") + "</td>";
    return `<div class="tableScene"><h2>四位同学的身高统计表</h2><table aria-label="四位同学的身高统计表">
 <tbody><tr><th scope="row">姓名</th>${x.map((t) => e(te("kid" + t) + se(t), t)).join("")}</tr>
 <tr><th scope="row">身高<small>（厘米）</small></th>${x.map((t) => e("<strong>" + s.h[t] + "</strong>", t)).join("")}</tr></tbody></table>
 <div class="tableInfo">${r("hand")}点同一列的姓名或数字，听一听身高。</div></div>`;
  }
  function R() {
    const e = s.view === 1;
    if (s.view === 2) {
      T.innerHTML = ce() + Ee();
      return;
    }
    const t = q(160 / s.q.step + 1)
        .map((d) => {
          const h = d * s.q.step;
          return `<div class="scaleLine ${h % 10 ? "minor" : ""} ${h < 100 && h % 20 ? "sparse" : ""}" style="bottom:${$(h)}" data-scale="${h}">${h % 10 ? "" : "<span>" + h + "</span>"}</div>`;
        })
        .join(""),
      n = x
        .map((d) => {
          const h = V(d),
            A = h ? "div" : "button",
            G = h
              ? 'role="slider" tabindex="0" aria-valuemin="100" aria-valuemax="160"'
              : 'type="button" data-act="kid"',
            Le = e
              ? '<span class="column"><i></i>' + (h ? '<span class="grip">=</span>' : "") + "</span>"
              : te("kid" + d, "person");
          return `<${A} ${G} data-v="${d}" class="lane ${oe(d)} ${h ? "canDraw" : ""}"><span class="rise">${Le}<span class="marker"></span></span></${A}>`;
        })
        .join(""),
      a = x.map((d) => c("kid", se(d), "tag " + oe(d), d, p[d])).join(""),
      u = g() ? "每条粗刻度相隔 10 厘米" : "每小格 " + s.q.step + " 厘米";
    T.innerHTML =
      ce() +
      `<div class="scene ${e ? "bars" : "wall"}">
 <div class="unit"><b>身高（厘米）</b><span>${u}</span></div>
 <div id="plot"><div class="ruler"></div>${t}<div class="floor"></div>
 <div class="beams"></div><div class="lanes">${n}</div></div>
 <div class="labels">${a}</div></div>`;
    k();
  }
  function k() {
    if (s.view === 2) return;
    let e = "";
    for (const t of x) {
      const n = s.h[t],
        a = o(".lane.k" + t),
        u = o(".tag.k" + t),
        d = s.selected === t,
        h = d || (s.focus.includes(t) && !m());
      a.style.setProperty("--high", $(n));
      a.classList.toggle("selected", h);
      a.classList.toggle("shown", J(t));
      u.classList.toggle("highlight", h);
      a.setAttribute("aria-label", p[t] + (J(t) ? "，身高 " + n + " 厘米" : "，点击看身高"));
      V(t) && (a.setAttribute("aria-valuenow", n), a.setAttribute("aria-valuetext", n + " 厘米"));
      const A = a.querySelector(".marker");
      A.textContent = J(t) ? n : "";
      (s.trace.includes(t) || (d && s.reveal === t) || (m() && d)) &&
        (e += `<i class="beam k${t}" style="bottom:${$(n)};width:${(t + 0.5) * 25}%"></i>`);
    }
    o(".beams").innerHTML = e;
  }
  function Qe(e, t) {
    if (V(e)) {
      v();
      s.selected = e;
      k();
      L();
      y("tap");
      return;
    }
    s.view !== 2 && ((s.reveal = e), (s.selected = e), (s.trace = []), k());
    w(["kid" + e, s.h[e], "cm"], t);
  }
  function B(e, t, n = true) {
    if (!g() && !V(e)) return;
    const a = g() ? 1 : s.q.step,
      u = Math.max(100, Math.min(160, Math.round(t / a) * a));
    if ((s.h[e] !== u && n && y("tick"), (s.selected = e), (s.h[e] = u), g())) {
      if (((l.custom = s.h.slice()), C(), ie(), s.view === 2)) {
        R();
        return;
      }
    } else L();
    k();
  }
  function z() {
    var e;
    f = null;
    (e = o(".moving")) == null || e.classList.remove("moving");
  }
  function we(e, t = false) {
    if (!f || e.pointerId !== f.id) return;
    const n = f.press
      ? f.v + (160 * (f.y - e.clientY)) / f.rect.height
      : (160 * (f.rect.bottom - e.clientY)) / f.rect.height;
    (t || Math.abs(e.clientY - f.y) > 3) && ((f.shifted = true), B(f.i, n));
  }
  T.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".canDraw");
    if (!t || !m() || e.button !== 0 || !e.isPrimary) return;
    const n = +t.dataset.v;
    v();
    s.selected = n;
    k();
    L();
    f = {
      id: e.pointerId,
      i: n,
      v: s.h[n],
      y: e.clientY,
      shifted: false,
      rect: o("#plot").getBoundingClientRect(),
      press: e.target.closest(".grip,.marker"),
    };
    t.setPointerCapture(e.pointerId);
    t.classList.add("moving");
  });
  T.addEventListener("pointermove", (e) => we(e));
  T.addEventListener("pointerup", (e) => {
    !f || e.pointerId !== f.id || (!f.shifted && !f.press && we(e, true), z());
  });
  T.addEventListener("lostpointercapture", z);
  T.addEventListener("pointercancel", z);
  T.addEventListener("keydown", (e) => {
    const t = e.target.closest(".canDraw");
    if (!t || !m()) return;
    const n = +t.dataset.v,
      a = s.q.step,
      u = {
        ArrowUp: s.h[n] + a,
        ArrowRight: s.h[n] + a,
        ArrowDown: s.h[n] - a,
        ArrowLeft: s.h[n] - a,
        Home: 100,
        End: 160,
      }[e.key];
    u !== undefined && (e.preventDefault(), B(n, u));
  });
  const X = Array(4).fill(null),
    ye = o("#quiz"),
    ne = (e, t) => e * 12 + t,
    D = (e, t) => !!l.won[ne(e, t)],
    O = (e) => q(12).filter((t) => D(e, t)).length,
    Ke = (e = "", t = "听一听") => c("say", r("sound"), "listen", e, t, 'title="' + t + '"');
  function Ve(e, t) {
    var a;
    const n =
      e === 3
        ? {
            h: l.custom.slice(),
            view: 0,
            focus: [],
            step: 5,
          }
        : Ae[e][t];
    return {
      id: ne(e, t),
      q: n,
      n: t,
      view: n.view,
      h: (n.start || n.h).slice(),
      focus: n.focus.slice(),
      trace: [],
      selected: ((a = n.targets) == null ? undefined : a[0]) ?? -1,
      reveal: -1,
      all: false,
      done: false,
      bad: [],
      assisted: false,
    };
  }
  function N(e, t) {
    z();
    E && I();
    v();
    clearTimeout(F);
    o("output").textContent = "";
    i = e;
    l.mode = e;
    (t != null || !X[i]) && (X[i] = Ve(i, t ?? l.levels[i] ?? 0));
    s = X[i];
    g() || (l.levels[i] = s.done ? (s.n + 1) % 12 : s.n);
    C();
    P();
    De();
    R();
    Me();
    window.scrollY > 8 && window.scrollTo(0, 0);
  }
  function be() {
    return g()
      ? '<div class="roundTop"><h2>' + r("tune") + "身高实验室</h2></div>"
      : `<div class="roundTop">${c("levels", r("grid") + "第 " + (s.n + 1) + " 题" + r("down"), "choose", "", "选择题目，第" + (s.n + 1) + "题")}<span>${fe[Math.floor(s.n / 4)]}</span></div>
 <div class="progress" aria-label="本组完成 ${O(i)} 题">${q(12)
   .map((e) => '<i class="' + (D(i, e) ? "won " : "") + (s.n === e ? "here" : "") + '"></i>')
   .join("")}</div>`;
  }
  function Ge() {
    const e = s.q,
      t = b() ? (s.done ? "图表完成啦！" : "根据数据，补全条形图") : e.text;
    return `<div class="question ${t.length > 14 ? "long" : ""}"><h2>${t.replace(/小花|小明|小雨|小刚/g, (n) => '<span class="k' + p.indexOf(n) + '">' + n + "</span>")}</h2>${Ke("", s.done ? "听答案" : "听提示")}</div>`;
  }
  function Ue() {
    const e = s.q;
    return b() ? "每根直条都对上了表中的身高。" : e.why;
  }
  function We() {
    const e = s.q;
    return (
      '<div class="answers">' +
      e.options
        .map((t, n) => {
          const a = s.done && e.answer === n,
            u = s.bad.includes(n) && !s.done,
            d = a ? r("ok") : u ? r("close") : "ABCD"[n];
          let h = t
            .replace(/(\d+) 厘米/, "$1<small> 厘米</small>")
            .replace(" 米 ", "<small> 米 </small>")
            .replace(/(\d+) 人/, "$1<small> 人</small>");
          return c(
            "answer",
            "<i>" + d + "</i><b>" + h + "</b>",
            "opt " +
              (e.ids ? "kids k" + n : "opt" + n) +
              (a ? " correct" : "") +
              (u ? " wrong" : "") +
              (t.includes(" 米 ") ? " mixed" : ""),
            n,
            t,
            s.done ? "disabled" : "",
          );
        })
        .join("") +
      "</div>"
    );
  }
  const Be = () => c("next", (s.n === 11 ? "看成绩" : "下一题") + r("go"), "primary");
  function je() {
    const e = c("again", r("redo") + "再练", "pale"),
      t = c("hint", r("hint") + "提示", "gold");
    return (
      '<div class="actions">' +
      (s.done ? e : t) +
      (m() ? c("check", r("ok") + "检查图表", "primary") : Be()) +
      "</div>"
    );
  }
  function Me() {
    if (g()) {
      ze();
      return;
    }
    const e = b() ? '<div id="draw"></div>' : We();
    ye.innerHTML = be() + Ge() + e + '<div role="status" id="note"></div>' + je();
    b() && L();
    s.done ? M(Ue(), "good") : b() || qe();
  }
  function qe() {
    M(
      i === 0
        ? s.view === 2
          ? "看同一列的姓名和身高。"
          : "点同学的名字，听一听身高。"
        : s.view === 2
          ? "对照统计表中的数据。"
          : "先读身高，再比一比。",
    );
  }
  function M(e, t = "") {
    const n = o("#note");
    n &&
      ((n.className = t),
      (n.innerHTML = (t === "good" ? r("ok") : t === "tip" ? r("hint") : "") + "<span>" + e + "</span>"));
  }
  function ae() {
    s.assisted = true;
    l.review.includes(s.id) || l.review.push(s.id);
    C();
  }
  function Te() {
    s.done = true;
    l.won[s.id] = true;
    s.assisted || (l.review = l.review.filter((t) => t !== s.id));
    l.levels[i] = (s.n + 1) % 12;
    s.trace = s.focus.slice();
    s.selected = -1;
    s.all = true;
    s.q.ids && ((s.focus = [s.q.answer]), (s.trace = s.focus.slice()));
    b() && ((s.focus = []), (s.trace = []));
    C();
    P();
    R();
    Me();
    Ce();
    const e = s.n === 11;
    y(e ? "finish" : "hit");
    w(e ? "end" : "win");
  }
  function Ie() {
    if (s.done || g()) return;
    if ((v(), y("hint"), ae(), m())) {
      const n = s.q.targets.find((u) => s.h[u] !== s.q.h[u]);
      if (n == null) {
        M("已对齐数据，点“检查图表”吧！", "tip");
        return;
      }
      s.selected = n;
      L();
      k();
      const a = s.q.h[n] - s.h[n];
      M(p[n] + "的直条还要往" + (a > 0 ? "上" : "下") + "移 " + Math.abs(a / s.q.step) + " 格。", "tip");
      return;
    }
    const e = s.q;
    let t = e.hint;
    if (i === 1 && s.n === 9) t = "只数正好是 135 厘米的同学。";
    else if (s.focus.length === 1) {
      const n = s.focus[0];
      s.trace = [n];
      s.selected = n;
      k();
      e.text.includes("几米") ||
        (t =
          s.view === 2
            ? "先找到" + p[n] + "，再看同一列的身高。"
            : "从" + p[n] + "的" + (s.view === 0 ? "头顶" : "直条顶端") + "向左看刻度。");
    } else
      s.focus.length === 2
        ? ((s.trace = s.focus.slice()), k(), w("rule"))
        : s.view === 2 && t.includes("刻度")
          ? (t = "在身高一行找对应的数，再看上方的姓名。")
          : s.view !== 2 && t.includes("一行")
            ? (t = "先找对应的刻度，再看是哪位同学。")
            : i === 1 && s.n === 0
              ? (t = "比较四个身高，找最大的数。")
              : i === 1 && s.n === 1 && (t = "比较四个身高，找最小的数。");
    M(t, "tip");
  }
  function xe(e) {
    if (s.done || g() || b()) return;
    if ((v(), e === s.q.answer)) {
      Te();
      return;
    }
    const t = o('[data-act=answer][data-v="' + e + '"]');
    s.bad.includes(e) || s.bad.push(e);
    t.classList.add("wrong");
    t.querySelector("i").innerHTML = r("close");
    ae();
    y("no");
    w("try");
    const n =
      i === 0 && s.focus.length
        ? "再看一看" + p[s.focus[0]] + "对应的身高。"
        : "再比较一下，注意题目中的要求。";
    M(n, "error");
  }
  function L() {
    const e = s.q,
      t = s.selected,
      n = x
        .map((a) =>
          c(
            "datum",
            "<span>" + p[a] + "</span><b>" + e.h[a] + "</b>",
            "datum k" + a + (t === a ? " current" : "") + (V(a) ? " editable" : ""),
            a,
            p[a] + "目标身高" + e.h[a] + "厘米",
          ),
        )
        .join("");
    o("#draw").innerHTML =
      '<div class="dataTitle">身高数据（厘米）</div><div class="data">' +
      n +
      "</div>" +
      (s.done
        ? '<div class="drawOk">' + r("star") + "全部正确</div>"
        : `<div class="adjust">${c("move", "−", "minus", -1, "降低一格")}<div class="now k${t}"><b>${p[t]}</b> <strong>${s.h[t]}</strong> 厘米</div>${c("move", "+", "add", 1, "升高一格")}</div>`);
    !s.done &&
      ((o('[data-act=move][data-v="-1"]').disabled = s.h[t] === 100),
      (o('[data-act=move][data-v="1"]').disabled = s.h[t] === 160),
      M(e.targets.length > 1 ? "点数据选同学，拖动直条或按加减号。" : "拖动带把手的直条，也可以按加减号。"));
  }
  function Oe() {
    if (!m()) return;
    v();
    const e = s.q.targets.find((t) => s.h[t] !== s.q.h[t]);
    if (e === undefined) {
      Te();
      return;
    }
    s.selected = e;
    ae();
    L();
    k();
    M(p[e] + "的直条" + (s.h[e] > s.q.h[e] ? "偏高" : "偏低") + "，目标是 " + s.q.h[e] + " 厘米。", "error");
    y("no");
    w("try");
  }
  function ze() {
    ye.innerHTML =
      be() +
      '<p class="subtitle">点数字输入身高，按加减号微调 1 厘米。</p><div id="editor"></div><div id="note" role="status"></div><div class="actions">' +
      c("restore", r("redo") + "还原", "pale") +
      c("shuffle", r("loop") + "换一组", "primary") +
      "</div>";
    ie();
  }
  function ie() {
    o("#editor").innerHTML = x
      .map(
        (n) =>
          `<div class="editRow k${n}">${c("kid", se(n), "freeName", n)}${c("adjust", "−", "minus", n, "降低" + p[n] + "的身高", s.h[n] <= 100 ? "disabled" : "")}${c("input", "<b>" + s.h[n] + "</b><small>厘米</small>", "value", n, "输入" + p[n] + "的身高")}${c("adjust", "+", "add", n, "增加" + p[n] + "的身高", s.h[n] >= 160 ? "disabled" : "")}</div>`,
      )
      .join("");
    const e = Math.max(...s.h),
      t = Math.min(...s.h);
    M(e === t ? "四位同学一样高。" : "最高 " + e + " 厘米，最矮 " + t + " 厘米，相差 " + (e - t) + " 厘米。");
  }
  function le() {
    const e = (t) =>
      q(4)
        .map((n) => {
          const a = n + t * 4,
            u = ne(i, a),
            d = l.review.includes(u);
          return c(
            "choose",
            a + 1 + (D(i, a) ? r("star") : ""),
            (d ? "weak " : D(i, a) ? "passed " : "") + (a === s.n ? "current" : ""),
            a,
            "第" + (a + 1) + "题" + (d ? "，再练练" : D(i, a) ? "，已完成" : ""),
          );
        })
        .join("");
    K(
      "levels",
      Q[i] + " · 选题",
      `<div class="legend">${r("star")} 已完成　<i></i> 再练练</div>${fe.map((t, n) => "<h3>" + t + "<small>" + q(4).filter((a) => D(i, n * 4 + a)).length + ' / 4</small></h3><div class="levels">' + e(n) + "</div>").join("")}`,
    );
  }
  function Ye() {
    const e = q(3)
      .map((t) =>
        c(
          "category",
          r(ee[t]) +
            Q[t] +
            '<span class="meter"><i style="width:' +
            (O(t) * 100) / 12 +
            '%"></i></span><b>' +
            O(t) +
            " / 12</b>" +
            r("go"),
          "",
          t,
        ),
      )
      .join("");
    K(
      "stats",
      "我的星星",
      `<div class="score">${r("star")} ${S()} <small>/ 36</small></div><div class="lines">${e}</div>
 <p>每题首次答对得一颗星。答错或用过提示的题，独立答对一次就能移出重练记录。</p>
 ${l.review.length ? c("review", r("redo") + "重练（" + l.review.length + "）", "gold") : c("exit", "继续练习" + r("go"), "primary")}`,
    );
  }
  function Fe() {
    const e = l.review
      .map((t) => c("practice", Q[Math.floor(t / 12)] + " · 第 " + ((t % 12) + 1) + " 题", "", t))
      .join("");
    K("review", "再练一次", '<div class="practice">' + e + "</div>");
  }
  function Pe() {
    const e = [
      "脚底对准 0，从头顶水平向左看，读出身高。看条形图时，读直条顶端的刻度。",
      "先看清每个人的身高。想知道两个人相差多少，用较高的身高减去较矮的身高。",
      "根据数据调节带把手的直条。拖动直条或按加减号，每次移动一小格。有多根要画时，先点数据选择同学。",
      "点姓名听身高，点数字设置 100 到 160 厘米之间的整数。切换身高墙、条形图和统计表，就能看到同一组数据的不同表示方法。",
    ][i];
    K(
      "help",
      "怎么看图表",
      `<div class="helpTop">${r(ee[i])}${Q[i]}</div><p>${e}</p><div class="fact">1 米 = 100 厘米</div>
 <p>先看单位，再看每小格有多大。比如 120 厘米和 130 厘米正中间的刻度，就是 125 厘米。</p>
 <p>点小喇叭听提示，点姓名听读数。点题号选题，点星星看进度和重练记录。</p>${c("exit", "知道啦", "primary")}`,
    );
  }
  function Je() {
    const e = q(12).find((t) => !D(i, t));
    K(
      "end",
      Q[i] + " · 成绩",
      `<div class="score">${r("star")} ${O(i)} <small>/ 12</small></div><p class="center">${e === undefined ? "这一组的星星全都集齐了！" : "还有 " + (12 - O(i)) + " 题可以收集星星。"}</p>
 ${e !== undefined ? c("choose", "去第 " + (e + 1) + " 题" + r("go"), "primary", e) : c("category", "再练一组" + r("go"), "primary", (i + 1) % 3)}${c("record", "查看总进度", "pale")}`,
    );
  }
  function Xe(e) {
    K(
      "entry",
      "调整" + p[e] + "的身高",
      `<label class="inbox"><input inputmode="numeric" id="height" type="number" value="${s.h[e]}" min="100" max="160" step="1" required> 厘米</label><p id="valid" class="center"></p>${c("confirm", "确定", "primary", e)}`,
    );
    re();
    o("#height").focus();
    o("#height").select();
  }
  function re() {
    const e = o("#height"),
      t = e.checkValidity();
    o("#valid").textContent = t ? Re(+e.value) : "请输入 100 到 160 之间的整数。";
    o("[data-act=confirm]").disabled = !t;
    return t;
  }
  function Se(e) {
    l.sound || ((l.sound = true), C(), P());
    const t = s.q;
    s.done
      ? w(b() ? ["kid" + t.targets[0], t.h[t.targets[0]], "cm"] : t.speak, e)
      : m()
        ? w(["kid" + s.selected, t.h[s.selected], "cm", "check"], e)
        : w(t.ask, e);
  }
  function $e(e) {
    const t = e.dataset.act,
      n = +e.dataset.v;
    switch (
      (["sound", "kid", "answer", "say", "move", "adjust", "hint", "next", "check", "datum"].includes(t) ||
        y("tap"),
      t !== "say" && t !== "kid" && t !== "datum" && v(),
      t)
    ) {
      case "mode":
        n !== i && N(n);
        return;
      case "category":
        N(n);
        le();
        return;
      case "say":
        return Se(e);
      case "sound":
        l.sound = !l.sound;
        Z.pause();
        P();
        C();
        y("tap");
        ke(l.sound ? "声音已开启" : "声音已关闭");
        return;
      case "help":
        return Pe();
      case "exit":
        return I();
      case "record":
        return Ye();
      case "review":
        return Fe();
      case "practice":
        return N(Math.floor(n / 12), n % 12);
      case "levels":
        return le();
      case "choose":
        return N(i, n);
      case "view":
        if (m() || s.view === n) return;
        s.view = n;
        R();
        !g() && !s.done && qe();
        return;
      case "show":
        s.all = !s.all;
        s.reveal = -1;
        s.trace = [];
        s.selected = -1;
        R();
        return;
      case "kid":
        return Qe(n, e);
      case "datum":
        V(n) && ((s.selected = n), L(), k());
        w(["kid" + n, s.q.h[n], "cm"]);
        return;
      case "move":
        return B(s.selected, s.h[s.selected] + s.q.step * n);
      case "adjust":
        return B(n, s.h[n] + (e.classList.contains("minus") ? -1 : 1));
      case "answer":
        return xe(n);
      case "input":
        return Xe(n);
      case "confirm":
        if (re()) {
          const a = +o("#height").value;
          I();
          B(n, a);
          w([a, "cm"]);
        }
        return;
      case "undo":
        s.h = s.q.start.slice();
        s.selected = s.q.targets[0];
        s.reveal = -1;
        k();
        L();
        return;
      case "shuffle":
      case "restore":
        s.h = t === "restore" ? me.slice() : x.map(() => 100 + 5 * Math.floor(Math.random() * 13));
        l.custom = s.h.slice();
        C();
        s.selected = -1;
        s.trace = [];
        R();
        ie();
        return;
      case "hint":
        return Ie();
      case "check":
        return Oe();
      case "again":
        return N(i, s.n);
      case "next":
        y("next");
        return s.n === 11 ? Je() : N(i, s.n + 1);
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-act]");
    t && !t.disabled && (!E || j.contains(t)) ? $e(t) : e.target === j && I();
  });
  document.addEventListener("input", (e) => {
    e.target.id === "height" && re();
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.altKey || e.metaKey || e.ctrlKey)) {
      if (E) {
        if (e.key === "Escape") I();
        else if (e.key === "Enter" && E === "entry" && e.target.tagName === "INPUT")
          o("[data-act=confirm]").click();
        else if (e.key === "Tab") {
          const t = he("article button:not(:disabled),article input");
          e.shiftKey && (e.target === t[0] || e.target === W)
            ? (e.preventDefault(), t[t.length - 1].focus())
            : !e.shiftKey && e.target === t[t.length - 1] && (e.preventDefault(), t[0].focus());
        }
        return;
      }
      if (e.key === "Enter" && s.done && e.target.tagName !== "BUTTON") {
        o("[data-act=next]").click();
        return;
      }
      !s.done &&
        i < 2 &&
        /^[a-d1-4]$/i.test(e.key) &&
        xe(+e.key ? +e.key - 1 : "abcd".indexOf(e.key.toLowerCase()));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (v(), z(), Z.pause());
  });
  ve.insertAdjacentHTML("afterbegin", te("guide", "guide"));
  N(i);
})();
