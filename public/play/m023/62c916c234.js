(() => {
  const $ = [
      {
        title: "看图认分数",
        prompt: "找出分数和对应的涂色图",
        items: [
          [
            ["c", 1, 2, 0],
            ["f", 1, 2, 0],
          ],
          [
            ["g", 1, 3, 1],
            ["f", 1, 3, 1],
          ],
          [
            ["c", 2, 3, 2],
            ["f", 2, 3, 2],
          ],
          [
            ["g", 1, 4, 3],
            ["f", 1, 4, 3],
          ],
          [
            ["c", 3, 4, 4],
            ["f", 3, 4, 4],
          ],
          [
            ["g", 2, 5, 5],
            ["f", 2, 5, 5],
          ],
        ],
      },
      {
        title: "巧分方格",
        prompt: "数一数，涂了总格数的几分之几",
        items: [
          [
            ["g", 1, 5, 6],
            ["f", 1, 5, 6],
          ],
          [
            ["g", 3, 5, 7],
            ["f", 3, 5, 7],
          ],
          [
            ["g", 4, 5, 8],
            ["f", 4, 5, 8],
          ],
          [
            ["g", 1, 6, 9],
            ["f", 1, 6, 9],
          ],
          [
            ["g", 5, 6, 10],
            ["f", 5, 6, 10],
          ],
          [
            ["g", 3, 8, 11],
            ["f", 3, 8, 11],
          ],
        ],
      },
      {
        title: "圆片派对",
        prompt: "把每个圆的涂色部分和分数配对",
        items: [
          [
            ["c", 1, 6, 9],
            ["f", 1, 6, 9],
          ],
          [
            ["c", 5, 8, 12],
            ["f", 5, 8, 12],
          ],
          [
            ["c", 3, 4, 4],
            ["f", 3, 4, 4],
          ],
          [
            ["c", 2, 3, 2],
            ["f", 2, 3, 2],
          ],
          [
            ["c", 4, 5, 8],
            ["f", 4, 5, 8],
          ],
          [
            ["c", 1, 2, 0],
            ["f", 1, 2, 0],
          ],
          [
            ["c", 3, 8, 11],
            ["f", 3, 8, 11],
          ],
          [
            ["c", 7, 8, 13],
            ["f", 7, 8, 13],
          ],
        ],
      },
      {
        title: "图形变变变",
        prompt: "找出涂色占比相同的两幅图",
        items: [
          [
            ["c", 1, 2, 0],
            ["g", 2, 4, 14],
          ],
          [
            ["c", 1, 3, 1],
            ["g", 2, 6, 15],
          ],
          [
            ["c", 1, 4, 3],
            ["g", 2, 8, 16],
          ],
          [
            ["c", 2, 3, 2],
            ["g", 4, 6, 17],
          ],
          [
            ["c", 3, 4, 4],
            ["g", 6, 8, 18],
          ],
          [
            ["c", 1, 5, 6],
            ["g", 2, 10, 19],
          ],
          [
            ["c", 3, 5, 7],
            ["g", 6, 10, 20],
          ],
          [
            ["c", 4, 5, 8],
            ["g", 8, 10, 21],
          ],
        ],
      },
      {
        title: "等值初探",
        prompt: "找出大小相等的两个分数",
        items: [
          [
            ["f", 1, 2, 0],
            ["f", 2, 4, 14],
          ],
          [
            ["f", 1, 3, 1],
            ["f", 2, 6, 15],
          ],
          [
            ["f", 2, 3, 2],
            ["f", 4, 6, 17],
          ],
          [
            ["f", 1, 4, 3],
            ["f", 2, 8, 16],
          ],
          [
            ["f", 3, 4, 4],
            ["f", 6, 8, 18],
          ],
          [
            ["f", 2, 5, 5],
            ["f", 4, 10, 22],
          ],
        ],
      },
      {
        title: "约分高手",
        prompt: "把分数化简，再找同伴",
        items: [
          [
            ["f", 1, 2, 0],
            ["f", 4, 8, 23],
          ],
          [
            ["f", 1, 3, 1],
            ["f", 3, 9, 24],
          ],
          [
            ["f", 2, 3, 2],
            ["f", 6, 9, 25],
          ],
          [
            ["f", 1, 4, 3],
            ["f", 3, 12, 26],
          ],
          [
            ["f", 3, 4, 4],
            ["f", 9, 12, 27],
          ],
          [
            ["f", 5, 6, 10],
            ["f", 10, 12, 28],
          ],
        ],
      },
      {
        title: "图数巧配",
        prompt: "找出和涂色部分相等的分数",
        items: [
          [
            ["c", 2, 4, 14],
            ["f", 1, 2, 0],
          ],
          [
            ["g", 3, 9, 24],
            ["f", 1, 3, 1],
          ],
          [
            ["g", 4, 6, 17],
            ["f", 2, 3, 2],
          ],
          [
            ["c", 6, 8, 18],
            ["f", 3, 4, 4],
          ],
          [
            ["g", 3, 12, 26],
            ["f", 1, 4, 3],
          ],
          [
            ["g", 2, 10, 19],
            ["f", 1, 5, 6],
          ],
          [
            ["c", 6, 10, 20],
            ["f", 3, 5, 7],
          ],
          [
            ["g", 8, 10, 21],
            ["f", 4, 5, 8],
          ],
        ],
      },
      {
        title: "等值大挑战",
        prompt: "两边都约分，找出相等的一对",
        items: [
          [
            ["f", 2, 4, 14],
            ["f", 3, 6, 29],
          ],
          [
            ["f", 4, 6, 17],
            ["f", 6, 9, 25],
          ],
          [
            ["f", 2, 6, 15],
            ["f", 3, 9, 24],
          ],
          [
            ["f", 2, 8, 16],
            ["f", 3, 12, 26],
          ],
          [
            ["f", 6, 8, 18],
            ["f", 9, 12, 27],
          ],
          [
            ["f", 2, 10, 19],
            ["f", 3, 15, 30],
          ],
          [
            ["f", 6, 10, 20],
            ["f", 9, 15, 31],
          ],
          [
            ["f", 6, 16, 32],
            ["f", 9, 24, 33],
          ],
        ],
      },
      {
        title: "小数朋友",
        prompt: "用分子除以分母，找出相等的小数",
        items: [
          [
            ["f", 1, 2, 0],
            ["d", 1, 2, 34],
          ],
          [
            ["f", 1, 4, 3],
            ["d", 1, 4, 35],
          ],
          [
            ["f", 3, 4, 4],
            ["d", 3, 4, 36],
          ],
          [
            ["f", 1, 5, 6],
            ["d", 1, 5, 37],
          ],
          [
            ["f", 2, 5, 5],
            ["d", 2, 5, 38],
          ],
          [
            ["f", 4, 5, 8],
            ["d", 4, 5, 39],
          ],
        ],
      },
      {
        title: "百分数朋友",
        prompt: "找出和分数相等的百分数",
        items: [
          [
            ["f", 1, 2, 0],
            ["p", 1, 2, 40],
          ],
          [
            ["f", 1, 4, 3],
            ["p", 1, 4, 41],
          ],
          [
            ["f", 3, 4, 4],
            ["p", 3, 4, 42],
          ],
          [
            ["f", 1, 5, 6],
            ["p", 1, 5, 43],
          ],
          [
            ["f", 3, 5, 7],
            ["p", 3, 5, 44],
          ],
          [
            ["f", 4, 5, 8],
            ["p", 4, 5, 45],
          ],
        ],
      },
      {
        title: "百变写法",
        prompt: "在分数、小数、百分数中找相等的数",
        items: [
          [
            ["f", 1, 2, 0],
            ["d", 1, 2, 34],
          ],
          [
            ["f", 1, 4, 3],
            ["p", 1, 4, 41],
          ],
          [
            ["d", 3, 4, 36],
            ["p", 3, 4, 42],
          ],
          [
            ["f", 1, 5, 6],
            ["d", 1, 5, 37],
          ],
          [
            ["f", 2, 5, 5],
            ["p", 2, 5, 46],
          ],
          [
            ["d", 3, 5, 47],
            ["p", 3, 5, 44],
          ],
          [
            ["d", 4, 5, 39],
            ["p", 4, 5, 45],
          ],
          [
            ["f", 1, 8, 48],
            ["d", 1, 8, 49],
          ],
        ],
      },
      {
        title: "云端总挑战",
        prompt: "看图、约分、换算，找出相等的一对",
        items: [
          [
            ["f", 1, 3, 1],
            ["f", 2, 6, 15],
          ],
          [
            ["f", 2, 3, 2],
            ["f", 4, 6, 17],
          ],
          [
            ["f", 1, 4, 3],
            ["p", 1, 4, 41],
          ],
          [
            ["d", 3, 4, 36],
            ["p", 3, 4, 42],
          ],
          [
            ["f", 1, 2, 0],
            ["d", 1, 2, 34],
          ],
          [
            ["f", 3, 5, 7],
            ["p", 3, 5, 44],
          ],
          [
            ["c", 1, 8, 48],
            ["f", 1, 8, 48],
          ],
          [
            ["f", 7, 8, 13],
            ["d", 7, 8, 50],
          ],
        ],
      },
    ],
    G = [
      "二分之一。",
      "三分之一。",
      "三分之二。",
      "四分之一。",
      "四分之三。",
      "五分之二。",
      "五分之一。",
      "五分之三。",
      "五分之四。",
      "六分之一。",
      "六分之五。",
      "八分之三。",
      "八分之五。",
      "八分之七。",
      "四分之二。",
      "六分之二。",
      "八分之二。",
      "六分之四。",
      "八分之六。",
      "十分之二。",
      "十分之六。",
      "十分之八。",
      "十分之四。",
      "八分之四。",
      "九分之三。",
      "九分之六。",
      "十二分之三。",
      "十二分之九。",
      "十二分之十。",
      "六分之三。",
      "十五分之三。",
      "十五分之九。",
      "十六分之六。",
      "二十四分之九。",
      "零点五。",
      "零点二五。",
      "零点七五。",
      "零点二。",
      "零点四。",
      "零点八。",
      "百分之五十。",
      "百分之二十五。",
      "百分之七十五。",
      "百分之二十。",
      "百分之六十。",
      "百分之八十。",
      "百分之四十。",
      "零点六。",
      "八分之一。",
      "零点一二五。",
      "零点八七五。",
      "先看牌，记住位置，再点开始翻牌。每次翻两张，大小相等就能配成一对。点亮所有卡牌就过关啦！",
      "把一个整体平均分成几份，分母就是几。涂了其中几份，分子就是几。比如，平均分成四份，涂了三份，就是四分之三。",
      "分子和分母同时乘或除以同一个不为零的数，分数的大小不变。比如，四分之二的分子和分母同时除以二，就得到二分之一。",
      "用分子除以分母，可以把分数化成小数。比如，一除以四等于零点二五，也就是百分之二十五。",
    ],
    N = [
      "./art/b8582022c5.webp",
      "./art/67cf655d3d.webp",
      "./art/f60dfb3cf0.webp",
      "./art/7a7986452e.webp",
      "./art/31a38def94.webp",
      "./art/f638ad9743.webp",
      "./art/08eb5ef385.webp",
      "./art/9349d3ec7e.webp",
      "./art/ff1c0607f8.webp",
      "./art/669002da00.webp",
    ],
    Ls = [
      "./audio/sky01.mp3",
      "./audio/sky02.mp3",
      "./audio/sky03.mp3",
      "./audio/sky04.mp3",
      "./audio/sky05.mp3",
      "./audio/sky06.mp3",
      "./audio/sky07.mp3",
      "./audio/sky08.mp3",
      "./audio/sky09.mp3",
      "./audio/sky10.mp3",
      "./audio/sky11.mp3",
      "./audio/sky12.mp3",
      "./audio/sky13.mp3",
      "./audio/sky14.mp3",
      "./audio/sky15.mp3",
      "./audio/sky16.mp3",
      "./audio/sky17.mp3",
      "./audio/sky18.mp3",
      "./audio/sky19.mp3",
      "./audio/sky20.mp3",
      "./audio/sky21.mp3",
      "./audio/sky22.mp3",
      "./audio/sky23.mp3",
      "./audio/sky24.mp3",
      "./audio/sky25.mp3",
      "./audio/sky26.mp3",
      "./audio/sky27.mp3",
      "./audio/sky28.mp3",
      "./audio/sky29.mp3",
      "./audio/sky30.mp3",
      "./audio/sky31.mp3",
      "./audio/sky32.mp3",
      "./audio/sky33.mp3",
      "./audio/sky34.mp3",
      "./audio/sky35.mp3",
      "./audio/sky36.mp3",
      "./audio/sky37.mp3",
      "./audio/sky38.mp3",
      "./audio/sky39.mp3",
      "./audio/sky40.mp3",
      "./audio/sky41.mp3",
      "./audio/sky42.mp3",
      "./audio/sky43.mp3",
      "./audio/sky44.mp3",
      "./audio/sky45.mp3",
      "./audio/sky46.mp3",
      "./audio/sky47.mp3",
      "./audio/sky48.mp3",
      "./audio/sky49.mp3",
      "./audio/sky50.mp3",
      "./audio/sky51.mp3",
      "./audio/sky52.mp3",
      "./audio/sky53.mp3",
      "./audio/sky54.mp3",
      "./audio/sky55.mp3",
    ],
    bs = {
      tap: "./audio/fx/tap.mp3",
      flip: "./audio/fx/flip.mp3",
      deal: "./audio/fx/deal.mp3",
      miss: "./audio/fx/miss.mp3",
      peek: "./audio/fx/peek.mp3",
      win: "./audio/fx/win.mp3",
      pair: "./audio/fx/pair.mp3",
    },
    f = (s) => document.querySelector(s),
    D = f("#grid"),
    h = f("dialog"),
    U = f("#toast"),
    P = {
      star: '<path fill="#ffcb25" stroke="#ee8c14" d="M10.6 3a1.55 1.55 0 0 1 2.8 0l2.1 4.55 5.1.65a1.55 1.55 0 0 1 .9 2.65l-3.8 3.6.95 5.1a1.55 1.55 0 0 1-2.3 1.58L12 18.65l-4.35 2.48a1.55 1.55 0 0 1-2.3-1.58l.95-5.1-3.8-3.6a1.55 1.55 0 0 1 .9-2.65l5.1-.65Z"/><path stroke="white" d="m11 8 1-2"/>',
      volume:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
      silent: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      fs: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
      shrink: '<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4.2 2.5Q12 12.6 12 14m0 3v.1"/>',
      back: '<path d="m14 5-7 7 7 7"/>',
      next: '<path d="m10 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12m0-12L6 18"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',
      book: '<g transform="rotate(-10 12 12)" stroke="#9450d5"><rect x="4" y="2" width="16" height="20" rx="3" fill="#bb83ff"/><path d="M20 18H7a2 2 0 0 0 0 4h13Z" fill="#fff"/><path fill="#ffeb85" stroke="#fff4bd" d="m12 5 1.1 2.7 3 .2-2.2 2 .6 3L12 11.3l-2.5 1.6.6-3-2.2-2 3-.2Z"/></g>',
      pencil:
        '<g transform="rotate(9 12 12)" stroke="#dc782a"><rect width="15" height="19" x="4" y="3" rx="3" fill="#ffbb3c"/><path stroke="#fff" d="M8 8h6m-6 4h4"/><path d="m11 20 1-5 7-8 4 3-8 9Z" fill="#ff796a" stroke="#b65139"/></g>',
      trophy:
        '<path d="M6 6H2q1 8 6 7m10-7h4q-1 8-6 7M12 15v5m-4 1h8" stroke="#df8622"/><path fill="#ffce29" stroke="#df8622" d="M5 3h14q0 13-7 13T5 3Z"/><path d="M8 6q0 3 1 4" stroke="white"/>',
      loop: '<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
      flag: '<path d="M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
    };
  function u(s) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${P[s]}</svg>`;
  }
  function X(s, i = "") {
    return `<img class="${i}" alt="" src="${N[s]}" draggable="false">`;
  }
  function d(s, i, t = "", a = "", o = "") {
    return `<button type="button" class="${t}" data-do="${s}" ${a ? `aria-label="${a}" title="${a}"` : ""} ${o}>${i}</button>`;
  }
  function Y(s, i, t) {
    return d(s, u(i), "circle", t);
  }
  Object.assign(P, {
    map: '<path d="m2 6 7-3 7 3 6-3v15l-6 3-7-3-7 3Z" fill="#fcdf9e" stroke="#d47e22" stroke-width="1.5"/><path stroke-width="1.4" stroke="#d89648" d="M9 3v15M16 6v15"/><path d="M13 16q-8-7-5-11c2-4 8-4 10 0q3 4-5 11" stroke="#c64b2d" stroke-width="1.2" fill="#ff6c3d"/><circle cx="13" cy="7" r="2.3" fill="white" stroke="none"/>',
    duel: '<path fill="#5bc1eb" stroke="#3382bc" stroke-width="1.2" d="M2 4h5l14 15-3 3L3 8Z"/><path d="m21 14-8 8" stroke="#e48b32" stroke-width="2.4"/><path fill="#ff7451" stroke="#e95839" stroke-width="1.2" d="M22 4h-5L3 19l3 3L21 8Z"/><path d="m3 14 8 8" stroke="#ffb833" stroke-width="2.4"/>',
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    skip: '<path d="M3 6v12l9-6Zm12 0v12l7-6Z" fill="currentColor" stroke-width="1.5"/>',
  });
  const Q = (s) =>
    Array.from(
      {
        length: s,
      },
      (i, t) => t,
    );
  function rs(s) {
    const i = [...s];
    for (let t = i.length - 1; t > 0; t--) {
      const a = Math.floor(Math.random() * (t + 1));
      [i[t], i[a]] = [i[a], i[t]];
    }
    return i;
  }
  Object.assign(P, {
    play: '<path d="M6 3 21 12 6 21Z" fill="currentColor"/>',
    pause: '<path d="M7 4v16m10-16v16" stroke-width="5"/>',
    clock: '<circle cx="12" cy="13" r="9"/><path d="M12 8v5l3 2M10 1h4"/>',
    cards:
      '<path d="M6 6 3 7q-1 .5-1 2l3 11q0 2 2 2h8"/><rect x="8" y="2" width="13" height="17" rx="3" fill="#fff"/><path d="m14 7-3 4 3 4 4-4Z" fill="currentColor"/>',
    mix: '<path d="M3 6h2c7 0 6 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 5-3h2m-3-3 3 3-3 3" stroke-width="2.6"/>',
    eye: '<path d="M2 12Q12-4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    gear: '<path d="M3 6h5m4 0h9M3 18h10m4 0h4"/><circle cx="10" cy="6" r="2.5"/><circle cx="15" cy="18" r="2.5"/>',
  });
  const Ms = (s) => [...document.querySelectorAll(s)],
    ks = ["图形与分数", "等值分数", "分数、小数与百分数"],
    Ds = ["记忆闯关", "双人赛", "明牌练习"],
    cs = "sky.fractions.cards.v1",
    ms = () => ({
      level: 0,
      records: {},
      speech: true,
      sound: true,
    });
  let m = ms(),
    e,
    as,
    os = false;
  try {
    const s = JSON.parse(localStorage.getItem(cs));
    s &&
      Number.isInteger(s.level) &&
      $[s.level] &&
      s.records &&
      (m = {
        ...m,
        ...s,
      });
  } catch {}
  function T() {
    try {
      localStorage.setItem(cs, JSON.stringify(m));
    } catch {
      os || ((os = true), R("浏览器限制了储存，本次成绩只在页面内保留。"));
    }
  }
  const K = () =>
      $.reduce((s, i, t) => {
        var a;
        return s + (((a = m.records[t]) == null ? undefined : a.stars) || 0);
      }, 0),
    g = () => $.filter((s, i) => m.records[i]).length;
  function R(s) {
    U.textContent = s;
    clearTimeout(as);
    U.classList.add("on");
    as = setTimeout(() => U.classList.remove("on"), 1800);
  }
  const E = new Audio(),
    J = new Audio();
  function O() {
    E.pause();
    Ms(".reading").forEach((s) => s.classList.remove("reading"));
  }
  function _(s, i) {
    const t = i == null ? undefined : i.classList.contains("reading");
    if ((O(), t)) return;
    E.src = Ls[s];
    i == null || i.classList.add("reading");
    const a = () => (i == null ? undefined : i.classList.remove("reading"));
    E.onended = a;
    E.play().catch((o) => {
      a();
      o.name !== "AbortError" && R("点读暂时无法播放，请检查音频文件");
    });
  }
  function y(s) {
    m.sound && ((J.src = bs[s]), (J.volume = s === "flip" ? 0.26 : 0.45), J.play().catch(() => {}));
  }
  function ss(s) {
    return `<span class="stars" aria-label="${s} 颗星">${Q(3)
      .map((i) => `<i class="${i < s ? "lit" : ""}">${u("star")}</i>`)
      .join("")}</span>`;
  }
  function vs() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (f("#burst").innerHTML = Q(26)
        .map(
          (s) =>
            `<i style="left:${Math.random() * 99}%;--t:${Math.random() * 0.25}s;--x:${Math.random() * 200 - 100}px">${u("star")}</i>`,
        )
        .join(""));
  }
  const ps = (s) => d("say:" + s, u("volume"), "say", "朗读");
  function L(s, i) {
    O();
    h.innerHTML = `<div class="cap"><h2 id="ttl">${s}</h2>${Y("close", "close", "关闭")}</div><div class="inner">${i}</div>`;
    h.open || h.showModal();
    h.scrollTop = 0;
  }
  function j() {
    O();
    h.open && h.close();
    W = performance.now();
  }
  function F() {
    f("#profile").innerHTML = d(
      "album",
      u("star") + "<b>" + K() + "</b><small>/36</small>",
      "count",
      "星星和奖状",
    );
    f("#tools").innerHTML =
      Y("settings", m.sound || m.speech ? "volume" : "silent", "声音设置") +
      Y("how", "help", "游戏规则") +
      (document.fullscreenEnabled ? Y("full", document.fullscreenElement ? "shrink" : "fs", "切换全屏") : "");
    f("#modes").innerHTML = Ds.map((s, i) =>
      d(
        "mode:" + i,
        u(["trophy", "duel", "eye"][i]) + s,
        i === e.mode ? "current" : "",
        "",
        `aria-pressed="${i === e.mode}"`,
      ),
    ).join("");
  }
  const ns = ["#ff7651", "#35bfbc", "#8791ff", "#ffb216", "#ee6298", "#45a0ff", "#8ac93c", "#b277fe"],
    z = ([, , , s]) => G[s].replace(/。$/, ""),
    M = ([s]) => s === "c" || s === "g",
    us = ([, s, i], [, t, a]) => s * a === t * i;
  function gs(s, i, t, a) {
    const o = "#e5edf9",
      l = "#92abcc";
    let r = "";
    if (s === "c") {
      const c = (n) =>
        [50 + 46 * Math.sin((n * Math.PI * 2) / t), 50 - 46 * Math.cos((n * Math.PI * 2) / t)].join(" ");
      r = `<circle cx="50" cy="50" r="46" fill="${o}"/><path fill="${a}" d="M50 50L50 4A46 46 0 ${2 * i > t ? 1 : 0} 1 ${c(i)}Z"/>`;
      for (let n = 0; n < t; n++)
        r += `<path d="M50 50L${c(n)}" stroke="${n > i ? l : "white"}" stroke-width="${n > i ? 1.65 : 2.45}"/>`;
      r += '<circle cx="50" cy="50" r="46" fill="none" stroke="#193265" opacity=".27" stroke-width="1.8"/>';
    } else {
      const c = {
          2: 2,
          3: 3,
          4: 2,
          5: 5,
          6: 3,
          8: 4,
          9: 3,
          10: 5,
          12: 4,
        }[t],
        n = t / c,
        p = c === n ? 84 : 96,
        w = c === n ? 84 : n === 1 ? 60 : 72,
        x = 50 - p / 2,
        v = 50 - w / 2;
      for (let b = 0; b < t; b++)
        r += `<rect x="${x + ((b % c) * p) / c}" y="${v + (Math.floor(b / c) * w) / n}" width="${p / c}" height="${w / n}" fill="${b < i ? a : o}" stroke="${b < i ? "white" : l}" stroke-width="1.8"/>`;
      r += `<rect x="${x}" y="${v}" width="${p}" height="${w}" fill="none" stroke="#617ca6" stroke-opacity=".72" stroke-width="1.7"/>`;
    }
    return `<svg class="graph" viewBox="0 0 100 100" aria-hidden="true">${r}</svg>`;
  }
  function Ws(s, i, t) {
    if (s === "d" || s === "p") {
      const a = s === "p" ? Math.round((i * 100) / t) + "%" : String(i / t);
      return `<span class="decimal ${a.length > 4 ? "narrow" : a.length === 4 ? "medium" : ""}">${a}</span>`;
    }
    return `<span class="fraction"><span>${i}</span><span>${t}</span></span>`;
  }
  function fs(s, i = 0) {
    const [t, a, o] = s;
    return M(s) ? gs(t, a, o, ns[i % ns.length]) : Ws(t, a, o);
  }
  function es(s) {
    const [i, t, a] = s;
    return M(s) ? (i === "c" ? "圆形" : "长方形") + "平均分成 " + a + " 份，涂了 " + t + " 份" : z(s);
  }
  function B(s, i) {
    return i ? B(i, s % i) : s;
  }
  function xs(s) {
    const [[i, t, a], [o, l, r]] = s,
      c = B(t, a),
      n = t / c,
      p = a / c,
      w = B(l, r),
      x = (v, b, Is) => v + " 和 " + b + " 同时除以 " + Is;
    if (i === "d" || i === "p" || o === "d" || o === "p") {
      const v = t / a;
      return i === "d"
        ? "小数点向右移两位，加上百分号。"
        : t + " ÷ " + a + " = " + v + (o === "p" ? " = " + Math.round(v * 100) + "%" : "") + "。";
    }
    return M(s[0]) && t === l && a === r
      ? "平均分成 " + a + " 份，涂了 " + t + " 份。"
      : M(s[0]) && M(s[1])
        ? "每一份再平均分成 " + w + " 份，涂色占比不变。"
        : M(s[0])
          ? "涂了 " + t + " 份，共 " + a + " 份。" + x(t, a, c) + " 就得到右边的分数。"
          : c === 1
            ? "左边的分子和分母同时乘 " + w + "，分数大小不变。"
            : "左边约去公因数 " + c + "，右边约去公因数 " + w + "，都得到 " + n + "/" + p + "。";
  }
  function Ss() {
    const s = e.lesson.items,
      i = s.length;
    let t;
    for (let a = 0; a < 80; a++) {
      const o = rs(Q(i * 2)),
        l = o.filter((c, n) => {
          const p = o.indexOf(c ^ 1);
          return Math.abs(p - n) <= 1;
        }).length,
        r = o.some((c, n) => n >= 3 && o.slice(n - 3, n + 1).every((p) => p % 2 === c % 2));
      if (((t = o), !l && !r)) break;
    }
    return t.map((a, o) => ({
      a: s[a >> 1][a % 2],
      p: a >> 1,
      side: a % 2,
      ink: ((a >> 1) + 5 * (a % 2)) % 8,
      i: o,
      found: false,
      seen: false,
    }));
  }
  function $s(s) {
    const i = s.a[0];
    return d(
      "flip:" + s.i,
      `<span class="spinner" aria-hidden="true"><span class="reverse">${X(4, "wings")}</span><span class="face ${i}">${fs(s.a, s.ink)}<i class="check">${u("ok")}</i></span></span>`,
      "tile up",
      "",
      `aria-label="第 ${s.i + 1} 张，${es(s.a)}"`,
    );
  }
  function k() {
    e.deck.forEach((s, i) => {
      const t = D.children[i],
        a = s.found || e.mode === 2 || e.phase === "view" || e.picks.includes(i) || e.peek.includes(i);
      t.classList.toggle("up", a);
      t.classList.toggle("selected", e.picks.includes(i));
      t.classList.toggle("solved", s.found);
      t.classList.toggle("clue", e.peek.includes(i));
      t.classList.toggle("miss", e.picks.length > 1 && e.picks.includes(i));
      t.setAttribute(
        "aria-label",
        "第 " + (i + 1) + " 张，" + (a ? es(s.a) + (s.found ? "，已配对" : "") : "背面"),
      );
    });
  }
  let W = performance.now();
  const S = (s) =>
      [Math.floor(s / 6e4), Math.floor(s / 1e3) % 60].map((i) => String(i).padStart(2, "0")).join(":"),
    H = () => (e.active ? "蓝队" : "红队"),
    is = () => e.phase === "play" && e.started,
    Xs = () => document.hidden || h.open;
  function Js() {
    const s = performance.now(),
      i = s - W;
    if (((W = s), !(!e || Xs()))) {
      if (e.phase === "play" && e.started) {
        e.ms += i;
        const t = f("#timer");
        t && t.textContent !== S(e.ms) && (t.textContent = S(e.ms));
      }
      if (e.job && ((e.job.left -= i), e.job.left <= 0)) {
        const t = e.job.action;
        e.job = null;
        t();
      }
    }
  }
  function Z(s, i, t = false) {
    e.job = {
      left: s,
      action: i,
      soft: t,
    };
  }
  function ws() {
    var s;
    (s = e.job) != null && s.soft && (e.job = null);
    return !e.job;
  }
  function q(s, i) {
    j();
    e = {
      level: s,
      mode: i,
      lesson: $[s],
      phase: i === 2 ? "play" : "view",
      picks: [],
      peek: [],
      active: 0,
      points: [0, 0],
      moves: 0,
      ms: 0,
      pairs: 0,
      hints: 0,
      started: false,
      job: null,
    };
    e.deck = Ss();
    i === 0 && ((m.level = s), T());
    f("#sky").className = e.deck.length === 16 ? "hard" : "";
    F();
    D.className = "";
    D.innerHTML = e.deck.map($s).join("");
    hs();
    C();
    k();
    I();
    window.scrollTo(0, 0);
  }
  function V(s, i) {
    if (!is()) {
      q(s, i);
      return;
    }
    L(
      "重新发牌？",
      `<p>这局已经配好 ${e.pairs} 对。重新发牌会结束当前这局。</p><div class="row">${d("close", "继续玩", "aqua") + d("change:" + (i * 12 + s), "重新发牌", "light")}</div>`,
    );
  }
  function hs() {
    const s = e.lesson.items.length;
    f("#hud").innerHTML =
      d("levels", "第 " + (e.level + 1) + " 关" + u("down"), "level") +
      `<b class="levelName">${e.lesson.title}</b><span class="tally" aria-label="已配对">${u("cards")} ${e.pairs}/${s}</span>`;
  }
  function I(s = "", i = "") {
    const t = f("#status"),
      a = e.mode === 1,
      o = e.phase === "view";
    let l =
        a && !o
          ? `<span class="sides"><span class="red ${e.active ? "" : "on"}">红 ${e.points[0]}</span><span class="blue ${e.active ? "on" : ""}">蓝 ${e.points[1]}</span></span>`
          : o
            ? ""
            : `<span class="moves">${e.moves} 步</span>`,
      r = o ? "先记住位置，点牌可听读音" : a ? H() + "翻牌" : e.lesson.prompt;
    !o && !s && e.picks.length === 1 && (r = a ? H() + "再翻一张" : "再找一张大小相等的牌");
    e.phase === "done" && (r = a ? "对战结束" : "全部配对成功！");
    o && a && (r = "两人一起看牌，记好位置再开始");
    t.className = i;
    t.innerHTML = l + '<span class="message">' + (s || r) + "</span>";
  }
  function C() {
    const s = (a, o, l, r = "light") => d(a, u(o) + l, r),
      i = s("book", "book", "分数本");
    let t;
    if (e.phase === "view")
      t =
        s("shuffle", "mix", "洗牌") + s("start", "play", e.mode === 0 ? "开始翻牌" : "开始对战", "start") + i;
    else if (e.phase === "done")
      t = s("again", "loop", "再玩") + s("finish", "trophy", "本局成绩", "start") + i;
    else {
      const a = d(
        "hint",
        u("bulb") + "提示 " + (2 - e.hints),
        "light",
        "",
        " " + (e.hints >= 2 ? "disabled" : ""),
      );
      t =
        (e.mode === 1 ? s("levels", "map", "选关") : a) +
        (e.mode === 2 ? s("book", "book", "分数本", "aqua") : s("pause", "pause", "暂停", "aqua")) +
        s("again", "loop", "重玩");
    }
    f("#actions").innerHTML = t;
  }
  function Zs() {
    e.phase === "view" &&
      (O(),
      y("deal"),
      (e.phase = "play"),
      (e.started = false),
      D.classList.add("dealing"),
      k(),
      C(),
      I(e.lesson.prompt),
      (W = performance.now()),
      Z(410, () => {
        D.classList.remove("dealing");
        e.started = true;
        I();
      }));
  }
  function A(s, i) {
    m.speech && _(s.a[3], i);
  }
  function Ns(s, i) {
    if (!ws()) return;
    const t = e.deck[s];
    if (e.phase === "view" || e.phase === "done" || t.found || e.picks[0] === s) {
      m.speech ? _(t.a[3], i) : e.phase === "view" ? R(z(t.a)) : y("tap");
      return;
    }
    if (
      (e.started || ((W = performance.now()), (e.started = true)),
      e.picks.push(s),
      (t.seen = true),
      e.picks.length === 1)
    ) {
      k();
      y("flip");
      A(t, i);
      I();
      return;
    }
    const a = e.deck[e.picks[0]],
      o = us(a.a, t.a);
    e.moves++;
    const l = M(a.a) ? a.a : M(t.a) ? t.a : null,
      r =
        o && l && a.a[3] === t.a[3]
          ? "平均分成 " + l[2] + " 份，涂了 " + l[1] + " 份！"
          : z(a.a) + (o ? " ＝ " : " ≠ ") + z(t.a);
    o
      ? ((e.picks = []),
        (t.found = true),
        (a.found = true),
        e.pairs++,
        e.points[e.active]++,
        k(),
        hs(),
        I(e.mode === 1 ? H() + " +1，再翻一次！" : r, "good"),
        y("pair"),
        A(t, i),
        e.pairs === e.lesson.items.length
          ? ((e.phase = "done"),
            Fs(),
            F(),
            vs(),
            C(),
            I(e.mode === 1 ? "全部配完啦！" : "太棒了，全部配对成功！", "good"),
            Z(1250, () => {
              C();
              y("win");
              ys();
            }))
          : Z(1200, () => I(), true))
      : (k(),
        y("miss"),
        A(t, i),
        I(e.mode === 1 ? H() + "没配对，换队！" : r, "bad"),
        Z(1450, () => {
          e.picks = [];
          e.mode === 1 && (e.active = 1 - e.active);
          k();
          I();
          e.mode !== 2 && y("flip");
        }));
  }
  function js() {
    if (e.phase !== "play" || e.mode === 1 || !ws() || e.hints >= 2) return;
    const s = e.picks.length ? e.picks[0] : rs(e.deck.filter((a) => !a.found))[0].i;
    e.started || ((W = performance.now()), (e.started = true));
    const i = e.deck[s],
      t = e.deck.find((a) => a.i !== s && us(i.a, a.a));
    e.hints++;
    e.peek = [s, t.i];
    C();
    k();
    y("peek");
    I("这两张大小相等，记住它们的位置", "good");
    Z(2100, () => {
      e.peek = [];
      k();
      I();
    });
  }
  function Fs() {
    if (e.mode !== 0) return;
    const s = e.lesson.items.length,
      i = e.moves <= Math.floor(s * 1.5) && e.hints === 0 ? 3 : e.moves <= s * 2 && e.hints < 2 ? 2 : 1;
    e.stars = i;
    const t = m.records[e.level];
    (!t || i > t.stars || (i === t.stars && e.moves < t.moves)) &&
      ((m.records[e.level] = {
        stars: i,
        moves: e.moves,
      }),
      (e.best = true));
    T();
  }
  function Cs() {
    L(
      "怎么玩",
      `<div class="teaching"><p>${G[51]}</p>${ps(51)}</div>
 <ul><li><b>记忆闯关</b>　每次翻两张算 1 步。配对成功后保留正面，没配上的牌会自动盖回去。</li>
 <li><b>双人赛</b>　两人在同一台设备上轮流玩。红队先翻，配对得 1 分并继续翻，没配对就换队。</li>
 <li><b>明牌练习</b>　所有牌一直可见。拿不准时，打开分数本看图、听讲解。</li>
 <li><b>星星怎么得</b>　记忆闯关通关得 1 星。步数不超过总对数的 2 倍且提示少于 2 次得 2 星。步数不超过总对数的 1.5 倍且没用提示得 3 星。</li></ul>
 <p class="minor">闯关成绩保存在当前浏览器。双人赛和明牌练习不计星星。</p>
 ${d("close", "知道啦", "aqua full")}`,
    );
  }
  function ls() {
    const s = (i, t, a) =>
      d(
        "toggle:" + i,
        `<span>${t}<small>${a}</small></span><b class="switch ${m[i] ? "on" : ""}"></b>`,
        "setting",
        "",
        'role="switch" aria-checked="' + m[i] + '"',
      );
    L(
      "声音设置",
      s("speech", "卡牌点读", "点牌时朗读分数、小数和百分数") +
        s("sound", "游戏音效", "翻牌、配对和过关提示音") +
        '<p class="minor">分数本里的小喇叭可以单独点读。</p>' +
        (document.fullscreenEnabled ? d("full", u("fs") + "切换全屏", "link full") : "") +
        d("close", "完成", "aqua full"),
    );
  }
  function Os() {
    L(
      "选择关卡",
      ks
        .map(
          (s, i) =>
            `<h3>${X([5, 7, 9][i])}${s}</h3><div class="levels">${Q(4)
              .map((t) => {
                var l;
                const a = i * 4 + t,
                  o = $[a];
                return d(
                  "level:" + a,
                  `<i>${a + 1}</i><span>${o.title}<small>${o.items.length} 对 ${ss(((l = m.records[a]) == null ? undefined : l.stars) || 0)}</small></span>`,
                  e.level === a ? "here" : "",
                );
              })
              .join("")}</div>`,
        )
        .join("") + d("album", u("trophy") + "查看成绩", "link full"),
    );
  }
  function ds() {
    L(
      "我的飞行成绩",
      `<div class="scoreCard">${X(8)}<div><b>${g()} / 12</b>通过关卡</div><div><b>${K()} / 36</b>收集星星</div></div>
 <p class="minor">记忆闯关的最佳记录先比星星，星星一样再比步数。每通过 4 关，都可以保存一张新奖状。</p>
 ${g() >= 4 ? d("cert", u("trophy") + "我的奖状", "start full") : ""}
 <div class="reports">${$.map((s, i) => {
   const t = m.records[i];
   return d(
     "solo:" + i,
     `<span>${i + 1}. ${s.title}</span>${ss((t == null ? undefined : t.stars) || 0)}<small>${t ? t.moves + " 步" : "去闯关"}</small>${u("next")}`,
   );
 }).join("")}</div>${d("clear", "清空成绩", "link full")}`,
    );
  }
  function ys() {
    if (e.phase !== "done") return;
    const [s, i] = e.points,
      t = e.mode === 1,
      a = e.level === 11,
      o = t
        ? s === i
          ? "平分秋色！"
          : s > i
            ? "红队胜利！"
            : "蓝队胜利！"
        : e.mode === 2
          ? "练习完成！"
          : "第 " + (e.level + 1) + " 关通过啦！",
      l =
        e.mode === 0 && !a
          ? d("level:" + (e.level + 1), "下一关" + u("next"), "start")
          : e.mode === 2
            ? d("solo:" + e.level, "试试闯关", "start")
            : d("levels", "选择关卡", "start");
    L(
      o,
      `<div class="result">
 ${X(t ? 6 : e.mode === 2 ? 5 : 8, "reward")}
 ${t ? `<div class="versus">红队 ${s} 分　蓝队 ${i} 分</div>` : e.mode === 0 ? ss(e.stars) : ""}
 <div class="summary"><div><b>${e.pairs}</b>配对</div><div><b>${e.moves}</b>步数</div></div>
 ${e.mode ? "" : `<p class="minor">${e.best ? "刷新最佳成绩！ " : ""}${e.stars === 3 ? "太棒了，获得三颗星！" : "不用提示，在 " + Math.floor(1.5 * e.pairs) + " 步内完成可得三星。"}</p>`}
 ${!e.mode && g() >= 4 ? d("cert", u("trophy") + "领取奖状", "link") : ""}
 <div class="row">${d("again", "再玩一次", "light")}${l}</div>${d("book", u("book") + "回顾配对", "link full")}
 </div>`,
    );
  }
  function Vs() {
    const s = 52 + Math.floor(e.level / 4);
    L(
      "第 " + (e.level + 1) + " 关 · 分数本",
      `<div class="teaching"><p>${G[s]}</p>${ps(s)}</div><p class="minor">点任一张牌，听听它怎么读。</p>
 <div class="examples">${e.lesson.items
   .map((i, t) => {
     const a = (o, l) => d("say:" + o[3], fs(o, t + l * 5) + u("volume"), "example", es(o));
     return `<div class="examplePair"><div class="equation">${a(i[0], 0)}<b>=</b>${a(i[1], 1)}</div><p>${xs(i)}</p></div>`;
   })
   .join("")}</div>
 ${d("close", "回到牌桌", "aqua full")}`,
    );
  }
  function ts() {
    L(
      "已暂停",
      `<div class="pauseInfo">${X(3)}<h3>第 ${e.level + 1} 关 · ${e.lesson.title}</h3><p>已配对 ${e.pairs} / ${e.lesson.items.length}</p></div>${d("close", u("play") + "继续游戏", "start full")}<div class="row">${d("settings", "声音设置", "link") + d("levels", "选择关卡", "link")}</div>`,
    );
  }
  function Ys() {
    if (g() < 4) return;
    const s = g() === 12 ? "分数飞行家" : g() >= 8 ? "云端领航员" : "小小飞行员";
    L(
      s,
      `<label>获奖人 <input placeholder="可选填姓名" autocomplete="off" maxlength="10"></label><img id="proof" alt="闯关奖状"><p class="minor">姓名只用于本机制作奖状。也可长按图片保存。</p>${d("download", "保存奖状", "start full")}`,
    );
    const i = f("#proof"),
      t = f("input"),
      a = [3, 6].map((n) => {
        let p = new Image();
        p.src = N[n];
        return p;
      }),
      o = document.createElement("canvas"),
      l = o.getContext("2d");
    o.width = 1320;
    o.height = 900;
    function r(n, p, w, x = "#1b528b") {
      l.font = "bold " + w + 'px "KaiTi","STKaiti","PingFang SC","Microsoft YaHei",sans-serif';
      l.textAlign = "center";
      l.fillStyle = x;
      l.fillText(n, 660, p, 1060);
    }
    function c() {
      l.fillStyle = "#fffbee";
      l.fillRect(0, 0, 1320, 900);
      for (let n of [18, 40, 52])
        ((l.lineWidth = n === 18 ? 14 : 3),
          (l.strokeStyle = n === 40 ? "#ffac1e" : "#3395cf"),
          l.strokeRect(n, n, 1320 - 2 * n, 900 - 2 * n));
      for (const [n, p] of a.entries())
        if (p.complete && p.naturalWidth) {
          const w = n === 0 ? 265 : 163;
          l.drawImage(p, n === 0 ? 82 : 1055, 82, w, (w * p.naturalHeight) / p.naturalWidth);
        }
      r("分 数 记 忆 翻 牌", 160, 49);
      r(s, 316, 105, "#dc6e17");
      r((t.value.trim() || "小勇士") + " 同学", 458, 67);
      r("勇闯 " + g() + " 关，收集 " + K() + " 颗星星。", 568, 48);
      r("善于观察，勤于思考，特颁此状！", 656, 49);
      r("★　★　★", 729, 32, "#f1a50b");
      r(new Date().toLocaleDateString("zh-CN"), 798, 32);
      i.src = o.toDataURL("image/png");
    }
    t.oninput = c;
    c();
    Promise.all(a.map((n) => n.decode()))
      .then(() => {
        i.isConnected && c();
      })
      .catch(() => {});
  }
  const Es = {
    how: Cs,
    levels: Os,
    settings: ls,
    book: Vs,
    album: ds,
    finish: ys,
    cert: Ys,
    pause: ts,
    hint: js,
    start: Zs,
    flip: Ns,
    close: j,
    say: (s, i) => _(s, i),
    mode: (s) => {
      e.mode !== s && V(e.level, s);
    },
    level: (s) => V(s, e.mode),
    solo: (s) => V(s, 0),
    again: () => V(e.level, e.mode),
    change: (s) => q(s % 12, Math.floor(s / 12)),
    shuffle: () => {
      y("deal");
      q(e.level, e.mode);
      D.classList.add("mixing");
    },
    full: async () => {
      try {
        j();
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        R("当前浏览器暂不支持全屏");
      }
    },
    toggle: (s) => {
      m[s] = !m[s];
      T();
      F();
      ls();
      m.sound ? y("tap") : J.pause();
    },
    clear: () =>
      L(
        "清空闯关成绩？",
        '<p>本机保存的星星和最佳步数会被清空，操作后无法恢复。</p><div class="row">' +
          d("album", "保留成绩", "aqua") +
          d("reset", "确定清空", "link") +
          "</div>",
      ),
    reset: () => {
      m = {
        ...ms(),
        sound: m.sound,
        speech: m.speech,
      };
      T();
      F();
      ds();
    },
    download: () => {
      const s = document.createElement("a");
      s.href = f("#proof").src;
      s.download = "分数记忆翻牌奖状.png";
      s.click();
    },
  };
  document.addEventListener("click", (s) => {
    const i = s.target.closest("button[data-do]");
    if (!i || i.disabled) return;
    e.phase === "done" && e.job && (e.job = null);
    const [t, a] = i.dataset.do.split(":");
    ["flip", "say", "start", "toggle", "shuffle", "hint"].includes(t) || y("tap");
    Es[t](a === undefined ? undefined : t === "toggle" ? a : +a, i);
  });
  h.addEventListener("click", (s) => {
    if (s.target !== h) return;
    const i = h.getBoundingClientRect();
    (s.clientX < i.left || s.clientX > i.right || s.clientY < i.top || s.clientY > i.bottom) && j();
  });
  h.addEventListener("cancel", (s) => {
    s.preventDefault();
    j();
  });
  document.addEventListener("visibilitychange", () => {
    W = performance.now();
    document.hidden && (O(), J.pause(), is() && !h.open && ts());
  });
  document.addEventListener("fullscreenchange", F);
  document.addEventListener("keydown", (s) => {
    var i;
    if (
      !(h.open || s.ctrlKey || s.metaKey || s.altKey || s.repeat) &&
      (s.key === "Escape" && is() && ts(), s.target.matches(".tile"))
    ) {
      const t = Number(s.target.dataset.do.split(":")[1]),
        a = getComputedStyle(D).gridTemplateColumns.split(" ").length,
        o = {
          ArrowUp: -a,
          ArrowDown: a,
          ArrowLeft: -1,
          ArrowRight: 1,
        }[s.key];
      o && (s.preventDefault(), (i = D.children[t + o]) == null || i.focus());
    }
  });
  f("#scenery").innerHTML =
    `<picture><source media="(max-aspect-ratio: 1/1)" srcset="${N[1]}"><img src="${N[0]}" fetchpriority="high" alt=""></picture>${X(3, "pilot")}`;
  f("h1").innerHTML = `<img alt="分数记忆翻牌" fetchpriority="high" src="${N[2]}">`;
  q(m.level, 0);
  setInterval(Js, 60);
})();
