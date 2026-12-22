(() => {
  const Ze = {
    help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.5 2.5q-1.5.8-1.5 2.2M12 17v.1",
    star: "M12 2l3 6.4 7 1-5 4.9 1 7-6-3.4-6 3.4 1-7-5-4.9 7-1z",
    lamp: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8zM10 21h4m-2-4v-6m-2-2 2 2 2-2",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    left: "M20 12H4m6-6-6 6 6 6",
    medal: "M12 4C5 4 3 14 10 17S23 10 17 6Q15 4 12 4M7 16l-2 6 6-3m6-3 2 6-6-3",
    play: "M7 4 20 12 7 20Z",
    pause: "M8 5v14m8-14v14",
    resume: "M8 6l10 6-10 6Z",
    right: "M9 5l7 7-7 7",
    back: "M15 5l-7 7 7 7",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
    history: "M3 4v6h6M3 10a9 9 0 1 1 2.5 8.2M12 7v5l3 2",
    sound: "M3 9h4l5-5v16l-5-5H3zM16 8q3.7 4 0 8M19 4.6q6 7.4 0 14.8",
    mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
    book: "M7 3h12q1 0 1 1v14H7a2 2 0 0 0 0 4h13M5 20V5a2 2 0 0 1 2-2M10 8h5m-5 4h3m5 6v4",
    settings:
      "M4 7h5m5 0h6M4 17h9m5 0h2M9 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M13 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",
    target: "M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 5-5m-1 1 1-4 4-2-1 3 2 1-4 2h-2",
    close: "M6 6l12 12M6 18 18 6",
    eraser: "M9 5H21V19H9l-7-7 7-7ZM12 9l6 6m0-6-6 6",
    reset: "M3 4v6h6M3 10a9 9 0 1 1 2.3 8",
    tick: "M5 12l5 5L20 7",
    check: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M7.8 12l3.1 3.1 5.7-6",
    bolt: "M14 2 4 14h7l-1 8 10-12h-7l1-8z",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    down: "M6 9l6 6 6-6",
    timer: "M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m6 2 2-2m-8 8 3-4",
    flag: "M5 21V4q4-2 8-1t7 0v11q-4 2-8 0t-7 1",
    again: "M4 5v6h6M4 11a8.5 8.5 0 1 1 1.9 7",
    plus: "M4 12h16M12 4v16",
    minus: "M4 12h16",
    times: "M6 6l12 12M6 18 18 6",
    div: "M4 12h16M12 5v.3M12 18.7v.3",
    pm: "M5 8.5h14M12 2v13M5 20h14",
    mix: "M2 6h8M6 2v8m8-4h8M3.3 15.3l5.4 5.4m0-5.4-5.4 5.4M14 18h8m-4-3.7v.1m0 7.2v.1",
  };
  function d(e, s = 20) {
    return e === "fire"
      ? `<svg aria-hidden="true" viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M12 1c1.4 6.5-9 8.4-9 14a9 9 0 0 0 18 0q.1-5.1-4-8.3.2 3.2-2 4.5C16 7 15.4 3.5 12 1" fill="#ff742d"/><path d="M11 12c.5 3-3.8 4.7-3.1 7.5 1.2 5 8.4 3.5 8.4-1.1 0-2.4-3.1-5.4-5.3-6.4" fill="#ffdf55"/></svg>`
      : `<svg aria-hidden="true" class="i-${e}" width="${s}" height="${s}" viewBox="0 0 24 24" stroke="currentColor" fill="${["play", "bolt", "resume"].includes(e) ? "currentColor" : "none"}" stroke-width="${e === "pause" ? 4 : e === "mix" ? 2.4 : 2.15}" stroke-linejoin="round" stroke-linecap="round"><path d="${Ze[e]}"/></svg>`;
  }
  const r = (e) => document.querySelector(e),
    c = (e, s, t = "", i = "", n = "", o = "") =>
      `<button type="button" data-act="${e}" data-v="${i}" class="${t}" ${n ? 'aria-label="' + n + '" title="' + n + '"' : ""} ${o}>${s}</button>`,
    V = (e) => "./" + e,
    N = [
      {
        id: 0,
        level: 0,
        kind: "axis",
        q: "帮小企鹅跳到 −3",
        a: "−3",
        opts: [],
        hint: "以 0 为起点，负数在左边，正数在右边。",
        why: "−3 在 0 的左边。从 0 向左跳 3 格就到了。",
        start: 0,
      },
      {
        id: 1,
        level: 0,
        kind: "axis",
        q: "帮小企鹅跳到 +2",
        a: "+2",
        opts: [],
        hint: "以 0 为起点，负数在左边，正数在右边。",
        why: "+2 在 0 的右边。从 0 向右跳 2 格就到了。",
        start: 0,
      },
      {
        id: 2,
        level: 0,
        kind: "axis",
        q: "帮小企鹅跳到 −1",
        a: "−1",
        opts: [],
        hint: "以 0 为起点，负数在左边，正数在右边。",
        why: "−1 在 0 的左边。从 0 向左跳 1 格就到了。",
        start: 0,
      },
      {
        id: 3,
        level: 0,
        kind: "axis",
        q: "帮小企鹅跳到 +4",
        a: "+4",
        opts: [],
        hint: "以 0 为起点，负数在左边，正数在右边。",
        why: "+4 在 0 的右边。从 0 向右跳 4 格就到了。",
        start: 0,
      },
      {
        id: 4,
        level: 0,
        kind: "axis",
        q: "从 −2 出发，向右跳 2 格",
        a: "0",
        opts: [],
        hint: "把起点看作第一跳之前的位置。",
        why: "从 −2 向右，先到 −1，再到 0。0 既不是正数，也不是负数。",
        start: -2,
      },
      {
        id: 5,
        level: 0,
        kind: "axis",
        q: "跳到 0 左边第 4 格",
        a: "−4",
        opts: [],
        hint: "从 0 向左走，每一格都比上一格小 1。",
        why: "向左依次是 −1、−2、−3、−4，所以落点是 −4。",
        start: 0,
      },
      {
        id: 6,
        level: 0,
        kind: "axis",
        q: "从 +1 出发，向右跳 2 格",
        a: "+3",
        opts: [],
        hint: "向右跳一格，数就大 1。",
        why: "从 +1 向右依次经过 +2、+3，所以落点是 +3。",
        start: 1,
      },
      {
        id: 7,
        level: 0,
        kind: "axis",
        q: "从 +2 出发，向左跳 4 格",
        a: "−2",
        opts: [],
        hint: "先到 0，看看还要跳几格。",
        why: "先向左跳 2 格到 0，再向左跳 2 格到 −2。",
        start: 2,
      },
      {
        id: 8,
        level: 1,
        kind: "sign",
        q: "冰球队得1分记作+1，得5分怎样记？",
        a: "+5",
        opts: ["+1", "−5", "0", "+5"],
        hint: "得分时分数增加，看看例子里用的是什么符号。",
        why: "得分记作正数。得5分，就在5前面写上正号，记作+5。",
      },
      {
        id: 9,
        level: 1,
        kind: "sign",
        q: "前进1步记作+1步，后退2步怎样记？",
        a: "−2步",
        opts: ["+2步", "−1步", "−2步", "0步"],
        hint: "前进和后退的方向刚好相反。",
        why: "前进记作正，后退就记作负。后退2步记作−2步。",
      },
      {
        id: 10,
        level: 1,
        kind: "sign",
        q: "宝箱里的冰晶一颗也没增减，数量变化记作多少？",
        a: "0颗",
        opts: ["+2颗", "0颗", "−1颗", "+1颗"],
        hint: "问的是变化了多少，和宝箱原来有几颗无关。",
        why: "冰晶没有增加，也没有减少，变化量就是0颗。",
      },
      {
        id: 11,
        level: 1,
        kind: "sign",
        q: "给数字分队，0是正数还是负数？",
        a: "都不是",
        opts: ["正数", "两者都是", "负数", "都不是"],
        hint: "数轴上，正数在0的右边，负数在0的左边。",
        why: "0是正数和负数的分界点。0既不是正数，也不是负数。",
      },
      {
        id: 12,
        level: 1,
        kind: "sign",
        q: "从营地出发，向东走记作正。−6米表示什么？",
        a: "向西走6米",
        opts: ["向东走3米", "向西走6米", "向西走3米", "向东走6米"],
        hint: "先看符号判断方向，再看数字判断距离。",
        why: "向东为正，向西为负。负号表示向西，6表示走了6米。",
      },
      {
        id: 13,
        level: 1,
        kind: "sign",
        q: "数轴上，−8的相反数是多少？",
        a: "+8",
        opts: ["0", "−8", "+4", "+8"],
        hint: "两个非零的相反数分居0的两侧，到0的距离相等。",
        why: "−8在0左边8格，每格表示1。它的相反数在0右边8格，是+8。",
      },
      {
        id: 14,
        level: 1,
        kind: "sign",
        q: "收入记作正数。小熊的账本上写着−12元，表示什么？",
        a: "支出12元",
        opts: ["欠款12元", "收入12元", "支出12元", "剩下12元"],
        hint: "收入和支出是方向相反的两种收支变化。",
        why: "这里负号表示支出，−12元表示支出12元。仅看这笔记录还不知道余额。",
      },
      {
        id: 15,
        level: 1,
        kind: "sign",
        q: "存入记作正。小熊存入8元，又取出11元，余额的变化怎样记？",
        a: "−3元",
        opts: ["−19元", "+3元", "−3元", "+19元"],
        hint: "比一比存入和取出的金额，哪一个多？多多少？",
        why: "取出的比存入的多11−8=3元。余额比原来少了3元，变化记作−3元。",
      },
      {
        id: 16,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＜",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "正数比 0 大，负数比 0 小，所以正数一定大于负数。",
        x: "−2",
        y: "+3",
      },
      {
        id: 17,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＞",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "每个负数都在 0 的左边，所以 0 大于任意一个负数。",
        x: "0",
        y: "−5",
      },
      {
        id: 18,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＞",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "两个数都是负数。−1 离 0 更近，在 −4 的右边，所以它更大。",
        x: "−1",
        y: "−4",
      },
      {
        id: 19,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＜",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "两个数都是负数。−3 离 0 更近，在 −8 的右边，所以它更大。",
        x: "−8",
        y: "−3",
      },
      {
        id: 20,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＝",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "正数前的正号可以省略。+6 和 6 都表示同一个数。",
        x: "+6",
        y: "6",
      },
      {
        id: 21,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＜",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "两个数都是负数。−7 离 0 更近，在 −12 的右边，所以它更大。",
        x: "−12",
        y: "−7",
      },
      {
        id: 22,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＞",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "两个数都是负数。−9 离 0 更近，在 −10 的右边，所以它更大。",
        x: "−9",
        y: "−10",
      },
      {
        id: 23,
        level: 2,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＜",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "两个数都是负数。−19 离 0 更近，在 −25 的右边，所以它更大。",
        x: "−25",
        y: "−19",
      },
      {
        id: 24,
        level: 3,
        kind: "temp",
        q: "温度计上显示的是多少度？",
        a: "−3℃",
        opts: ["−4℃", "3℃", "−2℃", "−3℃"],
        hint: "先找到 0℃，每一小格是 1℃。",
        why: "液柱顶端在 0℃ 下方 3 格，温度是 −3℃。",
        fromC: -3,
      },
      {
        id: 25,
        level: 3,
        kind: "temp",
        q: "零下 6 度，应该怎样记录？",
        a: "−6℃",
        opts: ["6℃", "−6℃", "0℃", "−1℃"],
        hint: "比 0℃ 低的温度要用负数表示。",
        why: "零下 6 度比 0℃ 低 6℃，记作 −6℃。",
        fromC: null,
      },
      {
        id: 26,
        level: 3,
        kind: "temp",
        q: "哪一个温度最低？",
        a: "−9℃",
        opts: ["2℃", "−9℃", "−5℃", "0℃"],
        hint: "温度越低，温度计上的刻度位置越低。",
        why: "−9℃ 比 −5℃、0℃ 和 2℃ 都低，所以最冷。",
        fromC: null,
      },
      {
        id: 27,
        level: 3,
        kind: "temp",
        q: "气温从 −4℃ 上升 4℃，现在是多少？",
        a: "0℃",
        opts: ["4℃", "−8℃", "0℃", "−1℃"],
        hint: "升温时，向上数格子。",
        why: "从 −4℃ 向上数 4 格，依次是 −3℃、−2℃、−1℃、0℃。",
        fromC: -4,
      },
      {
        id: 28,
        level: 3,
        kind: "temp",
        q: "午后 3℃，傍晚降温 5℃。傍晚几度？",
        a: "−2℃",
        opts: ["−5℃", "2℃", "8℃", "−2℃"],
        hint: "先降到 0℃，再算还要降几度。",
        why: "从 3℃ 降到 0℃ 用去 3℃，再下降 2℃，就是 −2℃。",
        fromC: 3,
      },
      {
        id: 29,
        level: 3,
        kind: "temp",
        q: "从 −7℃ 升到 −1℃，升高了多少？",
        a: "6℃",
        opts: ["6℃", "8℃", "7℃", "−6℃"],
        hint: "两个温度都在零下，数一数它们相隔几格。",
        why: "−7℃ 到 −1℃ 相隔 6 格，每格是 1℃，所以升高了 6℃。",
        fromC: -7,
      },
      {
        id: 30,
        level: 3,
        kind: "temp",
        q: "白天 5℃，夜里 −4℃，温差是多少？",
        a: "9℃",
        opts: ["−9℃", "1℃", "9℃", "5℃"],
        hint: "从 −4℃ 先到 0℃，再到 5℃。",
        why: "−4℃ 到 0℃ 相差 4℃，0℃ 到 5℃ 相差 5℃。温差共 9℃。",
        fromC: 5,
      },
      {
        id: 31,
        level: 3,
        kind: "temp",
        q: "从 −5℃ 开始，先升 8℃ 再降 4℃",
        a: "−1℃",
        opts: ["7℃", "−1℃", "−9℃", "1℃"],
        hint: "先算升温后是多少，再从新温度开始降温。",
        why: "−5℃ 上升 8℃ 到 3℃，再下降 4℃ 到 −1℃。",
        fromC: -5,
      },
      {
        id: 32,
        level: 4,
        kind: "lift",
        q: "大厅在1楼，地下1层的按钮标着−1。去地下3层按哪个键？",
        a: "−3",
        opts: ["−2", "−4", "−3", "3"],
        hint: "地下楼层用负号标记，数字表示在地下第几层。",
        why: "地下1层按−1，地下2层按−2，地下3层就按−3。",
      },
      {
        id: 33,
        level: 4,
        kind: "lift",
        q: "企鹅在−2层，海豹在−4层，谁的位置更高？",
        a: "企鹅",
        opts: ["企鹅", "一样高", "无法判断", "海豹"],
        hint: "哪一层离地面更近？",
        why: "地下2层比地下4层更接近地面，所以−2层的企鹅位置更高。",
      },
      {
        id: 34,
        level: 4,
        kind: "lift",
        q: "电梯从−5层上升2层，会停在哪一层？",
        a: "−3层",
        opts: ["−3层", "−2层", "−7层", "3楼"],
        hint: "在地下向上走，楼层数会越来越接近0。",
        why: "上升1层到−4层，再上升1层就到−3层。",
      },
      {
        id: 35,
        level: 4,
        kind: "lift",
        q: "大楼没有0层，地面层是1楼。从−1层上升1层到哪里？",
        a: "1楼",
        opts: ["2楼", "0层", "1楼", "−2层"],
        hint: "地下1层的上一层就是地面层。",
        why: "−1层和1楼相邻，中间没有0层。从−1层上升1层就到1楼。",
      },
      {
        id: 36,
        level: 4,
        kind: "lift",
        q: "大楼没有0层。小熊从2楼下行2层，到了哪里？",
        a: "−1层",
        opts: ["−1层", "−2层", "1楼", "0层"],
        hint: "1楼下面紧挨着地下1层。",
        why: "从2楼下行1层到1楼，再下行1层到−1层。中间不经过0层。",
      },
      {
        id: 37,
        level: 4,
        kind: "lift",
        q: "大楼没有0层。从−3层上升5层，电梯停在几楼？",
        a: "3楼",
        opts: ["3楼", "5楼", "2楼", "4楼"],
        hint: "从−3层到1楼要上升几层？还要再上升几层？",
        why: "先上升3层，依次到−2层、−1层、1楼。再上升2层，停在3楼。",
      },
      {
        id: 38,
        level: 4,
        kind: "lift",
        q: "大楼没有0层。从4楼到−2层，一共要下降几层？",
        a: "5层",
        opts: ["5层", "4层", "2层", "6层"],
        hint: "把路线分为从4楼到1楼、从1楼到−2层两段。",
        why: "从4楼降到1楼要3层，再到−1层、−2层要2层。一共下降3+2=5层。",
      },
      {
        id: 39,
        level: 4,
        kind: "lift",
        q: "大楼没有0层。电梯先升3层再降1层，停在1楼。起点在哪层？",
        a: "−2层",
        opts: ["−2层", "−3层", "3楼", "−1层"],
        hint: "从终点倒着走。先上升1层，再下降3层。",
        why: "从1楼倒推，上升1层到2楼，再依次下降到1楼、−1层、−2层。起点是−2层。",
      },
      {
        id: 40,
        level: 5,
        kind: "sea",
        q: "以海平面为0米。灯塔顶高出海平面20米，海拔是多少？",
        a: "+20米",
        opts: ["+2米", "0米", "−20米", "+20米"],
        hint: "高于海平面的位置用正数表示。",
        why: "灯塔顶在海平面上方20米，所以海拔是+20米。",
      },
      {
        id: 41,
        level: 5,
        kind: "sea",
        q: "潜水艇在海平面下8米，海拔怎样记？",
        a: "−8米",
        opts: ["−8米", "+8米", "−18米", "0米"],
        hint: "把海平面看作0米，想想低于0米用什么符号。",
        why: "海平面以下用负数表示。低于海平面8米，海拔记作−8米。",
      },
      {
        id: 42,
        level: 5,
        kind: "sea",
        q: "小鱼所在位置的海拔是−6米，它在哪里？",
        a: "海平面下6米",
        opts: ["海平面上6米", "海平面处", "海平面下6米", "海平面下3米"],
        hint: "负号表示低于海平面，数字表示相差多少米。",
        why: "−6米表示小鱼在海平面下方，与海平面相差6米。",
      },
      {
        id: 43,
        level: 5,
        kind: "sea",
        q: "下面四处的海拔不同，哪一处离海平面最近？",
        a: "−3米",
        opts: ["−7米", "−3米", "+9米", "+5米"],
        hint: "海平面是0米，比一比各处到0米的距离。",
        why: "−3米处离海平面只有3米，其他三处都至少相差5米，所以−3米处最近。",
      },
      {
        id: 44,
        level: 5,
        kind: "sea",
        q: "潜水员从海拔−9米处上浮4米，现在的海拔是多少？",
        a: "−5米",
        opts: ["+5米", "−13米", "+13米", "−5米"],
        hint: "上浮时离海平面越来越近，先算还差几米到海平面。",
        why: "潜水员原来在海平面下9米，上浮4米后还在海平面下5米，海拔是−5米。",
      },
      {
        id: 45,
        level: 5,
        kind: "sea",
        q: "小鱼在海拔−4米处，海星在海拔−13米处，高度相差多少？",
        a: "9米",
        opts: ["17米", "9米", "−9米", "13米"],
        hint: "它们都在海平面下，比一比各自的深度。",
        why: "小鱼在海平面下4米，海星在海平面下13米，高度相差13−4=9米。",
      },
      {
        id: 46,
        level: 5,
        kind: "sea",
        q: "海鸥在海平面上方7米，小鱼在海平面下5米，高度相差多少？",
        a: "12米",
        opts: ["−2米", "7米", "12米", "2米"],
        hint: "从海鸥到海平面，再到小鱼，两段高度怎样合起来？",
        why: "海鸥和小鱼分处海平面的两侧。把两段距离相加，得到7+5=12米。",
      },
      {
        id: 47,
        level: 5,
        kind: "sea",
        q: "潜水艇从海拔−6米处下潜3米，再上浮5米，最后的海拔是多少？",
        a: "−4米",
        opts: ["−14米", "−8米", "−4米", "+4米"],
        hint: "先算下潜后的深度，再算上浮后离海平面还有多远。",
        why: "下潜后在海平面下6+3=9米，再上浮5米，仍在海平面下4米，海拔为−4米。",
      },
      {
        id: 48,
        level: 6,
        kind: "axis",
        q: "从 −3 出发，右跳 5 格",
        a: "+2",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 −3 出发，向右跳 5 格到 +2。",
        start: -3,
      },
      {
        id: 49,
        level: 6,
        kind: "axis",
        q: "从 +3 出发，左跳 6 格",
        a: "−3",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 +3 出发，向左跳 6 格到 −3。",
        start: 3,
      },
      {
        id: 50,
        level: 6,
        kind: "axis",
        q: "从 −4 出发，右跳 3 格，再右跳 2 格",
        a: "+1",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 −4 出发，向右跳 3 格到 −1，再向右跳 2 格到 +1。",
        start: -4,
      },
      {
        id: 51,
        level: 6,
        kind: "axis",
        q: "从 +2 出发，左跳 5 格，再右跳 3 格",
        a: "0",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 +2 出发，向左跳 5 格到 −3，再向右跳 3 格到 0。",
        start: 2,
      },
      {
        id: 52,
        level: 6,
        kind: "axis",
        q: "从 +1 出发，左跳 5 格，再右跳 2 格",
        a: "−2",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 +1 出发，向左跳 5 格到 −4，再向右跳 2 格到 −2。",
        start: 1,
      },
      {
        id: 53,
        level: 6,
        kind: "axis",
        q: "从 −1 出发，右跳 4 格，再左跳 2 格",
        a: "+1",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 −1 出发，向右跳 4 格到 +3，再向左跳 2 格到 +1。",
        start: -1,
      },
      {
        id: 54,
        level: 6,
        kind: "axis",
        q: "从 +4 出发，左跳 6 格，再左跳 1 格",
        a: "−3",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 +4 出发，向左跳 6 格到 −2，再向左跳 1 格到 −3。",
        start: 4,
      },
      {
        id: 55,
        level: 6,
        kind: "axis",
        q: "从 −2 出发，右跳 6 格，再左跳 5 格",
        a: "−1",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 −2 出发，向右跳 6 格到 +4，再向左跳 5 格到 −1。",
        start: -2,
      },
      {
        id: 56,
        level: 7,
        kind: "axis",
        q: "从 +3 出发，左跳 7 格",
        a: "−4",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 +3 出发，向左跳 7 格到 −4。",
        start: 3,
      },
      {
        id: 57,
        level: 7,
        kind: "axis",
        q: "从 −4 出发，右跳 7 格，再左跳 5 格",
        a: "−2",
        opts: [],
        hint: "每格代表 1，向左数变小，向右数变大。经过 0 也要数一格。",
        why: "从 −4 出发，向右跳 7 格到 +3，再向左跳 5 格到 −2。",
        start: -4,
      },
      {
        id: 58,
        level: 7,
        kind: "cmp",
        q: "该填哪个符号？",
        a: "＞",
        opts: ["＜", "＝", "＞"],
        hint: "数轴上从左到右，数越来越大。",
        why: "两个数都是负数。−18 离 0 更近，在 −21 的右边，所以它更大。",
        x: "−18",
        y: "−21",
      },
      {
        id: 59,
        level: 7,
        kind: "temp",
        q: "现在 −2℃，比早晨高 6℃。早晨几度？",
        a: "−8℃",
        opts: ["−8℃", "4℃", "8℃", "−4℃"],
        hint: "早晨更冷，应该从现在的温度往下数。",
        why: "比 −2℃ 再低 6℃，从 −2℃ 向下数 6 格到 −8℃。",
        fromC: -2,
      },
      {
        id: 60,
        level: 7,
        kind: "lift",
        q: "电梯从−2层到4楼，没有0层，要上升几层？",
        a: "5层",
        opts: ["4层", "6层", "5层", "2层"],
        hint: "地下1层向上1层直接到1楼。",
        why: "从−2层到1楼上升2层，再到4楼上升3层，合计上升5层。",
      },
      {
        id: 61,
        level: 7,
        kind: "sea",
        q: "海豹在海平面下12米，企鹅在海平面下5米。谁更高？",
        a: "企鹅",
        opts: ["不能确定", "企鹅", "一样高", "海豹"],
        hint: "谁更靠近海平面？",
        why: "−5米比−12米高7米，企鹅的位置更高。",
      },
      {
        id: 62,
        level: 7,
        kind: "sign",
        q: "哪组数在0的两侧，到0的距离相等？",
        a: "−7和+7",
        opts: ["−6和−6", "−7和+7", "−3和+4", "0和+2"],
        hint: "观察正负号和符号后面的数字。",
        why: "−7和+7都与0相距7个单位，分别位于0的左边和右边。",
      },
      {
        id: 63,
        level: 7,
        kind: "axis",
        q: "从哪里向右跳 5 格，能到 +2？",
        a: "−3",
        opts: [],
        hint: "从终点 +2 倒着走，向左跳 5 格。",
        why: "从 +2 向左经过 +1、0、−1、−2、−3，所以要从 −3 出发。",
        start: 0,
      },
    ],
    ne = (e) => Array.from(document.querySelectorAll(e)),
    R = ["数轴跳跃", "正负分队", "大小对决", "温度侦探", "升降电梯", "海拔探险", "冰原寻路", "极地决战"],
    ue = "arctic.math.v1",
    pe = matchMedia("(prefers-reduced-motion: reduce)"),
    k = (e) => (e < 0 ? "−" + Math.abs(e) : e > 0 ? "+" + e : "0"),
    x = Array.from(
      {
        length: 9,
      },
      (e, s) => s - 4,
    ),
    Pe = (e) => {
      const s = e.slice();
      for (let t = s.length - 1; t > 0; t--) {
        const i = Math.floor(Math.random() * (t + 1));
        [s[t], s[i]] = [s[i], s[t]];
      }
      return s;
    };
  let a = {
      idx: 0,
      stages: [],
      bests: Array(8).fill(-1),
      wrong: {},
      high: 0,
      rushes: 0,
      sound: true,
    },
    O = true;
  var de;
  try {
    const e = JSON.parse(localStorage.getItem(ue));
    ((de = e == null ? undefined : e.bests) == null ? undefined : de.length) === 8 &&
      R[e.idx] &&
      e.wrong &&
      e.stages &&
      (a = e);
  } catch {
    O = false;
  }
  const M = () => {
    try {
      localStorage.setItem(ue, JSON.stringify(a));
    } catch {
      O = false;
    }
  };
  let l = null,
    m = "",
    z = "",
    B,
    b,
    T,
    ae,
    y = 0,
    U = 0;
  const p = () => (l == null ? undefined : l.mode) === "speed",
    H = () => (l == null ? undefined : l.mode) === "review";
  function $(e, s = "chapter") {
    return {
      ids: e,
      i: 0,
      mode: s,
      answers: [],
      pick: null,
      hit: 0,
      combo: 0,
      streak: 0,
      done: false,
    };
  }
  function Q() {
    return (a.stages[a.idx] ||= $(
      Array.from(
        {
          length: 8,
        },
        (e, s) => a.idx * 8 + s,
      ),
    ));
  }
  const u = () => l || Q(),
    f = () => N[u().ids[u().i]],
    w = () => !!u().answers[u().i],
    He = () => u().answers[u().i],
    Y = () =>
      Object.keys(a.wrong)
        .map(Number)
        .sort((e, s) => a.wrong[s].time - a.wrong[e].time),
    E = (e) => (e === 8 ? 3 : e === 7 ? 2 : e === 6 ? 1 : 0);
  function L(e) {
    clearTimeout(ae);
    r("#notice").textContent = e;
    r("#notice").hidden = false;
    ae = setTimeout(() => (r("#notice").hidden = true), 1900);
  }
  function j() {
    var e;
    T == null || T.pause();
    T = null;
    (e = r(".speaking")) == null || e.classList.remove("speaking");
  }
  const re = new Map();
  function v(e, s = null) {
    if (a.sound)
      try {
        if (s) {
          const i = s.classList.contains("speaking");
          if ((j(), i)) return;
        } else b == null || b.pause();
        let t = s ? null : re.get(e);
        t
          ? t.currentTime > 0 && (t.currentTime = 0)
          : ((t = new Audio(V("audio/" + e + ".mp3"))), s || re.set(e, t));
        s
          ? ((T = t),
            s.classList.add("speaking"),
            (t.onended = () => {
              T === t && j();
            }))
          : (b = t);
        t.volume = s ? 0.9 : 0.65;
        t.play().catch(() => {
          T === t && (j(), L("语音加载失败，请再试一次"));
        });
      } catch {}
  }
  function me(e) {
    if (w() || m || f().kind !== "axis" || !x.includes(e) || !ee()) return;
    const s = u(),
      t = f(),
      i = s.pick === null ? t.start : x.find((n) => k(n) === s.pick);
    s.pick = k(e);
    We(i, e);
    X();
    v("hop");
    M();
    r("#status").textContent = "当前位置 " + s.pick;
  }
  function he(e) {
    const s = f(),
      t = u();
    if (m || w() || s.kind !== "axis") return;
    const i = (t.pick === null ? s.start : x.find((n) => k(n) === t.pick)) + e;
    if (!x.includes(i)) {
      L(e < 0 ? "已经在最左边啦" : "已经在最右边啦");
      return;
    }
    me(i);
  }
  function fe(e) {
    w() || m || !f().opts[e] || !ee() || ((u().pick = f().opts[e]), X(), M(), v("select"));
  }
  function ve() {
    var i;
    if (m || u().done || !ee()) return;
    if (w()) {
      be();
      return;
    }
    const e = u(),
      s = f();
    if (e.pick === null && s.kind === "axis") {
      L("先跳到你选的冰块上吧");
      return;
    }
    if (e.pick === null) {
      L("请先选一个答案");
      return;
    }
    const t = s.a === e.pick;
    e.answers.push({
      id: s.id,
      value: e.pick,
      correct: t,
    });
    t
      ? (e.hit++,
        e.combo++,
        (e.streak = Math.max(e.combo, e.streak)),
        H() && delete a.wrong[s.id],
        v(e.combo % 3 === 0 ? "combo" : "right"))
      : ((e.combo = 0),
        (a.wrong[s.id] = {
          value: e.pick,
          time: Date.now(),
          count: 1 + (((i = a.wrong[s.id]) == null ? undefined : i.count) || 0),
        }),
        v("wrong"));
    e.answers.length === e.ids.length && !l && (a.bests[a.idx] = Math.max(a.bests[a.idx], e.hit));
    M();
    te();
    ye();
    X();
    we();
    r("#status").textContent = (t ? "答对了。" : "正确答案是 " + s.a + "。") + s.why;
    t && De();
    p() && (y = t ? 570 : 940);
  }
  function be() {
    if (!w() || u().done) return;
    y = 0;
    const e = u();
    if (e.i >= e.ids.length - 1) {
      _();
      return;
    }
    e.i++;
    e.pick = null;
    M();
    A();
  }
  function _() {
    const e = u();
    e.done ||
      ((e.done = true),
      p() && ((a.high = Math.max(a.high, e.hit)), a.rushes++, (e.remaining = Math.max(0, e.remaining))),
      M(),
      v("win"),
      ie());
  }
  function G(e, s = false) {
    l = null;
    y = 0;
    a.idx = e;
    (s || Q().done) && (a.stages[e] = null);
    S();
    A();
    M();
    v("start");
    window.scrollTo(0, 0);
  }
  function ge() {
    l = {
      ...$(Pe(N.map((e) => e.id)), "speed"),
      remaining: 6e4,
    };
    S();
    y = 0;
    U = performance.now();
    A();
    v("start");
    window.scrollTo(0, 0);
  }
  function D(e = Y()) {
    if (!e.length) {
      xe();
      return;
    }
    l = $([...new Set(e)], "review");
    S();
    A();
    v("start");
    window.scrollTo(0, 0);
  }
  function ee() {
    return p() ? I() : true;
  }
  function I() {
    if (!p() || m || l.done) return false;
    const e = performance.now(),
      s = Math.max(0, e - U);
    U = e;
    l.remaining -= s;
    Me();
    return l.remaining <= 0 ? (_(), false) : y > 0 && ((y -= s), y <= 0) ? (be(), false) : true;
  }
  function ke() {
    l = null;
    y = 0;
    S();
    Q().done && (a.stages[a.idx] = null);
    A();
    M();
    window.scrollTo(0, 0);
  }
  function se() {
    p() && !m && !l.done && I() && J();
  }
  function Le() {
    p() ? ge() : H() ? D() : G(a.idx, true);
  }
  function Ce() {
    if (u().done) {
      ke();
      return;
    }
    S();
    p() && document.hidden && J();
  }
  const Z = `<img class="bird" src="${V("assets/puff.webp")}" alt="" width="380" height="456" draggable="false">`,
    F = `<img class="ice" src="${V("assets/floe.webp")}" alt="" width="246" height="155" draggable="false">`;
  function te() {
    r("#modes").innerHTML = []
      .map((s, t) => {
        const i = t ? p() : !l;
        return c(
          "mode",
          d(t ? "timer" : "flag", 20) + s,
          i ? "chosen" : "",
          t,
          "",
          'aria-pressed="' + !!i + '"',
        );
      })
      .join("");
    const e = Y().length;
    r("#tools").innerHTML =
      c("book", d("book", 19) + "错题本" + (e ? "<small>" + e + "</small>" : ""), "bookBtn") +
      c(
        "sound",
        d(a.sound ? "sound" : "mute", 21),
        "circle",
        "",
        a.sound ? "关闭声音" : "开启声音",
        'aria-pressed="' + a.sound + '"',
      ) +
      c("help", d("help", 21), "circle", "", "玩法说明");
  }
  function ye() {
    const e = u();
    r("#level").innerHTML = p()
      ? c("pause", d("pause", 15) + "暂停", "levelBtn")
      : H()
        ? c("exit", d("back", 16) + "错题重练", "levelBtn")
        : c(
            "levels",
            d("grid", 18) + "第 " + (a.idx + 1) + " 关 <i></i>" + R[a.idx] + d("down", 16),
            "levelBtn",
          );
    const s = e.ids.length,
      t = Math.round((e.answers.length / s) * 100);
    r("#progress").innerHTML = p()
      ? `<div class="chrono">${d("timer", 20)}<b id="timer"></b><span><i></i></span></div>`
      : `<span class="num">第 <b>${e.i + 1}</b> / ${s} 题</span><div class="segments">${s <= 10 ? e.ids.map((i, n) => `<i class="${e.answers[n] ? (e.answers[n].correct ? "hit" : "miss") : n === e.i ? "here" : ""}"></i>`).join("") : '<i class="long" style="--done:' + t + '%"></i>'}</div>`;
    r("#points").innerHTML =
      `<div>${d("star", 23)}<span>答对</span><b>${e.hit}</b></div><div>${d("fire", 24)}<span>连对</span><b>${e.combo}</b></div>`;
    p() && Me();
  }
  function Me() {
    if (!r("#timer")) return;
    const e = Math.max(0, Math.ceil(l.remaining / 1e3));
    r("#timer").textContent = e + " 秒";
    r(".chrono").classList.toggle("urgent", e <= 10);
    r(".chrono i").style.transform = "scaleX(" + Math.max(0, l.remaining / 6e4) + ")";
  }
  function Ae(e) {
    const s = e.q.replace(/([+−]?\d+(?:℃)?)/g, "<b>$1</b>"),
      t =
        e.kind === "axis"
          ? e.id === 63
            ? "找出起点，再确认位置"
            : "点击冰块，或用左右键移动小企鹅"
          : e.kind === "cmp"
            ? "比较两个数的大小"
            : e.kind === "temp"
              ? "每小格表示 1℃"
              : "";
    r("#task").innerHTML =
      `<h2 class="${e.kind === "axis" ? "axisTitle" : e.q.length > 20 ? "longTitle" : "midTitle"}">${s}</h2>${t ? "<p>" + t + "</p>" : ""}`;
  }
  function Se() {
    const e = u(),
      s = f(),
      t = e.pick === null ? s.start : x.find((i) => k(i) === e.pick);
    return `<div class="track">
 <div class="space" aria-hidden="true"><div id="jumper" class="${Math.abs(t) === 4 ? "edge" : ""}" style="--spot:${t}"><div class="jumpBody">${Z}</div></div></div>
 <div class="blocks" role="group" aria-label="选择负四到正四之间的整数">${x.map((i) => c("land", F + "<b>" + k(i) + "</b>", "tile " + (i === 0 ? "zero" : i < 0 ? "below" : "above"), i, "跳到 " + k(i))).join("")}</div>
 <div class="scale" aria-hidden="true"><div class="rule"></div>${x.map((i) => '<i class="' + (i === 0 ? "mid" : "") + '"></i>').join("")}</div>
 <div class="zones"><span>负数</span><span>正数</span></div>
 </div>`;
  }
  function qe(e) {
    return `<div class="comparison"><div>${F}<b>${e.x}</b></div><strong id="sign">?</strong><div>${F}<b>${e.y}</b></div></div>`;
  }
  function Be(e) {
    const s = e.fromC;
    return `<div class="thermoBox">
 <div class="thermometer" role="img" aria-label="${s === null ? "零下十度到十度的温度刻度" : s === 0 ? "液柱在零度处" : "液柱在零度" + (s < 0 ? "下" : "上") + "方" + Math.abs(s) + "格"}">
 <div class="degrees">${Array.from(
   {
     length: 21,
   },
   (t, i) => {
     const n = 10 - i;
     return `<span style="top:${i * 5}%" class="${n === 0 ? "center" : n % 5 === 0 ? "major" : ""}"><b>${n % 5 === 0 ? String(n).replace("-", "−") : ""}</b></span>`;
   },
 ).join("")}</div>
 <div class="tube">${s !== null ? '<i style="height:' + (10 + s) * 5 + '%"></i>' : ""}</div><em>℃</em></div>
 <div class="tempMsg">${s === null ? "气温刻度" : e.id === 24 ? "读一读" : e.level === 7 ? "现在温度" : "起始温度"}<b>${s === null ? "高 ↑ 低 ↓" : e.id === 24 ? "？℃" : String(s).replace("-", "−") + "℃"}</b></div></div>`;
  }
  function Ve(e) {
    return e.kind === "temp"
      ? Be(e)
      : e.kind === "cmp"
        ? qe(e)
        : e.kind === "sign"
          ? '<div class="signboard"><span>−</span><i>0</i><span>+</span></div>'
          : e.kind === "lift"
            ? `<div class="liftBoard"><div class="floors">${[4, 3, 2, 1, -1, -2, -3, -4, -5].map((s) => '<b class="' + (s > 0 ? "up" : "low") + '">' + String(s).replace("-", "−") + "</b>").join("")}</div><div class="floorsKey"><span>地上</span><i>地面</i><span>地下</span></div></div>`
            : '<div class="seaBoard"><b>海平面上方 ＋</b><div><span>海平面 0 米</span></div><b>海平面下方 −</b></div>';
  }
  function Re(e) {
    return `<div class="lesson ${e.kind}"><div class="mascot">${Z}${F}</div>${Ve(e)}</div>
 <div class="options ${e.opts.length === 3 ? "three" : ""}">${e.opts.map((s, t) => c("choice", s, "option", t)).join("")}</div>`;
  }
  function X() {
    const e = u(),
      s = f(),
      t = w();
    if (s.kind === "axis") {
      const i = e.pick === null ? k(s.start) : e.pick;
      for (const n of ne(".tile")) {
        const o = k(Number(n.dataset.v));
        n.classList.toggle("selected", o === i);
        n.classList.toggle("user", e.pick !== null && o === i);
        n.classList.toggle("yes", t && o === s.a);
        n.classList.toggle("no", t && o === i && i !== s.a);
        n.setAttribute("aria-pressed", o === i);
        n.disabled = t;
      }
      r(".moveL") && ((r(".moveL").disabled = i === "−4"), (r(".moveR").disabled = i === "+4"));
    } else
      (ne(".option").forEach((i, n) => {
        const o = s.opts[n];
        i.classList.toggle("selected", o === e.pick);
        i.classList.toggle("yes", t && s.a === o);
        i.classList.toggle("no", t && s.a !== o && e.pick === o);
        i.setAttribute("aria-pressed", o === e.pick);
        i.disabled = t;
      }),
        r("#sign") && (r("#sign").textContent = (t ? s.a : e.pick) || "?"));
  }
  function We(e, s) {
    var P;
    const t = r("#jumper"),
      i = r(".space").clientWidth / 9,
      n =
        t.getBoundingClientRect().left -
        (i * (4.5 + s) + r(".space").getBoundingClientRect().left - t.offsetWidth / 2);
    if (
      ((P = t.getAnimations) == null || P.call(t).forEach((q) => q.cancel()),
      t.style.setProperty("--spot", s),
      t.classList.toggle("edge", Math.abs(s) === 4),
      pe.matches || !t.animate)
    )
      return;
    const o = Math.min(72, Math.abs(e - s) * 9 + 17),
      h = [];
    for (let q = 0; q <= 16; q++) {
      const W = q / 16;
      h.push({
        transform:
          "translate(" +
          n * (1 - W) +
          "px," +
          -4 * W * (1 - W) * o +
          "px) rotate(" +
          Math.sin(Math.PI * W) * Math.sign(s - e) * 9 +
          "deg)",
      });
    }
    t.animate(h, {
      duration: Math.min(530, 285 + Math.abs(s - e) * 38),
      easing: "linear",
    });
  }
  function we() {
    const e = f(),
      s = u(),
      t = r("#controller");
    if (w()) {
      const o = He().correct,
        h = s.answers.length === s.ids.length,
        P = o ? (s.combo >= 3 ? s.combo + " 连对！" : "答对啦！") : "正确答案是 " + e.a;
      t.innerHTML = `<div class="feedback ${o ? "right" : "wrong"}" role="status"><div><b>${d(o ? "check" : "lamp", 21)}${P}</b>${p() ? "" : "<p>" + e.why + "</p>"}</div>
  ${c("submit", (h ? "看成绩" : "下一题") + d("arrow", 20), "primary")}</div>`;
      return;
    }
    const i = e.kind === "axis",
      n = c("hint", d("lamp", 22) + "提示", "hint");
    t.innerHTML = `<div class="controls ${i ? "" : "plain"}">${p() ? "" : n}
 ${i ? c("move", d("left", 25) + "<span>左移</span>", "moveL", -1, "左移一格") + c("move", "<span>右移</span>" + d("arrow", 25), "moveR", 1, "右移一格") : ""}
 ${c("submit", d("check", 23) + (i ? "确认位置" : "确认答案"), "primary")}</div>`;
  }
  function A() {
    r("#notice").hidden = true;
    const e = f();
    r("main").className = (e.kind === "axis" ? "onAxis" : "onQuiz") + (p() ? " sprint" : "");
    te();
    ye();
    Ae(e);
    r("#field").innerHTML = e.kind === "axis" ? Se() : Re(e);
    we();
    X();
  }
  function De() {
    if (pe.matches) return;
    const e = r(".tile.yes,.option.yes");
    if (!e) return;
    const s = e.getBoundingClientRect();
    for (let t = 0; t < 10; t++) {
      const i = document.createElement("span");
      i.className = "spark";
      i.textContent = t % 2 ? "✦" : "★";
      i.style.left = s.x + s.width * 0.5 + "px";
      i.style.top = s.y + s.height * 0.33 + "px";
      document.body.append(i);
      const n = t * Math.PI * 0.2,
        o = Math.cos(n) * (55 + t * 6),
        h = Math.sin(n) * 55 - 55;
      if (!i.animate) {
        i.remove();
        continue;
      }
      const P = i.animate(
        [
          {
            transform: "scale(.4)",
            opacity: 0,
          },
          {
            transform: "translate(" + o * 0.7 + "px," + h + "px) rotate(70deg)",
            opacity: 1,
            offset: 0.5,
          },
          {
            transform: "translate(" + o + "px," + (h + 36) + "px) rotate(110deg)",
            opacity: 0,
          },
        ],
        {
          duration: 600 + t * 35,
        },
      );
      P.onfinish = () => i.remove();
    }
  }
  const C = r("#layer");
  function g(e, s, t, i = "close") {
    m || (B = document.activeElement);
    j();
    m = e;
    z = i;
    r("#notice").hidden = true;
    C.hidden = false;
    r("main").inert = r("header").inert = true;
    document.body.classList.add("locked");
    C.innerHTML = `<section class="popup ${e}" role="dialog" aria-modal="true" aria-labelledby="title"><div class="modalTop"><h2 id="title">${s}</h2>
 ${c(i, d("close", 21), "circle", "", "关闭")}</div><div class="modalContent">${t}</div></section>`;
    r(".modalTop button").focus({
      preventScroll: true,
    });
  }
  function S() {
    j();
    m = "";
    C.hidden = true;
    C.innerHTML = "";
    document.body.classList.remove("locked");
    r("main").inert = r("header").inert = false;
    B != null &&
      B.isConnected &&
      B.focus({
        preventScroll: true,
      });
    U = performance.now();
  }
  const Te = (e, s = 18) =>
    '<div class="stars">' +
    [1, 2, 3]
      .map((t) => '<span class="' + (e >= t ? "earned" : "") + '">' + d("star", s) + "</span>")
      .join("") +
    "</div>";
  function oe() {
    const e = a.bests.filter((s) => s >= 6).length;
    g(
      "levels",
      "选择关卡",
      `<div class="levelStats"><span>已通过 ${e} / 8 关</span><span>${d("star")} ${a.bests.reduce((s, t) => s + E(t), 0)} / 24</span></div>
 <div class="levelGrid">${R.map((s, t) => {
   const i = a.bests[t],
     n = a.stages[t],
     h =
       n && !n.done && n.answers.length > 0
         ? n.answers.length === 8
           ? "查看成绩"
           : "继续第 " + (n.i + 1) + " 题"
         : i >= 0
           ? "最佳 " + i + " / 8"
           : "共 8 题";
   return c(
     "level",
     `<span class="stageName"><i>${t + 1}</i>${s}</span><span class="stageStat">${Te(E(i), 14)}<small>${h}</small></span>`,
     t === a.idx && !l ? "current" : "",
     t,
   );
 }).join("")}</div><p class="fine">每关答对 6 题过关，答对 7 题得两星，全对得三星。</p>`,
    );
  }
  function Ue() {
    if (p() || w()) return;
    const e = f();
    g(
      "tip",
      "小企鹅提示",
      `<div class="tipText">${Z}<p>${e.hint}</p></div>
 ${e.kind === "axis" ? '<div class="miniAxis"><span>← 数变小</span><b>0</b><span>数变大 →</span></div>' : ""}
 ${c("close", "我来试试", "primary")}`,
    );
    v("ice");
  }
  const ce = (e, s) => (a.sound ? c("listen", d("sound", 17) + s, "listen", e) : "");
  function Fe() {
    g(
      "help",
      "怎么玩？",
      `<h3>冰原闯关</h3><p>点冰块，小企鹅就会跳过去。也可以用左右按钮逐格移动。想好后点「确认位置」。数轴上每一格表示 1。</p>
 ${ce("axis", "听玩法") + ce("zero", "认识 0")}
 <p>遇到选择题，先选答案再确认。每关 8 题，答对 6 题过关。点关卡名可自由选关。</p>
 <h3>错题本</h3><p>错题会自动保存，重练答对后移出。闯关进度和成绩保存在当前浏览器。</p>
 <div class="asideNote">电脑可用 ← → 键移动，数字键选答案，回车键确认或继续。</div>
 ${c("close", "知道了", "primary")}`,
    );
  }
  function Je() {
    g(
      "intro",
      "60 秒挑战",
      `<div class="heroTip">${Z}<h3>一分钟能答对几题？</h3><p>从八关中随机抽题，不重复。答题后自动换题。<br>闯关进度为你保留。</p>
 <div class="best">${d("star", 23)} 个人最佳　${a.high} 题</div></div>
 ${c("start", d("play") + "开始挑战", "primary") + c("close", "稍后再来", "secondary")}`,
    );
  }
  function J() {
    g(
      "paused",
      "挑战暂停",
      `<div class="heroTip">${Z}<h3>还剩 ${Math.ceil(l.remaining / 1e3)} 秒</h3><p>已答对 ${l.hit} 题，最高连对 ${l.streak} 题。</p></div>
 ${c("close", d("play") + "继续挑战", "primary") + c("end", "结束挑战", "secondary")}`,
    );
  }
  function xe() {
    const e = Y(),
      s = e
        .map((i) => {
          const n = N[i],
            o = a.wrong[i];
          return `<div class="record"><small>${R[n.level]} · 错 ${o.count} 次</small><b>${je(n)}</b>
  <div class="split"><span>你选了 ${o.value}</span><span>正确答案 ${n.a}</span></div>
  <p>${n.why}</p>${p() && !l.done ? "" : c("retryOne", "重练这题" + d("right", 14), "miniBtn", i)}</div>`;
        })
        .join(""),
      t = p() && !l.done ? "<p>结束限时挑战后可重练。</p>" : c("review", "重练全部错题", "primary");
    g(
      "wrongbook",
      "错题本",
      e.length
        ? `<p>共 ${e.length} 道，重练答对就会移出。</p>${t}${s}`
        : `<div class="heroTip">${Z}<h3>暂时没有错题</h3><p>答错的题目和解析会自动保存在这里。</p></div>${c("close", "继续挑战", "primary")}`,
      u().done ? "summary" : "close",
    );
  }
  function je(e) {
    return (
      e.q +
      (e.kind === "cmp" ? "　" + e.x + " ○ " + e.y : "") +
      (e.kind === "temp" && e.fromC !== null
        ? "（温度计显示 " + String(e.fromC).replace("-", "−") + "℃）"
        : "")
    );
  }
  function ie() {
    const e = u(),
      s = e.answers.length,
      t = e.hit >= 6,
      i = p() ? "挑战结束" : H() ? "重练完成" : t ? "闯关成功" : "再接再厉",
      n = e.answers.some((h) => !h.correct);
    let o = "";
    l
      ? p() && (o += c("start", "再挑战一次", "primary"))
      : (t && a.idx < 7 && (o += c("forward", "下一关" + d("arrow", 20), "primary")),
        (o += c("again", "再练一遍", o ? "secondary" : "primary")),
        (o += c(
          "levels",
          a.bests.every((h) => h >= 6) ? "已全通关 · 查看星星" : "选择其他关卡",
          "secondary",
        )));
    n && (o += c("missed", "重练本轮错题", o ? "secondary" : "primary"));
    l && (o += c("home", "返回冰原闯关", o ? "secondary" : "primary"));
    g(
      "summary",
      i,
      `<div class="heroTip">${l ? Z : Te(E(e.hit), 48)}<h3>答对 ${e.hit} / ${s} 题</h3>
 <p>${p() ? "个人最佳 " + a.high + " 题" : H() ? "错题本还剩 " + Y().length + " 道" : t ? R[a.idx] + " · 本关最佳 " + a.bests[a.idx] + " 题" : "再答对 " + (6 - e.hit) + " 题就能过关了。"}</p></div>
 <div class="resultStats"><span>正确率 <b>${s ? Math.round((e.hit / s) * 100) : 0}%</b></span><span>最高连对 <b>${e.streak}</b></span></div>
 ${s ? c("details", "回顾本轮答题" + d("right", 16), "reviewLink") : ""}${o}`,
      "home",
    );
  }
  function Ne() {
    g(
      "details",
      "本轮答题回顾",
      u()
        .answers.map((e, s) => {
          const t = N[e.id];
          return `<div class="record"><b>${s + 1}. ${je(t)}</b><div class="split">${e.correct ? "" : "<span>你选了 " + e.value + "</span>"}<span>正确答案 ${t.a}</span></div><p>${t.why}</p></div>`;
        })
        .join("") + c("summary", "返回成绩", "primary"),
      "summary",
    );
  }
  function K(e, s, t) {
    r("#notice").hidden = true;
    e !== "listen" && j();
    const i = Number(s);
    switch (e) {
      case "sound":
        a.sound = !a.sound;
        M();
        te();
        a.sound ? v("select") : b == null || b.pause();
        L(a.sound ? "声音已开启" : "声音已关闭");
        break;
      case "mode":
        p() ? J() : H() ? le() : i ? Je() : oe();
        break;
      case "submit":
        ve();
        break;
      case "land":
        me(i);
        break;
      case "move":
        he(i);
        break;
      case "choice":
        fe(i);
        break;
      case "levels":
        oe();
        break;
      case "level":
        G(i);
        break;
      case "forward":
        G(a.idx + 1);
        break;
      case "again":
        Le();
        break;
      case "hint":
        Ue();
        break;
      case "help":
        Fe();
        break;
      case "listen":
        v(s, t);
        break;
      case "start":
        ge();
        break;
      case "pause":
        J();
        break;
      case "end":
        S();
        _();
        break;
      case "book":
        xe();
        break;
      case "details":
        Ne();
        break;
      case "summary":
        ie();
        break;
      case "retryOne":
        D([i]);
        break;
      case "review":
        D();
        break;
      case "missed":
        D(
          u()
            .answers.filter((n) => !n.correct)
            .map((n) => n.id),
        );
        break;
      case "exit":
        le();
        break;
      case "home":
        ke();
        break;
      case "close":
        Ce();
        break;
    }
  }
  function le() {
    g(
      "leave",
      "退出错题重练？",
      "<p>已经答对的题目会从错题本中移出，其他题目可以下次再练。</p>" +
        c("close", "继续重练", "primary") +
        c("home", "返回闯关", "secondary"),
    );
  }
  document.addEventListener("click", (e) => {
    const s = e.target.closest("button");
    if (e.target === C) {
      K(z);
      return;
    }
    if (
      !(!s || s.disabled || (m && !C.contains(s))) &&
      !(!m && p() && !I()) &&
      (K(s.dataset.act, s.dataset.v, s), !e.detail && !m && !s.isConnected)
    ) {
      const t = r(`[data-act="${s.dataset.act}"][data-v="${s.dataset.v}"]`);
      t &&
        t.focus({
          preventScroll: true,
        });
    }
  });
  document.addEventListener("keydown", (e) => {
    var s, t, i;
    if (!(e.altKey || e.ctrlKey || e.metaKey)) {
      if (e.key === "Escape") {
        m ? K(z) : se();
        return;
      }
      if (!m) {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          f().kind === "axis" &&
            (e.preventDefault(),
            he(e.key === "ArrowLeft" ? -1 : 1),
            (s = document.activeElement) == null || s.blur());
          return;
        }
        if (!e.repeat) {
          if (/^[1-4]$/.test(e.key) && f().kind !== "axis") {
            fe(Number(e.key) - 1);
            (t = document.activeElement) == null || t.blur();
            return;
          }
          e.key === "Enter" &&
            (!e.target.closest("button") ||
              ["move", "land", "choice", "submit"].includes(
                (i = e.target.closest("button")) == null ? undefined : i.dataset.act,
              )) &&
            (e.preventDefault(), ve());
        }
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (se(), j(), b == null || b.pause());
  });
  window.addEventListener("pagehide", se);
  r("#world").innerHTML =
    `<picture><source media="(max-aspect-ratio: 9/10)" srcset="${V("assets/snow.webp")}"><img src="${V("assets/arctic.webp")}" alt="" fetchpriority="high"></picture>`;
  A();
  Q().done && ie();
  O || L("浏览器限制了存储，本次练习可能无法保存");
  setInterval(I, 60);
})();
