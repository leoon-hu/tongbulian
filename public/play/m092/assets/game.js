(() => {
  const getById = (e) => document.getElementById(e),
    F = (e) => [...document.querySelectorAll(e)],
    [M, z, x, R, U, ae] = [
      ["汉堡", "薯条", "橙汁", "披萨", "甜甜圈", "冰淇淋"],
      "个份杯块个杯",
      [6, 3, 4, 5, 2, 3],
      ["小熊", "小兔", "小猫", "熊猫", "小鸭", "狐狸"],
      ["看单配餐", "算总价", "找零钱"],
      [
        [
          0,
          [
            [0, 2],
            [2, 1],
          ],
          0,
          "pack1",
        ],
        [
          1,
          [
            [1, 1],
            [4, 2],
          ],
          0,
          "pack2",
        ],
        [
          2,
          [
            [2, 2],
            [5, 1],
          ],
          0,
          "pack3",
        ],
        [
          3,
          [
            [3, 3],
            [1, 1],
          ],
          0,
          "pack4",
        ],
        [
          4,
          [
            [0, 1],
            [1, 2],
            [4, 1],
          ],
          0,
          "pack5",
        ],
        [
          5,
          [
            [2, 3],
            [3, 2],
          ],
          0,
          "pack6",
        ],
        [
          1,
          [
            [4, 2],
            [5, 2],
            [2, 1],
          ],
          0,
          "pack7",
        ],
        [
          2,
          [
            [1, 3],
            [0, 1],
            [2, 1],
          ],
          0,
          "pack8",
        ],
        [
          3,
          [
            [0, 2],
            [3, 2],
            [5, 2],
          ],
          0,
          "pack9",
        ],
        [
          4,
          [
            [4, 4],
            [2, 2],
            [3, 1],
          ],
          0,
          "pack10",
        ],
        [
          5,
          [
            [1, 2],
            [0, 3],
            [5, 1],
          ],
          0,
          "pack11",
        ],
        [
          0,
          [
            [4, 3],
            [1, 2],
            [2, 3],
          ],
          0,
          "pack12",
        ],
        [
          2,
          [
            [1, 1],
            [4, 1],
          ],
          0,
          "sum1",
        ],
        [
          3,
          [
            [0, 1],
            [4, 1],
          ],
          0,
          "sum2",
        ],
        [4, [[3, 2]], 0, "sum3"],
        [
          5,
          [
            [2, 1],
            [1, 1],
          ],
          0,
          "sum4",
        ],
        [
          0,
          [
            [4, 2],
            [0, 1],
            [1, 1],
          ],
          0,
          "sum5",
        ],
        [
          1,
          [
            [3, 1],
            [2, 1],
            [5, 1],
          ],
          0,
          "sum6",
        ],
        [
          3,
          [
            [0, 2],
            [4, 1],
          ],
          0,
          "sum7",
        ],
        [
          4,
          [
            [3, 3],
            [5, 1],
          ],
          0,
          "sum8",
        ],
        [
          5,
          [
            [2, 2],
            [1, 2],
            [4, 1],
          ],
          0,
          "sum9",
        ],
        [
          0,
          [
            [0, 1],
            [3, 2],
            [1, 1],
          ],
          0,
          "sum10",
        ],
        [
          1,
          [
            [4, 2],
            [2, 3],
            [5, 2],
          ],
          0,
          "sum11",
        ],
        [
          2,
          [
            [0, 3],
            [1, 2],
            [2, 1],
          ],
          0,
          "sum12",
        ],
        [4, [[1, 1]], 5, "back1"],
        [5, [[4, 1]], 5, "back2"],
        [0, [[0, 1]], 10, "back3"],
        [
          1,
          [
            [2, 1],
            [5, 1],
          ],
          10,
          "back4",
        ],
        [
          2,
          [
            [3, 1],
            [1, 2],
          ],
          20,
          "back5",
        ],
        [
          3,
          [
            [2, 1],
            [1, 1],
            [4, 1],
          ],
          20,
          "back6",
        ],
        [
          5,
          [
            [0, 2],
            [5, 1],
          ],
          20,
          "back7",
        ],
        [
          0,
          [
            [0, 1],
            [1, 1],
            [2, 2],
          ],
          20,
          "back8",
        ],
        [
          1,
          [
            [0, 2],
            [4, 1],
          ],
          20,
          "back9",
        ],
        [
          2,
          [
            [0, 3],
            [2, 2],
          ],
          50,
          "back10",
        ],
        [
          3,
          [
            [3, 2],
            [2, 2],
            [5, 2],
          ],
          50,
          "back11",
        ],
        [
          4,
          [
            [0, 2],
            [1, 3],
            [3, 2],
          ],
          50,
          "back12",
        ],
      ],
    ],
    ue = (e) => e,
    L = [1, 5, 10, 20],
    pe = ["配餐小能手", "口算小达人", "找零小高手"],
    Le = {
      grid: "M5 3h3q2 0 2 2v3q0 2-2 2H5Q3 10 3 8V5q0-2 2-2ZM16 3h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2V5q0-2 2-2ZM5 14h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM16 14h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2v-3q0-2 2-2Z",
      sound: "M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6m3-9q6 6 0 12",
      mute: "M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",
      restart: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
      undo: "M8 4 3 9l5 5M3 9h11a6 6 0 0 1 0 12h-3",
      yes: "M4 12l5 5L20 6",
      next: "M5 12h14m-7-7 7 7-7 7",
      close: "M5 5l14 14M19 5 5 19",
      plus: "M5 12h14M12 5v14",
      dish: "M2 18h20v1H2zM4 15a8 8 0 0 1 16 0ZM12 7V4m-2 0h4",
      calc: "M6 2.5h12q2 0 2 2v15q0 2-2 2H6q-2 0-2-2v-15q0-2 2-2ZM8 7h8M8 12h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1",
      coins:
        "M16 7c0 5-13 5-13 0s13-5 13 0ZM3 7v8q0 3 6 3M3 11q1 2 5 2M16 7v2m6 7a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0M16.5 14v4",
    },
    p = (e) =>
      `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${Le[e]}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${["plus", "yes"].includes(e) ? 3.3 : 2.25}" fill="none"/></svg>`,
    h = (e, t = "", n = "") =>
      `<img draggable="false" class="${t}" src="${ue("./art/" + e + ".webp")}" alt="${n}">`,
    S = (e) => h("f" + e, "food", M[e]),
    je = (e) => h("a" + e, "animal", R[e]),
    fe = (e) => `<span class="coin c${e}"><b>${e}</b>元</span>`,
    Te = ["dish", "calc", "coins"],
    X = (e) => e.reduce((t, n) => t + n, 0),
    m = (e, t) => e.filter((n) => n === t).length,
    He = (e) => e.map(([t, n]) => n + z[t] + M[t]).join("、"),
    me = "numDiner_v1";
  let v = {};
  try {
    v = JSON.parse(localStorage.getItem(me)) || {};
  } catch {}
  const b = (e, t) => Number.isInteger(e) && e >= 0 && e < t;
  let o = b(v.mode, 3) ? v.mode : 0,
    u = v.muted === true,
    W = U.map((e, t) => {
      var n;
      return b((n = v.cursors) == null ? undefined : n[t], 12) ? v.cursors[t] : 0;
    }),
    g = ae.map((e, t) => {
      var n;
      return b((n = v.scores) == null ? undefined : n[t], 4) ? v.scores[t] : 0;
    }),
    C = ae.map((e, t) => {
      var i;
      let n = (i = v.data) == null ? undefined : i[t],
        a = Math.floor(t / 12);
      return !n ||
        !Array.isArray(n.a) ||
        n.a.length > [8, 2, 50][a] ||
        !n.a.every((r) => (a === 2 ? L.includes(r) : b(r, a ? 10 : 6))) ||
        !b(n.h, 3)
        ? null
        : {
            a: n.a,
            h: n.h,
          };
    }),
    d,
    se,
    V,
    f,
    j,
    _,
    c,
    y,
    B,
    N,
    le,
    A,
    Q,
    D;
  function k() {
    try {
      localStorage.setItem(
        me,
        JSON.stringify({
          mode: o,
          muted: u,
          cursors: W,
          scores: g,
          data: C,
        }),
      );
    } catch {}
  }
  const ee = () => X(g),
    O = () => g.filter(Boolean).length,
    oe = (e) => g.slice(e * 12, e * 12 + 12);
  function I(e) {
    clearTimeout(le);
    getById("notice").hidden = false;
    getById("notice").textContent = e;
    le = setTimeout(() => {
      getById("notice").hidden = true;
    }, 2e3);
  }
  const G = new Audio(),
    T = new Audio();
  G.preload = T.preload = "none";
  function q() {
    T.pause();
    D = null;
    F(".talking").forEach((e) => e.classList.remove("talking"));
  }
  T.onended = q;
  function he(e, t, n) {
    var a;
    u ||
      (e === T && (q(), (D = t), n == null || n.classList.add("talking")),
      (e.src = ue("./audio/" + t + ".mp3")),
      (e.volume = e === G ? 0.42 : 1),
      (a = e.play()) == null ||
        a.catch((i) => {
          i.name !== "AbortError" && e === T && !u && (q(), I("语音未能播放，请检查音频文件。"));
        }));
  }
  const l = (e) => he(G, e),
    w = (e, t) => he(T, e, t);
  function ce(e, t) {
    u && ((u = false), k(), ie());
    e === D && !T.paused ? q() : w(e, t);
  }
  function ie() {
    getById("sound").innerHTML = p(u ? "mute" : "sound");
    getById("sound").setAttribute("aria-pressed", String(!u));
    getById("sound").setAttribute("aria-label", u ? "打开声音" : "关闭声音");
  }
  function be() {
    getById("score").innerHTML = h("star") + "<b>" + ee() + "</b>";
    getById("score").setAttribute("aria-label", "已获 " + ee() + " 颗星，查看奖励");
  }
  function we() {
    getById("book").innerHTML = p("grid") + "<span>选关</span>";
    getById("hint").innerHTML = h("light") + "提示";
    getById("undo").innerHTML = p("undo") + "撤回";
    getById("listen").innerHTML = p("sound");
    be();
    ie();
  }
  function xe() {
    getById("modes").innerHTML = U.map(
      (e, t) => `<button data-go="mode" data-i="${t}" aria-pressed="${o === t}">${p(Te[t])}${e}</button>`,
    ).join("");
  }
  function Ne() {
    getById("owner").textContent = R[V] + "的订单";
    getById("customer").innerHTML = je(V);
    getById("customer").setAttribute("aria-label", "听" + R[V] + "点餐");
    getById("number").innerHTML = "第 <b>" + (se + 1) + "</b> / 12 单";
    const e = f
      .map(
        ([t, n]) =>
          `<span class="requested">${S(t)}<strong><small>×</small>${n}</strong>${o === 1 ? " <em>单价 " + x[t] + " 元</em>" : ""}</span>`,
      )
      .join("");
    getById("order").innerHTML =
      o === 2
        ? `<div class="bill"><span>餐费 <b>${y}</b> 元</span><span>付了 <b>${j}</b> 元</span></div>`
        : e;
    getById("order").className = "len" + f.length;
    getById("order").setAttribute("aria-label", o === 2 ? "餐费" + y + "元，付了" + j + "元" : He(f));
  }
  function Oe() {
    const e = getById("options");
    o ||
      (e.innerHTML = M.map(
        (t, n) =>
          `<button class="recipe" data-go="add" data-i="${n}" aria-label="添加${t}">${S(n)}<span>${t}</span><i>${p("plus")}</i></button>`,
      ).join(""));
    o === 1 &&
      (e.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
        .map((t) => `<button class="digit" data-go="add" data-i="${t}">${t}</button>`)
        .join(""));
    o === 2 &&
      (e.innerHTML = L.map(
        (t) =>
          `<button class="money" data-go="add" data-i="${t}" aria-label="添加${t}元">${fe(t)}<span></span></button>`,
      ).join(""));
    getById("serve").innerHTML = [h("bell") + "上菜啦", h("till") + "确认收款", p("yes") + "确认找零"][o];
  }
  function Y() {
    const e = c.a,
      t = getById("plate");
    let n = "";
    if (o === 0) {
      const a = Math.max(N.length, e.length),
        i = Array.from(
          {
            length: a,
          },
          (r, H) =>
            H >= e.length
              ? '<i class="hole"></i>'
              : `<button data-go="take" data-i="${H}" aria-label="拿走${M[e[H]]}">${S(e[H])}</button>`,
        ).join("");
      t.innerHTML = `<div id="tray" class="tray n${a}">${i}</div>`;
      n = e.length ? "点餐盘里的食物可以拿回" : "点击下方食物，放进餐盘";
      F(".recipe i").forEach((r, H) => {
        const re = m(e, H);
        r.classList.toggle("chosen", re > 0);
        r.innerHTML = re || p("plus");
      });
    } else if (o === 1)
      ((t.innerHTML = `<div class="screen"><span>应收</span><b>${e.join("") || "?"}</b> 元</div>`),
        (n = "看单价和数量，输入总价"));
    else {
      const a = L.filter((i) => e.includes(i))
        .map(
          (i) =>
            `<button class="paid" data-go="take" data-i="${e.lastIndexOf(i)}" aria-label="拿回一枚${i}元餐厅币">${fe(i)}<b>×${m(e, i)}</b></button>`,
        )
        .join("");
      t.innerHTML = `<div class="screen"><span>已找</span><b>${X(e)}</b> 元</div><div id="chips">${a || "请选下方的餐厅币"}</div>`;
      n = e.length ? "点上方餐厅币可以拿回" : "付的钱减去餐费，该找多少元？";
      F(".money span:last-child:not(.coin)").forEach((i, r) => {
        i.textContent = m(e, L[r]) ? "已选 " + m(e, L[r]) + " 枚" : "点击添加";
      });
    }
    getById("prompt").textContent = n;
    getById("undo").disabled = !e.length;
  }
  function Z(e, t, n = false, a = false) {
    !b(e, 3) ||
      !b(t, 12) ||
      (P(false),
      (o = e),
      (se = t),
      (d = e * 12 + t),
      (W[e] = t),
      ([V, f, j, _] = ae[d]),
      (y = X(f.map(([i, r]) => x[i] * r))),
      (B = o === 2 ? j - y : y),
      (N = f.flatMap(([i, r]) => Array(r).fill(i))),
      (Q = 0),
      (!C[d] || a) &&
        (C[d] = {
          a: [],
          h: 0,
        }),
      (c = C[d]),
      (getById("app").className = "m" + o),
      xe(),
      Ne(),
      Oe(),
      Y(),
      k(),
      window.scrollTo(0, 0),
      n && w(_, getById("listen")));
  }
  function ge(e) {
    e && (e.classList.remove("pop"), e.offsetWidth, e.classList.add("pop"));
  }
  function ve(e) {
    const t = c.a;
    if (o === 0) {
      if (!b(e, 6)) return;
      if (t.length === 8) {
        I("餐盘满了，点食物可以拿回。");
        return;
      }
      t.push(e);
      (!D || /^n\d/.test(D)) && w("n" + m(t, e));
      l("pop");
    } else if (o === 1) {
      if (!b(e, 10)) return;
      (t.length === 2 || t[0] === 0) && t.splice(0);
      t.push(e);
      l("tap");
    } else {
      if (!L.includes(e)) return;
      if (X(t) + e > j) {
        I("不能找出比顾客付的还多的钱哦！");
        l("soft");
        return;
      }
      t.push(e);
      l("coin");
    }
    Y();
    k();
    ge(document.querySelector(o === 0 ? "#tray button:last-of-type" : ".screen b"));
  }
  function te(e) {
    b(e, c.a.length) && (c.a.splice(e, 1), l("undo"), Y(), k());
  }
  function $e() {
    const e = c.a;
    for (let t of new Set(e)) if (m(e, t) > m(N, t)) return [t, 1];
    for (let [t, n] of f) if (m(e, t) < n) return [t, -1];
    return null;
  }
  function ye() {
    q();
    let e = c.a;
    if (!e.length) {
      I(["先把食物放进餐盘吧！", "请先输入总价。", "请先选好要找的餐厅币。"][o]);
      l("soft");
      ge(getById("plate"));
      return;
    }
    let t = o === 0 ? $e() : null,
      n = o === 1 ? Number(e.join("")) : X(e);
    if (t || (o !== 0 && n !== B)) {
      l("soft");
      w(t ? (t[1] === 1 ? "extra" : "more") : "oops");
      Ue(t, n);
      return;
    }
    Q = 3 - c.h;
    const a = !g[d];
    g[d] = Math.max(g[d], Q);
    C[d] = null;
    be();
    k();
    const i = O() === 36 && a,
      r = a && oe(o).every(Boolean);
    l(i || r ? "prize" : o === 0 ? "chime" : "win");
    w(i ? "finish" : "good" + o);
    Xe(i, r);
    Ae();
  }
  function Se() {
    let e = g.findIndex((t, n) => n > d && !t);
    e < 0 && (e = g.indexOf(0));
    e < 0 && (e = (d + 1) % 36);
    return e;
  }
  function Ee(e) {
    const t = e.dataset.go,
      n = Number(e.dataset.i);
    switch (((getById("notice").hidden = true), ["listen", "read", "add"].includes(t) || q(), t)) {
      case "mode":
        if (o === n) {
          J(n);
          break;
        }
        Z(n, W[n], true);
        break;
      case "add":
        ve(n);
        break;
      case "take":
        te(n);
        break;
      case "undo":
        te(c.a.length - 1);
        break;
      case "hint":
        l("pop");
        de(1);
        break;
      case "solution":
        de(2);
        break;
      case "serve":
        ye();
        break;
      case "listen":
        ce(_, getById("listen"));
        break;
      case "read":
        ce(e.dataset.key, e);
        break;
      case "book":
        l("pop");
        J(o);
        break;
      case "page":
        l("pop");
        J(n);
        break;
      case "jump":
        Z(Math.floor(n / 12), n % 12, true);
        break;
      case "points":
        l("coin");
        De();
        break;
      case "help":
        l("pop");
        Ie();
        break;
      case "again":
        Z(o, se, true, true);
        break;
      case "clear":
        c.a = [];
        k();
        Y();
        P();
        break;
      case "sound":
        u = !u;
        ie();
        k();
        u ? G.pause() : l("pop");
        I(u ? "已静音" : "已打开声音");
        break;
      case "close":
        l("undo");
        P();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("[data-go]");
    t && !t.disabled ? Ee(t) : e.target === getById("overlay") && P();
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.metaKey || e.ctrlKey || e.altKey)) {
      if (getById("overlay").hidden)
        e.repeat ||
          (e.key === "Backspace" && (e.preventDefault(), te(c.a.length - 1)),
          o === 1 && /^[0-9]$/.test(e.key) && ve(Number(e.key)),
          e.key === "Enter" &&
            (document.activeElement === document.body ||
              document.activeElement.classList.contains("digit")) &&
            (e.preventDefault(), ye()));
      else if ((e.key === "Escape" && (e.preventDefault(), P()), e.key === "Tab")) {
        const t = F("#dialog button"),
          n = t[0],
          a = t[t.length - 1],
          i = document.activeElement;
        e.shiftKey && (i === n || i === getById("dialog")) && (e.preventDefault(), a.focus());
        !e.shiftKey && i === a && (e.preventDefault(), n.focus());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (q(), G.pause());
  });
  function Ae() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      ((getById("party").innerHTML = Array.from(
        {
          length: 36,
        },
        (e, t) =>
          `<i style="left:${Math.random() * 100}%;background:${["#ffbf32", "#44e0bb", "#fc7543", "#f34969"][t % 4]};animation-delay:${Math.random() * 0.55}s;--x:${Math.random() * 134 - 67}px"></i>`,
      ).join("")),
      setTimeout(() => getById("party").replaceChildren(), 2400));
  }
  const $ = (e, t, n = -1, a = "green") =>
      `<button class="control ${a}" data-go="${e}" data-i="${n}">${t}</button>`,
    K = (...e) => '<div class="actions">' + e.join("") + "</div>",
    ne = (e, t) => `<button class="read" data-go="read" data-key="${e}">${p("sound")}${t}</button>`,
    Me = (e) => [1, 2, 3].map((t) => h("star", t > e ? "empty" : "")).join(""),
    ke = () =>
      f
        .map(
          ([e, t]) =>
            `<div class="line">${S(e)}<span>${M[e]} × ${t}</span><b>${o ? x[e] + " × " + t + " = " + x[e] * t + " 元" : t + z[e]}</b></div>`,
        )
        .join(""),
    Ce = () => f.map(([e, t]) => x[e] * t).join(" + ") + (f.length > 1 ? " = " + y : "") + " 元",
    qe = () => (o === 0 ? "共 " + N.length + " 份餐点" : o === 1 ? Ce() : j + " − " + y + " = " + B + " 元");
  function E(e, t, n = "") {
    getById("overlay").hidden && (A = document.activeElement);
    getById("app").setAttribute("inert", "");
    getById("overlay").hidden = false;
    document.body.classList.add("lock");
    const a = getById("dialog");
    a.className = n;
    a.innerHTML = `<button class="close" data-go="close" aria-label="关闭">${p("close")}</button><h2 id="title">${e}</h2>${t}`;
    a.scrollTop = 0;
    a.focus({
      preventScroll: true,
    });
  }
  function P(e = true) {
    q();
    getById("overlay").hidden = true;
    getById("app").removeAttribute("inert");
    document.body.classList.remove("lock");
    getById("dialog").replaceChildren();
    getById("party").replaceChildren();
    getById("notice").hidden = true;
    e &&
      A != null &&
      A.isConnected &&
      A.focus({
        preventScroll: true,
      });
  }
  function J(e) {
    let t = U.map(
        (a, i) => `<button data-go="page" data-i="${i}" class="${i === e ? "current" : ""}">${a}</button>`,
      ).join(""),
      n = oe(e)
        .map(
          (a, i) =>
            `<button data-go="jump" data-i="${12 * e + i}" class="ticket ${12 * e + i === d ? "now" : ""}"><b>${i + 1}</b><span>${Me(a)}</span></button>`,
        )
        .join("");
    E(
      "订单簿",
      `<p>已完成 ${O()} / 36 单</p><div class="switch">${t}</div><div class="grid">${n}</div><small>${["数一数，按订单放好食物", "根据单价和数量算出总价", "选出应该找给顾客的零钱"][e]}</small>`,
      "book",
    );
  }
  function De() {
    const e = U.map((t, n) => {
      let a = oe(n).filter(Boolean).length;
      return `<button class="badge" data-go="page" data-i="${n}">${h(["bell", "till", "gift"][n], a === 12 ? "" : "faded")}<span>${pe[n]}<small>${t} · ${a} / 12 单</small></span>${p("next")}</button>`;
    }).join("");
    E(
      O() === 36 ? "金牌店长" : "我的奖励",
      `<div class="earned">${h("star")} ${ee()} / 108</div><p>${O() === 36 ? "恭喜你完成了全部订单！" : "完成全部 36 单可获得金牌店长奖章。"}</p>${e}<small>自己完成得三星，看提示得两星，看答案得一星。重玩保留最高成绩。</small>` +
        K($("book", "选择订单"), $("close", "继续营业", -1, "red")),
    );
  }
  function Ie() {
    E(
      "小店长手册",
      `<div class="guide"><div class="welcome">${h("hat")}${ne("ready", "欢迎来到数字餐厅")}</div>
 <p><b>看单配餐</b>　点食物放进餐盘，按铃上菜。比如汉堡 × 2，就要点两次汉堡。点盘里的食物可以拿回。</p>
 <p><b>算总价</b>　先把单价乘以份数，再加起来。用数字键输入应收的总价。</p>
 <p><b>找零钱</b>　从顾客付的钱里减去餐费。点餐厅币凑出要找的金额，同一种可以多次点选。</p>${ne("guide" + o, "听本关玩法")}
 <small>点顾客或订单上的喇叭可以重听。点星星看奖励，点选关能自由切换订单，进度保存在本机。</small></div>` +
        K($("close", "知道啦")),
    );
  }
  function de(e) {
    c.h = Math.max(c.h, e);
    k();
    let t = "";
    if (o)
      o === 1
        ? (t =
            '<p>先算每种食物要多少钱，再把它们加起来。</p><div class="math">' +
            f.map(([n, a]) => M[n] + "　" + Array(a).fill(x[n]).join(" + ") + " 元").join("<br>") +
            "</div>")
        : (t = `<p>从付的钱里减去餐费。</p><div class="math">${j} − ${y} = ? 元</div><p>可以先选大面额，再用小面额补齐。</p>`);
    else {
      const n = $e(),
        a = n ? n[0] : f[0][0];
      t = n
        ? `<div class="tipfood">${S(a)}</div><p>餐盘里有 ${m(c.a, a)}${z[a]}${M[a]}。<br>${m(N, a) ? "订单需要 " + m(N, a) + z[a] + "，再数数看。" : "顾客没有点它，试着拿回去吧。"}</p>`
        : "<p>餐点已经配齐了，按铃上菜吧！</p>";
    }
    e === 2 &&
      (t =
        ke() + '<div class="math">' + qe() + "</div>" + (o === 2 ? "<p>可以这样找　" + Pe(B) + "</p>" : ""));
    E(
      e === 1 ? "小提示" : "答案和思路",
      t +
        (e === 1 ? ne("guide" + o, "听玩法") : "") +
        "<small>" +
        (e === 1 ? "本单最多两星，查看答案后最多一星。" : "重玩本单可以重新挑战三星。") +
        "</small>" +
        K(e === 1 ? $("solution", "看答案", -1, "sand") : "", $("close", "去试试")),
    );
  }
  function Pe(e) {
    let t = [];
    for (let n of [...L].reverse()) for (; e >= n;) ((e -= n), t.push(n));
    return t.join(" + ") + " 元";
  }
  function Ue(e, t) {
    let n = e
      ? M[e[0]] + (e[1] === 1 ? "放多了，点餐盘里的食物可以拿回。" : "还没配齐，对照订单再数一数。")
      : (o === 1 ? "收的餐费" : "找的钱") + (t > B ? "多了" : "少了") + "，再算一算吧。";
    const a = e ? S(e[0]) : h("till");
    E(
      "再试一次",
      `<div class="tipfood">${a}</div><p>${n}</p>` +
        K($("clear", "清空重填", -1, "sand"), $("close", "改一改")),
    );
  }
  function Xe(e, t) {
    const n = Se(),
      a = O() === 36 ? "查看奖励" : Math.floor(n / 12) === o ? "下一单" : U[Math.floor(n / 12)];
    E(
      e ? "金牌店长！" : t ? pe[o] : ["上菜成功！", "收款正确！", "找零正确！"][o],
      `<div class="winstars">${Me(Q)}</div><p>${["谢谢你，和我点的一模一样！", "算对啦！你真是个小小收银员。", "零钱刚刚好，谢谢你！"][o]}</p><div class="receipt">${ke()}<div class="math">${qe()}</div></div>` +
        K($("again", "再玩一次", -1, "sand"), $(O() === 36 ? "points" : "jump", a + p("next"), n, "red")),
      "won",
    );
  }
  we();
  Z(o, W[o]);
})();
