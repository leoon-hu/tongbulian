(() => {
  const j = {},
    oe = {
      star: "M10.6 3a1.58 1.58 0 0 1 2.8 0l2.35 4.84 5.33.77a1.57 1.57 0 0 1 .87 2.68l-3.88 3.77.94 5.34a1.57 1.57 0 0 1-2.29 1.65L12 19.54l-4.72 2.51a1.57 1.57 0 0 1-2.29-1.65l.94-5.34-3.88-3.77a1.57 1.57 0 0 1 .87-2.68l5.33-.77z",
      map: "M3 4q0-1 1-1h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1zM14 4q0-1 1-1h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1zM3 15q0-1 1-1h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1zM14 15q0-1 1-1h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1z",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3h.01",
      sound: "M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
      muted: "M2 9h5l5-5v16l-5-5H2zM17 10l5 5m-5 0 5-5",
      speak: "M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
      flag: "M5 21V4c5-4 9 3 15-1v11c-6 4-10-3-15 1",
      stack: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
      list: "M10 6h11M10 12h11M10 18h11M3 5l3 1-3 1zM3 11l3 1-3 1zM3 17l3 1-3 1z",
      shuffle: "M4 10a8.2 8.2 0 0 1 14-4l2 2m0-5v5h-5m5 6a8.2 8.2 0 0 1-14 4l-2-2m0 5v-5h5",
      reset: "M3 4v6h6m-6 0a9 9 0 1 1 2 8",
      undo: "M9 5l-6 6 6 6M4 11h10q7 0 7 8",
      idea: "M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8zM10 21h4M12 17v-5m-2-2 2 2 2-2",
      play: "M6 4c0-1.2 1.1-1.9 2.2-1.2l13 8a1.4 1.4 0 0 1 0 2.4l-13 8C7.1 21.9 6 21.2 6 20Z",
      stop: "M6 5h12q1 0 1 1v12q0 1-1 1H6q-1 0-1-1V6q0-1 1-1",
      scan: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6M7 10a3 3 0 0 1 3-3",
      ruler: "M2 16 16 2l6 6L8 22zM13 5l3 3m-6 0 2 2m-5 1 3 3m-6 0 2 2",
      cut: "M9 6.3A3.3 3.3 0 1 1 2.4 6.3a3.3 3.3 0 0 1 6.6 0M9 17.7a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 0 1 6.6 0M8.3 8.3 21 19M8.3 15.7 21 5",
      report: "M3 9h5l11-5v15L8 14H3zM8 9v5m-3 0 2 6h3l-2-6m14-4v3",
      mul: "M5 5l14 14M5 19 19 5",
      minus: "M4 12h16",
      div: "M4 12h16M11.5 6h1m-1 12h1",
      plus: "M4 12h16M12 4v16",
      book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
      clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
      area: "M3 3h18v18H3zM3 10h18M10 3v18",
      swap: "M3 8h17l-4-4m5 12H4l4 4",
      route: "M5 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6m3 3h9a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h12l-3-3m3 3-3 3",
      close: "M6 6l12 12M6 18 18 6",
      check: "M4 12l5 5L20 6",
      arrow: "M4 12h16m-7-7 7 7-7 7",
      grip: "M4 9h16M4 15h16",
      up: "M5 15l7-7 7 7",
      down: "M5 9l7 7 7-7",
    };
  function i(e) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${["star", "play", "stop"].includes(e) ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${e === "star" ? 0.7 : 2.1}" stroke-linejoin="round" stroke-linecap="round"><path d="${oe[e]}"/></svg>`;
  }
  document.querySelectorAll("[data-icon]").forEach((e) => (e.innerHTML = i(e.dataset.icon)));
  const U = [
      [
        {
          t: "花园栅栏",
          q: "长方形花园长 8 米，宽 5 米。围一圈栅栏，门口留出 1 米。需要多少米栅栏？",
          r: [
            ["scan", "读取数据", "长 8 米，宽 5 米，门宽 1 米", [], "先读题，找出所有已知条件。"],
            ["ruler", "计算周长", "(8 + 5) × 2 = 26 米", [0], "先用长和宽，算出完整一圈有多长。"],
            ["cut", "减去门宽", "26 − 1 = 25 米", [1], "从完整的一圈里扣掉门口的长度。"],
            ["report", "报告结果", "需要 25 米栅栏", [2], "全部算完，再告诉大家答案。"],
          ],
          end: "需要 25 米栅栏",
          why: "长方形有两条长和两条宽。整圈有 26 米，门口的 1 米不用围，所以只需 25 米。",
          idea: "周长",
        },
        {
          t: "花园栅栏",
          q: "长方形花园长 12 米，宽 6 米。围一圈栅栏，门口留出 2 米。需要多少米栅栏？",
          r: [
            ["scan", "读取数据", "长 12 米，宽 6 米，门宽 2 米", [], "先读题，找出所有已知条件。"],
            ["ruler", "计算周长", "(12 + 6) × 2 = 36 米", [0], "先用长和宽，算出完整一圈有多长。"],
            ["cut", "减去门宽", "36 − 2 = 34 米", [1], "从完整的一圈里扣掉门口的长度。"],
            ["report", "报告结果", "需要 34 米栅栏", [2], "全部算完，再告诉大家答案。"],
          ],
          end: "需要 34 米栅栏",
          why: "长方形有两条长和两条宽。整圈有 36 米，门口的 2 米不用围，所以只需 34 米。",
          idea: "周长",
        },
        {
          t: "花园栅栏",
          q: "长方形花园长 15 米，宽 9 米。围一圈栅栏，门口留出 3 米。需要多少米栅栏？",
          r: [
            ["scan", "读取数据", "长 15 米，宽 9 米，门宽 3 米", [], "先读题，找出所有已知条件。"],
            ["ruler", "计算周长", "(15 + 9) × 2 = 48 米", [0], "先用长和宽，算出完整一圈有多长。"],
            ["cut", "减去门宽", "48 − 3 = 45 米", [1], "从完整的一圈里扣掉门口的长度。"],
            ["report", "报告结果", "需要 45 米栅栏", [2], "全部算完，再告诉大家答案。"],
          ],
          end: "需要 45 米栅栏",
          why: "长方形有两条长和两条宽。整圈有 48 米，门口的 3 米不用围，所以只需 45 米。",
          idea: "周长",
        },
      ],
      [
        {
          t: "苹果装盒",
          q: "果园有 6 篮苹果，每篮 8 个。送出 12 个后，把剩下的每 4 个装一盒。能装几盒？",
          r: [
            ["scan", "读取数据", "6 篮，每篮 8 个，送 12 个", [], "先读题，找出所有已知条件。"],
            ["mul", "苹果总数", "6 × 8 = 48 个", [0], "用篮数乘每篮的个数。"],
            ["minus", "剩余苹果", "48 − 12 = 36 个", [1], "从苹果总数中减去送出去的个数。"],
            ["div", "平均装盒", "36 ÷ 4 = 9 盒", [2], "只有剩下的苹果才需要装盒。"],
            ["report", "报告结果", "可以装 9 盒", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "可以装 9 盒",
          why: "先求总数，再去掉送出的部分。把剩下的 36 个苹果按每盒 4 个来分，正好装 9 盒。",
          idea: "分组",
        },
        {
          t: "苹果装盒",
          q: "果园有 7 篮苹果，每篮 9 个。送出 15 个后，把剩下的每 6 个装一盒。能装几盒？",
          r: [
            ["scan", "读取数据", "7 篮，每篮 9 个，送 15 个", [], "先读题，找出所有已知条件。"],
            ["mul", "苹果总数", "7 × 9 = 63 个", [0], "用篮数乘每篮的个数。"],
            ["minus", "剩余苹果", "63 − 15 = 48 个", [1], "从苹果总数中减去送出去的个数。"],
            ["div", "平均装盒", "48 ÷ 6 = 8 盒", [2], "只有剩下的苹果才需要装盒。"],
            ["report", "报告结果", "可以装 8 盒", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "可以装 8 盒",
          why: "先求总数，再去掉送出的部分。把剩下的 48 个苹果按每盒 6 个来分，正好装 8 盒。",
          idea: "分组",
        },
        {
          t: "苹果装盒",
          q: "果园有 9 篮苹果，每篮 8 个。送出 16 个后，把剩下的每 7 个装一盒。能装几盒？",
          r: [
            ["scan", "读取数据", "9 篮，每篮 8 个，送 16 个", [], "先读题，找出所有已知条件。"],
            ["mul", "苹果总数", "9 × 8 = 72 个", [0], "用篮数乘每篮的个数。"],
            ["minus", "剩余苹果", "72 − 16 = 56 个", [1], "从苹果总数中减去送出去的个数。"],
            ["div", "平均装盒", "56 ÷ 7 = 8 盒", [2], "只有剩下的苹果才需要装盒。"],
            ["report", "报告结果", "可以装 8 盒", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "可以装 8 盒",
          why: "先求总数，再去掉送出的部分。把剩下的 56 个苹果按每盒 7 个来分，正好装 8 盒。",
          idea: "分组",
        },
      ],
      [
        {
          t: "书店找零",
          q: "买 3 本书，每本 12 元，再买一支 6 元的笔。付了 50 元，应找回多少钱？",
          r: [
            ["scan", "读取数据", "3 本书，笔 6 元，付 50 元", [], "先读题，找出所有已知条件。"],
            ["book", "计算书款", "3 × 12 = 36 元", [0], "每本书的价格相同，先把书款算出来。"],
            ["plus", "合计花费", "36 + 6 = 42 元", [1], "书和笔都要付钱，把两笔费用加起来。"],
            ["minus", "计算找零", "50 − 42 = 8 元", [2], "从付款中扣掉买书和笔的总花费。"],
            ["report", "报告结果", "应找回 8 元", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "应找回 8 元",
          why: "书款 36 元，加上笔的 6 元，一共花了 42 元。付款减去总价就是找零。",
          idea: "购物",
        },
        {
          t: "书店找零",
          q: "买 4 本书，每本 16 元，再买一支 8 元的笔。付了 100 元，应找回多少钱？",
          r: [
            ["scan", "读取数据", "4 本书，笔 8 元，付 100 元", [], "先读题，找出所有已知条件。"],
            ["book", "计算书款", "4 × 16 = 64 元", [0], "每本书的价格相同，先把书款算出来。"],
            ["plus", "合计花费", "64 + 8 = 72 元", [1], "书和笔都要付钱，把两笔费用加起来。"],
            ["minus", "计算找零", "100 − 72 = 28 元", [2], "从付款中扣掉买书和笔的总花费。"],
            ["report", "报告结果", "应找回 28 元", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "应找回 28 元",
          why: "书款 64 元，加上笔的 8 元，一共花了 72 元。付款减去总价就是找零。",
          idea: "购物",
        },
        {
          t: "书店找零",
          q: "买 5 本书，每本 13 元，再买一支 7 元的笔。付了 80 元，应找回多少钱？",
          r: [
            ["scan", "读取数据", "5 本书，笔 7 元，付 80 元", [], "先读题，找出所有已知条件。"],
            ["book", "计算书款", "5 × 13 = 65 元", [0], "每本书的价格相同，先把书款算出来。"],
            ["plus", "合计花费", "65 + 7 = 72 元", [1], "书和笔都要付钱，把两笔费用加起来。"],
            ["minus", "计算找零", "80 − 72 = 8 元", [2], "从付款中扣掉买书和笔的总花费。"],
            ["report", "报告结果", "应找回 8 元", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "应找回 8 元",
          why: "书款 65 元，加上笔的 7 元，一共花了 72 元。付款减去总价就是找零。",
          idea: "购物",
        },
      ],
      [
        {
          t: "小火车到站",
          q: "小火车 8:25 出发，行驶 45 分钟到站，停靠 15 分钟。它会在几点几分再次出发？",
          r: [
            ["scan", "读取数据", "8:25 开车，行驶 45 分钟", [], "先读题，找出所有已知条件。"],
            ["clock", "计算到站时刻", "8:25 + 45 分钟 → 9:10", [0], "从开车时刻起，先往后数行驶的时间。"],
            ["plus", "加上停靠时间", "9:10 + 15 分钟 → 9:25", [1], "到站以后还要停靠一会儿，才能再次出发。"],
            ["report", "报告结果", "9:25 再次出发", [2], "全部算完，再告诉大家答案。"],
          ],
          end: "9:25 再次出发",
          why: "每满 60 分钟就要进 1 小时。小火车 9:10 到站，再停 15 分钟，于 9:25 继续出发。",
          idea: "时间",
        },
        {
          t: "小火车到站",
          q: "小火车 9:40 出发，行驶 35 分钟到站，停靠 12 分钟。它会在几点几分再次出发？",
          r: [
            ["scan", "读取数据", "9:40 开车，行驶 35 分钟", [], "先读题，找出所有已知条件。"],
            ["clock", "计算到站时刻", "9:40 + 35 分钟 → 10:15", [0], "从开车时刻起，先往后数行驶的时间。"],
            [
              "plus",
              "加上停靠时间",
              "10:15 + 12 分钟 → 10:27",
              [1],
              "到站以后还要停靠一会儿，才能再次出发。",
            ],
            ["report", "报告结果", "10:27 再次出发", [2], "全部算完，再告诉大家答案。"],
          ],
          end: "10:27 再次出发",
          why: "每满 60 分钟就要进 1 小时。小火车 10:15 到站，再停 12 分钟，于 10:27 继续出发。",
          idea: "时间",
        },
        {
          t: "小火车到站",
          q: "小火车 13:35 出发，行驶 50 分钟到站，停靠 10 分钟。它会在几点几分再次出发？",
          r: [
            ["scan", "读取数据", "13:35 开车，行驶 50 分钟", [], "先读题，找出所有已知条件。"],
            ["clock", "计算到站时刻", "13:35 + 50 分钟 → 14:25", [0], "从开车时刻起，先往后数行驶的时间。"],
            [
              "plus",
              "加上停靠时间",
              "14:25 + 10 分钟 → 14:35",
              [1],
              "到站以后还要停靠一会儿，才能再次出发。",
            ],
            ["report", "报告结果", "14:35 再次出发", [2], "全部算完，再告诉大家答案。"],
          ],
          end: "14:35 再次出发",
          why: "每满 60 分钟就要进 1 小时。小火车 14:25 到站，再停 10 分钟，于 14:35 继续出发。",
          idea: "时间",
        },
      ],
      [
        {
          t: "果汁工坊",
          q: "2 升果汁已经用掉 350 毫升。剩下的每杯倒 250 毫升，最多倒满几杯？还剩多少毫升？",
          r: [
            ["scan", "读取数据", "2 升，用掉 350 毫升", [], "先读题，找出所有已知条件。"],
            ["swap", "统一单位", "2 升 = 2000 毫升", [0], "先把升换成毫升，才能和用掉的量做减法。"],
            ["minus", "可用果汁", "2000 − 350 = 1650 毫升", [1], "从总毫升数减去已经用掉的量。"],
            [
              "div",
              "计算杯数",
              "1650 ÷ 250 = 6 余 150",
              [2],
              "把可用的果汁除以每杯容量，余数是没装满一杯的量。",
            ],
            ["report", "报告结果", "满 6 杯，余 150 毫升", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "满 6 杯，余 150 毫升",
          why: "1 升等于 1000 毫升。可用果汁有 1650 毫升，6 杯装了 1500 毫升，剩下 150 毫升不够再装满一杯。",
          idea: "换算",
        },
        {
          t: "果汁工坊",
          q: "3 升果汁已经用掉 680 毫升。剩下的每杯倒 300 毫升，最多倒满几杯？还剩多少毫升？",
          r: [
            ["scan", "读取数据", "3 升，用掉 680 毫升", [], "先读题，找出所有已知条件。"],
            ["swap", "统一单位", "3 升 = 3000 毫升", [0], "先把升换成毫升，才能和用掉的量做减法。"],
            ["minus", "可用果汁", "3000 − 680 = 2320 毫升", [1], "从总毫升数减去已经用掉的量。"],
            [
              "div",
              "计算杯数",
              "2320 ÷ 300 = 7 余 220",
              [2],
              "把可用的果汁除以每杯容量，余数是没装满一杯的量。",
            ],
            ["report", "报告结果", "满 7 杯，余 220 毫升", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "满 7 杯，余 220 毫升",
          why: "1 升等于 1000 毫升。可用果汁有 2320 毫升，7 杯装了 2100 毫升，剩下 220 毫升不够再装满一杯。",
          idea: "换算",
        },
        {
          t: "果汁工坊",
          q: "5 升果汁已经用掉 750 毫升。剩下的每杯倒 400 毫升，最多倒满几杯？还剩多少毫升？",
          r: [
            ["scan", "读取数据", "5 升，用掉 750 毫升", [], "先读题，找出所有已知条件。"],
            ["swap", "统一单位", "5 升 = 5000 毫升", [0], "先把升换成毫升，才能和用掉的量做减法。"],
            ["minus", "可用果汁", "5000 − 750 = 4250 毫升", [1], "从总毫升数减去已经用掉的量。"],
            [
              "div",
              "计算杯数",
              "4250 ÷ 400 = 10 余 250",
              [2],
              "把可用的果汁除以每杯容量，余数是没装满一杯的量。",
            ],
            ["report", "报告结果", "满 10 杯，余 250 毫升", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "满 10 杯，余 250 毫升",
          why: "1 升等于 1000 毫升。可用果汁有 4250 毫升，10 杯装了 4000 毫升，剩下 250 毫升不够再装满一杯。",
          idea: "换算",
        },
      ],
      [
        {
          t: "营地铺砖",
          q: "长 8 米、宽 6 米的长方形营地内有边长 2 米的正方形沙坑。其余地方每平方米铺 4 块砖，共需几块？",
          r: [
            ["scan", "读取数据", "营地 8×6 米，沙坑边长 2 米", [], "先读题，找出所有已知条件。"],
            ["area", "营地面积", "8 × 6 = 48 平方米", [0], "营地是长方形，用长乘宽。"],
            ["area", "沙坑面积", "2 × 2 = 4 平方米", [0], "沙坑是正方形，边长乘边长。"],
            [
              "minus",
              "实际铺砖面积",
              "48 − 4 = 44 平方米",
              [1, 2],
              "两块面积都算出来后，从营地面积里扣掉沙坑面积。",
            ],
            ["mul", "计算砖数", "44 × 4 = 176 块", [3], "实际要铺的面积乘每平方米用砖数。"],
            ["report", "报告结果", "需要 176 块砖", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "需要 176 块砖",
          why: "营地和沙坑的面积可以交换顺序计算。沙坑不用铺砖，所以要用两个面积的差乘每平方米用砖数。",
          idea: "面积",
        },
        {
          t: "营地铺砖",
          q: "长 10 米、宽 7 米的长方形营地内有边长 3 米的正方形沙坑。其余地方每平方米铺 5 块砖，共需几块？",
          r: [
            ["scan", "读取数据", "营地 10×7 米，沙坑边长 3 米", [], "先读题，找出所有已知条件。"],
            ["area", "营地面积", "10 × 7 = 70 平方米", [0], "营地是长方形，用长乘宽。"],
            ["area", "沙坑面积", "3 × 3 = 9 平方米", [0], "沙坑是正方形，边长乘边长。"],
            [
              "minus",
              "实际铺砖面积",
              "70 − 9 = 61 平方米",
              [1, 2],
              "两块面积都算出来后，从营地面积里扣掉沙坑面积。",
            ],
            ["mul", "计算砖数", "61 × 5 = 305 块", [3], "实际要铺的面积乘每平方米用砖数。"],
            ["report", "报告结果", "需要 305 块砖", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "需要 305 块砖",
          why: "营地和沙坑的面积可以交换顺序计算。沙坑不用铺砖，所以要用两个面积的差乘每平方米用砖数。",
          idea: "面积",
        },
        {
          t: "营地铺砖",
          q: "长 12 米、宽 9 米的长方形营地内有边长 4 米的正方形沙坑。其余地方每平方米铺 4 块砖，共需几块？",
          r: [
            ["scan", "读取数据", "营地 12×9 米，沙坑边长 4 米", [], "先读题，找出所有已知条件。"],
            ["area", "营地面积", "12 × 9 = 108 平方米", [0], "营地是长方形，用长乘宽。"],
            ["area", "沙坑面积", "4 × 4 = 16 平方米", [0], "沙坑是正方形，边长乘边长。"],
            [
              "minus",
              "实际铺砖面积",
              "108 − 16 = 92 平方米",
              [1, 2],
              "两块面积都算出来后，从营地面积里扣掉沙坑面积。",
            ],
            ["mul", "计算砖数", "92 × 4 = 368 块", [3], "实际要铺的面积乘每平方米用砖数。"],
            ["report", "报告结果", "需要 368 块砖", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "需要 368 块砖",
          why: "营地和沙坑的面积可以交换顺序计算。沙坑不用铺砖，所以要用两个面积的差乘每平方米用砖数。",
          idea: "面积",
        },
      ],
      [
        {
          t: "双车相遇",
          q: "甲乙两车从相距 360 千米的两地同时相向开出，甲车每小时行 55 千米，乙车每小时行 65 千米。相遇时两车各行多少千米？",
          r: [
            ["scan", "读取数据", "相距 360 千米，相向行驶", [], "先读题，找出所有已知条件。"],
            [
              "plus",
              "相向速度和",
              "55 + 65 = 120 千米/时",
              [0],
              "两车相向行驶，每小时缩短的距离就是两车的速度和。",
            ],
            ["clock", "计算相遇时间", "360 ÷ 120 = 3 小时", [1], "用总距离除以每小时缩短的距离。"],
            ["mul", "甲车路程", "55 × 3 = 165 千米", [2], "甲车速度乘相遇所需的时间。"],
            ["mul", "乙车路程", "65 × 3 = 195 千米", [2], "乙车速度乘相遇所需的时间。"],
            ["report", "报告结果", "甲 165 千米，乙 195 千米", [3, 4], "全部算完，再告诉大家答案。"],
          ],
          end: "甲 165 千米，乙 195 千米",
          why: "相遇时两车都行驶了 3 小时，先算哪一辆的路程都可以。两段路程之和为 360 千米，正好是两地的距离。",
          idea: "行程",
        },
        {
          t: "双车相遇",
          q: "甲乙两车从相距 400 千米的两地同时相向开出，甲车每小时行 42 千米，乙车每小时行 58 千米。相遇时两车各行多少千米？",
          r: [
            ["scan", "读取数据", "相距 400 千米，相向行驶", [], "先读题，找出所有已知条件。"],
            [
              "plus",
              "相向速度和",
              "42 + 58 = 100 千米/时",
              [0],
              "两车相向行驶，每小时缩短的距离就是两车的速度和。",
            ],
            ["clock", "计算相遇时间", "400 ÷ 100 = 4 小时", [1], "用总距离除以每小时缩短的距离。"],
            ["mul", "甲车路程", "42 × 4 = 168 千米", [2], "甲车速度乘相遇所需的时间。"],
            ["mul", "乙车路程", "58 × 4 = 232 千米", [2], "乙车速度乘相遇所需的时间。"],
            ["report", "报告结果", "甲 168 千米，乙 232 千米", [3, 4], "全部算完，再告诉大家答案。"],
          ],
          end: "甲 168 千米，乙 232 千米",
          why: "相遇时两车都行驶了 4 小时，先算哪一辆的路程都可以。两段路程之和为 400 千米，正好是两地的距离。",
          idea: "行程",
        },
        {
          t: "双车相遇",
          q: "甲乙两车从相距 660 千米的两地同时相向开出，甲车每小时行 62 千米，乙车每小时行 70 千米。相遇时两车各行多少千米？",
          r: [
            ["scan", "读取数据", "相距 660 千米，相向行驶", [], "先读题，找出所有已知条件。"],
            [
              "plus",
              "相向速度和",
              "62 + 70 = 132 千米/时",
              [0],
              "两车相向行驶，每小时缩短的距离就是两车的速度和。",
            ],
            ["clock", "计算相遇时间", "660 ÷ 132 = 5 小时", [1], "用总距离除以每小时缩短的距离。"],
            ["mul", "甲车路程", "62 × 5 = 310 千米", [2], "甲车速度乘相遇所需的时间。"],
            ["mul", "乙车路程", "70 × 5 = 350 千米", [2], "乙车速度乘相遇所需的时间。"],
            ["report", "报告结果", "甲 310 千米，乙 350 千米", [3, 4], "全部算完，再告诉大家答案。"],
          ],
          end: "甲 310 千米，乙 350 千米",
          why: "相遇时两车都行驶了 5 小时，先算哪一辆的路程都可以。两段路程之和为 660 千米，正好是两地的距离。",
          idea: "行程",
        },
      ],
      [
        {
          t: "仓库调度",
          q: "甲、乙两个货架一共有 90 箱物资。甲比乙多 18 箱。两个货架各放了多少箱？",
          r: [
            ["scan", "读取数据", "共 90 箱，甲比乙多 18 箱", [], "先读题，找出所有已知条件。"],
            [
              "minus",
              "去掉多出的箱数",
              "90 − 18 = 72 箱",
              [0],
              "暂时移开甲比乙多出的部分，让两个货架的箱数相等。",
            ],
            ["div", "求乙架箱数", "72 ÷ 2 = 36 箱", [1], "现在剩下的箱数正好是乙架箱数的 2 倍。"],
            ["plus", "求甲架箱数", "36 + 18 = 54 箱", [2], "把移开的部分加回来，就知道较多的甲架有多少箱。"],
            ["report", "报告结果", "甲 54 箱，乙 36 箱", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "甲 54 箱，乙 36 箱",
          why: "把相差的 18 箱暂时去掉，就能平均分成两份。验算一下，54 + 36 = 90，54 − 36 = 18。",
          idea: "和差",
        },
        {
          t: "仓库调度",
          q: "甲、乙两个货架一共有 112 箱物资。甲比乙多 16 箱。两个货架各放了多少箱？",
          r: [
            ["scan", "读取数据", "共 112 箱，甲比乙多 16 箱", [], "先读题，找出所有已知条件。"],
            [
              "minus",
              "去掉多出的箱数",
              "112 − 16 = 96 箱",
              [0],
              "暂时移开甲比乙多出的部分，让两个货架的箱数相等。",
            ],
            ["div", "求乙架箱数", "96 ÷ 2 = 48 箱", [1], "现在剩下的箱数正好是乙架箱数的 2 倍。"],
            ["plus", "求甲架箱数", "48 + 16 = 64 箱", [2], "把移开的部分加回来，就知道较多的甲架有多少箱。"],
            ["report", "报告结果", "甲 64 箱，乙 48 箱", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "甲 64 箱，乙 48 箱",
          why: "把相差的 16 箱暂时去掉，就能平均分成两份。验算一下，64 + 48 = 112，64 − 48 = 16。",
          idea: "和差",
        },
        {
          t: "仓库调度",
          q: "甲、乙两个货架一共有 142 箱物资。甲比乙多 24 箱。两个货架各放了多少箱？",
          r: [
            ["scan", "读取数据", "共 142 箱，甲比乙多 24 箱", [], "先读题，找出所有已知条件。"],
            [
              "minus",
              "去掉多出的箱数",
              "142 − 24 = 118 箱",
              [0],
              "暂时移开甲比乙多出的部分，让两个货架的箱数相等。",
            ],
            ["div", "求乙架箱数", "118 ÷ 2 = 59 箱", [1], "现在剩下的箱数正好是乙架箱数的 2 倍。"],
            ["plus", "求甲架箱数", "59 + 24 = 83 箱", [2], "把移开的部分加回来，就知道较多的甲架有多少箱。"],
            ["report", "报告结果", "甲 83 箱，乙 59 箱", [3], "全部算完，再告诉大家答案。"],
          ],
          end: "甲 83 箱，乙 59 箱",
          why: "把相差的 24 箱暂时去掉，就能平均分成两份。验算一下，83 + 59 = 142，83 − 59 = 24。",
          idea: "和差",
        },
      ],
      [
        {
          t: "阅读计划",
          q: "一本书有 120 页。第一天读了全书的 1/3，第二天读了余下的 1/4。还有多少页没读？",
          r: [
            ["scan", "读取数据", "120 页，先读全书的 1/3", [], "先读题，找出所有已知条件。"],
            ["book", "第一天读的页数", "120 ÷ 3 = 40 页", [0], "第一天把全书看作整体。"],
            ["minus", "第一天读完后", "120 − 40 = 80 页", [1], "先算出第一天读完以后还剩几页。"],
            ["book", "第二天读的页数", "80 ÷ 4 = 20 页", [2], "第二天的分数是针对第一天读完后剩下的页数。"],
            ["minus", "最终剩余页数", "80 − 20 = 60 页", [2, 3], "从第一天剩下的页数里扣掉第二天读的页数。"],
            ["report", "报告结果", "还有 60 页没读", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "还有 60 页没读",
          why: "注意两个分数的整体不同。第二天只读余下 80 页的 1/4，也就是 20 页。",
          idea: "分数",
        },
        {
          t: "阅读计划",
          q: "一本书有 180 页。第一天读了全书的 1/5，第二天读了余下的 1/3。还有多少页没读？",
          r: [
            ["scan", "读取数据", "180 页，先读全书的 1/5", [], "先读题，找出所有已知条件。"],
            ["book", "第一天读的页数", "180 ÷ 5 = 36 页", [0], "第一天把全书看作整体。"],
            ["minus", "第一天读完后", "180 − 36 = 144 页", [1], "先算出第一天读完以后还剩几页。"],
            ["book", "第二天读的页数", "144 ÷ 3 = 48 页", [2], "第二天的分数是针对第一天读完后剩下的页数。"],
            ["minus", "最终剩余页数", "144 − 48 = 96 页", [2, 3], "从第一天剩下的页数里扣掉第二天读的页数。"],
            ["report", "报告结果", "还有 96 页没读", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "还有 96 页没读",
          why: "注意两个分数的整体不同。第二天只读余下 144 页的 1/3，也就是 48 页。",
          idea: "分数",
        },
        {
          t: "阅读计划",
          q: "一本书有 240 页。第一天读了全书的 1/4，第二天读了余下的 1/5。还有多少页没读？",
          r: [
            ["scan", "读取数据", "240 页，先读全书的 1/4", [], "先读题，找出所有已知条件。"],
            ["book", "第一天读的页数", "240 ÷ 4 = 60 页", [0], "第一天把全书看作整体。"],
            ["minus", "第一天读完后", "240 − 60 = 180 页", [1], "先算出第一天读完以后还剩几页。"],
            ["book", "第二天读的页数", "180 ÷ 5 = 36 页", [2], "第二天的分数是针对第一天读完后剩下的页数。"],
            [
              "minus",
              "最终剩余页数",
              "180 − 36 = 144 页",
              [2, 3],
              "从第一天剩下的页数里扣掉第二天读的页数。",
            ],
            ["report", "报告结果", "还有 144 页没读", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "还有 144 页没读",
          why: "注意两个分数的整体不同。第二天只读余下 180 页的 1/5，也就是 36 页。",
          idea: "分数",
        },
      ],
      [
        {
          t: "月球探险",
          q: "月球车有 600 格电，单程 12 千米，每千米耗 15 格。途中采样 8 次，每次耗 10 格。返回后还剩多少格电？",
          r: [
            ["scan", "读取数据", "600 格电，单程 12 千米", [], "先读题，找出所有已知条件。"],
            ["route", "往返路程", "12 × 2 = 24 千米", [0], "去一次，回一次，往返是两段单程。"],
            ["mul", "行驶耗电", "24 × 15 = 360 格", [1], "用往返路程乘每千米耗电量。"],
            ["mul", "采样耗电", "8 × 10 = 80 格", [0], "采样次数乘每次耗电量。这一步不依赖行驶路程。"],
            [
              "minus",
              "计算剩余电量",
              "600 − 360 − 80 = 160 格",
              [2, 3],
              "行驶和采样都要消耗电量，两项耗电量都得先算出。",
            ],
            ["report", "报告结果", "还剩 160 格电", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "还剩 160 格电",
          why: "行驶耗电 360 格，采样耗电 80 格，两项共耗电 440 格。采样耗电可以单独先算。",
          idea: "综合",
        },
        {
          t: "月球探险",
          q: "月球车有 750 格电，单程 15 千米，每千米耗 12 格。途中采样 9 次，每次耗 18 格。返回后还剩多少格电？",
          r: [
            ["scan", "读取数据", "750 格电，单程 15 千米", [], "先读题，找出所有已知条件。"],
            ["route", "往返路程", "15 × 2 = 30 千米", [0], "去一次，回一次，往返是两段单程。"],
            ["mul", "行驶耗电", "30 × 12 = 360 格", [1], "用往返路程乘每千米耗电量。"],
            ["mul", "采样耗电", "9 × 18 = 162 格", [0], "采样次数乘每次耗电量。这一步不依赖行驶路程。"],
            [
              "minus",
              "计算剩余电量",
              "750 − 360 − 162 = 228 格",
              [2, 3],
              "行驶和采样都要消耗电量，两项耗电量都得先算出。",
            ],
            ["report", "报告结果", "还剩 228 格电", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "还剩 228 格电",
          why: "行驶耗电 360 格，采样耗电 162 格，两项共耗电 522 格。采样耗电可以单独先算。",
          idea: "综合",
        },
        {
          t: "月球探险",
          q: "月球车有 900 格电，单程 18 千米，每千米耗 16 格。途中采样 8 次，每次耗 25 格。返回后还剩多少格电？",
          r: [
            ["scan", "读取数据", "900 格电，单程 18 千米", [], "先读题，找出所有已知条件。"],
            ["route", "往返路程", "18 × 2 = 36 千米", [0], "去一次，回一次，往返是两段单程。"],
            ["mul", "行驶耗电", "36 × 16 = 576 格", [1], "用往返路程乘每千米耗电量。"],
            ["mul", "采样耗电", "8 × 25 = 200 格", [0], "采样次数乘每次耗电量。这一步不依赖行驶路程。"],
            [
              "minus",
              "计算剩余电量",
              "900 − 576 − 200 = 124 格",
              [2, 3],
              "行驶和采样都要消耗电量，两项耗电量都得先算出。",
            ],
            ["report", "报告结果", "还剩 124 格电", [4], "全部算完，再告诉大家答案。"],
          ],
          end: "还剩 124 格电",
          why: "行驶耗电 576 格，采样耗电 200 格，两项共耗电 776 格。采样耗电可以单独先算。",
          idea: "综合",
        },
      ],
    ],
    select = (e) => document.querySelector(e);
  const u = select("#modal"),
    w = select("#queue"),
    G = select("#bank"),
    $ = (e) => j[e] || "./art/" + e + ".webp",
    _ = (e) => j[e] || "./audio/" + e + ".mp3",
    Y = matchMedia("(prefers-reduced-motion:reduce)"),
    ee = "orbit-math.01",
    k = new Audio(),
    A = new Audio();
  let r = {
    at: 0,
    variants: Array(10).fill(0),
    scores: Array(10).fill(0),
    plays: {},
    sound: true,
  };
  var Z, J;
  try {
    const e = JSON.parse(localStorage.getItem(ee));
    e &&
      U[e.at] &&
      ((Z = e.variants) == null ? undefined : Z.length) === 10 &&
      e.variants.every((t) => [0, 1, 2].includes(t)) &&
      ((J = e.scores) == null ? undefined : J.length) === 10 &&
      e.scores.every((t) => [0, 1, 2, 3].includes(t)) &&
      e.plays &&
      (r = e);
  } catch {}
  let d,
    M,
    y,
    h,
    v,
    c,
    l,
    g = false,
    z = -1,
    E = -1,
    S = [],
    q,
    p,
    P = 0;
  const N = () => {
      try {
        localStorage.setItem(ee, JSON.stringify(r));
      } catch {}
    },
    Q = () => r.scores.reduce((e, t) => e + t, 0);
  function f(e, t = "", n = 3500) {
    const a = select("#toast");
    clearTimeout(q);
    a.className = e ? "visible " + t : "";
    a.innerHTML = e ? i(t === "error" ? "help" : "idea") + "<span>" + e + "</span>" : "";
    e && (q = setTimeout(() => f(""), n));
  }
  function m(e) {
    r.sound && ((k.src = _(e)), (k.volume = e === "tap" ? 0.28 : 0.47), k.play().catch(() => {}));
  }
  function H() {
    P++;
    A.pause();
    select("#voice").innerHTML = i("speak");
    select("#voice").classList.remove("active");
    select("#voice").setAttribute("aria-label", "朗读题目");
  }
  function ie() {
    if (!A.paused) {
      H();
      return;
    }
    let e = ++P;
    k.pause();
    A.src = _("v" + (d + 1) + "-" + M);
    select("#voice").innerHTML = i("stop");
    select("#voice").classList.add("active");
    select("#voice").setAttribute("aria-label", "停止朗读");
    A.play().catch(() => {
      e === P && (H(), f("请检查朗读音频是否完整", "error"));
    });
  }
  A.onended = H;
  function te() {
    let e = select("#sound");
    e.innerHTML = i(r.sound ? "sound" : "muted");
    e.setAttribute("aria-pressed", r.sound);
    e.title = r.sound ? "关闭音效" : "开启音效";
  }
  function x(e, t) {
    return h[e][3].filter((n) => !t.includes(n));
  }
  function ne(e) {
    return e.findIndex((t, n) => x(t, e.slice(0, n)).length > 0);
  }
  function re() {
    if (d === 0 && M === 0 && !r.scores[0]) return [2, 1, 3, 0];
    let e = v.slice();
    do
      for (let t = e.length - 1; t > 0; t--) {
        let n = Math.floor(Math.random() * (t + 1));
        [e[t], e[n]] = [e[n], e[t]];
      }
    while (ne(e) === -1 || e[0] === 0);
    return e;
  }
  function X(e, t = r.variants[e], n = false) {
    H();
    f("");
    u.open && u.close();
    d = r.at = e;
    M = r.variants[d] = t;
    y = U[d][M];
    h = y.r;
    v = h.map((K, b) => b);
    const a = d + "-" + M;
    c = r.plays[a];
    const o = (K) => Array.isArray(K) && K.every((b) => v.includes(b)) && K.length === new Set(K).size;
    (n || !c || !o(c.order) || !o(c.deck) || c.deck.length !== v.length) &&
      (c = r.plays[a] =
        {
          order: [],
          deck: re(),
          help: false,
          fail: false,
          done: 0,
        });
    l = c.order;
    z = E = -1;
    S = [];
    g = false;
    select("#level").textContent = "第 " + (d + 1) + " 关";
    select("#name").textContent = y.t;
    select("#question").innerHTML = y.q
      .replace(/ /g, "")
      .replace(
        /(\d+(?:[:/]\d+)?)(千米|分钟|米|个|箱|页|盒|次|杯|毫升|升|元|本|格|辆|块|篮)?/g,
        (K, b, L) => "<span><b>" + b + "</b>" + (L || "") + "</span>",
      );
    d ||
      (select("#question").innerHTML = select("#question")
        .innerHTML.replace("，宽", '，<br class="phone">宽')
        .replace("栅栏，", "栅栏，<br>")
        .replace("。需要", '。<br class="phone">需要'));
    select("#scene").src = $(d);
    select("main").dataset.size = v.length;
    select(".mission").classList.toggle("long", y.q.length > 47);
    te();
    C();
    N();
    window.scrollTo(0, 0);
  }
  const ce = {
    scan: "blue",
    cut: "pink",
    ruler: "mint",
    report: "violet",
    clock: "mint",
    book: "mint",
    swap: "mint",
    route: "mint",
    div: "orange",
    area: "mint",
    mul: "orange",
    minus: "pink",
    plus: "blue",
  };
  function de(e) {
    let [t, n, a] = h[e],
      o = l.includes(e);
    return `<button data-do="add" data-v="${e}" class="tile ${n.length > 4 ? "wide" : ""} ${ce[t]} ${o ? "used" : ""} ${z === e ? "highlight" : ""}" ${o ? "disabled" : ""}><span class="glyph">${i(t)}</span><span class="copy"><strong>${n}</strong><span>${t === "scan" && d === 0 ? a.replace(/ /g, "").replace(/，/g, " ") : a.replace(/(\d+) (平方米|米|页|千米|本|升|箱|篮|个|元|毫升|格|分钟|块|盒|杯)/g, '<span style="white-space:nowrap">$1$2</span>')}</span></span><span class="take">${i(o ? "check" : "plus")}</span></button>`;
  }
  function ue(e) {
    let t = l[e],
      n = t == null;
    return `<div data-pos="${e}" class="slot ${n ? "empty" : "filled"} ${E === e ? "wrong" : ""} ${z === t ? "highlight" : ""}">
 <b class="num">${e + 1}</b>${
   n
     ? `<span>等待指令</span><i class="dash">${i("plus")}</i>`
     : `<span class="grip">${i("grip")}</span><span class="copy"><strong>${h[t][1]}</strong><span>${h[t][2]}</span></span>
 <div class="arrows">${["up", "down"].map((a, o) => `<button data-do="${a}" data-v="${e}" aria-label="第 ${e + 1} 步${o ? "下" : "上"}移" ${e === (o ? l.length - 1 : 0) ? "disabled" : ""}>${i(a)}</button>`).join("")}</div>
 <button class="remove" data-do="remove" data-v="${e}" aria-label="移除第 ${e + 1} 步">${i("close")}</button>`
 }</div>`;
  }
  function C() {
    select("#points").textContent = Q();
    select("#count").innerHTML = `<b>${l.length}</b> / ${v.length}`;
    G.innerHTML = c.deck.map(de).join("");
    w.innerHTML = v.map(ue).join("");
    select('[data-do="undo"]').disabled = !S.length;
    select('[data-do="reset"]').disabled = !l.length;
    select("#run").innerHTML = c.done ? i("star") + "查看成果" : i("play") + "运行程序";
    document.body.classList.toggle("running", g);
  }
  function V(e, t = "tap", n = true) {
    g ||
      e.join() == l.join() ||
      (n && (S.push(l.slice()), S.length > 40 && S.shift()),
      f(""),
      (z = E = -1),
      (c.done = 0),
      (l = c.order = e),
      N(),
      C(),
      m(t));
  }
  function I(e, t, n = -1) {
    if (g || e === undefined || (n < 0 && l.includes(e))) return;
    let a = l.slice();
    n >= 0 && a.splice(n, 1);
    t = Math.min(a.length, Math.max(0, t));
    a.splice(t, 0, e);
    V(a);
    let o = w.children[t];
    l.length === v.length && n === -1 && ae();
    Y.matches ||
      o.animate(
        [
          {
            transform: "scale(.965)",
            filter: "brightness(1.45)",
          },
          {
            transform: "scale(1)",
            filter: "brightness(1)",
          },
        ],
        {
          duration: 250,
        },
      );
  }
  function pe() {
    if (c.done) {
      T();
      return;
    }
    const e = ne(l);
    let t = e < 0 ? l.length : e,
      n = v.find((a) => !l.slice(0, t).includes(a) && !x(a, l.slice(0, t)).length);
    if (n === undefined) {
      f("指令都排好啦，运行试试吧！");
      return;
    }
    c.help = true;
    N();
    z = n;
    E = e;
    C();
    m("open");
    f(`第 ${t + 1} 步可以先「${h[n][1]}」。${h[n][4]}`, "", 5900);
  }
  const W = (e) => new Promise((t) => setTimeout(t, Y.matches ? 24 : e));
  function ae() {
    if (matchMedia("(max-width:760px)").matches) {
      let e = w.getBoundingClientRect().bottom - select(".actions").getBoundingClientRect().top + 15;
      e > 0 &&
        window.scrollBy({
          top: e,
          behavior: Y.matches ? "auto" : "smooth",
        });
    }
  }
  async function me() {
    if (g) return;
    if (c.done) {
      T();
      return;
    }
    if ((H(), l.length < v.length)) {
      f("还差 " + (v.length - l.length) + " 条指令，选好再运行吧！");
      m("pop");
      w.children[l.length].classList.add("target");
      return;
    }
    f("");
    ae();
    z = E = -1;
    g = true;
    C();
    m("boot");
    const e = select("#run");
    for (let t = 0; t < l.length; t++) {
      let n = w.children[t],
        a = l[t];
      e.innerHTML = i("play") + "执行中 " + (t + 1) + " / " + l.length;
      n.classList.add("testing");
      await W(t === 0 ? 520 : 440);
      let o = x(a, l.slice(0, t));
      if (o.length) {
        g = false;
        c.fail = true;
        E = t;
        z = o[0];
        N();
        C();
        m("try");
        f(`第 ${t + 1} 步「${h[a][1]}」还不能执行。请先完成「${h[z][1]}」。`, "error", 6200);
        return;
      }
      n.classList.remove("testing");
      n.classList.add("checked");
      n.querySelector(".num").innerHTML = i("check");
      m("tap");
    }
    await W(260);
    g = false;
    c.done = 3 - Number(c.help) - Number(c.fail);
    r.scores[d] = Math.max(r.scores[d], c.done);
    N();
    C();
    m("win");
    T(true);
  }
  function B(e, t, n = "") {
    H();
    f("");
    u.className = n;
    u.innerHTML = `<button data-do="close" aria-label="关闭" class="close">${i("close")}</button><h2 id="heading">${e}</h2>${t}`;
    u.open || u.showModal();
    u.scrollTop = 0;
  }
  function le(e) {
    return `<div class="stars">${[1, 2, 3].map((t) => `<span class="${t <= e ? "gold" : ""}">${i("star")}</span>`).join("")}</div>`;
  }
  function fe() {
    B(
      "关卡地图",
      `<p>已通关 ${r.scores.filter(Boolean).length} / 10　 ·　 获得 ${Q()} / 30 颗星</p>
 <div class="levels">${U.map(([e], t) => `<button data-do="level" data-v="${t}" class="${t === d ? "current" : ""}"><b>${String(t + 1).padStart(2, "0")}</b><span><strong>${e.t}</strong>${le(r.scores[t])}</span></button>`).join("")}</div>
 <p class="caption">任选一关挑战，每关有 3 组数字。</p>`,
      "atlas",
    );
  }
  function he() {
    B(
      "怎么玩",
      `<div class="rules">
 <p>${i("sound")}<span><b>读懂题目</b>点题目旁的喇叭听朗读。点「换一题」可换组数字再练习。</span></p>
 <p>${i("stack")}<span><b>排好指令</b>按解题顺序点击指令。按住彩色图标可以拖入指令。拖动或点上下箭头可调整顺序，点 × 可移除。</span></p>
 <p>${i("play")}<span><b>运行程序</b>每一步都要用到前面已得到的结果。互不依赖的步骤可以交换顺序。</span></p>
 <p>${i("star")}<span><b>收集星星</b>独立一次通过得 3 星。用过提示、运行出错各少 1 星。重置只清空序列，通关后可重玩。每关保留最高星数。</span></p></div>
 <button class="primary" data-do="close">知道了</button>`,
      "help",
    );
  }
  function T(e = false) {
    let t = r.scores.every(Boolean),
      n = d < 9 ? d + 1 : r.scores.indexOf(0);
    if (
      (B(
        t ? "十级逻辑大师！" : "第 " + (d + 1) + " 关通过！",
        `<img class="buddy" src="${$("head")}" alt="">${le(c.done)}<div class="result"><small>${y.t} · ${y.idea}</small>
 <strong>${y.end}</strong><p>${y.why}</p></div>
 <p class="caption">${t ? "十关全部通过，共获得 " + Q() + " / 30 颗星" : c.done === 3 ? "一次运行成功，获得 3 颗星！" : "本次获得 " + c.done + " 颗星，重玩可挑战满星。"}</p>
 <button class="primary" data-do="${t || n < 0 ? "map" : "level"}" data-v="${n}">${t || n < 0 ? "查看关卡地图" : d === 9 ? "挑战未过关卡" : "下一关"} ${i("arrow")}</button>
 <div class="secondary"><button data-do="again">${i("reset")}再玩一次</button><button data-do="another">${i("shuffle")}换一题</button></div>`,
        "won",
      ),
      e && !Y.matches)
    )
      for (let a = 0; a < 34; a++) {
        let o = document.createElement("i");
        o.className = "confetti";
        o.style.cssText = `background:${["#ffce45", "#39ebe4", "#fc86b9", "#ae89ff"][a % 4]};left:${10 + 80 * Math.random()}%`;
        u.append(o);
        o.animate(
          [
            {
              transform: "translate(0,-20px)",
              opacity: 1,
            },
            {
              transform: `translate(${130 * Math.random() - 65}px,540px) rotate(${Math.random() * 650}deg)`,
              opacity: 0,
            },
          ],
          {
            duration: 1200 + Math.random() * 650,
            delay: Math.random() * 380,
          },
        ).onfinish = () => o.remove();
      }
  }
  let F = 0;
  const D = {
    sound() {
      r.sound = !r.sound;
      te();
      N();
      k.pause();
      m("yes");
      f(r.sound ? "音效已开启" : "音效已关闭，仍可点喇叭听题", "", 1700);
    },
    help() {
      m("open");
      he();
    },
    map() {
      m("open");
      fe();
    },
    close() {
      u.close();
    },
    level(e) {
      X(e);
      m("open");
    },
    another() {
      X(d, (M + 1) % 3);
      m("open");
      f("第 " + (M + 1) + " 组数字 · 共 3 组", "", 1200);
    },
    again() {
      X(d, M, true);
      m("boot");
    },
    voice: ie,
    hint: pe,
    run: me,
    add(e) {
      I(e, l.length);
    },
    remove(e) {
      V(
        l.filter((t, n) => e !== n),
        "pop",
      );
    },
    up(e) {
      I(l[e], e - 1, e);
    },
    down(e) {
      I(l[e], e + 1, e);
    },
    undo() {
      S.length && V(S.pop(), "pop", false);
    },
    reset() {
      V([], "pop");
    },
  };
  document.addEventListener("click", (e) => {
    var o, K, b;
    if (Date.now() < F && e.detail) {
      e.preventDefault();
      return;
    }
    if (e.target === u && e.clientX && document.elementFromPoint(e.clientX, e.clientY) === u) {
      let L = u.getBoundingClientRect();
      (e.clientX < L.left || e.clientX > L.right || e.clientY < L.top || e.clientY > L.bottom) && u.close();
    }
    const t = e.target.closest("[data-do]");
    if (!t || t.disabled || g || p) return;
    const n = t.dataset.do,
      a = Number(t.dataset.v);
    if (((o = D[n]) == null || o.call(D, a), !e.detail && ["add", "up", "down", "remove"].includes(n))) {
      let L = a + (n === "up" ? -1 : n === "down" ? 1 : 0);
      (n === "add"
        ? G.querySelector(":enabled") || select("#run")
        : ((K = w.children[L]) == null ? undefined : K.querySelector('[data-do="' + n + '"]:enabled')) ||
          ((b = w.children[L]) == null ? undefined : b.querySelector(".remove")) ||
          select("#run")
      ).focus();
    }
  });
  document.addEventListener("keydown", (e) => {
    e.key === "Escape" && p && R(false);
    !g &&
      !u.open &&
      (e.ctrlKey || e.metaKey) &&
      e.key.toLowerCase() === "z" &&
      (e.preventDefault(), D.undo());
  });
  function O(e) {
    var a;
    const t = document.elementFromPoint(e.x, e.y),
      n = t == null ? undefined : t.closest(".slot");
    n !== e.slot &&
      ((a = e.slot) == null || a.classList.remove("target"),
      (e.slot = n),
      n == null || n.classList.add("target"));
  }
  function se() {
    if (!(p != null && p.ghost)) return;
    let e = p.y;
    (e > innerHeight - 68 || e < 50) && (window.scrollBy(0, e < 50 ? -9 : 9), O(p));
    p.raf = requestAnimationFrame(se);
  }
  document.addEventListener("pointerdown", (e) => {
    e.isPrimary && (F = 0);
    let t = e.target.closest(".tile:enabled,.filled");
    if (!e.isPrimary || p || g || u.open || !t || e.button !== 0 || e.target.closest(".slot button")) return;
    let n = t.classList.contains("tile") ? -1 : +t.dataset.pos;
    p = {
      card: t,
      from: n,
      id: n < 0 ? +t.dataset.v : l[n],
      pid: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
    };
  });
  document.addEventListener("pointermove", (e) => {
    let t = p;
    if (!(!t || e.pointerId !== t.pid)) {
      if (((t.x = e.clientX), (t.y = e.clientY), !t.ghost)) {
        if (Math.hypot(t.x - t.x0, t.y - t.y0) < 8) return;
        t.card.setPointerCapture(e.pointerId);
        t.ghost = document.createElement("div");
        t.ghost.className = "ghost";
        t.ghost.innerHTML = i(h[t.id][0]) + h[t.id][1];
        document.body.append(t.ghost);
        t.card.classList.add("lift");
        document.body.classList.add("moving");
        se();
      }
      t.ghost.style.transform = `translate3d(${Math.max(4, Math.min(innerWidth - t.ghost.offsetWidth - 4, t.x - t.ghost.offsetWidth / 2))}px,${t.y - 55}px,0)`;
      O(t);
    }
  });
  function R(e, t) {
    var a, o;
    const n = p;
    if (!(!n || (t && t.pointerId !== n.pid))) {
      if (((p = null), !n.ghost)) {
        e &&
          (t == null ? undefined : t.pointerType) === "touch" &&
          n.from < 0 &&
          n.card.contains(document.elementFromPoint(t.clientX, t.clientY)) &&
          ((F = Date.now() + 350), I(n.id, l.length));
        return;
      }
      cancelAnimationFrame(n.raf);
      F = Date.now() + 350;
      e && t && ((n.x = t.clientX), (n.y = t.clientY), O(n));
      n.card.classList.remove("lift");
      document.body.classList.remove("moving");
      n.ghost.remove();
      (a = n.slot) == null || a.classList.remove("target");
      e && n.slot
        ? I(n.id, +n.slot.dataset.pos, n.from)
        : e &&
          n.from >= 0 &&
          (o = document.elementFromPoint(n.x, n.y)) != null &&
          o.closest("#bank") &&
          D.remove(n.from);
    }
  }
  document.addEventListener("pointerup", (e) => R(true, e));
  document.addEventListener("pointercancel", (e) => R(false, e));
  window.addEventListener("blur", () => R(false));
  document.addEventListener("visibilitychange", () => {
    document.hidden && (H(), k.pause());
  });
  X(r.at);
})();
