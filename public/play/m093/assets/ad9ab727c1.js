(() => {
  const S = [
    {
      name: "风铃庭院",
      skill: "递增与翻倍",
    },
    {
      name: "溪流石桥",
      skill: "递减与加减",
    },
    {
      name: "琥珀工坊",
      skill: "进位与退位",
    },
    {
      name: "松果仓库",
      skill: "乘法与倍数",
    },
    {
      name: "月光水车",
      skill: "乘法与整除",
    },
    {
      name: "水晶矿洞",
      skill: "百位、十位和个位",
    },
    {
      name: "镜湖回廊",
      skill: "倒推未知数",
    },
    {
      name: "精灵花园",
      skill: "交替加减",
    },
    {
      name: "飞云阶梯",
      skill: "成倍变化",
    },
    {
      name: "宝石密室",
      skill: "有余数除法",
    },
    {
      name: "星河钟楼",
      skill: "相邻两数求和",
    },
    {
      name: "皇冠大厅",
      skill: "综合推理",
    },
  ];
  function Q(e, a) {
    if (!Number.isInteger(e) || !S[e] || !Number.isInteger(a)) throw new RangeError("无效的关卡或种子");
    let i = (a ^ Math.imul(e + 1, 2654435769)) >>> 0;
    function o(t, n) {
      i = (i + 1831565813) >>> 0;
      let s = Math.imul(i ^ (i >>> 15), 1 | i);
      s ^= s + Math.imul(s ^ (s >>> 7), 61 | s);
      return t + Math.floor((((s ^ (s >>> 14)) >>> 0) / 4294967296) * (n - t + 1));
    }
    const m = (t) => t[o(0, t.length - 1)];
    function g(t) {
      for (let n = t.length - 1; n > 0; --n) {
        const s = o(0, n);
        [t[n], t[s]] = [t[s], t[n]];
      }
      return t;
    }
    const h = [];
    function f(t, n, s, d, c, l, u = 999) {
      const k = [...new Set(l)].filter((b) => b >= 0 && b <= u && b !== s);
      for (let b = 1; k.length < 2; ++b)
        for (const M of [s + b, s - b]) M >= 0 && M <= u && !k.includes(M) && k.push(M);
      const [$, N] = g(k);
      h.push({
        ask: t,
        tiles: n,
        answer: s,
        options: g([$, N, s]),
        hint: d,
        explain: c,
      });
      return s;
    }
    const C = {
      "+": "把两个数合起来，先算个位。",
      "−": "从左边的数里去掉右边的数。",
      "×": "把左边的数按右边的次数相加。",
      "÷": "想想除数乘几能得到被除数。",
    };
    function v(t, n, s, d, c = C[n]) {
      const l = n === "+" ? t + s : n === "−" ? t - s : n === "×" ? t * s : t / s,
        u =
          n === "×"
            ? [l + t, l - t, l + s, t + s]
            : n === "÷"
              ? [l + 1, l - 1, l + 2, t - s]
              : [l + 1, l - 1, l + 10, l - 10];
      return f(d, [t, n, s, "=", "?"], l, c, t + " " + n + " " + s + " = " + l + "。", u);
    }
    const j = (t, n) => t + " + " + n + " = " + (t + n);
    switch (e) {
      case 0: {
        const t = a === 1 ? 2 : o(1, 6),
          n = a === 1 ? 2 : o(1, 3),
          s = t + 4 * n;
        f(
          "每次加同一个数，下一个是几？",
          [t, t + n, t + 2 * n, t + 3 * n, "?"],
          s,
          "先看第二个数比第一个数多几。",
          "每次加" + n + "，" + j(s - n, n) + "。",
          [s + 1, s - 1, s + n, s + 2],
        );
        const d = v(s, "×", 2, "上一层密码的两倍是多少？", "把上一层的密码加上它自己。"),
          c = o(2, Math.min(d - 1, 9));
        v(d, "−", c, "比上一层密码少" + c + "的是几？");
        break;
      }
      case 1: {
        const t = o(2, 5),
          n = o(2 * t + 2, 20);
        f(
          "每次减同一个数，中间缺几？",
          [n + 2 * t, n + t, "?", n - t, n - 2 * t],
          n,
          "前两个数相差多少，就再减多少。",
          "每次减" + t + "，" + (n + t) + " − " + t + " = " + n + "。",
          [n + 1, n - 1, n + 2, n - 2].filter((d) => Math.abs(d - n) !== t),
        );
        const s = v(n, "−", o(1, Math.min(n - 2, 8)), "算一算，第二层密码是多少？");
        v(s, "+", o(3, 9), "再加上宝箱里的数字。");
        break;
      }
      case 2: {
        const t = o(3, 8),
          n = 10 * o(1, 4) + t,
          s = 10 * o(1, 3) + o(10 - t, Math.min(9, 14 - t)),
          d = v(n, "+", s, "先算出两数的和。", "两个个位相加满十，要向十位进一。"),
          c = v(
            d,
            "−",
            10 * o(1, Math.floor(d / 10) - 1) + o((d % 10) + 1, 9),
            "从上一层密码里减去右边的数。",
            "个位不够减，向十位借一当十。",
          ),
          l = o(11, 29),
          u = c + l;
        f(
          "加上几能得到右边的数？",
          [c, "+", "?", "=", u],
          l,
          "用和减去已知的加数。",
          u + " − " + c + " = " + l + "。",
          [l + 10, l - 10, l + 1, l - 1],
        );
        break;
      }
      case 3: {
        const t = o(2, 7),
          n = o(2, 6),
          s = v(t, "×", n, "每袋" + t + "颗松果，" + n + "袋有几颗？", "想一想这两个数的乘法口诀。"),
          d = v(s, "+", t, "再添一袋，一共有几颗？", "每袋有" + t + "颗，把新添的一袋也算上。");
        v(d, "×", 2, "松果数量翻倍，现在有几颗？", "翻倍就是把原来的数量再加一次。");
        break;
      }
      case 4: {
        const t = m([4, 6, 8, 9]),
          n = m([2, 3, 4].filter((l) => t % l === 0)),
          s = o(2, 9),
          d = m([2, 3, 4, 5, 6, 7, 8, 9].filter((l) => l !== n && l !== s));
        v(t * s, "÷", s, "平均分成" + s + "份，每份是多少？");
        const c = v(t, "×", d, "上一层密码的" + d + "倍是多少？");
        v(
          c,
          "÷",
          n,
          "将上一层密码平均分成" + n + "份。",
          "先把" + t + "平均分成" + n + "份，再乘" + d + "。",
        );
        break;
      }
      case 5: {
        const [t, n, s] = g([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
            .slice(0, 3)
            .sort((u, k) => k - u),
          d = t * 100 + n * 10 + s,
          c = [
            [t, s, n],
            [n, t, s],
            [n, s, t],
          ];
        s !== 0 && c.push([s, n, t], [s, t, n]);
        const l = m(c);
        f(
          "各用一次，排成最大的三位数。",
          [...l, "→", "?"],
          d,
          "最大的数字放百位，剩下较大的放十位。",
          "从大到小排成" + d + "。",
          c.map((u) => Number(u.join(""))),
        );
        f(
          "上一层密码的十位数字是几？",
          [d, "→", "?"],
          n,
          "从右往左，第二位是十位。",
          d + "的十位上是" + n + "。",
          [t, s],
          9,
        );
        v(n, "×", 10, n + "个十合起来是多少？", "一个十就是10。");
        break;
      }
      case 6: {
        const t = o(3, 9),
          n = o(2, 9),
          s = t * n,
          d = o(5, 23),
          c = s + d,
          l = o(2, Math.min(c - 1, 12));
        f("原来有多少？", ["?", "−", l, "=", c - l], c, "把减掉的数加回来。", j(c - l, l) + "。", [
          c - 2 * l,
          c + 1,
          c - 1,
          c + 2,
        ]);
        f(
          "减去几能得到右边的数？",
          [c, "−", "?", "=", d],
          s,
          "用被减数减去差。",
          c + " − " + d + " = " + s + "。",
          [c + d, s + 1, s - 1, s + 10],
        );
        f(
          "填上缺少的乘数。",
          [t, "×", "?", "=", s],
          n,
          "用积除以已知的乘数。",
          s + " ÷ " + t + " = " + n + "。",
          [n + 1, n - 1, n + 2, n - 2],
          9,
        );
        break;
      }
      case 7: {
        let t = o(8, 20);
        for (let n = 0; n < 3; n++) {
          const s = o(4, 8),
            d = o(1, s - 1),
            c = n === 1 ? -d : s,
            l = n === 1 ? s : -d,
            u = t + c,
            k = u + l,
            $ = k + c,
            N = $ + l,
            b = (B) => (B > 0 ? "加" + B : "减" + -B),
            M = n === 0 ? [t, u, k, $, "?"] : n === 1 ? [t, u, k, "?", N] : [t, u, "?", $, N],
            y = [N, $, k][n],
            q = n === 1 ? c : l;
          t = f(
            "交替" + b(c) + "、" + b(l) + "，填几？",
            M,
            y,
            "第一步" + b(c) + "，第二步" + b(l) + "，然后重复。",
            "轮到" + b(q) + "，" + (y - q) + (q > 0 ? " + " : " − ") + Math.abs(q) + " = " + y + "。",
            [y + 1, y - 1, y - q * 2, y + s, y + d],
          );
        }
        break;
      }
      case 8: {
        const t = o(2, 9),
          n = t * 16;
        f(
          "每次都翻倍，下一个是几？",
          [t, 2 * t, 4 * t, 8 * t, "?"],
          n,
          "翻倍就是把前一个数乘2。",
          8 * t + " × 2 = " + n + "。",
          [n - 2, n + 2, n - t, n + t],
        );
        const s = v(n, "×", o(2, 5), "算出新的乘积。", "把整十的部分和个位分别相乘，再相加。");
        f(
          "每次都减半，空格里填几？",
          [s, s / 2, "?", s / 8, s / 16],
          s / 4,
          "把前一个数平均分成两份。",
          s / 2 + " ÷ 2 = " + s / 4 + "。",
          [s / 4 + 2, s / 4 - 2, s / 4 + 4, s / 4 - 4],
        );
        break;
      }
      case 9: {
        const t = o(5, 9),
          n = o(3, 9),
          s = o(2, t - 1),
          d = n * t + s,
          c = o(3, 9);
        f(
          "平均分成" + t + "份，余数是几？",
          [d, "÷", t, "余", "?"],
          s,
          "找不超过" + d + "的最大" + t + "的倍数，再做减法。",
          d + " = " + t + " × " + n + " + " + s + "。",
          [s - 1, s + 1, 0, 1, t - 1],
          t - 1,
        );
        const l = v(s, "×", c, "把余数乘" + c + "，密码是多少？"),
          u = m([3, 4, 5, 6, 7, 8, 9].filter(($) => $ <= l && l % $ !== 0)),
          k = l % u;
        f(
          "这次的余数是几？",
          [l, "÷", u, "余", "?"],
          k,
          "余数要比除数小。",
          l + " = " + u + " × " + Math.floor(l / u) + " + " + k + "。",
          [0, 1, 2, k - 1, k + 1, u - 1],
          u - 1,
        );
        break;
      }
      case 10: {
        const t = o(1, 6),
          n = o(3, 9),
          s = t + n,
          d = n + s,
          c = s + d;
        f(
          "从第三项起，每项为前两项之和。",
          [t, n, s, d, "?"],
          c,
          "把问号前面的两个数加起来。",
          j(s, d) + "。",
          [d + n, c - 1, c + 1, d + s + 2],
        );
        const l = o(3, 13),
          u = c + 2 * l;
        f(
          "仍按前两项相加，填几？",
          [c, l, c + l, "?", c + l + u],
          u,
          "把空格前面的两个数相加。",
          j(l, c + l) + "。",
          [u + l, u - 1, u + 1, 2 * c + l],
        );
        const k = o(5, 20);
        f(
          "仍按前两项相加，倒推缺的数。",
          [u, "?", u + k, u + 2 * k, 2 * u + 3 * k],
          k,
          "用第三个数减去第一个数。",
          u + k + " − " + u + " = " + k + "。",
          [k + 1, k - 1, k + 2, k + 5],
        );
        break;
      }
      case 11: {
        const t = o(2, 6),
          n = o(10, 29),
          s = n + +((n + 4 * t + 6) % 10 === 0),
          d = s + t,
          c = d + t + 1,
          l = c + t + 2,
          u = l + t + 3;
        f(
          "每次加的数比上次多1，填几？",
          [s, d, c, l, "?"],
          u,
          "先算相邻两数的差，再把最后的差加1。",
          "下次加" + (t + 3) + "，" + j(l, t + 3) + "。",
          [u - 1, u + 1, l + t, u + 2],
        );
        const k = [3, 4, 5, 6, 7, 8, 9].filter(
            (B) => u * B >= 100 && new Set(String(u * B)).size === 3 && (u * B) % 10 > 0,
          ),
          $ = m(k),
          N = v(u, "×", $, "算出上一层密码的" + $ + "倍。", "先算个位，再算十位，注意进位。"),
          [b, M, y] = String(N).split("").map(Number),
          q = y * 100 + M * 10 + b;
        f(
          "交换百位和个位，得到几？",
          [N, "→", "?"],
          q,
          "十位数字不动，交换两头的数字。",
          N + "的百位和个位交换后是" + q + "。",
          [y * 100 + b * 10 + M, b * 100 + y * 10 + M, ...(M ? [M * 100 + b * 10 + y] : [])],
        );
        break;
      }
    }
    return h;
  }
  const select = (e) => document.querySelector(e),
    D = (e) => Array.from(document.querySelectorAll(e)),
    w = {
      audio:
        '<svg class="ic audio" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q6 7 0 14"/></svg>',
      mute: '<svg class="ic mute" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 8h4l6-5v18l-6-5H2z" fill="currentColor"/><path d="M16 9l6 6m0-6-6 6"/></svg>',
      star: '<svg class="ic star" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3 2.6Q12 0 13.7 2.6l2.4 4.9 5.1.7q2.7.4.7 2.6L18 14.7l1 5.6q.4 2.7-2 1.4L12 19l-5 2.7q-2.4 1.3-2-1.4l1-5.6-3.9-3.9q-2-2.2.7-2.6l5.1-.7z" fill="#ffbf21" stroke="#ffe28a" stroke-width="1.5"/><path d="m12 3.5.1 9-7.2-3.1 4.7-.7z" stroke="none" fill="#fff9ac"/><path d="m12 12.5 5.5 7.3L12 17l-5.6 2.8z" fill="#ed841a" stroke="none"/></svg>',
      check:
        '<svg class="ic check" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 12l5 5L20 6" stroke-width="3.4"/></svg>',
      x: '<svg class="ic x" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 5l14 14M5 19L19 5" stroke-width="3"/></svg>',
      go: '<svg class="ic go" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 5l7 7-7 7m8-14 7 7-7 7" stroke-width="3"/></svg>',
      listen:
        '<svg class="ic listen" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 14v-2a9 9 0 0 1 18 0v3" stroke-width="3" stroke="#ffdf80"/><rect x="2" y="12" width="6" height="9" rx="2" fill="#ffca55" stroke="#fff5aa"/><rect x="16" y="12" width="6" height="9" rx="2" fill="#ffca55" stroke="#fff5aa"/></svg>',
      key: '<svg class="ic key" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.8 12.8 4 22l-3-3L11 9a6.3 6.3 0 1 1 4 4l-4.5 4.8-2-2L6 18l2 2-2 2z" fill="#ffc447" stroke="#ffe291" stroke-width="1.2"/><circle cx="17.2" cy="6.7" r="2.2" fill="#712e2f" stroke="#fff1a2" stroke-width="1.4"/></svg>',
      wand: '<svg class="ic wand" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 20 15 7l2 2L4 22Z" fill="#b572f7" stroke="#6e3f94"/><path d="m14 2 3 3 5-1-2 4 2 4-5-.5-3 3.5-.8-5L9 7.9l4.1-1.6Z" fill="#fff9b3" stroke="#b16021" stroke-width="1.4"/><path d="M4 6v4M2 8h4m12 8v5m-2.5-2.5h5" stroke="#954480"/></svg>',
      crown:
        '<svg class="ic crown" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 6l5.5 5L12 3l4.5 8L22 6l-2.7 12H4.7z" fill="#ffbf1f" stroke="#ffdf67" stroke-width="1.5"/><path d="M5 21h14" stroke="#ffde5d" stroke-width="2.4"/><path d="M12 9l2.5 4-2.5 3-2.5-3z" fill="#fa573c" stroke="#fffdab" stroke-width=".8"/><g fill="#fffdc0" stroke="#fcbe27" stroke-width=".6"><circle cx="2" cy="5" r="1.7"/><circle cx="12" cy="2.4" r="1.7"/><circle cx="22" cy="5" r="1.7"/></g></svg>',
    },
    ae = {
      voice: "./audio/b291d64415.mp3",
      tap: "./audio/6c41667c7f.mp3",
      hint: "./audio/997f32d7cc.mp3",
      error: "./audio/243a54f557.mp3",
      unlock: "./audio/1ce007973a.mp3",
      climb: "./audio/cc2c0bd817.mp3",
      win: "./audio/939408fb44.mp3",
    },
    G = select("#game"),
    E = select("#panel"),
    T = select("#veil"),
    W = select("#fx"),
    x = select("#speech"),
    re = "kingdom-arithmetic.v1",
    H = (e, a, i = "", o = "") => `<button data-do="${e}" data-val="${o}" class="${i}">${a}</button>`,
    Y = (e = 1) => ({
      seed: e,
      at: 0,
      marks: [],
      need: false,
      miss: [],
    }),
    ge = () => ({
      lv: 0,
      runs: S.map(() => Y()),
      best: S.map(() => -1),
      book: [],
      sound: true,
      trial: null,
    });
  let r = ge(),
    te = false,
    z,
    ne,
    A = "",
    ie = 0;
  function be(e) {
    const a = (o) =>
        Number.isInteger(o.seed) &&
        [0, 1, 2].includes(o.at) &&
        Array.isArray(o.marks) &&
        o.marks.every((m) => m === 0 || m === 1) &&
        [o.at, o.at + 1].includes(o.marks.length) &&
        Array.isArray(o.miss) &&
        o.miss.every(Number.isInteger),
      i = (o) => Number.isInteger(o.lv) && S[o.lv] && Number.isInteger(o.seed) && [0, 1, 2].includes(o.at);
    return (
      e &&
      Number.isInteger(e.lv) &&
      S[e.lv] &&
      e.runs.length === 12 &&
      e.runs.every(a) &&
      e.best.length === 12 &&
      e.best.every((o) => Number.isInteger(o) && o >= -1 && o <= 3) &&
      e.book.every(i) &&
      (!e.trial || (i(e.trial) && a(e.trial)))
    );
  }
  try {
    const e = JSON.parse(localStorage.getItem(re));
    be(e) && (r = e);
  } catch {}
  function V() {
    try {
      localStorage.setItem(re, JSON.stringify(r));
    } catch {
      te || ((te = true), ee("本机存储不可用，暂时只能保留本次进度。"));
    }
  }
  const L = () => r.trial || r.runs[r.lv],
    J = () => (r.trial ? r.trial.lv : r.lv),
    le = () => Q(J(), L().seed),
    _ = () => le()[L().at],
    K = () => L().marks.length > L().at,
    ce = () => r.best.reduce((e, a) => e + Math.max(0, a), 0),
    de = (e) => e.marks.reduce((a, i) => a + i, 0);
  function ee(e) {
    select("#toast").textContent = e;
    select("#toast").classList.add("show");
    clearTimeout(ne);
    ne = setTimeout(() => select("#toast").classList.remove("show"), 1800);
  }
  function I(e) {
    r.sound && x.paused && ((W.src = ae[e]), W.play().catch(() => {}));
  }
  function we() {
    if (!x.paused) {
      x.pause();
      return;
    }
    W.pause();
    x.src = ae.voice;
    x.play().catch(() => ee("当前浏览器没有播放声音，请检查声音权限。"));
  }
  for (let e of ["play", "pause", "ended"])
    x.addEventListener(e, () => {
      D("[data-do=listen]").forEach((a) => {
        a.classList.toggle("reading", !x.paused);
        a.querySelector("span").textContent = x.paused ? "听玩法" : "停止";
      });
    });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x.pause(), W.pause());
  });
  function P(e, a, i = "") {
    T.hidden && (z = document.activeElement);
    T.hidden = false;
    G.inert = true;
    document.body.classList.add("locked");
    select("#toast").classList.remove("show");
    E.className = i;
    E.innerHTML = `<div class="cap"><h2 id="title">${e}</h2><button class="exit" data-do="close" aria-label="关闭">${w.x}</button></div>${a}`;
    E.scrollTop = 0;
    E.focus({
      preventScroll: true,
    });
  }
  function U() {
    T.hidden ||
      (x.pause(),
      (T.hidden = true),
      (G.inert = false),
      document.body.classList.remove("locked"),
      (E.innerHTML = ""),
      z != null &&
        z.isConnected &&
        !z.disabled &&
        z.focus({
          preventScroll: true,
        }));
  }
  function ue() {
    select("#level").innerHTML = r.trial ? "返回城堡" : `第 ${r.lv + 1} 关 <small>· ${S[r.lv].name}</small>`;
    select("#map").setAttribute(
      "aria-label",
      r.trial ? "返回城堡" : "第" + (r.lv + 1) + "关 " + S[r.lv].name + "，选择关卡",
    );
    select("#score span").innerHTML = `${ce()}<small> / 36</small>`;
    select("#sound").innerHTML = r.sound ? w.audio : w.mute;
    select("#sound").setAttribute("aria-label", r.sound ? "关闭音效" : "开启音效");
    select("#badge").hidden = r.book.length === 0;
    select("#badge").textContent = r.book.length > 99 ? "99+" : r.book.length;
  }
  function Z() {
    for (let e of D("#tiles,#ask,#message span")) {
      e.style.removeProperty("font-size");
      const a = getComputedStyle(e),
        i =
          e.id === "tiles"
            ? [...e.children].reduce((o, m) => o + m.getBoundingClientRect().width, 0) +
              (e.childElementCount - 1) * parseFloat(a.columnGap)
            : e.scrollWidth;
      e.offsetWidth &&
        i > e.clientWidth + 1 &&
        (e.style.fontSize = ((parseFloat(a.fontSize) * e.clientWidth) / i) * 0.97 + "px");
    }
  }
  function F(e, a, i = "key") {
    select("#message").className = e;
    select("#message").innerHTML = `<div>${w[i]}<span>${a}</span></div>`;
  }
  function fe(e, a) {
    if (K()) {
      const i = a.marks[a.at];
      F("good", e.explain, i && !r.trial ? "star" : "check");
    } else
      A === "help"
        ? F("help", e.hint, "wand")
        : A === "error"
          ? F("oops", "再试试！" + e.hint, "wand")
          : F("", r.trial ? "错题重练 · 找到正确的门锁" : "点选正确的门锁");
  }
  function ye(e) {
    select("#route").innerHTML = r.trial
      ? `<span class="now">第 ${J() + 1} 关 · 第 ${e.at + 1} 层</span>`
      : [0, 1, 2]
          .map((a) => {
            let i = e.marks.length > a,
              o = i ? w.check : "";
            return `<span class="${i ? "past" : e.at === a ? "now" : ""}">${o}第${"一二三"[a]}层</span>`;
          })
          .join("<i></i>");
  }
  function X(e = false) {
    var g;
    const a = L(),
      i = _(),
      o = K();
    ue();
    ye(a);
    G.dataset.floor = a.at;
    select("#ask").textContent = i.ask;
    const m = i.tiles.some((h) => typeof h == "string" && h !== "?");
    if (
      ((select("#tiles").className = m ? "calc" : "series"),
      (select("#tiles").innerHTML = i.tiles
        .map((h) =>
          h === "?"
            ? `<b class="${o ? "completed" : "unknown"}">${o ? i.answer : "?"}</b>`
            : typeof h == "number"
              ? `<b>${h}</b>`
              : `<i>${h}</i>`,
        )
        .join("")),
      select("#tiles").setAttribute(
        "aria-label",
        i.tiles.map((h) => (h === "?" ? (o ? i.answer : "空格") : h)).join("，"),
      ),
      fe(i, a),
      G.classList.toggle("finished", o),
      D(".door").forEach((h, f) => {
        const C = i.options[f],
          v = a.miss.includes(C),
          j = o && C === i.answer;
        h.classList.toggle("opened", j);
        h.classList.toggle("spent", v);
        h.classList.toggle("three", C > 99);
        h.disabled = o || v;
        h.querySelector(".numeral").textContent = C;
        h.setAttribute(
          "aria-label",
          ["蓝色", "紫色", "绿色"][f] + "门，密码 " + C + (j ? "，已开启" : v ? "，试过了" : ""),
        );
      }),
      (select("#actrow").hidden = o),
      (select("#advance").hidden = !o),
      (select("#advance").innerHTML =
        (r.trial ? "回到错题本" : a.at === 2 ? "领取宝藏" : "登上第" + (a.at + 2) + "层") + " " + w.go),
      e && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    )
      for (let h of [select("#paper"), select("#doors")])
        (g = h.animate) == null ||
          g.call(
            h,
            [
              {
                opacity: 0.15,
                transform: "translateY(10px)",
              },
              {
                opacity: 1,
                transform: "none",
              },
            ],
            {
              duration: 310,
              easing: "ease-out",
            },
          );
    Z();
    V();
  }
  function R() {
    U();
    A = "";
    X(true);
    I("climb");
  }
  function O(e, a, i) {
    const o = Q(e, a)[i];
    return o.ask + "|" + o.tiles.join(",");
  }
  function $e(e) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !e.animate) return;
    const a = e.getBoundingClientRect(),
      i = a.left + a.width / 2,
      o = a.top + a.height * 0.52;
    for (let m = 0; m < 22; m++) {
      let g = document.createElement("span");
      g.className = "particle";
      g.innerHTML = w.star;
      document.body.append(g);
      g.style.cssText = `top:${o}px;left:${i}px;font-size:${9 + Math.random() * 14}px`;
      const h = (Math.PI * 2 * m) / 22,
        f = a.width * (0.3 + Math.random() * 0.68);
      g.animate(
        [
          {
            opacity: 0,
            transform: "scale(.2)",
          },
          {
            opacity: 1,
            offset: 0.18,
          },
          {
            opacity: 0,
            transform: `translate(${Math.cos(h) * f}px,${Math.sin(h) * f - 26}px) rotate(180deg)`,
          },
        ],
        {
          duration: 750,
          delay: 100 + 14 * m,
          fill: "both",
          easing: "ease-out",
        },
      ).onfinish = () => g.remove();
    }
  }
  function me(e) {
    var h;
    if (K() || !T.hidden) return;
    const a = _(),
      i = L(),
      o = a.options[e],
      m = D(".door")[e],
      g = O(J(), i.seed, i.at);
    if (!(o === undefined || i.miss.includes(o))) {
      if (o !== a.answer) {
        A = "error";
        i.need = true;
        i.miss.push(o);
        let f = r.book.find((C) => O(C.lv, C.seed, C.at) === g);
        f && r.book.splice(r.book.indexOf(f), 1);
        r.book.unshift({
          lv: J(),
          seed: i.seed,
          at: i.at,
          times: ((f == null ? undefined : f.times) || 0) + 1,
        });
        X();
        I("error");
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
          (h = m.animate) == null ||
          h.call(
            m,
            [
              {
                transform: "translateX(0)",
              },
              {
                transform: "translateX(-6px)",
              },
              {
                transform: "translateX(5px)",
              },
              {
                transform: "translateX(0)",
              },
            ],
            {
              duration: 275,
            },
          );
        return;
      }
      i.marks.push(+!i.need);
      i.need || (r.book = r.book.filter((f) => O(f.lv, f.seed, f.at) !== g));
      r.trial ||
        ((r.best[r.lv] = Math.max(r.best[r.lv], de(i))), i.marks.length === 3 && (r.finished[r.lv] = true));
      ie = performance.now() + 280;
      A = "";
      X();
      I("unlock");
      $e(m);
      window.matchMedia("(pointer:fine)").matches &&
        select("#advance").focus({
          preventScroll: true,
        });
    }
  }
  function he() {
    if (!K() || performance.now() < ie) return;
    if (r.trial) {
      const a = !L().need;
      r.trial = null;
      A = "";
      X();
      ke(a ? "独立答对，已移出这道错题。" : "再独立答对一次，就能移出这道题。");
      return;
    }
    const e = L();
    if (e.at === 2) {
      ve();
      return;
    }
    e.at++;
    e.miss = [];
    e.need = false;
    R();
  }
  function Me() {
    if (K()) return;
    const e = L();
    e.need = true;
    A = "help";
    I("hint");
    fe(_(), e);
    Z();
    V();
  }
  function pe(e) {
    return `<span class="stars">${[0, 1, 2].map((a) => `<i class="${a < e ? "lit" : ""}">${w.star}</i>`).join("")}</span>`;
  }
  function se(e = false) {
    var a;
    P(
      e ? "我的星星" : "城堡地图",
      `<div class="panelStats">${w.crown} 已登顶 ${((a = r.finished) == null ? undefined : a.filter(Boolean).length) || 0} / 12　${w.star} ${ce()} / 36</div>
 <p>${e ? "独立开门得一颗星。每关保留最高星数，重玩可以继续挑战满星。" : "选择一座城堡。每关有三层，离开后可以接着玩。"}</p>
 <div class="towerGrid">${S.map((i, o) => {
   const m = r.runs[o];
   return H(
     "enter",
     `<b>${o + 1}</b><strong>${i.name}</strong><small>${i.skill}</small>${pe(r.best[o])}<em>${m.marks.length === 3 ? "已登顶" : o === r.lv || m.at || m.miss.length || m.need ? "第 " + (m.at + 1) + " 层" : "去挑战"}</em>`,
     "tile " + (r.lv === o ? "active" : ""),
     o,
   );
 }).join("")}</div>`,
      "atlas",
    );
  }
  function oe(e) {
    r.lv = e;
    r.trial = null;
    R();
    L().marks.length === 3 && ve();
  }
  function ke(e = "") {
    P(
      "错题本",
      `<p>${e || (r.book.length ? "独立答对后自动移出。重练不会打断当前关卡。" : "还没有错题。答错的题会自动收在这里。")}</p>` +
        (r.book.length
          ? '<div class="booklist">' +
            r.book
              .map((a, i) => {
                let o = Q(a.lv, a.seed)[a.at];
                return H(
                  "trial",
                  `<span><small>第 ${a.lv + 1} 关 · 第 ${a.at + 1} 层　错 ${a.times} 次</small><strong>${o.tiles.join(" ")}</strong><small>${o.ask}</small></span><em>重练 ${w.go}</em>`,
                  "wrong",
                  i,
                );
              })
              .join("") +
            "</div>"
          : H("close", "继续闯关", "cta wide")),
    );
  }
  function xe(e) {
    const a = r.book[e];
    r.trial = {
      ...Y(a.seed),
      lv: a.lv,
      at: a.at,
      marks: Array(a.at).fill(0),
    };
    R();
  }
  function ve() {
    const e = L(),
      a = de(e);
    if (r.trial || e.marks.length !== 3) return;
    I("win");
    const i = r.finished.every(Boolean),
      o = r.lv === 11;
    P(
      S[r.lv].name + " · 登顶成功",
      `<div class="reward">${w.crown}${pe(a)}</div><h3>${a === 3 ? "三把门锁，全部独立打开！" : "独立开门 " + a + " 次，成功登顶！"}</h3>
 <div class="results">${le()
   .map(
     (m, g) =>
       `<div><em>${"一二三"[g]}层</em><span>${m.explain}</span>${e.marks[g] ? w.star : w.check}</div>`,
   )
   .join("")}</div>
 <p>${i ? "恭喜你，12 座城堡全部登顶！" : "每关保留最高星数，换一组题也可以继续摘星。"}</p>
 <div class="group">${H("again", "换题再玩", "secondary")}${H(o || i ? "map" : "forward", o || i ? "城堡地图" : "下一关 " + w.go, "cta")}</div>`,
    );
  }
  function Le() {
    const e = L();
    let a = e.seed + 1;
    for (; a < e.seed + 25 && O(r.lv, a, 0) === O(r.lv, e.seed, 0);) a++;
    r.runs[r.lv] = Y(a);
    R();
  }
  function Ce() {
    P(
      "数字城堡怎么玩",
      `<div class="guide"><h3>看卷轴，找出问号里的数</h3><p>三扇门上各有一个数字。点中正确的门，就能看到开门的理由。点底部的金色按钮继续上楼。</p>
 <h3>带上密码，连开三扇门</h3><p>每关共三层。上一层的密码会用在下一道题里。三层都打开，就能领取宝藏、换题重练。</p>
 <h3>点亮星星，收集宝藏</h3><p>每层不用提示、一次答对得一颗星。答错后可以继续选，也能去错题本重练。每关只记最高星数。</p>
 <p>点左上角可以选关，右上角可以开关音效。关闭音效后，仍然可以主动播放语音。</p></div>
 <div class="group">${H("listen", w.listen + "<span>听玩法</span>", "secondary")}${H("close", "我知道了", "cta")}</div>`,
    );
  }
  const Se = {
    map() {
      r.trial && T.hidden ? ((r.trial = null), R()) : se();
    },
    record: () => se(true),
    help: Ce,
    book: () => ke(),
    trial: xe,
    enter: oe,
    close: U,
    hint: Me,
    next: he,
    again: Le,
    forward: () => oe((r.lv + 1) % S.length),
    sound() {
      r.sound = !r.sound;
      W.pause();
      ue();
      V();
      r.sound && I("tap");
      ee(r.sound ? "音效已开启" : "音效已关闭");
    },
    listen: we,
    door: me,
  };
  document.addEventListener("click", (e) => {
    if (e.target === T) {
      U();
      return;
    }
    const a = e.target.closest("button[data-do]");
    if (!a || a.disabled || (!T.hidden && !E.contains(a))) return;
    const i = a.dataset.do;
    i !== "listen" && x.pause();
    ["map", "record", "help", "book", "close"].includes(i) && I("tap");
    Se[i](Number(a.dataset.val || 0));
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.altKey || e.ctrlKey || e.metaKey || e.repeat)) {
      if (!T.hidden) {
        if ((e.key === "Escape" && U(), e.key === "Tab")) {
          const a = E.querySelectorAll("button"),
            i = a[a.length - 1];
          (document.activeElement === E || document.activeElement === (e.shiftKey ? a[0] : i)) &&
            (e.preventDefault(), (e.shiftKey ? i : a[0]).focus());
        }
        return;
      }
      /^[123]$/.test(e.key) && (x.pause(), me(Number(e.key) - 1));
      e.key === "Enter" && K() && e.target.tagName !== "BUTTON" && he();
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden || Z();
  });
  window.addEventListener("resize", Z);
  for (let e = 0; e < 19; e++) {
    const a = document.createElement("i");
    a.style.cssText =
      "left:" +
      ((e * 73 + 6) % 99) +
      "%;top:" +
      ((e * 37 + 4) % 90) +
      "%;animation-delay:-" +
      e * 0.81 +
      "s;animation-duration:" +
      (3 + (e % 5)) +
      "s";
    select("#sparkles").appendChild(a);
  }
  for (const e of D(".door")) {
    let a = e.querySelector("img").cloneNode();
    e.querySelector(".swing").prepend(a);
  }
  r.finished ??= r.runs.map((e) => e.marks.length === 3);
  X();
})();
