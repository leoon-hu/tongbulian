(() => {
  const ve = {
      shape: "M4 13l5-10 5 10zM13 18a4.5 4.5 0 1 0 0-.1ZM3 16h7v6H3z",
      loop: "M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6M21 13a9 9 0 0 1-16 5l-2-3m0 6v-6h6",
      math: "M3 6h7M6.5 2.5v7M14 6h7M4 15l5 5M9 15l-5 5M14 15h7M14 20h7",
      search: "M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zM16 16l6 6M10.5 7v3m0 3h.05",
      pen: "M15 5h-9a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9M17 3l4 4-9 9-5 1 1-5Z",
      add: "M4 12h16M12 4v16",
      less: "M4 12h16",
      vial: "M8 3h8M10 4v5L4 19q-1 2 2 2h12q3 0 2-2L14 9V4M7 14q2-2 5 0t5 0",
      flag: "M4 22V4q4-3 8 0t8 0v11q-4 3-8 0t-8 0",
      book: "M12 6Q8 2 2 5v15q6-3 10 0 4-3 10 0V5q-6-3-10 1v14",
      help: "M10 9a2.3 2.3 0 1 1 3 2.2q-1 .5-1 2.3M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
      sound: "M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m0-5-5 5",
      star: "M12 2l3.2 6.5 7.1 1-5.1 5 1.2 7.1-6.4-3.4-6.4 3.4 1.2-7.1-5.1-5 7.1-1Z",
      down: "M6 9l6 6 6-6",
      close: "M6 6l12 12M18 6 6 18",
      bulb: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4M9 10l3 2 3-2m-3 2v5",
      check: "m4 12 5 5L20 6",
      next: "M4 12h16m-7-7 7 7-7 7",
      back: "M3 4v6h6M3 10a9 9 0 1 1 1 7",
      stop: "M6 6h12v12H6z",
      bag: "M5 7h14l2 14H3ZM9 10V6a3 3 0 0 1 6 0v4",
      count: "M4 3h16v18H4zM8 7h8M8 12h.1m4 0h.1m4 0h.1M8 16h.1m4 0h.1m4 0h.1",
    },
    m = (e) => `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico ${e}"><path d="${ve[e]}"/></svg>`,
    D = (e, t, n = "", a = "") =>
      `<svg class="${a}" xmlns="http://www.w3.org/2000/svg" viewBox="${e}" ${n ? 'role="img" aria-label="' + n + '"' : 'aria-hidden="true"'}>${t}</svg>`,
    w = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (n, a) => t(a),
      ).join(""),
    P = ["#ffaf33", "#13c6b0", "#8060e8"];
  function be() {
    const e = [
      ["M7 33 32 7m-25 0 25 26", -12],
      ["M20 4v32M4 20h32", 18],
      ["M5 12h30M5 28h30", -22],
      ["M5 20h30M20 6v1M20 33v1", 15],
      ["M4 36 18 5l18 31z", 10],
      ["M18 4v12L7 34q11 4 26 0L23 16V4m-9 0h13M12 25h16", -18],
      ["M4 16h9l7 17L31 6h6", 0],
      ["M20 3v34M3 20h34M8 8l24 24m0-24L8 32", 9],
    ];
    select("#doodles").innerHTML = e
      .map(
        ([t, n], a) =>
          `<i style="${a % 2 ? "right" : "left"}:${[6, 4, 2, 8, 6, 3, 3, 6][a]}%;top:${[12, 12, 36, 40, 66, 70, 88, 91][a]}%;transform:rotate(${n}deg)">${D("0 0 40 40", '<path d="' + t + '"/>')}</i>`,
      )
      .join("");
  }
  const X = (e, t, n, a) =>
    `<g class="seat ${a ? "new" : ""}" transform="translate(${e} ${t}) rotate(${n})"><rect x="-16" y="-12" width="32" height="26" rx="8" fill="${a ? "#15c6b0" : "#ffb02e"}" stroke="${a ? "#079885" : "#e18b20"}" stroke-width="2"/><rect x="-17" y="-15" width="34" height="8" rx="4" fill="${a ? "#0a9a95" : "#f09326"}"/></g>`;
  function ge(e) {
    const t = new Map(),
      n = new Map();
    function a(f, h, p, v, $) {
      const A = [f + "," + h, p + "," + v].sort().join("/");
      t.has(A) ||
        (t.set(A, {
          x1: f,
          y1: h,
          x2: p,
          y2: v,
          b: $,
        }),
        n.set(f + "," + h, [f, h]),
        n.set(p + "," + v, [p, v]));
    }
    function l(f, h) {
      f.forEach(([p, v], $) => a(p, v, ...f[($ + 1) % f.length], h));
    }
    if (r === 2) {
      const f = e * 75,
        h =
          w(
            e,
            (p) =>
              `<rect x="${p * 75}" y="0" width="75" height="75" fill="#e6e1ff" stroke="#8970e5" stroke-width="4" rx="6"/>${X(p * 75 + 37.5, -19, 0, p === e - 1 && p > 0)}${X(p * 75 + 37.5, 94, 180, p === e - 1 && p > 0)}`,
          ) +
          X(-19, 37, -90, false) +
          X(f + 19, 37, 90, false);
      return D(`-41 -44 ${f + 82} 163`, h, e + " 张桌子，一共 " + g(e) + " 把椅子", "model");
    }
    for (let f = 0; f < e; f++) {
      let h = f * 85,
        p = f === e - 1 && f > 0;
      if (r === 1) {
        let v = f % 2 ? 0 : 80,
          $ = 46 * f;
        l(
          [
            [$, v],
            [$ + 46, 80 - v],
            [$ + 92, v],
          ],
          p,
        );
      } else if (r === 4) {
        let v = f * 86;
        l(
          [
            [v, 25],
            [v + 43, 0],
            [v + 86, 25],
            [v + 86, 75],
            [v + 43, 100],
            [v, 75],
          ],
          p,
        );
      } else
        (l(
          [
            [h, 0],
            [h + 85, 0],
            [h + 85, 85],
            [h, 85],
          ],
          p,
        ),
          r === 3 &&
            l(
              [
                [h, 85],
                [h + 85, 85],
                [h + 85, 170],
                [h, 170],
              ],
              p,
            ),
          r === 5 &&
            l(
              [
                [h, 0],
                [h + 42.5, -56],
                [h + 85, 0],
              ],
              p,
            ));
    }
    const u = r === 4 ? 9 : 12,
      Z =
        '<defs><radialGradient id="pin" cx=".32" cy=".25" r=".81"><stop stop-color="#ad9afe"/><stop offset=".43" stop-color="#8065e7"/><stop offset="1" stop-color="#5940b5"/></radialGradient></defs>',
      b = [...t.values()]
        .map(({ x1: f, y1: h, x2: p, y2: v, b: $ }) => {
          let A = `x1="${f}" y1="${h}" x2="${p}" y2="${v}"`;
          return `<g class="rod${$ ? " new" : ""}" stroke-linecap="round"><line ${A} stroke="${$ ? "#069e92" : "#e77d22"}" stroke-width="${u + 1}" transform="translate(0 2)"/><line ${A} stroke="${P[+$]}" stroke-width="${u}"/><line ${A} stroke="#fff" stroke-opacity=".38" stroke-width="${u * 0.24}" transform="translate(-1.5 -2.2)"/></g>`;
        })
        .join(""),
      q = [...n.values()]
        .map(
          ([f, h]) =>
            `<g transform="translate(${f} ${h})"><circle r="${u * 0.83}" cy="2" fill="#493297"/><circle r="${u * 0.83}" fill="url(#pin)"/><circle r="${u * 0.27}" fill="#ecedff"/></g>`,
        )
        .join("");
    let K = Math.max(...[...n.values()].map((f) => f[0])),
      Me = r === 3 ? 170 : r === 4 ? 100 : r === 1 ? 80 : 85,
      te = r === 5 ? 56 : 0;
    return D(
      `-14 ${-14 - te} ${K + 28} ${Me + te + 30}`,
      Z + b + q,
      F(e) + "，一共 " + t.size + " 根小棒",
      "model",
    );
  }
  const $e = {
      红: "#f36b76",
      绿: "#10b79b",
      蓝: "#5494f4",
      紫: "#9061ee",
      橙: "#ff973f",
      黄: "#ffc239",
    },
    we = {
      星: "M20 3 25 14 37 16 28 25 30 37 20 31 9 37 11 25 3 16 15 14Z",
      月: "M29 34A17 17 0 1 1 21 3Q9 22 33 27L29 34Z",
      圆: "M36 20a16 16 0 1 1-32 0 16 16 0 1 1 32 0",
      旗: "M5 37V4L36 13 6 24Z",
      钻: "M3 14 10 5H30L37 14 20 36Z M3 14H37M12 14 20 36 27 14 20 5 12 14",
      叶: "M6 34Q0 5 35 4Q36 37 6 34M6 34 25 16",
      花: "M20 10C26-6 40 10 30 17C47 21 34 37 25 29C25 44 9 39 13 28C-3 36-1 14 10 17C-1 4 19-3 20 10Z",
    };
  function O(e) {
    const t = $e[e[0]],
      n = e[1];
    return D(
      "0 0 40 40",
      `<path d="${we[n]}" fill="${t}" stroke="${n === "钻" ? "#613bc3" : t}" stroke-linecap="round" stroke-width="2.6" stroke-linejoin="round"/>${n === "花" ? '<circle cx="20" cy="20" r="5" fill="#ffef94"/>' : ""}`,
      e,
      "token",
    );
  }
  function Le() {
    const e = s.n,
      t = d.length,
      n = s.phase > 0;
    if (e > 2 * t + 2) {
      const a = Math.max(0, e - t * 2);
      return `<div class="chain" style="--cols:${t}">${w(2 * t, (l) => {
        let u = a + l;
        return `<div class="pebble mark${Math.floor(u / t) % 2} ${u === e - 1 ? "target" : ""}">${O(d[u % t])}<small>${u + 1}</small></div>`;
      })}</div>`;
    }
    return `<div class="chain" style="--cols:${e <= 5 ? e : Math.ceil(e / 2)}">${w(e, (a) => `<div class="pebble ${n ? "mark" + (Math.floor(a / t) % 2) : ""} ${s.miss != null && s.phase === 0 && a >= s.miss && d[a % t] !== d[(a - s.miss) % t] ? "conflict" : ""}">${O(d[a % t])}<small>${a + 1}</small></div>`)}</div>`;
  }
  function ye(e) {
    const [t, n] = Y(e);
    let a;
    if (r === 4)
      a = D(
        `0 0 ${e * 20} ${e * 20}`,
        w(e, (l) =>
          w(
            e,
            (u) =>
              `<circle class="dot" cx="${10 + u * 20}" cy="${10 + l * 20}" r="8" fill="${Math.max(u, l) === e - 1 ? P[1] : P[2]}"/>`,
          ),
        ),
        e + " 行，每行 " + e + " 个点",
        "dots",
      );
    else if (r === 2)
      a = D(
        `0 0 ${e * 24} 96`,
        w(e, (l) =>
          w(
            4,
            (u) =>
              `<rect x="${l * 24 + 2}" y="${u * 24 + 2}" width="20" height="20" rx="6" fill="${l === e - 1 ? P[1] : P[2]}"/>`,
          ),
        ),
        e + " 组，每组 4 个",
        "dots",
      );
    else if (r === 3)
      a = `<div class="groups">${w(3 * e, (l) => "<b><i></i><i></i><i></i><i></i></b>")}</div>`;
    else {
      const l = r === 1 ? t : t + n;
      a = `<div class="bars"><div style="width:${(l / 32) * 100}%"><b style="width:${((r === 1 ? t - n : t) * 100) / l}%">${r === 1 ? t - n : t}</b>${n ? "<b>" + n + "</b>" : ""}</div></div>`;
    }
    return `<div class="eqart">${a}</div><div class="eq">${B(e)} = <strong>${g(e)}</strong></div>`;
  }
  const select = (e) => document.querySelector(e),
    C = (e) => Array.from(document.querySelectorAll(e)),
    ne = null,
    ae = (e) => (ne ? ne["audio/" + e + ".mp3"] : "audio/" + e + ".mp3"),
    oe = [
      [
        [
          "小棒搭方块",
          "正方形",
          "根",
          "每多搭一个正方形，要多用几根小棒？",
          4,
          3,
          [2, 3, 4],
          8,
          "第一个用 4 根。以后每个和前一个共用一条边，只需补上另外 3 根。",
        ],
        [
          "三角形接龙",
          "三角形",
          "根",
          "每多搭一个三角形，要多用几根小棒？",
          3,
          2,
          [1, 2, 3],
          9,
          "第一个用 3 根。新三角形共用一条斜边，只补两条边。",
        ],
        [
          "长桌开派对",
          "桌子",
          "把",
          "方桌拼成一排，每多拼一张桌子，能多放几把椅子？",
          4,
          2,
          [2, 3, 4],
          10,
          "一张方桌四边各放一把。桌子拼起来后，两端仍各一把，上下两排各多一把。",
        ],
        [
          "双层方格",
          "列",
          "根",
          "每增加一列上下相连的方格，要多用几根小棒？",
          7,
          5,
          [4, 5, 7],
          8,
          "第一列用 7 根，新增一列共用左边的两根，只添 3 根横棒和 2 根竖棒。",
        ],
        [
          "蜂巢搭建师",
          "六边形",
          "根",
          "每多搭一个六边形，要多用几根小棒？",
          6,
          5,
          [4, 5, 6],
          9,
          "第一个用 6 根。两个相邻的六边形共用一条边，每次只添 5 根。",
        ],
        [
          "小屋连成街",
          "小屋",
          "根",
          "每多搭一间小屋，要多用几根小棒？",
          6,
          5,
          [4, 5, 6],
          12,
          "第一间用 6 根。新房子共用一面墙，补上 3 根搭方框、2 根搭屋顶。",
        ],
      ],
      [
        ["彩灯排排站", "红圆 蓝星", 15],
        ["三色小旗", "橙旗 绿旗 紫旗", 17],
        ["星星与月亮", "蓝星 蓝星 黄月", 20],
        ["魔法宝石", "紫钻 绿圆 蓝星 绿圆", 19],
        ["花园舞会", "红花 黄花 红花 蓝叶 蓝叶", 23],
        ["太空信号", "蓝星 黄月 蓝星 紫钻 绿圆", 27],
      ],
      [
        [
          "会移动的加数",
          "第一个加数每次加一，另一个减一，和怎样变化？",
          ["每次多 1", "保持不变", "每次少 1"],
          1,
          8,
          "从第二堆拿一个放到第一堆，总数不变。",
          "左边加 1，右边减 1",
        ],
        [
          "一起向前走",
          "被减数和减数每次都加二，差怎样变化？",
          ["每次多 2", "每次多 4", "保持不变"],
          2,
          9,
          "两个数在数轴上一起向右走 2 格，它们之间的距离不变。",
          "两个数同时加 2",
        ],
        [
          "乘法跳格子",
          "一个乘数是四，另一个乘数每次加一，积怎样变化？",
          ["每次多 4", "每次多 1", "保持不变"],
          0,
          10,
          "每多一组 4，就多出 4。",
          "4 不变，组数加 1",
        ],
        [
          "除法放大镜",
          "被除数和除数同时乘相同的正整数，商怎样变化？",
          ["随倍数变大", "保持不变", "随倍数变小"],
          1,
          8,
          "把组数和总数按相同倍数扩大，每组分到的数量不变。",
          "12 ÷ 3 的两数同乘一个数",
        ],
        [
          "奇数叠方阵",
          "从一开始连续加奇数，前几个奇数的和有什么特点？",
          ["是项数的 2 倍", "是项数的平方", "是项数加 1"],
          1,
          8,
          "正方形每长一圈，就添一条横排和一条竖排，拐角只算一次。添的点数正好依次是 3、5、7……",
          "每次加下一个奇数",
        ],
        [
          "加法变变变",
          "第一个加数每次加三，第二个加数每次减一，和怎样变化？",
          ["每次多 3", "每次多 4", "每次多 2"],
          2,
          9,
          "一边多 3，另一边少 1，抵消后总数多了 2。",
          "左边加 3，右边减 1",
        ],
      ],
      [
        [
          "加法中的零",
          "“两个自然数相加，和一定比第一个数大。”",
          "5 + 2 = 7",
          ["6 + 3 = 9", "6 + 0 = 6", "0 + 6 = 6"],
          1,
          ["加 0，和不变", "加 0，和变大", "加 0，和变小"],
          0,
          "第二个数是 0 时，和等于第一个数。这里的自然数包括 0。",
        ],
        [
          "奇偶小侦探",
          "“两个自然数的和是偶数，它们就都是偶数。”",
          "4 + 6 = 10",
          ["2 + 8 = 10", "4 + 8 = 12", "3 + 7 = 10"],
          2,
          ["只能是一奇一偶", "可以都是奇数", "只能都是偶数"],
          1,
          "两个奇数各多出的 1 合起来是 2，所以两个奇数相加也是偶数。",
        ],
        [
          "乘法会变大吗",
          "“一个正整数乘另一个正整数，积一定比第一个数大。”",
          "3 × 2 = 6",
          ["7 × 1 = 7", "3 × 4 = 12", "7 × 2 = 14"],
          0,
          ["乘 1，积变小", "乘 1，积变大", "乘 1，数不变"],
          2,
          "乘 1 表示只有一份，结果等于原数。",
        ],
        [
          "整除的秘密",
          "“个位是三的自然数一定是三的倍数。”",
          "33 ÷ 3 = 11",
          ["63 ÷ 3 = 21", "13 ÷ 3 = 4 余 1", "93 ÷ 3 = 31"],
          1,
          ["看各位数字之和能否被 3 整除", "只看个位是不是 3", "只看十位是不是 3"],
          0,
          "判断 3 的倍数要看各位数字之和。13 的数字和是 4，不能被 3 整除。",
        ],
        [
          "小数除法",
          "“一个正数除以另一个正数，商一定比原数小。”",
          "8 ÷ 2 = 4",
          ["8 ÷ 4 = 2", "8 ÷ 8 = 1", "8 ÷ 0.5 = 16"],
          2,
          ["除以 0.5，商不变", "除以 0.5，商是原数的 2 倍", "除以 0.5，商是原数的一半"],
          1,
          "每个 1 里有两个 0.5。除以 0.5，就是看里面有几个半。",
        ],
        [
          "质数的例外",
          "“所有质数都是奇数。”",
          "7 是质数，也是奇数",
          ["2 是质数，也是偶数", "5 是质数，也是奇数", "11 是质数，也是奇数"],
          0,
          ["所有偶数都是质数", "质数都是偶数", "2 是唯一的偶质数"],
          2,
          "2 只有 1 和 2 两个正因数。比 2 大的偶数还会有因数 2，所以都不是质数。",
        ],
      ],
    ],
    Q = ["图形规律", "周期规律", "运算规律", "找反例"],
    le = ["shape", "loop", "math", "search"],
    re = "fox-verify-2026-v1";
  let M = {
    m: 0,
    idx: [0, 0, 0, 0],
    runs: {},
    won: {},
    fx: true,
  };
  try {
    let e = JSON.parse(localStorage.getItem(re));
    e && Q[e.m] && e.runs && e.idx && e.won && (M = e);
  } catch {}
  function z() {
    try {
      localStorage.setItem(re, JSON.stringify(M));
    } catch {}
  }
  const I = () => Object.keys(M.won).length;
  let o, r, k, i, s, d, L, G, V, se;
  function y(e, t, n = "", a = "") {
    return `<button class="${n}" data-act="${e}">${a ? m(a) : ""}${t}</button>`;
  }
  const E = new Audio(),
    x = new Audio();
  function H() {
    x.pause();
    x.onended = null;
    x.onerror = null;
    L && ((L.innerHTML = m("sound") + L.dataset.txt), L.classList.remove("playing"), (L = null));
  }
  function T(e) {
    !M.fx || L || ((E.volume = 0.53), (E.src = ae(e)), E.play().catch(() => {}));
  }
  function ie(e, t) {
    let n = e === L;
    if ((H(), n)) return;
    E.pause();
    L = e;
    e.dataset.txt = e.textContent;
    e.innerHTML = m("stop") + "停止";
    e.classList.add("playing");
    const a = () => {
      e === L && (H(), de("音频未能播放，请检查音频文件"));
    };
    x.onended = H;
    x.onerror = a;
    x.src = ae(t);
    x.play().catch((l) => {
      l.name !== "AbortError" && a();
    });
  }
  function ce() {
    const e = select("#sound");
    e.innerHTML = m(M.fx ? "sound" : "mute");
    e.title = M.fx ? "关闭音效" : "开启音效";
    e.setAttribute("aria-label", e.title);
  }
  function de(e) {
    const t = select("#toast");
    clearTimeout(se);
    t.hidden = false;
    t.textContent = e;
    se = setTimeout(() => (t.hidden = true), 1900);
  }
  const F = (e) => e + [" 个正方形", " 个三角形", " 张桌子", " 列方格", " 个六边形", " 间小屋"][r],
    Y = (e) =>
      [
        [7 + e, 8 - e],
        [8 + 2 * e, 2 + 2 * e],
        [4, e],
        [12 * e, 3 * e],
        [e, e],
        [3 * e, 13 - e],
      ][r];
  function g(e) {
    if (!o) return i[4] + (e - 1) * i[5];
    const [t, n] = Y(e);
    return [t + n, t - n, t * n, t / n, t * n, t + n][r];
  }
  function B(e) {
    return r === 4
      ? e < 6
        ? Array.from(
            {
              length: e,
            },
            (t, n) => 2 * n + 1,
          ).join(" + ")
        : "1 + 3 + … + " + (2 * e - 1)
      : Y(e).join(" " + ["+", "−", "×", "÷", "", "+"][r] + " ");
  }
  function R(e) {
    const t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      const a = Math.floor(Math.random() * (n + 1));
      [t[n], t[a]] = [t[a], t[n]];
    }
    return t;
  }
  function S(e, t) {
    return R([e - t, e, e + t]);
  }
  function fe() {
    const e = s.phase === 1;
    if (!o) {
      let t = e ? g(i[7]) : i[5];
      return {
        text: e ? "照这样摆，" + F(i[7]) + "一共需要多少" + i[2] + (r === 2 ? "椅子" : "小棒") + "？" : i[3],
        a: t,
        opts: e ? S(t, i[5]) : R(i[6]),
        label: (n) => n + " " + i[2],
      };
    }
    if (o === 1) {
      const t = d.length,
        n = e ? d[(i[2] - 1) % t] : t;
      let a = [...new Set(d)];
      a.length < 3 && a.push("绿圆");
      e && a.length > 3 && (a = [n, ...R(a.filter((l) => l !== n)).slice(0, 2)]);
      return {
        text: e ? "从第 1 个开始数，第 " + i[2] + " 个是什么图案？" : "按最短的一组重复，几个图案是一组？",
        a: n,
        opts: e ? R(a) : S(n, 1),
        label: (l) => (e ? O(l) + l : l + " 个"),
      };
    }
    if (o === 2) {
      let t = e ? g(i[4]) : i[3];
      return {
        text: e
          ? r === 4
            ? "从 1 开始，把前 " + i[4] + " 个奇数相加，和是多少？"
            : B(i[4]) + " = ？"
          : i[1],
        a: t,
        opts: e ? S(t, r === 4 ? 8 : 1) : [0, 1, 2],
        label: (n) => (e ? n : i[2][n]),
      };
    }
    return {
      text: e ? "看刚才的反例，哪句话正确？" : "哪个例子能推翻这个说法？",
      a: i[e ? 6 : 4],
      opts: [0, 1, 2],
      label: (t) => i[e ? 5 : 3][t],
    };
  }
  const W = () => (s.phase === 2 ? [i[7], i[2], i[4], 6][o] : o === 1 ? d.length * 2 + 2 : 6);
  function he() {
    H();
    o = M.m;
    r = M.idx[o];
    k = o * 6 + r;
    i = oe[o][r];
    d = o === 1 ? i[1].split(" ") : [];
    s =
      M.runs[k] ||
      (M.runs[k] = {
        phase: 0,
        n: o === 1 ? d.length * 2 : 3,
        seen: 3,
        miss: null,
        chosen: null,
      });
    select("#tabs").innerHTML = Q.map(
      (e, t) => `<button data-mode="${t}" aria-pressed="${t === o}">${m(le[t])}${e}</button>`,
    ).join("");
    select("#title").innerHTML = `<span>实验 0${r + 1} / 06</span><b>${i[0]}</b>${m("down")}`;
    select(".room").className = "room mode" + o;
    ue();
  }
  function ue() {
    select("#total").innerHTML = m("star") + I() + "<small>/ 24</small>";
    _();
    const e = s.phase;
    if (
      ((select("#phase").innerHTML =
        `<h2>${m(e === 0 ? "pen" : e === 1 ? "vial" : "flag")}${[o === 3 ? "寻找反例" : "我的猜想", o === 3 ? "修正猜想" : "再验一次", "实验成功"][e]}</h2>${e < 2 ? y("listen", "听题", "listen", "sound") : m("star")}`),
      e === 2)
    ) {
      xe();
      z();
      return;
    }
    const t = fe();
    s.options || (s.options = t.opts);
    const n = o === 3 || (o === 2 && !e);
    select("#task").innerHTML =
      `<h3>${t.text}</h3><div class="choices ${n ? "wide" : ""}">${s.options.map((a, l) => `<button data-pick="${l}" aria-pressed="${s.chosen === l}" ${s.miss === a ? 'class="failed"' : ""}><b>${"ABC"[l]}</b><span>${t.label(a)}</span>${m(s.miss === a ? "close" : "check")}</button>`).join("")}</div>`;
    select("#buttons").innerHTML =
      y("hint", "提示", "hint", "bulb") +
      y("test", e ? "验证答案" : o === 3 ? "检验反例" : "验证猜想", "primary", "vial");
    select("#note").className = "";
    select("#note").innerHTML = "";
    s.miss !== null ? J(ke(s.miss), "bad") : e && J(Ke(), "good");
    z();
  }
  function _() {
    const e = s.n;
    let t = "",
      n = "",
      a = "",
      l = "",
      u = "";
    if (!o)
      ((t = `<span><i></i>原有${r === 2 ? "椅子" : "小棒"}</span><span><i></i>新增${r === 2 ? "椅子" : "小棒"}</span>`),
        (n = F(e)),
        (a = ge(e)),
        (l = "共 <b>" + g(e) + "</b> " + i[2]));
    else if (o === 1) {
      t =
        e > d.length * 2 + 2
          ? "<span>第 " + (e - d.length * 2 + 1) + " 至第 " + e + " 个图案</span>"
          : "<span>从左往右，接着数下一行</span>";
      a = Le();
      n = e > d.length * 2 + 2 ? "位置 " + e : e + " 个图案";
      l = e > d.length * 2 + 2 ? d[(e - 1) % d.length] : "第 <b>" + e + "</b> 个";
      const b = s.phase ? d.length : s.miss;
      u = b
        ? `<div class="sample"><b>每 ${b} 个一组</b><div>${w(b, (q) => O(d[q % d.length]))}</div></div><p>${s.phase ? "每一组的图案和顺序都相同。" : "红框里和上一组的相同位置对不上。"}</p>`
        : '<div class="explain">' +
          m("loop") +
          "把开头的几个图案当成一组，看看后面的顺序能不能一一对上。</div>";
    } else if (o === 2)
      ((t = "<span>" + i[6] + "</span>"),
        (a = ye(e)),
        (n = r === 3 ? "同乘 " + e : "第 " + e + " 步"),
        (l = "结果 <b>" + g(e) + "</b>"));
    else {
      t = "<span>待验证的说法</span>";
      const b = s.phase ? i[4] : s.chosen !== null ? s.options[s.chosen] : s.miss;
      a = `<div class="claim">${i[1]}</div>${m("down")}<div class="trial ${s.phase ? "counter" : ""}">${b == null ? i[2] : i[3][b]}</div>`;
      u = `<div class="explain">${m("search")}${s.phase ? "找到了反例！这个例子符合条件，结果却和说法不同。" : "一个例子符合说法，还不能说明它总是对的。试着找出一个不符合的例子。"}</div>`;
    }
    if (
      ((select("#legend").innerHTML = t),
      (select("#drawing").innerHTML = a),
      (select("#stepper").innerHTML =
        o === 3
          ? ""
          : `<div class="adjust"><button data-act="less" aria-label="减少一步" ${e === 1 ? "disabled" : ""}>${m("less")}</button><b>${n}</b><button data-act="add" aria-label="增加一步" ${e === W() ? "disabled" : ""}>${m("add")}</button></div><span>${l}</span>`),
      !u)
    ) {
      const b = Math.max(0, e - 6);
      u = `<table aria-label="实验记录表"><tbody><tr><th>${o ? (r === 3 ? "倍数" : "步数") : ["方块数", "三角形数", "桌子数", "列数", "六边形数", "小屋数"][r]}</th>${w(6, (K) => Z(K + b, K + b + 1))}</tr><tr><th>${o ? "计算结果" : r === 2 ? "椅子数" : "小棒数"}</th>${w(6, (K) => Z(K + b, K + b < s.seen ? g(K + b + 1) : "·"))}</tr></tbody></table>`;
    }
    select("#record").innerHTML =
      `<div class="rhead">${m("pen")}实验记录${o % 2 ? "" : "<small>点击表格也能切换</small>"}</div>${u}`;
    function Z(b, q) {
      return `<td class="${e === b + 1 ? "active" : ""}"><button data-n="${b + 1}" aria-label="查看第${b + 1}步">${q}</button></td>`;
    }
  }
  function U(e) {
    o === 3 ||
      e < 1 ||
      e > W() ||
      ((s.n = e),
      (s.seen = Math.max(e, s.seen)),
      s.phase === 0 &&
        s.miss != null &&
        (o !== 1 || e < d.length * 2) &&
        ((s.miss = null),
        (select("#note").innerHTML = ""),
        (select("#note").className = ""),
        C(".failed").forEach((t) => t.classList.remove("failed"))),
      _(),
      z(),
      T("tap"));
  }
  function Ke() {
    return o
      ? o === 1
        ? d.length + " 个一组。先算有几整组，再看余下几个。刚好分完就看组尾。"
        : o === 2
          ? i[5]
          : i[3][i[4]] + "，这就推翻了原来的说法。"
      : "每次多 " + i[5] + " " + i[2] + "。" + i[8];
  }
  function pe() {
    return o
      ? o === 1
        ? s.phase
          ? "用 " + i[2] + " 除以 " + d.length + "，余数是 " + (i[2] % d.length) + "。余 0 时看这组最后一个。"
          : "把开头的小组接着往下排。组里的每个图案都要依次对上。"
        : o === 2
          ? s.phase
            ? r === 4
              ? "把 " + i[4] + " 行、每行 " + i[4] + " 个点合起来。"
              : "看看第一步的结果，再按发现的规律往后推。"
            : "对比前 3 步的结果，再点加号试试下一步。" + (r === 4 ? "观察大方阵的行数和列数。" : "")
          : s.phase
            ? i[7]
            : [
                "试试把第二个加数换成 0。",
                "看看两个奇数相加会怎样。",
                "试试第二个乘数是 1 的情况。",
                "有余数就说明没有整除。",
                "试试除以一个比 1 小的正数。",
                "找一找最小的质数。",
              ][r]
      : s.phase
        ? "先用 " + i[4] + " " + i[2] + "，再增加 " + (i[7] - 1) + " 次，每次多 " + i[5] + " " + i[2] + "。"
        : "看记录表，第 2 次比第 1 次多多少？第 3 次比第 2 次呢？";
  }
  function ke(e) {
    if (s.phase) return "再检查一下。" + pe();
    if (!o) {
      const t = s.n;
      return `猜每次多 ${e} ${i[2]}，从第 ${t - 1} 步到第 ${t} 步，实际多了 ${g(t)} − ${g(t - 1)} = ${i[5]} ${i[2]}。`;
    }
    if (o === 1) {
      let t = e;
      for (; t < d.length * 2 && d[t % d.length] === d[(t - e) % d.length];) t++;
      return `若每 ${e} 个一组，第 ${t + 1} 个应是${d[(t - e) % d.length]}，实际是${d[t % d.length]}。`;
    }
    return o === 2
      ? "对照第 3 步和第 4 步，结果分别是 " +
          g(3) +
          " 和 " +
          g(4) +
          "。" +
          (r === 4 ? "4 行 4 列，试试用行数乘列数。" : "换个猜想试试。")
      : i[3][e] + " 符合原说法，不能推翻它。再换个例子。";
  }
  function J(e, t) {
    const n = select("#note");
    n.className = t;
    n.textContent = e;
  }
  function He() {
    if (s.phase === 2) return;
    if (s.chosen === null) {
      J("先点选一个答案，再来验证吧。", "tip");
      return;
    }
    H();
    const e = fe(),
      t = s.options[s.chosen];
    s.phase ||
      ((s.n = o === 1 ? d.length * 2 : o === 2 ? 4 : s.n >= 6 ? 6 : Math.max(2, s.n + 1)),
      (s.seen = Math.max(s.seen, s.n)));
    t !== e.a
      ? ((s.miss = t), (s.chosen = null), T("retry"))
      : (s.phase++,
        (s.miss = null),
        (s.chosen = null),
        (s.options = null),
        s.phase === 2
          ? (o < 3 && (s.n = s.seen = W()), (M.won[k] = true), T(I() === 24 ? "crown" : "star"), Ee())
          : T("sail"));
    ue();
    me();
  }
  function me() {
    requestAnimationFrame(() => {
      const e = select("#challenge");
      e.getBoundingClientRect().bottom > innerHeight - 12 &&
        e.scrollIntoView({
          block: "end",
        });
    });
  }
  function Te() {
    if (!o)
      return (
        F(i[7]) + "需要 " + i[4] + " + " + i[5] + " × " + (i[7] - 1) + " = " + g(i[7]) + " " + i[2] + "。"
      );
    if (o === 1) {
      const e = d.length,
        t = i[2],
        n = t % e;
      return (
        t +
        " ÷ " +
        e +
        " = " +
        Math.floor(t / e) +
        (n ? " 余 " + n + "，看组内第 " + n + " 个" : "，刚好分完，看组尾") +
        "。第 " +
        t +
        " 个是" +
        d[(t - 1) % e] +
        "。"
      );
    }
    return o === 2 ? B(i[4]) + " = " + g(i[4]) + "。" + i[5] : i[7];
  }
  function xe() {
    select("#task").innerHTML =
      `<div class="win"><h3>${o === 3 ? "反例找对啦！" : "验证通过！"}</h3><p>${Te()}</p></div>`;
    select("#note").className = "good";
    select("#note").textContent =
      o === 0
        ? i[8]
        : o === 1
          ? "一个周期内的顺序固定，知道组内位置就能确定图案。"
          : o === 2
            ? "从算式中可以看到，结果" + i[2][i[3]] + "。"
            : "只要找到一个反例，就足以推翻“一定成立”的说法。";
    select("#buttons").innerHTML =
      y("again", "重玩", "hint", "back") + y("next", I() === 24 ? "查看成果" : "下一实验", "primary", "next");
  }
  function N() {
    H();
    G = null;
    select("#mask").hidden = true;
    document.body.classList.remove("open");
    select("main").removeAttribute("inert");
    V &&
      V.isConnected &&
      V.focus({
        preventScroll: true,
      });
  }
  function ee(e, t, n) {
    H();
    G || (V = document.activeElement);
    G = e;
    select("#modal").className = e;
    select("#modal").innerHTML =
      `<div class="dh"><h2 id="heading">${t}</h2><button data-act="close" aria-label="关闭">${m("close")}</button></div>${n}`;
    select("#mask").hidden = false;
    document.body.classList.add("open");
    select("main").setAttribute("inert", "");
    select("#modal").scrollTop = 0;
    select("#modal").focus({
      preventScroll: true,
    });
  }
  function qe() {
    ee(
      "booklet",
      "我的实验册",
      `<div class="badge">${m("star")} 已收集 ${I()} / 24 颗实验星</div>${oe
        .map(
          (e, t) =>
            `<h3>${m(le[t])}${Q[t]}</h3><div class="chapters">${e
              .map((n, a) => {
                const l = t * 6 + a;
                return `<button data-chapter="${l}" aria-current="${k === l}"><span>${M.won[l] ? m("star") : "0" + (a + 1)}</span>${n[0]}</button>`;
              })
              .join("")}</div>`,
        )
        .join("")}<p>点名称切换实验，进度自动保存在当前浏览器。</p>`,
    );
  }
  function Ae() {
    ee(
      "helpPage",
      "怎么玩？",
      `<div class="guide">${["先观察|点加减号或记录表，看看图案和数字如何变化。", "做猜想|选一个答案，点“验证猜想”。答错后对照实验结果，再换个想法。", "再验证|把规律用在新的例子里，答对就能获得一颗星。", "找反例|想推翻“一定成立”的说法，找出一个符合条件却不符合结论的例子就够了。"].map((e, t) => `<div><b>${t + 1}</b><p><strong>${e.split("|")[0]}</strong>${e.split("|")[1]}</p></div>`).join("")}</div><p>验算几个例子能检查猜想。要说明规律总是成立，还要说清楚其中的道理。</p><div class="db">${y("how", "听玩法", "hint", "sound")}${y("close", "开始实验", "primary", "vial")}</div>`,
    );
  }
  function j(e, t = false) {
    N();
    t && delete M.runs[e];
    M.m = Math.floor(e / 6);
    M.idx[M.m] = e % 6;
    he();
    window.scrollTo(0, 0);
    T("tap");
  }
  function Pe() {
    if (I() === 24)
      return ee(
        "summary",
        "全部实验完成",
        `<div class="finish">${m("star")}<h3>小小数学研究员</h3>你已收集全部 24 颗星！</div><p>现在试着给家人讲一讲，为什么搭一排正方形时，每多搭一个只要再添 3 根小棒？</p><div class="db">${y("book", "实验册", "hint", "book")}${y("replay", "随机重玩", "primary", "back")}</div>`,
      );
    for (let e = 1; e <= 24; e++) {
      const t = (k + e) % 24;
      if (!M.won[t]) return j(t);
    }
  }
  function Ee() {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (let e = 0; e < 24; e++) {
        const t = document.createElement("i");
        t.className = "confetti";
        t.style.cssText = `left:${Math.random() * 100}%;background:${[...P, "#ff7b85"][e % 4]};animation-delay:${Math.random() * 0.36}s;--x:${Math.random() * 100 - 50}px`;
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 1800);
      }
  }
  const De = {
    sound: () => {
      M.fx = !M.fx;
      ce();
      z();
      E.pause();
      T("tap");
      de(M.fx ? "操作音效已打开" : "音效已关闭，仍可点听题");
    },
    book: qe,
    help: Ae,
    close: N,
    next: Pe,
    test: He,
    listen: (button) => {
      // 最后六个反例实验共用同一条追问，其余题目按实验编号朗读。
      const track = s.phase ? "again" + Math.min(k, 18) : "q" + k;
      ie(button, track);
    },
    how: (e) => ie(e, "help"),
    add: () => U(s.n + 1),
    less: () => U(s.n - 1),
    again: () => j(k, true),
    replay: () => j(Math.floor(Math.random() * 24), true),
    hint: () => {
      T("tap");
      J(pe(), "tip");
      me();
    },
  };
  document.addEventListener("click", (e) => {
    if (e.target === select("#mask")) return N();
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    const n = t.dataset;
    "act" in n
      ? De[n.act](t)
      : "mode" in n
        ? j(+n.mode * 6 + M.idx[+n.mode])
        : "chapter" in n
          ? j(+n.chapter)
          : "n" in n
            ? U(+n.n)
            : "pick" in n &&
              (T("tap"),
              (s.chosen = +n.pick),
              (s.miss = null),
              C("[data-pick]").forEach((a) => {
                a.classList.remove("failed");
                a.setAttribute("aria-pressed", a === t);
              }),
              (!s.phase || !select("#note").classList.contains("good")) &&
                ((select("#note").className = ""), (select("#note").textContent = "")),
              (o === 1 || o === 3) && _(),
              z());
  });
  document.addEventListener("keydown", (e) => {
    var t;
    if (G) {
      if ((e.key === "Escape" && N(), e.key === "Tab")) {
        const n = C("#modal button"),
          a = n[0],
          l = n[n.length - 1];
        e.shiftKey && [a, select("#modal")].includes(document.activeElement)
          ? (l.focus(), e.preventDefault())
          : !e.shiftKey && document.activeElement === l && (a.focus(), e.preventDefault());
      }
    } else
      ["1", "2", "3"].includes(e.key) &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        ((t = C("[data-pick]")[+e.key - 1]) == null || t.click());
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (H(), E.pause());
  });
  C("[data-icon]").forEach((e) => e.insertAdjacentHTML("afterbegin", m(e.dataset.icon)));
  be();
  ce();
  he();
})();
