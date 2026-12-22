"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    selectAll = (e) => document.querySelectorAll(e),
    U = [
      {
        title: "神秘的早餐",
        skill: "认识整点",
        icon: "bread",
        story: "送早餐的是小松鼠！它早上 8 点把面包放在门口，9 点又回来取走了空篮子。",
        tasks: [
          {
            t: 480,
            p: "侦探社门口多了一篮面包。送面包时，墙上的钟是几点？",
            c: ["8:00", "12:00", "8:30"],
            h: "长长的红色分针指向 12 时，是整点。再看看短针。",
            a: "分针指向 12，时针指向 8，读作 8 点整。",
            n: null,
            v: "863b4e840e17",
          },
          {
            t: 480,
            p: "门口的相机也拍到了这只篮子。钟面上，哪根针告诉我们是几点？",
            c: ["蓝色短针", "红色长针", "两根都行"],
            h: "想一想，“小时”这个词里有什么字？",
            a: "蓝色短针是时针，表示小时。红色长针是分针，表示分钟。",
            n: null,
            v: "461c26084da8",
          },
          {
            t: 420,
            p: "面包店早上7点开门。请把钟拨到开门后一小时。",
            c: [],
            h: "整点过一小时，分针绕一圈，时针走一大格。",
            a: "7 点往后数 1 小时是 8 点。分针回到 12，时针从 7 走到 8。",
            n: 480,
            v: "1af08d700c8e",
          },
          {
            t: 540,
            p: "取走空篮子的时候，门口的钟像这样。那时是几点？",
            c: ["9:00", "8:00", "12:45"],
            h: "分针指向 12。短针比送面包时往前走了一大格。",
            a: "时针指向 9，分针指向 12，所以是 9 点整。",
            n: null,
            v: "97995a09c58d",
          },
          {
            t: 480,
            p: "面包是早上8点送到的。小兔7点、小松鼠8点、小熊9点路过。是谁送的？",
            c: ["小松鼠", "小兔", "小熊"],
            h: "把送达的时间，跟三位小伙伴路过的时间一一对照。",
            a: "早上 8 点，只有小松鼠经过侦探社。",
            n: null,
            v: "2e93515c4e28",
          },
        ],
      },
      {
        title: "小猫去哪儿了",
        skill: "认识半点",
        icon: "paw",
        story: "小猫没有走丢！它 10 点半跟着蝴蝶进了花房，11 点半就在花盆后睡着了。",
        tasks: [
          {
            t: 570,
            p: "小猫早上出门了。看看门口的钟，它是几点半出门的？",
            c: ["9:30", "10:30", "9:00"],
            h: "分针走半圈就到 6。时针还没走到 10 哦。",
            a: "分针指向 6 是 30 分，时针在 9 和 10 中间，就是 9 点半。",
            n: null,
            v: "549c79b02e7f",
          },
          {
            t: 600,
            p: "小猫在10点追着蝴蝶跑了半小时。请拨出它跑到花房的时间。",
            c: [],
            h: "半小时是 30 分钟。把分针顺时针拨半圈。",
            a: "10 点过半小时就是 10 点半。时针也跟着走了半大格。",
            n: 630,
            v: "5453accd03bb",
          },
          {
            t: 630,
            p: "花房门口有串小脚印。这个时候，时针在哪里？",
            c: ["10 和 11 之间", "正好指向 10", "正好指向 6"],
            h: "时针是短针。半点时，它走到了两个数的中间。",
            a: "10 点半的分针指向 6，时针恰好在 10 与 11 正中间。",
            n: null,
            v: "f6a1cc367277",
          },
          {
            t: 630,
            p: "园丁半小时后来浇花。请拨出园丁来浇花的时间。",
            c: [],
            h: "分针从 6 往前走半圈，就会回到 12。",
            a: "10 点半再过 30 分钟，正好是 11 点。",
            n: 660,
            v: "24601b133dc6",
          },
          {
            t: 690,
            p: "园丁11点开始浇花，直到钟面显示的时间才听到呼噜声。他浇了多久？",
            c: ["30 分钟", "1 小时", "15 分钟"],
            h: "从 11 点到 11 点半，分针走了几圈？",
            a: "分针从 12 走到 6，走了半圈，是 30 分钟。呼噜声来自花盆后面！",
            n: null,
            v: "3063d457269c",
          },
        ],
      },
      {
        title: "钟楼的暗号",
        skill: "读准每一分钟",
        icon: "bell",
        story: "暗号是 25！铜盒里藏着钟表匠的邀请函。他邀请你在下午 3 点 25 分敲响小镇的钟。",
        tasks: [
          {
            t: 185,
            p: "钟表匠送来一个铜盒。听到第一声钟响时，分针走了一大格，过了几分钟？",
            c: ["5 分钟", "1 分钟", "10 分钟"],
            h: "从 12 到 1 是一大格，数一数里面有几个小格。",
            a: "一大格里有 5 小格。分针走一小格是 1 分钟，走一大格是 5 分钟。",
            n: null,
            v: "ee381199e409",
          },
          {
            t: 195,
            p: "第二声钟响了。记下现在的时间，找出铜盒上的数字。",
            c: ["3:15", "3:03", "3:30"],
            h: "从 12 起，顺时针数大格，每格是 5 分钟。",
            a: "分针指向 3，走了 3 个大格，是 15 分钟。3 点 15 分也叫 3 点一刻。",
            n: null,
            v: "f7a850b69e70",
          },
          {
            t: 195,
            p: "铜盒上写着，再过两分钟，请转动指针。把钟拨到那一刻吧。",
            c: [],
            h: "从 3 点 15 分开始，把分针向前拨两小格。",
            a: "15 分加 2 分就是 17 分。分针在数字 3 后面两小格。",
            n: 197,
            v: "2956bf809d89",
          },
          {
            t: 203,
            p: "第三声钟响了，分针停在了两数之间。这时是几点几分？",
            c: ["3:23", "3:20", "3:25"],
            h: "到数字 4 是 20 分，再数数多走了几小格。",
            a: "分针走了 4 大格又 3 小格，5 × 4 ＋ 3 ＝ 23，所以是 3 点 23 分。",
            n: null,
            v: "68c56d045de0",
          },
          {
            t: 203,
            p: "再过两分钟，分针指向5。用那时的分钟数当暗号，选哪一个？",
            c: ["25", "5", "23"],
            h: "既可以从 23 往后数 2 分，也可以数 5 个大格。",
            a: "分针指向 5 就是走过 5 个大格，5 × 5 ＝ 25。铜盒打开了！",
            n: null,
            v: "686c03b54695",
          },
        ],
      },
      {
        title: "校车迟到了吗",
        skill: "计算经过时间",
        icon: "bus",
        story: "校车 7 点 45 分出发，路上用了 25 分钟，8 点 10 分到校，比上课早了 10 分钟。它准时到达！",
        tasks: [
          {
            t: 465,
            p: "小兔说校车迟到了。看看发车记录，校车是早上几点出发的？",
            c: ["7:45", "8:45", "7:09"],
            h: "时针还没有到 8，分针已经走过 9 个大格。",
            a: "时针还在 7 和 8 之间，分针指向 9，发车时间是 7 点 45 分。",
            n: null,
            v: "ef215121cfbb",
          },
          {
            t: 465,
            p: "从7点45分出发，到早上8点整，还有多少分钟？",
            c: ["15 分钟", "25 分钟", "45 分钟"],
            h: "看看分针从 9 转到 12，要走过几个大格。",
            a: "从 7 点 45 分到 8 点，分针走了 3 大格。60 － 45 ＝ 15 分钟。",
            n: null,
            v: "1e131ad5d17d",
          },
          {
            t: 465,
            p: "校车开了15分钟就到小桥了。请拨出校车到桥边的时间。",
            c: [],
            h: "分针从 9 顺时针走 3 大格，时针就到下一个整点。",
            a: "7 点 45 分加 15 分钟，正好是 8 点。",
            n: 480,
            v: "83e75070b727",
          },
          {
            t: 490,
            p: "校车7点45分出发，8点10分到校。一路上开了多久？",
            c: ["25 分钟", "35 分钟", "65 分钟"],
            h: "把路程分成两段，先算到 8 点，再加后面的 10 分钟。",
            a: "到 8 点用 15 分钟，从 8 点到 8 点 10 分又用 10 分钟，合起来是 25 分钟。",
            n: null,
            v: "e21a3e278d1a",
          },
          {
            t: 490,
            p: "校车8点10分到校，8点20分上课。它迟到了吗？",
            c: ["早到 10 分钟", "迟到 10 分钟", "刚好到"],
            h: "比一比，8 点 10 分和 8 点 20 分，哪一个更早？",
            a: "还要过 10 分钟才上课。校车提前到了，大家可以安心进教室。",
            n: null,
            v: "18d05cb91405",
          },
        ],
      },
      {
        title: "两张电影票",
        skill: "24 时计时法",
        icon: "film",
        story: "两张票都没印错。小熊拿了上午 9 点的票，小鹿拿了晚上 9 点的票。同样的钟面，一天会出现两次。",
        tasks: [
          {
            t: 540,
            p: "小熊和小鹿拿到了两张电影票。光看这个钟面，能确定是早上还是晚上吗？",
            c: ["不能确定", "一定是早上", "一定是晚上"],
            h: "想想今天早上 9 点和今天晚上 9 点，指针有什么不同。",
            a: "12 小时制的钟面一天转两轮。没有其他信息，不能判断早上或晚上。",
            n: null,
            v: "6f1f01d629e1",
          },
          {
            t: 540,
            p: "小熊的票上写着上午9点。用24时计时法，应该怎么写？",
            c: ["09:00", "19:00", "21:00"],
            h: "上午 9 点是在中午 12 点之前，不用加 12。",
            a: "上午 9 点记作 09:00，晚上 9 点才是 21:00。",
            n: null,
            v: "8241f0d713a4",
          },
          {
            t: 720,
            p: "售票处中午12点休息，一小时后再开门。开门时电子钟显示什么？",
            c: ["13:00", "01:00", "12:01"],
            h: "中午 12 点之后，24 时计时法继续往上数。",
            a: "12 ＋ 1 ＝ 13。下午 1 点，在 24 时计时法里是 13 时。",
            n: null,
            v: "a8e5aefa67cd",
          },
          {
            t: 360,
            p: "大厅的电子钟显示18时30分。请把指针钟拨到这个时间。",
            c: [],
            h: "超过 12 时，小时数可以减去 12，分钟不变。",
            a: "18 － 12 ＝ 6。18 时 30 分是傍晚 6 点半。",
            n: 390,
            v: "d12861113f37",
          },
          {
            t: 540,
            p: "小鹿的票上写着21时。它应该什么时候来看电影？",
            c: ["晚上 9 点", "上午 9 点", "下午 3 点"],
            h: "这是 24 时计时法，21 比 12 大几呢？",
            a: "21 － 12 ＝ 9。21 时是晚上 9 点，比上午 9 点晚 12 小时。",
            n: null,
            v: "64d160be0263",
          },
        ],
      },
      {
        title: "星光舞台倒计时",
        skill: "时、分、秒换算",
        icon: "star",
        story:
          "舞台的灯并没有坏！7 点 58 分开始两分钟倒计时，最后 10 秒全场熄灯。晚上 8 点，星星灯准时亮起。",
        tasks: [
          {
            t: 420,
            p: "星光舞台突然黑了。记录显示，晚上7点开始准备，8点演出。准备了几分钟？",
            c: ["60 分钟", "100 分钟", "30 分钟"],
            h: "7 点到 8 点相隔一小时。分针转一圈要走多少小格？",
            a: "1 小时等于 60 分钟。分针转一圈，时针走一大格。",
            n: null,
            v: "6ef7ddbc9ddd",
          },
          {
            t: 478,
            p: "晚上7点58分开始倒计时。到8点整，还有几分钟？",
            c: ["2 分钟", "42 分钟", "58 分钟"],
            h: "下一小时开始时，分钟会从 59 回到 00。",
            a: "60 － 58 ＝ 2，再过 2 分钟就要开演了。",
            n: null,
            v: "50e647bacf3c",
          },
          {
            t: 478,
            p: "舞台计时器用秒倒数。两分钟，要从多少秒开始倒数？",
            c: ["120 秒", "100 秒", "60 秒"],
            h: "一分钟有 60 秒。两分钟有两个 60 秒。",
            a: "60 ＋ 60 ＝ 120，所以 2 分钟等于 120 秒。",
            n: null,
            v: "50e26594c55b",
          },
          {
            t: 479,
            p: "最后一分钟，秒针走了50小格，灯就灭了。离开演还剩几秒？",
            c: ["10 秒", "50 秒", "20 秒"],
            h: "秒针走一小格是 1 秒，走一整圈是 60 秒。",
            a: "最后 1 分钟有 60 秒。60 － 50 ＝ 10，熄灯时还有 10 秒。",
            n: null,
            v: "e3879a5b0f53",
          },
          {
            t: 478,
            p: "倒计时从晚上7点58分开始，共120秒。请拨出星星灯亮起的时间。",
            c: [],
            h: "120 秒是 2 分钟，从 7 点 58 分再往前走 2 小格。",
            a: "120 秒 ＝ 2 分钟。7 点 58 分再过 2 分钟就是 8 点。演出开始啦！",
            n: 480,
            v: "8321fe4b8713",
          },
        ],
      },
    ],
    ve = {
      bread: "art/2f7b28b013f7.webp",
      paw: "art/77309e991439.webp",
      bell: "art/4735fe218a18.webp",
      bus: "art/fc80a19186a4.webp",
      film: "art/3e510f76392e.webp",
      star: "art/f1995c882e44.webp",
    },
    ye = {
      "863b4e840e17": "audio/bbd5a6dd98e1.mp3",
      "461c26084da8": "audio/5d0bac528c74.mp3",
      "1af08d700c8e": "audio/67d704117f88.mp3",
      "97995a09c58d": "audio/bf792d183d53.mp3",
      "2e93515c4e28": "audio/102c1ffc5de7.mp3",
      "549c79b02e7f": "audio/db2aeac10726.mp3",
      "5453accd03bb": "audio/468840573f83.mp3",
      f6a1cc367277: "audio/31c7f3765e38.mp3",
      "24601b133dc6": "audio/9d67dbe4a1ef.mp3",
      "3063d457269c": "audio/4ff1237456a0.mp3",
      ee381199e409: "audio/057ac4b0fb47.mp3",
      f7a850b69e70: "audio/5ac54342c877.mp3",
      "2956bf809d89": "audio/14c92668c09b.mp3",
      "68c56d045de0": "audio/46e7d5e6383e.mp3",
      "686c03b54695": "audio/2c6b45f8fe72.mp3",
      ef215121cfbb: "audio/3f8ff54d7334.mp3",
      "1e131ad5d17d": "audio/b71ffb66090d.mp3",
      "83e75070b727": "audio/db7a74e9b493.mp3",
      e21a3e278d1a: "audio/f0f0fcdc02a5.mp3",
      "18d05cb91405": "audio/8e1ef8542a58.mp3",
      "6f1f01d629e1": "audio/73283f3fdf25.mp3",
      "8241f0d713a4": "audio/9bb2d4e0484e.mp3",
      a8e5aefa67cd: "audio/3921bc661f3c.mp3",
      d12861113f37: "audio/740e0e91adc7.mp3",
      "64d160be0263": "audio/ca28d9fa86de.mp3",
      "6ef7ddbc9ddd": "audio/655cb997c65e.mp3",
      "50e647bacf3c": "audio/80d9546ddd1c.mp3",
      "50e26594c55b": "audio/2750fdd3c0f4.mp3",
      e3879a5b0f53: "audio/a0223f5d23e5.mp3",
      "8321fe4b8713": "audio/08d2628c54c5.mp3",
    };
  function D(e) {
    return "./" + e;
  }
  const ke = {
      book: '<path d="M6 3h13v18H6a2 2 0 1 1 0-4h13M4 19V5a2 2 0 0 1 2-2m3 0v8l3-2 3 2V3"/>',
      clock: '<circle cx="12" cy="12" r="9.4"/><path d="M12 6v6l4 2"/>',
      sound: '<path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>',
      mute: '<path d="M2 9h4l5-4v14l-5-4H2zM16 9l6 6m0-6-6 6"/>',
      idea: '<path d="M9 17q0-1-2-3a7 7 0 1 1 10 0q-2 2-2 3zM10 21h4M12 17v-6m-2-1 2 2 2-2"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/>',
      next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      go: '<path d="m9 6 6 6-6 6"/>',
      reset: '<path d="M4 4v6h6M4 10a8 8 0 1 1 .35 6"/>',
      close: '<path d="m5 5 14 14M19 5 5 19"/>',
      right: '<path d="m4 12 5 5L20 6"/>',
      search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
      star: '<path fill="currentColor" d="m12 2 3.1 6.2 6.9 1-5 4.9 1.2 6.9-6.2-3.3L5.8 21 7 14.1 2 9.2l6.9-1z"/>',
      left: '<path d="M4 12h16M11 5l-7 7 7 7"/>',
      flag: '<path d="M5 22V3q4-2 8 0t7 0v11q-3 2-7 0t-8 0"/>',
      play: '<path d="M6 4v16l14-8z" fill="currentColor"/>',
      pin: '<path d="M12 7V2m0 20v-5m10-5h-5M7 12H2"/><circle cx="12" cy="12" r="7"/>',
    },
    d = (e) =>
      `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${ke[e]}</svg>`;
  selectAll("[data-shape]").forEach((e) => (e.outerHTML = d(e.dataset.shape)));
  const ie = "clockcat-case-v1",
    ge = () => ({
      last: 0,
      step: [0, 0, 0, 0, 0, 0],
      done: [0, 0, 0, 0, 0, 0],
      review: [],
      sound: true,
    });
  let s = ge();
  try {
    let e = JSON.parse(localStorage.getItem(ie));
    e &&
      U[e.last] &&
      [e.step, e.done].every(
        (t) => Array.isArray(t) && t.length === 6 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 5),
      ) &&
      Array.isArray(e.review) &&
      (s = e);
  } catch {}
  function R() {
    try {
      localStorage.setItem(ie, JSON.stringify(s));
    } catch {}
  }
  let f = s.last,
    u = s.step[f],
    c = false,
    y = false,
    G = false,
    I = false,
    x = [],
    z = [],
    F = false,
    r = 0,
    m = 0,
    K,
    h = null,
    q = 1,
    P = false;
  const H = () => U[f],
    X = () => H().tasks[u],
    B = () => f * 5 + u,
    Z = (e) => String(e).padStart(2, "0"),
    Y = (e, t) => ((e % t) + t) % t,
    ne = (e, t = false) => (t ? Z(Math.floor(e / 60)) : Math.floor(e / 60) % 12 || 12) + ":" + Z(e % 60),
    W = (e) => `<img alt="" draggable="false" src="${D(ve[e])}">`,
    N = getById("sheet"),
    b = getById("dial");
  let oe,
    w = null,
    v = null;
  function se(e) {
    const t = getById("toast");
    t.textContent = e;
    t.hidden = false;
    clearTimeout(oe);
    oe = setTimeout(() => (t.hidden = true), 2050);
  }
  function p(e) {
    s.sound &&
      (v && v.pause(),
      (v = new Audio(D("audio/fx/" + e + ".mp3"))),
      (v.volume = 0.64),
      v.play().catch(() => {}));
  }
  function re() {
    getById("sound").innerHTML = d(s.sound ? "sound" : "mute");
    getById("sound").setAttribute("aria-pressed", s.sound);
    getById("sound").title = s.sound ? "关闭音效" : "打开音效";
  }
  getById("sound").onclick = () => {
    s.sound = !s.sound;
    R();
    k();
    v && v.pause();
    re();
    p("tick");
    se(s.sound ? "音效已开启" : "音效已关闭，仍可点听题");
  };
  function $(e) {
    const t = getById("speak");
    t &&
      ((t.innerHTML = d(e ? "stop" : "sound") + (e ? "停止" : "听题")),
      t.classList.toggle("on", e),
      t.setAttribute("aria-pressed", e));
  }
  function k() {
    w && (w.pause(), (w = null));
    $(false);
  }
  function we() {
    if (w) {
      k();
      return;
    }
    v && v.pause();
    const e = (w = new Audio(D(ye[X().v])));
    $(true);
    e.onended = () => {
      w === e && k();
    };
    e.play().catch(() => {
      w === e && (k(), se("朗读未能播放，请再试一次"));
    });
  }
  function Ae() {
    let e = "",
      t =
        '<defs><radialGradient id="hub" cx="36%" cy="22%" r="76%"><stop stop-color="#fff4af"/><stop offset=".42" stop-color="#f6b739"/><stop offset="1" stop-color="#965112"/></radialGradient><linearGradient id="red"><stop stop-color="#b82b19"/><stop offset=".45" stop-color="#ff6a47"/><stop offset="1" stop-color="#ce2e18"/></linearGradient><linearGradient id="blue"><stop stop-color="#0e4389"/><stop offset=".5" stop-color="#3183db"/><stop offset="1" stop-color="#164987"/></linearGradient></defs>';
    function o(a, i, l, j, me) {
      const te = (Math.PI * a) / 30;
      return `<text x="${(i * Math.sin(te)).toFixed(2)}" y="${(-i * Math.cos(te) + j * 0.35).toFixed(2)}" text-anchor="middle" font-size="${j}" fill="${me}" font-family="Trebuchet MS,Arial,sans-serif" font-weight="bold">${l}</text>`;
    }
    for (let a = 0; a < 60; a++) {
      let i = a % 5 !== 0;
      t += `<path d="M0 -168v${i ? 7 : 13}" stroke="${i ? "#957244" : "#423327"}" stroke-width="${i ? 2.6 : 5}" stroke-linecap="round" transform="rotate(${a * 6})"/>`;
      i || (e += o(a, 132, a / 5 || 12, 38, "#283136"));
    }
    e = '<g class="digits">' + e + '</g><g id="mins">';
    for (let a = 0; a < 60; a += 5) e += o(a, 94, Z(a), 19, "#af422b");
    t += `<g class="hands">
 <g id="hour"><path fill="url(#blue)" stroke="#153d70" stroke-width="2.4" stroke-linejoin="round" d="M-7 16Q0 22 7 16L8-55H14L0-81-14-55H-8Z"/><path stroke="#85c9fb" stroke-width="2.3" d="M-4-52V-12"/></g>
 <g id="minute"><path fill="url(#red)" stroke="#ab311d" stroke-width="2" stroke-linejoin="round" d="M-4 23Q0 27 4 23L5-93H11L0-116-11-93H-5Z"/><path stroke="#ffb387" stroke-width="1.8" d="M-2-92V-17"/><path d="M0-115V-158" stroke="#d53924" stroke-width="3"/><circle cy="-161" r="5.5" fill="#d63925"/></g>
 <g id="second"><path stroke="#078969" stroke-width="3.2" stroke-linecap="round" d="M0 29V-162"/><circle cy="27" r="6" fill="#078969"/></g>
 <circle r="14" stroke="#64370d" stroke-width="2" fill="url(#hub)"/><circle r="6" fill="#433229" stroke="#ffdf87" stroke-width="1.6"/></g>`;
    b.innerHTML = t + e + "</g>";
  }
  function C() {
    return c || (u < 5 && !y && X().n !== null);
  }
  function A() {
    const e = (t, o) => getById(t).setAttribute("transform", "rotate(" + o + ")");
    e("minute", (r % 60) * 6 + m * 0.1);
    e("hour", (r % 720) * 0.5 + m / 120);
    e("second", m * 6);
    getById("second").style.display = c ? "" : "none";
    getById("mins").style.display = c && P ? "" : "none";
    b.classList.toggle("editable", C());
    b.setAttribute("role", C() ? "group" : "img");
    b.setAttribute("tabindex", C() ? "0" : "-1");
    b.setAttribute(
      "aria-label",
      (C() ? "可拨动的钟，方向键调时间。" : "钟面。") +
        "时针在 " +
        (Math.floor(r / 60) % 12 || 12) +
        (r % 60 ? " 和 " + ((Math.floor(r / 60) + 1) % 12 || 12) + " 之间" : "") +
        "，分针从 12 起走了 " +
        (r % 60) +
        " 小格。",
    );
    getById("now") && (getById("now").textContent = ne(r, c) + (c ? ":" + Z(m) : ""));
    c &&
      getById("plain") &&
      (getById("plain").textContent =
        (r < 360 ? "凌晨" : r < 720 ? "上午" : r < 780 ? "中午" : r < 1080 ? "下午" : "晚上") + " " + ne(r));
  }
  function Q(e, t = true) {
    C() &&
      (c && g(),
      (r = Y(r + e, c ? 1440 : 720)),
      (m = 0),
      A(),
      t && p("tick"),
      getById("nudge") && (getById("nudge").hidden = true));
  }
  function de(e) {
    const t = b.getBoundingClientRect();
    let o = (e.clientX - t.left) / t.width - 0.5,
      a = (e.clientY - t.top) / t.height - 0.5;
    return {
      pos: Y((Math.atan2(o, -a) * 30) / Math.PI, 60),
      radius: Math.hypot(o, a) * 360,
    };
  }
  const V = (e, t, o = 60) => Y(e - t + o / 2, o) - o / 2;
  b.onpointerdown = (e) => {
    if (!C() || h || e.button !== 0) return;
    const { pos: t, radius: o } = de(e);
    if (o < 16 || o > 183) return;
    e.preventDefault();
    c && g();
    const a = Math.abs(V(t, r / 12)),
      i = Math.abs(V(t, r % 60)),
      l = o < 112 && a < 5 && (i > a || a < 2);
    b.setPointerCapture(e.pointerId);
    h = {
      id: e.pointerId,
      hour: l,
      prev: l ? Math.floor(r / 60) % 12 : r % 60,
    };
    b.classList.add("drag");
    !l && i > 2 && le(e);
  };
  function le(e) {
    if (!h || e.pointerId !== h.id) return;
    let { pos: t, radius: o } = de(e);
    if (o < 17) return;
    let a = h.hour ? Math.round(t / 5 - (r % 60) / 60) : Math.round(t),
      i = V(a, h.prev, h.hour ? 12 : 60);
    i && (Q(i * (h.hour ? 60 : 1), false), (h.prev = a));
  }
  function Le(e) {
    h && h.id === e.pointerId && ((h = null), b.classList.remove("drag"), p("tick"));
  }
  b.onpointermove = le;
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = Le;
  b.onkeydown = (e) => {
    const t = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: 60,
      ArrowDown: -60,
    }[e.key];
    t && C() && (e.preventDefault(), Q(t));
  };
  function ce(e, t) {
    return `<div class="caseHead"><div class="tag">案件 ${Z(t + 1)}</div><h2 class="${e.title.length > 6 ? "long" : ""}">${e.title}</h2><div class="clueArt">${W(e.icon)}</div></div>`;
  }
  function Fe() {
    let e = "";
    for (let t = 0; t < 5; t++) e += `<b class="${t < u + Number(y) ? "got" : t === u ? "here" : ""}"></b>`;
    return `<div class="progress"><strong>${F ? "复习" : "线索"} ${u + 1}<small> / 5</small></strong><div class="track">${e}</div></div>`;
  }
  function ue() {
    let e = (t, o) =>
      `<div class="adjust"><button data-delta="-${t}" aria-label="减少${o}">−</button><b>${o}</b><button data-delta="${t}" aria-label="增加${o}">＋</button></div>`;
    return `<div class="keys">${e(60, "1 时")}${e(5, "5 分")}${e(1, "1 分")}</div>`;
  }
  function pe() {
    selectAll("[data-delta]").forEach((e) => (e.onclick = () => Q(+e.dataset.delta)));
  }
  function E(e, t, o = "next", a = "primary") {
    return `<button class="${a}" id="${e}">${t}${d(o)}</button>`;
  }
  function Ie() {
    return `<div class="answers ${X().c.some((e) => e.length > 6) ? "wordy" : ""}">${x.map((e, t) => `<button class="choice ${z.includes(e) ? "bad" : ""}" ${z.includes(e) ? "disabled" : ""}><b>${"ABC"[t]}</b><span>${X().c[e]}</span>${d(z.includes(e) ? "close" : "go")}</button>`).join("")}</div>`;
  }
  function xe() {
    return `<div class="setup">
 <div class="read"><span>拖动指针或按键拨钟</span><strong id="now"></strong><button id="reset" title="恢复起始时间" aria-label="恢复起始时间">${d("reset")}</button></div>
 ${ue()}${E("verify", "确认时间", "right")}</div>`;
  }
  function S() {
    const e = X();
    if (u === 5) {
      He();
      return;
    }
    let t = y
      ? `<div class="result" role="status"><strong>${d("right")}线索找到啦！</strong><p>${e.a}</p></div>${E("next", F ? "返回案件簿" : u === 4 ? "揭晓真相" : "下一条线索")}`
      : `<div id="nudge" class="tip" role="status" ${I || G ? "" : "hidden"}>${d("idea")}<span>${G ? "<b>再试试！</b> " : ""}${e.h}</span></div>${e.n !== null ? xe() : Ie()}`;
    if (
      ((N.innerHTML =
        ce(H(), f) +
        `<div class="line">${Fe()}<div class="assist"><button id="speak"></button>${y ? "" : '<button id="hint">' + d("idea") + "提示</button>"}</div></div>
 <div id="question" aria-live="polite">${e.p}</div><div class="interaction">${t}</div>`),
      A(),
      $(!!w),
      (getById("speak").onclick = we),
      y)
    ) {
      getById("next").onclick = Ce;
      return;
    }
    getById("hint").onclick = () => {
      const o = getById("nudge");
      I = o.hidden;
      o.hidden = !I;
      getById("hint").setAttribute("aria-expanded", I);
      I && p("idea");
    };
    e.n === null
      ? selectAll(".choice").forEach((o, a) => (o.onclick = () => ae(x[a])))
      : (pe(),
        (getById("reset").onclick = () => Q(e.t - r)),
        (getById("verify").onclick = () => ae(r === e.n ? 0 : 1)));
  }
  function ae(e) {
    y ||
      c ||
      u === 5 ||
      (k(),
      e
        ? ((G = true),
          z.push(e),
          s.review.includes(B()) || s.review.push(B()),
          R(),
          S(),
          p("retry"),
          getById("nudge").classList.add("shake"))
        : ((y = true),
          p("ding"),
          !G && !I && (s.review = s.review.filter((t) => t !== B())),
          F || ((s.step[f] = u + 1), u === 4 && (s.done[f] = 1)),
          R(),
          S(),
          getById("next").focus({
            preventScroll: true,
          }),
          fe()),
      innerWidth < 721 &&
        N.getBoundingClientRect().bottom > innerHeight - 5 &&
        N.scrollIntoView({
          block: "end",
          behavior: "smooth",
        }));
  }
  function fe() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const e = document.querySelector(".watch");
    for (let t = 0; t < 12; t++) {
      let o = document.createElement("i");
      o.className = "spark";
      o.innerHTML = d("star");
      let a = (t * Math.PI) / 6,
        i = Math.cos(a) * 55,
        l = Math.sin(a) * 42;
      o.style.setProperty("--x", i + "%");
      o.style.setProperty("--y", l + "%");
      o.style.animationDelay = (t % 3) * 0.065 + "s";
      e.append(o);
      setTimeout(() => o.remove(), 1300);
    }
  }
  function Ce() {
    if (F) {
      be();
      _();
      return;
    }
    u === 4 ? (L(f, 5), p("win"), fe()) : (L(f, u + 1), p("page"));
  }
  function L(e, t, o = false) {
    k();
    g();
    c = false;
    F = o;
    f = e;
    u = t;
    document.body.classList.remove("lab");
    getById("practice").innerHTML = d("clock") + "拨钟<span>练习</span>";
    getById("practice").setAttribute("aria-label", "拨钟练习");
    y = G = I = false;
    z = [];
    m = 0;
    h = null;
    F || ((s.last = e), (s.step[e] = t), R());
    r = t === 5 ? (H().tasks[4].n ?? H().tasks[4].t) : X().t;
    x = [0, 1, 2];
    for (let a = 2; a > 0; a--) {
      let i = Math.floor(Math.random() * (a + 1));
      [x[a], x[i]] = [x[i], x[a]];
    }
    S();
    innerHeight < document.body.offsetHeight && window.scrollTo(0, 0);
  }
  function be() {
    L(s.last, s.step[s.last]);
  }
  function He() {
    const e = s.done.every(Boolean);
    let t = f;
    for (let o = 1; o <= 6; o++)
      if (!s.done[(f + o) % 6]) {
        t = (f + o) % 6;
        break;
      }
    N.innerHTML =
      ce(H(), f) +
      `<div class="resolved"><div class="medal">${d("star")} ${e ? "六案全破 · 时间大师" : "案件侦破"} ${d("star")}</div><p>${H().story}</p><div class="count">${H().skill} · 已集齐 5 条线索</div></div>${E("next", e ? "查看案件簿" : "下一案 · " + U[t].title)}<button class="replay" id="replay">${d("reset")}重玩本案</button>`;
    A();
    getById("next").onclick = () => {
      e ? _() : (L(t, s.step[t]), p("page"));
    };
    getById("replay").onclick = () => {
      L(f, 0);
      p("page");
    };
  }
  let O;
  function T() {
    getById("cover").hidden = true;
    document.body.classList.remove("open");
    getById("main").inert = false;
    O &&
      O.isConnected &&
      O.focus({
        preventScroll: true,
      });
  }
  function _() {
    k();
    g();
    p("page");
    const e = s.done.filter(Boolean).length;
    let t = U.map((i, l) => {
        let j = s.step[l];
        return `<button data-case="${l}" class="entry ${l === f && !c && !F ? "selected" : ""}"><div class="thumb">${W(i.icon)}</div><div><small>案件 ${Z(l + 1)}　${s.done[l] && j === 5 ? "已侦破" : j + " / 5"}</small><h3>${i.title}</h3><span>${i.skill}</span></div>${d("go")}</button>`;
      }).join(""),
      o = s.review
        .map(
          (i) =>
            `<button data-r="${i}">${U[Math.floor(i / 5)].title} · 线索 ${(i % 5) + 1} ${d("go")}</button>`,
        )
        .join(""),
      a =
        !c && !F && u !== 5 && (u !== 0 || y || G)
          ? '<button class="replay" id="again">' + d("reset") + "从头调查本案</button>"
          : "";
    getById("modal").innerHTML =
      `<div class="bookHead"><h2 id="heading">${d("book")}案件簿</h2><b>已侦破 ${e} / 6</b><button id="close" aria-label="关闭案件簿">${d("close")}</button></div><div class="entries">${t}</div>${a}${o ? '<div class="review"><strong>再练一遍</strong><p>独立答对后，这条线索会从这里移除。</p>' + o + "</div>" : ""}`;
    O = document.activeElement;
    getById("cover").hidden = false;
    document.body.classList.add("open");
    getById("main").inert = true;
    getById("modal").scrollTop = 0;
    getById("close").focus();
    getById("close").onclick = T;
    getById("again") &&
      (getById("again").onclick = () => {
        T();
        L(f, 0);
      });
    selectAll("[data-case]").forEach(
      (i) =>
        (i.onclick = () => {
          const l = +i.dataset.case;
          T();
          L(l, s.step[l]);
          p("page");
        }),
    );
    selectAll("[data-r]").forEach(
      (i) =>
        (i.onclick = () => {
          const l = +i.dataset.r;
          T();
          L(Math.floor(l / 5), l % 5, true);
          p("page");
        }),
    );
  }
  getById("cases").onclick = _;
  getById("cover").onclick = (e) => {
    e.target === getById("cover") && T();
  };
  document.addEventListener("keydown", (e) => {
    var t;
    if (!getById("cover").hidden) {
      if ((e.key === "Escape" && T(), e.key === "Tab")) {
        const o = selectAll("#modal button"),
          a = o[0],
          i = o[o.length - 1];
        e.shiftKey && document.activeElement === a && (e.preventDefault(), i.focus());
        !e.shiftKey && document.activeElement === i && (e.preventDefault(), a.focus());
      }
      return;
    }
    c && e.key === "Escape" && ee();
    !c &&
      u < 5 &&
      !y &&
      !e.repeat &&
      ["1", "2", "3"].includes(e.key) &&
      ((t = selectAll(".choice")[+e.key - 1]) == null || t.click());
  });
  let he;
  function g() {
    clearInterval(K);
    K = 0;
    getById("go") && (getById("go").innerHTML = d("play") + "走一走");
  }
  function J() {
    if (K) {
      g();
      return;
    }
    getById("go").innerHTML = d("stop") + "暂停";
    K = setInterval(() => {
      ++m === 60 && ((r = (r + 1) % 1440), (m = 0), p("ding"));
      A();
    }, 1e3 / q);
  }
  function ee() {
    g();
    c = false;
    k();
    document.body.classList.remove("lab");
    getById("practice").innerHTML = d("clock") + "拨钟<span>练习</span>";
    getById("practice").setAttribute("aria-label", "拨钟练习");
    m = 0;
    r = he;
    S();
    p("page");
    window.scrollTo(0, 0);
  }
  function Me() {
    he = r;
    k();
    c = true;
    m = 0;
    r = 570;
    P = false;
    q = 1;
    document.body.classList.add("lab");
    getById("practice").innerHTML = d("left") + "返回<span>案件</span>";
    getById("practice").setAttribute("aria-label", "返回案件");
    N.innerHTML = `<div class="caseHead"><div class="tag">练习室</div><h2>自由拨钟</h2><div class="clueArt">${W("bell")}</div></div>
 <div class="labBody">
 <div class="display"><strong id="now"></strong><span id="plain"></span></div>
 <p>拖动指针或按键，看看时间怎么变。</p>
 ${ue()}
 <div class="extras"><button id="labels">显示分钟数</button><button id="present">现在几点</button></div>
 <div class="demo"><p>绿色是秒针。走一圈是 60 秒，也就是 1 分钟。</p><div><button id="go">${d("play")}走一走</button><button id="speed">正常速度</button><button id="zero" aria-label="秒针归零">秒针归零</button></div></div>
 ${E("leave", "返回案件", "left")}</div>`;
    pe();
    A();
    p("page");
    window.scrollTo(0, 0);
    getById("labels").onclick = () => {
      P = !P;
      getById("labels").textContent = P ? "隐藏分钟数" : "显示分钟数";
      A();
      p("tick");
    };
    getById("present").onclick = () => {
      g();
      const e = new Date();
      r = e.getHours() * 60 + e.getMinutes();
      m = e.getSeconds();
      q = 1;
      getById("speed").textContent = "正常速度";
      A();
      J();
    };
    getById("go").onclick = J;
    getById("speed").onclick = () => {
      q = q === 1 ? 10 : 1;
      getById("speed").textContent = q === 1 ? "正常速度" : "10 倍速";
      K && (g(), J());
    };
    getById("zero").onclick = () => {
      g();
      m = 0;
      A();
    };
    getById("leave").onclick = ee;
  }
  getById("practice").onclick = () => (c ? ee() : Me());
  document.addEventListener("visibilitychange", () => {
    document.hidden && (k(), g(), v && v.pause());
  });
  Ae();
  re();
  be();
})();
