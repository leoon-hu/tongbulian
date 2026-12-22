"use strict";

(() => {
  const [at, Oe, me, ge, ae] = [
      {
        look: "488948d0f6a7",
        same: "6637b7d9994a",
        convert: "184ed595fea3",
        plus: "513b8c7be317",
        minus: "d2ae9b5ec720",
        reduce: "4a7acc37f065",
        one: "f1b748dc35ed",
        zero: "54930f281c57",
        mixed: "8d171fbf809e",
        done: "4e019c10c9da",
        ask: "6a31c8389e9a",
        add: "8b8c499dc95c",
        sub: "46ba1eb6340a",
        "1/1": "8beef160f5f7",
        "1/2": "13992a5973de",
        "2/2": "f6415cb53ee1",
        "1/3": "bfe530e51588",
        "2/3": "178f1546027e",
        "3/3": "0959474e7b35",
        "1/4": "7b8b74b2e9f4",
        "2/4": "9d616fe0465c",
        "3/4": "8b5991298478",
        "4/4": "12ebf216c210",
        "1/5": "8a213a4483d2",
        "2/5": "7e3b684fc881",
        "3/5": "05eee6c487b0",
        "4/5": "c5a8ba983da3",
        "5/5": "01f50c11b501",
        "1/6": "8c9df743f087",
        "2/6": "055876c59cc8",
        "3/6": "afc39e5cc209",
        "4/6": "98a87477d8d5",
        "5/6": "cd6dc6a6fdd0",
        "6/6": "1172a710bc9e",
        "1/7": "f3c1072a9c04",
        "2/7": "ea8eb91ff1fc",
        "3/7": "a31540edfc96",
        "4/7": "effc9bda686c",
        "5/7": "886cfa55bfaa",
        "6/7": "819339c56428",
        "7/7": "17091cdf959a",
        "1/8": "7328d8933bb5",
        "2/8": "f834eaa9f94d",
        "3/8": "4916ed609be7",
        "4/8": "b47fd2ceee2d",
        "5/8": "f88dc65a5c25",
        "6/8": "ebd674dec26c",
        "7/8": "2179fe47cd26",
        "8/8": "800c66e518a2",
        "1/9": "39e7a0f33547",
        "2/9": "48c0cd3faac9",
        "3/9": "96218fac313d",
        "4/9": "27e96501b332",
        "5/9": "0a7f5e00e7f0",
        "6/9": "6b745b5b1405",
        "7/9": "08484501f681",
        "8/9": "30da20265029",
        "9/9": "fff6d13d90e1",
        "1/10": "47ab292df0c0",
        "2/10": "ae621de27779",
        "3/10": "09e0c9d6ef0d",
        "4/10": "9ef01792af46",
        "5/10": "a4979272f9a3",
        "6/10": "13736afcaca7",
        "7/10": "d8ed8a1742c2",
        "8/10": "dc39d6a104ab",
        "9/10": "29d39e59af1e",
        "10/10": "e1c5ad3be5a1",
        "1/11": "f2cc31ceb1b2",
        "2/11": "b16a52830e17",
        "3/11": "ecf9254d7aab",
        "4/11": "3ce7b2b59b1d",
        "5/11": "8585861c8944",
        "6/11": "6a474669d094",
        "7/11": "0b20eafaf77b",
        "8/11": "87c5191b20f7",
        "9/11": "f90b4084b936",
        "10/11": "08234a49f3f3",
        "11/11": "955ec93fc76f",
        "1/12": "46ce91f4425a",
        "2/12": "d4bd38948f14",
        "3/12": "478fc19fe152",
        "4/12": "ca810a50a991",
        "5/12": "52726dbbe250",
        "6/12": "c2fec63ac480",
        "7/12": "a41a8b7583b6",
        "8/12": "cd055d9a16f7",
        "9/12": "e2ae58f7132e",
        "10/12": "79d7d051b7f4",
        "11/12": "b0bd07bf495e",
        "12/12": "c8f20ec6398e",
        zeroNum: "21fc924bede5",
        q0: "45c61917354f",
        q1: "e3bef5b88d89",
        q2: "0495616e129b",
        q3: "86b8f53d29d4",
        q4: "ca79149a323a",
        q5: "43f42b2a3042",
        q6: "d41796a764d6",
        q7: "d970893d0b69",
        q8: "6bf643461a10",
        q9: "dac0b5add982",
        q10: "4f05b29086ae",
        q11: "7a007623716c",
        q12: "8b615b8e3946",
        q13: "f120153d9c40",
        q14: "53ee62716ea1",
        q15: "b2d9db678002",
        q16: "195a48ca890d",
        q17: "0afc34905daf",
        q18: "a54f5e5c126d",
        q19: "4f68ca39be1b",
        q20: "9918427aa29f",
        q21: "feffae467ccf",
        q22: "132841830fa1",
        q23: "b84e12bba3a1",
        q24: "d7ee326e88fd",
        q25: "8f91fdcb77eb",
        q26: "be332bf38391",
        q27: "7650e873626c",
        q28: "e43b663de67e",
        q29: "19e1059cc2cc",
        q30: "87fe5d6502d8",
        q31: "03c4505249c9",
        q32: "246673b47790",
        q33: "a9eef931a1b6",
        q34: "a69a2ee7de81",
        q35: "2a8c2def90b8",
        q36: "327150a15658",
        q37: "6715b22b9793",
        q38: "ddc6aaccf695",
        q39: "ff869bb29f47",
        q40: "bf0776453662",
        q41: "8f680b1d74bd",
        q42: "2488a12191ad",
        q43: "5f2a74f9bb27",
        q44: "3dbd88c3c118",
        q45: "97162692d168",
        q46: "f1a63de1e2d8",
        q47: "b8c600f0f8fa",
        q48: "9eff6fff99e5",
        q49: "3b33b1d9a3d0",
        q50: "e3c5e0f0e09c",
        q51: "4d3660caff41",
        q52: "09dd3d9933a2",
        q53: "abba1732fcfa",
        q54: "e040d398d4c2",
        q55: "7affcdcc9e04",
        q56: "339c70af9520",
        q57: "51b954d46258",
        q58: "84724cc4d3f9",
        q59: "4f312c1e32ba",
        q60: "72566ff60a60",
        q61: "ed8c90f82990",
        q62: "0eba7dfb3f09",
        q63: "08b32f66d9c8",
        q64: "a8ee0fedf472",
        q65: "c5b9c9a64923",
        q66: "40ca2e20cab4",
        q67: "6a89df152cfa",
        q68: "bdfa6f626f0c",
        q69: "5f508035ce44",
        q70: "1e538a3895d4",
        q71: "8d4df8eb4625",
        ex0: "8b615b8e3946",
        ex1: "5d4ccabf4424",
        ex2: "a420160d86dc",
        ex3: "5f2a74f9bb27",
        ex4: "17d0955835eb",
        ex5: "bf100fb7bd2f",
        ex6: "0115e92b7b9c",
        ex7: "bb9ecc79b4dc",
      },
      {
        pink: "82d2dc9b5721",
        blue: "03be140992e0",
        bunny: "d98fe061ee4c",
        book: "0bee5cf62883",
        win: "94ccff58e96a",
        logo: "be631ea7df4f",
      },
      [
        [
          [1, 5, 2, 5, 1],
          "",
          [
            [2, 5],
            [4, 5],
            [3, 5],
            [3, 10],
          ],
        ],
        [
          [3, 7, 2, 7, -1],
          "",
          [
            [1, 7],
            [2, 7],
            [0, 1],
            [1, 14],
          ],
        ],
        [
          [2, 9, 5, 9, 1],
          "",
          [
            [2, 3],
            [7, 9],
            [7, 18],
            [8, 9],
          ],
        ],
        [
          [5, 8, 2, 8, -1],
          "",
          [
            [1, 2],
            [3, 8],
            [1, 4],
            [3, 16],
          ],
        ],
        [
          [3, 10, 4, 10, 1],
          "",
          [
            [4, 5],
            [7, 10],
            [3, 5],
            [7, 20],
          ],
        ],
        [
          [6, 7, 3, 7, -1],
          "",
          [
            [2, 7],
            [3, 7],
            [4, 7],
            [3, 14],
          ],
        ],
        [
          [5, 11, 4, 11, 1],
          "",
          [
            [8, 11],
            [10, 11],
            [9, 22],
            [9, 11],
          ],
        ],
        [
          [7, 9, 5, 9, -1],
          "",
          [
            [2, 9],
            [1, 9],
            [1, 3],
            [7, 9],
          ],
        ],
        [
          [1, 6, 5, 6, 1],
          "",
          [
            [0, 1],
            [1, 1],
            [2, 1],
            [1, 2],
          ],
        ],
        [
          [11, 12, 4, 12, -1],
          "",
          [
            [2, 3],
            [7, 12],
            [1, 2],
            [7, 24],
          ],
        ],
        [
          [3, 8, 3, 8, 1],
          "",
          [
            [1, 2],
            [3, 4],
            [1, 1],
            [3, 8],
          ],
        ],
        [
          [4, 5, 4, 5, -1],
          "",
          [
            [1, 2],
            [0, 1],
            [1, 1],
            [1, 5],
          ],
        ],
        [
          [1, 2, 1, 3, 1],
          "",
          [
            [5, 6],
            [2, 5],
            [1, 1],
            [1, 3],
          ],
        ],
        [
          [1, 4, 1, 2, 1],
          "",
          [
            [1, 2],
            [1, 1],
            [3, 4],
            [1, 3],
          ],
        ],
        [
          [1, 3, 1, 4, 1],
          "",
          [
            [7, 12],
            [2, 7],
            [1, 6],
            [2, 3],
          ],
        ],
        [
          [1, 2, 2, 5, 1],
          "",
          [
            [3, 7],
            [3, 10],
            [9, 10],
            [3, 2],
          ],
        ],
        [
          [1, 3, 1, 6, 1],
          "",
          [
            [2, 9],
            [1, 2],
            [1, 3],
            [2, 3],
          ],
        ],
        [
          [2, 3, 1, 5, 1],
          "",
          [
            [3, 8],
            [1, 1],
            [13, 15],
            [1, 5],
          ],
        ],
        [
          [1, 6, 1, 4, 1],
          "",
          [
            [5, 12],
            [1, 3],
            [1, 6],
            [1, 5],
          ],
        ],
        [
          [3, 8, 1, 4, 1],
          "",
          [
            [1, 1],
            [5, 8],
            [1, 2],
            [1, 3],
          ],
        ],
        [
          [1, 3, 2, 9, 1],
          "",
          [
            [1, 4],
            [5, 9],
            [1, 3],
            [1, 1],
          ],
        ],
        [
          [2, 5, 3, 10, 1],
          "",
          [
            [7, 10],
            [1, 2],
            [1, 3],
            [1, 1],
          ],
        ],
        [
          [5, 12, 1, 3, 1],
          "",
          [
            [1, 2],
            [3, 4],
            [2, 5],
            [2, 1],
          ],
        ],
        [
          [3, 5, 1, 6, 1],
          "",
          [
            [4, 5],
            [2, 15],
            [23, 30],
            [4, 11],
          ],
        ],
        [
          [1, 2, 1, 4, -1],
          "",
          [
            [1, 4],
            [0, 1],
            [3, 4],
            [1, 2],
          ],
        ],
        [
          [2, 3, 1, 6, -1],
          "",
          [
            [1, 1],
            [1, 3],
            [1, 2],
            [1, 6],
          ],
        ],
        [
          [3, 4, 1, 3, -1],
          "",
          [
            [5, 12],
            [1, 2],
            [1, 6],
            [2, 3],
          ],
        ],
        [
          [5, 6, 1, 2, -1],
          "",
          [
            [2, 3],
            [0, 1],
            [1, 3],
            [1, 1],
          ],
        ],
        [
          [7, 8, 1, 4, -1],
          "",
          [
            [5, 8],
            [1, 2],
            [3, 4],
            [3, 8],
          ],
        ],
        [
          [4, 5, 3, 10, -1],
          "",
          [
            [1, 5],
            [1, 10],
            [1, 1],
            [1, 2],
          ],
        ],
        [
          [3, 4, 2, 5, -1],
          "",
          [
            [7, 20],
            [1, 20],
            [1, 4],
            [1, 1],
          ],
        ],
        [
          [7, 9, 1, 3, -1],
          "",
          [
            [2, 3],
            [4, 9],
            [5, 9],
            [1, 1],
          ],
        ],
        [
          [11, 12, 1, 4, -1],
          "",
          [
            [1, 1],
            [2, 3],
            [5, 6],
            [1, 3],
          ],
        ],
        [
          [5, 6, 3, 8, -1],
          "",
          [
            [1, 3],
            [1, 1],
            [11, 24],
            [1, 12],
          ],
        ],
        [
          [1, 2, 2, 4, -1],
          "",
          [
            [1, 2],
            [1, 1],
            [1, 4],
            [0, 1],
          ],
        ],
        [
          [1, 1, 5, 9, -1],
          "",
          [
            [1, 3],
            [0, 1],
            [5, 9],
            [4, 9],
          ],
        ],
        [
          [1, 8, 3, 8, 1],
          "",
          [
            [1, 1],
            [0, 1],
            [1, 2],
            [1, 4],
          ],
        ],
        [
          [5, 6, 1, 6, -1],
          "",
          [
            [1, 1],
            [1, 2],
            [2, 3],
            [1, 3],
          ],
        ],
        [
          [1, 3, 2, 12, 1],
          "",
          [
            [1, 4],
            [1, 5],
            [1, 1],
            [1, 2],
          ],
        ],
        [
          [9, 10, 3, 10, -1],
          "",
          [
            [3, 5],
            [4, 5],
            [3, 10],
            [2, 5],
          ],
        ],
        [
          [1, 12, 3, 12, 1],
          "",
          [
            [2, 3],
            [1, 3],
            [0, 1],
            [1, 6],
          ],
        ],
        [
          [11, 12, 5, 12, -1],
          "",
          [
            [1, 1],
            [1, 2],
            [0, 1],
            [1, 4],
          ],
        ],
        [
          [2, 9, 4, 9, 1],
          "",
          [
            [2, 3],
            [2, 9],
            [1, 1],
            [1, 3],
          ],
        ],
        [
          [7, 8, 3, 8, -1],
          "",
          [
            [1, 1],
            [0, 1],
            [1, 4],
            [1, 2],
          ],
        ],
        [
          [1, 6, 7, 12, 1],
          "",
          [
            [4, 9],
            [3, 4],
            [4, 3],
            [2, 3],
          ],
        ],
        [
          [3, 4, 1, 12, -1],
          "",
          [
            [2, 3],
            [1, 4],
            [1, 6],
            [1, 2],
          ],
        ],
        [
          [1, 10, 3, 10, 1],
          "",
          [
            [2, 5],
            [3, 5],
            [3, 10],
            [1, 5],
          ],
        ],
        [
          [7, 12, 1, 3, -1],
          "",
          [
            [2, 3],
            [0, 1],
            [1, 2],
            [1, 4],
          ],
        ],
        [
          [2, 3, 2, 3, 1],
          "",
          [
            [5, 3],
            [2, 3],
            [1, 1],
            [4, 3],
          ],
        ],
        [
          [3, 4, 1, 2, 1],
          "",
          [
            [1, 1],
            [2, 1],
            [5, 4],
            [2, 3],
          ],
        ],
        [
          [4, 5, 3, 5, 1],
          "",
          [
            [6, 5],
            [8, 5],
            [7, 5],
            [7, 10],
          ],
        ],
        [
          [5, 6, 2, 3, 1],
          "",
          [
            [7, 6],
            [2, 1],
            [3, 2],
            [7, 9],
          ],
        ],
        [
          [3, 8, 7, 8, 1],
          "",
          [
            [1, 1],
            [5, 4],
            [5, 8],
            [3, 2],
          ],
        ],
        [
          [3, 5, 3, 4, 1],
          "",
          [
            [2, 3],
            [6, 5],
            [27, 20],
            [3, 10],
          ],
        ],
        [
          [7, 8, 1, 3, 1],
          "",
          [
            [1, 1],
            [1, 3],
            [8, 11],
            [29, 24],
          ],
        ],
        [
          [7, 9, 2, 3, 1],
          "",
          [
            [1, 1],
            [13, 9],
            [14, 9],
            [3, 4],
          ],
        ],
        [
          [5, 6, 2, 5, 1],
          "",
          [
            [7, 11],
            [37, 30],
            [7, 6],
            [7, 30],
          ],
        ],
        [
          [1, 1, 1, 2, 1],
          "",
          [
            [2, 1],
            [1, 1],
            [2, 3],
            [3, 2],
          ],
        ],
        [
          [11, 12, 3, 4, 1],
          "",
          [
            [2, 1],
            [7, 6],
            [7, 8],
            [5, 3],
          ],
        ],
        [
          [7, 10, 4, 5, 1],
          "",
          [
            [3, 2],
            [11, 15],
            [2, 1],
            [11, 10],
          ],
        ],
        [
          [1, 4, 3, 8, 1],
          "一盘饼干，小兔吃了整盘的1/4，小熊吃了整盘的3/8。它们一共吃了整盘的几分之几？",
          [
            [5, 8],
            [1, 1],
            [1, 3],
            [1, 2],
          ],
        ],
        [
          [5, 6, 1, 4, -1],
          "杯子里有5/6升牛奶，倒出1/4升做蛋糕。还剩多少升牛奶？",
          [
            [1, 1],
            [2, 3],
            [7, 12],
            [1, 3],
          ],
        ],
        [
          [2, 5, 1, 3, 1],
          "花园里，玫瑰占总面积的2/5，向日葵占总面积的1/3。两种花合起来占总面积的几分之几？",
          [
            [1, 5],
            [3, 8],
            [11, 15],
            [3, 5],
          ],
        ],
        [
          [1, 1, 3, 8, -1],
          "一本故事书，小鹿已经读了全书的3/8。还剩全书的几分之几没读？",
          [
            [3, 4],
            [1, 2],
            [3, 8],
            [5, 8],
          ],
        ],
        [
          [1, 6, 1, 3, 1],
          "小猫上午跑了1/6千米，下午跑了1/3千米。它一天一共跑了多少千米？",
          [
            [1, 3],
            [2, 9],
            [2, 3],
            [1, 2],
          ],
        ],
        [
          [7, 10, 1, 5, -1],
          "一条长7/10米的丝带，做蝴蝶结用去1/5米。还剩多少米？",
          [
            [1, 1],
            [0, 1],
            [3, 5],
            [1, 2],
          ],
        ],
        [
          [3, 4, 2, 3, 1],
          "做面包用去3/4千克面粉，做饼干又用去2/3千克。一共用去多少千克面粉？",
          [
            [17, 12],
            [5, 4],
            [5, 12],
            [5, 7],
          ],
        ],
        [
          [2, 3, 1, 4, -1],
          "两个同样大的披萨，第一盘剩下2/3个，第二盘剩下1/4个。第一盘比第二盘多多少个披萨？",
          [
            [5, 12],
            [1, 3],
            [1, 1],
            [1, 12],
          ],
        ],
        [
          [3, 10, 2, 5, 1],
          "一节课中，讲解占整节课的3/10，练习占整节课的2/5。这两部分共占整节课的几分之几？",
          [
            [7, 10],
            [1, 1],
            [1, 3],
            [1, 2],
          ],
        ],
        [
          [5, 8, 1, 6, -1],
          "小兔有5/8千克草莓，做果酱用去1/6千克，还剩多少千克？",
          [
            [1, 2],
            [1, 6],
            [2, 3],
            [11, 24],
          ],
        ],
        [
          [1, 2, 3, 10, 1],
          "水箱原来装了全箱容量的1/2，又加了全箱容量的3/10。现在水占全箱容量的几分之几？",
          [
            [2, 5],
            [1, 3],
            [4, 5],
            [2, 1],
          ],
        ],
        [
          [11, 12, 2, 3, -1],
          "小熊用11/12小时走完一条小路，小兔用2/3小时走完同一条路。小兔少用多少小时？",
          [
            [1, 1],
            [1, 4],
            [3, 4],
            [1, 2],
          ],
        ],
      ],
      [
        [1, 2, 1, 3, 1],
        [3, 4, 1, 2, -1],
        [2, 7, 3, 7, 1],
        [7, 8, 3, 8, -1],
        [3, 4, 2, 3, 1],
        [3, 6, 1, 2, -1],
        [1, 4, 1, 4, 1],
        [5, 6, 1, 3, -1],
      ],
      ["同分母加减法", "异分母加法", "异分母减法", "约分小能手", "和大于 1", "生活应用题"],
    ],
    M = (e) => document.querySelector(e),
    le = (e) => Array.from(document.querySelectorAll(e)),
    I = (e, t) => {
      M(e).innerHTML = t;
    },
    lt = {
      lab: '<path d="M3 4h18v13H3zM8 21h8m-4-4v4"/><path d="m10 8 4 2.5-4 2.5z" fill="currentColor"/>',
      flag: '<path d="M5 22V3m0 1q4-3 8-1t8 0v11q-5 2-8 0t-8 1"/>',
      book: '<path d="M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM4 19q0-2 2-2h14M8 3v14m4-9h4m-4 4h3"/>',
      sound: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 5q7 7 0 14"/>',
      mute: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
      help: '<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3 3 0 1 1 4.3 2.8q-1.3.7-1.3 2M12 17h.01"/>',
      star: '<path d="M11 2q1-1.7 2 0l2.6 5.4 6 1q1.6.4.4 1.8l-4.4 4.3 1.1 6q.2 1.7-1.5.8L12 18.5l-5.2 2.8q-1.7.9-1.5-.8l1.1-6L2 10.2q-1.2-1.4.4-1.8l6-1z" fill="#ffc92e" stroke="#f39b11" stroke-width="1.5"/><path d="m8 10 2.5-.4 1-2" stroke="#fff3a2"/>',
      pie: '<path d="M10 3a9 9 0 1 0 11 11H10Z"/><path d="M14 3v7h7q-1-6-7-7z" fill="currentColor"/>',
      bar: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M8.5 6v12m7-12v12"/>',
      edit: '<path d="M12 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M10 11l8-8q1-1 3 1t0 3l-8 8-4 1Z"/>',
      swap: '<path d="M4 8h16l-4-4M20 16H4l4 4"/>',
      refresh: '<path d="M4 10a8 8 0 0 1 13-4l3 3V3m0 6h-6m6 5a8 8 0 0 1-13 4l-3-3v6m0-6h6"/>',
      bulb: '<path d="M9 18v-2a7 7 0 1 1 6 0v2zM10 21h4"/>',
      left: '<path d="M14 5l-7 7 7 7"/>',
      right: '<path d="M9 5l7 7-7 7"/>',
      next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      prev: '<path d="M4 12h16M11 5l-7 7 7 7"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      plus: '<path d="M4 12h16M12 4v16" stroke-width="3"/>',
      minus: '<path d="M4 12h16" stroke-width="3"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3.3"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
      list: '<rect x="5" y="4" width="15" height="18" rx="3"/><rect x="9" y="2" width="7" height="5" rx="1.8" fill="white"/><path d="M9 12h7m-7 4h5"/>',
      touch:
        '<path d="M8 14V6a2 2 0 0 1 4 0v5l6 1q3 .7 2 4l-1 4q0 1-2 1h-6l-7-7q-1-3 2-2l2 2M4 8a6 6 0 0 1 12-2"/>',
      down: '<path d="M6 9l6 6 6-6"/>',
      play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    },
    v = (e, t = 20) =>
      '<svg width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' +
      lt[e] +
      "</svg>",
    p = (e, t, i = "", n = "", s = "") =>
      '<button data-act="' + e + '" data-n="' + n + '" class="' + i + '" ' + s + ">" + t + "</button>",
    X = (e, t, i, n = "ico", s = "", a = 20, o = "") =>
      p(e, v(t, a), n, s, 'aria-label="' + i + '" title="' + i + '" ' + o),
    we = (e, t = false) => {
      var i;
      return (
        ((i = document.getElementById("mp-" + e)) == null ? undefined : i.textContent) ||
        (t ? "./audio/" + e + ".mp3" : "./images/" + e + ".webp")
      );
    },
    D = (e, t = "") => '<img alt="" draggable="false" src="' + we(Oe[e]) + '" class="' + t + '">',
    Q = (e, t) => (t === 0 ? Math.abs(e) : Q(t, e % t));
  function G([e, t, i, n, s]) {
    const a = (t / Q(t, n)) * n,
      o = a / t,
      l = a / n,
      d = e * o,
      u = i * l,
      w = d + s * u,
      c = Q(w, a),
      h = w / c,
      b = a / c;
    return {
      a: e,
      b: t,
      c: i,
      d: n,
      s,
      m: a,
      p: o,
      r: l,
      u: d,
      v: u,
      t: w,
      g: c,
      n: h,
      h: b,
      op: s === 1 ? "＋" : "−",
      different: t !== n,
    };
  }
  const x = (e, t, i = "", n = false) =>
      '<span class="frac ' +
      i +
      '" aria-label="' +
      (t === 1 && !n ? e : t + "分之" + e) +
      '">' +
      (t === 1 && !n ? e : "<span>" + e + "</span><span>" + t + "</span>") +
      "</span>",
    Z = (e) => x(e[0], e[1], "red") + "<i>" + (e[4] === 1 ? "＋" : "−") + "</i>" + x(e[2], e[3], "blue"),
    Ae = (e, t) => (e > t && t > 1 ? "<b>" + Math.floor(e / t) + "</b>" + x(e % t, t) : x(e, t)),
    Ve = (e) => e.replace(/(\d+)\/(\d+)/g, (t, i, n) => x(+i, +n, "inline")),
    Qe = "fraction.dessert.v1",
    C = M("#overlay"),
    A = M("#dialog"),
    ne = M("#voice"),
    B = M("#fx");
  let m = {
      audio: true,
      ok: [],
      wrong: [],
      kind: 0,
      rounds: {},
      mode: 0,
    },
    Le = true;
  try {
    let e = JSON.parse(localStorage.getItem(Qe));
    e && e.rounds && Array.isArray(e.ok) && Array.isArray(e.wrong) && (m = e);
  } catch {
    Le = false;
  }
  let Se = "home",
    g = ge[0].slice(),
    k = 0,
    He = m.mode === 1 ? 1 : 0,
    pe = 0,
    W = null,
    Ue,
    ie,
    r = null;
  let S = null;
  const qe = (e, t) => {
      e.includes(t) || e.push(t);
    },
    ot = (e, t) => e.filter((i) => i !== t);
  function $(e) {
    I("#notice", e);
    M("#notice").classList.add("on");
    clearTimeout(Ue);
    Ue = setTimeout(() => M("#notice").classList.remove("on"), 2250);
  }
  function se() {
    try {
      localStorage.setItem(Qe, JSON.stringify(m));
    } catch {
      Le = false;
      $("此浏览器无法保存进度，刷新后会丢失");
    }
  }
  function T(e) {
    var t;
    m.audio &&
      (B.pause(),
      (B.volume = 0.48),
      (B.src = we("fx/" + e, true)),
      (t = B.play()) == null || t.catch(() => {}));
  }
  function H() {
    ++pe;
    ne.pause();
    ne.onended = null;
    W && ((W.node.innerHTML = W.html), W.node.classList.remove("playing"), (W = null));
  }
  function Te(e, t) {
    let i = (W == null ? undefined : W.node) === t;
    if ((H(), i)) return;
    let n = pe;
    B.pause();
    W = {
      node: t,
      html: t.innerHTML,
    };
    t.classList.add("playing");
    t.innerHTML = v("stop", 16) + (t.innerText ? "停止" : "");
    let s = 0;
    function a() {
      var o;
      if (pe === n) {
        if (s === e.length) {
          H();
          return;
        }
        ne.src = we(at[e[s++]], true);
        ne.onended = a;
        (o = ne.play()) == null ||
          o.catch(() => {
            n === pe && (H(), $("请检查浏览器的声音权限或音频文件"));
          });
      }
    }
    a();
  }
  function rt(e, t) {
    let [i, n, s, a, o] = e,
      l = ge.findIndex((w) => w.join() === e.join()),
      d = me.findIndex(([w, c]) => !c && w.join() === e.join()),
      u =
        l >= 0
          ? ["ex" + l]
          : d >= 0
            ? ["q" + d]
            : [i ? i + "/" + n : "zeroNum", o === 1 ? "add" : "sub", s ? s + "/" + a : "zeroNum", "ask"];
    Te(u, t);
  }
  function Ge() {
    if (!(matchMedia("(prefers-reduced-motion:reduce)").matches || !HTMLElement.prototype.animate))
      for (let e = 0; e < 33; e++) {
        const t = document.createElement("i");
        M("#burst").append(t);
        t.style.background = ["#ff6685", "#59ceab", "#ffcb4f", "#498fff", "#ad8aff"][e % 5];
        let i = (Math.random() - 0.5) * Math.min(innerWidth * 0.96, 690),
          n = Math.random() * 200 - 210;
        t.animate(
          [
            {
              transform: "rotate(0)",
              opacity: 0.8,
            },
            {
              offset: 0.55,
              transform: "translate(" + i + "px," + n + "px) rotate(280deg)",
              opacity: 1,
            },
            {
              transform: "translate(" + 1.1 * i + "px," + (n + 220) + "px) rotate(580deg)",
              opacity: 0,
            },
          ],
          {
            duration: 1e3 + Math.random() * 400,
            easing: "ease-out",
          },
        ).onfinish = () => t.remove();
      }
  }
  function Je() {
    I(
      "nav",
      [
        ["home", "lab", "互动演示"],
        ["levels", "flag", "闯关练习"],
        ["wrong", "book", "错题本"],
      ]
        .map(([e, t, i]) =>
          p(
            e,
            v(t) + i + (e === "wrong" && m.wrong.length ? "<em>" + m.wrong.length + "</em>" : ""),
            Se === e ? "active" : "",
            "",
            Se === e ? 'aria-current="page"' : "",
          ),
        )
        .join(""),
    );
    I(
      "#tools",
      p(
        "stats",
        v("star", 22) + m.ok.length,
        "stars",
        "",
        'aria-label="已获得 ' + m.ok.length + ' 颗星，查看学习记录"',
      ) +
        X("sound", m.audio ? "sound" : "mute", m.audio ? "关闭音效" : "开启音效") +
        X("help", "help", "使用说明"),
    );
  }
  function re(e, t, i = "") {
    H();
    C.hidden && (ie = document.activeElement);
    C.hidden = false;
    document.body.classList.add("fixed");
    A.className = i;
    A.innerHTML =
      '<div class="row cap"><h2 id="headline">' +
      e +
      "</h2>" +
      X("close", "close", "关闭") +
      '</div><div class="inside">' +
      t +
      "</div>";
    A.focus({
      preventScroll: true,
    });
    A.scrollTop = 0;
  }
  function V() {
    H();
    C.hidden = true;
    document.body.classList.remove("fixed");
    A.innerHTML = "";
    ie != null &&
      ie.isConnected &&
      ie.focus({
        preventScroll: true,
      });
  }
  function be(e) {
    C.hidden || V();
    H();
    Se = e;
    Je();
    window.scrollTo(0, 0);
  }
  const dt = ["#fa4669", "#3081f8"],
    O = Math.PI * 2,
    ct = ["pink", "blue"].map((e) => {
      let t = new Image();
      t.decoding = "async";
      t.onload = Ze;
      t.src = we(Oe[e]);
      return t;
    }),
    F = (e, t, i) => Math.max(t, Math.min(e, i));
  function Ie(e, t, i, n = 1, s = 1) {
    e.width = e.height = 480;
    let l = e.getContext("2d");
    l.translate(240, 240);
    l.beginPath();
    l.arc(0, 0, 239, 0, O);
    l.clip();
    const d = (u, w, c) => {
      w <= u ||
        (l.save(),
        l.beginPath(),
        l.moveTo(0, 0),
        l.arc(0, 0, 240, (u - 0.25) * O, (w - 0.25) * O),
        l.closePath(),
        l.clip(),
        c(),
        l.restore());
    };
    l.fillStyle = "#f3f7ff";
    l.fillRect(-240, -240, 480, 480);
    for (const [u, w, c] of i)
      d(u, w, () => {
        if (c < 2) {
          let h = ct[c];
          l.fillStyle = dt[c];
          l.fillRect(-240, -240, 480, 480);
          h.naturalWidth && l.drawImage(h, -242, -242, 484, 484);
        } else {
          l.fillStyle = "#ffedf0";
          l.fillRect(-240, -240, 480, 480);
          l.strokeStyle = "#eea5b9";
          l.lineWidth = 6;
          for (let h = -720; h < 350; h += 25)
            (l.beginPath(), l.moveTo(h, -245), l.lineTo(h + 490, 245), l.stroke());
        }
      });
    if (
      (l.beginPath(),
      l.arc(0, 0, 239, 0, O),
      (l.lineWidth = 5),
      (l.strokeStyle = "rgba(23,57,124,.13)"),
      l.stroke(),
      t !== 1)
    )
      for (let u = 0; u < t; u++) {
        l.globalAlpha = u % n ? s : 1;
        const w = O * (u / t - 0.25),
          c = i.some(([h, b]) => u / t >= h - 1e-9 && u / t <= b + 1e-9);
        l.beginPath();
        l.moveTo(0, 0);
        l.lineTo(241 * Math.cos(w), 241 * Math.sin(w));
        l.lineWidth = t < 13 ? 6 : 3.5;
        l.setLineDash(c ? [] : [11, 8]);
        l.strokeStyle = c ? "#fff" : "#b8cce2";
        l.stroke();
      }
  }
  function he(e, t, i) {
    if (t < 2) return [[0, t === 0 ? e.a / e.b : e.c / e.d, t]];
    const n = t - 2;
    let s = F(e.u / e.m - n, 0, 1),
      a = F(e.t / e.m - n, 0, 1);
    return i
      ? e.s === 1
        ? [
            [0, s, 0],
            [s, a, 1],
          ]
        : [
            [0, a, 0],
            [a, s, 2],
          ]
      : [];
  }
  function ut(e) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = R(e)[k][3],
      i = t === "convert",
      n = t === "minus" || t === "plus";
    if (!i && !n) return;
    const s = le(".disk canvas");
    if (!s.length) {
      le(i ? ".strip b" : ".barRow:last-child .chunk").forEach((d, u) => {
        d.animate &&
          d.animate(
            i
              ? [
                  {
                    opacity: 0,
                  },
                  {
                    opacity: 1,
                  },
                ]
              : [
                  {
                    clipPath: "inset(0 100% 0 0)",
                  },
                  {
                    clipPath: "inset(0 0 0 0)",
                  },
                ],
            {
              duration: i ? 450 : 460,
              delay: i ? 0 : u * 200,
              fill: "backwards",
              easing: "ease-in-out",
            },
          );
      });
      return;
    }
    const a = performance.now(),
      o = i ? 420 : 850;
    function l(d) {
      var c;
      if (!((c = s[0]) != null && c.isConnected)) return;
      let u = F((d - a) / o, 0, 1),
        w = u * u * (3 - 2 * u);
      for (let h = 0; h < s.length; h++) {
        const b = s[h];
        if (i && h < 2) Ie(b, e.m, he(e, h, false), h ? e.r : e.p, w);
        else if (n && h >= 2) {
          const y =
            e.s === 1
              ? {
                  ...e,
                  u: Math.min(e.u, w * e.t),
                  t: w * e.t,
                }
              : {
                  ...e,
                  t: e.u - e.v * w,
                };
          Ie(b, e.m, he(y, h, true));
        }
      }
      u < 1 && requestAnimationFrame(l);
    }
    l(a);
  }
  function Ze() {
    le(".disk canvas").forEach((e) => Ie(e, +e.dataset.div, JSON.parse(e.dataset.pieces)));
  }
  const pt = (e, t, i, n, s) => {
    let a = e ? "blue" : "red",
      o = g[e * 2 + 1],
      l = g[e * 2],
      d = 0,
      u = o;
    g[4] === -1 && (e ? (u = Math.floor((g[0] * o) / g[1])) : (d = Math.ceil((g[2] * o) / g[3])));
    const w = (c, h) =>
      X(
        "delta",
        c < 0 ? "minus" : "plus",
        (e ? "第二个分数" : "第一个分数") + (c < 0 ? "减少" : "增加") + "一份",
        "inc",
        c * (e + 1),
        14,
        h ? "disabled" : "",
      );
    return (
      '<div class="number ' +
      a +
      '">' +
      (s ? "" : w(-1, l <= d)) +
      p("edit", x(t, i, "", true), "editFrac", e, 'title="调整分数"') +
      (s ? "" : w(1, l >= u)) +
      "</div>"
    );
  };
  function Ye(e, t = 0) {
    const { a: i, b: n, c: s, d: a, m: o, u: l, v: d, t: u, n: w, h: c, op: h, different: b } = e,
      y = t >= (b ? 2 : 1),
      P = t > 0,
      K = y && t > (b ? 2 : 1) && e.g > 1,
      E = y && u > o,
      J = o > 24 && P,
      q = J || He === 1,
      z = [P ? o : n, P ? o : a, K ? c : o, K ? c : o],
      j = [P ? l : i, P ? d : s, K ? w : u],
      U = (f) =>
        f < 2
          ? pt(f, j[f], z[f], f, t > 0)
          : y
            ? '<span class="number solved">' + x(j[f], z[f], "", !K && z[f] !== 1) + "</span>"
            : p("guess", "猜一猜", "guess"),
      Y = (f) =>
        f > 1 || t !== 0
          ? ""
          : 'data-pick="' +
            f +
            '" role="slider" aria-label="调整第' +
            (f + 1) +
            '个分数的分子" aria-valuenow="' +
            j[f] +
            '" aria-valuemin="' +
            Ee(f)[0] +
            '" aria-valuemax="' +
            Ee(f)[1] +
            '" tabindex="0"';
    function ce(f) {
      const ue = f === 2 && !y;
      return (
        '<div class="disk' +
        (ue ? " mystery" : "") +
        '" ' +
        Y(f) +
        ">" +
        (ue
          ? p("guess", "?", "wonder", "", 'aria-label="猜一猜答案"')
          : '<canvas width="480" height="480" data-div="' +
            z[f] +
            '" data-pieces="' +
            JSON.stringify(he(e, f, y)) +
            '"></canvas>') +
        "</div>"
      );
    }
    function _(f) {
      if (f === 2 && !y)
        return (
          '<div class="strip unknown">' + p("guess", "？", "wonder", "", 'aria-label="猜一猜答案"') + "</div>"
        );
      const ue = he(e, f, y)
          .map(
            ([ye, xe, st]) =>
              '<i class="chunk c' +
              st +
              '" style="left:' +
              ye * 100 +
              "%;width:" +
              (xe - ye) * 100 +
              '%"></i>',
          )
          .join(""),
        nt = Array.from(
          {
            length: z[f] - 1,
          },
          (ye, xe) => '<b style="left:' + ((xe + 1) * 100) / z[f] + '%"></b>',
        ).join("");
      return '<div class="strip' + (z[f] > 36 ? " fine" : "") + '" ' + Y(f) + ">" + ue + nt + "</div>";
    }
    const Be = (f) => '<div class="op">' + (f === 1 ? h : "＝") + "</div>";
    let ke = "";
    q
      ? (ke =
          '<div class="barRows">' +
          [0, 1, 2]
            .map(
              (f) =>
                '<div class="barRow">' +
                (f ? Be(f) : "<div></div>") +
                '<div class="tracks">' +
                _(f) +
                (f === 2 && E ? _(3) : "") +
                "</div>" +
                U(f) +
                "</div>",
            )
            .join("") +
          "</div>")
      : (ke =
          '<div class="rounds' +
          (E ? " extra" : "") +
          '">' +
          [0, 1, 2]
            .map(
              (f) =>
                (f ? Be(f) : "") +
                '<div class="portion"><div class="plates">' +
                ce(f) +
                (f === 2 && E ? ce(3) : "") +
                "</div>" +
                U(f) +
                "</div>",
            )
            .join("") +
          "</div>");
    const it = J
      ? "等份较多，已用分数条显示。"
      : t === 0
        ? q
          ? "拖动分数条改变份数，点击分数可以编辑。"
          : "点击蛋糕改变份数，点击分数可以编辑。"
        : y
          ? u === 0
            ? "两份一样大，相减后刚好为 0。"
            : e.s === -1
              ? "斜线表示减去的部分，红色是剩下的部分。"
              : E
                ? "超过 1 的部分放到第二个整体中。"
                : "把红色和蓝色的部分合起来。"
          : "每个整体分成 " + o + " 等份，涂色的大小不变。";
    return (
      '<div class="surface"><div class="boardNav"><div class="modelTabs">' +
      p("shape", v("pie", 17) + "蛋糕图", q ? "" : "on", 0, J ? "disabled" : "") +
      p("shape", v("bar", 17) + "分数条", q ? "on" : "", 1) +
      "</div>" +
      p("say", v("sound", 17) + "读算式", "readMath") +
      "</div>" +
      ke +
      '<div class="guideText">' +
      v(t ? "bulb" : "touch", 17) +
      it +
      "</div></div>"
    );
  }
  let L = null;
  function Ee(e) {
    const t = g[2 * e + 1];
    return g[4] === 1 ? [0, t] : e ? [0, Math.floor((g[0] * t) / g[1])] : [Math.ceil((g[2] * t) / g[3]), t];
  }
  function je(e, t, i = false) {
    const [n, s] = Ee(e);
    let a = F(t, n, s);
    t !== a && !i && g[4] === -1 && $("减法中，第一个分数要大于或等于第二个。");
    a !== g[2 * e] && ((g[2 * e] = a), H(), (k = 0), de(true), i || T("tap"));
  }
  function Fe(e, t = false) {
    if (!L || L.id !== e.pointerId) return;
    let { rect: i, i: n, isBar: s, x: a, y: o, was: l, den: d } = L;
    const u = e.clientX - i.left,
      w = e.clientY - i.top;
    if (!t && Math.hypot(e.clientX - a, e.clientY - o) < 3) return;
    let c;
    if (s) c = F(Math.round((u / i.width) * d), 0, d);
    else {
      const h = (Math.atan2(u - i.width / 2, i.height / 2 - w) / O + 1) % 1;
      c = Math.floor(h * d) + 1;
      t && !L.drag && c === l && c--;
    }
    t || (L.drag = true);
    je(n, c, !t);
  }
  document.addEventListener("pointerdown", (e) => {
    let t = e.target.closest("[data-pick]");
    if (!t || e.button !== 0 || L || !C.hidden) return;
    let i = +t.dataset.pick;
    L = {
      id: e.pointerId,
      rect: t.getBoundingClientRect(),
      isBar: t.classList.contains("strip"),
      i,
      was: g[2 * i],
      den: g[2 * i + 1],
      x: e.clientX,
      y: e.clientY,
    };
    M("#page").setPointerCapture(e.pointerId);
  });
  document.addEventListener("pointermove", (e) => Fe(e));
  document.addEventListener("pointerup", (e) => {
    (L == null ? undefined : L.id) === e.pointerId && (Fe(e, true), (L = null));
  });
  addEventListener("pointercancel", () => (L = null));
  addEventListener("blur", () => (L = null));
  function R(e) {
    const {
      a: t,
      b: i,
      c: n,
      d: s,
      s: a,
      m: o,
      p: l,
      r: d,
      u,
      v: w,
      t: c,
      g: h,
      n: b,
      h: y,
      op: P,
      different: K,
    } = e;
    let E = [];
    const J = (j) => '<div class="calc">' + j + "</div>",
      q = (j, U, Y = "") => x(j, U, Y, true),
      z = (j, U, Y, ce, _) =>
        J(q(j, U, _) + "<i>＝</i>" + q(j + "×" + Y, U + "×" + Y) + "<i>＝</i>" + q(ce, o, _));
    if (K) {
      let j =
        '<div class="multiples"><span class="red">' +
        i +
        " × " +
        l +
        " = " +
        o +
        '</span><span class="blue">' +
        s +
        " × " +
        d +
        " = " +
        o +
        "</span></div>";
      E.push(["找公分母", i + " 和 " + s + " 的最小公倍数是 <b>" + o + "</b>。", j, "look"]);
      E.push([
        "通分",
        "把分母都变成 <b>" + o + "</b>，每一份就一样大了。",
        (l > 1 ? z(t, i, l, u, "red") : J(q(t, i, "red") + "<small>分母已经是 " + o + "</small>")) +
          (d > 1 ? z(n, s, d, w, "blue") : J(q(n, s, "blue") + "<small>分母已经是 " + o + "</small>")),
        "convert",
      ]);
    } else
      E.push([
        "看分母",
        "两个分母都是 <b>" + o + "</b>，每一份一样大，不用通分。",
        J(q(t, i, "red") + "<i>" + P + "</i>" + q(n, s, "blue")),
        "same",
      ]);
    E.push([
      a === 1 ? "分子相加" : "分子相减",
      "分母 <b>" + o + "</b> 不变，只把分子" + (a === 1 ? "相加。" : "相减。"),
      J(
        '<span class="term">' +
          q(u, o, "red") +
          "<i>" +
          P +
          "</i>" +
          q(w, o, "blue") +
          '</span><span class="term"><i>＝</i>' +
          q(u + P + w, o) +
          "<i>＝</i>" +
          x(c, o, "green") +
          "</span>",
      ),
      a === 1 ? "plus" : "minus",
    ]);
    c === 0 || c === o
      ? E.push([
          "写成整数",
          c ? "刚好凑成一个整体。" : "两个分数相等，相减没有剩余。",
          J(q(c, o) + "<i>＝</i>" + x(b, y, "green")),
          c ? "one" : "zero",
        ])
      : h > 1 &&
        E.push([
          "约成最简",
          "分子和分母同时除以最大公因数 <b>" + h + "</b>。",
          J(q(c, o) + "<i>＝</i>" + q(c + "÷" + h, o + "÷" + h) + "<i>＝</i>" + x(b, y, "green")),
          "reduce",
        ]);
    b > y &&
      y !== 1 &&
      E.push([
        "写成带分数",
        "也可以写成带分数。" + b + " ÷ " + y + " 商 " + Math.floor(b / y) + "，余 " + (b % y) + "。",
        J(x(b, y) + '<i>＝</i><span class="mixed green">' + Ae(b, y) + "</span>"),
        "mixed",
      ]);
    return E;
  }
  function ft(e) {
    const { u: t, v: i, m: n, t: s, n: a, h: o, op: l, different: d } = e;
    return (
      '<div class="worked">' +
      (d
        ? "<div>" +
          x(t, n, "red", true) +
          "<i>" +
          l +
          "</i>" +
          x(i, n, "blue", true) +
          "<i>＝</i>" +
          x(s, n, "", true) +
          "</div>"
        : "<div>" + x(t + l + i, n, "", true) + "<i>＝</i>" + x(s, n, "", true) + "</div>") +
      (o !== n || o === 1 ? "<div><i>＝</i>" + x(a, o, "green") + "</div>" : "") +
      (o !== 1 && a > o ? '<div class="mixed green"><i>＝</i>' + Ae(a, o) + "</div>" : "") +
      "</div>"
    );
  }
  function Ne(e) {
    const t = R(e),
      i = t.length,
      n = k === i - 1,
      s = t
        .map(
          ([a, o, l], d) =>
            '<div class="node ' +
            (k === d ? "now" : k > d ? "past" : "") +
            '">' +
            p(
              "step",
              "<span>" + (d < k ? v("check", 15) : d + 1) + "</span><b>" + a + "</b>",
              "jump",
              d,
              d === k ? 'aria-current="step"' : "",
            ) +
            (k === d ? '<div class="exposition"><p>' + o + "</p>" + l + "</div>" : "") +
            "</div>",
        )
        .join("");
    return (
      '<div class="heading row"><h2>' +
      v("list", 23) +
      "分步讲解</h2>" +
      p("speakStep", v("sound", 17) + "听讲解", "listen") +
      '</div><div class="timeline t' +
      i +
      '" style="--steps:' +
      i +
      '">' +
      s +
      '</div><div class="walkButtons">' +
      X("back", "prev", "上一步", "prev", "", 20, k ? "" : "disabled") +
      p(n ? "repeat" : "advance", n ? v("refresh") + "再看一遍" : "下一步" + v("next"), "main") +
      "</div>"
    );
  }
  function de(e = false) {
    const t = G(g),
      i = k === R(t).length - 1,
      n = t.s === 1 ? "加" : "减",
      s =
        '<div class="seg">' +
        p("op", v("plus", 18) + "加法", t.s === 1 ? "on" : "", 1) +
        p("op", v("minus", 18) + "减法", t.s === -1 ? "on" : "", -1) +
        "</div>";
    let a =
        k === 0
          ? t.different
            ? "分母不同，先<b>通分</b>，再把分子相" + n + "。"
            : "每一小份一样大，数一数" + (t.s === 1 ? "合起来" : "还剩下") + "多少份，<b>分母不变</b>。"
          : i
            ? t.t === 0
              ? "两边一样多，差就是 <b>0</b>。"
              : t.t > t.m
                ? "结果大于 1，假分数和对应的带分数表示的数量相同。"
                : t.g > 1
                  ? "分子和分母一起除以相同的非零数，大小不变。"
                  : "结果已经是最简分数。你也来试一题吧！"
            : k === 1 && t.different
              ? "通分后，<b>每份一样大</b>，涂色总量不变。"
              : "计算后别忘了检查，结果还能约分吗？",
      o =
        '<div class="row controls">' +
        s +
        '<div class="row other">' +
        p("edit", v("edit", 18) + "自定义", "minor") +
        p("shuffle", v("refresh", 17) + "换一题", "minor") +
        "</div></div>",
      l =
        '<section class="teacher">' +
        D("bunny") +
        "<div><h3>小兔老师<span>✦</span></h3><p>" +
        a +
        "</p></div>" +
        p("similar", "同类练习" + v("right", 16), "yellow") +
        "</section>",
      d =
        '<section class="panel demo">' +
        o +
        Ye(t, k) +
        '</section><section class="panel walk">' +
        Ne(t) +
        "</section>" +
        l;
    e && M(".demo")
      ? ((M(".demo").innerHTML = o + Ye(t, k)),
        (M(".walk").innerHTML = Ne(t)),
        (M(".teacher p").innerHTML = a))
      : I("#page", '<div class="lesson">' + d + "</div>");
    Ze();
  }
  function ee(e) {
    if (e < 0 || e >= R(G(g)).length) return;
    H();
    let t = e > k;
    k = e;
    T(e === R(G(g)).length - 1 ? "right" : "tap");
    de();
    t && ut(G(g));
    matchMedia("(max-width:850px)").matches &&
      M(".walk").getBoundingClientRect().bottom > innerHeight + 10 &&
      M(".walk").scrollIntoView({
        block: "end",
      });
  }
  function ze(e) {
    g = e.slice();
    k = 0;
    H();
    de();
  }
  function ht(e) {
    if (e === g[4]) return;
    let [t, i, n, s] = g,
      a = e === -1 && t * s < n * i;
    T("tap");
    ze(a ? [n, s, t, i, e] : [t, i, n, s, e]);
    a && $("已交换两个分数，用较大的减较小的。");
  }
  function vt() {
    const e = ge
      .concat(me.slice(0, 60).map((i) => i[0]))
      .filter((i) => i[4] === g[4] && i.join() !== g.join());
    let t = e[Math.floor(Math.random() * e.length)];
    ze(t);
    T("tap");
  }
  function mt(e = 0) {
    if (
      ((S = g.slice()),
      re(
        "自定义算式",
        '<div class="custom"><div id="editbody"></div><div id="validation" role="status"></div><p class="tipText">分母可填 1～12，分子可填 0 到分母。减法用较大的数减较小的数，也可以相等。</p><h3>试试这些例题</h3><div class="samples">' +
          ["异分母", "分数减法", "同分母", "需要约分", "和大于 1", "差是 0"]
            .map((t, i) => p("sample", t, "sample", i))
            .join("") +
          "</div>" +
          p("apply", "开始演示" + v("next"), "main wide") +
          "</div>",
      ),
      oe(),
      e !== null)
    ) {
      let t = M('[data-field="' + (e * 2 + 1) + '"]');
      t.focus();
      t.select();
    }
  }
  function oe() {
    const e = (t) =>
      '<div class="editunit ' +
      (t ? "blue" : "red") +
      '">' +
      [2 * t, 2 * t + 1]
        .map(
          (i) =>
            "<div>" +
            X("bump", "minus", "减少" + (i % 2 ? "分母" : "分子"), "inc", -(i + 1), 16) +
            '<input aria-label="第' +
            (t + 1) +
            "个分数的" +
            (i % 2 ? "分母" : "分子") +
            '" type="text" inputmode="numeric" maxlength="2" data-field="' +
            i +
            '" value="' +
            S[i] +
            '">' +
            X("bump", "plus", "增加" + (i % 2 ? "分母" : "分子"), "inc", i + 1, 16) +
            "</div>",
        )
        .join("") +
      "</div>";
    I(
      "#editbody",
      e(0) + p("flip", v(S[4] > 0 ? "plus" : "minus", 21), "flip", "", 'aria-label="切换加减号"') + e(1),
    );
    Pe();
  }
  function Pe() {
    const [e, t, i, n, s] = S,
      a =
        S.includes("") || S.some((o) => !Number.isInteger(o))
          ? "请用整数填满四个格子。"
          : t < 1 || t > 12 || n < 1 || n > 12
            ? "分母要在 1 到 12 之间。"
            : e > t || e < 0 || i > n || i < 0
              ? "每个分子都要在 0 到它的分母之间。"
              : s === -1 && e * n < i * t
                ? "第一个分数较小。" + p("swap", "交换位置", "textBtn")
                : "";
    I("#validation", a || p("flip", "点算式中的符号，可切换加减法。", "editHint"));
    M("[data-act=apply]").disabled = !!a;
    return !a;
  }
  function gt(e) {
    let t = Math.abs(e) - 1,
      i = Math.sign(e);
    S[t] = F((+S[t] || 0) + i, t % 2 ? 1 : 0, t % 2 ? 12 : S[t + 1] || 12);
    t % 2 && (S[t - 1] = Math.min(S[t - 1], S[t]));
    oe();
  }
  function wt() {
    const e = G(g);
    re(
      "先猜一猜",
      '<div class="guessBox"><div class="eq">' +
        Z(g) +
        '<i>＝</i>?</div><p class="tipText">输入答案，再看分步讲解。</p>' +
        _e("tryGuess") +
        '<div id="feedback" role="status"></div></div>',
    );
  }
  function bt() {
    let e = et();
    if (!e) return;
    let t = G(g),
      i = e[0] * t.h === e[1] * t.n;
    i ? (T("right"), Ge()) : T("hint");
    I(
      "#feedback",
      '<div class="' +
        (i ? "happy" : "gentle") +
        '">' +
        (i
          ? "答对了！" + (Q(...e) > 1 ? "还可以继续约分。" : "做得好！")
          : t.different
            ? "再试试，先把分母变成 " + t.m + "。"
            : "再看一下，分母不变，只算分子。") +
        "</div>" +
        p("see", "看分步讲解" + v("right", 15), "textBtn"),
    );
  }
  const De = (e, t = 0) =>
      Array.from(
        {
          length: e,
        },
        (i, n) => t + n,
      ),
    fe = (e) => m.ok.filter((t) => Math.floor(t / 12) === e).length,
    We = (e, t) => '<div class="meter"><i style="width:' + (100 * e) / t + '%"></i></div>',
    Ce = () =>
      '<div class="seg choiceMode">' +
      p("type", "选答案", m.kind === 0 ? "on" : "", 0) +
      p("type", "填分数", m.kind === 1 ? "on" : "", 1) +
      "</div>";
  function Xe() {
    be("levels");
    r = null;
    const e = [
        "分母不变，直接算分子",
        "先通分，再加起来",
        "先通分，再减去",
        "找最大公因数，化成最简",
        "认识假分数和带分数",
        "读懂题意，选对算法",
      ],
      t = ae
        .map((i, n) => {
          let s = fe(n),
            a = m.rounds[n];
          return p(
            "train",
            '<div class="row"><span class="unitTag">第 ' +
              (n + 1) +
              ' 关</span><span class="unitScore">' +
              v("star", 17) +
              s +
              ' / 12</span></div><div class="unitBody"><div class="unitPic">' +
              (n === 5 ? D("logo") : ["±", "＋", "−", "÷", ">1"][n]) +
              "</div><div><h3>" +
              i +
              "</h3><p>" +
              e[n] +
              "</p></div></div>" +
              We(s, 12) +
              '<div class="row go"><span>' +
              (a ? "继续第 " + (a.pos + 1) + " 题" : s === 12 ? "再练一遍" : "开始练习") +
              "</span>" +
              v("next", 18) +
              "</div>",
            "unit panel col" + n,
            n,
          );
        })
        .join("");
    I(
      "#page",
      '<section class="row upper"><div><h1>闯关练习</h1><p>每关 12 题，首次答对一道题获得一颗星。</p></div>' +
        Ce() +
        '</section><div class="units">' +
        t +
        "</div>",
    );
  }
  function Mt() {
    let e = m.ok.length;
    re(
      "学习记录",
      '<div class="ribbon">' +
        D("win") +
        "<div>已获得 <b>" +
        e +
        "</b> / 72 颗星<br>已完成 " +
        ae.filter((t, i) => fe(i) === 12).length +
        ' / 6 关</div></div><div class="stats">' +
        ae
          .map(
            (t, i) =>
              '<div><div class="row"><b>' +
              t +
              "</b><span>" +
              fe(i) +
              " / 12</span></div>" +
              We(fe(i), 12) +
              "</div>",
          )
          .join("") +
        '</div><p class="tipText">' +
        (Le ? "仅在本机当前浏览器保存。" : "当前浏览器的存储不可用。") +
        "</p>" +
        p("levels", "去闯关" + v("next"), "main wide"),
    );
  }
  function kt() {
    be("wrong");
    r = null;
    const e = m.wrong.slice().reverse(),
      t = e
        .map((i) => {
          let [n, s] = me[i];
          return p(
            "retryOne",
            "<div><small>" +
              ae[Math.floor(i / 12)] +
              " · 第 " +
              ((i % 12) + 1) +
              " 题</small>" +
              (s ? "<p>" + Ve(s) + "</p>" : '<div class="eq">' + Z(n) + "</div>") +
              "</div>" +
              v("right"),
            "mistake panel",
            i,
          );
        })
        .join("");
    I(
      "#page",
      '<section class="row upper"><div><h1>错题本 <span>' +
        e.length +
        "</span></h1><p>重新练习时，不看提示一次答对，题目就会移出。</p></div>" +
        (e.length ? p("retryAll", "全部重练" + v("next", 17), "main") : "") +
        "</section>" +
        (e.length
          ? '<section class="mistakes">' + t + "</section>"
          : '<div class="panel empty">' +
            D("book") +
            "<h2>还没有待订正的题目</h2><p>练习时做错的题会自动收在这里。</p>" +
            p("levels", "去闯关" + v("next"), "main") +
            "</div>"),
    );
  }
  function te(e, t = null) {
    const i = t !== null,
      n = e < 0,
      a = (i ? null : m.rounds[e]) || {
        ids: i ? t : De(12, e * 12),
        pos: 0,
        clean: 0,
        help: false,
        tried: false,
      };
    r = {
      group: e,
      round: a,
      review: n,
      custom: i,
    };
    be(n ? "wrong" : "levels");
    $e();
  }
  function Me() {
    r.custom || (m.rounds[r.group] = r.round);
    se();
  }
  function $e() {
    H();
    let e = r.round;
    r.id = e.ids[e.pos];
    r.q = me[r.id];
    r.bad = [];
    r.tip = 0;
    r.pass = false;
    r.message = "";
    r.reduced = false;
    const t = r.id,
      i = r.group,
      [n, s, a] = r.q;
    r.order = De(4);
    for (let d = 3; d > 0; d--) {
      let u = Math.floor(Math.random() * (d + 1));
      [r.order[d], r.order[u]] = [r.order[u], r.order[d]];
    }
    const o = s
      ? '<p class="story">' + Ve(s) + "</p>"
      : '<div class="eq big">' + Z(n) + '<i>＝</i><span class="unknown">?</span></div>';
    let l =
      '<div class="row qhead">' +
      p(r.review ? "wrong" : "levels", v("left", 16) + (r.review ? "错题重练" : ae[i]), "return") +
      "<strong>" +
      (e.pos + 1) +
      " / " +
      e.ids.length +
      "</strong></div>" +
      We(e.pos, e.ids.length);
    I(
      "#page",
      '<section class="quiz panel">' +
        l +
        '<div class="row optline">' +
        Ce() +
        p("read", v("sound", 17) + "读题", "listen") +
        '</div><div class="prompt">' +
        o +
        '</div><div id="answer"></div><div id="feedback" role="status"></div></section>',
    );
    Re();
    Me();
    window.scrollTo(0, 0);
  }
  function _e(e) {
    return (
      '<form id="numForm" data-submit="' +
      e +
      '"><div class="numIn"><input aria-label="分子或整数" placeholder="分子" inputmode="numeric" maxlength="4" id="num" autocomplete="off"><hr><input aria-label="分母" placeholder="分母" inputmode="numeric" maxlength="4" id="den" autocomplete="off"></div><div class="answerNote">填最简分数或整数<br>整数可只填上格<br>大于 1 可填假分数</div><button class="main" type="submit">提交答案</button></form>'
    );
  }
  function et() {
    const e = (n) => n.trim().replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 65248)),
      t = e(M("#num").value),
      i = e(M("#den").value) || "1";
    return !/^\d{1,4}$/.test(t) || !/^\d{1,4}$/.test(i) || +i == 0
      ? ($(+i == 0 ? "分母不能为 0。" : "请填入数字，用上格填分子。"), null)
      : [+t, +i];
  }
  function Re() {
    const {
        q: [e, t, i],
        order: n,
        bad: s,
        pass: a,
      } = r,
      o = G(e);
    let l = "";
    m.kind === 0
      ? (l =
          '<div class="options">' +
          n
            .map((d, u) => {
              const [w, c] = i[d],
                h = a && w * o.h === c * o.n,
                b = s.includes(d);
              return p(
                "option",
                "<span>" + (h ? v("check") : b ? v("close") : "ABCD"[u]) + "</span>" + x(w, c),
                "option " + (h ? "correct" : b ? "incorrect" : ""),
                d,
                a || b ? "disabled" : "",
              );
            })
            .join("") +
          "</div>")
      : (l = a ? '<div class="entered">' + v("check") + "你的答案 " + x(o.n, o.h) + "</div>" : _e("submit"));
    I("#answer", l);
    ve();
  }
  function ve() {
    const {
        q: [e, t],
        round: i,
        pass: n,
        tip: s,
        message: a,
        reduced: o,
        id: l,
      } = r,
      d = G(e),
      u = R(d),
      w = i.pos + 1 === i.ids.length;
    if (n) {
      let c = r.first ? "答对了，获得一颗星！" : "答对了！";
      r.removed && (c = "独立订正成功，已移出错题本！");
      let h = (t ? '<div class="eq storyEq">' + Z(e) + "</div>" : "") + ft(d);
      I(
        "#feedback",
        '<div class="answerCard"><h3>' +
          v("check", 19) +
          c +
          "</h3>" +
          h +
          "<p>" +
          (m.wrong.includes(l)
            ? "稍后再来独立做一次，就能移出错题本。"
            : d.g > 1
              ? "分子和分母同时除以 " + d.g + "，就能化成最简。"
              : d.different
                ? "先把分母都变成 " + d.m + "，再计算分子。"
                : "分母不变，只计算分子。") +
          '</p></div><div class="row answerActions">' +
          p("review", "看演示", "soft") +
          p("forward", (w ? "查看成绩" : "下一题") + v("next", 18), "main") +
          "</div>",
      );
    } else {
      let c = "";
      if (s >= 1) {
        const h = u[0];
        c =
          '<div class="hint">' +
          (t ? '<div class="eq storyEq">' + Z(e) + "</div>" : "") +
          h[1] +
          (s > 1
            ? d.different
              ? u[1][2]
              : "<p>算一算 " + d.u + " " + d.op + " " + d.v + " 是多少，再检查结果能不能约分。</p>"
            : "") +
          "</div>";
      }
      I(
        "#feedback",
        (a ? '<p class="message ' + (o ? "almost" : "") + '">' + a + "</p>" : "") +
          '<div class="hints">' +
          p("hint", v("bulb", 17) + ["给我提示", "再提示一下", "收起提示"][s], "textBtn") +
          p("review", v("lab", 17) + "看演示", "textBtn") +
          "</div>" +
          c,
      );
    }
    (n || s || a) &&
      M("#feedback").getBoundingClientRect().bottom > innerHeight - 8 &&
      M("#feedback").scrollIntoView({
        block: "end",
      });
  }
  function Ke(e = null) {
    if (!r || r.pass) return;
    const t = e === null ? et() : r.q[2][e];
    if (!t) return;
    H();
    let [i, n] = t,
      s = G(r.q[0]),
      a = r.round,
      o = r.id,
      l = i * s.h === n * s.n;
    if (((r.reduced = false), l && Q(i, n) > 1)) {
      r.reduced = true;
      r.message = "数值正确！分子和分母还可以同时除以 " + Q(i, n) + "，再化简一下。";
      T("hint");
      ve();
      return;
    }
    l
      ? ((r.pass = true),
        le(".optline .choiceMode button").forEach((d) => (d.disabled = true)),
        (r.first = !m.ok.includes(o)),
        qe(m.ok, o),
        !a.help && !a.tried && (a.clean++, (r.removed = m.wrong.includes(o)), (m.wrong = ot(m.wrong, o))),
        T(r.first ? "star" : "right"),
        Ge(),
        r.custom ||
          (a.pos + 1 === a.ids.length
            ? delete m.rounds[r.group]
            : (m.rounds[r.group] = {
                ...a,
                pos: a.pos + 1,
                tried: false,
                help: false,
              })),
        se())
      : ((a.tried = true),
        qe(m.wrong, o),
        Me(),
        T("again"),
        e !== null && qe(r.bad, e),
        (r.message = s.different ? "再想想。先通分，分母不能直接相加减。" : "再试试。同分母只需要算分子。"),
        r.bad.length > 1 && (r.tip = 1));
    Je();
    !l && e === null ? ve() : Re();
  }
  function yt() {
    const { round: e } = r;
    if (!r.pass) return;
    if (++e.pos < e.ids.length) {
      e.help = e.tried = false;
      $e();
      return;
    }
    H();
    T("win");
    Ge();
    const t = e.ids.filter((i) => m.wrong.includes(i));
    I(
      "#page",
      '<section class="panel empty result">' +
        D("win") +
        "<h1>" +
        (r.review ? "重练完成！" : "挑战完成！") +
        "</h1><p>共完成 " +
        e.ids.length +
        " 题，其中 <b>" +
        e.clean +
        "</b> 题独立一次答对。</p><p>" +
        (t.length ? "本轮还有 " + t.length + " 题可以去错题本订正。" : "这组题已全部掌握，继续保持！") +
        '</p><div class="answerActions">' +
        p("levels", "全部关卡", "soft") +
        (t.length
          ? p("thisWrong", "订正错题", "main")
          : r.group >= 0 && r.group < 5
            ? p("train", "下一关" + v("next", 16), "main", r.group + 1)
            : p("home", "回到演示", "main")) +
        "</div></section>",
    );
    window.scrollTo(0, 0);
  }
  function xt() {
    r.pass || ((r.round.help = true), Me());
    const e = r.q[0],
      t = G(e);
    re(
      "解题演示",
      '<div class="eq">' +
        Z(e) +
        '</div><div class="analysis">' +
        R(t)
          .map(
            ([i, n, s], a) =>
              "<section><h3>" + (a + 1) + "　" + i + "</h3><p>" + n + "</p>" + s + "</section>",
          )
          .join("") +
        "</div>" +
        p("close", "返回练习", "main wide"),
    );
  }
  function qt() {
    re(
      "怎样学分数加减法",
      '<div class="ribbon">' +
        D("book") +
        '<div><b>小兔老师</b><p>先动手分一分，再来算一算。</p></div></div><div class="help"><h3>改变算式</h3><p>选加法或减法。点击蛋糕或拖动分数条可改变份数，点分数能改分子和分母。每个输入分数都在 0 到 1 之间，两个整体一样大。</p><h3>分步观察</h3><p>点“下一步”看通分和计算，也可以直接点步骤名称。蛋糕的粉色和蓝色表示两份数量。减法中，斜线是减去的部分。和大于 1 时会出现第二个整体。</p><h3>猜答案和做练习</h3><p>点“猜一猜”先试算，闯关时可选“选答案”或“填分数”。填分数时请写最简分数，整数只填上格。超过 1 的结果可以填假分数。</p><h3>错题和星星</h3><p>答错自动收录。重新练习时不用提示或演示，第一次就答对，可以移出错题本。每题累计一颗星。进度只保存在当前浏览器，喇叭开关只控制游戏音效。</p></div>' +
        p("close", "我知道了", "main wide"),
    );
  }
  function tt() {
    be("home");
    r = null;
    de();
  }
  function St() {
    S[4] *= -1;
    oe();
  }
  const N = {
    home: tt,
    help: qt,
    close: V,
    levels: Xe,
    wrong: kt,
    stats: Mt,
    shuffle: vt,
    guess: wt,
    tryGuess: bt,
    flip: St,
    bump: gt,
    forward: yt,
    review: xt,
    sound() {
      m.audio = !m.audio;
      se();
      Je();
      m.audio ? T("tap") : B.pause();
      $(m.audio ? "游戏音效已开启" : "音效已关闭，仍可点击朗读");
    },
    shape(e) {
      H();
      He = e;
      m.mode = He;
      se();
      T("tap");
      de();
    },
    delta(e) {
      let t = Math.abs(e) - 1;
      je(t, g[2 * t] + Math.sign(e));
    },
    edit(e) {
      mt(e);
    },
    op: ht,
    step: ee,
    repeat: () => ee(0),
    back: () => ee(k - 1),
    advance: () => ee(k + 1),
    say(e, t) {
      rt(g, t);
    },
    speakStep(e, t) {
      Te([R(G(g))[k][3]], t);
    },
    sample(e) {
      S = ge[e].slice();
      oe();
      T("tap");
    },
    swap() {
      let [e, t, i, n, s] = S;
      S = [i, n, e, t, s];
      oe();
    },
    apply() {
      Pe() && (V(), ze(S), T("tap"));
    },
    see() {
      V();
      ee(R(G(g)).length - 1);
    },
    similar() {
      let { t: e, m: t, s: i, different: n, g: s } = G(g),
        a = e > t ? 4 : n ? (k > 0 && s > 1 ? 3 : i === 1 ? 1 : 2) : 0;
      te(a);
    },
    train: (e) => te(e),
    retryOne: (e) => te(-1, [e]),
    retryAll: () => te(-1, m.wrong.slice().reverse()),
    thisWrong() {
      te(
        -1,
        r.round.ids.filter((e) => m.wrong.includes(e)),
      );
    },
    type(e) {
      m.kind = e;
      se();
      T("tap");
      r
        ? r.pass ||
          (I(".optline", Ce() + p("read", v("sound", 17) + "读题", "listen")), H(), (r.message = ""), Re())
        : Xe();
    },
    read(e, t) {
      Te(["q" + r.id], t);
    },
    option: (e) => Ke(e),
    submit: () => Ke(),
    hint() {
      r.tip = (r.tip + 1) % 3;
      r.round.help = true;
      Me();
      T("hint");
      ve();
    },
  };
  document.addEventListener("click", (e) => {
    var n;
    if (e.target === C) {
      V();
      return;
    }
    const t = e.target.closest("[data-act]");
    if (!t || t.disabled || (!C.hidden && !A.contains(t))) return;
    const i = t.dataset.act;
    (n = N[i]) == null ||
      n.call(N, t.dataset.n === "" || t.dataset.n == null ? null : Number(t.dataset.n), t);
  });
  document.addEventListener("submit", (e) => {
    var t;
    e.preventDefault();
    (t = N[e.target.dataset.submit]) == null || t.call(N);
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.matches("[data-field]")) return;
    const i = t.value.replace(/[０-９]/g, (n) => String.fromCharCode(n.charCodeAt(0) - 65248));
    S[+t.dataset.field] = /^\d{1,2}$/.test(i) ? Number(i) : "";
    Pe();
  });
  document.addEventListener("focusin", (e) => {
    e.target.tagName === "INPUT" && e.target.select();
  });
  document.addEventListener("keydown", (e) => {
    var i, n;
    if (e.key === "Escape") {
      C.hidden ? H() : V();
      return;
    }
    if (e.key === "Tab" && !C.hidden) {
      let s = le("#dialog button:not(:disabled),#dialog input");
      document.activeElement === (e.shiftKey ? s[0] : s[s.length - 1]) &&
        (e.preventDefault(), (i = s[e.shiftKey ? s.length - 1 : 0]) == null || i.focus());
    }
    if (e.key === "Enter" && e.target.matches("[data-field]")) {
      N.apply();
      return;
    }
    let t = e.target.closest("[data-pick]");
    if (t && e.key.startsWith("Arrow")) {
      e.preventDefault();
      const s = +t.dataset.pick;
      je(s, g[2 * s] + (["ArrowUp", "ArrowRight"].includes(e.key) ? 1 : -1));
      (n = M('[data-pick="' + s + '"]')) == null ||
        n.focus({
          preventScroll: true,
        });
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (B.pause(), H());
  });
  addEventListener("pagehide", () => {
    B.pause();
    H();
  });
  tt();
})();
