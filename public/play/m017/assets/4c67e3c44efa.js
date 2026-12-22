(() => {
  const [S, ye] = [
      [
        {
          clues: [["a", "bb"]],
          left: "aa",
          unit: "b",
          answer: 4,
          steps: [
            ["a", "bb", "1 块草莓蛋糕和 2 块曲奇一样重。"],
            ["aa", "bbbb", "两块蛋糕各换 2 块曲奇，2 + 2 = 4。"],
          ],
          changes: [
            ["a", "bb", "abb"],
            ["a", "bb", "bbbb"],
          ],
        },
        {
          clues: [["d", "ccc"]],
          left: "ddd",
          unit: "c",
          answer: 9,
          steps: [
            ["d", "ccc", "每个甜甜圈都能换成 3 颗糖果。"],
            ["ddd", "ccccccccc", "3 个甜甜圈就是 3 组糖果，3 + 3 + 3 = 9。"],
          ],
          changes: [
            ["d", "ccc", "cccdd"],
            ["d", "ccc", "ccccccd"],
            ["d", "ccc", "ccccccccc"],
          ],
        },
        {
          clues: [["cc", "e"]],
          left: "eee",
          unit: "c",
          answer: 6,
          steps: [
            ["e", "cc", "从右往左看，1 个马卡龙能换 2 颗糖果。"],
            ["eee", "cccccc", "每组 2 颗，共 3 组，2 × 3 = 6。"],
          ],
          changes: [
            ["e", "cc", "ccee"],
            ["e", "cc", "cccce"],
            ["e", "cc", "cccccc"],
          ],
        },
        {
          clues: [["cccc", "f"]],
          left: "ff",
          unit: "c",
          answer: 8,
          steps: [
            ["f", "cccc", "把天平两边对调，1 个布丁和 4 颗糖果一样重。"],
            ["ff", "cccccccc", "有 2 个布丁，需要 4 × 2 = 8 颗糖果。"],
          ],
          changes: [
            ["f", "cccc", "ccccf"],
            ["f", "cccc", "cccccccc"],
          ],
        },
        {
          clues: [["a", "ddd"]],
          left: "ad",
          unit: "d",
          answer: 4,
          steps: [
            ["a", "ddd", "只换草莓蛋糕，原来的甜甜圈要留下。"],
            ["ad", "dddd", "换来 3 个，再加上原来的 1 个，3 + 1 = 4。"],
          ],
          changes: [["a", "ddd", "dddd"]],
        },
        {
          clues: [["ee", "f"]],
          left: "eff",
          unit: "e",
          answer: 5,
          steps: [
            ["f", "ee", "每个布丁换 2 个马卡龙。"],
            ["ff", "eeee", "先换掉 2 个布丁，2 × 2 = 4。"],
            ["eff", "eeeee", "别忘了原来的 1 个马卡龙，1 + 4 = 5。"],
          ],
          changes: [
            ["f", "ee", "eeef"],
            ["f", "ee", "eeeee"],
          ],
        },
        {
          clues: [["bbbb", "dd"]],
          left: "d",
          unit: "b",
          answer: 2,
          steps: [
            ["dd", "bbbb", "2 个甜甜圈合起来和 4 块曲奇一样重。"],
            ["d", "bb", "两边都平均分成 2 份，4 ÷ 2 = 2。"],
          ],
          changes: [["d", "bb", "bb"]],
        },
        {
          clues: [["aa", "fff"]],
          left: "aaf",
          unit: "f",
          answer: 4,
          steps: [
            ["aa", "fff", "把 2 块草莓蛋糕看作一组，整组换成 3 个布丁。"],
            ["aaf", "ffff", "再加上原来的 1 个布丁，3 + 1 = 4。"],
          ],
          changes: [["aa", "fff", "ffff"]],
        },
        {
          clues: [
            ["a", "dd"],
            ["d", "bb"],
          ],
          left: "a",
          unit: "b",
          answer: 4,
          steps: [
            ["a", "dd", "先把草莓蛋糕换成 2 个甜甜圈。"],
            ["d", "bb", "再看第 2 条，每个甜甜圈能换 2 块曲奇。"],
            ["a", "bbbb", "两个甜甜圈各换 2 块曲奇，2 + 2 = 4。"],
          ],
          changes: [
            ["a", "dd", "dd"],
            ["d", "bb", "bbd"],
            ["d", "bb", "bbbb"],
          ],
        },
        {
          clues: [
            ["e", "ccc"],
            ["f", "ee"],
          ],
          left: "f",
          unit: "c",
          answer: 6,
          steps: [
            ["f", "ee", "从第 2 条入手，布丁能换 2 个马卡龙。"],
            ["e", "ccc", "每个马卡龙又能换 3 颗糖果。"],
            ["f", "cccccc", "2 组糖果，每组 3 颗，3 × 2 = 6。"],
          ],
          changes: [
            ["f", "ee", "ee"],
            ["e", "ccc", "ccce"],
            ["e", "ccc", "cccccc"],
          ],
        },
        {
          clues: [
            ["a", "fff"],
            ["f", "bb"],
          ],
          left: "aa",
          unit: "b",
          answer: 12,
          steps: [
            ["a", "fff", "1 块草莓蛋糕能换成 3 个布丁。"],
            ["a", "bbbbbb", "每个布丁换 2 块曲奇，2 × 3 = 6。"],
            ["aa", "bbbbbbbbbbbb", "2 块蛋糕共换 6 × 2 = 12 块曲奇。"],
          ],
          changes: [
            ["a", "fff", "afff"],
            ["a", "fff", "ffffff"],
            ["f", "bb", "bbfffff"],
            ["f", "bb", "bbbbffff"],
            ["f", "bb", "bbbbbbfff"],
            ["f", "bb", "bbbbbbbbff"],
            ["f", "bb", "bbbbbbbbbbf"],
            ["f", "bb", "bbbbbbbbbbbb"],
          ],
        },
        {
          clues: [
            ["ccc", "e"],
            ["ee", "d"],
          ],
          left: "ed",
          unit: "c",
          answer: 9,
          steps: [
            ["d", "ee", "从右往左看，甜甜圈能换 2 个马卡龙。"],
            ["ed", "eee", "加上原来的 1 个，一共 3 个马卡龙。"],
            ["ed", "ccccccccc", "每个马卡龙换 3 颗糖果，3 × 3 = 9。"],
          ],
          changes: [
            ["e", "ccc", "cccd"],
            ["d", "ee", "cccee"],
            ["e", "ccc", "cccccce"],
            ["e", "ccc", "ccccccccc"],
          ],
        },
        {
          clues: [
            ["bb", "d"],
            ["a", "ddd"],
          ],
          left: "ab",
          unit: "b",
          answer: 7,
          steps: [
            ["a", "ddd", "先把草莓蛋糕换成 3 个甜甜圈。"],
            ["a", "bbbbbb", "每个甜甜圈换 2 块曲奇，2 × 3 = 6。"],
            ["ab", "bbbbbbb", "加上原来的曲奇，6 + 1 = 7。"],
          ],
          changes: [
            ["a", "ddd", "bddd"],
            ["d", "bb", "bbbdd"],
            ["d", "bb", "bbbbbd"],
            ["d", "bb", "bbbbbbb"],
          ],
        },
        {
          clues: [
            ["cccc", "bb"],
            ["f", "bbb"],
          ],
          left: "fb",
          unit: "c",
          answer: 8,
          steps: [
            ["fb", "bbbb", "用 3 块曲奇换掉布丁，原来的 1 块要保留。"],
            ["bb", "cccc", "每 2 块曲奇看作一组，能换 4 颗糖果。"],
            ["fb", "cccccccc", "4 块曲奇正好分 2 组，4 × 2 = 8。"],
          ],
          changes: [
            ["f", "bbb", "bbbb"],
            ["bb", "cccc", "bbcccc"],
            ["bb", "cccc", "cccccccc"],
          ],
        },
        {
          clues: [
            ["dd", "eeeee"],
            ["a", "dd"],
          ],
          left: "aae",
          unit: "e",
          answer: 11,
          steps: [
            ["a", "dd", "每块草莓蛋糕都能换 2 个甜甜圈。"],
            ["a", "eeeee", "把这 2 个甜甜圈一起换成 5 个马卡龙。"],
            ["aa", "eeeeeeeeee", "2 块蛋糕可以换 2 组，5 × 2 = 10。"],
            ["aae", "eeeeeeeeeee", "加上原来的马卡龙，10 + 1 = 11。"],
          ],
          changes: [
            ["a", "dd", "adde"],
            ["dd", "eeeee", "aeeeeee"],
            ["a", "dd", "ddeeeeee"],
            ["dd", "eeeee", "eeeeeeeeeee"],
          ],
        },
        {
          clues: [
            ["ee", "b"],
            ["bbb", "dd"],
          ],
          left: "ddb",
          unit: "e",
          answer: 8,
          steps: [
            ["dd", "bbb", "把 2 个甜甜圈整组换成 3 块曲奇。"],
            ["ddb", "bbbb", "再算上原来的 1 块曲奇，3 + 1 = 4。"],
            ["ddb", "eeeeeeee", "每块曲奇换 2 个马卡龙，2 × 4 = 8。"],
          ],
          changes: [
            ["b", "ee", "ddee"],
            ["dd", "bbb", "bbbee"],
            ["b", "ee", "bbeeee"],
            ["b", "ee", "beeeeee"],
            ["b", "ee", "eeeeeeee"],
          ],
        },
        {
          clues: [["ab", "ccb"]],
          left: "a",
          unit: "c",
          answer: 2,
          steps: [
            ["ab", "ccb", "找一找，两边是不是都有 1 块曲奇？"],
            ["a", "cc", "两边各拿走 1 块曲奇，剩下的仍然一样重。"],
          ],
          changes: [["a", "cc", "cc"]],
        },
        {
          clues: [["eccc", "de"]],
          left: "d",
          unit: "c",
          answer: 3,
          steps: [
            ["eccc", "de", "两边都有马卡龙，放的位置不同也能抵消。"],
            ["d", "ccc", "两边各去掉 1 个马卡龙，再把左右对调。"],
          ],
          changes: [["d", "ccc", "ccc"]],
        },
        {
          clues: [["fe", "eeee"]],
          left: "ffe",
          unit: "e",
          answer: 7,
          steps: [
            ["fe", "eeee", "右边有 4 个马卡龙，左边有 1 个。"],
            ["f", "eee", "两边各拿走 1 个马卡龙，右边还剩 3 个。"],
            ["ffe", "eeeeeee", "换掉 2 个布丁，再加上原来的 1 个，3 × 2 + 1 = 7。"],
          ],
          changes: [
            ["fe", "eeee", "eeeef"],
            ["fe", "eeee", "eeeeeee"],
          ],
        },
        {
          clues: [["ccccc", "dc"]],
          left: "ddd",
          unit: "c",
          answer: 12,
          steps: [
            ["ccccc", "dc", "比较两边，右边除了甜甜圈还有 1 颗糖果。"],
            ["d", "cccc", "两边各去掉 1 颗糖果，5 − 1 = 4。"],
            ["ddd", "cccccccccccc", "每个甜甜圈换 4 颗糖果，4 × 3 = 12。"],
          ],
          changes: [
            ["d", "cccc", "ccccdd"],
            ["dc", "ccccc", "ccccccccd"],
            ["dc", "ccccc", "cccccccccccc"],
          ],
        },
        {
          clues: [["aee", "eebbb"]],
          left: "abb",
          unit: "b",
          answer: 5,
          steps: [
            ["aee", "eebbb", "这次两边都有 2 个马卡龙。"],
            ["a", "bbb", "两边各拿走 2 个马卡龙，天平仍然平衡。"],
            ["abb", "bbbbb", "1 块蛋糕换 3 块曲奇，再加 2 块，3 + 2 = 5。"],
          ],
          changes: [["a", "bbb", "bbbbb"]],
        },
        {
          clues: [["ddf", "eeeef"]],
          left: "ddd",
          unit: "e",
          answer: 6,
          steps: [
            ["dd", "eeee", "两边各拿走 1 个布丁，剩下的仍然一样重。"],
            ["d", "ee", "两边都平均分成 2 份，4 ÷ 2 = 2。"],
            ["ddd", "eeeeee", "每个甜甜圈换 2 个马卡龙，2 × 3 = 6。"],
          ],
          changes: [
            ["dd", "eeee", "deeee"],
            ["d", "ee", "eeeeee"],
          ],
        },
        {
          clues: [["bbbbb", "fbb"]],
          left: "fff",
          unit: "b",
          answer: 9,
          steps: [
            ["bbbb", "fb", "两边各拿走 1 块曲奇，右边还剩 1 块曲奇。"],
            ["f", "bbb", "两边再各拿走 1 块曲奇，布丁能换 3 块曲奇。"],
            ["fff", "bbbbbbbbb", "每个布丁换 3 块曲奇，3 × 3 = 9。"],
          ],
          changes: [
            ["f", "bbb", "bbbff"],
            ["fbb", "bbbbb", "bbbbbbf"],
            ["fbb", "bbbbb", "bbbbbbbbb"],
          ],
        },
        {
          clues: [["ffc", "ccccc"]],
          left: "fff",
          unit: "c",
          answer: 6,
          steps: [
            ["ff", "cccc", "两边各去掉 1 颗糖果，5 − 1 = 4。"],
            ["f", "cc", "2 个布丁换 4 颗糖果，1 个就换 4 ÷ 2 = 2 颗。"],
            ["fff", "cccccc", "每个布丁换 2 颗糖果，2 × 3 = 6。"],
          ],
          changes: [
            ["f", "cc", "ccff"],
            ["ffc", "ccccc", "cccccc"],
          ],
        },
        {
          clues: [
            ["a", "db"],
            ["d", "bb"],
          ],
          left: "aa",
          unit: "b",
          answer: 6,
          steps: [
            ["d", "bb", "先找甜甜圈能换几块曲奇。"],
            ["a", "bbb", "把第 1 条里的甜甜圈换掉，2 + 1 = 3。"],
            ["aa", "bbbbbb", "每块蛋糕换 3 块曲奇，3 × 2 = 6。"],
          ],
          changes: [
            ["a", "db", "abd"],
            ["a", "db", "bbdd"],
            ["d", "bb", "bbbbd"],
            ["d", "bb", "bbbbbb"],
          ],
        },
        {
          clues: [
            ["af", "eeeee"],
            ["f", "ee"],
          ],
          left: "aae",
          unit: "e",
          answer: 7,
          steps: [
            ["aee", "eeeee", "用 2 个马卡龙换掉第 1 条里的布丁。"],
            ["a", "eee", "两边各去掉 2 个马卡龙，5 − 2 = 3。"],
            ["aae", "eeeeeee", "换掉 2 块蛋糕，还要加上 1 个马卡龙，3 × 2 + 1 = 7。"],
          ],
          changes: [
            ["a", "eee", "aeeee"],
            ["aee", "eeeee", "eeeeeee"],
          ],
        },
        {
          clues: [
            ["af", "fcdd"],
            ["d", "cc"],
          ],
          left: "aa",
          unit: "c",
          answer: 10,
          steps: [
            ["a", "cdd", "在第 1 条的两边各拿走 1 个布丁。"],
            ["a", "ccccc", "2 个甜甜圈换 4 颗糖果，1 + 4 = 5。"],
            ["aa", "cccccccccc", "每块蛋糕换 5 颗糖果，5 × 2 = 10。"],
          ],
          changes: [
            ["a", "cdd", "acdd"],
            ["d", "cc", "acccd"],
            ["d", "cc", "accccc"],
            ["a", "cdd", "ccccccdd"],
            ["d", "cc", "ccccccccd"],
            ["d", "cc", "cccccccccc"],
          ],
        },
        {
          clues: [
            ["aa", "bbbb"],
            ["b", "ccc"],
          ],
          left: "abb",
          unit: "c",
          answer: 12,
          steps: [
            ["a", "bb", "把第 1 条的两边各平分成 2 份，4 ÷ 2 = 2。"],
            ["abb", "bbbb", "换掉蛋糕，再加上原来的 2 块曲奇，2 + 2 = 4。"],
            ["abb", "cccccccccccc", "每块曲奇换 3 颗糖果，3 × 4 = 12。"],
          ],
          changes: [
            ["b", "ccc", "abccc"],
            ["b", "ccc", "acccccc"],
            ["a", "bb", "bbcccccc"],
            ["b", "ccc", "bccccccccc"],
            ["b", "ccc", "cccccccccccc"],
          ],
        },
        {
          clues: [
            ["dde", "eeeee"],
            ["f", "ddd"],
          ],
          left: "fd",
          unit: "e",
          answer: 8,
          steps: [
            ["dd", "eeee", "第 1 条两边各去掉 1 个马卡龙。"],
            ["d", "ee", "两边平均分成 2 份，4 ÷ 2 = 2。"],
            ["f", "eeeeee", "布丁能换 3 个甜甜圈，也就能换 2 × 3 = 6 个马卡龙。"],
            ["fd", "eeeeeeee", "另一个甜甜圈也换成马卡龙，6 + 2 = 8。"],
          ],
          changes: [
            ["f", "ddd", "dddd"],
            ["dd", "eeee", "ddeeee"],
            ["dde", "eeeee", "eeeeeeee"],
          ],
        },
        {
          clues: [
            ["af", "bbbb"],
            ["a", "fff"],
          ],
          left: "aaf",
          unit: "b",
          answer: 7,
          steps: [
            ["ffff", "bbbb", "把第 1 条的蛋糕换成 3 个布丁，3 + 1 = 4。"],
            ["f", "b", "两边平均分成 4 份，1 个布丁和 1 块曲奇一样重。"],
            ["a", "bbb", "1 块蛋糕能换 3 个布丁，也就能换 3 块曲奇。"],
            ["aaf", "bbbbbbb", "两块蛋糕加上一个布丁，3 + 3 + 1 = 7。"],
          ],
          changes: [
            ["af", "bbbb", "abbbb"],
            ["a", "bbb", "bbbbbbb"],
          ],
        },
        {
          clues: [
            ["ae", "cccc"],
            ["aee", "ccccc"],
          ],
          left: "aaa",
          unit: "c",
          answer: 9,
          steps: [
            ["aee", "aec", "把第 2 条右边的 4 颗糖果换成第 1 条左边的甜点。"],
            ["e", "c", "两边各拿走 1 块蛋糕和 1 个马卡龙，剩下的仍一样重。"],
            ["a", "ccc", "把第 1 条的马卡龙换成糖果，两边各去掉 1 颗。"],
            ["aaa", "ccccccccc", "每块蛋糕换 3 颗糖果，3 × 3 = 9。"],
          ],
          changes: [
            ["a", "ccc", "aaccc"],
            ["a", "ccc", "acccccc"],
            ["a", "ccc", "ccccccccc"],
          ],
        },
        {
          clues: [
            ["ad", "bbbbb"],
            ["a", "db"],
          ],
          left: "aad",
          unit: "b",
          answer: 8,
          steps: [
            ["ddb", "bbbbb", "用 1 个甜甜圈和 1 块曲奇换掉第 1 条的蛋糕。"],
            ["dd", "bbbb", "两边各去掉 1 块曲奇，还剩 5 − 1 = 4 块。"],
            ["d", "bb", "平分成 2 份，每个甜甜圈换 4 ÷ 2 = 2 块曲奇。"],
            ["aad", "bbbbbbbb", "每块蛋糕比甜甜圈多 1 块曲奇，3 + 3 + 2 = 8。"],
          ],
          changes: [
            ["ad", "bbbbb", "abbbbb"],
            ["a", "db", "bbbbbbd"],
            ["d", "bb", "bbbbbbbb"],
          ],
        },
      ],
      {
        wide: "f3274813fd8b",
        tall: "3eb5e5178f36",
        logo: "076f5a16db7c",
        a: "725f17a581a7",
        b: "241c12ab7fe6",
        c: "5ca70f3b2f97",
        d: "173c27704221",
        e: "660329c8e876",
        f: "f145071729bc",
        star: "a01fcc3bcbda",
        trophy: "3a54140c3e63",
        pup: "fe88a94914ea",
        book: "b83e120525b3",
        bulb: "ce11a957ca0c",
        map: "9085faa40464",
        store: "af83b6815f6d",
        bowl: "5b7d01f5a59f",
        hat: "1180306873c0",
        gift: "d1b5cc7d3d72",
      },
    ],
    select = (e) => document.querySelector(e),
    ee = (e) => Array.from(document.querySelectorAll(e)),
    k = (e, t) => {
      select(e).innerHTML = t;
    },
    oe = (e, t = false) => {
      var n;
      return (
        ((n = document.getElementById("inline-" + e)) == null ? undefined : n.textContent) ||
        (t ? "./audio/" + e + ".mp3" : "./images/" + e + ".webp")
      );
    },
    g = (e, t = "") => '<img alt="" draggable="false" class="' + t + '" src="' + oe(ye[e]) + '">',
    we = {
      check: '<path d="m4 13 5 5L21 6" stroke-width="3.6"/>',
      plus: '<path d="M4 12h16M12 4v16" stroke-width="3.6"/>',
      minus: '<path d="M4 12h16" stroke-width="3.6"/>',
      scales:
        '<path d="M12 3v18M7 21h10M3 6h18M5 6l-4 9h8zm14 0-4 9h8zM1 15q4 5 8 0m6 0q4 5 8 0" stroke-width="2"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      undo: '<path d="M4 9h10c9 0 9 11 0 11h-3M9 4 4 9l5 5"/>',
      play: '<path fill="currentColor" d="M7 4l13 8L7 20Z"/>',
      pause: '<path fill="currentColor" d="M6 5h3v14H6zM15 5h3v14h-3z"/>',
      swap: '<path d="M3 7h17l-4-4M21 17H4l4 4"/>',
      hand: '<path d="M9 12V4a2 2 0 0 1 4 0v6l2-1 5 2q2 .5 2 3l-1 6q-.2 2-2 2h-8q-2 0-4-2l-5-6c0-2 1-3 3-2l4 3Z"/><path d="M5 7Q2 6 3 3"/>',
      sound: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<path d="M7 7a5 5 0 0 1 10 0c0 4-5 4-5 8M12 20h.1" stroke-width="3.4"/>',
      close: '<path d="M6 6l12 12M18 6 6 18" stroke-width="3"/>',
      ok: '<path d="M4 12l5 5 11-11" stroke-width="3"/>',
      next: '<path d="M4 12h16M13 5l7 7-7 7" stroke-width="3"/>',
      back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
      redo: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
      leaf: '<path fill="currentColor" d="M5 17C1 7 12 5 21 3c0 10-3 18-13 16l9-11Z"/><path d="m3 21 11-10"/>',
      star: '<path d="M10.6 3q1.4-2.8 2.8 0l2.6 4.9 5.2.8q2.3.4.4 2.4L18 15l.9 5q.2 2.5-2.4 1.2L12 19l-4.5 2.2Q5 22.4 5 20l1-5-3.6-3.9Q.5 9 2.8 8.7L8 7.9Z" stroke-width="1.8"/>',
    },
    p = (e, t = 22) =>
      '<svg width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" aria-hidden="true" stroke-width="2.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
      we[e] +
      "</svg>",
    R = (e) => ' aria-label="' + e + '"',
    f = (e, t, n = "", s = "", i = "") =>
      '<button type="button" class="' +
      n +
      '" data-act="' +
      e +
      '" data-v="' +
      s +
      '" ' +
      i +
      ">" +
      t +
      "</button>";
  const Y = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    ie = "bake.balance.v1",
    b = select("#shade"),
    _ = select("#dialog"),
    x = select("#sound"),
    C = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, n) => n,
      ),
    q = {
      a: "草莓蛋糕",
      b: "曲奇",
      c: "糖果",
      d: "甜甜圈",
      e: "马卡龙",
      f: "布丁",
    },
    E = {
      a: "块",
      b: "块",
      c: "颗",
      d: "个",
      e: "个",
      f: "个",
    },
    xe = ["直接代换", "连续代换", "消去相同", "综合挑战"],
    Me = (e) => (e === "a" ? "蛋糕" : q[e]),
    J = (e, t) => t + " " + E[e] + q[e];
  function ce(e) {
    let t = [];
    for (const n of new Set(e)) t.push([n, e.split(n).length - 1]);
    return t;
  }
  function M(e, t = false) {
    return ce(e)
      .map(([n, s]) => s + " " + E[n] + (t ? Me(n) : q[n]))
      .join("和");
  }
  function se(e, t = true) {
    return ce(e)
      .map(
        ([s, i]) =>
          '<span class="snaps">' +
          C(i)
            .map(() => g(s))
            .join(t && i < 3 && e.length <= 3 ? "<i>+</i>" : "") +
          "</span>",
      )
      .join("<i>+</i>");
  }
  function V(e, t) {
    const n = Math.max(e.length, t.length),
      s = e.length + t.length,
      i = s > 8 || n >= 6 ? "tiny" : s > 6 || n >= 5 ? "small" : s > 4 ? "medium" : s === 4 ? "four" : "";
    return (
      '<div role="img" aria-label="' +
      M(e).replace("和", "加") +
      "等于" +
      M(t).replace("和", "加") +
      '的重量" class="eq ' +
      i +
      '"><div>' +
      se(e, s <= 4) +
      "</div><b>=</b><div>" +
      se(t, s <= 4) +
      "</div></div>"
    );
  }
  function le(e) {
    return (
      '<span class="stars">' +
      C(3)
        .map((t) => g("star", t < e ? "" : "off"))
        .join("") +
      "</span>"
    );
  }
  const Re = () => ({
    n: 0,
    wrong: 0,
    done: false,
    exchange: 0,
  });
  let r = {
    k: 0,
    sound: true,
    runs: {},
    stars: {},
  };
  const Z = (e, t) => Number.isInteger(e) && e >= 0 && e <= t;
  try {
    const e = JSON.parse(localStorage.getItem(ie));
    e &&
      Z(e.k, 31) &&
      ((r.k = e.k),
      (r.sound = e.sound !== false),
      S.forEach((t, n) => {
        var u, c;
        const s = (u = e.stars) == null ? undefined : u[n],
          i = (c = e.runs) == null ? undefined : c[n];
        Z(s, 3) && s && (r.stars[n] = s);
        i &&
          Z(i.n, 12) &&
          Z(i.exchange, t.changes.length) &&
          Z(i.wrong, 99999) &&
          typeof i.done == "boolean" &&
          (!i.done || i.n === t.answer) &&
          (r.runs[n] = i);
      }));
  } catch {}
  let a,
    o,
    N,
    de = 0,
    v = 0,
    L = 0,
    d = null,
    F = 0,
    j = false,
    Le = 0,
    fe = "",
    ue = "",
    he = 0;
  const W = () => Object.values(r.stars).reduce((e, t) => e + t, 0),
    ae = () => Object.keys(r.stars).length,
    pe = () => Math.max(1, 3 - o.wrong),
    ge = () => Math.floor(r.k / 8);
  function Q() {
    try {
      localStorage.setItem(ie, JSON.stringify(r));
    } catch {}
  }
  function h(e) {
    var t;
    if (r.sound)
      try {
        const n = oe(e, true);
        x.pause();
        x.volume = 0.58;
        x.getAttribute("src") === n && x.readyState ? (x.currentTime = 0) : (x.src = n);
        (t = x.play()) == null || t.catch(() => {});
      } catch {}
  }
  function O(e, t, n = "", s = "") {
    A();
    G();
    b.hidden && (N = document.activeElement);
    select("#app").inert = true;
    b.hidden = false;
    document.body.classList.add("locked");
    _.className = s;
    _.innerHTML =
      '<div class="dhead"><h2 id="heading">' +
      e +
      "</h2>" +
      f("close", p("close"), "close", "", R("关闭")) +
      '</div><div class="pages">' +
      t +
      "</div>" +
      (n ? '<div class="actions">' + n + "</div>" : "");
    select(".close").focus({
      preventScroll: true,
    });
  }
  function K() {
    A();
    !b.hidden &&
      ((select("#app").inert = false),
      (b.hidden = true),
      (_.innerHTML = ""),
      document.body.classList.remove("locked"),
      N != null &&
        N.isConnected &&
        N.focus({
          preventScroll: true,
        }));
  }
  const B = (e, t, n) =>
      '<linearGradient id="' +
      e +
      '" ' +
      t +
      ">" +
      n
        .map((s, i) => '<stop offset="' + (100 * i) / (n.length - 1) + '%" stop-color="' + s + '"/>')
        .join("") +
      "</linearGradient>",
    U = 'x1="0" y1="0" x2="0" y2="1"';
  function je() {
    const e = C(23)
        .map((n) => {
          const s = n % 5 === 1;
          return (
            '<path d="M380 141v' +
            (s ? 11 : 6) +
            '" transform="rotate(' +
            (n - 11) * 7 +
            ' 380 196)" fill="none" stroke="' +
            (n === 11 ? "#fb592e" : "#784829") +
            '" stroke-width="' +
            (s ? 4 : 2.4) +
            '" stroke-linecap="round"/>'
          );
        })
        .join(""),
      t =
        B("brass", "", ["#b15a10", "#ffbb34", "#ffef9c", "#ffb629", "#ffe17c", "#ec8d1b", "#ac4d13"]) +
        B("gold", U, ["#fff9b6", "#ffdc51", "#ffa31b", "#e5760b", "#ffbd27"]) +
        B("green", "", ["#0b7377", "#35d1bd", "#95f5d8", "#27c4b2", "#00a99c", "#0d756e"]) +
        B("edge", U, ["#adffed", "#52e0c6", "#17b7a9", "#0b928e", "#066664"]) +
        B("foot", U, ["#ffee81", "#ffba13", "#ec7505"]) +
        B("stick", U, ["#edfef5", "#47e0c4", "#13aca4", "#097671"]) +
        B("paper", U, ["#fde7ab", "#fffdec", "#fff5d7"]);
    select("#instrument").innerHTML =
      '<svg width="760" height="330" viewBox="0 0 760 330" preserveAspectRatio="none" fill="none"><defs>' +
      t +
      '<radialGradient id="shadeIn"><stop stop-color="#fff9dd"/><stop offset=".82" stop-color="#fff8d5"/><stop offset="1" stop-color="#eaad5b"/></radialGradient><radialGradient id="fuzz"><stop stop-color="#7c360d" stop-opacity=".67"/><stop offset="1" stop-color="#9a4a10" stop-opacity="0"/></radialGradient></defs><ellipse cx="380" cy="306" rx="285" ry="23" fill="url(#fuzz)"/><ellipse cx="380" cy="304" rx="158" ry="11" fill="url(#fuzz)"/><path d="M300 285Q336 236 335 207H425Q426 236 460 285Z" fill="url(#green)" stroke="#095957" stroke-width="4"/><g id="lever"><rect x="144" y="195" width="472" height="28" rx="14" fill="url(#stick)" stroke="#075652" stroke-width="3"/><rect x="155" y="204" width="450" height="9" rx="4.5" fill="url(#gold)" stroke="#12726b" stroke-width="1.5"/><path d="M159 199h441" stroke="#cffffa" stroke-width="3" stroke-linecap="round"/></g><rect x="246" y="278" width="268" height="28" rx="14" fill="url(#edge)" stroke="#126064" stroke-width="3"/><rect x="237" y="292" width="286" height="16" rx="8" fill="url(#foot)" stroke="#a6530b" stroke-width="3"/><path d="M252 296h256" stroke="#fff2a3" stroke-width="4" stroke-linecap="round"/><path d="M267 290q-5-18 27-27l37-17h98l37 17q32 9 27 27Z" stroke="#126564" stroke-width="3" fill="url(#edge)"/><path d="M277 277Q286 269 308 264M459 266l19 7" stroke="#9ffff2" stroke-width="5" stroke-linecap="round"/><circle cx="380" cy="198" r="84" fill="url(#edge)" stroke="#126164" stroke-width="4"/><circle cx="380" cy="196" r="79" stroke="#baffef" stroke-width="3"/><circle cx="380" cy="196" r="72" fill="url(#gold)" stroke="#974009" stroke-width="3"/><circle cx="380" cy="196" r="61" fill="url(#shadeIn)" stroke="#b86819" stroke-width="3"/><path d="M330 171A55 55 0 0 1 430 171" stroke="#fff" opacity=".68" stroke-width="7"/>' +
      e +
      '<path id="needle" d="M373 200L378 151Q380 145 382 151L387 200Z" fill="#ff5130" stroke="#bf3309" stroke-width="1.7"/><circle cx="380" cy="199" r="13" fill="url(#gold)" stroke="#96471a" stroke-width="3"/><circle cx="377" cy="195" r="4.2" fill="#fffbc1"/><path d="M365 231h30M365 220h30" stroke-width="5" stroke-linecap="round" stroke="#159587"/><path d="M323 184q4-19 20-32" opacity=".58" stroke="#fff" stroke-linecap="round" stroke-width="5"/></svg>';
  }
  const qe =
    '<svg class="plate" viewBox="0 0 302 115" preserveAspectRatio="none" aria-hidden="true"><path d="M139 47h24v46h-24z" fill="url(#brass)" stroke="#ae5d11" stroke-width="2.5"/><circle cx="151" cy="93" r="19" fill="url(#gold)" stroke="#84420e" stroke-width="3"/><circle cx="151" cy="93" r="10.5" fill="url(#edge)" stroke="#825525" stroke-width="2"/><circle cx="148" cy="89" r="3.5" fill="#e2fff9"/><rect x="120" y="57" width="62" height="15" rx="7" fill="url(#gold)" stroke="#a65711" stroke-width="3"/><path d="M10 26Q19 64 104 66H198Q283 64 292 26Z" stroke="#a0560d" stroke-width="3" fill="url(#brass)"/><path d="M19 34Q50 54 151 54T283 34Q276 65 151 65T19 34Z" fill="#a84008" opacity=".28"/><ellipse cx="151" cy="26" rx="148" ry="24" fill="url(#gold)" stroke="#9d5316" stroke-width="3"/><ellipse cx="151" cy="22" rx="145" ry="20" fill="#fff5b4" stroke="#ffda40" stroke-width="3"/><ellipse cx="151" cy="23" rx="133" ry="16" fill="url(#paper)" stroke="#e88815" stroke-width="2"/><path d="M27 33q25 7 59 7M230 39l36-5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></svg>';
  function P(e) {
    Le = e;
    const t = e * 7,
      n = ((224 * Math.sin((t * Math.PI) / 180)) / 330) * 100;
    select("#lever").style.transform = "rotate(" + t + "deg)";
    select("#needle").style.transform = "rotate(" + e * 54 + "deg)";
    select("#left").style.bottom = 9900 / 330 + n + "%";
    select("#right").style.bottom = 9900 / 330 - n + "%";
  }
  function T(e, t, n = false) {
    const s = t.length,
      i = s < 4 ? s : s === 4 ? 2 : s <= 6 ? 3 : 4,
      u = select(e),
      c = e === "#left";
    let m = C(Math.ceil(s / i))
      .map((w) => "<span>" + [...t.slice(w * i, (w + 1) * i)].map((be) => g(be)).join("") + "</span>")
      .join("");
    u.innerHTML =
      qe +
      (s
        ? '<span class="pile n' + s + (n ? " new" : "") + '">' + m + "</span>"
        : '<span class="mystery">?</span>');
    u.setAttribute(
      "aria-label",
      (c ? "左盘" : "右盘") +
        (t ? M(t) : "为空") +
        (o.done ? "" : c ? "，点一下换成等重的甜点" : "，点一下放入" + J(a.unit, 1)),
    );
  }
  function ve() {
    const e = o.exchange ? a.changes[o.exchange - 1][2] : a.left;
    T("#left", e);
    T("#right", a.unit.repeat(o.n));
    P(0);
  }
  function H(e, t = false) {
    K();
    G();
    clearTimeout(he);
    r.k = e;
    a = S[e];
    j = false;
    fe = "";
    ue = "";
    (t || !r.runs[e]) && (r.runs[e] = Re());
    o = r.runs[e];
    Ge();
    Q();
  }
  function te() {
    const e = "第 " + (r.k + 1) + " 关";
    k("#map", f("map", g("map") + "<span>" + e + "</span>" + p("down"), "cap", "", R("选择关卡，当前" + e)));
    k(
      "#settings",
      f("map", g("star") + "<span>" + W() + "</span>", "score", "", R("已收集 " + W() + " 颗星，查看关卡")) +
        f(
          "sound",
          p(r.sound ? "sound" : "mute"),
          "circle",
          "",
          R(r.sound ? "关闭音效" : "打开音效") + ' aria-pressed="' + r.sound + '"',
        ) +
        f("help", p("help"), "circle", "", R("游戏说明")),
    );
  }
  function Be() {
    const e = "右盘放<b>几" + E[a.unit] + q[a.unit] + "</b>，天平才能平衡？",
      t = a.clues
        .map(
          (n, s) =>
            '<div class="clue"><em>线索' + (a.clues.length === 2 ? s + 1 : "") + "</em>" + V(...n) + "</div>",
        )
        .join("");
    k(
      "#mission",
      '<div class="ticket' +
        (a.clues.length === 2 ? " two" : "") +
        '">' +
        g("pup", "pup") +
        '<div class="clues">' +
        t +
        "</div><h2>" +
        e +
        "</h2></div>",
    );
  }
  function y(e = "", t = "") {
    fe = e;
    ue = t;
    const n =
      e ||
      (o.done
        ? "天平平衡啦！"
        : o.exchange === a.changes.length
          ? "数一数左盘，再把右盘配平。"
          : "点左盘换一换，点 ＋ 往右盘放" + q[a.unit]);
    k(
      "#guide",
      '<div class="message ' + t + '">' + (t ? "" : p("hand", 20)) + "<span>" + n + "</span></div>",
    );
  }
  function ne() {
    const e = J(a.unit, 1);
    if (o.done)
      (k(
        "#controls",
        '<div class="summary">' +
          le(pe()) +
          "<div><b>天平平衡啦！</b><p>" +
          M(a.left, true).replace("和", " + ") +
          " = " +
          J(a.unit, a.answer) +
          "</p></div></div>",
      ),
        k(
          "#tools",
          f("again", p("redo") + "再玩一次", "tool") +
            f("lesson", g("book") + "看讲解", "tool") +
            f("next", (r.k === 31 ? "关卡地图" : "下一关") + p("next"), "tool primary"),
        ),
        y("第 " + (r.k + 1) + " 关挑战成功", "pass"));
    else {
      const t = (n, s) => f(n, p(n), "stepper " + n, "", R(s + e));
      k(
        "#controls",
        '<div id="count">' +
          t("minus", "拿走") +
          f(
            "snack",
            g(a.unit) + '<strong id="n">' + o.n + "</strong><span>" + E[a.unit] + "</span>",
            "snack",
            "",
            R("点一下或拖到右盘，放入" + e),
          ) +
          t("plus", "放入") +
          "</div>" +
          f("weigh", p("scales") + "称一称", "weigh primary"),
      );
      k(
        "#tools",
        f("hint", g("bulb") + "提示", "tool") +
          f("lesson", g("book") + "分步讲解", "tool") +
          f("reset", p("redo") + "重来", "tool"),
      );
      y();
    }
    z();
  }
  function z() {
    for (const e of ee("#app button")) {
      const t = e.dataset.act;
      e.disabled =
        (j && t !== "sound") ||
        (o.done && (t === "swap" || t === "put")) ||
        (t === "minus" && !o.n) ||
        (t === "plus" && o.n === 12);
    }
  }
  function Ge() {
    select("#app").className = (o.done ? "done " : "") + (a.clues.length > 1 ? "dual" : "");
    te();
    Be();
    ve();
    ne();
  }
  function Xe() {
    if (!o.done) {
      if ((P(0), o.exchange === a.changes.length))
        ((o.exchange = 0), T("#left", a.left, true), y("左盘已换回原来的甜点。", "note"), h("back"));
      else {
        const [e, t, n] = a.changes[o.exchange++];
        T("#left", n, true);
        h("add");
        y(M(e, true) + " 换成 " + M(t, true) + "，一样重！", "note");
      }
      Q();
    }
  }
  function D(e, t) {
    if (o.done) return;
    const n = o.n + e;
    if (n < 0 || n > 12) {
      h("oops");
      y(n < 0 ? "右盘还是空的。" : "右盘最多放 12 " + E[a.unit] + "，先称一称吧。", "warn");
      return;
    }
    P(0);
    o.n = n;
    const s = t || select(".snack img").getBoundingClientRect();
    if ((T("#right", a.unit.repeat(n)), (select("#n").textContent = n), e > 0 && !Y())) {
      const i = ee("#right .pile img"),
        u = i[i.length - 1];
      if (u != null && u.animate) {
        const c = u.getBoundingClientRect(),
          m = s.left + s.width / 2 - c.x - c.width / 2,
          w = s.top + s.height / 2 - c.y - c.height / 2;
        u.animate(
          [
            {
              transform: "translate(" + m + "px," + w + "px) scale(.6) rotate(20deg)",
            },
            {
              transform: "translate(" + m * 0.32 + "px," + (w * 0.2 - 22) + "px) scale(1.05)",
            },
            {
              transform: "translate(0,0)",
            },
          ],
          {
            duration: t ? 165 : 275,
            easing: "ease-out",
          },
        );
      }
    }
    h(e > 0 ? "add" : "back");
    n ? y("右盘放了 " + J(a.unit, n) + "，称一称吧！", "note") : y();
    z();
    Q();
  }
  function He() {
    if (!o.n) {
      h("tap");
      y("先点 ＋，往右盘放" + q[a.unit] + "吧！", "note");
      return;
    }
    if (o.done || j) return;
    j = true;
    z();
    h("weigh");
    const e = Math.sign(o.n - a.answer);
    y("正在称重…", "note");
    P(e || 0.46);
    he = setTimeout(
      () => {
        var t;
        if (((j = false), e)) {
          o.wrong++;
          z();
          h("oops");
          y(e < 0 ? "右盘太轻了，再放一些试试！" : "右盘太重了，拿走一些试试！", "warn");
          const n = select("#guide .message");
          Y() ||
            (t = n.animate) == null ||
            t.call(
              n,
              [
                {
                  transform: "translateX(5px)",
                },
                {
                  transform: "translateX(-5px)",
                },
                {
                  transform: "translateX(0)",
                },
              ],
              {
                duration: 195,
              },
            );
        } else
          ((o.done = true),
            (r.stars[r.k] = Math.max(r.stars[r.k] || 0, pe())),
            P(0),
            select("#app").classList.add("done"),
            te(),
            ne(),
            h("win"),
            !Y() && Element.prototype.animate && Ie());
        Q();
      },
      Y() ? 18 : 510,
    );
  }
  function Ie() {
    for (let e = 0; e < 27; e++) {
      const t = document.createElement("i");
      t.className = "confetti";
      t.style.left = Math.random() * 99 + "%";
      t.style.background = ["#f55436", "#ffca29", "#88e259", "#40becd", "#ff8596"][e % 5];
      document.body.append(t);
      t.animate(
        [
          {
            transform: "translateY(-4vh) rotate(0)",
          },
          {
            transform: "translateY(106vh) rotate(670deg)",
          },
        ],
        {
          duration: 1300 + Math.random() * 1e3,
          delay: Math.random() * 290,
          fill: "both",
        },
      ).onfinish = () => t.remove();
    }
  }
  function Ae() {
    o.exchange = o.n = 0;
    ve();
    ne();
    Q();
    h("back");
  }
  function Ce() {
    var e;
    r.k === 31 ? $() : (h("start"), H(r.k + 1, (e = r.runs[r.k + 1]) == null ? undefined : e.done));
  }
  function Ee() {
    O(
      "甜点天平怎么玩？",
      '<div class="intro">' +
        g("pup") +
        "<b>一样重的甜点可以互相代换。</b></div><h3>先看线索</h3><p>等号表示两边一样重。每关的甜点重量可能不同，要按本关线索来推理。</p><h3>动手换一换</h3><p>点左盘，把一组甜点换成一样重的另一组。全部换好后再点一次，左盘就能恢复原样。</p><h3>配好右盘再称重</h3><p>点加号、右盘或下方甜点，每次放 1 件，也可以把甜点拖到右盘。点减号拿走 1 件。摆放时天平暂时固定，点“称一称”后才会摆动，重的一边会下沉。</p><h3>怎样收集星星？</h3><p>第一次称对得 3 星，第二次称对得 2 星，之后称对得 1 星。看提示、点左盘和看讲解都不扣星。“重来”只清空摆法，过关后可以重玩刷新星数。进度只保存在当前浏览器。</p>",
      f("close", "我知道了", "primary"),
    );
  }
  function $(e = ge()) {
    de = e;
    const t = xe
        .map((u, c) =>
          f(
            "tab",
            g(["store", "bowl", "hat", "gift"][c]) + "<b>" + u + "</b>",
            "tab",
            c,
            'aria-pressed="' + (e === c) + '"',
          ),
        )
        .join(""),
      n = C(8)
        .map((u) => {
          const c = e * 8 + u,
            m = c === r.k,
            w = r.stars[c] || 0;
          return f(
            "level",
            g(S[c].left[0]) + "<strong>第 " + (c + 1) + " 关</strong>" + le(w),
            "node" + (m ? " active" : "") + (w ? " passed" : ""),
            c,
            R("第 " + (c + 1) + " 关，" + w + " 颗星"),
          );
        })
        .join(""),
      s = ae() === 32,
      i = s
        ? '<div class="victory">' +
          g("trophy") +
          (W() === 96 ? "满星通关，恭喜甜点小大师！" : "全部通关啦！再试试收集 96 颗星吧！") +
          "</div>"
        : "";
    O(
      "甜点关卡",
      '<div class="progress"><b>完成 ' +
        ae() +
        " / 32 关</b><span>" +
        g("star") +
        W() +
        " / 96</span></div>" +
        i +
        '<div class="tabs">' +
        t +
        '</div><div class="nodes">' +
        n +
        "</div>",
      f("random", p("swap") + "随机一关", "secondary") + f("focus", s ? "挑战低星关" : "继续闯关", "primary"),
      "atlas",
    );
  }
  function Qe() {
    var t;
    let e = S.findIndex((n, s) => !r.stars[(s + r.k) % 32]);
    if (e >= 0) e = (e + r.k) % 32;
    else {
      const n = Math.min(...Object.values(r.stars));
      e = S.findIndex((s, i) => r.stars[i] === n);
    }
    h("start");
    H(e, (t = r.runs[e]) == null ? undefined : t.done);
  }
  function Ze() {
    const e = [
        "先看哪一组甜点能直接换。左盘有几组，就换几次。别漏掉原来就有的甜点。",
        "两条线索里都出现了哪种甜点？用它作中间的一步，再换成右盘需要的甜点。",
        "找找等号两边相同的甜点。两边各拿走同样多的同种甜点，剩下的还一样重。",
        "试着把一条线索中的甜点换到另一条里。找出两边相同的部分，再计算。",
      ],
      t =
        o.exchange === a.changes.length
          ? "左盘已经全部换好，数一数就知道右盘该放多少了。"
          : o.exchange
            ? "下一步，看看左盘的" + M(a.changes[o.exchange][0], true) + "还能换成什么？"
            : e[ge()];
    O(
      "想一想",
      '<div class="intro">' +
        g("bulb") +
        "<b>" +
        t +
        '</b></div><div class="guideBox">' +
        a.clues.map((n) => V(...n)).join("") +
        "</div><p>左盘原来有" +
        M(a.left) +
        "，要换成" +
        q[a.unit] +
        "。点左盘就能动手试试。</p>",
      f("lesson", "分步讲解", "secondary") + f("close", "我来试试", "primary"),
    );
  }
  function A() {
    clearTimeout(L);
    L = 0;
  }
  function Ue() {
    v = 0;
    O(
      "分步讲解",
      '<div id="lesson"></div>',
      f("prev", p("back") + "上一步", "secondary") +
        f("auto", p("play") + "播放", "primary") +
        f("forward", "下一步" + p("next"), "secondary"),
      "lesson",
    );
    I();
  }
  function I() {
    const [e, t, n] = a.steps[v],
      s = v === a.steps.length - 1,
      i = M(a.left, true).replace("和", " + ") + " = 几" + E[a.unit] + q[a.unit] + "？",
      u = '<div class="recap">' + a.clues.map((c) => V(...c)).join("") + "</div>";
    k(
      "#lesson",
      '<div class="ask">' +
        i +
        "</div>" +
        u +
        '<div class="stepHead"><b>第 ' +
        (v + 1) +
        " 步</b><span>" +
        a.steps.map((c, m) => '<i class="' + (m <= v ? "on" : "") + '"></i>').join("") +
        '</span></div><div class="worked">' +
        V(e, t) +
        "<p>" +
        n +
        "</p></div>" +
        (s
          ? '<p class="final">' +
            (o.done ? "答对啦！右盘要放 " : "所以右盘要放 ") +
            J(a.unit, a.answer) +
            "。</p>"
          : ""),
    );
    select("[data-act=prev]").disabled = !v;
    k("[data-act=forward]", s ? (o.done ? "知道了" : "我来称") : "下一步" + p("next"));
    k("[data-act=auto]", L ? p("pause") + "暂停" : s ? p("redo") + "重播" : p("play") + "播放");
  }
  function re(e) {
    if ((A(), v + e === a.steps.length)) {
      K();
      return;
    }
    v = Math.max(0, v + e);
    I();
  }
  function Ne() {
    if (L) {
      A();
      I();
      return;
    }
    const e = a.steps.length - 1;
    v === e && (v = 0);
    function t() {
      if (b.hidden || !select("#lesson")) {
        A();
        return;
      }
      v++;
      v === e ? ((L = 0), h("start")) : ((L = setTimeout(t, 3e3)), h("tap"));
      I();
    }
    L = setTimeout(t, 2700);
    I();
  }
  let X = null;
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || e.pointerType !== "touch") return;
      const t = e.target.closest("#app button:enabled");
      X = t
        ? {
            button: t,
            x: e.clientX,
            y: e.clientY,
            id: e.pointerId,
          }
        : null;
    },
    true,
  );
  document.addEventListener("pointercancel", () => {
    X = null;
  });
  document.addEventListener(
    "pointerup",
    (e) => {
      if (!X || X.id !== e.pointerId) return;
      const { button: t, x: n, y: s } = X;
      X = null;
      !(
        (d != null && d.active) ||
        !t.isConnected ||
        t.disabled ||
        !b.hidden ||
        Math.hypot(n - e.clientX, s - e.clientY) > 11
      ) && ((F = performance.now() + 400), ke(t.dataset.act, +t.dataset.v, t));
    },
    true,
  );
  function G() {
    var e;
    d &&
      (d.active && (F = performance.now() + 400),
      d.b.classList.remove("lifting"),
      select("#right").classList.remove("over"),
      (e = select("#ghost")) == null || e.remove(),
      (d = null));
  }
  function me(e, t) {
    const n = select("#right").getBoundingClientRect();
    return e >= n.left - 6 && e <= n.right + 6 && t >= n.top - 10 && t <= n.bottom + 15;
  }
  document.addEventListener("pointerdown", (e) => {
    var n;
    if (e.button !== 0 || !e.isPrimary || d) return;
    F = 0;
    const t = e.target.closest(".snack");
    !t ||
      !b.hidden ||
      j ||
      o.done ||
      ((d = {
        id: e.pointerId,
        b: t,
        x: e.clientX,
        y: e.clientY,
        active: false,
      }),
      (n = t.setPointerCapture) == null || n.call(t, e.pointerId));
  });
  document.addEventListener("pointermove", (e) => {
    if (e.pointerId !== (d == null ? undefined : d.id)) return;
    const t = e.clientX,
      n = e.clientY;
    if (!d.active) {
      if (Math.hypot(t - d.x, n - d.y) < 7) return;
      d.active = true;
      d.b.classList.add("lifting");
      document.body.insertAdjacentHTML("beforeend", '<div id="ghost">' + g(a.unit) + "</div>");
    }
    select("#ghost").style.transform =
      "translate(" + t + "px," + n + "px) translate(-50%,-65%) rotate(-10deg)";
    select("#right").classList.toggle("over", me(t, n));
  });
  document.addEventListener("pointerup", (e) => {
    var s;
    if (e.pointerId !== (d == null ? undefined : d.id)) return;
    const t = d.active && me(e.clientX, e.clientY),
      n = (s = select("#ghost")) == null ? undefined : s.getBoundingClientRect();
    G();
    t && D(1, n);
  });
  for (const e of ["pointercancel", "lostpointercapture"])
    document.addEventListener(e, (t) => {
      t.pointerId === (d == null ? undefined : d.id) && G();
    });
  window.addEventListener("blur", G);
  function ke(e, t, n) {
    var s, i;
    if (!(j && e !== "sound"))
      switch (
        (["lesson", "close", "map", "help", "auto", "prev", "forward", "tab"].includes(e) && h("tap"), e)
      ) {
        case "snack":
        case "put":
        case "plus":
          D(1);
          break;
        case "minus":
          D(-1);
          break;
        case "swap":
          Xe();
          break;
        case "reset":
          Ae();
          break;
        case "weigh":
          He();
          break;
        case "again":
          h("start");
          H(r.k, true);
          break;
        case "next":
          Ce();
          break;
        case "hint":
          h("hint");
          Ze();
          break;
        case "lesson":
          Ue();
          break;
        case "auto":
          Ne();
          break;
        case "prev":
          re(-1);
          break;
        case "forward":
          re(1);
          break;
        case "help":
          Ee();
          break;
        case "close":
          K();
          break;
        case "sound":
          r.sound = !r.sound;
          Q();
          x.pause();
          te();
          z();
          h("tap");
          break;
        case "map":
          $();
          break;
        case "tab":
          $(t);
          break;
        case "level":
          h("start");
          H(t, (s = r.runs[t]) == null ? undefined : s.done);
          break;
        case "focus":
          Qe();
          break;
        case "random": {
          const u = C(8)
              .map((m) => m + de * 8)
              .filter((m) => m !== r.k),
            c = u[Math.floor(Math.random() * u.length)];
          h("start");
          H(c, (i = r.runs[c]) == null ? undefined : i.done);
          break;
        }
      }
  }
  document.addEventListener("click", (e) => {
    if (e.detail && performance.now() < F) return;
    if (e.target === b) {
      K();
      return;
    }
    const t = e.target.closest("button[data-act]");
    !t || t.disabled || (!b.hidden && !b.contains(t)) || ke(t.dataset.act, +t.dataset.v, t);
  });
  document.addEventListener("keydown", (e) => {
    if (b.hidden) {
      if (!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === "Escape") {
          G();
          return;
        }
        if (j || o.done || d) return;
        ["ArrowRight", "+", "="].includes(e.key) && (e.preventDefault(), D(1));
        ["ArrowLeft", "-", "Backspace"].includes(e.key) && (e.preventDefault(), D(-1));
      }
    } else if ((e.key === "Escape" && K(), e.key === "Tab")) {
      const t = ee("#dialog button:enabled"),
        n = t[0],
        s = t[t.length - 1];
      document.activeElement === (e.shiftKey ? n : s) && (e.preventDefault(), (e.shiftKey ? s : n).focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (G(), x.pause(), L && (A(), I()));
  });
  je();
  H(r.k);
})();
