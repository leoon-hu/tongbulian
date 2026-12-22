(() => {
  const we = {
      a0: "谁在小狐狸的正上方？",
      a1: "谁在小狐狸的正下方？",
      a2: "谁在小狐狸的正左方？",
      a3: "谁在小狐狸的正右方？",
      a4: "谁在小狐狸的左上方？",
      a5: "谁在小狐狸的右上方？",
      a6: "谁在小狐狸的左下方？",
      a7: "谁在小狐狸的右下方？",
      b0: "谁紧挨在小狐狸的前面？",
      b1: "谁紧挨在小狐狸的后面？",
      b2: "哪只小动物坐在最前面？",
      b3: "哪只小动物坐在最后面？",
      b4: "小狐狸前面的第二只动物是谁？",
      b5: "小狐狸后面的第二只动物是谁？",
      b6: "从车头开始，第二只动物是谁？",
      b7: "从车尾开始，第二只动物是谁？",
      c0: "谁在小狐狸的正北方？",
      c1: "谁在小狐狸的正南方？",
      c2: "谁在小狐狸的正西方？",
      c3: "谁在小狐狸的正东方？",
      c4: "谁在小狐狸的西北方？",
      c5: "谁在小狐狸的东北方？",
      c6: "谁在小狐狸的西南方？",
      c7: "谁在小狐狸的东南方？",
      d0: "向上走一格。",
      d1: "向下走一格。",
      d2: "向左走一格。",
      d3: "向右走一格。",
      w0: "小白兔！",
      w1: "小黄鸭。",
      w2: "大熊猫。",
      w3: "小熊。",
      w4: "小狐狸。",
      w5: "小象。",
      w6: "小青蛙。",
      w7: "小狮子。",
      w8: "小企鹅。",
      hint0: "看画面，先找到小狐狸，再看它周围。",
      hint1: "红色车头在前面，先看火车往哪边开。",
      hint2: "上北下南，左西右东。",
      hint3: "从小狐狸出发，按顺序走到宝箱。",
      say0: "答对啦！",
      say1: "再想一想。",
      say2: "太棒了，你完成了这一关！",
      say3: "跟着箭头，帮小狐狸找宝箱！",
    },
    ye = {},
    select = (e) => document.querySelector(e),
    M = (e) => Array.from(document.querySelectorAll(e)),
    Z = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    Q = (e) => ye[e] || "./" + e,
    re = (e) => Q("images/" + e + ".webp"),
    V = ["上下左右", "前后排队", "东南西北", "寻宝路线"],
    Y = ["fox", "engine", "compass", "chest"],
    L = ["小白兔", "小黄鸭", "大熊猫", "小熊", "小狐狸", "小象", "小青蛙", "小狮子", "小企鹅"],
    de = ["rabbit", "duck", "panda", "bear", "fox", "elephant", "frog", "lion", "penguin"],
    ce = [1, 7, 3, 5, 0, 2, 6, 8],
    le = ["正上方", "正下方", "正左方", "正右方", "左上方", "右上方", "左下方", "右下方"],
    ue = ["正北方", "正南方", "正西方", "正东方", "西北方", "东北方", "西南方", "东南方"],
    q = ["上", "下", "左", "右", "左上", "右上", "左下", "右下"],
    z = [0, 180, 270, 90, -45, 45, 225, 135],
    fe = [-4, 4, -1, 1],
    Me = ["前面", "后面", "最前面", "最后面", "前面的第二只", "后面的第二只", "车头开始", "车尾开始"],
    xe = {
      speak: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9q2.6 3 0 6m3-9q5 6 0 12"/>',
      off: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m-5 0 5-5"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      arrow: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
      flip: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
      repeat: '<path d="M4 9a8.5 8.5 0 1 1 .6 7M4 4v6h6"/>',
      bulb: '<path fill="#ffdb48" stroke="#cd7500" stroke-width="1.65" d="M9 17c0-4-4.1-4.5-4.1-9a7.1 7.1 0 0 1 14.2 0c0 4.5-4.1 5-4.1 9z"/><path stroke="white" d="M8.3 8a4 4 0 0 1 2.5-3.2"/><path stroke="#87502a" d="M9.5 19.6h5M11 22h2"/>',
      trail: '<path d="m3 7 4-4 4 4m-4-4v18m14-4-4 4-4-4m4 4V3"/>',
    };
  function l(e, t = 0) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" class="icon ${e}" stroke-width="2.6" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" style="transform:rotate(${t}deg)">${xe[e]}</svg>`;
  }
  const f = (e, t = "") => `<img src="${re(e)}" class="${t}" alt="" draggable="false">`;
  function g(e) {
    const t = [...e];
    for (let s = t.length - 1; s > 0; s--) {
      let a = Math.floor(Math.random() * (s + 1));
      [t[s], t[a]] = [t[a], t[s]];
    }
    return t;
  }
  function Le(e) {
    const t = [2, 3, 3, 4, 4, 5, 5, 6][e];
    function s(h, b) {
      if (b.length === t)
        return {
          path: h,
          moves: b,
        };
      const ne = h[h.length - 1];
      for (const P of g([0, 1, 2, 3])) {
        const A = ne + fe[P];
        if (
          A < 0 ||
          A > 15 ||
          h.includes(A) ||
          Math.abs((A % 4) - (ne % 4)) > 1 ||
          (P === b[b.length - 1] && P === b[b.length - 2])
        )
          continue;
        const se = s([...h, A], [...b, P]);
        if (se) return se;
      }
    }
    const { path: a, moves: c } = s([g([12, 0, 15, 3, 8, 13, 14, 1, 2])[0]], []),
      u = g(Z(16).filter((h) => !a.includes(h))),
      p = {};
    ["tree", "rocks", "tent", "mushroom", "tree", "rocks"]
      .slice(0, 3 + Math.floor(e / 2))
      .forEach((h, b) => (p[u[b]] = h));
    return {
      n: e,
      path: a,
      moves: c,
      decor: p,
      step: 0,
    };
  }
  function ke(e, t, s) {
    if (e === 3) return Le(t);
    let a = g([0, 1, 2, 3, 5, 6, 7, 8]);
    if (e === 1) {
      const c = g(
          [
            [1, 2, 3, 4],
            [0, 1, 2, 3],
            [2, 3, 4],
            [0, 1, 2],
            [2, 3, 4],
            [0, 1, 2],
            [0, 2, 4],
            [0, 2, 4],
          ][t],
        )[0],
        u = [c - 1, c + 1, 0, 4, c - 2, c + 2, 1, 3][t],
        p = a.slice(0, 4);
      p.splice(c, 0, 4);
      return {
        n: t,
        row: p,
        answer: u,
        reverse: !!(s % 2),
      };
    }
    e === 0 && s === 0 && t === 0 && X && (a = [0, 1, 2, 3, 5, 6, 7, 8]);
    a.splice(4, 0, 4);
    return {
      n: t,
      row: a,
      answer: ce[t],
    };
  }
  function J(e, t) {
    const s = [0, 1, 2, 3],
      a = [4, 5, 6, 7];
    return {
      questions: (t ? g(t) : e === 3 ? Z(8) : X ? [0, ...g([1, 2, 3]), ...g(a)] : [...g(s), ...g(a)]).map(
        (u, p) => ke(e, u, p),
      ),
      index: 0,
      review: !!t,
    };
  }
  const pe = "way.play.01";
  let o = {
    m: 0,
    sound: true,
    stars: [[], [], [], []],
    rounds: {},
  };
  try {
    let e = JSON.parse(localStorage.getItem(pe));
    e && e.stars.length === 4 && e.rounds && V[e.m] && (o = e);
  } catch {}
  let X = !o.rounds[0],
    i = o.m,
    r,
    n;
  function m() {
    try {
      localStorage.setItem(pe, JSON.stringify(o));
    } catch {}
  }
  function me(e, t) {
    i = e;
    o.m = e;
    r = o.rounds[e] = t || o.rounds[e] || J(e);
    X = false;
    n = r.questions[r.index];
    m();
  }
  const W = () => (i === 3 ? "say3" : "abc"[i] + n.n),
    j = () => (i === 0 ? le[n.n] : ue[n.n]),
    _ = () => o.stars.reduce((e, t) => e + t.length, 0),
    he = () => r.questions.filter((e) => e.missed).map((e) => e.n),
    $ = select("#speech"),
    E = select("#fx"),
    Te = select("#board"),
    ae = select("#prompt"),
    ee = select("[data-act=listen]"),
    ie = select("[data-act=hint]"),
    Ee = select("#progress"),
    U = select("[data-act=again]"),
    k = select("#shade"),
    N = select("article");
  let H = 0,
    ve,
    D,
    F;
  function O(e) {
    const t = select("output");
    clearTimeout(F);
    t.textContent = e;
    F = setTimeout(() => (t.textContent = ""), 2150);
  }
  function v() {
    clearTimeout(ve);
    H++;
    $.onerror = $.onended = null;
    $.pause();
    ee.classList.remove("talking");
    M(".reading").forEach((e) => e.classList.remove("reading"));
  }
  function w(e) {
    o.sound && (E.pause(), (E.src = Q("audio/" + e + ".mp3")), (E.volume = 0.46), E.play().catch(() => {}));
  }
  function T(e, t) {
    if ((v(), !o.sound)) return;
    const s = H,
      a = () => {
        s === H && (v(), O("请再点一下小喇叭"));
      };
    t == null || t.classList.add("talking");
    function c() {
      var p;
      if (s !== H) return;
      if (!e.length) {
        v();
        return;
      }
      const u = e.shift();
      M(".reading").forEach((h) => h.classList.remove("reading"));
      i === 3 &&
        /^d/.test(u) &&
        t &&
        ((p = M(".code span")[n.moves.length - e.length - 1]) == null || p.classList.add("reading"));
      $.onended = $.onerror = null;
      $.src = Q("audio/" + u + ".mp3");
      $.onended = () => {
        s === H && (ve = setTimeout(c, 115));
      };
      $.onerror = a;
      $.play().catch(a);
    }
    c();
  }
  function B() {
    T(i === 3 && !n.done ? [W(), ...n.moves.slice(n.step).map((e) => "d" + e)] : [W()], ee);
  }
  function S() {
    const e = select("[data-act=sound]");
    e.innerHTML = l(o.sound ? "speak" : "off");
    e.setAttribute("aria-label", o.sound ? "关闭声音" : "打开声音");
    e.setAttribute("aria-pressed", o.sound);
  }
  function ge() {
    if (n.done) return;
    n.done = true;
    !n.missed && !o.stars[i].includes(n.n) && o.stars[i].push(n.n);
    m();
    R();
    w("win");
    T(i === 3 ? ["say0"] : ["say0", "w" + n.row[n.answer]]);
    const e = select(".hit") || select(".traveler");
    if (e) {
      const t = document.createElement("div");
      t.className = "glints";
      t.setAttribute("aria-hidden", "true");
      t.innerHTML = Z(12)
        .map(
          (s) =>
            `<i style="--d:${30 * s}deg;--c:${["#ffb720", "#ff6270", "#15c9a2", "#489cff"][s % 4]}"></i>`,
        )
        .join("");
      e.append(t);
      setTimeout(() => t.remove(), 900);
    }
  }
  function be(e, t) {
    n.missed = true;
    m();
    w("retry");
    T(["say1"]);
    M(".oops").forEach((s) => s.classList.remove("oops"));
    e && (e.classList.add("oops"), setTimeout(() => e.classList.remove("oops"), 620));
    I(t, "miss");
  }
  function qe(e, t) {
    if (n.done) return;
    if (e === n.answer) {
      ge();
      return;
    }
    const s = L[n.row[e]];
    let a;
    i === 1
      ? (a = s + "从车头数排第" + (e + 1) + "，再看看！")
      : e === 4
        ? (a = "找到小狐狸啦！再找它的" + j() + "。")
        : (a = s + "在" + (i === 0 ? le : ue)[ce.indexOf(e)] + "，再试试！");
    be(t, a);
  }
  function oe(e, t) {
    if (i !== 3 || n.done) return;
    const s = n.path[n.step + 1],
      a = n.path[n.step];
    if (e !== s) {
      const u =
        e < 0 ||
        e >= 16 ||
        Math.abs((e % 4) - (a % 4)) > 1 ||
        Math.abs(Math.floor(e / 4) - Math.floor(a / 4)) > 1
          ? "一次只能走相邻的一格哦！"
          : "看亮起的箭头，应该向" + q[n.moves[n.step]] + "走。";
      be(t, u);
      return;
    }
    if ((v(), n.step++, n.step === n.moves.length)) {
      ge();
      return;
    }
    m();
    w("step");
    G();
    I();
    const c = select(".traveler img");
    if (c != null && c.animate && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
      let u = select('.patch[data-v="' + a + '"]').getBoundingClientRect(),
        p = select(".traveler").getBoundingClientRect();
      c.animate(
        [
          {
            transform: "translate(" + (u.left - p.left) + "px," + (u.top - p.top) + "px)",
          },
          {
            transform: "translate(0,0)",
          },
        ],
        {
          duration: 220,
          easing: "ease-out",
        },
      );
    }
  }
  function Ne() {
    if (n.done) return;
    n.missed = true;
    n.hinted = true;
    m();
    w("light");
    G();
    let e;
    if (i === 3) {
      const t = n.moves[n.step];
      e = "下一步，向" + q[t] + "走一格。";
      T(["d" + t]);
    } else
      (T(["hint" + i]),
        i === 1
          ? (e =
              [
                "向车头找一位",
                "向车尾找一位",
                "找离红色车头最近的动物",
                "找离红色车头最远的动物",
                "从狐狸往车头数两位",
                "从狐狸往车尾数两位",
                "从红色车头开始数两只动物",
                "从最后一节车厢数两只动物",
              ][n.n] + "。")
          : (e =
              i === 0 ? "从小狐狸出发，往" + q[n.n] + "看。" : "上北下南，左西右东。往" + q[n.n] + "看。"));
    I(e, "tip");
  }
  function Ae() {
    const e = i === 2;
    return `<div class="grid${e ? " geo" : ""}">${n.row
      .map((t, s) => {
        const a = s === n.answer && n.done,
          c = n.hinted && !n.done && s === n.answer;
        return `<button class="tile${t === 4 ? " ref" : ""}${a ? " hit" : ""}${c ? " guided" : ""}" data-act="pick" data-v="${s}" ${n.done ? "disabled" : ""} aria-label="${L[t]}">${e && (s === 1 || s === 7 || s === 3 || s === 5) ? '<span class="north tag' + s + '">' + (s === 1 ? l("arrow") : "") + ["", "北", "", "西", "", "东", "", "南"][s] + "</span>" : ""}<div class="animal">${f(de[t])}</div><strong>${L[t]}</strong>${a ? '<i class="ok">' + l("check") + "</i>" : ""}${t === 4 && n.hinted && !n.done ? '<i class="from" style="--a:' + z[n.n] + 'deg">' + l("arrow", z[n.n]) + "</i>" : ""}</button>`;
      })
      .join("")}</div>`;
  }
  function He() {
    return `<div class="station"><div class="sign"><span>${l("arrow", n.reverse ? 90 : 270)} 火车向${n.reverse ? "右" : "左"}开</span><button data-act="turn">${l("flip")}调转车头</button></div><div class="hills">${f("tree", "tree") + f("tent", "tent") + f("mushroom", "mushroom")}</div>
 <div class="rolling"><div class="train${n.reverse ? " reverse" : ""}"><div class="engine">${f("engine")}</div>${n.row.map((e, t) => `<button class="car${n.done && n.answer === t ? " hit" : ""}${!n.done && n.hinted && n.answer === t ? " guided" : ""}" style="--paint:${["#378dd2", "#f18338", "#18b687", "#9264e1", "#df5888"][t]}" data-act="pick" data-v="${t}" aria-label="${L[e]}" ${n.done ? "disabled" : ""}>${f(de[e])}<strong>${L[e]}</strong><i></i>${n.done && t === n.answer ? '<b class="ok">' + l("check") + "</b>" : ""}</button>`).join("")}</div>
 <div class="rail"></div></div><div class="ends"><b>${n.reverse ? "车尾" : "车头"}</b><em>${l("arrow", 270)}</em><span>${n.reverse ? "后" : "前"}　·　${n.reverse ? "前" : "后"}</span><em>${l("arrow", 90)}</em><b>${n.reverse ? "车头" : "车尾"}</b></div></div>`;
  }
  function Ve() {
    return `<div class="mapWrap"><div class="code" aria-label="行走路线">${n.moves.map((e, t) => `<span class="${t === n.step ? "active" : t < n.step ? "passed" : ""}">${l(t < n.step ? "check" : "arrow", t < n.step ? 0 : z[e])}${q[e]}</span>`).join("")}</div>
 <div class="path">${Z(16)
   .map((e) => {
     const t = n.path[n.step] === e,
       s = n.path[n.path.length - 1] === e,
       a = n.path.slice(0, n.step).includes(e),
       c = !n.done && n.hinted && e === n.path[n.step + 1],
       u = t ? "fox" : s ? "chest" : n.decor[e];
     return `<button class="patch${t ? " traveler" : ""}${a ? " visited" : ""}${s ? " gold" : ""}${c ? " guided" : ""}" data-act="walk" data-v="${e}" aria-label="第${Math.floor(e / 4) + 1}行第${(e % 4) + 1}列${t ? "小狐狸" : s ? "宝箱" : u ? "景物" : ""}" ${n.done ? "disabled" : ""}>${u ? f(u) : a ? "<i></i>" : ""}</button>`;
   })
   .join("")}</div>
 <div class="pad">${[2, 0, 1, 3].map((e) => `<button data-act="step" data-v="${e}" ${n.done ? "disabled" : ""}>${l("arrow", z[e])}${q[e]}</button>`).join("")}</div></div>`;
  }
  function G() {
    Te.innerHTML = i === 3 ? Ve() : i === 1 ? He() : Ae();
  }
  function I(e = "", t = "") {
    const s = select("#message");
    if (((s.className = t), e)) {
      s.textContent = e;
      return;
    }
    let a;
    n.done
      ? (a =
          i === 3
            ? "找到宝箱啦！"
            : i === 1
              ? "答对啦！是" + L[n.row[n.answer]] + "。"
              : L[n.row[n.answer]] + "在小狐狸的" + j() + "！")
      : n.hinted
        ? (a = i === 3 ? "跟着亮起的格子走。" : "试试看，找一找发光的位置。")
        : (a = [
            "点击符合方位的小动物",
            "看清车头方向，点击小动物",
            "上北下南，左西右东",
            "点相邻的格子或方向键，每次走一格",
          ][i]);
    s.textContent = a;
    n.done && (s.className = "correct");
  }
  function R() {
    v();
    clearTimeout(F);
    select("output").textContent = "";
    document.body.dataset.mode = i;
    select("#earned").textContent = _();
    M("nav button").forEach((s, a) => s.setAttribute("aria-pressed", a === i));
    const e = i === 1 ? Me[n.n] : i === 3 ? "找宝箱" : j(),
      t = we[W()];
    ae.innerHTML = t.replace(e, "<mark>" + e + "</mark>");
    ae.className = t.length > 11 ? "long" : "";
    ie.innerHTML = l("bulb") + "<span>提示</span>";
    ie.disabled = !!n.done;
    ee.innerHTML = l("speak");
    G();
    Ee.innerHTML = `<span>${r.review ? "重练" : "第"} <b>${r.index + 1}</b> / ${r.questions.length} 题</span><div class="meter">${r.questions.map((s, a) => `<i class="${s.done ? (s.missed ? "practiced" : "solved") : a === r.index ? "current" : ""}"></i>`).join("")}</div>`;
    U.dataset.act = n.done ? "next" : "again";
    U.className = n.done ? "green" : "reset";
    U.innerHTML = n.done
      ? (r.index + 1 === r.questions.length ? "看成绩" : "下一题") + l("arrow", 90)
      : l("repeat") + (i === 3 ? "重新走" : "重玩");
    I();
  }
  function C(e, t) {
    me(e, t);
    R();
    r.over ? te() : n.done || B();
  }
  function Ie() {
    if (n.done) {
      if (r.index + 1 === r.questions.length) {
        r.over = true;
        m();
        w("finish");
        te();
        T(["say2"]);
        return;
      }
      r.index++;
      n = r.questions[r.index];
      m();
      R();
      B();
    }
  }
  const y = (e, t, s = "green", a = "") => `<button class="${s}" data-act="${e}" data-v="${a}">${t}</button>`,
    x = () => {
      v();
      k.hidden = true;
      N.innerHTML = "";
      select("main").inert = false;
      document.body.classList.remove("locked");
      D == null ||
        D.focus({
          preventScroll: true,
        });
    };
  function K(e, t) {
    v();
    k.hidden &&
      ((D = document.activeElement),
      (k.hidden = false),
      document.body.classList.add("locked"),
      (select("main").inert = true));
    N.innerHTML = `<button aria-label="关闭" class="closeBtn" data-act="exit">${l("close")}</button><h2 id="heading">${e}</h2>${t}`;
    N.scrollTop = 0;
    N.focus({
      preventScroll: true,
    });
  }
  function Re() {
    const e = [
        "按你看到的画面判断左右。正上方和正下方在同一列，正左方和正右方在同一行。",
        "红色车头指向前方。数小动物时跳过车头，从第一只小动物开始数。试试调转火车！",
        "地图的上方是北方。西北在左上，东北在右上，西南在左下，东南在右下。",
        "从小狐狸出发，按从左到右的顺序走。每个箭头走一格，可以点格子、点方向键或用键盘。",
      ],
      s =
        i === 0 || i === 2
          ? `<div class="demo">${(i === 0 ? ["左上", "上", "右上", "左", "fox", "右", "左下", "下", "右下"] : ["西北", "北", "东北", "西", "fox", "东", "西南", "南", "东南"]).map((a) => (a === "fox" ? f("fox") : "<b>" + a + "</b>")).join("")}</div>`
          : f(Y[i], "bigPic");
    K(
      "怎么玩",
      s +
        `<h3>${V[i]}</h3><p>${e[i]}</p><p>每关有 8 题。首次答对且没有用提示，就能点亮一颗星。没点亮的星星可以重练获得。</p><div class="buttons">${y("teach", l("speak") + "听口诀", "pale") + y("exit", "知道啦")}</div>`,
    );
  }
  function Pe() {
    K(
      "我的探险星星",
      `<div class="total">${f("star")}<b>${_()}</b> / 32</div><p>每种方位点亮一颗星，点选关卡继续挑战。</p><div class="album">${V.map((e, t) => `<button data-act="mode" data-v="${t}">${f(Y[t])}<span>${e}</span><b>${o.stars[t].length} / 8</b>${l("arrow", 90)}</button>`).join("")}</div>${y("exit", "继续游戏", "green full")}`,
    );
  }
  function Ce() {
    K(
      "重新挑战这一关？",
      f("fox", "bigPic") +
        `<p>重新出 8 道题，已收集的星星会保留。</p><div class="buttons">${y("exit", "继续本题", "pale") + y("restart", "重新挑战")}</div>`,
    );
  }
  function te() {
    const e = he(),
      t = r.questions.length;
    K(
      e.length ? "闯关完成！" : "全对啦！",
      `${f(e.length ? "fox" : "chest", "bigPic")}<h3>${V[i]} · ${r.review ? "重练" : "本轮"}获得 ${t - e.length} / ${t} 颗星</h3><div class="prizes">${r.questions.map((s) => f("star", s.missed ? "empty" : "")).join("")}</div>
 <p>${e.length ? "有 " + e.length + " 道题用过提示或答错了，重练可以补星。" : _() === 32 ? "集齐了全部 32 颗星，你是方位小达人！" : "太棒了！这些方位都难不倒你。"}</p>
 ${e.length ? y("review", l("repeat") + "重练这 " + e.length + " 题", "goldBtn full") : ""}<div class="buttons">${y("restart", "再玩一次", "pale") + y("onward", i === 3 ? "回到第一关" : "下一关")}</div>`,
    );
  }
  const $e = {
    album: Pe,
    help: Re,
    exit: x,
    next: Ie,
    turn() {
      v();
      n.reverse = !n.reverse;
      m();
      G();
      I();
      w("tap");
    },
    mode(e) {
      if ((k.hidden || x(), i === e && !r.over)) {
        B();
        return;
      }
      C(e);
    },
    sound() {
      v();
      E.pause();
      o.sound = !o.sound;
      S();
      m();
      o.sound ? (w("tap"), O("已打开声音")) : O("已关闭声音");
    },
    listen() {
      o.sound || ((o.sound = true), S(), m());
      B();
    },
    teach() {
      o.sound || ((o.sound = true), S(), m());
      T(["hint" + i]);
    },
    hint: Ne,
    pick: qe,
    walk: oe,
    step(e, t) {
      const s = n.path[n.step];
      oe(s + fe[e], t);
    },
    again() {
      if (i !== 3) {
        Ce();
        return;
      }
      v();
      n.step = 0;
      m();
      R();
      w("tap");
    },
    review() {
      const e = he();
      e.length && (x(), C(i, J(i, e)));
    },
    restart() {
      x();
      C(i, J(i));
    },
    onward() {
      var t;
      x();
      const e = (i + 1) % 4;
      C(e, (t = o.rounds[e]) != null && t.over ? J(e) : null);
    },
  };
  M("[data-img]").forEach((e) => (e.src = re(e.dataset.img)));
  select("nav").innerHTML = V.map((e, t) => y("mode", f(Y[t]) + "<span>" + e + "</span>", "tab", t)).join("");
  document.addEventListener("click", (e) => {
    if (e.target === k) {
      x();
      return;
    }
    const t = e.target.closest("[data-act]");
    if (!t || t.disabled || (!k.hidden && !N.contains(t))) return;
    const s = t.dataset.act;
    ["help", "album", "mode", "again", "next", "exit"].includes(s) && w("tap");
    $e[s](+t.dataset.v, t);
  });
  document.addEventListener("keydown", (e) => {
    if (!k.hidden) {
      if ((e.key === "Escape" && x(), e.key === "Tab")) {
        const t = M("article button"),
          s = t[0],
          a = t[t.length - 1];
        e.shiftKey && (document.activeElement === s || document.activeElement === N)
          ? (e.preventDefault(), a.focus())
          : !e.shiftKey && document.activeElement === a && (e.preventDefault(), s.focus());
      }
      return;
    }
    if (i === 3 && !n.done) {
      const t = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.key);
      t !== -1 &&
        (e.preventDefault(),
        e.repeat ||
          $e.step(
            t,
            M(".pad button").find((s) => +s.dataset.v === t),
          ));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (v(), E.pause());
  });
  me(i);
  S();
  R();
  r.over && te();
})();
