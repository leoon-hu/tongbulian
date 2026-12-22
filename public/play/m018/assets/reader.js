"use strict";

(() => {
  const _e = [
      [
        {
          clues: [["a", "bb"]],
          left: "aa",
          unit: "b",
          answer: 4,
          steps: [
            ["a", "bb", "1 块草莓蛋糕和 2 块曲奇一样重。"],
            ["aa", "bbbb", "两块蛋糕各换 2 块曲奇，合起来是 2 + 2 = 4 块。"],
          ],
          changes: [
            ["a", "bb", "abb"],
            ["a", "bb", "bbbb"],
          ],
          hint: "先看一块蛋糕能换几块曲奇，再把两组曲奇合起来。",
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
          hint: "每个甜甜圈换一组糖果，数数一共有几组。",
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
          hint: "从右往左读线索，想想每个马卡龙能换几颗糖果。",
        },
        {
          clues: [["cccc", "f"]],
          left: "ff",
          unit: "c",
          answer: 8,
          steps: [
            ["f", "cccc", "把等号两边对调，1 个布丁和 4 颗糖果一样重。"],
            ["ff", "cccccccc", "有 2 个布丁，需要 4 × 2 = 8 颗糖果。"],
          ],
          changes: [
            ["f", "cccc", "ccccf"],
            ["f", "cccc", "cccccccc"],
          ],
          hint: "把糖果看成一组，两个布丁能换几组呢？",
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
          hint: "只换掉蛋糕，别漏掉原来的甜甜圈。",
        },
        {
          clues: [["ee", "f"]],
          left: "eff",
          unit: "e",
          answer: 5,
          steps: [
            ["f", "ee", "每个布丁换 2 个马卡龙。"],
            ["ff", "eeee", "2 个布丁各换 2 个马卡龙，2 × 2 = 4 个。"],
            ["eff", "eeeee", "别忘了原来的 1 个马卡龙，1 + 4 = 5。"],
          ],
          changes: [
            ["f", "ee", "eeef"],
            ["f", "ee", "eeeee"],
          ],
          hint: "先换两个布丁，再加上原有的马卡龙。",
        },
        {
          clues: [["bbbb", "dd"]],
          left: "d",
          unit: "b",
          answer: 2,
          steps: [
            ["dd", "bbbb", "2 个甜甜圈合起来和 4 块曲奇一样重。"],
            ["d", "bb", "两边各平均分成 2 份，1 个甜甜圈换 4 ÷ 2 = 2 块曲奇。"],
          ],
          changes: [["d", "bb", "bb"]],
          hint: "把两边的甜点都平均分成两份，再看其中一份。",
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
          hint: "把两块蛋糕一起换掉，再数所有的布丁。",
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
          hint: "先把蛋糕换成甜甜圈，再把甜甜圈逐个换成曲奇。",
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
          hint: "从第二条开始，把布丁换成马卡龙，再看第一条。",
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
          hint: "算出一块蛋糕能换几块曲奇，再想想两块呢？",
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
            ["d", "ee", "从右往左读第 2 条，1 个甜甜圈能换 2 个马卡龙。"],
            ["ed", "eee", "加上原来的 1 个，一共 3 个马卡龙。"],
            ["ed", "ccccccccc", "每个马卡龙换 3 颗糖果，3 × 3 = 9。"],
          ],
          changes: [
            ["e", "ccc", "cccd"],
            ["d", "ee", "cccee"],
            ["e", "ccc", "cccccce"],
            ["e", "ccc", "ccccccccc"],
          ],
          hint: "甜甜圈可以换成马卡龙，把所有马卡龙都换成糖果吧。",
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
          hint: "蛋糕要换两次才变成曲奇，别忘了原来的曲奇。",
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
          hint: "先把布丁换成曲奇，再把曲奇每两块分成一组。",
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
          hint: "每块蛋糕都能换一对甜甜圈，把每一对整组换掉。",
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
          hint: "先把两个甜甜圈一起换成曲奇，再回到第一条线索。",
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
          hint: "线索两边都有曲奇，把两边的曲奇同时拿走试试。",
        },
        {
          clues: [["eccc", "de"]],
          left: "d",
          unit: "c",
          answer: 3,
          steps: [
            ["eccc", "de", "两边都有 1 个马卡龙，可以同时拿走。"],
            ["d", "ccc", "两边各去掉 1 个马卡龙，1 个甜甜圈就能换 3 颗糖果。"],
          ],
          changes: [["d", "ccc", "ccc"]],
          hint: "先找两边相同的马卡龙，去掉后还剩什么？",
        },
        {
          clues: [["fe", "eeee"]],
          left: "ffe",
          unit: "e",
          answer: 7,
          steps: [
            ["fe", "eeee", "右边有 4 个马卡龙，左边有 1 个。"],
            ["f", "eee", "两边各拿走 1 个马卡龙，右边还剩 3 个。"],
            ["ffe", "eeeeeee", "换掉 2 个布丁，再加原来的 1 个马卡龙，3 × 2 + 1 = 7。"],
          ],
          changes: [
            ["fe", "eeee", "eeeef"],
            ["fe", "eeee", "eeeeeee"],
          ],
          hint: "线索两边各拿走一个马卡龙，就能看出布丁能换什么。",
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
          hint: "先把线索两边各拿走一颗糖果，再看一个甜甜圈有多重。",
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
          hint: "线索两边的马卡龙一样多，可以一起去掉。",
        },
        {
          clues: [["ddf", "eeeef"]],
          left: "ddd",
          unit: "e",
          answer: 6,
          steps: [
            ["dd", "eeee", "两边各拿走 1 个布丁，剩下的仍然一样重。"],
            ["d", "ee", "两边各平均分成 2 份，每份有 4 ÷ 2 = 2 个马卡龙。"],
            ["ddd", "eeeeee", "每个甜甜圈换 2 个马卡龙，2 × 3 = 6。"],
          ],
          changes: [
            ["dd", "eeee", "deeee"],
            ["d", "ee", "eeeeee"],
          ],
          hint: "先消去两边的布丁，再把剩下的甜点各分成相等的两份。",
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
          hint: "右边有几块曲奇，就从两边各拿走几块曲奇。",
        },
        {
          clues: [["ffc", "ccccc"]],
          left: "fff",
          unit: "c",
          answer: 6,
          steps: [
            ["ff", "cccc", "两边各去掉 1 颗糖果，5 − 1 = 4。"],
            ["f", "cc", "2 个布丁换 4 颗糖果，1 个就换 4 ÷ 2 = 2 颗糖果。"],
            ["fff", "cccccc", "每个布丁换 2 颗糖果，2 × 3 = 6。"],
          ],
          changes: [
            ["f", "cc", "ccff"],
            ["ffc", "ccccc", "cccccc"],
          ],
          hint: "两边各去掉一颗糖果，再想想一个布丁能换多少。",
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
            ["d", "bb", "第 2 条告诉我们，1 个甜甜圈能换 2 块曲奇。"],
            ["a", "bbb", "把第 1 条里的甜甜圈换掉，2 + 1 = 3。"],
            ["aa", "bbbbbb", "每块蛋糕换 3 块曲奇，3 × 2 = 6。"],
          ],
          changes: [
            ["a", "db", "abd"],
            ["a", "db", "bbdd"],
            ["d", "bb", "bbbbd"],
            ["d", "bb", "bbbbbb"],
          ],
          hint: "用第二条线索把第一条里的甜甜圈换掉，再看一块蛋糕有多重。",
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
          hint: "用马卡龙换掉第一条里的布丁，再消去两边相同的部分。",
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
            ["a", "ccccc", "2 个甜甜圈换 4 颗糖果，加上原来那颗，1 + 4 = 5。"],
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
          hint: "先消去两边的布丁，再把甜甜圈都换成糖果。",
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
            ["a", "bb", "把第 1 条的两边都平分成 2 份，4 ÷ 2 = 2。"],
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
          hint: "把第一条线索两边都平分成两份，先算出一块蛋糕能换几块曲奇。",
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
          hint: "先把第一条两边各拿走一个马卡龙，再算一个甜甜圈的重量。",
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
            ["f", "b", "两边各平均分成 4 份，1 个布丁和 1 块曲奇一样重。"],
            ["a", "bbb", "1 块蛋糕能换 3 个布丁，也就能换 3 块曲奇。"],
            ["aaf", "bbbbbbb", "两块蛋糕加上一个布丁，3 + 3 + 1 = 7。"],
          ],
          changes: [
            ["af", "bbbb", "abbbb"],
            ["a", "bbb", "bbbbbbb"],
          ],
          hint: "把第一条里的蛋糕换成布丁，再比较布丁和曲奇的个数。",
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
            ["aee", "aec", "把第 2 条中的 4 颗糖果换成蛋糕和马卡龙各 1 个。"],
            ["e", "c", "两边各拿走 1 块蛋糕和 1 个马卡龙，剩下的仍一样重。"],
            ["a", "ccc", "第 1 条里，马卡龙换成糖果后，两边各去掉 1 颗。"],
            ["aaa", "ccccccccc", "每块蛋糕换 3 颗糖果，3 × 3 = 9。"],
          ],
          changes: [
            ["a", "ccc", "aaccc"],
            ["a", "ccc", "acccccc"],
            ["a", "ccc", "ccccccccc"],
          ],
          hint: "比较两条线索，左边多了什么，右边又多了什么？",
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
            ["d", "bb", "两边各平分成 2 份，1 个甜甜圈能换 4 ÷ 2 = 2 块曲奇。"],
            ["aad", "bbbbbbbb", "每块蛋糕换 2 + 1 = 3 块曲奇，合起来是 3 + 3 + 2 = 8。"],
          ],
          changes: [
            ["ad", "bbbbb", "abbbbb"],
            ["a", "db", "bbbbbbd"],
            ["d", "bb", "bbbbbbbb"],
          ],
          hint: "用第二条线索换掉第一条里的蛋糕，再从两边各去掉一块曲奇。",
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
        hat: "1180306873c0",
      },
      [
        "837d304cddcf",
        "4cdb4a905f68",
        "258c7987db02",
        "39c37f81550b",
        "d768461ae4c5",
        "63cdc269121a",
        "77f915ca9d5e",
        "231d539d9d88",
        "cafc875f4e92",
        "d13449de3771",
        "bb524bacfd17",
        "baab92391c9d",
        "66f1a739426b",
        "1040c72bff23",
        "a58b38831e3f",
        "27a75b228bb0",
        "ca7eb8f6e924",
        "65bcf6776bbe",
        "96cf5c810715",
        "fd57907150ce",
        "81bdc7f804f4",
        "cf88648f9ea3",
        "98303acaef7f",
        "d00f5326fc2a",
        "c2497a9aa051",
        "975fa1205165",
        "50688d1804cd",
        "f3c34013086c",
        "f0973f62702e",
        "8e7aea3968bf",
        "4f3452efa0c6",
        "7df2bb345f70",
        "b4a5d4e7be0f",
        "d2cd5e8cf3d5",
        "b409c6f577b9",
        "4803fa680138",
        "0963a607cdd7",
        "1cb615690a2f",
        "06f18f9a70c4",
        "438b5a4cf2aa",
      ],
      [
        [0.068, 0.53],
        [0.067, 0.34],
        [0.048, 0.34],
        [0.064, 0.48],
        [0.067, 0.55],
        [0.051, 0.6],
        [0.067, 0.391],
        [0.068, 0.5],
        [0.049, 0.41],
        [0.065, 0.57],
        [0.065, 0.88],
        [0.067, 1.254],
        [0.067, 0.63],
        [0.07, 4.992],
        [0.064, 5.592],
        [0.069, 4.776],
        [0.053, 4.965],
        [0.07, 5.4],
        [0.047, 5.616],
        [0.067, 2.52],
        [0.07, 2.496],
        [0.07, 3.192],
        [0.068, 2.494],
        [0.047, 0.81],
        [0.048, 0.96],
        [0.048, 0.88],
        [0.048, 0.8],
        [0.038, 0.76],
        [0.048, 0.52],
        [0.048, 0.64],
        [0.045, 0.712],
        [0.045, 0.639],
        [0.048, 0.658],
        [0.048, 0.801],
        [0.04, 0.43],
        [0.048, 0.376],
        [0.044, 0.65],
        [0.066, 0.76],
        [0.045, 0.662],
        [0.047, 0.78],
      ],
      [
        "欢迎来到甜点屋！读一读线索，想想右盘该放几个甜点。",
        "等号两边一样重。把左盘的甜点换一换，看看能换成几个。",
        "先换成中间的甜点，再接着换。别忘了数一数有几组。",
        "等号两边都有相同的甜点，可以从两边去掉同样多的那一种。",
        "找出两条线索中相同的甜点。先代换，再消去相同的部分。",
        "点左盘，看看每一步是怎么换的。换完以后，总重量不变。",
        "右盘轻了，再放一点试试。",
        "右盘重了，拿掉一些试试。",
        "天平平衡啦！你找到了正确的数量。",
        "真棒！你已经完成了全部挑战。",
        "草莓蛋糕",
        "曲奇",
        "糖果",
        "甜甜圈",
        "马卡龙",
        "布丁",
        "和",
        "一样重",
        "几块",
        "几个",
        "几颗",
        "块",
        "个",
        "颗",
        "加上",
        "两",
        "一样重？",
      ],
    ],
    select = (e) => document.querySelector(e),
    Ae = (e) => [...document.querySelectorAll(e)],
    et = (e, t = 22, r = 24, n = "") =>
      `<svg class="${n}" width="${t}" height="${t}" viewBox="0 0 ${r} ${r}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,
    tt = {
      next: "M9 5l7 7-7 7",
      close: "M6 6l12 12M6 18 18 6",
      back: "M20 12H4m7-7-7 7 7 7",
      down: "M5 9l7 7 7-7",
      sound: "M3 9h4l5-5v16l-5-5H3zm13 0q3 3 0 6m3-10q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6",
      stop: "M6 5h12v14H6z",
      lock: "M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5zm7 4v2",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 4.4 2.6Q12 12 12 14m0 3v.1",
      pin: "M12 22S4 14.5 4 9a8 8 0 1 1 16 0c0 5.5-8 13-8 13zm3-13a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
      note: "M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M11 8h5m-5 5h4",
      pen: "M15 5l4 4M3 21l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16zm10 0h8",
      ok: "M4 12l5 5L20 6",
      hint: "M8.5 17c0-4-4-4-4-9a7.5 7.5 0 0 1 15 0c0 5-4 5-4 9zM10 21h4m-2-4v-6m-3-2 3 3 3-3",
      reset: "M3 11a9 9 0 1 1 3 8M3 4v7h7",
      undo: "M9 4l-6 6 6 6m-6-6h11q7 0 7 10",
      del: "M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7",
      flag: "M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0",
      erase: "M3 15l10-12 9 7-10 11H9zm4-5 9 7m-6 4h11",
      home: "M2 12 12 3l10 9m-17-1v10h5v-7h4v7h5V11",
      map: "M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15m8-12v15",
      plus: "M4 12h16M12 4v16",
      minus: "M4 12h16",
      exchange: "M3 7h17l-4-4M21 17H4l4 4",
      scale: "M12 2v19M6 21h12M3 5h18M5 5 1 15h8zm14 0-4 10h8zM1 15q4 7 8 0m6 0q4 7 8 0",
      arrow: "M3 12h17l-6-6m0 12 6-6",
      play: "M6 3l13 9-13 9z",
      cancel: "M3 3l18 18M3 21 21 3",
    },
    h = (e, t = 22) => et('<path d="' + tt[e] + '"/>', t),
    [se, ze, rt, nt, me] = _e,
    V = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, r) => r,
      ),
    $ = (e) => String(e).replace(/[&<>"']/g, (t) => "&#" + t.charCodeAt(0) + ";"),
    u = (e, t = "", r = "") => {
      var n;
      return (
        '<img alt="" draggable="false" src="' +
        (((n = window.__art) == null ? undefined : n[ze[e]]) || "./art/" + ze[e] + ".webp") +
        '" class="' +
        t +
        '" ' +
        r +
        ">"
      );
    },
    i = (e, t, r = "", n = "", a = "") =>
      '<button type="button" class="' +
      r +
      '" data-do="' +
      e +
      '" ' +
      (n ? 'aria-label="' + $(n) + '" title="' + $(n) + '"' : "") +
      " " +
      a +
      ">" +
      t +
      "</button>",
    k = (e, t) => i(e, h("sound", 21), "listen", t),
    Ve = (e) =>
      '<span class="stars">' +
      V(3)
        .map((t) => u("star", t < e ? "" : "dim"))
        .join("") +
      "</span>",
    ae = {
      a: "草莓蛋糕",
      b: "曲奇",
      c: "糖果",
      d: "甜甜圈",
      e: "马卡龙",
      f: "布丁",
    },
    ge = {
      a: "块",
      b: "块",
      c: "颗",
      d: "个",
      e: "个",
      f: "个",
    },
    P = (e, t, r = false) => t + " " + ge[e] + (r && e === "a" ? "蛋糕" : ae[e]),
    ve = ["直接代换", "连续代换", "消去相同", "综合挑战"],
    we = (e) => Array.from(new Set(e), (t) => [t, e.split(t).length - 1]),
    z = (e, t = false) =>
      we(e)
        .map(([r, n]) => P(r, n, t))
        .join("加"),
    Ie = (e = false) => {
      const t = P(o.unit, "几");
      return z(o.left, true) + "和" + (e ? "<strong>" + t + "</strong>" : t) + "一样重？";
    };
  function Re(e, t = false, r = "") {
    const n = e.length > 5 || t,
      a = n || e.length >= 3 ? "" : "<i>+</i>";
    return we(e)
      .map(([l, f]) => {
        let w = r.split(l).length - 1;
        return f > 4 || (n && f >= 3)
          ? '<span class="times">' + u(l) + "<em>× " + f + "</em></span>"
          : V(f)
              .map((g) => u(l, g < w ? "gone" : ""))
              .join(a);
      })
      .join("<i>+</i>");
  }
  function Me([e, t], r = "") {
    const n = e.length + t.length,
      a = r === "compact" || n >= 8;
    return (
      '<div class="equation ' +
      (n >= 7 ? "long" : n >= 5 ? "medium" : "") +
      '" role="img" aria-label="' +
      z(e) +
      "与" +
      z(t) +
      '一样重"><span>' +
      Re(e, a) +
      "</span><b>=</b><span>" +
      Re(t, a) +
      "</span></div>"
    );
  }
  const De = "cocoa.equivalence.lab.v1",
    q = select("#shade"),
    st = () => ({
      n: 0,
      swap: 0,
      miss: 0,
      done: false,
    });
  let s = {
      id: 0,
      fx: true,
      talk: true,
      stars: {},
      saved: {},
      errors: [],
    },
    o,
    d,
    K = "",
    D,
    at = 0,
    p = null,
    be = 0,
    ot = 0,
    A = false,
    U = false,
    Ze,
    qe,
    F,
    Je;
  const x = (e, t = 31) => Number.isInteger(e) && e >= 0 && e <= t,
    Ue = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  try {
    const e = JSON.parse(localStorage.getItem(De));
    e &&
      x(e.id) &&
      ((s.id = e.id),
      (s.fx = e.fx !== false),
      (s.talk = e.talk !== false),
      Array.isArray(e.errors) && (s.errors = e.errors.filter((t) => x(t))),
      se.forEach((t, r) => {
        var a, l;
        x((a = e.stars) == null ? undefined : a[r], 3) && e.stars[r] > 0 && (s.stars[r] = e.stars[r]);
        const n = (l = e.saved) == null ? undefined : l[r];
        n &&
          x(n.n, 12) &&
          x(n.miss, 1e6) &&
          x(n.swap, t.changes.length) &&
          typeof n.done == "boolean" &&
          (!n.done || n.n === t.answer) &&
          (s.saved[r] = n);
      }));
  } catch {}
  const ke = () => Object.values(s.stars).reduce((e, t) => e + t, 0),
    ye = () => Object.keys(s.stars).length,
    _ = () => Math.floor(s.id / 8),
    Ee = () => Math.max(1, 3 - d.miss);
  function oe(e) {
    clearTimeout(Ze);
    const t = select("#toast");
    t.hidden = false;
    t.textContent = e;
    Ze = setTimeout(() => (t.hidden = true), 1700);
  }
  let Ge = false;
  function C() {
    try {
      localStorage.setItem(De, JSON.stringify(s));
    } catch {
      Ge || oe("此浏览器下进度仅临时保存");
      Ge = true;
    }
  }
  function ee() {
    select("#map").innerHTML = i(
      "levels",
      u("map") + "第" + (s.id + 1) + "关" + h("down", 16),
      "map",
      "选关，第 " + (s.id + 1) + " 关",
    );
    select("#tools").innerHTML =
      i("stats", u("star") + "<b>" + ke() + "</b>", "points", "查看成绩") +
      i("sound", h(s.fx ? "sound" : "mute"), "circle", s.fx ? "关闭游戏声音" : "开启游戏声音") +
      i("help", h("help", 24), "circle", "玩法与设置");
  }
  const H = ([e, t]) => [...e].find((r) => t.includes(r));
  function ie(e) {
    var r;
    let t = o.clues[e].slice();
    for (let n = 0; n < (((r = d.cut) == null ? undefined : r[e]) || 0) && n < 5; n++) {
      const a = H(t);
      a && (t = t.map((l) => l.replace(a, "")));
    }
    return t;
  }
  function it(e) {
    let t = H(ie(e));
    d.cut = d.cut || {};
    d.cut[e] = t ? (d.cut[e] || 0) + 1 : 0;
    C();
    Ye();
    select("#clues .known:nth-child(" + (e + 1) + ")").classList.add("fresh");
    L(t ? "两边各拿走 <strong>" + P(t, 1) + "</strong>，仍然一样重。" : "线索已还原，还可以再消去一次。");
    m(t ? "hint" : "back");
  }
  function xe() {
    let e = Ae(".equation");
    for (let r of e) r.style.removeProperty("font-size");
    const t = e.map((r) => {
      let n =
        r.lastElementChild.getBoundingClientRect().right - r.firstElementChild.getBoundingClientRect().left;
      return n > r.clientWidth - 2 ? (parseFloat(getComputedStyle(r).fontSize) * (r.clientWidth - 3)) / n : 0;
    });
    e.forEach((r, n) => {
      t[n] > 0 && (r.style.fontSize = t[n] + "px");
    });
  }
  window.addEventListener("resize", xe);
  function Ye() {
    let e = o.clues
      .map((t, r) => {
        const n = ie(r);
        return (
          '<div class="known">' +
          (H(t)
            ? i(
                "cut:" + r,
                H(n) ? "消去" : "还原",
                "tag cut",
                H(n) ? "两边各拿掉一个" + ae[H(n)] : "还原这条线索",
              )
            : '<span class="tag">线索' + (o.clues.length > 1 ? " " + (r + 1) : "") + "</span>") +
          Me(n) +
          k("clue:" + r, "听线索 " + (r + 1)) +
          "</div>"
        );
      })
      .join("");
    select("#clues").className = o.clues.length === 2 ? "dual" : "";
    select("#clues").innerHTML =
      '<div class="sheet">' +
      e +
      '<div class="question ' +
      (Ie().length > 17 ? "long" : "") +
      '"><span>' +
      Ie(true) +
      "</span>" +
      k("read", "听问题") +
      "</div></div>";
    xe();
  }
  const L = (e = "", t = "") => {
    let r = select("#guide");
    r.className = t;
    let n =
      e ||
      (d.done
        ? "天平平衡了！左右两边一样重。"
        : o.clues.some((a, l) => H(ie(l)))
          ? "点“消去”，两边拿掉相同的甜点。"
          : "点左盘换一换，在右盘放入" + ae[o.unit] + "。");
    r.innerHTML = u("pup") + "<div>" + n + "</div>";
  };
  function ue(e = "") {
    const t = d.swap ? o.changes[d.swap - 1][2] : o.left;
    Ne("left", t, e);
    const r = d.swap === o.changes.length;
    select("#switcher").innerHTML = i(
      "swap",
      h(r ? "reset" : "exchange", 21) + (r ? "还原" : "换一换"),
      "swap",
    );
  }
  function Be(e = "") {
    Ne("right", o.unit.repeat(d.n), e);
    const t = select("#counter");
    t.children.length ||
      (t.innerHTML =
        i("remove", h("minus", 23), "adjust remove", "减少一个") +
        i("add", u(o.unit) + "<b></b>", "amount", "点一下加一个，或拖到右盘") +
        i("add", h("plus", 23), "adjust add", "添加一个"));
    select("#counter b").textContent = d.n;
    select(".remove").disabled = !d.n;
    select(".add").disabled = d.n >= 12;
    select(".amount").setAttribute("aria-label", P(o.unit, d.n) + "，点击或拖动添加");
  }
  function Oe() {
    select("nav").innerHTML =
      i("hint", u("bulb") + "提示", "tool") +
      i(
        d.done ? "finish" : "weigh",
        h(d.done ? "ok" : "scale", 27) + (d.done ? "已过关" : "称一称"),
        "primary check",
      ) +
      i("demo", u("book") + "讲解", "tool");
  }
  function J(e, t = false, r = true) {
    x(e) &&
      (B(),
      le(),
      clearTimeout(qe),
      clearTimeout(F),
      (A = false),
      (U = false),
      (s.id = e),
      (o = se[e]),
      (t || !s.saved[e]) && (s.saved[e] = st()),
      (d = s.saved[e]),
      C(),
      (select("#counter").innerHTML = ""),
      ee(),
      Ye(),
      ue(),
      Be(),
      Oe(),
      te(0),
      L(),
      r && (m("start"), d.done || Pe(1 + _(), 670)),
      d.done && Y());
  }
  function lt() {
    if (d.swap === o.changes.length) ((d.swap = 0), ue("swap"), L("已还原左盘，可以重新换一换。"), m("back"));
    else {
      const [e, t] = o.changes[d.swap++];
      ue("swap");
      const r = d.swap === o.changes.length;
      L(
        "<strong>" +
          z(e, true) +
          "</strong> 换成 <strong>" +
          z(t, true) +
          "</strong>" +
          (r ? "，换好啦！" : "。"),
        "exchanged",
      );
      m("hint");
    }
    C();
  }
  function fe(e) {
    if (d.done) {
      Y();
      return;
    }
    let t = d.n + e;
    if (!x(t, 12)) {
      oe("右盘最多放 12 个甜点");
      return;
    }
    d.n = t;
    U && te(0);
    U = false;
    C();
    Be(e > 0 ? "plus" : "");
    L(t ? "右盘有 <strong>" + P(o.unit, d.n) + "</strong>，称一称吧！" : "");
    m(e > 0 ? "add" : "back");
  }
  function ct() {
    if (d.done) {
      Y();
      return;
    }
    if (!d.n) {
      L("先点右边的 ＋ 号，放入" + ae[o.unit] + "吧！");
      m("hint");
      return;
    }
    m("weigh");
    const e = d.n - o.answer;
    if (e) {
      U || (d.miss++, (s.errors = [s.id, ...s.errors.filter((t) => t !== s.id)]));
      U = true;
      C();
      te(Math.sign(e) * Math.min(8.2, 4 + Math.abs(e)));
      L(e < 0 ? "右盘轻了，再放一点试试。" : "右盘重了，拿掉一些试试。", "miss");
      clearTimeout(F);
      F = setTimeout(() => {
        m("oops");
        Pe(e < 0 ? 6 : 7, 430);
      }, 370);
      return;
    }
    te(0);
    A = true;
    d.done = true;
    s.errors = s.errors.filter((t) => t !== s.id);
    s.stars[s.id] = Math.max(s.stars[s.id] || 0, Ee());
    C();
    ee();
    Oe();
    L("天平平衡了！左右两边一样重。", "success");
    select("#bench").classList.add("rightAnswer");
    F = setTimeout(() => m("win"), 400);
    qe = setTimeout(
      () => {
        A = false;
        select("#bench").classList.remove("rightAnswer");
        Y(true);
      },
      Ue() ? 600 : 980,
    );
  }
  function B() {
    E();
    re.pause();
    clearTimeout(F);
  }
  const M = (e, t, r = false) =>
      '<linearGradient id="' +
      e +
      '" x2="' +
      (r ? 1 : 0) +
      '" y2="' +
      (r ? 0 : 1) +
      '">' +
      t
        .split(" ")
        .map((n, a, l) => '<stop offset="' + a / (l.length - 1) + '" stop-color="#' + n + '"/>')
        .join("") +
      "</linearGradient>",
    dt =
      M("bar", "fffbd1 ffc847 f79c0c d97908 9a4810") +
      M("gold", "c5670b ffbc2c fff28d ffb525 e88512 ffc13b b85e05", true) +
      M("glow", "fffedb ffd856 f8ac17 ffcd38 fffac0") +
      M("jade", "5fefe0 28d2bc 0cbba3 069583 067063") +
      M("deep", "047469 007467 0bc5a3") +
      M("green", "006559 06ae9d 7cf5cf 02baa3 037661", true) +
      M("bread", "a45b17 f49f0e ffd841 fff2a2") +
      M("paper", "ffe1ac fffbe3 fffef1 fff0b8") +
      M("steel", "ffe572 fffcd9 f7a01b d97302"),
    ce = (e, t, r, n = "") =>
      '<svg class="' +
      n +
      '" viewBox="0 0 ' +
      e +
      " " +
      t +
      '" preserveAspectRatio="none" aria-hidden="true">' +
      r +
      "</svg>";
  function ut() {
    const e = V(21)
      .map(
        (t) =>
          '<path d="M400 176v' +
          (t % 5 ? 6 : 11) +
          '" transform="rotate(' +
          (t - 10) * 7 +
          ' 400 228)" stroke="' +
          (t === 10 ? "#10b485" : "#95562b") +
          '" stroke-linecap="round" stroke-width="' +
          (t % 5 ? 2.8 : 4.5) +
          '"/>',
      )
      .join("");
    select("#machine").innerHTML = ce(
      800,
      360,
      `<defs>${dt}
 <radialGradient id="shadeA"><stop stop-color="#773111" stop-opacity=".49"/><stop offset="1" stop-color="#aa4915" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="400" cy="339" rx="189" ry="23" fill="url(#shadeA)"/>
 <g stroke-linejoin="round" stroke="#964715" stroke-width="2.2">
 <path d="M285 336Q273 324 290 311H510Q527 324 515 336C490 355 310 355 285 336Z" fill="url(#gold)"/>
 <path d="M288 324Q277 303 310 299L490 299Q523 303 512 324Q491 343 400 342Q309 343 288 324" fill="url(#deep)" stroke="#005849"/>
 <path d="M296 316Q297 303 325 297L346 272H454L475 297Q503 303 504 316Q475 335 400 334Q325 335 296 316" fill="url(#jade)" stroke="#036f5c"/>
 <path d="M310 309Q329 302 335 282L349 242L451 242L465 282Q471 302 490 309C468 325 331 325 310 309" fill="url(#green)" stroke="#006152"/>
 <path d="M318 310Q347 320 390 320" stroke="#c6ffde" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M350 277H450L455 291Q400 309 345 291Z" fill="url(#gold)"/>
 </g>
 <g class="arm" fill="url(#bar)" stroke-linejoin="round">
 <path d="M174 201L400 193L626 201Q650 210 626 230L400 236L174 230Q150 213 174 201" fill="url(#deep)" stroke="#884614" stroke-width="3"/>
 <path d="M174 203L400 196L626 203V211L400 206L174 211Z"/>
 <path d="M174 222L400 224L626 222V228L400 233L174 228Z" fill="url(#glow)"/>
 <path d="M205 215L317 213M483 213L595 215" stroke="#32dcc7" stroke-width="3" stroke-linecap="round"/>
 </g>
 <path d="M361 178L384 142Q400 120 416 142L439 178" fill="url(#green)" stroke="#017a65" stroke-width="3"/>
 <circle cx="400" cy="143" r="10" fill="url(#glow)" stroke="#bf690e" stroke-width="2"/>
 <circle cx="400" cy="221" r="78" fill="url(#jade)" stroke="#006457" stroke-width="3"/>
 <path d="M329 206A73 73 0 0 1 452 170" stroke="#d1ffe1" fill="none" stroke-width="4" stroke-linecap="round"/>
 <circle cx="400" cy="221" r="68" fill="url(#glow)" stroke="#93521a" stroke-width="2.5"/>
 <circle cx="400" cy="221" r="59.5" fill="url(#paper)" stroke="#be6c0b" stroke-width="3"/>
 ${e}
 <path d="M397 168h6l-3 5z" fill="#1faa87"/>
 <g class="needle"><path d="M396 230L398.8 180Q400 174 401.5 180L405 230L404 244H396Z" fill="#eb4625" stroke="#ac301b" stroke-width="1.5"/><path d="M398 223L400 194" stroke="#ffb273" stroke-width="2"/></g>
 <circle cx="400" cy="228" r="12" fill="url(#bar)" stroke="#924517" stroke-width="1.8"/>
 <circle cx="400" cy="227" r="6.7" fill="url(#glow)"/>
 <g fill="#c98431"><path d="M400 247l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/><path d="M373 253h9m36 0h9" stroke="#ce913f" stroke-width="3" stroke-linecap="round"/></g>`,
    );
    for (let t of ["left", "right"]) {
      let r = t === "left" ? "swap" : "add";
      select("#" + t).innerHTML = i(
        r,
        ce(
          336,
          116,
          `<g stroke-linejoin="round">
 <rect x="153" y="35" width="30" height="49" rx="12" fill="url(#gold)" stroke="#a3520d" stroke-width="2"/>
 <circle cx="168" cy="78" r="21" fill="url(#jade)" stroke="#935018" stroke-width="2.7"/>
 <circle cx="168" cy="78" r="14" fill="url(#bar)" stroke="#8c450f" stroke-width="2.5"/>
 <circle cx="168" cy="77" r="8" fill="url(#glow)"/>
 <path d="M125 46Q140 65 168 63Q196 65 211 46" fill="url(#gold)" stroke="#984809" stroke-width="2.5"/>
 <path d="M6 17C13 84 323 84 330 17Z" fill="url(#gold)" stroke="#ad5009" stroke-width="2.7"/>
 <path d="M24 31Q71 52 144 53" stroke="#ffeb6f" stroke-width="4" fill="none" stroke-linecap="round"/>
 <ellipse cx="168" cy="19" rx="164" ry="17.5" fill="url(#glow)" stroke="#c37014" stroke-width="2.7"/>
 <ellipse cx="168" cy="18" rx="153" ry="12.4" fill="url(#bread)"/>
 </g>`,
          "dish",
        ) +
          '<span class="pile"></span>' +
          ce(
            336,
            116,
            `<path d="M4 18C18 37 318 37 332 18V24C323 48 13 48 4 24Z" fill="url(#bar)" stroke="#ce7405" stroke-width="1.3"/>
 <path d="M9 20C40 37 295 37 327 20" fill="none" stroke="#ffffb7" stroke-width="4.2" stroke-linecap="round"/>
 <path d="M34 29Q66 34 95 34" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>`,
            "lip",
          ),
        "pan",
      );
    }
  }
  function te(e) {
    const t = select("#bench").style,
      r = (e * Math.PI) / 180,
      n = ((Math.sin(r) * 226) / 360) * 100,
      a = ((1 - Math.cos(r)) * 226) / 8;
    t.setProperty("--rad", e + "deg");
    t.setProperty("--dy", n + "%");
    t.setProperty("--dx", a + "%");
    t.setProperty("--ang", e * 5 + "deg");
  }
  function Ne(e, t, r = "") {
    const n = select("#" + e + " .pile"),
      a = select("#" + e + " .pan"),
      l = t.length;
    if (
      (a.setAttribute(
        "aria-label",
        e === "left" ? "左盘有" + z(t) + "，点一下等量代换" : "右盘有" + P(o.unit, l) + "，点一下添加",
      ),
      !l)
    ) {
      n.innerHTML = '<span class="ask">' + u(o.unit) + "<b>×</b><i>?</i></span>";
      return;
    }
    const f = l <= 4 ? l : l <= 6 ? 3 : l <= 8 ? 4 : l <= 9 ? 3 : 4,
      w = Math.ceil(l / f);
    let g = Math.min(92 / f, w === 1 ? 35 : w === 2 ? 24 : 16.8);
    n.innerHTML = [...t]
      .map((S, T) => {
        const Z = Math.floor(T / f),
          O = T % f,
          y = Math.min(f, l - Z * f),
          Q = 50 + (O - (y - 1) / 2) * g * 1.01,
          N = Z * g * (w === 3 ? 1.81 : 2.04),
          W = r === "swap" || (r === "plus" && T === l - 1);
        return u(
          S,
          W ? "hop" : "",
          'style="width:' +
            g +
            "%;left:" +
            Q +
            "%;bottom:" +
            N +
            "%;--d:" +
            Math.min(5, T) * 20 +
            "ms;z-index:" +
            (4 - Z) +
            '"',
        );
      })
      .join("");
  }
  const re = select("#sound"),
    j = select("#voice"),
    Le = (e) => {
      var t;
      return ((t = window.__tracks) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
    };
  let v,
    G = 0,
    he = [],
    b,
    We;
  const X = new Map();
  function Ce() {
    if (!(location.protocol === "file:" && !window.__tracks))
      try {
        v || (v = new (window.AudioContext || window.webkitAudioContext)());
        v.state === "suspended" && v.resume().catch(() => {});
      } catch {}
  }
  function E() {
    clearTimeout(We);
    G++;
    j.pause();
    j.onended = j.onerror = null;
    for (const e of he)
      try {
        e.stop();
      } catch {}
    he = [];
    b == null || b.classList.remove("playing");
    b = null;
  }
  function m(e) {
    s.fx && ((re.src = Le(e)), re.play().catch(() => {}));
  }
  async function ft(e) {
    if (!X.has(e)) {
      const t = (async () => {
        let r;
        if (window.__tracks) {
          const n = window.__tracks[e].split(",")[1];
          r = Uint8Array.from(atob(n), (a) => a.charCodeAt(0)).buffer;
        } else {
          const n = await fetch(Le(e));
          if (!n.ok) throw Error();
          r = await n.arrayBuffer();
        }
        return await new Promise((n, a) => v.decodeAudioData(r, n, a));
      })();
      X.set(e, t);
      t.catch(() => X.delete(e));
    }
    return await X.get(e);
  }
  async function Xe(e, t) {
    const r = b;
    if ((E(), t && r === t)) return;
    Ce();
    const n = G,
      a = e.map((S) => rt[S]);
    re.pause();
    b = t;
    b == null || b.classList.add("playing");
    const l = () => {
      n === G && E();
    };
    if (v)
      try {
        const S = await Promise.all(a.map(ft));
        if (n !== G) return;
        if (v.state !== "running") throw Error();
        let T = v.currentTime + 0.025;
        S.forEach((Z, O) => {
          let y = v.createBufferSource();
          y.buffer = Z;
          y.connect(v.destination);
          O === S.length - 1 && (y.onended = l);
          const Q = e[O],
            N = nt[Q],
            W = N[0],
            He = Math.min(N[1], Z.duration) - W,
            je = S.length > 1 && Q >= 29 && Q !== 30 && Q !== 39 ? 1.18 : 1;
          y.playbackRate.value = je;
          y.start(T, W, He);
          he.push(y);
          T += He / je + ([30, 39].includes(Q) ? 0.34 : 0.004);
        });
        return;
      } catch {}
    let f = 0;
    const w = () => {
        n === G && (l(), oe("暂时无法播放，请查看文字或稍后再试。"));
      },
      g = () => {
        if (n === G) {
          if (f === a.length) {
            l();
            return;
          }
          j.src = Le(a[f++]);
          j.onended = g;
          j.onerror = w;
          j.play().catch(w);
        }
      };
    g();
  }
  function Pe(e, t = 300) {
    s.fx &&
      s.talk &&
      !document.hidden &&
      (We = setTimeout(() => {
        document.hidden || Xe([e + 13]);
      }, t));
  }
  function pe(e) {
    let t = [];
    for (let [r, n] of we(e))
      (t.length && t.push(37),
        t.push(n === 2 ? 38 : n, 34 + "块个颗".indexOf(ge[r]), 23 + "abcdef".indexOf(r)));
    return t;
  }
  function de(e) {
    return [...pe(e[0]), 29, ...pe(e[1]), 30];
  }
  function ht() {
    return [...pe(o.left), 29, 31 + "块个颗".indexOf(ge[o.unit]), 23 + "abcdef".indexOf(o.unit), 39];
  }
  function le() {
    K &&
      (E(),
      (q.hidden = true),
      (q.innerHTML = ""),
      (K = ""),
      select("#game").removeAttribute("inert"),
      document.body.classList.remove("locked"),
      D != null &&
        D.isConnected &&
        D.focus({
          preventScroll: true,
        }));
  }
  function I(e, t, r, n = "") {
    K || (D = document.activeElement);
    E();
    select("#toast").hidden = true;
    K = e;
    select("#game").setAttribute("inert", "");
    document.body.classList.add("locked");
    q.hidden = false;
    q.innerHTML = `<section role="dialog" aria-modal="true" aria-labelledby="title" class="box ${e}"><div class="bar"><h2 id="title">${t}</h2>${i("close", h("close"), "close", "关闭")}</div><div class="content">${r}</div>${n ? '<div class="barButtons">' + n + "</div>" : ""}</section>`;
    select(".example") && xe();
    select(".close").focus({
      preventScroll: true,
    });
  }
  function Fe(e) {
    ot = e;
    const t = ve
      .map((n, a) => i("tab:" + a, n, a === e ? "on" : "", "", 'aria-pressed="' + (e === a) + '"'))
      .join("");
    let r = V(8)
      .map((n) => {
        let a = e * 8 + n;
        return i(
          "level:" + a,
          "<b>" + (a + 1) + "</b>" + Ve(s.stars[a] || 0),
          a === s.id ? "now" : "",
          "第 " + (a + 1) + " 关" + (s.stars[a] ? "，" + s.stars[a] + " 颗星" : ""),
        );
      })
      .join("");
    I(
      "levels",
      u("map") + "选择关卡",
      `<div class="tabs">${t}</div>
 <div class="intro">${k("say:" + (1 + e), "听这一组的代换方法")}<p>${me[e + 1]}</p></div>
 <div class="grid">${r}</div>${i("stats", u("star") + ke() + " / 96 颗星　已过 " + ye() + " 关" + h("next", 17), "scoreline")}`,
      i("errors", "错题本（" + s.errors.length + "）", "secondary") + i("close", "继续练习", "primary"),
    );
  }
  function pt() {
    const e = ve
      .map((t, r) => {
        const n = V(8).reduce((a, l) => a + (s.stars[r * 8 + l] || 0), 0);
        return i("tab:" + r, "<span>" + t + "</span>" + u("star") + n + " / 24 " + h("next", 18), "row");
      })
      .join("");
    I(
      "record",
      u("trophy") + "我的成绩",
      '<div class="stats"><div><b>' +
        ye() +
        " / 32</b>闯过的关卡</div><div><b>" +
        ke() +
        " / 96</b>收集的星星</div></div>" +
        e +
        '<p class="note">第一次称准得 3 颗星。每次调整后再称错少 1 颗，过关至少得 1 颗。每关保留最高星数。</p>',
      i("errors", "错题本（" + s.errors.length + "）", "secondary") + i("levels", "去选关", "primary"),
    );
  }
  function mt() {
    let e = s.errors
      .map((t) =>
        i(
          "retry:" + t,
          "<b>第 " + (t + 1) + " 关</b><span>" + ve[Math.floor(t / 8)] + "</span>再试试" + h("next", 18),
          "row",
        ),
      )
      .join("");
    I(
      "errors",
      h("note") + "错题本",
      e
        ? '<p class="note">选择关卡重新练习，称对后会自动移出。</p>' + e
        : '<div class="empty">' + u("trophy") + "<p>现在没有待订正的题目。</p></div>",
      i("levels", "选择关卡", "secondary") + i("close", "回到天平", "primary"),
    );
  }
  function Ke() {
    const e = (t, r, n) =>
      i(
        "toggle:" + t,
        "<span>" + r + "<small>" + n + "</small><i></i>",
        "setting " + (s[t] ? "on" : ""),
        "",
        'role="switch" aria-checked="' + s[t] + '"',
      );
    I(
      "help",
      u("hat") + "玩法与设置",
      `<div class="intro">${k("say:0", "听介绍")}<p>${me[0]}</p></div><ol>
 <li>每关只看本关的线索。相同的甜点一样重，等号表示两边总重量相同。</li>
 <li>线索旁有“消去”时，点一下就能从等号两边各拿走一个相同的甜点。</li>
 <li>点左盘或“换一换”。每次换成等重的甜点，左盘的总重量不变。${k("say:5", "听代换操作")}</li>
 <li>点右盘、点加号或拖动加减号中间的甜点，给右盘添加甜点。点减号拿走一个，最多放 12 个。</li>
 <li>放好后点“称一称”。只有称的时候天平才显示轻重，较重的一边会下沉。</li>
 </ol>
 ${e("fx", "游戏声音", "控制音效和自动讲解，仍可手动点读")}
 ${e("talk", "自动讲解", "切换关卡时听方法，称完听反馈")}
 <p class="note">点左上角切换关卡、查看成绩和错题。进度保存在这个浏览器。键盘可用左右方向键减、加，空格换一换，回车称一称。</p>`,
      i("reset", "重做本关", "secondary") + i("close", "知道了", "primary"),
    );
  }
  function gt() {
    I(
      "tip",
      u("bulb") + "想一想",
      '<div class="tipBody">' +
        u("pup") +
        "<p>" +
        $(o.hint) +
        '</p></div><div class="intro">' +
        k("say:" + (_() + 1), "听本组解题方法") +
        "<p>" +
        me[_() + 1] +
        "</p></div>",
      i("demo", "分步讲解", "secondary") + i("close", "我来试试", "primary"),
    );
  }
  function vt(e) {
    at = e;
    const t = o.steps[e],
      r = e === o.steps.length - 1;
    let n = o.steps
      .map((a, l) => i("demo:" + l, l + 1, l === e ? "on" : "", "第 " + (l + 1) + " 步"))
      .join("");
    I(
      "demo",
      u("book") + "分步讲解",
      `<div class="dots">${n}</div><div class="example">${Me(t)}${k("line:" + e, "听这一步相等的数量关系")}</div><div class="tipBody">${u("pup")}<p>${$(t[2])}</p></div>
 <p class="note">${r ? "换算完成！右盘放 " + P(o.unit, o.answer) + " 就能平衡。" : "看一看，这一步为什么能让左右两边仍然一样重？"}</p>`,
      i("demo:" + (e - 1), "上一步", "secondary", "", e ? "" : "disabled") +
        i(r ? "close" : "demo:" + (e + 1), r ? "回到天平" : "下一步" + h("arrow", 19), "primary"),
    );
  }
  function wt() {
    if (Ue()) return;
    clearTimeout(Je);
    const e = select("#sprinkles");
    e.innerHTML = V(42)
      .map(
        (t) =>
          '<i style="left:' +
          Math.random() * 99 +
          "%;animation-delay:" +
          Math.random() * 0.46 +
          "s;background:" +
          ["#ff4f68", "#ffbd15", "#00cabb", "#49a3ff", "#b06af4"][t % 5] +
          '"></i>',
      )
      .join("");
    Je = setTimeout(() => (e.innerHTML = ""), 2300);
  }
  function Y(e = false) {
    let t = ye() === se.length,
      r = s.id === 31,
      n = r ? (t ? "stats" : "todo") : "next";
    I(
      "victory",
      u("trophy") + (t ? "全部通关啦！" : "天平平衡啦！"),
      `<div class="won">${Ve(Ee())}${k("say:" + (t ? 9 : 8), "听鼓励")}</div>
 <div class="example">${Me([o.left, o.unit.repeat(o.answer)])}${k("answer", "听完整答案")}</div>
 <p class="answer">${z(o.left, true)}和 <strong>${P(o.unit, o.answer)}</strong> 一样重。</p>
 <div class="again">${i("demo", u("book") + "看讲解")}${i("levels", u("map") + "选关")}</div>`,
      i("reset", "再玩一次", "secondary") +
        i(n, r ? (t ? "我的成绩" : "继续闯关") : "下一关" + h("arrow", 19), "primary"),
    );
    e && (wt(), Pe(t ? 9 : 8, 550));
  }
  function Se(e) {
    var f;
    if (!e || e.disabled || A || p) return;
    const [t, r] = e.dataset.do.split(":"),
      n = Number(r);
    Ce();
    let l = (() => {
      switch (t) {
        case "clue":
          return de(ie(n));
        case "say":
          return [13 + n];
        case "read":
          return ht();
        case "line":
          return de(o.steps[n]);
        case "answer":
          return de([o.left, o.unit.repeat(o.answer)]);
      }
    })();
    if (l) {
      clearTimeout(F);
      Xe(l, e);
      return;
    }
    switch ((B(), t)) {
      case "sound":
        s.fx = !s.fx;
        ee();
        C();
        oe(s.fx ? "游戏声音已开启" : "游戏声音已关闭，仍可点读");
        break;
      case "toggle":
        s[r] = !s[r];
        ee();
        Ke();
        C();
        break;
      case "swap":
        lt();
        return;
      case "cut":
        it(n);
        return;
      case "add":
        fe(1);
        return;
      case "remove":
        fe(-1);
        return;
      case "weigh":
        ct();
        return;
      case "finish":
        Y();
        break;
      case "help":
        Ke();
        break;
      case "levels":
        Fe(_());
        break;
      case "tab":
        Fe(n);
        break;
      case "stats":
        pt();
        break;
      case "errors":
        mt();
        break;
      case "level":
        J(n);
        return;
      case "retry":
        J(n, true);
        return;
      case "reset":
        J(s.id, true);
        return;
      case "next":
        J(s.id + 1, !!((f = s.saved[s.id + 1]) != null && f.done));
        return;
      case "todo":
        J(se.findIndex((w, g) => !s.stars[g]));
        return;
      case "hint":
        gt();
        m("hint");
        return;
      case "demo":
        vt(r ? n : 0);
        break;
      case "close":
        le();
        break;
    }
    m("tap");
  }
  let Te = 0,
    ne = null,
    Qe = null;
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (
        e.isPrimary &&
        ((ne = null), (Qe = null), (be = 0), e.pointerType === "touch" && performance.now() < Te)
      ) {
        const t = e.target.closest("#game button");
        t &&
          (ne = {
            b: t,
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
          });
      }
    },
    true,
  );
  document.addEventListener(
    "pointerup",
    (e) => {
      const t = ne;
      !t ||
        t.id !== e.pointerId ||
        ((ne = null),
        !(
          (p != null && p.live) ||
          Math.hypot(t.x - e.clientX, t.y - e.clientY) >= 6 ||
          !t.b.contains(document.elementFromPoint(e.clientX, e.clientY))
        ) && (p && R(e), (Te = 0), (Qe = t.b), Se(t.b)));
    },
    true,
  );
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button[data-do]");
    if (t) {
      if (e.detail && (t === Qe || (performance.now() < be && t.classList.contains("amount")))) return;
      Se(t);
    } else e.target === q && le();
  });
  const Mt = (e, t) => {
    let r = select("#right .pan").getBoundingClientRect();
    return e > r.x - 5 && e < r.right + 5 && t > r.y - r.height * 0.86 && t < r.bottom + 13;
  };
  select("#counter").addEventListener("pointerdown", (e) => {
    let t = e.target.closest(".amount");
    if (!(!t || p || A || !e.isPrimary || e.button !== 0 || K || d.done)) {
      Ce();
      p = {
        id: e.pointerId,
        b: t,
        x: e.clientX,
        y: e.clientY,
      };
      try {
        t.setPointerCapture(e.pointerId);
      } catch {}
    }
  });
  function $e(e) {
    if (!p || e.pointerId !== p.id) return;
    let t = p,
      r = e.clientX,
      n = e.clientY;
    (!t.live && Math.hypot(r - t.x, n - t.y) < 6) ||
      (t.live || (B(), (t.live = true), (t.node = select("#drag")), (t.node.innerHTML = u(o.unit)), m("tap")),
      e.cancelable && e.preventDefault(),
      (t.node.style.transform = "translate3d(" + r + "px," + n + "px,0)"),
      (t.ok = Mt(r, n)),
      select("#right").classList.toggle("over", t.ok));
  }
  function R(e, t = false) {
    if (!p || (e && e.pointerId !== p.id)) return;
    t || $e(e);
    const r = p;
    p = null;
    r.live &&
      ((r.node.innerHTML = ""),
      select("#right").classList.remove("over"),
      (be = performance.now() + 320),
      (Te = performance.now() + 980),
      !t && r.ok && fe(1));
  }
  document.addEventListener("pointermove", $e, {
    passive: false,
  });
  document.addEventListener("pointerup", (e) => R(e));
  document.addEventListener("pointercancel", (e) => R(e, true));
  document.addEventListener("lostpointercapture", (e) => R(e, true));
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || A || e.repeat) return;
    if (e.key === "Escape") {
      R(null, true);
      B();
      le();
      return;
    }
    if (K) {
      if (e.key === "Tab") {
        let r = Ae("#shade button:not(:disabled)"),
          n = r.indexOf(document.activeElement);
        ((e.shiftKey && n <= 0) || (!e.shiftKey && n === r.length - 1)) &&
          (e.preventDefault(), r[e.shiftKey ? r.length - 1 : 0].focus());
      }
      return;
    }
    let t = {
      ArrowLeft: "remove",
      ArrowRight: "add",
      "-": "remove",
      "+": "add",
      " ": "swap",
      Enter: d.done ? "finish" : "weigh",
    }[e.key];
    !t ||
      (["Enter", " "].includes(e.key) &&
        e.target.tagName === "BUTTON" &&
        e.target.matches(":focus-visible")) ||
      (e.preventDefault(), Se(select('[data-do="' + t + '"]')));
  });
  window.addEventListener("blur", () => R(null, true));
  document.addEventListener("visibilitychange", () => {
    document.hidden && (R(null, true), B());
  });
  ut();
  J(s.id, false, false);
})();
