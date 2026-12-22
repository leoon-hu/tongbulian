(() => {
  const z = [
      {
        name: "彩虹规律",
        kind: "pattern",
        items: [
          {
            code: "b01",
            text: "按规律，接着串3颗珠子。",
            given: "012012",
            goal: "012012012",
            hint: "红、黄、蓝为一组，接着从红色开始。",
          },
          {
            code: "b02",
            text: "看颜色，接着串2颗珠子。",
            given: "3535",
            goal: "353535",
            hint: "绿、粉交替出现，每两颗是一组。",
          },
          {
            code: "b03",
            text: "找出重复的一组，再串3颗。",
            given: "401401",
            goal: "401401401",
            hint: "先读出前三颗的颜色，再看看是不是重复了。",
          },
        ],
      },
      {
        name: "三颗一组",
        kind: "pattern",
        items: [
          {
            code: "b04",
            text: "按规律，再串3颗珠子。",
            given: "003003",
            goal: "003003003",
            hint: "两颗红珠跟着一颗绿珠，这三颗是一组。",
          },
          {
            code: "b05",
            text: "看清颜色顺序，接着串3颗。",
            given: "244244",
            goal: "244244244",
            hint: "每组三颗，一颗蓝珠后面跟着两颗紫珠。",
          },
          {
            code: "b06",
            text: "找一找规律，接着串2颗。",
            given: "515515",
            goal: "51551551",
            hint: "粉、黄、粉为一组，两组相接时会有两颗粉珠。",
          },
        ],
      },
      {
        name: "四颗一组",
        kind: "pattern",
        items: [
          {
            code: "b07",
            text: "四颗一组，接着串2颗。",
            given: "11031103",
            goal: "1103110311",
            hint: "看看每组开头，前两颗珠子的颜色相同。",
          },
          {
            code: "b08",
            text: "照着前两组，再串2颗。",
            given: "25242524",
            goal: "2524252425",
            hint: "每四颗一组，找找一组里的第一颗和第二颗。",
          },
          {
            code: "b09",
            text: "按四颗一组的规律，再串2颗。",
            given: "03300330",
            goal: "0330033003",
            hint: "红、绿、绿、红是一组。试着从头读一组。",
          },
        ],
      },
      {
        name: "数数珠子",
        kind: "count",
        items: [
          {
            code: "b10",
            text: "串3颗红珠。",
            given: "",
            goal: "000",
            hint: "选红色，串一颗数一个数，数到三就停。",
          },
          {
            code: "b11",
            text: "串5颗蓝珠。",
            given: "",
            goal: "22222",
            hint: "选蓝色，从一数到五，边串边数。",
          },
          {
            code: "b12",
            text: "串8颗绿珠。",
            given: "",
            goal: "33333333",
            hint: "先串四颗绿珠，再串四颗绿珠。",
          },
        ],
      },
      {
        name: "双色搭配",
        kind: "count",
        items: [
          {
            code: "b13",
            text: "串2颗黄珠、3颗紫珠。",
            given: "",
            goal: "11444",
            hint: "先数两颗黄珠，再数三颗紫珠，顺序不限。",
          },
          {
            code: "b14",
            text: "串4颗粉珠、2颗红珠。",
            given: "",
            goal: "555500",
            hint: "粉珠有四颗，红珠的数量是粉珠的一半。",
          },
          {
            code: "b15",
            text: "串3颗蓝珠、5颗绿珠。",
            given: "",
            goal: "22233333",
            hint: "把两种颜色分开数，看看哪一种还不够。",
          },
        ],
      },
      {
        name: "三色组合",
        kind: "count",
        items: [
          {
            code: "b16",
            text: "串2颗红珠、3颗黄珠、1颗绿珠。",
            given: "",
            goal: "001113",
            hint: "红珠两颗，黄珠比红珠多一颗，绿珠只要一颗。",
          },
          {
            code: "b17",
            text: "串3颗蓝珠、2颗紫珠、3颗粉珠。",
            given: "",
            goal: "22244555",
            hint: "蓝珠和粉珠一样多，紫珠比它们各少一颗。",
          },
          {
            code: "b18",
            text: "串4颗绿珠、3颗红珠、3颗黄珠。",
            given: "",
            goal: "3333000111",
            hint: "先各串三颗绿、红、黄珠，再添一颗绿珠。",
          },
        ],
      },
      {
        name: "加法串珠",
        kind: "math",
        items: [
          {
            code: "b19",
            text: "2 + 3 = ? 串出答案。",
            given: "",
            goal: "*****",
            hint: "先串两颗，再添三颗，颜色不限。",
          },
          {
            code: "b20",
            text: "3 + 4 = ? 串出答案。",
            given: "",
            goal: "*******",
            hint: "试着先串三颗红珠，再串四颗蓝珠。",
          },
          {
            code: "b21",
            text: "6 + 4 = ? 串出答案。",
            given: "",
            goal: "**********",
            hint: "先数到六，再接着数四个数。",
          },
        ],
      },
      {
        name: "减法串珠",
        kind: "math",
        items: [
          {
            code: "b22",
            text: "5 − 2 = ? 串出答案。",
            given: "",
            goal: "***",
            hint: "先串五颗，取下两颗，数数还剩几颗。",
          },
          {
            code: "b23",
            text: "8 − 3 = ? 串出答案。",
            given: "",
            goal: "*****",
            hint: "从八开始倒着数三步，串出剩下的数量。",
          },
          {
            code: "b24",
            text: "10 − 4 = ? 串出答案。",
            given: "",
            goal: "******",
            hint: "十根手指弯下四根，还伸着几根？",
          },
        ],
      },
      {
        name: "巧妙凑十",
        kind: "math",
        items: [
          {
            code: "b25",
            text: "7 + ? = 10，缺几颗？",
            given: "",
            goal: "***",
            hint: "从七接着数到十，每数一步就串一颗。",
          },
          {
            code: "b26",
            text: "4 + ? = 10，缺几颗？",
            given: "",
            goal: "******",
            hint: "把十根手指弯下四根，数数剩下几根。",
          },
          {
            code: "b27",
            text: "2 + ? = 10，缺几颗？",
            given: "",
            goal: "********",
            hint: "想一想，十颗珠子取走两颗后还剩几颗。",
          },
        ],
      },
      {
        name: "小小镜子",
        kind: "mirror",
        items: [
          {
            code: "b28",
            text: "补上右边，让左右对称。",
            given: "02",
            goal: "0220",
            hint: "从中间往外看，越靠近中间的颜色越先串。",
          },
          {
            code: "b29",
            text: "补齐珠子，让左右对称。",
            given: "314",
            goal: "314413",
            hint: "看左边最后一颗，先在它旁边串同色珠子。",
          },
          {
            code: "b30",
            text: "让左右两边的珠子对称。",
            given: "550",
            goal: "550055",
            hint: "先照着红珠串，再往左一颗一颗地看。",
          },
        ],
      },
      {
        name: "镜像挑战",
        kind: "mirror",
        items: [
          {
            code: "b31",
            text: "从中间开始，补成左右对称。",
            given: "1204",
            goal: "12044021",
            hint: "从左半串最右边的紫珠开始，反着读颜色。",
          },
          {
            code: "b32",
            text: "补全右半串，让左右对称。",
            given: "43315",
            goal: "4331551334",
            hint: "从粉珠开始向左看，别漏掉相邻的两颗绿珠。",
          },
          {
            code: "b33",
            text: "照镜子，串出左右对称的珠子。",
            given: "30214",
            goal: "3021441203",
            hint: "先看离中间最近的两颗，再看较远的三颗。",
          },
        ],
      },
      {
        name: "中间一颗",
        kind: "mirror",
        items: [
          {
            code: "b34",
            text: "以红珠为中心，补成左右对称。",
            given: "210",
            goal: "21012",
            hint: "红珠在正中间，只出现一次。先找它左边的黄珠。",
          },
          {
            code: "b35",
            text: "以粉珠为中心，补成左右对称。",
            given: "3045",
            goal: "3045403",
            hint: "中间的粉珠不用再串。从它左边的紫珠开始。",
          },
          {
            code: "b36",
            text: "以绿珠为中心，补成左右对称。",
            given: "51023",
            goal: "510232015",
            hint: "绿珠只要一颗。先看紧挨着它的蓝珠，再向左看。",
          },
        ],
      },
    ],
    je = [
      "./art/9f7e835044.webp",
      "./art/cfb540f162.webp",
      "./art/09fb77d1c0.webp",
      "./art/8ab4e0246c.webp",
      "./art/cbe0726833.webp",
      "./art/6bd365891a.webp",
      "./art/a4e0087599.webp",
      "./art/cd7e4b506a.webp",
      "./art/c8950897d8.webp",
      "./art/7584e3e654.webp",
      "./art/1ba0240d43.webp",
      "./art/2c96e1078c.webp",
      "./art/b968909101.webp",
      "./art/31a6ea7149.webp",
      "./art/fb3373d5fa.webp",
      "./art/897cecf411.webp",
    ],
    Be = [
      "./audio/b01.mp3",
      "./audio/b02.mp3",
      "./audio/b03.mp3",
      "./audio/b04.mp3",
      "./audio/b05.mp3",
      "./audio/b06.mp3",
      "./audio/b07.mp3",
      "./audio/b08.mp3",
      "./audio/b09.mp3",
      "./audio/b10.mp3",
      "./audio/b11.mp3",
      "./audio/b12.mp3",
      "./audio/b13.mp3",
      "./audio/b14.mp3",
      "./audio/b15.mp3",
      "./audio/b16.mp3",
      "./audio/b17.mp3",
      "./audio/b18.mp3",
      "./audio/b19.mp3",
      "./audio/b20.mp3",
      "./audio/b21.mp3",
      "./audio/b22.mp3",
      "./audio/b23.mp3",
      "./audio/b24.mp3",
      "./audio/b25.mp3",
      "./audio/b26.mp3",
      "./audio/b27.mp3",
      "./audio/b28.mp3",
      "./audio/b29.mp3",
      "./audio/b30.mp3",
      "./audio/b31.mp3",
      "./audio/b32.mp3",
      "./audio/b33.mp3",
      "./audio/b34.mp3",
      "./audio/b35.mp3",
      "./audio/b36.mp3",
      "./audio/b37.mp3",
      "./audio/b38.mp3",
      "./audio/b39.mp3",
      "./audio/b40.mp3",
      "./audio/b41.mp3",
      "./audio/b42.mp3",
      "./audio/b43.mp3",
    ],
    _e = {
      tap: "./audio/fx/tap.mp3",
      bead: "./audio/fx/bead.mp3",
      slide: "./audio/fx/slide.mp3",
      undo: "./audio/fx/undo.mp3",
      clear: "./audio/fx/clear.mp3",
      right: "./audio/fx/right.mp3",
      miss: "./audio/fx/miss.mp3",
      win: "./audio/fx/win.mp3",
    },
    h = (e) => document.querySelector(e),
    B = h("#stage"),
    C = h("dialog"),
    fe = h("#toast"),
    re = {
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
  function b(e) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${re[e]}</svg>`;
  }
  function q(e, i = "") {
    return `<img class="${i}" alt="" src="${je[e]}" draggable="false">`;
  }
  function d(e, i, t = "", n = "", a = "") {
    return `<button type="button" class="${t}" data-do="${e}" ${n ? `aria-label="${n}" title="${n}"` : ""} ${a}>${i}</button>`;
  }
  function ne(e, i, t) {
    return d(e, b(i), "circle", t);
  }
  Object.assign(re, {
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
  });
  const Y = (e) =>
    Array.from(
      {
        length: e,
      },
      (i, t) => t,
    );
  Object.assign(re, {});
  const Je = (e) => [...document.querySelectorAll(e)],
    De = "beads.math.studio.cn.1",
    ei = () => ({
      level: 0,
      records: {},
      sound: true,
      letters: false,
      designs: [],
    });
  let I = ei(),
    l,
    f,
    g = false,
    Ce,
    me = false;
  try {
    const e = JSON.parse(localStorage.getItem(De));
    e &&
      Number.isInteger(e.level) &&
      z[e.level] &&
      e.records &&
      Array.isArray(e.designs) &&
      (I = {
        ...I,
        ...e,
      });
  } catch {}
  function E() {
    try {
      localStorage.setItem(De, JSON.stringify(I));
    } catch {
      me || ((me = true), se("浏览器限制了储存，本次成绩只在页面内保留。"));
    }
  }
  const Ze = () =>
      z.reduce((e, i, t) => {
        var n;
        return e + (((n = I.records[t]) == null ? undefined : n.stars) || 0);
      }, 0),
    Se = () =>
      z.filter((e, i) => {
        var t;
        return ((t = I.records[i]) == null ? undefined : t.stars) === 3;
      }).length;
  function se(e) {
    fe.textContent = e;
    clearTimeout(Ce);
    fe.classList.add("on");
    Ce = setTimeout(() => fe.classList.remove("on"), 1800);
  }
  const ae = new Audio();
  function ie() {
    ae.pause();
    Je(".reading").forEach((e) => e.classList.remove("reading"));
  }
  function ii(e, i) {
    const t = i == null ? undefined : i.classList.contains("reading");
    if ((ie(), t)) return;
    ae.src = Be[e];
    i == null || i.classList.add("reading");
    const n = () => (i == null ? undefined : i.classList.remove("reading"));
    ae.onended = n;
    ae.play().catch((a) => {
      n();
      a.name !== "AbortError" && se("点读暂时无法播放，请检查音频文件");
    });
  }
  const Ye = {},
    We = {};
  function O(e, i = 1) {
    if (!I.sound || performance.now() - (We[e] ?? -1e3) < 62) return;
    We[e] = performance.now();
    let t = (Ye[e] ??= new Audio(_e[e]));
    t.volume = Math.min(0.69, 0.57 * i);
    t.paused || (t.currentTime = 0);
    t.play().catch(() => {});
  }
  function Ae(e) {
    return `<span class="stars" aria-label="${e} 颗星">${Y(3)
      .map((i) => `<i class="${i < e ? "lit" : ""}">${b("star")}</i>`)
      .join("")}</span>`;
  }
  function ti() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (h("#rain").innerHTML = Y(26)
        .map(
          (e) =>
            `<i style="left:${Math.random() * 99}%;--t:${Math.random() * 0.25}s;--x:${Math.random() * 200 - 100}px">${b("star")}</i>`,
        )
        .join(""));
  }
  const Xe = (e, i = "朗读题目") => d("say:" + e, b("volume"), "say", i);
  function A(e, i) {
    ie();
    C.innerHTML = `<div class="cap"><h2 id="ttl">${e}</h2>${ne("close", "close", "关闭")}</div><div class="inner">${i}</div>`;
    C.open || C.showModal();
    C.scrollTop = 0;
  }
  function Te() {
    ie();
    C.open && C.close();
  }
  Object.assign(re, {
    collection:
      '<rect x="2" y="6" width="20" height="15" rx="3" fill="#b87bfa" stroke="#7338ac"/><rect x="2" y="4" width="20" height="6" rx="2" fill="#e3bcff" stroke="#8b4ccb"/><path fill="#fff7ac" stroke="#ffd054" d="m12 9 1.5 3 3 .2-2.2 2 .6 3.3-2.9-1.6-3 1.6.6-3.3-2-2 3-.2Z"/>',
    undo: '<path d="m9 5-6 6 6 6m-5-6h9q8 0 8 8" stroke-width="2.7"/>',
    bulb: '<path fill="#ffdc39" stroke="#ea8718" d="M9 16Q0 4 12 3q12 1 3 13Z"/><path d="m11 16-1-6h4l-1 6" stroke="white"/><path d="M10 19h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7211"/>',
    bracelet:
      '<g stroke-width="1.4"><circle cx="12" cy="12" r="8" stroke="#b66c24"/><circle cx="5" cy="8" r="3.2" fill="#fa5d91" stroke="#b53273"/><circle cx="12" cy="4" r="3.2" fill="#ffdc36" stroke="#ef9011"/><circle cx="19" cy="8" r="3.2" fill="#50e3be" stroke="#08aa88"/><circle cx="19" cy="16" r="3.2" fill="#45c6ff" stroke="#127bec"/><circle cx="5" cy="16" r="3.2" fill="#bd79ff" stroke="#8d4be3"/><path d="M12 17c-5-4-7 2 0 6 7-4 5-10 0-6" fill="#ff7f87" stroke="#fa414b"/></g>',
    download: '<path d="M12 3v12m5-5-5 5-5-5M4 15v5h16v-5" stroke-width="2.6"/>',
    brush: '<path d="m9 14 9-11q2-2 3 2l-9 12M9 14q-4-1-5 6 8 1 8-3Z"/>',
    trash: '<path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  });
  const S = ["红", "黄", "蓝", "绿", "紫", "粉"],
    H = ["星星", "爱心", "彩虹", "小花", "蝴蝶", "小猫"],
    ni = ["找规律", "数一数", "算一算", "左右对称"],
    de = (e) => [...e].map((i) => Number(i)),
    W = () => (g ? f : l),
    Q = (e) => e.beads.filter((i) => i !== null).length,
    ce = (e) => Array(e).fill(null);
  const ai = () => matchMedia("(prefers-reduced-motion:reduce)").matches,
    pe = h("#strand"),
    qe = pe.getContext("2d"),
    K = 2 * Math.PI,
    oi = [
      ["#ffb2a3", "#ff514c", "#f8081a", "#c00017", "#85011a"],
      ["#fffca3", "#ffe32d", "#ffbe05", "#ef8800", "#b95b02"],
      ["#a9f7ff", "#3cbeff", "#0479fa", "#0949da", "#04217b"],
      ["#bcff96", "#48ed5a", "#0abb40", "#00842d", "#005a29"],
      ["#f0bbff", "#c26bff", "#9c25eb", "#7211b6", "#470980"],
      ["#ffd1ed", "#ff92cf", "#ff54b2", "#ef2081", "#b70967"],
    ];
  let Z = [],
    _ = 0,
    R = 1,
    U = 0,
    oe = 0,
    G = -1;
  const le = [];
  function F(e, ...i) {
    i.forEach((t, n) => e.addColorStop(n / (i.length - 1), t));
    return e;
  }
  function k(e, i, t, n, a, o = 0) {
    e.beginPath();
    e.arc(i, t, n, 0, K);
    o ? ((e.strokeStyle = a), (e.lineWidth = o), e.stroke()) : ((e.fillStyle = a), e.fill());
  }
  function T(e, i, t, n, a, o, s) {
    e.beginPath();
    e.ellipse(i, t, n, a, o, 0, K);
    e.fillStyle = s;
    e.fill();
  }
  function Le(e, i, t, n, a, o, s) {
    e.save();
    e.translate(i, t);
    e.scale(n / 100, n / 100);
    const c = oi[a];
    T(
      e,
      2,
      29,
      53,
      32,
      0,
      F(e.createRadialGradient(1, 26, 2, 1, 23, 52), "#3a165669", "#3a165635", "#531a7900"),
    );
    k(e, 0, 0, 49.6, F(e.createRadialGradient(-18, -23, 3, -6, -7, 57), ...c));
    e.save();
    e.rotate(o);
    for (const m of [-1, 1])
      (T(e, m * 43.7, 0, 4.6, 9.8, 0, c[4]), T(e, m * 45, 0, 2.45, 6.8, 0, "#5b2842bb"));
    e.restore();
    k(e, 0, 0, 48.1, "#ffffff6e", 1.6);
    T(e, -14, -28, 24, 12, -0.42, F(e.createLinearGradient(-16, -42, -16, -17), "#ffffffed", "#ffffff26"));
    T(e, -23, -29, 8, 4.3, -0.54, "#fff");
    k(e, -32, -17, 2.5, "#ffffffd6");
    T(e, 14, 33, 19, 6, -0.39, "#fff4dd6e");
    e.lineCap = "round";
    e.beginPath();
    e.arc(0, 0, 43, 0.18 * K, 0.35 * K);
    e.lineWidth = 2.4;
    e.strokeStyle = "#fff9";
    e.stroke();
    s &&
      (k(e, 0, 1, 27, "#fffffff5"),
      (e.textBaseline = "middle"),
      (e.textAlign = "center"),
      (e.fillStyle = "#462c5a"),
      (e.font = '900 39px "Microsoft YaHei",sans-serif'),
      e.fillText(S[a], 0, 3));
    e.restore();
  }
  function be(e, i, t, n) {
    k(
      e,
      i,
      t,
      n,
      F(
        e.createLinearGradient(i - n, t - n, i + n, t + n),
        "#ec9233",
        "#fff799",
        "#ffad2c",
        "#b86011",
        "#ffda48",
      ),
    );
    k(e, i, t, n * 0.93, "#9c41185e", n * 0.1);
    k(e, i - n * 0.28, t - n * 0.43, n * 0.2, "#fff9d9");
  }
  function Ke(e, i, t) {
    e.save();
    e.lineCap = "round";
    for (const [n, a, o] of [
      [8, "#56242725", 3],
      [7, "#9f4b22", 0],
      [5.5, "#ffc46e", 0],
      [2, "#fff2a2", -1.2],
    ])
      (e.save(),
        e.translate(0, o * t),
        e.beginPath(),
        i(),
        (e.strokeStyle = a),
        (e.lineWidth = n * t),
        e.stroke(),
        e.restore());
    e.restore();
  }
  function si(e, i, t) {
    const n = Math.min(e, i),
      a = e * 0.5,
      o = i * 0.429,
      s = n * (t === 8 ? 0.3 : t === 12 ? 0.328 : 0.344),
      c = s * Math.sin(Math.PI / t) * 1.91;
    return {
      path: Y(t).map((u) => {
        const r = ((u + 0.5) / t) * K;
        return {
          x: a + s * Math.sin(r),
          y: o - s * Math.cos(r),
          angle: r,
        };
      }),
      d: c,
      x: a,
      y: o,
      radius: s,
    };
  }
  function he(e, i, t, n, a = false) {
    const { path: o, d: s, x: c, y: m, radius: u } = si(i, t, n.beads.length);
    Ke(e, () => e.arc(c, m, u, 0, K), u / 116);
    const r = le[n.charm],
      M = m + u,
      y = u * 0.55;
    if (r != null && r.naturalWidth) {
      const x = r.naturalWidth / r.naturalHeight,
        v = y / Math.max(1, x);
      e.drawImage(r, c - (v * x) / 2, M - y * 0.02, v * x, v);
    }
    be(e, c, M, y * 0.073);
    for (const [x, v] of o.entries())
      $e(
        e,
        v,
        s,
        n === W() && (w == null ? undefined : w.i) === x ? null : n.beads[x],
        a,
        false,
        x === G && n === W(),
        false,
        x === n.focus && n === W(),
      );
    return {
      path: o,
      d: s,
    };
  }
  function $e(e, i, t, n, a, o, s, c, m) {
    const { x: u, y: r, angle: M } = i;
    if (
      ((c || s || m) && k(e, u, r, t * 0.56, c ? "#ff5972" : s ? "#00bfa8" : "#9d6cf4", t * 0.048),
      n !== null)
    ) {
      Le(e, u, r, t, n, M, a);
      return;
    }
    const y = t * 0.426;
    e.save();
    k(e, u, r, y, s ? "#caffde" : m ? "#f1e6ff" : o ? "#f6f3ff" : "#fffaf3");
    e.setLineDash([t * 0.092, t * 0.075]);
    k(e, u, r, y, s ? "#20bc70" : m ? "#9254e4" : o ? "#baa5dd" : "#d7c5ad", t * 0.04);
    (o || m) &&
      ((e.textAlign = "center"),
      (e.textBaseline = "middle"),
      (e.fillStyle = m ? "#8446d3" : "#b194d7"),
      (e.font = "bold " + t * 0.57 + "px Arial,sans-serif"),
      e.fillText(o ? "?" : "+", u, r + t * 0.03));
    e.restore();
  }
  function li(e, i, t, n) {
    const a = n.beads.length,
      o = i * 0.043,
      s = t * 0.194,
      c = t * 0.55,
      m = i - 2 * o,
      u = (p) => ({
        x: o + m * p,
        y: s + 4 * p * (1 - p) * c,
        angle: Math.atan2(4 * c * (1 - 2 * p), m),
      }),
      r = [0];
    let M = u(0),
      y = 0;
    for (let p = 1; p <= 160; p++) {
      let L = u(p / 160);
      y += Math.hypot(L.x - M.x, L.y - M.y);
      r.push(y);
      M = L;
    }
    function x(p) {
      let L = 1;
      for (; L < 160 && r[L] < p;) L++;
      return u((L - 1 + (p - r[L - 1]) / (r[L] - r[L - 1])) / 160);
    }
    const v = Math.min(t / 188, i / 676) * 1.14,
      ke = Math.min((y - 35 * v) / a, t * 0.44),
      ye = ke * 0.93,
      we = Y(a).map((p) => x(y / 2 + (p - (a - 1) / 2) * ke));
    Ke(
      e,
      () => {
        e.moveTo(o, s);
        e.quadraticCurveTo(i * 0.5, s + 2 * c, i - o, s);
      },
      v,
    );
    for (const p of [o, i - o]) {
      k(e, p, s + 2 * v, 15 * v, "#6b421c44");
      be(e, p, s, 16 * v);
      k(e, p, s, 8.3 * v, "#b96218");
      be(e, p, s, 7 * v);
      e.save();
      e.translate(p, s);
      e.rotate(p === o ? u(0).angle : Math.PI + u(1).angle);
      for (let L = 0; L < 3; L++)
        T(e, (18 + L * 4) * v, 0, 2.5 * v, 6 * v, -0.27, L === 1 ? "#ae541c" : "#e08a4c");
      e.restore();
    }
    n.kind === "mirror" &&
      (e.save(),
      e.setLineDash([5 * v, 5 * v]),
      e.beginPath(),
      e.moveTo(i / 2, t * 0.11),
      e.lineTo(i / 2, t * 0.985),
      (e.strokeStyle = "#8670bc9e"),
      (e.lineWidth = 2.5 * v),
      e.stroke(),
      (e.fillStyle = "#8864ca"),
      (e.font = "bold " + Math.max(11, 14 * v) + 'px "Microsoft YaHei",sans-serif'),
      (e.textAlign = "center"),
      e.fillText("对称轴", i * 0.5, t * 0.094),
      e.restore());
    for (const [p, L] of we.entries())
      $e(
        e,
        L,
        ye,
        (w == null ? undefined : w.i) === p ? null : n.beads[p],
        I.letters,
        n.fixed > 0,
        p === G,
        n.bad === p,
        p === n.focus,
      );
    return {
      path: we,
      d: ye,
    };
  }
  function N() {
    if (!U || !l) return;
    const e = qe,
      i = W();
    e.clearRect(0, 0, U, oe);
    let t = g ? he(e, U, oe, i, I.letters) : li(e, U, oe, i);
    Z = t.path;
    _ = t.d;
  }
  function ze() {
    X();
    const e = B.clientWidth,
      i = B.clientHeight;
    !e ||
      !i ||
      ((R = Math.min(3, Math.max(window.devicePixelRatio || 1, 1.5))),
      (U = e),
      (oe = i),
      (pe.width = Math.round(e * R)),
      (pe.height = Math.round(i * R)),
      qe.setTransform(R, 0, 0, R, 0, 0),
      N(),
      Ne());
  }
  function Ne() {
    const e = W(),
      i = h("#slots"),
      t = Math.min(1.06 * _, Math.max(44, _));
    i.children.length !== Z.length && (i.innerHTML = Z.map((n, a) => d("slot:" + a, "", "slot")).join(""));
    Z.forEach((n, a) => {
      const o = i.children[a],
        s = e.beads[a];
      o.style.cssText = "left:" + n.x + "px;top:" + n.y + "px;width:" + t + "px;height:" + t + "px";
      o.setAttribute(
        "aria-label",
        "第" +
          (a + 1) +
          "颗，" +
          (s === null ? "空位" : S[s] + "色，" + (a < e.fixed ? "题目中的珠子" : "点一下取下")),
      );
    });
  }
  function Pe() {
    for (let e = 0; e < 6; e++) {
      if (le[e]) continue;
      const i = new Image();
      le[e] = i;
      i.onload = () => {
        g && N();
      };
      i.src = je[e + 10];
    }
  }
  function V(e, i = 0) {
    const t = z[e],
      n = t.items[i],
      a = n.given ? n.goal.length : 10;
    l = {
      level: e,
      j: i,
      kind: t.kind,
      q: n,
      fixed: n.given.length,
      beads: de(n.given).concat(ce(a - n.given.length)),
      history: [],
      focus: n.given.length,
      bad: -1,
      errors: 0,
      used: false,
      done: false,
    };
    I.level = e;
    E();
    ee(false);
  }
  function ri(e = 12) {
    return {
      beads: ce(e),
      fixed: 0,
      history: [],
      charm: 0,
      focus: 0,
    };
  }
  function ee(e) {
    X();
    Te();
    g = e;
    G = -1;
    g && Pe();
    h("main").classList.toggle("design", g);
    ue();
    Ie();
    di();
    ze();
    J();
  }
  function ue() {
    h("#progress").innerHTML =
      d("levels", b("flag") + "第 " + (l.level + 1) + " 关" + b("down"), "level", "选择关卡") +
      d("levels", b("star") + `<b>${Ze()}</b><small>/36</small>`, "score", "星星与关卡");
    h("#tools").innerHTML =
      ne("sound", I.sound ? "volume" : "silent", I.sound ? "关闭音效" : "打开音效") +
      ne("help", "help", "玩法说明") +
      (document.fullscreenEnabled
        ? ne("full", document.fullscreenElement ? "shrink" : "fs", "切换全屏")
        : "");
    h("#mode").innerHTML =
      d("mode:0", b("trophy") + "趣味闯关", g ? "" : "active", "", 'aria-pressed="' + !g + '"') +
      d("mode:1", b("bracelet") + "自由串珠", g ? "active" : "", "", 'aria-pressed="' + g + '"') +
      d("album", b("collection") + "作品盒");
  }
  function Ie() {
    const e = l.q,
      i = e.text.replace(/。$/, ""),
      t = (
        l.kind === "count"
          ? i
              .split("、")
              .map((n, a, o) => "<span>" + n + (a < o.length - 1 ? "、" : "") + "</span>")
              .join("")
          : i
      ).replace(/(\d+)/g, "<strong>$1</strong>");
    h("#ask").innerHTML =
      q(3, "teacher") +
      `<div class="problem">
 <div class="meta"><span>${z[l.level].name}</span><b>第 ${l.j + 1} / 3 题</b></div>
 <h2 class="${e.text.length >= 15 ? "long" : ""}">${t}</h2></div>` +
      Xe(l.level * 3 + l.j);
    g &&
      (h("#editor").innerHTML =
        `<div class="sizePicker"><h3>手链大小</h3><div>${[8, 12, 16].map((n) => d("size:" + n, n + "<span> 颗</span>", f.beads.length === n ? "picked" : "", n + " 颗", 'aria-pressed="' + (f.beads.length === n) + '"')).join("")}</div></div>
  <div class="charmPicker"><h3>挑个挂饰</h3><div>${Y(6)
    .map((n) =>
      d(
        "charm:" + n,
        q(10 + n),
        f.charm === n ? "picked" : "",
        H[n] + "挂饰",
        'aria-pressed="' + (f.charm === n) + '"',
      ),
    )
    .join("")}</div></div>`);
  }
  function di() {
    h("#actions").innerHTML =
      d("undo", b("undo") + "撤回", "minor") +
      d("clear", b("loop") + (g ? "清空" : "重来"), "minor") +
      (g
        ? d("repeat", b("brush") + "重复填满", "minor repeat")
        : d("hint", b("bulb") + "提示", "minor hint")) +
      (g ? d("keep", b("collection") + "保存作品", "primary") : d("check", b("ok") + "完成", "primary"));
  }
  function $(e = "", i = false) {
    const t = W(),
      n = Q(t) - t.fixed,
      a = t.fixed
        ? `<b>${n}</b> / ${t.beads.length - t.fixed} 颗`
        : g
          ? `<b>${n}</b> / ${t.beads.length} 颗`
          : `已串 <b>${n}</b> 颗`;
    let o = g
      ? "点彩珠设计手链"
      : t.kind === "math"
        ? "选你喜欢的颜色，串出答案"
        : t.kind === "count"
          ? "颜色和数量要正确，顺序不限"
          : "点一下彩珠，或拖到绳子上";
    ((t.fixed && t.focus === -1) || (g && t.focus === -1)) &&
      (o = g ? "串好啦，保存到作品盒吧" : "串好啦，点「完成」检查吧");
    h("#message").innerHTML =
      `<span id="counter">${a}</span><p class="${i ? "error" : ""}">${e || o}</p>` +
      d(
        "letters",
        "标字",
        I.letters ? "marked" : "",
        "在珠子上显示颜色字",
        'aria-pressed="' + I.letters + '"',
      );
  }
  function J(e = "", i = false) {
    N();
    Ne();
    $(e, i);
    const t = W();
    h("[data-do=undo]").disabled = !t.history.length;
    h("[data-do=clear]").disabled = !Q(t) || Q(t) === t.fixed;
  }
  function D() {
    X();
    const e = W();
    e.history.push({
      beads: [...e.beads],
      focus: e.focus,
      charm: e.charm,
    });
    e.history.length > 60 && e.history.shift();
  }
  function Ee() {
    X();
    const e = W();
    e.history.length && (Object.assign(e, e.history.pop()), (e.bad = -1), g && Ie(), O("undo"), J());
  }
  function ci() {
    const e = W();
    D();
    e.beads.fill(null, e.fixed);
    e.focus = e.fixed;
    e.bad = -1;
    O("clear");
    J();
  }
  function ui(e) {
    X();
    const i = W();
    if (e < i.fixed) {
      $("这些是题目给的珠子哦");
      return;
    }
    i.bad = -1;
    i.beads[e] !== null
      ? (D(), (i.beads[e] = null), (i.focus = e), O("undo"))
      : ((i.focus = e), O("tap", 0.62));
    J();
  }
  function Ii(e, i) {
    for (let t = 1; t <= e.beads.length; t++) {
      let n = (i + t) % e.beads.length;
      if (e.beads[n] === null) return n;
    }
    return -1;
  }
  function Me(e, i = -1, t = false) {
    const n = W();
    if ((i < 0 && (i = n.focus), i < 0)) {
      $("已经串满，点珠子可以取下", true);
      O("miss");
      return;
    }
    if (i < n.fixed) {
      $("请把彩珠拖到空位上", true);
      O("miss");
      return;
    }
    n.beads[i] !== e &&
      (D(),
      (n.beads[i] = e),
      (n.focus = Ii(n, i)),
      (n.bad = -1),
      O(t ? "slide" : "bead"),
      J(),
      ai() || (t ? He(i) : hi(e, i)));
  }
  function fi() {
    X();
    const e = l,
      i = e.q,
      t = i.goal,
      n = e.beads;
    let a = "",
      o = -1;
    const s = Q(e);
    if (e.fixed) {
      const c = n.length - s;
      if (c) a = "还差 " + c + " 颗，填满空位吧";
      else if (((o = n.findIndex((m, u) => m !== Number(t[u]))), o >= 0)) {
        const m = e.kind === "mirror";
        a = "第 " + (o + 1) + " 颗" + (m ? "要和左边第 " + (n.length - o) + " 颗一样" : "的颜色再想想");
        e.focus = o;
      }
    } else if (e.kind === "count") {
      const c = de(t),
        m = n.find((u) => u !== null && !c.includes(u));
      if (m !== undefined) a = "取下多余的" + S[m] + "珠吧";
      else
        for (const u of new Set(c)) {
          const r = c.filter((M) => M === u).length - n.filter((M) => M === u).length;
          if (r) {
            a = S[u] + "珠" + (r > 0 ? "还少" : "多了") + Math.abs(r) + "颗";
            break;
          }
        }
    } else s !== t.length && (a = s < t.length ? "还少了一些，再算一算" : "串得有点多，再想想");
    if (a) {
      e.errors++;
      e.bad = o;
      O("miss");
      J(a, true);
      return;
    }
    if (!e.done) {
      e.done = true;
      const c = I.records[e.level] || {
        stars: 0,
        first: 0,
      };
      c.stars = Math.max(c.stars, e.j + 1);
      !e.errors && !e.used && (c.first |= 1 << e.j);
      I.records[e.level] = c;
      E();
      ue();
    }
    O(e.j === 2 ? "win" : "right");
    Ge();
  }
  function mi(e) {
    if (f.beads.length === e) return;
    const i = f.beads.filter((t) => t !== null);
    D();
    f.beads = i.slice(0, e).concat(ce(Math.max(e - i.length, 0)));
    f.focus = f.beads.indexOf(null);
    Ie();
    J(i.length > e ? "已缩短，可以撤回" : "");
  }
  function pi(e) {
    f.charm !== e && (D(), (f.charm = e), Ie(), J());
  }
  function bi() {
    const e = f.beads.filter((i) => i !== null);
    if (!e.length) {
      $("先选几颗喜欢的彩珠吧", true);
      return;
    }
    if (e.length === f.beads.length) {
      $("已经串满啦");
      return;
    }
    D();
    f.beads = Y(f.beads.length).map((i) => e[i % e.length]);
    f.focus = -1;
    O("slide");
    J();
  }
  let w = null;
  function X() {
    if (!w) return;
    const e = w;
    w = null;
    e.page.remove();
    N();
  }
  function He(e) {
    const i = h("#slots").children[e];
    if (!i) return;
    const t = document.createElement("i");
    t.className = "wave";
    i.append(t);
    t.onanimationend = () => t.remove();
  }
  function hi(e, i) {
    const t = h('[data-do="bead:' + e + '"] img').getBoundingClientRect(),
      n = Z[i],
      a = B.getBoundingClientRect(),
      o = _ * 1.25,
      s = t.x + t.width / 2 - o / 2,
      c = t.y + t.height * 0.4 - o / 2,
      m = a.left + n.x - o / 2,
      u = a.top + n.y - o / 2,
      r = document.createElement("canvas");
    r.className = "floating";
    r.width = r.height = 192;
    r.style.width = r.style.height = o + "px";
    Le(r.getContext("2d"), 96, 92, 153, e, n.angle, I.letters);
    document.body.appendChild(r);
    w = {
      i,
      page: r,
    };
    N();
    const M = r.animate(
      [
        {
          transform: "translate(" + s + "px," + c + "px) scale(.67)",
        },
        {
          transform: "translate(" + (s + m) * 0.5 + "px," + ((c + u) * 0.5 - 49) + "px) scale(1.13)",
          offset: 0.49,
        },
        {
          transform: "translate(" + m + "px," + u + "px)",
        },
      ],
      {
        duration: 250,
        easing: "cubic-bezier(.35,.15,.53,.98)",
        fill: "both",
      },
    );
    M.onfinish = () => {
      (w == null ? undefined : w.page) === r && (X(), He(i));
    };
  }
  function Qe() {
    A(
      "选择关卡",
      `<div class="summary">${b("trophy")} 已过 ${Se()} / 12 关 <span>${b("star")} ${Ze()} / 36</span></div>` +
        ni
          .map(
            (e, i) =>
              `<h3>${e}</h3><div class="stages">${Y(3)
                .map((t) => {
                  var a;
                  const n = i * 3 + t;
                  return d(
                    "load:" + n,
                    `<i>${n + 1}</i>${z[n].name}${Ae(((a = I.records[n]) == null ? undefined : a.stars) || 0)}`,
                    n === l.level && !g ? "selected" : "",
                  );
                })
                .join("")}</div>`,
          )
          .join("") +
        d("mode:1", b("bracelet") + "自由串珠", "lav full"),
    );
  }
  function gi() {
    A(
      "怎么玩",
      `<div class="steps">
 <h3>串第一颗 ${Xe(42, "听操作说明")}</h3>
 <p>点珠盒会填入高亮位置，也能拖动彩珠到空位。点自己串上的珠子可以取下，点空位可以选择下一颗的位置。</p>
 <h3>趣味闯关</h3>
 <p>找规律时留意重复的颜色。数一数只看颜色和数量。算术题用任意颜色串出答案。对称题要让两边对应的颜色一样。</p>
 <h3>认颜色</h3><p>点「标字」显示每颗珠子的颜色。点下面的小珠子听读音。</p>
 <div class="colors">${S.map((e, i) => d("say:" + (36 + i), `<i class="smallBead c${i}"></i>${e}${b("volume")}`, "color", e + "色")).join("")}</div>
 <h3>自由串珠</h3><p>选手链大小和挂饰，串几颗后可以重复填满。保存到作品盒后，还能改款或存成图片。作品和成绩保存在当前设备的浏览器里。</p>
 </div>${d("close", "开始串珠", "primary full")}`,
    );
  }
  function vi() {
    l.used = true;
    A(
      "想一想",
      `<div class="center">${q(3, "cat")}<div class="tip">${l.q.hint}</div></div>${d("close", "我来试试", "primary full")}`,
    );
  }
  function ji() {
    return l.kind === "math"
      ? l.q.text.split(/，| 串/)[0].replace("?", l.q.goal.length)
      : l.kind === "count"
        ? S.map((e, i) => {
            const t = l.beads.filter((n) => n === i).length;
            return t ? e + "珠 " + t + " 颗" : "";
          })
            .filter(Boolean)
            .join("、") +
          "，共 " +
          Q(l) +
          " 颗。"
        : l.kind === "mirror"
          ? "从两端往中间看，左右对应的颜色一样。"
          : l.q.hint;
  }
  function Li(e) {
    return `<div class="mini">${e
      .filter((i) => i !== null)
      .map((i) => `<i class="smallBead c${i}">${I.letters ? S[i] : ""}</i>`)
      .join("")}</div>`;
  }
  function Ge() {
    const e = l.j === 2,
      i = Se() === 12,
      t =
        e && l.level === 11
          ? d("levels", "选择关卡", "primary")
          : d("next", (e ? "下一关" : "下一题") + b("next"), "primary");
    A(
      e ? (i ? "十二关全部完成！" : "闯关成功！") : "串对啦！",
      `<div class="center reward">${q(3, "cat")}${Ae(l.j + 1)}
 ${Li(l.beads)}<div class="tip">${ji()}</div>
 <p>第 ${l.level + 1} 关 · ${z[l.level].name}　${l.j + 1} / 3 题</p>
 <div class="row">${e ? d("load:" + l.level, b("loop") + "再玩一遍", "lav") : d("levels", "选关", "lav")}${t}</div>
 ${d("inspire", b("bracelet") + "用这串颜色做手链", "link full")}</div><div id="rain" aria-hidden="true"></div>`,
    );
    ti();
  }
  function ge() {
    l.j < 2 ? V(l.level, l.j + 1) : l.level < 11 ? V(l.level + 1) : Qe();
  }
  function Mi() {
    const e = l.beads.filter((i) => i !== null);
    Q(f) && D();
    f.beads = Y(12).map((i) => e[i % e.length]);
    f.focus = -1;
    ee(true);
  }
  function Oi() {
    if (f.beads.includes(null)) {
      $("先串满空位，或点「重复填满」", true);
      O("miss");
      return;
    }
    const e = f.beads.join(""),
      i = f.charm,
      t = I.designs.findIndex((n) => n.colors === e && n.charm === i);
    if (t >= 0) {
      ve(t, "这条手链已收藏");
      return;
    }
    I.designs.unshift({
      colors: e,
      charm: i,
    });
    E();
    O("right");
    ve(0, me ? "暂存于本次页面" : "已放进作品盒");
  }
  function xe() {
    Pe();
    A(
      "我的作品盒",
      I.designs.length
        ? `<div class="collection">${I.designs.map((e, i) => d("work:" + i, `<canvas data-idx="${i}" width="280" height="280"></canvas><b>${H[e.charm]}手链</b><small>${e.colors.length} 颗</small>`, "work")).join("")}</div>` +
            d("new", "设计新手链", "lav full")
        : `<div class="center">${q(3, "cat")}<p>作品盒还是空的，来设计第一条手链吧！</p></div>${d("mode:1", "去串珠", "primary full")}`,
    );
    Je(".collection canvas").forEach((e) => Ve(e, +e.dataset.idx, false));
  }
  function Ve(e, i, t) {
    const n = I.designs[i],
      a = {
        beads: de(n.colors),
        charm: n.charm,
      },
      o = e.getContext("2d"),
      s = e.width;
    function c() {
      if ((o.clearRect(0, 0, s, s), t)) {
        o.fillStyle = F(o.createLinearGradient(0, 0, s, s), "#e4faff", "#fff7f4", "#eee5ff");
        o.fillRect(0, 0, s, s);
        o.setLineDash([10, 13]);
        k(o, s * 0.5, s * 0.5, s * 0.455, "#b79ce880", 3);
        o.setLineDash([]);
        for (let u = 0; u < 15; u++) {
          const r = (u / 15) * K,
            M = s * (0.5 + 0.46 * Math.sin(r)),
            y = s * (0.5 - 0.46 * Math.cos(r));
          k(o, M, y, u % 3 === 0 ? 11 : 7, ["#fbafce", "#ffd579", "#b091ff"][u % 3]);
        }
        o.save();
        o.translate(s * 0.05, s * 0.045);
        he(o, s * 0.9, s * 0.9, a);
        o.restore();
      } else he(o, s, s, a);
    }
    c();
    const m = le[n.charm];
    m.complete ||
      m.addEventListener("load", c, {
        once: true,
      });
  }
  function ve(e, i) {
    const t = I.designs[e];
    A(
      i || H[t.charm] + "手链",
      `<div class="center"><canvas id="poster" width="960" height="960" aria-label="手链成品"></canvas>
 <p>${H[t.charm]}手链 · ${t.colors.length} 颗珠子</p></div>
 <div class="row">${d("edit:" + e, b("brush") + "改款", "lav") + d("export:" + e, b("download") + "保存图片", "primary")}</div>
 <div class="row">${d("album", "返回作品盒", "link") + d("remove:" + e, b("trash") + "删除", "link")}</div>`,
    );
    Ve(h("#poster"), e, true);
  }
  function ki(e) {
    const i = h("#poster");
    try {
      const t = i.toDataURL("image/webp", 0.91),
        n = document.createElement("a");
      n.download = H[I.designs[e].charm] + "手链." + (t.startsWith("data:image/webp") ? "webp" : "png");
      n.href = t;
      document.body.append(n);
      n.click();
      n.remove();
      const a = document.createElement("img");
      a.src = t;
      a.alt = "手链作品，长按图片也能保存";
      a.id = "poster";
      i.replaceWith(a);
      i.id = "original";
      i.hidden = true;
      a.after(i);
      a.parentNode.querySelector("p").textContent = "手机上也可以长按图片保存";
      h('[data-do="export:' + e + '"]').dataset.do = "download:" + e;
    } catch {
      A(
        "保存图片",
        "<p>这个浏览器不能直接存图，可以截图保存。</p>" +
          d("album", "回到作品盒", "lav full"),
      );
    }
  }
  function yi(e) {
    const i = I.designs[e];
    D();
    f.charm = i.charm;
    f.beads = de(i.colors);
    f.focus = -1;
    ee(true);
  }
  function wi(e) {
    A(
      "删除这条手链？",
      `<div class="center">删除后，作品盒里将不再保留这条手链。</div><div class="row">${d("work:" + e, "取消", "lav") + d("confirm:" + e, "确认删除", "primary")}</div>`,
    );
  }
  let j = null;
  const P = h("#palette");
  function te() {
    var e;
    j && ((e = j.ghost) == null || e.remove(), (j = null), (G = -1), N());
  }
  function Re(e) {
    const i = B.getBoundingClientRect(),
      t = e.clientX - i.x,
      n = e.clientY - i.y;
    if (t < 0 || n < 0 || t > i.width || n > i.height) return -2;
    let a = -1,
      o = _ * 0.69;
    for (let s = 0; s < Z.length; s++) {
      const c = Math.hypot(Z[s].x - t, Z[s].y - n);
      c < o && ((a = s), (o = c));
    }
    return a;
  }
  P.addEventListener("pointerdown", (e) => {
    const i = e.target.closest(".dish");
    !i ||
      j ||
      !e.isPrimary ||
      e.button > 0 ||
      (i.setPointerCapture(e.pointerId),
      (j = {
        id: e.pointerId,
        k: Number(i.dataset.do.split(":")[1]),
        x: e.clientX,
        y: e.clientY,
      }));
  });
  P.addEventListener("pointermove", (e) => {
    if ((j == null ? undefined : j.id) !== e.pointerId) return;
    if (!j.ghost) {
      if (Math.hypot(e.clientX - j.x, e.clientY - j.y) < 9) return;
      const t = document.createElement("canvas");
      t.className = "floating";
      t.width = t.height = 180;
      Le(t.getContext("2d"), 90, 86, 150, j.k, 0, I.letters);
      j.ghost = t;
      document.body.append(t);
      O("slide");
    }
    j.ghost.style.transform = `translate(${e.clientX - 27}px,${e.clientY - 27}px)`;
    const i = Re(e);
    G !== i && ((G = i), N());
  });
  P.addEventListener("pointerup", (e) => {
    if ((j == null ? undefined : j.id) !== e.pointerId) return;
    const i = j.k,
      t = !!j.ghost,
      n = t ? Re(e) : -1;
    te();
    n !== -2 && Me(i, n, t);
  });
  P.addEventListener("lostpointercapture", te);
  P.addEventListener("pointercancel", te);
  P.addEventListener("contextmenu", (e) => e.preventDefault());
  window.addEventListener("blur", te);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (ie(), te());
  });
  function Oe() {
    C.querySelector(".reward") ? (l.j === 2 && l.level === 11 ? V(11) : ge()) : !g && l.done ? Ge() : Te();
  }
  C.addEventListener("cancel", (e) => {
    e.preventDefault();
    Oe();
  });
  C.addEventListener("click", (e) => {
    const i = C.getBoundingClientRect();
    e.target === C &&
      (e.clientX < i.x || e.clientX > i.right || e.clientY < i.y || e.clientY > i.bottom) &&
      Oe();
  });
  document.addEventListener("click", (e) => {
    const i = e.target.closest("[data-do]");
    if (!i || i.disabled) return;
    const [t, n] = i.dataset.do.split(":"),
      a = Number(n);
    if (t === "bead") {
      e.detail === 0 && !e.pointerType && Me(a);
      return;
    }
    if ((X(), t === "say")) {
      ii(a, i);
      return;
    }
    switch (
      (t !== "sound" && ie(),
      ["slot", "undo", "clear", "check", "sound", "keep", "repeat"].includes(t) || O("tap", 0.76),
      t)
    ) {
      case "mode":
        a === 0 && l.done ? (l.j === 2 && l.level === 11 ? V(l.level) : ge()) : ee(!!a);
        break;
      case "slot":
        ui(a);
        break;
      case "undo":
        Ee();
        break;
      case "clear":
        ci();
        break;
      case "letters":
        I.letters = !I.letters;
        E();
        J();
        break;
      case "hint":
        vi();
        break;
      case "check":
        fi();
        break;
      case "help":
        gi();
        break;
      case "close":
        Oe();
        break;
      case "levels":
        Qe();
        break;
      case "load":
        V(a);
        break;
      case "next":
        ge();
        break;
      case "inspire":
        Mi();
        break;
      case "repeat":
        bi();
        break;
      case "size":
        mi(a);
        break;
      case "charm":
        pi(a);
        break;
      case "keep":
        Oi();
        break;
      case "album":
        xe();
        break;
      case "work":
        ve(a);
        break;
      case "new":
        D();
        f.beads = ce(12);
        f.charm = 0;
        f.focus = 0;
        ee(true);
        break;
      case "edit":
        yi(a);
        break;
      case "remove":
        wi(a);
        break;
      case "confirm":
        I.designs.splice(a, 1);
        E();
        xe();
        break;
      case "export":
        ki(a);
        break;
      case "download": {
        const o = document.createElement("a");
        o.href = h("#poster").src;
        o.download =
          H[I.designs[a].charm] + "手链." + (o.href.startsWith("data:image/webp") ? "webp" : "png");
        o.click();
        break;
      }
      case "sound":
        I.sound = !I.sound;
        E();
        ue();
        I.sound || Object.values(Ye).forEach((o) => o.pause());
        O("tap");
        se("游戏音效已" + (I.sound ? "开启" : "关闭") + "，点读可单独播放");
        break;
      case "full":
        document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen().catch(() => se("浏览器暂时无法全屏"));
        break;
    }
  });
  document.addEventListener("fullscreenchange", ue);
  document.addEventListener("keydown", (e) => {
    e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      C.open ||
      j ||
      (/^[1-6]$/.test(e.key) && Me(Number(e.key) - 1), e.key === "Backspace" && (e.preventDefault(), Ee()));
  });
  const Ue = matchMedia("(orientation:portrait)");
  function Fe() {
    h("#scene").style.backgroundImage = 'url("' + je[Ue.matches ? 1 : 0] + '")';
  }
  Fe();
  Ue.addEventListener("change", Fe);
  h("h1").innerHTML = "<span>数学串珠</span>" + q(2, "logo");
  P.innerHTML = S.map((e, i) =>
    d("bead:" + i, q(i + 4, "beads") + `<span>${e}色</span>`, "dish c" + i, "串入一颗" + e + "珠"),
  ).join("");
  f = ri();
  V(I.level);
  new ResizeObserver(ze).observe(B);
})();
