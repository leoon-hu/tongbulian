(() => {
  const Xe = {
      sound: "M3 9h4l5-5v16l-5-5H3ZM16 8c2.5 2 2.5 6 0 8m3-11q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM17 10l5 5m0-5-5 5",
      close: "M6 6l12 12M18 6 6 18",
      down: "m6 9 6 6 6-6",
      prev: "m14 6-6 6 6 6",
      arrow: "M3 12h17m-6-6 6 6-6 6",
      check: "m4 12 5 5L20 6",
      undo: "M4 9a9 9 0 1 1 .5 7M4 4v6h6",
      pause: "M8 5v14M16 5v14",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM9 9a3 3 0 1 1 5 2.3q-2 1-2 2.7M12 17h.01",
      flag: "M5 21V4q4-3 7 0t8 0v10q-4 3-8 0t-7 0",
      search: "M18 10A8 8 0 1 1 2 10a8 8 0 1 1 16 0ZM16 16l5.5 5.5M6 10q0-4 4-4",
      star: "m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4L7 14.5l-5-5 7-1Z",
    },
    c = (e, t = 22) =>
      `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke-width="${e === "pause" ? 4 : 2.4}" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"><path d="${Xe[e]}"/></svg>`,
    Ie = {
      map: '<path d="m3 8 9-4 9 4 9-4 2 22-11 4-9-4-10 4Z" fill="#ffedaf" stroke="#9a642b" stroke-width="2"/><path d="m4 16 10 4 5-4 11 5v4l-9 4-8-4-10 4Z" fill="#78de8f"/><path d="M11 5v21m10 3V9" stroke="#efa54d" stroke-width="2"/><path d="M16 10C16-1 31-1 31 10Q30 15 23 21Q16 14 16 10" fill="#ff6e54" stroke="#c93f33" stroke-width="1.4"/><circle cx="23.5" cy="9" r="3.5" fill="white"/>',
      book: '<g transform="rotate(8 16 16)"><rect x="5" y="3" width="24" height="29" rx="4" fill="#a83a30"/><rect x="7" y="22" width="22" height="8" rx="3" fill="#fff3d4"/><rect x="5" y="2" width="24" height="24" rx="4" fill="#ff7d57"/><path d="M10 3v22m3 2v7l3-3 3 3v-7" fill="#52caff" stroke="#b03e2b" stroke-width="1.4"/><path d="M15 9h9m-9 5h7" stroke="white" stroke-width="2.6" stroke-linecap="round"/></g>',
      star: '<path d="M15.2 3Q17 0 19 3L23 11 32 12Q35 13 33 16L26 22 28 30Q28 34 25 32L17 28 9 32 6 30 8 22 1 16Q-1 13 2 12L11 11Z" fill="#ffb515" stroke="#dc7e02" stroke-width="1.7"/><path d="M17 3 21 13 31 14 23 20 26 29 17 24 8 29 11 20 3 14 13 13Z" fill="#ffdc3e"/><path d="M17 3v15L3 14l10-1Z" fill="#fff88c"/>',
      medal:
        '<path d="m10 19-6 13 7-2 3 4 4-14 4 14 3-4 6 2-6-13" fill="#fb5b45" stroke="#b64c32" stroke-width="1.2"/><circle cx="17" cy="14" r="13" fill="#ffca43" stroke="#da780d" stroke-width="2"/><circle cx="17" cy="14" r="9" fill="#ffeb88"/><path fill="#f5990e" d="m17 6 2.3 5 5.7 1-4 4 1 5-5-3-5 3 1-5-4-4 6-1Z"/>',
      bulb: '<path d="M12 24c0-5-6-5-6-12A11 11 0 1 1 28 12C28 19 22 19 22 24Z" fill="#ffdb49" stroke="#d67b13" stroke-width="2"/><path d="M11 12q0-5 5-6" fill="none" stroke="#fffde2" stroke-width="3" stroke-linecap="round"/><path d="M15 24v-7l-3-3m7 10v-7l3-3" fill="none" stroke="#f6980f" stroke-width="2"/><rect x="11" y="24" width="12" height="6" rx="2.6" fill="#73532b"/><path d="M12 27h10" stroke="#fbe498"/>',
      paw: '<g fill="currentColor"><ellipse cx="6" cy="14" rx="4" ry="5.5" transform="rotate(-25 6 14)"/><ellipse cx="28" cy="14" rx="4" ry="5.5" transform="rotate(25 28 14)"/><ellipse cx="13" cy="8" rx="4" ry="6"/><ellipse cx="22" cy="8" rx="4" ry="6"/><path d="M7 23q10-16 20 0c4 8-2 10-6 8q-4-2-8 0c-6 2-9-2-6-8"/></g>',
    },
    g = (e, t = 24) =>
      '<svg aria-hidden="true" class="art ' +
      e +
      '" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 34 34">' +
      Ie[e] +
      "</svg>",
    ee = (e) => {
      if (typeof e == "number") return '<span class="num">' + e + "</span>";
      if (e.length === 1)
        return (
          '<i class="object" style="--x:' +
          ((e.charCodeAt(0) - 97) % 3) * 50 +
          "%;--y:" +
          Math.floor((e.charCodeAt(0) - 97) / 3) * 50 +
          '%"></i>'
        );
      if (e[0] === "s") return '<i class="shape c' + e[1] + " s" + e[2] + '"></i>';
      if (e[0] === "r")
        return (
          '<svg aria-hidden="true" class="turn" style="transform:rotate(' +
          e[1] * 90 +
          'deg)" viewBox="0 0 66 66"><path fill="#159d97" stroke="#176668" stroke-width="3.4" stroke-linejoin="round" d="M33 5 61 34H44V59H22V34H5Z"/><path d="M33 10 12 31h8l13-14 14 14h7Z" fill="#77e8cb"/></svg>'
        );
      const t = ["", "5", "19", "159", "1379", "13579", "134679", "1345679", "12346789", "123456789"][e[1]];
      return (
        '<span class="dots">' +
        Array.from("123456789", (s) => '<i class="' + (t.includes(s) ? "ink" : "") + '"></i>').join("") +
        "</span>"
      );
    },
    me = (e) => "./" + e,
    {
      questions: b,
      texts: C,
      sounds: Ee,
      names: Ce,
      labels: j,
      chapters: Ue,
      welcome: ze,
      finish: qe,
    } = {
      questions: [
        [["a", "b", "a", "b", "a", "b"], 5, null, ["g", "b", "a"], 2, 0, 1, 2],
        [["h", "i", "h", "i", "h", "i", "h"], 6, null, ["i", "h", "b"], 2, 0, 1, 2],
        [["f", "g", "f", "g", "f", "g"], 5, null, ["f", "b", "g"], 2, 0, 1, 2],
        [["c", "e", "c", "e", "c", "e", "c"], 6, null, ["e", "c", "b"], 2, 0, 1, 2],
        [["d", "i", "d", "i", "d", "i"], 5, null, ["d", "b", "i"], 2, 0, 1, 2],
        [["a", "c", "b", "a", "c", "b", "a"], 6, null, ["c", "b", "a"], 3, 0, 3, 4],
        [["g", "h", "i", "g", "h", "i", "g"], 6, null, ["g", "i", "h"], 3, 0, 3, 4],
        [["e", "f", "c", "e", "f", "c", "e"], 6, null, ["c", "f", "e"], 3, 0, 3, 4],
        [["h", "d", "g", "h", "d", "g", "h"], 6, null, ["h", "d", "g"], 3, 0, 3, 4],
        [["i", "b", "f", "i", "b", "f", "i"], 6, null, ["i", "f", "b"], 3, 0, 3, 4],
        [["a", "a", "b", "a", "a", "b", "a"], 6, null, ["a", "g", "b"], 3, 0, 5, 6],
        [["g", "h", "h", "g", "h", "h", "g"], 6, null, ["g", "h", "b"], 3, 0, 5, 7],
        [["i", "i", "c", "i", "i", "c", "i"], 6, null, ["c", "g", "i"], 3, 0, 5, 6],
        [["d", "f", "f", "d", "f", "f", "d"], 6, null, ["f", "g", "d"], 3, 0, 5, 7],
        [["b", "b", "c", "b", "b", "c", "b"], 6, null, ["b", "g", "c"], 3, 0, 5, 6],
        [["a", "h", "a", "h", "a", "h"], 2, null, ["c", "a", "h"], 2, 8, 9, 10],
        [["g", "c", "g", "c", "g", "c"], 3, null, ["c", "g", "a"], 2, 8, 9, 10],
        [["h", "i", "c", "h", "i", "c"], 1, null, ["c", "h", "i"], 3, 8, 9, 11],
        [["f", "f", "a", "f", "f", "a"], 4, null, ["f", "c", "a"], 3, 8, 9, 11],
        [["b", "g", "i", "b", "g", "i"], 2, null, ["i", "b", "g"], 3, 8, 9, 11],
        [["s00", "s10", "s00", "s10", "s00", "s10"], 3, null, ["s00", "s20", "s10"], 2, 8, 12, 13],
        [["s21", "s22", "s20", "s21", "s22", "s20"], 2, null, ["s22", "s21", "s20"], 3, 8, 12, 14],
        [["s12", "s02", "s22", "s12", "s02", "s22"], 4, null, ["s12", "s02", "s22"], 3, 8, 12, 15],
        [["s01", "s12", "s01", "s12", "s01", "s12"], 1, null, ["s01", "s20", "s12"], 2, 8, 12, 16],
        [["s20", "s11", "s02", "s20", "s11", "s02"], 3, null, ["s02", "s20", "s11"], 3, 8, 12, 17],
        [["r0", "r1", "r2", "r3", "r0", "r1"], 4, null, ["r2", "r1", "r0"], 0, 8, 18, 19],
        [["r1", "r2", "r3", "r0", "r1", "r2"], 2, null, ["r1", "r0", "r3"], 0, 8, 18, 19],
        [["r0", "r3", "r2", "r1", "r0", "r3"], 3, null, ["r2", "r0", "r1"], 0, 8, 18, 20],
        [["r2", "r1", "r0", "r3", "r2", "r1"], 1, null, ["r0", "r1", "r2"], 0, 8, 18, 20],
        [["r0", "r2", "r0", "r2", "r0", "r2"], 4, null, ["r2", "r1", "r0"], 0, 8, 18, 21],
        [["c", "b", "c", "b", "c", "b"], 2, "b", [], 2, 22, 23, 24],
        [["i", "h", "i", "h", "i", "h"], 4, "h", [], 2, 22, 23, 24],
        [["a", "g", "a", "g", "a", "g"], 1, "a", [], 2, 22, 23, 24],
        [["f", "d", "f", "d", "f", "d"], 3, "f", [], 2, 22, 23, 24],
        [["h", "e", "h", "e", "h", "e"], 5, "h", [], 2, 22, 23, 24],
        [["a", "b", "i", "a", "b", "i", "a", "b", "i"], 5, "a", [], 3, 22, 25, 26],
        [["g", "h", "g", "g", "h", "g", "g", "h", "g"], 1, "g", [], 3, 22, 25, 26],
        [["f", "c", "i", "f", "c", "i", "f", "c", "i"], 7, "i", [], 3, 22, 25, 26],
        [["d", "d", "h", "d", "d", "h", "d", "d", "h"], 3, "h", [], 3, 22, 25, 26],
        [["e", "g", "f", "e", "g", "f", "e", "g", "f"], 2, "e", [], 3, 22, 25, 26],
        [[1, 2, 3, 4, 5, 6], 4, 7, [], 0, 27, 28, 29],
        [[2, 4, 6, 8, 10, 12], 1, 5, [], 0, 27, 28, 30],
        [[10, 9, 8, 7, 6, 5], 3, 6, [], 0, 27, 28, 31],
        [[0, 5, 10, 15, 20, 25], 2, 12, [], 0, 27, 28, 32],
        [[20, 18, 16, 14, 12, 10], 4, 13, [], 0, 27, 28, 33],
        [[5, 6, 7, 8, 9, 10], 5, null, [10, 11, 9], 0, 34, 35, 29],
        [[1, 3, 5, 7, 9, 11], 2, null, [4, 6, 5], 0, 34, 35, 30],
        [[18, 16, 14, 12, 10, 8], 4, null, [10, 11, 9], 0, 34, 35, 33],
        [[3, 6, 9, 12, 15, 18], 3, null, [11, 13, 12], 0, 34, 35, 36],
        [[30, 25, 20, 15, 10, 5], 5, null, [4, 6, 5], 0, 34, 35, 37],
        [["d1", "d2", "d3", "d4", "d5"], 4, null, ["d5", "d4", "d6"], 0, 8, 38, 39],
        [["d7", "d6", "d5", "d4", "d3"], 2, null, ["d5", "d6", "d4"], 0, 8, 38, 40],
        [["d1", "d3", "d5", "d7", "d9"], 3, null, ["d8", "d7", "d6"], 0, 8, 38, 41],
        [["d9", "d7", "d5", "d3", "d1"], 2, null, ["d5", "d6", "d4"], 0, 8, 38, 42],
        [["d2", "d3", "d4", "d5", "d6"], 1, null, ["d4", "d2", "d3"], 0, 8, 38, 39],
        [[1, 2, 4, 5, 7, 8], 5, null, [9, 8, 7], 0, 34, 43, 44],
        [[2, 4, 5, 7, 8, 10], 4, null, [7, 9, 8], 0, 34, 43, 45],
        [[4, 7, 8, 11, 12, 15], 5, null, [14, 15, 16], 0, 34, 43, 46],
        [[0, 1, 4, 5, 8, 9], 2, null, [4, 3, 5], 0, 34, 43, 47],
        [[1, 3, 6, 8, 11, 13], 5, null, [14, 13, 12], 0, 34, 43, 48],
        [["a", "a", "a", "b", "b", "b", "c", "c", "c"], 8, null, ["a", "c", "b"], 0, 49, 50, 51],
        [["f", "h", "i", "f", "h", "i", "f", "h", "i"], 5, null, ["f", "i", "h"], 0, 49, 50, 52],
        [["e", "e", "e", "g", "g", "g", "i", "i", "i"], 4, null, ["e", "i", "g"], 0, 49, 50, 51],
        [["a", "c", "h", "a", "c", "h", "a", "c", "h"], 1, null, ["c", "a", "h"], 0, 49, 50, 52],
        [["b", "b", "b", "f", "f", "f", "g", "g", "g"], 6, null, ["g", "f", "b"], 0, 49, 50, 51],
        [["c", "e", "f", "e", "f", "c", "f", "c", "e"], 8, null, ["c", "f", "e"], 0, 49, 53, 54],
        [["g", "i", "h", "h", "g", "i", "i", "h", "g"], 4, null, ["g", "i", "h"], 0, 49, 53, 54],
        [["b", "i", "a", "i", "a", "b", "a", "b", "i"], 2, null, ["b", "i", "a"], 0, 49, 53, 54],
        [["d", "g", "c", "c", "d", "g", "g", "c", "d"], 7, null, ["c", "g", "d"], 0, 49, 53, 54],
        [["f", "h", "a", "h", "a", "f", "a", "f", "h"], 3, null, ["f", "a", "h"], 0, 49, 53, 54],
        [
          ["s00", "s01", "s02", "s10", "s11", "s12", "s20", "s21", "s22"],
          8,
          null,
          ["s22", "s20", "s02"],
          0,
          49,
          55,
          56,
        ],
        [
          ["s21", "s01", "s11", "s20", "s00", "s10", "s22", "s02", "s12"],
          4,
          null,
          ["s10", "s00", "s01"],
          0,
          49,
          55,
          57,
        ],
        [
          ["s12", "s11", "s10", "s22", "s21", "s20", "s02", "s01", "s00"],
          2,
          null,
          ["s20", "s11", "s10"],
          0,
          49,
          55,
          56,
        ],
        [
          ["s01", "s21", "s11", "s02", "s22", "s12", "s00", "s20", "s10"],
          7,
          null,
          ["s21", "s00", "s20"],
          0,
          49,
          55,
          57,
        ],
        [
          ["s12", "s10", "s11", "s02", "s00", "s01", "s22", "s20", "s21"],
          3,
          null,
          ["s12", "s00", "s02"],
          0,
          49,
          55,
          56,
        ],
      ],
      texts: [
        "接下来，应该放哪一个？",
        "从左往右看，试着两个一组。",
        "两种图案交替出现。看完第二个，又回到第一个。",
        "从左往右看，试着三个一组。",
        "三个不同的图案排成一组，每组的顺序都一样。",
        "看看哪两个图案挨在一起。",
        "每组三个，先放两个一样的，再放一个不同的。",
        "每组三个，第一个单独出现，后两个一样。",
        "问号处，应该放哪一个？",
        "找一找，哪一组是完整的？",
        "每两个一组，照着完整的一组补上图案。",
        "每三个一组，问号和另一组相同位置的图案一样。",
        "分开看一看，颜色和形状，谁在变？",
        "形状不变，红色和蓝色交替出现。",
        "都是黄色，方形、三角形、圆形轮流出现。",
        "形状不变，蓝、红、黄三种颜色轮流出现。",
        "红方形和蓝三角形交替出现。",
        "黄圆形、蓝方形、红三角形，三个一组。",
        "看看相邻的箭头，转了多少？",
        "每次顺时针转四分之一圈，像钟表的指针那样转。",
        "每次逆时针转四分之一圈，和钟表指针的方向相反。",
        "每次转半圈，向上和向下交替出现。",
        "哪一个排错了？点出来吧！",
        "每两个一组，找找哪一组不一样。",
        "两种图案应该轮流出现。换掉排错的一个，队伍就整齐了。",
        "从上往下看，哪一列里混进了别的图案？",
        "三排的顺序应该一样。每一列的三个图案应该相同。",
        "哪个数排错了？点出来吧！",
        "比较相邻的两个数，找出不一样的脚步。",
        "从左往右，每次加一。",
        "从左往右，每次加二。",
        "从左往右，每次减一。",
        "从左往右，每次加五。",
        "从左往右，每次减二。",
        "找一找规律，问号处该填几？",
        "先看数在变大还是变小，再看每次相差几。",
        "从左往右，每次加三。",
        "从左往右，每次减五。",
        "数一数，每格的点比前一格多几个，或少几个？",
        "每格比前一格多一个点。",
        "每格比前一格少一个点。",
        "每格比前一格多两个点。",
        "每格比前一格少两个点。",
        "每次加的数不一样。把两步看成一组。",
        "先加一，再加二。这两步不断重复。",
        "先加二，再加一。这两步不断重复。",
        "先加三，再加一。这两步不断重复。",
        "先加一，再加三。这两步不断重复。",
        "先加二，再加三。这两步不断重复。",
        "观察九宫格，缺的是哪一个？",
        "先横着看，再竖着看，哪里一直没变？",
        "横着看，每一行的三个图案都一样。",
        "竖着看，每一列的三个图案都一样。",
        "找找这一行缺了谁，再看这一列缺了谁。",
        "每行、每列都有三种图案，每种只出现一次。",
        "分别观察每一行和每一列的颜色、形状。",
        "同一行颜色相同，同一列形状相同。把两条线索合起来。",
        "同一列颜色相同，同一行形状相同。把两条线索合起来。",
        "小侦探，找找图案和数字的规律吧！把答案拖到问号上，或者直接点答案。找错时，点出排错的那一格。",
        "恭喜你，破案啦！快来收下这枚侦探印章吧！",
      ],
      sounds: [
        "b0944f9e90d8",
        "7c98bf8193a7",
        "46a98d04c169",
        "a26f078e3587",
        "a0a7687ee84b",
        "25aa7f7c20f3",
        "fb512fa215c9",
        "16eee328f920",
        "280f85a095aa",
        "67e57fa89444",
        "ba5259f6c968",
        "9d2d2c7de06c",
        "c5b8a78ce8a0",
        "41fe101d87c9",
        "943df7fc7a94",
        "0d32b397c311",
        "4ae2540e1420",
        "749c8a71cd36",
        "5f4f5b0e627f",
        "291921a73570",
        "3ba64ec52ddd",
        "54786dbdfe60",
        "e2e3b599d1ce",
        "0995fed77b7c",
        "14efb6dce5cf",
        "ff70e40f40e4",
        "01654644be7a",
        "14c22f4d66fa",
        "b06ab9d34f24",
        "7ad49d0ed2ec",
        "cac92a998612",
        "759a5d4955cb",
        "9604880ac45a",
        "74851032d377",
        "540fe68fd439",
        "82420d173f53",
        "f0d2da1f1788",
        "8d75e269755b",
        "e218a8f04a82",
        "24f63eafb4c9",
        "9dcfc8a5eeb9",
        "e5eb10d5eb82",
        "7bb922f75e87",
        "03fbaa88ccc5",
        "9d70add778ac",
        "292ab96a606d",
        "48aa4fa278c1",
        "b85fefdc0c8f",
        "f1d9a30e0d0c",
        "31c78b8d53c4",
        "355fda4e02c8",
        "4597b12eb7fd",
        "dd87766b3694",
        "6abc26d6ba0a",
        "c67667b1f485",
        "26ec29b11990",
        "9d407fd01908",
        "3895fdb68af6",
        "5ed764b7c482",
        "755136fad983",
      ],
      names: {
        a: "草莓",
        b: "蓝莓",
        c: "柠檬",
        d: "胡萝卜",
        e: "苹果",
        f: "葡萄",
        g: "星星",
        h: "小花",
        i: "叶子",
        r0: "向上",
        r1: "向右",
        r2: "向下",
        r3: "向左",
        s00: "红色圆形",
        s01: "红色方形",
        s02: "红色三角形",
        s10: "蓝色圆形",
        s11: "蓝色方形",
        s12: "蓝色三角形",
        s20: "黄色圆形",
        s21: "黄色方形",
        s22: "黄色三角形",
        d1: "1个点",
        d2: "2个点",
        d3: "3个点",
        d4: "4个点",
        d5: "5个点",
        d6: "6个点",
        d7: "7个点",
        d8: "8个点",
        d9: "9个点",
      },
      labels: [
        "图案搭档",
        "花园小队",
        "双胞胎",
        "失踪的图案",
        "彩色积木",
        "转动的箭头",
        "谁站错了",
        "三排小队",
        "数字纠错",
        "跳格子",
        "点点变化",
        "两种脚步",
        "横看竖看",
        "轮流换位",
        "双重线索",
      ],
      chapters: ["接着排", "补空位", "找出错项", "数字跳跳", "九宫格"],
      welcome: 58,
      finish: 59,
    },
    d = (e) => document.querySelector(e),
    ve = (e) => Array.from(document.querySelectorAll(e)),
    N = d("#notebook"),
    te = d("#shade"),
    E = d("#modal"),
    h = d("#speech"),
    I = d("#fx"),
    a = (e, t, s = "", r = "", n = "") =>
      '<button type="button" data-a="' +
      e +
      '" class="' +
      s +
      '" ' +
      (r ? 'aria-label="' + r + '" ' : "") +
      n +
      ">" +
      t +
      "</button>",
    F = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    ge = (e) => {
      e = e.slice();
      for (let t = e.length - 1; t > 0; t--) {
        const s = Math.floor(Math.random() * (t + 1));
        [e[t], e[s]] = [e[s], e[t]];
      }
      return e;
    },
    se = (e) => "第 " + (e + 1) + " 关";
  const J = (e) => Ce[e] || String(e),
    be = "garden.cat.detective.v1",
    ye = () => ({
      stage: 0,
      runs: {},
      best: {},
      errors: [],
      sound: true,
    });
  let o = ye(),
    p = null,
    w = "",
    H,
    T = -1,
    re,
    pe,
    ue = false,
    i,
    ke = 0;
  try {
    const e = JSON.parse(localStorage.getItem(be));
    e && j[e.stage] && e.runs && e.best && Array.isArray(e.errors) && (o = e);
  } catch {}
  function K(e) {
    clearTimeout(pe);
    d("#toast").textContent = e;
    d("#toast").classList.add("show");
    pe = setTimeout(() => d("#toast").classList.remove("show"), 1750);
  }
  function W() {
    try {
      localStorage.setItem(be, JSON.stringify(o));
    } catch {
      ue || ((ue = true), K("浏览器无法保存进度，可以继续玩"));
    }
  }
  function Y() {
    ve(".talk").forEach((e) => {
      const t = !h.paused && e.dataset.a === "say-" + T;
      t !== e.classList.contains("playing") &&
        (e.classList.toggle("playing", t),
        e.setAttribute("aria-pressed", String(t)),
        (e.querySelector(".speaker").innerHTML = c(t ? "pause" : "sound", 21)));
    });
  }
  function x() {
    clearTimeout(re);
    h.onerror = null;
    T = -1;
    h.pause();
    I.pause();
    Y();
  }
  function B(e) {
    !o.sound ||
      !h.paused ||
      (I.pause(), (I.src = me("audio/" + e + ".mp3")), (I.volume = 0.52), I.play().catch(() => {}));
  }
  function $(e) {
    if ((clearTimeout(re), T === e && !h.paused)) {
      h.pause();
      Y();
      return;
    }
    I.pause();
    (T !== e || h.error) && (h.pause(), (h.src = me("audio/" + Ee[e] + ".mp3")), (T = e));
    const t = () => {
      T === e && (x(), K("播放未成功，请再点一下"));
    };
    h.onerror = t;
    h.play()
      .then(Y)
      .catch((s) => {
        s.name !== "AbortError" && t();
      });
    Y();
  }
  h.onpause = Y;
  h.onended = () => {
    T = -1;
    Y();
  };
  const U = (e, t = "", s = "", r = "点读") =>
      a("say-" + e, '<span class="speaker">' + c("sound", 21) + "</span>" + t, "talk " + s, r + "，" + C[e]),
    oe = (e) => ({
      ids: e,
      marks: [],
      card: null,
    }),
    M = () => p || o.runs[o.stage],
    A = () => M().marks.length,
    S = () => A() === M().ids.length,
    v = () => M().ids[A()],
    k = () => M().card,
    ne = () => Object.keys(o.best).length,
    Ge = () => Object.values(o.best).reduce((e, t) => e + t, 0),
    Be = (e) => o.errors.includes(e);
  function Me() {
    d("#left").innerHTML =
      a("map", g("map") + "关卡", "nav") +
      a(
        "errors",
        g("book") + "错题本" + (o.errors.length ? '<i class="badge">' + o.errors.length + "</i>" : ""),
        "nav",
      );
    d("#right").innerHTML =
      a("collection", g("medal") + "印章", "nav") +
      a(
        "sound",
        c(o.sound ? "sound" : "mute"),
        "nav circle",
        o.sound ? "关闭音效" : "开启音效",
        'aria-pressed="' + o.sound + '"',
      ) +
      a("help", c("help"), "nav circle", "游戏说明");
  }
  function Ze() {
    const e = o.stage,
      t = M(),
      s = k(),
      r = p
        ? a("return", c("prev", 16) + "回闯关", "stage") + "<b>错题重练</b>"
        : a("map", se(e) + c("down", 16), "stage") + "<b>" + j[e] + "</b>",
      n = t.ids
        .map((u, f) => {
          const m = f < A() || (f === A() && s.solved),
            l = f < A() ? t.marks[f].first : !s.misses.length;
          return (
            '<i class="' +
            (m ? (l ? "gold" : "teal") : f === A() ? "active" : "") +
            '">' +
            (m ? (l ? g("star", 22) : c("check", 17)) : c("star", 18)) +
            "</i>"
          );
        })
        .join("");
    return (
      '<div class="progress"><div>' +
      r +
      '</div><div class="steps"><span>' +
      n +
      "</span><b>" +
      (A() + 1) +
      "<small> / " +
      t.ids.length +
      "</small></b></div></div>"
    );
  }
  const He = (e) => {
    const t = Math.floor(e / 5);
    return t < 3
      ? "接下来放哪一个？"
      : t === 6 || t === 7
        ? "谁排错了？"
        : t === 8
          ? "哪个数排错了？"
          : t === 9 || t === 11
            ? "问号处该填几？"
            : t === 5
              ? "箭头该指向哪边？"
              : t === 10
                ? "问号处有几个点？"
                : t >= 12
                  ? "九宫格里缺什么？"
                  : "这里应该放什么？";
  };
  function Ke() {
    const e = b[v()],
      t = k();
    return (
      '<div class="prompt">' +
      U(e[5], "<span>" + He(v()) + "</span>", "ask", "听题") +
      (t.solved
        ? '<span class="yes">' + c("check", 19) + "答对啦</span>"
        : a("hint", g("bulb", 22) + (t.hint ? "再听" : "提示"), "hint", t.hint ? "再听提示" : "听提示")) +
      "</div>"
    );
  }
  function we(e, t, s = false) {
    const [r, n, u, f, m] = b[e],
      l = r.length,
      y = u !== null,
      L = l === 9,
      X = t.solved || t.hint || t.misses.length > 0;
    let Oe = r
      .map((je, q) => {
        const D = q === n,
          R = D && !y && !t.solved,
          ie = D && y && !t.solved ? u : je,
          V = t.misses.includes(q) && y,
          ce =
            "cell" +
            (D && t.solved ? " reveal" : "") +
            (R ? " gap" : "") +
            (V ? " rejected" : "") +
            (X && m && !L ? " line" + (Math.floor(q / m) % 2) : ""),
          le =
            (R ? '<span class="query">?</span>' : ee(ie)) +
            (V ? '<span class="cross">' + c("close", 17) + "</span>" : ""),
          de = "第" + (q + 1) + "格，" + (R ? "问号" : J(ie));
        return y && !t.solved && !s
          ? a("pick-" + q, le, ce + " probe", de, V ? "disabled" : "")
          : '<div class="' + ce + '" role="img" aria-label="' + de + '">' + le + "</div>";
      })
      .join("");
    return (
      '<div class="clues' +
      (L ? " matrix" : "") +
      (y ? " odd" : "") +
      (X ? " guided" : "") +
      (s ? " static" : "") +
      '"><div class="strip n' +
      l +
      '" style="--cols:' +
      (L ? 3 : l) +
      '">' +
      Oe +
      "</div></div>"
    );
  }
  function ae(e) {
    const [t, s, r] = b[e],
      n = J(t[s]);
    return t.length === 9
      ? "第 " +
          (Math.floor(s / 3) + 1) +
          " 行第 " +
          ((s % 3) + 1) +
          " 格" +
          (r === null ? "填" : "改成") +
          "「" +
          n +
          "」"
      : (r === null ? "第 " + (s + 1) + " 格填" : "第 " + (s + 1) + " 格改成") + "「" + n + "」";
  }
  function Fe(e) {
    const t = b[e],
      s = k(),
      r = t[2] !== null,
      n = s.misses.length > 0;
    if (s.solved) {
      const y = A() + 1 < M().ids.length;
      return (
        '<div class="reason">' +
        U(t[7], "<span><b>" + ae(e) + "</b>" + C[t[7]] + "</span>", "explain", "听讲解") +
        a("next", (y ? "下一题" : p ? "看成绩" : "领取印章") + c("arrow"), "primary") +
        "</div>"
      );
    }
    const f = n ? "再看看，换一个试试" : r ? "点出排错的那一格" : "点一下，或拖到问号处",
      m =
        s.hint || n
          ? U(t[6], "<span>" + (n ? "<b>再试试！</b>" : "") + C[t[6]] + "</span>", "clue", "听提示")
          : '<div class="guide"><i></i>' + g("paw", 18) + f + "<i></i></div>";
    if (r) return '<div class="oddfoot">' + m + "</div>";
    const l = s.options
      .map((y, L) => {
        const X = s.misses.includes(L);
        return a(
          "pick-" + L,
          "<small>" +
            "ABC"[L] +
            "</small>" +
            ee(y) +
            (X ? '<span class="cross">' + c("close", 19) + "</span>" : ""),
          "option op" + L + (X ? " rejected" : ""),
          "选择" + J(y),
          X ? "disabled" : "",
        );
      })
      .join("");
    return m + '<div class="answers">' + l + "</div>";
  }
  function O() {
    if ((Me(), M() || (o.runs[o.stage] = oe(F(5).map((t) => 5 * o.stage + t))), S())) {
      Pe();
      W();
      return;
    }
    k() ||
      (M().card = {
        options: ge(b[v()][3]),
        misses: [],
        solved: false,
        hint: false,
      });
    const e = v();
    N.className =
      "board" +
      (b[e][0].length === 9 ? " tall" : "") +
      (b[e][2] !== null ? " spot" : "") +
      (k().solved ? " success" : "");
    N.innerHTML = Ze() + Ke() + we(e, k()) + '<div class="bottom">' + Fe(e) + "</div>";
    W();
    Y();
  }
  function xe() {
    if (!N.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const e = d(".reveal") || d(".won");
    if (!e) return;
    const t = e.getBoundingClientRect(),
      s = N.getBoundingClientRect();
    for (let r = 0; r < 14; r++) {
      const n = document.createElement("i"),
        u = (Math.PI * 2 * r) / 14,
        f = 52 + Math.random() * 64;
      n.className = "spark";
      n.style.cssText =
        "left:" +
        (t.left + t.width / 2 - s.x) +
        "px;top:" +
        (t.top + t.height / 2 - s.y) +
        "px;background:" +
        ["#ffb519", "#42b5ff", "#fb775b", "#20cfa9"][r % 4];
      N.append(n);
      const m = n.animate(
        [
          {
            transform: "scale(.5)",
          },
          {
            opacity: 1,
            offset: 0.38,
          },
          {
            transform: "translate(" + Math.cos(u) * f + "px," + (Math.sin(u) * f + 20) + "px) rotate(305deg)",
            opacity: 0,
          },
        ],
        {
          duration: 720 + Math.random() * 140,
          easing: "ease-out",
        },
      );
      m.onfinish = () => n.remove();
    }
  }
  function _(e) {
    if (S() || w) return;
    const t = k(),
      s = b[v()],
      r = s[2] !== null;
    if (!(t.solved || t.misses.includes(e) || e < 0 || e >= (r ? s[0].length : t.options.length)))
      if ((x(), r ? e === s[1] : t.options[e] === s[0][s[1]]))
        ((t.solved = true),
          (p || !t.misses.length) && (o.errors = o.errors.filter((n) => n !== v())),
          O(),
          xe(),
          B("right"),
          (d("#live").textContent = "答对啦！" + ae(v()) + "。" + C[s[7]]));
      else {
        t.misses.push(e);
        Be(v()) || o.errors.push(v());
        O();
        B("again");
        d("#live").textContent = "再试试。" + C[s[6]];
        const n = d('[data-a="pick-' + e + '"]');
        n &&
          n.animate &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches &&
          n.animate(
            [0, 6, -5, 3, 0].map((u) => ({
              transform: "translateX(" + u + "px)",
            })),
            {
              duration: 300,
            },
          );
      }
  }
  function Le() {
    if (S() || !k().solved) return;
    x();
    const e = M(),
      t = v(),
      s = !k().misses.length;
    e.marks.push({
      id: t,
      first: s,
    });
    e.card = null;
    S() && !p && (o.best[o.stage] = Math.max(o.best[o.stage] || 0, e.marks.filter((r) => r.first).length));
    O();
    window.scrollTo(0, 0);
    B(S() ? "finish" : "pop");
    S() && (xe(), !p && o.sound && (re = setTimeout(() => $(qe), 960)));
  }
  function G(e, t = false) {
    x();
    Z();
    p = null;
    o.stage = e;
    t && (o.runs[e] = oe(ge(F(5).map((s) => 5 * e + s))));
    O();
    B("go");
    window.scrollTo(0, 0);
  }
  function fe(e) {
    x();
    Z();
    const t = Number.isInteger(e) ? [e] : o.errors.slice(0, 5);
    if (!t.length) {
      Ne();
      return;
    }
    p = oe(t);
    O();
    window.scrollTo(0, 0);
  }
  const Je = ["b", "h", "f", "a", "s12", "r1", "i", "d", "s00", "e", "d5", "c", "g", "s21", "s02"],
    P = (e) => Object.prototype.hasOwnProperty.call(o.best, e),
    Ae = (e, t = P(e)) =>
      '<span class="stamp hue' + (e % 5) + (t ? "" : " locked") + '"><i>' + ee(Je[e]) + "</i></span>";
  function Te(e, t = false, s = false) {
    const r = se(Math.floor(e / 5)) + " · 第 " + ((e % 5) + 1) + " 题";
    return (
      '<div class="row">' +
      a(
        "inspect-" + e,
        (t ? c("check", 20) : g("bulb", 21)) +
          "<span>" +
          r +
          "<small>" +
          j[Math.floor(e / 5)] +
          "</small></span>" +
          c("arrow", 18),
        "detail",
        "查看讲解，" + r,
      ) +
      (s ? a("retry-" + e, "重练", "mini") : U(b[e][7], "", "", "听讲解")) +
      "</div>"
    );
  }
  function Pe() {
    const e = o.stage,
      t = M(),
      s = t.marks.filter((l) => l.first).length,
      r = ne() === 15,
      n = p ? "重练完成！" : r ? "全部破案啦！" : "破案成功！",
      u = F(15)
        .map((l) => (e + 1 + l) % 15)
        .find((l) => !P(l)),
      f = p ? "错题本还有 " + o.errors.length + " 题" : "收集到「" + j[e] + "」印章",
      m = p
        ? a("return", "回到闯关", "secondary") + (o.errors.length ? a("review", "继续重练", "primary") : "")
        : a("again", c("undo", 18) + "再玩一次", "secondary") +
          a(r ? "collection" : "go-" + u, (r ? "我的印章" : "下一关") + c("arrow", 18), "primary");
    N.className = "board result";
    N.innerHTML =
      '<div class="won">' +
      (p ? g("medal", 84) : Ae(e, true)) +
      "</div><h2>" +
      n +
      "</h2><p>" +
      f +
      '</p><div class="tally"><div><b>' +
      t.ids.length +
      "</b>完成题数</div><div><b>" +
      s +
      "</b>一次答对</div><div><b>" +
      (t.ids.length - s) +
      '</b>再试答对</div></div><div class="actions">' +
      m +
      '</div><h3>本轮回顾</h3><div class="rows">' +
      t.marks.map((l) => Te(l.id, l.first)).join("") +
      "</div>";
  }
  function z(e, t, s) {
    w || (H = document.activeElement);
    x();
    w = e;
    E.innerHTML =
      '<div class="heading"><h2 id="title">' +
      t +
      "</h2>" +
      a("close", c("close", 23), "close circle", "关闭") +
      "</div>" +
      s;
    te.hidden = false;
    document.body.classList.add("lock");
    E.scrollTop = 0;
    E.focus({
      preventScroll: true,
    });
  }
  function Z() {
    w &&
      (x(),
      (w = ""),
      (te.hidden = true),
      (E.innerHTML = ""),
      document.body.classList.remove("lock"),
      H &&
        H.isConnected &&
        H.focus({
          preventScroll: true,
        }));
  }
  function Se() {
    const e = Ue.map(
      (t, s) =>
        "<h3>" +
        g("paw", 16) +
        t +
        '</h3><div class="levels">' +
        F(3)
          .map((r) => {
            const n = s * 3 + r,
              u = o.runs[n];
            return a(
              "go-" + n,
              "<b>" +
                String(n + 1).padStart(2, "0") +
                "</b><span>" +
                j[n] +
                "</span><small>" +
                (P(n)
                  ? g("star", 14) + " " + o.best[n] + " / 5"
                  : u
                    ? "第 " + (u.marks.length + 1) + " 题"
                    : "5 道题") +
                "</small>",
              "level" + (n === o.stage && !p ? " selected" : ""),
            );
          })
          .join("") +
        "</div>",
    ).join("");
    z(
      "map",
      "选择关卡",
      '<div class="overview"><p>已完成 ' +
        ne() +
        " / 15 关</p><b>" +
        g("star", 21) +
        " " +
        Ge() +
        " / 75</b></div>" +
        e +
        '<div class="actions">' +
        (p ? a("return", "回到闯关", "secondary") : a("restart", c("undo", 18) + "重玩本关", "secondary")) +
        a("close", "继续游戏", "primary") +
        "</div>",
    );
  }
  function Qe() {
    z(
      "collection",
      "侦探印章册",
      '<div class="overview"><p>每过一关，收集一枚印章</p><b>' +
        ne() +
        ' / 15</b></div><div class="album">' +
        j
          .map((e, t) =>
            a(
              "go-" + t,
              Ae(t) + "<span>" + e + "</span>",
              "collect",
              se(t) + e + (P(t) ? "已获得" : "未获得"),
            ),
          )
          .join("") +
        '</div><p class="note">点印章可以前往对应关卡。</p>',
    );
  }
  function Ne() {
    const e = o.errors;
    z(
      "errors",
      "错题本",
      e.length
        ? '<div class="overview"><b>待练 ' +
            e.length +
            " 题</b>" +
            a("review", "开始重练" + c("arrow", 16), "primary small") +
            '</div><p class="note">点题目看讲解。每次最多练 5 题，重练答对即可移出。</p>' +
            e.map((t) => Te(t, false, true)).join("")
        : '<div class="empty">' +
            g("book", 76) +
            "<h3>错题本是空的</h3><p>闯关时答错的题会收在这里。</p>" +
            a("close", "继续游戏", "primary") +
            "</div>",
    );
  }
  function De(e) {
    const t = b[e],
      s = w === "errors",
      n = t[2] !== null ? '<p class="note">原来是「' + J(t[2]) + "」，下图已改正。</p>" : "";
    z(
      "detail",
      j[Math.floor(e / 5)] + " · 讲解",
      n +
        we(
          e,
          {
            solved: true,
            misses: [],
          },
          true,
        ) +
        U(t[7], "<span><b>" + ae(e) + "</b>" + C[t[7]] + "</span>", "explain", "听讲解") +
        '<div class="actions">' +
        a(s ? "errors" : "close", c("prev", 16) + "返回", "secondary") +
        (s ? a("retry-" + e, "重新挑战", "primary") : "") +
        "</div>",
    );
  }
  function Re() {
    z(
      "help",
      "小侦探怎么玩",
      U(ze, "听玩法", "listen", "听玩法") +
        '<article><h3>看一看，找规律</h3><p>观察颜色、形状、方向和数字。有问号时，点一下答案，或把它拖到问号上。找错题直接点排错的那一格。</p><h3>听一听，找线索</h3><p>点喇叭可以听题，点灯泡能听提示。答对后，点讲解可以听一听为什么。关闭音效后仍能手动点读。</p><h3>收集 15 枚印章</h3><p>每关 5 题，第一次答对得一颗星。做完一关就能领印章，重玩保留最高星数。错题可以重练。</p><p>进度保存在当前浏览器。电脑可用 A、B、C 选答案，或用数字键选第几项。答对后按回车继续。</p></article><div class="actions">' +
        a("clear", "清空记录", "plain") +
        a("close", "开始找规律", "primary") +
        "</div>",
    );
  }
  function he(e) {
    z(
      "confirm",
      e ? "清空学习记录？" : "重玩本关？",
      '<p class="warning">' +
        (e
          ? "将清空这款游戏在当前浏览器保存的进度、印章和错题，无法恢复。"
          : "本关将重新排列题目，已获得的星星和印章都会保留。") +
        '</p><div class="actions">' +
        a("close", "取消", "secondary") +
        a(e ? "erase" : "again", e ? "确认清空" : "重新开始", "primary") +
        "</div>",
    );
  }
  function Ye(e) {
    const [t, s] = e.split("-"),
      r = Number(s);
    switch (t) {
      case "pick":
        _(r);
        break;
      case "hint":
        k().hint = true;
        O();
        $(b[v()][6]);
        break;
      case "say":
        $(r);
        break;
      case "sound":
        x();
        o.sound = !o.sound;
        Me();
        W();
        B("pop");
        K(o.sound ? "已开启音效" : "已关闭音效，仍可点读");
        break;
      case "map":
        Se();
        break;
      case "help":
        Re();
        break;
      case "collection":
        Qe();
        break;
      case "errors":
        Ne();
        break;
      case "inspect":
        De(r);
        break;
      case "go":
        G(r);
        break;
      case "close":
        Z();
        break;
      case "return":
        G(o.stage);
        break;
      case "next":
        Le();
        break;
      case "again":
        G(o.stage, true);
        break;
      case "review":
        fe();
        break;
      case "retry":
        fe(r);
        break;
      case "restart":
        he(false);
        break;
      case "clear":
        he(true);
        break;
      case "erase":
        o = ye();
        G(0);
        K("已清空游戏记录");
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (performance.now() < ke && e.detail !== 0) {
      e.preventDefault();
      return;
    }
    if (e.target === te) {
      Z();
      return;
    }
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && (!w || E.contains(t)) && Ye(t.dataset.a);
  });
  function Ve(e) {
    if (
      !(!i || i.id !== e.pointerId) &&
      (!i.ghost &&
        Math.hypot(i.x - e.clientX, i.y - e.clientY) > 7 &&
        ((i.ghost = i.el.cloneNode(true)),
        i.ghost.removeAttribute("data-a"),
        i.ghost.setAttribute("aria-hidden", "true"),
        i.ghost.classList.add("ghost"),
        i.el.classList.add("dragging"),
        document.body.append(i.ghost)),
      i.ghost)
    ) {
      i.ghost.style.left = e.clientX + "px";
      i.ghost.style.top = e.clientY + "px";
      const t = i.target.getBoundingClientRect();
      i.hit =
        e.clientX > t.left - 20 &&
        e.clientX < t.right + 20 &&
        e.clientY > t.top - 24 &&
        e.clientY < t.bottom + 24;
      i.target.classList.toggle("near", i.hit);
    }
  }
  function Q(e) {
    if (!i || (e && i.id !== e.pointerId)) return;
    const t = i;
    i = null;
    t.ghost &&
      (t.ghost.remove(),
      t.el.classList.remove("dragging"),
      t.target.classList.remove("near"),
      (ke = performance.now() + 120),
      e && e.type === "pointerup" && t.hit && Ye(t.el.dataset.a));
  }
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".option:not(:disabled)"),
      s = d(".gap");
    w ||
      i ||
      !t ||
      !s ||
      e.button !== 0 ||
      !e.isPrimary ||
      ((i = {
        el: t,
        target: s,
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
      }),
      t.setPointerCapture(e.pointerId));
  });
  document.addEventListener("pointermove", Ve);
  document.addEventListener("pointerup", Q);
  document.addEventListener("pointercancel", Q);
  window.addEventListener("blur", () => Q());
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x(), Q());
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.altKey || e.metaKey || e.repeat || i)) {
      if (w) {
        if ((e.key === "Escape" && Z(), e.key === "Tab")) {
          const t = ve("#modal button:not(:disabled)"),
            s = t[0],
            r = t[t.length - 1];
          e.shiftKey && [E, s].includes(document.activeElement)
            ? (e.preventDefault(), r.focus())
            : !e.shiftKey && document.activeElement === r && (e.preventDefault(), s.focus());
        }
        return;
      }
      if (e.key === "Escape") {
        p ? G(o.stage) : Se();
        return;
      }
      S() ||
        (e.key === "Enter" && !document.activeElement.closest("button") && (e.preventDefault(), Le()),
        /^[1-9]$/.test(e.key) && _(Number(e.key) - 1),
        /^[abc]$/i.test(e.key) && b[v()][2] === null && _("abc".indexOf(e.key.toLowerCase())));
    }
  });
  O();
})();
