"use strict";

(() => {
  const mt = (t) => t,
    At = [
      [
        0,
        1,
        [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 1],
          [4, 3],
          [5, 2],
        ],
        0,
      ],
      [
        3,
        5,
        [
          [3, 2],
          [5, 3],
          [4, 2],
          [7, 3],
          [2, 1],
          [11, 1],
        ],
        0,
      ],
      [
        0,
        2,
        [
          [5, 1],
          [3, 3],
          [1, 3],
          [4, 1],
          [11, 2],
          [10, 3],
        ],
        0,
      ],
      [
        5,
        1,
        [
          [10, 1],
          [2, 3],
          [3, 1],
          [1, 2],
          [6, 1],
          [4, 3],
        ],
        0,
      ],
      [
        4,
        0,
        [
          [6, 3],
          [10, 2],
          [9, 1],
          [0, 2],
          [1, 1],
          [8, 2],
        ],
        0,
      ],
      [
        3,
        4,
        [
          [11, 3],
          [0, 2],
          [5, 3],
          [2, 2],
          [3, 3],
          [7, 1],
        ],
        0,
      ],
      [
        1,
        2,
        [
          [2, 1],
          [6, 3],
          [8, 1],
          [11, 1],
          [5, 2],
          [3, 2],
        ],
        0,
      ],
      [
        4,
        5,
        [
          [4, 1],
          [8, 3],
          [6, 2],
          [10, 2],
          [9, 3],
          [1, 1],
        ],
        0,
      ],
      [
        1,
        3,
        [
          [1, 3],
          [4, 2],
          [10, 3],
          [9, 2],
          [7, 2],
          [0, 1],
        ],
        0,
      ],
      [
        2,
        4,
        [
          [8, 1],
          [9, 1],
          [7, 2],
          [6, 2],
          [0, 3],
          [2, 2],
        ],
        0,
      ],
      [
        5,
        0,
        [
          [9, 3],
          [7, 1],
          [11, 3],
          [8, 2],
          [10, 1],
          [6, 1],
        ],
        0,
      ],
      [
        2,
        3,
        [
          [7, 3],
          [11, 2],
          [0, 3],
          [5, 1],
          [8, 3],
          [9, 2],
        ],
        0,
      ],
      [
        1,
        5,
        [
          [0, 3],
          [7, 1],
          [11, 0],
          [4, 2],
          [9, 3],
          [1, 1],
        ],
        0,
      ],
      [
        0,
        3,
        [
          [4, 2],
          [6, 1],
          [9, 1],
          [3, 1],
          [1, 3],
          [7, 0],
        ],
        0,
      ],
      [
        4,
        1,
        [
          [2, 1],
          [4, 1],
          [7, 0],
          [10, 2],
          [8, 0],
          [5, 3],
        ],
        0,
      ],
      [
        3,
        0,
        [
          [9, 0],
          [11, 1],
          [5, 0],
          [2, 2],
          [4, 0],
          [3, 3],
        ],
        0,
      ],
      [
        4,
        2,
        [
          [5, 0],
          [10, 1],
          [8, 3],
          [1, 0],
          [2, 2],
          [6, 3],
        ],
        0,
      ],
      [
        3,
        1,
        [
          [7, 2],
          [9, 0],
          [3, 3],
          [8, 1],
          [11, 1],
          [10, 0],
        ],
        0,
      ],
      [
        2,
        5,
        [
          [11, 2],
          [3, 1],
          [2, 3],
          [9, 2],
          [6, 0],
          [4, 3],
        ],
        0,
      ],
      [
        1,
        4,
        [
          [6, 3],
          [1, 2],
          [4, 0],
          [7, 3],
          [0, 2],
          [9, 1],
        ],
        0,
      ],
      [
        2,
        0,
        [
          [1, 2],
          [5, 3],
          [6, 1],
          [0, 0],
          [10, 2],
          [8, 1],
        ],
        0,
      ],
      [
        5,
        3,
        [
          [8, 2],
          [0, 3],
          [10, 3],
          [5, 1],
          [3, 0],
          [11, 3],
        ],
        0,
      ],
      [
        0,
        4,
        [
          [10, 3],
          [8, 0],
          [0, 0],
          [11, 2],
          [7, 2],
          [2, 1],
        ],
        0,
      ],
      [
        5,
        2,
        [
          [3, 2],
          [2, 0],
          [1, 3],
          [6, 2],
          [5, 2],
          [0, 1],
        ],
        0,
      ],
      [
        0,
        1,
        [
          [9, 3],
          [2, 0],
          [11, 2],
          [8, 2],
          [1, 1],
          [4, 0],
        ],
        1,
      ],
      [
        2,
        3,
        [
          [2, 3],
          [10, 0],
          [1, 1],
          [7, 1],
          [4, 1],
          [6, 2],
        ],
        2,
      ],
      [
        4,
        5,
        [
          [10, 1],
          [7, 2],
          [6, 0],
          [3, 0],
          [2, 3],
          [8, 0],
        ],
        3,
      ],
      [
        1,
        0,
        [
          [8, 3],
          [1, 0],
          [10, 1],
          [5, 2],
          [6, 0],
          [11, 1],
        ],
        4,
      ],
      [
        3,
        2,
        [
          [11, 0],
          [6, 2],
          [4, 1],
          [10, 3],
          [8, 1],
          [7, 3],
        ],
        1,
      ],
      [
        2,
        1,
        [
          [3, 2],
          [4, 3],
          [2, 0],
          [0, 1],
          [7, 3],
          [9, 2],
        ],
        2,
      ],
      [
        5,
        0,
        [
          [5, 3],
          [8, 2],
          [7, 1],
          [1, 2],
          [11, 3],
          [10, 0],
        ],
        3,
      ],
      [
        3,
        4,
        [
          [6, 1],
          [0, 3],
          [3, 2],
          [11, 0],
          [10, 2],
          [5, 2],
        ],
        4,
      ],
      [
        0,
        5,
        [
          [1, 0],
          [9, 0],
          [0, 1],
          [6, 3],
          [3, 1],
          [2, 2],
        ],
        1,
      ],
      [
        4,
        3,
        [
          [4, 2],
          [3, 3],
          [5, 1],
          [2, 1],
          [9, 2],
          [0, 0],
        ],
        2,
      ],
      [
        1,
        2,
        [
          [7, 0],
          [5, 0],
          [9, 1],
          [4, 3],
          [0, 2],
          [1, 3],
        ],
        3,
      ],
      [
        5,
        4,
        [
          [0, 2],
          [11, 3],
          [8, 3],
          [9, 3],
          [5, 1],
          [3, 0],
        ],
        4,
      ],
    ],
    getById = (t) => document.getElementById(t),
    it = (t) => [...document.querySelectorAll(t)],
    S = (t, e = "", n = "") =>
      `<img draggable="false" class="${e}" src="${mt("./art/" + t + ".webp")}" alt="${n}">`,
    Nt = {
      pin: "M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0ZM14.8 10a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 1 1 5.6 0Z",
      people:
        "M15 20v-2.2c0-3.1-2.7-5-6.4-5S2 14.7 2 17.8V20h13ZM12.3 6.7a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 1 1 7.4 0ZM16 3.5a3.4 3.4 0 0 1 0 6.6m1.8 3.2q4.2 1.2 4.2 5.2V20h-3",
      hand: "M6 14.5V5a1.9 1.9 0 0 1 3.8 0v6-2a1.9 1.9 0 0 1 3.8 0v2-1a1.9 1.9 0 0 1 3.8 0v1.9a1.9 1.9 0 0 1 3.8 0v3.6Q21 22 14 22h-2c-3 0-4-1-6-3l-4-5a1.8 1.8 0 0 1 2.5-2.5Z",
      plus: "M5 12h14m-7-7v14",
      minus: "M5 12h14",
      grid: "M4 2.8h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 2.8h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 14h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z",
      help: "M6.5 7.5C6.5 .8 18 .9 18 7.4c0 4.6-6 4.4-6 8M12 20.5h.05",
      sound: "M3 9H6L12 4.4v15.2L6 15H3ZM16 8.3a5.1 5.1 0 0 1 0 7.4M19 5a9.3 9.3 0 0 1 0 14",
      mute: "M3 9H6L12 4.4v15.2L6 15H3ZM16 9l6 6m0-6-6 6",
      undo: "M9 4 3 10l6 6M4 10h10q7 0 7 6 0 4-5 4h-3",
      erase: "M9 20.5l-6-6q-1-1 0-2L13 2.8q1-1 2 0l6 6q1 1 0 2l-9.5 9.7ZM7.8 8.4l7.9 7.8M9 20.5H22",
      pen: "M15 3.8a3.5 3.5 0 0 1 5 5L9 19.9 2.6 21.4 4 15ZM13.3 5.6l5 5M4 15l5 5",
      reset: "M4.3 8A8.7 8.7 0 1 1 3.6 15M3 3.4V9h5.6",
      ok: "m5 12 5 5 10-11",
      x: "M6 6l12 12M18 6 6 18",
      next: "m9 5 7 7-7 7",
      down: "m5 9 7 7 7-7",
      play: "M6 4v16l13-8Z",
      star: "M12 2 15 8 22 9 17 14 18 21 12 18 6 21 7 14 2 9 9 8Z",
    },
    m = (t) =>
      `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${["help", "ok"].includes(t) ? 3.5 : 2.3}"><path d="${Nt[t]}"/></svg>`;
  for (const t of it("[data-icon]")) t.outerHTML = m(t.dataset.icon);
  const nt = ["小宇", "朵朵", "乐乐", "果果", "天天", "米米", "阳阳", "安安", "星星", "可可", "明明", "圆圆"],
    L = ["踢球", "画画", "看书", "唱歌", "打篮球", "游泳"],
    Ht = ["兴趣交友", "圈外朋友", "数一数"],
    bt = ["out", "left", "right", "both"],
    x = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, n) => n,
      ),
    vt = "friendpark.venn.v1",
    yt = (t) => Number.isInteger(t) && t >= 0 && t < 36;
  let q;
  try {
    q = JSON.parse(localStorage.getItem(vt));
  } catch {}
  q = q || {};
  const b = new Set(Array.isArray(q.w) ? q.w.filter(yt) : []),
    E = {};
  var gt;
  for (let t of x(36)) {
    const e = (gt = q.d) == null ? undefined : gt[t];
    Array.isArray(e) &&
      e.length === 6 &&
      e.every((n) => [-1, 1, 2, 3].includes(n) || (t >= 12 && n === 0)) &&
      (E[t] = e);
  }
  let y = !!q.m,
    c = yt(q.c) ? q.c : 0,
    d = false,
    p = 0,
    T,
    A,
    M,
    $,
    i,
    a,
    k,
    Z,
    g,
    I,
    st;
  const rt = () => {
    for (let t = 1; t <= 36; t++) {
      const e = (c + t) % 36;
      if (!b.has(e)) return e;
    }
    return (c + 1) % 36;
  };
  function O() {
    i && !d && (E[c] = i.slice());
    try {
      localStorage.setItem(
        vt,
        JSON.stringify({
          c: d ? rt() : c,
          m: y,
          w: [...b],
          d: E,
        }),
      );
    } catch {}
  }
  const X = new Audio(),
    G = new Audio();
  let P = [],
    Mt = "guide";
  const lt = () => {
      getById("sound").innerHTML = m(y ? "mute" : "sound");
      getById("sound").setAttribute("aria-label", y ? "打开声音" : "关闭声音");
      getById("sound").setAttribute("aria-pressed", String(!y));
    },
    h = () => {
      X.pause();
      P = [];
      getById("say").classList.remove("talk");
    },
    ct = (t, e) => {
      y ||
        ((t.src = mt("./audio/" + e + ".mp3")), (t.volume = t === G ? 0.38 : 0.97), t.play().catch(() => {}));
    },
    l = (t) => ct(G, t);
  function F(t, e = false) {
    h();
    e && y && ((y = false), lt(), O());
    !(y || !t) && ((P = Array.isArray(t) ? t.slice() : [t]), ct(X, P.shift()));
  }
  X.onplaying = () => getById("say").classList.add("talk");
  X.onended = () => {
    P.length ? ct(X, P.shift()) : getById("say").classList.remove("talk");
  };
  function u(t = "", e = "guide", n = false) {
    getById("line").textContent = t || "看兴趣图标，帮小朋友找位置吧！";
    getById("say").classList.toggle("long", t.length > 16);
    Mt = e;
    n && F(e);
  }
  getById("say").onclick = () => F(Mt, true);
  getById("sound").onclick = () => {
    y = !y;
    h();
    G.pause();
    lt();
    O();
    y || l("pop");
  };
  const N = (t) => nt[M[t][0]],
    dt = (t) => S("k" + M[t][0], "face"),
    ut = (t) => [T, A].filter((e, n) => M[t][1] & (1 << n)),
    H = (t) =>
      ut(t)
        .map((e) => L[e])
        .join("和"),
    kt = (t) => (H(t) ? "我喜欢" + H(t) + "。" : "这两项活动我都不喜欢。"),
    R = (t) => (H(t) ? "h" + ut(t).sort().join("") : "none"),
    j = (t) => ["都不喜欢", "只" + L[T], "只" + L[A], "都喜欢"][t],
    V = () => [
      "两项都不喜欢，放在圈外。",
      "只喜欢" + L[T] + "，放在左边。",
      "只喜欢" + L[A] + "，放在右边。",
      "两项都喜欢，放在两圈重叠处。",
    ],
    $t = (t) =>
      H(t)
        ? ut(t)
            .map((e) => S("h" + e, "badge", L[e]))
            .join("")
        : '<span class="neither">都不喜欢</span>',
    D = () => (c < 12 ? [1, 3, 2] : [1, 3, 2, 0]),
    Lt = () => x(4).map((t) => i.filter((e) => e === t).length),
    qt = () => [[], [1, 3], [3, 2], [1, 3, 2], [1, 2]][$],
    ft = () =>
      [
        "",
        `喜欢${L[T]}的一共有几人？`,
        `喜欢${L[A]}的一共有几人？`,
        "至少喜欢一项的有几人？",
        "只喜欢一项的有几人？",
      ][$],
    wt = () => qt().map((t) => Lt()[t]);
  function K(t) {
    var e;
    h();
    c = t;
    d = false;
    p = 0;
    k = [];
    Z = [];
    g = -1;
    a = -1;
    I = -1;
    [T, A, M, $] = At[t];
    i = ((e = E[t]) == null ? undefined : e.slice()) || Array(6).fill(-1);
    getById("stage").innerHTML = `第 ${c + 1} 关${m("down")}`;
    getById("app").classList.toggle("advanced", t >= 12);
    getById("slot0").hidden = t < 12;
    for (let n of [1, 2]) {
      const s = n === 1 ? T : A;
      getById("topic" + n).innerHTML = S("h" + s) + "喜欢" + L[s];
      getById("topic" + n).dataset.z = n;
    }
    getById("deck").innerHTML = M.map(
      ([n, s], r) => `<button class="kid" data-i="${r}" aria-label="${nt[n]}，${kt(r)}">
 ${dt(r)}<b>${nt[n]}</b><span class="tags">${$t(r)}</span><i class="flag">${m("pin")}</i></button>`,
    ).join("");
    u();
    v();
    O();
  }
  function v() {
    const t = i.filter((s) => s !== -1).length,
      e = p === 1;
    getById("total").innerHTML = `<b>${t}</b> / 6`;
    getById("score").textContent = b.size;
    getById("stars").setAttribute("aria-label", `已获得 ${b.size} 颗星星，共 36 颗`);
    getById("app").classList.toggle("solving", e);
    getById("app").classList.toggle("selecting", a !== -1 && !d && !e);
    getById("turn").hidden = e;
    getById("quiz").hidden = !e;
    const n = it(".kid");
    for (let s of x(6)) {
      const r = n[s];
      r.className =
        "kid" +
        (M[s][1] === 3 ? " pair" : "") +
        (s === a ? " picked" : "") +
        (i[s] !== -1 ? " done" : "") +
        (k.includes(s) ? " error" : "");
      r.setAttribute("aria-pressed", s === a ? "true" : "false");
      r.setAttribute(
        "aria-label",
        N(s) + "，" + kt(s) + (i[s] === -1 ? "待放置" : "现在在" + j(i[s]) + "区"),
      );
    }
    for (let s of D()) {
      const r = getById("slot" + s),
        f = x(6).filter((w) => i[w] === s);
      r.classList.toggle("lit", g === s || (e && g === 5 && qt().includes(s)));
      r.classList.toggle("empty", !f.length);
      const U = s === 3 ? "<strong>都喜欢</strong>" : s === 0 ? "<strong>都不喜欢</strong>" : "",
        tt = `<button data-z="${s}" class="target" aria-label="${j(s)}，${f.length} 人" ${e || d ? "disabled" : ""}>
 ${U}${f.length ? "" : '<i class="plus">' + m("plus") + "</i>"}
 <span class="count">${s === 1 || s === 2 ? "<span>" + j(s) + "</span>" : ""}<b>${f.length}</b>人</span></button>`,
        J = f
          .map(
            (w) =>
              `<button class="pupil${w === a ? " picked" : ""}${k.includes(w) ? " error" : ""}" aria-label="${N(w)}，${j(s)}区" data-i="${w}" ${e || d ? "disabled" : ""}>${dt(w)}</button>`,
          )
          .join("");
      r.innerHTML = tt + `<div class="group n${f.length}">${J}</div>`;
    }
    getById("undo").disabled = d || (!Z.length && !e);
    getById("undo").innerHTML = m("undo") + (e ? "返回" : "撤销");
    getById("hint").disabled = d;
    getById("check").innerHTML = d ? "下一关" + m("next") : e ? m("ok") + "提交答案" : m("ok") + "检查答案";
    e &&
      (getById("quiz").innerHTML = `<h2>${ft()}</h2>
 <div class="numbers">${x(7)
   .map((s) => `<button data-num="${s}" class="${I === s ? "numOn" : ""}" aria-label="${s} 人">${s}</button>`)
   .join("")}</div>`);
  }
  getById("stars").insertAdjacentHTML("afterbegin", S("star"));
  function xt(t) {
    if (!(p || d)) {
      if ((h(), (g = -1), t === a && i[t] !== -1)) {
        W(t, -1);
        return;
      }
      a = a === t ? -1 : t;
      a === -1
        ? (u(), l("down"))
        : (u(N(t) + (H(t) ? "喜欢" + H(t) + "。" : "两项都不喜欢。"), R(t), true), l("bump"));
      v();
    }
  }
  function W(t, e) {
    p ||
      d ||
      !Number.isInteger(t) ||
      t < 0 ||
      t >= 6 ||
      ![-1, ...D()].includes(e) ||
      (h(),
      (g = -1),
      i[t] !== e &&
        (Z.push(i.slice()),
        Z.length > 90 && Z.shift(),
        (i[t] = e),
        (k = k.filter((n) => n !== t)),
        l(e === -1 ? "back" : "pop")),
      (a = -1),
      i.includes(-1)
        ? u("先点小朋友，再点位置，也可以拖动。", "tap")
        : u("大家都站好了，检查一下吧！", "guide"),
      v(),
      O());
  }
  function Zt() {
    if (!d) {
      if (p) ((p = 0), (I = -1));
      else if (Z.length) i = Z.pop();
      else return;
      h();
      k = [];
      a = -1;
      g = -1;
      u();
      l("back");
      v();
      O();
    }
  }
  function It(t) {
    p || d || !D().includes(t) || (a === -1 ? (u(V()[t], bt[t], true), (g = t), v()) : W(a, t));
  }
  function pt(t, e) {
    const n = document.elementFromPoint(t, e);
    if (!n) return -2;
    const s = n.closest(".slot");
    if (s) return +s.id.slice(-1);
    const r = n.closest(".topic");
    if (r) return +r.dataset.z;
    if (n.closest("#deck")) return -1;
    const f = getById("venn").getBoundingClientRect(),
      U = ((t - f.left) * 1e3) / f.width,
      tt = ((e - f.top) * 500) / f.height,
      J = (Tt) => ((U - Tt) / 319) ** 2 + ((tt - 250) / 241) ** 2 <= 1.01;
    return (J(326) ? 1 : 0) + (J(674) ? 2 : 0) || -2;
  }
  let C,
    Y = 0;
  const z = getById("app");
  z.addEventListener("pointerdown", (t) => {
    if (!t.isPrimary || t.button !== 0) return;
    Y = 0;
    const e = t.target.closest("[data-i]");
    !e ||
      p ||
      d ||
      ((C = {
        x: t.clientX,
        y: t.clientY,
        id: t.pointerId,
        i: +e.dataset.i,
        b: e,
      }),
      e.setPointerCapture(C.id));
  });
  z.addEventListener("pointermove", (t) => {
    const e = C;
    if (
      !e ||
      e.id !== t.pointerId ||
      (!e.ghost &&
        Math.hypot(e.x - t.clientX, e.y - t.clientY) > 7 &&
        (h(),
        (e.ghost = document.createElement("div")),
        (e.ghost.id = "ghost"),
        (e.ghost.innerHTML = dt(e.i) + "<span>" + $t(e.i) + "</span>"),
        document.body.append(e.ghost),
        e.b.classList.add("lifting"),
        z.classList.add("dragging")),
      !e.ghost)
    )
      return;
    e.ghost.style.transform = `translate3d(${t.clientX}px,${t.clientY}px,0) translate(-50%,-94%)`;
    const n = pt(t.clientX, t.clientY);
    for (let s of D()) getById("slot" + s).classList.toggle("over", n === s);
  });
  function Ct(t) {
    const e = C;
    if (!e || e.id !== t.pointerId) return;
    if (((C = null), !e.ghost)) {
      t.type === "pointerup" && t.pointerType !== "mouse" && ((Y = performance.now() + 450), Et(e.b));
      return;
    }
    e.ghost.remove();
    e.b.classList.remove("lifting");
    z.classList.remove("dragging");
    for (let s of D()) getById("slot" + s).classList.remove("over");
    if (((Y = performance.now() + 500), t.type !== "pointerup")) return;
    let n = pt(t.clientX, t.clientY);
    n >= 0 || (n === -1 && i[e.i] !== -1)
      ? W(e.i, n)
      : (l("down"), u("把头像拖进圈里，或先点头像再点位置。", "tap"));
  }
  for (let t of ["pointerup", "pointercancel", "lostpointercapture"]) z.addEventListener(t, Ct);
  z.addEventListener(
    "click",
    (t) => {
      performance.now() < Y && t.detail && (t.preventDefault(), t.stopImmediatePropagation());
    },
    true,
  );
  function Et(t) {
    t.classList.contains("pupil") && a !== -1 && a !== +t.dataset.i
      ? W(a, i[+t.dataset.i])
      : xt(+t.dataset.i);
  }
  z.addEventListener("click", (t) => {
    const e = t.target.closest("[data-i]");
    if (e) return Et(e);
    if (t.target.closest("#field")) {
      const n = t.target.closest("[data-z]"),
        s = n ? +n.dataset.z : pt(t.clientX, t.clientY);
      s >= 0 && It(s);
    }
    p === 1 &&
      t.target.closest("[data-num]") &&
      ((I = +t.target.closest("[data-num]").dataset.num), l("bump"), v());
  });
  function zt() {
    if (!d) {
      if ((h(), p === 1)) {
        g = 5;
        const t = [
          "",
          "左圈包括左边和中间。",
          "右圈包括中间和右边。",
          "把圈里的三组相加，中间只算一次。",
          "只数左右两边，不算中间。",
        ][$];
        u(t, "q" + $, true);
      } else {
        let t = a;
        if (
          ((t < 0 || i[t] === M[t][1]) &&
            ((t = i.findIndex((e, n) => e !== -1 && e !== M[n][1])), t < 0 && (t = i.indexOf(-1))),
          t < 0)
        ) {
          u("大家已经站对了，点检查答案吧！", "win", true);
          return;
        }
        a = t;
        g = M[t][1];
        u(N(t) + "，" + V()[g], [R(t), bt[g]], true);
      }
      l("magic");
      v();
    }
  }
  function St() {
    if (d) {
      K(rt());
      l("pop");
      return;
    }
    if ((h(), (g = -1), (a = -1), p)) {
      if (I === st) {
        ht();
        return;
      }
      I < 0 ? u(ft(), "q" + $, true) : (l("soft"), u("再数一数，留意两个圈重叠的地方。", "try", true));
      v();
      return;
    }
    if (((k = x(6).filter((t) => i[t] !== -1 && i[t] !== M[t][1])), k.length))
      (l("soft"), (a = k[0]), u("看看" + N(a) + "的兴趣，换个位置试试。", ["try", R(a)], true));
    else if (i.includes(-1)) ((a = i.indexOf(-1)), u(N(a) + "还在等你，听听看！", R(a), true), l("bump"));
    else if ($)
      ((p = 1),
        (I = -1),
        (st = wt().reduce((t, e) => t + e, 0)),
        l("magic"),
        u("全放对了！再来数一数吧。", ["win", "q" + $], true));
    else {
      ht();
      return;
    }
    v();
  }
  getById("check").onclick = St;
  getById("hint").onclick = zt;
  getById("undo").onclick = Zt;
  document.addEventListener("visibilitychange", () => {
    document.hidden && (h(), G.pause());
  });
  document.addEventListener("keydown", (t) => {
    if (!getById("shade").hidden) {
      if (t.key === "Escape") {
        ot();
        return;
      }
      if (t.key === "Tab") {
        const e = it("#modal button:not(:disabled)"),
          n = e[e.length - 1];
        t.shiftKey && [e[0], getById("modal")].includes(document.activeElement)
          ? (t.preventDefault(), n.focus())
          : !t.shiftKey && n === document.activeElement && (t.preventDefault(), e[0].focus());
      }
      return;
    }
    if (!(t.ctrlKey || t.altKey || t.metaKey || C)) {
      if (t.key === "Escape") {
        a = g = -1;
        h();
        u();
        v();
        return;
      }
      t.key === "z"
        ? Zt()
        : t.key === "h"
          ? zt()
          : p && /^[0-6]$/.test(t.key)
            ? ((I = +t.key), v())
            : !p && /^[1-6]$/.test(t.key)
              ? xt(+t.key - 1)
              : a !== -1 &&
                t.key.startsWith("Arrow") &&
                (t.preventDefault(),
                It(
                  {
                    ArrowLeft: 1,
                    ArrowUp: 3,
                    ArrowRight: 2,
                    ArrowDown: 0,
                  }[t.key],
                ));
    }
  });
  let Q;
  const B = getById("shade"),
    et = getById("modal");
  function _(t, e) {
    B.hidden && (Q = document.activeElement);
    B.hidden = false;
    document.body.classList.add("open");
    et.innerHTML = `<button class="close" aria-label="关闭" data-act="close">${m("x")}</button><h2 id="heading">${t}</h2>${e}`;
    et.scrollTop = 0;
    et.focus({
      preventScroll: true,
    });
  }
  function ot() {
    h();
    B.hidden = true;
    document.body.classList.remove("open");
    getById("party").replaceChildren();
    Q == null ||
      Q.focus({
        preventScroll: true,
      });
  }
  function Ot() {
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (getById("party").innerHTML = x(52)
        .map(
          (t) =>
            `<i style="left:${Math.random() * 100}%;background:${["#fb446b", "#33daef", "#ffdc36", "#89ed4f", "#ffab31"][t % 5]};animation-delay:${Math.random() * 0.55}s;animation-duration:${1 + Math.random() * 1.6}s"></i>`,
        )
        .join(""));
  }
  function at(t = Math.floor(c / 12)) {
    h();
    l("bump");
    _(
      "选择关卡",
      `<p class="sub">共 36 关，已获得 ${b.size} 颗星星</p>
 <nav>${Ht.map((e, n) => `<button data-page="${n}" class="${n === t ? "on" : ""}">${e}</button>`).join("")}</nav>
 <div class="levels">${x(12)
   .map((e) => {
     var f;
     const n = t * 12 + e,
       s = (f = E[n]) == null ? undefined : f.some((U) => U >= 0),
       r = b.has(n) ? "已过关" : n === c ? "当前关卡" : s ? "进行中" : "";
     return `<button data-level="${n}" class="${b.has(n) ? "won " : ""}${n === c ? "now" : ""}" aria-label="第 ${n + 1} 关 ${r}">${n + 1}${b.has(n) ? S("star") : s ? "<i></i>" : ""}</button>`;
   })
   .join("")}</div>
 <div class="foot">${["把小朋友送进左圈、右圈或两个圈的重叠处。", "两项都不喜欢的小朋友，要站在圈外。", "先帮大家找位置，再数一数有几人。"][t]}</div>`,
    );
  }
  function Dt() {
    h();
    l("pop");
    const t = [
      ["tap", "先点小朋友，再点位置。也可以拖动头像。"],
      ["left", V()[1]],
      ["right", V()[2]],
      ["both", V()[3]],
      ["out", "第 13 关起，两项都不喜欢的放在圈外。"],
    ];
    _(
      "怎么玩",
      `<div class="lessons">${t.map(([e, n]) => `<button data-listen="${e}">${m("sound")}<span>${n}</span></button>`).join("")}</div>
 <p class="sub">点两次已放好的头像，可以把它送回来。</p>
 <button class="green wide" data-act="close">我会啦</button>`,
    );
  }
  function Ut() {
    h();
    l("down");
    _(
      "重新开始？",
      `<p class="question">第 ${c + 1} 关的小朋友会回到原位，已经获得的星星会保留。</p><div class="row"><button class="plain" data-act="close">取消</button><button class="green" data-act="restart">重新开始</button></div>`,
    );
  }
  function ht() {
    const t = !b.has(c);
    b.add(c);
    delete E[c];
    d = true;
    p = 0;
    a = g = -1;
    k = [];
    Z = [];
    v();
    O();
    const e = b.size === 36 && t;
    u("大家都找到位置啦！", "end");
    l("chime");
    F("end");
    const n = D()
      .map((s) => `<span>${j(s)} <b>${Lt()[s]}</b> 人</span>`)
      .join("");
    _(
      e ? "全部通关！" : "挑战成功！",
      `<div class="reward">${S("star")}</div>
 <p class="earned">${t ? "获得一颗星星！" : "第 " + (c + 1) + " 关再次完成！"}</p>
 <div class="recap">${n}</div>
 ${$ ? `<p class="sum">${ft()}<br>${wt().join(" ＋ ")} ＝ ${st} 人</p>` : ""}
 <p class="sub">已获得 ${b.size} / 36 颗星星</p>
 <div class="row"><button class="plain" data-act="book">选关</button><button class="green" data-act="next">${e ? "再玩一轮" : "下一关"}${m("next")}</button></div>`,
    );
    Ot();
  }
  getById("choose").onclick = getById("stage").onclick = getById("stars").onclick = () => at();
  getById("restart").onclick = Ut;
  getById("help").onclick = Dt;
  B.onclick = (t) => {
    if (t.target === B) return ot();
    const e = t.target.closest("button");
    if (!e) return;
    const { act: n, level: s, page: r, listen: f } = e.dataset;
    if (r != null) {
      at(+r);
      return;
    }
    if (f) {
      F(f, true);
      return;
    }
    ot();
    s != null
      ? ((+s !== c || d) && K(+s), l("pop"))
      : n === "restart"
        ? (delete E[c], K(c), l("back"))
        : n === "book"
          ? at()
          : n === "next" && (K(rt()), l("pop"));
  };
  lt();
  K(c);
})();
