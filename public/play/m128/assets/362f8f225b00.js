(() => {
  const C = [
      {
        k: 0,
        q: "v",
        v: 60,
        t: 3,
        b: 0,
        x: 0,
        r: 0,
        s: 180,
        ask: "从小镇到灯塔有180千米。黄车要用3小时匀速到达，每小时应行驶多少千米？",
        options: [50, 60, 70],
      },
      {
        k: 0,
        q: "s",
        v: 45,
        t: 2,
        b: 0,
        x: 0,
        r: 0,
        s: 90,
        ask: "黄车从小镇出发，每小时行驶45千米。行驶2小时能走多少千米？",
        options: [90, 100, 110],
      },
      {
        k: 0,
        q: "t",
        v: 70,
        t: 4,
        b: 0,
        x: 0,
        r: 0,
        s: 280,
        ask: "从小镇到灯塔有280千米。黄车每小时行驶70千米，几小时能到达？",
        options: [2, 3, 4],
      },
      {
        k: 0,
        q: "v",
        v: 50,
        t: 5,
        b: 0,
        x: 0,
        r: 0,
        s: 250,
        ask: "从小镇到灯塔有250千米。黄车要用5小时匀速到达，每小时应行驶多少千米？",
        options: [40, 50, 60],
      },
      {
        k: 0,
        q: "t",
        v: 80,
        t: 2,
        b: 0,
        x: 0,
        r: 0,
        s: 160,
        ask: "从小镇到灯塔有160千米。黄车每小时行驶80千米，几小时能到达？",
        options: [2, 3, 4],
      },
      {
        k: 0,
        q: "s",
        v: 65,
        t: 4,
        b: 0,
        x: 0,
        r: 0,
        s: 260,
        ask: "黄车从小镇出发，每小时行驶65千米。行驶4小时能走多少千米？",
        options: [200, 230, 260],
      },
      {
        k: 0,
        q: "v",
        v: 75,
        t: 4,
        b: 0,
        x: 0,
        r: 0,
        s: 300,
        ask: "从小镇到灯塔有300千米。黄车要用4小时匀速到达，每小时应行驶多少千米？",
        options: [75, 85, 95],
      },
      {
        k: 0,
        q: "t",
        v: 55,
        t: 6,
        b: 0,
        x: 0,
        r: 0,
        s: 330,
        ask: "从小镇到灯塔有330千米。黄车每小时行驶55千米，几小时能到达？",
        options: [5, 6, 7],
      },
      {
        k: 1,
        q: "t",
        v: 60,
        t: 3,
        b: 40,
        x: 0,
        r: 0,
        s: 300,
        ask: "两车相距300千米，同时相向出发。黄车每小时行驶60千米，蓝车每小时行驶40千米。几小时后相遇？",
        options: [1, 2, 3],
      },
      {
        k: 1,
        q: "s",
        v: 45,
        t: 2,
        b: 55,
        x: 0,
        r: 0,
        s: 200,
        ask: "两车同时相向出发，2小时后相遇。黄车每小时行驶45千米，蓝车每小时行驶55千米。出发时两车相距多少千米？",
        options: [170, 200, 230],
      },
      {
        k: 1,
        q: "v",
        v: 70,
        t: 4,
        b: 50,
        x: 0,
        r: 0,
        s: 480,
        ask: "两车相距480千米，同时相向出发，4小时后相遇。蓝车每小时行驶50千米，黄车每小时行驶多少千米？",
        options: [70, 80, 90],
      },
      {
        k: 1,
        q: "t",
        v: 50,
        t: 4,
        b: 65,
        x: 0,
        r: 0,
        s: 460,
        ask: "两车相距460千米，同时相向出发。黄车每小时行驶50千米，蓝车每小时行驶65千米。几小时后相遇？",
        options: [2, 3, 4],
      },
      {
        k: 1,
        q: "s",
        v: 75,
        t: 3,
        b: 45,
        x: 0,
        r: 0,
        s: 360,
        ask: "两车同时相向出发，3小时后相遇。黄车每小时行驶75千米，蓝车每小时行驶45千米。出发时两车相距多少千米？",
        options: [360, 390, 420],
      },
      {
        k: 1,
        q: "v",
        v: 55,
        t: 2,
        b: 80,
        x: 0,
        r: 0,
        s: 270,
        ask: "两车相距270千米，同时相向出发，2小时后相遇。蓝车每小时行驶80千米，黄车每小时行驶多少千米？",
        options: [45, 55, 65],
      },
      {
        k: 1,
        q: "t",
        v: 65,
        t: 5,
        b: 35,
        x: 0,
        r: 0,
        s: 500,
        ask: "两车相距500千米，同时相向出发。黄车每小时行驶65千米，蓝车每小时行驶35千米。几小时后相遇？",
        options: [3, 4, 5],
      },
      {
        k: 1,
        q: "v",
        v: 85,
        t: 3,
        b: 65,
        x: 0,
        r: 0,
        s: 450,
        ask: "两车相距450千米，同时相向出发，3小时后相遇。蓝车每小时行驶65千米，黄车每小时行驶多少千米？",
        options: [75, 85, 95],
      },
      {
        k: 2,
        q: "t",
        v: 80,
        t: 3,
        b: 60,
        x: 0,
        r: 0,
        s: 60,
        ask: "蓝车在黄车前面60千米，两车同时同向出发。黄车每小时行驶80千米，蓝车每小时行驶60千米。几小时后黄车追上蓝车？",
        options: [1, 2, 3],
      },
      {
        k: 2,
        q: "s",
        v: 70,
        t: 2,
        b: 45,
        x: 0,
        r: 0,
        s: 50,
        ask: "两车同时同向出发，黄车每小时行驶70千米，蓝车每小时行驶45千米。2小时后黄车追上蓝车。出发时蓝车领先多少千米？",
        options: [50, 60, 70],
      },
      {
        k: 2,
        q: "v",
        v: 75,
        t: 4,
        b: 55,
        x: 0,
        r: 0,
        s: 80,
        ask: "蓝车领先80千米，两车同时同向出发。蓝车每小时行驶55千米，黄车用4小时追上蓝车。黄车每小时行驶多少千米？",
        options: [65, 75, 85],
      },
      {
        k: 2,
        q: "t",
        v: 85,
        t: 4,
        b: 60,
        x: 0,
        r: 0,
        s: 100,
        ask: "蓝车在黄车前面100千米，两车同时同向出发。黄车每小时行驶85千米，蓝车每小时行驶60千米。几小时后黄车追上蓝车？",
        options: [4, 5, 6],
      },
      {
        k: 2,
        q: "v",
        v: 90,
        t: 3,
        b: 50,
        x: 0,
        r: 0,
        s: 120,
        ask: "蓝车领先120千米，两车同时同向出发。蓝车每小时行驶50千米，黄车用3小时追上蓝车。黄车每小时行驶多少千米？",
        options: [80, 90, 100],
      },
      {
        k: 2,
        q: "s",
        v: 80,
        t: 5,
        b: 65,
        x: 0,
        r: 0,
        s: 75,
        ask: "两车同时同向出发，黄车每小时行驶80千米，蓝车每小时行驶65千米。5小时后黄车追上蓝车。出发时蓝车领先多少千米？",
        options: [55, 65, 75],
      },
      {
        k: 2,
        q: "t",
        v: 65,
        t: 5,
        b: 50,
        x: 0,
        r: 0,
        s: 75,
        ask: "蓝车在黄车前面75千米，两车同时同向出发。黄车每小时行驶65千米，蓝车每小时行驶50千米。几小时后黄车追上蓝车？",
        options: [4, 5, 6],
      },
      {
        k: 2,
        q: "v",
        v: 85,
        t: 6,
        b: 55,
        x: 0,
        r: 0,
        s: 180,
        ask: "蓝车领先180千米，两车同时同向出发。蓝车每小时行驶55千米，黄车用6小时追上蓝车。黄车每小时行驶多少千米？",
        options: [65, 75, 85],
      },
      {
        k: 3,
        q: "s",
        v: 50,
        t: 2,
        b: 40,
        x: 0,
        r: 0,
        s: 180,
        ask: "两车从同一地点同时背向出发。黄车每小时行驶50千米，蓝车每小时行驶40千米。2小时后相距多少千米？",
        options: [180, 210, 240],
      },
      {
        k: 3,
        q: "t",
        v: 45,
        t: 3,
        b: 55,
        x: 0,
        r: 0,
        s: 300,
        ask: "两车从同一地点同时背向出发。黄车每小时行驶45千米，蓝车每小时行驶55千米。几小时后相距300千米？",
        options: [1, 2, 3],
      },
      {
        k: 3,
        q: "v",
        v: 65,
        t: 2,
        b: 55,
        x: 0,
        r: 0,
        s: 240,
        ask: "两车从同一地点同时背向出发，2小时后相距240千米。蓝车每小时行驶55千米，黄车每小时行驶多少千米？",
        options: [55, 65, 75],
      },
      {
        k: 3,
        q: "s",
        v: 70,
        t: 4,
        b: 60,
        x: 0,
        r: 0,
        s: 520,
        ask: "两车从同一地点同时背向出发。黄车每小时行驶70千米，蓝车每小时行驶60千米。4小时后相距多少千米？",
        options: [470, 520, 570],
      },
      {
        k: 3,
        q: "t",
        v: 65,
        t: 5,
        b: 45,
        x: 0,
        r: 0,
        s: 550,
        ask: "两车从同一地点同时背向出发。黄车每小时行驶65千米，蓝车每小时行驶45千米。几小时后相距550千米？",
        options: [5, 6, 7],
      },
      {
        k: 3,
        q: "s",
        v: 85,
        t: 3,
        b: 35,
        x: 0,
        r: 0,
        s: 360,
        ask: "两车从同一地点同时背向出发。黄车每小时行驶85千米，蓝车每小时行驶35千米。3小时后相距多少千米？",
        options: [300, 330, 360],
      },
      {
        k: 3,
        q: "v",
        v: 50,
        t: 4,
        b: 75,
        x: 0,
        r: 0,
        s: 500,
        ask: "两车从同一地点同时背向出发，4小时后相距500千米。蓝车每小时行驶75千米，黄车每小时行驶多少千米？",
        options: [40, 50, 60],
      },
      {
        k: 3,
        q: "t",
        v: 75,
        t: 6,
        b: 65,
        x: 0,
        r: 0,
        s: 840,
        ask: "两车从同一地点同时背向出发。黄车每小时行驶75千米，蓝车每小时行驶65千米。几小时后相距840千米？",
        options: [6, 7, 8],
      },
      {
        k: 4,
        q: "s",
        v: 60,
        t: 5,
        b: 40,
        x: 2,
        r: 1,
        s: 200,
        ask: "黄车先以每小时40千米的速度行驶2小时，休息1小时。再以每小时60千米的速度行驶2小时。一共行驶多少千米？",
        options: [140, 170, 200],
      },
      {
        k: 4,
        q: "t",
        v: 70,
        t: 4,
        b: 50,
        x: 1,
        r: 1,
        s: 190,
        ask: "黄车先以每小时50千米的速度行驶1小时，休息1小时。余下140千米按每小时70千米行驶。算上休息，全程共用几小时？",
        options: [4, 5, 6],
      },
      {
        k: 4,
        q: "v",
        v: 65,
        t: 6,
        b: 55,
        x: 2,
        r: 1,
        s: 305,
        ask: "黄车先以每小时55千米的速度行驶2小时，休息1小时。全程305千米，含休息共用6小时。第二段每小时行驶多少千米？",
        options: [55, 65, 75],
      },
      {
        k: 4,
        q: "s",
        v: 75,
        t: 6,
        b: 60,
        x: 3,
        r: 1,
        s: 330,
        ask: "黄车先以每小时60千米的速度行驶3小时，休息1小时。再以每小时75千米的速度行驶2小时。一共行驶多少千米？",
        options: [270, 300, 330],
      },
      {
        k: 4,
        q: "v",
        v: 50,
        t: 5,
        b: 80,
        x: 1,
        r: 1,
        s: 230,
        ask: "黄车先以每小时80千米的速度行驶1小时，休息1小时。全程230千米，含休息共用5小时。第二段每小时行驶多少千米？",
        options: [50, 60, 70],
      },
      {
        k: 4,
        q: "t",
        v: 80,
        t: 7,
        b: 45,
        x: 2,
        r: 2,
        s: 330,
        ask: "黄车先以每小时45千米的速度行驶2小时，休息2小时。余下240千米按每小时80千米行驶。算上休息，全程共用几小时？",
        options: [6, 7, 8],
      },
      {
        k: 4,
        q: "s",
        v: 65,
        t: 8,
        b: 55,
        x: 3,
        r: 2,
        s: 360,
        ask: "黄车先以每小时55千米的速度行驶3小时，休息2小时。再以每小时65千米的速度行驶3小时。一共行驶多少千米？",
        options: [300, 330, 360],
      },
      {
        k: 4,
        q: "t",
        v: 75,
        t: 8,
        b: 50,
        x: 3,
        r: 1,
        s: 450,
        ask: "黄车先以每小时50千米的速度行驶3小时，休息1小时。余下300千米按每小时75千米行驶。算上休息，全程共用几小时？",
        options: [8, 9, 10],
      },
    ],
    et = ["单车", "相遇", "追及", "背向", "分段"],
    $ = {
      v: "千米/时",
      s: "千米",
      t: "小时",
    },
    Ht = {
      v: "速度",
      s: "路程",
      t: "时间",
    },
    W = (t) => String(Math.round(t * 100) / 100);
  function O(t) {
    return t.q === "s"
      ? ["路程", "起始距离", "领先距离", "相距路程", "总路程"][t.k]
      : t.q === "v"
        ? t.k === 4
          ? "第二段速度"
          : "黄车速度"
        : ["行驶时间", "相遇时间", "追及时间", "行驶时间", "总用时"][t.k];
  }
  function Q(t, e) {
    const { v: s, t: r, b: d, x: c, r: l, k: a, s: i } = t,
      m = Math.max(0, Math.min(r, e / 60));
    let b = s * m,
      M = d * m,
      h = false;
    a === 4 && ((b = d * Math.min(m, c) + s * Math.max(0, m - c - l)), (h = m >= c && m < c + l));
    const w = [0, i - M, i + M, -M, 0][a],
      p = [i - b, w - b, w - b, i - (b + M), i - b][a];
    return {
      a: b,
      blue: w,
      B: a === 4 ? 0 : M,
      gap: p,
      rest: h,
      h: m,
    };
  }
  function Lt(t) {
    const { s: e, k: s, t: r, b: d } = t,
      c = Q(t, r * 60);
    let l = 0,
      a = Math.max(e, c.a, c.blue);
    s === 3 && ((l = -c.B), (a = Math.max(c.a, e - c.B)));
    const i = (b) => (100 * (b - l)) / (a - l),
      m = s === 3 ? e - c.B : e;
    return {
      pct: i,
      start: i(0),
      other: i(s === 3 ? 0 : s === 1 || s === 2 ? e : 0),
      finish: i(m),
      total: a - l,
    };
  }
  function St(t) {
    return ["全程", "出发时相距", "蓝车领先", "目标距离", "全程"][t.k];
  }
  function Bt(t) {
    const e = Q(t, t.t * 60),
      s = Math.abs(Math.round(e.gap)),
      r = e.gap < 0;
    return s
      ? [
          `黄车行驶了 ${e.a} 千米，${r ? "超过终点" : "离终点还差"} ${s} 千米。`,
          r ? `两车已经相遇又分开了 ${s} 千米。` : `两车还差 ${s} 千米才相遇。`,
          r ? `黄车已经超过蓝车 ${s} 千米。` : `黄车还落后蓝车 ${s} 千米。`,
          `现在相距 ${e.a + e.B} 千米，比目标${r ? "多" : "少"} ${s} 千米。`,
          `算上休息，一共行驶 ${e.a} 千米，${r ? "多走了" : "还差"} ${s} 千米。`,
        ][t.k]
      : [
          `正好到达！${t.v} × ${t.t} ＝ ${t.s}（千米）`,
          `正好相遇！两车共行驶 ${t.s} 千米。`,
          `追上啦！黄车恰好多行驶 ${t.s} 千米。`,
          `正好相距 ${t.s} 千米！两车的路程相加就对了。`,
          `正好到达！实际行驶 ${t.t - t.r} 小时，停车 ${t.r} 小时。`,
        ][t.k];
  }
  function Ct(t) {
    let { k: e, q: s, v: r, t: d, b: c, x: l, r: a, s: i } = t,
      m = [];
    const b = t[s],
      M = $[s],
      h = (p, k) => m.push([p, k]);
    let w = "";
    if (e === 0) {
      const p = {
        s: "路程＝速度 × 时间",
        v: "速度＝路程 ÷ 时间",
        t: "时间＝路程 ÷ 速度",
      }[s];
      w = {
        s: "每小时走的路程相同。知道每小时走多远和走几小时，用乘法。",
        v: "把总路程平均分给每个小时，就知道每小时要走多少千米。",
        t: "总路程里有几个“每小时的路程”，就要行驶几小时。",
      }[s];
      h(
        p,
        {
          s: `${r} × ${d} ＝ ${i}（千米）`,
          v: `${i} ÷ ${d} ＝ ${r}（千米/时）`,
          t: `${i} ÷ ${r} ＝ ${d}（小时）`,
        }[s],
      );
    } else if (e !== 4) {
      const p = e === 2,
        k = p ? r - c : r + c,
        q = p ? "速度差" : "速度和",
        dt = e === 1 ? "靠近" : p ? "追近" : "远离",
        ut = e === 1 ? "出发时的距离" : p ? "原来领先的距离" : "两车相距的路程";
      w = [
        null,
        "两车相向而行，每过一小时，两车间的距离就缩短两车一小时路程的和。",
        "两车同向而行。黄车每小时比蓝车多走的路程，就是每小时追近的距离。",
        "从同一点背向出发，两车之间的距离就是它们各自行驶的路程之和。",
      ][e];
      s === "v"
        ? (h(`先算${q}，看两车每小时${dt}多少千米`, `${i} ÷ ${d} ＝ ${k}（千米/时）`),
          h(
            p ? "黄车速度＝蓝车速度＋速度差" : "黄车速度＝速度和－蓝车速度",
            p ? `${c} ＋ ${k} ＝ ${r}（千米/时）` : `${k} － ${c} ＝ ${r}（千米/时）`,
          ))
        : (h(`算出${q}，即每小时${dt}的距离`, `${r} ${p ? "－" : "＋"} ${c} ＝ ${k}（千米/时）`),
          s === "s"
            ? h(`${ut}＝${q} × 时间`, `${k} × ${d} ＝ ${i}（千米）`)
            : h(`时间＝${ut} ÷ ${q}`, `${i} ÷ ${k} ＝ ${d}（小时）`));
    } else {
      const p = d - l - a,
        k = l * c,
        q = p * r;
      w =
        s === "t"
          ? "先求出第二段行车时间。计算总用时时，别漏掉中间休息的时间。"
          : "停车休息时，时间在走，路程不增加。把行驶过程分成两段来计算。";
      s === "t"
        ? (h("第二段行驶时间＝剩余路程 ÷ 第二段速度", `${q} ÷ ${r} ＝ ${p}（小时）`),
          h("总用时＝第一段时间＋休息时间＋第二段时间", `${l} ＋ ${a} ＋ ${p} ＝ ${d}（小时）`))
        : (h("第一段行驶的路程", `${c} × ${l} ＝ ${k}（千米）`),
          s === "s"
            ? (h("第二段行驶的路程", `${r} × ${p} ＝ ${q}（千米）`),
              h("两段路程相加，休息时不增加路程", `${k} ＋ ${q} ＝ ${i}（千米）`))
            : (h(
                "第二段的路程和实际行驶时间",
                `${i} － ${k} ＝ ${q}（千米）<br>${d} － ${l} － ${a} ＝ ${p}（小时）`,
              ),
              h("第二段速度＝第二段路程 ÷ 第二段时间", `${q} ÷ ${p} ＝ ${r}（千米/时）`)));
    }
    return {
      hint: w,
      steps: m,
      result: b,
      unit: M,
    };
  }
  const n = (t, e = document) => e.querySelector(t),
    R = (t, e = document) => [...e.querySelectorAll(t)],
    At = {
      grid: '<g stroke-width="1" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></g>',
      help: '<path stroke-width="3.1" d="M6.6 8.3a5.5 5.5 0 1 1 8.3 4.3c-2.3 1.3-2.9 1.5-2.9 3.2"/><circle cx="12" cy="20.2" r=".85" fill="currentColor"/>',
      sound:
        '<path d="M2 9h4l5-5v16l-5-5H2z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
      mute: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      check: '<path d="m4 13 5.5 5.5L20 6" stroke-width="3"/>',
      reset: '<path d="M4 9A8.6 8.6 0 1 1 4 16M3 3v7h7"/>',
      hint: '<path fill="#ffd53c" stroke="#ee8f13" d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z"/><path d="M10 21h4" stroke="#a65507"/><path d="M9 8q0-2 2-2.5" stroke="white"/>',
      star: '<path fill="#ffcb27" stroke="#f89b08" d="m12 2 3 6.4 7.1 1-5.3 4.9 1.5 7.1-6.3-3.7-6.3 3.7 1.5-7.1-5.3-4.9 7.1-1Z" stroke-width="1.55"/>',
      time: '<circle cx="12" cy="12" r="9.4"/><path d="M12 6v6l4 2"/>',
      pin: '<path d="M4 10a8 8 0 0 1 16 0q0 5-8 12-8-7-8-12Z"/><circle cx="12" cy="10" r="2.6"/>',
      log: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M8 11h8m-8 5h6"/>',
      t0: '<path d="M3 10h13l-2-5H7L5 10m-2 0v7h2m5 0h5m4 0h2v-5l-5-2M10 5v5"/><circle cx="7.5" cy="17.5" r="2.3"/><circle cx="17.5" cy="17.5" r="2.3"/>',
      t1: '<path d="M1 12h9m-4-4 4 4-4 4m17-4h-9m4-4-4 4 4 4"/>',
      t2: '<path d="m3 6 6 6-6 6m7-12 6 6-6 6m7-12 6 6-6 6"/>',
      t3: '<path d="M9 12H1m5-5-5 5 5 5m9-5h8m-5-5 5 5-5 5"/>',
      t4: '<path d="M5 17h11q6 0 4-5-1-2-5-2H8Q3 10 5 6q1-2 5-2h6"/><circle cx="4" cy="17" r="2"/><circle cx="18" cy="4" r="2"/>',
      go: '<path d="M6 4.4q0-2 2-1l12 7.6q1.6 1 0 2L8 20.6q-2 1-2-1Z" fill="currentColor"/>',
      pause: '<path d="M8 5v14M16 5v14" stroke-width="4.5"/>',
      next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      flag: '<path d="M5 21V4q3-2 8 0t7 0v10q-3 2-7 0t-8 0M5 3v1"/>',
    },
    v = (t) =>
      `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">${At[t]}</svg>`,
    f = (t, e, s = "", r = "") =>
      `<button data-c="${t}" class="${s}" ${r ? 'aria-label="' + r + '"' : ""}>${e}</button>`;
  function Nt(t, e) {
    return `<svg viewBox="0 0 80 45" class="meter" aria-hidden="true">
 <path d="M6 39a34 34 0 1 1 68 0" fill="none" stroke="currentColor" stroke-width="6" opacity=".22" stroke-linecap="round"/>
 <path d="M6 39a34 34 0 1 1 68 0" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="${(100 * t) / 120} 100"/>
 ${Array.from(
   {
     length: 7,
   },
   (s, r) =>
     `<path d="M40 13v4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" transform="rotate(${r * 28 - 84} 40 39)"/>`,
 ).join("")}
 <path fill="currentColor" d="M36 38 40 11 44 38Z" transform="rotate(${(t / 120 - 0.5) * 180} 40 39)"/><circle cx="40" cy="39" r="5" fill="currentColor"/></svg>`;
  }
  const mt = "trip.seashore.v1",
    ot = n("#veil"),
    K = n("#sheet"),
    I = n("main"),
    Pt = n("#track"),
    H = n("#scrub");
  let o = {
    level: 0,
    passed: [],
    errors: [],
    audio: true,
    rate: 1,
  };
  try {
    const t = JSON.parse(localStorage.getItem(mt)),
      e = (s) => Number.isInteger(s) && !!C[s];
    t &&
      e(t.level) &&
      [t.passed, t.errors].every((s) => Array.isArray(s) && s.every(e)) &&
      ((o.level = t.level),
      (o.passed = [...new Set(t.passed)]),
      (o.errors = [...new Set(t.errors)]),
      (o.audio = t.audio !== false),
      [1, 2, 4].includes(t.rate) && (o.rate = t.rate));
  } catch {}
  let pt;
  function D(t) {
    const e = n("#message");
    e.textContent = t;
    e.hidden = false;
    clearTimeout(pt);
    pt = setTimeout(() => (e.hidden = true), 2400);
  }
  function _() {
    try {
      localStorage.setItem(mt, JSON.stringify(o));
    } catch {
      D("当前浏览器无法保存，下次打开可能会重置进度。");
    }
  }
  const U = new Audio(),
    z = new Audio(),
    j = n("#listen"),
    bt = (t) => {
      var e;
      return (
        ((e = document.getElementById("snd-" + t)) == null ? undefined : e.textContent) ||
        "./audio/" + t + ".mp3"
      );
    };
  function x(t) {
    !o.audio || !U.paused || ((z.src = bt(t)), (z.volume = 0.56), z.play().catch(() => {}));
  }
  function gt() {
    const t = n("#sound");
    t.innerHTML = v(o.audio ? "sound" : "mute");
    t.title = o.audio ? "关闭游戏音效" : "打开游戏音效";
    t.setAttribute("aria-label", t.title);
  }
  function L() {
    U.pause();
    j.innerHTML = v("sound") + "听题";
    j.classList.remove("speaking");
    j.setAttribute("aria-label", "朗读题目");
  }
  U.onended = L;
  function Tt() {
    if (j.classList.contains("speaking")) {
      L();
      return;
    }
    B();
    z.pause();
    U.src = bt("q" + (o.level + 1));
    j.innerHTML = v("stop") + "停止";
    j.classList.add("speaking");
    j.setAttribute("aria-label", "停止读题");
    U.play().catch((t) => {
      t.name !== "AbortError" && (L(), D("读题音频加载失败，请重试。"));
    });
  }
  let u,
    g,
    N,
    S = null,
    y = 0,
    T = false,
    lt = 0,
    nt = 0,
    E = false,
    A = false,
    ct = false,
    at = false,
    X = false;
  const J = (t) => et[t] + (t === 0 || t === 4 ? "行驶" : "问题");
  function kt() {
    n("#score").innerHTML = v("star") + o.passed.length + " / 40";
    n("#level").innerHTML = `第 ${o.level + 1} 关 <span>求${O(u)}</span>`;
    n("#nav").innerHTML = et
      .map((t, e) => f("type" + e, v("t" + e) + t, e === u.k ? "selected" : "", J(e)))
      .join("");
    n("#nav .selected").setAttribute("aria-current", "page");
  }
  function It() {
    const t = u.q === "v" ? "gauge" : u.q === "t" ? "clock" : "roadnum";
    n("#options").innerHTML = u.options
      .map((e, s) =>
        f(
          "opt" + s,
          (u.q === "v" ? Nt(e, s) : v(u.q === "t" ? "time" : "pin")) +
            `<span><b>${e}</b><small>${$[u.q]}</small></span>`,
          "option " + t + " color" + s,
          `选择 ${e} ${$[u.q]}`,
        ),
      )
      .join("");
    yt();
  }
  function yt() {
    R(".option").forEach((t, e) => t.setAttribute("aria-pressed", String(u.options[e] === S)));
  }
  function Mt(t) {
    L();
    B();
    o.level = t;
    u = C[t];
    ct = at = X = false;
    kt();
    n("#story").innerHTML = u.ask.replace(/\d+/g, (e) => `<b>${e}</b>`);
    It();
    it(null);
    _();
    window.scrollTo(0, 0);
  }
  function it(t) {
    B();
    L();
    S = t;
    y = 0;
    E = A = false;
    g =
      t === null
        ? {
            ...u,
          }
        : {
            ...u,
            [u.q]: t,
          };
    const { k: e, b: s, v: r, s: d, x: c, t: l } = g;
    N = Lt(g);
    const a = [1, 2, 3].includes(e);
    n(".road").classList.toggle("two", a);
    I.classList.toggle("double", a);
    n("#blue").hidden = !a;
    n("#blue").classList.toggle("flip", e === 1 || e === 3);
    const i = !a;
    n(".post.pinA").style.left = N.start + "%";
    n(".post.pinB").style.left = N.finish + "%";
    n(".post.pinB").classList.toggle("checker", i);
    n(".post.pinB").hidden = e === 3 || e === 2;
    n(".stopover").hidden = e !== 4;
    n(".stopover").style.left = N.pct(c * s) + "%";
    const m = i ? "小镇" : e === 3 ? "蓝车" : "黄车",
      b = i ? "灯塔" : e === 3 ? "黄车" : "蓝车";
    n("#start").textContent = m;
    n("#end").textContent = b;
    n("#signs").dataset.route = e;
    H.max = l * 60;
    H.setAttribute("aria-disabled", String(S === null));
    yt();
    n("#report").hidden = true;
    n("#story").hidden = false;
    delete n("#options").dataset.outcome;
    st();
    P();
  }
  function P() {
    const t = n("#actions"),
      e = T ? "暂停" : E ? "重播" : y >= g.t * 60 ? "确认验证" : y ? "继续行驶" : "出发验证",
      s = f("drive", v(T ? "pause" : E ? "reset" : "go") + e, "primary");
    E && !T
      ? (t.innerHTML =
          f("solve", v("log") + "看解法", "light") +
          (A
            ? f("next", o.level === 39 ? "查看成绩" : "下一关" + v("next"), "primary")
            : f("retry", v("reset") + "再试一次", "primary")))
      : (t.innerHTML = s);
    n("#rate").textContent = o.rate + "×";
  }
  function ht(t) {
    t = Math.round(t);
    return Math.floor(t / 60) + "时" + String(t % 60).padStart(2, "0") + "分";
  }
  function ft(t, e) {
    n(t).style.left = e + "%";
  }
  function vt(t, e, s) {
    let r = n("#path" + t);
    r.style.left = Math.min(e, s) + "%";
    r.style.width = Math.abs(e - s) + "%";
  }
  function st() {
    const { k: t, s: e, t: s, x: r, r: d, q: c } = g,
      l = Math.round(y),
      a = Q(g, l),
      i = Q(g, y),
      m = N.pct(i.a),
      b = N.pct(i.blue);
    ft("#sun", m);
    ft("#blue", b);
    n("#sun").style.setProperty("--turn", W(6 * i.a) + "deg");
    n("#blue").style.setProperty("--turn", W(6 * i.B) + "deg");
    vt(0, N.start, m);
    vt(1, N.other, b);
    n("#path1").hidden = !I.classList.contains("double");
    +H.value !== l && (H.value = l);
    H.style.setProperty("--pct", (l / (s * 60)) * 100 + "%");
    H.setAttribute("aria-valuetext", ht(l));
    const M = ht(l);
    if (n("#time").dataset.val !== M) {
      n("#time").dataset.val = M;
      n("#time").innerHTML = v("time") + M;
      const p = (Math.abs(a.a - Number(W(a.a))) > 1e-5 ? "≈" : "") + W(a.a);
      n("#distance").innerHTML = `黄车 <b>${p}</b> 千米`;
    }
    let h = `${St(g)} <b>${c === "s" && S === null ? "?" : e}</b> 千米`;
    if (l > 0) {
      const p = W(Math.abs(a.gap));
      a.rest
        ? (h = `休息中 · 已停 ${l - r * 60} 分钟`)
        : t === 3
          ? (h = `相距 <b>${W(a.a + a.B)}</b> 千米`)
          : a.gap === 0
            ? (h = t === 1 ? "两车相遇！" : t === 2 ? "追上啦！" : "到达灯塔！")
            : t === 2
              ? (h = `${a.gap > 0 ? "还差" : "已超过"} <b>${p}</b> 千米`)
              : t === 1
                ? (h = `${a.gap > 0 ? "相距" : "已错开"} <b>${p}</b> 千米`)
                : (h = `${a.gap > 0 ? "还剩" : "多走了"} <b>${p}</b> 千米`);
    }
    const w = n("#placard");
    w.innerHTML !== h && (w.innerHTML = h);
  }
  function B() {
    T && ((T = false), cancelAnimationFrame(lt), I.classList.remove("moving"), P());
  }
  function Dt() {
    B();
    L();
    y = 0;
    E = false;
    n("#story").hidden = false;
    n("#report").hidden = true;
    delete n("#options").dataset.outcome;
    st();
    P();
  }
  function wt(t) {
    if (S === null) {
      H.value = 0;
      D("先选一个答案，再拖动时间轴。");
      return;
    }
    B();
    L();
    y = Math.min(g.t * 60, Math.max(0, t));
    E = false;
    n("#story").hidden = false;
    n("#report").hidden = true;
    delete n("#options").dataset.outcome;
    st();
    P();
  }
  function xt(t) {
    if (!T) return;
    const e = Math.min(105, t - nt);
    if (((y = Math.min(g.t * 60, y + (e * o.rate * 60) / 1350)), (nt = t), st(), y >= g.t * 60)) {
      B();
      qt();
      return;
    }
    lt = requestAnimationFrame(xt);
  }
  function jt() {
    if (S === null) {
      D("先点选一个" + O(u) + "，再出发！");
      n("#options").classList.remove("pop");
      n("#options").offsetWidth;
      n("#options").classList.add("pop");
      return;
    }
    if (((n("#message").hidden = true), T)) {
      B();
      x("stop");
      return;
    }
    if (y >= g.t * 60) {
      qt();
      return;
    }
    L();
    T = true;
    x("engine");
    I.classList.add("moving");
    nt = performance.now();
    P();
    lt = requestAnimationFrame(xt);
  }
  const tt = (t) => o.passed.filter((e) => C[e].k === t).length;
  function qt() {
    const { level: t } = o;
    E = true;
    A = S === u[u.q];
    const e = n("#report"),
      s = o.passed.includes(t);
    A
      ? (s || o.passed.push(t),
        !at && !ct && (o.errors = o.errors.filter((d) => d !== t)),
        X || x(!s && tt(u.k) === 8 ? "finish" : "win"),
        (X = true))
      : ((at = true), x("retry"), o.errors.includes(t) || o.errors.push(t));
    _();
    kt();
    const r = A && tt(u.k) === 8;
    e.className = A ? "yes" : "no";
    n("#options").dataset.outcome = e.className;
    e.innerHTML = `<strong>${v(A ? "check" : "reset")}${A ? (r ? J(u.k) + "全部通过！" : "验证成功！") : "还差一点，再试试"}</strong>${Bt(g)}`;
    n("#story").hidden = true;
    e.hidden = false;
    P();
  }
  H.addEventListener("input", () => wt(+H.value));
  H.addEventListener("pointerdown", () => {
    S === null ? D("先选一个答案，再拖动时间轴。") : B();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (B(), L(), z.pause());
  });
  let F = "",
    Y = null;
  function V(t, e, s) {
    F || (Y = document.activeElement);
    F = s;
    B();
    L();
    I.setAttribute("inert", "");
    I.setAttribute("aria-hidden", "true");
    ot.hidden = false;
    K.innerHTML = `<h2 id="heading">${t}</h2>` + f("close", v("close"), "close", "关闭") + e;
    K.scrollTop = 0;
    K.focus({
      preventScroll: true,
    });
  }
  function G() {
    ot.hidden = true;
    I.removeAttribute("aria-hidden");
    I.removeAttribute("inert");
    F = "";
    Y != null &&
      Y.isConnected &&
      Y.focus({
        preventScroll: true,
      });
  }
  function Z(t, e = false) {
    const s = o.passed.length,
      r = `<div class="headingScore">${v("star")} 已通过 ${s} / 40 关 ${f("errors", "错题 " + o.errors.length, "minor")}</div>`,
      d = et.map((a, i) => f("g" + i, a, t === i ? "active" : "")).join(""),
      c = C.map((a, i) =>
        a.k === t
          ? f(
              "open" + i,
              `<b>${i + 1}</b><span>${Ht[a.q]}</span>${o.passed.includes(i) ? v("star") : o.errors.includes(i) ? v("reset") : v("go")}`,
              `box ${i === o.level ? "here" : ""}`,
              "第" + (i + 1) + "关，求" + O(a) + (o.passed.includes(i) ? "，已通过" : ""),
            )
          : "",
      ).join(""),
      l = e
        ? `<p>重新独立答对一次，就能从错题本移出。</p>
 ${o.errors.length ? `<div class="wrongList">${o.errors.map((a) => f("open" + a, `第 ${a + 1} 关 · ${J(C[a].k)} · 求${O(C[a])}${v("next")}`)).join("")}</div>` : "<p>暂时没有待复习的题目。</p>"}
 ${f("map", "返回选关", "primary")}`
        : `${r}<div class="groups">${d}</div>
 <div class="boxes">${c}</div><p>${J(t)} · 已完成 ${tt(t)} / 8 关</p>
 ${f("close", "继续练习", "primary")}`;
    V(e ? "错题本" : "选择关卡", l, e ? "error" : "map");
  }
  function Et() {
    if (S === null) {
      D("请先选一个答案，才能查看试驾记录。");
      return;
    }
    const { k: t, t: e, x: s, r } = g,
      d = [1, 2, 3].includes(t);
    let c = "";
    for (let l = 0; l <= e; l++) {
      const a = Q(g, l * 60),
        i = t === 3 ? a.a + a.B : Math.abs(a.gap),
        m =
          t === 3
            ? i
            : t === 1 || t === 2
              ? i
                ? a.gap < 0
                  ? (t === 1 ? "已错开 " : "已超过 ") + i
                  : i
                : t === 1
                  ? "相遇"
                  : "追上"
              : i
                ? a.gap < 0
                  ? "超出 " + i
                  : i
                : "到达",
        b = t === 4 && l >= s && l < s + r ? "（休息）" : "";
      c += f(
        "seek" + l,
        `<span>${l}时${b}</span><span>${a.a}</span>${d ? `<span>${a.B}</span>` : ""}<span>${m}</span>`,
        "logrow " + (y === l * 60 ? "current" : ""),
      );
    }
    V(
      "试驾记录",
      `<p>按选择的 ${S} ${$[u.q]} 试算。路程单位为千米，点一行可回到该时刻。</p>
 <div class="logtable"><div class="logrow head"><span>用时</span><span>黄车已行</span>${d ? "<span>蓝车已行</span>" : ""}<span>${d ? "相距" : "剩余"}</span></div>${c}</div>
 ${f("close", "返回公路", "primary")}`,
      "log",
    );
  }
  function Wt(t) {
    const e = Ct(u);
    X || (ct = true);
    const s = t
      ? e.steps
          .map(([d, c], l) => `<div class="formula"><span>${l + 1}</span><div>${d}<b>${c}</b></div></div>`)
          .join("")
      : "";
    let r = t
      ? f("close", X ? "返回结果" : "回去试一试", "primary")
      : `<div class="doublebtn">${f("solve", "查看算式", "light")}${f("close", "我来试试", "primary")}</div>`;
    V(
      t ? "分步解题" : "想一想",
      `<p>${u.ask}</p><div class="thinking">${v("hint")}<span>${e.hint}</span></div>${s}${r}`,
      "solve",
    );
  }
  function Kt() {
    V(
      "怎么玩？",
      `<div class="guide"><p><b>1　读题选答案</b>点“听题”朗读。选一个数作为试驾条件，再点“出发验证”。</p>
 <p><b>2　看车走到哪里</b>看车身中心在公路上的位置。两车中心上下对齐，表示相遇或追上。公路会根据试驾条件缩放，黄线和蓝线表示两车各自行驶的路程。时间按分钟显示，路程最多保留两位小数。</p>
 <p><b>3　拖动时间轴</b>随时暂停、拖动时间、调整播放倍速。点记录图标看每个整点的位置。休息时，时间继续走，路程不增加。</p>
 <div class="thinking">路程＝速度 × 时间<br>速度＝路程 ÷ 时间<br>时间＝路程 ÷ 速度</div>
 <p>每关首次通过获得一颗星。答错的题会收进选关页的错题本。进度保存在当前浏览器。</p></div>${f("close", "开始练习", "primary")}`,
      "help",
    );
  }
  function zt() {
    const t = C.findIndex((s, r) => !o.passed.includes(r)),
      e = et.map((s, r) => f("g" + r, `${J(r)} <span>${tt(r)} / 8</span>${v("next")}`)).join("");
    V(
      t === -1 ? "海岛全程通关！" : "我的行程",
      `<div class="headingScore">${v("star")} ${o.passed.length} / 40 关</div>
 <div class="wrongList">${e}</div><div class="doublebtn">${f("errors", "错题本", "light")}${f(t === -1 ? "map" : "open" + t, t === -1 ? "再玩一关" : "继续闯关", "primary")}</div>`,
      "score",
    );
  }
  function rt(t) {
    C[t] && (G(), Mt(t), x("tap"));
  }
  document.addEventListener("click", (t) => {
    if (t.target === ot) {
      G();
      return;
    }
    const e = t.target.closest("button[data-c]");
    if (!e || e.disabled || (F && !K.contains(e))) return;
    const s = e.dataset.c;
    if (s === "drive") {
      jt();
      return;
    }
    if (s === "sound") {
      o.audio = !o.audio;
      gt();
      z.pause();
      _();
      x("tap");
      D(o.audio ? "音效已开启" : "音效已关闭，仍可点击听题");
      return;
    }
    if (s === "speak") {
      Tt();
      return;
    }
    if (s.startsWith("opt")) {
      it(u.options[+s.slice(3)]);
      x("tap");
      return;
    }
    if (s.startsWith("type")) {
      const r = +s.slice(4);
      if (r === u.k) {
        Z(r);
        return;
      }
      const d = C.findIndex((c, l) => c.k === r && !o.passed.includes(l));
      rt(d >= 0 ? d : r * 8);
      return;
    }
    if (s.startsWith("open")) {
      rt(+s.slice(4));
      return;
    }
    if (s.match(/^g[0-4]$/)) {
      Z(+s.slice(1));
      return;
    }
    if (s.startsWith("seek")) {
      G();
      wt(+s.slice(4) * 60);
      return;
    }
    if (s === "reset") {
      Dt();
      x("tap");
      return;
    }
    if (s === "rate") {
      o.rate = o.rate === 4 ? 1 : o.rate * 2;
      n("#rate").textContent = o.rate + "×";
      _();
      x("tap");
      D("演示速度 " + o.rate + " 倍");
      return;
    }
    if (s === "retry") {
      it(null);
      x("tap");
      return;
    }
    if (s === "next") {
      o.level === 39 || o.passed.length === 40 ? zt() : rt(o.level + 1);
      return;
    }
    if (s === "close") {
      G();
      return;
    }
    s === "map" && Z(u.k);
    s === "errors" && Z(u.k, true);
    s === "help" && Kt();
    s === "log" && Et();
    (s === "solve" || s === "hint") && Wt(s === "solve");
    x(s === "hint" ? "hint" : "tap");
  });
  document.addEventListener("keydown", (t) => {
    if (F) {
      if ((t.key === "Escape" && G(), t.key === "Tab")) {
        const e = R("button", K),
          s = e[0],
          r = e[e.length - 1];
        t.shiftKey && (t.target === K || t.target === s) && (t.preventDefault(), r.focus());
        !t.shiftKey && t.target === r && (t.preventDefault(), s.focus());
      }
      return;
    }
    !t.ctrlKey &&
      !t.altKey &&
      !t.metaKey &&
      !t.repeat &&
      ["1", "2", "3"].includes(t.key) &&
      R(".option")[+t.key - 1].click();
  });
  R("[data-ico]").forEach((t) => (t.innerHTML = v(t.dataset.ico)));
  gt();
  Mt(o.level);
})();
