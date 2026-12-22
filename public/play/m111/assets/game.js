(() => {
  const getById = (e) => document.getElementById(e),
    L = getById("course"),
    M = getById("dialog"),
    V = (e) => "./" + e,
    ue = (e) => V("assets/o" + e + ".webp"),
    fe = (e) => V("audio/" + e + ".mp3"),
    p = [
      ["苹果", "个"],
      ["糖果", "颗"],
      ["蘑菇", "朵"],
      ["香蕉", "根"],
      ["书包", "个"],
      ["雨伞", "把"],
      ["灯笼", "盏"],
      ["图书", "本"],
      ["葡萄", "串"],
      ["上衣", "件"],
      ["橡皮", "块"],
      ["笛子", "支"],
      ["台灯", "盏"],
      ["相机", "台"],
      ["蜡烛", "根"],
      ["帽子", "顶"],
    ],
    Te = {
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 010 8m3-11a10 10 0 010 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0l6-6",
      range: "M4 6h5m4 0h7M4 12h11m4 0h1M4 18h2m4 0h10M9 4v4m8 2v4M8 16v4",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14m0 3v.1",
      x: "M5 5l14 14M5 19 19 5",
      down: "M5 9l7 7 7-7",
      next: "M4 12h16m-6-7 7 7-7 7",
      check: "M4 12l5 5L20 6",
      redo: "M3 4v6h6M3.4 10A9 9 0 1 1 5 18",
      lamp: "M9 18h6q0-2 2-4a7 7 0 1 0-10 0q2 2 2 4M10 21h4M9 9l3 3 3-3m-3 3v5",
      minus: "M4 12h16",
      pause: "M8 6v12m8-12v12",
      finger: "M9 13V5a2 2 0 0 1 4 0v6q2-3 4 0 3-1 3 3v3l-2 4h-8l-6-7q-1-3 2-3zM5 7H3m3-3L4 2",
    },
    f = (e) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${Te[e]}"/></svg>`,
    pe =
      '<svg viewBox="0 0 40 40" class="star" aria-hidden="true"><path d="M17.3 4q2.7-5 5.4 0L27 12l9 1.5q5 .9 1.1 5L31 25l1 9q.7 5.5-4.1 3L20 33l-8 4q-5 2.5-4-3l1-9-6-6.5q-4-4 1-5l9-1.5Z" fill="#ffcc2c" stroke="#ef9416" stroke-width="2"/><path d="m8 17 7-1.5 4-8" fill="none" stroke="#fff7a3" stroke-width="3" stroke-linecap="round"/></svg>',
    h = (e, t, s = "", i = "") => `<button class="${s}" data-act="${e}" ${i}>${t}</button>`,
    G = (e) => `<img src="${ue(e)}" draggable="false" alt="">`,
    k = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, i) => t(i),
      );
  function H(e) {
    const t = [...e];
    for (let s = t.length - 1; s > 0; s--) {
      let i = Math.floor(Math.random() * (s + 1));
      [t[s], t[i]] = [t[i], t[s]];
    }
    return t;
  }
  const he = ["#168c79", "#437dda", "#c9691a"],
    me = {
      count: "数一数",
      place: "摆一摆",
      match: "连一连",
    };
  let u = 10,
    r = "count",
    $ = true,
    P = {},
    y,
    n,
    O = 0,
    _ = 0,
    le = 0,
    m = null,
    X = false,
    N = 0,
    v = null,
    F = false,
    ge = 0;
  const A = new Audio(),
    q = new Audio();
  let D = 0;
  const be = "count.cove.v1";
  try {
    let e = JSON.parse(localStorage.getItem(be));
    e && [5, 10, 20].includes(e.max) && ((u = e.max), ($ = e.enabled));
  } catch {}
  function Z() {
    try {
      localStorage.setItem(
        be,
        JSON.stringify({
          max: u,
          enabled: $,
        }),
      );
    } catch {}
  }
  function ee() {
    getById("range").innerHTML = f("range") + u + " 以内" + f("down");
    getById("range").setAttribute("aria-label", "练习范围，当前 " + u + " 以内");
    getById("sound").innerHTML = f($ ? "sound" : "mute");
    getById("sound").title = $ ? "关闭声音" : "打开声音";
    getById("sound").setAttribute("aria-label", getById("sound").title);
    getById("sound").setAttribute("aria-pressed", $);
    getById("help").innerHTML = f("help");
    for (let e of document.querySelectorAll("nav button"))
      e.setAttribute("aria-pressed", e.dataset.act === r);
  }
  function He(e) {
    clearTimeout(le);
    getById("toast").textContent = e;
    getById("toast").classList.add("show");
    le = setTimeout(() => getById("toast").classList.remove("show"), 1900);
  }
  function w(e = "tap") {
    $ && ((q.src = fe(e)), (q.volume = 0.48), q.play().catch(() => {}));
  }
  function b() {
    ++O;
    clearTimeout(_);
    X = false;
    D = 0;
    A.onended = A.onerror = null;
    A.pause();
    const e = getById("listen");
    e && (e.classList.remove("on"), (e.innerHTML = f("sound")), e.setAttribute("aria-label", "听题目"));
    getById("clue") && (getById("clue").innerHTML = "<span>" + f("lamp") + "</span>提示");
  }
  function x(e, t = null) {
    let s = ++O,
      i = 0;
    const o = () => {
      if (s !== O) return;
      if (i >= e.length) {
        A.onended = A.onerror = null;
        t && t();
        return;
      }
      let l = e[i++],
        c = false;
      const d = () => {
        !c && s === O && ((c = true), o());
      };
      if (!$) {
        _ = setTimeout(d, 520);
        return;
      }
      A.onended = d;
      A.onerror = d;
      A.src = fe(l);
      A.play().catch((T) => {
        T.name !== "AbortError" && d();
      });
    };
    o();
  }
  function Ae() {
    if (getById("listen").classList.contains("on")) {
      b();
      return;
    }
    b();
    $ || (($ = true), ee(), Z());
    getById("listen").classList.add("on");
    getById("listen").innerHTML = f("pause");
    getById("listen").setAttribute("aria-label", "停止朗读");
    const e = n.won
      ? r === "match"
        ? ["good"]
        : ["n" + n.n, "good"]
      : r === "place"
        ? ["place", "n" + n.n]
        : [r];
    x(e, b);
  }
  function Ce(e) {
    let t = H([e + 1, e - 1, e + 2, e - 2].filter((s) => s >= 0 && s <= u));
    return H([e, ...t.slice(0, 2)]);
  }
  function Y(e = false, t = null) {
    let s = [];
    if (t)
      s = t.map((i) => ({
        n: i.n,
        kind: i.kind,
        counts: i.counts,
        images: i.images,
      }));
    else if (r === "match") {
      let i = H(k(p.length, (o) => o));
      for (let o = 0; o < 5; o++) {
        let l = H(k(u, (d) => d + 1)),
          c = l.slice(0, 3);
        u === 20 && !c.some((d) => d > 10) && (c[0] = 12 + o);
        o === 3 && (c[2] = 0);
        s.push({
          counts: H(c),
          images: i.slice(3 * o, 3 * o + 3),
        });
      }
    } else {
      let i = H(k(u, (l) => l + 1));
      u === 20 && (i = [...H([11, 12, 13, 14, 15]), ...i.filter((l) => l > 15)]);
      let o = H(k(p.length, (l) => l));
      e
        ? u === 20
          ? (i = [i[0], i[5], i[1], i[6], i[2]])
          : (i[3] = 0)
        : (u === 10 && (i = r === "count" ? [5, 3, 8, 0, 10] : [4, 7, 2, 0, 9]),
          u === 5 && (i = r === "count" ? [3, 2, 5, 0, 4] : [2, 4, 1, 0, 5]),
          u === 20 && (i = r === "count" ? [12, 16, 9, 20, 14] : [11, 15, 18, 8, 20]),
          (o = r === "count" ? [0, 1, 4, 3, 2] : [1, 2, 6, 0, 5]));
      s = i.slice(0, 5).map((l, c) => ({
        n: l,
        kind: o[c],
      }));
    }
    for (let i of s) {
      if ((r === "count" && (i.picks = !e && u === 10 && i === s[0] ? [4, 5, 6] : Ce(i.n)), r === "match")) {
        let o = H(i.counts);
        o.every((l, c) => l === i.counts[c]) && o.push(o.shift());
        i.right = o;
      }
      Object.assign(i, {
        touched: [],
        slots: [],
        pairs: [],
        failed: false,
        won: false,
      });
    }
    return {
      lessons: s,
      idx: 0,
      review: !!t,
    };
  }
  const S = () => r + "-" + u;
  function C(e) {
    b();
    clearTimeout(N);
    se();
    v = null;
    F = false;
    getById("toast").classList.remove("show");
    getById("spark").replaceChildren();
    e && (P[S()] = e);
    y = P[S()] ??= Y();
    n = y.lessons[y.idx];
    ee();
    te();
  }
  function g(e, t = "") {
    let s = getById("status");
    s && ((s.className = "status " + t), (s.innerHTML = e));
  }
  function ve(e) {
    e && (e.classList.remove("bounce"), e.offsetWidth, e.classList.add("bounce"));
  }
  function Ee() {
    const e = y.idx + (n.won ? 1 : 0),
      t = p[n.kind],
      s =
        r === "count"
          ? `一共有几${t[1]}<b>${t[0]}</b>？`
          : r === "place"
            ? `请摆出<strong>${n.n}</strong>${t[1]}${t[0]}`
            : "把物品和数字连起来";
    return `<div class="head"><div class="progress">第 <b>${y.idx + 1}</b><span>/ ${y.lessons.length}</span> 题</div><div class="question"><h2>${s}</h2>${h("listen", f("sound"), "listen", 'id="listen" aria-label="听题目"')}</div><div class="stars" aria-label="获得${e}颗星">${pe}<b>${e}</b></div></div>`;
  }
  const re = (e, t) =>
    `<div class="controls">${h("reset", "<span>" + f("redo") + "</span>" + e, "small")}${t}${h("clue", "<span>" + f("lamp") + "</span>提示", "small", 'id="clue"')}</div>`;
  function te() {
    if (((L.className = "mode-" + r), !n)) {
      Fe();
      return;
    }
    let e = "";
    r === "count" &&
      (e = re(
        "重新数",
        `<div class="answers">${n.picks.map((t) => h("pick:" + t, t, "key")).join("")}</div>`,
      ));
    r === "place" &&
      (e = re(
        "清空",
        `<div class="placeBtns">${h("minus", f("minus"), "remove", 'id="remove" aria-label="拿走一个"')}${h("supply", G(n.kind) + "<b>+1</b>", "supply", `id="supply" aria-label="放入一${p[n.kind][1]}${p[n.kind][0]}"`)}${h("check", f("check") + "摆好了", "action")}</div>`,
      ));
    r === "match" &&
      (e = `<div class="pairBtns">${h("reset", f("redo") + "重新连", "ghost")}${h("clue", f("lamp") + "提示", "ghost")}</div>`);
    n.won &&
      (e = `<div class="finish"><strong>${r === "match" ? "全部连对啦！" : r === "place" ? "摆对啦！" : "答对啦！"}</strong>${h("next", (y.idx === y.lessons.length - 1 ? "看看成绩" : "下一题") + f("next"), "action next")}</div>`);
    L.innerHTML =
      Ee() + '<div id="mat" class="mat"></div><div class="status" id="status" role="status"></div>' + e;
    r === "count" && ($e(), z());
    r === "place" && (ne(), Me());
    r === "match" && (j(), Q());
    n.won &&
      g(
        r === "match"
          ? "每一组都找到了对应的数字。"
          : n.n === 0
            ? "一个也没有，对应数字 <b>0</b>。"
            : `${n.n}${p[n.kind][1]}${p[n.kind][0]}，对应数字 <b>${n.n}</b>。`,
        "win",
      );
    K();
  }
  function ke(e) {
    return e <= 3 ? e : e <= 6 ? Math.ceil(e / 2) : e <= 8 ? 4 : 5;
  }
  function $e() {
    const e = n.n;
    if (!e) {
      getById("mat").innerHTML = '<div class="empty" role="img" aria-label="空盘子"></div>';
      return;
    }
    const t = ke(e);
    let s = 0;
    getById("mat").innerHTML = `<div class="pile">${k(
      Math.ceil(e / t),
      (i) =>
        '<div class="strip">' +
        k(Math.min(t, e - i * t), () => {
          let o = s++,
            l = n.touched.indexOf(o) + 1;
          return h(
            "item:" + o,
            G(n.kind) + (l ? "<i>" + l + "</i>" : ""),
            "piece",
            `aria-pressed="${!!l}" aria-label="${p[n.kind][0]}${l ? "，已数到" + l : ""}" id="p${o}"`,
          );
        }).join("") +
        "</div>",
    ).join("")}</div>`;
  }
  function z() {
    let e = n.touched.length;
    n.n
      ? e === 0
        ? g(f("finger") + "点一点" + p[n.kind][0] + "，再选出对应的数字")
        : e < n.n
          ? g("数到 <b>" + e + "</b> 了，找找还没点过的。")
          : g("一共数了 <b>" + e + "</b> " + p[n.kind][1] + "，选出对应的数字吧！")
      : g("看看盘子里，有没有" + p[n.kind][0] + "？");
  }
  function we(e, t) {
    let s = getById("p" + e),
      i = n.touched.indexOf(e) + 1;
    i
      ? n.won || g("这个数过啦！已经数了 <b>" + n.touched.length + "</b> " + p[n.kind][1] + "。")
      : (n.touched.push(e),
        (i = n.touched.length),
        s.insertAdjacentHTML("beforeend", "<i>" + i + "</i>"),
        s.setAttribute("aria-pressed", "true"),
        s.setAttribute("aria-label", p[n.kind][0] + "，已数到" + i),
        n.won || z());
    ve(s);
    x(["n" + i], t);
  }
  function je() {
    if (X) {
      b();
      z();
      n.touched.length < n.n &&
        ((D = n.touched.length), (getById("clue").innerHTML = "<span>" + f("next") + "</span>继续"));
      return;
    }
    let e = D;
    if ((b(), !n.n)) {
      x(["empty"]);
      g("空盘子里没有" + p[n.kind][0] + "，选 <b>0</b>。");
      return;
    }
    X = true;
    e || ((n.touched = []), $e(), K());
    getById("clue").innerHTML = "<span>" + f("pause") + "</span>暂停";
    const t = () => {
      if (X) {
        if (e >= n.n) {
          b();
          z();
          return;
        }
        we(e++, () => {
          _ = setTimeout(t, 90);
        });
      }
    };
    t();
  }
  function K() {
    if (!n) return;
    const e = getById("mat");
    if (r === "count" && n.n) {
      const t = e.firstElementChild,
        s = ke(n.n),
        i = Math.ceil(n.n / s),
        o = getComputedStyle(t),
        l = e.clientWidth - 2 * parseFloat(o.paddingLeft),
        c = e.clientHeight - 2 * parseFloat(o.paddingTop),
        d = Math.min(l * (s === 5 ? 0.027 : 0.055), 40);
      let T = Math.floor(
        Math.min((l - (s - 1) * d) / s, (c - (i - 1) * parseFloat(o.rowGap)) / i, i === 1 ? 158 : 133),
      );
      t.style.setProperty("--sz", T + "px");
      t.style.setProperty("--gx", d + "px");
    }
    r === "match" && R();
  }
  function ne() {
    const e = n.slots.length;
    getById("mat").innerHTML = `<div class="slots" data-r="${u / 5}" style="--rows:${u / 5}">${k(u, (t) => {
      const s = n.slots.includes(t),
        i = n.slots.indexOf(t),
        o = F
          ? s && i >= n.n
            ? " excess"
            : !s &&
                k(u, (l) => l)
                  .filter((l) => !n.slots.includes(l))
                  .indexOf(t) <
                  n.n - e
              ? " light"
              : ""
          : "";
      return h(
        "slot:" + t,
        s ? G(n.kind) : "",
        "slot" + (s ? " filled" : "") + o,
        `id="slot${t}" aria-label="${s ? "拿走" : "放入"}一${p[n.kind][1]}${p[n.kind][0]}" ${n.won ? "disabled" : ""}`,
      );
    }).join("")}</div>`;
    getById("remove") && (getById("remove").disabled = e === 0);
  }
  function Me() {
    let e = n.slots.length;
    g(
      e
        ? "已摆 <b>" + e + "</b> " + p[n.kind][1] + "，点摆好的物品可拿走。"
        : f("finger") + (n.n === 0 ? "想一想，0 需要放东西吗？" : "点下面的物品或空格，摆一摆"),
    );
  }
  function E(e = -1, t = true) {
    if (n.won) return;
    if ((b(), e === -1 && (e = k(u, (i) => i).find((i) => !n.slots.includes(i))), e === undefined)) {
      g("格子已经摆满了，看看数量对不对。");
      return;
    }
    const s = n.slots.indexOf(e);
    if (s !== -1) {
      if (!t) {
        g("这个格子有物品了，换个空格吧！");
        return;
      }
      n.slots.splice(s, 1);
    } else n.slots.push(e);
    ne();
    Me();
    ve(getById("slot" + e));
    x(["n" + n.slots.length]);
  }
  function qe(e, t) {
    if (t === 0) return '<div class="miniGroup"><div class="empty" aria-label="空盘子"></div></div>';
    let s = t <= 5 ? t : t <= 8 ? 4 : 5,
      i = Math.ceil(t / s);
    return `<div class="miniGroup" style="--dim:${i === 1 ? 48 : i === 2 ? 35 : 25}px">${k(i, (o) => "<span>" + k(Math.min(s, t - o * s), () => G(e)).join("") + "</span>").join("")}</div>`;
  }
  function I(e, t) {
    return e === "group" ? t : n.counts.indexOf(n.right[t]);
  }
  function j() {
    let e = "";
    for (let t = 0; t < 3; t++)
      for (let s of ["group", "digit"]) {
        const i = I(s, t),
          o = n.pairs.includes(i),
          l = s + ":" + t,
          c = s === "group" ? p[n.images[t]][0] + "组" : n.right[t];
        let d = s + (o ? " paired" : "") + (v === l ? " selected" : ""),
          T = s === "group" ? qe(n.images[t], n.counts[t]) : n.right[t];
        e += h(
          l,
          T + '<i class="pin"></i>',
          d,
          `style="--pair:${he[i]}" aria-label="${c}${o ? "，已配对" : ""}" id="${s}${t}" ${o ? "disabled" : ""}`,
        );
      }
    getById("mat").innerHTML =
      '<div class="pairs">' + e + '<svg id="threads" aria-hidden="true"></svg></div>';
    R();
  }
  function Q() {
    g(n.pairs.length ? "已连好 <b>" + n.pairs.length + "</b> 组，继续加油！" : "点两边的卡片，或拖动连线");
  }
  function R(e = null) {
    let t = getById("threads");
    if (!t) return;
    const s = t.getBoundingClientRect(),
      i = (c) => {
        let d = getById(c).querySelector(".pin").getBoundingClientRect();
        return [d.left + d.width / 2 - s.left, d.top + d.height / 2 - s.top];
      },
      o = (c, d, T) => {
        let oe = (c[0] + d[0]) / 2;
        const ae = "M" + c + " C" + oe + " " + c[1] + " " + oe + " " + d[1] + " " + d;
        return `<path d="${ae}" stroke="#fff" stroke-width="8" fill="none"/><path d="${ae}" stroke="${T}" stroke-linecap="round" stroke-width="4.5" fill="none"/>`;
      };
    let l = n.pairs.map((c) => o(i("group" + c), i("digit" + n.right.indexOf(n.counts[c])), he[c])).join("");
    e && m && (l += o(i(m.act.replace(":", "")), [e.clientX - s.left, e.clientY - s.top], "#3985ec"));
    t.innerHTML = l;
  }
  function U(e) {
    if (n.won) return;
    const [t, s] = e.split(":");
    if (n.pairs.includes(I(t, +s))) return;
    if ((b(), !v || v.startsWith(t + ":"))) {
      v = v === e ? null : e;
      j();
      v
        ? (g(t === "group" ? "再点右边对应的数字。" : "再点左边对应的物品组。"),
          t === "digit" ? x(["n" + n.right[s]]) : w())
        : Q();
      return;
    }
    const [i, o] = v.split(":"),
      l = I(t, +s),
      c = I(i, +o);
    if (l === c) {
      if ((n.pairs.push(l), (v = null), n.pairs.length === 3)) {
        Le();
        return;
      }
      j();
      Q();
      w("align");
      x(["pair"]);
    } else (t === "group" && (v = e), j(), J("还没配对，再数一数这组物品。"));
  }
  function Ie() {
    if (r === "count") {
      je();
      return;
    }
    if ((b(), r === "place")) {
      F = true;
      ne();
      let s = n.n - n.slots.length;
      g(
        s === 0
          ? "数量正好，点「摆好了」检查吧。"
          : s > 0
            ? "还要摆 <b>" + s + "</b> " + p[n.kind][1] + "，看看绿色格子。"
            : "多了 <b>" + -s + "</b> " + p[n.kind][1] + "，点粉色格子拿走。",
      );
      x(["n" + n.n]);
      return;
    }
    const e = v
      ? I(...v.split(":").map((s, i) => (i ? +s : s)))
      : [0, 1, 2].find((s) => !n.pairs.includes(s));
    v = "group:" + e;
    j();
    const t = n.counts[e];
    getById("group" + e).insertAdjacentHTML("beforeend", '<span class="total">' + t + "</span>");
    g(
      t === 0
        ? "空盘子对应 <b>0</b>。"
        : "这一组有 <b>" + t + "</b> " + p[n.images[e]][1] + p[n.images[e]][0] + "。",
    );
    x([t ? "n" + t : "empty"]);
  }
  function J(e, t = null) {
    n.failed = true;
    w("retry");
    x(["again"]);
    g(e, "miss");
    t &&
      (t.classList.add("wrong"), clearTimeout(N), (N = setTimeout(() => t.classList.remove("wrong"), 800)));
  }
  function ce(e, t) {
    if (!n.won) {
      if ((b(), e === n.n)) {
        Le();
        return;
      }
      r === "count"
        ? J(e > n.n ? "这个数字大了，再数一次吧！" : "这个数字小了，再数一次吧！", t)
        : J(e > n.n ? "摆多啦，点格子拿走一些。" : "还不够，再摆一些吧！");
    }
  }
  function ye() {
    let e = getById("teacher");
    e.classList.remove("cheer");
    e.offsetWidth;
    e.classList.add("cheer");
    getById("spark").innerHTML = k(
      26,
      (t) =>
        `<i style="left:${(t * 41) % 100}%;--c:${["#ff9942", "#ffcc37", "#54c2ea", "#9e74ee", "#24c698"][t % 5]};--dx:${((t * 29) % 130) - 65}px;--dy:${200 + ((t * 17) % 320)}px;--delay:${((t * 59) % 250) / 1e3}s"></i>`,
    ).join("");
  }
  function Le() {
    b();
    n.won = true;
    F = false;
    r === "count" &&
      n.touched.length !== n.n &&
      n.touched.push(...k(n.n, (e) => e).filter((e) => !n.touched.includes(e)));
    te();
    ye();
    w("right");
    x(r === "match" ? ["good"] : n.n === 0 ? ["empty"] : ["n" + n.n, "good"]);
  }
  function Fe() {
    const e = y.lessons,
      t = e.length,
      s = e.filter((i) => !i.failed).length;
    L.innerHTML = `<section class="summary"><img src="${V("assets/mini.webp")}" alt=""><h2>${me[r]} · ${y.review ? "复习" : "挑战"}完成！</h2><div class="medals">${pe.repeat(t)}</div>
 <p>完成 ${t} 题，其中 ${s} 题一次答对。</p>
 <div class="row">${s < t ? h("review", "再练错题", "ghost") : h("other", "换个玩法", "ghost")}${h("again", f("redo") + "再来一轮", "action")}</div></section>`;
    w("end");
    x([t === 5 ? "done" : "good"]);
    ye();
  }
  function se() {
    getById("ghost") && getById("ghost").remove();
    document.querySelectorAll(".over").forEach((e) => e.classList.remove("over"));
    m = null;
  }
  L.addEventListener("pointerdown", (e) => {
    let t = e.target.closest("button[data-act]");
    if (!t || t.disabled || m || !n || n.won || e.button !== 0) return;
    let s = t.dataset.act;
    /^(supply|group:|digit:|slot:|item:)/.test(s) &&
      ((m = {
        id: e.pointerId,
        act: s,
        x: e.clientX,
        y: e.clientY,
        moved: false,
      }),
      L.setPointerCapture(e.pointerId));
  });
  L.addEventListener("pointermove", (e) => {
    var i;
    if (
      !m ||
      m.id !== e.pointerId ||
      (!m.moved && Math.hypot(e.clientX - m.x, e.clientY - m.y) < 7) ||
      ((m.moved = true), /^(slot:|item:)/.test(m.act))
    )
      return;
    if (r === "match") {
      R(e);
      return;
    }
    getById("ghost") ||
      document.body.insertAdjacentHTML("beforeend", `<img id="ghost" src="${ue(n.kind)}" alt="">`);
    let t = getById("ghost");
    t.style.left = e.clientX + "px";
    t.style.top = e.clientY + "px";
    document.querySelectorAll(".over").forEach((o) => o.classList.remove("over"));
    const s = (i = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : i.closest(".slot");
    s && !s.classList.contains("filled") && s.classList.add("over");
  });
  L.addEventListener("pointerup", (e) => {
    var i, o;
    if (!m || m.id !== e.pointerId) return;
    let t = m,
      s = (i = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : i.closest("[data-act]");
    if (
      (L.hasPointerCapture(e.pointerId) && L.releasePointerCapture(e.pointerId),
      se(),
      (ge = Date.now() + 320),
      /^(slot:|item:)/.test(t.act))
    ) {
      ((s == null ? undefined : s.dataset.act) === t.act || !t.moved) && ie(t.act, s);
      return;
    }
    if (t.act === "supply") {
      if (!t.moved) {
        E();
        return;
      }
      s != null && s.dataset.act.startsWith("slot:")
        ? E(+s.dataset.act.split(":")[1], false)
        : (o = document.elementFromPoint(e.clientX, e.clientY)) != null && o.closest(".mat") && E();
      return;
    }
    t.moved
      ? s && !s.disabled && s.dataset.act.startsWith(t.act.startsWith("group:") ? "digit:" : "group:")
        ? ((v = t.act), U(s.dataset.act))
        : ((v = t.act), j(), g("点另一边对应的卡片。"))
      : U(t.act);
  });
  for (const e of ["pointercancel", "lostpointercapture"])
    L.addEventListener(e, (t) => {
      m && m.id === t.pointerId && (se(), r === "match" && R());
    });
  function W() {
    M.close && M.open ? M.close() : M.removeAttribute("open");
    document.body.classList.remove("lock", "fallback");
  }
  function de(e, t) {
    b();
    M.innerHTML =
      `<div class="dialogHead"><h2 id="caption">${e}</h2>${h("close", f("x"), "close", 'aria-label="关闭"')}</div>` +
      t;
    document.body.classList.add("lock");
    M.showModal ? M.showModal() : (document.body.classList.add("fallback"), M.setAttribute("open", ""));
  }
  function ie(e, t) {
    var l, c;
    let [s, i] = e.split(":"),
      o = Number(i);
    if (me[s]) {
      if (s === r) return;
      r = s;
      C();
      w();
      return;
    }
    switch (s) {
      case "sound":
        b();
        $ = !$;
        Z();
        ee();
        $ ? w() : q.pause();
        He($ ? "声音已开启" : "声音已关闭");
        break;
      case "help":
        de(
          "和小兔老师一起学",
          `<div class="how"><p><strong>数一数</strong>点一下物品，跟着读出数字。每个物品只数一次，最后数到几，就选几。空盘子表示 0。</p>
  <p><strong>摆一摆</strong>点「+1」或把物品拖到空格里。点已经摆好的物品可以拿走。摆好后点「摆好了」。</p>
  <p><strong>连一连</strong>先点一组物品，再点对应的数字。也可以用手指把它们连起来。</p>
  <p>点题目旁的小喇叭听讲解。每轮 5 题，每答对一题获得一颗星。选错了可以重试，结束后还能单独练错题。</p></div>${h("close", "我知道了", "action")}`,
        );
        break;
      case "levels":
        de(
          "选择练习范围",
          `<div class="levels">${[5, 10, 20].map((d, T) => h("level:" + d, "<strong>" + d + " 以内</strong><span>" + ["初识数量", "熟练点数", "挑战大数"][T] + "</span>" + (d === u ? f("check") : ""), "", `aria-pressed="${d === u}"`)).join("")}</div><p>每种玩法都有独立的进度。切换回来还能接着做，刷新后从头开始。</p>`,
        );
        break;
      case "level":
        W();
        u = o;
        Z();
        C();
        w();
        break;
      case "close":
        W();
        break;
      case "listen":
        Ae();
        break;
      case "item":
        b();
        we(o);
        break;
      case "pick":
        ce(o, t);
        break;
      case "reset":
        b();
        v = null;
        F = false;
        n.touched = [];
        n.slots = [];
        n.pairs = [];
        te();
        w();
        break;
      case "clue":
        Ie();
        break;
      case "slot":
        E(o);
        break;
      case "supply":
        E();
        break;
      case "minus":
        n.slots.length && E(n.slots[n.slots.length - 1]);
        break;
      case "check":
        ce(n.slots.length);
        break;
      case "group":
      case "digit":
        U(e);
        break;
      case "next":
        if (!(n != null && n.won)) return;
        y.idx++;
        C();
        break;
      case "again":
        C(Y(true));
        w();
        break;
      case "other":
        r = {
          count: "place",
          place: "match",
          match: "count",
        }[r];
        ((l = P[S()]) == null ? undefined : l.idx) >= ((c = P[S()]) == null ? undefined : c.lessons.length)
          ? C(Y(true))
          : C();
        w();
        break;
      case "review":
        C(
          Y(
            true,
            y.lessons.filter((d) => d.failed),
          ),
        );
        w();
        break;
    }
  }
  let B = null,
    xe = 0;
  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch" || !e.isPrimary) return;
    const t = e.target.closest("button[data-act]");
    B =
      t && !t.disabled && !m
        ? {
            id: e.pointerId,
            b: t,
            x: e.clientX,
            y: e.clientY,
          }
        : null;
  });
  document.addEventListener("pointercancel", () => (B = null));
  document.addEventListener("pointerup", (e) => {
    var i;
    if (e.pointerType !== "touch" || !e.isPrimary) return;
    xe = Date.now();
    const t = B;
    if (((B = null), !t || t.id !== e.pointerId || !t.b.isConnected || t.b.disabled)) return;
    (((i = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : i.closest("button")) ===
      t.b ||
      Math.hypot(t.x - e.clientX, t.y - e.clientY) < 8) &&
      ie(t.b.dataset.act, t.b);
  });
  document.addEventListener("click", (e) => {
    var s;
    const t = e.target.closest("button[data-act]");
    !t ||
      t.disabled ||
      (e.detail > 0 &&
        Date.now() - xe < 480 &&
        (e.pointerType !== "mouse" || ((s = e.sourceCapabilities) != null && s.firesTouchEvents))) ||
      (e.detail > 0 && Date.now() < ge && /^(supply|group:|digit:|slot:|item:)/.test(t.dataset.act)) ||
      ie(t.dataset.act, t);
  });
  M.addEventListener("cancel", (e) => {
    e.preventDefault();
    W();
  });
  M.addEventListener("pointerdown", (e) => {
    if (e.target !== M) return;
    const t = M.getBoundingClientRect();
    (e.clientY < t.top || e.clientY > t.bottom || e.clientX < t.left || e.clientX > t.right) && W();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (b(), q.pause());
  });
  window.addEventListener("resize", K);
  window.ResizeObserver && new ResizeObserver(K).observe(L);
  C();
})();
