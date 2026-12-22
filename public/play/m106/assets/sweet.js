(() => {
  const Oe = {},
    select = (e) => document.querySelector(e),
    He = (e) => Array.from(document.querySelectorAll(e)),
    p = (e) => '<svg class="ic" aria-hidden="true"><use href="#s-' + e + '"/></svg>',
    De = (e) => Oe[e] || "./assets/" + e + ".webp",
    J = (e, t = "") => '<img alt="' + t + '" draggable="false" src="' + De(e) + '">',
    je = ["bunny", "cat", "dog", "panda", "chick"],
    Ge = ["小兔", "小猫", "小狗", "熊猫", "小鸡"],
    Ke = ["平均分一分", "动手切蛋糕", "分数取蛋糕", "分数加减法", "一样多的蛋糕"];
  const ce = [
    {
      id: "q01",
      g: 0,
      n: 6,
      p: 2,
      a: 3,
      t: "把 6 块蛋糕平均分给 2 位小伙伴，每人能分几块？",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 2 块。",
      e: "6 ÷ 2 = 3，每人分到 3 块。每人拿到的都是整个蛋糕的 1/2。",
      x: 0,
      y: 0,
    },
    {
      id: "q02",
      g: 0,
      n: 4,
      p: 2,
      a: 2,
      t: "小兔和小猫平分 4 块蛋糕。每人应该拿几块？",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 2 块。",
      e: "4 ÷ 2 = 2，每人分到 2 块。每人拿到的都是整个蛋糕的 1/2。",
      x: 0,
      y: 0,
    },
    {
      id: "q03",
      g: 0,
      n: 6,
      p: 3,
      a: 2,
      t: "3 位小伙伴要分享 6 块蛋糕，怎样才能分得一样多？",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 3 块。",
      e: "6 ÷ 3 = 2，每人分到 2 块。每人拿到的都是整个蛋糕的 1/3。",
      x: 0,
      y: 0,
    },
    {
      id: "q04",
      g: 0,
      n: 8,
      p: 2,
      a: 4,
      t: "野餐篮里有 8 块蛋糕，平均分给 2 位小伙伴吧！",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 2 块。",
      e: "8 ÷ 2 = 4，每人分到 4 块。每人拿到的都是整个蛋糕的 1/2。",
      x: 0,
      y: 0,
    },
    {
      id: "q05",
      g: 0,
      n: 8,
      p: 4,
      a: 2,
      t: "生日会上有 4 位小伙伴，把 8 块蛋糕平均分给大家吧！",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 4 块。",
      e: "8 ÷ 4 = 2，每人分到 2 块。每人拿到的都是整个蛋糕的 1/4。",
      x: 0,
      y: 0,
    },
    {
      id: "q06",
      g: 0,
      n: 9,
      p: 3,
      a: 3,
      t: "9 块小蛋糕分给 3 位小伙伴，每人同样多。请你分一分！",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 3 块。",
      e: "9 ÷ 3 = 3，每人分到 3 块。每人拿到的都是整个蛋糕的 1/3。",
      x: 0,
      y: 0,
    },
    {
      id: "q07",
      g: 0,
      n: 12,
      p: 3,
      a: 4,
      t: "把 12 块蛋糕分给 3 位小伙伴。怎样正好分完，又一样多？",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 3 块。",
      e: "12 ÷ 3 = 4，每人分到 4 块。每人拿到的都是整个蛋糕的 1/3。",
      x: 0,
      y: 0,
    },
    {
      id: "q08",
      g: 0,
      n: 12,
      p: 4,
      a: 3,
      t: "4 位小伙伴平分 12 块蛋糕。每人能分到几块？",
      h: "每人先拿 1 块，再一轮轮地分。每轮会分掉 4 块。",
      e: "12 ÷ 4 = 3，每人分到 3 块。每人拿到的都是整个蛋糕的 1/4。",
      x: 0,
      y: 0,
    },
    {
      id: "q09",
      g: 1,
      n: 4,
      p: 2,
      a: 2,
      t: "2 位小伙伴每人想吃 2 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 2 块，有 2 人。先算 2 × 2，再调整切块数。",
      e: "2 × 2 = 4，要平均切成 4 块。每人分 2 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q10",
      g: 1,
      n: 6,
      p: 3,
      a: 2,
      t: "3 位小伙伴每人想吃 2 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 2 块，有 3 人。先算 2 × 3，再调整切块数。",
      e: "2 × 3 = 6，要平均切成 6 块。每人分 2 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q11",
      g: 1,
      n: 6,
      p: 2,
      a: 3,
      t: "2 位小伙伴每人想吃 3 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 3 块，有 2 人。先算 3 × 2，再调整切块数。",
      e: "3 × 2 = 6，要平均切成 6 块。每人分 3 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q12",
      g: 1,
      n: 8,
      p: 4,
      a: 2,
      t: "4 位小伙伴每人想吃 2 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 2 块，有 4 人。先算 2 × 4，再调整切块数。",
      e: "2 × 4 = 8，要平均切成 8 块。每人分 2 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q13",
      g: 1,
      n: 9,
      p: 3,
      a: 3,
      t: "3 位小伙伴每人想吃 3 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 3 块，有 3 人。先算 3 × 3，再调整切块数。",
      e: "3 × 3 = 9，要平均切成 9 块。每人分 3 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q14",
      g: 1,
      n: 10,
      p: 2,
      a: 5,
      t: "2 位小伙伴每人想吃 5 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 5 块，有 2 人。先算 5 × 2，再调整切块数。",
      e: "5 × 2 = 10，要平均切成 10 块。每人分 5 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q15",
      g: 1,
      n: 12,
      p: 4,
      a: 3,
      t: "4 位小伙伴每人想吃 3 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 3 块，有 4 人。先算 3 × 4，再调整切块数。",
      e: "3 × 4 = 12，要平均切成 12 块。每人分 3 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q16",
      g: 1,
      n: 12,
      p: 3,
      a: 4,
      t: "3 位小伙伴每人想吃 4 块。把一个蛋糕切成同样大的小块，刚好分完。",
      h: "每人 4 块，有 3 人。先算 4 × 3，再调整切块数。",
      e: "4 × 3 = 12，要平均切成 12 块。每人分 4 块，正好分完。",
      x: 0,
      y: 0,
    },
    {
      id: "q17",
      g: 2,
      n: 2,
      p: 0,
      a: 1,
      t: "蛋糕平均切成了 2 块。请为小兔选出整个蛋糕的 1/2。",
      h: "分母 2 表示平均切成 2 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/2，选 1 块就是 1/2。",
      x: 1,
      y: 0,
    },
    {
      id: "q18",
      g: 2,
      n: 3,
      p: 0,
      a: 1,
      t: "蛋糕平均切成了 3 块。请为小猫选出整个蛋糕的 1/3。",
      h: "分母 3 表示平均切成 3 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/3，选 1 块就是 1/3。",
      x: 1,
      y: 0,
    },
    {
      id: "q19",
      g: 2,
      n: 4,
      p: 0,
      a: 3,
      t: "蛋糕平均切成了 4 块。请为小狗选出整个蛋糕的 3/4。",
      h: "分母 4 表示平均切成 4 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/4，选 3 块就是 3/4。",
      x: 3,
      y: 0,
    },
    {
      id: "q20",
      g: 2,
      n: 5,
      p: 0,
      a: 2,
      t: "蛋糕平均切成了 5 块。请为熊猫选出整个蛋糕的 2/5。",
      h: "分母 5 表示平均切成 5 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/5，选 2 块就是 2/5。",
      x: 2,
      y: 0,
    },
    {
      id: "q21",
      g: 2,
      n: 6,
      p: 0,
      a: 5,
      t: "蛋糕平均切成了 6 块。请为小鸡选出整个蛋糕的 5/6。",
      h: "分母 6 表示平均切成 6 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/6，选 5 块就是 5/6。",
      x: 5,
      y: 0,
    },
    {
      id: "q22",
      g: 2,
      n: 8,
      p: 0,
      a: 3,
      t: "蛋糕平均切成了 8 块。请为小兔选出整个蛋糕的 3/8。",
      h: "分母 8 表示平均切成 8 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/8，选 3 块就是 3/8。",
      x: 3,
      y: 0,
    },
    {
      id: "q23",
      g: 2,
      n: 10,
      p: 0,
      a: 7,
      t: "蛋糕平均切成了 10 块。请为小猫选出整个蛋糕的 7/10。",
      h: "分母 10 表示平均切成 10 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/10，选 7 块就是 7/10。",
      x: 7,
      y: 0,
    },
    {
      id: "q24",
      g: 2,
      n: 12,
      p: 0,
      a: 5,
      t: "蛋糕平均切成了 12 块。请为小狗选出整个蛋糕的 5/12。",
      h: "分母 12 表示平均切成 12 块。数一数，分子告诉你要选几块？",
      e: "每块是整个蛋糕的 1/12，选 5 块就是 5/12。",
      x: 5,
      y: 0,
    },
    {
      id: "q25",
      g: 3,
      n: 4,
      p: 0,
      a: 3,
      t: "小兔要 1/4，小猫要 2/4。请选出它们合起来要的蛋糕。",
      h: "每块都是 1/4。从 1 块开始，加上 2 块，算一算结果是几块。",
      e: "1/4 + 2/4 = 3/4，应选 3 块。",
      x: 1,
      y: 2,
    },
    {
      id: "q26",
      g: 3,
      n: 5,
      p: 0,
      a: 3,
      t: "一整个蛋糕送出了 2/5。请选出剩下的部分。",
      h: "每块都是 1/5。从 5 块开始，减去 2 块，算一算结果是几块。",
      e: "5/5 − 2/5 = 3/5，应选 3 块。",
      x: 5,
      y: -2,
    },
    {
      id: "q27",
      g: 3,
      n: 6,
      p: 0,
      a: 5,
      t: "上午卖出 2/6，下午又卖出 3/6。请选出一天卖出的部分。",
      h: "每块都是 1/6。从 2 块开始，加上 3 块，算一算结果是几块。",
      e: "2/6 + 3/6 = 5/6，应选 5 块。",
      x: 2,
      y: 3,
    },
    {
      id: "q28",
      g: 3,
      n: 7,
      p: 0,
      a: 4,
      t: "餐盒里原有整个蛋糕的 6/7，小狗吃了整个蛋糕的 2/7。请选出盒里还剩的部分。",
      h: "每块都是 1/7。从 6 块开始，减去 2 块，算一算结果是几块。",
      e: "6/7 − 2/7 = 4/7，应选 4 块。",
      x: 6,
      y: -2,
    },
    {
      id: "q29",
      g: 3,
      n: 8,
      p: 0,
      a: 4,
      t: "小猫吃了 3/8，小鸡吃了 1/8。选出它们一共吃掉的部分。",
      h: "每块都是 1/8。从 3 块开始，加上 1 块，算一算结果是几块。",
      e: "3/8 + 1/8 = 4/8，应选 4 块。",
      x: 3,
      y: 1,
    },
    {
      id: "q30",
      g: 3,
      n: 9,
      p: 0,
      a: 5,
      t: "把一整个蛋糕的 4/9 送给邻居。选出可以留给自己的部分。",
      h: "每块都是 1/9。从 9 块开始，减去 4 块，算一算结果是几块。",
      e: "9/9 − 4/9 = 5/9，应选 5 块。",
      x: 9,
      y: -4,
    },
    {
      id: "q31",
      g: 3,
      n: 10,
      p: 0,
      a: 10,
      t: "两个盒子分别装了一个蛋糕的 3/10 和 7/10。选出两盒合起来的量。",
      h: "每块都是 1/10。从 3 块开始，加上 7 块，算一算结果是几块。",
      e: "3/10 + 7/10 = 10/10，应选 10 块。这正好是整个蛋糕。",
      x: 3,
      y: 7,
    },
    {
      id: "q32",
      g: 3,
      n: 12,
      p: 0,
      a: 6,
      t: "还剩整个蛋糕的 11/12，打包带走整个蛋糕的 5/12。请选出最后剩下的部分。",
      h: "每块都是 1/12。从 11 块开始，减去 5 块，算一算结果是几块。",
      e: "11/12 − 5/12 = 6/12，应选 6 块。",
      x: 11,
      y: -5,
    },
    {
      id: "q33",
      g: 4,
      n: 4,
      p: 0,
      a: 2,
      t: "把蛋糕平均切成 4 块，请选出和整个蛋糕的 1/2 一样多的部分。",
      h: "把 4 块平均分成 2 组。每组有 2 块，要选 1 组。",
      e: "4 ÷ 2 = 2，2 × 1 = 2。所以 1/2 = 2/4，应选 2 块。",
      x: 1,
      y: 2,
    },
    {
      id: "q34",
      g: 4,
      n: 6,
      p: 0,
      a: 2,
      t: "把蛋糕平均切成 6 块，请选出和整个蛋糕的 1/3 一样多的部分。",
      h: "把 6 块平均分成 3 组。每组有 2 块，要选 1 组。",
      e: "6 ÷ 3 = 2，2 × 1 = 2。所以 1/3 = 2/6，应选 2 块。",
      x: 1,
      y: 3,
    },
    {
      id: "q35",
      g: 4,
      n: 6,
      p: 0,
      a: 4,
      t: "把蛋糕平均切成 6 块，请选出和整个蛋糕的 2/3 一样多的部分。",
      h: "把 6 块平均分成 3 组。每组有 2 块，要选 2 组。",
      e: "6 ÷ 3 = 2，2 × 2 = 4。所以 2/3 = 4/6，应选 4 块。",
      x: 2,
      y: 3,
    },
    {
      id: "q36",
      g: 4,
      n: 8,
      p: 0,
      a: 6,
      t: "把蛋糕平均切成 8 块，请选出和整个蛋糕的 3/4 一样多的部分。",
      h: "把 8 块平均分成 4 组。每组有 2 块，要选 3 组。",
      e: "8 ÷ 4 = 2，2 × 3 = 6。所以 3/4 = 6/8，应选 6 块。",
      x: 3,
      y: 4,
    },
    {
      id: "q37",
      g: 4,
      n: 10,
      p: 0,
      a: 4,
      t: "把蛋糕平均切成 10 块，请选出和整个蛋糕的 2/5 一样多的部分。",
      h: "把 10 块平均分成 5 组。每组有 2 块，要选 2 组。",
      e: "10 ÷ 5 = 2，2 × 2 = 4。所以 2/5 = 4/10，应选 4 块。",
      x: 2,
      y: 5,
    },
    {
      id: "q38",
      g: 4,
      n: 12,
      p: 0,
      a: 9,
      t: "把蛋糕平均切成 12 块，请选出和整个蛋糕的 3/4 一样多的部分。",
      h: "把 12 块平均分成 4 组。每组有 3 块，要选 3 组。",
      e: "12 ÷ 4 = 3，3 × 3 = 9。所以 3/4 = 9/12，应选 9 块。",
      x: 3,
      y: 4,
    },
    {
      id: "q39",
      g: 4,
      n: 12,
      p: 0,
      a: 10,
      t: "把蛋糕平均切成 12 块，请选出和整个蛋糕的 5/6 一样多的部分。",
      h: "把 12 块平均分成 6 组。每组有 2 块，要选 5 组。",
      e: "12 ÷ 6 = 2，2 × 5 = 10。所以 5/6 = 10/12，应选 10 块。",
      x: 5,
      y: 6,
    },
    {
      id: "q40",
      g: 4,
      n: 12,
      p: 0,
      a: 8,
      t: "把蛋糕平均切成 12 块，请选出和整个蛋糕的 2/3 一样多的部分。",
      h: "把 12 块平均分成 3 组。每组有 4 块，要选 2 组。",
      e: "12 ÷ 3 = 4，4 × 2 = 8。所以 2/3 = 8/12，应选 8 块。",
      x: 2,
      y: 3,
    },
  ];
  let L = {};
  try {
    L = JSON.parse(localStorage.getItem("sweetshare1") || "{}") || {};
  } catch {}
  let m = new Set(
      (Array.isArray(L.stars) ? L.stars : []).filter((e) => Number.isInteger(e) && e >= 0 && e < 40),
    ),
    z = new Set(
      (Array.isArray(L.wrong) ? L.wrong : []).filter((e) => Number.isInteger(e) && e >= 0 && e < 40),
    ),
    u = Number.isInteger(L.idx) && ce[L.idx] ? L.idx : 0,
    Q = L.sound !== false;
  function ae() {
    try {
      localStorage.setItem(
        "sweetshare1",
        JSON.stringify({
          idx: u,
          stars: [...m],
          wrong: [...z],
          sound: Q,
        }),
      );
    } catch {}
  }
  const x = select("#pop"),
    Ye = select("#content"),
    M = select("#cake"),
    Be = select("#friends");
  let d,
    A = false,
    l = 6,
    c = 2,
    I = [],
    g = [],
    K = [],
    P = 0,
    U = [],
    h = null,
    xe,
    y = null,
    et = null,
    tt = "all",
    Ee = 6,
    ye = 2;
  const fe = () => I.filter((e) => e >= 0).length,
    Fe = () =>
      Array.from(
        {
          length: c,
        },
        (e, t) => I.filter((a) => a === t).length,
      ),
    C = () => c > 0,
    ne = () => A || d.g === 1,
    at = () => !C(),
    We = (e) => Oe[e] || "./audio/" + e + ".mp3",
    ie = {};
  function w(e = "tap") {
    if (!Q || y) return;
    let t = ie[e];
    t || ((ie[e] = t = new Audio(We(e))), (t.preload = "none"));
    try {
      t.currentTime = 0;
      t.volume = e === "tap" ? 0.42 : 0.68;
      t.play().catch(() => {});
    } catch {}
  }
  function Te() {
    const e = select("#sound");
    e.innerHTML = p(Q ? "vol" : "mute");
    e.setAttribute("aria-pressed", Q);
    e.setAttribute("aria-label", Q ? "关闭音效" : "开启音效");
    Q || Object.values(ie).forEach((t) => t.pause());
  }
  function T() {
    y && (y.pause(), (y.onended = y.onerror = null), (y = null));
    select("#read").innerHTML = p("vol") + "听题";
    select("#read").setAttribute("aria-pressed", "false");
  }
  function nt() {
    if (y) {
      T();
      return;
    }
    const e = A ? "free" : d.id;
    Object.values(ie).forEach((a) => a.pause());
    const t = (y = new Audio(We(e)));
    et = e;
    t.onended = () => {
      t === y && T();
    };
    t.onerror = () => {
      t === y && (T(), re("语音未能播放，请检查音频文件"));
    };
    select("#read").innerHTML = p("stop") + "停止";
    select("#read").setAttribute("aria-pressed", "true");
    t.play().catch(() => {
      t === y && (T(), re("请再次点听题"));
    });
  }
  function re(e) {
    clearTimeout(xe);
    let t = select("#toast");
    t.textContent = e;
    t.hidden = false;
    xe = setTimeout(() => (t.hidden = true), 1800);
  }
  function _(e, t) {
    T();
    select("#toast").hidden = true;
    select("#popTitle").textContent = e;
    Ye.innerHTML = t;
    x.open || x.showModal();
    Ye.scrollTop = 0;
  }
  function we() {
    x.open && x.close();
  }
  x.addEventListener("click", (e) => {
    if (e.target !== x) return;
    const t = x.getBoundingClientRect();
    (e.clientX < t.x || e.clientX > t.right || e.clientY < t.y || e.clientY > t.bottom) && we();
  });
  function Me(e) {
    return e
      .replace(/(\d+)\/(\d+)/g, (t, a, n) => q(a, n))
      .replace(/(\d+)(?![^<]*>)(?![^<]*<\/b>)/g, "<strong>$1</strong>");
  }
  function q(e, t) {
    return (
      '<span class="fraction" role="math" aria-label="' +
      t +
      "分之" +
      e +
      '"><b>' +
      e +
      "</b><b>" +
      t +
      "</b></span>"
    );
  }
  function it(e) {
    return "<strong>" + e + "</strong> 块";
  }
  function Qe() {
    let e = "";
    Be.dataset.people = c;
    for (let t = 0; t < c; t++) {
      let a = U[t],
        n = Ge[a];
      e +=
        '<div class="friend" data-slot="' +
        t +
        '"><button class="guest" data-serve="' +
        t +
        '" aria-label="分给' +
        n +
        '一块"><span class="portrait">' +
        J(je[a]) +
        '</span><div class="plate"><div class="food"></div></div><span class="petname">' +
        n +
        '</span></button><div class="meter"><button data-take="' +
        t +
        '" aria-label="拿回' +
        n +
        '的一块">' +
        p("minus") +
        '</button><output></output><button class="more" data-serve="' +
        t +
        '" aria-label="再给' +
        n +
        '一块">' +
        p("plus") +
        "</button></div></div>";
    }
    Be.innerHTML = e;
  }
  function rt() {
    let e = d.g === 2 ? (u - 16) % 5 : d.g === 3 ? [0, 2, 3, 2, 1, 4, 3, 0][u - 24] : (u + 3) % 5;
    const t =
      d.g === 2
        ? q(d.a, l)
        : d.g === 3
          ? q(d.x, l) + (d.y < 0 ? " − " : " + ") + q(Math.abs(d.y), l)
          : q(d.x, d.y);
    select("#fractions").innerHTML =
      '<div class="goal">' +
      J(je[e]) +
      '<div class="goalBubble"><small>' +
      (d.g === 3 ? "算一算" : "目标分数") +
      "</small><div>" +
      t +
      '</div></div></div><div class="mathline"><span>你选了</span><button data-do="unpick" aria-label="少选一块">' +
      p("minus") +
      '</button><div id="chosenFraction"></div><button data-do="pick" aria-label="多选一块">' +
      p("plus") +
      "</button></div>";
  }
  function qe() {
    if (((select("#stars").textContent = m.size), (select("#pager").hidden = A), A)) return;
    select("[data-do=prev]").disabled = u === 0;
    select("[data-do=next]").innerHTML = u === 39 ? "看成绩" + p("star") : "下一关" + p("right");
    let e = 8 * Math.floor(u / 8);
    select("#progress").innerHTML = Array.from(
      {
        length: 8,
      },
      (t, a) => {
        let n = a + e;
        return (
          '<button data-level="' +
          n +
          '" class="' +
          (m.has(n) ? "done " : "") +
          (u === n ? "now" : "") +
          '" aria-label="第' +
          (n + 1) +
          "关" +
          (m.has(n) ? "，已完成" : "") +
          '" ' +
          (u === n ? 'aria-current="step"' : "") +
          ">" +
          (m.has(n) && n !== u ? p("star") : n + 1) +
          "</button>"
        );
      },
    ).join("");
  }
  function ve() {
    select("#freeControls").innerHTML =
      "<span>小伙伴</span>" +
      [2, 3, 4]
        .map((e) => '<button data-p="' + e + '" aria-pressed="' + (c === e) + '">' + e + " 位</button>")
        .join("");
  }
  function Pe(e, t = false) {
    we();
    T();
    ue();
    select("#toast").hidden = true;
    u = Math.max(0, Math.min(e, 39));
    A = t;
    d = ce[u];
    l = A ? Ee : d.g === 1 ? 2 : d.n;
    c = A ? ye : d.p;
    I = Array(l).fill(-1);
    g = [];
    K = [];
    U = Array.from(
      {
        length: c,
      },
      (a, n) => (n + (A ? 0 : Math.floor(u / 2))) % 5,
    );
    u === 1 && !A && (U = [0, 1]);
    P = A ? 0 : [0, 0, 1, 2, 0, 1, 2, 0][u % 8];
    u >= 8 && !A && (P = (P + d.g) % 3);
    select("#switch").innerHTML =
      p(A ? "flag" : "hat") + "<span>" + (A ? "继续闯关" : "自由练习") + "</span>";
    select("#switch").setAttribute("aria-label", A ? "继续闯关" : "自由练习");
    select("#level").textContent = A ? "练习" : "第 " + (u + 1) + " 关";
    select("#chapter").textContent = A ? "我的蛋糕店" : Ke[d.g];
    select("#task").innerHTML = A ? "自己选人数和块数，试试怎样才能平均分完。" : Me(d.t);
    document.body.dataset.kind = A ? "free" : d.g;
    document.body.dataset.p = c;
    select("#cut").hidden = !ne();
    select("#how").hidden = ne();
    select("#how span").textContent = C() ? "拖动蛋糕给小伙伴，或直接点小伙伴" : "点蛋糕选中，再点一次取消";
    select("#subtitle").textContent = A ? "自己定人数" : C() ? "分给小伙伴" : "选一选";
    Be.hidden = !C();
    select("#fractions").hidden = C();
    select("#freeControls").hidden = !A;
    A && ve();
    C() ? Qe() : rt();
    select("#check").innerHTML = p("check") + (A ? "检查一下" : C() ? "分好啦" : "选好啦");
    qe();
    N();
    ae();
  }
  function Z(e, t = "") {
    let a = select("#comment");
    a.className = t;
    a.textContent = e;
  }
  function N() {
    const e = l - fe(),
      t = g.length;
    if (
      (gt(l, I, g, ke[P]),
      (select("#num").textContent = l + " 块"),
      (select("[data-do=less]").disabled = l <= 2),
      (select("[data-do=more]").disabled = l >= 12),
      (select("#remaining").innerHTML =
        (C() ? "剩余 <b>" + e + "</b> / " + l : "已选 <b>" + t + "</b> / " + l) + " 块"),
      (select("[data-do=undo]").disabled = !K.length && !g.length),
      C())
    ) {
      let a = Fe();
      for (let i = 0; i < c; i++) {
        let s = select('.friend[data-slot="' + i + '"]'),
          o = a[i];
        s.querySelector("output").innerHTML = it(o);
        s.querySelector("[data-take]").disabled = o === 0;
        s.querySelector(".more").disabled = e === 0;
        s.querySelector(".guest").setAttribute("aria-label", Ge[U[i]] + "已分得" + o + "块，点一下再分一块");
        let f = s.querySelector(".food");
        f.innerHTML = ut(o);
        f.parentNode.classList.toggle("filled", o > 0);
      }
      let n = "";
      t
        ? (n = "选好了，点一下要分给的小伙伴吧！")
        : A && l % c !== 0
          ? (n = "每人分 " + Math.floor(l / c) + " 块后还会剩 " + (l % c) + " 块。")
          : e
            ? ne()
              ? (n = "调好块数后，点小伙伴送出蛋糕。")
              : (n = c >= 3 ? "点小伙伴分一块，点 − 拿回一块" : "点 ＋ 分一块，点 − 拿回一块")
            : (n = "蛋糕分完啦，看看大家一样多吗？");
      Z(n);
    } else
      ((select("#chosenFraction").innerHTML = q(t, l)),
        (select("[data-do=pick]").disabled = t === l),
        (select("[data-do=unpick]").disabled = t === 0),
        Z("一共 " + l + " 块，已选 " + t + " 块"));
  }
  function $() {
    K.push([l, c, I.slice(), g.slice()]);
    K.length > 100 && K.shift();
  }
  function ot() {
    if (C() && g.length) {
      g = [];
      N();
      return;
    }
    if (!K.length) return;
    [l, c, I, g] = K.pop();
    A &&
      ((ye = c),
      (Ee = l),
      ve(),
      (document.body.dataset.p = c),
      (U = Array.from(
        {
          length: c,
        },
        (t, a) => a,
      )),
      Qe());
    N();
  }
  function Ce(e, t = c) {
    if (e < 2 || e > 12 || t < 0 || t > 4 || (e === l && t === c)) return;
    const a = fe() > 0;
    $();
    l = e;
    c = t;
    A &&
      ((ye = c),
      (Ee = l),
      (U = Array.from(
        {
          length: c,
        },
        (n, i) => i,
      )),
      (document.body.dataset.p = c),
      Qe(),
      ve());
    I = Array(l).fill(-1);
    g = [];
    N();
    w("slice");
    a && re("已收回蛋糕，撤销可恢复刚才的分法");
  }
  function st() {
    (fe() || g.length) && $();
    I = Array(l).fill(-1);
    g = [];
    N();
    w("slice");
  }
  function oe(e) {
    e < 0 ||
      e >= l ||
      I[e] >= 0 ||
      (C() ? (g = g[0] === e ? [] : [e]) : ($(), g.includes(e) ? (g = g.filter((t) => t !== e)) : g.push(e)),
      N(),
      w("slice"));
  }
  function se(e) {
    let t = e.getBoundingClientRect();
    return [t.left + t.width / 2, t.top + t.height / 2];
  }
  function Je(e, t, a = false) {
    if (!e || !t || !de()) return;
    let n = document.createElement("div");
    n.className = "flying";
    n.innerHTML = Se();
    document.body.append(n);
    let i = n.animate(
      [
        {
          transform: "translate(" + e[0] + "px," + e[1] + "px) rotate(-18deg) scale(.9)",
        },
        {
          transform:
            "translate(" +
            (e[0] + t[0]) / 2 +
            "px," +
            ((e[1] + t[1]) / 2 - 55) +
            "px) rotate(6deg) scale(1.18)",
        },
        {
          transform: "translate(" + t[0] + "px," + t[1] + "px) scale(.46)",
          opacity: 0.7,
        },
      ],
      {
        duration: 330,
        easing: "ease-in-out",
      },
    );
    i.onfinish = i.oncancel = () => n.remove();
  }
  function de() {
    return (
      typeof document.body.animate == "function" && !matchMedia("(prefers-reduced-motion:reduce)").matches
    );
  }
  function Ue(e, t = g[0] ?? I.indexOf(-1), a = null) {
    if (!C() || e < 0 || e >= c) return;
    if (t < 0 || I[t] !== -1) {
      Z("蛋糕已分完，点 − 可以拿回一块。", "warn");
      return;
    }
    const n = a || se(M.querySelector('[data-i="' + t + '"]')),
      i = select('.friend[data-slot="' + e + '"]');
    g = [];
    $();
    I[t] = e;
    N();
    w("serve");
    Je(n, se(i.querySelector(".plate")));
    de() &&
      i.querySelector(".portrait").animate(
        [
          {
            transform: "translateY(0)",
          },
          {
            transform: "translateY(-8px) rotate(3deg)",
          },
          {
            transform: "translateY(0)",
          },
        ],
        {
          duration: 320,
        },
      );
  }
  function lt(e) {
    const t = I.lastIndexOf(e);
    t < 0 ||
      ((g = []),
      $(),
      (I[t] = -1),
      N(),
      w("tap"),
      Je(
        se(select('.friend[data-slot="' + e + '"] .plate')),
        se(M.querySelector('[data-i="' + t + '"]')),
        true,
      ));
  }
  function ue() {
    h &&
      (h.ghost && h.ghost.remove(),
      h.el.classList.remove("lifting"),
      M.hasPointerCapture(h.pointer) && M.releasePointerCapture(h.pointer),
      He(".over").forEach((e) => e.classList.remove("over")),
      (h = null));
  }
  function Re(e, t) {
    var a;
    return (a = document.elementFromPoint(e, t)) == null ? undefined : a.closest("[data-slot]");
  }
  M.addEventListener("pointerdown", (e) => {
    const t = e.target.closest("[data-i]");
    !t ||
      h ||
      e.button !== 0 ||
      (e.pointerType === "mouse" && e.preventDefault(),
      M.setPointerCapture(e.pointerId),
      (h = {
        el: t,
        i: +t.dataset.i,
        x: e.clientX,
        y: e.clientY,
        pointer: e.pointerId,
        ghost: null,
      }));
  });
  M.addEventListener("pointermove", (e) => {
    if (!h || h.pointer !== e.pointerId || !C()) return;
    const t = e.clientX,
      a = e.clientY;
    if (!h.ghost && Math.hypot(t - h.x, a - h.y) > 7) {
      let n = (h.ghost = document.createElement("div"));
      n.className = "ghost";
      n.innerHTML = Se();
      document.body.append(n);
      h.el.classList.add("lifting");
    }
    if (h.ghost) {
      h.ghost.style.transform = "translate(" + t + "px," + a + "px) rotate(-12deg)";
      let n = Re(t, a);
      He("[data-slot]").forEach((i) => i.classList.toggle("over", i === n));
    }
  });
  M.addEventListener("pointerup", (e) => {
    if (!h || e.pointerId !== h.pointer) return;
    let { i: t, ghost: a } = h,
      n = Re(e.clientX, e.clientY);
    ue();
    a ? (n ? Ue(+n.dataset.slot, t, [e.clientX, e.clientY]) : Z("拖到小伙伴的盘子上再松手吧！")) : oe(t);
  });
  for (let e of ["pointercancel", "lostpointercapture"])
    M.addEventListener(e, (t) => {
      (h == null ? undefined : h.pointer) === t.pointerId && ue();
    });
  M.addEventListener("keydown", (e) => {
    var n;
    const t = e.target.closest("[data-i]");
    if (!t || !["Enter", " "].includes(e.key)) return;
    e.preventDefault();
    let a = +t.dataset.i;
    oe(a);
    (n = M.querySelector('[data-i="' + a + '"]')) == null ||
      n.focus({
        preventScroll: true,
      });
  });
  const ke = [
      {
        pic: "straw",
        tag: "草莓",
        ice: ["#ffdfdd", "#ffadb9", "#ff819d"],
        edge: ["#ff92ab", "#f76e90", "#da4467"],
        jam: ["#f66370", "#da315b", "#ff6a77"],
      },
      {
        pic: "blue",
        tag: "蓝莓",
        ice: ["#f5e8ff", "#d4bafa", "#b09cea"],
        edge: ["#ceb2f6", "#a48be4", "#846ac2"],
        jam: ["#a078db", "#7751b4", "#c098f6"],
      },
      {
        pic: "mango",
        tag: "芒果",
        ice: ["#fff6c2", "#ffe483", "#ffc954"],
        edge: ["#ffd75e", "#ffb937", "#e6841e"],
        jam: ["#ffbc36", "#e37713", "#ffb539"],
      },
    ],
    D = Math.PI,
    le = Math.cos,
    v = Math.sin,
    X = 190,
    be = 0.704,
    te = 71,
    b = (e) => Math.round(e * 10) / 10,
    F = (e, t = X) => [b(t * le(e)), b(be * t * v(e))],
    R = ([e, t], a = 0) => b(e) + " " + b(t + a);
  function j(e, t, a = "") {
    let n = a === "r" ? "radialGradient" : "linearGradient",
      i =
        a === "r"
          ? 'cx="43%" cy="26%" r="80%"'
          : a === "v"
            ? 'x1="0%" x2="0%" y1="0%" y2="100%"'
            : a === "d"
              ? 'x1="30%" x2="90%" y1="0%" y2="90%"'
              : a === "s"
                ? 'x1="0%" x2="0%" y1="0%" y2="100%" gradientUnits="userSpaceOnUse"'
                : "";
    return (
      "<" +
      n +
      ' id="' +
      e +
      '" ' +
      i +
      ">" +
      t.map((s, o) => '<stop stop-color="' + s + '" offset="' + o / (t.length - 1) + '"/>').join("") +
      "</" +
      n +
      ">"
    );
  }
  function At(e) {
    return (
      "<defs>" +
      j("ceramic", ["#f4ffff", "#d3f2ef", "#a6dcdd", "#78bcc7"], "v") +
      j("ring", ["#a3dce0", "#ebfffa", "#fff", "#ebffff", "#a9dae0"]) +
      j("porcelain", ["#e6f5ec", "#fffffb", "#fcffff", "#e2f0e4"], "r") +
      j("sponge", ["#ffce76", "#ffdf96", "#ffcd71", "#f4ab50"]) +
      j("jam", e.jam) +
      j("frost", e.edge, "v") +
      j("cream", ["#ffe8bd", "#fffce6", "#ffe6b4"]) +
      '<radialGradient id="icing" gradientUnits="userSpaceOnUse" cx="-40" cy="-58" r="214" gradientTransform="scale(1 .93)"><stop stop-color="' +
      e.ice[0] +
      '"/><stop offset=".78" stop-color="' +
      e.ice[1] +
      '"/><stop offset=".96" stop-color="' +
      e.ice[1] +
      '"/><stop offset="1" stop-color="' +
      e.ice[2] +
      '"/></radialGradient><radialGradient id="shadow"><stop stop-color="#784526" stop-opacity=".45"/><stop offset=".76" stop-color="#9f5032" stop-opacity=".18"/><stop offset="1" stop-color="#914321" stop-opacity="0"/></radialGradient><pattern id="grain" width="19" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1.7" fill="#91521d" opacity=".2"/><circle cx="3" cy="5" r="1.3" fill="#ffefad" opacity=".42"/><circle cx="11" cy="10" r="1.1" fill="#d27726" opacity=".33"/><circle cx="16" cy="2" r="1" fill="#fff" opacity=".65"/></pattern></defs>'
    );
  }
  function S(e, t, a, n, i, s = "") {
    return (
      '<ellipse cx="' +
      b(e) +
      '" cy="' +
      b(t) +
      '" rx="' +
      b(a) +
      '" ry="' +
      b(n) +
      '" fill="' +
      i +
      '" ' +
      s +
      "/>"
    );
  }
  function ct() {
    let e =
      S(307, 257, 273, 176, "url(#shadow)") +
      S(300, 244, 246, 169, "url(#ceramic)", 'stroke="#91bbc0" stroke-width="2"') +
      S(300, 235, 247, 166, "url(#ring)", 'stroke="#fffdf0" stroke-width="4"') +
      S(300, 235, 234, 155, "url(#porcelain)", 'stroke="#b4e3e1" stroke-width="3"') +
      S(300, 235, 217, 147, "none", 'stroke="#e7e8dd" stroke-width="2"');
    for (let t = 0; t < 64; t++) {
      let a = (D * t) / 32;
      e += S(300 + 225 * le(a), 235 + 151 * v(a), 2.1, 1.4, "#75c5c7");
    }
    return e;
  }
  const G = (e, t, a = "") => '<path d="' + e + '" fill="' + t + '" ' + a + "/>";
  function Y(e, t, a, n, i = "") {
    let s =
      "M" +
      e.map((o) => R(o, t)).join("L") +
      "L" +
      e
        .slice()
        .reverse()
        .map((o) => R(o, a))
        .join("L") +
      "Z";
    return G(s, n, i);
  }
  function Ie(e, t) {
    let a = Y(e, 0, te, "url(#sponge)", 'stroke="#da8a42" stroke-width="1.5"');
    if (
      ((a += Y(e, 8, te - 1, "url(#grain)")),
      (a += Y(e, 34, 49, "url(#cream)") + Y(e, 33, 40, "url(#jam)")),
      (a += Y(e, 49, 52, "#b76f27", 'opacity=".19"')),
      (a += Y(e, te - 5, te, "#c96d31", 'opacity=".26"')),
      t)
    ) {
      const n = e.map(([s, o], f) => {
        let E = f / (e.length - 1);
        return [
          s,
          o +
            11 +
            9 * Math.pow(v(E * D * Math.max(2, Math.round((e.length - 1) / 7))), 4) * (1 + 0.49 * v(E * 19)),
        ];
      });
      let i =
        "M" +
        e.map((s) => R(s, -0.1)).join("L") +
        "L" +
        n
          .slice()
          .reverse()
          .map((s) => R(s))
          .join("L") +
        "Z";
      a +=
        G(i, "#c77030", 'opacity=".32" transform="translate(0 3)"') +
        G(i, "url(#frost)") +
        Y(e, 0, 2, "#fff", 'opacity=".38"');
    } else a += Y(e, 0, 11, "url(#frost)");
    return a;
  }
  function ft(e, t, a, n) {
    const i = (e + t) / 2;
    let s = "";
    for (let o = 0; o < 6; o++) {
      let f = e + (t - e) * [0.15, 0.85, 0.32, 0.62, 0.76, 0.2][o],
        E = [0.78, 0.68, 0.29, 0.87, 0.35, 0.47][o],
        [k, B] = F(f, X * E),
        O = ["#fff7d2", "#fffdf3", "#fff", "#f26677", "#ffd352", "#fff"][o];
      o === 1 || o === 3 || o === 5
        ? (s += S(k + 1, B + 2.5, 3.2, 2, "#d16f68", 'opacity=".4"') + S(k, B, 3.3, 2.5, O))
        : (s +=
            '<rect x="' +
            k +
            '" y="' +
            B +
            '" width="8" height="3.6" rx="1.8" transform="rotate(' +
            ((o * 77 + a * 109) % 180) +
            " " +
            k +
            " " +
            B +
            ')" fill="' +
            O +
            '"/>');
    }
    return s;
  }
  function dt(e, t, a, n) {
    let i = (e * 2 * D) / t - D / 2,
      s = ((e + 1) * 2 * D) / t - D / 2,
      o = (i + s) / 2,
      f = F(i),
      E = F(s),
      k = "M0 0L" + R(f) + "A190 " + b(X * be) + " 0 0 1 " + R(E) + "Z",
      B = G(k, "#88492a", 'transform="translate(2 75)" stroke="#88492a" stroke-width="7" opacity=".24"');
    f[0] < -0.01 && (B += Ie([[0, 0], f], false));
    E[0] > 0.01 && (B += Ie([E, [0, 0]], false));
    let O = Math.max(i, 0),
      ge = Math.min(s, D);
    if (ge > O) {
      let ee = Math.max(14, Math.ceil(44 * (ge - O))),
        me = Array.from(
          {
            length: ee + 1,
          },
          (bt, _e) => F(O + ((ge - O) * _e) / ee),
        );
      B += Ie(me, true);
    }
    B += G(k, "url(#icing)", 'stroke="#c66058" stroke-width="1" stroke-linejoin="round"');
    B += G(
      k,
      "none",
      'transform="scale(.985)" stroke="#fff" stroke-width="3.6" stroke-opacity=".64" stroke-linejoin="round"',
    );
    B += ft(i, s, e, t);
    let [he, pe] = F(o, X * (t > 8 ? 0.718 : t === 2 ? 0.51 : 0.655)),
      H = t > 10 ? 77 : t > 8 ? 89 : t > 6 ? 103 : t > 4 ? 113 : 123;
    t >= 9 && v(o) > 0.3 && (H -= 6);
    let ze = le(o) * 11 + 7;
    if (
      ((B +=
        S(he + 3, pe + 3, H * 0.43, H * 0.215, "url(#shadow)") +
        '<image x="' +
        b(he - H * 0.5) +
        '" y="' +
        b(pe - H * 0.74) +
        '" width="' +
        H +
        '" height="' +
        H +
        '" transform="rotate(' +
        b(ze) +
        " " +
        he +
        " " +
        pe +
        ')" href="' +
        De(a.pic) +
        '"/>'),
      n)
    ) {
      let [ee, me] = F(o, X * 0.41);
      B +=
        G(k, "#fff6ab", 'fill-opacity=".17" stroke="#ff9a1d" stroke-width="6" stroke-linejoin="round"') +
        '<g transform="translate(' +
        ee +
        "," +
        me +
        ')"><circle cy="2" r="17" fill="#99421f" opacity=".26"/><circle r="16" fill="#1bab83" stroke="white" stroke-width="3"/><path d="M-7 0-2 5 7-5" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/></g>';
    }
    let Le = n ? Math.min(17, 9 / v(D / t)) : 2.2 / v(D / t),
      Ze = b(le(o) * Le),
      Ve = b(v(o) * Le * be - (n ? 4 : 0));
    return (
      '<g data-i="' +
      e +
      '" class="slice' +
      (n ? " chosen" : "") +
      '" role="button" aria-label="第 ' +
      (e + 1) +
      ' 块蛋糕" aria-pressed="' +
      n +
      '" tabindex="0" transform="translate(' +
      Ze +
      " " +
      Ve +
      ')">' +
      B +
      "</g>"
    );
  }
  function Se() {
    if (!P) return J("logo");
    const e = ke[P];
    return (
      '<svg aria-hidden="true" viewBox="0 0 90 100"><g stroke="#cc8b54" stroke-width="1"><path fill="#ffd384" d="M6 54 83 36V80L6 97Z"/><path fill="#fffcda" d="M6 66 83 49V60L6 77Z"/></g><path fill="' +
      e.jam[1] +
      '" d="M6 64 83 47V53L6 70ZM6 82 83 65V70L6 87Z"/><path fill="' +
      e.edge[1] +
      '" d="M6 54 83 36V45L6 62Z"/><path fill="' +
      e.ice[1] +
      '" d="M6 54 55 20Q83 22 83 36Z"/><image href="' +
      De(e.pic) +
      '" x="24" y="0" width="50" height="50"/></svg>'
    );
  }
  function ut(e) {
    return Array.from(
      {
        length: e,
      },
      (t, a) => {
        const n = e > 6 && a >= 6 ? 1 : 0,
          i = n ? e - 6 : Math.min(6, e),
          s = i > 4 ? 0.7 : i === 4 ? 0.83 : 1,
          o = e > 6 ? 0.58 : s;
        return (
          '<span style="--p:' +
          (a - n * 6 - (i - 1) / 2) +
          ";--scale:" +
          o +
          ";--base:" +
          (e > 6 ? (n ? 0 : 46) : 22) +
          '%">' +
          Se() +
          "</span>"
        );
      },
    ).join("");
  }
  function gt(e, t, a, n) {
    const i = select("#cake");
    let s = At(n) + ct(),
      o = Array.from(
        {
          length: e,
        },
        (f, E) => E,
      ).sort((f, E) => v(((f + 0.5) * D * 2) / e - D / 2) - v(((E + 0.5) * D * 2) / e - D / 2));
    s += '<g transform="translate(300 164)">';
    for (let f of o) t[f] < 0 && (s += dt(f, e, n, a.includes(f)));
    i.innerHTML = s + "</g>";
    select("#empty").hidden = t.some((f) => f < 0);
  }
  function ht() {
    if (!de()) return;
    const e = select("#confetti");
    for (let t = 0; t < 32; t++) {
      const a = document.createElement("b");
      a.style.background = ["#fe8a9d", "#ffcf4c", "#7edcb3", "#acc9ff", "#c5a1ed"][t % 5];
      a.style.left = t * 3.1 + "%";
      e.append(a);
      a.animate(
        [
          {
            transform: "translate(0, -5vh)",
          },
          {
            transform:
              "translate(" + (Math.random() * 160 - 80) + "px,110vh) rotate(" + (t % 2 ? 570 : -645) + "deg)",
          },
        ],
        {
          duration: 1300 + Math.random() * 1e3,
          delay: Math.random() * 520,
          fill: "both",
        },
      ).onfinish = () => a.remove();
    }
  }
  function V(e, t) {
    return '<button class="primary" data-do="' + e + '">' + t + p("right") + "</button>";
  }
  function pt(e) {
    const t = u === 39 && !A,
      a = A ? "分得一样多！" : m.size === 40 ? "集齐 40 颗星啦！" : "答对啦！";
    let n = A ? V("close", "继续练习") : V(t ? "results" : "next", t ? "看看成绩" : "下一关");
    _(
      a,
      '<div class="result">' +
        p("star") +
        "<h3>" +
        (A ? "分享成功" : "第 " + (u + 1) + " 关完成") +
        "</h3><p>" +
        Me(e) +
        '</p><div class="bottomBtns"><button class="small" data-do="redo">再试一次</button>' +
        n +
        "</div></div>",
    );
    ht();
    w(!A && ((u + 1) % 8 === 0 || m.size === 40) ? "medal" : "win");
  }
  function mt() {
    let e = "";
    if (C()) {
      let t = Fe(),
        a = l - fe();
      A && l % c !== 0
        ? (e =
            l +
            " 块不能刚好平分给 " +
            c +
            " 位，试试 " +
            (Math.floor(l / c) === 0 ? c : Math.floor(l / c) * c) +
            " 块。")
        : !A && d.g === 1 && l !== d.n
          ? (e = "切的块数" + (l < d.n ? "不够" : "太多") + "啦，再算算 " + d.p + " × " + d.a + "。")
          : a > 0
            ? (e = "还有 " + a + " 块没分，继续分给小伙伴吧。")
            : new Set(t).size > 1 && (e = "分得还不一样多。点 − 拿回，再分给较少的小伙伴。");
    } else
      g.length !== d.a &&
        (e = "你选了 " + g.length + " 块，" + (g.length < d.a ? "还少了" : "有点多") + "，再试一次吧！");
    if (e) {
      A || (z.add(u), ae());
      Z(e, "warn");
      w("oops");
      de() &&
        select("#check").animate(
          [
            {
              transform: "translateX(0)",
            },
            {
              transform: "translateX(-5px)",
            },
            {
              transform: "translateX(5px)",
            },
            {
              transform: "translateX(0)",
            },
          ],
          {
            duration: 240,
          },
        );
      return;
    }
    A || (m.add(u), z.delete(u), ae(), qe());
    pt(A ? l + " ÷ " + c + " = " + l / c + "，每人分到 " + l / c + " 块，占整个蛋糕的 1/" + c + "。" : d.e);
  }
  function It() {
    let e = A
        ? l % c === 0
          ? "从左往右，每人分一块，再从头开始。一轮可以分掉 " + c + " 块。"
          : "现在有 " + l + " 块，分给 " + c + " 位小伙伴会有剩余。试试把蛋糕切成 " + c * 2 + " 块。"
        : d.h,
      t = at()
        ? "点击蛋糕上的小块，再点一次就可以取消选择。"
        : ne()
          ? "用蛋糕下方的 − 或 ＋ 调整块数，点一下小伙伴就能送给它一块。"
          : "试着把蛋糕拖到小伙伴面前，也可以直接点小伙伴。";
    _(
      "小熊提示",
      '<div class="idea">' +
        J("chef") +
        "<p>" +
        Me(e) +
        '</p></div><p class="muted">' +
        t +
        "</p>" +
        V("close", "我来试试"),
    );
  }
  function Xe(e = "all") {
    tt = e;
    let t =
        '<div class="mapTabs"><button data-tab="all" aria-pressed="' +
        (e === "all") +
        '">全部关卡 · ' +
        m.size +
        '/40</button><button data-tab="redo" aria-pressed="' +
        (e === "redo") +
        '">再练一次 · ' +
        z.size +
        "</button></div>",
      a = "";
    for (let n = 0; n < 5; n++) {
      let i = "",
        s = 0;
      for (let o = 0; o < 8; o++) {
        let f = n * 8 + o;
        m.has(f) && s++;
        !(e === "redo" && !z.has(f)) &&
          (i +=
            '<button data-level="' +
            f +
            '" aria-label="第 ' +
            (f + 1) +
            ' 关" class="' +
            (m.has(f) ? "gold " : "") +
            (u === f && !A ? "current" : "") +
            '">' +
            (m.has(f) ? p("star") : "") +
            (f + 1) +
            "</button>");
      }
      i &&
        (a +=
          '<div class="mapGroup"><h3>' +
          J(ke[n % 3].pic) +
          Ke[n] +
          "<small>" +
          s +
          ' / 8</small></h3><div class="levels">' +
          i +
          "</div></div>");
    }
    _(
      "关卡地图",
      t +
        (a ||
          '<div class="blank">' +
            J("chef") +
            "<b>没有待练习的题目</b><p>答错过的题目会出现在这里，答对后自动移除。</p></div>"),
    );
  }
  function Ne() {
    let e = m.size,
      t = ce.findIndex((a, n) => !m.has(n));
    _(
      "我的星星",
      '<div class="result">' +
        p("star") +
        "<h3>已收集 " +
        e +
        " / 40 颗星</h3><p>" +
        (e === 40
          ? "五个主题全部完成！到自由练习里，自己出一道分蛋糕的题吧。"
          : "每过一关就能点亮一颗星。点击下面的按钮继续挑战。") +
        "</p>" +
        V(t < 0 ? "free" : "first", t < 0 ? "自由练习" : "前往第 " + (t + 1) + " 关") +
        "</div>",
    );
  }
  function Bt() {
    _(
      "玩法说明",
      "<article><h3>把蛋糕分给小伙伴</h3><p>按住一块蛋糕，拖到小伙伴那里。也可以直接点小伙伴，或者点 ＋ 送一块、点 − 拿回一块。平均分要让大家一样多，而且正好分完。</p><h3>自己切蛋糕</h3><p>第 9～16 关和自由练习可以调节切块数。改动块数或人数时会收回已分的蛋糕，点撤销可以恢复。</p><h3>认识分数</h3><p>第 17～40 关直接点蛋糕选取。比如把整个蛋糕平均切成 4 块，选 3 块就表示四分之三。再点一次可以取消选取。</p><h3>星星与读题</h3><p>点听题播放中文语音。右上的喇叭控制音效。每关最多点亮一颗星，答错的题目可以在关卡地图里再练。关卡与星星保存在当前浏览器。</p></article>" +
        V("close", "知道了"),
    );
  }
  function W(e, t = false) {
    Pe(e, t);
    window.scrollTo(0, 0);
  }
  const Ct = {
    free: () => W(u, !A),
    sound: () => {
      Q = !Q;
      Te();
      ae();
      Q && w();
      re(Q ? "音效已开启" : "音效已关闭");
    },
    map: () => Xe(),
    help: Bt,
    read: nt,
    hint: It,
    reset: st,
    undo: ot,
    less: () => Ce(l - 1),
    more: () => Ce(l + 1),
    check: mt,
    close: we,
    redo: () => W(u, A),
    results: Ne,
    next: () => {
      u === 39 ? Ne() : W(u + 1);
    },
    prev: () => W(u - 1),
    first: () => W(ce.findIndex((e, t) => !m.has(t))),
    pick: () => oe(I.findIndex((e, t) => !g.includes(t))),
    unpick: () => oe(g[g.length - 1]),
  };
  let Ae = null;
  document.addEventListener(
    "touchstart",
    (e) => {
      const t = e.target.closest("button"),
        a = e.touches[0];
      Ae =
        e.touches.length === 1 && t && !t.disabled
          ? {
              b: t,
              x: a.clientX,
              y: a.clientY,
            }
          : null;
    },
    {
      passive: true,
    },
  );
  document.addEventListener("touchcancel", () => (Ae = null), {
    passive: true,
  });
  document.addEventListener(
    "touchend",
    (e) => {
      const t = Ae;
      if (((Ae = null), !t || !e.cancelable || e.touches.length)) return;
      const a = e.changedTouches[0];
      Math.hypot(a.clientX - t.x, a.clientY - t.y) > 12 ||
        !t.b.contains(document.elementFromPoint(a.clientX, a.clientY)) ||
        (e.preventDefault(), t.b.click());
    },
    {
      passive: false,
    },
  );
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const { do: a, level: n, serve: i, take: s, p: o, tab: f } = t.dataset;
    if (a) {
      ["sound", "check", "read", "reset", "more", "less", "pick", "unpick"].includes(a) || w();
      Ct[a]();
      return;
    }
    i !== undefined && Ue(+i);
    s !== undefined && lt(+s);
    o !== undefined && Ce(l, +o);
    n !== undefined && (w(), W(+n));
    f && (w(), Xe(f));
  });
  document.addEventListener("keydown", (e) => {
    !x.open && e.key === "Escape" && h && ue();
  });
  Te();
  Pe(u);
})();
