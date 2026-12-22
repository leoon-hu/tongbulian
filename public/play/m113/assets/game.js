(() => {
  const y = (() => {
      function e(n) {
        let o = 0;
        for (const r of n) {
          if (!Number.isSafeInteger(r) || r < 0) throw new RangeError("数量须为非负整数。");
          if (((o += r), !Number.isSafeInteger(o))) throw new RangeError("合计不能超过安全整数范围。");
        }
        return o;
      }
      function t(n, o) {
        const r = e(n);
        if (!r) throw new RangeError("请至少保留一种可能的结果。");
        if (!Number.isSafeInteger(o) || o < 0) throw new RangeError("次数须为非负整数。");
        const d = new Array(o);
        if (!o) return d;
        let S = 0;
        const z = Array.from(n, (w) => (S += w)),
          B = r > 2 ** 32,
          O = B ? 2 ** 53 : 2 ** 32,
          h = O - (O % r),
          E = B ? 2 : 1,
          X = new Uint32Array(Math.min(o, 4096) * E);
        let U = typeof crypto < "u" && crypto && crypto.getRandomValues ? crypto : null,
          Y = 0;
        for (; Y < o;) {
          const w = o - Y >= X.length / E ? X : X.subarray(0, (o - Y) * E);
          if (U)
            try {
              U.getRandomValues(w);
            } catch {
              U = null;
            }
          if (!U) for (let k = 0; k < w.length; k++) w[k] = Math.floor(Math.random() * 4294967296);
          for (let k = 0; k < w.length; k += E) {
            const oe = B ? (w[k] >>> 11) * 4294967296 + w[k + 1] : w[k];
            if (oe >= h) continue;
            const ye = oe % r;
            let Z = 0;
            for (; z[Z] <= ye;) Z++;
            d[Y++] = Z;
          }
        }
        return d;
      }
      function a(n, o) {
        if (!o) return "—";
        let r = n,
          d = o;
        for (; d;) [r, d] = [d, r % d];
        return r === o ? String(n / o) : n / r + "/" + o / r;
      }
      function s(n, o) {
        return o
          ? n > 0 && n * 1e3 < o
            ? "<0.1%"
            : n < o && (o - n) * 1e3 < o
              ? ">99.9%"
              : Math.round((n * 1e3) / o) / 10 + "%"
          : "—";
      }
      function i(n, o) {
        const r = e(n),
          d = e(o);
        if (!r || n.length !== o.length) throw new RangeError("实验设置与记录不匹配。");
        return Array.from(n, (S, z) => ({
          count: o[z],
          prob: a(S, r),
          expected: s(S, r),
          actual: s(o[z], d),
          rate: d ? o[z] / d : 0,
        }));
      }
      return {
        pick: (n) => t(n, 1)[0],
        indices: t,
        fraction: a,
        percent: s,
        summary: i,
      };
    })(),
    getById = (e) => document.getElementById(e),
    m = getById("pop"),
    q = getById("bench"),
    re = getById("results"),
    we = (e) => "./assets/" + e + ".webp",
    de = (e) => "./audio/" + e + ".mp3",
    ke = [
      {
        kind: "coin",
        q: "抛一枚公平硬币，哪一面更容易朝上？",
        options: ["正面", "反面", "一样容易"],
        answer: 2,
        why: "公平硬币的正面和反面朝上的机会相同。",
      },
      {
        kind: "coin",
        q: "抛一次公平硬币，正面朝上的概率是多少？",
        options: ["1/2", "1/3", "1"],
        answer: 0,
        why: "两种结果的机会相同，其中一种是正面朝上，所以概率是 1/2。",
      },
      {
        kind: "coin",
        q: "小雨抛了 8 次公平硬币，正面朝上 6 次。这组实验中正面朝上的频率是多少？",
        options: ["1/2", "3/4", "1/4"],
        answer: 1,
        why: "频率要用实际次数来算。8 次中有 6 次正面朝上，6/8 化简后是 3/4。",
      },
      {
        kind: "coin",
        q: "抛 10 次公平硬币，怎样判断“恰好有 5 次正面朝上”这件事？",
        options: ["一定发生", "不可能发生", "可能发生"],
        answer: 2,
        why: "正面朝上的概率是 1/2。10 次里可能恰好出现 5 次正面，也可能更多或更少。",
      },
      {
        kind: "coin",
        q: "一枚公平硬币连续 4 次正面朝上。再抛一次，反面朝上的概率是多少？",
        options: ["1", "1/2", "1/4"],
        answer: 1,
        why: "每次抛硬币相互独立。前面连续出现正面，下一次反面朝上的概率仍是 1/2。",
      },
      {
        kind: "coin",
        q: "连续抛两次公平硬币，两次都是反面朝上的概率是多少？",
        options: ["1/4", "1/2", "3/4"],
        answer: 0,
        why: "正正、正反、反正、反反，四种顺序机会相同。只有反反符合要求，所以概率是 1/4。",
      },
      {
        kind: "dice",
        q: "掷一次点数为 1 到 6 的公平骰子，哪个点数不可能出现？",
        options: ["1 点", "7 点", "6 点"],
        answer: 1,
        why: "骰子的六个面上只有 1、2、3、4、5、6，没有 7 点。",
      },
      {
        kind: "dice",
        q: "掷一次点数为 1 到 6 的公平骰子，掷出 4 点的概率是多少？",
        options: ["1/4", "1/2", "1/6"],
        answer: 2,
        why: "六个面朝上的机会相同，只有一个面是 4 点，概率是 1/6。",
      },
      {
        kind: "dice",
        q: "掷一次点数为 1 到 6 的公平骰子，点数大于 4 的概率是多少？",
        options: ["1/3", "1/2", "2/3"],
        answer: 0,
        why: "大于 4 的只有 5 和 6。六种结果中有两种符合，2/6 化简后是 1/3。",
      },
      {
        kind: "dice",
        q: "掷一次点数为 1 到 6 的公平骰子。奇数小林赢，偶数小安赢。谁更容易赢？",
        options: ["小林", "机会相同", "小安"],
        answer: 1,
        why: "奇数有 1、3、5，偶数有 2、4、6。双方各有三种获胜的点数，游戏公平。",
      },
      {
        kind: "dice",
        q: "公平骰子有 1 到 6 点。掷了 30 次，有 3 次是 6 点。6 点的频率与理论概率相比怎样？",
        options: ["频率更低", "两者相等", "频率更高"],
        answer: 0,
        why: "实际频率是 3/30，理论概率是 1/6，也就是 5/30。3/30 小于 5/30。",
      },
      {
        kind: "dice",
        q: "同时掷一红一蓝两枚公平骰子，点数都是 1 到 6。两枚点数的和更容易是 2 还是 7？",
        options: ["一样容易", "和为 2", "和为 7"],
        answer: 2,
        why: "和为 2 只有 1 加 1。和为 7 有 1 加 6、2 加 5、3 加 4，交换红蓝点数还有三种，所以更容易。",
      },
      {
        kind: "balls",
        q: "袋中有大小相同的红球 5 个、黄球 2 个、蓝球 1 个。摇匀后随机摸一个，最容易摸到哪种颜色？",
        options: ["红色", "黄色", "蓝色"],
        answer: 0,
        why: "每个球被摸到的机会相同。红球有 5 个，数量最多，所以最容易摸到红球。",
      },
      {
        kind: "balls",
        q: "袋中只有大小相同的红球 3 个、蓝球 2 个。摇匀后随机摸一个，摸到黄球的概率是多少？",
        options: ["1/5", "1/2", "0"],
        answer: 2,
        why: "袋中一个黄球也没有，摸到黄球是不可能事件，概率为 0。",
      },
      {
        kind: "balls",
        q: "袋中有大小相同的红球 2 个、黄球和蓝球各 1 个。摇匀后随机摸一个，摸到黄球的概率是多少？",
        options: ["1/3", "1/4", "1/2"],
        answer: 1,
        why: "袋中有 4 个球，其中 1 个黄球。每个球机会相同，所以摸到黄球的概率是 1/4。",
      },
      {
        kind: "balls",
        q: "袋中有大小相同的红球 3 个、黄球 2 个、蓝球 1 个。摇匀后随机摸一个，摸到红球和摸到非红球，哪个更容易？",
        options: ["一样容易", "摸到红球", "摸到非红球"],
        answer: 0,
        why: "黄球和蓝球都是非红球，合起来有 3 个，与红球一样多，两种结果的概率都是 1/2。",
      },
      {
        kind: "balls",
        q: "袋中有大小相同的红球 1 个、黄球 2 个、蓝球 3 个。摸到一个黄球后放回，摇匀再随机摸一个，摸到黄球的概率是多少？",
        options: ["1/5", "1/3", "1/2"],
        answer: 1,
        why: "放回后袋中仍有 6 个球，黄球仍有 2 个。再次摸到黄球的概率是 2/6，也就是 1/3。",
      },
      {
        kind: "balls",
        q: "球都一样大。袋中有 2 个红球、1 个黄球和 3 个蓝球。要让随机摸到红球的概率变成 1/2，应再放几个红球？",
        options: ["1 个", "4 个", "2 个"],
        answer: 2,
        why: "非红球一共有 4 个。要让红球占一半，红球也要有 4 个。已有 2 个，再加 2 个就够了。",
      },
      {
        kind: "spinner",
        q: "公平转盘等分成红、黄、蓝、绿四个区域。转一次，指针一定会落在哪个范围内？",
        options: ["红色区域", "四种颜色之一", "蓝色区域"],
        answer: 1,
        why: "整个盘面都由这四种颜色组成，所以结果一定是其中一种颜色。",
      },
      {
        kind: "spinner",
        q: "公平转盘分成 8 个相等的小格，红色占 4 格，黄色占 2 格，蓝色和绿色各占 1 格。转一次最容易停在哪种颜色？",
        options: ["红色", "黄色", "绿色"],
        answer: 0,
        why: "每格机会相同。红色占 4 格，比其他每种颜色占的格数都多。",
      },
      {
        kind: "spinner",
        q: "公平转盘分成 8 个相等的小格，红、黄各 1 格，蓝 2 格，绿 4 格。转一次停在黄色或蓝色的概率是多少？",
        options: ["1/8", "1/4", "3/8"],
        answer: 2,
        why: "黄色有 1 格，蓝色有 2 格，合起来是 3 格。总共 8 格，所以概率是 3/8。",
      },
      {
        kind: "spinner",
        q: "公平转盘等分成红、黄、蓝、绿四个区域。转了 20 次，停在红色 6 次。下次停在红色的理论概率是多少？",
        options: ["3/10", "1/2", "1/4"],
        answer: 2,
        why: "6/20 是前 20 次的实验频率。红色仍占整个盘面的 1/4，下一次停在红色的概率仍是 1/4。",
      },
      {
        kind: "spinner",
        q: "公平转盘分成 12 个相等的小格，红 4 格、黄 2 格、蓝 3 格、绿 3 格。怎样把颜色分给两人，双方胜算相同？",
        options: ["红黄对蓝绿", "红蓝对黄绿", "红绿对黄蓝"],
        answer: 0,
        why: "红黄合起来有 6 格，蓝绿合起来也有 6 格。另外两种分法都是一方 7 格、另一方 5 格。",
      },
      {
        kind: "spinner",
        q: "公平转盘等分成红、黄、蓝、绿四个区域。独立转两次，两次停在不同颜色的概率是多少？",
        options: ["1/4", "3/4", "1/2"],
        answer: 1,
        why: "无论第一次停在哪种颜色，第二次都有三种颜色与它不同。四种颜色机会相同，所以概率是 3/4。",
      },
    ],
    ue = {
      coin: "抛一枚公平的硬币，正面朝上和反面朝上的概率，都是二分之一。",
      dice: "掷一枚公平的六面骰子，从一点到六点，每个点数出现的概率，都是六分之一。",
      balls: "这些彩球大小相同。每次摸完，把球放回去，再摇匀。一种颜色的球越多，就越容易摸到这种颜色。",
      spinner: "转盘上有四种颜色。一种颜色占的区域越大，指针停在这个区域的机会就越大。",
      frequency: "用某个结果出现的次数，除以实验的总次数，就得到了这个结果出现的频率。",
      chance: "掷一枚六面骰子，点数一定小于七，可能是三，不可能是八。",
      many: "实验次数越多，频率通常越接近概率。但每增加一次实验，频率不一定都更接近概率。",
      independent: "即使已经连续抛出三次正面，再抛一次公平的硬币，正面和反面朝上的概率仍然各是一半。",
    },
    Me = {
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14m0 3v.1",
      close: "M5 5l14 14M19 5 5 19",
      next: "M4 12h16m-6-7 7 7-7 7",
      check: "M4 12l5 5L20 6",
      more: "M9 5l7 7-7 7",
      bulb: "M9 18h6q0-2 2-4a7 7 0 1 0-10 0q2 2 2 4M10 21h4M10 12l2 2 2-2M12 14v4",
      pause: "M8 5v14m8-14v14",
      play: "M6 4l13 8-13 8z",
      plus: "M4 12h16M12 4v16",
      minus: "M4 12h16",
      adjust: "M3 7h5m4 0h9M3 17h9m4 0h5M8 4h4v6H8zm4 10h4v6h-4z",
      book: "M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1ZM12 5v16",
      stats: "M4 20v-8h3v8zm7 0V5h3v15zm7 0V9h3v11z",
      again: "M3 4v6h6M3.5 10a9 9 0 1 1 .5 6",
      cup: "M6 3h12v6a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 16v5M7 21h10",
      trend: "M3 4v16h18M6 15l5-6 4 3 6-8m-5 0h5v5",
      save: "M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5",
    },
    p = (e) => `<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${Me[e]}"/></svg>`,
    c = (e, t, a = "", s = "") => `<button type="button" data-a="${e}" class="${a}" ${s}>${t}</button>`;
  const te = (e, t = "听讲解") => c("play:" + e, p("sound"), "listen", `aria-label="${t}" title="${t}"`),
    se = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (a, s) => t(s),
      ).join(""),
    K = (e) => `<img src="${we(e)}" draggable="false" alt="">`,
    L = (e) => e.reduce((t, a) => t + a, 0),
    Q = ["#f85c75", "#ffbf2f", "#428cff", "#1ec694"],
    H = [
      {
        key: "coin",
        title: "抛硬币",
        verb: "抛",
        labels: ["正面", "反面"],
        colors: ["#ffa417", "#5789f7"],
        base: [1, 1],
      },
      {
        key: "dice",
        title: "掷骰子",
        verb: "掷",
        labels: ["1 点", "2 点", "3 点", "4 点", "5 点", "6 点"],
        colors: ["#fb596c", "#548bff", "#8868ed", "#ee8c26", "#22b59e", "#3973d8"],
        base: [1, 1, 1, 1, 1, 1],
      },
      {
        key: "balls",
        title: "摸彩球",
        verb: "摸",
        labels: ["红球", "黄球", "蓝球"],
        colors: Q,
        base: [3, 2, 1],
      },
      {
        key: "spinner",
        title: "转转盘",
        verb: "转",
        labels: ["红色", "黄色", "蓝色", "绿色"],
        colors: Q,
        base: [4, 2, 1, 1],
      },
    ],
    qe = [
      "硬币的两面机会相同，抛 10 次却不一定正好一面 5 次。",
      "每个点数机会相同。试试看，掷 100 次后哪个点数出现最多？",
      "摸完放回再摇匀。试着改变红球的数量，摸到红球的概率会怎么变？",
      "每一小格的机会相同。某种颜色占的格子越多，停在那里的机会越大。",
    ],
    xe = ["公平硬币", "公平骰子", "摸完放回", "等分转盘"],
    pe = "chance.cat.1",
    f = {
      sound: true,
      best: [0, 0, 0, 0],
      finished: [0, 0, 0, 0],
    };
  let V = true;
  try {
    const e = JSON.parse(localStorage.getItem(pe));
    e &&
      typeof e.sound == "boolean" &&
      [e.best, e.finished].every(
        (t) => Array.isArray(t) && t.length === 4 && t.every((a) => Number.isSafeInteger(a) && a >= 0),
      ) &&
      Object.assign(f, {
        sound: e.sound,
        best: e.best,
        finished: e.finished,
      });
  } catch {
    V = false;
  }
  function ne() {
    try {
      localStorage.setItem(pe, JSON.stringify(f));
      V = true;
    } catch {
      V = false;
    }
  }
  let l = 0,
    le = 0,
    M = null;
  const T = new Audio(),
    R = new Audio();
  function ae() {
    const e = getById("sound");
    e.innerHTML = p(f.sound ? "sound" : "mute");
    e.title = f.sound ? "关闭声音" : "开启声音";
    e.setAttribute("aria-label", e.title);
    e.setAttribute("aria-pressed", String(f.sound));
  }
  function he(e) {
    clearTimeout(le);
    getById("notice").textContent = e;
    getById("notice").classList.add("on");
    le = setTimeout(() => getById("notice").classList.remove("on"), 1700);
  }
  function x() {
    T.pause();
    T.onended = T.onerror = null;
    M &&
      ((M.innerHTML = p("sound")),
      M.classList.remove("playing"),
      M.setAttribute("aria-label", M.title),
      (M = null));
  }
  function C(e = "tap") {
    f.sound && ((R.volume = 0.52), (R.src = de("fx" + e)), R.play().catch(() => {}));
  }
  function je(e, t) {
    const a = M === t;
    if ((x(), R.pause(), a)) return;
    f.sound || ((f.sound = true), ne(), ae());
    M = t;
    t.classList.add("playing");
    t.innerHTML = p("pause");
    t.setAttribute("aria-label", "停止朗读");
    function s() {
      M === t && (x(), he("播放未成功，请再试一次。"));
    }
    T.onended = x;
    T.onerror = s;
    T.src = de(e);
    T.play().catch(s);
  }
  function A(e, t) {
    x();
    const a = !m.hasAttribute("open");
    m.innerHTML = `<div class="head"><h2 id="caption">${e}</h2>${c("close", p("close"), "close", 'aria-label="关闭"')}</div>${t}`;
    a &&
      (document.body.classList.add("lock"),
      m.showModal ? m.showModal() : (m.setAttribute("open", ""), document.body.classList.add("old")));
    m.scrollTop = 0;
  }
  function F() {
    x();
    m.close && m.open ? m.close() : m.removeAttribute("open");
    m.innerHTML = "";
    document.body.classList.remove("lock", "old");
  }
  function W(e) {
    return {
      w: e.slice(),
      counts: e.map(() => 0),
      all: [],
      guess: -1,
      last: -1,
      msg: "",
      angle: 0,
    };
  }
  const _ = H.map((e) => W(e.base)),
    u = () => _[l],
    g = () => H[l],
    Le = ["5", "19", "159", "1379", "13579", "134679"],
    fe = (e) =>
      `<span class="pips p${e}">${[...Le[e]].map((t) => `<b style="grid-area:${1 + Math.floor((+t - 1) / 3)} / ${1 + ((+t - 1) % 3)}"></b>`).join("")}</span>`,
    N = (e, t = "") => `<i class="ball c${e}" style="${t}"></i>`;
  function I(e, t = 0) {
    return `<span class="symbol">${e === 0 ? K(t ? "moon" : "sun") : e === 1 ? fe(t) : N(t)}</span>`;
  }
  const me = [
    I(0),
    I(1, 4),
    `<span class="cluster">${N(2) + N(1) + N(0)}</span>`,
    '<span class="slice"></span>',
  ];
  function Ae() {
    getById("tabs").innerHTML = H.map((e, t) =>
      c("tab:" + t, me[t] + e.title, "", 'aria-pressed="' + (l === t) + '"'),
    ).join("");
  }
  let j = null,
    be;
  function ze(e) {
    return `<div class="jump"><div class="coin" id="device" style="--face:${e === 1 ? 180 : 0}deg">
 ${se(9, (t) => `<i class="rim" style="transform:translateZ(${t - 4}px)"></i>`)}
 ${K("sun") + K("moon")}</div></div>`;
  }
  const Ee = [
      "rotateY(0deg)",
      "rotateY(90deg)",
      "rotateX(90deg)",
      "rotateX(-90deg)",
      "rotateY(-90deg)",
      "rotateY(180deg)",
    ],
    G = [
      [0, 0],
      [0, -90],
      [-90, 0],
      [90, 0],
      [0, 90],
      [0, 180],
    ];
  function Te(e) {
    const [t, a] = G[e < 0 ? 4 : e];
    return `<div class="jump"><div class="cube" id="device" style="--a:${t}deg;--b:${a}deg">${se(6, (s) => `<div class="side" style="transform:${Ee[s]} translateZ(calc(var(--size) / 2 - .5px))">${fe(s)}</div>`)}</div></div>`;
  }
  function He(e) {
    const t = e.flatMap((s, i) => Array(s).fill(i)),
      a = t.length;
    return `<div class="jar" id="device"><div class="glass"><div class="stock">${t.map((s, i) => N(s, "--delay:" + -i * 0.073 + "s;--jump:" + (10 + (i % 3) * 7) + "px")).join("")}</div></div><div class="lid"></div><i class="neck"></i></div>`;
  }
  function Se(e) {
    const t = L(e),
      a = e.flatMap((i, n) => Array(i).fill(n)),
      s = a.map((i, n) => Q[i] + " " + (n / t) * 360 + "deg " + ((n + 1) / t) * 360 + "deg").join(",");
    return `<div class="wheel"><div id="device" style="transform:rotate(${u().angle}deg);background:conic-gradient(${s})">${a.map((i, n) => `<i style="transform:rotate(${(n * 360) / t}deg)"></i>`).join("")}</div><div class="hub">★</div><div class="pointer"></div></div>`;
  }
  function Re() {
    const e = u();
    return [() => ze(e.last), () => Te(e.last), () => He(e.w), () => Se(e.w)][l]();
  }
  function Ne() {
    const e = u();
    return `<div class="options">${g()
      .labels.map((t, a) =>
        c(
          "guess:" + a,
          I(l, a) + (l === 1 ? "" : t),
          "pick",
          `aria-label="猜${t}" aria-pressed="${a === e.guess}"`,
        ),
      )
      .join("")}</div>`;
  }
  function ve() {
    const e = u(),
      t = g(),
      a =
        l < 2
          ? `<span class="tag">${xe[l]}</span>`
          : c("setup", p("adjust") + (l === 2 ? "调整彩球" : "调整转盘"), "setup");
    q.className = "mode-" + t.key;
    q.innerHTML = `<div class="arena">
 <div class="corners">${a}${te(t.key, "听实验讲解")}</div>
 <button class="machine" data-a="run:1" aria-label="${t.title}一次">
 <span class="halo"></span><i class="blink one"></i><i class="blink two"></i><i class="blink three"></i>
 <div class="shadow"></div>${Re()}</button>
 <div class="readout" id="readout"></div>
 </div>
 <div class="prediction"><span id="invite">猜一猜</span>${Ne()}</div>
 <div class="runs">${[1, 10, 100, 1e3].map((s) => c("run:" + s, s === 1 ? p("play") + t.verb + " 1 次" : s + " 次", s === 1 ? "primary" : "light")).join("")}</div>`;
    ge();
  }
  function ge() {
    const e = u(),
      t =
        e.msg ||
        [
          "星星是正面，月亮是反面",
          "看一看，会掷出几点？",
          "随机摸一个，放回再摇匀",
          "转一转，看指针停在哪一格",
        ][l];
    getById("readout").innerHTML =
      e.guess >= 0
        ? "我猜是" + g().labels[e.guess] + "，多次实验看最后一次"
        : (e.last >= 0 && e.msg ? I(l, e.last) : "") + t;
  }
  function $e() {
    const e = u(),
      t = g(),
      a = e.all.length,
      s = y.summary(e.w, e.counts);
    re.className = "rows" + s.length;
    re.innerHTML = `<div class="head">
 <h2>${p("stats")}实验记录</h2>
 <span class="amount">共 <b id="amount">${a}</b> 次</span>
 ${c("reset", p("again") + "清空", "plain", a ? "" : "disabled")}</div>
 <div class="legend"><span><i></i>实际频率</span><span><u></u>理论概率</span>${c("trend", p("trend") + "看趋势", "link")}</div>
 <div class="bars">${s
   .map(
     (i, n) => `<div class="stat" style="--color:${t.colors[n]}">
 <div class="outcome">${I(l, n)}<b>${t.labels[n]}</b></div>
 <div class="rail"><div class="track"><i style="width:${100 * i.rate}%"></i><s style="left:${(e.w[n] * 100) / L(e.w)}%"></s></div>
 <small>理论概率 <b>${i.prob}</b></small></div>
 <div class="observed"><b>${i.count}</b> 次<small>${i.actual}</small></div></div>`,
   )
   .join("")}</div>
 <div class="recent"><h3>最近 <b>${Math.min(8, a) || 8}</b> 次</h3>
 <div class="chain">${se(8, (i) => {
   const n = e.all.slice(-8)[i];
   return n === undefined
     ? '<span class="pending"></span>'
     : `<span class="item" role="img" title="${t.labels[n]}" aria-label="${t.labels[n]}">${I(l, n)}</span>`;
 })}</div></div>
 ${c("learn", '<span class="bulbPic">' + p("bulb") + '</span><span class="insight"><strong>实验小发现</strong><span> ' + qe[l] + "</span></span>" + p("more"), "discover")}`;
  }
  function P() {
    Ae();
    ve();
    $e();
  }
  function Ie(e) {
    const t = u(),
      i = 360 - ((L(t.w.slice(0, e)) + y.pick(Array(t.w[e]).fill(1)) + 0.5) * 360) / L(t.w),
      n = getById("device");
    n.style.transition =
      "transform " + (j.list.length === 1 ? ".81" : "1.01") + "s cubic-bezier(.15,.55,.09,1)";
    n.style.transform = `rotate(${1080 + i}deg)`;
    t.angle = i;
  }
  function Be(e) {
    if (j) return;
    x();
    const t = u(),
      a = g(),
      s = y.indices(t.w, e),
      i = s[e - 1];
    j = {
      n: e,
      list: s,
      to: i,
    };
    const n = matchMedia("(prefers-reduced-motion: reduce)").matches,
      o = getById("device");
    q.querySelectorAll("button:not(.listen)").forEach((r) => (r.disabled = true));
    q.setAttribute("aria-busy", "true");
    l === 0
      ? o.style.setProperty("--end", i ? "180deg" : "0deg")
      : l === 1
        ? (o.style.setProperty("--endA", G[i][0] + "deg"), o.style.setProperty("--endB", G[i][1] + "deg"))
        : l === 3 && Ie(i);
    getById("readout").textContent = e === 1 ? "看看会是什么结果…" : "正在进行 " + e + " 次实验…";
    q.classList.add("busy");
    e > 1 && q.classList.add("batch");
    C(e > 1 ? "batch" : a.key);
    be = setTimeout(ie, n ? 100 : e > 1 ? 1030 : l === 3 ? 835 : 748);
  }
  function ie() {
    if (!j) return;
    clearTimeout(be);
    const { list: e, n: t, to: a } = j,
      s = u(),
      i = g();
    e.forEach((n) => s.counts[n]++);
    s.all.push(...e);
    s.last = a;
    s.msg =
      (t === 1 ? "" : "最后一次 · ") +
      i.labels[a] +
      (s.guess < 0 ? "" : s.guess === a ? "，猜对啦！" : "，再猜一次吧！");
    t > 1 &&
      (s.msg =
        "本组 " +
        t +
        " 次，最后是" +
        i.labels[a] +
        (s.guess < 0 ? "" : s.guess === a ? "，猜对啦！" : "，没猜中"));
    s.guess = -1;
    j = null;
    q.removeAttribute("aria-busy");
    ve();
    $e();
    getById("live").textContent = s.msg + "。累计 " + s.all.length + " 次。";
  }
  function Ce(e) {
    if (j) return;
    const t = u();
    t.guess = t.guess === e ? -1 : e;
    q.querySelectorAll(".pick").forEach((a, s) => a.setAttribute("aria-pressed", s === t.guess));
    ge();
    C();
  }
  function Fe() {
    u().all.length &&
      A(
        "清空实验记录？",
        `<p>将清空「${g().title}」的 ${u().all.length} 次记录和趋势图，其他实验不受影响。</p><div class="actions">${c("close", "取消", "light")}${c("erase", "确定清空", "primary")}</div>`,
      );
  }
  let $ = null;
  function D() {
    const e = g(),
      t = l === 2 ? "个" : "格",
      a = l === 2 ? 0 : 1,
      s = l === 2 ? 5 : 6;
    $ || ($ = u().w.slice());
    const i = L($),
      n = $.map(
        (r, d) => `<div class="config">
 <b>${N(d)}${e.labels[d]}</b>
 <div class="steps">${c("less:" + d, p("minus"), "step", `aria-label="减少${e.labels[d]}" ${r <= a || i <= 1 ? "disabled" : ""}`)}<b>${r}</b>${c("more:" + d, p("plus"), "step", `aria-label="增加${e.labels[d]}" ${r >= s ? "disabled" : ""}`)}</div>
 <span>${y.fraction(r, i)}<small>${y.percent(r, i)}</small></span></div>`,
      ).join(""),
      o = $.join() !== u().w.join();
    A(
      l === 2 ? "调整彩球" : "调整转盘",
      `<div class="meta">共 ${i} ${t} · ${l === 2 ? "每次摸完放回" : "各小格大小相同"}${c("defaults", "恢复默认", "link")}</div>
 <div class="mix">${$.map((r, d) => `<i style="width:${(r / i) * 100}%;background:${Q[d]}"></i>`).join("")}</div>
 ${n}
 <p>${o && u().all.length ? "应用新设置后，本项的旧记录会清空，以免混合不同条件的数据。" : l === 2 ? "每种颜色可放 0 到 5 个球，至少保留 1 个。" : "每种颜色可占 1 到 6 格。右侧显示各色的理论概率。"}</p>
 <div class="actions">${c("close", "取消", "light")}${c("apply", o && u().all.length ? "清空并应用" : "应用设置", "primary")}</div>`,
    );
  }
  function ce(e = 0) {
    const t = u(),
      a = g(),
      s = t.all.length,
      i = t.w[e] / L(t.w),
      n = a.labels;
    let o = [],
      r = 0;
    const d = Math.max(1, Math.ceil(s / 300));
    for (let h = 0; h < s; h++)
      ((r += +(t.all[h] === e)),
        (h === 0 || h === s - 1 || (h + 1) % d === 0) &&
          o.push([(40 + (315 * h) / Math.max(s - 1, 1)).toFixed(2), (164 - (r / (h + 1)) * 148).toFixed(2)]));
    const S = 164 - 148 * i,
      z = o.map((h) => h.join(",")).join(" "),
      B = [0, 50, 100]
        .map(
          (h) =>
            `<text x="33" y="${168 - 1.48 * h}" text-anchor="end">${h}%</text><path d="M40 ${164 - 1.48 * h}H355" stroke="#d2dcf2"/>`,
        )
        .join(""),
      O = `<svg class="chart" viewBox="0 0 370 194" role="img" aria-label="${n[e]}的累计频率随次数变化。共${s}次，出现${r}次。">
 ${B}<path stroke="#ee8f1d" stroke-width="2" stroke-dasharray="5 4" d="M40 ${S}H355"/>
 <polyline fill="none" stroke="#6541db" stroke-width="2.4" points="${z}" stroke-linejoin="round"/>
 ${s ? `<circle fill="#624ee4" cx="${o[o.length - 1][0]}" cy="${o[o.length - 1][1]}" r="4"/><text x="40" y="185">第1次</text>` : ""}
 ${s > 1 ? `<text x="355" y="185" text-anchor="end">第${s}次</text>` : ""}
 ${s ? "" : '<text x="195" y="63" text-anchor="middle">先做几次实验，就能看到变化啦</text>'}</svg>`;
    A(
      "频率变化 · " + a.title,
      `<div class="filters">${n.map((h, E) => c("plot:" + E, h, "chip", 'aria-pressed="' + (E === e) + '"')).join("")}</div>
 <div class="key"><span>累计频率 ${y.percent(r, s)}</span><span>理论概率 ${y.fraction(t.w[e], L(t.w))}</span></div>
 ${O}${s ? `<div class="equation">${n[e]}出现了 ${r} 次，频率为 ${r} ÷ ${s} ${(1e3 * r) % s === 0 ? "=" : r * 1e3 < s || (s - r) * 1e3 < s ? "" : "≈"} ${y.percent(r, s)}</div>` : ""}<p>横向看实验次数，纵向看频率。${ue.many}</p><div class="actions">${te("many", "听频率变化讲解")}${c("download", p("save") + "导出记录", "light", s ? "" : "disabled")}${c("close", "返回实验", "primary")}</div>`,
    );
  }
  function Oe() {
    const e = u(),
      t = g();
    if (!e.all.length) return;
    const a = ["实验,序号,结果,该结果的理论概率,该结果的累计次数,该结果的累计频率"],
      s = t.labels.map(() => 0);
    e.all.forEach((n, o) => {
      const r = ++s[n];
      a.push([t.title, o + 1, t.labels[n], y.percent(e.w[n], L(e.w)), r, y.percent(r, o + 1)].join(","));
    });
    const i = document.createElement("a");
    i.href = URL.createObjectURL(
      new Blob(
        [
          "\uFEFF",
          a.join(`\r
`),
        ],
        {
          type: "text/csv;charset=utf-8",
        },
      ),
    );
    i.download = t.title + "实验记录.csv";
    document.body.append(i);
    i.click();
    i.remove();
    setTimeout(() => URL.revokeObjectURL(i.href), 1e4);
  }
  function Ue() {
    const e = [
      [g().key, g().title],
      ["chance", "一定、可能、不可能"],
      ["frequency", "频率怎么算"],
      ["many", "多做几次会怎样"],
      ["independent", "下一次能确定吗"],
    ];
    A(
      "实验小发现",
      e.map(([t, a]) => `<div class="title"><h3>${a}</h3>${te(t, "听" + a)}</div><p>${ue[t]}</p>`).join("") +
        c("close", "知道啦", "primary wide"),
    );
  }
  function Ye() {
    A(
      "怎么玩？",
      `<h3>先猜，再试</h3><p>选一种实验。可以先猜结果，再点实验器具或次数按钮。连续实验时，猜的是这一组的最后一次。</p>
 <h3>同样的条件，多做几次</h3><p>每次使用相同的规则随机抽取结果。切换实验时，各自的记录会保留。调整彩球或转盘后，会单独开始一组新实验。</p>
 <h3>看懂记录</h3><p>彩色条显示实验频率，虚线标出理论概率。点「看趋势」可以选一个结果看它的累计频率怎样变化，还能导出记录。刷新页面会清空实验记录。</p>
 <h3>试试小测验</h3><p>点左上角的奖杯，选择一个主题，每组 6 道题。每题答完都能看到原因。</p>${c("close", "开始实验", "primary wide")}`,
    );
  }
  let b = null;
  function Pe() {
    b = null;
    A(
      "概率小测验",
      `<p>选一个主题来挑战，每组 6 道题，答完可以重练错题。</p>
 ${H.map((e, t) => c("quizset:" + t, me[t] + e.title + `<span>${f.finished[t] ? "最佳 " + f.best[t] + " / 6" : "开始答题"}</span>` + p("more"), "quizset")).join("")}
 <p>${V ? "已完成的测验成绩保存在当前浏览器。" : "当前浏览器不允许保存成绩。"}</p>`,
    );
  }
  function J(e, t = null) {
    b = {
      mode: e,
      items: t || ke.filter((a) => a.kind === H[e].key),
      at: 0,
      wrong: [],
      pick: -1,
      retry: !!t,
    };
    ee();
  }
  function ee() {
    const e = b,
      t = e.items[e.at],
      a = H[e.mode].title + (e.retry ? " · 错题重练" : " · 小测验");
    if (!t) {
      e.retry ||
        (f.finished[e.mode]++,
        (f.best[e.mode] = Math.max(f.best[e.mode], e.items.length - e.wrong.length)),
        ne());
      A(
        a,
        `<div class="finish">${p("cup")}<h2>答对 ${e.items.length - e.wrong.length} / ${e.items.length} 题</h2>
  <p>${e.wrong.length ? "再试一试刚才做错的题吧。" : "全部答对啦！来挑战下一个主题吧。"}</p></div>
  <div class="actions">${c("quiz", "换主题", "light")}${e.wrong.length ? c("retry", "再练错题", "primary") : c("nextQuiz", "下个主题", "primary")}</div>`,
      );
      return;
    }
    const s = e.pick >= 0;
    A(
      a,
      `<div class="quizNum">第 ${e.at + 1} / ${e.items.length} 题</div><h3 class="question">${t.q}</h3>
 ${t.options.map((i, n) => c("answer:" + n, `<b>${"ABC"[n]}</b><span>${i}</span>`, "answer " + (s ? (n === t.answer ? "yes" : e.pick === n ? "no" : "") : ""), s ? "disabled" : "")).join("")}
 ${s ? `<p class="explain"><strong>${e.pick === t.answer ? "答对啦！" : "正确答案是 " + "ABC"[t.answer] + "。"}</strong>${t.why}</p>${c("next", (e.at + 1 === e.items.length ? "看成绩" : "下一题") + p("next"), "primary wide")}` : ""}`,
    );
  }
  function Qe(e) {
    const [t, a] = e.dataset.a.split(":"),
      s = +a;
    if ((getById("notice").classList.remove("on"), t === "play")) {
      je(a, e);
      return;
    }
    if ((x(), t === "sound")) {
      f.sound = !f.sound;
      R.pause();
      ne();
      ae();
      C();
      he(f.sound ? "声音已打开" : "声音已关闭");
      return;
    }
    if (j) {
      if (t === "run" || t === "guess") return;
      ie();
    }
    switch (t) {
      case "run":
        Be(s);
        return;
      case "tab":
        l = s;
        P();
        break;
      case "guess":
        Ce(s);
        return;
      case "setup":
        $ = null;
        D();
        break;
      case "more":
      case "less":
        $[s] += t === "more" ? 1 : -1;
        D();
        break;
      case "defaults":
        $ = g().base.slice();
        D();
        break;
      case "apply":
        u().w.join() !== $.join() && ((_[l] = W($)), P());
        F();
        break;
      case "reset":
        Fe();
        break;
      case "erase":
        _[l] = W(u().w);
        P();
        F();
        break;
      case "trend":
        ce();
        break;
      case "plot":
        ce(s);
        break;
      case "download":
        Oe();
        break;
      case "learn":
        Ue();
        break;
      case "help":
        Ye();
        break;
      case "close":
        F();
        break;
      case "quiz":
        Pe();
        break;
      case "quizset":
        J(s);
        break;
      case "answer": {
        if (!b || b.pick !== -1) return;
        b.pick = s;
        const i = b.items[b.at],
          n = s === i.answer;
        n || b.wrong.push(i);
        ee();
        C(n ? "right" : "again");
        return;
      }
      case "next":
        b.at++;
        b.pick = -1;
        ee();
        break;
      case "retry":
        J(b.mode, b.wrong.slice());
        break;
      case "nextQuiz":
        J((b.mode + 1) % H.length);
        break;
    }
    C();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && Qe(t);
  });
  m.addEventListener("cancel", (e) => {
    e.preventDefault();
    F();
  });
  m.addEventListener("click", (e) => {
    if (e.target !== m) return;
    const t = m.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && F();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x(), R.pause(), ie());
  });
  document.querySelectorAll("[data-icon]").forEach((e) => (e.outerHTML = p(e.dataset.icon)));
  ae();
  P();
})();
