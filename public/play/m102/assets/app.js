(() => {
  const Nt = {},
    o = (t) => document.querySelector(t),
    T = (t) => Array.from(document.querySelectorAll(t)),
    ne = {
      edit: "M20 13v5q0 3-3 3H6q-3 0-3-3V7q0-3 3-3h6M8 16l1-4 10-10 3 3-10 10zM16 5l3 3",
      magnify: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5M7.5 10.5h6m-3-3v6",
      car: "M4 9l2-5h12l2 5M4 9h16l2 3v6H2v-6zM5 18v2m14-2v2M6 13h2m8 0h2",
      calc: "M7 2h10q3 0 3 3v14q0 3-3 3H7q-3 0-3-3V5q0-3 3-3M8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3h.01",
      straight: "M3 12h18m-7-7 7 7-7 7M4 7h3M4 17h3",
      meet: "M1 12h8L5 8m4 4-4 4m18-4h-8l4-4m-4 4 4 4",
      pursuit: "M2 7h12l-4-4m4 4-4 4M9 17h13l-4-4m4 4-4 4",
      play: "M6 4c0-1.2 1.1-1.9 2.2-1.2l13 8a1.4 1.4 0 0 1 0 2.4l-13 8C7.1 21.9 6 21.2 6 20Z",
      pause: "M6 4h4v16H6zM15 4h4v16h-4z",
      time: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
      route: "M5 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6m3 3h9a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h12l-3-3m3 3-3 3",
      plus: "M5 12h14M12 5v14",
      minus: "M5 12h14",
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      down: "M6 9l6 6 6-6",
      book: "M6 3h13v18H6q-2 0-2-2V5q0-2 2-2m13 14H6q-2 0-2 2M9 8h6M9 12h4",
      sound: "M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
      mute: "M2 9h5l5-5v16l-5-5H2zM17 10l5 5m-5 0 5-5",
      stop: "M6 6h12v12H6z",
      gear: "M10 2h4l.6 2.8 2.3 1.3 2.8-.8 2 3.5-2.1 2v2.5l2.1 2-2 3.4-2.8-.8-2.3 1.3L14 22h-4l-.6-2.8-2.3-1.3-2.8.8-2-3.4 2.1-2v-2.5l-2.1-2 2-3.5 2.8.8 2.3-1.3ZM15.3 12A3.3 3.3 0 1 1 8.7 12a3.3 3.3 0 0 1 6.6 0",
      keys: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M6 8h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 16h8",
      check: "M4 12l5 5L20 6",
      arrow: "M4 12h16m-7-7 7 7-7 7",
      next: "M5 5l7 7-7 7m8-14 7 7-7 7",
      bulb: "M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8zM10 21h4M12 17v-5m-2-2 2 2 2-2",
      back: "M9 4h11q2 0 2 2v12q0 2-2 2H9l-7-8zM12 9l6 6M12 15l6-6",
      star: "M10.9 2.8a1.2 1.2 0 0 1 2.2 0L16 8l5.1.9a1.2 1.2 0 0 1 .6 2.1L18 15l.7 5.1a1.2 1.2 0 0 1-1.8 1.3L12 19l-4.9 2.4a1.2 1.2 0 0 1-1.8-1.3L6 15l-3.7-4a1.2 1.2 0 0 1 .6-2.1L8 8z",
      close: "M6 6l12 12M6 18 18 6",
      flag: "M5 21V4c5-4 9 3 15-1v11c-6 4-10-3-15 1",
      reset: "M3 4v6h6m-6 0a9 9 0 1 1 2 8",
      swap: "M3 8h17l-4-4m5 12H4l4 4",
      hand: "M9 13V6a1.6 1.6 0 0 1 3.2 0v5-1a1.6 1.6 0 0 1 3.2 0v1.5a1.6 1.6 0 0 1 3.2 0V13a1.6 1.6 0 0 1 3.2 0v3q0 6-5 6h-5q-2 0-4-3l-4-6q0-3 3-2l2.2 2ZM5 7a5.5 5.5 0 1 1 11 0",
      trophy: "M7 3h10v6q0 6-5 6T7 9zM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 3v6m-5 0h10",
    };
  function r(t) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="${["star", "stop", "play", "pause"].includes(t) ? "currentColor" : "none"}" stroke-width="${t === "star" ? 1.3 : 2.1}" stroke-linecap="round" stroke-linejoin="round"><path d="${ne[t]}"/></svg>`;
  }
  T("[data-icon]").forEach((t) => (t.innerHTML = r(t.dataset.icon)));
  const se = (() => {
      const t = {
          kmh: ["千米/时", "小时", "千米", 3600],
          mm: ["米/分", "分钟", "米", 60],
          ms: ["米/秒", "秒", "米", 1],
        },
        e = [
          "路程 = 速度 × 时间",
          "速度 = 路程 ÷ 时间",
          "时间 = 路程 ÷ 速度",
          "相遇时间 = 两地距离 ÷ 速度和",
          "追及时间 = 初始距离 ÷ 速度差",
        ],
        n = (s) => ({
          ok: false,
          error: s,
        });
      function a(s, c, d) {
        if (d === 1 || s % c === 0) return "";
        const p = s * d;
        if (p < c) return "换算后不足 1 秒。";
        const u = Math.round(p / c),
          Z = Math.floor(u / 3600),
          P = Math.floor(u / 60) % 60;
        return (
          (p % c ? "换算后约为 " : "换算后是 ") +
          (Z ? Z + " 小时" : "") +
          (P ? P + " 分钟" : "") +
          (u % 60 ? (u % 60) + " 秒" : "") +
          "。"
        );
      }
      function l(s, c, d) {
        if (!Number.isInteger(s) || s < 0 || s > 4) return n("请选择要计算的量。");
        if (typeof d != "string" || !Object.prototype.hasOwnProperty.call(t, d))
          return n("请选择统一的单位。");
        if (!Array.isArray(c) || c.length !== (s < 3 ? 2 : 3)) return n("请填齐题目中的已知条件。");
        const [p, u, Z, P] = t[d],
          z = [];
        for (const h of c) {
          if (!Number.isFinite(h) || h <= 0 || h > 99999) return n("每个数都要大于 0，且不超过 99999。");
          const Y = Math.round(h * 100);
          if (!Y || Math.abs(Y / 100 - h) > 4 * Number.EPSILON * h) return n("请输入最多两位小数。");
          z.push(Y);
        }
        const [X, G, N] = z;
        if (s === 4 && G <= N) return n("快车的速度要大于慢车的速度，才能从后面追上。");
        const tt = [],
          Pt = s === 0 ? Z : s === 1 ? p : u,
          R = s === 0 ? 1e4 : s === 3 ? G + N : s === 4 ? G - N : G,
          I = s === 0 ? X * G : X;
        if (s >= 3) {
          const h = s === 3 ? ["速度和", "+"] : ["速度差", "−"];
          tt.push(`${h[0]} = ${G / 100} ${h[1]} ${N / 100} = ${R / 100}（${p}）`);
        } else {
          const h = s === 0 ? p : Z,
            Y = s === 2 ? p : u;
          tt.push(
            `已知${s === 0 ? "速度" : "路程"} ${X / 100} ${h}，${s === 2 ? "速度" : "时间"} ${G / 100} ${Y}。`,
          );
        }
        const Qt = I / R;
        let ut = String(Qt),
          pt = "",
          St = "=";
        if (s !== 0 && (I * 1e4) % R) {
          let h = 100,
            Y = 2;
          for (; I * h < R;) ((h *= 10), Y++);
          const qt = Math.floor((I * h + Math.floor(R / 2)) / R);
          ut = (qt / h).toFixed(Y);
          qt * R !== I * h && ((St = "≈"), (pt = `结果四舍五入保留 ${Y} 位小数。`));
        }
        const te = e[s].split(" ")[0],
          ee = s === 0 ? `${X / 100} × ${G / 100}` : `${X / 100} ÷ ${R / 100}`;
        tt.push(`${te} = ${ee} ${St} ${ut}（${Pt}）`);
        s >= 2 && (pt += a(I, R, P));
        return {
          ok: true,
          value: Qt,
          pretty: ut,
          unit: Pt,
          formula: e[s],
          steps: tt,
          note: pt,
        };
      }
      return {
        solve: l,
      };
    })(),
    O = [
      {
        id: "q01",
        type: 0,
        text: "小汽车每小时行 60 千米，匀速行驶 2 小时，一共行了多少千米？",
        unit: "千米",
        answer: 120,
        hint: "每小时都行同样远，想想 2 小时有几个 60 千米。",
        steps: ["60 × 2 = 120（千米）"],
        explanation: "路程等于速度乘时间。两个小时走过的路程是两个 60 千米。",
      },
      {
        id: "q02",
        type: 0,
        text: "小鹿每秒跑 6 米，以这个速度跑 9 秒，一共跑了多少米？",
        unit: "米",
        answer: 54,
        hint: "每秒跑 6 米，求 9 秒的路程。",
        steps: ["6 × 9 = 54（米）"],
        explanation: "速度用米每秒表示，时间用秒表示，两者相乘就得到米数。",
      },
      {
        id: "q03",
        type: 0,
        text: "小明从家步行到书店，每分钟走 65 米，8 分钟正好走到。家到书店有多少米？",
        unit: "米",
        answer: 520,
        hint: "每分钟的路程乘走的分钟数。",
        steps: ["65 × 8 = 520（米）"],
        explanation: "每分钟走 65 米，一共走了 8 个 65 米。",
      },
      {
        id: "q04",
        type: 0,
        text: "游船以每小时 24 千米的速度航行。上午开了 3 小时，下午开了 2 小时，一共航行多少千米？",
        unit: "千米",
        answer: 120,
        hint: "两段速度相同，先算航行的总时间。",
        steps: ["3 + 2 = 5（小时）", "24 × 5 = 120（千米）"],
        explanation: "把上午和下午实际航行的时间相加，再乘每小时航行的路程。",
      },
      {
        id: "q05",
        type: 0,
        text: "小火车先以每分钟 180 米的速度行驶 5 分钟，再以每分钟 120 米的速度行驶 3 分钟。全程多少米？",
        unit: "米",
        answer: 1260,
        hint: "前后速度不同，分别计算两段路程。",
        steps: ["180 × 5 = 900（米）", "120 × 3 = 360（米）", "900 + 360 = 1260（米）"],
        explanation: "先求每段走了多远，再把两段路程相加。",
      },
      {
        id: "q06",
        type: 0,
        text: "机器人每分钟走 18 米，连续走了 1 小时。它一共走了多少米？",
        unit: "米",
        answer: 1080,
        hint: "把 1 小时换成分钟。",
        steps: ["1 × 60 = 60（分钟）", "18 × 60 = 1080（米）"],
        explanation: "速度是每分钟走的米数。1 小时有 60 分钟，所以要乘 60。",
      },
      {
        id: "q07",
        type: 0,
        text: "一列动车每小时行 240 千米，匀速行驶 30 分钟，能行多少千米？",
        unit: "千米",
        answer: 120,
        hint: "先求每分钟行几千米，再算 30 分钟。",
        steps: ["240 ÷ 60 = 4（千米/分）", "4 × 30 = 120（千米）"],
        explanation: "1 小时有 60 分钟。先把速度换成每分钟行驶的路程。",
      },
      {
        id: "q08",
        type: 0,
        text: "小宇每分钟走 70 米。从上午 8 点走到 8 点 25 分，中间休息 5 分钟。他实际走了多少米？",
        unit: "米",
        answer: 1400,
        hint: "从经过的时间里扣除休息的时间。",
        steps: ["25 − 5 = 20（分钟）", "70 × 20 = 1400（米）"],
        explanation: "从 8 点到 8 点 25 分经过 25 分钟，休息时没有增加路程。",
      },
      {
        id: "q09",
        type: 0,
        text: "自行车每分钟行 200 米，沿绿道匀速骑行 35 分钟。这段绿道有多少千米？",
        unit: "千米",
        answer: 7,
        hint: "先求米数，再把米换成千米。",
        steps: ["200 × 35 = 7000（米）", "7000 ÷ 1000 = 7（千米）"],
        explanation: "速度乘时间得到的是米，要除以 1000 才是千米。",
      },
      {
        id: "q10",
        type: 0,
        text: "客车每小时行 72 千米，从甲站到乙站用了 1 小时 15 分钟。沿原路返回，往返共行多少千米？",
        unit: "千米",
        answer: 180,
        hint: "先把单程分成 1 小时和 15 分钟两段，再考虑往返。",
        steps: ["72 ÷ 4 = 18（千米）", "72 + 18 = 90（千米）", "90 × 2 = 180（千米）"],
        explanation: "15 分钟是 1 小时的四分之一。返回走原路，往返的路程等于单程的两倍。",
      },
      {
        id: "q11",
        type: 1,
        text: "小狗匀速跑了 24 米，用了 4 秒。它每秒跑多少米？",
        unit: "米/秒",
        answer: 6,
        hint: "把 24 米平均分到 4 秒里。",
        steps: ["24 ÷ 4 = 6（米/秒）"],
        explanation: "速度等于路程除以时间。求每秒跑几米，就用米数除以秒数。",
      },
      {
        id: "q12",
        type: 1,
        text: "观光车 3 小时行了 45 千米，平均每小时行多少千米？",
        unit: "千米/时",
        answer: 15,
        hint: "总路程中有 3 个小时的路程。",
        steps: ["45 ÷ 3 = 15（千米/时）"],
        explanation: "把总路程平均分成 3 份，每份就是平均每小时行驶的路程。",
      },
      {
        id: "q13",
        type: 1,
        text: "小雨从教室走到操场，走了 360 米，用了 6 分钟。平均每分钟走多少米？",
        unit: "米/分",
        answer: 60,
        hint: "把总米数除以分钟数。",
        steps: ["360 ÷ 6 = 60（米/分）"],
        explanation: "求平均速度，要用整段路程除以这段路程所用的时间。",
      },
      {
        id: "q14",
        type: 1,
        text: "田径队跑了 4 圈，每圈 400 米，一共用时 8 分钟。平均每分钟跑多少米？",
        unit: "米/分",
        answer: 200,
        hint: "先求 4 圈的总长度。",
        steps: ["400 × 4 = 1600（米）", "1600 ÷ 8 = 200（米/分）"],
        explanation: "每圈的长度乘圈数得到总路程，再除以总时间。",
      },
      {
        id: "q15",
        type: 1,
        text: "一艘船上午航行 42 千米，下午航行 54 千米，共航行 6 小时。平均每小时航行多少千米？",
        unit: "千米/时",
        answer: 16,
        hint: "求出两段路程的和，再除以 6。",
        steps: ["42 + 54 = 96（千米）", "96 ÷ 6 = 16（千米/时）"],
        explanation: "上午和下午的路程之和对应全天的航行时间。",
      },
      {
        id: "q16",
        type: 1,
        text: "电动小火车匀速行驶 2 分钟，经过了 480 米。它每秒行多少米？",
        unit: "米/秒",
        answer: 4,
        hint: "把 2 分钟换成秒。",
        steps: ["2 × 60 = 120（秒）", "480 ÷ 120 = 4（米/秒）"],
        explanation: "求每秒的路程，时间必须用秒表示。",
      },
      {
        id: "q17",
        type: 1,
        text: "小华骑车 25 分钟行了 5 千米。他平均每分钟行多少米？",
        unit: "米/分",
        answer: 200,
        hint: "路程的单位是千米，答案要用米。",
        steps: ["5 × 1000 = 5000（米）", "5000 ÷ 25 = 200（米/分）"],
        explanation: "先把 5 千米换成米，再按 25 分钟平均分。",
      },
      {
        id: "q18",
        type: 1,
        text: "一辆客车匀速行驶 30 分钟，行了 36 千米。照这样算，每小时行多少千米？",
        unit: "千米/时",
        answer: 72,
        hint: "1 小时里有几个 30 分钟？",
        steps: ["60 ÷ 30 = 2（段）", "36 × 2 = 72（千米/时）"],
        explanation: "1 小时有两个 30 分钟，以相同速度行驶，路程也是原来的两倍。",
      },
      {
        id: "q19",
        type: 1,
        text: "列车从上午 9 点到中午 12 点行了 210 千米，途中停站 1 小时。只算行驶时间，平均每小时行多少千米？",
        unit: "千米/时",
        answer: 105,
        hint: "先求经过的时间，再减去停站时间。",
        steps: ["12 − 9 = 3（小时）", "3 − 1 = 2（小时）", "210 ÷ 2 = 105（千米/时）"],
        explanation: "题目只计算行驶时的平均速度，停站的 1 小时不算在内。",
      },
      {
        id: "q20",
        type: 1,
        text: "小林从家到图书馆的路程是 900 米，去时走了 12 分钟，原路返回用了 18 分钟。往返平均每分钟走多少米？",
        unit: "米/分",
        answer: 60,
        hint: "用往返的总路程除以往返的总时间。",
        steps: ["900 × 2 = 1800（米）", "12 + 18 = 30（分钟）", "1800 ÷ 30 = 60（米/分）"],
        explanation: "往返的路程是单程的两倍。要用总路程除以总时间，不能直接平均两次的速度。",
      },
      {
        id: "q21",
        type: 2,
        text: "一只小兔每秒跑 5 米，跑完 40 米需要多少秒？",
        unit: "秒",
        answer: 8,
        hint: "想一想，40 米里有几个 5 米。",
        steps: ["40 ÷ 5 = 8（秒）"],
        explanation: "时间等于路程除以速度。每 5 米需要 1 秒。",
      },
      {
        id: "q22",
        type: 2,
        text: "两个小镇相距 96 千米，巴士每小时行 48 千米，从一个小镇到另一个需要几小时？",
        unit: "小时",
        answer: 2,
        hint: "总路程除以每小时行的路程。",
        steps: ["96 ÷ 48 = 2（小时）"],
        explanation: "巴士每小时走完 48 千米，走完 96 千米需要 2 小时。",
      },
      {
        id: "q23",
        type: 2,
        text: "小明每分钟走 75 米，走完 900 米的小路需要几分钟？",
        unit: "分钟",
        answer: 12,
        hint: "每分钟走的米数已经知道，求要走几分钟。",
        steps: ["900 ÷ 75 = 12（分钟）"],
        explanation: "把总米数除以每分钟走的米数，得到所用的分钟数。",
      },
      {
        id: "q24",
        type: 2,
        text: "环湖步道每圈 800 米。小安每分钟跑 160 米，跑完 3 圈需要几分钟？",
        unit: "分钟",
        answer: 15,
        hint: "先算 3 圈的长度，再除以跑步速度。",
        steps: ["800 × 3 = 2400（米）", "2400 ÷ 160 = 15（分钟）"],
        explanation: "3 圈是 3 个 800 米，求出总路程就能求时间。",
      },
      {
        id: "q25",
        type: 2,
        text: "一列火车全程要行 720 千米，已经行了 240 千米。接下来每小时行 120 千米，还要行几小时？",
        unit: "小时",
        answer: 4,
        hint: "只计算剩下的路程需要的时间。",
        steps: ["720 − 240 = 480（千米）", "480 ÷ 120 = 4（小时）"],
        explanation: "用全程减去已经行驶的路程，再除以接下来的速度。",
      },
      {
        id: "q26",
        type: 2,
        text: "小乐每分钟骑行 250 米，骑完 3 千米的绿道需要几分钟？",
        unit: "分钟",
        answer: 12,
        hint: "先把千米换成米。",
        steps: ["3 × 1000 = 3000（米）", "3000 ÷ 250 = 12（分钟）"],
        explanation: "速度的路程单位是米，先将 3 千米换算为 3000 米。",
      },
      {
        id: "q27",
        type: 2,
        text: "模型小车每秒行 2 米，跑完 480 米的赛道需要几分钟？",
        unit: "分钟",
        answer: 4,
        hint: "先求秒数，再换成分钟。",
        steps: ["480 ÷ 2 = 240（秒）", "240 ÷ 60 = 4（分钟）"],
        explanation: "路程除以每秒的速度得到秒数，60 秒等于 1 分钟。",
      },
      {
        id: "q28",
        type: 2,
        text: "游船每小时航行 18 千米，匀速航行 9 千米需要几分钟？",
        unit: "分钟",
        answer: 30,
        hint: "先想 9 千米是 18 千米的几分之几，再换成分钟。",
        steps: ["60 × 9 ÷ 18 = 30（分钟）"],
        explanation: "9 千米是每小时路程的一半，因此需要半小时。也可以按比例计算分钟数。",
      },
      {
        id: "q29",
        type: 2,
        text: "小雅先以每分钟 80 米的速度步行 640 米，休息 3 分钟，再以每分钟 60 米的速度走 360 米。一共经过几分钟？",
        unit: "分钟",
        answer: 17,
        hint: "分别求出两段走路的时间，别漏掉休息时间。",
        steps: ["640 ÷ 80 = 8（分钟）", "360 ÷ 60 = 6（分钟）", "8 + 3 + 6 = 17（分钟）"],
        explanation: "题目问总共经过多久，所以要把两段步行时间和休息时间相加。",
      },
      {
        id: "q30",
        type: 2,
        text: "山脚到山顶的步道长 2 千米。小队上山每分钟走 40 米，下山沿原路每分钟走 50 米。往返共走几分钟？",
        unit: "分钟",
        answer: 90,
        hint: "把单程换成米，分别求上山和下山的用时。",
        steps: [
          "2 × 1000 = 2000（米）",
          "2000 ÷ 40 = 50（分钟）",
          "2000 ÷ 50 = 40（分钟）",
          "50 + 40 = 90（分钟）",
        ],
        explanation: "上山和下山路程相同，速度不同，所以要分别算时间再相加。",
      },
      {
        id: "q31",
        type: 3,
        text: "相距 40 米的两只小兔同时相向跑来，每只每秒跑 4 米。几秒后相遇？",
        unit: "秒",
        answer: 5,
        hint: "每秒钟，两只小兔都在缩短它们之间的距离。",
        steps: ["4 + 4 = 8（米/秒）", "40 ÷ 8 = 5（秒）"],
        explanation: "相遇时，两只小兔跑的路程之和正好等于最初的距离。",
      },
      {
        id: "q32",
        type: 3,
        text: "两辆模型车相距 63 米，同时相向行驶。红车每秒行 4 米，蓝车每秒行 3 米。几秒后相遇？",
        unit: "秒",
        answer: 9,
        hint: "先求两车每秒一共行多少米。",
        steps: ["4 + 3 = 7（米/秒）", "63 ÷ 7 = 9（秒）"],
        explanation: "两车相向行驶，每秒缩短的距离等于两车的速度之和。",
      },
      {
        id: "q33",
        type: 3,
        text: "小云和小风从一条长 780 米的直路两端同时相向走来，每分钟分别走 60 米和 70 米。几分钟后相遇？",
        unit: "分钟",
        answer: 6,
        hint: "两地距离除以两人的速度之和。",
        steps: ["60 + 70 = 130（米/分）", "780 ÷ 130 = 6（分钟）"],
        explanation: "两个人每分钟一共走 130 米，把 780 米按每分钟 130 米来分。",
      },
      {
        id: "q34",
        type: 3,
        text: "甲乙两船相距 144 千米，同时相向航行。甲船每小时行 20 千米，乙船每小时行 16 千米。几小时后相遇？",
        unit: "小时",
        answer: 4,
        hint: "先算两船每小时能把距离缩短多少。",
        steps: ["20 + 16 = 36（千米/时）", "144 ÷ 36 = 4（小时）"],
        explanation: "两船相向，每小时接近 36 千米。用原有距离除以这个速度和。",
      },
      {
        id: "q35",
        type: 3,
        text: "两列火车从甲、乙两站同时相向开出，每小时分别行 120 千米和 95 千米，3 小时后相遇。两站相距多少千米？",
        unit: "千米",
        answer: 645,
        hint: "已知相遇时间，求的是两列火车路程的和。",
        steps: ["120 + 95 = 215（千米/时）", "215 × 3 = 645（千米）"],
        explanation: "相遇时两车共走了两站之间的全部路程，用速度和乘相遇时间。",
      },
      {
        id: "q36",
        type: 3,
        text: "两人相距 900 米，同时相向走，6 分钟后相遇。小文每分钟走 68 米，小月每分钟走多少米？",
        unit: "米/分",
        answer: 82,
        hint: "先用距离和相遇时间求出速度和。",
        steps: ["900 ÷ 6 = 150（米/分）", "150 − 68 = 82（米/分）"],
        explanation: "两人的速度和减去小文的速度，就是小月的速度。",
      },
      {
        id: "q37",
        type: 3,
        text: "一条绿道长 3 千米。甲、乙从两端同时相向骑行，每分钟分别行 180 米和 120 米。几分钟后相遇？",
        unit: "分钟",
        answer: 10,
        hint: "把绿道长度换成米，再算两人的速度和。",
        steps: ["3 × 1000 = 3000（米）", "180 + 120 = 300（米/分）", "3000 ÷ 300 = 10（分钟）"],
        explanation: "3 千米等于 3000 米。两人每分钟一共缩短 300 米。",
      },
      {
        id: "q38",
        type: 3,
        text: "两位运动员从相距 1200 米的两地同时相向跑，速度分别为每秒 6 米和每秒 4 米。几分钟后相遇？",
        unit: "分钟",
        answer: 2,
        hint: "先求相遇用的秒数，再换成分钟。",
        steps: ["6 + 4 = 10（米/秒）", "1200 ÷ 10 = 120（秒）", "120 ÷ 60 = 2（分钟）"],
        explanation: "两人每秒共跑 10 米，跑完两地距离共用 120 秒。",
      },
      {
        id: "q39",
        type: 3,
        text: "甲乙两地相距 420 千米。甲车从甲地先向乙地行 1 小时，乙车再从乙地相向开出。甲车每小时行 60 千米，乙车每小时行 30 千米。从乙车出发算起，几小时后相遇？",
        unit: "小时",
        answer: 4,
        hint: "乙车出发时，两车的距离比原来短了多少？",
        steps: [
          "60 × 1 = 60（千米）",
          "420 − 60 = 360（千米）",
          "60 + 30 = 90（千米/时）",
          "360 ÷ 90 = 4（小时）",
        ],
        explanation: "先减去甲车先走的路程。之后两车同时相向行驶，再用剩余距离除以速度和。",
      },
      {
        id: "q40",
        type: 3,
        text: "小青和小禾相距 2 千米，同时相向走来。小青每分钟走 55 米，小禾每分钟走 45 米。相遇时小青走了多少米？",
        unit: "米",
        answer: 1100,
        hint: "先求相遇时间，再求小青走的路程。",
        steps: [
          "2 × 1000 = 2000（米）",
          "55 + 45 = 100（米/分）",
          "2000 ÷ 100 = 20（分钟）",
          "55 × 20 = 1100（米）",
        ],
        explanation: "两人同时出发，用时相同。小青走的路程等于她的速度乘相遇时间。",
      },
      {
        id: "q41",
        type: 4,
        text: "两只小兔同时向同一方向跑。白兔在前，每秒跑 3 米。灰兔落后 10 米，每秒跑 5 米。灰兔几秒能追上白兔？",
        unit: "秒",
        answer: 5,
        hint: "后面的灰兔每秒比白兔多跑几米？",
        steps: ["5 − 3 = 2（米/秒）", "10 ÷ 2 = 5（秒）"],
        explanation: "同向跑时，每秒缩短的距离等于两者的速度差。",
      },
      {
        id: "q42",
        type: 4,
        text: "两辆模型车在直道上同时同向行驶。蓝车领先 24 米，每秒行 4 米。红车每秒行 7 米。红车几秒后追上蓝车？",
        unit: "秒",
        answer: 8,
        hint: "速度快的车每秒能追回多少米？",
        steps: ["7 − 4 = 3（米/秒）", "24 ÷ 3 = 8（秒）"],
        explanation: "红车每秒多行 3 米。一共要追回最初相差的 24 米。",
      },
      {
        id: "q43",
        type: 4,
        text: "小佳在小乐前方 120 米，两人同时同向步行。小佳每分钟走 60 米，小乐每分钟走 75 米。小乐几分钟后追上小佳？",
        unit: "分钟",
        answer: 8,
        hint: "用最初相差的距离除以两人的速度差。",
        steps: ["75 − 60 = 15（米/分）", "120 ÷ 15 = 8（分钟）"],
        explanation: "小乐每分钟缩短 15 米的距离，直到两人相遇。",
      },
      {
        id: "q44",
        type: 4,
        text: "甲船在乙船前方 36 千米，两船同时同向航行。甲船每小时行 18 千米，乙船每小时行 24 千米。乙船几小时后追上甲船？",
        unit: "小时",
        answer: 6,
        hint: "用后面乙船的速度减去前面甲船的速度。",
        steps: ["24 − 18 = 6（千米/时）", "36 ÷ 6 = 6（小时）"],
        explanation: "两船同向，不能把速度相加。乙船每小时追回 6 千米。",
      },
      {
        id: "q45",
        type: 4,
        text: "两人在直道上同时同向跑。后面的小林每秒跑 7 米，前面的小安每秒跑 5 米。15 秒后小林追上小安。出发时两人相距多少米？",
        unit: "米",
        answer: 30,
        hint: "追上时，多跑的距离正好等于最初的差距。",
        steps: ["7 − 5 = 2（米/秒）", "2 × 15 = 30（米）"],
        explanation: "用速度差乘追及时间，得到小林多跑的路程。",
      },
      {
        id: "q46",
        type: 4,
        text: "两辆自行车同时同向出发。甲车在前，每分钟行 150 米。乙车落后 240 米，8 分钟后追上甲车。乙车每分钟行多少米？",
        unit: "米/分",
        answer: 180,
        hint: "先求乙车每分钟多行了多少米。",
        steps: ["240 ÷ 8 = 30（米/分）", "150 + 30 = 180（米/分）"],
        explanation: "用初始距离除以追及时间得到速度差，再加上前车的速度。",
      },
      {
        id: "q47",
        type: 4,
        text: "小宁在前，小宇在后，两人相距 1 千米，同时同向骑行。小宁每分钟行 160 米，小宇每分钟行 210 米。小宇几分钟后追上小宁？",
        unit: "分钟",
        answer: 20,
        hint: "先统一路程单位，再求速度差。",
        steps: ["1 × 1000 = 1000（米）", "210 − 160 = 50（米/分）", "1000 ÷ 50 = 20（分钟）"],
        explanation: "最初相差 1000 米，小宇每分钟多行 50 米。",
      },
      {
        id: "q48",
        type: 4,
        text: "小明先从学校步行出发，每分钟走 60 米。5 分钟后，小华从学校沿同一路线骑车出发，每分钟行 160 米。小华出发后几分钟追上小明？",
        unit: "分钟",
        answer: 3,
        hint: "先算小华出发时，小明已经走了多远。",
        steps: ["60 × 5 = 300（米）", "160 − 60 = 100（米/分）", "300 ÷ 100 = 3（分钟）"],
        explanation: "小明先走的路程就是开始追赶时的距离。小华只需追回这段距离。",
      },
      {
        id: "q49",
        type: 4,
        text: "慢车和快车从同一站沿同一路线行驶。慢车每小时行 40 千米，先出发 30 分钟。快车每小时行 60 千米。快车出发后几分钟追上慢车？",
        unit: "分钟",
        answer: 60,
        hint: "先求慢车半小时行驶的路程，最后把小时换成分钟。",
        steps: [
          "40 ÷ 2 = 20（千米）",
          "60 − 40 = 20（千米/时）",
          "20 ÷ 20 = 1（小时）",
          "1 × 60 = 60（分钟）",
        ],
        explanation: "慢车先行了 20 千米，快车每小时多行 20 千米，追上需要 1 小时。",
      },
      {
        id: "q50",
        type: 4,
        text: "小林从公园门口沿直路出发，每分钟走 70 米。6 分钟后，小语从同一地点沿同一路线出发，每分钟走 100 米。小语追上小林时，两人离出发点多少米？",
        unit: "米",
        answer: 1400,
        hint: "先求小语追赶了几分钟，再用她的速度乘这段时间。",
        steps: [
          "70 × 6 = 420（米）",
          "100 − 70 = 30（米/分）",
          "420 ÷ 30 = 14（分钟）",
          "100 × 14 = 1400（米）",
        ],
        explanation: "小语出发时小林已经走了 420 米。追上时两人走过的总路程相同。",
      },
    ],
    ot = ["求路程", "求速度", "求时间", "相遇问题", "追及问题"],
    mt = [
      "路程 = 速度 × 时间",
      "速度 = 路程 ÷ 时间",
      "时间 = 路程 ÷ 速度",
      "相遇时间 = 两地距离 ÷ 速度和",
      "追及时间 = 初始距离 ÷ 速度差",
    ],
    ae = (t) => Nt[t] || "./art/" + t + ".webp",
    jt = (t) => Nt[t] || "./audio/" + t + ".mp3",
    q = (t, e = "") => `<img class="${e}" alt="" src="${ae(t)}">`,
    g = o("#modal"),
    Vt = "waygo1",
    st = new Audio(),
    K = new Audio(),
    ie = [
      [60, 2],
      [60, 40, 200],
      [80, 50, 60],
    ];
  let i = {
    v: 1,
    scene: 0,
    demos: ie.map((t) => t.slice()),
    rate: 1,
    sound: true,
    type: 0,
    indices: [0, 10, 20, 30, 40],
    passed: [],
    miss: [],
  };
  var Tt, Xt;
  try {
    const t = JSON.parse(localStorage.getItem(Vt));
    (t == null ? undefined : t.v) === 1 &&
      ((Tt = t.indices) == null ? undefined : Tt.length) === 5 &&
      ((Xt = t.demos) == null ? undefined : Xt.length) === 3 &&
      t.miss &&
      t.passed &&
      (i = t);
  } catch {}
  let L = 0,
    j = "",
    Ft;
  function D() {
    try {
      localStorage.setItem(Vt, JSON.stringify(i));
    } catch {}
  }
  function v(t) {
    !i.sound || j || ((K.volume = t === "tap" ? 0.32 : 0.47), (K.src = jt(t)), K.play().catch(() => {}));
  }
  function gt(t, e = "读题", n = "") {
    return `<button data-act="say" class="say ${n}" title="${e}" aria-label="${e}" data-v="${t}">${r("sound")}<span>${e}</span></button>`;
  }
  function Bt() {
    T(".say").forEach((t) => {
      let e = j === t.dataset.v;
      t.classList.toggle("talking", e);
      t.innerHTML = r(e ? "stop" : "sound") + "<span>" + (e ? "停止" : t.title) + "</span>";
      t.setAttribute("aria-label", e ? "停止朗读" : t.title);
    });
  }
  function F() {
    j && ((j = ""), st.pause(), Bt());
  }
  function oe(t) {
    let e = j;
    F();
    e !== t &&
      (K.pause(),
      (j = t),
      (st.src = jt(t)),
      Bt(),
      st.play().catch(() => {
        j === t && (F(), J("暂时无法朗读，请检查音频文件。"));
      }));
  }
  st.onended = F;
  function J(t = "") {
    clearTimeout(Ft);
    o("#notice").className = t ? "on" : "";
    o("#notice").textContent = t;
    t && (Ft = setTimeout(() => J(), 2800));
  }
  function lt() {
    o("#sound").innerHTML = r(i.sound ? "sound" : "mute");
    o("#sound").title = i.sound ? "关闭游戏音效" : "开启游戏音效";
    o("#sound").setAttribute("aria-pressed", i.sound);
    o("#badge").textContent = i.miss.length;
    o("#badge").hidden = !i.miss.length;
  }
  function Et(t, e) {
    T(t).forEach((n) => n.setAttribute("aria-pressed", +n.dataset.v === e));
  }
  function At(t, e) {
    return `<div class="tabs types">${ot.map((n, a) => `<button data-act="${t}" data-v="${a}" aria-pressed="${a === e}">${n}</button>`).join("")}</div>`;
  }
  function E(t, e, n = "") {
    L === 0 && x();
    F();
    J();
    g.className = n;
    g.innerHTML = `<button class="close soft" data-act="close" aria-label="关闭">${r("close")}</button><h2 id="modalTitle">${t}</h2>${e}`;
    g.open || g.showModal();
    g.scrollTop = 0;
  }
  function rt(t) {
    L === 0 && x();
    L = t;
    F();
    J();
    g.open && g.close();
    Et("nav button", L);
    T("main>section").forEach((e, n) => (e.hidden = n !== L));
    L === 0 ? Lt() : L === 1 ? Ut() : Ht();
    lt();
    window.scrollTo(0, 0);
  }
  const S = o("#world"),
    U = o("#seek"),
    yt = o(".van"),
    vt = o(".blue"),
    V = (t, e = 2) => Number(t.toFixed(e));
  let b,
    f = 0,
    A = false,
    ht = 0,
    Mt = 0,
    m = null;
  function le() {
    const t = i.scene,
      [e, n, a] = i.demos[t],
      l = t === 1 ? e + n : e - n,
      s = t ? a / l : n,
      c = t === 0 ? e * n : a,
      d = t === 2 ? e * s : c;
    return {
      kind: t,
      a: e,
      b: n,
      dist: c,
      time: s,
      span: d,
      speed: l,
      duration: Math.min(18e3, Math.max(5e3, s * 4300)),
    };
  }
  function Wt(t) {
    const e = Math.round(t * 3600),
      n = Math.floor(e / 3600),
      a = Math.floor((e % 3600) / 60),
      l = e % 60,
      s = (c) => String(c).padStart(2, "0");
    return [s(n), s(a), s(l)].join(":");
  }
  function Dt(t) {
    return '<div class="wheels">' + q(t, "spin rear") + q(t, "spin front") + "</div>";
  }
  yt.insertAdjacentHTML("beforeend", Dt("van"));
  function re() {
    const { kind: t } = b;
    o("#signs").innerHTML = t
      ? ""
      : '<span class="startSign">起点</span><span class="flagSign"><i></i>终点</span>';
    o("#distName").textContent = t ? "相距" : "已行";
    t && !vt.children.length && (vt.innerHTML = q("car", "ride") + Dt("car"));
    o("#ticks").innerHTML = Array.from(
      {
        length: 5,
      },
      (e, n) => {
        let a = (b.time * 60 * n) / 4;
        return `<span>${V(a, 1)}${n === 4 ? " 分钟" : ""}</span>`;
      },
    ).join("");
    o("#rate").innerHTML = i.rate + "×" + r("down");
    o("#formula").innerHTML = `<strong>${mt[t ? t + 2 : 0]}</strong>${gt("l" + (t ? t + 2 : 0), "听公式")}`;
  }
  function _() {
    o("#play").innerHTML = A
      ? r("pause") + "暂停"
      : f >= 1
        ? r("reset") + "再演示"
        : r("play") + (f ? "继续行驶" : "开始行驶");
    S.classList.toggle("running", A);
  }
  function x() {
    cancelAnimationFrame(Mt);
    A && ((A = false), _());
  }
  function ct() {
    const { kind: t, time: e, a: n, b: a, dist: l, span: s } = b,
      c = f * e,
      d = n * c,
      p = t === 2 ? l + a * c : l - a * c,
      u = f >= 1,
      Z = d / s,
      P = p / s;
    S.style.setProperty("--a", Z);
    S.style.setProperty("--b", P);
    yt.style.setProperty("--turn", Z * 2300 + "deg");
    t && vt.style.setProperty("--turn", ((a * c) / s) * 2300 + "deg");
    o("#clock").textContent = Wt(c);
    const z = t ? Math.max(0, l * (1 - f)) : d;
    o("#distance").textContent = V(z, 1) + " 千米";
    U.value = Math.round(f * 1e4);
    U.style.setProperty("--fill", f * 100 + "%");
    U.setAttribute("aria-valuetext", Wt(c));
    u !== S.classList.contains("done") &&
      (S.classList.toggle("done", u),
      (o("#end").innerHTML = u ? r("check") + ["到达终点", "两车相遇", "追上蓝车"][t] : ""));
    t && (o("#live").textContent = `黄车行驶 ${V(d, 1)} 千米，蓝车行驶 ${V(a * c, 1)} 千米`);
  }
  function ce() {
    x();
    f = 0;
    ct();
    _();
  }
  function Jt(t) {
    A &&
      ((f = Math.min(1, f + (Math.max(0, t - ht) * i.rate) / b.duration)),
      (ht = t),
      ct(),
      f >= 1 ? (x(), v("arrive")) : (Mt = requestAnimationFrame(Jt)));
  }
  function zt() {
    if (A) {
      x();
      return;
    }
    f >= 1 && (f = 0);
    A = true;
    ht = performance.now();
    _();
    v("start");
    Mt = requestAnimationFrame(Jt);
  }
  function wt(t) {
    x();
    f = Math.max(0, Math.min(1, t));
    ct();
    _();
  }
  U.addEventListener("input", () => wt(+U.value / 1e4));
  U.addEventListener("pointerdown", x);
  S.addEventListener("pointerdown", (t) => {
    if (t.button !== 0 || !t.isPrimary || m || !t.target.closest(".vehicle,.asphalt")) return;
    x();
    S.setPointerCapture(t.pointerId);
    let e = S.getBoundingClientRect();
    const n = yt.getBoundingClientRect().width,
      a = e.x + n * 0.5 + e.width * 0.028,
      l = e.width - 2 * (a - e.x);
    m = {
      x: t.clientX,
      p: f,
      width: l,
      id: t.pointerId,
    };
    t.target.closest(".vehicle") || (wt((((t.clientX - a) / l) * b.span) / (b.a * b.time)), (m.p = f));
    m.blue = !!t.target.closest(".blue");
  });
  S.addEventListener("pointermove", (t) => {
    if ((m == null ? undefined : m.id) !== t.pointerId) return;
    let e = m.blue ? (b.kind === 1 ? -b.b : b.b) : b.a;
    wt(m.p + (((t.clientX - m.x) / m.width) * b.span) / (e * b.time));
  });
  for (let t of ["pointercancel", "pointerup", "lostpointercapture"])
    S.addEventListener(t, (e) => {
      (m == null ? undefined : m.id) === e.pointerId && (m = null);
    });
  function It() {
    const { kind: t, a: e, b: n, dist: a } = b;
    return t
      ? [
          ["van", "黄车速度", "千米/时", e, t === 2 ? n + 10 : 10, 120, 10],
          ["car", "蓝车速度", "千米/时", n, 10, t === 2 ? e - 10 : 120, 10],
          ["map", "初始距离", "千米", a, 10, 300, 10],
        ]
      : [
          ["speed", "速度", "千米/时", e, 10, 120, 10],
          ["clock", "时间", "小时", n, 0.5, 6, 0.5],
        ];
  }
  function de() {
    const { kind: t, dist: e, a: n, b: a, speed: l, time: s } = b;
    let d = It().map(
      ([p, u, Z, P, z, X, G], N) => `<div class="parameter ${p}Box">
 ${q(p, "illustration")}<div class="legend"><span>${u}</span><small>${Z}</small></div>
 <div class="adjuster"><button data-act="less" data-v="${N}" aria-label="减少${u}" ${P <= z ? "disabled" : ""}>${r("minus")}</button>
 <strong>${P}</strong><button data-act="more" data-v="${N}" aria-label="增加${u}" ${P >= X ? "disabled" : ""}>${r("plus")}</button></div></div>`,
    );
    if (
      (t ||
        d.push(
          `<div class="parameter resultBox">${q("map", "illustration")}<div class="legend"><span>路程</span><small>千米</small></div><strong class="metric">${e}</strong></div>`,
        ),
      (o("#params").innerHTML = d.join("")),
      t)
    ) {
      const p = V(s),
        u = t === 1 ? "+" : "−";
      o("#insight").innerHTML =
        `<div class="explainStrip">${r("bulb")}<b>${t === 1 ? "相遇" : "追及"}时间</b><strong>${e} ÷ (${n} ${u} ${a}) ${p === s ? "=" : "≈"} ${p} 小时</strong><span id="live"></span></div>`;
    } else
      o("#insight").innerHTML =
        `<div class="explainStrip">${r("bulb")}<b>算一算</b><span>每小时行 ${n} 千米，行驶 ${a} 小时。</span><strong>${n} × ${a} = ${e}（千米）</strong></div>`;
  }
  function Gt(t, e, n) {
    var d;
    let a = It()[t],
      l = a[3] + e * a[6];
    if (l < a[4] || l > a[5]) return;
    const s = n.dataset.act,
      c = n.matches(":focus-visible");
    i.demos[i.scene][t] = l;
    f = 0;
    x();
    Lt();
    D();
    v("tap");
    c &&
      ((d = document.querySelector(`[data-act="${s}"][data-v="${t}"]`)) == null ||
        d.focus({
          preventScroll: true,
        }));
  }
  function Lt() {
    b = le();
    o("#lab").dataset.scene = i.scene;
    Et("[data-act=scene]", i.scene);
    re();
    de();
    ct();
    _();
  }
  function ue(t) {
    t !== i.scene && (x(), (f = 0), (i.scene = t), Lt(), D(), v("open"));
  }
  function pe() {
    const t = [0.5, 1, 2, 4];
    i.rate = t[(t.indexOf(i.rate) + 1) % t.length];
    D();
    o("#rate").innerHTML = i.rate + "×" + r("down");
    v("tap");
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x(), F(), K.pause());
  });
  const Ot = [
      [
        [60, 2],
        [120, 2],
        [120, 60],
        [200, 60, 40],
        [60, 80, 50],
      ],
      [
        [80, 5],
        [400, 5],
        [400, 80],
        [600, 70, 80],
        [200, 120, 80],
      ],
      [
        [6, 20],
        [120, 20],
        [120, 6],
        [100, 6, 4],
        [40, 8, 6],
      ],
    ],
    fe = ["kmh", "mm", "ms"],
    Rt = [
      ["千米/时", "小时", "千米"],
      ["米/分", "分钟", "米"],
      ["米/秒", "秒", "米"],
    ],
    Kt = ["speed", "clock", "map"],
    ve = [
      ["速度", "时间"],
      ["路程", "时间"],
      ["路程", "速度"],
      ["初始距离", "甲车速度", "乙车速度"],
      ["初始距离", "快车速度", "慢车速度"],
    ],
    he = [
      [0, 1],
      [2, 1],
      [2, 0],
      [2, 0, 0],
      [2, 0, 0],
    ];
  let w = 0,
    C = 0,
    et = Ot[0][0].slice();
  function Ut() {
    const t = ve[w];
    o("#solver").innerHTML =
      `<div class="subbar">${At("calcType", w)}<button class="link" data-act="convert">${r("swap")}单位换算</button></div>
 <div class="pair">
 <form id="known" class="paper box">
 <div class="boxTitle"><h2>${r("edit")}输入已知条件</h2><button class="link" type="button" data-act="sample">${r("reset")}示例</button></div>
 <div class="units">${Rt.map((e, n) => `<button type="button" data-act="calcUnit" data-v="${n}" aria-pressed="${n === C}">${e[0]}</button>`).join("")}</div>
 <div class="fields">${t
   .map((e, n) => {
     let a = he[w][n];
     return `<label>${q(Kt[a])}<b>${e}</b><span><input type="text" inputmode="decimal" autocomplete="off" aria-label="${e}" placeholder="请输入" maxlength="8" value="${bt(et[n])}"><small>${Rt[C][a]}</small></span></label>`;
   })
   .join("")}</div>
 <button type="submit" class="primary">${r("calc")}计算结果</button>
 </form>
 <article class="paper box solution">
 <div class="boxTitle"><h2>${r("bulb")}解题过程</h2>${gt("l" + w, "听公式")}</div>
 <div class="rule">${mt[w]}</div><div id="answer" aria-live="polite"></div>
 </article></div>`;
    o("#known").addEventListener("submit", (e) => {
      e.preventDefault();
      F();
      Yt(true);
    });
    T("#known input").forEach((e, n) => {
      e.addEventListener("focus", () => e.select());
      e.addEventListener("input", () => {
        et[n] = bt(e.value);
        e.value = et[n];
        o("#answer").innerHTML = '<p class="waiting">填好条件后，点「计算结果」查看步骤。</p>';
      });
    });
    Yt(false);
  }
  function bt(t) {
    return String(t ?? "")
      .replace(/[０-９]/g, (e) => String.fromCharCode(e.charCodeAt(0) - 65248))
      .replace(/[。．]/g, ".")
      .replace(/[^0-9.\-]/g, "")
      .slice(0, 8);
  }
  function Ct(t) {
    return `<ol class="steps">${t.map((e, n) => `<li><b>${n + 1}</b><span>${e}</span></li>`).join("")}</ol>`;
  }
  function Yt(t) {
    const e = T("#known input").map((l) => l.value.trim()),
      n = se.solve(w, e.map(Number), fe[C]),
      a = o("#answer");
    if (!n.ok) {
      const l = e.some((s) => !s) ? "请先填齐已知条件。" : n.error;
      a.innerHTML = `<p class="invalid">${l}</p>`;
      t && (v("no"), J(l));
      return;
    }
    a.innerHTML =
      Ct(n.steps) +
      `<div class="total">${q(Kt[[2, 0, 1, 1, 1][w]])}
 <span>${mt[w].split(" ")[0]}</span><strong>${Number(n.pretty) === n.value ? "" : "≈ "}${n.pretty}</strong><b>${n.unit}</b></div>
 ${n.note ? `<p class="calcNote">${n.note}</p>` : ""}`;
    t &&
      (v("yes"),
      a.getBoundingClientRect().bottom > innerHeight - 15 &&
        a.parentNode.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        }));
  }
  function ft(t = w, e = C) {
    w = t;
    C = e;
    et = Ot[e][t].slice();
    Ut();
    v("tap");
  }
  function be() {
    E(
      "单位换算",
      `<div class="conversion"><p>填入一个数，其余单位会自动换算。</p><div id="convertRows"></div>
 <p>1 千米 = 1000 米，1 小时 = 60 分钟。</p><p>1 米/秒 = 60 米/分 = 3.6 千米/时。</p><p class="muted">换算结果最多保留 4 位小数。</p></div>`,
    );
    const t = [
      [["千米", "米"], [1, 1e3], 1],
      [["小时", "分钟", "秒"], [1, 60, 3600], 1],
      [["千米/时", "米/分", "米/秒"], [3.6, 60, 1], 10],
    ];
    o("#convertRows").innerHTML = t
      .map(
        ([e, n, a]) =>
          `<div>${e.map((l, s) => `<label><input inputmode="decimal" type="text" maxlength="10" value="${V(n[s] * a, 4)}"><span>${l}</span></label>`).join("")}</div>`,
      )
      .join("");
    T("#convertRows>div").forEach((e, n) => {
      const a = [...e.querySelectorAll("input")],
        l = t[n][1];
      a.forEach((s, c) => {
        s.addEventListener("focus", () => s.select());
        s.addEventListener("input", () => {
          s.value = bt(s.value).replace(/-/g, "");
          const d = Number(s.value);
          a.forEach((p, u) => {
            u !== c && (p.value = s.value && Number.isFinite(d) ? V((d / l[c]) * l[u], 4) : "");
          });
        });
      });
    });
  }
  let y = -1,
    H = false,
    W = false,
    kt = false,
    at = 0,
    M = "",
    k = [],
    B = 0;
  const Q = () => O[y],
    me = (t) => t.replace(/(\d+(?:\.\d+)?)/g, "<b>$1</b>");
  function dt(t, e = true) {
    y = t;
    let n = Q();
    H || ((i.type = n.type), (i.indices[n.type] = t));
    e && ((M = ""), (at = 0), (W = false), (kt = false));
    D();
  }
  function Ht() {
    y === -1 && dt(i.indices[i.type]);
    const t = Q(),
      e = t.type,
      n = i.passed.filter((a) => Math.floor(a / 10) === e).length;
    o("#practice").innerHTML = `<div class="subbar">
 ${H ? '<button class="link" data-act="leave">返回闯关练习</button>' : At("qType", e)}
 <button class="link stars" data-act="list">${r("star")} 已完成 ${i.passed.length} / 50</button>
 </div>
 <div class="pair quiz">
 <article class="paper box question">
 <div class="boxTitle">
 <button data-act="list" class="selector">${r("grid")}${H ? "重练 " + (B + 1) + " / " + k.length : "第 " + ((y % 10) + 1) + " / 10 题"} ${r("down")}</button>
 ${gt(t.id)}
 </div>
 <div class="meter"><i style="width:${(H ? B / k.length : n / 10) * 100}%"></i></div>
 <h2>${me(t.text)}</h2>
 <div class="entry"><span>答案</span><output id="digits" aria-live="polite"></output><b>${t.unit}</b></div>
 <div id="feedback" aria-live="polite"></div>
 <div class="qTools"><button class="link" data-act="explain">${r("book")}看解析</button><button class="link" data-act="skip">暂时跳过${r("next")}</button></div>
 </article>
 <div class="paper box pad">
 <div class="boxTitle"><h2>${r("keys")}输入答案</h2><button data-act="hint" class="yellow">${r("bulb")}提示</button></div>
 <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "del"].map((a) => `<button data-act="key" data-v="${a}" ${a === "del" ? 'aria-label="退格"' : ""}>${a === "clear" ? "清空" : a === "del" ? r("back") : a}</button>`).join("")}</div>
 <button id="grade" class="primary" data-act="grade"></button>
 </div></div>`;
    W
      ? ge()
      : (xt(),
        (o("#grade").innerHTML = r("check") + "确认答案"),
        at && $("这道题已记入错题本，可继续尝试。", ""));
  }
  function xt() {
    const t = o("#digits");
    t.textContent = M || "？";
    t.classList.toggle("empty", !M);
  }
  function $(t, e = "") {
    o("#feedback").className = e;
    o("#feedback").innerHTML = t;
    t &&
      o("#feedback").getBoundingClientRect().top < 5 &&
      o("#feedback").scrollIntoView({
        block: "start",
      });
  }
  function ge() {
    xt();
    o(".question").classList.add("correct");
    $("答对啦！" + Q().steps.join("，"), "successText");
    o(".qTools [data-act=skip]").hidden = true;
    T(".keys button,.pad .yellow").forEach((t) => (t.disabled = true));
    o("#grade").innerHTML =
      (H && B === k.length - 1 ? "完成重练" : !H && y % 10 === 9 ? "本组小结" : "下一题") + r("arrow");
  }
  function ye(t) {
    if (!W) {
      if (t === "clear") M = "";
      else if (t === "del") M = M.slice(0, -1);
      else if (/^\d$/.test(t) && M.length < 5) M = (M + t).replace(/^0+(?=\d)/, "");
      else return;
      $("");
      xt();
      v(t.length === 1 ? "tap" : "erase");
    }
  }
  function Zt() {
    i.miss.includes(y) || i.miss.push(y);
    D();
    lt();
  }
  function Me() {
    W || ($(r("bulb") + " " + Q().hint, "advice"), v("hint"));
  }
  function $t() {
    if (W) {
      _t();
      return;
    }
    if (!M) {
      $("请先输入答案。");
      return;
    }
    const t = Q();
    if (Number(M) !== t.answer) {
      Zt();
      at++;
      $("再想想，" + t.hint, "advice");
      v("no");
      o("#digits").classList.add("retry");
      M = "";
      return;
    }
    W = true;
    v("yes");
    i.passed.includes(y) || i.passed.push(y);
    H && !at && !kt && (i.miss = i.miss.filter((e) => e !== y));
    D();
    lt();
    Ht();
  }
  function we() {
    W || ((kt = true), Zt());
    E(
      "解题过程",
      `<p class="problemText">${y + 1}. ${Q().text}</p>${Ct(Q().steps)}
 <p>${Q().explanation}</p><div class="solutionNum">答案　<b>${Q().answer} ${Q().unit}</b></div>
 ${W ? "" : '<p class="muted">已加入错题本，可以稍后独立重练。</p>'}
 <button class="primary" data-act="close">返回题目</button>`,
    );
  }
  function it(t) {
    g.open && g.close();
    dt(t);
    Ht();
    v("open");
  }
  function _t() {
    if (H)
      B < k.length - 1
        ? (B++, it(k[B]))
        : (E(
            "本轮重练完成",
            `${q("cup", "cup")}<p>错题本中还有 ${i.miss.length} 道题。</p><button class="primary" data-act="leave">返回练习</button>${i.miss.length ? '<button class="link" data-act="review">再练一次</button>' : ""}`,
          ),
          v("win"));
    else if (y % 10 === 9) {
      const t = i.passed.filter((l) => O[l].type === i.type).length,
        e = i.passed.length === 50,
        n = O.findIndex((l, s) => l.type === i.type && !i.passed.includes(s)),
        a = n >= 0 ? n : O.findIndex((l, s) => !i.passed.includes(s));
      E(
        e ? "50 题全部完成！" : ot[i.type] + " · 本组小结",
        `${q("cup", "cup")}<p>本组已完成 ${t} / 10 题，累计完成 ${i.passed.length} / 50 题。</p>
 <button class="primary" data-act="jump" data-v="${a >= 0 ? a : 0}">${a < 0 ? "重新练习" : n >= 0 ? "继续未完成的题" : "继续闯关"}${r("arrow")}</button>
 <button class="link" data-act="list">查看全部题目</button>`,
      );
      v("win");
    } else it(y + 1);
  }
  function Le() {
    E(
      "选择题目",
      `<p class="muted">绿色对勾代表已答对的题。</p><div class="topicList">${ot
        .map(
          (t, e) =>
            `<div><h3>${t}</h3><div>${Array.from(
              {
                length: 10,
              },
              (n, a) => {
                const l = 10 * e + a;
                return `<button data-act="jump" data-v="${l}" class="${i.passed.includes(l) ? "passed" : ""} ${y === l ? "current" : ""}">${a + 1}${i.passed.includes(l) ? r("check") : ""}</button>`;
              },
            ).join("")}</div></div>`,
        )
        .join("")}</div>`,
      "big",
    );
  }
  function ke() {
    const t = i.miss.length;
    E(
      "错题本",
      t
        ? `<p>共 ${t} 道。重练时独立答对，就能移出错题本。</p>
 <div class="mistakes">${i.miss.map((e) => `<button data-act="review" data-v="${e}"><strong>${ot[O[e].type]} · 第 ${(e % 10) + 1} 题</strong>${O[e].text}</button>`).join("")}</div>
 <button class="primary" data-act="review">开始重练 ${r("arrow")}</button>`
        : `${q("cup", "cup")}<h3>还没有错题</h3><p>答错、跳过或提前看解析的题目会记在这里。</p><button class="primary" data-act="close">知道了</button>`,
    );
  }
  function He(t) {
    H = true;
    k = i.miss.slice();
    k.includes(t) && (k.splice(k.indexOf(t), 1), k.unshift(t));
    B = 0;
    dt(k[0]);
    rt(2);
  }
  function xe() {
    H = false;
    dt(i.indices[i.type]);
    rt(2);
  }
  function Ze() {
    E(
      "怎么玩",
      `<div class="guide">
 <h3>${r("car")}行驶演示</h3>
 <p>按加减号调整条件。点「开始行驶」看小车出发，拖动车辆或进度条可查看中途的位置。时间按时、分、秒显示，倍速只改变播放快慢。</p>
 <p>两车从不同地点同时出发。相向行驶看速度和，同向追及看速度差。追及演示中，黄车在后面，速度必须更快。</p>
 <h3>${r("calc")}公式解题</h3>
 <p>先选题型和单位，再填条件。碰到不同的单位，先点「单位换算」统一单位。换单位时会载入新示例。</p>
 <h3>${r("trophy")}闯关练习</h3>
 <p>共 5 组 50 题，使用数字键作答。错题、跳过或提前看解析的题可以在错题本重练。进度保存在当前浏览器中。</p>
 </div><button class="primary" data-act="close">明白了</button>`,
    );
  }
  const nt = {
    mode(t) {
      L !== t && (rt(t), v("open"));
    },
    scene: ue,
    play: zt,
    rewind() {
      ce();
      v("erase");
    },
    rate: pe,
    more(t, e) {
      Gt(t, 1, e);
    },
    less(t, e) {
      Gt(t, -1, e);
    },
    sound() {
      K.pause();
      i.sound = !i.sound;
      D();
      lt();
      v("tap");
      J(i.sound ? "游戏音效已开启" : "音效已关闭，仍可点喇叭朗读");
    },
    close() {
      g.close();
    },
    help: Ze,
    book: ke,
    calcType(t) {
      t !== w && ft(t);
    },
    calcUnit(t) {
      t !== C && ft(w, t);
    },
    sample() {
      ft();
    },
    convert: be,
    qType(t) {
      i.type !== t && it(i.indices[t]);
    },
    list: Le,
    review: He,
    leave: xe,
    jump(t) {
      H = false;
      it(t);
    },
    key(t) {
      W || o("#digits").classList.remove("retry");
      ye(t);
    },
    hint: Me,
    grade: $t,
    explain: we,
    skip() {
      W || (Zt(), _t());
    },
  };
  document.addEventListener("click", (t) => {
    var l;
    let e = t.target.closest("[data-act]");
    if (t.target === g && t.clientX) {
      const s = g.getBoundingClientRect();
      (t.clientX < s.left || t.clientX > s.right || t.clientY < s.top || t.clientY > s.bottom) && g.close();
    }
    if (!e || e.disabled) return;
    const n = e.dataset.act,
      a = e.dataset.v;
    if (n === "say") {
      oe(a);
      return;
    }
    F();
    J();
    (l = nt[n]) == null || l.call(nt, n === "key" ? a : Number(a), e);
  });
  document.addEventListener("keydown", (t) => {
    var e;
    g.open ||
      t.metaKey ||
      t.ctrlKey ||
      t.altKey ||
      L === 1 ||
      (L === 0 &&
        t.code === "Space" &&
        !t.target.closest("button,input") &&
        (t.preventDefault(), t.repeat || zt()),
      L === 2 &&
        (/^\d$/.test(t.key) || t.key === "Backspace" || t.key === "Delete"
          ? (t.preventDefault(),
            (e = t.target.closest("button")) == null || e.blur(),
            F(),
            nt.key(t.key === "Backspace" ? "del" : t.key === "Delete" ? "clear" : t.key))
          : t.key === "Enter" &&
            !t.target.closest("button") &&
            (t.preventDefault(), t.repeat || (F(), $t()))));
  });
  rt(0);
})();
