"use strict";

(() => {
  const He = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"],
    Je = [
      "认识图形和数字的排列",
      "发现重复与变化的规律",
      "分析数字和图形的变化",
      "探索数阵与周期规律",
      "推理分数与多步变化",
      "综合运用多种规律",
    ],
    Z = [
      "图形排队",
      "颜色接龙",
      "数字邻居",
      "图形小组",
      "跳格数数",
      "百数表",
      "重复小队",
      "口诀跳格",
      "加减接力",
      "方向转转",
      "翻倍游戏",
      "隔位观察",
      "大数跳格",
      "双步前进",
      "点数增长",
      "星星转角",
      "分数排队",
      "小数跳格",
      "数阵探秘",
      "变化的差",
      "图形周期",
      "小数进退",
      "两路数列",
      "正方形点阵",
      "小数缩放",
      "交替计算",
      "乘法数阵",
      "分数步长",
      "相邻求和",
      "倍数加减",
      "分数倍变",
      "百分数列",
      "相等的比",
      "正负跨越",
      "反向配对",
      "综合推理",
    ],
    ke = "ABCD",
    ue = ["圆形", "三角形", "正方形", "星形", "菱形", "爱心", "六边形"],
    fe = ["蓝色", "红色", "黄色", "绿色", "紫色", "粉色"],
    Qe = ["向上", "向右", "向下", "向左"],
    Ae = ["左上角", "右上角", "右下角", "左下角"],
    h = (e, t = (o) => o) =>
      Array.from(
        {
          length: e,
        },
        (o, s) => t(s),
      ),
    me = (e, t) => e + Math.floor(Math.random() * (t - e + 1)),
    T = (e) => e[me(0, e.length - 1)];
  function C(e) {
    e = e.slice();
    for (let t = e.length - 1; t > 0; t--) {
      let o = me(0, t);
      [e[t], e[o]] = [e[o], e[t]];
    }
    return e;
  }
  const X = (e) => Math.floor(e / 3),
    ee = (e) => He[Math.floor(e / 2)] + (e % 2 ? "下册" : "上册"),
    Ee = (e) => ee(X(e)) + " · " + Z[e],
    Fe = (e) => e.type + "|" + e.values.join("|") + "|" + e.ask,
    U = (e, t = 1) => String(+(e / t).toFixed(4));
  function W(e, t) {
    let o = e,
      s = t;
    for (; s;) [o, s] = [s, o % s];
    return t === o ? String(e / o) : e / o + "/" + t / o;
  }
  const Ce = (e, t) => {
    var o;
    return (
      ((o = {
        shape: ue,
        paint: fe,
        turn: Qe,
        corner: Ae,
      }[e]) == null
        ? undefined
        : o[t]) ?? String(t)
    );
  };
  function $e(e, t, o = 0) {
    const s = me,
      a = t % 2 === 0,
      f = t % 3 !== 2,
      w = f ? 1 : -1;
    let m = "num",
      L = "问号处应该填哪个数？",
      u = "",
      v = "",
      E = [],
      l = [],
      M = -1,
      V = 1,
      K = 0,
      Q = s(1, 6),
      F = s(2, 5),
      Me = s(1, 4);
    const ye = (r, n, i = 6, c = 1) => {
      V = c;
      l = h(i, (d) => U(r + d * n, c));
      u = "算一算相邻两项的差，看看每一步的变化。";
      v = "从 " + l[0] + " 开始，每次" + (n > 0 ? "加 " : "减 ") + U(Math.abs(n), c) + "。";
    };
    if ([0, 1, 3, 6, 20].includes(e)) {
      m = e === 1 ? "paint" : "shape";
      const r = m === "paint" ? fe : ue;
      let n =
          e === 0
            ? "01"
            : e === 1
              ? ["001", "011", "010"][t % 3]
              : e === 3
                ? "012"
                : e === 6
                  ? ["0011", "0110", "0121", "0102", "0112", "0120"][t]
                  : ["012", "0102", "0123", "01210", "0112", "01234"][t],
        i = e === 0 && t === 0 && !o ? [0, 1] : C(h(r.length)),
        c = Array.from(n, (A) => i[+A]),
        d = c.length,
        k = e === 0 ? 6 + (t % 3) : e === 6 ? 9 : e === 20 ? d * 2 : 6 + (t % 3);
      if (
        ((l = h(k, (A) => c[A % d])),
        (M = t < 2 ? k - 1 : s(d, k - 1)),
        (L = m === "paint" ? "问号处应该填哪种颜色？" : "问号处应该填哪个图形？"),
        (u =
          e === 0 ? "从左往右读一读，哪两个图形轮流出现？" : "用手指圈一圈，看看每 " + d + " 个是不是一组。"),
        (v = "每 " + d + " 个一组，按“" + c.map((A) => r[A]).join("、") + "”的顺序重复。"),
        e === 20)
      ) {
        let A = s(15, 86),
          ne = A % d;
        L = "第 " + A + " 个是什么图形？";
        M = l.length;
        l.push(c[(A - 1) % d]);
        u = "先找出一组有几个，再用 " + A + " 除以每组的个数。";
        v =
          "每 " +
          d +
          " 个一组。" +
          A +
          " ÷ " +
          d +
          " = " +
          Math.floor(A / d) +
          (ne ? " 余 " + ne + "，所以与组内第 " + ne + " 个相同。" : "，正好落在每组的最后一个。");
      }
      E = [...C([...new Set(c)]), ...C(h(r.length))];
    } else if (e === 2) {
      const r = s(0, 6);
      ye(r + (a ? 0 : 4), a ? 1 : -1, 5);
      M = t < 2 ? 4 : s(1, 3);
      u = a ? "从第一个数开始，一个一个往后数。" : "从第一个数开始，一个一个倒着数。";
      E = h(11);
    } else if (e === 4 || e === 7 || e === 12 || e === 17 || e === 21 || e === 33) {
      const r =
          e === 4
            ? [2, 5, 10][t % 3]
            : e === 7
              ? [3, 4, 6, 7, 8, 9][t]
              : e === 12
                ? [20, 50, 100, 200, 500, 1e3][t]
                : e === 17
                  ? [1, 2, 5][t % 3]
                  : e === 21
                    ? T([2, 4, 5, 12, 15, 25, 35])
                    : s(2, 9),
        n =
          e === 4
            ? s(0, 9)
            : e === 7
              ? s(1, 4) * r
              : e === 12
                ? s(1, 38) * 10
                : e === 17
                  ? s(1, 33)
                  : e === 21
                    ? s(50, 400)
                    : -s(r + 1, r * 4 - 1),
        i = e === 7 || a ? 1 : -1;
      ye(n + (i === 1 ? 0 : 5 * r), i * r, 6, e === 17 ? 10 : e === 21 ? 100 : 1);
      e === 7 && (u = "想想乘法口诀。相邻两项相差几？");
      e === 33 && (u = "在数轴上标出这些数。跨过 0 时，步长保持不变。");
    } else if (e === 5) {
      K = 3;
      let r = s(0, 7) * 10 + s(1, 8);
      l = h(9, (n) => r + (n % 3) + Math.floor(n / 3) * 10);
      M = [4, 7, 1, 5, 3, 8][t];
      L = "百数表里藏起了哪个数？";
      u = "看同一行，再看同一列。往右和往下分别增加多少？";
      v = "百数表中，向右一格加 1，向下一格加 10。";
    } else if (e === 8 || e === 13) {
      let r = s(1, e === 8 ? 15 : 32),
        n = s(4, e === 8 ? 9 : 14),
        i = s(1, n - 1) * (e === 8 ? -1 : 1);
      l = h(7, (c) => r + Math.ceil(c / 2) * n + Math.floor(c / 2) * i);
      u = "把每一步的变化写下来，找一找反复出现的两步。";
      v = "从 " + r + " 开始，先加 " + n + "，再" + (i < 0 ? "减 " : "加 ") + Math.abs(i) + "，两步交替。";
    } else if (e === 9 || e === 15) {
      m = e === 9 ? "turn" : "corner";
      let r = s(0, 3),
        n = a ? 1 : -1;
      l = h(6, (i) => (r + i * n + 8) % 4);
      E = h(4);
      L = e === 9 ? "问号处的箭头朝哪里？" : "问号处的星星在哪一角？";
      u =
        e === 9 ? "用手指模仿箭头，看看每次转向哪一边。" : "用手指沿方框边缘走一走，看看星星经过了哪几个角。";
      v =
        (e === 9 ? "箭头每次" : "星星每次") +
        "沿" +
        (a ? "顺" : "逆") +
        "时针方向" +
        (e === 9 ? "转四分之一圈。" : "移动到下一个角。");
    } else if (e === 10)
      ((l = h(5, (r) => Q * 2 ** (a ? r : 4 - r))),
        (u = "试着把相邻两项中较小的数加上它自己。"),
        (v = a ? "每个数都是前一个数的 2 倍。" : "每个数都是前一个数的一半。"));
    else if (e === 11 || e === 22) {
      let r = s(1, 8),
        n = s(1, 4),
        i = s(31, 47),
        c = e === 11 ? n : -s(2, 6);
      l = h(8, (d) => (d % 2 ? i + (c * (d - 1)) / 2 : r + (n * d) / 2));
      M = s(4, 7);
      u = "先读第 1、3、5、7 项，再读第 2、4、6、8 项。";
      v =
        "奇数位置从 " +
        r +
        " 开始每次加 " +
        n +
        "，偶数位置从 " +
        i +
        " 开始每次" +
        (c < 0 ? "减 " : "加 ") +
        Math.abs(c) +
        "。";
    } else if (e === 14 || e === 23) {
      m = "dots";
      const r = e === 14 ? t + 1 : 0;
      l = (e === 14 ? [1, 2, 3, 4, 5] : h(5, (i) => 1 + i + Math.floor(t / 2))).map((i) =>
        e === 14 ? i * r : i * i,
      );
      a || l.reverse();
      M = t < 2 ? l.length - 1 : s(1, l.length - 2);
      L = "问号处应该有多少个点？";
      u = e === 14 ? "数一数每一列有几个点，列数怎样变化？" : "观察正方形的边长，每行和每列各有几个点？";
      v =
        e === 14
          ? "每列 " + r + " 个点，每次" + (a ? "增加" : "减少") + "一列。"
          : "每个方阵的点数等于每行点数乘行数。本项是 " + Math.sqrt(l[M]) + " × " + Math.sqrt(l[M]) + "。";
    } else if (e === 16 || e === 27) {
      const r = e === 16 ? s(7, 14) : T([12, 16, 18, 20, 24, 30, 36]),
        n = e === 16 ? 1 : s(1, Math.floor((r - 2) / 5)),
        i = s(1, r - 5 * n - 1),
        c = (d) => (e === 16 ? d + "/" + r : W(d, r));
      l = h(6, (d) => c(i + (a ? d : 5 - d) * n));
      E = h(r - 1, (d) => c(d + 1));
      u = e === 16 ? "分母都一样。看看分子每次变化了几。" : "把各项通分，试试把分母都写成 " + r + "。";
      v =
        (e === 16 ? "分母不变，分子每次" : "通分后，相邻两项依次") +
        (a ? "加 " : "减 ") +
        (e === 16 ? "1" : c(n)) +
        "。";
    } else if (e === 18 || e === 26) {
      K = 3;
      let r = t % 3;
      const n = h(3, (i) => {
        let c = e === 18 ? s(10, 45) : s(2, 6),
          d = s(e === 18 ? 1 : 2, 9);
        return [c, d, e === 18 ? c + d : c * d];
      });
      a || n.forEach((i) => i.reverse());
      l = n.flat();
      M = 6 + r;
      L = "按每行的规律，填出缺少的数。";
      u = "观察前两行，试试把两个较小的数" + (e === 18 ? "加起来。" : "相乘。");
      v = "每行中" + (a ? "右" : "左") + "边的数等于另外两个数的" + (e === 18 ? "和" : "积") + "。";
    } else if (e === 19 || e === 31) {
      let r = e === 31 ? s(0, 15) : s(3, 52),
        n = e === 31 ? T([1, 2, 5]) : s(2, 8),
        i = e === 31 ? s(1, 5) : s(1, 6);
      const c = h(6, (k) => r + n * k + (i * k * (k - 1)) / 2);
      a || c.reverse();
      l = e === 31 ? c.map((k) => k + "%") : c;
      let d = h(5, (k) => Math.abs(c[k + 1] - c[k]));
      e === 31 &&
        ((M = s(3, 5)),
        (E = h(13, (k) => c[M] - 6 + k)
          .filter((k) => k >= 0)
          .map((k) => k + "%")));
      u = "先写出相邻两项的差，再看这些差的变化。";
      v =
        "每一步依次" +
        (a ? "增加 " : "减少 ") +
        d.join("、") +
        (e === 31 ? " 个百分点" : "") +
        "，相邻变化量相差 " +
        i +
        (e === 31 ? " 个百分点" : "") +
        "。";
    } else if (e === 24) {
      const r = t < 4 ? 2 : 10,
        n = r === 10 ? s(1, 9) : s(1, 24);
      V = r === 10 ? 1e3 : 100;
      l = h(5, (i) => U(n * r ** (a ? i : 4 - i), V));
      u = "用较大的一项除以与它相邻的较小项。";
      v = "每一步把前一个数" + (a ? "乘 " : "除以 ") + r + "。";
    } else if (e === 25 || e === 29 || e === 28) {
      const r = e === 29 && !a ? -F : F;
      for (l = e === 28 ? [Q, Q + F] : [e === 29 ? Q + F : Q]; l.length < 7;) {
        let n = l.length,
          i = l[n - 1];
        l.push(e === 28 ? i + l[n - 2] : e === 29 ? i * 2 + r : !!(n % 2) === a ? i + F : i * 2);
      }
      u =
        e === 28
          ? "试着把相邻两项相加，和后一项比一比。"
          : e === 29
            ? "把前一项乘 2，再和后一项比较。"
            : "乘法和加法交替出现，哪一步是乘 2？";
      v =
        e === 28
          ? "从第三项起，每一项都等于前两项的和。"
          : e === 29
            ? "每次先乘 2，再" + (a ? "加 " : "减 ") + F + "。"
            : (a ? "先加 " + F + "，再乘 2" : "先乘 2，再加 " + F) + "，两步交替。";
    } else if (e === 30) {
      let r = T([2, 3, 5, 7, 9, 11, 13, 15]),
        n = 64;
      l = h(5, (i) => W(r * 2 ** (a ? i : 4 - i), n));
      E = C(l.concat([W(r, 128), W(r, 2)]));
      u = "把分母统一，再看相邻两项的分子有什么关系。";
      v = "每次都把前一个分数" + (a ? "乘 2" : "除以 2") + "，再约成最简形式。";
    } else if (e === 32) {
      let r = s(2, 7),
        n = r + s(1, 6);
      K = 5;
      m = "ratio";
      const i = C(h(7, (c) => c + 1))
        .slice(0, 5)
        .sort((c, d) => c - d);
      l = i.map((c) => c * r).concat(i.map((c) => c * n));
      M = a ? 9 : 4;
      L = "每列的比相等，问号是几？";
      u = "把前几列上面的数与下面的数写成比，再化简。";
      v = "每列上、下两数的比都等于 " + r + "∶" + n + "，末列的两个数为 " + l[4] + " 和 " + l[9] + "。";
    } else if (e === 34) {
      let r = T([2, 3, 4, 5, 6, 7]),
        n = T([2, 3, 4, 5, 6]);
      K = 5;
      const i = T([
        [1, 2, 3, 4, 6],
        [2, 3, 4, 6, 12],
        [1, 3, 4, 6, 12],
      ]);
      l = i.map((c) => c * r).concat(i.map((c) => (12 * n) / c));
      M = a ? 9 : 4;
      L = "每列的两个数有什么关系？";
      u = "将每列上、下两个数相乘，比较得到的积。";
      v = "每列上、下两数的乘积都是 " + 12 * r * n + "。用这个积除以已知数就能找到另一项。";
    } else if (e === 35)
      if (t < 2) {
        let r = s(1, 6),
          n = s(54, 78),
          i = s(3, 7);
        l = h(8, (c) => (c % 2 ? n - (i * (c - 1)) / 2 : r * 2 ** (c / 2)));
        M = a ? 6 : 7;
        u = "把数列按奇数位置和偶数位置拆成两列。";
        v = "奇数位置从 " + r + " 开始每次乘 2，偶数位置从 " + n + " 开始每次减 " + i + "。";
      } else if (t < 4)
        ((l = h(6, (r) => (Q + r) * (Q + r + 1))),
          a || l.reverse(),
          (u = "试试把每个数写成两个相邻自然数的积。"),
          (v =
            "从 " +
            (a ? Q : Q + 5) +
            " × " +
            (a ? Q + 1 : Q + 6) +
            " 开始，两个乘数每次都" +
            (a ? "加" : "减") +
            " 1。"));
      else {
        for (l = [Q, Q + F]; l.length < 7;) {
          let r = l.length;
          l.push(l[r - 1] + l[r - 2] + Me);
        }
        u = "比较连续三项，第三项比前两项的和多多少？";
        v = "从第三项起，前两项相加后再加 " + Me + "，就得到下一项。";
      }
    M === -1 && (M = t < 2 ? l.length - 1 : s(Math.min(3, l.length - 2), l.length - 1));
    const ae = l[M];
    if (!E.length) {
      const r = Math.round(+ae * V),
        n = Math.max(1, Math.abs(r - Math.round((+l[M - 1] || 0) * V)));
      E = [1, -1, 2, -2, 3, -3, 4, -4, n, -n, 5, -5, 10, -10]
        .map((i) => r + i)
        .filter((i) => e === 33 || i >= (m === "dots" ? 1 : 0))
        .map((i) => U(i, V));
    }
    l = l.map(String);
    let ie = C([...new Set(E.map(String))].filter((r) => r !== String(ae))).slice(0, 3);
    ie = C(ie.concat(String(ae)));
    return {
      n: e,
      type: m,
      ask: L,
      hint: u,
      why: v,
      values: l,
      gap: M,
      choices: ie,
      grid: K,
    };
  }
  function Ye(e) {
    let t = [],
      o = new Set();
    for (let s = 0; s < 6; s++)
      for (let a = 0; a < 80; a++) {
        let f = $e(e, s, a),
          w = Fe(f);
        if (!(o.has(w) || f.choices.length !== 4)) {
          o.add(w);
          t.push(f);
          break;
        }
      }
    if (t.length !== 6) throw Error("生成失败 " + e);
    return t;
  }
  const _e = {
    book: "M4 4q0-2 2-2h13v16H6a2 2 0 0 0 0 4h13M4 4v16M9 7h6M9 11h4",
    open: "M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2Zm0 0v15",
    note: "M6 3h11q3 0 3 3v13q0 2-2 2H6q-2 0-2-2V5q0-2 2-2M2 8h4m-4 8h4m4-7 6 6m0-6-6 6",
    back: "M20 12H4m7-7-7 7 7 7",
    flag: "M5 22V3m0 1q4-2 8 0t8 0v10q-4 2-8 0t-8 0",
    arrow: "M12 21V3m-8 8 8-8 8 8",
    medal:
      "M5 2h5l3 6H8zM14 2h5l-3 6h-5zM19 15a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 12l.9 2H15l-1.7 1.3.7 2.2-2-1.4-2 1.4.7-2.2L9 14h2.1z",
    sound: "M11 4 5.8 8.5H3Q2 8.5 2 10v4q0 1.5 1 1.5h2.8L11 20zM15 8a5.5 5.5 0 0 1 0 8M18 5a9 9 0 0 1 0 14",
    mute: "M11 4 5.8 8.5H3Q2 8.5 2 10v4q0 1.5 1 1.5h2.8L11 20zM16 9l6 6m0-6-6 6",
    past: "M3 10a9 9 0 1 1 1.4 7M3 4v6h6M12 7.5V12l3 2",
    print: "M6 8V3h12v5M6 17H4q-2 0-2-2v-5q0-2 2-2h16q2 0 2 2v5q0 2-2 2h-2M6 14h12v7H6zM18 11h1",
    tune: "M3 6h4m4 0h10M3 18h4m4 0h10M3 12h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm6-6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
    left: "m15 5-7 7 7 7",
    right: "m9 5 7 7-7 7",
    down: "m6 9 6 6 6-6",
    up: "m6 15 6-6 6 6",
    go: "M4 12h16m-7-7 7 7-7 7",
    check: "M4 12 10 18 20 6",
    yes: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M8 12l3 3 5-6",
    shuffle:
      "M3 6h2c6 0 7 12 13 12h3m-4-4 4 4-4 4M3 18h2c2 0 3-1.5 4.2-3m5.6-6C16 7 17 6 19 6h2m-4-4 4 4-4 4",
    redo: "M19 5v5h-5M19 10a7.5 7.5 0 1 0 .3 4.2",
    bulb: "M9 17C9 13 5.4 13 5.4 8.7a6.6 6.6 0 1 1 13.2 0C18.6 13 15 13 15 17zM10 21h4M12 16v-5m-2-2 2 2 2-2",
    close: "M5 5l14 14M5 19 19 5",
    save: "M12 2v13m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",
    chart: "M5 21V10m7 11V3m7 18v-7",
    list: "M4 5h5v5H4zM15 5h5v5h-5zM4 15h5v5H4zM15 15h5v5h-5z",
    trophy: "M6 3H18V9a6 6 0 1 1-12 0zM6 5H2Q2 12 6 12M18 5H22Q22 12 18 12M12 16v5M7 21h10",
    image:
      "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 3 3 4-5 6 7M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  };
  function b(e, t = 19) {
    return (
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" stroke-width="' +
      (e === "check" ? 3 : 2) +
      '" fill="' +
      (e === "bulb" ? "#ffdc5e" : "none") +
      '" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      _e[e] +
      '"/></svg>'
    );
  }
  const Be = [
      "M50 5 A44 44 0 1 1 49.9 5Z",
      "M41 11 Q50 -3 59 11 L96 76 Q103 90 87 91 H13 Q-3 90 4 76Z",
      "M21 6H79Q92 6 92 19V78Q92 91 79 91H21Q8 91 8 78V19Q8 6 21 6Z",
      "M44 8Q50 -4 56 8L67 30 90 33Q103 35 94 45L76 62 80 86Q82 99 70 92L50 81 30 92Q18 99 20 86L24 62 6 45Q-3 35 10 33L33 30Z",
      "M43 6Q50 -1 57 6L94 43Q101 50 94 57L57 93Q50 100 43 93L6 57Q-1 50 6 43Z",
      "M50 92Q45 91 17 63C-18 28 21 -10 50 20C79 -10 118 28 83 63Q55 91 50 92Z",
      "M29 10 Q31 7 35 7H65Q70 7 72 11L94 45Q97 50 94 55L72 89Q70 93 65 93H35Q30 93 28 89L6 55Q3 50 6 45Z",
    ],
    Se = [
      ["#85C6FF", "#4595FF", "#225DE9", "#204BC2"],
      ["#FFA08E", "#FF6659", "#E94042", "#D33940"],
      ["#FFE778", "#FFCC34", "#FFAC09", "#E7920A"],
      ["#86EAD5", "#28CE9B", "#0DB17B", "#09986E"],
      ["#C9ADFF", "#A17AFC", "#8054DF", "#6C47C4"],
      ["#FFABDA", "#FF76B6", "#EA529A", "#C4377D"],
      ["#93F2F9", "#43CEEA", "#03A5CB", "#068DBB"],
    ];
  function Pe() {
    const e = Be.map((t, o) => {
      const [s, a, f, w] = Se[o];
      return (
        '<radialGradient id="grad' +
        o +
        '" cx="30%" cy="15%" r="87%"><stop stop-color="' +
        s +
        '"/><stop offset=".5" stop-color="' +
        a +
        '"/><stop offset="1" stop-color="' +
        f +
        '"/></radialGradient><symbol viewBox="0 0 100 102" id="fig' +
        o +
        '"><path d="' +
        t +
        '" fill="' +
        w +
        '" transform="translate(0 3)"/><path d="' +
        t +
        '" fill="url(#grad' +
        o +
        ')" stroke="' +
        a +
        '" stroke-width="1"/><path d="' +
        t +
        '" fill="none" stroke="white" stroke-opacity=".20" stroke-width="2" transform="translate(2 1.5) scale(.96 .95)"/></symbol>'
      );
    }).join("");
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + e + "</defs></svg>",
    );
  }
  const select = (e) => document.querySelector(e),
    Te = (e) => Array.from(document.querySelectorAll(e)),
    ce = (e) => "./" + e,
    qe = select("#main"),
    z = select("#overlay"),
    j = select("#modal"),
    G = select("#audio"),
    g = (e, t, o = "", s = "", a = "") =>
      '<button class="' + o + '" data-act="' + e + '" data-v="' + s + '" ' + a + ">" + t + "</button>",
    B = (e) => 'aria-label="' + e + '" title="' + e + '"',
    I = (e = true) =>
      '<svg aria-hidden="true" viewBox="0 0 100 102" class="star" fill="' +
      (e ? "#ffcf49" : "#e5ebf7") +
      '" stroke="' +
      (e ? "#e89718" : "#cbd5e8") +
      '" stroke-width="6" stroke-linejoin="round"><path d="' +
      Be[3] +
      '"/></svg>',
    we = (e, t, o = false) =>
      '<picture><source media="(max-width:620px)" srcset="' +
      ce("assets/" + e + (o ? "s" : "") + ".webp") +
      '"><img alt="' +
      t +
      '" src="' +
      ce("assets/" + e + ".webp") +
      '" width="900" height="300" ' +
      (o ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"') +
      "></picture>";
  let p = {
    sessions: {},
    best: {},
    errors: [],
    sound: true,
    points: 0,
    attempts: 0,
    latest: {},
  };
  const De = "shuxue.trail.v2";
  let $ = true;
  try {
    let e = JSON.parse(localStorage.getItem(De));
    e && e.best && e.sessions && e.errors && e.latest && (p = e);
  } catch {
    $ = false;
  }
  let y = -1,
    x = "home",
    Ve = 0,
    D = [],
    N = 0,
    te = null,
    J = null,
    de;
  function R() {
    try {
      localStorage.setItem(De, JSON.stringify(p));
      $ = true;
    } catch {
      $ && se("当前浏览器无法保存，进度只在本次打开时有效");
      $ = false;
    }
  }
  function q(e) {
    p.sound && (G.pause(), (G.src = ce("audio/" + e + ".mp3")), (G.volume = 0.47), G.play().catch(() => {}));
  }
  function se(e) {
    clearTimeout(de);
    select("#notice").textContent = e;
    select("#notice").classList.add("show");
    de = setTimeout(() => select("#notice").classList.remove("show"), 1800);
  }
  function ve(e, t, o = "") {
    z.hidden && (J = document.activeElement);
    z.hidden = false;
    document.body.classList.add("locked");
    select("#app").setAttribute("inert", "");
    j.className = o;
    j.innerHTML =
      '<div class="modalHead"><h2 id="popupTitle">' +
      e +
      "</h2>" +
      g("close", b("close", 20), "round", "", B("关闭")) +
      '</div><div class="inside">' +
      t +
      "</div>";
    j.scrollTop = 0;
    j.querySelector(".round").focus({
      preventScroll: true,
    });
  }
  function _() {
    z.hidden ||
      ((z.hidden = true),
      (j.innerHTML = ""),
      document.body.classList.remove("locked"),
      select("#app").removeAttribute("inert"),
      J != null &&
        J.isConnected &&
        J.focus({
          preventScroll: true,
        }));
  }
  const Ze = (e) => (e === 6 ? 3 : e >= 5 ? 2 : e >= 3 ? 1 : 0),
    P = (e) => Ze(p.best[e] || 0),
    ze = (e) => h(3, (t) => P(3 * e + t) > 0).filter(Boolean).length,
    he = () => h(36, (e) => P(e)).reduce((e, t) => e + t, 0),
    pe = () => h(12, (e) => ze(e)).reduce((e, t) => e + t, 0);
  function ge() {
    const e = p.errors.length;
    select("#utility").innerHTML =
      g(
        "errors",
        b("note", 20) + "错题本" + (e ? "<b>" + (e > 99 ? "99+" : e) + "</b>" : ""),
        e ? "topbtn hasErrors" : "topbtn",
      ) +
      g("records", b("medal", 22) + "训练记录", "topbtn") +
      g(
        "sound",
        b(p.sound ? "sound" : "mute", 21),
        "round",
        "",
        B(p.sound ? "关闭音效" : "开启音效") + ' aria-pressed="' + p.sound + '"',
      );
  }
  function Le(e) {
    const t = ze(e),
      o = p.sessions[p.latest[e]];
    let s = t === 3 ? b("check", 17) : t ? t + "/3" : o && !o.over && o.all.some((a) => a.done) ? "继续" : "";
    return g(
      "term",
      b(e % 2 ? "open" : "book", 20) +
        (e % 2 ? "下册" : "上册") +
        "练习" +
        (s ? '<span class="partial">' + s + "</span>" : ""),
      "term " + (e % 2 ? "spring" : "autumn") + (s ? " started" : ""),
      e,
      B(ee(e) + "练习，已通过 " + t + " 关"),
    );
  }
  function Ue() {
    x = "home";
    y = -1;
    qe.innerHTML =
      '<section class="hero">' +
      we("trail", "戴着探险帽的孩子们，手持望远镜和地图", true) +
      '<div class="heroText"><h1>找规律<span>训练营</span><svg viewBox="0 0 40 38" aria-hidden="true"><path d="m5 15 5-12m7 17L31 9m-7 22 12-2" fill="none" stroke="#ffae1d" stroke-width="5.5" stroke-linecap="round"/></svg></h1><div class="tally">' +
      g(
        "records",
        I() + "<span>获得星星</span><b>" + he() + "</b><em>/ 108</em>",
        "stat",
        "",
        B("获得 " + he() + " 颗星，共 108 颗"),
      ) +
      g(
        "records",
        b("flag", 20) + "<span>通过关卡</span><b>" + pe() + "</b><em>/ 36</em>",
        "stat",
        "",
        B("通过 " + pe() + " 关，共 36 关"),
      ) +
      '</div></div></section><section class="grades" aria-label="按年级选择练习">' +
      He.map(
        (e, t) =>
          '<article class="grade g' +
          t +
          '"><div class="art">' +
          we("g" + t, ["小鸡", "小兔", "小狐狸", "熊猫", "小猫", "小熊"][t] + "探险队员") +
          "<h2>" +
          e +
          '</h2></div><div class="gradeBody"><p>' +
          Je[t] +
          "</p>" +
          Le(t * 2) +
          Le(t * 2 + 1) +
          "</div></article>",
      ).join("") +
      "</section>";
  }
  function S(e, t = false) {
    (!p.sessions[e] || t) &&
      (p.sessions[e] = {
        all: Ye(e),
        pos: 0,
        over: false,
      });
    return p.sessions[e];
  }
  const oe = (e) => e.all.filter((t) => t.done && t.picked === t.values[t.gap]).length,
    xe = (e) => e.n + "|" + Fe(e) + "|" + e.gap;
  function re(e, t = false) {
    _();
    x === "home" && (Ve = scrollY);
    location.hash !== "#" + e && history[t ? "replaceState" : "pushState"](null, "", "#" + e);
    be();
  }
  function le(e, t = false) {
    !Number.isInteger(e) || e < 0 || e > 35 || re("stage/" + e, t);
  }
  function be() {
    clearTimeout(de);
    select("#notice").classList.remove("show");
    _();
    ge();
    const [e, t] = location.hash.substring(1).split("/");
    let o = Number(t);
    e === "stage" && Number.isInteger(o) && Z[o]
      ? ((x = "practice"), (y = o), S(o), (p.latest[X(o)] = o), R(), Y())
      : e === "review" && D.length
        ? ((x = "review"), Y())
        : Ue();
    document.title =
      (x === "practice" ? Ee(y) + " · " : x === "review" ? "错题重练 · " : "") + "找规律训练营";
    window.scrollTo(0, x === "home" ? Ve : 0);
  }
  function Ne(e, t, o = false) {
    const s = e.type,
      a = +t;
    if (s === "shape")
      return (
        '<svg class="toy" role="img" aria-label="' +
        ue[a] +
        '" viewBox="0 0 100 102"><use href="#fig' +
        t +
        '"/></svg>'
      );
    if (s === "paint")
      return (
        '<svg class="toy" role="img" aria-label="' +
        fe[a] +
        '" viewBox="0 0 100 102"><circle r="43" cx="50" cy="52" fill="' +
        Se[a][3] +
        '"/><circle r="43" cx="50" cy="49" fill="url(#grad' +
        t +
        ')"/></svg>'
      );
    if (s === "turn")
      return (
        '<span class="direction" style="transform:rotate(' +
        a * 90 +
        'deg)" role="img" aria-label="' +
        Qe[a] +
        '">' +
        b("arrow", 55) +
        "</span>"
      );
    if (s === "corner")
      return '<span class="cornerBox pos' + t + '" role="img" aria-label="' + Ae[a] + '">' + I() + "</span>";
    if (s === "dots" && !o) {
      let f = e.n === 14 ? Math.min(...e.values.map(Number)) : Math.sqrt(a),
        w = a / f;
      const m = 84 / Math.max(f, w),
        L = Math.min(10, m * 0.4);
      return (
        '<svg class="dotArray" role="img" aria-label="' +
        t +
        ' 个点" viewBox="0 0 100 100">' +
        h(
          a,
          (u) =>
            '<circle fill="#487bf3" cx="' +
            (50 + ((u % w) - (w - 1) * 0.5) * m) +
            '" cy="' +
            (50 + (Math.floor(u / w) - (f - 1) * 0.5) * m) +
            '" r="' +
            L +
            '"/>',
        ).join("") +
        "</svg>"
      );
    }
    if (t.includes("/")) {
      let [f, w] = t.split("/");
      return (
        '<span class="fraction" aria-label="' +
        w +
        " 分之 " +
        f +
        '"><span>' +
        f +
        "</span><span>" +
        w +
        "</span></span>"
      );
    }
    return '<span class="num len' + Math.min(5, t.length) + '">' + t.replace("-", "−") + "</span>";
  }
  function Re(e, t = false) {
    const o = e.n === 20,
      s = o ? e.values.slice(0, -1) : e.values;
    return (
      '<div class="board ' +
      (e.grid ? "matrix " : "") +
      (o ? "period " : "") +
      (e.type === "dots" ? "dots" : "") +
      '"><div class="sequence" style="--cols:' +
      (e.grid || (o ? s.length / 2 : s.length)) +
      '">' +
      s
        .map(
          (a, f) =>
            '<div class="slot ' +
            (f === e.gap ? "missing" + (t ? " solved" : "") : "") +
            '">' +
            (f === e.gap && !t ? "<strong>?</strong>" : Ne(e, a)) +
            "</div>",
        )
        .join("") +
      "</div>" +
      (o ? '<span class="ellipsis">…</span>' : "") +
      "</div>"
    );
  }
  const O = () => (x === "review" ? te : S(y).all[S(y).pos]);
  function We() {
    const e = X(y);
    return (
      '<div class="tabs">' +
      h(3, (t) => {
        const o = e * 3 + t,
          s = P(o);
        return g(
          "tab",
          "<span>" + (s ? I() : t + 1) + "</span>" + Z[o],
          o === y ? "active" : "",
          o,
          'aria-pressed="' + (o === y) + '" ' + B("第 " + (t + 1) + " 关 " + Z[o] + "，已得 " + s + " 颗星"),
        );
      }).join("") +
      "</div>"
    );
  }
  function Y() {
    const e = x === "review",
      t = e ? te.n : y,
      o = e ? null : S(t);
    let s = O();
    if (
      ((qe.innerHTML =
        '<section class="training"><div class="backrow">' +
        g("home", b("back", 20) + "返回年级", "back") +
        "<span>" +
        ee(X(t)) +
        (e ? " · 错题重练" : "") +
        "</span>" +
        (e
          ? g("errors", "错题本", "back")
          : g("records", I() + P(t) + " / 3", "back", "", B("本关最佳星数和训练记录"))) +
        "</div>" +
        (e ? "" : We()) +
        '<div id="exercise" class="workCard"></div></section>'),
      o != null && o.over)
    ) {
      et();
      return;
    }
    const a = e ? N : o.pos,
      f = e ? D.length : 6,
      w = e
        ? ""
        : '<span class="dotsRow">' +
          o.all
            .map(
              (m, L) =>
                '<i class="' +
                (m.done ? (m.picked === m.values[m.gap] ? "right" : "bad") : a === L ? "here" : "") +
                '"></i>',
            )
            .join("") +
          "</span>";
    select("#exercise").innerHTML =
      '<div class="toolbar"><div class="tracker"><strong>第 ' +
      (a + 1) +
      " 题</strong><span>/ " +
      f +
      "</span>" +
      w +
      "</div>" +
      g("hint", b("bulb", 18) + "提示", "hint") +
      '</div><div class="challenge"><h2>' +
      s.ask +
      "</h2>" +
      Re(s, s.done) +
      '<div class="options">' +
      s.choices
        .map((m, L) => {
          const u = s.picked === m,
            v = s.done ? (m === s.values[s.gap] ? "correct" : u ? "wrong" : "") : u ? "picked" : "";
          return g(
            "pick",
            "<em>" +
              ke[L] +
              "</em>" +
              Ne(s, m, true) +
              "<i>" +
              b(v === "wrong" ? "close" : "check", 13) +
              "</i>",
            "option " + v,
            L,
            B("选项 " + ke[L] + " " + Ce(s.type, m)) +
              ' aria-pressed="' +
              u +
              '" ' +
              (s.done ? "disabled" : ""),
          );
        })
        .join("") +
      '</div><div id="feedback" role="status">' +
      (s.done ? Xe(s) : "") +
      '</div></div><div class="bottom"><span>' +
      (e ? b("note", 18) + "答对后移出错题本" : b("flag", 19) + "本关答对 " + oe(o) + " / 6 题") +
      "</span>" +
      (s.done
        ? g("next", (a === f - 1 ? (e ? "完成重练" : "查看成绩") : "下一题") + b("go", 18), "primary")
        : g("check", b("yes", 19) + "确认答案", "primary")) +
      "</div>";
  }
  function Xe(e) {
    const t = e.values[e.gap],
      o = e.picked === t;
    return (
      '<div class="feedback ' +
      (o ? "good" : "miss") +
      '"><b>' +
      (o ? "答对了！" : "正确答案是" + Ce(e.type, t) + "。") +
      "</b>" +
      e.why +
      "</div>"
    );
  }
  function Ie(e) {
    let t = O();
    !t ||
      t.done ||
      !t.choices[e] ||
      ((t.picked = t.choices[e]),
      Te(".option").forEach((o, s) => {
        o.classList.toggle("picked", e === s);
        o.setAttribute("aria-pressed", e === s);
      }),
      x !== "review" && R(),
      q("pop"));
  }
  function Oe() {
    const e = O();
    if (!e || e.done) return;
    if (e.picked == null) {
      se("请先选择一个答案");
      return;
    }
    e.done = true;
    const t = e.picked === e.values[e.gap];
    if (
      ((p.errors = p.errors.filter((s) => xe(s) !== xe(e))),
      t ||
        p.errors.unshift({
          ...e,
        }),
      x === "practice")
    ) {
      p.attempts++;
      t && p.points++;
      const s = S(y);
      s.pos === 5 && (p.best[y] = Math.max(p.best[y] || 0, oe(s)));
    }
    R();
    ge();
    Y();
    q(t ? "right" : "again");
    const o = select(".bottom").getBoundingClientRect().bottom;
    o > innerHeight - 6 && window.scrollBy(0, o - innerHeight + 12);
  }
  function Ke() {
    var e;
    if ((e = O()) != null && e.done) {
      if (x === "review") {
        if (N + 1 === D.length) {
          let t = p.errors.length;
          D = [];
          re("home", true);
          t ? je() : se("错题已全部掌握！");
          return;
        }
        N++;
        te = Ge();
      } else {
        let t = S(y);
        t.pos === 5 ? ((t.over = true), q(oe(t) >= 3 ? "finish" : "again")) : t.pos++;
        R();
      }
      Y();
      scrollTo(0, 0);
    }
  }
  function et() {
    const e = S(y),
      t = oe(e),
      o = Ze(t),
      s = y < 35,
      a = y % 3 === 2 ? "进入下一册" : "进入下一关";
    select("#exercise").innerHTML =
      '<div class="summary"><div class="bigStars">' +
      h(3, (f) => I(f < o)).join("") +
      "</div><h2>" +
      (t === 6 ? "满星过关！" : o ? "闯关成功！" : "再试一次，继续加油！") +
      "</h2><p>" +
      Z[y] +
      "　答对 <b>" +
      t +
      '</b> / 6 题</p><p class="muted">' +
      (t === 6 ? "本关的规律你都找到了！" : o ? "可以去错题本再练一练。" : "答对 3 题就能过关。") +
      '</p><div class="actionrow">' +
      g("replay", b("redo", 19) + "再练一组", "outline") +
      (o
        ? g(s ? "forward" : "records", (s ? a : "查看记录") + b("go", 16), "primary")
        : g("errors", "重练错题", "primary")) +
      "</div></div>";
  }
  function tt() {
    const e = p.attempts;
    ve(
      "训练记录",
      '<div class="metrics"><div><b>' +
        pe() +
        " / 36</b>通过关卡</div><div><b>" +
        he() +
        " / 108</b>获得星星</div><div><b>" +
        (e ? Math.round((100 * p.points) / e) + "%" : "—") +
        '</b>闯关正确率</div></div><p class="note">每关 6 题，答对 3、5、6 题分别获得 1、2、3 颗星。每关保留最好成绩。</p><div class="records">' +
        h(
          12,
          (t) =>
            "<div><h3>" +
            ee(t) +
            "</h3>" +
            h(3, (o) => {
              const s = t * 3 + o,
                a = p.sessions[s],
                f = P(s);
              let w = a ? (a.over ? (f ? "已通过" : "再练习") : "第 " + (a.pos + 1) + " 题") : "未开始";
              return g(
                "open",
                Z[s] +
                  "<small>" +
                  w +
                  "</small><span>" +
                  h(3, (m) => I(m < f)).join("") +
                  "</span>" +
                  b("right", 15),
                "record",
                s,
              );
            }).join("") +
            "</div>",
        ).join("") +
        '</div><p class="note">' +
        ($ ? "进度保存在当前浏览器。" : "浏览器未能保存进度。") +
        "</p>",
    );
  }
  function je() {
    const e = p.errors;
    ve(
      "错题本",
      e.length
        ? '<p class="note">还有 ' +
            e.length +
            " 道题。重练时答对即可移出。</p>" +
            g("review", "全部重练" + b("go", 16), "primary full", -1) +
            '<div class="errorlist">' +
            e
              .map((t, o) =>
                g(
                  "review",
                  "<span><b>" + Ee(t.n) + "</b><small>" + t.ask + "</small></span>" + b("right", 18),
                  "errorRow",
                  o,
                ),
              )
              .join("") +
            "</div>"
        : '<div class="empty">' +
            b("trophy", 44) +
            "<h3>暂时没有错题</h3><p>答错的题会保存在这里，方便下次练习。</p>" +
            g("close", "知道了", "primary") +
            "</div>",
    );
  }
  const Ge = () => ({
    ...D[N],
    choices: C(D[N].choices),
    picked: null,
    done: false,
  });
  function st(e) {
    D = e === -1 ? p.errors.slice() : [p.errors[e]];
    N = 0;
    te = Ge();
    re("review", x === "review");
  }
  function ot() {
    let e = O();
    ve(
      "小提示",
      '<div class="tip">' +
        b("bulb", 30) +
        "<p>" +
        e.hint +
        "</p></div>" +
        Re(e) +
        g("close", "我来试试", "primary full"),
    );
  }
  function rt(e, t) {
    switch (e) {
      case "term":
        le(p.latest[t] ?? t * 3);
        q("go");
        break;
      case "home":
        re("home", x !== "home");
        break;
      case "open":
      case "tab":
        le(t, x !== "home");
        break;
      case "next":
        Ke();
        break;
      case "pick":
        Ie(t);
        break;
      case "check":
        Oe();
        break;
      case "sound":
        p.sound = !p.sound;
        G.pause();
        R();
        ge();
        q("pop");
        se(p.sound ? "音效已开启" : "音效已关闭");
        break;
      case "records":
        tt();
        break;
      case "errors":
        je();
        break;
      case "review":
        st(t);
        break;
      case "close":
        _();
        break;
      case "hint":
        ot();
        break;
      case "replay":
        S(y, true);
        R();
        Y();
        q("go");
        break;
      case "forward":
        le(y + 1, true);
        q("go");
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === z) {
      _();
      return;
    }
    const t = e.target.closest("[data-act]");
    t && !t.disabled && rt(t.dataset.act, +t.dataset.v);
  });
  document.addEventListener("keydown", (e) => {
    if (!z.hidden) {
      if ((e.key === "Escape" && _(), e.key === "Tab")) {
        const t = Te("#modal button"),
          o = t[0],
          s = t[t.length - 1];
        e.shiftKey && document.activeElement === o && (e.preventDefault(), s.focus());
        !e.shiftKey && document.activeElement === s && (e.preventDefault(), o.focus());
      }
      return;
    }
    e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.repeat ||
      !select(".options") ||
      (/^[1-4]$/.test(e.key) && Ie(+e.key - 1),
      e.key === "Enter" && document.activeElement === document.body && (O().done ? Ke() : Oe()));
  });
  "scrollRestoration" in history && (history.scrollRestoration = "manual");
  window.addEventListener("hashchange", be);
  Pe();
  be();
})();
