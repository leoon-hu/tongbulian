"use strict";

(() => {
  const select = (e) => document.querySelector(e),
    Me = (e) => [...document.querySelectorAll(e)],
    f = (e, t) => {
      select(e).innerHTML = t;
    },
    ze = (e, t = 22) =>
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      e +
      "</svg>",
    _e = {
      learn:
        '<path d="M10 2a10 10 0 1 0 12 12H10Z" fill="currentColor" stroke-width="1.3"/><path d="M14 2q7 1 8 8h-8Z" fill="#ffba32" stroke="#ffba32"/>',
      equal:
        '<rect x="3" y="5" width="18" height="5" rx="2" fill="currentColor" stroke="none"/><rect x="3" y="14" width="18" height="5" rx="2" fill="currentColor" stroke="none"/>',
      compare:
        '<path d="M12 3v17m-6 1h12M3 7l18-2M6 7l-4 8h8l-4-8m12-2-4 8h8l-4-8"/><path d="M2 15q4 6 8 0m4-2q4 6 8 0" fill="currentColor"/>',
      line: '<path d="M2 12h20m-4-4 4 4-4 4M4 9v6M9 7v10m5-8v6" stroke-width="2.4"/>',
      sum: '<path d="M3 8h9M7.5 3.5v9M12 17h9" stroke-width="3.3"/>',
      quiz: '<path d="M5 5H2q0 8 6 8m11-8h3q0 8-6 8M12 15v4m-5 2h10" stroke-width="2.3"/><path d="M6 3h12q0 13-6 13T6 3Z" fill="currentColor"/>',
      star: '<path d="M11 2q1-1.8 2 0l2.7 5.5 6 .9q1.9.3.5 1.9l-4.5 4.4 1.1 6.2q.2 1.8-1.5.9L12 19l-5.4 2.8q-1.8.9-1.5-.9l1-6.1-4.4-4.4q-1.4-1.6.5-1.9l6-.9Z" fill="#ffc02b" stroke="#f39a16" stroke-width="1.5"/><path d="m5.4 10.3 4-.6 2.2-4.2" stroke="white" opacity=".9" stroke-width="1.7"/>',
      sound:
        '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14" stroke-width="2.4"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke-width="2.6"/>',
      stop: '<rect x="4" y="4" width="16" height="16" rx="3" fill="currentColor"/>',
      help: '<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2M12 17h.05" stroke-width="2.3"/>',
      arrow: '<path d="M4 12h16m-6-6 6 6-6 6" stroke-width="2.5"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="2.6"/>',
      plus: '<path d="M5 12h14M12 5v14" stroke-width="3"/>',
      minus: '<path d="M5 12h14" stroke-width="3"/>',
      tick: '<path d="m4 12 5 5L20 6" stroke-width="3.1"/>',
      replay: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke-width="2.3"/>',
      hand: '<path d="M8 12V4a1.8 1.8 0 0 1 3.6 0v6-2a1.6 1.6 0 0 1 3.2 0v2-1a1.6 1.6 0 0 1 3.2 0v2a1.6 1.6 0 0 1 3.2 0v3q0 8-7 8c-5 0-6-.9-11-8.2-1.2-2.3 1-3.6 2.6-2.2l2.2 2Z" fill="white"/><path d="M3 4 1.5 3M4 8H2m13-4 1.5-1"/>',
      pizza:
        '<path d="M4 21 8 3Q18 3 22 13Z" fill="#ffcf62" stroke="#d8802a" stroke-width="1.5"/><path d="M8 6q8 1 11 8" stroke="#de8b32"/><g stroke="none" fill="#e94631"><circle cx="11" cy="10" r="2"/><circle cx="9" cy="15" r="1.6"/><circle cx="14.8" cy="12.7" r="1.4"/></g>',
      disk: '<circle cx="12" cy="12" r="9" fill="#cfceff" stroke="#7669f2"/><path d="M12 3v9h9A9 9 0 0 1 12 21Z" fill="#7669f2"/><path d="m12 12-7 5M12 3v9h9" stroke="#7765e9"/>',
      bar: '<rect x="1.8" y="6" width="20.4" height="12" rx="2" fill="#c0f4ea" stroke="#21aa95"/><path d="M8 6v12m7-12v12" stroke="#21aa95"/>',
      grid: '<g fill="#72aaf3" stroke="none"><rect x="2" y="2" width="9" height="9" rx="2"/><rect x="13" y="2" width="9" height="9" rx="2"/><rect x="2" y="13" width="9" height="9" rx="2"/><rect x="13" y="13" width="9" height="9" rx="2"/></g>',
      book: '<path d="M5 18V5a2 2 0 0 1 2-2h13v18H7a2 2 0 1 1 0-4h13M9 3v14m4-9h4"/>',
      swap: '<path d="M3 8h17l-5-5m6 13H4l5 5"/>',
      hint: '<path d="M8 16c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8Z" fill="#ffda53" stroke="#dd9122"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#b9761b"/>',
    },
    v = (e, t) => ze(_e[e], t),
    h = (e, t, s = "", i = "", n = "") =>
      '<button data-act="' + e + '" data-v="' + i + '" class="' + s + '" ' + n + ">" + t + "</button>",
    $ = (e, t, s, i = "icon", n = "") => h(e, v(t, 20), i, n, 'aria-label="' + s + '" title="' + s + '"'),
    de = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, i) => t(i),
      ).join(""),
    $e = (e, t = 0) =>
      Array.from(
        {
          length: e,
        },
        (s, i) => i + t,
      ),
    O = (e) => {
      let t = [...e];
      for (let s = t.length - 1; s > 0; s--) {
        const i = Math.floor(Math.random() * (s + 1));
        [t[i], t[s]] = [t[s], t[i]];
      }
      return t;
    },
    j = ["认识分数", "等值分数", "比大小", "分数加减", "数轴探索", "闯关练习"],
    qe = ["learn", "equal", "compare", "sum", "line", "quiz"],
    Qe = ["basic", "equal", "compare", "sum", "line", "quiz"],
    et = [
      "把一个整体平均分成几份，分母就是几。取了其中几份，分子就是几。读分数时先读分母，后读分子。",
      "把每一份再平均分成同样多的小份，涂色的大小不变。分子和分母同时乘或除以同一个不为零的数，分数的大小不变。",
      "比较分数时，两个整体要一样大。分母相同，分子大的分数更大。分母不同时，可以先通分再比较。",
      "分母相同，每一份大小就相同，可以直接把分子相加或相减。分母不同，要先通分。算完记得把结果化简。",
      "把从 0 到 1 的这一段平均分成几份，分母就是几。从 0 向右走几小格，分子就是几。超过 1 还可以接着走。",
      "每轮有 10 道题。先独立想一想，再选择答案或动手涂色。做错的题可以在错题本里重新练习。",
    ],
    ke = (e) =>
      e < 11 ? "零一二三四五六七八九十"[e] : (e >= 20 ? "二" : "") + "十" + (e % 10 ? ke(e % 10) : ""),
    K = (e, t) => ke(t) + "分之" + ke(e),
    b = (e, t, s = "") =>
      '<span class="frac ' +
      s +
      '" aria-label="' +
      (e + " / " + t) +
      '"><span>' +
      e +
      "</span><i></i><span>" +
      t +
      "</span></span>",
    H = (e, t) => (t ? H(t, e % t) : e),
    Je = (e, t) => (e * t) / H(e, t);
  function we(e, t, s = "") {
    const i = H(e, t);
    return t === i ? '<strong class="' + s + '">' + e / i + "</strong>" : b(e / i, t / i, s);
  }
  const ce = (e, t, s) => Math.max(t, Math.min(s, e)),
    [Xe, R] = [
      {
        "0-1": "14cb447c8cdc",
        "1-1": "8c9effbf2580",
        "2-1": "63cd881b15f9",
        "0-2": "b37e83515f53",
        "1-2": "13992a5973de",
        "2-2": "f6415cb53ee1",
        "3-2": "c9a11713e7c9",
        "4-2": "c5cc95a1223b",
        "0-3": "cf03eef1e5a2",
        "1-3": "902f925732e2",
        "2-3": "009c70a50e60",
        "3-3": "e8e687f748f2",
        "4-3": "49f426e273b9",
        "5-3": "c672bc9f16c4",
        "6-3": "be5930337cad",
        "0-4": "56d2bd1140c9",
        "1-4": "7b8b74b2e9f4",
        "2-4": "9d616fe0465c",
        "3-4": "8b5991298478",
        "4-4": "12ebf216c210",
        "5-4": "1293ff12a3d9",
        "6-4": "e333a650bcaf",
        "7-4": "9670e4be2258",
        "8-4": "f00d2cc4213d",
        "0-5": "f04b559a2174",
        "1-5": "8a213a4483d2",
        "2-5": "7e3b684fc881",
        "3-5": "05eee6c487b0",
        "4-5": "c5a8ba983da3",
        "5-5": "01f50c11b501",
        "6-5": "82c075f3f3d7",
        "7-5": "98fe0c651b8e",
        "8-5": "2c34899284f5",
        "9-5": "5cab85875511",
        "10-5": "c9f54c13f439",
        "0-6": "b0551dbbb73c",
        "1-6": "8c9df743f087",
        "2-6": "055876c59cc8",
        "3-6": "afc39e5cc209",
        "4-6": "98a87477d8d5",
        "5-6": "cd6dc6a6fdd0",
        "6-6": "1172a710bc9e",
        "7-6": "16a5fcdc70c0",
        "8-6": "044aa5285bca",
        "9-6": "de8e6e6514ce",
        "10-6": "45ababd6b3b1",
        "11-6": "4aa086b30662",
        "12-6": "6da921318e23",
        "0-7": "b5e1ce807275",
        "1-7": "4a8ef085db90",
        "2-7": "ea8eb91ff1fc",
        "3-7": "a3b9e3957e2a",
        "4-7": "effc9bda686c",
        "5-7": "886cfa55bfaa",
        "6-7": "819339c56428",
        "7-7": "17091cdf959a",
        "8-7": "390406f4a282",
        "9-7": "5434723829b6",
        "10-7": "fb94e060ece7",
        "11-7": "423897116bcb",
        "12-7": "d8848b3f965f",
        "13-7": "c2e387d91f78",
        "14-7": "c7fd2fb02aa0",
        "0-8": "08b8bdfe9e24",
        "1-8": "7328d8933bb5",
        "2-8": "f834eaa9f94d",
        "3-8": "4916ed609be7",
        "4-8": "b47fd2ceee2d",
        "5-8": "f88dc65a5c25",
        "6-8": "ebd674dec26c",
        "7-8": "2179fe47cd26",
        "8-8": "800c66e518a2",
        "9-8": "cf024679f5c5",
        "10-8": "7b60af3d344d",
        "11-8": "0db175a6b0e6",
        "12-8": "1400ac61661d",
        "13-8": "3b27f8795512",
        "14-8": "d554f55bd8c1",
        "15-8": "b9d23213b35a",
        "16-8": "8c0c1cdc280b",
        "0-9": "e1551d49d346",
        "1-9": "39e7a0f33547",
        "2-9": "48c0cd3faac9",
        "3-9": "96218fac313d",
        "4-9": "27e96501b332",
        "5-9": "0a7f5e00e7f0",
        "6-9": "6b745b5b1405",
        "7-9": "08484501f681",
        "8-9": "30da20265029",
        "9-9": "fff6d13d90e1",
        "10-9": "22b2730955bb",
        "11-9": "f34c41ac421e",
        "12-9": "7437babe476f",
        "13-9": "72eeaa75b4bb",
        "14-9": "3612d1a55d3a",
        "15-9": "f8f6faec6d2b",
        "16-9": "53b113bce807",
        "17-9": "de7d358c68a2",
        "18-9": "364753e49428",
        "0-10": "7de274312527",
        "1-10": "47ab292df0c0",
        "2-10": "ae621de27779",
        "3-10": "09e0c9d6ef0d",
        "4-10": "9ef01792af46",
        "5-10": "a4979272f9a3",
        "6-10": "13736afcaca7",
        "7-10": "d8ed8a1742c2",
        "8-10": "dc39d6a104ab",
        "9-10": "29d39e59af1e",
        "10-10": "e1c5ad3be5a1",
        "11-10": "6ddafa23febe",
        "12-10": "f4a3c7867079",
        "13-10": "32f1146fd20b",
        "14-10": "64bf1e4baaf7",
        "15-10": "e1aed885decb",
        "16-10": "925f476f32cc",
        "17-10": "946e03572b87",
        "18-10": "2977d27bed87",
        "19-10": "8c202637b4b0",
        "20-10": "bd6508698866",
        "0-11": "8616ce53d559",
        "1-11": "f2cc31ceb1b2",
        "2-11": "b16a52830e17",
        "3-11": "ecf9254d7aab",
        "4-11": "3ce7b2b59b1d",
        "5-11": "8585861c8944",
        "6-11": "6a474669d094",
        "7-11": "0b20eafaf77b",
        "8-11": "87c5191b20f7",
        "9-11": "c447421e83a1",
        "10-11": "08234a49f3f3",
        "11-11": "955ec93fc76f",
        "12-11": "6babc18001d5",
        "13-11": "056bbd9dceae",
        "14-11": "becf7ff1dcd3",
        "15-11": "0ce489b748d9",
        "16-11": "93bd74578097",
        "17-11": "446d4bc2b8c7",
        "18-11": "6ab7857adca6",
        "19-11": "a5d5a4ca83ac",
        "20-11": "dc75579b9a1f",
        "21-11": "e0cec0b0e348",
        "22-11": "7149e094aebe",
        "0-12": "b06f907ea3e6",
        "1-12": "46ce91f4425a",
        "2-12": "d4bd38948f14",
        "3-12": "478fc19fe152",
        "4-12": "ca810a50a991",
        "5-12": "52726dbbe250",
        "6-12": "c2fec63ac480",
        "7-12": "a41a8b7583b6",
        "8-12": "cd055d9a16f7",
        "9-12": "e2ae58f7132e",
        "10-12": "79d7d051b7f4",
        "11-12": "b0bd07bf495e",
        "12-12": "c8f20ec6398e",
        "13-12": "c71bdad2acac",
        "14-12": "b91e6e8bd48f",
        "15-12": "6bb25124d6e8",
        "16-12": "7a958c5afb9b",
        "17-12": "e8ffe0d899a7",
        "18-12": "2c4bc061b7a1",
        "19-12": "6e60b406d832",
        "20-12": "91a035a933d4",
        "21-12": "5543964c3e08",
        "22-12": "b82f44c3a379",
        "23-12": "f7f03d5507e9",
        "24-12": "7f2e93e17ee8",
        basic: "6b128b719fbb",
        equal: "cd3af54e7a1c",
        compare: "ca17dc667e64",
        line: "951c939c67bf",
        sum: "5a4517c29337",
        quiz: "8d543f99a5e9",
      },
      [
        {
          t: 0,
          kind: "look",
          n: 1,
          d: 2,
          m: 0,
          e: 0,
          shape: 1,
          correct: [1, 2],
          options: [
            [1, 2],
            [0, 2],
            [2, 2],
          ],
        },
        {
          t: 0,
          kind: "paint",
          n: 3,
          d: 4,
          m: 0,
          e: 0,
          shape: 0,
          correct: 3,
          options: [],
        },
        {
          t: 0,
          kind: "look",
          n: 2,
          d: 5,
          m: 0,
          e: 0,
          shape: 2,
          correct: [2, 5],
          options: [
            [2, 5],
            [1, 5],
            [3, 5],
          ],
        },
        {
          t: 0,
          kind: "paint",
          n: 2,
          d: 3,
          m: 0,
          e: 0,
          shape: 1,
          correct: 2,
          options: [],
        },
        {
          t: 0,
          kind: "look",
          n: 5,
          d: 8,
          m: 0,
          e: 0,
          shape: 3,
          correct: [5, 8],
          options: [
            [5, 8],
            [4, 8],
            [6, 8],
          ],
        },
        {
          t: 0,
          kind: "paint",
          n: 4,
          d: 6,
          m: 0,
          e: 0,
          shape: 3,
          correct: 4,
          options: [],
        },
        {
          t: 0,
          kind: "look",
          n: 3,
          d: 5,
          m: 0,
          e: 0,
          shape: 0,
          correct: [3, 5],
          options: [
            [3, 5],
            [2, 5],
            [4, 5],
          ],
        },
        {
          t: 0,
          kind: "paint",
          n: 5,
          d: 6,
          m: 0,
          e: 0,
          shape: 2,
          correct: 5,
          options: [],
        },
        {
          t: 0,
          kind: "look",
          n: 1,
          d: 4,
          m: 0,
          e: 0,
          shape: 3,
          correct: [1, 4],
          options: [
            [1, 4],
            [0, 4],
            [2, 4],
          ],
        },
        {
          t: 0,
          kind: "paint",
          n: 6,
          d: 8,
          m: 0,
          e: 0,
          shape: 1,
          correct: 6,
          options: [],
        },
        {
          t: 0,
          kind: "look",
          n: 7,
          d: 10,
          m: 0,
          e: 0,
          shape: 2,
          correct: [7, 10],
          options: [
            [7, 10],
            [6, 10],
            [8, 10],
          ],
        },
        {
          t: 0,
          kind: "paint",
          n: 5,
          d: 9,
          m: 0,
          e: 0,
          shape: 3,
          correct: 5,
          options: [],
        },
        {
          t: 1,
          kind: "match",
          n: 1,
          d: 2,
          m: 2,
          e: 0,
          shape: 1,
          correct: [2, 4],
          options: [
            [2, 4],
            [1, 4],
            [2, 5],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 1,
          d: 3,
          m: 3,
          e: 0,
          shape: 1,
          correct: [3, 9],
          options: [
            [3, 9],
            [1, 9],
            [3, 10],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 2,
          d: 3,
          m: 2,
          e: 0,
          shape: 1,
          correct: [4, 6],
          options: [
            [4, 6],
            [2, 6],
            [4, 7],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 3,
          d: 4,
          m: 3,
          e: 0,
          shape: 1,
          correct: [9, 12],
          options: [
            [9, 12],
            [3, 12],
            [9, 13],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 2,
          d: 5,
          m: 2,
          e: 0,
          shape: 1,
          correct: [4, 10],
          options: [
            [4, 10],
            [2, 10],
            [4, 11],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 3,
          d: 5,
          m: 4,
          e: 0,
          shape: 1,
          correct: [12, 20],
          options: [
            [12, 20],
            [3, 20],
            [12, 21],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 4,
          d: 5,
          m: 3,
          e: 0,
          shape: 1,
          correct: [12, 15],
          options: [
            [12, 15],
            [4, 15],
            [12, 16],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 5,
          d: 6,
          m: 2,
          e: 0,
          shape: 1,
          correct: [10, 12],
          options: [
            [10, 12],
            [5, 12],
            [10, 13],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 3,
          d: 8,
          m: 3,
          e: 0,
          shape: 1,
          correct: [9, 24],
          options: [
            [9, 24],
            [3, 24],
            [9, 25],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 1,
          d: 4,
          m: 4,
          e: 0,
          shape: 1,
          correct: [4, 16],
          options: [
            [4, 16],
            [1, 16],
            [4, 17],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 5,
          d: 7,
          m: 3,
          e: 0,
          shape: 1,
          correct: [15, 21],
          options: [
            [15, 21],
            [5, 21],
            [15, 22],
          ],
        },
        {
          t: 1,
          kind: "match",
          n: 7,
          d: 8,
          m: 2,
          e: 0,
          shape: 1,
          correct: [14, 16],
          options: [
            [14, 16],
            [7, 16],
            [14, 17],
          ],
        },
        {
          t: 2,
          kind: "cmp",
          n: 1,
          d: 2,
          m: 1,
          e: 3,
          shape: 1,
          correct: "＞",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 2,
          d: 5,
          m: 4,
          e: 5,
          shape: 1,
          correct: "＜",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 3,
          d: 4,
          m: 6,
          e: 8,
          shape: 1,
          correct: "＝",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 2,
          d: 3,
          m: 3,
          e: 4,
          shape: 1,
          correct: "＜",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 4,
          d: 6,
          m: 2,
          e: 3,
          shape: 1,
          correct: "＝",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 7,
          d: 8,
          m: 5,
          e: 6,
          shape: 1,
          correct: "＞",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 3,
          d: 7,
          m: 3,
          e: 5,
          shape: 1,
          correct: "＜",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 4,
          d: 5,
          m: 5,
          e: 7,
          shape: 1,
          correct: "＞",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 1,
          d: 4,
          m: 3,
          e: 12,
          shape: 1,
          correct: "＝",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 5,
          d: 8,
          m: 3,
          e: 5,
          shape: 1,
          correct: "＞",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 5,
          d: 9,
          m: 2,
          e: 3,
          shape: 1,
          correct: "＜",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 2,
          kind: "cmp",
          n: 7,
          d: 10,
          m: 7,
          e: 12,
          shape: 1,
          correct: "＞",
          options: ["＜", "＝", "＞"],
        },
        {
          t: 3,
          kind: "add",
          n: 1,
          d: 4,
          m: 2,
          e: 4,
          shape: 1,
          correct: [3, 4],
          options: [
            [3, 4],
            [1, 2],
            [1, 1],
          ],
        },
        {
          t: 3,
          kind: "sub",
          n: 5,
          d: 6,
          m: 1,
          e: 6,
          shape: 1,
          correct: [2, 3],
          options: [
            [2, 3],
            [1, 3],
            [1, 1],
          ],
        },
        {
          t: 3,
          kind: "add",
          n: 1,
          d: 3,
          m: 1,
          e: 6,
          shape: 1,
          correct: [1, 2],
          options: [
            [1, 2],
            [0, 1],
            [1, 1],
          ],
        },
        {
          t: 3,
          kind: "sub",
          n: 3,
          d: 4,
          m: 1,
          e: 2,
          shape: 1,
          correct: [1, 4],
          options: [
            [1, 4],
            [0, 1],
            [1, 2],
          ],
        },
        {
          t: 3,
          kind: "add",
          n: 2,
          d: 5,
          m: 3,
          e: 5,
          shape: 1,
          correct: [1, 1],
          options: [
            [1, 1],
            [4, 5],
            [6, 5],
          ],
        },
        {
          t: 3,
          kind: "sub",
          n: 7,
          d: 8,
          m: 1,
          e: 4,
          shape: 1,
          correct: [5, 8],
          options: [
            [5, 8],
            [1, 2],
            [3, 4],
          ],
        },
        {
          t: 3,
          kind: "add",
          n: 1,
          d: 2,
          m: 2,
          e: 3,
          shape: 1,
          correct: [7, 6],
          options: [
            [7, 6],
            [1, 1],
            [4, 3],
          ],
        },
        {
          t: 3,
          kind: "sub",
          n: 4,
          d: 5,
          m: 1,
          e: 2,
          shape: 1,
          correct: [3, 10],
          options: [
            [3, 10],
            [1, 5],
            [2, 5],
          ],
        },
        {
          t: 3,
          kind: "add",
          n: 3,
          d: 8,
          m: 1,
          e: 3,
          shape: 1,
          correct: [17, 24],
          options: [
            [17, 24],
            [2, 3],
            [3, 4],
          ],
        },
        {
          t: 3,
          kind: "sub",
          n: 5,
          d: 6,
          m: 2,
          e: 3,
          shape: 1,
          correct: [1, 6],
          options: [
            [1, 6],
            [0, 1],
            [1, 3],
          ],
        },
        {
          t: 3,
          kind: "add",
          n: 3,
          d: 4,
          m: 1,
          e: 6,
          shape: 1,
          correct: [11, 12],
          options: [
            [11, 12],
            [5, 6],
            [1, 1],
          ],
        },
        {
          t: 3,
          kind: "sub",
          n: 3,
          d: 5,
          m: 1,
          e: 3,
          shape: 1,
          correct: [4, 15],
          options: [
            [4, 15],
            [1, 5],
            [1, 3],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 1,
          d: 3,
          m: 0,
          e: 0,
          shape: 1,
          correct: [1, 3],
          options: [
            [1, 3],
            [0, 3],
            [2, 3],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 3,
          d: 4,
          m: 0,
          e: 0,
          shape: 1,
          correct: [3, 4],
          options: [
            [3, 4],
            [2, 4],
            [4, 4],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 5,
          d: 4,
          m: 0,
          e: 0,
          shape: 1,
          correct: [5, 4],
          options: [
            [5, 4],
            [4, 4],
            [6, 4],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 2,
          d: 5,
          m: 0,
          e: 0,
          shape: 1,
          correct: [2, 5],
          options: [
            [2, 5],
            [1, 5],
            [3, 5],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 6,
          d: 5,
          m: 0,
          e: 0,
          shape: 1,
          correct: [6, 5],
          options: [
            [6, 5],
            [5, 5],
            [7, 5],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 3,
          d: 2,
          m: 0,
          e: 0,
          shape: 1,
          correct: [3, 2],
          options: [
            [3, 2],
            [2, 2],
            [4, 2],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 5,
          d: 6,
          m: 0,
          e: 0,
          shape: 1,
          correct: [5, 6],
          options: [
            [5, 6],
            [4, 6],
            [6, 6],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 7,
          d: 8,
          m: 0,
          e: 0,
          shape: 1,
          correct: [7, 8],
          options: [
            [7, 8],
            [6, 8],
            [8, 8],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 10,
          d: 8,
          m: 0,
          e: 0,
          shape: 1,
          correct: [10, 8],
          options: [
            [10, 8],
            [9, 8],
            [11, 8],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 4,
          d: 7,
          m: 0,
          e: 0,
          shape: 1,
          correct: [4, 7],
          options: [
            [4, 7],
            [3, 7],
            [5, 7],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 7,
          d: 6,
          m: 0,
          e: 0,
          shape: 1,
          correct: [7, 6],
          options: [
            [7, 6],
            [6, 6],
            [8, 6],
          ],
        },
        {
          t: 4,
          kind: "point",
          n: 13,
          d: 10,
          m: 0,
          e: 0,
          shape: 1,
          correct: [13, 10],
          options: [
            [13, 10],
            [12, 10],
            [14, 10],
          ],
        },
      ],
    ],
    Ce = "school.fraction.lab.v2",
    ue = select("#speaker"),
    F = select("#fx"),
    ye = select("#dialog"),
    P = select("#shade");
  let o = {
      sound: true,
      wins: [],
      errors: [],
      round: null,
      sets: 0,
      tab: 0,
      part: null,
    },
    He,
    U = "",
    Ae = 0,
    E,
    u = 0;
  try {
    const e = JSON.parse(localStorage.getItem(Ce));
    e && Array.isArray(e.wins) && Array.isArray(e.errors) && (o = e);
  } catch {}
  function te() {
    try {
      localStorage.setItem(Ce, JSON.stringify(o));
    } catch {}
  }
  function Oe(e) {
    clearTimeout(He);
    select("#notice").textContent = e;
    select("#notice").classList.add("active");
    He = setTimeout(() => select("#notice").classList.remove("active"), 1750);
  }
  const De = (e) => {
    var t;
    return (
      ((t = document.getElementById("mp-" + e)) == null ? undefined : t.textContent) ||
      "./audio/" + e + ".mp3"
    );
  };
  function G(e = "tap") {
    o.sound && (F.pause(), (F.src = De("fx/" + e)), (F.volume = 0.59), F.play().catch(() => {}));
  }
  function Pe() {
    Me("[data-act=read]").forEach((e) => {
      var s;
      const t = !!U && e.dataset.v === U;
      e.setAttribute("aria-pressed", t);
      e.classList.toggle("playing", t);
      (s = e.querySelector("svg")) == null || s.replaceWith(tt(t ? "stop" : "sound"));
    });
  }
  function tt(e) {
    let t = document.createElement("span");
    t.innerHTML = v(e, 18);
    return t.firstElementChild;
  }
  function x() {
    Ae++;
    U && ((U = ""), ue.pause(), Pe());
  }
  function st(e) {
    const t = e === U;
    if ((x(), t || !Xe[e])) return;
    U = e;
    Pe();
    const s = Ae;
    F.pause();
    ue.src = De(Xe[e]);
    ue.play().catch(() => {
      Ae === s && (x(), Oe("未能播放，请检查音频文件"));
    });
  }
  ue.onended = x;
  const pe = (e, t = "", s = "read") => h("read", v("sound", 18) + t, s, e, 'aria-label="听读' + t + '"');
  function he() {
    f(
      "#util",
      h(
        "stats",
        v("star", 21) + "<b>" + o.wins.length + "</b>",
        "stars",
        "",
        'aria-label="我的星星，共' + o.wins.length + '颗"',
      ) +
        h(
          "errors",
          v("book", 19) + "<span>错题本</span>" + (o.errors.length ? "<em>" + o.errors.length + "</em>" : ""),
          "notebook",
          "",
          'aria-label="错题本"',
        ) +
        $("sound", o.sound ? "sound" : "mute", o.sound ? "关闭音效" : "打开音效") +
        $("help", "help", "学习指南"),
    );
    f(
      "#nav",
      j
        .map((e, t) =>
          h(
            "goto",
            v(qe[t], 21) + "<span>" + e + "</span>",
            u === t ? "now" : "",
            t,
            'aria-current="' + (u === t ? "page" : "false") + '"',
          ),
        )
        .join(""),
    );
  }
  function se(e, t, s = "") {
    x();
    P.hidden && (E = document.activeElement);
    document.body.classList.add("locked");
    P.hidden = false;
    ye.innerHTML =
      '<div class="cap"><h2 id="heading">' +
      e +
      "</h2>" +
      $("close", "close", "关闭") +
      '</div><div class="content">' +
      t +
      "</div>" +
      (s ? '<div class="actions">' + s + "</div>" : "");
    ye.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function ve() {
    P.hidden ||
      (x(),
      (P.hidden = true),
      (ye.innerHTML = ""),
      document.body.classList.remove("locked"),
      E != null &&
        E.isConnected &&
        E.focus({
          preventScroll: true,
        }));
  }
  function Y(e, t = "") {
    f("#words", "<strong>小猫老师</strong><p>" + e + "</p>");
    f("#go", t || h("focusQuiz", "练一练" + v("arrow", 18), "primary", u));
  }
  function it() {
    se(
      "学习指南",
      '<div class="explain"><h3>' +
        j[u] +
        pe(Qe[u], "", "voice") +
        "</h3><p>" +
        et[u] +
        '</p></div><div class="info"><p>切换上方栏目做实验。点击图形选择或取消一份，拖动滑块或用加减按钮微调。</p><p>在每个实验里点“练一练”，可以专练当前主题。闯关时也能选择综合练习，答对点亮星星，错题会收进错题本。</p><p>进度只保存在当前浏览器。右上角音效开关不影响主动点读。</p></div>',
      h("close", "开始探索", "primary"),
    );
  }
  const S = (e, t, s, i, n, r = "", d = "") =>
    '<div class="step ' +
    r +
    '" data-name="' +
    e +
    '"><div class="label">' +
    t +
    "<small>" +
    d +
    '</small></div><div class="adjust">' +
    $("minus", "minus", t + "减一", "square", e) +
    '<input type="range" id="' +
    e +
    '" min="' +
    s +
    '" max="' +
    i +
    '" value="' +
    n +
    '" aria-label="' +
    t +
    '">' +
    $("plus", "plus", t + "加一", "square", e) +
    "</div></div>";
  function B(e, t, s) {
    const i = select("#" + e);
    if (!i) return;
    s != null && (i.max = s);
    i.value = t;
    const n = (t - +i.min) / (+i.max - +i.min);
    i.style.setProperty("--filled", 100 * n + "%");
    const r = i.closest(".step");
    r.querySelector("[data-act=minus]").disabled = t <= +i.min;
    r.querySelector("[data-act=plus]").disabled = t >= +i.max;
    r.querySelector(".label small").textContent = t;
  }
  const Ue = [
      {
        n: 3,
        d: 4,
        mask: 7,
        shape: 0,
      },
      {
        n: 1,
        d: 2,
        k: 2,
      },
      {
        n: 2,
        d: 3,
        m: 3,
        e: 4,
        proof: false,
      },
      {
        n: 1,
        d: 2,
        m: 1,
        e: 3,
        sub: false,
        stage: 0,
      },
      {
        n: 3,
        d: 4,
      },
    ],
    me = Ue.map((e) => ({
      ...e,
    })),
    xe = ["披萨", "圆形", "长条", "方格"],
    at = ["pizza", "disk", "bar", "grid"];
  let a,
    Q = null;
  function Te() {
    o.tab = u;
    o.part = me;
    te();
  }
  const z = (e) => e.toString(2).split("1").length - 1,
    Re = (e, t, s, i = []) =>
      '<div class="seg">' +
      t
        .map((n, r) => h(e, (i[r] ? v(i[r], 20) : "") + n, "", r, 'aria-pressed="' + (r === s) + '"'))
        .join("") +
      "</div>",
    ee = (e) => '<p class="tip">' + v("hand", 19) + e + "</p>",
    N = (e) =>
      '<div class="board"><span class="dust" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      e +
      "</div>",
    ne = (e, t, s = "") =>
      '<div class="side ' +
      s +
      '"><div class="row"><h2>' +
      e +
      pe(Qe[u], "", "voice") +
      "</h2>" +
      h("reset", v("replay", 16) + "重置", "reset") +
      "</div>" +
      t +
      "</div>",
    re = '<div id="result" aria-live="polite"></div>',
    oe = (e, t, s, i, n, r = 1) => S(e, "分子", 0, i, s) + S(t, "分母", r, n, i, "orange"),
    X = (e) => '<div class="math">' + e + "</div>",
    k = (e, t = "violet") => '<b class="' + t + '">' + e + "</b>";
  const nt = (e, t, s) =>
    "把" + s + "平均分成 " + k(t, "tangerine") + " 份，取其中的 " + k(e) + " 份，就是" + k(K(e, t)) + "。";
  function rt(e, t) {
    const s = (i) => {
      let n = (2 * Math.PI * i) / t;
      return [150 + 150 * Math.sin(n), 150 - 150 * Math.cos(n)].map((r) => r.toFixed(4)).join(" ");
    };
    return t === 1
      ? '<circle cx="150" cy="150" r="150"'
      : '<path d="M150 150L' + s(e) + "A150 150 0 0 1 " + s(e + 1) + 'Z"';
  }
  function je(e, t, s, i = "piece") {
    const n = (d) =>
      (i ? 'data-act="' + i + '" role="button" tabindex="0" ' : "") +
      'data-v="' +
      d +
      '" aria-label="第 ' +
      (d + 1) +
      ' 份" aria-pressed="' +
      !!(s & (1 << d)) +
      '"';
    if (e < 2)
      return (
        '<div class="plate ' +
        (e ? "plain" : "") +
        '"><div class="pie">' +
        (e
          ? ""
          : '<img draggable="false" alt="" src="' + select("link[as=image]").getAttribute("href") + '">') +
        '<svg viewBox="0 0 300 300" aria-label="平均分成 ' +
        t +
        " 份的" +
        xe[e] +
        '">' +
        de(t, (d) => rt(d, t) + " " + n(d) + " />") +
        "</svg></div></div>"
      );
    let r = e === 2 ? t : t % 3 === 0 && t > 3 && t !== 12 ? t / 3 : t % 2 === 0 && t > 2 ? t / 2 : t;
    t === 12 && (r = 4);
    t === 6 && (r = 3);
    return (
      '<div class="tiles ' +
      (e === 2 ? "strip" : "squares") +
      '" style="--cols:' +
      r +
      ";--rows:" +
      t / r +
      '">' +
      de(t, (d) => "<div " + n(d) + "></div>") +
      "</div>"
    );
  }
  function Le(e, t, s = "", i = "") {
    return (
      '<div class="mark ' +
      s +
      '" aria-label="' +
      (i || e + "/" + t) +
      '" style="--d:' +
      t +
      '"><div class="ink" style="width:' +
      (100 * e) / t +
      '%"></div></div>'
    );
  }
  function I(e, t, s = "", i = "") {
    return '<div class="track ' + s + '">' + (i || b(e, t)) + Le(e, t, s) + "</div>";
  }
  function D() {
    x();
    Q = null;
    a = me[u];
    const e = select("#lab");
    if (((e.className = qe[u]), (select("#guide").hidden = u === 5), f("#task", ""), u === 5)) {
      We();
      return;
    }
    if (u === 0)
      e.innerHTML =
        N(Re("shape", xe, a.shape, at) + '<div class="show" id="model"></div><div id="prompt"></div>') +
        ne("认识分数", re + '<div class="controls">' + oe("n", "d", a.n, a.d, 12) + "</div>");
    else if (u === 1)
      e.innerHTML =
        N(
          '<div class="boardtitle">涂色一样多吗？</div><div id="preview"></div>' +
            ee("拖动倍数，看看每一份怎么变"),
        ) + ne("等值分数", re + oe("n", "d", a.n, a.d, 8) + S("k", "扩大倍数", 2, 6, a.k, "mint"));
    else if (u === 2 || u === 3) {
      const t = u === 3;
      e.innerHTML =
        N(
          (t ? Re("op", ["加法 ＋", "减法 −"], +a.sub) : '<div class="boardtitle">两个整体一样大</div>') +
            '<div id="preview"></div><div id="tell"></div>',
        ) +
        ne(
          t ? "分数加减" : "比大小",
          re +
            '<div class="duo"><div><h3>第一个分数</h3>' +
            oe("n", "d", a.n, a.d, t ? 8 : 12) +
            "</div><div><h3>第二个分数</h3>" +
            oe("m", "e", a.m, a.e, t ? 8 : 12) +
            "</div></div>",
        );
    } else
      e.innerHTML =
        N(
          '<div class="boardtitle">从 0 出发，沿数轴向右走</div><div class="numwrap"><div id="number" role="slider" aria-label="数轴上的点" tabindex="0" aria-valuemin="0"></div></div><div id="unit"></div>' +
            ee("按住圆点拖动，或直接点击数轴"),
        ) +
        ne("数轴探索", re + S("n", "走几格", 0, 2 * a.d, a.n) + S("d", "每单位格数", 1, 12, a.d, "orange"));
    _(true);
  }
  function _(e = false) {
    const { n: t, d: s, k: i, m: n, e: r, shape: d, mask: M } = a;
    if ((B("n", t, u === 4 ? 2 * s : s), B("d", s), u === 0))
      (e
        ? f("#model", je(d, s, M))
        : Me("#model [data-act=piece]").forEach((p, c) => p.setAttribute("aria-pressed", !!(M & (1 << c)))),
        f("#prompt", ee("点击" + xe[d] + "，选中或取消一份")),
        f(
          "#result",
          '<div class="diagram">' +
            b(t, s, "jumbo") +
            '<div class="callouts"><div><i></i><b>分子</b><span>取了 ' +
            t +
            " 份</span></div><div><i></i><b>分母</b><span>平均分成 " +
            s +
            " 份</span></div></div></div>" +
            pe(t + "-" + s, "<span>读作</span>" + K(t, s)),
        ),
        Y(
          t === 0
            ? "还没有选中任何一份，" + k(K(t, s)) + " 就等于 0。试着点亮一份吧！"
            : t === s
              ? "每一份都选中了，" + k(K(t, s)) + " 就是一个完整的整体，等于 1。"
              : nt(t, s, ["一张披萨", "一个圆", "一个长条", "一个长方形"][d]),
        ));
    else if (u === 1)
      (B("k", i),
        f(
          "#preview",
          I(t, s) +
            '<div class="times">' +
            v("arrow", 19) +
            " 每份再分成 " +
            i +
            " 小份</div>" +
            I(t * i, s * i, "teal") +
            '<p class="caption">涂色部分占整个长条的比例不变</p>',
        ),
        f(
          "#result",
          X(
            b(t, s, "violet") +
              '<span class="multiply"><i>× ' +
              i +
              "</i>＝<i>× " +
              i +
              "</i></span>" +
              b(t * i, s * i, "turquoise"),
          ),
        ),
        Y(
          "把分子和分母同时乘 " +
            k(i) +
            "，分数的大小不变。反过来，同时除以 " +
            k(i) +
            "，又回到了原来的分数。",
        ));
    else if (u === 2 || u === 3) {
      B("m", n, r);
      B("e", r);
      const p = Je(s, r),
        c = (t * p) / s,
        l = (n * p) / r,
        g = c === l ? "＝" : c > l ? "＞" : "＜",
        m = b(t, s, "violet"),
        q = b(n, r, "turquoise");
      u === 2
        ? (f(
            "#preview",
            I(t, s) +
              I(n, r, "teal") +
              (a.proof
                ? '<div class="proof">' +
                  X(b(c, p, "violet") + g + b(l, p, "turquoise")) +
                  "<p>分母都是 " +
                  p +
                  "，比较 " +
                  c +
                  " 和 " +
                  l +
                  " 即可</p></div>"
                : ""),
          ),
          f("#result", X(m + "<b>" + g + "</b>" + q)),
          f("#tell", h("proof", a.proof ? "收起比较过程" : s === r ? "看比较过程" : "看通分过程", "outline")),
          Y(
            s === r
              ? "分母相同，每份一样大。比较分子，" +
                  (t === n ? "分子相同，分数也相等。" : "分子越大，分数越大。")
              : c === l
                ? "两条涂色部分一样长，虽然分子和分母不同，但这两个分数相等。"
                : "先把两个分数的分母都变成 " + k(p) + "，再比分子。也可以直接看哪一条的涂色部分更长。",
          ))
        : ot(c, l, p, m, q);
    } else {
      const p = (100 * t) / (2 * s),
        c = select("#number");
      c.setAttribute("aria-valuemax", 2 * s);
      c.setAttribute("aria-valuenow", t);
      c.setAttribute("aria-valuetext", K(t, s));
      c.style.setProperty("--point", p + "%");
      c.innerHTML =
        '<div class="rail"></div>' +
        de(
          2 * s + 1,
          (g) =>
            '<span class="tick ' +
            (g % s ? "" : "big") +
            '" style="left:' +
            (100 * g) / (2 * s) +
            '%">' +
            (g % s ? "" : "<b>" + g / s + "</b>") +
            "</span>",
        ) +
        '<div class="pin">' +
        b(t, s) +
        "</div>";
      f(
        "#unit",
        '<div class="pair">' +
          Le(Math.min(t, s), s) +
          Le(Math.max(0, t - s), s) +
          "</div><p>每小格是 " +
          K(1, s) +
          "，走了 " +
          t +
          " 格</p>",
      );
      const l =
        t % s === 0
          ? "＝" + t / s
          : t > s
            ? '＝<span class="mixed">1' + we(t - s, s) + "</span>"
            : H(t, s) > 1
              ? "＝" + we(t, s)
              : "";
      f("#result", X(b(t, s, "violet") + l) + pe(t + "-" + s, "<span>读作</span>" + K(t, s)));
      Y(
        "0 到 1 之间有 " +
          k(s, "tangerine") +
          " 小格。" +
          (t === 0
            ? "现在在起点 0，向右拖动圆点试试。"
            : t === 2 * s
              ? "刚好走完两个单位，到达了 2。"
              : t > s
                ? "超过 1 以后又走了 " + k(t - s) + " 小格。"
                : t === s
                  ? "正好走完一个单位，来到了 1。"
                  : "再向右走 " + k(s - t) + " 小格，就到 1 了。"),
      );
    }
  }
  function ot(e, t, s, i, n) {
    const { n: r, d, m: M, e: p, sub: c, stage: l } = a,
      g = c ? "−" : "＋",
      m = c ? e - t : e + t,
      q = m < 0,
      L = Array.from(
        {
          length: m > s ? 2 : 1,
        },
        (J, T) => {
          let Z = ce((c ? m : e) - T * s, 0, s),
            W = ce((c ? e : m) - T * s, 0, s) - Z;
          return (
            '<div class="mark" style="--d:' +
            s +
            '"><div class="ink" style="width:' +
            (100 * Z) / s +
            '%"></div><div class="ink ' +
            (c ? "removed" : "second") +
            '" style="width:' +
            (100 * W) / s +
            '%"></div></div>'
          );
        },
      ).join("");
    let y = l === 0 || q ? I(r, d) + I(M, p, "teal") : I(e, s) + I(t, s, "teal");
    l >= 2 &&
      !q &&
      (y +=
        '<div class="answerbar"><div class="pair">' +
        L +
        "</div><p>" +
        (c ? "划掉 " + t + " 份，还剩 " + m + " 份" : "合起来有 " + m + " 份") +
        "，每个整体有 " +
        s +
        " 份</p></div>");
    const V =
      q || l === 0
        ? ""
        : l === 1
          ? "＝" + b(e, s, "violet") + g + b(t, s, "turquoise")
          : "＝" + b(m, s) + (l === 3 && (H(m, s) > 1 || s === 1) ? "＝" + we(m, s) : "");
    f("#result", X(i + g + n + V));
    f("#preview", y);
    f(
      "#tell",
      q
        ? h("swap", v("swap", 18) + "交换两个分数", "outline")
        : h(
            "demo",
            (l === 0
              ? d === p
                ? "第一步 · 看分母"
                : "第一步 · 通分"
              : l === 1
                ? "第二步 · " + (c ? "相减" : "相加")
                : l === 2
                  ? "第三步 · 化简"
                  : "再演示一次") + v(l === 3 ? "replay" : "arrow", 17),
            "outline",
          ),
    );
    Y(
      q
        ? "第一个分数比第二个小。我们先练习结果不小于 0 的减法，试着交换两个分数吧。"
        : [
            d === p
              ? "分母相同，每一份的大小相同。点下方按钮，分步看怎么算。"
              : "分母不同，每一份的大小也不同。先通分，把它们变成一样大小的小份。",
            d === p
              ? "两个分数的分母都是 " + k(s) + "，分母保持不变，只计算分子。"
              : "两个分母的最小公倍数是 " +
                k(s) +
                "。第一个分数的分子和分母同时乘 " +
                s / d +
                "，第二个同时乘 " +
                s / p +
                "。",
            "分母 " +
              k(s) +
              " 保持不变，分子相" +
              (c ? "减" : "加") +
              "，得到 " +
              k(e + " " + g + " " + t + " ＝ " + m) +
              "。",
            m % s === 0
              ? "分子除以分母，正好等于整数 " + k(m / s) + "。"
              : H(m, s) === 1
                ? "分子和分母只有公因数 1，已经是最简分数了。"
                : "分子和分母同时除以最大公因数 " + k(H(m, s)) + "，就得到了最简分数。",
          ][l],
    );
  }
  function fe(e, t) {
    if (!a) return;
    x();
    const s = select("#" + e),
      i = a[e];
    if (((a[e] = ce(t, +s.min, +s.max)), a[e] !== i)) {
      if (
        (e === "d" && (a.n = Math.min(a.n, a.d * (u === 4 ? 2 : 1))),
        e === "e" && (a.m = Math.min(a.m, a.e)),
        u === 0)
      )
        if (e === "d") a.mask = (1 << a.n) - 1;
        else {
          let n = a.n - i;
          for (let r = 0; r < a.d && n; r++)
            (n > 0 ? !(a.mask & (1 << r)) : a.mask & (1 << (a.d - 1 - r))) &&
              ((a.mask ^= 1 << (n > 0 ? r : a.d - 1 - r)), (n -= Math.sign(n)));
        }
      u === 3 && (a.stage = 0);
      _(e === "d");
      Te();
    }
  }
  const le = $e(5).map((e) => R.map((t, s) => (t.t === e ? s : -1)).filter((t) => t >= 0));
  function lt() {
    se(
      "我的星星",
      '<div class="starTotal">' +
        v("star", 32) +
        o.wins.length +
        " / " +
        R.length +
        '</div><p class="muted">每道题首次答对得一颗星，已完成 ' +
        o.sets +
        " 轮练习。</p>" +
        le
          .map((e, t) => {
            const s = e.filter((i) => o.wins.includes(i)).length;
            return (
              '<div class="progress">' +
              j[t] +
              '<div><i style="width:' +
              (s / e.length) * 100 +
              '%"></i></div><b>' +
              s +
              " / " +
              e.length +
              "</b></div>"
            );
          })
          .join(""),
      h("goto", "去练习" + v("arrow", 18), "primary", 5),
    );
  }
  function dt() {
    const e = o.errors,
      t = e.length
        ? '<p class="muted">重新答对就能从错题本中移除。</p>' +
          e
            .map(
              (s) =>
                '<div class="miss"><div><b>' +
                j[R[s].t] +
                "</b><p>" +
                ut(R[s]) +
                "</p></div>" +
                h("retry", "重练", "outline", s) +
                "</div>",
            )
            .join("")
        : '<div class="empty">' +
          v("book", 45) +
          "<h3>还没有错题</h3><p>做错的题会自动保存在这里。</p></div>";
    se(
      "错题本" + (e.length ? " · " + e.length + " 题" : ""),
      t,
      e.length ? h("focusQuiz", "全部重练", "primary", 6) : h("goto", "去练习", "primary", 5),
    );
  }
  const ct = (e) => (e.kind === "add" ? "＋" : "−");
  function ut(e) {
    const { n: t, d: s, m: i, e: n, kind: r } = e;
    return {
      paint: "动手涂出 " + t + "/" + s,
      look: "看图选分数",
      point: "读出数轴上的点",
      match: "找出和 " + t + "/" + s + " 相等的分数",
      cmp: "比较 " + t + "/" + s + " 和 " + i + "/" + n,
      add: t + "/" + s + " ＋ " + i + "/" + n,
      sub: t + "/" + s + " − " + i + "/" + n,
    }[r];
  }
  const Ze = (e) => (e === 5 ? "综合闯关" : e === 6 ? "错题重练" : j[e] + "专项");
  function Ve(e, t = null) {
    let s;
    const i = (n, r) =>
      O(n.filter((d) => !o.wins.includes(d)))
        .concat(O(n.filter((d) => o.wins.includes(d))))
        .slice(0, r);
    e === 6
      ? (s = t == null ? [...o.errors] : [t])
      : e === 5
        ? (s = O(le.flatMap((n) => i(n, 2))))
        : (s = i(le[e], 10));
    s.length || ((e = 5), (s = O(le.flatMap((n) => i(n, 2)))));
    o.round = {
      ids: s,
      t: e,
      i: 0,
      ok: 0,
      mask: 0,
      answer: null,
      order: O([0, 1, 2]),
      done: false,
    };
    te();
  }
  function ge(e, t = null, s = false) {
    const i = o.round;
    if (!s && i && !i.done && (i.i || i.answer !== null || i.mask)) {
      if (i.t === e && e !== 6) {
        Ie(5);
        return;
      }
      se(
        "开启新练习？",
        "<p>当前的“" + Ze(i.t) + "”还没有完成。换一组会结束本轮，已获得的星星和错题会保留。</p>",
        h("goto", "继续本轮", "outline", 5) + h("confirm", "开始新练习", "primary", e + "," + (t ?? "")),
      );
      return;
    }
    Ve(e, t);
    Ie(5);
  }
  function pt() {
    se(
      "选择练习",
      '<div class="list">' +
        [5, 0, 1, 2, 3, 4].map((e) => h("focusQuiz", v(qe[e]) + Ze(e) + v("arrow", 17), "", e)).join("") +
        "</div>",
    );
  }
  function We() {
    o.round || Ve(5);
    const e = o.round,
      { i: t, t: s, ids: i, done: n } = e,
      r = i[t],
      d = R[r],
      M = i.length;
    if (
      (f(
        "#task",
        '<div class="taskname">' +
          h("pick", v("quiz", 18) + Ze(s) + " ﹀", "switchQ") +
          "<b>" +
          (n ? "已完成" : "第 " + (t + 1) + " / " + M + " 题") +
          '</b></div><div class="meter"><div style="width:' +
          100 * (n ? 1 : (t + (e.answer !== null ? 1 : 0)) / M) +
          '%"></div></div>',
      ),
      n)
    ) {
      f(
        "#lab",
        '<div class="celebrate"><div class="prize">' +
          v("star", 48) +
          v("star", 72) +
          v("star", 48) +
          "</div><h2>" +
          (e.ok === M ? "全部答对啦！" : "这一轮完成了！") +
          "</h2><p>" +
          M +
          " 道题答对 " +
          k(e.ok) +
          " 道，已点亮 " +
          o.wins.length +
          ' 颗星星。</p><div class="actions">' +
          (o.errors.length ? h("errors", "回顾错题", "outline") : "") +
          h("focusQuiz", s === 6 ? "综合闯关" : "再来一轮" + v("replay", 18), "primary", s === 6 ? 5 : s) +
          "</div>" +
          h("pick", "换个主题", "reset") +
          "</div>",
      );
      return;
    }
    const { kind: p, n: c, d: l, m: g, e: m, shape: q } = d,
      L = p === "paint",
      y = e.answer !== null,
      V = y && e.correct;
    let J = "",
      T = "",
      Z = "",
      W = "";
    if (L || p === "look")
      ((T = L ? "动手涂出 " + b(c, l) : "选中的部分用哪个分数表示？"),
        (J =
          '<div class="show" id="model">' +
          je(q, l, L ? e.mask : (1 << c) - 1, L && !y ? "paint" : "") +
          "</div>"),
        (Z = L ? "已选 " + z(e.mask) + " 份，共 " + l + " 份" : "数一数，一共分成几份？"),
        (W =
          "一共平均分成 " +
          l +
          " 份，" +
          (L ? "应该选中" : "选中了") +
          c +
          " 份。" +
          (L && !V ? "你选了 " + z(e.mask) + " 份。" : "")));
    else if (p === "point")
      ((T = "数轴上的紫点表示哪个分数？"),
        (J =
          '<div class="numwrap"><div id="number" class="still" style="--point:' +
          (100 * c) / (2 * l) +
          '%"><div class="rail"></div>' +
          de(
            2 * l + 1,
            (A) =>
              '<span class="tick ' +
              (A % l ? "" : "big") +
              '" style="left:' +
              (100 * A) / (2 * l) +
              '%">' +
              (A % l ? "" : "<b>" + A / l + "</b>") +
              "</span>",
          ) +
          '<div class="pin"></div></div></div>'),
        (Z = "先看 0 到 1 之间有几小格"),
        (W = "一个单位平均分成 " + l + " 小格，紫点在 0 右边第 " + c + " 小格。"));
    else if (p === "match")
      ((T = "哪个分数和左边的分数相等？"),
        (J =
          X(b(c, l, "violet") + "＝" + (y ? b(c * g, l * g, "turquoise") : "？")) +
          I(c, l) +
          (y ? I(c * g, l * g, "teal") : "")),
        (Z = "保持涂色部分一样长"),
        (W = "分子和分母同时乘 " + g + "，分数的大小不变。"));
    else {
      const A = p === "cmp",
        C = Je(l, m),
        ie = (c * C) / l,
        ae = (g * C) / m,
        Fe = ct(d);
      T = A ? "选出正确的比较符号" : "算一算，结果是多少？";
      J =
        X(
          b(c, l, "violet") +
            (A ? (y ? d.correct : "？") : Fe) +
            b(g, m, "turquoise") +
            (A ? "" : "＝" + (y ? be(d.correct) : "？")),
        ) +
        I(c, l) +
        I(g, m, "teal");
      Z = A ? "比较两条涂色部分的长度" : "观察每一小份的大小";
      W =
        (m === l ? "分母相同" : "把两个分数通分到分母 " + C) +
        "，" +
        (A
          ? "比较分子，" + ie + " " + d.correct + " " + ae + "。"
          : "分母不变，分子相" +
            (p === "add" ? "加" : "减") +
            "，" +
            ie +
            " " +
            Fe +
            " " +
            ae +
            " ＝ " +
            (p === "add" ? ie + ae : ie - ae) +
            "。再检查是否需要约分。");
    }
    const Ye = p === "cmp" ? [0, 1, 2] : e.order,
      Ne = L
        ? y
          ? ""
          : h("submit", "提交答案" + v("tick", 18), "primary bigBtn")
        : '<div class="choices">' +
          Ye.map((A, C) =>
            h(
              "answer",
              be(d.options[A]),
              y ? (Be(d, A) ? "correct" : C === e.answer ? "incorrect" : "") : "",
              C,
              y ? "disabled" : "",
            ),
          ).join("") +
          "</div>",
      Se = y
        ? '<div role="status" class="feedback ' +
          (V ? "good" : "bad") +
          '"><h3>' +
          (V ? "答对啦！" : "再看一看") +
          (L ? "" : "<span>正确答案 " + be(d.correct) + "</span>") +
          "</h3><p>" +
          W +
          "</p></div>" +
          h("next", (t === M - 1 ? "查看成绩" : "下一题") + v("arrow", 18), "primary bigBtn")
        : '<p class="soft">' +
          (L ? "点击图中的每一份，可以选中或取消。" : "观察图形，点击你认为正确的答案。") +
          "</p>";
    f(
      "#lab",
      N(
        '<div class="boardtitle">' +
          j[d.t] +
          '</div><div class="qPic">' +
          J +
          '</div><div id="qTip">' +
          ee(Z) +
          "</div>",
      ) +
        '<div class="side qside"><h2>' +
        T +
        "</h2>" +
        Ne +
        Se +
        "</div>",
    );
  }
  function be(e) {
    return Array.isArray(e) ? (e[1] === 1 ? "<b>" + e[0] + "</b>" : b(...e)) : e;
  }
  function Be(e, t) {
    return JSON.stringify(e.options[t]) === JSON.stringify(e.correct);
  }
  function Ge(e) {
    const t = o.round;
    if (!t || t.done || t.answer !== null) return;
    const s = t.ids[t.i],
      i = R[s];
    t.answer = e;
    t.correct = i.kind === "paint" ? e === i.n : Be(i, i.kind === "cmp" ? e : t.order[e]);
    t.correct
      ? (t.ok++,
        (o.errors = o.errors.filter((r) => r !== s)),
        o.wins.includes(s) || o.wins.push(s),
        G("right"))
      : (o.errors.includes(s) || o.errors.push(s), G("again"));
    te();
    he();
    We();
    select("#lab [data-act=next]").focus({
      preventScroll: true,
    });
    const n = select("[data-act=next]");
    n.getBoundingClientRect().bottom > innerHeight &&
      n.scrollIntoView({
        block: "nearest",
      });
  }
  function ht() {
    const e = o.round;
    !e ||
      e.answer === null ||
      e.done ||
      (e.i + 1 === e.ids.length
        ? ((e.done = true), o.sets++, G("win"))
        : (e.i++, (e.answer = null), (e.order = O([0, 1, 2])), (e.mask = 0)),
      te(),
      We(),
      window.scrollTo(0, 0));
  }
  function Ie(e) {
    ve();
    u = e;
    he();
    D();
    Te();
    window.scrollTo(0, 0);
  }
  function Ee(e, t, s) {
    const i = +t,
      n = o.round;
    if (e === "read") {
      st(t);
      return;
    }
    switch ((x(), ["answer", "submit", "sound", "next"].includes(e) || G(), e)) {
      case "goto":
        Ie(i);
        return;
      case "errors":
        dt();
        return;
      case "stats":
        lt();
        return;
      case "help":
        it();
        return;
      case "close":
        ve();
        return;
      case "sound":
        o.sound = !o.sound;
        F.pause();
        G();
        he();
        te();
        Oe(o.sound ? "音效已开启" : "音效已关闭，仍可点读");
        return;
      case "minus":
      case "plus":
        fe(t, +select("#" + t).value + (e === "minus" ? -1 : 1));
        return;
      case "reset":
        me[u] = {
          ...Ue[u],
        };
        D();
        break;
      case "piece":
        a.mask ^= 1 << i;
        a.n = z(a.mask);
        _();
        break;
      case "shape":
        a.shape = i;
        D();
        break;
      case "op":
        a.sub = !!i;
        a.stage = 0;
        D();
        break;
      case "proof":
        a.proof = !a.proof;
        _();
        break;
      case "demo":
        a.stage = (a.stage + 1) % 4;
        _();
        break;
      case "swap":
        [a.n, a.d, a.m, a.e] = [a.m, a.e, a.n, a.d];
        a.stage = 0;
        D();
        break;
      case "focusQuiz":
        ge(i);
        return;
      case "retry":
        ge(6, i);
        return;
      case "pick":
        pt();
        return;
      case "confirm": {
        const [r, d] = t.split(",");
        ge(+r, d === "" ? null : +d, true);
        return;
      }
      case "paint":
        n.answer === null &&
          ((n.mask ^= 1 << i),
          s.setAttribute("aria-pressed", !!(n.mask & (1 << i))),
          f("#qTip", ee("已选 " + z(n.mask) + " 份，共 " + R[n.ids[n.i]].d + " 份")));
        break;
      case "answer":
        Ge(i);
        return;
      case "submit":
        Ge(z(n.mask));
        return;
      case "next":
        ht();
        return;
    }
    Te();
  }
  document.addEventListener("click", (e) => {
    if (e.target === P) {
      ve();
      return;
    }
    const t = e.target.closest("[data-act]");
    t && !t.disabled && Ee(t.dataset.act, t.dataset.v, t);
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    t.type === "range" && fe(t.id, +t.value);
  });
  document.addEventListener("change", (e) => {
    e.target.type === "range" && G();
  });
  document.addEventListener("keydown", (e) => {
    if (!P.hidden) {
      if ((e.key === "Escape" && ve(), e.key === "Tab")) {
        const t = Me("#dialog button:not(:disabled)"),
          s = t.indexOf(document.activeElement);
        ((e.shiftKey && s <= 0) || (!e.shiftKey && s === t.length - 1)) &&
          (e.preventDefault(), t[e.shiftKey ? t.length - 1 : 0].focus());
      }
      return;
    }
    if (
      (e.target.matches("[role=button][data-act]") &&
        ["Enter", " "].includes(e.key) &&
        (e.preventDefault(), Ee(e.target.dataset.act, e.target.dataset.v, e.target)),
      e.target.matches("[role=slider]"))
    ) {
      const t = {
        ArrowLeft: a.n - 1,
        ArrowDown: a.n - 1,
        ArrowRight: a.n + 1,
        ArrowUp: a.n + 1,
        Home: 0,
        End: 2 * a.d,
      }[e.key];
      t != null && (e.preventDefault(), fe("n", t));
    }
  });
  function Ke(e) {
    if (u !== 4 || Q !== e.pointerId) return;
    const t = select("#number").getBoundingClientRect();
    fe("n", Math.round(((e.clientX - t.x) * 2 * a.d) / t.width));
  }
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest("#number[role=slider]");
    !t || !e.isPrimary || e.button !== 0 || ((Q = e.pointerId), t.setPointerCapture(Q), Ke(e));
  });
  document.addEventListener("pointermove", Ke);
  document.addEventListener("pointerup", (e) => {
    Q === e.pointerId && (Ke(e), (Q = null), G());
  });
  document.addEventListener("pointercancel", () => {
    Q = null;
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x(), F.pause());
  });
  Array.isArray(o.part) &&
    o.part.length === 5 &&
    o.part.forEach((e, t) => {
      Object.assign(me[t], e);
    });
  u = Number.isInteger(o.tab) ? ce(o.tab, 0, 5) : 0;
  he();
  D();
})();
