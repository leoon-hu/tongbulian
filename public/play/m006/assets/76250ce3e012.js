"use strict";

(() => {
  const o = (t) => document.querySelector(t),
    Lt = (t) => Array.from(document.querySelectorAll(t)),
    v = (t, e) => (o(t).innerHTML = e),
    [[oe, ae, bt, vt], R, ne] = [
      [
        [
          "春分",
          "清明",
          "谷雨",
          "立夏",
          "小满",
          "芒种",
          "夏至",
          "小暑",
          "大暑",
          "立秋",
          "处暑",
          "白露",
          "秋分",
          "寒露",
          "霜降",
          "立冬",
          "小雪",
          "大雪",
          "冬至",
          "小寒",
          "大寒",
          "立春",
          "雨水",
          "惊蛰",
        ],
        [
          60, 48, 38, 30, 24, 20, 19, 20, 24, 30, 38, 48, 60, 74, 90, 107, 123, 136, 140, 136, 123, 107, 90,
          74,
        ],
        ["尺寸换算", "动手量影", "寻找节气", "影长加减", "倍数探秘", "节气推理"],
        [
          [
            0,
            "春分正午，影长 6 尺。已知 1 尺 = 10 寸，影长是多少寸？",
            "60 寸",
            ["60 寸", "6 寸", "600 寸"],
            "每尺有 10 寸，想想一共有几个 10。",
            "6 × 10 = 60，6 尺就是 60 寸。",
            0,
            0,
            [0],
          ],
          [
            1,
            "清明的影长是 4 尺 8 寸，合起来是多少寸？",
            "48 寸",
            ["48 寸", "58 寸", "12 寸"],
            "把整尺换成寸，再加上零头。",
            "4 × 10 ＋ 8 = 48（寸）。",
            0,
            1,
            [1],
          ],
          [
            15,
            "立冬量得影长 107 寸，换成尺和寸，应该怎样写？",
            "10 尺 7 寸",
            ["1 尺 7 寸", "11 尺 7 寸", "10 尺 7 寸"],
            "每满 10 寸就换成 1 尺。",
            "107 ÷ 10 = 10 余 7，也就是 10 尺 7 寸。",
            0,
            2,
            [15],
          ],
          [
            6,
            "夏至影长 1 尺 9 寸，再增加多少寸就正好是 2 尺？",
            "1 寸",
            ["1 寸", "5 寸", "9 寸"],
            "把目标长度也换算成寸，再求差。",
            "2 尺是 20 寸。20 − 19 = 1（寸）。",
            0,
            3,
            [6],
          ],
          [
            3,
            "把红色游标移到立夏的影子末端，量出影长。",
            30,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "立夏正午，影子从 0 延伸到 3 尺，合 30 寸。",
            1,
            4,
            [3],
          ],
          [
            12,
            "把红色游标移到秋分的影子末端，量出影长。",
            60,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "秋分正午，影子从 0 延伸到 6 尺，合 60 寸。",
            1,
            5,
            [12],
          ],
          [
            18,
            "把红色游标移到冬至的影子末端，量出影长。",
            140,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "冬至正午，影子从 0 延伸到 14 尺，合 140 寸。",
            1,
            6,
            [18],
          ],
          [
            1,
            "把红色游标移到清明的影子末端，量出影长。",
            48,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "清明正午，影子从 0 延伸到 4.8 尺，合 48 寸。",
            1,
            7,
            [1],
          ],
          [
            0,
            "在一年中找到正午影子最短的节气。",
            6,
            [],
            "试着比较春分、夏至、秋分和冬至，找太阳升得最高的一次。",
            "夏至正午，太阳在这里升得最高，影长只有 1 尺 9 寸。",
            2,
            8,
            [0],
          ],
          [
            0,
            "在哪个节气，正午影子达到全年最长？",
            18,
            [],
            "从秋分往后拖，看影子在哪一站开始变短。",
            "冬至正午的太阳高度最低，影长达到 14 尺。",
            2,
            9,
            [0],
          ],
          [
            0,
            "夏至之后、冬至之前，找到影长恰好为 6 尺的节气。",
            12,
            [],
            "春分和秋分影子一样长。题目指定的是下半年。",
            "秋分和春分影长都是 6 尺，只有秋分在夏至与冬至之间。",
            2,
            10,
            [0],
          ],
          [
            0,
            "从春分走向夏至，哪一站影长 2 尺 4 寸？",
            4,
            [],
            "先在指定的季节范围内移动，再核对影长。",
            "在指定时间段内，小满的影长正好是 2 尺 4 寸。",
            2,
            11,
            [0],
          ],
          [
            18,
            "冬至和春分的正午影长，相差多少寸？",
            "80 寸",
            ["80 寸", "78 寸", "90 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "冬至 140 寸，春分 60 寸。140 − 60 = 80（寸）。",
            0,
            12,
            [18, 0],
          ],
          [
            1,
            "清明和夏至的正午影长，相差多少寸？",
            "29 寸",
            ["39 寸", "29 寸", "27 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "清明 48 寸，夏至 19 寸。48 − 19 = 29（寸）。",
            0,
            13,
            [1, 6],
          ],
          [
            4,
            "小满和芒种的正午影长，加在一起是多少寸？",
            "44 寸",
            ["42 寸", "54 寸", "44 寸"],
            "先用节气轴找出两个读数，都换成寸，再相加。",
            "小满 24 寸，芒种 20 寸。24 ＋ 20 = 44（寸）。",
            0,
            14,
            [4, 5],
          ],
          [
            15,
            "立冬和寒露的正午影长，相差多少寸？",
            "33 寸",
            ["33 寸", "43 寸", "31 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "立冬 107 寸，寒露 74 寸。107 − 74 = 33（寸）。",
            0,
            15,
            [15, 13],
          ],
          [
            18,
            "冬至正午，把表高从 8 尺加倍到 16 尺，影长会是多少尺？",
            "28 尺",
            ["14 尺", "28 尺", "15 尺"],
            "同一地点、同一时刻，表高变成几倍，影长也变成几倍。",
            "16 ÷ 8 = 2，影长也加倍。14 × 2 = 28（尺）。",
            0,
            16,
            [18],
          ],
          [
            0,
            "春分正午，换一根 4 尺高的表，影长会是多少寸？",
            "30 寸",
            ["30 寸", "120 寸", "60 寸"],
            "4 尺是 8 尺的一半，影长也减半。",
            "原来影长 60 寸，表高减半后，影长是 60 ÷ 2 = 30（寸）。",
            0,
            17,
            [0],
          ],
          [
            3,
            "立夏正午，新表的影子长 9 尺，新表有多高？",
            "24 尺",
            ["16 尺", "32 尺", "24 尺"],
            "先比较新旧影子的长度，再把原来的 8 尺乘以相同的倍数。",
            "影长由 3 尺变为 9 尺，是原来的 3 倍。新表高 8 × 3 = 24（尺）。",
            0,
            18,
            [3],
          ],
          [
            12,
            "表高不变，秋分的影长是立秋的几倍？",
            "2 倍",
            ["5 倍", "4 倍", "2 倍"],
            "先分别查看两个节气的影长，再用前一个影长除以后一个。",
            "秋分 60 寸，立秋 30 寸。60 ÷ 30 = 2。",
            0,
            19,
            [12, 9],
          ],
          [
            1,
            "哪一个节气和清明的正午影长相同？",
            "白露",
            ["白露", "夏至", "冬至"],
            "沿着节气轴逐个看，寻找另一个读数相同的节气。",
            "清明和白露都是 4 尺 8 寸。只靠一次测影，未必能确定节气。",
            0,
            20,
            [1],
          ],
          [
            6,
            "从夏至向后走一个节气，在哪一站？",
            "小暑",
            ["芒种", "大暑", "小暑"],
            "点节气轴右边的箭头，向后走一格。",
            "依次是芒种、夏至、小暑，所以再走一格就是小暑。",
            0,
            21,
            [6],
          ],
          [
            0,
            "从惊蛰到春分，影长变化了多少寸？",
            "14 寸",
            ["24 寸", "14 寸", "16 寸"],
            "可以先记下两次测量结果，再用较大的数减去较小的数。",
            "惊蛰 74 寸，春分 60 寸。相差 14 寸。",
            0,
            22,
            [0, 23],
          ],
          [
            6,
            "影长 6 尺，而且还在缩短，此时是哪个节气？",
            "春分",
            ["夏至", "秋分", "春分"],
            "有两个节气的影长相同。看看它们下一站的影长是更长还是更短。",
            "春分的影长为 60 寸，下一站清明变为 48 寸，变化方向也符合。",
            0,
            23,
            [6],
          ],
          [
            3,
            "立夏正午，影长 3 尺。已知 1 尺 = 10 寸，影长是多少寸？",
            "30 寸",
            ["300 寸", "3 寸", "30 寸"],
            "每尺有 10 寸，想想一共有几个 10。",
            "3 × 10 = 30，3 尺就是 30 寸。",
            0,
            24,
            [3],
          ],
          [
            8,
            "大暑的影长是 2 尺 4 寸，合起来是多少寸？",
            "24 寸",
            ["6 寸", "24 寸", "34 寸"],
            "把整尺换成寸，再加上零头。",
            "2 × 10 ＋ 4 = 24（寸）。",
            0,
            25,
            [8],
          ],
          [
            16,
            "小雪量得影长 123 寸，换成尺和寸，应该怎样写？",
            "12 尺 3 寸",
            ["12 尺 3 寸", "13 尺 3 寸", "3 尺 3 寸"],
            "每满 10 寸就换成 1 尺。",
            "123 ÷ 10 = 12 余 3，也就是 12 尺 3 寸。",
            0,
            26,
            [16],
          ],
          [
            5,
            "芒种影长 2 尺，再增加多少寸就正好是 3 尺？",
            "10 寸",
            ["9 寸", "10 寸", "5 寸"],
            "把目标长度也换算成寸，再求差。",
            "3 尺是 30 寸。30 − 20 = 10（寸）。",
            0,
            27,
            [5],
          ],
          [
            9,
            "把红色游标移到立秋的影子末端，量出影长。",
            30,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "立秋正午，影子从 0 延伸到 3 尺，合 30 寸。",
            1,
            28,
            [9],
          ],
          [
            14,
            "把红色游标移到霜降的影子末端，量出影长。",
            90,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "霜降正午，影子从 0 延伸到 9 尺，合 90 寸。",
            1,
            29,
            [14],
          ],
          [
            5,
            "把红色游标移到芒种的影子末端，量出影长。",
            20,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "芒种正午，影子从 0 延伸到 2 尺，合 20 寸。",
            1,
            30,
            [5],
          ],
          [
            20,
            "把红色游标移到大寒的影子末端，量出影长。",
            123,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "大寒正午，影子从 0 延伸到 12.3 尺，合 123 寸。",
            1,
            31,
            [20],
          ],
          [
            0,
            "在一年中找到正午影子最短的节气。",
            6,
            [],
            "试着比较春分、夏至、秋分和冬至，找太阳升得最高的一次。",
            "夏至正午，太阳在这里升得最高，影长只有 1 尺 9 寸。",
            2,
            8,
            [0],
          ],
          [
            0,
            "在哪个节气，正午影子达到全年最长？",
            18,
            [],
            "从秋分往后拖，看影子在哪一站开始变短。",
            "冬至正午的太阳高度最低，影长达到 14 尺。",
            2,
            9,
            [0],
          ],
          [
            0,
            "夏至之后、冬至之前，找到影长恰好为 6 尺的节气。",
            12,
            [],
            "春分和秋分影子一样长。题目指定的是下半年。",
            "秋分和春分影长都是 6 尺，只有秋分在夏至与冬至之间。",
            2,
            10,
            [0],
          ],
          [
            6,
            "从夏至走向秋分，哪一站影长 3 尺 8 寸？",
            10,
            [],
            "先在指定的季节范围内移动，再核对影长。",
            "在指定时间段内，处暑的影长正好是 3 尺 8 寸。",
            2,
            32,
            [6],
          ],
          [
            14,
            "霜降和立夏的正午影长，相差多少寸？",
            "60 寸",
            ["70 寸", "58 寸", "60 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "霜降 90 寸，立夏 30 寸。90 − 30 = 60（寸）。",
            0,
            33,
            [14, 3],
          ],
          [
            0,
            "春分和大暑的正午影长，相差多少寸？",
            "36 寸",
            ["34 寸", "46 寸", "36 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "春分 60 寸，大暑 24 寸。60 − 24 = 36（寸）。",
            0,
            34,
            [0, 8],
          ],
          [
            2,
            "谷雨和小暑的正午影长，加在一起是多少寸？",
            "58 寸",
            ["56 寸", "58 寸", "68 寸"],
            "先用节气轴找出两个读数，都换成寸，再相加。",
            "谷雨 38 寸，小暑 20 寸。38 ＋ 20 = 58（寸）。",
            0,
            35,
            [2, 7],
          ],
          [
            16,
            "小雪和清明的正午影长，相差多少寸？",
            "75 寸",
            ["75 寸", "85 寸", "73 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "小雪 123 寸，清明 48 寸。123 − 48 = 75（寸）。",
            0,
            36,
            [16, 1],
          ],
          [
            0,
            "春分正午，把表高从 8 尺加倍到 16 尺，影长会是多少尺？",
            "12 尺",
            ["6 尺", "7 尺", "12 尺"],
            "同一地点、同一时刻，表高变成几倍，影长也变成几倍。",
            "16 ÷ 8 = 2，影长也加倍。6 × 2 = 12（尺）。",
            0,
            37,
            [0],
          ],
          [
            18,
            "冬至正午，换一根 4 尺高的表，影长会是多少寸？",
            "70 寸",
            ["280 寸", "70 寸", "140 寸"],
            "4 尺是 8 尺的一半，影长也减半。",
            "原来影长 140 寸，表高减半后，影长是 140 ÷ 2 = 70（寸）。",
            0,
            38,
            [18],
          ],
          [
            9,
            "立秋正午，新表的影子长 9 尺，新表有多高？",
            "24 尺",
            ["16 尺", "24 尺", "32 尺"],
            "先比较新旧影子的长度，再把原来的 8 尺乘以相同的倍数。",
            "影长由 3 尺变为 9 尺，是原来的 3 倍。新表高 8 × 3 = 24（尺）。",
            0,
            39,
            [9],
          ],
          [
            0,
            "表高不变，春分的影长是芒种的几倍？",
            "3 倍",
            ["3 倍", "4 倍", "5 倍"],
            "先分别查看两个节气的影长，再用前一个影长除以后一个。",
            "春分 60 寸，芒种 20 寸。60 ÷ 20 = 3。",
            0,
            40,
            [0, 5],
          ],
          [
            4,
            "哪一个节气和小满的正午影长相同？",
            "大暑",
            ["夏至", "大暑", "冬至"],
            "沿着节气轴逐个看，寻找另一个读数相同的节气。",
            "小满和大暑都是 2 尺 4 寸。只靠一次测影，未必能确定节气。",
            0,
            41,
            [4],
          ],
          [
            18,
            "从冬至向后走一个节气，在哪一站？",
            "小寒",
            ["小寒", "大寒", "大雪"],
            "点节气轴右边的箭头，向后走一格。",
            "依次是大雪、冬至、小寒，所以再走一格就是小寒。",
            0,
            42,
            [18],
          ],
          [
            12,
            "从秋分到寒露，影长变化了多少寸？",
            "14 寸",
            ["24 寸", "14 寸", "16 寸"],
            "可以先记下两次测量结果，再用较大的数减去较小的数。",
            "寒露 74 寸，秋分 60 寸。相差 14 寸。",
            0,
            43,
            [12, 13],
          ],
          [
            6,
            "影长 6 尺，而且还在变长，此时是哪个节气？",
            "秋分",
            ["夏至", "春分", "秋分"],
            "有两个节气的影长相同。看看它们下一站的影长是更长还是更短。",
            "秋分的影长为 60 寸，下一站寒露变为 74 寸，变化方向也符合。",
            0,
            44,
            [6],
          ],
          [
            14,
            "霜降正午，影长 9 尺。已知 1 尺 = 10 寸，影长是多少寸？",
            "90 寸",
            ["90 寸", "900 寸", "9 寸"],
            "每尺有 10 寸，想想一共有几个 10。",
            "9 × 10 = 90，9 尺就是 90 寸。",
            0,
            45,
            [14],
          ],
          [
            2,
            "谷雨的影长是 3 尺 8 寸，合起来是多少寸？",
            "38 寸",
            ["11 寸", "38 寸", "48 寸"],
            "把整尺换成寸，再加上零头。",
            "3 × 10 ＋ 8 = 38（寸）。",
            0,
            46,
            [2],
          ],
          [
            19,
            "小寒量得影长 136 寸，换成尺和寸，应该怎样写？",
            "13 尺 6 寸",
            ["14 尺 6 寸", "4 尺 6 寸", "13 尺 6 寸"],
            "每满 10 寸就换成 1 尺。",
            "136 ÷ 10 = 13 余 6，也就是 13 尺 6 寸。",
            0,
            47,
            [19],
          ],
          [
            9,
            "立秋影长 3 尺，再增加多少寸就正好是 4 尺？",
            "10 寸",
            ["5 寸", "9 寸", "10 寸"],
            "把目标长度也换算成寸，再求差。",
            "4 尺是 40 寸。40 − 30 = 10（寸）。",
            0,
            48,
            [9],
          ],
          [
            7,
            "把红色游标移到小暑的影子末端，量出影长。",
            20,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "小暑正午，影子从 0 延伸到 2 尺，合 20 寸。",
            1,
            49,
            [7],
          ],
          [
            0,
            "把红色游标移到春分的影子末端，量出影长。",
            60,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "春分正午，影子从 0 延伸到 6 尺，合 60 寸。",
            1,
            50,
            [0],
          ],
          [
            22,
            "把红色游标移到雨水的影子末端，量出影长。",
            90,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "雨水正午，影子从 0 延伸到 9 尺，合 90 寸。",
            1,
            51,
            [22],
          ],
          [
            16,
            "把红色游标移到小雪的影子末端，量出影长。",
            123,
            [],
            "从表杆底下的 0 开始，看深色影子的右端。每 1 尺有 10 寸，用微调按钮对齐到寸。",
            "小雪正午，影子从 0 延伸到 12.3 尺，合 123 寸。",
            1,
            52,
            [16],
          ],
          [
            0,
            "在一年中找到正午影子最短的节气。",
            6,
            [],
            "试着比较春分、夏至、秋分和冬至，找太阳升得最高的一次。",
            "夏至正午，太阳在这里升得最高，影长只有 1 尺 9 寸。",
            2,
            8,
            [0],
          ],
          [
            0,
            "在哪个节气，正午影子达到全年最长？",
            18,
            [],
            "从秋分往后拖，看影子在哪一站开始变短。",
            "冬至正午的太阳高度最低，影长达到 14 尺。",
            2,
            9,
            [0],
          ],
          [
            0,
            "夏至之后、冬至之前，找到影长恰好为 6 尺的节气。",
            12,
            [],
            "春分和秋分影子一样长。题目指定的是下半年。",
            "秋分和春分影长都是 6 尺，只有秋分在夏至与冬至之间。",
            2,
            10,
            [0],
          ],
          [
            18,
            "冬至过后，哪一站影长 13 尺 6 寸？",
            19,
            [],
            "先在指定的季节范围内移动，再核对影长。",
            "在指定时间段内，小寒的影长正好是 13 尺 6 寸。",
            2,
            53,
            [18],
          ],
          [
            22,
            "雨水和秋分的正午影长，相差多少寸？",
            "30 寸",
            ["28 寸", "30 寸", "40 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "雨水 90 寸，秋分 60 寸。90 − 60 = 30（寸）。",
            0,
            54,
            [22, 12],
          ],
          [
            11,
            "白露和芒种的正午影长，相差多少寸？",
            "28 寸",
            ["26 寸", "38 寸", "28 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "白露 48 寸，芒种 20 寸。48 − 20 = 28（寸）。",
            0,
            55,
            [11, 5],
          ],
          [
            8,
            "大暑和立秋的正午影长，加在一起是多少寸？",
            "54 寸",
            ["54 寸", "52 寸", "64 寸"],
            "先用节气轴找出两个读数，都换成寸，再相加。",
            "大暑 24 寸，立秋 30 寸。24 ＋ 30 = 54（寸）。",
            0,
            56,
            [8, 9],
          ],
          [
            19,
            "小寒和立冬的正午影长，相差多少寸？",
            "29 寸",
            ["39 寸", "27 寸", "29 寸"],
            "先用节气轴找出两个读数，都换成寸，再用大数减小数。",
            "小寒 136 寸，立冬 107 寸。136 − 107 = 29（寸）。",
            0,
            57,
            [19, 15],
          ],
          [
            14,
            "霜降正午，把表高从 8 尺加倍到 16 尺，影长会是多少尺？",
            "18 尺",
            ["9 尺", "18 尺", "10 尺"],
            "同一地点、同一时刻，表高变成几倍，影长也变成几倍。",
            "16 ÷ 8 = 2，影长也加倍。9 × 2 = 18（尺）。",
            0,
            58,
            [14],
          ],
          [
            1,
            "清明正午，换一根 4 尺高的表，影长会是多少寸？",
            "24 寸",
            ["48 寸", "96 寸", "24 寸"],
            "4 尺是 8 尺的一半，影长也减半。",
            "原来影长 48 寸，表高减半后，影长是 48 ÷ 2 = 24（寸）。",
            0,
            59,
            [1],
          ],
          [
            12,
            "秋分正午，新表的影子长 18 尺，新表有多高？",
            "24 尺",
            ["16 尺", "32 尺", "24 尺"],
            "先比较新旧影子的长度，再把原来的 8 尺乘以相同的倍数。",
            "影长由 6 尺变为 18 尺，是原来的 3 倍。新表高 8 × 3 = 24（尺）。",
            0,
            60,
            [12],
          ],
          [
            14,
            "表高不变，霜降的影长是立夏的几倍？",
            "3 倍",
            ["4 倍", "3 倍", "5 倍"],
            "先分别查看两个节气的影长，再用前一个影长除以后一个。",
            "霜降 90 寸，立夏 30 寸。90 ÷ 30 = 3。",
            0,
            61,
            [14, 3],
          ],
          [
            15,
            "哪一个节气和立冬的正午影长相同？",
            "立春",
            ["冬至", "夏至", "立春"],
            "沿着节气轴逐个看，寻找另一个读数相同的节气。",
            "立冬和立春都是 10 尺 7 寸。只靠一次测影，未必能确定节气。",
            0,
            62,
            [15],
          ],
          [
            12,
            "从秋分向后走一个节气，在哪一站？",
            "寒露",
            ["霜降", "白露", "寒露"],
            "点节气轴右边的箭头，向后走一格。",
            "依次是白露、秋分、寒露，所以再走一格就是寒露。",
            0,
            63,
            [12],
          ],
          [
            21,
            "从大寒到立春，影长变化了多少寸？",
            "16 寸",
            ["16 寸", "18 寸", "26 寸"],
            "可以先记下两次测量结果，再用较大的数减去较小的数。",
            "大寒 123 寸，立春 107 寸。相差 16 寸。",
            0,
            64,
            [21, 20],
          ],
          [
            6,
            "影长 13 尺 6 寸，而且还在变长，此时是哪个节气？",
            "大雪",
            ["小寒", "夏至", "大雪"],
            "有两个节气的影长相同。看看它们下一站的影长是更长还是更短。",
            "大雪的影长为 136 寸，下一站冬至变为 140 寸，变化方向也符合。",
            0,
            65,
            [6],
          ],
        ],
      ],
      {
        spring: "9eb57138dc5b",
        springsm: "49f4a9f9c10c",
        summer: "f0378cd087f0",
        summersm: "889fd9ba06a2",
        autumn: "32c3d3f8adae",
        autumnsm: "69b9eb75f5b6",
        winter: "5d0cf3bec183",
        wintersm: "f438ab7d5f75",
        scholar: "2bd09f0f3bda",
      },
      [
        "2d9e40726f37",
        "debf40385cd6",
        "e888b6074dc4",
        "9b0d1a9b9945",
        "cbc0b4db12fc",
        "d4f41a2e446a",
        "cab1a767d7b1",
        "265e02207c8e",
        "61066f89a2cc",
        "cfc51c2e4306",
        "4dbaca22a641",
        "c43dc806db2f",
        "530e9484cffb",
        "4ea0b0972d41",
        "5205209fdabf",
        "24be7afc21f0",
        "a735e1f6d54b",
        "bb95bf00023e",
        "6b96aabbb773",
        "e75858c91584",
        "87c1cd967331",
        "76c6b07ec884",
        "129dc701880d",
        "94a756c5fbfb",
        "3550fb45cab5",
        "21b38367002c",
        "8bb8766d5315",
        "bd38394155dc",
        "4327d4c1d0a1",
        "f54b5e407743",
        "50f8a731e395",
        "25fd61fb7c19",
        "a175c7881726",
        "627ce383bf7b",
        "13563d37cde7",
        "757f6bb8f543",
        "82d2fa6e6c10",
        "fb0a392c18c2",
        "b4a953699f9a",
        "38fe93a05d59",
        "c5c6233f12e3",
        "16eb2528e3b7",
        "9c07492b8664",
        "de1acb0d2144",
        "b1008c0c0a64",
        "9643900a9e9e",
        "25b07653f540",
        "99919fbab790",
        "64623cbee26e",
        "e295036f98e5",
        "4610a072a51c",
        "2e067f81e44e",
        "747ad88b5a23",
        "bb23a4fef76a",
        "2b669c648822",
        "ca4934fece08",
        "663350f90259",
        "5d95033cef3c",
        "ab749ecdab44",
        "9d74fbe14465",
        "95c3f2f8f5c0",
        "e4791265a3e2",
        "659d92f12acc",
        "cec1737feb23",
        "8ea7c50fcf07",
        "f31ba3f8e461",
      ],
    ],
    ft = new Map();
  document.getElementById("file-" + R.winter) &&
    (ft.set(R.spring, o("#scene img").getAttribute("src")),
    ft.set(R.springsm, o("#scene source").getAttribute("srcset")),
    ft.set(R.scholar, o("#kid img").getAttribute("src")));
  const et = (t, e = false) => {
      var s;
      return (
        ft.get(t) ||
        ((s = document.getElementById("file-" + t)) == null ? undefined : s.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    It = (t) => (t / 10).toFixed(1),
    D = (t) => It(t) + " 尺",
    G = (t) => (t + 24) % 24,
    L = (t) => oe[G(t)],
    A = (t) => ae[G(t)],
    ie = {
      map: '<path d="M4 20V4l5-2 7 3 5-2v16l-5 2-7-3-5 2ZM9 2v16m7-13v16"/>',
      audio: '<path d="M2 9h4l6-5v16l-6-5H2z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14"/>',
      mute: '<path d="M2 9h4l6-5v16l-6-5H2z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<circle cx="12" cy="12" r="10"/><path d="M8.5 9a3.5 3.5 0 1 1 5 3c-1 .4-1.5 1-1.5 2m0 3h.1" stroke-width="2.4"/>',
      book: '<path d="M2 5Q8 3 12 6q5-3 10-1v15q-5-2-10 1-5-3-10-1Z"/><path d="M12 6v14M5 9l4 .3M5 13l4 .3M16 2v10l2-1 2 1V2Z" />',
      play: '<path d="M7 4l13 8-13 8Z" fill="currentColor"/>',
      pause: '<path d="M8 5v14M16 5v14" stroke-width="4.5"/>',
      forward: '<path d="m9 5 7 7-7 7" stroke-width="2.6"/>',
      back: '<path d="m15 5-7 7 7 7" stroke-width="2.6"/>',
      down: '<path d="m5 9 7 7 7-7" stroke-width="2.5"/>',
      arrow: '<path d="M3 12h17m-7-7 7 7-7 7" stroke-width="2.5"/>',
      check: '<path d="M4 13l5 5L20 6" stroke-width="3"/>',
      close: '<path d="m5 5 14 14M5 19 19 5" stroke-width="2.5"/>',
      sun: '<circle cx="12" cy="12" r="5.4" fill="#ffbc2e" stroke="none"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.3 4.3l1.5 1.5m12.4 12.4 1.5 1.5m0-15.4-1.5 1.5M5.8 18.2l-1.5 1.5" stroke="#ffbc2e" />',
      log: '<path d="M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6M8 16l1-4L19 2l3 3-10 10-4 1ZM16 5l3 3"/>',
      flag: '<path d="M4 21V3m1 1C10 0 12 8 21 4l-3 5 3 4c-8 4-12-3-16 0" fill="#ffdd8c" stroke="#ffdd8c"/>',
      hint: '<path d="M9 16c0-2-4-4-4-8a7 7 0 0 1 14 0c0 4-4 6-4 8Z" fill="#ffda6a" /><path d="M10 9l2 2 2-2m-2 2v4m-3 4h6m-5 3h4"/>',
      star: '<path d="m12 1 3.3 6.7 7.4 1.1-5.4 5.3 1.3 7.5-6.6-3.5-6.6 3.5 1.3-7.5-5.4-5.3 7.4-1.1Z" fill="#ffbf34" stroke="#c4791d"/><path d="M5 10l5-.7 2-4.2" stroke="#fff9bd"/>',
      plus: '<path d="M5 12h14m-7-7v14" stroke-width="3"/>',
      minus: '<path d="M5 12h14" stroke-width="3"/>',
    },
    r = (t, e = 20) =>
      `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ie[t]}</svg>`,
    c = (t, e, s = "", n = "", h = "", i = "") =>
      `<button data-go="${t}" data-v="${n}" class="${s}" ${h ? 'aria-label="' + h + '"' : ""} ${i}>${e}</button>`,
    j = (t, e) =>
      Array.from(
        {
          length: t,
        },
        (s, n) => e(n),
      ).join(""),
    Dt = "guitai.24.v1",
    st = o("#layer"),
    nt = o("#modal"),
    pt = o("#read"),
    Z = o("#fx");
  const ut = "一二三四五六";
  let a = {
    id: 0,
    done: {},
    review: [],
    book: [],
    choose: [],
    music: true,
    save: {},
  };
  try {
    const t = JSON.parse(localStorage.getItem(Dt));
    t != null && t.save && t.done && t.book && vt[t.id] && (a = t);
  } catch {}
  let f = 0,
    d,
    p,
    U,
    u,
    P;
  let at,
    Ct = false,
    Et;
  const F = () => {
    try {
      localStorage.setItem(Dt, JSON.stringify(a));
    } catch {
      yt("当前浏览器仅在本页保留进度");
    }
  };
  function yt(t, e = 1750) {
    clearTimeout(Et);
    o("#toast").textContent = t;
    o("#toast").classList.add("on");
    Et = setTimeout(() => o("#toast").classList.remove("on"), e);
  }
  function O(t) {
    var s;
    if (!a.music) return;
    const e = et(t, true);
    try {
      Z.pause();
      Z.getAttribute("src") === e && Z.readyState ? (Z.currentTime = 0) : (Z.src = e);
      Z.volume = t === "step" ? 0.4 : 0.7;
      (s = Z.play()) == null || s.catch(() => {});
    } catch {}
  }
  function B() {
    var t;
    pt.pause();
    Ct = false;
    (t = o("#listen")) == null || t.setAttribute("aria-pressed", "false");
  }
  pt.onended = B;
  function le() {
    if (Ct) {
      B();
      return;
    }
    Z.pause();
    pt.src = et(ne[d[7]], true);
    Ct = true;
    o("#listen").setAttribute("aria-pressed", "true");
    pt.play().catch((t) => {
      t.name !== "AbortError" && (B(), yt("播放失败，请检查音频文件"));
    });
  }
  function ot(t, e, s = "", n = "") {
    z();
    B();
    o("#toast").classList.remove("on");
    st.hidden && (at = document.activeElement);
    st.hidden = false;
    o("main").setAttribute("inert", "");
    document.body.classList.add("locked");
    nt.className = n;
    nt.innerHTML = `<div class="cap"><h2 id="dialog-title">${t}</h2>${c("close", r("close", 18), "cross", "", "关闭")}</div><div class="inside">${e}</div>${s ? '<div class="foot">' + s + "</div>" : ""}`;
    nt.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function kt() {
    st.hidden = true;
    nt.innerHTML = "";
    o("main").removeAttribute("inert");
    document.body.classList.remove("locked");
    at != null &&
      at.isConnected &&
      at.focus({
        preventScroll: true,
      });
  }
  function wt() {
    v(
      "#nav",
      c("map", r("map") + "关卡", "navtxt") +
        c("book", r("book") + "观测簿" + (a.book.length ? "<em>" + a.book.length + "</em>" : ""), "navtxt") +
        c("music", r(a.music ? "audio" : "mute"), "circle", "", a.music ? "关闭音效" : "打开音效") +
        c("help", r("help", 23), "circle", "", "玩法说明"),
    );
  }
  function jt(t, e = false) {
    z();
    B();
    kt();
    o("#toast").classList.remove("on");
    f = a.id = t;
    d = vt[f];
    (e || !a.save[f]) &&
      (a.save[f] = {
        p: d[0],
        x: A(d[0]) > 80 ? 32 : 96,
        bad: [],
        assist: false,
        ok: false,
      });
    u = a.save[f];
    p = u.p;
    U = u.x;
    F();
    wt();
    gt();
    Tt();
  }
  const re = (t) => Math.floor(G(t + 3) / 6),
    ce = ["spring", "summer", "autumn", "winter"],
    it = o("#axis"),
    mt = o("#pointer"),
    At = o("#land"),
    de = o("#device"),
    fe = o("#measure");
  let Wt = "";
  let pe,
    ue,
    Jt = 0;
  const b = () => d[6] === 1 && !u.ok,
    _ = (t, e, s) => Math.max(e, Math.min(t, s));
  function me() {
    let t = ce[re(p)];
    if (Wt === t) return;
    Wt = t;
    const e = et(R[t]),
      s = et(R[t + "sm"]);
    o("#scene source").srcset = s;
    o("#scene img").src = e;
    o("#fall").className = t;
    o("#fall").innerHTML =
      t === "summer"
        ? ""
        : j(
            8,
            (n) =>
              `<i style="left:${[4, 12, 7, 75, 82, 88, 93, 58][n]}%;animation-duration:${7 + (n % 4) * 2}s;animation-delay:-${n * 2.36}s"></i>`,
          );
  }
  function Ft() {
    const t = (pe = At.clientWidth),
      e = (ue = At.clientHeight),
      s = t < 660,
      n = t < 430,
      h = t * 0.042,
      i = t * 0.305,
      l = e - (s ? 45 : 55),
      C = l * 0.594,
      k = l - C,
      H = A(p),
      X = (H * h) / 10,
      Y = i + X,
      lt = _(C * 0.13, 13, 25),
      V = _(Math.min(t * 0.051, l * 0.115), 15, 38),
      se = o("#banner").offsetLeft + o("#banner").offsetWidth + V * 1.48 + 4,
      Vt = Math.min(k - V * 1.42 - 3, (l * 0.25) / Math.hypot(1, H / 80), ((i - se) * C) / X),
      S = i - (X * Vt) / C,
      K = k - Vt,
      Rt = b() ? U : H,
      w = i + (Rt * h) / 10,
      rt = "#13554c",
      g = (m, x, y, Q, W = "white", J = 1, Qt = "") =>
        `<line x1="${m}" y1="${x}" x2="${y}" y2="${Q}" stroke="${W}" stroke-width="${J}" ${Qt}/>`,
      xt = (m, x, y, Q, W, J = 700) =>
        `<text x="${m}" y="${x}" text-anchor="middle" font-family="Arial,Microsoft YaHei,sans-serif" font-size="${W}" font-weight="${J}" fill="${Q}">${y}</text>`,
      M = (m, x, y, Q, W, J, Qt = "none") =>
        `<rect x="${m}" y="${x}" width="${y}" height="${Q}" rx="${W}" fill="${J}" stroke="${Qt}"/>`,
      ct = (m, x, y, Q, W = "none", J = 1) =>
        `<circle cx="${m}" cy="${x}" r="${y}" fill="${Q}" stroke="${W}" stroke-width="${J}"/>`,
      Ot = (m, x) =>
        `<linearGradient id="${m}">${x.map((y, Q) => '<stop offset="' + Q / (x.length - 1) + '" stop-color="' + y + '"/>').join("")}</linearGradient>`,
      q = "url(#gold)",
      dt = "url(#jade)",
      T = "#663c1c";
    let N = `<defs>
 ${Ot("jade", ["#163a33", "#419983", "#207f70", "#115146", "#0d302d"])}
 ${Ot("gold", ["#92521d", "#ffdc7c", "#fff0a8", "#e59e3b", "#9f5718"])}
 <radialGradient id="haze"><stop stop-color="#fff9a8"/><stop offset=".5" stop-color="#ffe984" stop-opacity=".68"/><stop offset="1" stop-color="#ffe882" stop-opacity="0"/></radialGradient>
 <radialGradient id="sun" cx=".35" cy=".32" r=".7"><stop stop-color="#fffca8"/><stop offset=".55" stop-color="#ffdb43"/><stop offset="1" stop-color="#ff9b15"/></radialGradient>
 </defs>
 ${ct(S, K, V * 2.55, "url(#haze)")}
 <path d="M${S - V * 0.6} ${K + V * 0.45}L${S + V * 0.64} ${K - V * 0.65}L${Y} ${l}H${i}Z" fill="#fff19d" fill-opacity=".17"/>
 ${g(S, K, i, k, "#fffac8", 4)}
 ${g(S, K, i, k, "#ffb627", 2)}
 ${g(i, k, Y, l, "#fffefa", 3.3)}
 ${g(i, k, Y, l, "#ee9227", 2.35, 'stroke-dasharray="6 5"')}
 <g transform="translate(${S} ${K}) scale(${V / 32})">
 <g class="rays">${j(14, (m) => `<path d="M-3 -35Q-2 -40 0 -45Q3 -40 3 -35Z" fill="#ffad22" stroke="#ffef8d" stroke-width="1" transform="rotate(${(360 * m) / 14})"/>`)}</g>
 ${ct(0, 0, 31, "url(#sun)", "#fff5a3", 3)}<path d="M-21 -12Q-15 -23 -4 -23" fill="none" stroke="white" stroke-linecap="round" stroke-width="4" opacity=".75"/>
 </g>`;
    const I = l + 9;
    N += g(i, I, i + 15 * h, I, "#906637", 1.6);
    for (let m = 0; m <= 150; m++) {
      const x = i + (m * h) / 10,
        y = m % 10 === 0,
        Q = m % 5 === 0;
      (!s || Q) &&
        !(n && !y && h < 12) &&
        ((N += g(x, I, x, I + (y ? (s ? 10 : 13) : Q ? 7 : 4), y ? "#79502e" : "#a78253", y ? 1.5 : 1)),
        y && (!n || m % 20 === 0) && (N += xt(x, I + (s ? 25 : 33), m / 10, "#674321", s ? 12 : 15)));
    }
    N += xt(i * 0.5, I + (s ? 22 : 27), "圭尺（尺）", "#744724", n ? 12 : s ? 13 : 16);
    const $ = _(lt * 0.66, 9, 16);
    N += `<path d="M${i} ${l - $ * 0.64}L${Y - 3} ${l - $ * 0.4}Q${Y} ${l - $ * 0.3} ${Y} ${l}Q${Y} ${l + $ * 0.4} ${Y - 3} ${l + $ * 0.45}L${i} ${l + $ * 0.59}Z" fill="#293c43" stroke="#192727" opacity=".95"/>`;
    N += `<g transform="translate(${i},${k}) scale(${lt / 24},${C / 180})" stroke-width="1.5">
 <ellipse cx="0" cy="178" rx="32" ry="4" fill="#634422" opacity=".35"/>
 ${M(-11, 10, 22, 163, 2, dt, "#684522")}${M(-8, 21, 2, 128, 1, "#90bea0")}
 <path d="M-2 45v79m4-79v79" stroke="#db9e3e" stroke-width=".9"/>
 ${j(5, (m) => `<path d="M0 ${51 + m * 16}l4 6-4 6-4-6Z" fill="${q}" stroke="#8f531c" stroke-width=".8"/>`)}
 ${M(-12, 23, 24, 5, 1, q, T)}${M(-12, 33, 24, 3, 1, q, T)}
 ${M(-12, 137, 24, 5, 1, q, T)}${M(-12, 146, 24, 4, 1, q, T)}
 <path d="M-22 169l8-17h28l8 17Z" fill="${dt}" stroke="#543219"/>
 ${M(-17, 151, 34, 6, 1.5, q, T)}${M(-23, 165, 46, 6, 1, q, T)}
 ${M(-26, 171, 52, 7, 1.6, dt, T)}${M(-29, 177, 58, 3, 1, q, T)}
 <path d="M-12 14L0 0l12 14Z" fill="${q}" stroke="#734412"/>
 ${M(-16, 13, 32, 6, 1.5, q, T)}${M(-14, 19, 28, 4, 1, dt, T)}
 </g>`;
    const E = i - lt * (s ? 1.25 : 1.52),
      Mt = s ? 64 : 90,
      Nt = s ? 24 : 30,
      zt = l - C * 0.47,
      Gt = E - Mt * 0.5 - 4;
    N +=
      g(E, k + 3, E, l - 5, rt, 1.2, 'stroke-dasharray="4 3"') +
      g(E - 4, k + 2, E + 4, k + 2, rt, 1.6) +
      g(E - 4, l - 5, E + 4, l - 5, rt, 1.6);
    N +=
      M(Gt - Mt / 2, zt - Nt / 2, Mt, Nt, Nt / 2, "#fffbe8eb", "#d4b171") +
      xt(Gt, zt + (s ? 4.5 : 6), "表高 8 尺", rt, s ? 12 : 16);
    b()
      ? ((N += g(w, l - 24, w, I + 14, "white", 5) + g(w, l - 24, w, I + 14, "#ce4126", 2.7)),
        (N +=
          ct(w, l - 21, 10, "#de4b2c", "#fff8e4", 2) +
          g(w - 2, l - 25, w - 2, l - 17, "white", 1.6) +
          g(w + 2, l - 25, w + 2, l - 17, "white", 1.6)))
      : (N += g(w, l - 16, w, I + 12, "#d84225", 2) + ct(w, l, 4.8, "#cf3c24", "white", 1.7));
    de.innerHTML = N;
    const Xt = _(w, i + lt * 0.6 + (s ? 34 : 42), t - (s ? 38 : 54));
    o("#length").style.left = Xt + "px";
    o("#length").style.setProperty("--tip", _(w - Xt, -21, 21) + "px");
    o("#length").style.top = l - (b() ? 36 : 16) + "px";
    o("#length").textContent = D(Rt);
    o("#length").classList.toggle("sliding", b());
    o("#length").hidden = b() && U < 13;
    fe.hidden = !b();
    mt.value = U;
    mt.setAttribute("aria-valuetext", D(U));
    At.style.setProperty("--line", l + "px");
  }
  function gt() {
    me();
    Ft();
    o("#term").textContent = L(p);
    v("#noon", r("sun") + "正午<span></span>" + (b() ? "游标" : "影长") + `<b>${It(b() ? U : A(p))}</b>尺`);
    it.value = p;
    it.setAttribute("aria-valuetext", L(p));
    o("#rail").style.setProperty("--pct", (p * 100) / 24 + "%");
    Lt("#labels button").forEach((t) => t.classList.toggle("active", +t.dataset.v === p));
    v("#log", a.book.includes(G(p)) ? r("check", 18) + "已记" : r("log", 18) + "记录");
    o("#log").disabled = b();
    it.disabled = b();
    o("#lab").classList.toggle("measuring", b());
    Lt(".arr,#labels button,#auto").forEach((t) => (t.disabled = b()));
    Ht();
  }
  function Ht() {
    v("#auto", r(P ? "pause" : "play", 17));
    o("#auto").setAttribute("aria-label", P ? "暂停演示" : "自动演示四季");
    o("#auto").title = P ? "暂停演示" : "自动演示四季";
  }
  function z() {
    clearInterval(P);
    P = null;
    Ht();
  }
  function he() {
    if (P) {
      z();
      return;
    }
    b() ||
      (p === 24 && tt(0),
      (P = setInterval(() => {
        tt(p + 1, true);
        p === 24 && z();
      }, 1150)),
      Ht());
  }
  function tt(t, e = false) {
    b() ||
      (o("#toast").classList.remove("on"),
      e || z(),
      (p = u.p = t > 24 ? 1 : t < 0 ? 23 : t),
      !e && performance.now() - Jt > 120 && (O("step"), (Jt = performance.now())),
      gt(),
      $t(),
      F());
  }
  function Bt(t) {
    b() &&
      ((u.x = U = _(t, 0, 150)),
      Ft(),
      v("#noon", r("sun") + "正午<span></span>游标<b>" + It(U) + "</b>尺"),
      (o("#number").textContent = D(U)),
      F());
  }
  mt.oninput = () => Bt(+mt.value);
  it.oninput = () => tt(+it.value);
  v("[data-go=back]", r("back"));
  v("[data-go=forward]", r("forward"));
  v(
    "#ticks",
    j(25, (t) => `<i class="${t % 6 === 0 ? "major" : ""}"></i>`),
  );
  v("#labels", [0, 6, 12, 18, 24].map((t) => c("jump", L(t), "", t)).join(""));
  v("#thumb", r("sun", 21));
  window.addEventListener("resize", () => {
    d && Ft();
  });
  const qt = () => Math.floor((f % 24) / 4),
    St = () => Math.floor(f / 24),
    ht = (t, e = 24) =>
      Array.from(
        {
          length: e,
        },
        (s, n) => a.done[t + n] || 0,
      ).filter(Boolean).length,
    Kt = (t = true) => `<i class="${t ? "" : "empty"}">${r("star", 18)}</i>`,
    be = () => `第${ut[qt()]}关 · ${bt[qt()]}`;
  function $t() {
    let t = "";
    !u.ok &&
      d[6] === 0 &&
      (d[8].length > 1 || G(p) !== d[0]) &&
      (t = d[8].map((e) => c("jump", (d[8].length === 1 ? "回到" : "查看") + L(e), "link", e)).join(""));
    d[6] === 2 && !u.ok && (t = `<span>当前选择 <b>${L(p)}</b></span>`);
    v("#jump", t);
  }
  function Tt() {
    o("#quiz").className = u.ok ? "right" : "";
    v(
      "#status",
      c("map", r("flag", 17) + be() + r("down", 14), "stage") +
        `<span class="progress">${j(4, (s) => `<i class="${a.done[f - (f % 4) + s] ? "past" : s === f % 4 ? "here" : ""}"></i>`)}<small>${(f % 4) + 1} / 4</small></span>`,
    );
    v(
      "#actions",
      `<button data-go="listen" id="listen" aria-pressed="false" aria-label="朗读题目">${r("audio", 18)}<span>读题</span></button>` +
        (u.ok ? "" : c("hint", r("hint", 19) + "提示", "hint")),
    );
    o("#ask").textContent = d[1].replace(/(\d) (尺|寸)/g, "$1 $2").replace(" = ", " = ");
    $t();
    let t = "",
      e = "";
    if (u.ok) {
      const s = f % 4 === 3 ? "查看成绩" : "下一题";
      e = `<div class="result">${r("check")}<div><strong>答对啦！</strong>${d[5]}</div></div>${c("next", s + r("arrow", 17), "solid")}`;
    } else
      d[6] === 1
        ? ((t = `<div class="adjust">${c("adjust", r("minus", 17), "", -1, "减少一寸")}<b id="number">${D(U)}</b>${c("adjust", r("plus", 17), "", 1, "增加一寸")}</div>${c("submit", "提交测量" + r("arrow", 17), "solid")}`),
          (e = "<small>拖动红色游标，用 − / ＋ 微调 1 寸。</small>"))
        : d[6] === 2
          ? ((t = c("submit", "提交节气" + r("arrow", 18), "solid")),
            (e = "<small>拖动节气轴，或点左右箭头逐站寻找。</small>"))
          : ((t = d[3]
              .map((s, n) =>
                c(
                  "pick",
                  `<b>${"ABC"[n]}</b><span>${s}</span>`,
                  "opt" + (u.bad.includes(n) ? " wrong" : ""),
                  n,
                  "",
                  u.bad.includes(n) ? "disabled" : "",
                ),
              )
              .join("")),
            u.bad.length && (e = '<small class="error">再试一次，看看单位和读数吧。</small>'));
    o("#choices").className = ["answers", "readout", "find"][d[6]];
    v("#choices", t);
    v("#explain", e);
  }
  function _t() {
    a.review.includes(f) || a.review.push(f);
    u.assist = true;
    F();
  }
  function te() {
    _t();
    O("hint");
    ot(
      "小书童的提示",
      `<div class="tipbody"><img src="${et(R.scholar)}" alt=""><div>${d[4]}</div></div>`,
      c("close", "我来试试", "solid"),
    );
  }
  function Zt(t) {
    if (u.ok || (d[6] === 0 && u.bad.includes(t))) return;
    z();
    B();
    const e = d[6],
      s = e === 0 ? d[3][t] : e === 1 ? U : G(p);
    if (s !== d[2]) {
      if ((_t(), O("oops"), e === 0)) (u.bad.push(t), F(), Tt(), u.bad.length === 2 && te());
      else {
        const n =
          e === 1
            ? "往" + (s < d[2] ? "右" : "左") + "移一点，游标要对齐深色影子的右端。"
            : "还没找到，换个节气再试吧。";
        v("#explain", '<small class="error">' + n + "</small>");
      }
      return;
    }
    u.ok = true;
    u.assist || (a.review = a.review.filter((n) => n !== f));
    a.done[f] = Math.max(a.done[f] || 0, u.assist ? 1 : 2);
    e === 1 && ee();
    F();
    gt();
    Tt();
    wt();
    O("yes");
    ve();
    o("#explain").getBoundingClientRect().bottom > innerHeight - 8 &&
      o("#quiz").scrollIntoView({
        block: "nearest",
      });
  }
  function ve() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const t = o("#ask").getBoundingClientRect();
    for (let e = 0; e < 15; e++) {
      const s = document.createElement("i");
      s.className = "piece";
      s.style.left = t.left + (t.width * (e + 0.5)) / 15 + "px";
      s.style.top = t.bottom + "px";
      s.innerHTML = r("star", 12 + Math.random() * 11);
      document.body.appendChild(s);
      const n = (Math.random() - 0.5) * 108;
      s.animate(
        [
          {
            opacity: 0,
          },
          {
            opacity: 1,
            offset: 0.12,
          },
          {
            transform: "translate(" + n + "px,-" + (56 + Math.random() * 65) + "px) rotate(110deg)",
            opacity: 0,
          },
        ],
        780,
      ).onfinish = () => s.remove();
    }
  }
  function ye() {
    if (!u.ok) return;
    if (f % 4 < 3) {
      jt(f + 1);
      return;
    }
    const t = f - 3,
      e = ht(t, 4),
      s = St() * 24,
      n = ht(s),
      h = [0, 1, 2, 3].find((H) => !a.done[t + H]),
      i = n === 24,
      l =
        h !== undefined
          ? t + h
          : f % 24 < 23
            ? f + 1
            : i
              ? (s + 24) % 72
              : vt.findIndex((H, X) => X >= s && X < s + 24 && !a.done[X]),
      C = i ? "本套全部通关！" : e === 4 ? bt[qt()] + "过关！" : "本关进度",
      k = h !== undefined ? "继续本关" : f % 24 !== 23 ? "下一关" : i ? "下一套" : "继续闯关";
    O("win");
    ot(
      C,
      `<div class="award"><img src="${et(R.scholar)}" alt=""><div>${j(4, (H) => Kt(a.done[t + H] > 0))}</div><h3>本关已答对 ${e} / 4 题</h3><p>本套已完成 ${n} / 24 题</p></div>`,
      c("map", "选择关卡", "soft") + c("go", k + r("arrow", 17), "solid", l),
    );
  }
  let ke = 0;
  function Pt(t = St()) {
    ke = t;
    const e = 24 * t;
    let s = `<div class="tabs">${j(3, (n) => c("tab", "第" + ut[n] + "套", n === t ? "active" : "", n))}</div>
 <div class="counts">本套答对 ${ht(e)} / 24 题<span>${r("star", 18)} 共 ${ht(0, 72)} / 72</span></div>`;
    s += j(
      6,
      (n) =>
        `<div class="chapter"><b>${ut[n]} · ${bt[n]}</b><div>${j(4, (h) => {
          const i = e + n * 4 + h;
          return c(
            "go",
            a.done[i] ? Kt() : h + 1,
            i === f ? "current" : "",
            i,
            "第" + (n + 1) + "关第" + (h + 1) + "题" + (a.done[i] ? "已答对，再练一次" : ""),
          );
        })}</div></div>`,
    );
    s += '<p class="minor">点题号进入，点星星可以再练一次。</p>';
    ot(
      "闯关地图",
      s,
      c("review", "错题再练（" + a.review.length + "）", "soft") +
        c(
          "go",
          "继续本套",
          "solid",
          Array.from(
            {
              length: 24,
            },
            (n, h) => h + e,
          ).find((n) => !a.done[n]) ?? e,
        ),
    );
  }
  function we() {
    ot(
      "错题再练",
      '<p class="minor">答错或用过提示的题会记在这里，独立答对后自动移出。</p>' +
        (a.review.length
          ? a.review
              .slice()
              .reverse()
              .map((t) =>
                c(
                  "go",
                  `<span><small>第${ut[Math.floor(t / 24)]}套 · ${bt[Math.floor((t % 24) / 4)]}</small>${vt[t][1]}</span>${r("forward", 16)}`,
                  "item",
                  t,
                ),
              )
              .join("")
          : '<h3 class="emptybook">目前没有错题</h3>'),
      c("map", "返回地图", "soft") + c("close", "继续闯关", "solid"),
    );
  }
  function ee() {
    const t = G(p);
    a.book.includes(t) || (a.book.push(t), (a.choose = [...a.choose.slice(-1), t]));
    F();
  }
  function ge() {
    if (!b()) {
      if ((z(), a.book.includes(G(p)))) {
        Yt();
        return;
      }
      ee();
      gt();
      wt();
      O("note");
      yt(L(p) + " · " + D(A(p)) + " 已记入观测簿");
    }
  }
  function Yt() {
    const t = a.choose,
      e = a.book.length,
      s = a.book
        .slice()
        .sort((i, l) => i - l)
        .map((i) =>
          c(
            "compare",
            `<b>${L(i)}</b><span><i style="width:${(A(i) * 100) / 140}%"></i></span><strong>${D(A(i))}</strong>${r("check", 16)}`,
            t.includes(i) ? "bar selected" : "bar",
            i,
            "",
            `aria-pressed="${t.includes(i)}"`,
          ),
        )
        .join("");
    let n = "<span>选择两条记录，比较影长</span>";
    if (t.length === 2) {
      const [i, l] = [...t].sort((C, k) => A(k) - A(C));
      n = A(i) === A(l) ? L(i) + "和" + L(l) + "影长相等" : `${L(i)}比${L(l)}长 <b>${D(A(i) - A(l))}</b>`;
    }
    ot(
      "观测簿　" + e + " / 24",
      e
        ? '<div class="bars">' + s + "</div>"
        : '<div class="emptybook"><h3>来记下第一笔吧</h3><p>拨动节气轴，点“记录”保存当时的影长。<br>选中两个节气就能比较长短。</p></div>',
      `<div class="diff">${e ? n : "表高 8 尺 · 正午"}</div>` + c("close", "返回", "solid"),
      "book",
    );
  }
  function xe(t) {
    const e = o(".inside").scrollTop;
    a.choose = a.choose.includes(t) ? a.choose.filter((s) => s !== t) : [...a.choose.slice(-1), t];
    F();
    Yt();
    o(".inside").scrollTop = e;
  }
  function Me() {
    ot(
      "圭表怎么玩？",
      `<div class="guide">
 <h3>看太阳，量影子</h3><p>竖着的是“表”，地上带刻度的是“圭”。从表脚的 0 刻度向右读到深色影子的末端。1 尺等于 10 寸，0.1 尺就是 1 寸。</p>
 <h3>拨动节气轴</h3><p>点播放看一整年，也可以拖动小太阳或点箭头逐个观察。点“记录”把影长收入观测簿，选中两条记录比较。首尾的春分相隔一年。</p>
 <h3>闯过六关</h3><p>关卡地图有三套练习。选择题点答案，测量题拖红色游标并微调，找节气题把时间调到目标再提交。测量时节气固定，提交正确后会自动记录。读题按钮可单独播放语音。</p>
 <h3>为什么冬夏不同？</h3><p>在这个地点，夏至正午太阳最高，影子最短。冬至正午太阳最低，影子最长。春分和秋分的影子一样长，还要看影长的变化方向。</p>
 <small>教学模拟采用北纬约 36.87°、当地真太阳正午、水平地面和 8 尺高的直表。每格为一个节气，间隔按太阳黄经划分。影长四舍五入到寸，阳光和表杆为示意图，读数以圭尺为准。进度保存在本机浏览器。</small></div>`,
      c("close", "我知道了", "solid"),
    );
  }
  const Ut = {
    close: kt,
    help: Me,
    auto: he,
    log: ge,
    book: Yt,
    compare: xe,
    map: () => Pt(),
    tab: Pt,
    review: we,
    listen: le,
    hint: te,
    next: ye,
    pick: Zt,
    submit: () => Zt(-1),
    jump: tt,
    back: () => tt(p - 1),
    forward: () => tt(p + 1),
    adjust: (t) => Bt(U + t),
    music() {
      a.music = !a.music;
      F();
      wt();
      a.music ? O("tap") : Z.pause();
      yt(a.music ? "游戏音效已开启" : "音效已关闭，仍可主动读题");
    },
    go: (t) => {
      var e;
      jt(t, !!((e = a.save[t]) != null && e.ok) || a.review.includes(t));
      O("tap");
    },
  };
  document.addEventListener("click", (t) => {
    var s;
    if (t.target === st) {
      kt();
      return;
    }
    const e = t.target.closest("[data-go]");
    !e ||
      e.disabled ||
      (!st.hidden && !nt.contains(e)) ||
      (s = Ut[e.dataset.go]) == null ||
      s.call(Ut, +e.dataset.v);
  });
  document.addEventListener("keydown", (t) => {
    if (!t.repeat) {
      if (!st.hidden) {
        if ((t.key === "Escape" && kt(), t.key === "Tab")) {
          const e = Lt("#modal button:enabled"),
            s = e[e.length - 1];
          (t.shiftKey ? document.activeElement === e[0] : document.activeElement === s) &&
            (t.preventDefault(), (t.shiftKey ? s : e[0]).focus());
        }
        return;
      }
      !t.altKey &&
        !t.metaKey &&
        !t.ctrlKey &&
        /^[abc]$/i.test(t.key) &&
        d[6] === 0 &&
        Zt("abc".indexOf(t.key.toLowerCase()));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (z(), B(), Z.pause());
  });
  jt(a.id);
})();
