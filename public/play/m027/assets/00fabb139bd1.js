"use strict";

(() => {
  const h = (e) => document.querySelector(e);
  const v = (e, t) => (h(e).innerHTML = t);
  const [I, Je] = [
      [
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
      {
        phone: "4f5f81d18024",
        sky: "57682520008b",
        title: "0ce1ecd6ee52",
        bot: "bd21fb77f65a",
        vessel: "532fb6158318",
        balls: "05dce0ae8946",
        coin: "e2ac22552b8b",
        dice: "5f1fb26f026f",
        spinner: "4b8c1a1cbac5",
      },
    ],
    _ = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    Ge = {
      adjust:
        '<path d="M3 6h5m4 0h9M3 18h9m4 0h5M3 12h11m4 0h3"/><circle cx="10" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="14" cy="18" r="2" fill="white"/>',
      graph: '<path d="M3 3v18h18M6 16l5-6 4 3 6-9m-5 1 5-1v5" stroke-width="2.4"/>',
      forward: '<path d="m9 5 7 7-7 7" stroke-width="3"/>',
      plus: '<path d="M4 12h16M12 4v16" stroke-width="3"/>',
      minus: '<path d="M4 12h16" stroke-width="3"/>',
      notebook:
        '<rect x="5" y="3" width="16" height="18" rx="3" fill="#ffcc60" stroke="#c26415"/><path d="M4 7h3M4 12h3M4 17h3" stroke="#7f4d38"/><path d="M11 8h6m-6 4h5" stroke="white"/>',
      bars: '<rect x="3" y="11" width="4" height="10" rx="1" fill="#ff8042" stroke="#ed681d"/><rect x="10" y="4" width="4" height="17" rx="1" fill="#4c9aff" stroke="#2373cf"/><rect x="17" y="8" width="4" height="13" rx="1" fill="#2ed2b7" stroke="#07a994"/>',
      squares:
        '<rect x="2" y="2" height="20" width="20" rx="4" fill="#fff7d6" stroke="#a85512"/><path d="M3 9h18M3 15h18M9 3v18m6-18v18" stroke="#df9553" stroke-width="1.5"/><path d="M5 6h1M11.5 12h1m5 6h1" stroke-width="3" stroke="#df6514"/>',
      sieve:
        '<path d="M3 5h18v3l-7 7v5l-4 2v-7L3 8Z" fill="#43cbb3" stroke="#187c76"/><path d="M4 8h16" stroke="#b8fff4"/><circle cx="8" cy="2.5" r="1.3" stroke="none" fill="#ff8939"/><circle cx="14" cy="2" r="1.4" stroke="none" fill="#31ad97"/>',
      chart: '<path d="M4 19V9m8 10V4m8 15v-6" stroke-width="4"/>',
      badge:
        '<path d="M1 9 12 3 23 9 12 15Z" stroke="#155694" fill="#63caff"/><path d="M6 12v6q6 5 12 0v-6l-6 3z" fill="#2087df" stroke="#155694"/><path d="M22 10v7" stroke="#d87022"/>',
      flame:
        '<path d="M13 2c-1 5 4 5 3 10 2-2 3-3 3-5 8 12-5 18-12 14Q-1 16 5 8q1 2 3 3-1-6 5-9Z" fill="#ff6d18" stroke="#da470b" stroke-width="1.3"/><path d="M12 11c-1 4-4 3-4 7 0 5 8 5 8-1q-2-1-4-6" stroke="none" fill="#ffe346"/>',
      time: '<path d="M10 2h4m-2 0v3m6 2 2-2"/><circle cx="12" cy="13" r="8.5" fill="#fff9dc"/><path d="M12 8v5l3 2" stroke-width="2.6"/>',
      trophy:
        '<path d="M5 5H2q0 8 6 8m11-8h3q0 8-6 8M12 15v4m-5 2h10" stroke-width="2.6"/><path d="M6 3h12q0 13-6 13T6 3Z" fill="#ffcc22"/><path d="M9 6q0 2 1 4" stroke="#fff7c4"/>',
      exit: '<path d="M11 4H4v16h7m4-13 5 5-5 5m-6-5h11" stroke-width="2.6"/>',
      play: '<path d="M7 3l13 9-13 9z" fill="currentColor"/>',
      sound:
        '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14" stroke-width="2.5"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke-width="2.8"/>',
      help: '<path d="M6.8 7.5C6.8 1 17.6 1 17.6 7.6c0 4.1-5.5 3.7-5.5 7.3M12 20h.1" stroke-width="3.4"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7" stroke-width="2.7"/>',
      down: '<path d="M6 9l6 6 6-6" stroke-width="2.7"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      star: '<path d="M11 2q1-1.8 2 0l2.7 5.5 6 .9q1.9.3.5 1.9l-4.5 4.4 1.1 6.2q.2 1.8-1.5.9L12 19l-5.4 2.8q-1.8.9-1.4-1l1-6.1-4.4-4.4q-1.5-1.5.5-1.9l6-.9Z" fill="currentColor" stroke="var(--rim,currentColor)" stroke-width="1.5"/><path d="m5.4 10.3 4-.6 2.2-4.2" stroke="white" opacity=".8" stroke-width="1.7"/>',
      hint: '<path d="M8 16c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8Z" fill="#fff68a" stroke="#a45914" stroke-width="1.6"/><path d="m10 12 2 2 2-2" stroke="#e08c1e"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#774519" stroke-width="2.5"/>',
      stop: '<rect x="4.5" y="4.5" width="15" height="15" rx="2" fill="currentColor"/>',
      again: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke-width="3"/>',
      book: '<path d="M3 5q6-2 9 1 3-3 9-1v15q-5-2-9 0-4-2-9 0z" fill="#ffce70" stroke="#164a9f" stroke-width="2"/><path d="M2 3q6-2 10 1 4-3 10-1v14q-6-2-10 .9Q8 15 2 17z" fill="#fffbe6" stroke="#3777b0" stroke-width="1.5"/><path d="M12 4v14M5 7l4 .3M5 10l4 .3m6-3 4-.3m-4 3.3 3-.3" stroke="#bc9765" stroke-width="1.4"/><path d="M15 2v5l2-1 2 1V2Z" stroke="none" fill="#ff7051"/>',
      back: '<path d="M21 12H4m7-7-7 7 7 7" stroke-width="2.7"/>',
    },
    m = (e, t = 22) =>
      '<svg viewBox="0 0 24 24" aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">' +
      Ge[e] +
      "</svg>",
    d = (e, t, s = "", n = "", i = "") =>
      '<button data-act="' + e + '" class="' + s + '" data-v="' + n + '" ' + i + ">" + t + "</button>";
  const de = (e, t = false) => {
      var s;
      return (
        ((s = document.getElementById("local-" + e)) == null ? undefined : s.textContent) ||
        (t ? "./audio/" + e + ".mp3" : "./images/" + e + ".webp")
      );
    },
    w = (e, t = "") => '<img draggable="false" alt="' + t + '" src="' + de(Je[e]) + '">',
    xe = (e) => {
      const t = [...e];
      for (let s = t.length - 1; s > 0; s--) {
        let n = Math.floor(Math.random() * (s + 1));
        [t[s], t[n]] = [t[n], t[s]];
      }
      return t;
    },
    Me = "lab.chance.v1",
    Z = h("#shade"),
    R = h("#dialog"),
    ee = h("#speech"),
    je = h("#fx"),
    x = {
      balls: {
        name: "摸彩球",
        verb: "摸",
        ask: "猜猜会摸到什么球？",
        labels: ["红球", "黄球", "蓝球"],
        weights: [3, 2, 1],
        colors: ["#f85159", "#ffb516", "#2989fa"],
        rule: "每次摸出 1 个球，放回后再摇匀。",
        unit: "个",
        max: 12,
      },
      coin: {
        name: "抛硬币",
        verb: "抛",
        ask: "猜一猜，哪面朝上？",
        labels: ["正面", "反面"],
        weights: [1, 1],
        colors: ["#f6a21a", "#4088ec"],
        rule: "使用公平硬币，每次抛掷互不影响。",
      },
      dice: {
        name: "掷骰子",
        verb: "掷",
        ask: "猜一猜，会掷出几点？",
        labels: ["1 点", "2 点", "3 点", "4 点", "5 点", "6 点"],
        weights: [1, 1, 1, 1, 1, 1],
        colors: ["#fc5f5a", "#ffab1c", "#17b894", "#2989fa", "#936ceb", "#ef65ac"],
        rule: "使用公平的六面骰子，每一面机会相等。",
      },
      spinner: {
        name: "转转盘",
        verb: "转",
        ask: "猜猜会停在哪一格？",
        labels: ["红色", "黄色", "蓝色", "绿色"],
        weights: [4, 3, 2, 1],
        colors: ["#fb5b61", "#ffb016", "#358aff", "#1bc69c"],
        rule: "指针指向的颜色就是本次结果。",
        unit: "份",
        max: 24,
      },
    },
    T = Object.keys(x),
    f = (e) => e.reduce((t, s) => t + s, 0),
    qe = (e) => ({
      weights: e.slice(),
      counts: e.map(() => 0),
      recent: [],
      points: [],
      guess: -1,
      last: null,
    });
  let c = {
      kind: "balls",
      sound: true,
      labs: Object.fromEntries(T.map((e) => [e, qe(x[e].weights)])),
      book: [],
      quiz: {
        order: [],
        idx: 0,
        answers: [],
        best: 0,
        wrong: [],
      },
    },
    ge,
    W,
    ie = 0,
    V = null,
    ue = "",
    z = false;
  var we;
  try {
    const e = JSON.parse(localStorage.getItem(Me));
    e &&
      T.includes(e.kind) &&
      (we = e.quiz) != null &&
      we.answers &&
      Array.isArray(e.book) &&
      T.every((t) => {
        var s, n;
        return (
          ((n = (s = e.labs[t]) == null ? undefined : s.counts) == null ? undefined : n.length) ===
            x[t].labels.length && f(e.labs[t].weights) > 0
        );
      }) &&
      (c = e);
  } catch {}
  const M = () => x[c.kind],
    p = () => c.labs[c.kind],
    Ae = (e, t) => (t ? Ae(t, e % t) : e),
    te = (e, t) => {
      const s = Ae(e, t);
      return e === 0 ? "0" : e === t ? "1" : e / s + "/" + t / s;
    },
    O = (e, t) => (t ? +((e * 100) / t).toFixed(1) + "%" : "—"),
    oe = (e, t) => (t ? (e * 100) / t : 0),
    K = (e, t) =>
      t
        ? e && e < t && (+((e * 100) / t).toFixed(1) == 0 || +((e * 100) / t).toFixed(1) == 100)
          ? e * 2 < t
            ? "＜0.1%"
            : "＞99.9%"
          : O(e, t)
        : "—",
    ve = matchMedia("(prefers-reduced-motion: reduce)");
  function q() {
    try {
      localStorage.setItem(Me, JSON.stringify(c));
    } catch {
      ne("浏览器无法保存，进度只在本页有效");
    }
  }
  function ne(e) {
    clearTimeout(ge);
    h("#toast").textContent = e;
    h("#toast").classList.add("show");
    ge = setTimeout(() => h("#toast").classList.remove("show"), 2150);
  }
  const ye = {
    tap: je,
  };
  let j = je;
  function U(e) {
    var t;
    if (c.sound)
      try {
        j.pause();
        j = ye[e] || (ye[e] = new Audio());
        j.getAttribute("src") ? (j.currentTime = 0) : (j.src = de("fx/" + e, true));
        j.volume = e === "tap" || e === "again" ? 0.37 : 0.67;
        (t = j.play()) == null || t.catch(() => {});
      } catch {}
  }
  function Ne(e, t = "朗读") {
    return d("say", m("sound", 20), "speaker", e, 'aria-label="' + t + '" title="' + t + '"');
  }
  function P() {
    ++ie;
    ee.pause();
    V != null &&
      V.isConnected &&
      ((V.innerHTML = m("sound", 20)), V.classList.remove("on"), V.setAttribute("aria-pressed", "false"));
    V = null;
  }
  function Ee(e) {
    var n;
    const t = e === V;
    if ((P(), t)) return;
    const s = ie;
    V = e;
    j.pause();
    e.innerHTML = m("stop", 19);
    e.classList.add("on");
    e.setAttribute("aria-pressed", "true");
    ee.src = de(e.dataset.v, true);
    (n = ee.play()) == null ||
      n.catch(() => {
        s === ie && (P(), ne("没有找到朗读音频，请检查文件是否完整"));
      });
  }
  ee.onended = P;
  function A(e, t, s, n = "", i = "") {
    var a;
    ue = e;
    P();
    h("#toast").classList.remove("show");
    Z.hidden && (W = document.activeElement);
    Z.hidden = false;
    document.body.classList.add("locked");
    R.className = i;
    h(".scene").inert = true;
    R.innerHTML =
      '<div class="cap"><h2 id="label">' +
      t +
      "</h2>" +
      d("close", m("close", 20), "cross", "", 'aria-label="关闭"') +
      '</div><div class="body">' +
      s +
      "</div>" +
      (n ? '<div class="actions">' + n + "</div>" : "");
    (a = R.querySelector("button")) == null ||
      a.focus({
        preventScroll: true,
      });
  }
  function he() {
    Z.hidden ||
      (document.body.classList.remove("locked"),
      (Z.hidden = true),
      (h(".scene").inert = false),
      (R.innerHTML = ""),
      W != null &&
        W.isConnected &&
        W.focus({
          preventScroll: true,
        }),
      (ue = ""));
  }
  let S = [],
    B,
    re,
    C = 0,
    Y = 0,
    L = [0, 0];
  const We = [
    ["#ffaaa4", "#ff453c", "#d90a25", "#980725"],
    ["#fff396", "#ffda26", "#ffa000", "#ce5c00"],
    ["#85e1ff", "#1599ff", "#075cf5", "#142e9e"],
  ];
  function Ve() {
    const e = re;
    e.clearRect(-1, -1, 2, 2);
    for (const t of S) {
      const { x: s, y: n, i } = t,
        a = B,
        o = e.createRadialGradient(s - a * 0.39, n - a * 0.48, a * 0.07, s, n, a);
      [0, 0.42, 0.82, 1].forEach((r, l) => o.addColorStop(r, We[i][l]));
      e.save();
      e.beginPath();
      e.arc(s, n, a, 0, Math.PI * 2);
      e.fillStyle = o;
      e.shadowColor = "rgba(4,38,122,.28)";
      e.shadowBlur = a * 40;
      e.shadowOffsetY = a * 20;
      e.fill();
      e.restore();
      e.fillStyle = "#ffffffdf";
      e.beginPath();
      e.ellipse(s - a * 0.34, n - a * 0.53, a * 0.25, a * 0.122, -0.53, 0, Math.PI * 2);
      e.fill();
      e.strokeStyle = "#ffffff73";
      e.lineWidth = 0.038 * a;
      e.beginPath();
      e.arc(s, n, 0.91 * a, 0, 0.97);
      e.stroke();
    }
  }
  function le(e, t, s) {
    for (const n of S)
      ((n.vy += e * t), (n.x += n.vx * e), (n.y += n.vy * e), (n.vx *= 0.994), (n.vy *= 0.994));
    for (let n = 0; n < 6; n++) {
      for (let i = 0; i < S.length; i++) {
        const a = S[i];
        for (let o = 0; o < i; o++) {
          const r = S[o],
            l = a.x - r.x,
            g = a.y - r.y,
            u = Math.hypot(l, g) || 1e-5;
          if (u >= 2 * B) continue;
          const b = l / u,
            N = g / u,
            D = B - u * 0.5;
          a.x += b * D;
          a.y += N * D;
          r.x -= b * D;
          r.y -= N * D;
          const G = Math.min(0, (a.vx - r.vx) * b + (a.vy - r.vy) * N) * (1 + s) * 0.5;
          r.vx += G * b;
          r.vy += G * N;
          a.vx -= G * b;
          a.vy -= G * N;
        }
      }
      for (const i of S) {
        const a = Math.hypot(i.x, i.y) || 1e-5;
        if (a > 1 - B) {
          const o = i.x / a,
            r = i.y / a;
          i.x = o * (1 - B);
          i.y = r * (1 - B);
          const l = Math.max(0, i.vx * o + i.vy * r) * (1 + s);
          i.vx -= l * o;
          i.vy -= l * r;
        }
      }
    }
  }
  function Ye() {
    const e = f(p().weights);
    B = Math.min(0.365, 0.713 / Math.sqrt(e));
    const t = p().weights.flatMap((n, i) => Array(n).fill(i));
    S = (t.join("") === "000112" ? [0, 1, 2, 0, 0, 1] : xe(t)).map((n, i) => {
      const a = 2.4 * i,
        o = 0.6 * Math.sqrt((i + 0.5) / e);
      return {
        i: n,
        x: Math.sin(a) * o,
        y: Math.cos(a) * o,
        vx: 0,
        vy: 0,
      };
    });
    re = h("#orb").getContext("2d");
    re.setTransform(260, 0, 0, 260, 260, 260);
    for (let n = 0; n < 250; n++) le(1 / 120, 10, 0.11);
    Ve();
  }
  function Fe() {
    let t = 0,
      s = false;
    return (n) => {
      if (n === 1 && t === 0) return;
      s ||
        ((s = true),
        S.forEach((a, o) => {
          a.vx = (Math.random() - 0.5) * 10;
          a.vy = -4 - 6 * Math.random();
        }));
      const i = Math.ceil((n - t) * 0.91 * 144);
      for (let a = 0; a < i; a++) {
        const o = t + ((n - t) * a) / i;
        le(((n - t) * 0.91) / i, o < 0.38 ? 2 : 18, o < 0.48 ? 0.98 : 0.33);
      }
      if (((t = n), n === 1)) for (let a = 0; a < 150; a++) le(1 / 120, 11, 0.12);
      Ve();
    };
  }
  const Ke = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]],
    Se = [
      [0, 0],
      [90, 0],
      [0, 90],
      [0, -90],
      [-90, 0],
      [0, 180],
    ],
    ze = (e) => Se[e].map((t) => -t),
    Ue = () =>
      '<div id="cube">' +
      Se.map(
        ([e, t], s) =>
          '<div class="face" style="transform:rotateX(' +
          e +
          "deg) rotateY(" +
          t +
          'deg) translateZ(calc(var(--side)*.498))">' +
          Ke[s]
            .map((n) => '<i style="grid-area:' + (1 + Math.floor(n / 3)) + "/" + (1 + (n % 3)) + '"></i>')
            .join("") +
          "</div>",
      ).join("") +
      _(6)
        .map(
          (e) =>
            '<i class="core" style="transform:translateZ(calc(var(--side)*' + (e - 2.5) * 0.15 + '))"></i>',
        )
        .join("") +
      "</div>";
  function He(e, t, s, n) {
    h("#cube").style.transform =
      "translateY(" +
      -s * 35 +
      "%) rotateX(" +
      -n +
      "deg) rotateY(" +
      -n * 1.25 +
      "deg) rotateX(" +
      e +
      "deg) rotateY(" +
      t +
      "deg)";
  }
  const Xe = () =>
    '<div id="coin">' +
    _(13)
      .map((e) => '<i style="transform:translateZ(calc(var(--unit)*' + (e - 6) * 0.003 + '))"></i>')
      .join("") +
    '<div class="heads">正</div><div class="tails">反</div></div>';
  function Oe(e, t) {
    h("#coin").style.transform = "translateY(" + -t * 31 + "%) rotateX(-11deg) rotateY(" + e + "deg)";
  }
  function se(e) {
    const t = p().weights;
    return ((f(t.slice(0, e)) + t[e] / 2) * 360) / f(t);
  }
  function Qe() {
    const e = M(),
      t = p().weights;
    let s = 0;
    return (
      '<div class="turn"><div id="dial" style="background:conic-gradient(' +
      t
        .map((i, a) => {
          const o = s;
          s += (i * 360) / f(t);
          return e.colors[a] + " " + o + "deg " + s + "deg";
        })
        .join(",") +
      ')">' +
      t
        .map(
          (i, a) =>
            '<i class="sep" style="transform:rotate(' +
            (se(a) - (i * 180) / f(t)) +
            'deg)"></i><div class="slice" style="--a:' +
            se(a) +
            'deg"><span style="font-size:calc(var(--unit)*' +
            Math.min(0.092, (0.33 * i * 4) / f(t)) +
            ')">' +
            e.labels[a][0] +
            "</span></div>",
        )
        .join("") +
      '</div><i class="axle"></i><div class="needle"></div></div>'
    );
  }
  const Pe = (e) => h("#dial").style.setProperty("--turn", e + "deg");
  function fe() {
    const e = h("#model");
    e.style.setProperty("--unit", Math.floor(Math.min(e.clientWidth, e.clientHeight)) + "px");
  }
  function $e() {
    var s;
    const e = c.kind,
      t = (s = p().last) == null ? undefined : s.end;
    h("#model").className = e;
    v(
      "#model",
      e === "balls"
        ? '<div class="mixer">' +
            w("vessel") +
            '<canvas id="orb" width="520" height="520"></canvas><span class="sheen"></span></div>'
        : e === "dice"
          ? Ue()
          : e === "coin"
            ? Xe()
            : Qe(),
    );
    fe();
    e === "balls" && Ye();
    e === "coin" && ((Y = t === 1 ? 180 : 0), Oe(Y, 0));
    e === "dice" && ((L = ze(t ?? 0)), He(...L, 0, t == null ? 22 : 6));
    e === "spinner" && ((C = -se(t ?? 0)), Pe(C));
  }
  function _e(e, t) {
    const s = c.kind;
    if (s === "balls") return Fe();
    if (s === "coin") {
      const i = Y;
      Y = 180 * e;
      const a = Y + 1080;
      return (o) => Oe(i + (a - i) * (1 - (1 - o) ** 1.55), 4 * o * (1 - o));
    }
    if (s === "dice") {
      const i = L;
      L = ze(e);
      const a = p().last ? 6 : 22;
      return (o) => {
        const r = 1 - (1 - o) ** 2,
          l =
            o < 0.68
              ? 4 * (o / 0.68) * (1 - o / 0.68)
              : Math.abs(Math.sin(((o - 0.68) * Math.PI) / 0.16)) * (1 - o) * 0.56;
        He(i[0] + (L[0] + 720 - i[0]) * r, i[1] + (L[1] + 360 - i[1]) * r, l, a + (6 - a) * r);
      };
    }
    const n = C;
    C = -se(e);
    return (i) => Pe(i === 1 ? C : n + (C + 1080 - n) * (1 - (1 - i) ** 2.7));
  }
  "ResizeObserver" in window && new ResizeObserver(fe).observe(h("#model"));
  window.addEventListener("resize", fe);
  let J = "",
    H = null;
  const De = (e, t) => '<i class="dot" style="--d:' + x[e].colors[t] + '"></i>',
    X = (e, t) => De(e, t) + x[e].labels[t];
  function Be() {
    v(
      "#shelf",
      d("quiz", m("trophy", 22) + "小测验", "quizBtn", "", 'aria-label="小测验"') +
        d("book", m("notebook", 22) + "实验本", "bookBtn", "", 'aria-label="实验本"'),
    );
    v(
      "#menu",
      d(
        "sound",
        m(c.sound ? "sound" : "mute", 22),
        "circle",
        "",
        'aria-label="' + (c.sound ? "关闭音效" : "开启音效") + '"',
      ) + d("help", m("help", 22), "circle", "", 'aria-label="帮助"'),
    );
    v(
      "#tabs",
      T.map((e) =>
        d(
          "mode",
          w(e) + "<span>" + x[e].name + "</span>",
          c.kind === e ? "selected" : "",
          e,
          'aria-pressed="' + (e === c.kind) + '"',
        ),
      ).join(""),
    );
  }
  function et() {
    const e = p(),
      t = M();
    if (z) return "实验进行中…";
    if (e.guess !== -1) return "你猜的是" + t.labels[e.guess] + "，现在开始实验吧！";
    if (J) return J;
    if (e.last) {
      const s = e.last,
        n = s.guess < 0 ? "" : s.first === s.guess ? "猜中啦！" : "你猜了" + t.labels[s.guess] + "，";
      return s.n === 1
        ? n + "本次结果是" + t.labels[s.first]
        : s.guess !== -1
          ? (s.first === s.guess ? "猜中了！" : "猜" + t.labels[s.guess] + "，") +
            "首次" +
            t.labels[s.first] +
            "，末次" +
            t.labels[s.end]
          : "本轮完成 " + s.n + " 次，最后一次是" + t.labels[s.end];
    }
    return t.rule;
  }
  function pe() {
    const e = p(),
      t = M();
    h("#predict").className = c.kind;
    v(
      "#predict",
      t.labels
        .map((n, i) => {
          const a = t.unit ? "<em>" + e.weights[i] + t.unit + "</em>" : "";
          return d(
            "guess",
            X(c.kind, i) + a + (e.guess === i ? m("check", 16) : ""),
            e.guess === i ? "guessed" : "",
            i,
            'style="--tone:' + t.colors[i] + '" aria-pressed="' + (e.guess === i) + '"',
          );
        })
        .join(""),
    );
    h("#result").className = !z && e.guess < 0 && e.last ? "finished" : "";
    const s =
      e.guess < 0 && !z && e.last
        ? De(c.kind, e.last.n === 1 || e.last.guess < 0 ? e.last.end : e.last.first)
        : "";
    v("#result", s + et());
  }
  function Re(e, t) {
    var g;
    const s = x[e],
      n = t.weights,
      i = f(t.counts),
      a = f(n),
      o = Math.max(...n),
      r = n.map((u, b) => (u === o ? b : -1)).filter((u) => u >= 0),
      l = r[0];
    if (i) {
      const u = ((g = t.last) == null ? undefined : g.guess) >= 0 ? t.last.guess : l;
      return n[u] === 0
        ? s.labels[u] + "没有机会出现，概率是 0。"
        : n[u] === a
          ? "只会出现" + s.labels[u] + "，概率为 100%。"
          : i < 5
            ? "单次结果有偶然性，再试 100 次看看吧！"
            : s.labels[u] +
              "出现了 " +
              t.counts[u] +
              " 次，频率为 " +
              K(t.counts[u], i) +
              "，理论概率为 " +
              O(n[u], a) +
              "。";
    }
    return e === "coin"
      ? "正反两面机会相等，连续两次也可能都是正面。"
      : e === "dice"
        ? "每个点数的概率都是 1/6，掷 6 次未必每个点数都出现。"
        : r.length === n.length
          ? "每种颜色的机会相同，概率都是 " + te(o, a) + "。"
          : r.length > 1
            ? r.map((u) => s.labels[u]).join("、") + "出现的机会并列最大。"
            : e === "balls"
              ? "一共 " +
                a +
                " 个球，其中有 " +
                o +
                " 个" +
                s.labels[l] +
                "，" +
                (a === o ? "一定摸到" + s.labels[l] + "。" : "摸到" + s.labels[l] + "的可能性最大。")
              : s.labels[l] + "区域占转盘的 " + te(o, a) + "，停在这里的可能性最大。";
  }
  function Ze() {
    const e = c.kind,
      t = p(),
      s = M(),
      n = f(t.counts),
      i = f(t.weights);
    v(
      "#reportTitle",
      "<h2>" +
        m("bars", 23) +
        "实验记录</h2><span>共 <b>" +
        n +
        "</b> 次</span>" +
        d("reset", m("again", 16) + "重置", "reset"),
    );
    let a =
      '<div class="labels"><span>结果</span><span>次数</span><span>实验频率</span><span>理论概率</span></div>';
    a += s.labels
      .map((r, l) => {
        let g = oe(t.counts[l], n),
          u = oe(t.weights[l], i);
        return d(
          "detail",
          '<span class="outcome">' +
            X(e, l) +
            "</span><span>" +
            t.counts[l] +
            '</span><span class="actual">' +
            K(t.counts[l], n) +
            '</span><span class="expected">' +
            O(t.weights[l], i) +
            '</span><span class="track"><i class="theoryBar" style="width:' +
            u +
            '%"></i><i class="actualBar" style="width:' +
            g +
            '%"></i><i class="target" style="left:' +
            u +
            '%"></i></span>',
          "line",
          l,
          'style="--tone:' +
            s.colors[l] +
            '" aria-label="' +
            r +
            "，出现 " +
            t.counts[l] +
            " 次，实验频率 " +
            (n ? K(t.counts[l], n) : "暂无") +
            "，理论概率 " +
            O(t.weights[l], i) +
            '，查看趋势"',
        );
      })
      .join("");
    h("#table").className = e;
    v("#table", a);
    const o = t.recent
      .slice(-8)
      .map(
        (r) =>
          '<span class="tiny" style="--tone:' +
          s.colors[r] +
          '" title="' +
          s.labels[r] +
          '">' +
          (e === "dice" ? r + 1 : s.labels[r][0]) +
          "</span>",
      )
      .join("");
    v(
      "#trail",
      "<div><span>最近结果</span>" +
        (o ? '<div class="last">' + o + "</div>" : '<span class="empty">等待第一次实验</span>') +
        "</div>" +
        d("detail", m("graph", 17) + "看趋势", "graphBtn", 0),
    );
    v("#insight", w("bot") + "<div><b>实验发现</b><p>" + Re(e, t) + "</p></div>" + m("forward", 17));
  }
  function me() {
    P();
    Be();
    const e = M();
    document.documentElement.dataset.kind = c.kind;
    v(
      "#guide",
      "<h2>" +
        Ne("voice/" + c.kind, "听实验讲解") +
        e.ask +
        "</h2>" +
        (e.unit ? d("config", m("adjust", 17) + "调配", "config") : ""),
    );
    v(
      "#runs",
      [1, 10, 100, 1e3]
        .map((t) =>
          d(
            "run",
            (t === 1 ? m("play", 18) + e.verb : "") + t + " 次",
            t === 1 ? "primary" : "repeat",
            t,
            'aria-label="' + e.verb + t + '次"',
          ),
        )
        .join(""),
    );
    pe();
    Ze();
    $e();
  }
  function tt(e) {
    !T.includes(e) || e === c.kind || ((c.kind = e), (J = ""), q(), me());
  }
  function st(e) {
    const t = p();
    t.guess = t.guess === e ? -1 : e;
    J = "";
    q();
    pe();
  }
  function nt(e, t) {
    var o;
    const s = f(e),
      n = [],
      i = new Uint32Array(t + 8);
    let a = i.length;
    for (; n.length < t;) {
      let r;
      if ((o = window.crypto) != null && o.getRandomValues) {
        if (
          (a === i.length && (crypto.getRandomValues(i), (a = 0)),
          (r = i[a++]),
          r >= 4294967296 - (4294967296 % s))
        )
          continue;
        r %= s;
      } else r = Math.floor(Math.random() * s);
      let l = 0;
      for (; r >= e[l];) ((r -= e[l]), l++);
      n.push(l);
    }
    return n;
  }
  function at(e) {
    const t = p(),
      s = t.counts.map(() => 0),
      n = e.length;
    let i = f(t.counts);
    for (const a of e) {
      i++;
      t.counts[a]++;
      s[a]++;
      const o = Math.max(1, 2 ** Math.ceil(Math.log2(i / 130)));
      (i % o === 0 || i === 1) && t.points.push([i, ...t.counts]);
      t.points.length > 200 && (t.points = t.points.filter(([r]) => r <= 5 || r % (2 * o) === 0));
    }
    t.recent = t.recent.concat(e).slice(-8);
    t.last = {
      n,
      first: e[0],
      end: e[n - 1],
      guess: t.guess,
    };
    c.book.unshift({
      kind: c.kind,
      counts: s,
      weights: [...t.weights],
      time: Date.now(),
      ...t.last,
    });
    c.book.length = Math.min(c.book.length, 40);
    t.guess = -1;
    J = "";
    q();
  }
  function it(e) {
    if (z || ![1, 10, 100, 1e3].includes(e)) return;
    z = true;
    P();
    U(e === 1 ? c.kind : "batch");
    const t = nt(p().weights, e),
      s = t[e - 1],
      n = ve.matches ? 140 : e > 1 ? 1220 : c.kind === "spinner" ? 1320 : 805;
    document.body.classList.add("busy");
    h("main").setAttribute("aria-busy", "true");
    h("#result").textContent = e === 1 ? "实验进行中…" : "正在模拟 " + e + " 次实验…";
    const i = performance.now();
    let a, o;
    const r = _e(s, n),
      l = () => {
        z &&
          ((z = false),
          clearTimeout(o),
          cancelAnimationFrame(a),
          (H = null),
          r(1),
          at(t),
          document.body.classList.remove("busy"),
          h("main").removeAttribute("aria-busy"),
          p().last.guess === p().last.first && !document.hidden && U("right"),
          pe(),
          Ze());
      },
      g = (u) => {
        let b = Math.max(0, (u - i) / n);
        if (b >= 1) {
          l();
          return;
        }
        ve.matches || r(b);
        a = requestAnimationFrame(g);
      };
    H = l;
    o = setTimeout(l, n + 200);
    a = requestAnimationFrame(g);
  }
  function ot() {
    if (!f(p().counts) && p().guess === -1) {
      ne("还没有实验记录");
      return;
    }
    A(
      "reset",
      "重置本组实验？",
      "<p>清空当前" + M().name + "的次数、预测和趋势图，保留器材配比和实验本里的记录。</p>",
      d("close", "取消", "light") + d("resetNow", "确认重置", "primary"),
    );
  }
  function ke(e) {
    c.labs[c.kind] = qe(e);
    J = "";
    q();
    he();
    me();
  }
  let k = [],
    $ = 0,
    Ce = 0;
  function rt() {
    k = p().weights.slice();
    const e = c.kind === "balls";
    A(
      "config",
      e ? "调整彩球数量" : "调整转盘区域",
      "<p>" +
        (e
          ? "同样大小的球共 1 至 12 个。摸完放回，下次的概率不变。"
          : "每种颜色至少 1 份，最多合计 24 份。扇形面积与份数成正比。") +
        '</p><div id="adjust"></div><p class="muted">更改配比会重新统计，之前的实验仍可在实验本里查看。</p>',
      d("defaults", "恢复默认", "light") + d("apply", "开始新一组", "primary"),
    );
    ce();
  }
  function ce() {
    const e = M(),
      t = f(k),
      s = c.kind === "balls" ? 0 : 1,
      n = k.map((r, l) => '<i style="width:' + oe(r, t) + "%;background:" + e.colors[l] + '"></i>').join(""),
      i = k
        .map(
          (r, l) =>
            '<div class="setting"><label>' +
            X(c.kind, l) +
            "</label><em>" +
            O(r, t) +
            "</em>" +
            d(
              "decrease",
              m("minus", 18),
              "adjustKey",
              l,
              'aria-label="减少' + e.labels[l] + '" ' + (r <= s || t <= 1 ? "disabled" : ""),
            ) +
            "<b>" +
            r +
            "</b>" +
            d(
              "increase",
              m("plus", 18),
              "adjustKey",
              l,
              'aria-label="增加' + e.labels[l] + '" ' + (t >= e.max ? "disabled" : ""),
            ) +
            "</div>",
        )
        .join("");
    v(
      "#adjust",
      '<div class="stacked">' +
        n +
        "</div>" +
        i +
        '<div class="capacity">共 ' +
        t +
        " " +
        e.unit +
        " / 最多 " +
        e.max +
        " " +
        e.unit +
        "</div>",
    );
    const a = k.every((r, l) => r === p().weights[l]),
      o = R.querySelector("[data-act=apply]");
    o.textContent = a ? "完成" : "开始新一组";
  }
  const E = (e, t, s) =>
    '<div class="lesson"><div><h3>' +
    e +
    "</h3><p>" +
    t +
    "</p></div>" +
    Ne("voice/" + s, "听讲解") +
    "</div>";
  function lt() {
    const e = c.kind,
      t = p(),
      s = M(),
      n = f(t.weights);
    let i = s.labels
      .map(
        (a, o) =>
          '<div class="formula"><span>' +
          X(e, o) +
          "</span><b>" +
          te(t.weights[o], n) +
          "</b><strong>" +
          O(t.weights[o], n) +
          "</strong></div>",
      )
      .join("");
    A(
      "learn",
      "实验发现",
      '<div class="intro">' +
        w("bot") +
        "<b>" +
        Re(e, t) +
        "</b></div>" +
        E(
          "这次实验的概率",
          s.rule +
            (s.unit
              ? "每种结果的概率等于该颜色的" + (e === "balls" ? "球数除以总球数。" : "份数除以总份数。")
              : ""),
          e,
        ) +
        i +
        E(
          "频率怎么算？",
          "实验频率 = 某个结果出现的次数 ÷ 实验总次数。没做实验时，频率还不能计算。",
          "frequency",
        ) +
        E("做得越多，就一定越准吗？", "次数多了，频率通常更接近理论概率，但不会每次都更接近。", "many") +
        E(
          "下一次会变吗？",
          "即使连续抛出三次正面，再抛一次公平硬币，正反两面仍各有一半的机会。",
          "independent",
        ) +
        E("一定、可能、不可能", "掷一枚六面骰子，点数一定小于 7，可能是 3，不可能是 8。", "chance") +
        '<p class="muted">百分比最多保留一位小数，四舍五入后合计有时会略偏离 100%。</p>',
      d("close", "回到实验", "light") + d("quiz", "做个小测验", "primary"),
    );
  }
  function ct() {
    A(
      "help",
      "实验指南",
      '<div class="intro">' +
        w("bot") +
        "<b>大胆猜一猜，再动手验证！</b></div><h3>1. 选器材，做预测</h3><p>点器材旁的选项，预测下一次的结果。再点取消，也可以直接做实验。点蓝色喇叭听规则。</p><h3>2. 试一试</h3><p>点橙色按钮试一次，或点 10、100、1000 次批量实验。批量预测只看第一次，动画展示最后一次的结果。摸球和转盘可以调配。</p><h3>3. 读懂实验记录</h3><p>浅色条和标线表示理论概率，深色条表示实际频率。点一行或“看趋势”查看频率随实验次数的变化。最近结果从左到右排列，最右边是最新一次。</p><h3>4. 找发现，做测验</h3><p>点机器人学习概率和频率，进小测验练习。音效开关不会关闭手动朗读。实验数据保存在本机浏览器中。</p>",
      d("learn", "听知识点", "light") + d("close", "开始实验", "primary"),
    );
  }
  function Q(e = 0) {
    const t = c.book.slice(e * 8, e * 8 + 8);
    $ = e;
    const s = t
      .map((n, i) => {
        const a = new Date(n.time),
          o =
            a.getMonth() +
            1 +
            "月" +
            a.getDate() +
            "日 " +
            String(a.getHours()).padStart(2, "0") +
            ":" +
            String(a.getMinutes()).padStart(2, "0");
        return d(
          "entry",
          w(n.kind) +
            "<div><b>" +
            x[n.kind].name +
            " · " +
            n.n +
            " 次</b><small>" +
            o +
            "</small></div><span>" +
            (n.guess < 0 ? "查看结果" : n.guess === n.first ? "猜中了" : "查看预测") +
            "</span>" +
            m("forward", 15),
          "historyRow",
          e * 8 + i,
        );
      })
      .join("");
    A(
      "book",
      "我的实验本",
      s
        ? "<p>每点一次实验按钮记一组，保留最近 40 组。</p>" + s
        : '<div class="emptyPanel">' +
            w("bot") +
            "<h3>还没有实验记录</h3><p>试试摸一次彩球，记录会自动保存在这里。</p></div>",
      (e ? d("prev", "上一页", "light") : "") +
        (c.book.length > (e + 1) * 8
          ? d("nextPage", "下一页", "primary")
          : d("close", "返回实验", "primary")),
    );
  }
  function dt(e) {
    const t = c.book[e],
      s = x[t.kind],
      n = f(t.weights),
      i = s.labels
        .map(
          (o, r) =>
            '<div class="formula"><span>' +
            X(t.kind, r) +
            "</span><b>" +
            t.counts[r] +
            " 次</b><strong>" +
            K(t.counts[r], t.n) +
            "</strong></div>",
        )
        .join(""),
      a =
        t.guess < 0
          ? "第一次是" + s.labels[t.first] + "。"
          : "你猜的是" + s.labels[t.guess] + "，第一次是" + s.labels[t.first] + "。";
    A(
      "entry",
      s.name + " · " + t.n + " 次",
      '<div class="intro">' +
        w(t.kind) +
        "<b>" +
        a +
        "</b></div><h3>这一组的次数和频率</h3>" +
        i +
        "<h3>当时的实验条件</h3><p>" +
        (s.unit
          ? s.labels.map((o, r) => o + " " + t.weights[r] + s.unit).join("、") +
            "，共 " +
            n +
            " " +
            s.unit +
            "。"
          : "") +
        s.rule +
        "</p><p>" +
        s.labels.map((o, r) => o + "概率 " + O(t.weights[r], n)).join("，") +
        "。</p>",
      d("returnBook", m("back", 18) + "返回实验本", "light") + d("close", "完成", "primary"),
    );
  }
  function Le() {
    var n;
    const e = p(),
      t = e.points.slice(),
      s = f(e.counts);
    s && ((n = t[t.length - 1]) == null ? undefined : n[0]) !== s && t.push([s, ...e.counts]);
    return t;
  }
  function ut(e) {
    Ce = e;
    const t = p(),
      s = M(),
      n = f(t.counts),
      i = t.weights[e] / f(t.weights),
      a = Le(),
      o = s.labels.map((l, g) => d("detail", l, e === g ? "selected" : "", g)).join("");
    let r = "";
    if (n) {
      const u = (y) => 40 + ((y - 1) * 273) / Math.max(1, n - 1),
        b = (y) => 152 - 134 * y,
        N = a.map((y) => [u(y[0]).toFixed(2), b(y[e + 1] / y[0]).toFixed(2)]),
        D = N[N.length - 1];
      r =
        '<div class="plot"><svg viewBox="0 0 330 187" role="img" aria-label="横轴是累计实验次数，纵轴是频率。蓝线为实际频率，橙色虚线为理论概率。">' +
        [0, 0.25, 0.5, 0.75, 1]
          .map(
            (y) =>
              '<path d="M40 ' +
              b(y) +
              'H318" stroke="#d8e5f6" /><text x="35" y="' +
              (b(y) + 4) +
              '" text-anchor="end">' +
              y * 100 +
              "%</text>",
          )
          .join("") +
        '<polyline points="' +
        N.map((y) => y.join(",")).join(" ") +
        '" fill="none" stroke="#1674f5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"/><line x1="40" x2="318" y1="' +
        b(i) +
        '" y2="' +
        b(i) +
        '" stroke="#ee7c00" stroke-width="2" stroke-dasharray="5 4"/><circle id="marker" cx="' +
        D[0] +
        '" cy="' +
        D[1] +
        '" fill="#116eed" stroke="white" stroke-width="1.5" r="5"/><text x="40" y="174">1 次</text>' +
        (n > 1 ? '<text x="318" y="174" text-anchor="end">' + n + " 次</text>" : "") +
        "</svg></div>" +
        (a.length > 1
          ? '<input aria-label="查看不同实验次数的频率" type="range" min="0" max="' +
            (a.length - 1) +
            '" value="' +
            (a.length - 1) +
            '" id="cursor">'
          : "") +
        '<div id="reading"></div><p class="muted">蓝线是实验频率，橙色虚线是理论概率。' +
        (a.length > 1 ? "拖动滑块查看各次记录。" : "再多试几次，就能看到变化曲线。") +
        (a.length < n ? "次数较多时，曲线选取部分记录点。" : "") +
        "</p>";
    } else r = '<div class="emptyPanel">' + w(c.kind) + "<p>做完实验后，这里会显示频率变化曲线。</p></div>";
    A(
      "detail",
      "频率变化趋势",
      '<div class="segments">' +
        o +
        "</div><h3>" +
        s.labels[e] +
        "的理论概率为 " +
        te(t.weights[e], f(t.weights)) +
        "（" +
        O(t.weights[e], f(t.weights)) +
        "）</h3>" +
        r,
      d("close", "继续实验", "primary"),
    );
    n && Ie(a.length - 1);
  }
  function Ie(e) {
    const t = Le(),
      s = t[e],
      n = f(p().counts),
      i = Ce;
    s &&
      (h("#marker").setAttribute("cx", 40 + ((s[0] - 1) * 273) / Math.max(1, n - 1)),
      h("#marker").setAttribute("cy", 152 - (134 * s[i + 1]) / s[0]),
      v(
        "#reading",
        "前 " +
          s[0] +
          " 次，" +
          M().labels[i] +
          "出现 " +
          s[i + 1] +
          " 次，频率为 <strong>" +
          K(s[i + 1], s[0]) +
          "</strong>",
      ));
  }
  function ae(e) {
    const t = c.quiz;
    t.order = xe(e);
    t.idx = 0;
    t.answers = [];
    q();
    F();
  }
  function F() {
    const e = c.quiz;
    if (!e.order.length) {
      const a = T.map((o) => d("topic", w(o) + x[o].name + " · 6 题", "topic", o)).join("");
      A(
        "quiz",
        "概率小测验",
        '<div class="intro">' +
          w("bot") +
          "<div><b>把实验里的发现用起来</b><p>四个专项，共 24 道题。" +
          (e.best ? "已答对过 " + e.best + " 道。" : "") +
          '</p></div></div><div class="topics">' +
          a +
          "</div>",
        (e.wrong.length ? d("review", "错题重练 " + e.wrong.length, "light") : "") +
          d("allQuiz", "综合练习 24 题", "primary"),
      );
      return;
    }
    const t = e.order.length;
    if (e.idx >= t) {
      const a = e.answers.filter((o, r) => I[e.order[r]].answer === o).length;
      A(
        "quiz",
        "练习完成",
        '<div class="emptyPanel">' +
          w("bot") +
          "<h3>答对了 " +
          a +
          " / " +
          t +
          " 题</h3><p>" +
          (a === t ? "全部正确，做得好！" : "错题已保存，可以再练一次。") +
          "</p></div>",
        (e.wrong.length ? d("review", "重练错题", "light") : "") + d("topics", "选择专项", "primary"),
      );
      return;
    }
    const s = I[e.order[e.idx]],
      n = e.answers[e.idx],
      i = n != null;
    A(
      "quiz",
      "概率小测验",
      '<div class="qhead"><span>' +
        x[s.kind].name +
        "</span><b>" +
        (e.idx + 1) +
        " / " +
        t +
        '</b></div><h3 class="problem">' +
        s.q +
        '</h3><div class="answers">' +
        s.options
          .map((a, o) =>
            d(
              "choose",
              "<b>" +
                "ABC"[o] +
                "</b>" +
                a +
                (i && s.answer === o ? m("check", 19) : i && o === n ? m("close", 18) : ""),
              i ? (s.answer === o ? "good" : o === n ? "bad" : "") : "",
              o,
              i ? "disabled" : "",
            ),
          )
          .join("") +
        "</div>" +
        (i
          ? '<div class="why"><b>' +
            (s.answer === n ? "答对啦！" : "再想一想") +
            "</b><p>" +
            s.why +
            "</p></div>"
          : ""),
      d("topics", "换专项", "light") +
        (i
          ? d("qnext", e.idx + 1 === t ? "看结果" : "下一题", "primary")
          : d("close", "稍后再练", "primary")),
    );
  }
  function ht(e) {
    const t = c.quiz,
      s = t.order[t.idx];
    if (t.answers[t.idx] != null || s === undefined) return;
    t.answers[t.idx] = e;
    const n = e === I[s].answer;
    t.wrong = t.wrong.filter((i) => i !== s);
    n
      ? ((t.correct = t.correct || []),
        t.correct.includes(s) || t.correct.push(s),
        (t.best = t.correct.length))
      : t.wrong.unshift(s);
    q();
    U(n ? "right" : "again");
    F();
  }
  function be() {
    ue === "quiz" && c.quiz.idx >= c.quiz.order.length && ((c.quiz.order = []), q());
    he();
  }
  function ft(e) {
    const t = e.dataset.act,
      s = e.dataset.v,
      n = Number(s);
    if (z && t !== "sound") return;
    ["say", "run", "sound", "choose"].includes(t) || U("tap");
    const i = c.quiz;
    switch (t) {
      case "mode":
        tt(s);
        break;
      case "say":
        Ee(e);
        break;
      case "sound":
        c.sound = !c.sound;
        c.sound ? U("tap") : j.pause();
        q();
        Be();
        ne(c.sound ? "音效已打开" : "音效已关闭，仍可点喇叭听讲解");
        break;
      case "guess":
        st(n);
        break;
      case "run":
        it(n);
        break;
      case "close":
        be();
        break;
      case "help":
        ct();
        break;
      case "config":
        rt();
        break;
      case "increase":
      case "decrease": {
        const a = t === "increase" ? 1 : -1;
        f(k) + a <= M().max && f(k) + a >= 1 && k[n] + a >= (c.kind === "balls" ? 0 : 1) && (k[n] += a);
        ce();
        break;
      }
      case "defaults":
        k = M().weights.slice();
        ce();
        break;
      case "apply":
        k.every((a, o) => a === p().weights[o]) ? he() : ke(k.slice());
        break;
      case "reset":
        ot();
        break;
      case "resetNow":
        ke(p().weights);
        break;
      case "learn":
        lt();
        break;
      case "detail":
        ut(n);
        break;
      case "book":
        Q();
        break;
      case "entry":
        dt(n);
        break;
      case "returnBook":
        Q($);
        break;
      case "prev":
        Q($ - 1);
        break;
      case "nextPage":
        Q($ + 1);
        break;
      case "quiz":
        F();
        break;
      case "topics":
        i.order = [];
        i.idx = 0;
        i.answers = [];
        q();
        F();
        break;
      case "topic":
        ae(_(I.length).filter((a) => I[a].kind === s));
        break;
      case "allQuiz":
        ae(_(I.length));
        break;
      case "review":
        ae(i.wrong);
        break;
      case "choose":
        ht(n);
        break;
      case "qnext":
        i.answers[i.idx] != null && (i.idx++, q(), F());
        break;
    }
  }
  document.addEventListener("input", (e) => {
    e.target.id === "cursor" && Ie(+e.target.value);
  });
  document.addEventListener("click", (e) => {
    if (e.target === Z) {
      be();
      return;
    }
    const t = e.target.closest("[data-act]");
    !t || t.disabled || (!Z.hidden && !R.contains(t)) || ft(t);
  });
  document.addEventListener("keydown", (e) => {
    if (
      !(e.ctrlKey || e.metaKey || e.altKey || e.isComposing) &&
      !Z.hidden &&
      (e.key === "Escape" && (e.preventDefault(), be()), e.key === "Tab")
    ) {
      const t = [...R.querySelectorAll("button:not(:disabled),input")].filter(
          (n) => n.getClientRects().length,
        ),
        s = t[t.length - 1];
      e.shiftKey && document.activeElement === t[0]
        ? (e.preventDefault(), s.focus())
        : !e.shiftKey && document.activeElement === s && (e.preventDefault(), t[0].focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (P(), j.pause(), H == null || H());
  });
  window.addEventListener("pagehide", () => {
    P();
    j.pause();
    H == null || H();
  });
  me();
})();
