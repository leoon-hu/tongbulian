(() => {
  const Q = [
      [
        "10 以内加法",
        [
          [3, "+", 5, "3fdc34028ebd"],
          [2, "+", 4, "15990efe4053"],
          [5, "+", 4, "cd8d0d0dfb0a"],
          [1, "+", 3, "c0513fd9e500"],
          [4, "+", 3, "14c1efebe616"],
          [3, "+", 2, "779cc524fbb7"],
          [2, "+", 7, "e565f819ca7a"],
          [4, "+", 4, "838c79e1e121"],
          [6, "+", 1, "7f06d5c3c79b"],
          [2, "+", 1, "a81f597530d6"],
        ],
      ],
      [
        "10 以内减法",
        [
          [5, "−", 2, "13e889b8f612"],
          [6, "−", 4, "3b39f3eaf20b"],
          [8, "−", 3, "e1db8d8b6ee6"],
          [7, "−", 6, "b4f112ff1546"],
          [9, "−", 2, "d6e83587e313"],
          [6, "−", 3, "c0dab41ca225"],
          [4, "−", 4, "aa33cd6ec1f8"],
          [8, "−", 2, "0319fec1e11c"],
          [9, "−", 4, "22f6ec1c22b2"],
          [10, "−", 3, "1b1365d7d26a"],
        ],
      ],
      [
        "凑成十",
        [
          [6, "+", 4, "13a122a45f54"],
          [5, "+", 5, "424475db128d"],
          [0, "+", 10, "6fc4eb8da033"],
          [8, "+", 2, "0d83e6039e5b"],
          [1, "+", 9, "802445e4917e"],
          [9, "+", 1, "f6d7529a62f9"],
          [4, "+", 6, "df7bd7449116"],
          [3, "+", 7, "46a17553d139"],
          [2, "+", 8, "ccae371a9986"],
          [7, "+", 3, "1f84767e4a7b"],
        ],
      ],
      [
        "10 以内加减",
        [
          [2, "+", 2, "190b5ebc22b1"],
          [2, "+", 3, "3c04c45b30b3"],
          [10, "−", 10, "cdd8cf583e5d"],
          [4, "+", 2, "446c8f2a33ce"],
          [8, "−", 6, "447f53e6cae4"],
          [2, "+", 5, "529245b2d331"],
          [6, "+", 3, "8a7dac365bfa"],
          [10, "−", 1, "d814c34af2ef"],
          [6, "−", 1, "677d92270413"],
          [7, "−", 7, "634cc79c30b7"],
        ],
      ],
      [
        "20 以内不进位加法",
        [
          [12, "+", 4, "e31d3c0dc858"],
          [10, "+", 3, "6018e3340dc8"],
          [12, "+", 2, "70faefc3b1e5"],
          [17, "+", 2, "8013c87a8137"],
          [16, "+", 1, "d028d92b93ab"],
          [15, "+", 3, "37bb62fbc14b"],
          [17, "+", 1, "0e344fde4f1f"],
          [10, "+", 7, "308c7b5cb5e3"],
          [11, "+", 7, "a6ab340e02a2"],
          [16, "+", 3, "1600ee5d691f"],
        ],
      ],
      [
        "20 以内不退位减法",
        [
          [16, "−", 1, "89e67ee36f1a"],
          [19, "−", 6, "7ce05cd59be4"],
          [15, "−", 3, "11b062cff07c"],
          [17, "−", 6, "697d1f30b7ed"],
          [17, "−", 4, "d3287cbac410"],
          [18, "−", 3, "7a6638e24a28"],
          [13, "−", 2, "25f58965c50f"],
          [13, "−", 1, "7993a787fb57"],
          [17, "−", 3, "f7b1c300b06e"],
          [19, "−", 8, "c3d8676d7dc0"],
        ],
      ],
      [
        "9 和 8 的进位加法",
        [
          [9, "+", 7, "4f9eefa6a666"],
          [9, "+", 4, "e7baada80fb6"],
          [8, "+", 9, "6432caf251dd"],
          [8, "+", 5, "7cd4c2e0d875"],
          [8, "+", 7, "104086aff333"],
          [8, "+", 3, "2007900c3139"],
          [9, "+", 2, "39c2142b6f4d"],
          [9, "+", 6, "2d88ff168ad4"],
          [8, "+", 6, "cc236624dc6b"],
          [9, "+", 3, "618640904dc3"],
        ],
      ],
      [
        "20 以内退位减法",
        [
          [13, "−", 7, "ee851bbb46ae"],
          [17, "−", 8, "59714ca6092f"],
          [16, "−", 9, "dbbfcfa7bc9a"],
          [16, "−", 8, "bb692e0af574"],
          [13, "−", 8, "03304a0ef811"],
          [11, "−", 9, "9d01b6288de3"],
          [13, "−", 9, "af26f7d4a5ab"],
          [17, "−", 9, "239fdd2cab84"],
          [11, "−", 4, "2f131e2f94ae"],
          [12, "−", 5, "f494013811dd"],
        ],
      ],
      [
        "20 以内进位加法",
        [
          [4, "+", 9, "8c7ef3001de7"],
          [7, "+", 5, "e082bd8e11c0"],
          [5, "+", 9, "1ce55a4c1f72"],
          [6, "+", 6, "60e6aa51287b"],
          [4, "+", 8, "3cfe25403668"],
          [7, "+", 6, "8c007819d0af"],
          [3, "+", 8, "d992e47760c8"],
          [3, "+", 9, "e91d19e2e554"],
          [7, "+", 9, "104f88f421d9"],
          [4, "+", 7, "c4d5bf21e589"],
        ],
      ],
      [
        "20 以内加减",
        [
          [16, "−", 7, "f03a12a094d4"],
          [16, "+", 4, "7bc4032d1a07"],
          [7, "+", 4, "093db58416af"],
          [12, "−", 6, "edfe566448bd"],
          [14, "−", 6, "1621e4f98991"],
          [15, "−", 9, "8924a2ea7b77"],
          [14, "+", 6, "c29f6eab63cb"],
          [18, "−", 9, "510269c8582c"],
          [12, "+", 7, "42f232c9d069"],
          [9, "+", 5, "58693f6b7116"],
        ],
      ],
      [
        "整十数加减",
        [
          [100, "−", 80, "bd21ab7330c0"],
          [20, "+", 40, "ab0ad42d5d75"],
          [20, "+", 70, "2c7827f908c3"],
          [50, "−", 20, "bcddf99f4985"],
          [10, "+", 60, "4f02ae61bffc"],
          [70, "−", 60, "5f37250c8344"],
          [100, "−", 60, "8e180c3f7f2c"],
          [30, "+", 30, "cfe04a743e8a"],
          [50, "+", 50, "8c9d656e70a4"],
          [80, "−", 60, "55f5cc0fd371"],
        ],
      ],
      [
        "两位数加一位数",
        [
          [91, "+", 2, "1c0f6d02640c"],
          [45, "+", 1, "63224392ffed"],
          [52, "+", 6, "2ee67b1c90be"],
          [54, "+", 4, "669de30d080c"],
          [84, "+", 1, "cc7f7d2be974"],
          [23, "+", 4, "f32b91463d4a"],
          [51, "+", 5, "deab4413c231"],
          [21, "+", 6, "97427b25ff2b"],
          [52, "+", 1, "bc26ac194fbe"],
          [72, "+", 1, "e84b822b1aa6"],
        ],
      ],
      [
        "两位数减一位数",
        [
          [44, "−", 1, "8e336d5fedde"],
          [79, "−", 3, "1bd11406d77c"],
          [26, "−", 5, "a00ad070bca4"],
          [49, "−", 7, "ca4b8bfcc42c"],
          [68, "−", 1, "1ff6617b0e66"],
          [97, "−", 1, "997900f032ee"],
          [76, "−", 5, "016b8db6d2b1"],
          [34, "−", 4, "3b07c26ecf85"],
          [38, "−", 4, "451b2e2fac05"],
          [98, "−", 4, "6b6b69063e91"],
        ],
      ],
      [
        "跨十进位加法",
        [
          [55, "+", 6, "bf7dddd3154f"],
          [57, "+", 7, "80ca65a5f9b7"],
          [89, "+", 3, "4ed0f3dc40cc"],
          [79, "+", 4, "518b77863cd8"],
          [24, "+", 9, "0995a529cb3c"],
          [84, "+", 8, "032cd1b42202"],
          [87, "+", 5, "c96a0cd9ee33"],
          [43, "+", 7, "fc33663d2a94"],
          [36, "+", 6, "7a45c1d2e5ac"],
          [74, "+", 9, "1d2f479569af"],
        ],
      ],
      [
        "跨十退位减法",
        [
          [80, "−", 7, "78ff0a880f65"],
          [21, "−", 2, "025648144e43"],
          [53, "−", 4, "decbfa4aea7f"],
          [70, "−", 6, "a2d05d916d3d"],
          [26, "−", 7, "32edc2983e46"],
          [70, "−", 7, "bb11fd4407d8"],
          [40, "−", 5, "3e0cf0fb11df"],
          [21, "−", 8, "4d65894f87c5"],
          [34, "−", 5, "04e2b3c034b8"],
          [81, "−", 8, "ed09027fceaf"],
        ],
      ],
      [
        "两位数加整十数",
        [
          [33, "+", 40, "563daa5e6e17"],
          [11, "+", 10, "a7bac156f793"],
          [84, "+", 10, "11a6a53da007"],
          [27, "+", 50, "442596c728bd"],
          [13, "+", 50, "b166ea73db45"],
          [13, "+", 70, "b236ee7848da"],
          [53, "+", 10, "75ddb0f5deca"],
          [26, "+", 50, "cf816628df91"],
          [31, "+", 50, "da98fa115e4a"],
          [18, "+", 30, "a0409603fc84"],
        ],
      ],
      [
        "两位数减整十数",
        [
          [54, "−", 30, "ae105118b344"],
          [34, "−", 10, "b938c612d381"],
          [81, "−", 30, "a1d537ff9c01"],
          [97, "−", 70, "544eeac4c120"],
          [36, "−", 20, "1476d0ace2a4"],
          [56, "−", 40, "aaf387894e5c"],
          [71, "−", 40, "7bf0d63372ad"],
          [91, "−", 30, "f2e920dba317"],
          [81, "−", 70, "c44562f7d4e0"],
          [89, "−", 60, "f332e002a2fb"],
        ],
      ],
      [
        "两位数加两位数",
        [
          [46, "+", 24, "edd5ac2c2a0f"],
          [49, "+", 26, "950ad6fdad67"],
          [45, "+", 29, "02bbf25f6aba"],
          [37, "+", 16, "892a6e381e95"],
          [29, "+", 57, "87c69a07974f"],
          [29, "+", 49, "ee05ce8bbe5f"],
          [35, "+", 48, "5331a8500207"],
          [38, "+", 37, "48be10b00d25"],
          [15, "+", 17, "b5b22804f63f"],
          [34, "+", 57, "b452db83279e"],
        ],
      ],
      [
        "两位数减两位数",
        [
          [46, "−", 18, "3957f93e3242"],
          [82, "−", 34, "8d70ef66c337"],
          [81, "−", 76, "c981dba1bd7a"],
          [60, "−", 41, "c6ed83534921"],
          [92, "−", 67, "035b0bf214b3"],
          [60, "−", 59, "cb5d8a638065"],
          [74, "−", 68, "22d396b9ce23"],
          [96, "−", 48, "027c56acff09"],
          [72, "−", 18, "7655c9973580"],
          [95, "−", 69, "ffa5d82c2e4b"],
        ],
      ],
      [
        "100 以内加减",
        [
          [90, "−", 88, "4d5afef95b27"],
          [18, "+", 13, "480f2d38a87d"],
          [84, "−", 20, "50289ed7d965"],
          [46, "+", 22, "355f3176f524"],
          [49, "−", 42, "5d7091af2a60"],
          [56, "−", 28, "d0e1219b7bb4"],
          [48, "+", 43, "daeeef37f353"],
          [42, "+", 25, "b50eb56aecfc"],
          [58, "−", 31, "520d01e9d499"],
          [35, "+", 15, "f0d777af6bf6"],
        ],
      ],
      [
        "2、3 的乘法口诀",
        [
          [1, "×", 3, "65c5c32982b9"],
          [7, "×", 3, "eaf62555ffbc"],
          [7, "×", 2, "9488a93042b5"],
          [9, "×", 2, "3509dfa57623"],
          [2, "×", 2, "d0aeabae7dd2"],
          [2, "×", 3, "05a6b6aba10c"],
          [3, "×", 2, "d8dd282fe34a"],
          [4, "×", 3, "4e562fe4a3bc"],
          [1, "×", 2, "1189b352e176"],
          [5, "×", 3, "ca170c07edd4"],
        ],
      ],
      [
        "4、5 的乘法口诀",
        [
          [2, "×", 4, "6c6065a0ef02"],
          [3, "×", 5, "500291646684"],
          [2, "×", 5, "66af582a4771"],
          [5, "×", 5, "2ad4959e88f1"],
          [7, "×", 4, "7cc8a2428551"],
          [9, "×", 4, "8782627c06c2"],
          [4, "×", 4, "bbfef6ab16ee"],
          [8, "×", 5, "80a588aa5859"],
          [8, "×", 4, "4c488cd7e90a"],
          [7, "×", 5, "0646ac0ad618"],
        ],
      ],
      [
        "6、7 的乘法口诀",
        [
          [3, "×", 7, "57d3cfd15d40"],
          [6, "×", 7, "165cf4a67267"],
          [5, "×", 6, "62fc9fef2dc6"],
          [9, "×", 6, "d2f5a5af91a4"],
          [9, "×", 7, "1176988d08f6"],
          [6, "×", 6, "930af3a2ce90"],
          [5, "×", 7, "21c087b916cc"],
          [8, "×", 6, "0f890b0209fa"],
          [2, "×", 6, "be6fe3c982da"],
          [8, "×", 7, "2e57be4b0505"],
        ],
      ],
      [
        "8、9 的乘法口诀",
        [
          [5, "×", 8, "f0dc6b623cdd"],
          [1, "×", 8, "cbd6714d6409"],
          [7, "×", 9, "614d5a2cb424"],
          [7, "×", 8, "975476b6954f"],
          [3, "×", 8, "50358906910e"],
          [5, "×", 9, "5117b2b30ed1"],
          [8, "×", 9, "1e9fd3a41c42"],
          [9, "×", 9, "4b9ca155b50d"],
          [8, "×", 8, "8d99f2509926"],
          [1, "×", 9, "e9ae06ace805"],
        ],
      ],
      [
        "表内乘法",
        [
          [2, "×", 7, "af0b07e645b8"],
          [4, "×", 9, "ed8b4ef0d825"],
          [4, "×", 6, "f4e1ac780638"],
          [6, "×", 5, "ee3d907a73d3"],
          [5, "×", 4, "5c2b5d10f8f0"],
          [6, "×", 8, "37780edf3b2d"],
          [5, "×", 2, "5ca49cc3b6aa"],
          [8, "×", 3, "828ee50d6826"],
          [4, "×", 5, "c8b67826aae1"],
          [9, "×", 5, "cf661a619ff2"],
        ],
      ],
      [
        "除数是 2 或 3",
        [
          [16, "÷", 2, "a70795413cb5"],
          [18, "÷", 3, "e38989b761fb"],
          [14, "÷", 2, "4c24ea36bf86"],
          [2, "÷", 2, "7629e2b2d4ad"],
          [10, "÷", 2, "a3190992edfe"],
          [9, "÷", 3, "933a1be259d5"],
          [21, "÷", 3, "eba3c988e3dc"],
          [27, "÷", 3, "1a4961259644"],
          [8, "÷", 2, "4d92746c9533"],
          [3, "÷", 3, "582cfd560402"],
        ],
      ],
      [
        "除数是 4 或 5",
        [
          [10, "÷", 5, "3777237d5898"],
          [35, "÷", 5, "4de416690834"],
          [20, "÷", 4, "1136847503b2"],
          [36, "÷", 4, "7bce214612db"],
          [15, "÷", 5, "e19a24470ac1"],
          [20, "÷", 5, "c164cfea1f22"],
          [24, "÷", 4, "3b2573522d61"],
          [28, "÷", 4, "1cf6002ea411"],
          [30, "÷", 5, "bc611faabc41"],
          [12, "÷", 4, "c1d149d8682c"],
        ],
      ],
      [
        "除数是 6 或 7",
        [
          [42, "÷", 7, "8215cd96c467"],
          [28, "÷", 7, "a4a54f81fa40"],
          [30, "÷", 6, "2d75f28818dd"],
          [6, "÷", 6, "f4312f515f82"],
          [18, "÷", 6, "a504c80d099b"],
          [56, "÷", 7, "fa279c81d1c0"],
          [14, "÷", 7, "437013f497a6"],
          [24, "÷", 6, "d30c4f18c682"],
          [42, "÷", 6, "17518f3d5bca"],
          [35, "÷", 7, "b938381fa9dd"],
        ],
      ],
      [
        "除数是 8 或 9",
        [
          [81, "÷", 9, "cd21250277c0"],
          [56, "÷", 8, "907b71204eb3"],
          [64, "÷", 8, "e1c3456fc67b"],
          [72, "÷", 9, "1342eaa70245"],
          [16, "÷", 8, "fbbe50d19e00"],
          [40, "÷", 8, "4db52ffe724d"],
          [27, "÷", 9, "90613b3d182d"],
          [36, "÷", 9, "f89cde1e9e8c"],
          [54, "÷", 9, "b1584dee9608"],
          [8, "÷", 8, "af05919b417e"],
        ],
      ],
      [
        "乘除大挑战",
        [
          [6, "×", 3, "8a00015d21d7"],
          [7, "×", 7, "389a802c9b18"],
          [12, "÷", 6, "ff34f926a7bb"],
          [6, "×", 2, "2d4050fa7b8b"],
          [6, "÷", 2, "a4f74fbc78ef"],
          [21, "÷", 7, "c99f28d53c59"],
          [36, "÷", 6, "14d2af366129"],
          [3, "×", 4, "3825bd80294c"],
          [45, "÷", 5, "3d2433340331"],
          [6, "×", 4, "ec6baaf799fb"],
        ],
      ],
    ],
    Y = Q.flatMap((e) => e[1]),
    h = (e) => document.querySelector(e),
    he = (e) => Array.from(document.querySelectorAll(e)),
    ve = h("#console"),
    U = h("#shade"),
    B = h("#modal"),
    m = h("#voice"),
    S = h("#effect"),
    je = {
      close: "M6 6l12 12M18 6 6 18",
      up: "m7 14 5-5 5 5",
      down: "m6 9 6 6 6-6",
      next: "m9 6 6 6-6 6",
      prev: "m15 6-6 6 6 6",
      arrow: "M3 12h17m-6-6 6 6-6 6",
      check: "m4 12 5 5L20 6",
      undo: "M4 9a9 9 0 1 1 .5 7M4 4v6h6",
      audio: "M3 9h4l5-5v16l-5-5H3Zm13-1q3 4 0 8m3-11q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM17 10l5 5m0-5L17 15",
      back: "M9 5h11q2 0 2 2v10q0 2-2 2H9q-1 0-2-1l-5-6 5-6q1-1 2-1Zm3 4 6 6m0-6-6 6",
      flag: "M5 21V4q4-2 7 0t8 0v10q-4 2-8 0t-7 0",
      lock: "M7 10V8a5 5 0 0 1 10 0v2M5 10h14v11H5zM12 14v3",
      pause: "M8 5v14M16 5v14",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM9 9a3 3 0 1 1 5 2.3q-2 1-2 2.7M12 17h.01",
      map: "m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15",
      clock: "M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM10 2h4m-2 4V3m0 11 3-3m3-3 2-2",
      star: "m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4L7 14.5l-5-5 7-1Z",
    },
    c = (e, t = 20) =>
      `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e === "pause" ? 4 : e === "check" ? 3 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="${je[e]}"/></svg>`,
    He = {
      map: '<path d="m3 8 9-4 9 4 9-4 2 22-11 4-9-4-10 4Z" fill="#fff3b2" stroke="#7653a5" stroke-width="2"/><path d="m4 16 10 4 5-4 11 5v4l-9 4-8-4-10 4Z" fill="#73df9c"/><path d="M11 5v21m10 3V9" stroke="#efa54d" stroke-width="1.7"/><path d="M16 10C16-1 31-1 31 10Q30 15 23 21Q16 14 16 10" fill="#ff6e54" stroke="#c93f4b" stroke-width="1.4"/><circle cx="23.5" cy="9" r="3.5" fill="white"/>',
      bolt: '<path d="M16 2h12l-8 12h8L10 32l4-14H6Z" fill="#ffcb2c" stroke="#fb8e19" stroke-width="2" stroke-linejoin="round"/><path d="M17 3h9L12 16H8Z" fill="#fff49c"/><path d="M16 17h8L12 28Z" fill="#ffe864"/>',
      book: '<g transform="rotate(8 16 16)"><rect x="5" y="3" width="24" height="29" rx="4" fill="#c83162"/><rect x="7" y="22" width="22" height="8" rx="3" fill="#fff3d4"/><rect x="5" y="2" width="24" height="24" rx="4" fill="#ff7870"/><path d="M10 3v22m3 2v6l3-2 3 2v-6" fill="#60dbff" stroke="#cf4356" stroke-width="1.4"/><path d="M15 9h9m-9 5h7" stroke="white" stroke-width="2.6" stroke-linecap="round"/></g>',
      star: '<path d="M15.2 3Q17 0 19 3L23 11 32 12Q35 13 33 16L26 22 28 30Q28 34 25 32L17 28 9 32Q6 34 6 30L8 22 1 16Q-1 13 2 12L11 11Z" fill="#ffb515" stroke="#e9880c" stroke-width="1.6"/><path d="M17 3 21 13 31 14 23 20 26 29 17 24 8 29 11 20 3 14 13 13Z" fill="#ffda39"/><path d="M17 3v15L3 14l10-1Z" fill="#fff492"/><path d="m17 18 14-4-8 6 3 9Z" fill="#ffc020"/>',
      lamp: '<path d="M12 24c0-5-6-5-6-12A11 11 0 1 1 28 12C28 19 22 19 22 24Z" fill="#ffdb49" stroke="#ee971b" stroke-width="2"/><path d="M11 12q0-5 5-6" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M15 24v-7l-3-3m7 10v-7l3-3" fill="none" stroke="#f6980f" stroke-width="2"/><rect x="11" y="24" width="12" height="6" rx="2.6" fill="#6874ac"/><rect x="14" y="30" width="6" height="2" rx="1" fill="#55639c"/><path d="M12 27h10" stroke="#c4dcff"/>',
    },
    f = (e, t = 24) =>
      `<svg aria-hidden="true" class="art ${e}" width="${t}" height="${t}" viewBox="0 0 34 34">${He[e]}</svg>`,
    n = (e, t, s = "", a = "", i = "") =>
      `<button type="button" data-a="${e}" class="${s}" ${a ? 'aria-label="' + a + '"' : ""} ${i}>${t}</button>`,
    M = c("arrow"),
    se = c("next", 17),
    me = (e) =>
      '<span class="stars">' +
      [1, 2, 3].map((t) => (e >= t ? f("star", 30) : c("star", 29))).join("") +
      "</span>",
    E = (e, t = 0) =>
      Array.from(
        {
          length: e,
        },
        (s, a) => a + t,
      ),
    ae = (e) => {
      e = e.slice();
      for (let t = e.length - 1; t; t--) {
        const s = Math.floor(Math.random() * (t + 1));
        [e[t], e[s]] = [e[s], e[t]];
      }
      return e;
    },
    re = (e) => Y[e].slice(0, 3).join(" ");
  function p(e) {
    const [t, s, a] = Y[e];
    return s === "+" ? t + a : s === "−" ? t - a : s === "×" ? t * a : t / a;
  }
  const D = ["20 以内加减", "100 以内加减", "表内乘除", "全部混合"],
    ke = "orbit.mental.1",
    be = () => ({
      level: 0,
      runs: {},
      best: Array(30).fill(0),
      speed: [0, 0, 0, 0],
      errors: [],
      sound: true,
    });
  let r = be(),
    o = null,
    g = "",
    F = 0;
  let Z,
    _ = "",
    ce,
    q,
    L,
    O = -1,
    de = true;
  try {
    const e = JSON.parse(localStorage.getItem(ke));
    e &&
      e.best.length === 30 &&
      e.runs &&
      e.speed.length === 4 &&
      Array.isArray(e.errors) &&
      Q[e.level] &&
      (r = e);
  } catch {}
  function j(e) {
    const t = h("#notify");
    t.textContent = e;
    t.classList.add("visible");
    clearTimeout(ce);
    ce = setTimeout(() => t.classList.remove("visible"), 1750);
  }
  function H() {
    try {
      localStorage.setItem(ke, JSON.stringify(r));
    } catch {
      de && (j("当前浏览器不能存进度，请保持页面打开"), (de = false));
    }
  }
  const K = (e) => ({
      ids: e,
      track: [],
      raw: "",
      feedback: false,
      done: false,
    }),
    Ie = () => r.runs[r.level] || (r.runs[r.level] = K(E(10, r.level * 10))),
    y = () => o || Ie(),
    ge = () => !!(o && o.rush),
    k = () => ge() && !o.done,
    R = (e) => "第 " + (e + 1) + " 关",
    C = (e) => e.track.filter((t) => t[1] === p(t[0])).length,
    ee = (e) => Math.max(e - 7, 0),
    ye = () => true,
    I = () => {
      const e = y();
      return e.ids[e.track.length - Number(e.feedback)];
    },
    ie = (e) => e.track.length === e.ids.length,
    we = (e) => "./audio/" + e + ".mp3";
  function A(e) {
    !r.sound || !m.paused || (S.pause(), (S.src = we(e)), (S.volume = 0.46), S.play().catch(() => {}));
  }
  function V() {
    he('[data-a^="hear-"]').forEach((e) => {
      const t = !m.paused && e.dataset.a === "hear-" + O;
      if (e.classList.contains("playing") === t) return;
      e.classList.toggle("playing", t);
      e.setAttribute("aria-label", t ? "暂停点读" : "听题");
      const s = e.querySelector("svg");
      s && (s.outerHTML = c(t ? "pause" : "audio", 20));
    });
  }
  function X() {
    m.pause();
    S.pause();
    O = -1;
    m.onerror = null;
    V();
  }
  function Ae(e) {
    if (!m.paused && O === e) {
      m.pause();
      V();
      return;
    }
    S.pause();
    (O !== e || m.error) && (m.pause(), (O = e), (m.src = we(Y[e][3])));
    const t = () => {
      O === e && (X(), j("录音没有打开，请重试"));
    };
    m.onerror = t;
    m.play()
      .then(V)
      .catch((s) => {
        s.name !== "AbortError" && t();
      });
    V();
  }
  m.onended = () => {
    O = -1;
    V();
  };
  m.onpause = V;
  const z = (e, t = false) =>
    n("hear-" + e, c("audio") + (t ? "" : "听题"), t ? "hear mini" : "hear", "听题");
  function Me() {
    h("#a").innerHTML = k()
      ? n("pause", c("pause") + "暂停", "nav") + n("endRace", c("prev") + "结束", "nav")
      : n("map", f("map") + "关卡", "nav");
    h("#b").innerHTML =
      (k()
        ? ""
        : n(
            "list",
            f("book", 23) +
              "错题本" +
              (r.errors.length ? '<i class="badge">' + r.errors.length + "</i>" : ""),
            "nav",
          )) +
      n(
        "sound",
        c(r.sound ? "audio" : "mute", 22),
        "nav round",
        r.sound ? "关闭音效" : "开启音效",
        'aria-pressed="' + r.sound + '"',
      ) +
      n("help", c("help", 23), "nav round", "玩法说明");
  }
  function Be() {
    const e = y(),
      t = !!e.rush,
      s = C(e),
      a = e.track.length,
      i = a + +(!e.feedback && !e.done),
      d = o
        ? t
          ? c("clock", 24) + "限时赛"
          : f("book") + "错题重练"
        : n("map", c("flag", 20) + R(r.level) + c("down", 16), "pickLvl"),
      v = o ? (t ? D[e.cat] : "再试一次") : Q[r.level][0],
      u = t
        ? '<div class="meter time"><i id="timeBar"></i></div><b class="clock" id="remain">' +
          Math.ceil(e.left / 1e3) +
          " 秒</b>"
        : '<div class="meter">' +
          e.ids
            .map(
              (b, l) =>
                '<i class="' +
                (l < a
                  ? e.track[l][1] === p(b)
                    ? "passed"
                    : "missed"
                  : l === a && !e.feedback
                    ? "now"
                    : "") +
                '"></i>',
            )
            .join("") +
          '</div><b class="index">第 ' +
          i +
          " / " +
          e.ids.length +
          " 题</b>";
    return `<div class="status"><div class="tag">${d}</div><strong>${v}</strong><span class="score">${f("star", 27)}${s * 10}<small>分</small></span></div><div class="progress">${u}</div>`;
  }
  function Qe() {
    return (
      '<div class="pad">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, "del", 0, "enter"]
        .map((e) =>
          e === "del"
            ? n("del", c("back", 28), "key del", "退格")
            : e === "enter"
              ? n("enter", c("check", 25) + "确认", "key enter", "确认答案")
              : n("num-" + e, e, "key"),
        )
        .join("") +
      "</div>"
    );
  }
  function Ce() {
    const e = y(),
      t = I(),
      [s, a, i] = Y[t],
      d = p(t),
      v = e.feedback && Number(e.raw) === d,
      u = e.feedback ? (v ? "right" : "wrong") : "",
      b = e.feedback
        ? v
          ? n("next", c("check") + " 答对啦！ +10 分" + M, "positive")
          : e.rush
            ? '<strong class="negative">答案是 ' + d + "</strong>"
            : n("next", "正确答案是 " + d + " " + M, "negative")
        : z(t) + (e.rush ? "" : n("hint", f("lamp", 21) + "提示", "hint"));
    return `<div class="question ${u}"><div class="formula ${String(s).length + String(i).length >= 4 ? "long" : ""}"><span>${s}</span><em>${a}</em><span>${i}</span><em>=</em><output id="blank" aria-label="你的答案">${e.raw || "?"}</output></div><div class="ops">${b}</div></div>`;
  }
  function x() {
    clearTimeout(q);
    Me();
    const e = y();
    if (e.done) {
      Le();
      return;
    }
    const t = e.feedback && e.raw !== String(p(I()));
    ve.innerHTML = Be() + Ce() + (t && !e.rush ? Fe(I()) : Qe());
    e.feedback && (h(".pad") && h(".pad").classList.add("idle"), (!t || e.rush) && Te());
    xe();
    V();
    k() && e.until && te();
    H();
  }
  function xe() {
    const e = y(),
      t = h("#blank");
    t && ((t.textContent = e.raw || "?"), t.setAttribute("data-len", e.raw.length));
  }
  function Te() {
    clearTimeout(q);
    const e = y();
    e.feedback &&
      !e.done &&
      !g &&
      (e.rush || e.raw === String(p(I()))) &&
      (q = setTimeout(
        () => {
          y() === e && !g && ne();
        },
        e.rush ? (e.raw === String(p(I())) ? 290 : 740) : 690,
      ));
  }
  function N(e, t) {
    const s = y();
    if (!(s.done || g)) {
      if (s.feedback) {
        e === "enter" && ne();
        return;
      }
      if (k() && $() <= 0) {
        oe();
        return;
      }
      if (e === "num") {
        const a = s.raw === "0" ? String(t) : s.raw + t;
        if (Number(a) > 100 || a.length > 3) {
          j("答案不超过 100，可按退格修改");
          return;
        }
        s.raw = a;
      } else if (e === "del") s.raw = s.raw.slice(0, -1);
      else {
        if (!s.raw) {
          j("先输入答案，再点确认");
          return;
        }
        X();
        const a = I(),
          i = Number(s.raw),
          d = i === p(a);
        s.track.push([a, i]);
        s.feedback = true;
        r.errors = r.errors.filter((v) => v[0] !== a);
        d || r.errors.push([a, i]);
        k() && ie(s) && s.ids.push(...ae(s.ids.slice(0, s.cat === 3 ? 300 : 100)));
        h("#message").textContent = d ? "答对啦！" : "正确答案是 " + p(a);
        x();
        A(d ? "seal" : "learn");
        return;
      }
      xe();
      H();
      A("note");
    }
  }
  function ne() {
    const e = y();
    !e.feedback ||
      e.done ||
      (clearTimeout(q),
      X(),
      (e.feedback = false),
      (e.raw = ""),
      ie(e)
        ? ((e.done = true),
          o || (r.best[r.level] = Math.max(C(e), r.best[r.level])),
          H(),
          x(),
          A(o || C(e) >= 8 ? "crown" : "page"),
          window.scrollTo(0, 0))
        : x());
  }
  function ue(e, t = false) {
    if (!ye(e)) {
      j("先通过第 " + e + " 关就能解锁");
      return;
    }
    W();
    r.level = e;
    t && (r.runs[e] = K(ae(E(10, 10 * e))));
    x();
    H();
    A("page");
  }
  function W() {
    clearInterval(L);
    clearTimeout(q);
    o = null;
    G(false);
    X();
    window.scrollTo(0, 0);
  }
  function Ee() {
    W();
    x();
  }
  const J = "零一二三四五六七八九";
  function Je(e, t) {
    const s = e * t;
    return (
      J[Math.min(e, t)] +
      J[Math.max(e, t)] +
      (s < 10
        ? "得" + J[s]
        : s === 10
          ? "一十"
          : (s >= 20 ? J[Math.floor(s / 10)] : "") + "十" + (s % 10 ? J[s % 10] : ""))
    );
  }
  function le(e, t = false) {
    const [s, a, i] = Y[e],
      d = p(e),
      v = t ? d : "?";
    let u = "",
      b = "";
    if (a === "×" || a === "÷") {
      const l = a === "×",
        w = l ? s : d,
        qe = l ? d : s;
      u = l
        ? "想一想，" + i + " 组，每组有 " + s + " 颗星，一共有几颗？"
        : "把 " + s + " 颗星平均分成 " + i + " 组，数一数组里有几颗。";
      b =
        '<div class="groups">' +
        E(i)
          .map(
            () =>
              "<div>" +
              E(w)
                .map(() => f("star", 15))
                .join("") +
              "</div>",
          )
          .join("") +
        "</div>";
      t &&
        (u =
          "乘法口诀“" +
          Je(w, i) +
          "”。" +
          (l
            ? "把 " + i + " 个 " + w + " 相加，得到 " + d + "。"
            : i + " × " + d + " = " + qe + "，所以 " + s + " ÷ " + i + " = " + d + "。"));
    } else if (Math.max(s, i, d) <= 10)
      ((u =
        a === "+"
          ? "把两种颜色的星星合起来数一数。"
          : "从 " + s + " 颗星里划去 " + i + " 颗，数一数还剩几颗。"),
        (b =
          '<div class="dots">' +
          E(a === "+" ? d : s)
            .map(
              (l) =>
                '<span class="' +
                (a === "+" ? (l >= s ? "blue" : "") : l >= d ? "gone" : "") +
                '">' +
                f("star", 24) +
                "</span>",
            )
            .join("") +
          "</div>"));
    else if (s % 10 === 0 && i % 10 === 0)
      u = "先把整十数看作几个十，算出 " + s / 10 + " " + a + " " + i / 10 + " 后，再把得数乘 10。";
    else if (i % 10 === 0)
      u =
        "只算十位，个位不变。先算 " +
        Math.floor(s / 10) +
        " " +
        a +
        " " +
        i / 10 +
        "，再把个位的 " +
        (s % 10) +
        " 写在后面。";
    else if (i > 10) {
      const l = i - (i % 10),
        w = a === "+" ? s + l : s - l;
      u =
        "把 " +
        i +
        " 拆成 " +
        l +
        " 和 " +
        (i % 10) +
        "。先算 " +
        s +
        " " +
        a +
        " " +
        l +
        " = " +
        w +
        "，再算 " +
        w +
        " " +
        a +
        " " +
        (i % 10) +
        " = " +
        v +
        "。";
    } else if (a === "+" && (s % 10) + i === 10)
      u = "个位的 " + (s % 10) + " 和 " + i + " 正好凑成 10。十位加 1，个位写 0。";
    else if (a === "+" && (s % 10) + i > 10) {
      const l = 10 - (s % 10);
      u =
        "先凑整十。把 " +
        i +
        " 拆成 " +
        l +
        " 和 " +
        (i - l) +
        "，先算 " +
        s +
        " + " +
        l +
        " = " +
        (s + l) +
        "，再加 " +
        (i - l) +
        "。";
    } else if (a === "−" && s % 10 < i) {
      const l = s % 10;
      l
        ? (u = "先减 " + l + "，得到 " + (s - l) + "，还要再减 " + (i - l) + "。")
        : (u = "先从 10 里面减去 " + i + "，再加上 " + (s - 10) + "。");
    } else u = "十位不变，先算个位的 " + (s % 10) + " " + a + " " + i + "。";
    return '<div class="solution">' + b + "<p>" + u + "</p></div>";
  }
  function Fe(e) {
    return (
      '<div class="explain"><h3>' +
      f("lamp") +
      "换个方法算一算</h3>" +
      le(e, true) +
      n("next", (ie(y()) ? "查看成绩" : "下一题") + M, "primary") +
      "</div>"
    );
  }
  function Ue() {
    const e = I();
    T(
      "hint",
      "巧算提示",
      '<div class="sample">' +
        re(e) +
        " = ? " +
        z(e, true) +
        "</div>" +
        le(e) +
        n("close", "我来算算" + M, "primary"),
    );
  }
  function Le() {
    const e = y(),
      t = !!e.rush,
      s = C(e),
      a = s >= 8,
      i = r.level === 29,
      d = r.best.every((w) => w >= 8);
    let v, u, b;
    t
      ? ((v = e.early ? "本轮结束！" : "时间到啦！"),
        (u = D[e.cat] + " · 最佳 " + r.speed[e.cat] * 10 + " 分"),
        (b = n("exit", "回到闯关", "light") + n("racing-" + e.cat, c("undo") + "再来一局", "primary")))
      : o
        ? ((v = "重练完成！"),
          (u = r.errors.length ? "还有 " + r.errors.length + " 道错题可以练习" : "错题本清空啦！"),
          (b =
            n("exit", "回到闯关" + M, "primary") + (r.errors.length ? n("review", "继续重练", "light") : "")))
        : ((v = a ? (d ? "星际探险完成！" : s === 10 ? "满星过关！" : "过关啦！") : "再试一次吧！"),
          (u = R(r.level) + " · " + Q[r.level][0]),
          (b = a
            ? n("again", c("undo") + "再玩一次", "light") +
              (i ? n("map", "全部关卡" + M, "primary") : n("visit-" + (r.level + 1), "下一关" + M, "primary"))
            : n("list", "去看错题", "light") + n("again", c("undo") + "再试一次", "primary")));
    const l = s < e.track.length;
    ve.innerHTML = `<section class="end"><div class="award">${o ? f(ge() ? "bolt" : "star", 64) : me(ee(s))}</div><h2>${v}</h2><p>${u}</p>
 <div class="stats"><div><b>${s * 10}</b>得分</div><div><b>${s}</b>答对</div><div><b>${e.track.length - s}</b>答错</div></div>
 <p class="sub">${o ? "点下方的题目可以看解析" : a ? "本关最高 " + 10 * r.best[r.level] + " 分" + (d ? " · 已通过全部 30 关" : "") : "答对 8 题即可过关，还差 " + (8 - s) + " 题"}</p>
 <div class="actions">${b}</div>
 <div class="breakdown"><h3>${l ? "本轮错题" : "本轮回顾"}</h3>${e.track.length ? Xe(l ? e.track.filter((w) => w[1] !== p(w[0])) : e.track) : "<p>本轮没有提交答案。</p>"}</div></section>`;
  }
  function Xe(e) {
    return (
      '<div class="rows">' +
      e
        .map(
          ([t, s]) =>
            `<div class="row">${n("detail-" + t, c(s === p(t) ? "check" : "close", 18) + "<span>" + re(t) + " = " + p(t) + "</span>" + (s !== p(t) ? "<small>你填了 " + s + "</small>" : "") + se, s === p(t) ? "ok" : "bad")}${z(t, true)}</div>`,
        )
        .join("") +
      "</div>"
    );
  }
  function T(e, t, s) {
    U.hidden && ((Z = document.activeElement), De());
    clearTimeout(q);
    X();
    g = e;
    B.innerHTML =
      '<div class="head"><h2 id="heading">' +
      t +
      "</h2>" +
      n("close", c("close"), "x", "关闭") +
      "</div>" +
      s;
    U.hidden = false;
    document.body.classList.add("lock");
    B.scrollTop = 0;
    B.focus({
      preventScroll: true,
    });
  }
  function G(e = true) {
    U.hidden ||
      (X(),
      (U.hidden = true),
      document.body.classList.remove("lock"),
      (B.innerHTML = ""),
      (g = ""),
      e &&
        (Z &&
          Z.isConnected &&
          Z.focus({
            preventScroll: true,
          }),
        Oe(),
        Te()));
  }
  const Ge = () => r.best.filter((e) => e >= 8).length;
  function fe() {
    const e = r.best.reduce((t, s) => t + ee(s), 0);
    T(
      "map",
      "闯关地图",
      `<div class="summary"><span>已过 <strong>${Ge()} / 30</strong> 关</span><b>${f("star", 23)} ${e} / 90</b></div>
 <div class="tabs">${D.slice(0, 3)
   .map((t, s) => n("tab-" + s, t, s === F ? "active" : "", "", 'aria-pressed="' + (s === F) + '"'))
   .join("")}</div>
 <div class="levels">${E(10, F * 10)
   .map((t) => {
     const s = ye(t),
       a = r.best[t] >= 8,
       i = r.runs[t];
     return n(
       "visit-" + t,
       '<span class="planet">' +
         String(t + 1).padStart(2, "0") +
         "</span><strong>" +
         Q[t][0] +
         "</strong>" +
         (a
           ? me(ee(r.best[t]))
           : s
             ? !o && t === r.level
               ? "<small>当前关</small>"
               : i && !i.done
                 ? "<small>继续</small>"
                 : se
             : c("lock", 19)),
       "level " + (s ? "" : "off ") + (t === r.level && !o ? "selected" : ""),
       R(t) + " " + Q[t][0] + (s ? "" : " 未解锁"),
       'aria-disabled="' + !s + '"',
     );
   })
   .join("")}</div>
 <p class="tip">想玩哪一关就点哪一关，答对 8 题过关。</p><div class="actions">${o ? n("exit", "回到闯关", "light") : n("restart", c("undo", 18) + "重玩本关", "light")}${n("close", "继续游戏" + M, "primary")}</div>`,
    );
  }
  function Se() {
    const e = r.errors.length;
    T(
      "list",
      "错题本",
      e
        ? '<div class="summary"><span>待重练 <strong>' +
            e +
            "</strong> 题</span>" +
            n("review", "开始重练" + M, "primary") +
            '</div><p class="tip">每次最多练 10 题。点算式看思路，答对后移出错题本。</p>' +
            Xe(r.errors)
        : '<div class="empty">' +
            f("book", 66) +
            "<h3>现在没有错题</h3><p>答错的算式会收在这里，随时回来练。</p>" +
            n("close", "知道了", "primary") +
            "</div>",
    );
  }
  function Ye(e) {
    _ = g;
    T(
      "detail",
      R(Math.floor(e / 10)) + " · 算法解析",
      '<div class="sample">' +
        re(e) +
        " = " +
        p(e) +
        " " +
        z(e, true) +
        "</div>" +
        le(e, true) +
        n(_ === "list" ? "list" : "close", c("prev") + (_ === "list" ? "返回错题本" : "回到成绩"), "primary"),
    );
  }
  function We() {
    const e = r.errors.slice(0, 10).map((t) => t[0]);
    if (!e.length) {
      Se();
      return;
    }
    W();
    o = K(e);
    x();
  }
  function Ze() {
    T(
      "help",
      "怎么玩",
      `<article><h3>${f("map")} 闯关</h3><p>点数字键输入答案，再点“确认”。退格键可以删掉最后一位。电脑上可直接用数字键、退格键和回车键。</p><p>每题 10 分，每关共 10 题。答对 8 题过关得一星，9 题两星，全部答对得三星。过关后可再玩一次，刷新最高分。</p>
 <h3>${c("audio")} 听题和提示</h3><p>点“听题”播放算式，再点暂停。关掉游戏音效后仍能听题。看提示不会扣分。</p>
 <h3>${f("book")} 错题本</h3><p>答错会自动收进错题本，答对就移出。关卡进度、错题和成绩保存在当前浏览器。错题重练中途退出，这一轮就结束了。</p></article><div class="actions">${n("reset", "清除记录", "text")}${n("close", "开始练习", "primary")}</div>`,
    );
  }
  function pe(e) {
    T(
      "ask",
      e ? "清除学习记录？" : "从头练习本关？",
      '<p class="ask">' +
        (e
          ? "这会清除当前浏览器中的闯关进度、成绩和错题，清除后不能恢复。"
          : "将打乱本关题目重新开始，其他关卡、错题和最高分都会保留。") +
        '</p><div class="actions">' +
        n("close", "取消", "light") +
        n(e ? "clear" : "again", e ? "确认清除" : "重新开始", "primary") +
        "</div>",
    );
  }
  function Ne() {
    T(
      "race",
      "60 秒限时赛",
      '<p class="brief">选一个范围，看看一分钟能答对几题！</p><div class="tracks">' +
        D.map((e, t) =>
          n(
            "racing-" + t,
            f("bolt", 30) +
              "<span>" +
              e +
              "<small>最高 " +
              r.speed[t] * 10 +
              " 分</small></span><b>开始 " +
              se +
              "</b>",
            "track",
          ),
        ).join("") +
        '</div><p class="tip">限时赛不影响闯关进度。答错的算式会自动收进错题本。</p>',
    );
  }
  function Pe(e) {
    W();
    o = {
      ...K(ae(e === 3 ? E(300) : E(100, e * 100))),
      rush: true,
      cat: e,
      left: 6e4,
      until: 0,
    };
    x();
    Oe();
    A("page");
  }
  const $ = () => (o.until ? Math.max(0, o.until - performance.now()) : o.left);
  function te() {
    if (!k() || g) return;
    const e = $();
    if (e <= 0) {
      oe();
      return;
    }
    const t = h("#remain");
    t &&
      ((t.textContent = Math.ceil(e / 1e3) + " 秒"),
      t.classList.toggle("urgent", e <= 1e4),
      (h("#timeBar").style.transform = "scaleX(" + e / 6e4 + ")"));
  }
  function oe() {
    if (!k()) return;
    clearInterval(L);
    clearTimeout(q);
    X();
    const e = o;
    e.left = 0;
    e.done = true;
    e.feedback = false;
    e.until = 0;
    r.speed[e.cat] = Math.max(r.speed[e.cat], C(e));
    H();
    x();
    A("crown");
  }
  function De() {
    k() && ((o.left = $()), (o.until = 0), clearInterval(L));
  }
  function Oe() {
    k() && !g && ((o.until = performance.now() + o.left), clearInterval(L), (L = setInterval(te, 100)), te());
  }
  function P() {
    k() &&
      T(
        "pause",
        "限时赛暂停",
        '<div class="empty">' +
          c("clock", 52) +
          "<h3>还剩 " +
          Math.ceil($() / 1e3) +
          " 秒</h3><p>目前答对了 " +
          C(o) +
          ' 题</p><div class="actions">' +
          n("exit", "退出本轮", "light") +
          n("close", "继续挑战" + M, "primary") +
          "</div></div>",
      );
  }
  function Ve(e) {
    const [t, s] = e.split("-"),
      a = Number(s);
    switch (t) {
      case "num":
      case "del":
      case "enter":
        N(t, a);
        break;
      case "hear":
        Ae(a);
        break;
      case "next":
        ne();
        break;
      case "map":
        F = Math.floor(r.level / 10);
        fe();
        break;
      case "tab":
        F = a;
        fe();
        break;
      case "visit":
        ue(a);
        break;
      case "again":
        ue(r.level, true);
        break;
      case "list":
        Se();
        break;
      case "detail":
        Ye(a);
        break;
      case "review":
        We();
        break;
      case "help":
        Ze();
        break;
      case "hint":
        Ue();
        break;
      case "race":
        Ne();
        break;
      case "racing":
        Pe(a);
        break;
      case "pause":
        P();
        break;
      case "endRace":
        T(
          "exit",
          "现在结束限时赛？",
          '<p class="ask">已提交的答案会计入本轮成绩。</p><div class="actions">' +
            n("close", "继续比赛", "light") +
            n("finish", "结束计分", "primary") +
            "</div>",
        );
        break;
      case "finish":
        o.early = true;
        G(false);
        oe();
        break;
      case "exit":
        k() && !g ? P() : Ee();
        break;
      case "restart":
        pe(false);
        break;
      case "reset":
        pe(true);
        break;
      case "clear":
        W();
        r = be();
        H();
        x();
        j("已清除游戏记录");
        break;
      case "sound":
        r.sound = !r.sound;
        Me();
        H();
        S.pause();
        A("note");
        j(r.sound ? "已开启音效" : "已关闭音效，仍可点读");
        break;
      case "close":
        G();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === U) {
      G();
      return;
    }
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && (!g || B.contains(t)) && Ve(t.dataset.a);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.repeat || e.ctrlKey || e.altKey || e.metaKey)) {
      if (g) {
        if ((e.key === "Escape" && G(), e.key === "Tab")) {
          const t = he("#modal button"),
            s = t[0],
            a = t[t.length - 1];
          e.shiftKey && [s, B].includes(document.activeElement)
            ? (e.preventDefault(), a.focus())
            : !e.shiftKey && document.activeElement === a && (e.preventDefault(), s.focus());
        }
        return;
      }
      if (e.key === "Escape") {
        k() ? P() : o ? Ee() : Ve("map");
        return;
      }
      y().done ||
        (/^\d$/.test(e.key) &&
          (document.activeElement.closest("button") && document.activeElement.blur(),
          N("num", Number(e.key))),
        e.key === "Backspace" && (e.preventDefault(), N("del")),
        e.key === "Enter" &&
          (!document.activeElement.closest("button") || document.activeElement.closest(".pad")) &&
          (e.preventDefault(), N("enter")));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (X(), k() && !g && P());
  });
  x();
})();
