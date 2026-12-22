"use strict";

(() => {
  const f = (t) => document.querySelector(t),
    q = (t) => Array.from(document.querySelectorAll(t)),
    k = (t, e) => (f(t).innerHTML = e),
    [[et, H], yt, wt] = [
      [
        ["数字还原", "收支变化", "位置探秘", "倍数关系", "三步倒推", "生活挑战"],
        [
          [
            "一个数先乘3，再加6，结果是 30。原来的数是多少？",
            [
              ["*", 3],
              ["+", 6],
            ],
            [8, 24, 30],
            "原来的数是8。",
          ],
          [
            "一个数先加8，再减5，结果是 12。原来的数是多少？",
            [
              ["+", 8],
              ["-", 5],
            ],
            [9, 17, 12],
            "原来的数是9。",
          ],
          [
            "一个数先减7，再加9，结果是 27。原来的数是多少？",
            [
              ["-", 7],
              ["+", 9],
            ],
            [25, 18, 27],
            "原来的数是25。",
          ],
          [
            "一个数先加5，再乘2，结果是 24。原来的数是多少？",
            [
              ["+", 5],
              ["*", 2],
            ],
            [7, 12, 24],
            "原来的数是7。",
          ],
          [
            "一个数先减4，再乘3，结果是 27。原来的数是多少？",
            [
              ["-", 4],
              ["*", 3],
            ],
            [13, 9, 27],
            "原来的数是13。",
          ],
          [
            "一个数先除以6，再加9，结果是 15。原来的数是多少？",
            [
              ["/", 6],
              ["+", 9],
            ],
            [36, 6, 15],
            "原来的数是36。",
          ],
          [
            "一个数先乘7，再减12，结果是 30。原来的数是多少？",
            [
              ["*", 7],
              ["-", 12],
            ],
            [6, 42, 30],
            "原来的数是6。",
          ],
          [
            "一个数先加8，再除以5，结果是 6。原来的数是多少？",
            [
              ["+", 8],
              ["/", 5],
            ],
            [22, 30, 6],
            "原来的数是22。",
          ],
          [
            "一个数先减7，再除以6，结果是 7。原来的数是多少？",
            [
              ["-", 7],
              ["/", 6],
            ],
            [49, 42, 7],
            "原来的数是49。",
          ],
          [
            "一个数先除以4，再乘3，结果是 24。原来的数是多少？",
            [
              ["/", 4],
              ["*", 3],
            ],
            [32, 8, 24],
            "原来的数是32。",
          ],
          [
            "一个数先乘2，再除以6，结果是 6。原来的数是多少？",
            [
              ["*", 2],
              ["/", 6],
            ],
            [18, 36, 6],
            "原来的数是18。",
          ],
          [
            "一个数先除以8，再减3，结果是 6。原来的数是多少？",
            [
              ["/", 8],
              ["-", 3],
            ],
            [72, 9, 6],
            "原来的数是72。",
          ],
          ["买笔花了 7 元，还剩 18 元。原来有多少元？", [["-", 7]], [25, 18], "原来有 25 元。"],
          ["存钱罐里又放入 16 元，现在有 40 元。原来有多少元？", [["+", 16]], [24, 40], "原来有 24 元。"],
          [
            "小林买本子用了 8 元，买尺子用了 3 元，还剩 19 元。原来有多少元？",
            [
              ["-", 8],
              ["-", 3],
            ],
            [30, 22, 19],
            "原来有 30 元。",
          ],
          [
            "小美得到 20 元零花钱，又花了 9 元，还剩 26 元。她原来有多少元？",
            [
              ["+", 20],
              ["-", 9],
            ],
            [15, 35, 26],
            "原来有 15 元。",
          ],
          [
            "班费买花用去 16 元，又收到义卖款 24 元，现在有 76 元。原有班费多少元？",
            [
              ["-", 16],
              ["+", 24],
            ],
            [68, 52, 76],
            "原有班费 68 元。",
          ],
          [
            "小雨周一存入 12 元，周三又存入 18 元，现在存了 65 元。原来存了多少元？",
            [
              ["+", 12],
              ["+", 18],
            ],
            [35, 47, 65],
            "原来存了 35 元。",
          ],
          [
            "一本书降价 6 元后，又用了 4 元优惠券，实付 32 元。原价多少元？",
            [
              ["-", 6],
              ["-", 4],
            ],
            [42, 36, 32],
            "原价是 42 元。",
          ],
          [
            "公交卡先充值 50 元，乘车用去 4 元，余额是 73 元。充值前有多少元？",
            [
              ["+", 50],
              ["-", 4],
            ],
            [27, 77, 73],
            "充值前有 27 元。",
          ],
          [
            "义卖先收到 36 元，又为顾客退款 15 元，钱箱里还有 80 元。原有多少元？",
            [
              ["+", 36],
              ["-", 15],
            ],
            [59, 95, 80],
            "原有 59 元。",
          ],
          [
            "买 3 支一样的笔，加上 2 元包装费，共花 20 元。每支笔多少元？",
            [
              ["*", 3],
              ["+", 2],
            ],
            [6, 18, 20],
            "每支笔 6 元。",
          ],
          [
            "4 个相同的文具盒共优惠 8 元，实付 52 元。每个文具盒原价多少元？",
            [
              ["*", 4],
              ["-", 8],
            ],
            [15, 60, 52],
            "每个原价 15 元。",
          ],
          [
            "一笔奖金拿出 12 元买奖状，剩下的平分给 6 人，每人 13 元。奖金共多少元？",
            [
              ["-", 12],
              ["/", 6],
            ],
            [90, 78, 13],
            "奖金共 90 元。",
          ],
          ["40 减去一个数，结果是 24。这个数是多少？", [["R", 40]], [16, 24], "这个数是 16。"],
          ["72 除以一个数，结果是 8。这个数是多少？", [["D", 72]], [9, 8], "这个数是 9。"],
          ["56 减去一个数，结果是 35。这个数是多少？", [["R", 56]], [21, 35], "这个数是 21。"],
          ["48 除以一个数，结果是 8。这个数是多少？", [["D", 48]], [6, 8], "这个数是 6。"],
          [
            "60 减去一个数，再加8，结果是 40。这个数是多少？",
            [
              ["R", 60],
              ["+", 8],
            ],
            [28, 32, 40],
            "这个数是 28。",
          ],
          [
            "63 除以一个数，再加11，结果是 20。这个数是多少？",
            [
              ["D", 63],
              ["+", 11],
            ],
            [7, 9, 20],
            "这个数是 7。",
          ],
          [
            "50 减去一个数，再减7，结果是 25。这个数是多少？",
            [
              ["R", 50],
              ["-", 7],
            ],
            [18, 32, 25],
            "这个数是 18。",
          ],
          [
            "81 除以一个数，再减4，结果是 5。这个数是多少？",
            [
              ["D", 81],
              ["-", 4],
            ],
            [9, 9, 5],
            "这个数是 9。",
          ],
          [
            "35 减去一个数，再乘6，结果是 36。这个数是多少？",
            [
              ["R", 35],
              ["*", 6],
            ],
            [29, 6, 36],
            "这个数是 29。",
          ],
          [
            "32 除以一个数，再乘5，结果是 40。这个数是多少？",
            [
              ["D", 32],
              ["*", 5],
            ],
            [4, 8, 40],
            "这个数是 4。",
          ],
          [
            "90 减去一个数，再除以6，结果是 8。这个数是多少？",
            [
              ["R", 90],
              ["/", 6],
            ],
            [42, 48, 8],
            "这个数是 42。",
          ],
          [
            "96 除以一个数，再除以4，结果是 3。这个数是多少？",
            [
              ["D", 96],
              ["/", 4],
            ],
            [8, 12, 3],
            "这个数是 8。",
          ],
          [
            "红积木的数量是蓝积木的 3 倍。红积木有 27 块，蓝积木有几块？",
            [["*", 3]],
            [9, 27],
            "蓝积木有 9 块。",
          ],
          [
            "小乐的贴纸数是小安的 2 倍多 5 张。小乐有 33 张，小安有几张？",
            [
              ["*", 2],
              ["+", 5],
            ],
            [14, 28, 33],
            "小安有 14 张。",
          ],
          [
            "长绳比短绳的 4 倍短 3 米。长绳有 25 米，短绳长几米？",
            [
              ["*", 4],
              ["-", 3],
            ],
            [7, 28, 25],
            "短绳长 7 米。",
          ],
          [
            "图书角的故事书比童话书的 3 倍多 8 本。故事书有 44 本，童话书有几本？",
            [
              ["*", 3],
              ["+", 8],
            ],
            [12, 36, 44],
            "童话书有 12 本。",
          ],
          ["甲袋糖果数是乙袋的一半。甲袋有 23 颗，乙袋有多少颗？", [["/", 2]], [46, 23], "乙袋有 46 颗。"],
          [
            "小华的卡片比小米的一半多 4 张。小华有 19 张，小米有多少张？",
            [
              ["/", 2],
              ["+", 4],
            ],
            [30, 15, 19],
            "小米有 30 张。",
          ],
          [
            "果园里桃树比梨树的 5 倍少 9 棵。桃树有 71 棵，梨树有多少棵？",
            [
              ["*", 5],
              ["-", 9],
            ],
            [16, 80, 71],
            "梨树有 16 棵。",
          ],
          [
            "妈妈今年的年龄比小宁的 4 倍多 2 岁。妈妈今年 38 岁，小宁几岁？",
            [
              ["*", 4],
              ["+", 2],
            ],
            [9, 36, 38],
            "小宁今年 9 岁。",
          ],
          [
            "白兔的数量比灰兔的一半少 3 只。白兔有 11 只，灰兔有多少只？",
            [
              ["/", 2],
              ["-", 3],
            ],
            [28, 14, 11],
            "灰兔有 28 只。",
          ],
          [
            "把一条彩带对折，再从折好的一端量出 5 厘米，余下的长度是 30 厘米。彩带原长多少厘米？",
            [
              ["/", 2],
              ["-", 5],
            ],
            [70, 35, 30],
            "彩带原长 70 厘米。",
          ],
          [
            "一列小火车有 6 节车厢，每节座位数相同。坐满后下车 8 人，还剩 76 人。每节有几个座位？",
            [
              ["*", 6],
              ["-", 8],
            ],
            [14, 84, 76],
            "每节有 14 个座位。",
          ],
          [
            "音乐队的人数是美术队的 2 倍，舞蹈队又是音乐队的 3 倍。舞蹈队有 48 人，美术队有几人？",
            [
              ["*", 2],
              ["*", 3],
            ],
            [8, 16, 48],
            "美术队有 8 人。",
          ],
          [
            "一个数先加4，再乘2，最后减6，结果是 12。原来的数是多少？",
            [
              ["+", 4],
              ["*", 2],
              ["-", 6],
            ],
            [5, 9, 18, 12],
            "原来的数是5。",
          ],
          [
            "一个数先除以4，再加8，最后乘2，结果是 28。原来的数是多少？",
            [
              ["/", 4],
              ["+", 8],
              ["*", 2],
            ],
            [24, 6, 14, 28],
            "原来的数是24。",
          ],
          [
            "一个数先减5，再乘6，最后加4，结果是 52。原来的数是多少？",
            [
              ["-", 5],
              ["*", 6],
              ["+", 4],
            ],
            [13, 8, 48, 52],
            "原来的数是13。",
          ],
          [
            "一个数先加5，再除以3，最后加7，结果是 15。原来的数是多少？",
            [
              ["+", 5],
              ["/", 3],
              ["+", 7],
            ],
            [19, 24, 8, 15],
            "原来的数是19。",
          ],
          [
            "一个数先乘4，再减5，最后除以3，结果是 9。原来的数是多少？",
            [
              ["*", 4],
              ["-", 5],
              ["/", 3],
            ],
            [8, 32, 27, 9],
            "原来的数是8。",
          ],
          [
            "一个数先除以6，再减3，最后乘7，结果是 35。原来的数是多少？",
            [
              ["/", 6],
              ["-", 3],
              ["*", 7],
            ],
            [48, 8, 5, 35],
            "原来的数是48。",
          ],
          [
            "一个数先乘5，再加9，最后除以8，结果是 8。原来的数是多少？",
            [
              ["*", 5],
              ["+", 9],
              ["/", 8],
            ],
            [11, 55, 64, 8],
            "原来的数是11。",
          ],
          [
            "一个数先减12，再除以5，最后乘3，结果是 36。原来的数是多少？",
            [
              ["-", 12],
              ["/", 5],
              ["*", 3],
            ],
            [72, 60, 12, 36],
            "原来的数是72。",
          ],
          [
            "一个数先除以7，再乘8，最后减16，结果是 32。原来的数是多少？",
            [
              ["/", 7],
              ["*", 8],
              ["-", 16],
            ],
            [42, 6, 48, 32],
            "原来的数是42。",
          ],
          [
            "一个数先加11，再乘4，最后除以5，结果是 16。原来的数是多少？",
            [
              ["+", 11],
              ["*", 4],
              ["/", 5],
            ],
            [9, 20, 80, 16],
            "原来的数是9。",
          ],
          [
            "一个数先乘9，再除以6，最后加18，结果是 30。原来的数是多少？",
            [
              ["*", 9],
              ["/", 6],
              ["+", 18],
            ],
            [8, 72, 12, 30],
            "原来的数是8。",
          ],
          [
            "一个数先减17，再除以8，最后加36，结果是 42。原来的数是多少？",
            [
              ["-", 17],
              ["/", 8],
              ["+", 36],
            ],
            [65, 48, 6, 42],
            "原来的数是65。",
          ],
          [
            "篮里有一些橘子。吃掉 4 个后，又买来 8 个，平分给 5 人，每人 7 个。原来有几个？",
            [
              ["-", 4],
              ["+", 8],
              ["/", 5],
            ],
            [31, 27, 35, 7],
            "原来有 31 个橘子。",
          ],
          [
            "书架添了 12 本书，随后借出一半，又还回 5 本。现在有 29 本，起初有几本？",
            [
              ["+", 12],
              ["/", 2],
              ["+", 5],
            ],
            [36, 48, 24, 29],
            "起初有 36 本书。",
          ],
          [
            "一根绳子剪去 6 米，把剩下的平均分成 3 段。每段再剪去 2 米后长 10 米。原长多少米？",
            [
              ["-", 6],
              ["/", 3],
              ["-", 2],
            ],
            [42, 36, 12, 10],
            "原长 42 米。",
          ],
          [
            "同样的 4 盒彩笔，取出 6 支后，剩下的平分给 3 人，每人 14 支。原来每盒几支？",
            [
              ["*", 4],
              ["-", 6],
              ["/", 3],
            ],
            [12, 48, 42, 14],
            "原来每盒 12 支。",
          ],
          [
            "一桶水先用去一半，又用去 4 升，再倒入 6 升，现有 18 升。原来有多少升？",
            [
              ["/", 2],
              ["-", 4],
              ["+", 6],
            ],
            [32, 16, 12, 18],
            "原来有 32 升。",
          ],
          [
            "花店有 5 束一样多的花，又收到 15 枝，卖出 18 枝后还剩 42 枝。原来每束几枝？",
            [
              ["*", 5],
              ["+", 15],
              ["-", 18],
            ],
            [9, 45, 60, 42],
            "原来每束 9 枝。",
          ],
          [
            "小南有一些邮票。朋友送他 10 张，他把总数的一半送给妹妹，又买了 7 张，现有 39 张。原有几张？",
            [
              ["+", 10],
              ["/", 2],
              ["+", 7],
            ],
            [54, 64, 32, 39],
            "原有 54 张邮票。",
          ],
          [
            "仓库原有一些球。先运走 18 个，再把剩下的平分装入 6 箱。每箱又放入 3 个后有 15 个。原有几个？",
            [
              ["-", 18],
              ["/", 6],
              ["+", 3],
            ],
            [90, 72, 12, 15],
            "原有 90 个球。",
          ],
          [
            "6 人平均分一些糖。每人吃掉 2 颗，又各得到 5 颗，现在每人有 11 颗。起初共多少颗？",
            [
              ["/", 6],
              ["-", 2],
              ["+", 5],
            ],
            [48, 8, 6, 11],
            "起初共 48 颗糖。",
          ],
          [
            "商店上午卖出一半的苹果，下午又卖出剩下的一半，最后进货 9 千克，现有 30 千克。原来有多少千克？",
            [
              ["/", 2],
              ["/", 2],
              ["+", 9],
            ],
            [84, 42, 21, 30],
            "原来有 84 千克。",
          ],
          [
            "小明买了 3 本同价的书，付了 100 元，找回的钱中又用掉 8 元，还剩 26 元。每本书多少元？",
            [
              ["*", 3],
              ["R", 100],
              ["-", 8],
            ],
            [22, 66, 34, 26],
            "每本书 22 元。",
          ],
          [
            "乐乐把弹珠送出一半又多 3 颗，接着送出剩下的一半，最后还有 11 颗。起初有多少颗？",
            [
              ["/", 2],
              ["-", 3],
              ["/", 2],
            ],
            [50, 25, 22, 11],
            "起初有 50 颗。",
          ],
        ],
      ],
      {
        wide: "4d9068f94fc2",
        tall: "6ca06a84dcb4",
        title: "7f5baeb805a0",
        b0: "cca2d8eb9183",
        b1: "4811fe3cd6cb",
        b2: "6c457c615c86",
        b3: "27530dc41e31",
        b4: "8e1d9646c51e",
        b5: "3541144a71f1",
      },
      [
        "7eb7714804d3",
        "2cf7be9738a5",
        "5d34d3ab45e0",
        "c075dcf72016",
        "964dcf6964b5",
        "30c5ac40603d",
        "c143c8751374",
        "30906d6f5ed3",
        "10ad9752ff4e",
        "43a924aed25c",
        "e0cbd7030373",
        "8680f40522d9",
        "9f6b9588bc56",
        "bef06873565c",
        "f40e5a1b40d4",
        "a22ab1ed4698",
        "545a5c6daf47",
        "a63185ad3c4f",
        "697306d333c6",
        "b8b7d6115581",
        "f4f2dc2fad1c",
        "8a3bd7343bff",
        "0c0196f2d8b1",
        "4ea33473dadb",
        "dfd55bbd5f9b",
        "c9ed35be04dd",
        "3a541103514c",
        "f2abb5d41563",
        "2502c08cba9e",
        "9fc56ca8da2c",
        "4419b5265ede",
        "71a3cefe9a86",
        "bd1168f678a4",
        "00006cd050d1",
        "618df92a8e28",
        "837d4c3d0881",
        "bd5a9a114710",
        "06857ad7b89a",
        "7856d83c4dfb",
        "1184d7ae6908",
        "b10a96e68018",
        "f7b5dffec08d",
        "27d07621b0d3",
        "52a534dcbd89",
        "35ccd792d4df",
        "b1e8347339da",
        "4783a66573ab",
        "a44bc359ad18",
        "784422c72e94",
        "afa8e27320ff",
        "9436a563be5e",
        "984a2f509c43",
        "7652755210f6",
        "f57583496620",
        "e89bf4ce8616",
        "bd403c0a59de",
        "782458bf4fdc",
        "07e4040c0ebf",
        "0b974bba168a",
        "4c1d824f01bc",
        "525c045c76e8",
        "aa90320960ce",
        "2be5de26d507",
        "fdc93db714b6",
        "f6bd4349a481",
        "0d2d5c270def",
        "3d0376ea774d",
        "c31163ec0ead",
        "dc229f823ad6",
        "80697a2acc0c",
        "b583f75fc1f5",
        "d53a4211c0fa",
      ],
    ],
    S = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, s) => s,
      ),
    Mt = {
      list: '<rect x="4" y="4" width="16" height="18" rx="3" fill="#bcf4ff" stroke="#175ca0"/><rect x="8" y="2" width="8" height="4" rx="2" fill="#ffcf46" stroke="#b16918"/><path d="M8 11h8m-8 5h6" stroke="#175ca0"/>',
      flask:
        '<path d="M9 3v6L3 19q-1 2 2 2h14q3 0 2-2L15 9V3" fill="#e9ffff" stroke="#146480"/><path d="M7 3h10" stroke="#146480"/><path d="m8 13-4 6h16l-4-6q-3-2-8 0" fill="#0da" stroke="none"/><circle cx="11" cy="16" r="1.5" fill="#e1ffff" stroke="none"/>',
      play: '<path d="M7 3l13 9-13 9z" fill="currentColor"/>',
      dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h.1M16 16h.1M8 16h.1M16 8h.1M12 12h.1" stroke-width="3.5"/>',
      sound:
        '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14" stroke-width="2.5"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke-width="2.8"/>',
      help: '<path d="M6.8 7.5C6.8 1 17.6 1 17.6 7.6c0 4.1-5.5 3.7-5.5 7.3M12 20h.1" stroke-width="3.4"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7" stroke-width="2.7"/>',
      down: '<path d="M6 9l6 6 6-6" stroke-width="2.7"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      star: '<path d="M11 2q1-1.8 2 0l2.7 5.5 6 .9q1.9.3.5 1.9l-4.5 4.4 1.1 6.2q.2 1.8-1.5.9L12 19l-5.4 2.8q-1.8.9-1.4-1l1-6.1-4.4-4.4q-1.5-1.5.5-1.9l6-.9Z" fill="currentColor" stroke="var(--rim,currentColor)" stroke-width="1.5"/><path d="m5.4 10.3 4-.6 2.2-4.2" stroke="white" opacity=".8" stroke-width="1.7"/>',
      hint: '<path d="M8 16c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8Z" fill="#fff68a" stroke="#a45914" stroke-width="1.6"/><path d="m10 12 2 2 2-2" stroke="#e08c1e"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#774519" stroke-width="2.5"/>',
      stop: '<rect x="4.5" y="4.5" width="15" height="15" rx="2" fill="currentColor"/>',
      again: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke-width="3"/>',
      book: '<path d="M3 5q6-2 9 1 3-3 9-1v15q-5-2-9 0-4-2-9 0z" fill="#ffce70" stroke="#164a9f" stroke-width="2"/><path d="M2 3q6-2 10 1 4-3 10-1v14q-6-2-10 .9Q8 15 2 17z" fill="#fffbe6" stroke="#3777b0" stroke-width="1.5"/><path d="M12 4v14M5 7l4 .3M5 10l4 .3m6-3 4-.3m-4 3.3 3-.3" stroke="#bc9765" stroke-width="1.4"/><path d="M15 2v5l2-1 2 1V2Z" stroke="none" fill="#ff7051"/>',
      pen: '<path d="M4 3h13v18H4z" fill="#fffceb" stroke="#006544"/><path d="M7 7h7m-7 4h3m-3 5h2" stroke="#d2b486"/><path d="M10 18l1-5L20 3l3 3-9 10z" fill="#ffbf29" stroke="#9a4a12" stroke-width="1.5"/>',
      back: '<path d="M21 12H4m7-7-7 7 7 7" stroke-width="2.7"/>',
    },
    g = (t, e = 22) =>
      '<svg viewBox="0 0 24 24" aria-hidden="true" width="' +
      e +
      '" height="' +
      e +
      '" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">' +
      Mt[t] +
      "</svg>",
    p = (t, e, s = "", a = "", n = "") =>
      '<button data-act="' + t + '" class="' + s + '" data-v="' + a + '" ' + n + ">" + e + "</button>",
    it = (t, e = true) => '<i class="' + (e ? "gold" : "emptyStar") + '">' + g("star", t) + "</i>",
    rt = (t, e = 24) =>
      '<span class="stars" aria-label="' +
      t +
      ' 星">' +
      S(3)
        .map((s) => it(e, s < t))
        .join("") +
      "</span>",
    st = (t, e = false) => {
      var s;
      return (
        ((s = document.getElementById("local-" + t)) == null ? undefined : s.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    Dt = (t, e = "") => '<img draggable="false" alt="' + e + '" src="' + st(yt[t]) + '">',
    X = (t) => {
      const e = [...t];
      for (let s = e.length - 1; s > 0; s--) {
        let a = Math.floor(Math.random() * (s + 1));
        [e[s], e[a]] = [e[a], e[s]];
      }
      return e;
    },
    lt = "cloud.reverse.math.v1",
    C = f("#shade"),
    T = f("#dialog"),
    P = f("#speech"),
    D = f("#fx");
  let l = {
      id: 0,
      sound: true,
      best: {},
      again: [],
      recent: {},
      mine: null,
    },
    i,
    b,
    u = false,
    j = false,
    I,
    U = 0,
    F = false,
    ot,
    v = null,
    m = null,
    at;
  try {
    const t = JSON.parse(localStorage.getItem(lt));
    t != null && t.best && t.recent && Array.isArray(t.again) && H[t.id] && (l = t);
  } catch {}
  function Y() {
    try {
      localStorage.setItem(lt, JSON.stringify(l));
    } catch {
      E("浏览器无法保存，进度只在本页有效");
    }
  }
  function E(t) {
    clearTimeout(ot);
    f("#toast").textContent = t;
    f("#toast").classList.add("show");
    ot = setTimeout(() => f("#toast").classList.remove("show"), 2150);
  }
  function L(t) {
    var e;
    if (l.sound)
      try {
        D.pause();
        D.src = st("fx/" + t, true);
        D.volume = 0.64;
        (e = D.play()) == null || e.catch(() => {});
      } catch {}
  }
  function ct() {
    k("#speechBtn", g(F ? "stop" : "sound", 21));
    f("#speechBtn").setAttribute("aria-label", F ? "停止朗读" : "朗读原题");
  }
  function W() {
    U++;
    P.pause();
    F = false;
    ct();
  }
  function xt() {
    if (u) return;
    if (F) {
      W();
      return;
    }
    const t = ++U;
    F = true;
    D.pause();
    ct();
    P.src = st(wt[l.id], true);
    P.play().catch(() => {
      t === U && (W(), E("请检查朗读文件是否完整"));
    });
  }
  P.onended = W;
  function R(t, e, s = "", a = "") {
    var n;
    W();
    clearTimeout(at);
    f("#toast").classList.remove("show");
    C.hidden && (I = document.activeElement);
    C.hidden = false;
    document.body.classList.add("locked");
    T.className = a;
    T.innerHTML =
      '<div class="cap"><h2 id="label">' +
      t +
      "</h2>" +
      p("close", g("close", 20), "cross", "", 'aria-label="关闭"') +
      '</div><div class="body">' +
      e +
      "</div>" +
      (s ? '<div class="actions">' + s + "</div>" : "");
    (n = T.querySelector("button")) == null ||
      n.focus({
        preventScroll: true,
      });
  }
  function K() {
    clearTimeout(at);
    !C.hidden &&
      (document.body.classList.remove("locked"),
      (C.hidden = true),
      (T.innerHTML = ""),
      I != null &&
        I.isConnected &&
        I.focus({
          preventScroll: true,
        }));
  }
  const Lt = (t) =>
      t.replace(
        /(结果是|先|最后|再)?(加上?|减去?|乘|除以)?\s*\d+\s*([元颗名人张本个千克米岁盒人桶棵只枝块段])?[。，？]?/g,
        (e) => '<span class="unit">' + e.replace(/\d+/g, (s) => "<b>" + s + "</b>") + "</span>",
      ),
    A = (t, e = "") => Dt("b" + t, e),
    z = {
      "+": "-",
      "-": "+",
      "*": "/",
      "/": "*",
      R: "R",
      D: "D",
    },
    G = {
      "+": "+",
      "-": "−",
      "*": "×",
      "/": "÷",
      R: "−",
      D: "÷",
    };
  function Q(t, e, s) {
    return e === "R" || e === "D" ? s + G[e] + t : t + G[e] + s;
  }
  const dt = (t, e, s) =>
      ({
        "+": t + s,
        "-": t - s,
        "*": t * s,
        "/": t / s,
        R: s - t,
        D: s / t,
      })[e],
    Wt = () => Object.values(l.best).reduce((t, e) => t + e, 0),
    pt = () => (i.errors + i.hints === 0 ? 3 : i.errors + i.hints < 3 ? 2 : 1),
    Z = (t, e, s) => {
      const [a, n] = t[1][e],
        r = t[2];
      return s ? Q(r[e + 1], z[a], n) + "＝" + r[e] : Q(r[e], a, n) + "＝" + r[e + 1];
    },
    x = () => {
      const t = i.at - 1,
        [e, s] = b[1][t],
        a = b[2][t + 1],
        n = b[2][t];
      return {
        i: t,
        c: e,
        n: s,
        x: a,
        y: n,
        expr: Q(a, z[e], s),
      };
    };
  function w(t = l.id, e = false) {
    W();
    K();
    j = false;
    v = null;
    u = t < 0;
    u || (l.id = t);
    b = u ? l.mine : H[t];
    const s = () => ({
      at: b[1].length,
      calc: false,
      errors: 0,
      hints: 0,
      helped: [],
      wrong: [],
    });
    i = u ? s() : l.recent[t] && !e ? l.recent[t] : (l.recent[t] = s());
    Y();
    ht();
    $();
  }
  function ht() {
    k(
      "#nav",
      p(u ? "home" : "list", g(u ? "back" : "list", 22) + (u ? "回到练习" : "选题"), "capbtn") +
        p("create", g("flask", 23) + (u ? "修改实验" : "自己出题"), "capbtn goldBtn"),
    );
    k(
      "#settings",
      p(
        "sound",
        g(l.sound ? "sound" : "mute", 21),
        "capbtn circle",
        "",
        'aria-label="' + (l.sound ? "关闭" : "开启") + '音效" aria-pressed="' + l.sound + '"',
      ) + p("help", g("help", 19), "capbtn circle", "", 'aria-label="实验指南"'),
    );
  }
  function ut() {
    k(
      "#tools",
      p(i.at ? "hint" : "report", g(i.at ? "hint" : "list", 21) + (i.at ? "提示" : "报告"), "tool") +
        p("draw", g("pen", 20) + "草稿纸", "tool") +
        p("retry", g("again", 18) + "重做", "tool") +
        p(
          "book",
          g("book", 21) + "错题本" + (l.again.length ? "<em>" + l.again.length + "</em>" : ""),
          "tool",
        ),
    );
  }
  function $() {
    const t = l.id,
      e = Math.floor(t / 12),
      s = t % 12,
      a = f("#stage");
    a.dataset.act = u ? "create" : "list";
    a.innerHTML = (u ? "自由实验" : et[e] + "<small>第 " + (s + 1) + " 题</small>") + g("down", 16);
    k(
      "#dots",
      u
        ? ""
        : S(12)
            .map((n) => '<i class="' + (s === n ? "current" : l.best[12 * e + n] ? "filled" : "") + '"></i>')
            .join(""),
    );
    k("#points", it(23) + "<b>" + Wt() + "</b>");
    k("#robot", A(i.at ? (u ? 4 : 0) : 3));
    k("#question", Lt(b[0]));
    f("#readout").classList.toggle("long", b[0].length > 36);
    f("#speechBtn").hidden = u;
    ut();
    Qt();
    ft();
  }
  function Qt() {
    const t = b[2],
      e = t.length,
      s = f("#machine");
    s.style.setProperty("--tanks", e);
    s.dataset.count = e;
    let a = "";
    t.forEach((n, r) => {
      if (r) {
        const [d, y] = b[1][r - 1],
          M = d === "R" || d === "D" ? Q("□", d, y) : G[d] + y;
        a +=
          '<div class="bridge ' +
          (r === i.at ? "hot" : r > i.at ? "passed" : "") +
          '" aria-label="正向运算 ' +
          M +
          '"><b class="length' +
          M.length +
          '">' +
          M +
          '</b><span class="pipe"></span><div class="reverse">' +
          g("back", 20) +
          "</div></div>";
      }
      const h = r >= i.at,
        o = r === 0 ? "起始数" : r === e - 1 ? "结果" : e === 3 ? "中间数" : "第 " + r + " 步",
        c = r === i.at ? "live" : h ? "known" : r === i.at - 1 ? "target" : "";
      a +=
        '<div class="station ' +
        c +
        '"><div class="tank"><div class="water"><i></i><i></i><i></i></div><div class="shine"></div><span class="scale"></span><strong class="' +
        (h ? "len" + String(n).length : "unknown") +
        '">' +
        (h ? n : "?") +
        '</strong></div><div class="base"><i></i></div><div class="name">' +
        o +
        "</div></div>";
    });
    s.innerHTML = '<div class="apparatus">' + a + "</div>";
  }
  function _(t, e, s, a = false) {
    let n;
    switch (t) {
      case "+":
        n = "正向加了 " + e + "，倒推就要减去 " + e + "。";
        break;
      case "-":
        n = "正向减了 " + e + "，倒推就要加回 " + e + "。";
        break;
      case "*":
        n = "正向乘了 " + e + "，倒推就要除以 " + e + "。";
        break;
      case "/":
        n = "正向除以 " + e + "，倒推就要乘 " + e + "。";
        break;
      case "R":
        n = "减数未知，用被减数 " + e + " 减去差 " + s + "。";
        break;
      case "D":
        n = "除数未知，用被除数 " + e + " 除以商 " + s + "。";
        break;
    }
    a && (n += "想一想，" + Q("□", t, e) + "＝" + s + "，方框里应该填几？");
    return n;
  }
  function Rt() {
    const { x: t, y: e, c: s, n: a, expr: n, i: r } = x(),
      h = new Set();
    if (i.calc) {
      const o = [t, a, Math.floor(t / a), t + a, Math.abs(t - a), a * t, Math.floor(a / t)],
        c = X(o.filter((d) => d > 0 && d <= 999 && d !== e))
          .slice(0, 1)
          .concat(X([1, -1, 2, -2, 5, -5, 10, -10, 3, -3]).map((d) => e + d));
      for (const d of c) d > 0 && d <= 999 && d !== e && h.add(String(d));
    } else {
      const o = (c, d) => {
        let y = dt(t, c, d);
        y !== e && Number.isFinite(y) && h.add(Q(t, c, d));
      };
      if (s === "R" || s === "D")
        (o(s === "R" ? "-" : "/", a), o(s === "R" ? "D" : "R", a), o("+", a), o("*", a));
      else {
        o(s, a);
        const c = b[1][r - 1];
        c && (o(z[c[0]], c[1]), o(c[0], c[1]));
        for (const d of X(["+", "-", "*", "/"])) o(d, a);
      }
      for (const c of [a + 1, a - 1, 2, 5, 10]) c > 0 && c < 1e3 && (o("-", c), o("+", c));
    }
    return X([i.calc ? String(e) : n, ...[...h].slice(0, 3)]);
  }
  function ft() {
    if (((f("#control").className = ""), !i.at)) {
      f("#control").className = "finished";
      k("#prompt", g("check", 23) + b[3]);
      k(
        "#options",
        p("report", g("list", 21) + "实验报告", "soft") +
          p(u ? "create" : "next", u ? "再出一题" : mt(), "go"),
      );
      V("从起始数出发，可以正向验算一次。");
      return;
    }
    const { x: t, y: e, c: s, n: a, expr: n } = x(),
      r = b[1].length - i.at + 1;
    k(
      "#prompt",
      '<span class="phase">倒推 ' +
        r +
        " / " +
        b[1].length +
        "</span>" +
        (i.calc ? "<strong>" + n + " ＝ ?</strong>" : "从 " + t + " 倒推，应该怎么算？"),
    );
    k(
      "#options",
      Rt()
        .map((h, o) =>
          p(
            "pick",
            "<i>" + "ABCD"[o] + "</i><b>" + h + "</b>",
            "choice c" + o + (h.length >= 6 ? " small" : ""),
            o,
          ),
        )
        .join(""),
    );
    V(
      i.calc
        ? "选出算式的结果，给左边的瓶子填上数字。"
        : r === 1
          ? "先看最后一步，再从右往左倒推。"
          : "继续向左，撤销上一步运算。",
    );
  }
  function V(t, e = "") {
    const s = f("#feedback");
    s.className = e;
    s.textContent = t;
  }
  function bt(t) {
    if (t) {
      const e = i.at + "-" + Number(i.calc);
      i.helped.includes(e) || (i.helped.push(e), i.hints++);
    } else i.errors++;
    !u && !l.again.includes(l.id) && l.again.push(l.id);
    Y();
    ut();
  }
  function Ct(t) {
    if (j || !i.at || t.disabled) return;
    W();
    const { x: e, y: s, c: a, n, expr: r } = x();
    if (t.querySelector("b").textContent !== (i.calc ? String(s) : r)) {
      bt(false);
      L("again");
      t.disabled = true;
      t.classList.add("wrong");
      k("#robot", A(1));
      V(i.calc ? "再算一遍 " + r + "，也可以在草稿纸上验算。" : _(a, n, e), "warn");
      return;
    }
    j = true;
    t.classList.add("right");
    const o = i.calc;
    if (
      (L(o ? "star" : "right"),
      k("#robot", A(o ? 3 : 0)),
      V(o ? "还原成功！" + r + " ＝ " + s : _(a, n, e), "yes"),
      o && i.at--,
      (i.calc = !o),
      !i.at &&
        !u &&
        ((l.best[l.id] = Math.max(l.best[l.id] || 0, pt())),
        !i.hints && !i.errors && (l.again = l.again.filter((c) => c !== l.id))),
      Y(),
      o)
    ) {
      const c = q(".station")[i.at];
      c.classList.add("filling");
      c.querySelector("strong").textContent = s;
      c.querySelector("strong").className = "len" + String(s).length;
      q(".bridge")[i.at].classList.add("flow");
    }
    setTimeout(
      () => {
        i.at ? (o ? $() : ft()) : ($(), L("win"), kt());
        j = false;
      },
      o ? 850 : 610,
    );
  }
  function At() {
    if (!i.at) return;
    bt(true);
    L("hint");
    const { x: t, y: e, c: s, n: a, expr: n } = x(),
      r = z[s];
    let h = _(s, a, t, true);
    i.calc &&
      (h = {
        "+": "可以先凑成整十数，再加剩下的数。",
        "-": "把减数拆开减，再用加法检查。",
        "*": "可以用乘法口诀，也可以把数拆开乘。",
        "/": "想一想，除数乘几能得到被除数？",
        R: "减法可以用加法验算。",
        D: "除法可以用乘法验算。",
      }[r]);
    R(
      "实验提示",
      '<div class="coach">' +
        A(2) +
        "<b>" +
        (i.calc ? n + " ＝ ?" : Q("□", s, a) + " ＝ " + t) +
        '</b></div><p class="tip">' +
        h +
        '</p><p class="fine">' +
        (i.calc ? "回到题目后，试试用草稿纸。" : "倒着想，这一步可以列式 " + n + "。") +
        "</p>",
      p("close", "我来试试" + g("arrow", 19), "go"),
    );
  }
  function Tt() {
    if (!i.at || u || (!i.errors && !i.hints && !i.calc && i.at === b[1].length)) {
      w(u ? -1 : l.id, true);
      return;
    }
    R(
      "重新做这道题？",
      "<p>将从第一步开始。已获得的星星和错题记录都会保留。</p>",
      p("close", "接着做", "soft") + p("reset", "重新开始", "go"),
    );
  }
  function mt() {
    return l.id === 71
      ? Object.keys(l.best).length === 72
        ? "学习记录"
        : "继续练习"
      : l.id % 12 === 11
        ? "下个主题"
        : "下一题";
  }
  function jt() {
    var t;
    if (u) return gt();
    if (l.id === 71) {
      const e = H.findIndex((s, a) => !l.best[a]);
      if (e < 0) return vt();
      w(e);
    } else {
      const e = l.id + 1;
      w(e, ((t = l.recent[e]) == null ? undefined : t.at) === 0);
    }
  }
  function gt() {
    m = {
      mode: "end",
      number: b[2][b[2].length - 1],
      ops: b[1].map((t) => [...t]),
      display: false,
    };
    N();
  }
  const tt = {
    "+": "加上",
    "-": "减去",
    "*": "乘",
    "/": "除以",
    R: "用它去减",
    D: "用它去除",
  };
  function N() {
    const { mode: t, number: e, ops: s } = m,
      a = s
        .map(
          ([h, o], c) =>
            '<div class="editorRow"><label for="op' +
            c +
            '">第 ' +
            (c + 1) +
            ' 步</label><select id="op' +
            c +
            '" data-op="' +
            c +
            '">' +
            Object.keys(tt)
              .map(
                (d) =>
                  "<option " +
                  (h === d ? "selected" : "") +
                  ' value="' +
                  d +
                  '">' +
                  ({
                    R: "固定数 − □",
                    D: "固定数 ÷ □",
                  }[d] || G[d] + " " + tt[d]) +
                  "</option>",
              )
              .join("") +
            '</select><input type="text" inputmode="numeric" maxlength="3" aria-label="第 ' +
            (c + 1) +
            ' 步的数" data-num="' +
            c +
            '" value="' +
            o +
            '"></div>',
        )
        .join(""),
      n =
        '<div class="toggle">' +
        p("mode", "已知结果", t === "end" ? "sel" : "", 0) +
        p("mode", "已知起始数", t === "start" ? "sel" : "", 1) +
        '</div><div class="origin"><label for="seed">' +
        (t === "end" ? "结果" : "起始数") +
        '</label><div class="bump">' +
        p("nudge", "−", "mini", -1, 'aria-label="减一"') +
        '<input id="seed" data-num="-1" inputmode="numeric" maxlength="3" type="text" value="' +
        e +
        '">' +
        p("nudge", "+", "mini", 1, 'aria-label="加一"') +
        '</div></div><div class="editorTitle">按正向顺序设置运算' +
        p("random", g("dice", 16) + "换一组", "mini") +
        "</div>" +
        a +
        '<div class="stepEdit">' +
        p("remove", "− 减一步", "mini", "", s.length === 1 ? "disabled" : "") +
        p("add", "＋ 加一步", "mini", "", s.length === 3 ? "disabled" : "") +
        '</div><div class="preview" aria-live="polite"></div><p class="fine">□ 代表上一步的数。所有数限 1～999 的整数，除法要能整除。出题后会隐藏起始数，交给伙伴挑战吧。</p>';
    R("自己出题", n, p("peek", "查看推演", "soft") + p("play", "生成挑战" + g("play", 16), "go"), "creator");
    const r = q(".editorRow select");
    T.querySelectorAll("input").forEach(
      (h) =>
        (h.oninput = () => {
          const o = Number(h.dataset.num);
          h.value = h.value.replace(/[^0-9]/g, "").slice(0, 3);
          o < 0 ? (m.number = h.value) : (m.ops[o][1] = h.value);
          B();
        }),
    );
    r.forEach(
      (h) =>
        (h.onchange = () => {
          m.ops[+h.dataset.op][0] = h.value;
          B();
        }),
    );
    B();
  }
  function B() {
    const t = nt();
    if (
      ((f("[data-act=play]").disabled = !!t.err),
      (f("[data-act=peek]").disabled = !!t.err),
      (f("[data-act=peek]").textContent = m.display ? "隐藏推演" : "查看推演"),
      t.err)
    ) {
      k(".preview", '<p class="warn">' + t.err + "</p>");
      return;
    }
    const [e, s, a] = t,
      n = m.mode === "end",
      r = S(s.length);
    n && r.reverse();
    const h = m.display
      ? '<div class="mathLine">' +
        r.map((o) => "<span>" + Z(t, o, n) + "</span>").join("") +
        "</div><b>" +
        (n ? "起始数是 " + a[0] : "结果是 " + a[a.length - 1]) +
        "</b>"
      : n
        ? "可以倒推！点“查看推演”检查每一步。"
        : "运算结果是 <b>" + a[a.length - 1] + "</b>";
    k(".preview", h);
  }
  function nt() {
    const { mode: t, number: e } = m,
      s = m.ops.map(([o, c]) => [o, +c]),
      a = (o) => Number.isInteger(o) && o > 0 && o <= 999;
    if (!a(+e) || s.some((o) => !a(o[1])))
      return {
        err: "请在每个框里填入 1～999 的整数。",
      };
    const n = t === "end",
      r = [+e];
    for (let o = 0; o < s.length; o++) {
      const c = n ? s.length - o - 1 : o,
        [d, y] = s[c],
        M = dt(r[r.length - 1], n ? z[d] : d, y);
      if (!a(M))
        return {
          err:
            "第 " +
            (c + 1) +
            " 步" +
            (n ? "倒推" : "计算") +
            (M > 999 ? "超过 999" : M <= 0 ? "得不到正数" : "不能整除") +
            "，请调整数字。",
        };
      r.push(M);
    }
    n && r.reverse();
    return [
      s
        .map(([o, c], d) => {
          const y = d === 0 ? "" : d === 2 ? "，最后" : "，再";
          return o === "R" || o === "D"
            ? d === 0
              ? c + (o === "R" ? " 减去" : " 除以") + "一个数"
              : y + "用 " + c + (o === "R" ? " 减去" : " 除以") + "上一步的结果"
            : (d === 0 ? "一个数" + (s.length === 1 ? "" : "先") : y) + tt[o] + " " + c;
        })
        .join("") +
        "，结果是 " +
        r[r.length - 1] +
        "。原来的数是多少？",
      s,
      r,
      "原来的数是 " + r[0] + "。",
    ];
  }
  function qt() {
    const t = H[Math.floor(Math.random() * H.length)];
    m.ops = t[1].map((e) => [...e]);
    m.number = m.mode === "end" ? t[2][t[2].length - 1] : t[2][0];
    N();
  }
  function Ht(t) {
    const e = t ? "start" : "end";
    if (e === m.mode) return;
    const s = nt();
    s.err || (m.number = s[2][t ? 0 : s[1].length]);
    m.mode = e;
    N();
  }
  function St() {
    const t = nt();
    if (t.err) {
      E(t.err);
      return;
    }
    l.mine = t;
    L("tap");
    w(-1);
  }
  function It(t) {
    m.number = Math.max(1, Math.min(999, Number(m.number) + t));
    f("#seed").value = m.number;
    B();
  }
  function Bt() {
    const t = i.at ? (i.calc ? x().expr + "＝?" : Q("□", x().c, x().n) + "＝" + x().x) : b[3];
    R(
      "草稿纸",
      '<div class="paperTitle">' +
        t +
        '</div><svg id="paper" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 270" preserveAspectRatio="none" aria-label="可书写的草稿纸"></svg>',
      p("undo", "撤销", "soft") + p("erase", "清空", "soft") + p("close", "写好了", "go"),
      "scratch",
    );
    v ||
      (v = {
        paths: [],
        active: null,
      });
    v.active = null;
    O();
    const e = f("#paper"),
      s = (a) => {
        const n = e.getBoundingClientRect();
        return (
          Math.round((320 * (a.clientX - n.left)) / n.width) +
          "," +
          Math.round((270 * (a.clientY - n.top)) / n.height)
        );
      };
    e.onpointerdown = (a) => {
      if (v.active !== null) return;
      a.preventDefault();
      e.setPointerCapture(a.pointerId);
      const n = s(a);
      v.active = a.pointerId;
      v.paths.push([n, n]);
      O();
    };
    e.onpointermove = (a) => {
      if (a.pointerId !== v.active) return;
      const n = v.paths[v.paths.length - 1],
        r = s(a);
      n[n.length - 1] !== r && (n.push(r), e.lastElementChild.setAttribute("points", n.join(" ")));
    };
    e.onlostpointercapture =
      e.onpointercancel =
      e.onpointerup =
        (a) => {
          a.pointerId === v.active && (v.active = null);
        };
  }
  function O() {
    !v ||
      !f("#paper") ||
      (k(
        "#paper",
        v.paths
          .map(
            (t) =>
              '<polyline points="' +
              t.join(" ") +
              '" fill="none" stroke="#1c4d7a" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4"/>',
          )
          .join(""),
      ),
      (f("[data-act=undo]").disabled = f("[data-act=erase]").disabled = v.paths.length === 0));
  }
  function vt() {
    let t = Math.floor(l.id / 12),
      e = Object.keys(l.best).length;
    const s = et
      .map((a, n) => {
        let r = 0;
        const h = S(12)
          .map((o) => {
            let c = n * 12 + o,
              d = l.best[c] || 0,
              y = l.recent[c];
            d && r++;
            return p(
              "select",
              "<b>" +
                (o + 1) +
                "</b>" +
                ((y == null ? undefined : y.at) > 0 ? "<small>继续</small>" : rt(d, 13)),
              "lvl" + (c === l.id && !u ? " now" : "") + (d ? " done" : ""),
              c,
              'aria-label="' + a + " 第 " + (o + 1) + " 题，" + d + ' 星"',
            );
          })
          .join("");
        return (
          '<article class="group ' +
          (n === t ? "here" : "") +
          '"><h3><i>' +
          (n + 1) +
          "</i>" +
          a +
          "<small>完成 " +
          r +
          ' / 12</small></h3><div class="grid">' +
          h +
          "</div></article>"
        );
      })
      .join("");
    R(
      "实验目录 <small>" + e + " / 72 题</small>",
      '<p class="fine">点数字开始练习，已完成的题可以重做。</p>' + s,
      p("book", g("book", 20) + "错题本", "soft") + p("close", "继续实验", "go"),
      "catalog",
    );
    f("#dialog .body").scrollTop = t ? f(".group.here").offsetTop - 5 : 0;
  }
  function Ft(t) {
    var e;
    if (t === l.id && !u && i.at) {
      K();
      return;
    }
    w(t, ((e = l.recent[t]) == null ? undefined : e.at) === 0);
  }
  function Nt() {
    const t = l.again,
      e = t.length
        ? '<p class="fine">点题目从头订正，不看提示且全答对后，题目就会移出。</p>' +
          t
            .map((s) =>
              p(
                "review",
                "<small>" + et[Math.floor(s / 12)] + " · 第 " + ((s % 12) + 1) + " 题</small>" + H[s][0],
                "row",
                s,
              ),
            )
            .join("")
        : '<div class="empty">' +
          A(5) +
          '<h3>还没有要订正的题</h3><p class="fine">固定练习中做错或用过提示的题会自动收在这里。</p></div>';
    R(
      "错题本 <small>" + t.length + " 题</small>",
      e,
      t.length ? p("review", "开始订正" + g("arrow", 17), "go", t[0]) : p("close", "继续实验", "go"),
    );
  }
  function kt() {
    if (i.at) return;
    const t = b[1].length,
      e = !i.errors && !i.hints,
      s = S(t)
        .reverse()
        .map((o) => "<span>" + Z(b, o, true) + "</span>")
        .join(""),
      a = S(t)
        .map((o) => "<span>" + Z(b, o, false) + "</span>")
        .join(""),
      n =
        '<div class="award">' +
        A(3) +
        "<div><h3>" +
        b[3] +
        "</h3>" +
        rt(pt(), 29) +
        '<p class="fine">' +
        (e ? "全程独立完成！" : "答错 " + i.errors + " 次，使用提示 " + i.hints + " 步") +
        '</p></div></div><p class="task">' +
        b[0] +
        '</p><div class="proof"><h3>' +
        g("back", 18) +
        '倒推过程</h3><div class="mathLine">' +
        s +
        '</div></div><div class="proof"><h3>' +
        g("arrow", 18) +
        "正向验算" +
        p("demo", g("play", 15) + "演示", "mini") +
        '</h3><div class="mathLine forward">' +
        a +
        '</div><p id="demoMsg" role="status">最后得到 ' +
        b[2][t] +
        "，和题目一致。</p></div>",
      r = Object.keys(l.best).length === 72 && !u;
    let h =
      p("reset", "重做", "soft") +
      (u ? p("home", "回练习", "soft") : p("list", "选题", "soft")) +
      p(u ? "create" : "next", u ? "自己出题" : mt(), "go");
    R(r ? "全部 72 题完成！" : "实验成功！", n, h, "report");
  }
  function Kt() {
    const t = q(".forward span"),
      e = f("[data-act=demo]");
    e.disabled = true;
    let s = 0;
    const a = () => {
      if (
        (t.forEach((n, r) => {
          n.className = r === s ? "working" : r < s ? "past" : "";
        }),
        s === t.length)
      ) {
        e.disabled = false;
        L("star");
        k("#demoMsg", "得到 " + b[2][s] + "，验算成功！");
        return;
      }
      L("right");
      k("#demoMsg", "第 " + (s + 1) + " 步　" + Z(b, s, false));
      s++;
      at = setTimeout(a, 1300);
    };
    a();
  }
  function zt() {
    R(
      "逆向思考怎么做？",
      '<div class="coach">' +
        A(4) +
        '<b>最后做的，最先还原。</b></div><div class="instructions"><p><b>① 从结果往左看</b>瓶子之间标着正向运算。倒推时从最右边的结果开始，先选算式，再选它的值。液面表示这一步已经还原。</p><p><b>② 做相反的运算</b>加和减互相还原，乘和除互相还原。例如先乘 3 再加 6，结果是 30。先算 30−6＝24，再算 24÷3＝8。</p><p><b>③ 看清未知数的位置</b>□ 表示左边瓶子里的数。40−□＝24 时，要算 40−24。72÷□＝8 时，要算 72÷8。</p><p><b>④ 用正向验算检查</b>还原起始数后，点实验报告的“演示”就能顺着算回去。点题干旁的喇叭听原题。右上角开关只控制音效。</p><p><b>⑤ 收集实验星</b>无错且未用提示得三星。答错次数和提示步数合计 1～2 得两星，再多得一星。每题保留最高星数。自编题可单独体验，不计入记录。</p></div><p class="fine">进度保存在本机浏览器。电脑也可按 A～D 或 1～4 作答。</p>',
      p("close", "我知道了", "go"),
    );
  }
  const J = {
    home: () => w(),
    list: vt,
    select: Ft,
    book: Nt,
    review: (t) => w(t, true),
    report: kt,
    create: gt,
    play: St,
    mode: Ht,
    random: qt,
    nudge: It,
    peek() {
      m.display = !m.display;
      B();
    },
    add() {
      m.ops.length < 3 && (m.ops.push(["+", 1]), N());
    },
    remove() {
      m.ops.length > 1 && (m.ops.pop(), N());
    },
    demo: Kt,
    next: jt,
    help: zt,
    pick: (t, e) => Ct(e),
    speak: xt,
    hint: At,
    draw: Bt,
    retry: Tt,
    reset: () => w(u ? -1 : l.id, true),
    close: K,
    sound() {
      l.sound = !l.sound;
      Y();
      ht();
      l.sound ? L("tap") : D.pause();
      E(l.sound ? "已开启游戏音效" : "已关闭游戏音效");
    },
    undo() {
      v.active = null;
      v.paths.pop();
      O();
    },
    erase() {
      v.active = null;
      v.paths = [];
      O();
    },
  };
  document.addEventListener("click", (t) => {
    var s;
    if (j) return;
    if (t.target === C) {
      K();
      return;
    }
    const e = t.target.closest("[data-act]");
    !e ||
      e.disabled ||
      (!C.hidden && !T.contains(e)) ||
      (s = J[e.dataset.act]) == null ||
      s.call(J, Number(e.dataset.v), e);
  });
  document.addEventListener("keydown", (t) => {
    var e, s;
    if (!t.repeat) {
      if (!C.hidden) {
        if ((t.key === "Escape" && K(), t.key === "Tab")) {
          const a = q("#dialog button:enabled,#dialog input,#dialog select"),
            n = a[0],
            r = a[a.length - 1];
          document.activeElement === (t.shiftKey ? n : r) &&
            (t.preventDefault(), (e = t.shiftKey ? r : n) == null || e.focus());
        }
        return;
      }
      j ||
        !i.at ||
        t.ctrlKey ||
        t.metaKey ||
        t.altKey ||
        (/^[a-d1-4]$/i.test(t.key) &&
          (t.preventDefault(),
          (s = q(".choice")["abcd1234".indexOf(t.key.toLowerCase()) % 4]) == null || s.click()));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (W(), D.pause());
  });
  window.addEventListener("pagehide", () => {
    W();
    D.pause();
  });
  w();
})();
