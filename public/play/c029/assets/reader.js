"use strict";

(() => {
  const xe = [
      [
        [
          0,
          "支",
          "铅笔",
          "zhī",
          "qiān bǐ",
          "铅笔、钢笔细又长，数笔常常用“支”。",
          "想一想，钢笔和毛笔也用这个量词。",
          "b00a89937b80",
          "5685266a2225",
          1176,
        ],
        [
          1,
          "本",
          "图书",
          "běn",
          "tú shū",
          "一页页纸装订成册，可以说“一本图书”。",
          "翻开封面，里面有许多页。",
          "91701840388f",
          "70e8f60e51eb",
          1176,
        ],
        [
          2,
          "把",
          "雨伞",
          "bǎ",
          "yǔ sǎn",
          "手握着伞柄撑伞，数伞常用“把”。",
          "下雨时，用手握住伞柄。",
          "e71bbc12e199",
          "85a52fe1dbd2",
          1368,
        ],
        [
          3,
          "双",
          "鞋子",
          "shuāng",
          "xié zi",
          "一左一右两只鞋，配在一起是一双。",
          "数一数，左脚和右脚各有一只。",
          "65d11894dd5a",
          "33b46e077edb",
          1176,
        ],
        [
          4,
          "串",
          "葡萄",
          "chuàn",
          "pú tao",
          "一颗颗葡萄连在果梗上，合起来是一串。",
          "数的是连在一起的一整挂葡萄。",
          "4d6b53ebe2fe",
          "48ecc1eb45f4",
          1368,
        ],
        [
          5,
          "件",
          "上衣",
          "jiàn",
          "shàng yī",
          "上衣、外套和衬衫，单独数时常用“件”。",
          "想想数外套时怎么说。",
          "5bfbd440ba79",
          "24e0f74fdc1d",
          1176,
        ],
        [
          6,
          "盏",
          "台灯",
          "zhǎn",
          "tái dēng",
          "数一盏盏点亮的灯，常用“盏”。",
          "这个量词也能用来数灯笼。",
          "643b0a4c2593",
          "808f1ca96828",
          1176,
        ],
        [
          7,
          "副",
          "眼镜",
          "fù",
          "yǎn jìng",
          "两片镜片和镜架合成一副完整的眼镜。",
          "镜片和镜架装在一起，是一整套用具。",
          "2892c92f44b7",
          "007f46826ecb",
          1176,
        ],
        [
          8,
          "条",
          "围巾",
          "tiáo",
          "wéi jīn",
          "围巾长长的，和丝带一样可以用“条”。",
          "它又长又软，还能绕脖子。",
          "641670177b61",
          "ffa1d585beb2",
          1176,
        ],
        [
          9,
          "瓶",
          "水",
          "píng",
          "shuǐ",
          "按装水的容器来数，这样的一份是一瓶水。",
          "看看水装在什么容器里。",
          "ec70f85f164f",
          "6cfa93c2ead3",
          936,
        ],
        [
          10,
          "块",
          "手表",
          "kuài",
          "shǒu biǎo",
          "戴在手腕上的表，常说“一块手表”。",
          "这个量词也可以用来数橡皮。",
          "93fb05591283",
          "7668a4af175d",
          1176,
        ],
        [
          11,
          "束",
          "鲜花",
          "shù",
          "xiān huā",
          "好几朵鲜花扎在一起，成了一束鲜花。",
          "花茎扎在一起，整捧送给别人。",
          "020ced200a32",
          "26e2067b53e7",
          1176,
        ],
        [
          12,
          "个",
          "苹果",
          "gè",
          "píng guǒ",
          "图里是一个完整的苹果，日常常用“个”来数。",
          "数的是整个苹果，没切开。",
          "24e54b2fbbbc",
          "573633b95a4b",
          1176,
        ],
        [
          13,
          "根",
          "香蕉",
          "gēn",
          "xiāng jiāo",
          "从一把香蕉里掰下一根，长长弯弯的。",
          "只拿了长长的一根，和数蜡烛的量词相同。",
          "bc5ed01dbcd6",
          "1f282122b66c",
          1368,
        ],
        [
          14,
          "盒",
          "牛奶",
          "hé",
          "niú nǎi",
          "牛奶装在纸盒里，连包装一起数就是一盒。",
          "看看装牛奶的方方正正的纸包装。",
          "36a8be0040d1",
          "c91bedf521d4",
          1368,
        ],
        [
          15,
          "块",
          "蛋糕",
          "kuài",
          "dàn gāo",
          "大蛋糕切开后，分出来的这样一份可以用“块”。",
          "图里是从大蛋糕上切下来的厚厚一份。",
          "a581eda7ee8b",
          "6ba6d7eaf266",
          912,
        ],
        [
          16,
          "碗",
          "米饭",
          "wǎn",
          "mǐ fàn",
          "把米饭盛进碗里，就是一碗米饭。",
          "米饭盛在什么餐具里？",
          "84eeb7e747a6",
          "b9390c8cdf42",
          1176,
        ],
        [
          17,
          "杯",
          "果汁",
          "bēi",
          "guǒ zhī",
          "果汁倒在杯子里，用“杯”计量。",
          "拿起这份果汁，可以直接喝。",
          "e523fd82877d",
          "bef071a6140b",
          1176,
        ],
        [
          18,
          "片",
          "面包",
          "piàn",
          "miàn bāo",
          "按切好的薄片来数，说“一片面包”。",
          "看看切面，它是薄薄的一层。",
          "f438eb03fc20",
          "90d6c2f4d72a",
          1176,
        ],
        [
          19,
          "盘",
          "饺子",
          "pán",
          "jiǎo zi",
          "饺子盛在盘子里，端上来的是一盘饺子。",
          "图里有许多饺子，按盛放的餐具数。",
          "e807fdc29d8d",
          "91655053e7db",
          1368,
        ],
        [
          20,
          "瓣",
          "橘子",
          "bàn",
          "jú zi",
          "剥开橘子，掰下来的每一小份果肉叫一瓣。",
          "想想一头蒜掰开后怎么数。",
          "18d4536d36a4",
          "e2db8a344424",
          1176,
        ],
        [
          21,
          "颗",
          "糖果",
          "kē",
          "táng guǒ",
          "像小珠子一样的糖果，可以用“颗”来数。",
          "这个量词也可以用来数星星。",
          "bbacce984744",
          "a7529fc53e09",
          1368,
        ],
        [
          22,
          "朵",
          "蘑菇",
          "duǒ",
          "mó gu",
          "蘑菇的伞盖像盛开的花，常说“一朵蘑菇”。",
          "它的伞盖像一朵小花。",
          "7a7c92b7f932",
          "feb8d432681f",
          1176,
        ],
        [
          23,
          "笼",
          "包子",
          "lóng",
          "bāo zi",
          "蒸笼里有许多个包子，一起数就是一笼包子。",
          "看一看蒸包子用的竹制容器。",
          "15208a93938c",
          "9d31c23687b7",
          1176,
        ],
        [
          24,
          "张",
          "贺卡",
          "zhāng",
          "hè kǎ",
          "贺卡是扁平的纸制品，常用“张”来数。",
          "把它摊平，和纸一样薄。",
          "3aa9d65f111d",
          "67356b86a488",
          1368,
        ],
        [
          25,
          "本",
          "字典",
          "běn",
          "zì diǎn",
          "字典的书页装订成册，和图书一样用“本”。",
          "查字时要翻开一页页纸。",
          "c993fb201034",
          "39cab496577b",
          1368,
        ],
        [
          26,
          "把",
          "剪刀",
          "bǎ",
          "jiǎn dāo",
          "剪刀有手柄，拿在手里的工具常用“把”。",
          "握住手柄，咔嚓咔嚓就能剪纸。",
          "8398c348b235",
          "4200a3371dfd",
          1176,
        ],
        [
          27,
          "块",
          "橡皮",
          "kuài",
          "xiàng pí",
          "这样一小块橡皮，能把铅笔字擦掉。",
          "和数切好的蛋糕用同一个量词。",
          "93a78bea6780",
          "888a5df9d71a",
          1368,
        ],
        [
          28,
          "卷",
          "胶带",
          "juǎn",
          "jiāo dài",
          "长长的胶带绕在圆筒上，可以按“卷”来数。",
          "绕成一圈又一圈，能拉开来用。",
          "6616d8d28e16",
          "482c10ce3f71",
          1176,
        ],
        [
          29,
          "盒",
          "彩铅",
          "hé",
          "cǎi qiān",
          "许多支彩铅装在同一个盒子里，合起来是一盒彩铅。",
          "数整份包装，里面有好几支笔。",
          "c035106832b9",
          "e4c5aa7a24fe",
          1176,
        ],
        [
          30,
          "支",
          "毛笔",
          "zhī",
          "máo bǐ",
          "毛笔虽然有软软的笔头，数起来也和铅笔一样用“支”。",
          "想想数铅笔时怎么说。",
          "902688c2aba4",
          "7332cf9c6b84",
          1152,
        ],
        [
          31,
          "台",
          "计算器",
          "tái",
          "jì suàn qì",
          "计算器是小型电子设备，和电脑一样可以用“台”。",
          "找一个也能用来数电脑的量词。",
          "3f72ab12f6c4",
          "b28a0d3dd83a",
          1368,
        ],
        [
          32,
          "瓶",
          "墨水",
          "píng",
          "mò shuǐ",
          "墨水装在带盖的玻璃瓶里，常说“一瓶墨水”。",
          "按装墨水的容器数。",
          "9bcea3d2c10a",
          "f07dda0fe8d8",
          1368,
        ],
        [
          33,
          "个",
          "书包",
          "gè",
          "shū bāo",
          "书包是一个可以装书的包，日常数它常用“个”。",
          "和数整个苹果用相同的量词。",
          "35b0288c14db",
          "af4e50cf45e7",
          1368,
        ],
        [
          34,
          "枚",
          "图钉",
          "méi",
          "tú dīng",
          "图钉小小的，数这种小物件可以用“枚”。",
          "和数硬币、邮票用相同的量词。",
          "bce30ebb7d1d",
          "9679daa7546e",
          1176,
        ],
        [
          35,
          "摞",
          "图书",
          "luò",
          "tú shū",
          "好几本图书整整齐齐叠起来，合起来叫一摞。",
          "看看有多少本书叠在一起。",
          "3217934b734a",
          "b27b3809a6ca",
          1176,
        ],
        [
          36,
          "顶",
          "帽子",
          "dǐng",
          "mào zi",
          "帽子戴在头顶，数帽子时常用“顶”。",
          "想想帽子戴在头的哪个位置。",
          "0ad8d61821e5",
          "bc487172a070",
          1176,
        ],
        [
          37,
          "双",
          "手套",
          "shuāng",
          "shǒu tào",
          "左右手各一只，两只手套配成一双。",
          "一左一右要配对，和数鞋子一样。",
          "e1de79c30422",
          "f62e6d890381",
          1176,
        ],
        [
          38,
          "盏",
          "灯笼",
          "zhǎn",
          "dēng long",
          "灯笼也是灯，数灯时可以用“盏”。",
          "和台灯用同一个量词。",
          "0db382ae897d",
          "1cc39d828a86",
          1176,
        ],
        [
          39,
          "台",
          "相机",
          "tái",
          "xiàng jī",
          "相机是一种摄影设备，可以说“一台相机”。",
          "找一个也能用来数计算器的量词。",
          "0341ff40845c",
          "6416cb9f9c63",
          1176,
        ],
        [
          40,
          "朵",
          "玫瑰",
          "duǒ",
          "méi gui",
          "数一朵盛开的玫瑰花，用“朵”。",
          "花瓣都围着一个花心。",
          "fbd03e3388ba",
          "d57b34bf7517",
          1176,
        ],
        [
          41,
          "条",
          "丝带",
          "tiáo",
          "sī dài",
          "丝带又细又长，像围巾一样可以用“条”。",
          "它能系成蝴蝶结，展开后是长长的。",
          "535b13679d9f",
          "4e771943cf64",
          1368,
        ],
        [
          42,
          "串",
          "珍珠",
          "chuàn",
          "zhēn zhū",
          "把许多颗珍珠穿在一起，就成了一串珍珠。",
          "许多小珠子用线连在了一起。",
          "60d1a37f3204",
          "dd66cf122a70",
          1368,
        ],
        [
          43,
          "面",
          "鼓",
          "miàn",
          "gǔ",
          "鼓有绷紧的鼓面，常说“一面鼓”。",
          "鼓槌敲在鼓的什么位置？",
          "f63fc9bcfe9e",
          "73a97df61ef1",
          1368,
        ],
        [
          44,
          "支",
          "笛子",
          "zhī",
          "dí zi",
          "笛子是细长的管乐器，常说“一支笛子”。",
          "竖起来看，笛子像一支长长的笔。",
          "5e40cb94049b",
          "fa46b6e134be",
          1368,
        ],
        [
          45,
          "把",
          "提琴",
          "bǎ",
          "tí qín",
          "提琴是拿在手中演奏的乐器，常说“一把提琴”。",
          "演奏时，手要握住琴颈。",
          "31795a2a62f4",
          "9dfe1bccdd22",
          1368,
        ],
        [
          46,
          "幅",
          "画",
          "fú",
          "huà",
          "数绘画、书法等作品，常用“幅”。",
          "这个量词带巾字旁，常用来数书画作品。",
          "e6c404ac57f6",
          "0ddcf3a77cc7",
          912,
        ],
        [
          47,
          "根",
          "蜡烛",
          "gēn",
          "là zhú",
          "一根蜡烛直直长长的，和数香蕉的量词相同。",
          "想想长长的筷子单独一支怎么数。",
          "517afec507ff",
          "12f199b9f7cf",
          1176,
        ],
      ],
      [
        ["小熊百货", "日用好物"],
        ["美味食集", "水果点心"],
        ["开学文具店", "书桌用品"],
        ["礼物工坊", "惊喜礼品"],
      ],
    ],
    [m, I] = xe,
    r = (e) => document.querySelector(e),
    le = (e) => Array.from(document.querySelectorAll(e)),
    u = r("#modal"),
    v = r("#voice"),
    j = r("#fx"),
    de = "xl.shopping.v1",
    o = {
      read: true,
      sound: true,
      py: true,
      auto: true,
      errors: [],
      best: {},
      round: null,
    };
  let $ = false;
  try {
    Object.assign(o, JSON.parse(localStorage.getItem(de) || "{}"));
    [o.round, o.parked].forEach((e) => {
      e && e.mode === 2 && (e.mode = 1);
      e && e.oldmode === 2 && (e.oldmode = 1);
    });
  } catch {
    $ = true;
  }
  function g() {
    try {
      localStorage.setItem(de, JSON.stringify(o));
    } catch {
      $ = true;
    }
  }
  const k = (e, t) => e.map(t).join(""),
    ce = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      );
  const Se = {
    down: "M5 9L12 16L19 9",
    next: "M4 12H20M13 5L20 12L13 19",
    prev: "M20 12H4M11 5L4 12L11 19",
    play: "M7 4L20 12L7 20Z",
    speaker: "M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19",
    mute: "M3 9H7L12 5V19L7 15H3ZM16 10L21 15M21 10L16 15",
    close: "M6 6L18 18M6 18L18 6",
    ok: "M4 12L9 17L20 6",
    pause: "M8 5V19M16 5V19",
    bulb: "M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17ZM10 21H14M12 16V11L9.5 9M12 11L14 9",
    redo: "M4 4V10H10M4 10A8.5 8.5 0 1 1 6 18",
    bag: "M5 7H19L21 21H3ZM9 9V5A3 3 0 0 1 15 5V9",
    point:
      "M8 12V5a2 2 0 1 1 4 0v6-2a2 2 0 0 1 4 0v3-1a2 2 0 0 1 4 0v4q0 7-6 7h-2c-3 0-4-1-6-4l-3-5q0-3 3-2l2 3z",
    cards: "M9 5H20Q22 5 22 7V18Q22 20 20 20H9Q7 20 7 18V7Q7 5 9 5ZM3 8V17M11 10H18M11 15H16",
    time: "M21 13A9 9 0 1 1 3 13A9 9 0 1 1 21 13ZM12 8V13L15 15M9 1H15",
  };
  function d(e, t = 20) {
    return `<svg width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true" fill="${e === "play" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${e === "pause" ? 4 : 2.3}" stroke-linejoin="round" stroke-linecap="round"><path d="${Se[e]}"/></svg>`;
  }
  const Ee = {
      hint: '<path d="M12 22C12 18 7 18 7 11a9 9 0 1 1 18 0c0 7-5 7-5 11Z" fill="#ffd452" stroke="#945220"/><path d="M12 25h8l-2 4h-4Z" fill="#81d9c5" stroke="#325d54"/><path d="M16 21v-7l-3-3m3 3 3-3" stroke="#b6691a"/><path d="M11 9l2-2" stroke="white"/>',
      bag: '<path d="M5 10H26L29 28H3Z" fill="#ffbb5c" stroke="#99552a"/><path d="M11 13V8a5 5 0 0 1 10 0v5" stroke="#99552a"/><path d="M11 19v1m10-1v1m-7 1q2 3 4 0" stroke="#65431f"/>',
      book: '<path d="M7 4H26v24H7Q4 28 4 25V7Q4 4 7 4Z" fill="#7dbeff" stroke="#365788"/><path d="M26 22H8q-6 0-3 5h21Z" fill="white" stroke="#365788"/><path d="M10 4V21" stroke="#365788"/><path d="M15 9L21 15M15 15L21 9" stroke="#fff"/>',
      star: '<path d="M14 4Q16 0 18 4L21.5 10L29 11Q32 12 29 15L24 20L25 27Q25 31 21 29L16 26L9 29Q6 31 7 26L8 20L3 15Q0 11 4 11L11 10Z" fill="#ffcd39" stroke="#c47b0c"/><path d="M8 14L13 13L16 7" stroke="#fff9c4"/>',
    },
    w = (e, t = 28) =>
      `<svg class="art ${e}" width="${t}" height="${t}" viewBox="0 0 32 32" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ee[e]}</svg>`,
    c = (e, t, s = "soft", i = "") => `<button data-act="${e}" class="${s}" ${i}>${t}</button>`,
    U = (e) => "./art/p" + e + ".webp",
    ue = (e) => "一" + m[e][1] + m[e][2],
    D = Object.fromEntries(m.map((e) => [e[1], e[3]])),
    pe = (e) => ce(12).map((t) => 12 * e + t),
    x = (e) => {
      const t = e.slice();
      for (let s = t.length - 1; s > 0; s--) {
        const i = Math.floor(Math.random() * (s + 1));
        [t[s], t[i]] = [t[i], t[s]];
      }
      return t;
    },
    H = (e, t) => {
      e.includes(t) || e.push(t);
    };
  let n = o.round,
    l,
    p = "ask",
    E = [],
    h = null,
    S = 0,
    fe = "",
    y = 1,
    L,
    ie,
    W = "",
    F;
  let me = 0;
  const he = ["轻松练", "标准场"];
  function _(e) {
    let t = r("#notice");
    t.textContent = e;
    t.className = "show";
    clearTimeout(ie);
    ie = setTimeout(() => (t.className = ""), 1900);
  }
  function Y(e) {
    o.sound && ((j.src = "./audio/" + e + ".mp3"), j.play().catch(() => {}));
  }
  function ee() {
    const e = !v.paused;
    le("[data-clip]").forEach((t) => {
      const s = e && t.dataset.clip === W;
      t.innerHTML = d(s ? "pause" : "speaker", t.classList.contains("talk") ? 22 : 17);
      t.classList.toggle("playing", s);
      t.setAttribute("aria-pressed", String(s));
    });
  }
  v.onpause = v.onplay = v.onended = ee;
  function q(e, t = false, s = true) {
    const i = m[e][t ? 8 : 7];
    if (!(!s && !o.read)) {
      if (W === i && !v.paused && s) {
        v.pause();
        return;
      }
      W = i;
      v.src = "./audio/" + i + ".mp3";
      v.play().catch((a) => {
        a.name !== "AbortError" && _("请再点一次喇叭，或检查音频文件");
      });
      ee();
    }
  }
  function M() {
    v.pause();
    j.pause();
    W = "";
  }
  function V(e, t, s = "") {
    clearTimeout(L);
    h && N();
    M();
    u.className = s;
    u.innerHTML = `<div class="dt"><h2 id="title">${e}</h2>${c("close", d("close", 19), "exit", 'aria-label="关闭"')}</div>${t}`;
    u.open || (u.showModal ? u.showModal() : u.setAttribute("open", ""));
    u.scrollTop = 0;
  }
  function Q() {
    u.open &&
      (M(),
      u.close ? u.close() : u.removeAttribute("open"),
      (F = performance.now()),
      p === "win" && Me() && ye(650));
  }
  u.addEventListener("cancel", (e) => {
    e.preventDefault();
    Q();
  });
  u.addEventListener("click", (e) => {
    if ((e.isTrusted && e.detail > 0 && performance.now() - J < 510) || e.target !== u) return;
    const t = u.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && Q();
  });
  function ve() {
    y = n.review ? (n.oldmode ?? 1) : n.mode;
    ge();
  }
  function ge() {
    const e = `<div class="modes">${k(he, (t, s) => c("mode/" + s, t, "style " + (s === y ? "chosen" : ""), 'aria-pressed="' + (s === y) + '"'))}</div>
 <p class="micro">${["每次选 6 张量词卡中的一张，慢慢来。", "每次有 12 张量词卡，挑出最合适的一张。"][y]}</p>
 <div class="shops">${k(I, ([t, s], i) => {
   let a = o.best[y + "_" + i] || 0;
   return c(
     "choose/" + i,
     `<img src="${U(12 * i)}" alt=""><span><small>第 ${i + 1} 关 · 12 件</small><b>${t}</b><em>${a ? w("star", 17).repeat(a) : s}</em></span>${d("next", 18)}`,
     "rowshop",
   );
 })}</div>
 <div class="pair">${n.review && o.parked ? c("restore", d("prev", 17) + "回到原单") : c("restart", d("redo", 17) + "重玩本关")}${c("close", "继续购物", "primary")}</div>`;
    V("选择货架", e);
  }
  function R(e, t = false) {
    if (
      ((me = e), !t && (o.parked || (p !== "over" && (n.done.length || n.misses.length || n.used.length))))
    ) {
      V(
        "重新开一单？",
        `<p>切换后，这一单的购物进度会重新开始。已收集的星星和错题都会保留。</p><div class="pair">${c("close", "继续本单") + c("sure", "确认开始", "primary")}</div>`,
      );
      return;
    }
    C(e, y);
  }
  function C(e = 0, t = 1, s = false) {
    Q();
    clearTimeout(L);
    M();
    s || delete o.parked;
    const i = x(s ? o.errors : pe(e));
    if (!i.length) {
      _("错题都练完啦");
      return;
    }
    if (!s && e === 0) {
      const a = i.indexOf(0);
      [i[a], i[0]] = [i[0], i[a]];
    }
    n = o.round = {
      level: e,
      mode: s ? 0 : t,
      oldmode: t,
      review: s,
      todo: i,
      done: [],
      misses: [],
      used: [],
      left: 9e4,
      complete: false,
    };
    K();
    window.scrollTo(0, 0);
  }
  function T() {
    const e = n.done.length,
      t = n.todo.length;
    r("#select").innerHTML = n.review
      ? "错题练习" + d("down", 17)
      : `<span>第 ${n.level + 1} 关</span><b>${I[n.level][0]}</b>${d("down", 17)}`;
    r("#fill").style.width = (100 * e) / t + "%";
    r("#num").textContent = e + " / " + t;
    r("#audio").innerHTML = d(o.sound || o.read ? "speaker" : "mute", 23);
    r("#badge").textContent = e;
    r("#hint").innerHTML = w("hint") + "提示";
    r("#bag").innerHTML = w("bag") + "购物袋";
    r("#wrong").innerHTML = w("book") + "错题本" + (o.errors.length ? `<i>${o.errors.length}</i>` : "");
    r("#pinyin").setAttribute("aria-checked", String(o.py));
    r("#caption").innerHTML = d("cards", 21) + (n.mode === 0 ? "选一选" : "选量词");
  }
  const Qe = {
    2: "支顶",
    3: "只",
    4: "颗粒个",
    5: "套",
    6: "台个",
    7: "双",
    8: "根",
    9: "杯壶",
    10: "只",
    11: "把捧扎朵枝支",
    12: "颗只",
    13: "个支",
    14: "杯瓶",
    15: "片个",
    16: "盘盒",
    17: "瓶盒",
    18: "块个",
    19: "个碗笼",
    20: "片个块",
    21: "粒个块",
    22: "个棵",
    23: "盘个",
    24: "幅个",
    25: "部",
    26: "个",
    27: "个片",
    28: "个圈盘",
    29: "支把套",
    30: "枝",
    31: "个部",
    32: "盒",
    33: "只件",
    34: "个颗",
    35: "本套",
    36: "个",
    37: "副只",
    38: "个只",
    39: "部架",
    40: "枝支束",
    41: "根卷",
    42: "颗",
    43: "只个",
    44: "根管把",
    45: "支",
    46: "张",
    47: "支只",
  };
  function be(e) {
    let t = Qe[e] || "",
      s = m[e][1];
    const i = x(pe(Math.floor(e / 12)).map((f) => m[f][1])),
      a = [s];
    for (const f of [...i, ...x(Object.keys(D))])
      if ((t.includes(f) || H(a, f), a.length === (n.mode === 0 ? 6 : 12))) break;
    return x(a);
  }
  function ke() {
    r("#keys").className = (E.length === 6 ? "few " : "") + (o.py ? "" : "nosound");
    r("#keys").innerHTML = k(
      E,
      (e, t) =>
        `<button class="tile" data-word="${t}" aria-label="${e} ${D[e]}" ${p !== "ask" ? "disabled" : ""}><span>${D[e]}</span><b>${e}</b></button>`,
    );
    p === "ask" && S === 2 && te();
  }
  function te() {
    const e = r('[data-word="' + E.indexOf(m[l][1]) + '"]');
    e && e.classList.add("shine");
  }
  function Le(e = false) {
    const [t, s, i] = m[l];
    r("#sentence").innerHTML =
      `${c("listen", d("speaker", 22), "talk", `aria-label="${e ? "听正确搭配" : "听题目"}" data-clip="${m[l][e ? 8 : 7]}"`)}<div>我想买一<button aria-label="${e ? s : "量词空格"}" class="hole ${e ? "filled" : ""}" data-act="${e ? "listen" : "blank"}">${e ? s : "?"}</button>${i}</div>`;
    ee();
  }
  function A(e = "", t = "") {
    r("#message").className = t;
    r("#message").innerHTML = e || d("point", 18) + "点击量词，或把它拖到商品上";
  }
  function K() {
    if (n.done.length === n.todo.length) return O();
    clearTimeout(L);
    M();
    l = n.todo[n.done.length];
    p = "ask";
    fe = "";
    S = 0;
    r("#product").src = U(l);
    r("#product").alt = m[l][2];
    r(".scene").classList.remove("buy", "hoverZone");
    r(".game").classList.remove("hoverZone");
    r("#sparks").innerHTML = "";
    E = be(l);
    T();
    ke();
    Le();
    A();
    F = performance.now();
    g();
  }
  function Ce() {
    if (p === "over") return G();
    p === "ask" && ((S = 2), H(n.used, l), g(), Y("pop"), A(d("bulb", 18) + m[l][6], "warm"), te());
  }
  function Fe(e) {
    const t = m[l];
    return t[2] === "图书"
      ? l === 35
        ? "数的是叠在一起的好几本书哦。"
        : "这里只有一本，想想成册的书怎么数。"
      : e === "颗" && l === 4
        ? "数的是连在一起的整挂葡萄。"
        : e === "双" && l === 7
          ? "眼镜的镜片由镜架连在一起。"
          : t[6];
  }
  function Je(e, t) {
    fe = e;
    S++;
    H(n.misses, l);
    H(o.errors, l);
    g();
    Y("oops");
    const s = r('[data-word="' + t + '"]');
    s &&
      (s.classList.remove("shake"),
      s.offsetWidth,
      s.classList.add("shake"),
      setTimeout(() => s.classList.remove("shake"), 480));
    T();
    A(d("bulb", 18) + Fe(e), "warm");
    S >= 2 && ((S = 2), te());
  }
  const Me = () => o.auto;
  function ye(e) {
    clearTimeout(L);
    L = setTimeout(() => {
      !u.open && p === "win" && we();
    }, e);
  }
  function we() {
    p === "win" && (n.done.length >= n.todo.length ? O() : K());
  }
  function Te(e) {
    if (p !== "ask" || u.open) return;
    const t = E[e],
      s = m[l];
    if (t !== s[1]) return Je(t, e);
    p = "win";
    v.pause();
    clearTimeout(L);
    n.done.push(l);
    !n.misses.includes(l) && !n.used.includes(l) && (o.errors = o.errors.filter((a) => a !== l));
    g();
    T();
    Le(true);
    le(".tile").forEach((a, f) => {
      a.disabled = true;
      a.classList.remove("shine", "shake");
      e === f && a.classList.add("correct");
    });
    const i = n.done.length === n.todo.length ? "看小票" : "下一件";
    A(`<span>${d("ok", 18)}${ue(l)}，装好啦！</span>${c("next", i + d("next", 15), "skip")}`, "got");
    r(".scene").classList.add("buy");
    r("#sparks").innerHTML = k(
      ce(8),
      (a) => `<i style="--a:${a * 45}deg;--delay:${(a % 2) * 0.06}s">${w("star", 19)}</i>`,
    );
    Y("scan");
    q(l, true, false);
    Me() && ye(o.read ? Math.max(1560, s[9] + 310) : 1330);
  }
  function O() {
    p = "over";
    n.complete = true;
    clearTimeout(L);
    M();
    const e = n.done.length,
      t = n.todo.length;
    if (e === t && !n.review) {
      let s = n.mode + "_" + n.level;
      o.best[s] = Math.max(o.best[s] || 0, Ve());
    }
    e === 0 ? (l = n.todo[0]) : (l = n.done[e - 1]);
    r("#product").src = U(l);
    r("#product").alt = m[l][2];
    r(".scene").classList.remove("buy");
    r("#sparks").innerHTML = "";
    r("#sentence").innerHTML = `<strong>购物清单完成！</strong>`;
    A(c("receipt", "查看购物小票 " + d("next", 17), "skip"), "got");
    E = be(l);
    T();
    ke();
    g();
    G();
    e === t && Y("pay");
  }
  function z() {
    return n.done.filter((e) => !n.misses.includes(e) && !n.used.includes(e)).length;
  }
  function Ve() {
    return z() === n.todo.length ? 3 : z() >= Math.ceil(n.todo.length * 0.7) ? 2 : 1;
  }
  function B(e, t = "bag") {
    const [s, i, a, f, P, b, Be, Ue, oe] = m[e];
    return `<div class="entry"><button data-act="repeat/${e}" data-clip-name="${oe}" aria-label="朗读${ue(e)}"><img src="${U(e)}" loading="lazy" width="48" height="48" alt=""><span><small>${f} ${P}</small><b>一<em>${i}</em>${a}</b></span><i data-clip="${oe}">${d("speaker", 17)}</i></button>
 <p>${b}</p></div>`;
  }
  function Ke() {
    if (p === "over") return G();
    const e = n.done.slice().reverse();
    V(
      "我的购物袋",
      e.length
        ? `<div class="bagHead"><span>已装入 ${e.length} 件</span><small>点商品，听量词搭配</small></div>${k(e, (t) => B(t))}`
        : `<div class="empty">${w("bag", 72)}<h3>购物袋还是空的</h3><p>给商品配对量词，它就会飞进这里。</p></div>`,
    );
  }
  function Ge() {
    let e = o.errors;
    V(
      "错题本",
      e.length
        ? `<p>上次选错的商品会记在这里。下次不用提示，第一次就选对，商品会自动移出。</p><div class="pair">${c("review", "重练 " + e.length + " 件商品 " + d("next"), "primary")}</div>${k(e, (t) => B(t, "wrong"))}`
        : `<div class="empty">${w("star", 66)}<h3>暂时没有错题</h3><p>选错的量词会收在这里，方便回头练习。</p>${c("close", "知道啦", "primary")}</div>`,
    );
  }
  function G() {
    const e = n.done.length,
      t = n.todo.length,
      s = e === t,
      i = z(),
      a = n.review
        ? o.parked
          ? "回到原单"
          : o.errors.length
            ? "继续复习"
            : "回到商店"
        : s
          ? n.level === 3
            ? "选择货架"
            : "下一关"
          : "再挑战一次",
      f = [...new Set([...n.misses, ...n.used])].filter((b) => n.done.includes(b)),
      P = n.todo.filter((b) => !n.done.includes(b));
    V(
      "购物小票",
      `<section class="receipt">
 <div class="receiptTop">
 ${s ? `<div class="medals">${w("star", 39).repeat(Ve())}</div>` : ""}
 <h3>${i === t ? "全部一次答对！" : "购物清单完成！"}</h3>
 <p>${n.review ? "错题练习" : I[n.level][0] + " · " + he[n.mode]}</p>
 <div class="summary"><span><b>${e}/${t}</b>已装袋</span><span><b>${i}</b>独立答对</span><span><b>${f.length}</b>需要巩固</span></div></div>
 <div class="pair">${s && !n.review ? c("restart", "再玩一次") : ""}${c("continue", a + d("next", 18), "primary")}</div>
 ${f.length ? c("retryList", "再练本单 " + f.length + " 件易错商品", "link") : ""}
 ${e ? ' <div class="bagHead"><strong>本单商品</strong><small>点一下听正确搭配</small></div>' : ""}
 ${k(n.done, (b) => B(b))}${P.length ? '<div class="bagHead"><strong>还没装袋的商品</strong></div>' + k(P, (b) => B(b)) : ""}
 <div class="barcode"></div><small>欢迎再来小熊商店</small></section>`,
      "slip",
    );
  }
  function Pe() {
    if (n.review && o.parked) return ne();
    if (n.review) return C(n.level, n.oldmode, o.errors.length > 0);
    if (n.done.length < n.todo.length) return C(n.level, n.mode);
    if (n.level === 3) return ve();
    C(n.level + 1, n.mode);
  }
  function re(e) {
    Q();
    M();
    clearTimeout(L);
    const t = n;
    !t.review && !t.complete && t.done.length < t.todo.length && (o.parked = t);
    n = o.round = {
      level: t.level,
      mode: 0,
      oldmode: t.oldmode,
      review: true,
      todo: x(e),
      done: [],
      misses: [],
      used: [],
      complete: false,
      left: 9e4,
    };
    K();
    window.scrollTo(0, 0);
  }
  function ne() {
    o.parked &&
      (Q(), clearTimeout(L), M(), (n = o.round = o.parked), delete o.parked, K(), window.scrollTo(0, 0));
  }
  function ae() {
    V(
      "声音与换题",
      `<div class="settings">${k(
        [
          ["sound", "游戏音效", "扫码、答题和结账声"],
          ["read", "答对后朗读", "自动读出完整的量词搭配"],
          ["auto", "自动下一件", "装好后自动换到下一件"],
        ],
        ([t, s, i]) =>
          c(
            "set/" + t,
            `<span>${s}<small>${i}</small></span><i></i>`,
            "switch",
            'role="switch" aria-checked="' + o[t] + '"',
          ),
      )}</div>
 <p>主动点喇叭始终可以听题和重听答案。</p>
 <div class="pair">${c("close", "完成", "primary")}</div>`,
    );
  }
  function He() {
    V(
      "小店怎么玩",
      `<div class="help"><h3>听清单，选量词</h3><p>点喇叭或商品听小熊说话。按图上的数量和包装，选择合适的量词。可以点卡片，也可以拖进空格、商品或购物袋。</p>
 <h3>把商品装进袋子</h3><p>选对后会扫描装袋。点购物袋可以听正确搭配、看用法。答错了再试，遇到困难也可以用提示。</p>
 <h3>收集小票上的星星</h3><p>每关买齐 12 件得 1 星，独立答对至少 9 件得 2 星，全部独立答对得 3 星。独立答对指不看提示，第一次就选对。点左上角关卡可以切换货架和难度。</p>
 <h3>进度和错题</h3><p>慢慢选，不着急。进度与错题保存在当前浏览器。</p>
 <div class="pair">${c("close", "我会啦", "primary")}</div></div>`,
    );
  }
  const Oe = {
    menu: ve,
    close: Q,
    help: He,
    audio: ae,
    hint: Ce,
    bag: Ke,
    wrong: Ge,
    restore: ne,
    receipt: G,
    continue: Pe,
    next: we,
    mode(e) {
      y = e;
      ge();
    },
    choose: R,
    sure() {
      R(me, true);
    },
    set(e) {
      o[e] = !o[e];
      g();
      T();
      ae();
    },
    restart() {
      y = n.oldmode;
      R(n.level);
    },
    review() {
      re(o.errors);
    },
    retryList() {
      re([...new Set([...n.misses, ...n.used])].filter((e) => n.done.includes(e)));
    },
    listen() {
      q(l, p !== "ask");
    },
    repeat(e) {
      q(e, true);
    },
    pinyin() {
      o.py = !o.py;
      g();
      r("#keys").classList.toggle("nosound", !o.py);
      r("#pinyin").setAttribute("aria-checked", String(o.py));
    },
    blank() {
      A(d("point", 18) + "点下方量词，或把它拖进问号格。");
    },
  };
  function Z(e) {
    if (!e || e.disabled || h) return;
    const { word: t, act: s } = e.dataset;
    if (t != null) {
      Te(+t);
      return;
    }
    if (!s) return;
    let [i, a] = s.split("/");
    Oe[i](a === undefined ? undefined : /^\d+$/.test(a) ? +a : a);
  }
  let X = null,
    J = -1e3;
  document.addEventListener("click", (e) => {
    (e.isTrusted && e.detail > 0 && performance.now() - J < 510) || Z(e.target.closest("button"));
  });
  function Ae(e) {
    var t;
    return (t = document.elementFromPoint(e.clientX, e.clientY)) == null
      ? undefined
      : t.closest("[data-zone],.scene");
  }
  function N() {
    var e;
    h && ((e = h.ghost) == null || e.remove(), h.b.classList.remove("moving"), (h = null));
    r(".game").classList.remove("hoverZone");
  }
  window.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0 || h) return;
    e.pointerType !== "touch" && (J = -1e3);
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const s = {
      b: t,
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
    };
    t.dataset.word !== undefined && p === "ask"
      ? (t.setPointerCapture(e.pointerId), (h = s))
      : e.pointerType === "touch" && (X = s);
  });
  window.addEventListener("pointermove", (e) => {
    if (!h || e.pointerId !== h.id) return;
    const t = h;
    if (!(!t.ghost && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 8)) {
      if (!t.ghost) {
        const s = t.b.cloneNode(true);
        s.className = "tile ghost";
        s.removeAttribute("data-word");
        s.setAttribute("aria-hidden", "true");
        s.tabIndex = -1;
        document.body.appendChild(s);
        t.ghost = s;
        t.b.classList.add("moving");
      }
      t.ghost.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-65%) rotate(-7deg)`;
      r(".game").classList.toggle("hoverZone", !!Ae(e));
    }
  });
  window.addEventListener("pointerup", (e) => {
    var t, s;
    if (e.isPrimary) {
      if (h && h.id === e.pointerId) {
        let { b: i, ghost: a } = h;
        const f = a
          ? Ae(e)
          : ((t = document.elementFromPoint(e.clientX, e.clientY)) == null
              ? undefined
              : t.closest("button")) === i;
        J = performance.now();
        N();
        f ? Z(i) : a && A(d("point", 18) + "再往上拖一点，放在商品或问号上。");
      } else if ((X == null ? undefined : X.id) === e.pointerId) {
        let { b: i, x: a, y: f } = X;
        X = null;
        J = performance.now();
        i.isConnected &&
          Math.hypot(e.clientX - a, e.clientY - f) < 14 &&
          ((s = document.elementFromPoint(e.clientX, e.clientY)) == null
            ? undefined
            : s.closest("button")) === i &&
          Z(i);
      }
    }
  });
  function se() {
    N();
    X = null;
  }
  window.addEventListener("pointercancel", se);
  window.addEventListener("blur", se);
  document.addEventListener("visibilitychange", () => {
    F = performance.now();
    document.hidden && (M(), se(), g());
  });
  window.addEventListener("pagehide", () => {
    g();
    M();
  });
  n != null && n.complete && o.parked
    ? ne()
    : !n || n.complete
      ? C((n == null ? undefined : n.level) || 0, (n == null ? undefined : n.oldmode) ?? 1)
      : K();
  $ && _("浏览器未开启存储，本次仅临时记录");
})();
