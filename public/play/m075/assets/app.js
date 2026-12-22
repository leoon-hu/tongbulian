(() => {
  const Q = {},
    r = (t) => document.querySelector(t),
    X = (t) => Array.from(document.querySelectorAll(t)),
    rt = {
      map: "M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6 3V5",
      unlock: "M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2zm1 0V7a5 5 0 0 1 10 0M12 14v3",
      pin: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
      write: "M4 16l12-12q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4M4 16l4 4M13 21h8",
      leaf: "M3 21Q6 13 15 9M6 15C1 7 14 5 21 3c-1 9-2 19-15 12",
      history: "M18 19H6l-1-13h14l-1 13zM3 6h18M9 6V3h6v3m-5 4v5m4 0v-5",
      info: "M12 8h.01M12 12v4M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
      edit: "M20 13v5q0 3-3 3H6q-3 0-3-3V7q0-3 3-3h6M8 16l1-4 10-10 3 3-10 10zM16 5l3 3",
      magnify: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5M7.5 10.5h6m-3-3v6",
      car: "M4 9l2-5h12l2 5M4 9h16l2 3v6H2v-6zM5 18v2m14-2v2M6 13h2m8 0h2",
      calc: "M7 2h10q3 0 3 3v14q0 3-3 3H7q-3 0-3-3V5q0-3 3-3M8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3h.01",
      straight: "M3 12h18m-7-7 7 7-7 7M4 7h3M4 17h3",
      meet: "M1 12h8L5 8m4 4-4 4m18-4h-8l4-4m-4 4 4 4",
      pursuit: "M2 7h12l-4-4m4 4-4 4M9 17h13l-4-4m4 4-4 4",
      play: "M6 4c0-1.2 1.1-1.9 2.2-1.2l13 8a1.4 1.4 0 0 1 0 2.4l-13 8C7.1 21.9 6 21.2 6 20Z",
      pause: "M6 4h4v16H6zM15 4h4v16h-4z",
      time: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
      route: "M5 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6m3 3h9a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h12l-3-3m3 3-3 3",
      plus: "M5 12h14M12 5v14",
      minus: "M5 12h14",
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      down: "M6 9l6 6 6-6",
      book: "M6 3h13v18H6q-2 0-2-2V5q0-2 2-2m13 14H6q-2 0-2 2M9 8h6M9 12h4",
      sound: "M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
      mute: "M2 9h5l5-5v16l-5-5H2zM17 10l5 5m-5 0 5-5",
      stop: "M6 6h12v12H6z",
      gear: "M10 2h4l.6 2.8 2.3 1.3 2.8-.8 2 3.5-2.1 2v2.5l2.1 2-2 3.4-2.8-.8-2.3 1.3L14 22h-4l-.6-2.8-2.3-1.3-2.8.8-2-3.4 2.1-2v-2.5l-2.1-2 2-3.5 2.8.8 2.3-1.3ZM15.3 12A3.3 3.3 0 1 1 8.7 12a3.3 3.3 0 0 1 6.6 0",
      keys: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M6 8h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 16h8",
      check: "M4 12l5 5L20 6",
      arrow: "M4 12h16m-7-7 7 7-7 7",
      next: "M5 5l7 7-7 7m8-14 7 7-7 7",
      bulb: "M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8zM10 21h4M12 17v-5m-2-2 2 2 2-2",
      back: "M9 4h11q2 0 2 2v12q0 2-2 2H9l-7-8zM12 9l6 6M12 15l6-6",
      star: "M10.9 2.8a1.2 1.2 0 0 1 2.2 0L16 8l5.1.9a1.2 1.2 0 0 1 .6 2.1L18 15l.7 5.1a1.2 1.2 0 0 1-1.8 1.3L12 19l-4.9 2.4a1.2 1.2 0 0 1-1.8-1.3L6 15l-3.7-4a1.2 1.2 0 0 1 .6-2.1L8 8z",
      close: "M6 6l12 12M6 18 18 6",
      flag: "M5 21V4c5-4 9 3 15-1v11c-6 4-10-3-15 1",
      reset: "M3 4v6h6m-6 0a9 9 0 1 1 2 8",
      swap: "M3 8h17l-4-4m5 12H4l4 4",
      hand: "M9 13V6a1.6 1.6 0 0 1 3.2 0v5-1a1.6 1.6 0 0 1 3.2 0v1.5a1.6 1.6 0 0 1 3.2 0V13a1.6 1.6 0 0 1 3.2 0v3q0 6-5 6h-5q-2 0-4-3l-4-6q0-3 3-2l2.2 2ZM5 7a5.5 5.5 0 1 1 11 0",
      trophy: "M7 3h10v6q0 6-5 6T7 9zM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 3v6m-5 0h10",
    };
  function l(t) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="${["star", "stop", "play", "pause"].includes(t) ? "currentColor" : "none"}" stroke-width="${t === "star" ? 1.3 : 2.1}" stroke-linecap="round" stroke-linejoin="round"><path d="${rt[t]}"/></svg>`;
  }
  X("[data-icon]").forEach((t) => (t.innerHTML = l(t.dataset.icon)));
  const G = [
      {
        id: 1,
        title: "林间宝箱",
        lines: ["A+A=8", "A+B=10", "B−C=3"],
        order: "ABC",
        answer: "463",
        hint: "先把第一行的和平均分给两颗红宝石。",
        steps: [
          "两颗红宝石共是 8，一颗就是 8 ÷ 2 = 4。",
          "蓝宝石是 10 − 4 = 6。",
          "蓝宝石比黄宝石大 3，黄宝石是 6 − 3 = 3。",
        ],
      },
      {
        id: 2,
        title: "松鼠树屋",
        lines: ["B+B+B=15", "B+C=12", "C−A=4"],
        order: "BCA",
        answer: "573",
        hint: "第一行的三颗蓝宝石同样大，先求出一颗的数。",
        steps: ["蓝宝石是 15 ÷ 3 = 5。", "黄宝石是 12 − 5 = 7。", "红宝石比黄宝石小 4，所以是 7 − 4 = 3。"],
      },
      {
        id: 3,
        title: "蘑菇小径",
        lines: ["A+B=11", "B+B=6", "C+A=13"],
        order: "CAB",
        answer: "583",
        hint: "从只有一种宝石的第二行开始，再回到第一行。",
        steps: ["第二行告诉我们，蓝宝石是 6 ÷ 2 = 3。", "红宝石是 11 − 3 = 8。", "黄宝石是 13 − 8 = 5。"],
      },
      {
        id: 4,
        title: "柳叶拱桥",
        lines: ["A+C=9", "A−B=6", "C+C=6"],
        order: "CBA",
        answer: "306",
        hint: "从最后一行往上推，别忘了零也可以出现在密码里。",
        steps: [
          "黄宝石是 6 ÷ 2 = 3。",
          "红宝石是 9 − 3 = 6。",
          "红宝石减去蓝宝石还是 6，所以蓝宝石是 6 − 6 = 0。",
        ],
      },
      {
        id: 5,
        title: "萤火草甸",
        lines: ["A+B=10", "B+C=13", "A+B+C=17"],
        order: "ACB",
        answer: "476",
        hint: "把第三行和第一行比一比，多出来的是哪种宝石？",
        steps: [
          "三颗宝石的和减去红宝石与蓝宝石的和，得到黄宝石是 17 − 10 = 7。",
          "从第二行求出蓝宝石是 13 − 7 = 6。",
          "回到第一行，红宝石是 10 − 6 = 4。",
        ],
      },
      {
        id: 6,
        title: "橡果工坊",
        lines: ["A×A=25", "B×A=15", "C+B=11"],
        order: "BAC",
        answer: "358",
        hint: "回想乘法口诀，哪两个相同的数字相乘等于二十五？",
        steps: ["5 × 5 = 25，所以红宝石是 5。", "蓝宝石是 15 ÷ 5 = 3。", "黄宝石是 11 − 3 = 8。"],
      },
      {
        id: 7,
        title: "藤蔓秋千",
        lines: ["B×C=24", "C×C=16", "B−A=4"],
        order: "ABC",
        answer: "264",
        hint: "先找出自己乘自己等于十六的数，再想二十四的乘法口诀。",
        steps: [
          "4 × 4 = 16，所以黄宝石是 4。",
          "蓝宝石是 24 ÷ 4 = 6。",
          "蓝宝石减去红宝石等于 4，红宝石就是 6 − 4 = 2。",
        ],
      },
      {
        id: 8,
        title: "水晶山洞",
        lines: ["B÷A=4", "C+C=18", "A+C=11"],
        order: "CAB",
        answer: "928",
        hint: "先解后两行，再把第一行的除法变成乘法。",
        steps: ["黄宝石是 18 ÷ 2 = 9。", "红宝石是 11 − 9 = 2。", "被除数等于除数乘商，蓝宝石是 2 × 4 = 8。"],
      },
      {
        id: 9,
        title: "小鹿花园",
        lines: ["(A+B)×C=21", "C×C=9", "A×C=18"],
        order: "CBA",
        answer: "316",
        hint: "先找黄宝石，再把括号里的和当成一个数来看。",
        steps: [
          "3 × 3 = 9，所以黄宝石是 3。",
          "第三行告诉我们，红宝石是 18 ÷ 3 = 6。",
          "第一行括号里的和是 21 ÷ 3 = 7，蓝宝石是 7 − 6 = 1。",
        ],
      },
      {
        id: 10,
        title: "榛果钟楼",
        lines: ["A×B=28", "A+C=12", "A−C=2"],
        order: "BCA",
        answer: "457",
        hint: "红宝石比黄宝石大，把它多出的部分从两数之和里去掉。",
        steps: [
          "从两数之和里减去相差的 2，正好剩下两颗黄宝石。",
          "黄宝石是 (12 − 2) ÷ 2 = 5。",
          "红宝石是 5 + 2 = 7。",
          "蓝宝石是 28 ÷ 7 = 4。",
        ],
      },
      {
        id: 11,
        title: "树精书屋",
        lines: ["A+B=12", "B+C=9", "C+A=15"],
        order: "ACB",
        answer: "963",
        hint: "把三行相加，看看每种宝石都出现了几次。",
        steps: [
          "三行的和是 12 + 9 + 15 = 36，每种宝石都加了两次。",
          "每种宝石各取一颗，和就是 36 ÷ 2 = 18。",
          "分别减去另外两颗的和，红宝石是 18 − 9 = 9，黄宝石是 18 − 12 = 6。",
          "蓝宝石是 18 − 15 = 3。",
        ],
      },
      {
        id: 12,
        title: "月光城堡",
        lines: ["A×B=56", "A+C=9", "B×C=16"],
        order: "BAC",
        answer: "872",
        hint: "把第一行和第三行的积相加，想想一共有多少个蓝宝石。",
        steps: [
          "第一行有红宝石那么多个蓝宝石，第三行有黄宝石那么多个蓝宝石。",
          "红宝石与黄宝石的和是 9，所以 9 个蓝宝石合起来是 56 + 16 = 72。",
          "蓝宝石是 72 ÷ 9 = 8。",
          "红宝石是 56 ÷ 8 = 7，黄宝石是 16 ÷ 8 = 2。",
        ],
      },
      {
        id: 13,
        title: "海螺沙滩",
        rule: "每行每次都加同一个数，各行加的数可以不同。",
        lines: ["2,4,6,?,10", "0,3,?,9,12", "1,?,7,10,13"],
        order: "ABC",
        answer: "864",
        hint: "用相邻的两个已知数相减，找出这一行每次加几。",
        steps: [
          "第一行，每次加 2，所以 6 + 2 = 8。",
          "第二行，每次加 3，所以 3 + 3 = 6。",
          "第三行，从 7 到 10 加了 3，所以 1 + 3 = 4。",
        ],
      },
      {
        id: 14,
        title: "海星浅滩",
        rule: "每行每次都减同一个数，各行减的数可以不同。",
        lines: ["14,11,?,5,2", "11,?,7,5,3", "?,5,4,3,2"],
        order: "ABC",
        answer: "896",
        hint: "从左往右做减法，从右往左推就要改做加法。",
        steps: [
          "第一行，每次减 3，所以 11 − 3 = 8。",
          "第二行，每次减 2，所以 11 − 2 = 9。",
          "第三行，每次减 1，往前推是 5 + 1 = 6。",
        ],
      },
      {
        id: 15,
        title: "珊瑚石桥",
        rule: "每行按固定的步长增加或减少。",
        lines: ["?,8,13,18,23", "17,13,9,?,1", "22,17,12,?,2"],
        order: "ABC",
        answer: "357",
        hint: "先看这行数是越来越大还是越来越小，再求步长。",
        steps: [
          "第一行，每次加 5，往前推是 8 − 5 = 3。",
          "第二行，每次减 4，所以 9 − 4 = 5。",
          "第三行，每次减 5，所以 12 − 5 = 7。",
        ],
      },
      {
        id: 16,
        title: "贝壳小屋",
        rule: "每行每两个数为一组，按原顺序重复。",
        lines: ["2,9,?,9,2,9", "8,3,8,?,8,3", "?,0,7,0,7,0"],
        order: "ABC",
        answer: "237",
        hint: "从问号往前或往后数两个位置，找到和它相同的数。",
        steps: [
          "第一行，重复的是 2、9，问号是这一组的第一个数 2。",
          "第二行，重复的是 8、3，问号是这一组的第二个数 3。",
          "第三行，重复的是 7、0，最前面应填 7。",
        ],
      },
      {
        id: 17,
        title: "椰林栈道",
        rule: "每行每三个数为一组，按原顺序重复。",
        lines: ["5,2,8,5,?,8", "4,1,?,4,1,6", "?,3,5,9,3,5"],
        order: "ABC",
        answer: "269",
        hint: "每行的前三个数和后三个数各为一组，对照同一个位置。",
        steps: [
          "第一行，两组的第二个数相同，填 2。",
          "第二行，两组的第三个数相同，填 6。",
          "第三行，两组的第一个数相同，填 9。",
        ],
      },
      {
        id: 18,
        title: "月牙海湾",
        rule: "每行每次都乘同一个整数，各行的乘数可以不同。",
        lines: ["1,2,?,8,16", "1,?,9,27,81", "?,10,20,40,80"],
        order: "ABC",
        answer: "435",
        hint: "用后面的数除以前面的数，找出相邻两数的倍数关系。",
        steps: [
          "第一行，每次乘 2，所以 2 × 2 = 4。",
          "第二行，每次乘 3，所以 1 × 3 = 3。",
          "第三行，每次乘 2，倒着算是 10 ÷ 2 = 5。",
        ],
      },
      {
        id: 19,
        title: "海鸥渔港",
        rule: "每行每次都除以同一个整数，各行的除数可以不同。",
        lines: ["64,32,16,?,4", "81,27,9,?,1", "96,48,24,12,?"],
        order: "ABC",
        answer: "836",
        hint: "用相邻两个已知数中较大的除以较小的，找出每次的除数。",
        steps: [
          "第一行，每次除以 2，所以 16 ÷ 2 = 8。",
          "第二行，每次除以 3，所以 9 ÷ 3 = 3。",
          "第三行，每次除以 2，所以 12 ÷ 2 = 6。",
        ],
      },
      {
        id: 20,
        title: "海风磨坊",
        rule: "每行从左到右，先加三，再减二，交替进行。",
        lines: ["1,4,2,5,?,6,4", "4,?,5,8,6,9,7", "5,8,6,9,7,10,?"],
        order: "ABC",
        answer: "378",
        hint: "每走两步就回到同一种运算，先判断问号前面该加还是该减。",
        steps: [
          "第一行，从 2 到 5 已经加了 3，接下来是 5 − 2 = 3。",
          "第二行，第一步加 3，所以 4 + 3 = 7。",
          "第三行，从 7 到 10 已经加了 3，接下来是 10 − 2 = 8。",
        ],
      },
      {
        id: 21,
        title: "海豚乐园",
        rule: "每行第一步加一，以后每步都比上一步多加一。",
        lines: ["1,2,4,?,11,16", "3,4,?,9,13,18", "?,5,7,10,14,19"],
        order: "ABC",
        answer: "764",
        hint: "把相邻数字之间的空隙当成一步，数一数走到问号是第几步。",
        steps: [
          "第一行，第三步要加 3，所以 4 + 3 = 7。",
          "第二行，第二步要加 2，所以 4 + 2 = 6。",
          "第三行，第一步加 1 后得到 5，倒着算是 5 − 1 = 4。",
        ],
      },
      {
        id: 22,
        title: "水母花园",
        rule: "每行单数位置的数依次加二，双数位置的数依次减三。",
        lines: ["2,17,4,14,6,11,?", "?,14,8,11,10,8,12", "1,11,3,8,5,?,7"],
        order: "ABC",
        answer: "865",
        hint: "隔一个数看一次，位置从左边第一格开始数。",
        steps: [
          "第一行，第七格是单数位置，比第五格多 2，填 6 + 2 = 8。",
          "第二行，第一格是单数位置，比第三格少 2，填 8 − 2 = 6。",
          "第三行，第六格是双数位置，比第四格少 3，填 8 − 3 = 5。",
        ],
      },
      {
        id: 23,
        title: "蓝鲸灯塔",
        rule: "每行从第三个数起，每个数都是前两个数的和。",
        lines: ["1,2,3,?,8,13", "2,?,6,10,16,26", "3,6,?,15,24,39"],
        order: "ABC",
        answer: "549",
        hint: "问号在第二格时，可以从第三格减去第一格。",
        steps: [
          "第一行，前两个数是 2 和 3，所以 2 + 3 = 5。",
          "第二行，前两格相加得到 6，去掉第一格的 2，得到 6 − 2 = 4。",
          "第三行，前两个数是 3 和 6，所以 3 + 6 = 9。",
        ],
      },
      {
        id: 24,
        title: "风帆秘岛",
        rule: "每行从左到右，先乘二，再加一，交替进行。",
        lines: ["?,10,11,22,23,46", "1,2,3,6,?,14", "3,?,7,14,15,30"],
        order: "ABC",
        answer: "576",
        hint: "把乘二和加一看成一组，倒推第一步时要除以二。",
        steps: [
          "第一行，第一个数乘 2 得到 10，所以 10 ÷ 2 = 5。",
          "第二行，从 3 到 6 已经乘了 2，接下来是 6 + 1 = 7。",
          "第三行，第一步乘 2，所以 3 × 2 = 6。",
        ],
      },
      {
        id: 25,
        title: "萤火森林",
        lines: ["百位是3", "十位比百位大2", "个位比十位大2"],
        answer: "357",
        hint: "从百位出发，每向右一格就加一次。",
        steps: ["百位是 3。", "十位是 3＋2＝5。", "个位是 5＋2＝7。"],
      },
      {
        id: 26,
        title: "星砂海滩",
        lines: ["百位是6", "个位比百位小2", "十位比百位小6"],
        answer: "604",
        hint: "别忘了，十位也可以填零。",
        steps: [
          "百位是 6，个位是 6－2＝4。",
          "十位是 6－6＝0。",
          "按百位、十位、个位排列，中间的 0 不能省略。",
        ],
      },
      {
        id: 27,
        title: "月牙花园",
        lines: ["个位是4", "十位是个位的一半", "百位是个位的2倍"],
        answer: "824",
        hint: "两个条件都用到了个位，先把个位记在最右边。",
        steps: ["个位是 4。", "把 4 平分成两份，十位就是 4÷2＝2。", "百位是两个 4，即 4×2＝8。"],
      },
      {
        id: 28,
        title: "水晶山谷",
        lines: ["十位是6", "百位和个位相同", "三个数字的和是12"],
        answer: "363",
        hint: "先从总和里拿走中间的数字，剩下的分成相同的两份。",
        steps: ["十位是 6，百位与个位的和是 12－6＝6。", "这两个数字相同，所以各是 6÷2＝3。"],
      },
      {
        id: 29,
        title: "精灵树屋",
        lines: ["百位是最小的非零偶数", "十位是百位的3倍", "十位减百位等于个位"],
        answer: "264",
        hint: "从一开始往上数，找到第一个能被二整除的数字。",
        steps: [
          "0 不能放在百位。最小的非零偶数是 2。",
          "十位是 2×3＝6。",
          "用十位减百位，个位就是 6－2＝4。",
        ],
      },
      {
        id: 30,
        title: "落星古堡",
        lines: ["十位是8", "百位加个位等于十位", "百位比个位大2"],
        answer: "583",
        hint: "把百位多出的部分拿走，剩下的就是两个相同的数。",
        steps: [
          "百位和个位加起来是 8。",
          "从百位拿走 2，两边就一样多了，合起来是 8－2＝6。",
          "个位是 6÷2＝3，百位是 3＋2＝5。",
        ],
      },
      {
        id: 31,
        title: "彩虹拱桥",
        lines: ["十位比百位大2", "个位比十位大2", "三个数字的和是18"],
        answer: "468",
        hint: "试着把最大的数字分一点给最小的数字，让它们都和十位一样大。",
        steps: [
          "百位比十位少 2，个位比十位多 2。",
          "从个位拿 2 给百位，三个数字就一样大了，总和仍是 18。",
          "十位是 18÷3＝6。还原后，百位是 4，个位是 8。",
        ],
      },
      {
        id: 32,
        title: "雪松秘境",
        lines: ["百位是个位的2倍", "十位比个位小3", "三个数字的和是13"],
        answer: "814",
        hint: "给十位补上它少的部分，再数一数总和里有几个个位。",
        steps: [
          "十位加 3 就与个位相同，此时总和变为 13＋3＝16。",
          "百位相当于两个个位，补过的十位和个位各算一份，一共四份。",
          "个位是 16÷4＝4。百位是 8，十位是 4－3＝1。",
        ],
      },
      {
        id: 33,
        title: "珊瑚王国",
        lines: ["十位是9以内最大的奇数", "百位和十位相差2", "百位和个位的和是9"],
        answer: "792",
        hint: "每一位只能填零到九中的一个数字，不能填两位数。",
        steps: [
          "0 到 9 中最大的奇数是 9，所以十位是 9。",
          "与 9 相差 2 的数有 7 和 11。百位只能放一个数字，选 7。",
          "百位加个位是 9，所以个位是 9－7＝2。",
        ],
      },
      {
        id: 34,
        title: "云端灯塔",
        lines: ["十位是百位的一半", "百位加十位等于个位", "个位是大于5的偶数"],
        answer: "426",
        hint: "个位是十位的几倍？想想哪些偶数能平均分成这么多份。",
        steps: [
          "百位是十位的 2 倍，所以个位是十位的 3 倍。",
          "大于 5 的偶数数字只有 6 和 8。其中只有 6 能被 3 整除。",
          "个位是 6，十位是 6÷3＝2，百位是 2×2＝4。",
        ],
      },
      {
        id: 35,
        title: "魔镜宫殿",
        lines: ["百位和十位的和是11", "十位和个位的和是9", "三个数字的和是15"],
        answer: "654",
        hint: "从三个数字的和里减去任意两个数字的和，就能找到剩下的数字。",
        steps: [
          "从总和里减去百位和十位，得到个位 15－11＝4。",
          "从总和里减去十位和个位，得到百位 15－9＝6。",
          "十位是 11－6＝5。检查一下，5＋4＝9。",
        ],
      },
      {
        id: 36,
        title: "金羽宝库",
        lines: ["百位是奇数", "十位是百位的2倍", "个位比十位大1", "三个数字的和大于10"],
        answer: "367",
        hint: "先排除那些翻倍以后放不进十位的奇数，再试剩下的数。",
        steps: [
          "百位若是 5 或更大的奇数，翻倍后就不是一位数了。百位只可能是 1 或 3。",
          "若百位是 1，十位是 2，个位是 3，总和只有 6，不符合条件。",
          "若百位是 3，则十位是 6，个位是 7。和为 16，符合全部条件。",
        ],
      },
      {
        id: 37,
        title: "松果小径",
        lines: ["391|0|0", "439|1|0", "329|1|0", "318|1|0"],
        answer: "428",
        hint: "先划掉完全没有猜中的那一行里的三个数字。",
        steps: [
          "第一行说明 3、9、1 都不在密码里。",
          "第二行去掉 3 和 9，只剩 4。它的位置也对，所以 4 在第一位。",
          "第三行只剩 2，确定第二位。第四行只剩 8，确定第三位。",
        ],
      },
      {
        id: 38,
        title: "泡泡水湾",
        lines: ["214|0|0", "831|0|0", "850|0|2", "702|0|2"],
        answer: "075",
        hint: "有两行一个数字也没对，先把这些数字全部排除。",
        steps: [
          "前两行排除 2、1、4、8、3。",
          "第三行只剩 5、0，第四行只剩 7、0，它们都在密码里，但位置都错。",
          "0 在第三行的末位、第四行的中间都不对，只能放第一位。",
          "第三行说明 5 不在中间，所以 5 放第三位，7 放第二位。",
        ],
      },
      {
        id: 39,
        title: "云朵牧场",
        lines: ["257|0|0", "736|1|1", "172|0|1", "357|0|1"],
        answer: "631",
        hint: "先用全错的线索，看看两个位置错误的数字都不能放哪一位。",
        steps: [
          "第一行排除 2、5、7。第三行只剩 1，第四行只剩 3，两个都存在且都不在第一位。",
          "第二行的 7 被排除，其余两个数字 3、6 都存在。",
          "3 和 1 都不能排第一，第一位必定是 6。",
          "第二行中 6 的位置错，所以位置对的是 3。第二位放 3，第三位放 1。",
        ],
      },
      {
        id: 40,
        title: "星光车站",
        lines: ["190|0|0", "156|1|0", "158|0|1", "491|0|1"],
        answer: "846",
        hint: "同一个数字在两行的同一位置，一行只有位置对的，一行只有位置错的。",
        steps: [
          "第一行排除 1、9、0。",
          "第二、三行的 5 都在中间。第二行猜中的数字位置对，第三行猜中的位置错，所以 5 不可能出现。",
          "第二行剩下的 6 在第三位，第三行剩下的 8 在密码里。",
          "第四行只剩 4，位置错，不能排第一。它只能在第二位，8 就在第一位。",
        ],
      },
      {
        id: 41,
        title: "风铃木屋",
        lines: ["340|0|0", "537|1|0", "917|0|1", "920|0|2"],
        answer: "592",
        hint: "从最后一行找出两个一定存在的数字，再回头看第三行。",
        steps: [
          "第一行排除 3、4、0。最后一行的 9、2 都存在，9 不排第一，2 不排第二。",
          "第三行只猜中一个数字，就是 9，所以 1 和 7 都不存在。",
          "第二行只剩 5，位置也对，第一位放 5。",
          "2 不能排第二，只能排第三。9 在第二位。",
        ],
      },
      {
        id: 42,
        title: "琥珀城门",
        lines: ["953|0|0", "459|0|1", "529|0|1", "710|0|1", "803|1|0"],
        answer: "204",
        hint: "先找出两个肯定存在的数字，再看第四行和第五行共有哪个数字。",
        steps: [
          "第一行排除 9、5、3。第二行只剩 4，第三行只剩 2，所以 4 和 2 都存在。",
          "第四行的 7、1、0 都与 2、4 不同，其中有一个正是缺少的数字。",
          "第五行的 8、0、3 中也有一个是缺少的数字。两行共有的只有 0，且第五行说位置对，所以 0 在中间。",
          "第二行说明 4 不在第一位，它只能在第三位。2 排第一。",
        ],
      },
      {
        id: 43,
        title: "紫藤长廊",
        lines: ["529|1|0", "523|0|1", "426|0|1", "431|0|1"],
        answer: "369",
        hint: "没有全错的线索时，找一找前两行位置相同、结果却不同的数字。",
        steps: [
          "第一行只猜中一位且位置对，第二行也只猜中一位但位置错。两行摆法相同的 5 和 2 都不可能出现。",
          "所以第一行的 9 在第三位，第二行的 3 存在但不排第三。",
          "第四行猜中的就是 3，排除 4、1。3 在这里也放错了，不能排第二，只能排第一。",
          "第三行去掉 4 和 2，只剩 6，放在中间。",
        ],
      },
      {
        id: 44,
        title: "翡翠湖畔",
        lines: ["567|0|1", "507|0|2", "167|0|2", "038|0|1"],
        answer: "710",
        hint: "前两行只换了一个数字，猜中的个数却增加了一个。",
        steps: [
          "第一行到第二行把 6 换成 0，猜中数从一个变成两个，说明 6 不存在，0 存在。",
          "第三行去掉 6，剩下的 1 和 7 都存在，1 不在第一位。",
          "第二行说明 0 不在中间，第四行说明 0 不在第一位。所以 0 在第三位。",
          "1 不能排第一，只能排第二，第一位是 7。",
        ],
      },
      {
        id: 45,
        title: "雾隐山巅",
        lines: ["279|0|0", "107|0|1", "932|0|1", "960|0|1", "918|0|1"],
        answer: "083",
        hint: "如果某个数字出现后会让三个数字都不能排中间，就要排除它。",
        steps: [
          "第一行排除 2、7、9。第三行只剩 3，说明 3 在密码里，但不在中间。",
          "假设 1 存在。第二行便排除了 0，第四行就只剩 6。这样 1、3、6 都存在。",
          "可是第二、三、四行把 1、3、6 放在中间都不对，没有数字能放中间。于是 1 不存在。",
          "第二行和第五行分别留下 0 和 8。第二、四行说明 0 不能排第二或第三，只能排第一。",
          "3 不排第二，就排第三。8 在中间。",
        ],
      },
      {
        id: 46,
        title: "彩石迷宫",
        lines: ["960|1|0", "350|1|0", "702|0|1", "978|1|1"],
        answer: "957",
        hint: "假设前两行末尾相同的数字存在，看看最后一行还能猜中几个。",
        steps: [
          "若 0 存在，前两行都只有它猜对，9、6、3、5 都不存在。第三行也只能猜中 0，所以 7 不存在。",
          "这样最后一行只可能有 8，达不到两个数字猜对。可见 0 不存在。",
          "若第一行是 6 在中间，第二行就只能是 3 在第一位。只剩一位，放不下最后一行猜中的两个数字。",
          "所以第一行是 9 在第一位。第二行的 3 不能排第一，只能是 5 排第二。",
          "第三行只猜中一个数字且位置错。若为 2 就恰好在第三位，矛盾。因此是 7，排在第三位。",
        ],
      },
      {
        id: 47,
        title: "秘银王座",
        lines: ["985|0|0", "674|0|1", "536|1|0", "642|0|2", "205|0|1"],
        answer: "126",
        hint: "第三行的两个候选数字中，先假设中间的那个位置正确。",
        steps: [
          "第一行排除 9、8、5。第三行只有 3 在中间或 6 在末尾两种可能。",
          "若 3 在中间，6 就不存在。第四行只剩 4、2，2 不能排第三。第五行说明 2 也不能排第一。",
          "这时 2 只能排中间，却被 3 占了。所以 3 不存在，第三位是 6。",
          "第二行猜中的就是 6，排除 7 和 4。第四行的另一个数字是 2。它不能排第三或第一，只能排第二。",
          "第五行猜中的就是 2，排除 0。划掉所有排除的数字，除 2、6 外只剩 1，放第一位。",
        ],
      },
      {
        id: 48,
        title: "星辰宝岛",
        lines: ["850|0|1", "329|0|1", "043|0|1", "540|0|1", "205|0|1"],
        answer: "482",
        hint: "每行猜中的数字位置都错。哪个数字的三个位置都试过了？",
        steps: [
          "0 在第一行排第三，第三行排第一，第五行排第二。三个位置都不对，排除 0。",
          "5 在第一行排第二，第四行排第一，第五行排第三。也没有位置可放，排除 5。",
          "第一、四、五行依次只剩 8、4、2，它们就是要找的三个数字。",
          "第五行和第二行说明 2 不排第一或第二，它只能排第三。",
          "第一行的 8 不能排第一，所以 8 在中间，4 在第一位。",
        ],
      },
    ],
    J = ["图形算式", "规律密码", "数字谜语", "排除推理"],
    B = (t) => String(t).padStart(2, "0"),
    A = (t) => Q[t] || "./art/" + t + ".webp",
    D = (t) => Q[t] || "./audio/" + t + ".mp3",
    R = "math-fox-1",
    o = {
      sound: true,
      index: 0,
      scores: Array(48).fill(0),
      wrong: [],
    };
  var P;
  try {
    const t = JSON.parse(localStorage.getItem(R));
    t &&
      G[t.index] &&
      ((P = t.scores) == null ? undefined : P.length) === 48 &&
      Array.isArray(t.wrong) &&
      Object.assign(o, t);
  } catch {}
  function it() {
    try {
      localStorage.setItem(R, JSON.stringify(o));
    } catch {}
  }
  const M = r("#pop"),
    S = new Audio(),
    K = new Audio();
  let y = false,
    k,
    d,
    u,
    f,
    c,
    Y,
    I,
    T,
    b,
    m = false,
    p,
    j = false;
  function h(t) {
    !o.sound || y || ((S.volume = t === "tap" ? 0.32 : 0.57), (S.src = D(t)), S.play().catch(() => {}));
  }
  function O() {
    r("#read").innerHTML = l(y ? "stop" : "sound") + (y ? "停止" : "读题");
    r("#read").setAttribute("aria-pressed", y);
  }
  function L() {
    y && ((y = false), K.pause(), O());
  }
  function lt() {
    if (y) {
      L();
      return;
    }
    S.pause();
    y = true;
    O();
    K.src = D("q" + B(p + 1));
    K.play().catch(() => {
      y && (L(), v("暂时无法朗读，请检查音频文件。"));
    });
  }
  K.onended = L;
  document.addEventListener("visibilitychange", () => {
    document.hidden && (L(), S.pause());
  });
  function v(t = "", e = 2300) {
    clearTimeout(k);
    r("#toast").textContent = t;
    r("#toast").classList.toggle("visible", !!t);
    t && (k = setTimeout(() => v(), e));
  }
  function V() {
    const t = r("#badge");
    t.hidden = !o.wrong.length;
    t.textContent = o.wrong.length;
    r("#progress").textContent = o.scores.filter(Boolean).length + "/48";
    r("#sound").innerHTML = l(o.sound ? "sound" : "mute");
    r("#sound").setAttribute("aria-pressed", o.sound);
    r("#sound").title = o.sound ? "关闭音效" : "开启音效";
    it();
  }
  const $ = (t) =>
      `<img class="gem" alt="${
        {
          A: "红宝石",
          B: "蓝宝石",
          C: "黄宝石",
        }[t]
      }" src="${A(
        {
          A: "ruby",
          B: "sapphire",
          C: "amber",
        }[t],
      )}">`,
    ct = (t) => t.replace(/\d+/g, (e) => "<b>" + e + "</b>");
  function _() {
    const t = ["①", "②", "③", "④"];
    return u === 3
      ? `<div class="matrix"><div class="cols"><span>试猜</span><span>数字位置都对</span><span>数字对位置错</span></div>${d.lines
          .map((e) => {
            const [s, n, a] = e.split("|");
            return `<div class="cols"><strong>${s}</strong><b>${n}</b><b>${a}</b></div>`;
          })
          .join("")}</div>`
      : d.lines
          .map((e, s) => {
            let n;
            u === 0 &&
              (n = e
                .match(/[ABC]|\d+|./g)
                .map((i) =>
                  /[ABC]/.test(i) ? $(i) : `<span class="${/\d/.test(i) ? "n" : "op"}">${i}</span>`,
                )
                .join(""));
            u === 1 &&
              (n = e
                .split(",")
                .map((i) => `<b class="${i === "?" ? "question" : ""}">${i}</b>`)
                .join(""));
            u === 2 && (n = `<span>${ct(e)}</span>`);
            return `<div class="clue ${u === 0 && e.replace(/\d+/g, "0").length > 5 ? "compact" : ""}"><em>${t[s]}</em><div class="expression">${n}</div></div>`;
          })
          .join("");
  }
  function dt() {
    return u === 3
      ? `<div class="cross"><span>点数字划掉或恢复</span><div>${Array.from(
          {
            length: 10,
          },
          (e, s) => `<button data-act="cross" aria-pressed="false">${s}</button>`,
        ).join("")}</div></div>`
      : `<span>密码顺序</span><div>${(u === 0 ? [...d.order].map($) : u === 1 ? ["第 1 行", "第 2 行", "第 3 行"] : ["百位", "十位", "个位"]).join(l("arrow"))}</div>`;
  }
  const ut = [
    "相同的宝石代表相同的数字，算一算吧！",
    "",
    "找出一个三位数，数字可以重复。",
    "三个数字都不同，第一位可以是 0。",
  ];
  function g(t, e = false) {
    L();
    v();
    M.close();
    p = t;
    d = G[t];
    u = Math.floor(t / 12);
    m = e;
    e || (o.index = t);
    Y = 0;
    T = I = b = false;
    r("#paper").dataset.kind = u;
    r("#number").textContent = "第 " + B(d.id) + " 关";
    r("#title").textContent = d.title;
    r("#rule").textContent = d.rule || ut[u];
    r("#puzzle").innerHTML = _();
    r("#order").innerHTML = dt();
    r("#skip").innerHTML = (m ? "退出重练" : t === 47 ? "看地图" : "跳过") + l("arrow");
    O();
    V();
    gt();
    N();
    window.scrollTo(0, 0);
  }
  r("#keys").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
    .map((t) => `<button data-act="key" data-v="${t}">${t}</button>`)
    .join("");
  function H() {
    X("#puzzle .recheck").forEach((t) => t.classList.remove("recheck"));
    r("#slots").classList.toggle("failed", j);
    r("#slots").classList.toggle("solved", b);
    r("#slots").innerHTML = f
      .map(
        (t, e) =>
          `<button class="slot ${t === "" ? "empty" : ""} ${c === e && !b ? "current" : ""}" data-act="slot" data-v="${e}" aria-label="第${e + 1}位 ${t || "空"}">${t || "?"}</button>`,
      )
      .join("");
    r("#clear").textContent = b ? "重玩" : "清空";
    r("#unlock").innerHTML = b ? l("check") + "查看成果" : l("unlock") + "开启宝箱";
  }
  function N() {
    c = 0;
    f = ["", "", ""];
    j = false;
    H();
  }
  function tt(t) {
    if (b) {
      Z();
      return;
    }
    if ((j && N(), c === 3)) {
      v("想修改哪一位？点一下对应的格子。");
      return;
    }
    f[c] = String(t);
    c = f.indexOf("", c + 1);
    c < 0 && (c = f.indexOf(""));
    c < 0 && (c = 3);
    H();
    h("tap");
  }
  function q(t) {
    b || ((c = t), (j = false), H(), h("tap"));
  }
  function et() {
    b || ((c === 3 || !f[c]) && (c = Math.max(0, c - 1)), (f[c] = ""), (j = false), H(), h("erase"));
  }
  function nt() {
    o.wrong.includes(p) || o.wrong.push(p);
    V();
  }
  function ft() {
    if (u === 0) {
      const t = {};
      [...d.order].forEach((s, n) => (t[s] = Number(f[n])));
      const e = (s) => {
        let n = s.replace(/\(([^()]+)\)/g, (W, C) => String(e(C)));
        const a = n.search(/[+−]/);
        if (a >= 0) return e(n.slice(0, a)) + (n[a] === "+" ? 1 : -1) * e(n.slice(a + 1));
        const i = n.search(/[×÷]/);
        return i >= 0
          ? n[i] === "×"
            ? e(n.slice(0, i)) * e(n.slice(i + 1))
            : e(n.slice(0, i)) / e(n.slice(i + 1))
          : (t[n] ?? Number(n));
      };
      return d.lines.findIndex((s) => {
        const [n, a] = s.split("=");
        return e(n) !== Number(a);
      });
    }
    return u === 1
      ? f.findIndex((t, e) => t !== d.answer[e])
      : u === 3
        ? d.lines.findIndex((t) => {
            const [e, s, n] = t.split("|");
            let a = 0,
              i = 0;
            f.forEach((W, C) => {
              e.includes(W) && a++;
              e[C] === W && i++;
            });
            return +s !== i || Number(n) !== a - i;
          })
        : -1;
  }
  function pt() {
    if (u === 2)
      return f[0] === "0"
        ? "三位数的百位不能是 0，再试一次。"
        : "再核对一下" + ["百位", "十位", "个位"][f.findIndex((n, a) => n !== d.answer[a])] + "的数字吧！";
    if (u === 3 && new Set(f).size !== 3) return "这关的三个数字不能重复哦！";
    const t = ft(),
      e = X(u === 3 ? "#puzzle .matrix .cols:not(:first-child)" : "#puzzle .clue")[t];
    return e
      ? (e.classList.add("recheck"), "第 " + (t + 1) + " 行还对不上，再检查一下吧！")
      : "再检查一下密码顺序吧！";
  }
  function at() {
    var t, e;
    if (b) {
      Z();
      return;
    }
    if (f.includes("")) {
      c = f.indexOf("");
      H();
      v("还差 " + f.filter((s) => !s).length + " 位，填好再开箱吧！");
      return;
    }
    if (f.join("") !== d.answer) {
      j = true;
      Y++;
      nt();
      c = 3;
      H();
      h("no");
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
        (e = (t = r("#slots")).animate) == null ||
        e.call(
          t,
          [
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
            duration: 160,
            iterations: 2,
          },
        );
      v(pt(), 2800);
      return;
    }
    b = true;
    H();
    o.scores[p] = Math.max(o.scores[p], st());
    !I && !T && !Y && (o.wrong = o.wrong.filter((s) => s !== p));
    V();
    h(d.id % 12 === 0 ? "win" : "yes");
    Z();
  }
  const st = () => (T ? 1 : I || Y ? 2 : 3);
  function x(t, e, s = "") {
    L();
    v();
    M.className = s;
    M.innerHTML = `<div class="popbar"><h2 id="popTitle">${t}</h2><button data-act="close" aria-label="关闭" class="close">${l("close")}</button></div>${e}`;
    M.open || M.showModal();
    M.scrollTop = 0;
  }
  function ot() {
    return `<ol class="steps">${d.steps.map((t, e) => `<li><b>${e + 1}</b><span>${t}</span></li>`).join("")}</ol>`;
  }
  function ht() {
    b || (I = true);
    h("hint");
    x(
      l("bulb") + "破译提示",
      `<p class="advice">${d.hint}</p><button class="gold" data-act="close">我再试试</button>
 <button class="plain" data-act="answer">查看完整解析${l("arrow")}</button>
 ${b ? "" : '<p class="detail">提前查看完整解析，这一关会加入错题本。</p>'}`,
    );
  }
  function bt() {
    b || ((T = true), nt());
    x(
      "第 " + B(d.id) + " 关 · 解析",
      ot() +
        `<div class="result">正确密码 <strong>${d.answer}</strong></div><button data-act="close" class="gold">返回关卡</button>`,
    );
  }
  function Z() {
    const t = o.scores.filter(Boolean).length,
      e = p === 47;
    x(
      m ? "重练成功" : t === 48 ? "全关卡通关！" : "宝箱打开啦！",
      `<div class="reward"><b>${[0, 1, 2].map((n) => (n < st() ? l("star") : `<span>${l("star")}</span>`)).join("")}</b><img alt="打开的宝箱" src="${A("chest")}"></div>
 <div class="result">密码正确 <strong>${d.answer}</strong></div>
 ${ot()}
 ${o.wrong.includes(p) ? '<p class="detail">已收进错题本，独立答对即可移出。</p>' : ""}
 <button class="gold" data-act="next">${m ? "返回错题本" : e ? "关卡地图" : "下一关"}${l("arrow")}</button>
 <button data-act="retry" class="plain">${l("reset")}再练一次</button>`,
      "success",
    );
  }
  function E() {
    x(
      l("map") + "关卡地图",
      `<p class="summary">已开启 ${o.scores.filter(Boolean).length} / 48 个宝箱　${l("star")} ${o.scores.reduce((t, e) => t + e, 0)} / 144</p>
 <div class="maplist">${J.map(
   (
     t,
     e,
   ) => `<section><h3><b>${B(e + 1)}</b>${t}<small>${o.scores.slice(e * 12, e * 12 + 12).filter(Boolean).length} / 12</small></h3>
 <div>${Array.from(
   {
     length: 12,
   },
   (s, n) => {
     let a = e * 12 + n,
       i = o.scores[a];
     return `<button data-act="choose" data-v="${a}" class="${i ? "passed" : ""} ${p === a ? "selected" : ""}" title="${G[a].title}" aria-label="第${a + 1}关，${G[a].title}，${i}星">${B(a + 1)}${i ? `<span>${l("star").repeat(i)}</span>` : ""}</button>`;
   },
 ).join("")}</div></section>`,
 ).join("")}</div>`,
      "map",
    );
  }
  function U() {
    const t = o.wrong;
    x(
      l("book") + "错题本",
      t.length
        ? `<p>共 ${t.length} 关。独立答对一次，就可以把这一关移出错题本。</p><div class="mistakes">${t.map((e) => `<button data-act="review" data-v="${e}"><b>${B(e + 1)}</b>${G[e].title}<span>${J[Math.floor(e / 12)]}</span>${l("arrow")}</button>`).join("")}</div><button class="gold" data-act="review" data-v="${t[0]}">开始重练</button>`
        : `<p class="advice">目前没有错题。答错或提前看完整解析的关卡会放在这里。</p><button data-act="${m ? "leave" : "close"}" class="gold">继续闯关</button>`,
    );
  }
  function Mt() {
    x(
      "怎么玩",
      `<div class="guide">
 <h3>${l("map")}选一关</h3><p>点「关卡地图」就能任选一关。前两章是图形算式和找规律，后两章需要根据线索推理。</p>
 <h3>${l("unlock")}解开三位密码</h3><p>点「读题」听线索。按题目要求从左到右输入三位数字，点格子可以改数字。输入完成后点「开启宝箱」。电脑上也可以用数字键、退格键和回车键。</p>
 <h3>${l("write")}排除推理</h3><p>最后一章的两列数字分别表示位置正确和位置错误的个数，两列都没计入的数字就不在密码中。比如试猜 123，两列是 1 和 0，就只有一个数字猜对，位置也对。可以点选下方数字划掉或恢复。</p>
 <h3>${l("star")}收集星星</h3><p>独立一次答对得 3 星，答错后改对或使用提示得 2 星，看过完整解析再答对得 1 星。每关记录最高星数。独立答对可以移出错题本。</p>
 <p class="detail">进度保存在当前浏览器。音效开关和读题按钮可以分别使用。</p>
 </div><button data-act="close" class="gold">明白了</button>`,
    );
  }
  let w = [];
  function gt() {
    w = [];
  }
  function vt() {
    h("pencil");
    x(
      l("write") + "草稿纸",
      `<div class="copy" data-kind="${u}"><p>${r("#rule").textContent}</p>${_()}</div>
 <canvas id="draft" aria-label="在这里用手指或鼠标写字"></canvas>
 <div class="tools"><button data-act="undo">${l("reset")}撤销</button><button data-act="wipe">清空</button><button data-act="close">写好了</button></div>`,
      "note",
    );
    const t = r("#draft");
    t.width = 1280;
    t.height = Math.round((t.width * t.clientHeight) / t.clientWidth);
    let e = null;
    const s = (n) => {
      const a = t.getBoundingClientRect();
      return [(n.clientX - a.x) / a.width, (n.clientY - a.y) / a.height];
    };
    t.onpointerdown = (n) => {
      e !== null || n.button !== 0 || ((e = n.pointerId), t.setPointerCapture(e), w.push([s(n)]), F());
    };
    t.onpointermove = (n) => {
      var a;
      e === n.pointerId && ((a = w[w.length - 1]) == null || a.push(s(n)), F());
    };
    t.onlostpointercapture = () => {
      e = null;
    };
    F();
  }
  function F() {
    const t = r("#draft"),
      e = t.getContext("2d"),
      s = t.width,
      n = t.height;
    e.clearRect(0, 0, s, n);
    e.lineWidth = 7;
    e.lineCap = "round";
    e.lineJoin = "round";
    e.strokeStyle = "#0d5a62";
    for (const a of w) {
      e.beginPath();
      e.moveTo(a[0][0] * s + 0.1, a[0][1] * n);
      for (const [i, W] of a) e.lineTo(i * s, W * n);
      e.stroke();
    }
  }
  const z = {
    map: E,
    book: U,
    read: lt,
    help: Mt,
    notes: vt,
    hint: ht,
    answer: bt,
    submit: at,
    key: tt,
    del: et,
    slot: q,
    close() {
      M.close();
    },
    undo() {
      w.pop();
      F();
    },
    wipe() {
      w = [];
      F();
    },
    sound() {
      o.sound = !o.sound;
      S.pause();
      V();
      h("tap");
      v(o.sound ? "已开启音效" : "已关闭音效，仍可点读题");
    },
    choose(t) {
      g(t);
      h("open");
    },
    review(t) {
      g(t, true);
      h("open");
    },
    leave() {
      g(o.index);
    },
    clear() {
      if (b) {
        g(p, m);
        return;
      }
      N();
      h("erase");
    },
    cross(t, e) {
      e.setAttribute("aria-pressed", e.getAttribute("aria-pressed") !== "true");
      h("tap");
    },
    retry() {
      g(p, m);
      h("open");
    },
    skip() {
      m ? g(o.index) : p === 47 ? E() : g(p + 1);
      h("open");
    },
    next() {
      m ? (o.wrong.length ? U() : g(o.index)) : p === 47 ? E() : g(p + 1);
      h("open");
    },
  };
  document.addEventListener("click", (t) => {
    var n;
    if (t.target === M && t.clientX) {
      const a = M.getBoundingClientRect();
      (t.clientX < a.left || t.clientX > a.right || t.clientY < a.top || t.clientY > a.bottom) && M.close();
    }
    const e = t.target.closest("button[data-act]");
    if (!e || e.disabled) return;
    v();
    const s = e.dataset.act;
    ["read", "key", "slot", "del", "clear", "cross"].includes(s) || L();
    (n = z[s]) == null || n.call(z, Number(e.dataset.v), e);
  });
  document.addEventListener("keydown", (t) => {
    var s;
    if (M.open || t.altKey || t.ctrlKey || t.metaKey) return;
    const e = t.key;
    (!["Backspace", "Delete", "Enter", "ArrowLeft", "ArrowRight"].includes(e) && !/^\d$/.test(e)) ||
      (e === "Enter" && t.target.closest("button")) ||
      (t.preventDefault(),
      v(),
      (s = t.target.closest("button")) == null || s.blur(),
      /^\d$/.test(e)
        ? tt(e)
        : e === "Backspace"
          ? et()
          : e === "Delete"
            ? z.clear()
            : e === "ArrowLeft"
              ? q(Math.max(0, c - 1))
              : e === "ArrowRight"
                ? q(Math.min(2, c + 1))
                : t.repeat || (L(), at()));
  });
  g(o.index);
})();
