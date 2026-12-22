(() => {
  const $ = [
      {
        name: "初逛果摊",
        items: [
          {
            code: "v01",
            buy: [
              [0, 2],
              [1, 1],
            ],
            paid: 0,
          },
          {
            code: "v02",
            buy: [
              [2, 1],
              [0, 1],
            ],
            paid: 0,
          },
          {
            code: "v03",
            buy: [
              [3, 1],
              [1, 3],
            ],
            paid: 0,
          },
        ],
      },
      {
        name: "果篮搭配",
        items: [
          {
            code: "v04",
            buy: [
              [4, 1],
              [3, 2],
            ],
            paid: 0,
          },
          {
            code: "v05",
            buy: [
              [1, 3],
              [2, 2],
            ],
            paid: 0,
          },
          {
            code: "v06",
            buy: [
              [5, 1],
              [0, 2],
            ],
            paid: 0,
          },
        ],
      },
      {
        name: "野餐采购",
        items: [
          {
            code: "v07",
            buy: [
              [2, 1],
              [4, 2],
              [1, 1],
            ],
            paid: 0,
          },
          {
            code: "v08",
            buy: [
              [0, 3],
              [3, 1],
              [1, 2],
            ],
            paid: 0,
          },
          {
            code: "v09",
            buy: [
              [5, 2],
              [4, 1],
              [2, 1],
            ],
            paid: 0,
          },
        ],
      },
      {
        name: "零钱初试",
        items: [
          {
            code: "v10",
            buy: [[3, 2]],
            paid: 0,
          },
          {
            code: "v11",
            buy: [
              [0, 1],
              [1, 3],
            ],
            paid: 0,
          },
          {
            code: "v12",
            buy: [
              [4, 1],
              [2, 1],
            ],
            paid: 0,
          },
        ],
      },
      {
        name: "巧凑零钱",
        items: [
          {
            code: "v13",
            buy: [
              [0, 3],
              [2, 1],
            ],
            paid: 0,
          },
          {
            code: "v14",
            buy: [
              [3, 2],
              [5, 1],
            ],
            paid: 0,
          },
          {
            code: "v15",
            buy: [
              [2, 2],
              [4, 3],
            ],
            paid: 0,
          },
        ],
      },
      {
        name: "满篮结账",
        items: [
          {
            code: "v16",
            buy: [
              [0, 3],
              [1, 1],
              [3, 2],
            ],
            paid: 0,
          },
          {
            code: "v17",
            buy: [
              [1, 3],
              [5, 1],
              [4, 2],
            ],
            paid: 0,
          },
          {
            code: "v18",
            buy: [
              [2, 2],
              [5, 2],
              [0, 3],
            ],
            paid: 0,
          },
        ],
      },
      {
        name: "十元找零",
        items: [
          {
            code: "v19",
            buy: [
              [4, 1],
              [3, 1],
            ],
            paid: 10,
          },
          {
            code: "v20",
            buy: [
              [2, 1],
              [1, 1],
            ],
            paid: 10,
          },
          {
            code: "v21",
            buy: [
              [0, 1],
              [3, 1],
            ],
            paid: 10,
          },
        ],
      },
      {
        name: "二十元找零",
        items: [
          {
            code: "v22",
            buy: [
              [4, 2],
              [0, 2],
            ],
            paid: 20,
          },
          {
            code: "v23",
            buy: [
              [5, 1],
              [1, 3],
            ],
            paid: 20,
          },
          {
            code: "v24",
            buy: [
              [3, 1],
              [2, 1],
              [0, 1],
            ],
            paid: 20,
          },
        ],
      },
      {
        name: "五十元找零",
        items: [
          {
            code: "v25",
            buy: [
              [5, 3],
              [2, 2],
              [3, 1],
            ],
            paid: 50,
          },
          {
            code: "v26",
            buy: [
              [2, 3],
              [0, 2],
              [4, 2],
            ],
            paid: 50,
          },
          {
            code: "v27",
            buy: [
              [5, 1],
              [3, 2],
              [1, 3],
            ],
            paid: 50,
          },
        ],
      },
    ],
    z = [
      "./art/97e025a25b.webp",
      "./art/c99b329deb.webp",
      "./art/bf8f4dec23.webp",
      "./art/3f631c9690.webp",
      "./art/7ab3ebbada.webp",
      "./art/0bf0d9b46f.webp",
      "./art/580bd4ed06.webp",
      "./art/063e9ea11d.webp",
      "./art/c3dae3fae9.webp",
      "./art/2974d1ef12.webp",
      "./art/886526c434.webp",
      "./art/9d0915bdf1.webp",
      "./art/8bce752933.webp",
      "./art/64fabecae4.webp",
      "./art/82e0a8d2b6.webp",
      "./art/049deff2d6.webp",
      "./art/03453b82d4.webp",
    ],
    fe = [
      "./audio/v01.mp3",
      "./audio/v02.mp3",
      "./audio/v03.mp3",
      "./audio/v04.mp3",
      "./audio/v05.mp3",
      "./audio/v06.mp3",
      "./audio/v07.mp3",
      "./audio/v08.mp3",
      "./audio/v09.mp3",
      "./audio/v10.mp3",
      "./audio/v11.mp3",
      "./audio/v12.mp3",
      "./audio/v13.mp3",
      "./audio/v14.mp3",
      "./audio/v15.mp3",
      "./audio/v16.mp3",
      "./audio/v17.mp3",
      "./audio/v18.mp3",
      "./audio/v19.mp3",
      "./audio/v20.mp3",
      "./audio/v21.mp3",
      "./audio/v22.mp3",
      "./audio/v23.mp3",
      "./audio/v24.mp3",
      "./audio/v25.mp3",
      "./audio/v26.mp3",
      "./audio/v27.mp3",
      "./audio/v28.mp3",
      "./audio/v29.mp3",
      "./audio/v30.mp3",
      "./audio/v31.mp3",
      "./audio/v32.mp3",
      "./audio/v33.mp3",
      "./audio/v34.mp3",
      "./audio/v35.mp3",
      "./audio/v36.mp3",
      "./audio/v37.mp3",
    ],
    he = {
      tap: "./audio/fx/tap.mp3",
      pick: "./audio/fx/pick.mp3",
      undo: "./audio/fx/undo.mp3",
      coin: "./audio/fx/coin.mp3",
      pay: "./audio/fx/pay.mp3",
      correct: "./audio/fx/correct.mp3",
      miss: "./audio/fx/miss.mp3",
      win: "./audio/fx/win.mp3",
    },
    select = (e) => document.querySelector(e),
    A = select("#cart"),
    h = select("dialog"),
    V = select("#toast"),
    X = {
      star: '<path fill="#ffcb25" stroke="#ee8c14" d="M10.6 3a1.55 1.55 0 0 1 2.8 0l2.1 4.55 5.1.65a1.55 1.55 0 0 1 .9 2.65l-3.8 3.6.95 5.1a1.55 1.55 0 0 1-2.3 1.58L12 18.65l-4.35 2.48a1.55 1.55 0 0 1-2.3-1.58l.95-5.1-3.8-3.6a1.55 1.55 0 0 1 .9-2.65l5.1-.65Z"/><path stroke="white" d="m11 8 1-2"/>',
      volume:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
      silent: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      fs: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
      shrink: '<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4.2 2.5Q12 12.6 12 14m0 3v.1"/>',
      next: '<path d="m10 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12m0-12L6 18"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',
      trophy:
        '<path d="M6 6H2q1 8 6 7m10-7h4q-1 8-6 7M12 15v5m-4 1h8" stroke="#df8622"/><path fill="#ffce29" stroke="#df8622" d="M5 3h14q0 13-7 13T5 3Z"/><path d="M8 6q0 3 1 4" stroke="white"/>',
      loop: '<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
      flag: '<path d="M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
    };
  function c(e) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${X[e]}</svg>`;
  }
  function y(e, t = "") {
    return `<img class="${t}" alt="" src="${z[e]}" draggable="false">`;
  }
  function r(e, t, a = "", n = "", i = "") {
    return `<button type="button" class="${a}" data-do="${e}" ${n ? `aria-label="${n}" title="${n}"` : ""} ${i}>${t}</button>`;
  }
  function j(e, t, a) {
    return r(e, c(t), "circle", a);
  }
  Object.assign(X, {
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
  });
  const I = (e) =>
    Array.from(
      {
        length: e,
      },
      (t, a) => a,
    );
  function Q(e) {
    const t = [...e];
    for (let a = t.length - 1; a > 0; a--) {
      const n = Math.floor(Math.random() * (a + 1));
      [t[a], t[n]] = [t[n], t[a]];
    }
    return t;
  }
  Object.assign(X, {});
  const ve = (e) => [...document.querySelectorAll(e)],
    se = "fruit.shop.math.cn.v1",
    be = () => ({
      level: 0,
      records: {},
      sound: true,
      budget: 20,
    });
  let p = be(),
    s,
    R,
    P = false;
  try {
    const e = JSON.parse(localStorage.getItem(se));
    e &&
      Number.isInteger(e.level) &&
      $[e.level] &&
      e.records &&
      (p = {
        ...p,
        ...e,
      });
  } catch {}
  function S() {
    try {
      localStorage.setItem(se, JSON.stringify(p));
    } catch {
      P || ((P = true), W("浏览器限制了储存，本次成绩只在页面内保留。"));
    }
  }
  const te = () =>
      $.reduce((e, t, a) => {
        var n;
        return e + (((n = p.records[a]) == null ? undefined : n.stars) || 0);
      }, 0),
    ae = () =>
      $.filter((e, t) => {
        var a;
        return ((a = p.records[t]) == null ? undefined : a.stars) === 3;
      }).length;
  function W(e) {
    V.textContent = e;
    clearTimeout(R);
    V.classList.add("on");
    R = setTimeout(() => V.classList.remove("on"), 1800);
  }
  const x = new Audio();
  function g() {
    x.pause();
    ve(".reading").forEach((e) => e.classList.remove("reading"));
  }
  function Ie(e, t) {
    const a = t == null ? undefined : t.classList.contains("reading");
    if ((g(), a)) return;
    x.src = fe[e];
    t == null || t.classList.add("reading");
    const n = () => (t == null ? undefined : t.classList.remove("reading"));
    x.onended = n;
    x.play().catch((i) => {
      n();
      i.name !== "AbortError" && W("点读暂时无法播放，请检查音频文件");
    });
  }
  const ie = {},
    K = {};
  function d(e, t = 1) {
    if (!p.sound || performance.now() - (K[e] ?? -1e3) < 62) return;
    K[e] = performance.now();
    let a = (ie[e] ??= new Audio(he[e]));
    a.volume = Math.min(0.69, 0.57 * t);
    a.paused || (a.currentTime = 0);
    a.play().catch(() => {});
  }
  function ne(e) {
    return `<span class="stars" aria-label="${e} 颗星">${I(3)
      .map((t) => `<i class="${t < e ? "lit" : ""}">${c("star")}</i>`)
      .join("")}</span>`;
  }
  const F = (e, t = "朗读题目") => r("say:" + e, c("volume"), "say", t);
  function M(e, t) {
    g();
    h.innerHTML = `<div class="cap"><h2 id="ttl">${e}</h2>${j("close", "close", "关闭")}</div><div class="inner">${t}</div>`;
    h.open || h.showModal();
    h.scrollTop = 0;
  }
  function N() {
    g();
    h.open && h.close();
  }
  Object.assign(X, {
    cart: '<path d="M2 9h20l-3 11H5Z" fill="currentColor" fill-opacity=".15"/><path d="m7 9 4-6m6 6-4-6m-4 11-.3-5m6.3 5 .3-5"/>',
    cash: '<rect x="2" y="6" width="20" height="13" rx="2" fill="#8ecd50" stroke="#468f42"/><circle cx="12" cy="12.5" r="4" fill="#f9ffe2" stroke="none"/><path d="M5 10v.1M19 15v.1" stroke="#fffce0"/>',
    add: '<path d="M5 12h14M12 5v14" stroke-width="3.5"/>',
    minus: '<path d="M5 12h14" stroke-width="3.5"/>',
    list: '<rect x="5" y="5" width="15" height="17" rx="2.5" fill="#fffce1" stroke="#af672b"/><path d="M9 3h7v4H9z" stroke="#c96c1c" fill="#ffbb3b"/><path stroke="#2baf60" d="m8 12 1 1 2-2m-3 6 1 1 2-2"/><path stroke="#a96d40" d="M14 12h3m-3 5h3"/>',
    arrow: '<path d="M3 12h17M14 5l7 7-7 7" stroke-width="3"/>',
    bag: '<path d="M4 8h16l1.5 13H3Z" fill="#ffb030" stroke="#d87612"/><path d="M8 10V6a4 4 0 0 1 8 0v4" stroke="#ac621b"/><path d="M9 15q3 4 6 0" stroke="white"/>',
    trash: '<path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
    soundbook: '<path d="M12 6Q9 3 3 5v14q5-2 9 1 4-3 9-1V5q-6-2-9 1v14"/>',
    light: '<path d="M9 16q-11-13 3-14 14 1 3 14ZM10 20h4"/>',
  });
  const u = ["苹果", "香蕉", "葡萄", "橙子", "草莓", "西瓜"],
    m = [3, 2, 6, 4, 5, 8],
    b = ["个", "根", "串", "个", "盒", "个"],
    Z = (e) => e.reduce((t, [a, n]) => t + m[a] * n, 0),
    T = (e) => e.reduce((t, a) => t + a[1], 0),
    Y = () => s.counts.map((e, t) => [t, e]).filter((e) => e[1]),
    v = () => $[s.level].items[s.index],
    we = () => (s.free ? 3 : Math.floor(s.level / 3)),
    Me = (e) => [u[e], m[e] + "元一" + b[e]].join("，"),
    O = (e, t = "tiny") => y(10 + e, t);
  function J(e) {
    return '<b class="cost">' + e + "</b><small> 元</small>";
  }
  function k(e, t = false) {
    N();
    p.level = e;
    S();
    s = {
      level: e,
      index: 0,
      free: t,
      done: [],
      phase: "shop",
    };
    D();
  }
  function D() {
    N();
    s.counts = I(6).map(() => 0);
    s.errors = 0;
    s.hint = false;
    s.phase = "shop";
    s.purse = [];
    s.choice = null;
    s.choices = null;
    s.budget = p.budget;
    re();
  }
  function H() {
    const e = s.free ? "自由选购" : "第 " + (s.level + 1) + " 关";
    select("#route").innerHTML =
      r("levels", c("flag") + e + c("down"), "level", "选择关卡") +
      r("levels", c("star") + `<b>${te()}</b><small>/27</small>`, "score", "累计星星");
    select("#tools").innerHTML =
      r(
        "mode",
        c(s.free ? "trophy" : "bag") + `<span>${s.free ? "闯关模式" : "自由选购"}</span>`,
        "mode",
        s.free ? "闯关模式" : "自由选购",
      ) +
      j("sound", p.sound ? "volume" : "silent", p.sound ? "关闭游戏音效" : "打开游戏音效") +
      j("help", "help", "玩法说明") +
      (document.fullscreenEnabled ? j("full", document.fullscreenElement ? "shrink" : "fs", "切换全屏") : "");
  }
  function $e() {
    document.querySelector("main").classList.toggle("free", s.free);
    let e,
      t,
      a,
      n = "";
    if (s.free)
      ((e = "自由选购"),
        (t = "选一个预算"),
        (a = `<div class="budget">${[10, 20, 50].map((i) => r("budget:" + i, i + " 元", i === s.budget ? "chosen" : "", "", 'aria-pressed="' + (i === s.budget) + '"')).join("")}</div>`));
    else {
      e = "购物清单";
      t = `第 ${s.index + 1} / 3 单`;
      const i = v();
      n = F(s.level * 3 + s.index, "朗读购物清单");
      a = `<div class="goods ${i.buy.length === 3 ? "three" : ""}">${i.buy.map(([o, f]) => `<div class="request" data-want="${o}">${O(o)}<div>${u[o]} <strong>${f}${b[o]}</strong></div><i>${c("ok")}</i></div>`).join("")}</div>`;
    }
    select("#order").innerHTML =
      y(3, "rabbit") +
      `<div class="paper"><div class="intro"><h2>${e}</h2><span>${t}</span></div>${a}${!s.free && v().paid ? `<div class="paid">顾客付了 <b>${v().paid}元</b></div>` : ""}${n}</div>`;
  }
  function ye() {
    select("#roof").innerHTML = I(13)
      .map(() => "<i></i>")
      .join("");
    const e = (t) => `<div class="product">
  ${r("pick:" + t, y(4 + t, "crate") + `<span class="price"><b>${u[t]}</b><span><strong>${m[t]}</strong>元/${b[t]}</span></span><i class="plus">${c("add")}</i>`, "buy", "放入一" + b[t] + u[t] + "，" + m[t] + "元")}
 </div>`;
    select("#racks").innerHTML = `<div class="shelf">${I(3).map(e).join("")}</div><div class="shelf">${I(3)
      .map((t) => e(t + 3))
      .join("")}</div>`;
  }
  function re() {
    H();
    $e();
    w();
  }
  function ke(e, t) {
    return `<div class="cartLine">${O(e)}<div class="itemName">${u[e]}<small>${m[e]}元/${b[e]}</small></div>
 <div class="adjust">${r("remove:" + e, c("minus"), "round", "减一" + b[e] + u[e])}<b>${t}</b>${r("pick:" + e, c("add"), "round", "加一" + b[e] + u[e])}</div></div>`;
  }
  function w(e) {
    const t = Y(),
      a = T(t);
    select("#basketTitle").innerHTML =
      c("cart") +
      `<h2>购物篮</h2><span class="qCount">${a} 件</span>` +
      (a ? r("empty", c("trash") + "清空", "clear", "清空购物篮") : "");
    A.className = a ? "loaded" : "empty";
    A.innerHTML = a
      ? t.map((i) => ke(...i)).join("")
      : y(16, "emptyPic") + "<div><p>购物篮还是空的</p><small>点一下水果，放进篮子吧！</small></div>";
    const n = !s.free && v().buy.length === t.length && v().buy.every(([i, o]) => s.counts[i] === o);
    for (const [i, o] of s.free ? [] : v().buy) {
      const f = select('[data-want="' + i + '"]');
      f.classList.toggle("enough", s.counts[i] === o);
      f.classList.toggle("over", s.counts[i] > o);
    }
    select("#actions").innerHTML =
      `<div id="coach" role="status">${e || (n ? "选齐了，去算一算吧！" : s.free ? "预算 " + s.budget + " 元，最多选 10 件" : a ? "点 ＋ 或 − 能调整数量" : "")}</div>
 <div class="foot">${r("prices", c("volume") + "听单价", "listen", "听单价") + r("checkout", "去结算" + c("arrow"), "primary checkout")}</div>`;
  }
  function ge(e, t) {
    const a = t == null ? undefined : t.getBoundingClientRect();
    if (!a || a.height < 40 || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const n = select("#basketTitle").getBoundingClientRect(),
      i = document.createElement("img");
    i.className = "flying";
    i.src = z[10 + e];
    i.alt = "";
    document.body.append(i);
    const o = a.x + a.width / 2 - 24,
      f = a.y + a.height * 0.38 - 24,
      G = n.x + 18,
      U = n.y - 6,
      q = i.animate(
        [
          {
            transform: `translate(${o}px,${f}px) scale(.78)`,
          },
          {
            transform: `translate(${(o + G) / 2}px,${Math.min(f, U) - 42}px) scale(1.19) rotate(19deg)`,
            offset: 0.44,
          },
          {
            transform: `translate(${G}px,${U}px) scale(.3)`,
            opacity: 0.25,
          },
        ],
        {
          duration: 455,
          easing: "ease-in-out",
        },
      );
    q.onfinish = q.oncancel = () => i.remove();
  }
  function _(e, t, a) {
    const n = T(Y());
    if (t > 0 && n >= 10) {
      w("篮子最多放 10 件，先减少一些吧");
      d("miss");
      return;
    }
    (t < 0 && s.counts[e] === 0) ||
      ((s.counts[e] += t),
      (s.choices = null),
      (s.purse = []),
      (s.phase = "shop"),
      d(t > 0 ? "pick" : "undo"),
      w(),
      t > 0 && a.classList.contains("buy") && ge(e, a));
  }
  function Le() {
    let e = Y();
    if (!e.length) {
      w("先选些水果吧！");
      d("miss");
      return;
    }
    if (!s.free) {
      const t = I(6).map((i) => {
          var o;
          return ((o = v().buy.find((f) => f[0] === i)) == null ? undefined : o[1]) || 0;
        }),
        a = e.find(([i]) => !t[i]);
      if (a) {
        w(u[a[0]] + "不在清单里，取出来吧");
        d("miss");
        return;
      }
      const n = v().buy.find(([i, o]) => s.counts[i] !== o);
      if (n) {
        const [i, o] = n,
          f = o - s.counts[i];
        w(u[i] + (f > 0 ? "还少" : "多了") + Math.abs(f) + b[i] + "，再数一数");
        d("miss");
        return;
      }
    }
    if (s.free && Z(e) > s.budget) {
      d("miss");
      w("超出预算 " + (Z(e) - s.budget) + " 元，换一换吧");
      return;
    }
    if (
      ((s.receipt = s.free ? e : v().buy),
      (s.sum = Z(e)),
      (s.paid = s.free ? s.budget : v().paid),
      s.phase === "money")
    ) {
      le();
      return;
    }
    if (((s.phase = "math"), !s.choices)) {
      const t = Q([1, -1, 2, -2, 3, -3, 4, -4])
        .map((a) => s.sum + a)
        .filter((a) => a > 0 && a <= 50);
      s.choices = Q([s.sum, ...t.slice(0, 3)]);
    }
    xe();
  }
  function oe(e = false) {
    return `<div class="receipt">${s.receipt.map(([t, a]) => `<div>${O(t)}<b>${u[t]}</b><span>${m[t]} 元 × ${a}</span><strong>${e ? m[t] * a : "?"} 元</strong></div>`).join("")}</div>`;
  }
  const ce = (e, t) => `<div class="question">${e}${F(t)}</div>`,
    je = () => s.receipt.map(([e, t]) => (t === 1 ? m[e] : m[e] + " × " + t)).join(" + ");
  function xe() {
    M(
      "算一算",
      `${ce("一共要花多少钱？", 27)}
 ${oe()}
 <div class="choices">${s.choices.map((e) => r("answer:" + e, J(e), "answer")).join("")}</div>
 <div id="feedback" role="status"></div>
 <div class="row">${r("close", "返回选购", "link") + r("hint", c("bulb") + "算一算提示", "link")}</div>`,
    );
  }
  function Se() {
    s.hint = true;
    const e = s.receipt.map(
      ([t, a]) =>
        u[t] +
        " " +
        I(a)
          .map(() => m[t])
          .join(" + ") +
        " = " +
        m[t] * a +
        " 元",
    );
    select("#feedback").innerHTML = e.join("<br>") + (e.length > 1 ? "<br>把每种水果的钱数加起来。" : "");
    select("#feedback").className = "tip";
    d("tap");
  }
  function We(e, t) {
    if (e !== s.sum) {
      s.errors++;
      d("miss");
      t.classList.add("wrong");
      t.setAttribute("aria-disabled", "true");
      select("#feedback").textContent =
        e < s.sum ? "少算了，检查每种水果的数量吧。" : "多算了，再把各项加一遍吧。";
      return;
    }
    if ((d("correct"), we() === 0 || (s.free && s.sum === s.budget))) {
      pe();
      return;
    }
    s.phase = "money";
    s.purse = [];
    le();
  }
  const de = [1, 2, 5, 10, 20];
  function le() {
    const e = s.paid > 0;
    s.due = e ? s.paid - s.sum : s.sum;
    const t = e ? "给顾客找零" : "凑钱付款",
      a = s.free ? "还剩多少钱？" : e ? "应该找回多少钱？" : "请付正好的钱。",
      n = ce(a, s.free ? 36 : e ? 29 : 28);
    M(
      s.free ? "算算余额" : t,
      `<div class="paidInfo">${e ? `<span>${s.free ? "预算" : "顾客付了"} ${J(s.paid)}</span>` : ""}<span>总价 ${J(s.sum)}</span></div>
 ${n}<p class="coinGuide">点击下面的面额，可以重复选</p>
 <div class="bills">${de.map((i, o) => r("cash:" + i, `<b>${i}</b>元`, "bill tone" + o, "选" + i + "元")).join("")}</div>
 <div class="drawer"><div id="pile"></div><div id="cashTotal"></div></div>
 <div id="feedback" role="status"></div>
 <div class="moneyActions">${r("undo", c("loop") + "撤回", "link") + r("reset", "清空", "link") + r("confirm", s.free ? "确认余额" : e ? "确认找零" : "确认付款", "primary")}</div>`,
    );
    C();
  }
  function C() {
    const e = de.map((t) => [t, s.purse.filter((a) => a === t).length]).filter((t) => t[1]);
    select("#pile").innerHTML = e.map(([t, a]) => `<span>${t}元 × ${a}</span>`).join("") || "还没选钱";
    select("#cashTotal").innerHTML = "已选 " + J(s.purse.reduce((t, a) => t + a, 0));
    select("#feedback").textContent = "";
  }
  function Je(e) {
    if (s.purse.reduce((a, n) => a + n, 0) + e > 100) {
      select("#feedback").textContent = "再选就超过 100 元了，先撤回一些。";
      d("miss");
      return;
    }
    s.purse.push(e);
    C();
    d("coin");
  }
  function Ce() {
    const e = s.purse.reduce((t, a) => t + a, 0);
    if (e !== s.due) {
      s.errors++;
      d("miss");
      select("#feedback").textContent =
        (e > s.due ? "选多了，撤回一些吧。" : "还不够，再添一些。") +
        (s.paid ? "想一想，" + s.paid + " − " + s.sum + " = ?" : "");
      return;
    }
    d("pay");
    pe();
  }
  function pe() {
    if (s.phase === "success") return;
    s.phase = "success";
    const e = {
      sum: s.sum,
      paid: s.paid,
      clean: !s.hint && !s.errors,
    };
    if ((s.done.push(e), !s.free)) {
      const t = p.records[s.level] || {
        stars: 0,
        clean: 0,
      };
      t.stars = Math.max(s.index + 1, t.stars);
      t.clean = Math.max(t.clean, s.done.filter((a) => a.clean).length);
      p.records[s.level] = t;
      S();
      H();
    }
    B();
  }
  function B() {
    const e = !s.free && s.index === 2,
      t = e ? (ae() === 9 ? "超市小达人！" : "闯关成功！") : "结账成功！",
      a = s.paid
        ? `<p>${s.free ? "剩余" : "找回"} ${s.paid} − ${s.sum} = <b>${s.paid - s.sum} 元</b></p>`
        : s.purse.length
          ? `<p>实付 ${s.purse.join(" + ")} = ${s.sum} 元</p>`
          : "",
      n = s.free
        ? r("again", "再逛一次" + c("arrow"), "primary")
        : e
          ? s.level === 8
            ? r("levels", "选择关卡", "primary")
            : r("forward", "下一关" + c("arrow"), "primary")
          : r("forward", "下一单" + c("arrow"), "primary"),
      i =
        (e
          ? r("again", "再玩一局", "secondary")
          : s.free
            ? r("levels", "去闯关", "secondary")
            : r("levels", "选关", "secondary")) + n;
    if (
      (M(
        t,
        `<div class="success">
 <div class="award">${y(3, "face")}${s.free ? "" : ne(s.index + 1)}</div>
 ${e ? `<p>完成 3 单，独立一次算对 <b>${s.done.filter((o) => o.clean).length}</b> 单</p>` : ""}
 <div class="sumBox">${oe(true)}<p>${je()} = <b>${s.sum} 元</b></p>${a}</div>
 <div class="row">${i}</div>${e ? r("review", "本关回顾", "link full") : ""}</div>`,
      ),
      e)
    ) {
      const o = s;
      setTimeout(() => {
        s === o && s.phase === "success" && select(".award") && d("win");
      }, 600);
    }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const o = document.createElement("div");
      o.className = "rain";
      o.innerHTML = I(16)
        .map(() => `<i style="left:${Math.random() * 95}%;--d:${Math.random() * 0.4}s">${c("star")}</i>`)
        .join("");
      h.append(o);
    }
  }
  function Xe() {
    M(
      "本关回顾",
      s.done
        .map((e, t) => {
          const a = $[s.level].items[t].buy;
          return `<div class="record"><h3>第 ${t + 1} 单 <small>${e.clean ? "一次算对" : "练习完成"}</small>${F(s.level * 3 + t)}</h3>
  <p>${a.map(([n, i]) => i + b[n] + u[n]).join("、")}</p><b>${a.map(([n, i]) => m[n] + " × " + i).join(" + ")} = ${e.sum} 元</b>
  ${e.paid ? `<p>找零　${e.paid} − ${e.sum} = ${e.paid - e.sum} 元</p>` : ""}</div>`;
        })
        .join("") + r("reward", "返回成绩", "primary full"),
    );
  }
  function Ye() {
    M(
      "听听水果单价",
      `<div class="prices">${u.map((e, t) => r("say:" + (30 + t), O(t) + `<span>${e}<b>${m[t]} 元 / ${b[t]}</b></span>` + c("volume"), "priceRead", Me(t))).join("")}</div>${r("close", "继续选购", "primary full")}`,
    );
  }
  function ee() {
    M(
      "选择关卡",
      `<div class="summary">${c("trophy")} 已过 ${ae()} / 9 关 <span>${c("star")} ${te()} / 27</span></div>` +
        ["算总价", "凑钱付款", "收银找零"]
          .map(
            (e, t) => `<h3>${c(["list", "cash", "bag"][t])}${e}</h3>
 <div class="levels">${I(3)
   .map((a) => {
     var i;
     const n = t * 3 + a;
     return r(
       "level:" + n,
       `<i>${n + 1}</i>${$[n].name}${ne(((i = p.records[n]) == null ? undefined : i.stars) || 0)}`,
       s.level === n && !s.free ? "here" : "",
     );
   })
   .join("")}</div>`,
          )
          .join("") +
        `<div class="row">${r("free", c("bag") + "自由选购", "secondary") + r("again", c("loop") + "重新开始", "primary")}</div>`,
    );
  }
  function Oe() {
    M(
      "怎么玩",
      `<div class="steps">
 <h3>${c("list")} 照着清单挑水果</h3><p>点一下货架上的水果，就放一件到篮子里。用篮子里的 ＋ 和 − 调整数量。点小喇叭听清单，点「听单价」听价格。</p>
 <h3>${c("cash")} 算总价，再结账</h3><p>选齐后点「去结算」。先用每种水果的单价乘数量，再把钱加起来。前 3 关算对总价就完成一单。</p>
 <h3>${c("bag")} 练付款和找零</h3><p>第 4～6 关凑钱付款，第 7～9 关用顾客付的钱减去总价，算出要找的钱。面额能反复点。每完成一单得一颗星。</p>
 <h3>${c("star")} 自由选购</h3><p>选 10、20 或 50 元预算，自己搭配水果，结账时算算还剩多少钱。自由选购不计星星。</p></div>${r("close", "知道了", "primary full")}`,
    );
  }
  function L(e, t) {
    s.phase !== "success" && (T(Y()) || s.done.length)
      ? M(
          "重新选购？",
          `<p class="prompt">当前购物篮会清空，已经获得的星星会保留。</p><div class="row">${r("close", "继续本单", "secondary") + r("go:" + e, "确定", "primary", "", 'data-free="' + Number(t) + '"')}</div>`,
        )
      : k(e, t);
  }
  function E() {
    if (s.phase === "success") {
      if (!select(".success")) {
        B();
        return;
      }
      if (!s.free && s.index < 2) {
        s.index++;
        D();
        return;
      }
      k(s.level, s.free);
      return;
    }
    N();
  }
  h.addEventListener("cancel", (e) => {
    e.preventDefault();
    E();
  });
  h.addEventListener("click", (e) => {
    const t = h.getBoundingClientRect();
    e.target === h &&
      (e.clientX < t.x || e.clientX > t.right || e.clientY < t.y || e.clientY > t.bottom) &&
      E();
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-do]");
    if (!t || t.getAttribute("aria-disabled") === "true") return;
    const [a, n] = t.dataset.do.split(":"),
      i = Number(n);
    if (a === "say") {
      Ie(i, t);
      return;
    }
    switch ((a !== "sound" && g(), a)) {
      case "full":
        document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen().catch(() => W("当前浏览器暂不支持全屏"));
        break;
      case "pick":
        _(i, 1, t);
        break;
      case "remove":
        _(i, -1, t);
        break;
      case "empty":
        s.counts.fill(0);
        s.phase = "shop";
        s.choices = null;
        s.purse = [];
        w();
        d("undo");
        break;
      case "checkout":
        Le();
        break;
      case "budget":
        p.budget = s.budget = i;
        S();
        s.phase = "shop";
        s.purse = [];
        re();
        d("tap");
        break;
      case "answer":
        We(i, t);
        break;
      case "hint":
        Se();
        break;
      case "cash":
        Je(i);
        break;
      case "reset":
        s.purse = [];
        C();
        d("undo");
        break;
      case "undo":
        s.purse.pop();
        C();
        d("undo");
        break;
      case "confirm":
        Ce();
        break;
      case "sound":
        p.sound = !p.sound;
        p.sound || Object.values(ie).forEach((o) => o.pause());
        S();
        H();
        d("tap");
        W("游戏音效已" + (p.sound ? "开启" : "关闭") + "，点读可单独播放");
        break;
      case "close":
        E();
        d("tap");
        break;
      case "prices":
        Ye();
        d("tap");
        break;
      case "help":
        Oe();
        d("tap");
        break;
      case "levels":
        ee();
        d("tap");
        break;
      case "level":
        L(i, false);
        d("tap");
        break;
      case "go":
        k(i, t.dataset.free === "1");
        d("tap");
        break;
      case "mode":
        s.free ? ee() : L(s.level, true);
        d("tap");
        break;
      case "free":
        L(s.level, true);
        d("tap");
        break;
      case "again":
        L(s.level, s.free);
        d("tap");
        break;
      case "forward":
        s.index === 2 ? k(s.level + 1) : (s.index++, D());
        d("tap");
        break;
      case "review":
        Xe();
        d("tap");
        break;
      case "reward":
        B();
        break;
    }
  });
  document.addEventListener("fullscreenchange", H);
  document.addEventListener("visibilitychange", () => {
    document.hidden && g();
  });
  const ue = matchMedia("(orientation:portrait)");
  function me() {
    select("#scene").style.backgroundImage = 'url("' + z[ue.matches ? 1 : 0] + '")';
  }
  me();
  ue.addEventListener("change", me);
  select("h1").innerHTML = "<span>水果超市</span>" + y(2, "logo");
  ye();
  k(p.level);
})();
