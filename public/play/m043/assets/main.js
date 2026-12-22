(() => {
  const Ye = {
    play: "M7 4 20 12 7 20Z",
    pause: "M8 5v14m8-14v14",
    resume: "M8 6l10 6-10 6Z",
    right: "M9 5l7 7-7 7",
    back: "M15 5l-7 7 7 7",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
    history: "M3 4v6h6M3 10a9 9 0 1 1 2.5 8.2M12 7v5l3 2",
    sound: "M3 9h4l5-5v16l-5-5H3zM16 8q3.7 4 0 8M19 4.6q6 7.4 0 14.8",
    mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
    book: "M7 3h12q1 0 1 1v14H7a2 2 0 0 0 0 4h13M5 20V5a2 2 0 0 1 2-2M10 8h5m-5 4h3m5 6v4",
    settings:
      "M4 7h5m5 0h6M4 17h9m5 0h2M9 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M13 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",
    target: "M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 5-5m-1 1 1-4 4-2-1 3 2 1-4 2h-2",
    close: "M6 6l12 12M6 18 18 6",
    eraser: "M9 5H21V19H9l-7-7 7-7ZM12 9l6 6m0-6-6 6",
    reset: "M3 4v6h6M3 10a9 9 0 1 1 2.3 8",
    tick: "M5 12l5 5L20 7",
    check: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M7.8 12l3.1 3.1 5.7-6",
    bolt: "M14 2 4 14h7l-1 8 10-12h-7l1-8z",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    down: "M6 9l6 6 6-6",
    timer: "M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m6 2 2-2m-8 8 3-4",
    flag: "M5 21V4q4-2 8-1t7 0v11q-4 2-8 0t-7 1",
    again: "M4 5v6h6M4 11a8.5 8.5 0 1 1 1.9 7",
    plus: "M4 12h16M12 4v16",
    minus: "M4 12h16",
    times: "M6 6l12 12M6 18 18 6",
    div: "M4 12h16M12 5v.3M12 18.7v.3",
    pm: "M5 8.5h14M12 2v13M5 20h14",
    mix: "M2 6h8M6 2v8m8-4h8M3.3 15.3l5.4 5.4m0-5.4-5.4 5.4M14 18h8m-4-3.7v.1m0 7.2v.1",
  };
  function o(e, t = 20) {
    return e === "fire"
      ? `<svg aria-hidden="true" viewBox="0 0 24 24" width="${t}" height="${t}"><path d="M12 1c1.4 6.5-9 8.4-9 14a9 9 0 0 0 18 0q.1-5.1-4-8.3.2 3.2-2 4.5C16 7 15.4 3.5 12 1" fill="#ff742d"/><path d="M11 12c.5 3-3.8 4.7-3.1 7.5 1.2 5 8.4 3.5 8.4-1.1 0-2.4-3.1-5.4-5.3-6.4" fill="#ffdf55"/></svg>`
      : `<svg aria-hidden="true" class="i-${e}" width="${t}" height="${t}" viewBox="0 0 24 24" stroke="currentColor" fill="${["play", "bolt", "resume"].includes(e) ? "currentColor" : "none"}" stroke-width="${e === "pause" ? 4 : e === "mix" ? 2.4 : 2.15}" stroke-linejoin="round" stroke-linecap="round"><path d="${Ye[e]}"/></svg>`;
  }
  const l = (e) => document.querySelector(e),
    c = (e, t, n = "", r = "", i = "", d = "") =>
      `<button type="button" data-act="${e}" data-v="${r}" class="${n}" ${i ? 'aria-label="' + i + '" title="' + i + '"' : ""} ${d}>${t}</button>`,
    ie = (e) => "./" + e,
    w = [
      [3, 0, 5, "3fdc34028ebd"],
      [2, 0, 4, "15990efe4053"],
      [5, 0, 4, "cd8d0d0dfb0a"],
      [1, 0, 3, "c0513fd9e500"],
      [4, 0, 3, "14c1efebe616"],
      [3, 0, 2, "779cc524fbb7"],
      [2, 0, 7, "e565f819ca7a"],
      [4, 0, 4, "838c79e1e121"],
      [6, 0, 1, "7f06d5c3c79b"],
      [2, 0, 1, "a81f597530d6"],
      [5, 1, 2, "13e889b8f612"],
      [6, 1, 4, "3b39f3eaf20b"],
      [8, 1, 3, "e1db8d8b6ee6"],
      [7, 1, 6, "b4f112ff1546"],
      [9, 1, 2, "d6e83587e313"],
      [6, 1, 3, "c0dab41ca225"],
      [4, 1, 4, "aa33cd6ec1f8"],
      [8, 1, 2, "0319fec1e11c"],
      [9, 1, 4, "22f6ec1c22b2"],
      [10, 1, 3, "1b1365d7d26a"],
      [6, 0, 4, "13a122a45f54"],
      [5, 0, 5, "424475db128d"],
      [0, 0, 10, "6fc4eb8da033"],
      [8, 0, 2, "0d83e6039e5b"],
      [1, 0, 9, "802445e4917e"],
      [9, 0, 1, "f6d7529a62f9"],
      [4, 0, 6, "df7bd7449116"],
      [3, 0, 7, "46a17553d139"],
      [2, 0, 8, "ccae371a9986"],
      [7, 0, 3, "1f84767e4a7b"],
      [2, 0, 2, "190b5ebc22b1"],
      [2, 0, 3, "3c04c45b30b3"],
      [10, 1, 10, "cdd8cf583e5d"],
      [4, 0, 2, "446c8f2a33ce"],
      [8, 1, 6, "447f53e6cae4"],
      [2, 0, 5, "529245b2d331"],
      [6, 0, 3, "8a7dac365bfa"],
      [10, 1, 1, "d814c34af2ef"],
      [6, 1, 1, "677d92270413"],
      [7, 1, 7, "634cc79c30b7"],
      [12, 0, 4, "e31d3c0dc858"],
      [10, 0, 3, "6018e3340dc8"],
      [12, 0, 2, "70faefc3b1e5"],
      [17, 0, 2, "8013c87a8137"],
      [16, 0, 1, "d028d92b93ab"],
      [15, 0, 3, "37bb62fbc14b"],
      [17, 0, 1, "0e344fde4f1f"],
      [10, 0, 7, "308c7b5cb5e3"],
      [11, 0, 7, "a6ab340e02a2"],
      [16, 0, 3, "1600ee5d691f"],
      [16, 1, 1, "89e67ee36f1a"],
      [19, 1, 6, "7ce05cd59be4"],
      [15, 1, 3, "11b062cff07c"],
      [17, 1, 6, "697d1f30b7ed"],
      [17, 1, 4, "d3287cbac410"],
      [18, 1, 3, "7a6638e24a28"],
      [13, 1, 2, "25f58965c50f"],
      [13, 1, 1, "7993a787fb57"],
      [17, 1, 3, "f7b1c300b06e"],
      [19, 1, 8, "c3d8676d7dc0"],
      [9, 0, 7, "4f9eefa6a666"],
      [9, 0, 4, "e7baada80fb6"],
      [8, 0, 9, "6432caf251dd"],
      [8, 0, 5, "7cd4c2e0d875"],
      [8, 0, 7, "104086aff333"],
      [8, 0, 3, "2007900c3139"],
      [9, 0, 2, "39c2142b6f4d"],
      [9, 0, 6, "2d88ff168ad4"],
      [8, 0, 6, "cc236624dc6b"],
      [9, 0, 3, "618640904dc3"],
      [13, 1, 7, "ee851bbb46ae"],
      [17, 1, 8, "59714ca6092f"],
      [16, 1, 9, "dbbfcfa7bc9a"],
      [16, 1, 8, "bb692e0af574"],
      [13, 1, 8, "03304a0ef811"],
      [11, 1, 9, "9d01b6288de3"],
      [13, 1, 9, "af26f7d4a5ab"],
      [17, 1, 9, "239fdd2cab84"],
      [11, 1, 4, "2f131e2f94ae"],
      [12, 1, 5, "f494013811dd"],
      [4, 0, 9, "8c7ef3001de7"],
      [7, 0, 5, "e082bd8e11c0"],
      [5, 0, 9, "1ce55a4c1f72"],
      [6, 0, 6, "60e6aa51287b"],
      [4, 0, 8, "3cfe25403668"],
      [7, 0, 6, "8c007819d0af"],
      [3, 0, 8, "d992e47760c8"],
      [3, 0, 9, "e91d19e2e554"],
      [7, 0, 9, "104f88f421d9"],
      [4, 0, 7, "c4d5bf21e589"],
      [16, 1, 7, "f03a12a094d4"],
      [16, 0, 4, "7bc4032d1a07"],
      [7, 0, 4, "093db58416af"],
      [12, 1, 6, "edfe566448bd"],
      [14, 1, 6, "1621e4f98991"],
      [15, 1, 9, "8924a2ea7b77"],
      [14, 0, 6, "c29f6eab63cb"],
      [18, 1, 9, "510269c8582c"],
      [12, 0, 7, "42f232c9d069"],
      [9, 0, 5, "58693f6b7116"],
      [100, 1, 80, "bd21ab7330c0"],
      [20, 0, 40, "ab0ad42d5d75"],
      [20, 0, 70, "2c7827f908c3"],
      [50, 1, 20, "bcddf99f4985"],
      [10, 0, 60, "4f02ae61bffc"],
      [70, 1, 60, "5f37250c8344"],
      [100, 1, 60, "8e180c3f7f2c"],
      [30, 0, 30, "cfe04a743e8a"],
      [50, 0, 50, "8c9d656e70a4"],
      [80, 1, 60, "55f5cc0fd371"],
      [91, 0, 2, "1c0f6d02640c"],
      [45, 0, 1, "63224392ffed"],
      [52, 0, 6, "2ee67b1c90be"],
      [54, 0, 4, "669de30d080c"],
      [84, 0, 1, "cc7f7d2be974"],
      [23, 0, 4, "f32b91463d4a"],
      [51, 0, 5, "deab4413c231"],
      [21, 0, 6, "97427b25ff2b"],
      [52, 0, 1, "bc26ac194fbe"],
      [72, 0, 1, "e84b822b1aa6"],
      [44, 1, 1, "8e336d5fedde"],
      [79, 1, 3, "1bd11406d77c"],
      [26, 1, 5, "a00ad070bca4"],
      [49, 1, 7, "ca4b8bfcc42c"],
      [68, 1, 1, "1ff6617b0e66"],
      [97, 1, 1, "997900f032ee"],
      [76, 1, 5, "016b8db6d2b1"],
      [34, 1, 4, "3b07c26ecf85"],
      [38, 1, 4, "451b2e2fac05"],
      [98, 1, 4, "6b6b69063e91"],
      [55, 0, 6, "bf7dddd3154f"],
      [57, 0, 7, "80ca65a5f9b7"],
      [89, 0, 3, "4ed0f3dc40cc"],
      [79, 0, 4, "518b77863cd8"],
      [24, 0, 9, "0995a529cb3c"],
      [84, 0, 8, "032cd1b42202"],
      [87, 0, 5, "c96a0cd9ee33"],
      [43, 0, 7, "fc33663d2a94"],
      [36, 0, 6, "7a45c1d2e5ac"],
      [74, 0, 9, "1d2f479569af"],
      [80, 1, 7, "78ff0a880f65"],
      [21, 1, 2, "025648144e43"],
      [53, 1, 4, "decbfa4aea7f"],
      [70, 1, 6, "a2d05d916d3d"],
      [26, 1, 7, "32edc2983e46"],
      [70, 1, 7, "bb11fd4407d8"],
      [40, 1, 5, "3e0cf0fb11df"],
      [21, 1, 8, "4d65894f87c5"],
      [34, 1, 5, "04e2b3c034b8"],
      [81, 1, 8, "ed09027fceaf"],
      [33, 0, 40, "563daa5e6e17"],
      [11, 0, 10, "a7bac156f793"],
      [84, 0, 10, "11a6a53da007"],
      [27, 0, 50, "442596c728bd"],
      [13, 0, 50, "b166ea73db45"],
      [13, 0, 70, "b236ee7848da"],
      [53, 0, 10, "75ddb0f5deca"],
      [26, 0, 50, "cf816628df91"],
      [31, 0, 50, "da98fa115e4a"],
      [18, 0, 30, "a0409603fc84"],
      [54, 1, 30, "ae105118b344"],
      [34, 1, 10, "b938c612d381"],
      [81, 1, 30, "a1d537ff9c01"],
      [97, 1, 70, "544eeac4c120"],
      [36, 1, 20, "1476d0ace2a4"],
      [56, 1, 40, "aaf387894e5c"],
      [71, 1, 40, "7bf0d63372ad"],
      [91, 1, 30, "f2e920dba317"],
      [81, 1, 70, "c44562f7d4e0"],
      [89, 1, 60, "f332e002a2fb"],
      [46, 0, 24, "edd5ac2c2a0f"],
      [49, 0, 26, "950ad6fdad67"],
      [45, 0, 29, "02bbf25f6aba"],
      [37, 0, 16, "892a6e381e95"],
      [29, 0, 57, "87c69a07974f"],
      [29, 0, 49, "ee05ce8bbe5f"],
      [35, 0, 48, "5331a8500207"],
      [38, 0, 37, "48be10b00d25"],
      [15, 0, 17, "b5b22804f63f"],
      [34, 0, 57, "b452db83279e"],
      [46, 1, 18, "3957f93e3242"],
      [82, 1, 34, "8d70ef66c337"],
      [81, 1, 76, "c981dba1bd7a"],
      [60, 1, 41, "c6ed83534921"],
      [92, 1, 67, "035b0bf214b3"],
      [60, 1, 59, "cb5d8a638065"],
      [74, 1, 68, "22d396b9ce23"],
      [96, 1, 48, "027c56acff09"],
      [72, 1, 18, "7655c9973580"],
      [95, 1, 69, "ffa5d82c2e4b"],
      [90, 1, 88, "4d5afef95b27"],
      [18, 0, 13, "480f2d38a87d"],
      [84, 1, 20, "50289ed7d965"],
      [46, 0, 22, "355f3176f524"],
      [49, 1, 42, "5d7091af2a60"],
      [56, 1, 28, "d0e1219b7bb4"],
      [48, 0, 43, "daeeef37f353"],
      [42, 0, 25, "b50eb56aecfc"],
      [58, 1, 31, "520d01e9d499"],
      [35, 0, 15, "f0d777af6bf6"],
      [1, 2, 3, "65c5c32982b9"],
      [7, 2, 3, "eaf62555ffbc"],
      [7, 2, 2, "9488a93042b5"],
      [9, 2, 2, "3509dfa57623"],
      [2, 2, 2, "d0aeabae7dd2"],
      [2, 2, 3, "05a6b6aba10c"],
      [3, 2, 2, "d8dd282fe34a"],
      [4, 2, 3, "4e562fe4a3bc"],
      [1, 2, 2, "1189b352e176"],
      [5, 2, 3, "ca170c07edd4"],
      [2, 2, 4, "6c6065a0ef02"],
      [3, 2, 5, "500291646684"],
      [2, 2, 5, "66af582a4771"],
      [5, 2, 5, "2ad4959e88f1"],
      [7, 2, 4, "7cc8a2428551"],
      [9, 2, 4, "8782627c06c2"],
      [4, 2, 4, "bbfef6ab16ee"],
      [8, 2, 5, "80a588aa5859"],
      [8, 2, 4, "4c488cd7e90a"],
      [7, 2, 5, "0646ac0ad618"],
      [3, 2, 7, "57d3cfd15d40"],
      [6, 2, 7, "165cf4a67267"],
      [5, 2, 6, "62fc9fef2dc6"],
      [9, 2, 6, "d2f5a5af91a4"],
      [9, 2, 7, "1176988d08f6"],
      [6, 2, 6, "930af3a2ce90"],
      [5, 2, 7, "21c087b916cc"],
      [8, 2, 6, "0f890b0209fa"],
      [2, 2, 6, "be6fe3c982da"],
      [8, 2, 7, "2e57be4b0505"],
      [5, 2, 8, "f0dc6b623cdd"],
      [1, 2, 8, "cbd6714d6409"],
      [7, 2, 9, "614d5a2cb424"],
      [7, 2, 8, "975476b6954f"],
      [3, 2, 8, "50358906910e"],
      [5, 2, 9, "5117b2b30ed1"],
      [8, 2, 9, "1e9fd3a41c42"],
      [9, 2, 9, "4b9ca155b50d"],
      [8, 2, 8, "8d99f2509926"],
      [1, 2, 9, "e9ae06ace805"],
      [2, 2, 7, "af0b07e645b8"],
      [4, 2, 9, "ed8b4ef0d825"],
      [4, 2, 6, "f4e1ac780638"],
      [6, 2, 5, "ee3d907a73d3"],
      [5, 2, 4, "5c2b5d10f8f0"],
      [6, 2, 8, "37780edf3b2d"],
      [5, 2, 2, "5ca49cc3b6aa"],
      [8, 2, 3, "828ee50d6826"],
      [4, 2, 5, "c8b67826aae1"],
      [9, 2, 5, "cf661a619ff2"],
      [16, 3, 2, "a70795413cb5"],
      [18, 3, 3, "e38989b761fb"],
      [14, 3, 2, "4c24ea36bf86"],
      [2, 3, 2, "7629e2b2d4ad"],
      [10, 3, 2, "a3190992edfe"],
      [9, 3, 3, "933a1be259d5"],
      [21, 3, 3, "eba3c988e3dc"],
      [27, 3, 3, "1a4961259644"],
      [8, 3, 2, "4d92746c9533"],
      [3, 3, 3, "582cfd560402"],
      [10, 3, 5, "3777237d5898"],
      [35, 3, 5, "4de416690834"],
      [20, 3, 4, "1136847503b2"],
      [36, 3, 4, "7bce214612db"],
      [15, 3, 5, "e19a24470ac1"],
      [20, 3, 5, "c164cfea1f22"],
      [24, 3, 4, "3b2573522d61"],
      [28, 3, 4, "1cf6002ea411"],
      [30, 3, 5, "bc611faabc41"],
      [12, 3, 4, "c1d149d8682c"],
      [42, 3, 7, "8215cd96c467"],
      [28, 3, 7, "a4a54f81fa40"],
      [30, 3, 6, "2d75f28818dd"],
      [6, 3, 6, "f4312f515f82"],
      [18, 3, 6, "a504c80d099b"],
      [56, 3, 7, "fa279c81d1c0"],
      [14, 3, 7, "437013f497a6"],
      [24, 3, 6, "d30c4f18c682"],
      [42, 3, 6, "17518f3d5bca"],
      [35, 3, 7, "b938381fa9dd"],
      [81, 3, 9, "cd21250277c0"],
      [56, 3, 8, "907b71204eb3"],
      [64, 3, 8, "e1c3456fc67b"],
      [72, 3, 9, "1342eaa70245"],
      [16, 3, 8, "fbbe50d19e00"],
      [40, 3, 8, "4db52ffe724d"],
      [27, 3, 9, "90613b3d182d"],
      [36, 3, 9, "f89cde1e9e8c"],
      [54, 3, 9, "b1584dee9608"],
      [8, 3, 8, "af05919b417e"],
      [6, 2, 3, "8a00015d21d7"],
      [7, 2, 7, "389a802c9b18"],
      [12, 3, 6, "ff34f926a7bb"],
      [6, 2, 2, "2d4050fa7b8b"],
      [6, 3, 2, "a4f74fbc78ef"],
      [21, 3, 7, "c99f28d53c59"],
      [36, 3, 6, "14d2af366129"],
      [3, 2, 4, "3825bd80294c"],
      [45, 3, 5, "3d2433340331"],
      [6, 2, 4, "ec6baaf799fb"],
    ],
    ge = ["+", "−", "×", "÷"],
    me = ["加法", "减法", "加减", "乘法", "除法", "混合"],
    Je = ["plus", "minus", "pm", "times", "div", "mix"],
    be = [30, 60, 120],
    ye = [10, 20, 30],
    J = [10, 20, 100],
    ve = ["2～5", "6～9", "全部"],
    G = {
      mode: 1,
      type: 2,
      range: 1,
      table: 2,
      speed: 1,
      qty: 1,
    },
    we = "arithmetic.dash.v2",
    u = (e) => {
      const [t, n, r] = w[e];
      return [t + r, t - r, t * r, t / r][n];
    },
    ke = (e) => {
      const [t, n, r] = w[e];
      return t + " " + ge[n] + " " + r;
    };
  function Ie(e, t) {
    const [n, r, i] = e;
    return [[0], [1], [0, 1], [2], [3], [0, 1, 2, 3]][t.type].includes(r)
      ? r < 2
        ? (r ? n : n + i) <= J[t.range]
        : t.type === 5 || t.table === 2 || (t.table === 0 ? i <= 5 : i > 5)
      : false;
  }
  const Me = (e) => w.map((t, n) => (Ie(t, e) ? n : -1)).filter((t) => t >= 0);
  function oe(e, t = -1) {
    const n = e.slice();
    for (let r = n.length - 1; r > 0; r--) {
      const i = Math.floor(Math.random() * (r + 1));
      [n[r], n[i]] = [n[i], n[r]];
    }
    n.length > 1 && n[n.length - 1] === t && n.reverse();
    return n;
  }
  const j = (e) => e.type === 3 || e.type === 4,
    Fe = (e) =>
      j(e) ? (e.table === 2 ? "表内" : (e.type === 3 ? "乘数" : "除数") + ve[e.table]) : J[e.range] + "以内",
    Be = (e) => (e.type === 5 ? "四则混合（加减" + J[e.range] + "以内）" : Fe(e) + me[e.type]),
    I = (e) => (e.mode ? ye[e.qty] : be[e.speed]),
    T = (e) => [e.type, j(e) ? e.table : e.range, e.mode, I(e)].join("-"),
    N = (e) => Be(e) + " · " + I(e) + (e.mode ? " 题" : " 秒"),
    Q = w.findIndex((e) => e[0] === 8 && e[1] === 0 && e[2] === 7),
    Re = () => ({
      config: {
        ...G,
      },
      wrong: {},
      history: [],
      best: {},
      sound: true,
      session: null,
    });
  let a = Re(),
    le = true;
  try {
    const e = JSON.parse(localStorage.getItem(we));
    e && e.config && e.history && e.wrong && e.best && ((a = e), (a.config.mode = 1));
  } catch {
    le = false;
  }
  let s = a.session,
    b = false,
    _ = 0,
    z = -1,
    ee = 0,
    h = "",
    f,
    ce,
    P,
    v,
    L,
    pe;
  let D = 0;
  const g = () => s.started && !s.done,
    y = () => !!s.review,
    C = () => !y() && !a.config.mode,
    q = () => (y() ? s.review.length : I(a.config));
  function m() {
    a.session = s;
    try {
      localStorage.setItem(we, JSON.stringify(a));
    } catch {
      le = false;
    }
  }
  function xe(e = null, t = false) {
    const n = s == null ? undefined : s.id,
      r = oe(e || Me(a.config), n);
    t && T(a.config) === T(G) && r.includes(Q) && (r.splice(r.indexOf(Q), 1), r.push(Q));
    s = {
      review: e,
      pile: r,
      id: r.pop(),
      typed: "",
      answers: [],
      hit: 0,
      combo: 0,
      streak: 0,
      elapsed: 0,
      started: false,
      done: false,
      wrong: false,
    };
    b = false;
    z = -1;
    ee = 0;
  }
  (!s || s.done || !w[s.id]) && xe(null, !a.history.length);
  function A(e) {
    clearTimeout(pe);
    l("#notice").textContent = e;
    l("#notice").hidden = false;
    pe = setTimeout(() => (l("#notice").hidden = true), 1800);
  }
  function S(e) {
    if (a.sound)
      try {
        v == null || v.pause();
        v = new Audio(ie("audio/" + e + ".mp3"));
        v.volume = 0.5;
        v.play().catch(() => {});
      } catch {}
  }
  function p() {
    D++;
    L && (L.pause(), (L = null));
    document.querySelectorAll(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  function He(e, t) {
    const n = t.classList.contains("speaking");
    if ((p(), n)) return;
    const r = D;
    t.classList.add("speaking");
    L = new Audio(ie("audio/" + w[e][3] + ".mp3"));
    L.onended = () => {
      r === D && p();
    };
    L.play().catch(() => {
      r === D && (p(), A("语音加载失败，请再点一次"));
    });
  }
  function F(e, t) {
    const n = Math.max(0, t ? Math.ceil(e / 1e3) : Math.floor(e / 1e3));
    return String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
  }
  function Se() {
    l(".progress i").style.transform = "scaleX(" + s.answers.length / q() + ")";
  }
  function B() {
    if (!b) return false;
    const e = performance.now();
    s.elapsed += Math.max(0, e - _);
    _ = e;
    return C() && s.elapsed >= q() * 1e3
      ? ((s.elapsed = q() * 1e3), de(true), false)
      : (Se(), s.elapsed - ee >= 1e3 && (m(), (ee = s.elapsed)), true);
  }
  function U() {
    return b ? (B() ? ((b = false), p(), m(), true) : false) : true;
  }
  function Ee() {
    !g() || b || ((_ = performance.now()), (b = true), m());
  }
  function R() {
    s.started = true;
    Ee();
    O();
    ue();
    Y();
    S("go");
  }
  function W() {
    !g() || !U() || fe();
  }
  function te() {
    s.pile.length || (s.pile = oe(Me(a.config), s.id));
    s.id = s.pile.pop();
    s.typed = "";
    s.wrong = false;
  }
  function Le(e) {
    if (!(h || s.done || s.wrong)) {
      if (!s.started) {
        if (!/^\d$/.test(e)) return;
        R();
      }
      if (B()) {
        if (e === "del") s.typed = s.typed.slice(0, -1);
        else if (e === "clear") s.typed = "";
        else if (/^\d$/.test(e)) {
          if (s.typed.length >= 3) return;
          s.typed = s.typed === "0" ? e : s.typed + e;
        } else return;
        Pe();
        m();
      }
    }
  }
  function se() {
    var r;
    if (h || s.done) return;
    if (!s.started) {
      R();
      return;
    }
    if (!B()) return;
    if (s.wrong) {
      te();
      V();
      Y();
      m();
      return;
    }
    if (!s.typed) {
      A("请先输入答案");
      return;
    }
    p();
    const e = s.id,
      t = Number(s.typed),
      n = t === u(e);
    if (
      (s.answers.push([e, t]),
      n
        ? (s.hit++, s.combo++, (s.streak = Math.max(s.streak, s.combo)), y() && delete a.wrong[e])
        : ((s.wrong = true),
          (s.combo = 0),
          (a.wrong[e] = {
            value: t,
            count: 1 + (((r = a.wrong[e]) == null ? undefined : r.count) || 0),
            time: Date.now(),
          })),
      !C() && s.answers.length === q())
    ) {
      de(true);
      return;
    }
    n ? (S(s.combo % 5 === 0 ? "combo" : "right"), te()) : S("again");
    V();
    O();
    H();
    Y();
    m();
    n && Xe();
  }
  function de(e) {
    p();
    b = false;
    s.done = true;
    const t = {
        at: Date.now(),
        review: y(),
        cfg: {
          ...a.config,
        },
        hit: s.hit,
        answers: s.answers.slice(),
        elapsed: Math.round(s.elapsed),
        streak: s.streak,
        complete: e,
      },
      n = T(a.config),
      r = a.best[n],
      i = !t.review && e && t.hit > 0 && (!r || t.hit > r.hit);
    i &&
      (a.best[n] = {
        hit: t.hit,
        elapsed: t.elapsed,
      });
    (t.answers.length || e) && (a.history.unshift(t), (a.history = a.history.slice(0, 30)));
    m();
    O();
    H();
    ue();
    S("finish");
    De(t, i);
  }
  function M(e = null) {
    p();
    Ne();
    xe(e);
    m();
    Ue();
    window.scrollTo(0, 0);
  }
  function Oe(e, t) {
    const n = h === "prefs" ? f : a.config;
    if (n[e] !== t) {
      if ((S("pop"), h === "prefs")) {
        f = {
          ...n,
          [e]: t,
        };
        l("#options").innerHTML = X(f);
        return;
      }
      if (g() || y()) {
        ne({
          ...n,
          [e]: t,
        });
        return;
      }
      a.config = {
        ...n,
        [e]: t,
      };
      M();
    }
  }
  function ne(e) {
    if (((f = e), T(e) === T(a.config) && !y())) {
      Ce();
      return;
    }
    if (g()) {
      if (!U()) return;
      Ze();
    } else Te();
  }
  function Te() {
    g() && s.answers.length && qe();
    a.config = {
      ...f,
    };
    M();
  }
  function qe() {
    a.history.unshift({
      at: Date.now(),
      review: y(),
      cfg: {
        ...a.config,
      },
      hit: s.hit,
      answers: s.answers.slice(),
      elapsed: Math.round(s.elapsed),
      streak: s.streak,
      complete: false,
    });
    a.history = a.history.slice(0, 30);
  }
  function H() {
    const e = Object.keys(a.wrong).length;
    l("#nav").innerHTML =
      c("book", o("book", 20) + "错题本" + (e ? "<small>" + e + "</small>" : ""), "tool") +
      c("history", o("history", 20) + "挑战记录", "tool") +
      c(
        "sound",
        o(a.sound ? "sound" : "mute", 21),
        "circle",
        "",
        a.sound ? "关闭音效" : "开启音效",
        'aria-pressed="' + a.sound + '"',
      );
  }
  const Ke = (e, t = "") => c("listen", o("sound", 17) + "听题", "listen " + t, e, "听题");
  function V() {
    const e = s.answers.length + (s.wrong ? 0 : 1);
    l("#chips").innerHTML =
      `<span class="turn">${o("flag", 17)}第 ${e}${C() ? "" : " / " + q()} 题</span>` + Ke(s.id);
    const [t, n, r] = w[s.id],
      i = String(t).length + String(r).length;
    l("#math").className = "math" + (i >= 5 ? " longest" : i >= 4 ? " long" : "") + (s.wrong ? " bad" : "");
    l("#math").innerHTML =
      `<span>${t}</span><i>${ge[n]}</i><span>${r}</span><i>=</i><strong id="answer"></strong>`;
    Pe();
    l("#pad").classList.toggle("blocked", s.wrong);
    l("#pad")
      .querySelectorAll("button")
      .forEach((d) => (d.disabled = s.wrong));
  }
  function Pe() {
    const e = s.wrong ? String(u(s.id)) : s.typed;
    l("#answer").textContent = e || "?";
    l("#answer").className = e.length === 3 ? "three" : e ? "filled" : "";
  }
  function Xe() {
    const e = l(".good");
    e.animate &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      e.animate(
        [
          {
            transform: "scale(1)",
          },
          {
            transform: "scale(1.18)",
            backgroundColor: "#d7f8ee",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 310,
        },
      );
  }
  function O() {
    const e = C() ? "剩余时间" : "已用时间";
    l("#stats").innerHTML = `<div class="stat good">${o("check", 22)}<span>答对</span><b>${s.hit}</b></div>
 <div class="stat chain">${o("fire", 24)}<span>连对</span><b>${s.combo}</b></div>
 ${g() ? c("pause", o("pause", 19), "circle", "", "暂停挑战") : c("swap", o("again", 19), "circle", "", "换一道题")}`;
    z = -1;
    Se();
  }
  function Y() {
    const e = `<span class="errMsg">你答了 ${s.typed}，正确答案是 ${u(s.id)}</span><span>下一题 ${o("arrow")}</span>`;
    l("#command").innerHTML = c(
      "enter",
      s.wrong ? e : s.started ? o("check", 23) + "确认答案" : o("play", 22) + (y() ? "开始重练" : "开始挑战"),
      "primary enter" + (s.wrong ? " correction" : ""),
    );
  }
  function E(e, t, n, r = "") {
    return `<div class="pick ${r}">${n.map((i, d) => c("setting", i, e[t] === d ? "selected" : "", t + d, "", 'aria-pressed="' + (e[t] === d) + '"')).join("")}</div>`;
  }
  function X(e) {
    return (
      `<div class="opt"><h3>运算类型</h3>${E(
        e,
        "type",
        me.map((t, n) => o(Je[n], 19) + t),
        "types",
      )}</div>
 <div class="opt"><h3>${j(e) ? (e.type === 3 ? "第二个乘数" : "除数范围") : e.type === 5 ? "加减范围<small>乘除用口诀</small>" : "数字范围"}</h3>
 ${
   j(e)
     ? E(e, "table", ve)
     : E(
         e,
         "range",
         J.map((t) => t + "以内"),
       )
 }</div>
 <div class="opt"><h3>${e.mode ? "练习题数" : "挑战时长"}</h3>${
   e.mode
     ? E(
         e,
         "qty",
         ye.map((t) => t + " 题"),
       )
     : E(
         e,
         "speed",
         be.map((t) => t + " 秒"),
       )
 }</div>`
    );
  }
  function ue() {
    const e = a.config,
      t = a.best[T(e)];
    l("#side").innerHTML =
      `<h2>${o("settings", 24)}挑战设置${c("reset", o("reset", 15) + "默认", "link")}</h2>` + X(e);
    l("#compact").innerHTML =
      `<span>${o(y() ? "book" : e.mode ? "target" : "timer", 18)}${y() ? "错题重练 · " + s.review.length + " 题" : N(e)}</span>` +
      c("prefs", o("settings", 17) + "设置", "quick");
    l("#best").innerHTML =
      `<h3>个人最佳</h3><div class="number">${t ? t.hit : 0} <small>题</small></div><p>${t ? (t.hit >= I(e) ? "全部答对，真棒！" : "一组 " + I(e) + " 题，争取全对！") : "完成挑战，刷新纪录！"}</p>`;
  }
  function Ue() {
    H();
    ue();
    V();
    O();
    Y();
  }
  const x = l("#layer");
  function k(e, t, n, r = "close") {
    h || (P = document.activeElement);
    p();
    h = e;
    ce = r;
    x.hidden = false;
    document.body.classList.add("locked");
    l("main").inert = true;
    l("header").inert = true;
    x.innerHTML = `<section class="popup ${e}" role="dialog" aria-modal="true" aria-labelledby="title">
 <div class="top"><h2 id="title">${t}</h2>${c(r, o("close", 20), "circle", "", r === "resume" ? "继续挑战" : "关闭")}</div>
 <div class="scroll">${n}</div></section>`;
    x.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function Ne() {
    p();
    h = "";
    x.hidden = true;
    x.innerHTML = "";
    l("main").inert = false;
    l("header").inert = false;
    document.body.classList.remove("locked");
    P != null &&
      P.isConnected &&
      P.focus({
        preventScroll: true,
      });
  }
  function Ce() {
    if (s.done) {
      M();
      return;
    }
    Ne();
    g() && (document.hidden ? fe() : Ee());
  }
  function fe() {
    k(
      "pause",
      "挑战暂停",
      `<div class="summary"><span class="pauseMark">${o("pause", 32)}</span><h3>休息一下吧！</h3>
 <p>已答对 ${s.hit} 题，最高连对 ${s.streak} 题。</p></div>
 ${c("resume", o("play", 19) + "继续挑战", "primary") + c("finish", "结束本轮", "secondary")}`,
      "resume",
    );
  }
  function Ze() {
    k(
      "ask",
      "切换挑战设置？",
      "<p>本轮会提前结束，已答的题目会保留在记录里。新设置为" +
        N(f) +
        "。</p>" +
        c("apply", "切换设置", "primary") +
        c("close", "继续本轮", "secondary"),
    );
  }
  function Qe() {
    U() &&
      ((f = {
        ...a.config,
      }),
      k(
        "prefs",
        "挑战设置",
        '<div id="options">' +
          X(f) +
          "</div>" +
          c("saveOpts", "完成", "primary") +
          c("defaultPrefs", "恢复默认", "secondary"),
      ));
  }
  function De(e, t = false) {
    const n = e.answers.length,
      r = e.hit,
      i = n ? Math.round((r / n) * 100) : 0,
      d = e.review ? "重练完成" : e.complete ? (e.cfg.mode ? "练习完成" : "时间到！") : "本轮已结束",
      K = e.answers.filter(([We, Ve]) => u(We) !== Ve),
      Z = K[K.length - 1],
      ze = t ? "刷新个人最佳！" : r && n === r ? "全答对了，真棒！" : r ? "继续加油！" : "再试一次吧！",
      Ae = Z ? `<div class="last">错题订正 <b>${ke(Z[0])} = ${u(Z[0])}</b></div>` : "";
    k(
      "result",
      d,
      `<div class="summary"><img src="${ie("assets/cup.webp")}" alt="" width="112" height="112">
 <h3>答对 ${r} 题，${ze}</h3><p>${e.review ? "错题重练" : N(e.cfg)}</p></div>
 <div class="metrics"><div>已答<b>${n} 题</b></div><div>正确率<b>${i}%</b></div><div>最高连对<b>${e.streak} 题</b></div></div>
 ${Ae}
 ${n ? c("report", "逐题回顾" + o("right", 16), "reportLink") : ""}
 ${e.review ? (K.length ? c("repeatWrong", "重练本轮错题", "primary") : "") + c("home", "返回口算挑战", K.length ? "secondary" : "primary") : c("again", o("again") + "再来一轮", "primary") + (K.length ? c("repeatWrong", "重练本轮错题", "secondary") : c("home", "返回首页", "secondary"))}`,
      "home",
    );
  }
  function $e(e) {
    const [t, n, r] = w[e],
      i = u(e);
    if (n === 2) return "想乘法口诀，也可以把 " + r + " 个 " + t + " 加起来。";
    if (n === 3)
      return (
        "想一想，" + r + " × 几 = " + t + "？因为 " + r + " × " + i + " = " + t + "，所以商是 " + i + "。"
      );
    if (n === 0) {
      const d = 10 - (t % 10);
      return d < 10 && r > d
        ? "先凑整十。把 " +
            r +
            " 拆成 " +
            d +
            " 和 " +
            (r - d) +
            "，先算 " +
            t +
            " + " +
            d +
            " = " +
            (t + d) +
            "，再加 " +
            (r - d) +
            " 得 " +
            i +
            "。"
        : r > 10 && r % 10
          ? "先加整十数。" +
            t +
            " + " +
            (r - (r % 10)) +
            " = " +
            (i - (r % 10)) +
            "，再加 " +
            (r % 10) +
            " 得 " +
            i +
            "。"
          : "可以用减法验算。" + i + " − " + r + " = " + t + "。";
    }
    return t % 10 && t % 10 < r
      ? "先减到整十。" +
          t +
          " − " +
          (t % 10) +
          " = " +
          (t - (t % 10)) +
          "，再减 " +
          (r - (t % 10)) +
          " 得 " +
          i +
          "。"
      : "想加法算减法。因为 " + r + " + " + i + " = " + t + "，所以差是 " + i + "。";
  }
  const Ge = ([e, t], n = false) =>
      `<article class="solution ${u(e) === t ? "ok" : ""}"><div><b>${ke(e)} = ${u(e)}</b>${Ke(e)}<small>${u(e) === t ? "答对" : "你答了 " + t}</small></div>${n || u(e) !== t ? "<p>" + $e(e) + "</p>" : ""}</article>`,
    re = () =>
      Object.keys(a.wrong)
        .map(Number)
        .sort((e, t) => a.wrong[t].time - a.wrong[e].time);
  function _e() {
    const e = re();
    k(
      "book",
      "错题本",
      e.length
        ? `<p>共 ${e.length} 道错题，重练答对后自动移出。</p>${c("review", o("play", 18) + "重练全部错题", "primary")}
 ${e.map((t) => Ge([t, a.wrong[t].value], true)).join("")}`
        : `<div class="empty">${o("book", 49)}<h3>还没有错题</h3><p>答错的算式和解题方法会自动收在这里。</p></div>`,
    );
  }
  function et() {
    k(
      "history",
      "挑战记录",
      `<p>${le ? "此浏览器保留最近 30 轮记录。" : "当前浏览器限制了存储，新记录可能无法保留。"}</p>` +
        (a.history.length
          ? a.history
              .map((e, t) => {
                const n = new Date(e.at),
                  r =
                    n.getMonth() +
                    1 +
                    "月" +
                    n.getDate() +
                    "日 " +
                    [n.getHours(), n.getMinutes()].map((i) => String(i).padStart(2, "0")).join(":");
                return c(
                  "sheet",
                  `<span><b>${e.review ? "错题重练" : N(e.cfg)}</b><small>${r}${e.complete ? "" : " · 提前结束"}</small></span><em>${e.hit}/${e.answers.length} 题</em>${o("right", 17)}`,
                  "log",
                  t,
                );
              })
              .join("")
          : `<div class="empty">${o("history", 48)}<h3>还没有挑战记录</h3><p>完成一轮就能查看成绩和答题详情。</p></div>`),
    );
  }
  function he(e, t = false) {
    const n = a.history[e];
    k(
      "sheet",
      "逐题回顾",
      `<p>${n.review ? "错题重练" : N(n.cfg)}，答对 ${n.hit} / ${n.answers.length} 题。</p>
 ${n.answers.map((r) => Ge(r)).join("")}${c(t ? "result" : "history", t ? "返回成绩" : "返回记录", "secondary")}`,
      t ? "result" : "history",
    );
  }
  function $(e) {
    e.length && (g() && s.answers.length && qe(), M(oe(e)), R());
  }
  function ae(e, t, n) {
    l("#notice").hidden = true;
    const r = Number(t);
    switch (e) {
      case "sound":
        a.sound = !a.sound;
        a.sound ? S("pop") : v == null || v.pause();
        m();
        H();
        A(a.sound ? "音效已开启" : "已关闭音效，仍可点听题");
        break;
      case "listen":
        He(r, n);
        break;
      case "key":
        Le(t);
        break;
      case "enter":
        se();
        break;
      case "swap":
        if (!g() && !s.done) {
          if (s.review && s.review.length < 2) {
            A("本轮仅有一道错题");
            break;
          }
          te();
          p();
          V();
          S("pop");
          m();
        }
        break;
      case "pause":
        W();
        break;
      case "resume":
      case "close":
        Ce();
        break;
      case "finish":
        s.answers.length ? de(false) : M();
        break;
      case "reset":
        ne({
          ...G,
        });
        break;
      case "setting":
        Oe(t.slice(0, -1), Number(t.slice(-1)));
        break;
      case "prefs":
        Qe();
        break;
      case "defaultPrefs":
        f = {
          ...G,
        };
        l("#options").innerHTML = X(f);
        break;
      case "saveOpts":
        ne(f);
        break;
      case "apply":
        Te();
        break;
      case "again":
        M();
        R();
        break;
      case "home":
        M();
        break;
      case "book":
        U() && _e();
        break;
      case "history":
        U() && et();
        break;
      case "sheet":
        he(r);
        break;
      case "report":
        he(0, true);
        break;
      case "result":
        De(a.history[0]);
        break;
      case "review":
        g()
          ? k(
              "review",
              "切换到错题重练？",
              "<p>本轮会提前结束，已答的题目保留在记录里。</p>" +
                c("reviewNow", "开始重练", "primary") +
                c("close", "继续本轮", "secondary"),
            )
          : $(re());
        break;
      case "reviewNow":
        $(re());
        break;
      case "repeatWrong":
        $([...new Set(s.answers.filter(([i, d]) => d !== u(i)).map(([i]) => i))]);
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === x) {
      ae(ce);
      return;
    }
    const t = e.target.closest("button");
    if (!t || t.disabled || (h && !x.contains(t))) return;
    const { act: n, v: r } = t.dataset;
    if ((ae(n, r, t), !e.detail && !t.isConnected && !h)) {
      const i = l(`[data-act="${n}"][data-v="${r}"]`);
      i &&
        i.focus({
          preventScroll: true,
        });
    }
  });
  document.addEventListener("keydown", (e) => {
    var n, r;
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const t = e.key;
    if (t === "Escape") {
      h ? ae(ce) : b && W();
      return;
    }
    h ||
      (/^\d$/.test(t) || t === "Backspace" || t === "Delete"
        ? (e.preventDefault(),
          (!e.repeat || t === "Backspace") && Le(t === "Backspace" ? "del" : t === "Delete" ? "clear" : t),
          ((n = document.activeElement) == null ? undefined : n.tagName) === "BUTTON" &&
            document.activeElement.blur())
        : t === "Enter" &&
            (e.target === document.body ||
              ["key", "enter"].includes((r = e.target.dataset) == null ? undefined : r.act))
          ? (e.preventDefault(), e.repeat || se())
          : t === " " && e.target === document.body && (e.preventDefault(), e.repeat || (b ? W() : se())));
  });
  function je() {
    p();
    b && W();
    m();
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && je();
  });
  window.addEventListener("pagehide", je);
  l("#pad").innerHTML = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "del"]
    .map((e) =>
      c(
        "key",
        e === "clear" ? "清空" : e === "del" ? o("eraser", 27) : e,
        e === "clear" || e === "del" ? e : "",
        e,
        e === "del" ? "退格" : "",
      ),
    )
    .join("");
  Ue();
  g() && fe();
  setInterval(B, 80);
})();
