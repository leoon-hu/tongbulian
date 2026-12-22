(() => {
  const A = [
      ["苹果", "个", 300, 320, 328],
      ["牛奶", "盒", 400, 450, 465],
      ["蛋糕", "块", 600, 650, 675],
      ["香蕉", "根", 200, 250, 238],
      ["葡萄", "串", 800, 860, 858],
      ["面包", "片", 300, 350, 345],
      ["铅笔", "支", 100, 120, 125],
      ["橡皮", "块", 100, 80, 88],
      ["彩铅", "盒", 900, 950, 968],
      ["图书", "本", 600, 680, 685],
      ["胶带", "卷", 200, 250, 236],
      ["书包", "个", 2800, 2850, 2888],
      ["雨伞", "把", 1200, 1250, 1268],
      ["帽子", "顶", 800, 850, 885],
      ["水", "瓶", 200, 150, 195],
      ["台灯", "盏", 2500, 2550, 2565],
      ["手套", "双", 600, 680, 658],
      ["围巾", "条", 1500, 1560, 1598],
    ],
    Le = {},
    select = (e) => document.querySelector(e),
    ce = (e) => [...document.querySelectorAll(e)],
    G = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, a) => a,
      ),
    R = (e) => Le[e] || "./" + e,
    I = (e, t = "") => `<img class="${t}" draggable="false" alt="" src="${R("images/" + e + ".webp")}">`,
    Ce = {
      star: '<path d="m12 2 3.1 6.2 6.9 1-5 4.9 1.2 6.9-6.2-3.25L5.8 21 7 14.1l-5-4.9 6.9-1Z" fill="#ffcc20" stroke="#ed9316" stroke-width="1.6"/>',
      add: '<path d="M5 12h14M12 5v14"/>',
      minus: '<path d="M5 12h14"/>',
      cross: '<path d="m6 6 12 12M18 6 6 18"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      go: '<path d="m9 5 7 7-7 7"/>',
      prev: '<path d="m15 5-7 7 7 7"/>',
      ok: '<path d="M4 12.5 9.2 18 20 6.5"/>',
      cart: '<path d="M2 3h3l3 13h11l3-10H6m5 4h6"/><circle cx="9.5" cy="20" r="1.2" fill="currentColor"/><circle cx="18.5" cy="20" r="1.2" fill="currentColor"/>',
      sound:
        '<path d="M2 9h5l5-4v14l-5-4H2z" fill="currentColor"/><path d="M16 9q3 3 0 6m3.2-9q5.2 6 0 12"/>',
      mute: '<path d="M2 9h5l5-4v14l-5-4H2z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      list: '<path d="M7 5H5v16h14V5h-2M9 3h6v4H9zM9 12h6m-6 4h4"/>',
      ticket: '<path d="M5 2 8 4l4-2 4 2 3-2v20l-3-2-4 2-4-2-3 2zM9 9h6m-6 4h6m-6 4h3"/>',
      flag: '<path d="M5 22V4q3-3 7 0t8 0v10q-4 3-8 0t-7 0"/>',
      bin: '<path d="M4 6h16M9 3h6M6 6l1 15h10l1-15M10 10v6m4-6v6"/>',
      shuffle: '<path d="M4 8a8.7 8.7 0 1 1 0 8M4 3v5h5"/>',
      pencil: '<path d="M4 15 16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
      leaf: '<path d="M12 7C2 2-1 16 7 21c2 1 3 0 5 0s3 1 5 0c8-5 5-19-5-14ZM12 7q-2-4-4-4m5 1q1-2 4-2"/>',
      home: '<path d="m2 11 10-9 10 9M5 9v12h14V9m-9 12v-7h4v7"/>',
      bulb: '<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z" fill="#ffda4e"/><path d="M9 20h6m-4 2h2"/>',
      erase: '<path d="M9 5H21V19H9L2 12Z M12 9l6 6m0-6-6 6"/>',
      wallet: '<path d="M4 7V5l14-3v5m2 5V7H4v14h16v-5m1-4h-6v4h6z"/>',
    },
    r = (e) =>
      `<svg class="ic ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ce[e]}</svg>`;
  function i(e, t, a = "", n = "", o = "", c = "") {
    return `<button type="button" class="${a}" data-act="${e}" data-v="${n}" ${o ? 'aria-label="' + o + '"' : ""} ${c}>${t}</button>`;
  }
  const X = (e, t = "听一听") => i("listen", r("sound"), "listen", e, t),
    de = ["食品区", "文具区", "日用区"],
    K = ["整元", "元角", "元角分"],
    He = ["购物闯关", "自由购物"],
    je = [10, 20, 50, 100, 200],
    ue = "happy.catmart.1",
    pe = {
      mode: 0,
      level: 0,
      wallet: 50,
      score: 0,
      voice: true,
      history: [],
      round: 0,
      cycle: 0,
      order: [],
      badges: [],
      baskets: [{}, {}],
      areas: [0, 0],
      aid: [false, false],
    };
  let s = pe;
  var re;
  try {
    const e = JSON.parse(localStorage.getItem(ue));
    e &&
      Array.isArray(e.baskets) &&
      (re = e.order) != null &&
      re.length &&
      e.round >= 0 &&
      e.round < 5 &&
      (s = {
        ...pe,
        ...e,
      });
  } catch {}
  function H() {
    try {
      localStorage.setItem(ue, JSON.stringify(s));
    } catch {}
  }
  const f = (e) => A[e][0],
    F = (e) => A[e][1],
    T = (e) => A[e][2 + s.level],
    y = () => s.baskets[s.mode],
    h = () => Object.entries(y()).map(([e, t]) => [+e, t]),
    $ = () => h().reduce((e, t) => e + t[1], 0),
    x = (e = h()) => e.reduce((t, [a, n]) => t + T(a) * n, 0),
    Te = () => s.order.every(([e, t]) => y()[e] === t) && h().length === s.order.length,
    d = (e, t = s.level) =>
      t === 0
        ? String(e / 100)
        : Math.floor(e / 100) +
          "." +
          String(e % 100)
            .padStart(2, "0")
            .slice(0, t),
    D = (e) =>
      e === 0
        ? "0元"
        : [
            [100, "元"],
            [10, "角"],
            [1, "分"],
          ]
            .map(([t, a], n) => {
              let o = Math.floor(e / t);
              n && (o %= 10);
              return o ? o + a : "";
            })
            .join(""),
    C = () =>
      s.mode ? s.wallet * 100 : ([5, 10, 20, 50, 100, 150, 200, 300].find((e) => e * 100 > x()) || 500) * 100,
    W = (e) => Math.floor(Math.random() * e);
  function me() {
    if (!s.round && !s.cycle)
      s.order = [
        [0, 2],
        [1, 1],
      ];
    else {
      const e = [
          [0, 0],
          [1, 1],
          [2, 2],
          [0, 1, 0],
          [0, 1, 2],
        ][s.round],
        t = [];
      for (const a of e) {
        let n;
        do n = a * 6 + W(6);
        while (t.some((c) => c[0] === n));
        const o = s.round === 0 ? 1 + W(2) : 1 + W(3);
        t.push([n, o]);
      }
      t.every((a) => a[1] === 1) && (t[0][1] = 2);
      s.order = t;
    }
    s.baskets[0] = {};
    s.areas[0] = Math.floor(s.order[0][0] / 6);
    s.aid[0] = false;
    H();
  }
  s.order.length || me();
  const w = select("article"),
    te = select("#veil"),
    j = select("#voice"),
    B = select("#sound");
  let k = "",
    O = null,
    P = 0,
    U = 0,
    ve = 0;
  function S(e) {
    clearTimeout(P);
    select("output").textContent = e;
    P = setTimeout(() => (select("output").textContent = ""), 2250);
  }
  function b() {
    U++;
    clearTimeout(ve);
    j.onended = j.onerror = null;
    j.pause();
    ce(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  function u(e) {
    s.voice && (B.pause(), (B.volume = 0.48), (B.src = R("audio/" + e + ".mp3")), B.play().catch(() => {}));
  }
  function E(e, t, a = false) {
    const n = t == null ? undefined : t.classList.contains("speaking");
    if ((b(), n || (!a && !s.voice))) return;
    const o = U,
      c = [].concat(e);
    t == null || t.classList.add("speaking");
    const g = () => {
      U === o && (b(), S("请再点一次喇叭"));
    };
    function Y() {
      if (o === U) {
        if (!c.length) {
          b();
          return;
        }
        j.src = R("audio/" + c.shift() + ".mp3");
        j.onended = () => (ve = setTimeout(Y, 90));
        j.onerror = g;
        j.play().catch(g);
      }
    }
    Y();
  }
  function Se(e, t) {
    const a =
      e === "order"
        ? s.mode
          ? ["shop"]
          : ["list", ...s.order.map(([n, o]) => (o === 1 ? "one" : "q" + o + "_") + n)]
        : [e];
    E(a, t, true);
  }
  function M(e, t, a, n = "") {
    b();
    clearTimeout(P);
    select("output").textContent = "";
    k ||
      ((O = document.activeElement),
      (select("main").inert = true),
      document.body.classList.add("lock"),
      (te.hidden = false));
    k = e;
    w.className = n;
    w.innerHTML = `<div class="modalTop"><h2 id="title">${t}</h2>${i("close", r("cross"), "close", "", "关闭")}</div>${a}`;
    w.scrollTop = 0;
    w.focus({
      preventScroll: true,
    });
  }
  function N() {
    b();
    k = "";
    te.hidden = true;
    w.innerHTML = "";
    select("main").inert = false;
    document.body.classList.remove("lock");
    O == null ||
      O.focus({
        preventScroll: true,
      });
  }
  function fe() {
    select(".earned").innerHTML =
      r("star") + "<b>" + Math.min(99, s.score) + (s.score > 99 ? "+" : "") + "</b>";
    select(".earned").setAttribute("aria-label", "已得 " + s.score + " 颗星，查看小票");
    const e = select("[data-act=sound]");
    e.innerHTML = r(s.voice ? "sound" : "mute");
    e.setAttribute("aria-label", s.voice ? "关闭声音" : "开启声音");
    select("nav").innerHTML =
      `<div class="modes">${He.map((t, a) => i("mode", r(a ? "cart" : "flag") + t, s.mode === a ? "active" : "", a, "", 'aria-pressed="' + (s.mode === a) + '"')).join("")}</div>${i("difficulty", K[s.level] + r("down"), "level", "", "难度，" + K[s.level])}`;
  }
  function he() {
    return s.mode
      ? `<div class="budget">${i("budget", r("wallet") + "预算 " + s.wallet + " 元" + r("down"), "setBudget")}<span>购物不能超预算</span></div>`
      : s.order
          .map(([e, t]) => {
            const a = y()[e] || 0;
            return i(
              "seek",
              I(e) + "<b>" + f(e) + " × " + t + "</b><em>" + (a === t ? r("ok") : a + "/" + t) + "</em>",
              "need " + (a === t ? "got" : a > t ? "over" : ""),
              e,
              "需要" + t + F(e) + f(e) + "，已选" + a + "，前往" + de[Math.floor(e / 6)],
            );
          })
          .join("");
  }
  function Be() {
    select(".mission").innerHTML =
      `<div class="missionText"><div class="tag">${s.mode ? "自由挑战" : "第 " + (s.round + 1) + " / 5 关"}</div>
 <h2>${s.mode ? "我的钱包" : "购物清单"}${X("order", s.mode ? "听玩法" : "朗读购物清单")}</h2>
 <p>${s.mode ? "挑喜欢的商品，算算还剩多少钱。" : "照着清单选商品，再去结算吧！"}</p>
 <div class="needs n${s.order.length}">${he()}</div></div>${I("cat", "cat")}`;
  }
  function ge() {
    select("#aisles").innerHTML = de
      .map((e, t) => {
        const a = !s.mode && s.order.some(([o, c]) => Math.floor(o / 6) === t && y()[o] !== c),
          n = s.areas[s.mode] === t;
        return i(
          "area",
          r(["leaf", "pencil", "home"][t]) + e + (a && !n ? "<i></i>" : ""),
          n ? "active" : "",
          t,
          "",
          'aria-pressed="' + n + '"',
        );
      })
      .join("");
  }
  function $e(e) {
    const t = y()[e] || 0;
    return `<div class="good ${t ? "chosen" : ""}" data-id="${e}">
 ${i("buy", `<span class="product">${I(e)}${t ? "<i>×" + t + "</i>" : ""}</span><span class="ticket"><span><b>${f(e)}</b><strong><small>¥</small>${d(T(e))}</strong></span><span class="plus">${r("add")}</span></span>`, "addOne", e, "加入" + f(e) + "，单价" + D(T(e)) + "，已选" + t)}
 ${t ? i("less", r("minus"), "less", e, "减少一" + F(e) + f(e)) : ""}</div>`;
  }
  function se() {
    ge();
    select("#goods").innerHTML = G(2)
      .map(
        (e) =>
          `<div class="shelf">${G(3)
            .map((t) => $e(s.areas[s.mode] * 6 + 3 * e + t))
            .join("")}</div>`,
      )
      .join("");
  }
  function ye(e = h(), t = false, a = s.level) {
    return e
      .map(
        ([n, o]) =>
          `<div class="line">${I(n)}<span class="desc"><b>${f(n)}</b><small>¥${d(A[n][a + 2], a)}</small></span>${t ? `<span class="stepper">${i("less", r("minus"), "", n, "减少" + f(n))}<b>${o}</b>${i("buy", r("add"), "", n, "增加" + f(n))}</span>` : `<span class="qty">× ${o}</span>`}</div>`,
      )
      .join("");
  }
  function ne() {
    if (s.mode) return $() ? "最多选 6 种，每种 5 件" : "点商品加入购物车";
    const e = h().find(([c]) => !s.order.some(([g]) => g === c));
    if (e) return f(e[0]) + "不在清单上";
    const t = s.order.find(([c, g]) => y()[c] > g);
    if (t) return f(t[0]) + "多选了 " + (y()[t[0]] - t[1]) + F(t[0]);
    const a = s.order.find(([c, g]) => (y()[c] || 0) < g);
    if (!a) return "买齐啦，去算总价吧！";
    if (!$()) return "点商品加入购物车";
    const [n, o] = a;
    return "还差 " + (o - (y()[n] || 0)) + F(n) + f(n);
  }
  function be() {
    select("#cart").innerHTML =
      `<div class="cartHead">${i("basket", `<span class="cartIcon">${r("cart")}<i>${$()}</i></span><span>购物车<small>${$() ? "共 " + $() + " 件 · 查看" : "还没选商品"}</small></span>`, "seeCart")}
 ${i("clear", r("bin") + "清空", "clear", "", "清空购物车", $() ? "" : "disabled")}</div>
 <div class="inside">${$() ? ye(h(), true) : `<span class="empty">${r("cart")}购物车还是空的</span>`}</div>
 <div class="bottom"><div class="adv">${ne()}</div>${i("checkout", "去结算" + r("go"), "primary checkout")}</div>`;
  }
  function q() {
    fe();
    Be();
    se();
    be();
    H();
  }
  function ae() {
    M(
      "basket",
      "购物车 · " + $() + " 件",
      `<div class="basketBody">${$() ? ye(h(), true) : "<p>还没选商品，先去逛逛吧！</p>"}</div><p class="advice">${ne()}</p><div class="buttons">${i("close", "继续选购", "secondary") + i("checkout", "去结算", "primary")}</div>`,
    );
  }
  function le(e, t, a) {
    const n = y(),
      o = n[e] || 0;
    if (t < 0 && !o) return;
    if (t > 0 && (o === 5 || (!o && h().length >= 6))) {
      S(o === 5 ? "每种商品最多选 5 件" : "一次最多买 6 种商品");
      u("no");
      return;
    }
    b();
    u(t > 0 ? "add" : "minus");
    o + t > 0 ? (n[e] = o + t) : delete n[e];
    const c = select('.good[data-id="' + e + '"]'),
      g = a == null ? undefined : a.getBoundingClientRect(),
      Y = document.activeElement === a;
    if (
      (c && (c.outerHTML = $e(e)),
      (select(".needs").innerHTML = he()),
      ge(),
      be(),
      H(),
      k === "basket" ? ae() : g && t > 0 && c && a.classList.contains("addOne") && qe(e, g),
      Y)
    ) {
      const Z = (k ? w : select("main")).querySelector(
        '[data-act="' + a.dataset.act + '"][data-v="' + e + '"]',
      );
      Z == null ||
        Z.focus({
          preventScroll: true,
        });
    }
  }
  function qe(e, t) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = select(".cartIcon").getBoundingClientRect();
    if (a.top >= innerHeight) return;
    const n = new Image();
    n.src = R("images/" + e + ".webp");
    n.className = "flying";
    n.alt = "";
    document.body.append(n);
    const o = t.left + t.width * 0.5 - 21,
      c = t.top + t.height * 0.4 - 21;
    n.style.left = o + "px";
    n.style.top = c + "px";
    n.animate &&
      n.animate(
        [
          {
            transform: "scale(1)",
          },
          {
            transform: "translateY(-18px) scale(1.16)",
            offset: 0.23,
          },
          {
            transform: "translate(" + (a.left - o) + "px," + (a.top - c) + "px) scale(.28)",
          },
        ],
        {
          duration: 450,
          easing: "ease-in-out",
          fill: "forwards",
        },
      );
    setTimeout(() => n.remove(), 480);
  }
  function Ae() {
    if (!$()) {
      S("先在货架上选商品吧！");
      u("no");
      return;
    }
    if (!s.mode && !Te()) {
      if (h().filter(([t, a]) => !s.order.some(([n, o]) => n === t && a <= o)).length) {
        ae();
        u("no");
        return;
      } else {
        k && N();
        const [t] = s.order.find(([a, n]) => (y()[a] || 0) < n);
        ke(t);
      }
      S(ne());
      u("no");
      return;
    }
    if (s.mode && x() > C()) {
      const e = x() - C();
      M(
        "over",
        "超过预算了",
        `<div class="mathBox"><span>商品总价 ${d(x())} 元</span><b>预算 ${s.wallet} 元，还差 ${d(e)} 元</b></div><p>可以换一件便宜的商品，或减少购买数量。</p><div class="buttons">${i("basket", "改购物车", "secondary") + i("budget", "改预算", "primary")}</div>`,
      );
      u("no");
      return;
    }
    Ke();
  }
  function ke(e) {
    s.areas[s.mode] = Math.floor(e / 6);
    se();
    H();
    const t = select('.good[data-id="' + e + '"]');
    t.classList.add("spotlight");
    t.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
    setTimeout(() => t.classList.remove("spotlight"), 1700);
  }
  let m = 0,
    p = "",
    L = [],
    v = false,
    Q = false,
    J = 0;
  const Ie = () => (s.mode ? "拿出" : "顾客付了"),
    Ne = () => (m ? "应该找回多少钱？" : "一共要付多少钱？"),
    _ = () => (m ? C() - x() : x()),
    oe = () => L.reduce((e, t) => e + t, 0),
    ze = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"];
  function Ke() {
    m = 0;
    v = false;
    Q = false;
    J = 0;
    p = "";
    L = [];
    z();
    u("ding");
    E("sum", select("article .listen"));
  }
  function z() {
    const e = m
        ? `<div class="paid"><span>${Ie()} <b>${C() / 100}元</b></span><span>总价 <b>${d(x())}元</b></span></div>`
        : `<div class="orderSummary">${h()
            .map(([n, o]) => `<div>${I(n)}<span>${f(n)}<b>¥${d(T(n))} × ${o}</b></span></div>`)
            .join("")}</div>`,
      t = [1e4, 5e3, 2e3, 1e3, 500, 100, 50, 10, 5, 1].filter((n) => n <= C() && n >= [100, 10, 1][s.level]),
      a = v
        ? `<div class="denoms set${t.length}">${t.map((n) => i("coin", "<span>" + D(n) + "</span><i></i>", "denom d" + (n >= 100 ? 0 : n >= 10 ? 1 : 2), n, "放入" + D(n))).join("")}</div><div class="coinActs">${i("zero", "清空", "sub") + i("undo", r("erase") + "撤回", "sub")}<div id="chain"></div></div>`
        : `<div class="keys">${ze.map((n) => i("key", n === "del" ? r("erase") : n === "." && !s.level ? "清空" : n, n === "del" || n === "." ? "fn" : "", n, n === "del" ? "删除一位" : "")).join("")}</div>`;
    M(
      "bill",
      `<span class="step ${m ? "" : "on"}">1　算总价</span>${r("go")}<span class="step ${m ? "on" : ""}">2　找零钱</span>`,
      `${e}<div class="query"><strong>${Ne()}</strong>${X(m ? "change" : "sum", "听题")}</div>
  <div class="readout"><div id="value" aria-live="polite"></div>元${m ? i("switch", v ? "用键盘" : "用钱币", "switch") : ""}</div>
  <div id="msg" role="status"></div>${a}<div class="buttons">${i("hint", r("bulb") + "提示", "secondary") + i("confirm", m ? "确认找零" : "确认总价", "primary")}</div>`,
      "calc",
    );
    V();
  }
  function V() {
    const e = v ? oe() : ie(p);
    select("#value").innerHTML = v ? d(e) : p || "<span>?</span>";
    select("#msg").className = "";
    select("#msg").textContent = v
      ? "点选钱币，凑出应找的金额"
      : e !== null && p
        ? D(e)
        : ["请输入整元金额", "用小数点输入角，如 3.5", "输入元角分，如 3.25"][s.level];
    v &&
      ((select("#chain").textContent = L.length ? "已选 " + L.length + " 次" : "还没放钱"),
      ce(".denom").forEach((t) => {
        const a = L.filter((n) => n === +t.dataset.v).length;
        t.querySelector("i").textContent = a ? "×" + a : "";
        t.setAttribute("aria-label", "放入" + D(+t.dataset.v) + "，已选" + a + "次");
      }));
  }
  function ie(e) {
    if (!/^\d{1,3}(?:\.\d{0,2})?$/.test(e)) return null;
    const [t, a = ""] = e.split(".");
    return a.length > s.level ? null : Number(t) * 100 + Number(a.padEnd(2, "0"));
  }
  function Me(e) {
    if (v) return;
    Q && ((p = ""), (Q = false));
    const t = e === "del",
      a = e === ".";
    if (t) p = p.slice(0, -1);
    else if (e === "reset" || (a && !s.level)) p = "";
    else if (a && !p.includes(".")) p = (p || "0") + ".";
    else if (/^\d$/.test(e)) {
      const n = p === "0" ? e : p + e;
      if (ie(n) === null) {
        S(p.includes(".") ? "小数位数已经够了" : "最多输入三位整数");
        return;
      }
      p = n;
    }
    u("click");
    V();
  }
  function De(e) {
    if (oe() + e > C()) {
      S("找回的钱不能超过付出的钱");
      u("no");
      return;
    }
    L.push(e);
    u("coin");
    V();
  }
  function we() {
    if (k !== "bill") return;
    const e = v ? oe() : ie(p);
    if (e === null || (!v && p.endsWith("."))) {
      select("#msg").textContent = "请先输入完整的金额";
      select("#msg").className = "error";
      return;
    }
    if (e !== _()) {
      J++;
      s.aid[s.mode] = true;
      H();
      b();
      u("no");
      E("retry");
      select("#msg").textContent =
        (e > _() ? "多了，再算一算" : "少了，再算一算") + (J > 1 ? "，可点提示" : "");
      select("#msg").className = "error";
      v || (Q = true);
      return;
    }
    if (!m) {
      m = 1;
      Q = false;
      J = 0;
      p = "";
      L = [];
      v = true;
      z();
      u("ding");
      E("change", select("article .listen"));
      return;
    }
    Qe();
  }
  function Ee() {
    s.aid[s.mode] = true;
    H();
    const e = m ? "找回的钱 = 付出的钱 − 总价" : "每种商品的钱 = 单价 × 数量",
      t = m
        ? `<div>${d(C())} − ${d(x())} = ? 元</div>`
        : h()
            .map(([a, n]) => `<div>${f(a)}　${d(T(a))} × ${n} = ${d(T(a) * n)} 元</div>`)
            .join("") + "<strong>把各项小计加起来。</strong>";
    M(
      "hint",
      "一起算一算",
      `<div class="mathBox"><b>${e}</b>${t}</div><p>1 元 = 10 角，1 角 = 10 分。${X("money", "听元角分换算")}</p>
 <details><summary>查看完整算式</summary><p>${
   m
     ? d(C()) + " − " + d(x())
     : h()
         .map(([a, n]) => d(T(a) * n))
         .join(" + ")
 } = <b>${d(_())} 元</b></p></details>
 <div class="buttons">${i("listen", r("sound") + "听口诀", "secondary", m ? "backtip" : "sumtip") + i("backBill", "接着算", "primary")}</div>`,
    );
  }
  function xe(e) {
    return `<div class="slip"><h3>${e.mode ? "自由购物" : "购物闯关 · 第 " + (e.round + 1) + " 关"}　${K[e.level]}</h3>
 ${e.lines
   .map(([t, a]) => {
     const n = A[t][e.level + 2];
     return `<div class="slipLine">${I(t)}<b>${f(t)}</b><span>${d(n, e.level)} × ${a}</span><strong>¥${d(n * a, e.level)}</strong></div>`;
   })
   .join("")}
 <div class="total"><span>商品总价</span><strong>¥${d(e.sum, e.level)}</strong></div>
 <div class="total"><span>付出金额</span><b>¥${d(e.pay, e.level)}</b></div>
 <div class="total refund"><span>找回零钱</span><strong>¥${d(e.pay - e.sum, e.level)}</strong></div></div>`;
  }
  function Qe() {
    const e = s.aid[s.mode] ? 1 : 2,
      t = {
        lines: h(),
        sum: x(),
        pay: C(),
        mode: s.mode,
        level: s.level,
        round: s.round,
        stars: e,
      };
    s.score += e;
    s.history.unshift(t);
    s.history.length = Math.min(s.history.length, 20);
    const a = !s.mode && s.round === 4;
    s.mode
      ? ((s.baskets[1] = {}), (s.aid[1] = false))
      : (s.badges.push(e), s.round++, a && (s.cycle++, (s.round = 0)), me());
    const n = a
      ? "5 关完成，共得 " + s.badges.reduce((o, c) => o + c, 0) + " 颗星"
      : "结算成功，获得 " + e + " 颗星";
    a && (s.badges = []);
    q();
    M(
      "finish",
      a ? "超市小达人！" : "购物成功！",
      `<div class="winner">${r("star")}${n}${r("star")}</div>${xe(t)}<div class="buttons">${i("history", "我的小票", "secondary") + i("close", s.mode ? "继续购物" : a ? "再来一轮" : "下一关" + r("go"), "primary")}</div><div class="burst" aria-hidden="true">${G(
        14,
      )
        .map((o) => `<i style="--i:${o};--a:${o * 26}deg"></i>`)
        .join("")}</div>`,
    );
    u(a ? "tada" : "ding");
    E(a ? "finish" : "win");
  }
  function Ve() {
    M(
      "level",
      "选择练习难度",
      `<div class="opts">${K.map((e, t) => i("level", `<b>${e}</b><small>苹果 ${d(A[0][2 + t], t)} 元</small>${r(t === s.level ? "ok" : "go")}`, t === s.level ? "picked" : "", t)).join("")}</div><p>切换难度会更新所有标价，已选商品和关卡进度保留。</p>`,
    );
  }
  function Ye() {
    M(
      "budget",
      "设置购物预算",
      `<div class="opts">${je.map((e) => i("setBudget", e + " 元" + r(e === s.wallet ? "ok" : "go"), e === s.wallet ? "picked" : "", e)).join("")}</div><p>用这笔钱买喜欢的商品，在收银台算算能剩多少。</p>`,
    );
  }
  function Oe() {
    const e = s.history
      .map((t, a) =>
        i(
          "slip",
          r("ticket") +
            `<b>${t.mode ? "自由购物" : "第 " + (t.round + 1) + " 关"} · ${K[t.level]}</b><strong>¥${d(t.sum, t.level)}</strong>${r("go")}`,
          "historyItem",
          a,
        ),
      )
      .join("");
    M(
      "history",
      "我的购物小票",
      `<div class="winner">${r("star")}共收集 ${s.score} 颗星</div>
 ${s.history.length ? ' <p>最近 20 张小票会保存在这台设备上。</p><div class="historyList">' + e + "</div>" : "<p>算对总价和找零，就能拿到第一张小票。</p>"}<div class="buttons">${i("close", "返回超市", "primary")}</div>`,
    );
  }
  function Ue() {
    M(
      "help",
      "怎么玩",
      `<div class="guide"><h3>1　选商品</h3><p>闯关时按清单选购，点清单上的商品能找到它。点商品加一，点减号减一。自由购物时，点预算可以换金额。</p>
 <h3>2　算总价</h3><p>点「去结算」，把每种商品的单价乘以数量，再将各项小计相加。比如 2 个 3 元的苹果加 1 盒 4 元的牛奶，一共 10 元。</p>
 <h3>3　找零钱</h3><p>用付出的钱减去总价。点钱币凑数，或切换到数字键盘。1 元 = 10 角 = 100 分。${X("money", "听元角分换算")}</p>
 <p>每轮 5 关。独立一次算对得 2 颗星，借助提示或改正后答对得 1 颗星。点星星可以看小票。</p></div><div class="buttons">${i("close", "开始购物", "primary")}</div>`,
    );
  }
  const ee = {
    mode(e) {
      e !== s.mode && (b(), (s.mode = e), q(), u("click"));
    },
    area(e) {
      b();
      s.areas[s.mode] = e;
      se();
      u("click");
      H();
    },
    buy(e, t) {
      le(e, 1, t);
    },
    less(e, t) {
      le(e, -1, t);
    },
    seek: ke,
    basket: ae,
    checkout: Ae,
    help: Ue,
    history: Oe,
    budget: Ye,
    difficulty: Ve,
    level(e) {
      s.level = e;
      N();
      q();
      u("click");
    },
    setBudget(e) {
      s.wallet = e;
      N();
      q();
      u("click");
    },
    sound() {
      s.voice = !s.voice;
      b();
      B.pause();
      fe();
      H();
      S(s.voice ? "声音已开启" : "自动声音已关闭，仍可点读");
      u("click");
    },
    listen(e, t) {
      Se(e, t);
    },
    clear() {
      M(
        "clear",
        "清空购物车？",
        `<p>移除已选的 ${$()} 件商品，保留当前任务。</p><div class="buttons">${i("close", "取消", "secondary") + i("empty", "确定清空", "primary")}</div>`,
      );
    },
    empty() {
      s.baskets[s.mode] = {};
      N();
      q();
      u("minus");
    },
    slip(e) {
      M(
        "slip",
        "购物小票",
        xe(s.history[e]) +
          '<div class="buttons">' +
          i("history", "查看全部小票", "secondary") +
          i("close", "返回超市", "primary") +
          "</div>",
      );
    },
    close() {
      k === "hint" ? z() : N();
    },
    key: Me,
    coin: De,
    undo() {
      L.pop();
      u("minus");
      V();
    },
    zero() {
      L = [];
      u("click");
      V();
    },
    switch() {
      v = !v;
      z();
    },
    confirm: we,
    hint: Ee,
    backBill: z,
  };
  document.addEventListener("click", (e) => {
    if (e.target === te) {
      ee.close();
      return;
    }
    const t = e.target.closest("[data-act]");
    if (!t || t.disabled || (k && !w.contains(t))) return;
    const a = t.dataset.act;
    ee[a](["listen", "key"].includes(a) ? t.dataset.v : +t.dataset.v, t);
  });
  document.addEventListener("keydown", (e) => {
    if (k) {
      if (e.key === "Escape") {
        ee.close();
        return;
      }
      if (e.key === "Tab") {
        const t = [...w.querySelectorAll("button:not(:disabled),summary")],
          a = t[0],
          n = t[t.length - 1];
        e.shiftKey && [w, a].includes(document.activeElement)
          ? (n == null || n.focus(), e.preventDefault())
          : !e.shiftKey && document.activeElement === n && (a.focus(), e.preventDefault());
        return;
      }
      if (!(k !== "bill" || e.ctrlKey || e.metaKey || e.altKey)) {
        if (e.key === "Enter" && document.activeElement === w) {
          e.preventDefault();
          we();
          return;
        }
        if (!v) {
          const t = e.key === "Backspace" ? "del" : e.key === "Delete" ? "reset" : e.key;
          (/^\d$/.test(t) || (["del", "reset", "."].includes(t) && !(t === "." && !s.level))) &&
            (e.preventDefault(), Me(t));
        }
      }
    }
  });
  select(".valance").innerHTML = "<i></i>".repeat(13);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (b(), B.pause());
  });
  q();
})();
