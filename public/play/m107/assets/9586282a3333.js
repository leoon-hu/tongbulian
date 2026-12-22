"use strict";

(() => {
  const getById = (e) => document.getElementById(e),
    R = [
      {
        kind: 0,
        voice: "p01",
        title: "泡茶待客",
        q: "先接水再烧水。水开了，杯子和茶叶也备好，就能泡茶。怎样安排最快？",
        tasks: [
          {
            name: "洗杯子",
            t: 2,
            icon: 0,
            auto: false,
            need: [],
          },
          {
            name: "接水",
            t: 1,
            icon: 1,
            auto: false,
            need: [],
          },
          {
            name: "找茶叶",
            t: 1,
            icon: 2,
            auto: false,
            need: [],
          },
          {
            name: "烧水",
            t: 5,
            icon: 3,
            auto: true,
            need: [1],
          },
          {
            name: "泡茶",
            t: 1,
            icon: 4,
            auto: false,
            need: [0, 2, 3],
          },
        ],
        hint: "先让水壶忙起来。烧水的 5 分钟里，哪些事可以一起完成？",
        ex: "接水、烧水、泡茶必须依次做。洗杯子和找茶叶共用 3 分钟，可以安排在烧水的 5 分钟里。最短用时是 1 ＋ 5 ＋ 1 ＝ 7 分钟。",
        opt: 7,
        best: [1, 3, 0, 2, 4],
        machine: "水壶",
      },
      {
        kind: 0,
        voice: "p02",
        title: "午饭时间",
        q: "淘米后才能煮饭。饭熟、碗筷和沙拉都备好，再盛饭。怎样最快？",
        tasks: [
          {
            name: "摆碗筷",
            t: 2,
            icon: 7,
            auto: false,
            need: [],
          },
          {
            name: "煮饭",
            t: 8,
            icon: 6,
            auto: true,
            need: [2],
          },
          {
            name: "淘米",
            t: 2,
            icon: 5,
            auto: false,
            need: [],
          },
          {
            name: "拌沙拉",
            t: 4,
            icon: 8,
            auto: false,
            need: [],
          },
          {
            name: "盛饭",
            t: 1,
            icon: 5,
            auto: false,
            need: [0, 1, 3],
          },
        ],
        hint: "煮饭要花 8 分钟。想想怎样用好饭锅工作的时间。",
        ex: "淘米和煮饭至少用 10 分钟。摆碗筷和拌沙拉共需 6 分钟，可以在煮饭时做完。再盛饭，总共只要 11 分钟。",
        opt: 11,
        best: [2, 1, 0, 3, 4],
        machine: "饭锅",
      },
      {
        kind: 0,
        voice: "p03",
        title: "鲜榨果汁",
        q: "洗好水果才能榨汁。果汁、杯子和饼干都备好再倒果汁。怎样最快？",
        tasks: [
          {
            name: "榨果汁",
            t: 3,
            icon: 10,
            auto: true,
            need: [2],
          },
          {
            name: "洗杯子",
            t: 2,
            icon: 0,
            auto: false,
            need: [],
          },
          {
            name: "洗水果",
            t: 2,
            icon: 9,
            auto: false,
            need: [],
          },
          {
            name: "摆饼干",
            t: 2,
            icon: 14,
            auto: false,
            need: [],
          },
          {
            name: "倒果汁",
            t: 1,
            icon: 11,
            auto: false,
            need: [0, 1, 3],
          },
        ],
        hint: "注意，洗杯子和摆饼干合起来比榨汁要花更多时间。一个人每次只能做一件事。",
        ex: "榨汁要 3 分钟，洗杯子、摆饼干共需 4 分钟。两边同时开始，要等较慢的那边完成。加上洗水果和倒果汁，共 2 ＋ 4 ＋ 1 ＝ 7 分钟。",
        opt: 7,
        best: [2, 0, 1, 3, 4],
        machine: "果汁机",
      },
      {
        kind: 0,
        voice: "p04",
        title: "野餐面包",
        q: "揉好面才能烤。面包、苹果和牛奶全部备好再装篮。怎样最快？",
        tasks: [
          {
            name: "取牛奶",
            t: 1,
            icon: 19,
            auto: false,
            need: [],
          },
          {
            name: "洗苹果",
            t: 3,
            icon: 9,
            auto: false,
            need: [],
          },
          {
            name: "揉面",
            t: 3,
            icon: 12,
            auto: false,
            need: [],
          },
          {
            name: "装篮",
            t: 2,
            icon: 45,
            auto: false,
            need: [0, 1, 4],
          },
          {
            name: "烤面包",
            t: 6,
            icon: 13,
            auto: true,
            need: [2],
          },
        ],
        hint: "怎样才能让烤箱早点开始工作？取牛奶和洗苹果都能放在这段时间吗？",
        ex: "揉面后立即烤面包。取牛奶和洗苹果共 4 分钟，在烤面包的 6 分钟内可以完成。最后装篮，最短用时 3 ＋ 6 ＋ 2 ＝ 11 分钟。",
        opt: 11,
        best: [2, 4, 0, 1, 3],
        machine: "烤箱",
      },
      {
        kind: 0,
        voice: "p05",
        title: "曲奇礼盒",
        q: "做饼坯、摆烤盘、烤饼干要按顺序。饼干烤好、纸盒折好再装盒。怎样最快？",
        tasks: [
          {
            name: "折纸盒",
            t: 3,
            icon: 35,
            auto: false,
            need: [],
          },
          {
            name: "做饼坯",
            t: 2,
            icon: 12,
            auto: false,
            need: [],
          },
          {
            name: "烤饼干",
            t: 5,
            icon: 13,
            auto: true,
            need: [3],
          },
          {
            name: "摆烤盘",
            t: 1,
            icon: 14,
            auto: false,
            need: [1],
          },
          {
            name: "装盒",
            t: 1,
            icon: 38,
            auto: false,
            need: [0, 2],
          },
        ],
        hint: "做饼坯和摆烤盘都要在烘烤前完成。哪一步可以留给烤箱工作的时间？",
        ex: "按顺序做饼坯、摆烤盘、烤饼干，一共 8 分钟。烤饼干时就能折好纸盒，再装盒 1 分钟，一共 9 分钟。",
        opt: 9,
        best: [1, 3, 2, 0, 4],
        machine: "烤箱",
      },
      {
        kind: 0,
        voice: "p06",
        title: "营养早餐",
        q: "装笼后蒸包子，洗完水果拌沙拉。包子和沙拉都做好再装盘。怎样最快？",
        tasks: [
          {
            name: "拌沙拉",
            t: 3,
            icon: 8,
            auto: false,
            need: [4],
          },
          {
            name: "蒸包子",
            t: 4,
            icon: 16,
            auto: true,
            need: [3],
          },
          {
            name: "装盘",
            t: 1,
            icon: 17,
            auto: false,
            need: [0, 1],
          },
          {
            name: "装笼",
            t: 2,
            icon: 12,
            auto: false,
            need: [],
          },
          {
            name: "洗水果",
            t: 2,
            icon: 9,
            auto: false,
            need: [],
          },
        ],
        hint: "两条线都要考虑。先让蒸锅工作，算算准备沙拉还要花多久。",
        ex: "先用 2 分钟装笼。蒸包子要 4 分钟，洗水果和拌沙拉共 5 分钟。两边同时开始，5 分钟后才能装盘。最少用 2 ＋ 5 ＋ 1 ＝ 8 分钟。",
        opt: 8,
        best: [3, 1, 4, 0, 2],
        machine: "蒸锅",
      },
      {
        kind: 1,
        voice: "p07",
        title: "双面小饼",
        q: "2 张饼都要烙两面，每面 2 分钟。一锅最多放 2 张，怎样烙最快？",
        tasks: [
          {
            name: "1号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "2号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
        ],
        hint: "一张饼有两面，同一轮不能同时烙它的两面。每一轮都可以放两张。",
        ex: "2 张饼共有 4 个面，每轮最多烙 2 个面，至少要 2 轮。每轮 2 分钟，最快 2 × 2 ＝ 4 分钟。",
        opt: 4,
        best: [
          [0, 1],
          [0, 1],
        ],
        cap: 2,
        minutes: 2,
      },
      {
        kind: 1,
        voice: "p08",
        title: "三张烙饼",
        q: "3 张饼都要烙两面，每面 3 分钟。一锅最多放 2 张，怎样烙最快？",
        tasks: [
          {
            name: "1号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "2号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "3号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
        ],
        hint: "先烙 1 号和 2 号的正面。第二轮让其中一张先休息，换 3 号上锅。",
        ex: "3 张饼共有 6 个面，每轮最多烙 2 个面，至少要 3 轮。每轮 3 分钟，最快 3 × 3 ＝ 9 分钟。",
        opt: 9,
        best: [
          [0, 1],
          [0, 2],
          [1, 2],
        ],
        cap: 2,
        minutes: 3,
      },
      {
        kind: 1,
        voice: "p09",
        title: "四张葱饼",
        q: "4 张饼都要烙两面，每面 2 分钟。一锅最多放 2 张，怎样烙最快？",
        tasks: [
          {
            name: "1号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "2号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "3号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "4号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
        ],
        hint: "先数一共要烙几个面。只要每轮都放满两张，就没有空位被浪费。",
        ex: "4 张饼共有 8 个面，每轮最多烙 2 个面，至少要 4 轮。每轮 2 分钟，最快 4 × 2 ＝ 8 分钟。",
        opt: 8,
        best: [
          [0, 1],
          [0, 1],
          [2, 3],
          [2, 3],
        ],
        cap: 2,
        minutes: 2,
      },
      {
        kind: 1,
        voice: "p10",
        title: "五张麦饼",
        q: "5 张饼都要烙两面，每面 3 分钟。一锅最多放 2 张，怎样烙最快？",
        tasks: [
          {
            name: "1号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "2号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "3号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "4号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "5号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
        ],
        hint: "先烙完两张，再把剩下的三张交替着烙，试试能不能每轮都放满。",
        ex: "5 张饼共有 10 个面，每轮最多烙 2 个面，至少要 5 轮。每轮 3 分钟，最快 5 × 3 ＝ 15 分钟。",
        opt: 15,
        best: [
          [0, 1],
          [0, 1],
          [2, 3],
          [2, 4],
          [3, 4],
        ],
        cap: 2,
        minutes: 3,
      },
      {
        kind: 1,
        voice: "p11",
        title: "换上大锅",
        q: "4 张饼都要烙两面，每面 2 分钟。一锅最多放 3 张，怎样烙最快？",
        tasks: [
          {
            name: "1号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "2号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "3号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "4号饼",
            t: 2,
            icon: 23,
            auto: false,
            need: [],
          },
        ],
        hint: "第二轮可以给两张翻面，同时加入新的一张。最后一轮可以不放满。",
        ex: "4 张饼共有 8 个面，每轮最多烙 3 个面，至少要 3 轮。每轮 2 分钟，最快 3 × 2 ＝ 6 分钟。",
        opt: 6,
        best: [
          [0, 1, 2],
          [0, 1, 3],
          [2, 3],
        ],
        cap: 3,
        minutes: 2,
      },
      {
        kind: 1,
        voice: "p12",
        title: "早餐摊挑战",
        q: "6 张饼都要烙两面，每面 3 分钟。一锅最多放 3 张，怎样烙最快？",
        tasks: [
          {
            name: "1号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "2号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "3号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "4号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "5号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
          {
            name: "6号饼",
            t: 3,
            icon: 23,
            auto: false,
            need: [],
          },
        ],
        hint: "想一想怎样分组。每组三张，先一起烙正面，再一起翻过来。",
        ex: "6 张饼共有 12 个面，每轮最多烙 3 个面，至少要 4 轮。每轮 3 分钟，最快 4 × 3 ＝ 12 分钟。",
        opt: 12,
        best: [
          [0, 1, 2],
          [0, 1, 2],
          [3, 4, 5],
          [3, 4, 5],
        ],
        cap: 3,
        minutes: 3,
      },
      {
        kind: 2,
        voice: "p13",
        title: "排队接水",
        q: "大家同时来接水，每次一人。等候和自己办事都计时。怎样排队让总和最小？",
        tasks: [
          {
            name: "小猫",
            t: 4,
            icon: 24,
            auto: false,
            need: [],
          },
          {
            name: "小兔",
            t: 1,
            icon: 25,
            auto: false,
            need: [],
          },
          {
            name: "小狗",
            t: 3,
            icon: 26,
            auto: false,
            need: [],
          },
        ],
        hint: "排在前面的人用时越长，后面的人就要多等越久。试着让用时短的先来。",
        ex: "把用时短的排在前面，能让后面的人少等。将每位伙伴的完成时刻相加，1 ＋ 4 ＋ 8 ＝ 13 分钟。",
        opt: 13,
        best: [1, 2, 0],
      },
      {
        kind: 2,
        voice: "p14",
        title: "图书借阅",
        q: "大家同时来借书，每次一人。等候和自己办事都计时。怎样排队让总和最小？",
        tasks: [
          {
            name: "小鸭",
            t: 6,
            icon: 29,
            auto: false,
            need: [],
          },
          {
            name: "小熊",
            t: 2,
            icon: 27,
            auto: false,
            need: [],
          },
          {
            name: "小兔",
            t: 4,
            icon: 25,
            auto: false,
            need: [],
          },
        ],
        hint: "排在前面的人用时越长，后面的人就要多等越久。试着让用时短的先来。",
        ex: "把用时短的排在前面，能让后面的人少等。将每位伙伴的完成时刻相加，2 ＋ 6 ＋ 12 ＝ 20 分钟。",
        opt: 20,
        best: [1, 2, 0],
      },
      {
        kind: 2,
        voice: "p15",
        title: "美术打印",
        q: "大家同时来打印，每次一人。等候和自己办事都计时。怎样排队让总和最小？",
        tasks: [
          {
            name: "小猫",
            t: 3,
            icon: 24,
            auto: false,
            need: [],
          },
          {
            name: "小狗",
            t: 5,
            icon: 26,
            auto: false,
            need: [],
          },
          {
            name: "小熊",
            t: 1,
            icon: 27,
            auto: false,
            need: [],
          },
          {
            name: "熊猫",
            t: 2,
            icon: 28,
            auto: false,
            need: [],
          },
        ],
        hint: "排在前面的人用时越长，后面的人就要多等越久。试着让用时短的先来。",
        ex: "把用时短的排在前面，能让后面的人少等。将每位伙伴的完成时刻相加，1 ＋ 3 ＋ 6 ＋ 11 ＝ 21 分钟。",
        opt: 21,
        best: [2, 3, 0, 1],
      },
      {
        kind: 2,
        voice: "p16",
        title: "给花浇水",
        q: "大家同时来用水管浇花，每次一人。等候和自己办事都计时。怎样排队让总和最小？",
        tasks: [
          {
            name: "小兔",
            t: 5,
            icon: 25,
            auto: false,
            need: [],
          },
          {
            name: "小鸭",
            t: 2,
            icon: 29,
            auto: false,
            need: [],
          },
          {
            name: "小猫",
            t: 4,
            icon: 24,
            auto: false,
            need: [],
          },
          {
            name: "小熊",
            t: 2,
            icon: 27,
            auto: false,
            need: [],
          },
        ],
        hint: "排在前面的人用时越长，后面的人就要多等越久。试着让用时短的先来。",
        ex: "把用时短的排在前面，能让后面的人少等。用时相同的可以互换。将每位伙伴的完成时刻相加，2 ＋ 4 ＋ 8 ＋ 13 ＝ 27 分钟。",
        opt: 27,
        best: [1, 3, 2, 0],
      },
      {
        kind: 2,
        voice: "p17",
        title: "领取午餐",
        q: "大家同时来领餐，每次一人。等候和自己办事都计时。怎样排队让总和最小？",
        tasks: [
          {
            name: "熊猫",
            t: 3,
            icon: 28,
            auto: false,
            need: [],
          },
          {
            name: "小熊",
            t: 1,
            icon: 27,
            auto: false,
            need: [],
          },
          {
            name: "小鸭",
            t: 5,
            icon: 29,
            auto: false,
            need: [],
          },
          {
            name: "小猫",
            t: 2,
            icon: 24,
            auto: false,
            need: [],
          },
          {
            name: "小兔",
            t: 4,
            icon: 25,
            auto: false,
            need: [],
          },
        ],
        hint: "排在前面的人用时越长，后面的人就要多等越久。试着让用时短的先来。",
        ex: "把用时短的排在前面，能让后面的人少等。将每位伙伴的完成时刻相加，1 ＋ 3 ＋ 6 ＋ 10 ＋ 15 ＝ 35 分钟。",
        opt: 35,
        best: [1, 3, 0, 4, 2],
      },
      {
        kind: 2,
        voice: "p18",
        title: "校庆照片",
        q: "大家同时来拍单人照，每次一人。等候和自己办事都计时。怎样排队让总和最小？",
        tasks: [
          {
            name: "小狗",
            t: 4,
            icon: 26,
            auto: false,
            need: [],
          },
          {
            name: "小兔",
            t: 2,
            icon: 25,
            auto: false,
            need: [],
          },
          {
            name: "小猫",
            t: 4,
            icon: 24,
            auto: false,
            need: [],
          },
          {
            name: "熊猫",
            t: 3,
            icon: 28,
            auto: false,
            need: [],
          },
          {
            name: "小鸭",
            t: 1,
            icon: 29,
            auto: false,
            need: [],
          },
        ],
        hint: "排在前面的人用时越长，后面的人就要多等越久。试着让用时短的先来。",
        ex: "把用时短的排在前面，能让后面的人少等。用时相同的可以互换。将每位伙伴的完成时刻相加，1 ＋ 3 ＋ 6 ＋ 10 ＋ 14 ＝ 34 分钟。",
        opt: 34,
        best: [4, 1, 3, 0, 2],
      },
      {
        kind: 3,
        voice: "p19",
        title: "教室值日",
        q: "小猫和小兔一起完成任务。每项只交给一人，怎样分工最快？",
        tasks: [
          {
            name: "擦黑板",
            t: 2,
            icon: 40,
            auto: false,
            need: [],
          },
          {
            name: "浇花",
            t: 3,
            icon: 30,
            auto: false,
            need: [],
          },
          {
            name: "扫地",
            t: 5,
            icon: 32,
            auto: false,
            need: [],
          },
        ],
        hint: "所有任务共需 10 分钟。先试着把任务分成两组，让两边的用时尽量接近。",
        ex: "总工作量是 10 分钟。平均分成两份，每人用 5 分钟。两人同时开始，分别用 5 和 5 分钟就能做完，所以最短用时是 5 分钟。",
        opt: 5,
        best: [0, 0, 1],
      },
      {
        kind: 3,
        voice: "p20",
        title: "布置教室",
        q: "小猫和小兔一起布置教室。每项只交给一人，怎样分工最快？",
        tasks: [
          {
            name: "摆桌椅",
            t: 6,
            icon: 41,
            auto: false,
            need: [],
          },
          {
            name: "插花",
            t: 3,
            icon: 34,
            auto: false,
            need: [],
          },
          {
            name: "挂彩旗",
            t: 4,
            icon: 37,
            auto: false,
            need: [],
          },
          {
            name: "吹气球",
            t: 5,
            icon: 36,
            auto: false,
            need: [],
          },
        ],
        hint: "所有任务共需 18 分钟。先试着把任务分成两组，让两边的用时尽量接近。",
        ex: "总工作量是 18 分钟。平均分成两份，每人用 9 分钟。两人同时开始，分别用 9 和 9 分钟就能做完，所以最短用时是 9 分钟。",
        opt: 9,
        best: [0, 0, 1, 1],
      },
      {
        kind: 3,
        voice: "p21",
        title: "整理书角",
        q: "小猫和小兔一起整理书角。每项只交给一人，怎样分工最快？",
        tasks: [
          {
            name: "理图书",
            t: 7,
            icon: 33,
            auto: false,
            need: [],
          },
          {
            name: "擦窗户",
            t: 4,
            icon: 31,
            auto: false,
            need: [],
          },
          {
            name: "贴标签",
            t: 3,
            icon: 38,
            auto: false,
            need: [],
          },
          {
            name: "叠纸箱",
            t: 5,
            icon: 35,
            auto: false,
            need: [],
          },
        ],
        hint: "所有任务共需 19 分钟。先试着把任务分成两组，让两边的用时尽量接近。",
        ex: "总工作量是 19 分钟。时间按整分钟算，至少有一人要用 10 分钟。两人同时开始，分别用 9 和 10 分钟就能做完，所以最短用时是 10 分钟。",
        opt: 10,
        best: [0, 1, 0, 1],
      },
      {
        kind: 3,
        voice: "p22",
        title: "画展开幕",
        q: "小猫和小兔一起完成任务。每项只交给一人，怎样分工最快？",
        tasks: [
          {
            name: "画海报",
            t: 8,
            icon: 39,
            auto: false,
            need: [],
          },
          {
            name: "摆桌子",
            t: 4,
            icon: 41,
            auto: false,
            need: [],
          },
          {
            name: "挂彩旗",
            t: 3,
            icon: 37,
            auto: false,
            need: [],
          },
          {
            name: "搬纸箱",
            t: 2,
            icon: 35,
            auto: false,
            need: [],
          },
          {
            name: "插花",
            t: 5,
            icon: 34,
            auto: false,
            need: [],
          },
        ],
        hint: "所有任务共需 22 分钟。先试着把任务分成两组，让两边的用时尽量接近。",
        ex: "总工作量是 22 分钟。平均分成两份，每人用 11 分钟。两人同时开始，分别用 11 和 11 分钟就能做完，所以最短用时是 11 分钟。",
        opt: 11,
        best: [0, 1, 0, 1, 1],
      },
      {
        kind: 3,
        voice: "p23",
        title: "春游准备",
        q: "小猫和小兔一起完成任务。每项只交给一人，怎样分工最快？",
        tasks: [
          {
            name: "理背包",
            t: 3,
            icon: 43,
            auto: false,
            need: [],
          },
          {
            name: "装水",
            t: 2,
            icon: 46,
            auto: false,
            need: [],
          },
          {
            name: "洗水果",
            t: 5,
            icon: 9,
            auto: false,
            need: [],
          },
          {
            name: "做餐点",
            t: 7,
            icon: 44,
            auto: false,
            need: [],
          },
          {
            name: "理餐篮",
            t: 4,
            icon: 45,
            auto: false,
            need: [],
          },
        ],
        hint: "所有任务共需 21 分钟。先试着把任务分成两组，让两边的用时尽量接近。",
        ex: "总工作量是 21 分钟。时间按整分钟算，至少有一人要用 11 分钟。两人同时开始，分别用 10 和 11 分钟就能做完，所以最短用时是 11 分钟。",
        opt: 11,
        best: [0, 0, 0, 1, 1],
      },
      {
        kind: 3,
        voice: "p24",
        title: "校园志愿日",
        q: "小猫和小兔一起完成任务。每项只交给一人，怎样分工最快？",
        tasks: [
          {
            name: "护花坛",
            t: 9,
            icon: 47,
            auto: false,
            need: [],
          },
          {
            name: "擦窗户",
            t: 6,
            icon: 31,
            auto: false,
            need: [],
          },
          {
            name: "搬书",
            t: 4,
            icon: 33,
            auto: false,
            need: [],
          },
          {
            name: "扫院子",
            t: 3,
            icon: 32,
            auto: false,
            need: [],
          },
          {
            name: "挂彩旗",
            t: 4,
            icon: 37,
            auto: false,
            need: [],
          },
        ],
        hint: "所有任务共需 26 分钟。先试着把任务分成两组，让两边的用时尽量接近。",
        ex: "总工作量是 26 分钟。平均分成两份，每人用 13 分钟。两人同时开始，分别用 13 和 13 分钟就能做完，所以最短用时是 13 分钟。",
        opt: 13,
        best: [0, 1, 0, 1, 1],
      },
    ],
    N = {
      scene0: "art/95d80c69a846.webp",
      narrow: "art/12dde09e9de6.webp",
      scene1: "art/40759253a727.webp",
      scene2: "art/b6b023b9e7f1.webp",
      scene3: "art/ee13a2bc4a92.webp",
      item0: "art/bd15a227bd0a.webp",
      item1: "art/ff4e5678de11.webp",
      item2: "art/ff333bc07e06.webp",
      item3: "art/e03678017e1b.webp",
      item4: "art/00c479860e2f.webp",
      item5: "art/3a5ff38dea0f.webp",
      item6: "art/b18b5ee237c5.webp",
      item7: "art/8e5601ccb12e.webp",
      item8: "art/06a6ac28f21c.webp",
      item9: "art/181f0c190427.webp",
      item10: "art/eafd96db88c5.webp",
      item11: "art/7b85629962ae.webp",
      item12: "art/525844c8ab61.webp",
      item13: "art/e6d10eaad4c0.webp",
      item14: "art/47f2dbfc5162.webp",
      item15: "art/021c6085d748.webp",
      item16: "art/e6990eb068c0.webp",
      item17: "art/836034c9f740.webp",
      item18: "art/ba857e1647d1.webp",
      item19: "art/ea6940c4c56f.webp",
      item20: "art/317b4aef251d.webp",
      item21: "art/0e3bac0a5798.webp",
      item22: "art/6d750610d6d0.webp",
      item23: "art/189d8936468a.webp",
      item24: "art/474304fe18be.webp",
      item25: "art/94a7d3d5b36b.webp",
      item26: "art/0f2802187d24.webp",
      item27: "art/ea5d2fdc05fe.webp",
      item28: "art/bedbde18fe12.webp",
      item29: "art/b302b8f830dc.webp",
      item30: "art/7a83b6a86579.webp",
      item31: "art/be849a67d618.webp",
      item32: "art/78e547e76036.webp",
      item33: "art/f6f2533f26e1.webp",
      item34: "art/2df1ad144162.webp",
      item35: "art/e17627a6e972.webp",
      item36: "art/bb2ff11d4483.webp",
      item37: "art/6a9e715f01b8.webp",
      item38: "art/4b78f968ba93.webp",
      item39: "art/9c8ce55e6106.webp",
      item40: "art/fe3ee3267a2a.webp",
      item41: "art/dcebd0c9751d.webp",
      item42: "art/a5840755ba4e.webp",
      item43: "art/c95c5296c1ba.webp",
      item44: "art/2660a8b4a244.webp",
      item45: "art/e9d0f89bd0fb.webp",
      item46: "art/d00c768ab44a.webp",
      item47: "art/1e02fe2bb495.webp",
    },
    ce = {
      p01: "audio/12a4296d4892.mp3",
      p02: "audio/eeed0e58e03a.mp3",
      p03: "audio/26293ce7dfa5.mp3",
      p04: "audio/1149ad3f57c1.mp3",
      p05: "audio/4b2eba20f57a.mp3",
      p06: "audio/ce7a68001e45.mp3",
      p07: "audio/ec3df2bc240f.mp3",
      p08: "audio/5fc8ce3a049a.mp3",
      p09: "audio/ef9760390715.mp3",
      p10: "audio/0dde919c1c4d.mp3",
      p11: "audio/c8fc053579a3.mp3",
      p12: "audio/30c33d0da445.mp3",
      p13: "audio/6e026e7015de.mp3",
      p14: "audio/2e7e4838fbdf.mp3",
      p15: "audio/2abb33cee4e4.mp3",
      p16: "audio/2ac458ccb7dc.mp3",
      p17: "audio/2f1f56275ec5.mp3",
      p18: "audio/8c066dbdbe8e.mp3",
      p19: "audio/a141a276b121.mp3",
      p20: "audio/c1fb70162727.mp3",
      p21: "audio/812ee01280cc.mp3",
      p22: "audio/e9966d02bb57.mp3",
      p23: "audio/b40d3e57fd03.mp3",
      p24: "audio/48190db06bb3.mp3",
    };
  function I(e) {
    return "./" + e;
  }
  const re = {
      grid: '<g fill="currentColor" stroke-width="0"><rect x="2" y="2" width="9" height="9" rx="2.5"/><rect x="13" y="2" width="9" height="9" rx="2.5"/><rect x="2" y="13" width="9" height="9" rx="2.5"/><rect x="13" y="13" width="9" height="9" rx="2.5"/></g>',
      help: '<path d="M7 8a5 5 0 1 1 8 4q-3 1-3 4m0 4v.1" stroke-width="3.3"/>',
      audio: '<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="M15 8q4 4 0 8M18 4q8 8 0 16"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2.5" fill="currentColor"/>',
      reset: '<path d="M4 5v6h6M4 11a8.5 8.5 0 1 1 1.3 6"/>',
      undo: '<path d="m9 5-6 6 6 6M4 11h10q7 0 7 8"/>',
      bulb: '<path d="M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8Z" fill="#ffc742" stroke="#9e570b"/><path d="M10 19h4m-3 3h2" stroke="#874518"/><path d="M8 8q.3-2.6 3-3" stroke="white"/>',
      play: '<path d="M6 4 20 12 6 20Z" fill="currentColor"/>',
      pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
      list: '<rect x="4" y="4" width="16" height="18" rx="3" fill="#ffefb1"/><rect x="8" y="2" width="8" height="5" rx="2" fill="#ffbf46"/><path d="M8 12h8m-8 5h5"/>',
      plan: '<rect x="2" y="4" width="20" height="17" rx="3" fill="#f0fff6"/><path d="M2 9h20M7 2v4m10-4v4M7 13h4m0 4h6" />',
      check: '<path d="m4 12 5 5 11-11" stroke-width="3.3"/>',
      close: '<path d="m5 5 14 14M5 19 19 5"/>',
      hand: '<path d="M9 12V5a1.7 1.7 0 0 1 3.4 0v6m0-1a1.7 1.7 0 0 1 3.4 0v2m0-1a1.7 1.7 0 0 1 3.4 0v2m0-1a1.5 1.5 0 0 1 3 0v3c0 8-10 9-13 5l-5-6q-.8-2.4 1.8-2l3 2v-2M4 4l1.5 1.5M10 0v.4M2 9h2" stroke-width="1.8"/>',
      next: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
      prev: '<path d="M20 12H5m6-6-6 6 6 6"/>',
      star: '<path d="m12 2 3.1 6.4 7 1-5.1 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1Z" fill="#ffbf26" stroke="#cb750a" stroke-width="1.6"/>',
      lock: '<rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
      user: '<circle cx="12" cy="7" r="4" fill="currentColor"/><path d="M4 21a8 8 0 0 1 16 0Z" fill="currentColor"/>',
      auto: '<path d="M14 2 4 14h7L9 22 21 10h-8Z" fill="currentColor" stroke-width="1.7"/>',
    },
    m = (e) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${re[e]}</svg>`;
  document.querySelectorAll("[data-icon]").forEach((e) => (e.outerHTML = m(e.dataset.icon)));
  const L = (e) => `<img draggable="false" alt="" src="${I(N["item" + e])}">`,
    U = (e) => ("0" + e).slice(-2),
    Z = (e) => e.reduce((t, a) => t + a, 0),
    F = ["巧用时间", "烙饼小铺", "排队有方", "分工合作"],
    q = ["小猫", "小兔"],
    H = [
      "按开工顺序点任务卡。你一次只能做一件事。带闪电的任务由电器自动完成，你可以接着做别的事。锁住的卡片会告诉你要先做什么。",
      "选几张饼，再点“烙一轮”。一张饼每轮只能烙一面，下次选它就会自动翻面。锅可以不放满，也可以每轮换饼。所有饼都烙完两面才算完成。",
      "按顺序点头像，大家从同一时刻开始等。每个人的用时等于之前所有人用的时间，加上自己办事的时间。把每个人的用时加起来，越少越好。",
      "先选小猫或小兔，再点卡片分配任务。两人同时开始，每人一次只做一件事，每项不能拆开做。想改派任务时，先换人，再点已经分配过的卡片。两人都完成才结束，所以要看用时较长的一方。",
    ],
    le = () => ({
      moves: [],
      past: [],
      pan: [],
      worker: 0,
      done: false,
      miss: 0,
    });
  let b = {
    at: 0,
    music: true,
    states: R.map(le),
  };
  const O = "teaPlanner.math.v1",
    y = () => R[b.at],
    w = () => b.states[b.at],
    Y = () => b.states.filter((e) => e.done).length;
  function A() {
    try {
      localStorage.setItem(O, JSON.stringify(b));
    } catch {}
  }
  function E(e, t) {
    const { tasks: a, kind: i } = e,
      n = [],
      c = [0, 0],
      s = a.map(() => 0);
    let r = 0,
      d = 0;
    if (i === 0) {
      const p = [];
      let h = 0;
      for (const l of t) {
        const u = a[l],
          f = Math.max(h, ...u.need.map((Q) => p[Q])),
          x = (p[l] = f + u.t);
        n.push({
          i: l,
          lane: +u.auto,
          start: f,
          end: x,
        });
        h = u.auto ? f : x;
        d = Math.max(x, d);
      }
      r = d;
    } else if (i === 1) {
      for (const p of t) {
        for (const [h, l] of p.entries())
          n.push({
            i: l,
            lane: h,
            start: d,
            end: d + e.minutes,
            face: s[l]++,
          });
        d += e.minutes;
      }
      r = d;
    } else if (i === 2)
      for (const p of t) {
        const h = d;
        d += a[p].t;
        r += d;
        n.push({
          i: p,
          lane: 0,
          start: h,
          end: d,
        });
      }
    else {
      for (const [p, h] of t) {
        const l = c[h];
        c[h] += a[p].t;
        n.push({
          i: p,
          lane: h,
          start: l,
          end: c[h],
        });
      }
      r = d = Math.max(...c);
    }
    return {
      blocks: n,
      totals: c,
      faced: s,
      value: r,
      span: d,
      complete: i === 1 ? s.every((p) => p === 2) : t.length === a.length,
    };
  }
  function de() {
    try {
      const e = JSON.parse(localStorage.getItem(O));
      if (!Number.isInteger(e.at) || !R[e.at] || e.states.length !== 24) return;
      e.states.forEach((t, a) => {
        if (
          !Array.isArray(t.past) ||
          !Array.isArray(t.pan) ||
          !Array.isArray(t.moves) ||
          ![0, 1].includes(t.worker) ||
          !Number.isInteger(t.miss)
        )
          throw Error();
        const i = R[a],
          n = new Set(),
          c = (s) => Number.isInteger(s) && i.tasks[s];
        if (i.kind === 1) {
          for (const s of [...t.moves, t.pan])
            if (!Array.isArray(s) || s.length > i.cap || s.length !== new Set(s).size || !s.every(c))
              throw Error();
          if (E(i, t.moves.concat([t.pan])).faced.some((s) => s > 2)) throw Error();
        } else
          for (const s of t.moves) {
            const r = i.kind === 3 ? s[0] : s;
            if (
              !c(r) ||
              n.has(r) ||
              (i.kind === 3 && ![0, 1].includes(s[1])) ||
              i.tasks[r].need.some((d) => !n.has(d))
            )
              throw Error();
            n.add(r);
          }
      });
      b = e;
    } catch {}
  }
  de();
  let X = "",
    g = null,
    v = null,
    B,
    T,
    P;
  function M(e) {
    const t = getById("announce");
    clearTimeout(B);
    t.textContent = e;
    t.hidden = false;
    B = setTimeout(() => (t.hidden = true), 2200);
  }
  function k(e) {
    if (!b.music) return;
    g == null || g.pause();
    const t = (g = new Audio(I("audio/fx/" + e + ".mp3")));
    t.volume = v ? 0.25 : 0.8;
    t.play().catch(() => {});
  }
  function D() {
    getById("hear").innerHTML = m(v ? "stop" : "audio") + "<span>" + (v ? "停止" : "听题") + "</span>";
    getById("hear").setAttribute("aria-label", v ? "停止朗读" : "听题");
  }
  function J() {
    v == null || v.pause();
    v = null;
    D();
  }
  getById("hear").onclick = () => {
    if (v) return J();
    g == null || g.pause();
    const e = (v = new Audio(I(ce[y().voice])));
    D();
    e.onended = () => {
      v === e && J();
    };
    e.play().catch(() => {
      v === e && (J(), M("朗读未能播放，请检查音频文件"));
    });
  };
  function $() {
    getById("sound").setAttribute("aria-pressed", b.music);
    getById("sound").innerHTML = m(b.music ? "audio" : "mute");
    getById("sound").title = b.music ? "关闭音效" : "开启音效";
  }
  getById("sound").onclick = () => {
    b.music = !b.music;
    A();
    $();
    b.music || g == null || g.pause();
    k("tap");
    M(b.music ? "音效已开启" : "音效已关闭，仍可听题");
  };
  function _() {
    const e = y(),
      t = e.kind || innerWidth > 740 ? "scene" + e.kind : "narrow";
    t !== X && ((X = t), (getById("back").src = I(N[t])));
  }
  window.addEventListener("resize", _);
  function ee() {
    const e = y(),
      t = e.kind;
    _();
    $();
    D();
    getById("game").dataset.kind = t;
    getById("title").textContent = e.title;
    getById("number").textContent = "第 " + U(b.at + 1) + " 关";
    getById("question").textContent = e.q;
    getById("basketLabel").textContent = ["任务卡", "选饼上锅", "排队顺序", "分配任务"][t];
    getById("boardLabel").textContent = ["我的时间表", "烙饼记录", "完成时间", "分工表"][t];
    getById("timeLabel").textContent = t === 2 ? "总和" : "用时";
    getById("cards").style.setProperty("--n", e.tasks.length);
    getById("cards").dataset.n = e.tasks.length;
    getById("cards").innerHTML = e.tasks
      .map(
        (a, i) =>
          `<button class="task c${i}" data-i="${i}"><span class="badge"></span><span class="pict">${L(a.icon)}</span><strong>${a.name}</strong><small></small></button>`,
      )
      .join("");
    document.querySelectorAll(".task").forEach((a, i) => (a.onclick = () => ue(i)));
    S();
  }
  const G = (e) => y().tasks[e].need.filter((t) => !w().moves.includes(t)),
    te = (e) =>
      "请先安排" +
      G(e)
        .map((t) => y().tasks[t].name)
        .join("、"),
    C = (e, t) => (e.kind === 1 ? t.i + 1 + "号" + (t.face ? "反面" : "正面") : e.tasks[t.i].name);
  function pe(e) {
    const t = y(),
      a = t.kind,
      i = w(),
      n = i.moves;
    document.querySelectorAll(".task").forEach((s, r) => {
      const d = t.tasks[r],
        p = e.blocks.find((j) => j.i === r),
        h = e.blocks.indexOf(p),
        l = a === 1 && i.pan.includes(r),
        u = a === 1 ? e.faced[r] === 2 : !!p,
        f = a === 0 && G(r).length;
      s.classList.toggle("used", u);
      s.classList.toggle("chosen", l);
      s.classList.toggle("locked", !!f);
      s.classList.toggle("automatic", d.auto && !u);
      s.classList.toggle("reverse", a === 1 && e.faced[r] === 1);
      const x = u
        ? a === 1 || a === 3
          ? m("check")
          : h + 1
        : l
          ? m("check")
          : f
            ? m("lock")
            : d.auto
              ? m("auto")
              : "";
      s.querySelector(".badge").innerHTML = x;
      let Q =
        a === 1
          ? u
            ? "完成"
            : e.faced[r]
              ? "烙反面"
              : "烙正面"
          : a === 3 && u
            ? q[p.lane]
            : `<b>${d.t}</b> 分钟`;
      s.querySelector("small").innerHTML = Q;
      s.setAttribute(
        "aria-label",
        d.name +
          "，" +
          s.querySelector("small").textContent +
          (f ? "，" + te(r) : d.auto ? "，自动" : "") +
          (u ? "，已安排" : ""),
      );
      a === 1 && s.setAttribute("aria-pressed", l);
    });
    const c = a === 1 ? e.faced.filter((s) => s === 2).length : n.length;
    getById("meter").innerHTML =
      a === 0
        ? `<span class="autoLabel">${m("auto")}${t.tasks.find((s) => s.auto).name}时可做别的事</span>`
        : a === 1
          ? "已烙好 " + c + " / " + t.tasks.length + " 张"
          : (a === 2 ? "已排" : "已分配") + " " + c + " / " + t.tasks.length;
  }
  function S(e = "") {
    const t = y(),
      a = w(),
      i = t.kind,
      n = E(t, a.moves),
      c = a.moves;
    getById("value").textContent = n.value;
    getById("undo").disabled = getById("reset").disabled = !c.length && !a.pan.length;
    getById("play").disabled = !c.length;
    getById("submit").classList.toggle("ready", n.complete);
    pe(n);
    let s = [
      "按先后顺序点卡片，安排每件事",
      "选好饼，再点“烙一轮”",
      "按先后顺序点头像，安排队伍",
      "先选下面的小伙伴，再点任务卡",
    ][i];
    if (i === 0) {
      const r = n.blocks[n.blocks.length - 1];
      r && (s = r.lane ? "电器在工作，接着安排手头的事吧" : t.tasks[r.i].name + "已安排，下一步做什么？");
      getById("draft").innerHTML = ae(t, n, true);
    } else
      i === 1
        ? ((getById("draft").innerHTML = me(t, a, n)),
          (getById("cook").onclick = fe),
          a.pan.length
            ? (s = "本轮已选 " + a.pan.length + " 张，最多放 " + t.cap + " 张")
            : c.length && (s = "点烙过一面的饼，下一轮自动翻面"))
        : i === 2
          ? ((getById("draft").innerHTML = be(t, n)),
            c.length && (s = "算一算，每个人从到达到完成用了多久？"))
          : ((getById("draft").innerHTML = he(t, n, a.worker)),
            document.querySelectorAll("[data-worker]").forEach(
              (r) =>
                (r.onclick = () => {
                  a.worker = +r.dataset.worker;
                  A();
                  k("tap");
                  S("现在给" + q[a.worker] + "分配任务");
                  document.querySelector('[data-worker="' + a.worker + '"]').focus({
                    preventScroll: true,
                  });
                }),
            ),
            c.length && (s = "正在给" + q[a.worker] + "分配任务，点另一行可换人"));
    getById("draft")
      .querySelectorAll("[data-at]")
      .forEach((r) => (r.onclick = () => M(r.getAttribute("aria-label"))));
    n.complete && (s = "方案已排好，点“检查方案”看看吧！");
    getById("guide").className = e ? "alert" : n.complete ? "all" : "";
    getById("guide").innerHTML = m(n.complete && !e ? "check" : "hand") + "<span>" + (e || s) + "</span>";
  }
  function ue(e) {
    const t = y(),
      a = w(),
      i = t.kind,
      n = E(t, a.moves);
    if (i === 1) {
      if (n.faced[e] === 2) {
        M("这张饼的两面都烙好啦");
        return;
      }
      const c = a.pan.indexOf(e);
      if (c >= 0) a.pan.splice(c, 1);
      else if (a.pan.length < t.cap) a.pan.push(e);
      else {
        M("锅已经满了，点“烙一轮”吧");
        return;
      }
      k(c >= 0 ? "undo" : "place");
    } else {
      const c = n.blocks.find((s) => s.i === e);
      if (c) {
        if (i === 3 && a.worker !== c.lane) {
          const s = a.moves.findIndex((r) => r[0] === e);
          a.past.push(a.moves.slice());
          a.moves.splice(s, 1);
          a.moves.push([e, a.worker]);
          A();
          k("place");
          S();
          return;
        }
        M(t.tasks[e].name + "已安排在第 " + c.start + " 到 " + c.end + " 分钟");
        return;
      }
      if (i === 0 && G(e).length) {
        S(te(e));
        k("tap");
        return;
      }
      i === 3 && a.past.push(a.moves.slice());
      a.moves.push(i === 3 ? [e, a.worker] : e);
      k("place");
    }
    A();
    S();
  }
  function fe() {
    const e = w();
    if (!e.pan.length) return M("先点上方的饼，选好再烙");
    e.moves.push(e.pan);
    e.pan = [];
    A();
    k("flip");
    S();
  }
  getById("undo").onclick = () => {
    var t;
    const e = w();
    e.pan.length
      ? e.pan.pop()
      : y().kind === 3 && (t = e.past) != null && t.length
        ? (e.moves = e.past.pop())
        : e.moves.pop();
    k("undo");
    A();
    S();
  };
  function W() {
    const e = w();
    e.moves = [];
    e.past = [];
    e.pan = [];
    e.worker = 0;
    A();
    S();
  }
  getById("reset").onclick = () => {
    k("undo");
    W();
  };
  function ae(e, t, a = false) {
    const i = e.tasks,
      n = e.kind,
      c = a ? Z(i.map((l) => l.t)) : Math.max(1, t.span),
      s =
        n === 0
          ? ["我", e.machine]
          : n === 1
            ? Array.from(
                {
                  length: e.cap,
                },
                (l, u) => u + 1 + "号位",
              )
            : n === 2
              ? ["先后"]
              : q,
      r = c <= 10 ? 1 : c <= 12 ? 2 : c <= 19 ? 3 : c <= 30 ? 5 : 10,
      d = Array.from(
        {
          length: c + 1,
        },
        (l, u) => u,
      ).filter((l) => !l || l === c || (!(l % r) && c - l >= r * 0.65)),
      p = (l) => (l * 100) / c + "%",
      h = s
        .map(
          (
            l,
            u,
          ) => `<div class="lane lane${u}"><span>${n === 0 ? m(u ? "auto" : "user") : ""}${l}</span><div class="track" style="--cell:${p(1)}">
 ${t.blocks
   .filter((f) => f.lane === u)
   .map((f) => {
     const x = (f.end - f.start) / c;
     let Q = C(e, f);
     const j = Q + "　" + f.start + "～" + f.end + " 分钟";
     n === 1 ? (Q = f.i + 1 + (x < 0.124 ? "" : f.face ? "反" : "正")) : x < 0.195 && (Q = L(i[f.i].icon));
     return `<button data-at="${f.i}" class="unit c${f.i}" style="left:${p(f.start)};width:${p(f.end - f.start)}" aria-label="${j}" title="${j}">${Q}</button>`;
   })
   .join("")}
 ${t.blocks.length ? "" : "<em>" + (u ? "电器自动工作" : "点上方任务卡开始") + "</em>"}</div></div>`,
        )
        .join("");
    return `<div class="gantt"><div class="ruler"><span>分钟</span><div>${d.map((l) => `<b style="left:${p(l)}">${l}</b>`).join("")}</div></div>${h}${a ? "" : '<div class="needle"><i></i></div>'}</div>`;
  }
  function me(e, t, a) {
    const i = t.moves
      .map(
        (n, c) =>
          `<button data-at="${c}" aria-label="第 ${c + 1} 轮　${n.map((s) => s + 1 + "号" + (t.moves.slice(0, c).flat().includes(s) ? "反面" : "正面")).join("、")}">${n.map((s) => s + 1).join("·")}</button>`,
      )
      .join("");
    return `<div class="baking">
 <div class="pancakes" style="--slots:${e.cap}">${Array.from(
   {
     length: e.cap,
   },
   (n, c) => {
     const s = t.pan[c];
     return `<div class="slot">${s == null ? "+" : L(23) + "<b>" + (s + 1) + "号" + (a.faced[s] ? "反" : "正") + "</b>"}</div>`;
   },
 ).join("")}</div>
 <button id="cook" ${a.complete ? "disabled" : ""}>${a.complete ? "已烙好" : "烙一轮"}<small>${e.minutes} 分钟</small></button></div>
 <div class="rounds"><b>第 ${t.moves.length + (a.complete ? 0 : 1)} 轮</b><div>${i || "<span>烙好的饼号会记在这里</span>"}</div></div>`;
  }
  function be(e, t) {
    const a = t.blocks.map((i) => i.end).join(" ＋ ");
    return `<div class="lineup" style="--n:${e.tasks.length}">${e.tasks
      .map((i, n) => {
        const c = t.blocks[n];
        return c
          ? `<div>${L(e.tasks[c.i].icon)}<b>${c.end} 分</b></div>`
          : `<div class="vacant">第 ${n + 1} 位</div>`;
      })
      .join("")}</div>
 <div class="sum">${t.blocks.length ? (t.blocks.length === 1 ? "第一位用时 " + t.value : a + " ＝ " + t.value) + " 分钟" : "每位伙伴都要算上自己等候的时间"}</div>`;
  }
  function he(e, t, a) {
    return `<div class="duo">${q
      .map(
        (i, n) => `<button data-worker="${n}" aria-pressed="${a === n}">${L(24 + n)}<b>${i}</b>
 <span class="workerBar">${
   t.blocks
     .filter((c) => c.lane === n)
     .map(
       (c) =>
         `<span class="c${c.i}" style="width:${(e.tasks[c.i].t * 100) / Z(e.tasks.map((s) => s.t))}%">${e.tasks[c.i].t}</span>`,
     )
     .join("") || "<em>点这里选我</em>"
 }</span><strong>${t.totals[n]} 分</strong></button>`,
      )
      .join("")}</div>`;
  }
  function K(e, t = "") {
    clearInterval(P);
    J();
    getById("announce").hidden = true;
    getById("cover").hidden && (T = document.activeElement);
    getById("cover").hidden = false;
    document.body.classList.add("show");
    const a = getById("dialog");
    a.className = t;
    a.innerHTML = `<button id="close" aria-label="关闭">${m("close")}</button>` + e;
    a.scrollTop = 0;
    a.focus({
      preventScroll: true,
    });
    getById("close").onclick = z;
  }
  function z() {
    clearInterval(P);
    getById("party").innerHTML = "";
    getById("cover").hidden = true;
    document.body.classList.remove("show");
    getById("dialog").innerHTML = "";
    T != null &&
      T.isConnected &&
      T.focus({
        preventScroll: true,
      });
  }
  getById("cover").onclick = (e) => {
    e.target === getById("cover") && z();
  };
  function ne(e) {
    z();
    k("tap");
    b.at = e;
    A();
    ee();
    window.scrollTo(0, 0);
  }
  function se() {
    k("tap");
    K(
      `<h2 id="caption">选择关卡</h2><p class="progress">${m("star")} 已获得 ${Y()} / 24 颗星</p>
 <div class="chapters">${F.map(
   (
     e,
     t,
   ) => `<section><div class="chapter">${L([4, 23, 24, 43][t])}<h3>${e}</h3><span>${b.states.slice(t * 6, t * 6 + 6).filter((a) => a.done).length} / 6</span></div>
 <div class="levels">${R.slice(t * 6, t * 6 + 6)
   .map((a, i) => {
     const n = t * 6 + i,
       c = b.states[n];
     return `<button title="${a.title}" class="${c.done ? "won " : ""}${b.at === n ? "active" : ""}" aria-label="第${n + 1}关 ${a.title}${c.done ? " 已完成" : ""}" data-id="${n}">${U(n + 1)}${c.done ? m("star") : ""}</button>`;
   })
   .join("")}</div></section>`,
 ).join("")}</div><p class="subnote">点数字自由选关，已排好的步骤会保留。</p>`,
      "library",
    );
    document.querySelectorAll("[data-id]").forEach((e) => (e.onclick = () => ne(+e.dataset.id)));
  }
  getById("book").onclick = se;
  function ke(e) {
    return e.kind === 3 ? e.best.map((t, a) => [a, t]) : e.best;
  }
  function ve(e, t) {
    return e.kind === 1
      ? Array.from(
          {
            length: t.span / e.minutes,
          },
          (a, i) =>
            `<p><b>第 ${i + 1} 轮</b>　${t.blocks
              .filter((n) => n.start === i * e.minutes)
              .map((n) => C(e, n))
              .join("、")}</p>`,
        ).join("")
      : e.kind === 3
        ? q
            .map(
              (a, i) =>
                `<p><b>${a}　${t.totals[i]} 分钟</b><br>${
                  t.blocks
                    .filter((n) => n.lane === i)
                    .map((n) => e.tasks[n.i].name)
                    .join("、") || "暂无任务"
                }</p>`,
            )
            .join("")
        : t.blocks
            .map(
              (a) =>
                `<p><b>${a.start} ～ ${a.end} 分钟</b>　${C(e, a)}${e.kind === 2 ? "用时 " + a.end + " 分钟" : a.lane ? "（自动）" : ""}</p>`,
            )
            .join("");
  }
  function ie(e) {
    k(e ? "hint" : "tap");
    const t = y();
    K(
      `<h2 id="caption">${e ? "小熊猫提示" : F[t.kind] + "怎么玩"}</h2>
 <div class="explain">${e ? t.hint : H[t.kind]}</div>
 ${e ? '<p class="rule">' + H[t.kind] + "</p>" : '<p class="rule">点“撤销”退回一步，“重排”清空本关安排。点“演示”可以看每一分钟在做什么。找到最省时的方案就能赢得一颗星。</p>'}
 ${t.kind === 0 ? '<p class="rule">这是数学模拟游戏。现实中请让大人负责操作厨房电器。</p>' : ""}
 <button class="primary" id="resume">继续安排${m("next")}</button>`,
      "tips",
    );
    getById("resume").onclick = z;
  }
  getById("hint").onclick = () => ie(true);
  getById("help").onclick = () => ie(false);
  function V(e = false, t = false) {
    const a = y(),
      i = E(a, w().moves),
      n = e ? E(a, ke(a)) : i,
      c = a.kind;
    let s = 0,
      r = false;
    K(
      `<h2 id="caption">${e ? "省时方案" : "我的方案"} · ${a.title}</h2>
 <div class="movie">${ae(a, n)}<div class="player"><button id="prevTick" aria-label="退一分钟">${m("prev")}</button>
 <button id="toggle"></button><button id="nextTick" aria-label="进一分钟">${m("next")}</button><b id="cursor"></b></div>
 <input id="scrub" type="range" min="0" max="${n.span}" step="1" value="0" aria-label="查看第几分钟"><p id="doing"></p></div>
 <div class="notes">${ve(a, n)}</div>
 ${e ? '<p class="rule">' + a.ex + "</p>" : ""}
 ${i.complete && i.value > a.opt ? '<button id="compare" class="primary">' + (e ? "看我的方案" : "看省时方案") + "</button>" : ""}
 <button id="finish" class="link">${t ? "返回检查结果" : "返回安排"}</button>`,
      "replay",
    );
    function d() {
      getById("cursor").textContent = s + " / " + n.span + " 分钟";
      getById("scrub").value = s;
      document.querySelector(".needle i").style.left = (s / n.span) * 100 + "%";
      const l = n.blocks.filter((u) => u.start <= s && s < u.end);
      getById("doing").textContent =
        s === n.span
          ? (n.complete ? "全部完成" : "已安排的步骤演示完毕") +
            (c === 2 ? "，用时总和 " + n.value + " 分钟" : "")
          : s +
            " ～ " +
            (s + 1) +
            " 分钟　" +
            l.map((u) => (c === 3 ? q[u.lane] + " · " : "") + C(a, u)).join(" ＋ ");
      getById("prevTick").disabled = s === 0;
      getById("nextTick").disabled = s === n.span;
      getById("toggle").innerHTML = m(r ? "pause" : "play") + (r ? "暂停" : s === n.span ? "重播" : "播放");
    }
    function p() {
      clearInterval(P);
      r = false;
      d();
    }
    function h() {
      s >= n.span && (s = 0);
      r = true;
      d();
      P = setInterval(() => {
        s++;
        s >= n.span ? p() : d();
      }, 940);
    }
    getById("toggle").onclick = () => (r ? p() : h());
    getById("prevTick").onclick = () => {
      s = Math.max(0, s - 1);
      p();
    };
    getById("nextTick").onclick = () => {
      s = Math.min(s + 1, n.span);
      p();
    };
    getById("scrub").oninput = (l) => {
      s = +l.currentTarget.value;
      p();
    };
    getById("finish").onclick = t ? () => oe(true) : z;
    getById("compare") && (getById("compare").onclick = () => V(!e, t));
    document
      .querySelectorAll("[data-at]")
      .forEach((l) => (l.onclick = () => M(l.getAttribute("aria-label"))));
    matchMedia("(prefers-reduced-motion: reduce)").matches ? d() : h();
  }
  getById("play").onclick = () => {
    k("tap");
    V();
  };
  function ye() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (getById("party").innerHTML = Array.from(
        {
          length: 32,
        },
        (e, t) =>
          `<i style="left:${Math.random() * 100}%;background:${["#fff098", "#ffc939", "#f57545", "#55c9a2", "#b7eaff"][t % 5]};animation-delay:${Math.random() * 0.54}s"></i>`,
      ).join(""));
  }
  function ge(e, t) {
    if (e.kind === 0) {
      const a = t.blocks.find((c) => c.lane === 1),
        i = e.tasks[a.i],
        n = t.blocks.filter(
          (c) =>
            c.start < a.start && !i.need.includes(c.i) && !i.need.some((s) => e.tasks[s].need.includes(c.i)),
        );
      return n.length
        ? "你把“" + e.tasks[n[0].i].name + "”放在“" + i.name + "”前面了。试试让" + e.machine + "先开始工作。"
        : e.hint;
    }
    if (e.kind === 1)
      return (
        "第 " +
        (w().moves.findIndex((i) => i.length < e.cap) + 1) +
        " 轮有空位。试着把还没烙完的饼换上去，让每一轮尽量多烙几个面。"
      );
    if (e.kind === 2) {
      const a = t.blocks.findIndex((i, n, c) => n && e.tasks[i.i].t < e.tasks[c[n - 1].i].t);
      if (a > 0) {
        const i = e.tasks[t.blocks[a - 1].i],
          n = e.tasks[t.blocks[a].i];
        return (
          i.name +
          "要 " +
          i.t +
          " 分钟，后面的" +
          n.name +
          "只要 " +
          n.t +
          " 分钟。交换它们的位置，总和就能少 " +
          (i.t - n.t) +
          " 分钟。"
        );
      }
    }
    return (
      q[0] +
      "用了 " +
      t.totals[0] +
      " 分钟，" +
      q[1] +
      "用了 " +
      t.totals[1] +
      " 分钟。试着让两边的用时更接近。"
    );
  }
  getById("submit").onclick = () => oe(false);
  function oe(e) {
    const t = y(),
      a = w(),
      i = E(t, a.moves);
    if (!i.complete) {
      const d = [
        "还有任务没安排好，继续点卡片吧",
        "每张饼都要烙完正反两面",
        "把每一位伙伴都排进队伍吧",
        "还有任务没分配，先选人再点卡片",
      ][t.kind];
      M(d);
      k("tap");
      return;
    }
    const n = i.value === t.opt;
    e || (n ? (a.done = true) : a.miss++, A(), k(n ? "win" : "retry"));
    const c = Y(),
      s = c === 24;
    let r = R.findIndex((d, p) => p > b.at && !b.states[p].done);
    r < 0 && (r = b.states.findIndex((d) => !d.done));
    K(
      `<div id="${n ? "solved" : "improve"}">
 <div class="reward">${m(n ? "star" : "bulb")}</div>
 <h2 id="caption">${n ? (s ? "24 关全部完成！" : "找到了最省时的方案！") : "还能省下 " + (i.value - t.opt) + " 分钟"}</h2>
 <div class="scores"><div><span>${t.kind === 2 ? "我的用时总和" : "我的用时"}</span><b>${i.value} 分钟</b></div><div><span>${t.kind === 2 ? "最小总和" : "最短用时"}</span><b>${t.opt} 分钟</b></div></div>
 <div class="explain">${n ? t.ex : ge(t, i)}</div>
 <div class="options"><button id="myDemo">${m("play")}我的方案</button>${n ? "<span>已获星星 " + c + " / 24</span>" : '<button id="bestDemo">' + m("play") + "省时方案</button>"}</div>
 <button class="primary" id="next">${n ? (s ? "查看关卡" : "下一关") : "重新安排"}${m("next")}</button>
 <button class="link" id="try">${n ? "再试一次" : "继续调整"}</button></div>`,
      "result",
    );
    getById("myDemo").onclick = () => V(false, true);
    n || (getById("bestDemo").onclick = () => V(true, true));
    getById("next").onclick = () => {
      if (n) return s ? se() : ne(r);
      z();
      W();
      k("undo");
    };
    getById("try").onclick = () => {
      z();
      n && W();
    };
    n && !e && ye();
  }
  document.addEventListener("keydown", (e) => {
    var t;
    if (!getById("cover").hidden) {
      if ((e.key === "Escape" && z(), e.key === "Tab")) {
        const a = [...getById("dialog").querySelectorAll("button:not(:disabled),input")],
          i = a[0],
          n = a[a.length - 1];
        e.shiftKey &&
          (document.activeElement === i || document.activeElement === getById("dialog")) &&
          (e.preventDefault(), n.focus());
        !e.shiftKey && document.activeElement === n && (e.preventDefault(), i.focus());
      }
      return;
    }
    e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.repeat ||
      (/^[1-6]$/.test(e.key) && ((t = document.querySelectorAll(".task")[+e.key - 1]) == null || t.click()));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && J();
  });
  ee();
})();
