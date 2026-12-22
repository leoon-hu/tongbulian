(() => {
  const Te = {
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    book: '<path d="M3 4.5Q7 3 12 6q5-3 9-1.5v15Q16 18 12 21q-5-3-9-1.5zM12 6v15"/>',
    bulb: '<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4M12 17v-6l2-2m-2 2-2-2"/>',
    sound:
      '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor" stroke-width="1.4"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    muted:
      '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor" stroke-width="1.4"/><path d="m16 10 5 5m0-5-5 5"/>',
    help: '<circle cx="12" cy="12" r="9.4"/><path d="M9.3 9a2.8 2.8 0 1 1 4.2 2.35Q12 12.1 12 13.6M12 17h.01"/>',
    folder:
      '<path d="M2 18.5v-13A1.5 1.5 0 0 1 3.5 4H9l2 2h8c1 0 1.5.5 1.5 1.5V10H6L3 20Z" fill="#ffcb4d"/><path d="M3 20h16l3-10H6z" fill="#ffe094"/>',
    star: '<path d="m12 1.2 3.25 6.63 7.3 1.05-5.28 5.16 1.26 7.26L12 17.86l-6.53 3.45 1.26-7.26L1.45 8.9l7.3-1.05Z" fill="#ffca36" stroke="#d48b16" stroke-width="1.6"/><path d="m7 10 3-.5L12 6" stroke="#fff6bf" stroke-width="1.6"/>',
    tick: '<path d="M4 12l5 5L20 6" stroke-width="3"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    pause: '<path d="M8 5V19M16 5V19" stroke-width="4"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v1"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    go: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    replay: '<path d="M4 9a8.5 8.5 0 1 1 0 6M4 4v5h5"/>',
    pencil: '<path d="m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4"/>',
    group:
      '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a7 6 0 0 1 14 0v1M16 4a4 4 0 0 1 0 8m3 3q3 1 3 6"/>',
    hand: '<path d="M8 13V5a2 2 0 0 1 4 0v6a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4q0 6-7 6c-5 0-6-3-10-8q1-4 5-1Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
    badge:
      '<circle cx="12" cy="9" r="7" fill="#ffdc75"/><path d="M8 15l-2 7 6-3 6 3-2-7M10 9l1.5 1.5L14 8"/>',
    check: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7 12 3 3 6-6"/>',
    photo:
      '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m4 18 6-6 4 4 3-3 4 5"/><circle cx="15" cy="9" r="1"/>',
  };
  function d(e, t = 20) {
    return (
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.05" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      Te[e] +
      "</svg>"
    );
  }
  function P(e) {
    const t = {
      glass:
        '<g transform="rotate(-7 19 19)"><path d="M24 24l9 9" stroke-width="8"/><path d="M26 26l7 7" stroke="#ffb42b" stroke-width="3.5"/><circle cx="16" cy="16" r="12.5" fill="#ffcf53"/><circle cx="16" cy="16" r="8.6" fill="#bfecff"/><path d="M11 15q1-4 5-4" stroke="white" stroke-width="3"/></g>',
      people:
        '<rect x="8" y="7" rx="4" width="26" height="25" fill="#ffbd4b" transform="rotate(9 22 19)"/><g transform="rotate(-7 16 21)"><rect x="3" y="5" rx="4" width="25" height="29" fill="#fffdf4"/><circle cx="15.5" cy="15" r="5" fill="#89c3ff"/><path d="M7 29a8.5 7 0 0 1 17 0Z" fill="#5597f7"/></g>',
      bulb: '<path d="M16 28h8v-5c0-3 6-4 6-11C30 0 10 0 10 12c0 7 6 8 6 11Z" fill="#ffcd3b"/><path d="M15 25h10v5l-2 4h-6l-2-4Z" fill="#ed9140"/><path stroke="#ffb227" d="M4 12h2m28 0h2M6 3l1 2m26 0 1-2M6 21l2-2m24 0 2 2"/><path d="M20 25v-9l-3-3m3 3 3-3"/>',
      seal: '<g transform="rotate(-9 20 20)"><rect x="2" y="8" width="36" height="25" rx="4" fill="#ffcc63"/><path d="M4 31l13-12h6l13 12" fill="#ffe297"/><path d="M3 10l17 13 17-13" fill="#fff2bd"/><circle cx="20" cy="22" r="5" fill="#f17256"/><path d="M19 21h1" stroke="#fff3cb"/></g>',
    }[e];
    return (
      '<svg class="art ' +
      e +
      '" aria-hidden="true" width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="#253a59" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
      t +
      "</svg>"
    );
  }
  const select = (e) => document.querySelector(e),
    de = (e) => Array.from(document.querySelectorAll(e)),
    H = (e, t) => (select(e).innerHTML = t),
    [oe, q] = [
      {
        s0: "ff70ab19dde1",
        q0: "1d653f07a85c",
        q1: "ae1cc2feabb0",
        q2: "675ece41b7e5",
        s1: "20637febfa89",
        q3: "529b979fa8fb",
        q4: "8a4f5e1390fa",
        q5: "a6ddc3cb16ff",
        s2: "d80ba0e5ebeb",
        q6: "97d3aadf1f14",
        q7: "414669934746",
        q8: "a266d065810a",
        s3: "d6f18b66879a",
        q9: "9aa7ebb5032c",
        q10: "81c3c5f0726d",
        q11: "b29da862a4b1",
        s4: "4180e4995415",
        q12: "9ac1f07fbaaf",
        q13: "5e76ada917ba",
        q14: "e09db03f6cf1",
        s5: "595cba272bd9",
        q15: "5d73d632ce4a",
        q16: "ad1fe3d0fd1d",
        q17: "49e6716cd1ce",
        s6: "36b55d509d9b",
        q18: "295b0ccbdbc6",
        q19: "7357975a4cd4",
        q20: "7278cff9c661",
        s7: "9973c2781676",
        q21: "3aad426ee9a0",
        q22: "d229c071a554",
        q23: "df610bc51b7e",
        s8: "d72b68f3436b",
        q24: "de4719c7d9dc",
        q25: "f270614de7d6",
        q26: "c65edf28ed2f",
        s9: "8c3e14429b6f",
        q27: "150e3bd853bb",
        q28: "228fb94b31c4",
        q29: "8dfb0c550f05",
        s10: "6abfc3d27e23",
        q30: "62934db1b001",
        q31: "19c972be3c40",
        q32: "5b51dbfa9be8",
        s11: "3fcb70e63e63",
        q33: "8fee2fcef20f",
        q34: "ea39f08f7a74",
        q35: "8a9344fcebf2",
        s12: "a375f353bcba",
        q36: "5def63bf23e5",
        q37: "ef7df7df2e65",
        q38: "61fa5350242f",
        s13: "4b2e194c0896",
        q39: "c2b3b718b2f0",
        q40: "630cc717ecee",
        q41: "2c0c92354232",
        s14: "07fe3165a2e4",
        q42: "0bbfbd4999d7",
        q43: "bd35ec30068c",
        q44: "b4afd381fa76",
        s15: "876fcfb3ac99",
        q45: "aa5a35ff7134",
        q46: "1527b99596bd",
        q47: "ba66a96df18f",
        s16: "b4be3b2d3d49",
        q48: "1c915fedd862",
        q49: "e3a901ad0011",
        q50: "82d3a8ebb19c",
        s17: "7c3947d50666",
        q51: "6001ccdb4ac1",
        q52: "34c30833bccd",
        q53: "52fb3528be70",
        s18: "6120cd04a069",
        q54: "1afdb61eed3c",
        q55: "5444e3e1dde7",
        q56: "6546a8a1ae59",
        s19: "7243db527670",
        q57: "0b1097804518",
        q58: "7dbfb84d5e7e",
        q59: "7f10a22b43eb",
        s20: "d6e1bca91dde",
        q60: "789730f1d692",
        q61: "fa32d231bfdc",
        q62: "6de84e9ae9c7",
        s21: "969416a01e83",
        q63: "0cc59b5715af",
        q64: "e40757c4fa5f",
        q65: "b50cec0a7c6c",
        s22: "b22a6a649bdd",
        q66: "247c01de3a95",
        q67: "cb31ea267e8e",
        q68: "e70be98f961b",
        s23: "014dab280273",
        q69: "93f3ad3f8391",
        q70: "ce3ef1ef3a82",
        q71: "b13689c5e17f",
        exclude: "e91832173c5f",
        choose: "a83250f776d5",
        help: "f9e09ff27d05",
      },
      [
        [
          "神秘的寄信人",
          "月光邮局收到一封没有署名的信，谁是寄信人？",
          "写信感谢每天风雨无阻送信的邮递员。",
          [0, 1, 2, 3],
          [
            [
              "邮筒编号",
              "18+7",
              25,
              [26, 20, 23, 25],
              [20, 25, 25, 25],
              "把 7 拆成 2 和 5，先凑成整十。",
              "18＋2＝20，20＋5＝25",
            ],
            [
              "街区编号",
              "32-6",
              26,
              [21, 26, 28, 27],
              [28, 26, 21, 26],
              "先从 32 里减去 2，再想还要减多少。",
              "32－2＝30，30－4＝26",
            ],
            [
              "门牌号码",
              "15+9",
              24,
              [24, 29, 34, 14],
              [34, 24, 14, 29],
              "加 9 可以先加 10，再减 1。",
              "15＋10＝25，25－1＝24",
            ],
          ],
        ],
        [
          "星星发卡",
          "喷泉边落下一枚星星发卡，是谁掉的？",
          "在喷泉边跳舞时，不小心把发卡落下了。",
          [4, 3, 6, 5],
          [
            [
              "长椅编号",
              "8+5",
              13,
              [16, 17, 14, 13],
              [13, 13, 14, 13],
              "8 再加几能凑到 10？",
              "8＋2＝10，10＋3＝13",
            ],
            [
              "排队号码",
              "16-9",
              7,
              [9, 7, 4, 3],
              [7, 4, 3, 7],
              "减 9 可以先减 10，再加回 1。",
              "16－10＝6，6＋1＝7",
            ],
            [
              "入场票号",
              "7+7",
              14,
              [11, 12, 18, 14],
              [12, 11, 18, 14],
              "把第二个 7 拆成 3 和 4。",
              "7＋3＝10，10＋4＝14",
            ],
          ],
        ],
        [
          "会唱歌的伞",
          "一把会唱歌的伞留在了车上，谁是失主？",
          "下车时光顾着听雨声，忘了拿走音乐伞。",
          [0, 4, 7, 2],
          [
            [
              "公交线路",
              "17-8",
              9,
              [5, 10, 9, 13],
              [9, 9, 13, 9],
              "把 8 拆成 7 和 1，分两次减。",
              "17－7＝10，10－1＝9",
            ],
            [
              "车厢编号",
              "6+8",
              14,
              [10, 15, 17, 14],
              [14, 15, 10, 14],
              "把 6 中的 2 送给 8，先凑成 10。",
              "8＋2＝10，10＋4＝14",
            ],
            [
              "座位号码",
              "20-7",
              13,
              [13, 11, 14, 15],
              [13, 15, 14, 11],
              "先算 10 减 7，再加上另一个 10。",
              "10－7＝3，10＋3＝13",
            ],
          ],
        ],
        [
          "书页里的花",
          "一本书里夹着一朵干花，谁做了这枚书签？",
          "把春天的第一朵小花做成了书签。",
          [7, 2, 3, 4],
          [
            [
              "书架编号",
              "24+15",
              39,
              [39, 38, 49, 44],
              [38, 39, 39, 39],
              "十位和十位相加，个位和个位相加。",
              "20＋10＝30，4＋5＝9，30＋9＝39",
            ],
            [
              "图书编号",
              "48-23",
              25,
              [35, 25, 24, 23],
              [23, 25, 25, 35],
              "可以先减两个十，再减三个一。",
              "48－20＝28，28－3＝25",
            ],
            [
              "借书证号",
              "28+6",
              34,
              [35, 34, 24, 32],
              [24, 35, 34, 32],
              "个位满十，向十位进一。",
              "28＋2＝30，30＋4＝34",
            ],
          ],
        ],
        [
          "屋顶的风筝",
          "一只燕子风筝挂在屋顶上，谁在找它？",
          "在放飞燕子风筝时遇到了一阵大风。",
          [6, 1, 4, 7],
          [
            [
              "草地编号",
              "45-17",
              28,
              [28, 23, 18, 30],
              [28, 23, 28, 28],
              "先减 10，再减 7。",
              "45－10＝35，35－7＝28",
            ],
            [
              "风筝编号",
              "36+27",
              63,
              [65, 63, 64, 58],
              [63, 65, 63, 58],
              "把 27 拆成 20 和 7，分两次加。",
              "36＋20＝56，56＋7＝63",
            ],
            [
              "线轴号码",
              "70-36",
              34,
              [34, 32, 29, 39],
              [34, 29, 39, 32],
              "先减去 3 个十，再减去 6 个一。",
              "70－30＝40，40－6＝34",
            ],
          ],
        ],
        [
          "彩虹小蛋糕",
          "有人给值班室送来彩虹蛋糕，是谁呢？",
          "特意为夜班的伙伴们烤了彩虹蛋糕。",
          [1, 4, 6, 7],
          [
            [
              "订单编号",
              "?+8=31",
              23,
              [23, 33, 25, 13],
              [25, 23, 23, 23],
              "已知和与一个加数，用和减去这个加数。",
              "31－8＝23，验算 23＋8＝31",
            ],
            [
              "取餐号码",
              "52-?=34",
              18,
              [13, 19, 23, 18],
              [13, 18, 23, 18],
              "减去的数等于被减数减去差。",
              "52－34＝18，验算 52－18＝34",
            ],
            [
              "会员编号",
              "?+16=60",
              44,
              [44, 49, 54, 45],
              [45, 44, 49, 54],
              "想一想，60 去掉 16 还剩多少？",
              "60－16＝44，验算 44＋16＝60",
            ],
          ],
        ],
        [
          "花车的彩灯",
          "游行前，有人修好了花车上的灯。是谁？",
          "带着工具箱，赶在游行前修好了彩灯。",
          [3, 7, 2, 6],
          [
            [
              "花车编号",
              "30+12-8",
              34,
              [34, 32, 44, 35],
              [34, 34, 34, 35],
              "只有加减法，从左往右算。",
              "30＋12＝42，42－8＝34",
            ],
            [
              "灯带编号",
              "56-20+9",
              45,
              [47, 46, 40, 45],
              [47, 45, 45, 46],
              "先去掉两个十，再加 9。",
              "56－20＝36，36＋9＝45",
            ],
            [
              "工具箱号",
              "40-7-3",
              30,
              [25, 29, 30, 31],
              [29, 25, 30, 31],
              "连续减去 7 和 3，相当于减去它们的和。",
              "7＋3＝10，40－10＝30",
            ],
          ],
        ],
        [
          "雪夜的脚印",
          "雪停了，门前的小路被清扫干净了。是谁扫的？",
          "趁大家还在睡觉，悄悄扫净了小路。",
          [1, 0, 2, 7],
          [
            [
              "路灯编号",
              "27+19",
              46,
              [46, 51, 41, 48],
              [46, 51, 46, 46],
              "加 19 可以先加 20，再减 1。",
              "27＋20＝47，47－1＝46",
            ],
            [
              "扫帚编号",
              "83-29",
              54,
              [44, 59, 54, 49],
              [44, 49, 54, 54],
              "减 29，可以先减 30 再加回 1。",
              "83－30＝53，53＋1＝54",
            ],
            [
              "储物柜号",
              "18+25+12",
              55,
              [55, 65, 54, 53],
              [65, 54, 53, 55],
              "找到能凑成整十的两个加数。",
              "18＋12＝30，30＋25＝55",
            ],
          ],
        ],
        [
          "钟楼的铃声",
          "钟楼响起一段新旋律，谁是演奏者？",
          "用大小不同的铜铃演奏了一首晚安曲。",
          [5, 0, 4, 3],
          [
            [
              "乐谱编号",
              "6*7",
              42,
              [47, 42, 41, 32],
              [42, 42, 47, 42],
              "想想六七的乘法口诀。",
              "5×7＝35，35＋7＝42",
            ],
            [
              "铜铃编号",
              "54/9",
              6,
              [5, 4, 6, 2],
              [6, 2, 5, 6],
              "想一想，9 乘几等于 54？",
              "6×9＝54，所以 54÷9＝6",
            ],
            [
              "演出证号",
              "8*8",
              64,
              [74, 63, 65, 64],
              [63, 74, 65, 64],
              "可以从七八五十六往后再加一个 8。",
              "7×8＝56，56＋8＝64",
            ],
          ],
        ],
        [
          "湖心的纸船",
          "湖面漂来一只写满祝福的纸船，谁放的？",
          "把对小镇的祝福写在了彩色纸船上。",
          [7, 6, 1, 3],
          [
            [
              "码头编号",
              "63/7",
              9,
              [7, 9, 10, 13],
              [9, 13, 9, 9],
              "用七的乘法口诀找出商。",
              "7×9＝63，所以 63÷7＝9",
            ],
            [
              "桌位编号",
              "9*4",
              36,
              [35, 36, 46, 34],
              [36, 46, 36, 34],
              "先算 10 个 4，再少算一个 4。",
              "10×4＝40，40－4＝36",
            ],
            [
              "纸张编号",
              "48/6",
              8,
              [8, 10, 9, 7],
              [8, 9, 7, 10],
              "想一想，几个 6 是 48？",
              "6×8＝48，所以 48÷6＝8",
            ],
          ],
        ],
        [
          "消失的画笔",
          "画笔已被好心人送到失物处，谁送来的？",
          "从画架下捡到了画笔，送到了失物处。",
          [6, 5, 7, 1],
          [
            [
              "画室编号",
              "7*?=35",
              5,
              [8, 6, 4, 5],
              [5, 5, 5, 8],
              "一个因数等于积除以另一个因数。",
              "35÷7＝5，验算 7×5＝35",
            ],
            [
              "画架编号",
              "?/8=6",
              48,
              [58, 49, 53, 48],
              [48, 48, 53, 49],
              "用商乘除数，就得到被除数。",
              "6×8＝48，验算 48÷8＝6",
            ],
            [
              "领取号码",
              "72/?=8",
              9,
              [7, 12, 9, 11],
              [11, 9, 7, 12],
              "用被除数除以商，求出除数。",
              "72÷8＝9，验算 72÷9＝8",
            ],
          ],
        ],
        [
          "月光电影院",
          "谁在电影散场后捡到了一副眼镜？",
          "在座位下找到了眼镜，并交给了检票员。",
          [7, 5, 1, 6],
          [
            ["影厅编号", "16-3*4", 4, [8, 5, 4, 1], [5, 4, 4, 4], "乘法比减法先算。", "3×4＝12，16－12＝4"],
            [
              "座位号码",
              "42/7+15",
              21,
              [31, 26, 21, 16],
              [31, 26, 21, 21],
              "先算除法，再算加法。",
              "42÷7＝6，6＋15＝21",
            ],
            [
              "电影票号",
              "9+8*5",
              49,
              [49, 47, 54, 39],
              [39, 47, 49, 54],
              "先算 8 乘 5，再加 9。",
              "8×5＝40，9＋40＝49",
            ],
          ],
        ],
        [
          "帽子旅行记",
          "一顶草帽跟着列车旅行，谁忘了拿它？",
          "在下车拍照时，忘了行李架上的草帽。",
          [5, 2, 4, 0],
          [
            [
              "列车班次",
              "(12-5)*6",
              42,
              [40, 44, 32, 42],
              [42, 42, 42, 40],
              "先算小括号里的减法。",
              "12－5＝7，7×6＝42",
            ],
            [
              "车厢编号",
              "36/(3+3)",
              6,
              [10, 6, 2, 5],
              [10, 6, 6, 5],
              "先把括号里的两个 3 加起来。",
              "3＋3＝6，36÷6＝6",
            ],
            [
              "座位号码",
              "(24+8)/4",
              8,
              [11, 8, 5, 4],
              [11, 4, 8, 5],
              "先求和，再把和平均分成四份。",
              "24＋8＝32，32÷4＝8",
            ],
          ],
        ],
        [
          "树屋的灯光",
          "是谁点亮了树屋的迎宾灯？",
          "为参加读书会的伙伴们点亮了迎宾灯。",
          [3, 0, 2, 5],
          [
            [
              "树屋编号",
              "4*6/3",
              8,
              [7, 8, 10, 9],
              [9, 8, 8, 8],
              "乘除法同级，从左往右算。",
              "4×6＝24，24÷3＝8",
            ],
            [
              "灯泡编号",
              "56/8*5",
              35,
              [33, 25, 35, 30],
              [33, 35, 35, 25],
              "先算 56 除以 8，再乘 5。",
              "56÷8＝7，7×5＝35",
            ],
            [
              "钥匙编号",
              "3*3*7",
              63,
              [73, 58, 63, 65],
              [58, 63, 73, 65],
              "从左到右，先求两个 3 的积。",
              "3×3＝9，9×7＝63",
            ],
          ],
        ],
        [
          "甜甜的包裹",
          "门卫收到一盒蜂蜜糖，谁寄来的？",
          "把自己做的蜂蜜糖送给了热心的门卫。",
          [4, 7, 1, 6],
          [
            [
              "货架编号",
              "14*3",
              42,
              [42, 44, 41, 43],
              [42, 42, 43, 42],
              "把 14 拆成 10 和 4，分别乘 3。",
              "10×3＋4×3＝30＋12＝42",
            ],
            [
              "包裹编号",
              "84/4",
              21,
              [26, 21, 22, 20],
              [21, 20, 26, 21],
              "把 84 分成 80 和 4，分别除以 4。",
              "80÷4＋4÷4＝20＋1＝21",
            ],
            [
              "快递单号",
              "25*4+8",
              108,
              [208, 108, 8, 109],
              [8, 208, 109, 108],
              "25 乘 4 能凑成一个整百。",
              "25×4＝100，100＋8＝108",
            ],
          ],
        ],
        [
          "星光魔术师",
          "谁在舞台上变出了闪闪发光的星星？",
          "用一盒反光纸片变出了满台星光。",
          [2, 4, 5, 3],
          [
            [
              "节目编号",
              "8*7-6*4",
              32,
              [30, 31, 42, 32],
              [32, 32, 42, 32],
              "两边的乘法先算好，再求差。",
              "56－24＝32",
            ],
            [
              "道具箱号",
              "64/8+6*6",
              44,
              [43, 42, 49, 44],
              [44, 43, 49, 44],
              "先算除法和乘法，最后相加。",
              "8＋36＝44",
            ],
            [
              "工作证号",
              "90-36/6",
              84,
              [85, 84, 83, 79],
              [84, 85, 79, 83],
              "先除后减，注意被减数是 90。",
              "36÷6＝6，90－6＝84",
            ],
          ],
        ],
        [
          "古堡的钥匙",
          "古堡大门前留下了一把铜钥匙，谁的？",
          "在为花园浇水时掉了铜钥匙。",
          [4, 7, 0, 2],
          [
            [
              "大门编号",
              "125*8-9",
              991,
              [891, 991, 1011, 971],
              [991, 991, 991, 891],
              "注意 125 乘 8 是一个整千数。",
              "125×8＝1000，1000－9＝991",
            ],
            [
              "花坛编号",
              "360/(9*5)",
              8,
              [9, 4, 8, 10],
              [8, 4, 8, 10],
              "先算括号里的积，再求商。",
              "9×5＝45，360÷45＝8",
            ],
            [
              "钥匙编号",
              "84/7+29",
              41,
              [31, 41, 36, 42],
              [42, 36, 41, 31],
              "把 84 看作 70 加 14，先算除法。",
              "84÷7＝12，12＋29＝41",
            ],
          ],
        ],
        [
          "剧院的面具",
          "后台多出一张金色面具，谁是主人？",
          "谢幕时把金色面具留在了后台。",
          [1, 3, 2, 6],
          [
            [
              "剧场编号",
              "4*(36-18)",
              72,
              [71, 72, 82, 77],
              [72, 72, 77, 72],
              "小括号里的减法要先算。",
              "36－18＝18，4×18＝72",
            ],
            [
              "衣架编号",
              "480/6/4",
              20,
              [10, 20, 30, 15],
              [10, 20, 15, 20],
              "连续除以两个数，等于除以这两个数的积。",
              "6×4＝24，480÷24＝20",
            ],
            [
              "面具编号",
              "15+85*3",
              270,
              [250, 280, 260, 270],
              [280, 260, 250, 270],
              "先乘后加，看看有没有把 15 也乘进去了。",
              "85×3＝255，15＋255＝270",
            ],
          ],
        ],
        [
          "飞艇上的包",
          "一只旅行包在空港等着主人，谁来认领？",
          "在看飞艇起飞时落下了旅行包。",
          [3, 1, 7, 4],
          [
            [
              "航班编号",
              "25*17*4",
              1700,
              [1700, 1680, 1720, 1800],
              [1700, 1700, 1800, 1700],
              "交换两个因数的位置，先凑成整百。",
              "25×4×17＝100×17＝1700",
            ],
            [
              "座位号码",
              "78+46+22",
              146,
              [126, 136, 145, 146],
              [146, 126, 145, 146],
              "观察个位，先把 78 和 22 相加。",
              "78＋22＋46＝100＋46＝146",
            ],
            [
              "行李牌号",
              "103*9-27",
              900,
              [900, 899, 880, 910],
              [900, 899, 880, 910],
              "27 正好是 3 个 9，试着提取公因数 9。",
              "（103－3）×9＝100×9＝900",
            ],
          ],
        ],
        [
          "谜一样的画",
          "画展来了一幅匿名水彩画，画家是谁？",
          "画下了小镇最美的月夜，给大家一个惊喜。",
          [2, 4, 6, 7],
          [
            [
              "展厅编号",
              "6.5+3.5",
              10,
              [10, 7, 8, 13],
              [10, 10, 13, 10],
              "小数点对齐，两个十分位上的 5 相加要进一。",
              "6＋3＝9，0.5＋0.5＝1，9＋1＝10",
            ],
            [
              "画框编号",
              "12.8-4.8",
              8,
              [5, 6, 8, 11],
              [5, 8, 6, 8],
              "小数部分相同，可以直接抵消。",
              "12－4＝8，0.8－0.8＝0，结果是 8",
            ],
            [
              "寄存柜号",
              "2.5*12",
              30,
              [30, 31, 25, 28],
              [31, 30, 28, 25],
              "把 12 分成 4 乘 3，先凑整十。",
              "2.5×4×3＝10×3＝30",
            ],
          ],
        ],
        [
          "温室的种子",
          "温室门口放着一袋向日葵种子，谁送的？",
          "希望大家一起种出一片金色的向日葵。",
          [4, 5, 7, 0],
          [
            [
              "温室编号",
              "3.6/0.4",
              9,
              [9, 11, 10, 13],
              [9, 10, 9, 9],
              "被除数和除数同时乘 10，商不变。",
              "3.6÷0.4＝36÷4＝9",
            ],
            [
              "花盆编号",
              "1.25*16",
              20,
              [30, 21, 20, 19],
              [20, 21, 20, 19],
              "把 16 写成 8 乘 2，先算 8 个 1.25。",
              "1.25×8×2＝10×2＝20",
            ],
            [
              "种子批号",
              "45/1.5+6",
              36,
              [36, 31, 37, 35],
              [31, 37, 36, 35],
              "先把除数变成整数，再算加法。",
              "450÷15＝30，30＋6＝36",
            ],
          ],
        ],
        [
          "灯塔守护者",
          "有人在雾中为小船点亮灯塔，是哪位伙伴？",
          "看见雾气升起，立刻跑去点亮了航灯。",
          [0, 3, 6, 2],
          [
            [
              "灯塔编号",
              "(?+6)*4=80",
              14,
              [13, 17, 14, 18],
              [14, 14, 13, 14],
              "先用 80 除以 4，求出括号里的和。",
              "80÷4＝20，20－6＝14",
            ],
            [
              "船舶编号",
              "96/(?-2)=6",
              18,
              [18, 19, 8, 16],
              [18, 19, 8, 18],
              "先求出括号里的除数，再还原未知数。",
              "96÷6＝16，16＋2＝18",
            ],
            [
              "值班号码",
              "5*?-17=43",
              12,
              [12, 15, 9, 13],
              [15, 9, 13, 12],
              "先把 17 加回来，再除以 5。",
              "43＋17＝60，60÷5＝12",
            ],
          ],
        ],
        [
          "迷雾图书馆",
          "珍贵的地图已经归还，谁是最后一位借阅者？",
          "按时把地图放回了还书箱。",
          [1, 0, 7, 6],
          [
            [
              "楼层编号",
              "(81-9)/12",
              6,
              [6, 5, 8, 4],
              [6, 4, 6, 6],
              "先算小括号里的差，再除以 12。",
              "81－9＝72，72÷12＝6",
            ],
            [
              "地图编号",
              "99*37+37",
              3700,
              [3720, 3680, 3600, 3700],
              [3700, 3600, 3680, 3700],
              "把最后的 37 看成 1 个 37。",
              "（99＋1）×37＝100×37＝3700",
            ],
            [
              "借阅卡号",
              "66*18-16*18",
              900,
              [800, 920, 900, 899],
              [900, 920, 800, 899],
              "两个积里都有 18，提取相同的因数。",
              "（66－16）×18＝50×18＝900",
            ],
          ],
        ],
        [
          "午夜的礼物",
          "是谁给每户人家都送去了新年贺卡？",
          "和邮递员一起，把新年祝福送到了每一家。",
          [0, 5, 6, 7],
          [
            [
              "路线编号",
              "120/(18-8)",
              12,
              [16, 10, 12, 8],
              [8, 12, 12, 12],
              "括号里的差才是真正的除数。",
              "18－8＝10，120÷10＝12",
            ],
            [
              "贺卡编号",
              "7.5*4+2.5*4",
              40,
              [40, 30, 39, 41],
              [41, 40, 30, 40],
              "两项都有因数 4，可以合并起来算。",
              "（7.5＋2.5）×4＝10×4＝40",
            ],
            [
              "邮袋编号",
              "1000-125*6",
              250,
              [249, 250, 240, 251],
              [240, 250, 251, 249],
              "先想 8 个 125 是多少，再看看还剩几个 125。",
              "125×6＝750，1000－750＝250",
            ],
          ],
        ],
      ],
    ],
    w = ["兔小白", "狐小橙", "熊布丁", "猫奶糖", "汪豆豆", "咕咕老师", "鼠小灰", "熊猫团团"],
    qe = [
      "爱用彩纸折星星",
      "喜欢骑车逛小镇",
      "会烤香喷喷的小饼干",
      "最爱看星星",
      "每天带着相机散步",
      "收藏了许多故事书",
      "喜欢修理小玩具",
      "热心照顾小花园",
    ],
    ee = ["初级", "中级", "高级"],
    je = ["百以内加减法、填空和凑整", "乘除法、括号和四则混合运算", "简便运算、小数和逆向推算"],
    ce = "town.calc.sleuth.1",
    B = (e) => String(e).padStart(2, "0");
  function pe() {
    return {
      s: 0,
      opened: false,
      bad: [[], [], []],
      slip: [[], [], []],
    };
  }
  let o = {
    at: 0,
    play: q.map(pe),
    best: q.map(() => 0),
    miss: [],
    audio: true,
  };
  const D = (e, t) => Number.isInteger(e) && e >= 0 && e < t;
  function He(e) {
    return (
      D(e.s, 4) &&
      typeof e.opened == "boolean" &&
      [e.bad, e.slip].every(
        (t) =>
          Array.isArray(t) && t.length === 3 && t.every((s) => Array.isArray(s) && s.every((a) => D(a, 4))),
      )
    );
  }
  try {
    let e = JSON.parse(localStorage.getItem(ce));
    e &&
      D(e.at, 24) &&
      Array.isArray(e.play) &&
      e.play.length === 24 &&
      e.play.every(He) &&
      e.best.length === 24 &&
      e.best.every((t) => D(t, 4)) &&
      Array.isArray(e.miss) &&
      e.miss.every((t) => D(t, 72)) &&
      (o = e);
  } catch {}
  let he = false;
  function K() {
    try {
      localStorage.setItem(ce, JSON.stringify(o));
    } catch {
      he = true;
    }
  }
  const M = () => o.play[o.at],
    m = () => q[o.at],
    N = () => o.best.filter(Boolean).length,
    O = () => o.best.reduce((e, t) => e + t, 0),
    i = (e, t, s = "", a = "", n = "") =>
      '<button type="button" data-do="' +
      e +
      '" data-v="' +
      a +
      '" class="' +
      s +
      '" ' +
      n +
      ">" +
      t +
      "</button>",
    S = (e, t, s, a = "round") => i(e, d(t, 21), a, "", 'title="' + s + '" aria-label="' + s + '"'),
    L = (e, t = "", s = "播放语音") =>
      i(
        "read",
        d("sound", 18) + (t ? "<span>" + t + "</span>" : ""),
        "listen",
        e,
        'aria-pressed="false" aria-label="' + (t || s) + '"',
      ),
    V = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, a) => t(a),
      ).join(""),
    te = (e) =>
      '<span class="portrait" style="--x:' +
      ((e % 4) * 100) / 3 +
      "%;--y:" +
      (e < 4 ? 0 : 100) +
      '%"></span>';
  document.documentElement.style.setProperty("--atlas", 'url("' + select("#atlas").src + '")');
  const F = select("#voice"),
    T = select("#sfx"),
    fe = (e) => {
      var t;
      return (
        ((t = document.getElementById("mp-" + e)) == null ? undefined : t.textContent) ||
        "./audio/" + e + ".mp3"
      );
    };
  let Z = "",
    R = 0;
  function ue() {
    for (const e of de("[data-do=read]")) {
      const t = Z === e.dataset.v;
      e.setAttribute("aria-pressed", t);
      e.querySelector("svg").outerHTML = d(t ? "pause" : "sound", 18);
    }
  }
  function x() {
    Z && (F.pause(), (Z = ""), R++, ue());
  }
  F.addEventListener("ended", x);
  function Ne(e) {
    const t = Z === e;
    if ((x(), t || !oe[e])) return;
    T.pause();
    Z = e;
    ue();
    const s = ++R;
    F.src = fe(oe[e]);
    F.play().catch(() => {
      R === s && (x(), se("声音没能播放，请再试一次。"));
    });
  }
  function y(e = "tap") {
    o.audio && (T.pause(), (T.volume = 0.5), (T.src = fe("fx/" + e)), T.play().catch(() => {}));
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x(), T.pause());
  });
  let _;
  function se(e) {
    clearTimeout(_);
    select("#toast").textContent = e;
    select("#toast").classList.add("visible");
    _ = setTimeout(() => select("#toast").classList.remove("visible"), 2200);
  }
  const j = select("#overlay"),
    A = select("#modal");
  let G;
  function Y(e, t, s = "", a = "") {
    x();
    j.hidden &&
      ((G = document.activeElement),
      (j.hidden = false),
      document.body.classList.add("fixed"),
      (select("main").inert = true),
      (select("header").inert = true));
    A.className = a;
    A.innerHTML =
      '<div class="row pophead"><h2 id="title">' +
      e +
      "</h2>" +
      S("close", "close", "关闭") +
      '</div><div class="inside">' +
      t +
      "</div>" +
      (s ? '<div class="bottom">' + s + "</div>" : "");
    A.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function U() {
    x();
    !j.hidden &&
      ((j.hidden = true),
      (A.innerHTML = ""),
      document.body.classList.remove("fixed"),
      (select("main").inert = false),
      (select("header").inert = false),
      G != null &&
        G.isConnected &&
        G.focus({
          preventScroll: true,
        }));
  }
  document.addEventListener("keydown", (e) => {
    if (!j.hidden && (e.key === "Escape" && U(), e.key === "Tab")) {
      const t = de("#modal button:not(:disabled)");
      ((e.shiftKey && document.activeElement === t[0]) ||
        (!e.shiftKey && document.activeElement === t[t.length - 1])) &&
        (e.preventDefault(), t[e.shiftKey ? t.length - 1 : 0].focus());
    }
  });
  function Je() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      H(
        "#bits",
        V(
          40,
          (e) =>
            '<i style="left:' +
            Math.round(99 * Math.random()) +
            "%;background:" +
            ["#fa7952", "#ffc12e", "#1fc29b", "#87afff", "#b19be7"][e % 5] +
            ";--turn:" +
            Math.round(Math.random() * 700) +
            "deg;animation-delay:" +
            Math.random() * 0.42 +
            's"></i>',
        ),
      );
  }
  function X(e, t) {
    e.includes("?") || (e += "=?");
    const s = {
        "*": "×",
        "/": "÷",
        "-": "−",
      },
      a = e.match(/[0-9.]+|[^0-9.]/g);
    return (
      '<div class="math" data-size="' +
      (e.length > 12 ? "xs" : e.length > 10 ? "s" : e.length > 8 ? "m" : "l") +
      '">' +
      a
        .map((n) =>
          n === "?"
            ? '<b class="' + (t === undefined ? "blank" : "known") + '">' + (t ?? "?") + "</b>"
            : /[0-9]/.test(n[0])
              ? "<span>" + n + "</span>"
              : "<i>" + (s[n] || n) + "</i>",
        )
        .join("") +
      "</div>"
    );
  }
  const Ee = (e, t) =>
    e.replaceAll("*", "×").replaceAll("/", "÷").replaceAll("-", "−").replace("?", "□") +
    (e.includes("?") ? "　□＝" : "＝") +
    t;
  function me(e) {
    if (innerWidth > 820) return;
    let t = select(e),
      s = t.getBoundingClientRect();
    (s.top < 0 || s.bottom > innerHeight - 4) &&
      t.scrollIntoView({
        block: e === "#board" ? "end" : "start",
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth",
      });
  }
  function be() {
    H(
      "#nav",
      i(
        "awards",
        d("star", 23) + "<strong>" + O() + "</strong>",
        "shine",
        "",
        'aria-label="已获得 ' + O() + ' 颗星，查看成绩"',
      ) +
        i("cases", d("folder", 22) + "案件簿<small>" + N() + "/24</small>", "files") +
        S("sound", o.audio ? "sound" : "muted", o.audio ? "关闭音效" : "开启音效") +
        S("help", "help", "游戏帮助"),
    );
  }
  function Ge() {
    const [e, t] = m(),
      s = o.at;
    H(
      "#story",
      '<div class="levels">' +
        i("cases", "第 " + B(s + 1) + " 案", "tabcase") +
        i("cases", ee[Math.floor(s / 8)] + d("down", 14), "tier") +
        '</div><div class="storyline"><h2>' +
        e +
        "</h2>" +
        L("s" + s, "", "听故事") +
        "</div><p>" +
        t +
        "</p>",
    );
  }
  function J(e, t = M().s) {
    return m()[4]
      .slice(0, t)
      .findIndex(([, , s, , a]) => a[e] !== s);
  }
  function Qe() {
    return [0, 1, 2, 3].find((e) => J(e, 3) < 0);
  }
  function ve(e) {
    return 1 + +!e.bad.flat().length + +!e.slip.flat().length;
  }
  function ge(e, t) {
    const [, , , s] = e;
    return (
      '<div class="options' +
      (Math.max(...s) > 99 ? " long" : "") +
      '">' +
      s
        .map((a, n) =>
          i(
            "pick",
            "<i>" + "ABCD"[n] + "</i><b>" + a + "</b>",
            t.includes(n) ? "wrong" : "",
            n,
            t.includes(n) ? "disabled" : "",
          ),
        )
        .join("") +
      "</div>"
    );
  }
  function ye() {
    const e = M(),
      t = e.s === 3,
      s = t ? 2 : e.s,
      a = e.opened || t,
      n = o.at * 3 + s,
      [r, l, p, , , b, f] = m()[4][s],
      v = "<h2>" + P("glass") + "破解线索</h2>",
      g =
        '<div class="dots">' +
        V(3, (c) =>
          i(
            "clue",
            c < e.s || (e.opened && c === e.s) ? d("tick", 16) : c === s ? String(c + 1) : d("lock", 15),
            c < e.s || (e.opened && c === e.s) ? "checked" : c === s ? "this" : "",
            c,
            'aria-label="第 ' + (c + 1) + ' 条线索"',
          ),
        ).replaceAll("</button><button", "</button><i></i><button") +
        "</div>";
    let u = '<div class="row panelhead">' + v + g + L("q" + n, "听题") + "</div>";
    const W =
      '<div class="query">' +
      (o.at === 0 && s === 0 ? P("seal") : d("pencil", 20)) +
      "<span>" +
      r +
      "是多少？</span></div>";
    if (
      ((u +=
        '<div class="gridpaper"><div class="postmark"><i></i></div>' +
        W +
        X(l, a ? p : undefined) +
        "</div>"),
      t)
    )
      u +=
        '<div class="finishline">' +
        d("check") +
        '线索已集齐，本案已侦破！</div><div class="row doneActions">' +
        i("report", "案件报告", "secondary") +
        i("next", (N() === 24 ? "查看成绩" : "下一案") + d("go"), "primary") +
        "</div>";
    else if (a) {
      const c = e.slip[s].length;
      u +=
        '<div class="nextjob"><div class="row"><strong>' +
        d("tick", 16) +
        "算对了！</strong>" +
        i("hint", d("book", 17) + "看算法", "how") +
        "</div><p>" +
        f +
        "</p></div>";
      u +=
        '<div class="remind">' +
        d("hand", 21) +
        "<span>" +
        (s < 2
          ? "点照片，排除数字<b>不是 " + p + "</b> 的伙伴"
          : "点照片，找出数字<b>是 " + p + "</b> 的伙伴") +
        "</span>" +
        L(s < 2 ? "exclude" : "choose", "", "听推理提示") +
        "</div>";
    } else {
      const c = e.bad[s].length;
      u += ge(m()[4][s], e.bad[s]);
      u +=
        '<div class="support">' +
        i("hint", P("bulb") + "提示", "hint") +
        '<span role="status" class="' +
        (c ? "care" : "") +
        '">' +
        (c ? "再试试！" + b : "选出正确答案，解锁档案数字") +
        "</span></div>";
    }
    H("#puzzle", u);
  }
  function ne() {
    const [, , , e, t] = m(),
      s = M(),
      a = s.s === 3,
      n = Math.min(s.s, 2),
      r = s.opened || a,
      [l, , p, , b] = t[n];
    let f =
      '<div class="row panelhead"><h2>' +
      P("people") +
      '调查对象</h2><strong class="count">' +
      (a ? "已结案" : r ? l + "　" + p : "剩余 " + (4 - n) + " 位") +
      "</strong></div>";
    f +=
      '<div class="photos">' +
      e
        .map((g, u) => {
          const W = J(u),
            c = W !== -1,
            I = a && !c,
            E = r && !c;
          let xe = "polaroid p" + u + (c ? " out" : I ? " winner" : E ? " active" : "");
          const Ye = c ? "已排除" : I ? "已找到" : E ? l + " " + b[u] : "查看档案",
            We =
              '<i class="pin"></i>' +
              ('<div class="snapshot">' +
                te(g) +
                (c
                  ? '<span class="stamp">已排除</span>'
                  : I
                    ? '<span class="stamp good">已找到</span>'
                    : "") +
                "</div>") +
              '<div class="caption"><strong>' +
              w[g] +
              "</strong>" +
              (E ? "<b>" + b[u] + "</b>" : "") +
              "</div>";
          return i("person", We, xe, u, 'aria-label="' + w[g] + "，" + Ye + '"');
        })
        .join("") +
      "</div>";
    let v = a
      ? "三条线索都符合，找到了！"
      : r
        ? s.slip[n].length
          ? n < 2
            ? "数字相同，先保留这位伙伴。"
            : "再找找，谁的数字和线索相同？"
          : n < 2
            ? "排除数字不同的伙伴"
            : "找出数字相同的伙伴"
        : "点击照片查看档案";
    f +=
      '<div role="status" class="boardtip ' +
      (r && !a && s.slip[n].length ? "oops" : "") +
      '">' +
      d(a ? "tick" : r ? "hand" : "search", 17) +
      v +
      "</div>";
    H("#board", f);
  }
  function ae() {
    be();
    Ge();
    ye();
    ne();
    K();
  }
  function z(e, t = false) {
    U();
    x();
    clearTimeout(_);
    select("#toast").classList.remove("visible");
    H("#bits", "");
    o.at = e;
    t && (o.play[e] = pe());
    ae();
    scrollTo(0, 0);
  }
  function Ce(e) {
    const t = M(),
      s = t.s;
    if (s > 2 || t.opened || t.bad[s].includes(e)) return;
    const [, , a, n] = m()[4][s],
      r = o.at * 3 + s;
    n[e] === a
      ? ((t.opened = true), t.bad[s].length || (o.miss = o.miss.filter((l) => l !== r)), y("right"))
      : (o.miss.includes(r) || o.miss.unshift(r), t.bad[s].push(e), y("again"));
    K();
    ye();
    ne();
    t.opened && me("#board");
  }
  function De(e) {
    const t = M(),
      s = t.s;
    if (s === 3 || !t.opened || J(e) >= 0) {
      y();
      Le(e);
      return;
    }
    const [, , a, , n] = m()[4][s];
    if ((n[e] === a) != (s === 2)) {
      t.slip[s].push(e);
      t.slip[s] = [...new Set(t.slip[s])];
      K();
      y("again");
      ne();
      select(".p" + e).classList.add("wobble");
      return;
    }
    t.opened = false;
    t.s++;
    t.s === 3 && (o.best[o.at] = Math.max(ve(t), o.best[o.at]));
    ae();
    t.s === 3 ? (y("win"), $(), Je()) : (y("stamp"), me("#puzzle"));
  }
  function Be(e) {
    const t = M();
    if (e > t.s) {
      se("先完成前面的线索吧");
      return;
    }
    if (e === t.s && !t.opened) {
      Me(e);
      return;
    }
    const [s, a, n, , r, , l] = m()[4][e],
      p = m()[3].findIndex((f, v) => J(v, e) === -1 && (e === 2 ? r[v] === n : r[v] !== n)),
      b =
        e < t.s
          ? '<div class="note">' +
            w[m()[3][p]] +
            "的" +
            s +
            "是 " +
            r[p] +
            (e < 2 ? "，与线索不同，已排除。" : "，三条线索都符合。") +
            "</div>"
          : "";
    Y(
      "线索 " + (e + 1) + " · " + s,
      X(a, n) + '<p class="reason">' + l + "</p>" + b,
      i("close", "知道了", "primary"),
    );
  }
  function Me(e = M().s) {
    const [t, s, a, , , , n] = m()[4][e],
      r = M(),
      l = r.opened || e < r.s;
    Y(
      l ? "计算过程" : "解题提示",
      '<p class="center">' +
        t +
        "是多少？</p>" +
        X(s, l ? a : undefined) +
        '<div class="note">' +
        (l ? n : m()[4][e][5]) +
        "</div>",
      i("close", l ? "继续调查" : "我来试试", "primary"),
    );
  }
  function Le(e) {
    const t = m()[3][e],
      s = M(),
      a = J(e);
    let n = m()[4]
      .map(([l, , p, , b], f) => {
        const v = f < s.s || (f === s.s && s.opened);
        return (
          '<div class="entry"><span>' +
          l +
          "</span><strong>" +
          (v ? b[e] : "待解锁") +
          "</strong>" +
          (v ? d(b[e] === p ? "tick" : "close", 17) : d("lock", 16)) +
          "</div>"
        );
      })
      .join("");
    const r =
      a >= 0
        ? "第 " + (a + 1) + " 条线索与档案不同，这位伙伴已排除。"
        : s.s === 3
          ? "三条线索都符合！"
          : "算出线索后，就能看到对应的档案数字。";
    Y(
      "居民档案",
      '<div class="bio">' +
        te(t) +
        "<div><h3>" +
        w[t] +
        "</h3><p>" +
        qe[t] +
        "</p></div></div>" +
        n +
        '<p class="muted">' +
        r +
        "</p>",
      i("close", "返回调查", "primary"),
    );
  }
  const ke = (e) =>
    '<div class="rating">' +
    V(3, (t) => '<span class="' + (t < e ? "earned" : "unearned") + '">' + d("star", 32) + "</span>") +
    "</div>";
  function $() {
    const [e, , t, s, a] = m(),
      n = M(),
      r = Qe(),
      l = s[r],
      p = a
        .map(([f, v, g, , u], W) => {
          let c = s.findIndex((I, E) => J(E) === W);
          return i(
            "clue",
            "<div><b>" +
              f +
              "　" +
              g +
              "</b><small>" +
              (W < 2 ? w[s[c]] + "的数字是 " + u[c] + "，排除。" : w[l] + "符合全部线索。") +
              "</small></div>" +
              d("next", 16),
            "evidence",
            W,
          );
        })
        .join(""),
      b =
        '<div class="summary">' +
        ke(ve(n)) +
        te(l) +
        "<h3>" +
        w[l] +
        "</h3><p>" +
        w[l] +
        t +
        "</p></div>" +
        p;
    Y(
      "第 " + B(o.at + 1) + " 案 · 侦破成功",
      b,
      i("replay", d("replay", 17) + "再玩一次", "secondary") +
        i("next", (N() === 24 ? "查看成绩" : "下一案") + d("go", 17), "primary"),
      "report",
    );
  }
  let re = 0;
  function ie(e = re) {
    re = e;
    const t =
      '<div class="tabs">' +
      [...ee, "错题本"]
        .map((a, n) =>
          i(
            "chapter",
            a + (n === 3 && o.miss.length ? "<em>" + o.miss.length + "</em>" : ""),
            n === e ? "chosen" : "",
            n,
          ),
        )
        .join("") +
      "</div>";
    let s;
    e === 3
      ? ((s = '<p class="muted">这里记录答错的算式。重新练习时，第一次就答对即可移出。</p>'),
        o.miss.length
          ? (s += o.miss
              .map((a) => {
                const n = Math.floor(a / 3),
                  r = q[n][4][a % 3];
                return i(
                  "review",
                  "<div><small>第 " +
                    B(n + 1) +
                    " 案 · " +
                    r[0] +
                    "</small><b>" +
                    Ee(r[1], "?") +
                    "</b></div><strong>重练 " +
                    d("go", 16) +
                    "</strong>",
                  "item",
                  a,
                );
              })
              .join(""))
          : (s += '<div class="empty">' + d("check", 42) + "<h3>没有待订正的算式</h3></div>"))
      : (s =
          '<p class="muted">' +
          je[e] +
          '</p><div class="casegrid">' +
          V(8, (a) => {
            const n = e * 8 + a,
              r = o.play[n],
              l = o.best[n],
              p =
                r.s === 3
                  ? "已结案"
                  : r.s > 0 || r.opened || r.bad.flat().length
                    ? "调查中"
                    : n === o.at
                      ? "当前案件"
                      : "待调查",
              b = l
                ? ke(l)
                : '<div class="leveldots">' +
                  V(3, (f) => '<i class="' + (f < r.s ? "passed" : "") + '"></i>') +
                  "</div>";
            return i(
              "enter",
              '<div class="row"><strong>' +
                B(n + 1) +
                "</strong><small>" +
                p +
                "</small></div><b>" +
                q[n][0] +
                "</b>" +
                b,
              "casefile " + (n === o.at ? "current" : ""),
              n,
            );
          }) +
          "</div>");
    Y(
      "案件簿 · " + N() + "/24",
      t + s,
      i("awards", d("star", 19) + "我的成绩", "secondary") + i("close", "返回调查", "primary"),
      "collection",
    );
  }
  function le() {
    const e = N(),
      t = O(),
      s =
        e === 24 ? "传奇侦探" : e >= 16 ? "王牌侦探" : e >= 8 ? "资深侦探" : e >= 1 ? "见习侦探" : "侦探新星",
      a =
        '<div class="medal">' +
        d("badge", 54) +
        "<h3>" +
        s +
        "</h3><p>已侦破 " +
        e +
        " / 24 案　·　收集 " +
        t +
        " / 72 颗星</p></div>" +
        ee
          .map((n, r) => {
            const l = o.best.slice(r * 8, r * 8 + 8),
              p = l.filter(Boolean).length;
            return i(
              "chapter",
              "<span>" +
                n +
                '</span><progress max="8" value="' +
                p +
                '"></progress><strong>' +
                p +
                " / 8</strong>" +
                d("next", 15),
              "stats",
              r,
            );
          })
          .join("") +
        '<div class="note">成功结案得一颗星，算式全对、推理全对各加一颗星。看提示不扣星，重玩保留最高成绩。</div><p class="muted">' +
        (he ? "浏览器不允许保存，进度仅在本次打开时有效。" : "案件进度和星星保存在当前浏览器。") +
        "</p>";
    Y(
      "我的成绩",
      a,
      i("chapter", "错题本 · " + o.miss.length, "secondary", 3) + i("cases", "案件簿", "primary"),
    );
  }
  let Q,
    k = [],
    C = false;
  function we(e, t = true) {
    t && ((Q = e), (k = []), (C = false));
    const s = Math.floor(e / 3),
      a = q[s][4][e % 3],
      [n, r, l, p, b, f, v] = a;
    let g =
      '<div class="row minihead"><strong>' +
      n +
      "是多少？</strong>" +
      L("q" + e, "听题") +
      "</div>" +
      X(r, C ? l : undefined);
    C
      ? (g +=
          '<div class="note">' +
          (k.length ? "这次改对了，再独立算一次吧。" : "答对了！已移出错题本。") +
          "<p>" +
          v +
          "</p></div>")
      : (g +=
          ge(a, k).replaceAll('data-do="pick"', 'data-do="try"') +
          (k.length ? '<div class="note">' + f + "</div>" : ""));
    Y(
      "错题重练 · 第 " + B(s + 1) + " 案",
      g,
      i("chapter", "返回错题本", "secondary", 3) +
        (C && o.miss.length
          ? i("review", k.length ? "再练一次" : "下一题", "primary", k.length ? e : o.miss[0])
          : i("close", "返回案件", "primary")),
      "retry",
    );
  }
  function Ve(e) {
    const t = q[Math.floor(Q / 3)][4][Q % 3];
    t[3][e] === t[2]
      ? ((C = true), y("right"), k.length || ((o.miss = o.miss.filter((s) => s !== Q)), K()))
      : (k.push(e), y("again"));
    we(Q, false);
  }
  function Ze() {
    const e = [
      "点案件编号或“案件簿”选择难度和故事。照片下的档案数字需要先解锁。",
      "每案有三条线索。算出一道题，就能看到这一轮的档案数字。点“提示”可查看算法提示。",
      "前两轮，点数字不同的伙伴，逐一排除。最后一轮，点数字相同的伙伴，找出真相。",
      "点上方的绿色对勾回看线索。答错的算式可以在案件簿的错题本里重练。",
    ];
    Y(
      "侦探手册",
      '<div class="row minihead"><h3>怎样破案？</h3>' +
        L("help", "听玩法") +
        "</div>" +
        e.map((t, s) => '<p class="step"><b>' + (s + 1) + "</b>" + t + "</p>").join("") +
        '<p class="muted">音效开关只控制游戏音效，随时可以点读题目和故事。</p>',
      i("close", "开始调查", "primary"),
    );
  }
  function Ke(e, t) {
    const s = Number(t);
    if (e === "read") {
      Ne(t);
      return;
    }
    switch ((x(), ["person", "pick", "sound", "try", "hint"].includes(e) || y(), e)) {
      case "close":
        U();
        break;
      case "help":
        Ze();
        break;
      case "awards":
        le();
        break;
      case "cases":
        ie(Math.floor(o.at / 8));
        break;
      case "chapter":
        ie(s);
        break;
      case "review":
        we(s);
        break;
      case "try":
        Ve(s);
        break;
      case "sound":
        o.audio = !o.audio;
        T.pause();
        K();
        be();
        y();
        se(o.audio ? "已开启音效" : "已关闭音效，仍可点读");
        break;
      case "enter":
        z(s);
        M().s === 3 && $();
        break;
      case "clue":
        Be(s);
        break;
      case "hint":
        y("hint");
        Me();
        break;
      case "pick":
        Ce(s);
        break;
      case "person":
        De(s);
        break;
      case "replay":
        z(o.at, true);
        break;
      case "report":
        $();
        break;
      case "next":
        if (N() === 24) {
          le();
          break;
        }
        for (let a = 1; a <= 24; a++) {
          const n = (o.at + a) % 24;
          if (!o.best[n]) {
            z(n);
            break;
          }
        }
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === j) {
      U();
      return;
    }
    const t = e.target.closest("[data-do]");
    t && !t.disabled && Ke(t.dataset.do, t.dataset.v);
  });
  ae();
})();
