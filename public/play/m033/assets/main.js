(() => {
  const Le = {
      cart: "M2 3h2.7l2.6 12h12l2.5-9H5.4M9 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",
      basket:
        "M2 9h20l-2.2 10a2 2 0 0 1-2 1.5H6.2a2 2 0 0 1-2-1.5L2 9Zm4 0 4-6m8 6-4-6m-4.6 10v3.5m5.2-3.5v3.5",
      flag: "M5 22V4q4-3 8-1t8 0v11q-4 2-8 0t-8 1",
      trophy: "M6 3h12v5a6 6 0 0 1-12 0V3Zm0 2H2v1q0 6 5 6m11-7h4v1q0 6-5 6m-5 2v6m-5 1h10",
      records: "M3 5v5h5M3 10a9.2 9.2 0 1 1 2 8M12 7v5l3.5 2",
      on: "M3 9h4l5-5v16l-5-5H3zM16 8q3.5 4 0 8M19 4.5q6 7.5 0 15",
      off: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
      grid: "M3 5q0-2 2-2h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2zM14 5q0-2 2-2h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2zM3 16q0-2 2-2h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2zM14 16q0-2 2-2h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2z",
      apple: "M12 8C0 2 2 18 7 21q2 1 5-.4 3 1.4 5 .4C22 18 24 2 12 8Zm0 0q.5-6 5-6m-5 6q0-4-4-5",
      pencil: "M4 15 16 3q1.5-1.5 3 0l2 2q1.5 1.5 0 3L9 20l-6 1zM14 5l5 5M4 15l5 5",
      bag: "M4 8h16l1 11q0 2-2 2H5q-2 0-2-2L4 8Zm4 2V6a4 4 0 0 1 8 0v4",
      gift: "M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8c-1-7-7-7-7-3q0 3 7 3c1-7 7-7 7-3q0 3-7 3Z",
      trash: "M3 6h18M9 6V3h6v3M5 6l1 14q0 1 2 1h8q2 0 2-1l1-14M10 10v7m4-7v7",
      plus: "M5 12h14M12 5v14",
      minus: "M5 12h14",
      back: "M9 5h12v14H9l-7-7 7-7ZM12 9l6 6m0-6-6 6",
      close: "M6 6l12 12M6 18 18 6",
      next: "M4 12h16m-6-6 6 6-6 6",
      tip: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8zM10 21h4m-2-4v-6m-2-2 2 2 2-2",
      tick: "M5 12l5 5L20 7",
      check: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M7.8 12l3.1 3.1 5.7-6",
      again: "M3 5v5h5M3 10a9 9 0 1 1 2 8",
      down: "M6 9l6 6 6-6",
      right: "M9 6l6 6-6 6",
      coin: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M8.7 7l3.3 4 3.3-4M9 11h6m-6 3h6m-3-3v6",
      star: "M12 2l3 6.4 7 1-5 4.9 1 7-6-3.4-6 3.4 1-7-5-4.9 7-1z",
    },
    l = (e, t = 20) =>
      '<svg width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="' +
      Le[e] +
      '"/></svg>',
    fe = (e) => "./" + e,
    xe = [
      ["铅笔", 125],
      ["笔记本", 350],
      ["雨伞", 1680],
      ["运动鞋", 3960],
      ["葡萄", 650],
      ["短袖", 2800],
      ["台灯", 2290],
      ["眼镜", 1850],
      ["围巾", 1260],
      ["矿泉水", 180],
      ["手表", 3480],
      ["花束", 1560],
      ["苹果", 245],
      ["香蕉", 225],
      ["牛奶", 378],
      ["草莓蛋糕", 850],
      ["米饭", 150],
      ["橙汁", 460],
      ["面包", 320],
      ["饺子", 1280],
      ["橘子瓣", 55],
      ["糖果", 65],
      ["蘑菇", 85],
      ["小笼包", 950],
      ["贺卡", 275],
      ["字典", 2380],
      ["剪刀", 480],
      ["橡皮", 80],
      ["胶带", 235],
      ["彩铅", 1250],
      ["毛笔", 565],
      ["计算器", 1580],
      ["墨水", 450],
      ["书包", 3590],
      ["图钉", 15],
      ["图书套装", 4220],
      ["草帽", 1390],
      ["手套", 720],
      ["灯笼", 685],
      ["相机", 5880],
      ["玫瑰花", 355],
      ["丝带", 145],
      ["珍珠项链", 2650],
      ["小鼓", 1395],
      ["笛子", 940],
      ["小提琴", 6850],
      ["挂画", 1985],
      ["蜡烛", 260],
    ],
    he = [
      12, 14, 18, 0, 13, 15, 17, 1, 4, 9, 27, 33, 21, 16, 19, 23, 20, 22, 29, 28, 26, 30, 31, 32, 34, 25, 24,
      35, 2, 3, 6, 7, 8, 10, 11, 5, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
    ],
    Te = ["全部", "食品", "文具", "日用", "礼物"],
    je = ["grid", "apple", "pencil", "bag", "gift"],
    ee = ["整元", "元角", "元角分"],
    Se = (e) => [2, 2, 3, 3, 1, 3, 3, 3, 3, 1, 3, 4][e] || (e < 24 ? 1 : e < 36 ? 2 : 4),
    be = "plus.market.v1",
    select = (e) => document.querySelector(e),
    selectAll = (e) => document.querySelectorAll(e),
    T = (e) =>
      String(e).replace(
        /[&<>"']/g,
        (t) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[t],
      ),
    ve = () => ({
      lines: [
        [12, 1],
        [14, 1],
      ],
      own: [],
      done: null,
      miss: 0,
      help: false,
      typed: "",
    }),
    se = () => ({
      free: ve(),
      round: null,
    });
  let r = {
      sound: true,
      level: 1,
      tab: 0,
      sets: [se(), se(), se()],
      records: [],
    },
    re = true;
  var me;
  try {
    const e = JSON.parse(localStorage.getItem(be));
    e &&
      ((me = e.sets) == null ? undefined : me.length) === 3 &&
      e.sets[e.level] &&
      Array.isArray(e.records) &&
      (r = e);
  } catch {
    re = false;
  }
  const $ = () => {
    try {
      localStorage.setItem(be, JSON.stringify(r));
    } catch {
      re = false;
    }
  };
  let H = 0,
    G = 12,
    b = false,
    v = "",
    R = null,
    z = null,
    de;
  const I = window.matchMedia("(max-width: 880px)"),
    d = () => r.level,
    oe = () => r.sets[d()],
    y = () => oe().free,
    p = () => oe().round,
    g = () => (r.tab ? p().questions[p().index] : y());
  function V(e, t = d()) {
    if (e >= 48) return r.sets[t].free.own.find((o) => o.id === e);
    const [s, a] = xe[e],
      n = [100, 10, 1][t];
    return {
      id: e,
      name: s,
      c: Math.max(n, Math.round(a / n) * n),
    };
  }
  const M = (e = g(), t = d()) =>
      e.lines.map(([s, a]) => ({
        ...V(s, t),
        q: a,
      })),
    B = (e = g()) => e.lines.reduce((t, s) => t + s[1], 0),
    Y = (e) => {
      var t;
      return ((t = y().lines.find(([s]) => s === e)) == null ? undefined : t[1]) || 0;
    },
    Q = (e) => e.flatMap((t) => Array(t.q).fill(t.c)),
    E = (e) => e.reduce((t, s) => t + s.c * s.q, 0),
    h = (e, t = d()) =>
      Math.floor(e / 100) +
      (t
        ? "." +
          String(e % 100)
            .padStart(2, "0")
            .slice(0, t)
        : ""),
    X = (e) =>
      [
        Math.floor(e / 100) || !e ? Math.floor(e / 100) + "元" : "",
        Math.floor((e % 100) / 10) ? Math.floor((e % 100) / 10) + "角" : "",
        e % 10 ? (e % 10) + "分" : "",
      ].join(""),
    O = (e) => {
      const [t, s = ""] = e.split(".");
      return Number(t) * 100 + Number(s.padEnd(2, "0"));
    },
    ze = (e) => {
      let t = e.slice();
      for (let s = t.length - 1; s > 0; s--) {
        const a = Math.floor(Math.random() * (s + 1));
        [t[s], t[a]] = [t[a], t[s]];
      }
      return t;
    };
  function U() {
    const e = [],
      t = new Set();
    for (let s of [2, 2, 3, 3, 4]) {
      let a;
      do a = ze(he.filter((n) => V(n).c <= [1e3, 1600, 2e3][d()])).slice(0, s);
      while (a.every((n) => V(n).c % [1e4, 100, 10][d()] === 0) || t.has(a.slice().sort().join()));
      t.add(a.slice().sort().join());
      e.push({
        ...ve(),
        lines: a.map((n) => [n, 1]),
      });
    }
    oe().round = {
      questions: e,
      index: 0,
      complete: false,
    };
  }
  r.tab && !p() && U();
  const ne = (e) =>
      e.questions.filter((t) => {
        var s;
        return ((s = t.done) == null ? undefined : s.kind) === "right";
      }).length,
    De = (e) =>
      e.questions.filter((t) => {
        var s;
        return ((s = t.done) == null ? undefined : s.kind) === "right" && !t.miss && !t.help;
      }).length;
  function K(e = g()) {
    Object.assign(e, {
      typed: "",
      miss: 0,
      help: false,
      done: null,
    });
  }
  function f(e) {
    if (r.sound)
      try {
        z && z.pause();
        z = new Audio(fe("audio/" + e + ".mp3"));
        z.volume = 0.52;
        z.play().catch(() => {});
      } catch {}
  }
  function j(e) {
    const t = select("#toast");
    t.hidden = false;
    t.textContent = e;
    clearTimeout(de);
    de = setTimeout(() => (t.hidden = true), 2050);
  }
  function ge(e, t) {
    if (r.tab) return;
    const s = y(),
      a = s.lines.find((n) => n[0] === e);
    if (t > 0 && B(s) >= 12) return j("一单最多放 12 件，先算完这一单吧");
    a ? (a[1] += t) : t > 0 && s.lines.push([e, 1]);
    s.lines = s.lines.filter((n) => n[1] > 0);
    K();
    $();
    f(t > 0 ? "coin" : "pop");
    ye();
    q();
  }
  function $e(e) {
    const t = g();
    if (t.done || v || !B() || (!r.tab && I.matches && !b)) return;
    let s = t.typed;
    if (e === "back") s = s.slice(0, -1);
    else if (e === "clear") s = "";
    else if (e === ".") {
      if (!d() || s.includes(".")) return;
      s = (s || "0") + ".";
    } else if (/^\d$/.test(e)) {
      if (s.includes(".") && s.split(".")[1].length >= d()) return j("这一档最多输入 " + d() + " 位小数");
      if (!s.includes(".") && s.length >= 5) return j("整数部分最多 5 位");
      s = s === "0" ? e : s + e;
    } else return;
    t.typed = s;
    $();
    ie();
  }
  function P(e = false) {
    const t = g(),
      s = M();
    if (t.done) return;
    if (!B()) return j("先选几件商品吧");
    if (!e && (!t.typed || t.typed.endsWith("."))) return j(t.typed ? "请把小数部分写完整" : "请先输入总价");
    if (!e && O(t.typed) !== E(s)) {
      const o = t.typed;
      t.miss++;
      t.typed = "";
      $();
      f("again");
      ie();
      const u = select("#message");
      u.className = "wrong";
      u.textContent = "¥" + o + " 不对哦，再算一次吧！";
      select("#display").classList.add("shake");
      return;
    }
    const a = e ? "view" : "right";
    t.done = {
      kind: a,
    };
    const n = {
      kind: a,
      items: s,
      l: d(),
      time: Date.now(),
      tab: r.tab,
      miss: t.miss,
      help: t.help,
    };
    r.records.unshift(n);
    r.records.length = Math.min(100, r.records.length);
    $();
    f(e ? "go" : r.tab && p().index === 4 ? "finish" : "right");
    q();
    r.tab && F();
  }
  function Ce() {
    r.tab
      ? p().index === 4
        ? ((p().complete = true), $(), A())
        : (p().index++, D(), window.scrollTo(0, 0))
      : ((y().lines = []), K(), (b = false), D(), window.scrollTo(0, 0));
    f("go");
  }
  const i = (e, t, s = "", a = "", n = "", o = "") =>
      `<button type="button" class="${s}" data-act="${e}" data-v="${a}" ${n ? 'aria-label="' + T(n) + '"' : ""} ${o}>${t}</button>`,
    _ = (e, t = false) =>
      e >= 48
        ? `<span class="ownPic">${l("bag", 36)}</span>`
        : `<img src="${fe("assets/p" + e + ".webp")}" alt="" width="176" height="176" draggable="false" ${t ? 'loading="lazy"' : ""}>`,
    Z = (e, t = d()) =>
      `<span class="price${h(e, t).length >= 6 ? " wide" : ""}"><small>¥</small>${h(e, t)}</span>`;
  function D() {
    $();
    document.body.classList.toggle("challenge", !!r.tab);
    select("#modes").innerHTML = ["自由选购", "闯关练习"]
      .map((e, t) =>
        i(
          "mode",
          l(t ? "flag" : "cart", 21) + e,
          t === r.tab ? "chosen" : "",
          t,
          "",
          'aria-pressed="' + (t === r.tab) + '"',
        ),
      )
      .join("");
    select("#tools").innerHTML =
      i("records", l("records") + "<span>练习记录</span>", "records", "", "练习记录") +
      i(
        "sound",
        l(r.sound ? "on" : "off", 21),
        "audio",
        "",
        r.sound ? "关闭音效" : "开启音效",
        'aria-pressed="' + r.sound + '"',
      );
    select("#welcome").innerHTML =
      `<h2>${r.tab ? "收银员大挑战" : "今天买点什么？"}</h2><p>${r.tab ? "完成 5 笔订单，看看能答对几题！" : "挑选喜欢的商品，算一算总价吧！"}</p><div class="levels" role="group" aria-label="价格精度">${ee.map((e, t) => i("level", e, t === d() ? "chosen" : "", t, "", 'aria-pressed="' + (t === d()) + '"')).join("")}</div>`;
    F();
    q();
  }
  function F() {
    if (r.tab) {
      const t = p();
      select("#shelf").innerHTML = `<section class="round">
  <div class="roundTitle"><b>${l("flag")} 第 ${t.index + 1} / 5 题</b><span class="pips">${t.questions
    .map((s, a) => {
      var n;
      return `<i class="${((n = s.done) == null ? undefined : n.kind) || (t.index === a ? "current" : "")}"></i>`;
    })
    .join("")}</span>${i("restart", l("again", 17) + "重新闯关", "textBtn")}</div>
  <div class="order">${M()
    .map((s) => `<div>${_(s.id)}<strong>${T(s.name)}</strong>${Z(s.c)}</div>`)
    .join("<b>+</b>")}</div>
  <p class="stars">${l("trophy", 20)} 已答对 ${ne(t)} 题</p></section>`;
      return;
    }
    let e = he.filter((t) => !H || Se(t) === H);
    H ||
      (e = y()
        .own.map((t) => t.id)
        .reverse()
        .concat(e));
    select("#shelf").innerHTML = `<div class="toolbar">
 <div class="categories" role="group" aria-label="商品分类">${Te.map((t, s) => i("category", l(je[s], 18) + t, s === H ? "chosen" : "", s, "", 'aria-pressed="' + (H === s) + '"')).join("")}</div>
 ${i("custom", l("plus", 17) + "自定义<span>商品</span>", "custom")}
 </div>
 <div class="grid">${e
   .slice(0, G)
   .map((t, s) => {
     const a = V(t),
       n = Y(t);
     return i(
       "add",
       `<span class="badge" ${n ? "" : "hidden"}>×${n}</span><span class="photo">${_(t, s >= 8)}</span><span class="productLine"><strong>${T(a.name)}</strong>${Z(a.c)}<span class="add">${l("plus", 21)}</span></span>`,
       "item" + (n ? " added" : ""),
       t,
       "加入" + a.name + "，" + X(a.c) + (n ? "，已选" + n + "件" : ""),
     );
   })
   .join("")}</div>
 <div class="below">${G < e.length ? i("more", "更多商品" + l("down", 17), "more") : ""}<span>商品标价仅供数学练习</span></div>`;
  }
  function ye() {
    selectAll(".item").forEach((e) => {
      const t = Number(e.dataset.v),
        s = Y(t),
        a = V(t),
        n = e.querySelector(".badge");
      e.classList.toggle("added", !!s);
      n.hidden = !s;
      n.textContent = "×" + s;
      e.setAttribute("aria-label", "加入" + a.name + "，" + X(a.c) + (s ? "，已选" + s + "件" : ""));
    });
  }
  function Ie(e) {
    return `<div class="line">${_(e.id)}<div class="lineText"><strong>${T(e.name)}</strong>${Z(e.c)}</div>
 ${r.tab ? "" : `<div class="stepper">${i("minus", l("minus", 17), "", e.id, "减少一件" + e.name)}<b>${e.q}</b>${i("plus", l("plus", 17), "", e.id, "增加一件" + e.name)}</div>`}</div>`;
  }
  function ie() {
    const e = select("#display"),
      t = g().typed;
    if (!e) return;
    e.innerHTML = `<span>¥</span>${t ? "<b>" + T(t) + "</b>" : "<em>请输入总价</em>"}<span>元</span>`;
    e.classList.remove("shake");
    const s = select("#message");
    s.textContent = "";
    s.className = "";
  }
  function Be() {
    return `<div class="question"><strong>一共多少钱？</strong><div>${i("hint", l("tip", 17) + "提示", "hint") + i("see", "看合计", "totalBtn")}</div></div>
 <output aria-label="已输入的总价" id="display" aria-live="polite"></output>
 <p id="message" aria-live="polite"></p>
 <div class="keypad" role="group" aria-label="输入金额">${["1", "2", "3", "4", "5", "6", "7", "8", "9", d() ? "." : "clear", "0", "back"].map((e) => i("key", e === "back" ? l("back", 25) : e === "clear" ? "清除" : e, e === "clear" ? "clr" : e === "." || e === "back" ? "fn" : "", e, e === "back" ? "退格" : e === "." ? "小数点" : "")).join("")}</div>
 ${i("submit", l("check", 22) + "核对答案", "primary")}`;
  }
  const le = (e, t = d(), s = false) =>
    `<div class="expr">${Q(e)
      .map((a) => "<span>" + h(a, t) + "</span>")
      .join("<i>+</i>")}<i>=</i><b>${s ? h(E(e), t) : "?"}</b> 元</div>`;
  function Ae(e, t) {
    const s = Q(e),
      a = E(e);
    if (s.length === 1)
      return (
        '<div class="detail"><p>只买了一件商品，总价就是单价。</p><p>' +
        h(a, t) +
        " 元 = " +
        X(a) +
        "</p></div>"
      );
    let n = ["元", "角", "分"].map((m, k) => s.map((w) => Math.floor(w / [100, 10, 1][k]) % (k ? 10 : 1e5))),
      o = 0,
      u = [];
    for (let m = t; m >= 0; m--) {
      const k = n[m],
        w = ["元", "角", "分"][m],
        J = k.reduce((N, qe) => N + qe, o),
        te = m ? Math.floor(J / 10) : 0,
        W = k.filter((N) => N > 0);
      if ((o && W.push(o), W.length)) {
        const N = W.length > 1 ? W.join(" + ") + " = " + J : String(J);
        u.push(
          `<div><b>${w}</b><span>${N} ${w}${o ? "（含进位 " + o + w + "）" : ""}${te ? "<br>进 " + te + ["", "元", "角"][m] + "，余 " + (J % 10) + w : ""}</span></div>`,
        );
      }
      o = te;
    }
    let S = 0;
    const we = s
      .map((m, k) => {
        const w = k ? `<div><b>${k}</b><span>${h(S, t)} + ${h(m, t)} = ${h(S + m, t)} 元</span></div>` : "";
        S += m;
        return w;
      })
      .join("");
    return `<div class="detail">${le(e, t, true)}<h4>${t ? "从最小的单位开始加" : "按顺序加起来"}</h4><div class="steps">${t ? u.join("") : we}</div><p>一共要付 <strong>${X(a)}</strong>。</p></div>`;
  }
  function Ee() {
    const e = g(),
      t = e.done.kind === "right",
      s = r.tab && p().index === 4;
    return `<div class="result" role="status"><span class="award">${l(t ? "trophy" : "coin", 38)}</span>
 <h3>${t ? "答对啦！" : "购物合计"}</h3>${Z(E(M()))}
 ${le(M(), d(), true)}
 ${i("detail", "看看怎么算" + l("right", 16), "textBtn")}
 ${i("next", (r.tab ? (s ? "查看成绩" : "下一题") : "再买一单") + l("next", 21), "primary")}
 ${r.tab ? "" : i("retry", "这单再练一次", "textBtn")}</div>`;
  }
  function Me() {
    const e = select(".lines");
    e && select("#register").classList.toggle("overflowing", e.scrollHeight > e.clientHeight + 2);
  }
  function q() {
    var u;
    let e = g(),
      t = M(),
      s = B(),
      a = select("#register"),
      n = ((u = a.querySelector(".lines")) == null ? undefined : u.scrollTop) || 0;
    const o = I.matches && !r.tab && b;
    select("#shade").hidden = !o;
    a.classList.toggle("open", o);
    a.innerHTML = `<div class="cartTop"><h2>${l("basket", 26)}购物篮 <small>${s} 件</small></h2><div>
 ${r.tab || !s ? "" : i("empty", l("trash", 16) + "清空", "textBtn")}
 ${i("closeCart", l("close", 21), "close mobile", "", "关闭购物篮")}</div></div>
 <div class="lines">${t.map(Ie).join("")}</div>
 ${s ? `<div class="dash"></div><div class="calc">${e.done ? Ee() : Be()}</div>` : `<div class="empty">${l("basket", 65)}<h3>购物篮还是空的</h3><p>选几件商品，来算总价吧！</p>${i("closeCart", "去选商品", "primary mobile")}</div>`}`;
    a.querySelector(".lines").scrollTop = n;
    a.scrollTop = 0;
    Me();
    e.done || ie();
    select("#dock").innerHTML = r.tab
      ? ""
      : i(
          "cart",
          `<span class="mobileBag">${l("basket", 27)}<b>${s}</b></span><strong>购物篮</strong><span class="go">${e.done ? "查看结果" : s ? "去算总价" : "去选商品"}${l("next", 20)}</span>`,
          "cartLink",
        );
    o
      ? (a.setAttribute("role", "dialog"), a.setAttribute("aria-modal", "true"))
      : (a.removeAttribute("role"), a.removeAttribute("aria-modal"));
    ce();
  }
  function ce() {
    const e = I.matches && !r.tab && b;
    document.body.classList.toggle("locked", !!v || e);
    for (const t of ["header", "#store", "#dock"]) select(t).inert = !!v || e;
    select("#register").inert = !!v;
  }
  const L = select("#layer");
  function C() {
    v = "";
    L.hidden = true;
    L.innerHTML = "";
    ce();
    R &&
      R.isConnected &&
      R.focus({
        preventScroll: true,
      });
  }
  function x(e, t, s) {
    v || (R = document.activeElement);
    v = e;
    L.hidden = false;
    L.innerHTML = `<section class="popup" role="dialog" aria-modal="true" aria-labelledby="popTitle"><div class="popTop"><h3 id="popTitle">${t}</h3>${i("close", l("close", 21), "close", "", "关闭")}</div><div class="popBody">${s}</div></section>`;
    ce();
    L.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function Ne() {
    g().help = true;
    $();
    const e = M();
    x(
      "hint",
      "算一算",
      `<p>把每件商品的价格加起来。${e.some((t) => t.q > 1) ? "相同商品买了几件，价格就加几次。" : ""}</p>${le(e)}
 <div class="tips">${d() ? "对齐小数点，从" + (d() === 2 ? "分" : "角") + "开始加。<br>" + (d() === 2 ? "10 分 = 1 角，" : "") + "10 角 = 1 元。" : "先把能凑成整十的数加起来，再加剩下的数。"}</div>
 ${i("close", "我来算", "primary")}`,
    );
  }
  function pe() {
    const e = d();
    x(
      "custom",
      "添加自定义商品",
      `<p>为「${ee[e]}」货架添加一件商品，每档可保存 12 种。</p>
 <form id="newItem" autocomplete="off">
 <label>商品名称<input name="title" placeholder="例如：酸奶" maxlength="6" required></label>
 <label>单价（元）<input name="amount" inputmode="${e ? "decimal" : "numeric"}" maxlength="6" placeholder="例如：${h(375, e)}" required></label>
 <p id="err" role="alert"></p><button class="primary">保存并加入购物篮</button></form>
 ${
   y().own.length
     ? "<h4>已添加</h4>" +
       y()
         .own.map(
           (t) =>
             `<div class="ownRow">${T(t.name)} ${Z(t.c)}${i("remove", l("trash", 17), "close", t.id, "删除" + t.name)}</div>`,
         )
         .join("")
     : ""
 }`,
    );
  }
  L.addEventListener("submit", (e) => {
    if ((e.preventDefault(), e.target.id !== "newItem")) return;
    const t = y(),
      s = new FormData(e.target),
      a = s.get("title").trim(),
      n = s.get("amount").trim().replace("。", ".").replace("．", "."),
      o = (S) => (select("#err").textContent = S);
    if (!a) return o("请写上商品名称");
    if (!/^\d{1,3}(\.\d{1,2})?$/.test(n) || O(n) <= 0 || O(n) > 99900)
      return o("请输入大于 0 且不超过 999 元的金额");
    if (O(n) % [100, 10, 1][d()]) return o("请按「" + ee[d()] + "」档输入，或返回切换难度");
    if (t.own.length >= 12) return o("请先删除一种自定义商品");
    if (B() >= 12) return o("购物篮已满，请先移出一件商品");
    const u = Math.max(47, ...t.own.map((S) => S.id)) + 1;
    t.own.push({
      name: a,
      id: u,
      c: O(n),
    });
    C();
    G = 12;
    H = 0;
    F();
    ge(u, 1);
    j("已加入购物篮");
  });
  function Oe() {
    const e = r.records;
    x(
      "records",
      "练习记录",
      `<div class="stats"><div><b>${e.length}</b>总单数</div><div><b>${e.filter((t) => t.kind === "right").length}</b>答对</div><div><b>${e.filter((t) => t.kind === "right" && !t.miss && !t.help).length}</b>独立一次答对</div></div>
 <p class="fine">${re ? "仅在此浏览器保留最近 100 单" : "当前浏览器限制了存储，本次新记录可能无法保存"}，看合计不计入答对。</p>
 ${
   e.length
     ? e
         .map((t, s) => {
           const a = new Date(t.time),
             n =
               a.getMonth() +
               1 +
               "月" +
               a.getDate() +
               "日 " +
               [a.getHours(), a.getMinutes()].map((o) => String(o).padStart(2, "0")).join(":");
           return i(
             "history",
             `<span>${_(t.items[0].id, true)}</span><div><b>${T(t.items[0].name)}${Q(t.items).length > 1 ? "等 " + Q(t.items).length + " 件" : ""} · ¥${h(E(t.items), t.l)}</b><small>${n} · ${ee[t.l]} · ${t.tab ? "闯关" : "自由"}</small></div><i>${t.kind === "view" ? "看合计" : t.miss ? "重试答对" : t.help ? "提示答对" : "答对"}</i>${l("right", 15)}`,
             "record",
             s,
           );
         })
         .join("")
     : '<div class="empty">' + l("records", 48) + "<p>还没有记录，完成一单后再来看看吧！</p></div>"
 }`,
    );
  }
  function A() {
    const e = p();
    x(
      "summary",
      "闯关完成",
      `<div class="report"><span class="award">${l("trophy", 42)}</span><h3>5 道题答对了 ${ne(e)} 道</h3><p>独立一次答对 ${De(e)} 道，查看合计 ${5 - ne(e)} 道。</p></div>
 ${e.questions.map((t, s) => i("review", `第 ${s + 1} 题 <b>¥${h(E(M(t)))}</b><span>${t.done.kind === "view" ? "看合计" : "答对"}</span>${l("right", 16)}`, "reportLine", s)).join("")}
 ${i("start", "再闯一轮", "primary")}`,
    );
  }
  function ae(e, t, s, a) {
    const n = e.map((o) => T(o.name) + " × " + o.q).join("，");
    x("solution", "计算过程", `<p>${n}</p>${Ae(e, t)}${i(s, a, "primary")}`);
  }
  function ke() {
    var e;
    b = false;
    q();
    (e = select(".cartLink")) == null ||
      e.focus({
        preventScroll: true,
      });
  }
  function Ye(e, t) {
    var a;
    const s = Number(t);
    switch (e) {
      case "mode":
        if (s === r.tab) {
          r.tab && p().complete && A();
          return;
        }
        r.tab = s;
        b = false;
        s && !p() && U();
        f("pop");
        D();
        s && p().complete && A();
        break;
      case "level":
        if (d() === s) return;
        r.level = s;
        r.tab && !p() && U();
        f("pop");
        D();
        r.tab && p().complete && A();
        break;
      case "category":
        H = s;
        G = 12;
        F();
        f("pop");
        break;
      case "more":
        G += 12;
        F();
        break;
      case "sound":
        r.sound = !r.sound;
        !r.sound && z && z.pause();
        $();
        f("pop");
        select(".audio").innerHTML = l(r.sound ? "on" : "off", 21);
        select(".audio").setAttribute("aria-pressed", r.sound);
        select(".audio").setAttribute("aria-label", r.sound ? "关闭音效" : "开启音效");
        j(r.sound ? "音效已开启" : "音效已关闭");
        break;
      case "add":
      case "plus":
      case "minus": {
        const n = Y(s);
        if ((ge(s, e === "minus" ? -1 : 1), e === "add" && Y(s) > n)) {
          const o = select('.item[data-v="' + s + '"] .photo');
          matchMedia("(prefers-reduced-motion: reduce)").matches ||
            (a = o == null ? undefined : o.animate) == null ||
            a.call(
              o,
              [
                {
                  transform: "scale(1)",
                },
                {
                  transform: "scale(1.11) rotate(-4deg)",
                },
                {
                  transform: "scale(1)",
                },
              ],
              {
                duration: 290,
              },
            );
          const u = select(".lines");
          n || (u.scrollTop = u.scrollHeight);
        }
        break;
      }
      case "custom":
        pe();
        break;
      case "remove": {
        const n = y();
        Y(s) && ((n.lines = n.lines.filter((o) => o[0] !== s)), K());
        n.own = n.own.filter((o) => o.id !== s);
        D();
        pe();
        break;
      }
      case "cart":
        if (!B()) {
          select(".toolbar").scrollIntoView({
            block: "start",
          });
          j("点商品，就能加入购物篮");
          break;
        }
        b = true;
        q();
        select(".cartTop .close").focus({
          preventScroll: true,
        });
        f("pop");
        break;
      case "closeCart":
        ke();
        break;
      case "empty":
        x(
          "empty",
          "清空购物篮？",
          "<p>这会移出本单的 " +
            B() +
            " 件商品，保留自定义商品和练习记录。</p>" +
            i("clear", "确认清空", "primary") +
            i("close", "继续购物", "cancel"),
        );
        break;
      case "clear":
        C();
        y().lines = [];
        K();
        f("pop");
        b = false;
        $();
        ye();
        q();
        break;
      case "key":
        $e(t);
        break;
      case "hint":
        Ne();
        break;
      case "submit":
        P();
        break;
      case "see":
        if (!r.tab) {
          P(true);
          break;
        }
        x(
          "see",
          "要查看合计吗？",
          "<p>本题会记为“看合计”，不计入答对。</p>" +
            i("close", "继续自己算", "primary") +
            i("confirm", "查看合计", "cancel"),
        );
        break;
      case "confirm":
        C();
        P(true);
        break;
      case "detail":
        ae(M(), d(), "close", "我明白了");
        break;
      case "retry":
        K();
        $();
        q();
        break;
      case "next":
        Ce();
        break;
      case "restart":
        if (p().complete) {
          A();
          break;
        }
        x(
          "restart",
          "重新闯关？",
          "<p>会换成 5 道新题，已经完成的订单仍保留在练习记录里。</p>" +
            i("start", "开始新一轮", "primary") +
            i("close", "接着算", "cancel"),
        );
        break;
      case "start":
        C();
        U();
        D();
        f("go");
        window.scrollTo(0, 0);
        break;
      case "review":
        ae(M(p().questions[s]), d(), "summary", "返回成绩");
        break;
      case "summary":
        A();
        break;
      case "records":
        Oe();
        break;
      case "history": {
        const n = r.records[s];
        ae(n.items, n.l, "records", "返回记录");
        break;
      }
      case "close":
        C();
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-act]");
    if (e.target === L) {
      C();
      return;
    }
    if (!t || (v && !L.contains(t))) return;
    const s = t.dataset.v,
      a = t.dataset.act,
      n = e.detail === 0;
    if ((Ye(a, s), n && !v && !t.isConnected && document.activeElement === document.body)) {
      const o =
        select(`[data-act="${a}"][data-v="${s}"]`) || select(".calc button.primary") || select(".cartLink");
      o == null ||
        o.focus({
          preventScroll: true,
        });
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.altKey || e.metaKey)) {
      if (e.key === "Escape") {
        v ? C() : b && ke();
        return;
      }
      v ||
        e.target.tagName === "INPUT" ||
        (!r.tab && I.matches && !b) ||
        ((/^[0-9.]$/.test(e.key) || ["Backspace", "Delete"].includes(e.key)) &&
          (e.preventDefault(), $e(e.key === "Backspace" ? "back" : e.key === "Delete" ? "clear" : e.key)),
        e.key === "Enter" &&
          g().typed &&
          !g().done &&
          (!e.target.matches("button") || e.target.matches(".keypad button,.item")) &&
          (e.preventDefault(), P()));
    }
  });
  const ue = () => {
    b = false;
    q();
  };
  window.addEventListener("resize", Me);
  I.addEventListener ? I.addEventListener("change", ue) : I.addListener(ue);
  D();
})();
