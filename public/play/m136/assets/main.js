"use strict";

(() => {
  const ue = ["图形规律", "数字规律", "字母规律", "混合练习"],
    ee = ["简单", "进阶", "挑战"],
    he = ["图形", "数字", "字母", "混合"],
    te = ["圆形", "三角形", "正方形", "星形", "菱形", "爱心", "六边形"],
    x = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  function m(e, t) {
    return e + Math.floor(Math.random() * (t - e + 1));
  }
  function q(e) {
    const t = e.slice();
    for (let n = t.length - 1; n > 0; n--) {
      let s = m(0, n);
      [t[s], t[n]] = [t[n], t[s]];
    }
    return t;
  }
  const C = (e, t) =>
    Array.from(
      {
        length: e,
      },
      (n, s) => t(s),
    );
  function R(e, t) {
    return e === 0 ? te[t] : String(t);
  }
  function Ce(e, t, n, s) {
    const i = [
      ["012", "01", "012", "01", "012"],
      ["001", "011", "012", "001", "010", "012", "011"],
      ["0121", "0012", "0102", "0011", "0123", "0112", "0120", "0110", "0102"],
    ];
    let a = i[t][n % i[t].length];
    const o = e === 0 ? te.map((u, v) => v) : x,
      d = s ? [0, 1, 2] : q(o).slice(0, 1 + Math.max(...Array.from(a, Number))),
      c = Array.from(a, (u) => d[u]),
      l = t === 2 ? 9 : t === 1 || s ? 7 : m(6, 8);
    let b = C(l, (u) => c[u % c.length]),
      p = t ? m(c.length, b.length - 2) : l - 1,
      k = "试着把相邻的几项圈成一组，看看哪一组一直在重复。",
      M = "每 " + c.length + " 项一组，按“" + c.map((u) => R(e, u)).join("、") + "”的顺序重复。";
    if (
      (t === 1 && (k = "试着每 3 项分一组，比较两组中相同位置的内容。"),
      t === 2 && (k = "观察前 4 项，再看第 5 项起的顺序。"),
      t === 2 && n % 5 === 3)
    ) {
      const [u, v] = d;
      b = [u, v, u, u, v, u, u, u, v];
      p = m(5, 8);
      k = "看看两次出现的“" + R(e, v) + "”之间，另一种" + he[e] + "的数量怎样变化。";
      M = "每组末尾都是" + R(e, v) + "，前面的" + R(e, u) + "依次有 1 个、2 个、3 个。";
    }
    return {
      k: e,
      vals: b,
      gap: p,
      hint: k,
      how: M,
    };
  }
  function Ie(e, t) {
    let n,
      s,
      i,
      a =
        e === 0
          ? ["up", "up", "down", "up", "down"]
          : e === 1
            ? ["swap", "down", "double", "up", "alt", "half"]
            : ["diff", "zig", "pair", "fib", "drop", "both", "mul", "square"],
      o = a[t % a.length],
      d = m(e ? 4 : 1, e ? 12 : 5),
      c = m(e ? 2 : 0, e ? 38 : 12),
      l = m(1, 4);
    switch (o) {
      case "down":
      case "up": {
        let p = o === "down" ? -1 : 1;
        n = C(7, (k) => c + (p > 0 ? k : 6 - k) * d);
        s = "从 " + n[0] + " 开始，依次" + (p > 0 ? "加上 " : "减去 ") + d + "。";
        i = "比较前两个数，再看看后面每一步增加或减少的数是否相同。";
        break;
      }
      case "double":
      case "half": {
        n = C(6, (p) => l * 2 ** (o === "double" ? p : 5 - p));
        s = o === "double" ? "每次把前一个数乘 2。" : "每次把前一个数除以 2。";
        i = "前后两个数相差多少倍？试试用较大的数除以较小的数。";
        break;
      }
      case "swap":
      case "alt":
      case "zig": {
        let p = m(4, 10),
          k = m(1, p - 1) * (o === "zig" ? -1 : 1);
        n = C(7, (M) => c + Math.ceil(M / 2) * p + Math.floor(M / 2) * k);
        s =
          "从 " +
          c +
          " 开始，先加 " +
          p +
          "，再" +
          (k < 0 ? "减 " : "加 ") +
          Math.abs(k) +
          "，这两步交替进行。";
        i = "试着写下每一步的变化，看看是不是两种变化轮流出现。";
        break;
      }
      case "diff":
      case "drop": {
        const p = m(1, 3),
          k = o === "drop" ? -1 : 1,
          M = C(7, (u) => c + u * l + (p * u * (u - 1)) / 2);
        n = k > 0 ? M : M.map((u) => c + M[6] - u);
        s =
          "相邻两数依次" +
          (k > 0 ? "增加 " : "减少 ") +
          C(6, (u) => l + u * p).join("、") +
          "，变化量每次多 " +
          p +
          "。";
        i = "先算出每一步相差多少，再比较这些差。";
        break;
      }
      case "pair": {
        n = C(8, (p) => (p % 2 ? 50 + c - ((p - 1) / 2) * d : c + (p / 2) * l));
        s = "奇数位置从 " + c + " 开始每次加 " + l + "，偶数位置从 " + (50 + c) + " 开始每次减 " + d + "。";
        i = "隔一个数看一看，把奇数位置和偶数位置分开读。";
        break;
      }
      case "fib": {
        for (n = [l, l + m(1, 6)]; n.length < 7;) n.push(n[n.length - 1] + n[n.length - 2]);
        s = "从第三项开始，每一项都等于前两项的和。";
        i = "试着把相邻两个数相加，和后面那个数比一比。";
        break;
      }
      case "both":
      case "mul": {
        const p = o === "mul" ? l : -l;
        for (n = [l + m(1, 5)]; n.length < 6;) n.push(2 * n[n.length - 1] + p);
        s = "前一个数先乘 2，再" + (p > 0 ? "加 " : "减 ") + l + "，就得到下一个数。";
        i = "把前一个数乘 2，结果和后一个数相差多少？";
        break;
      }
      case "square": {
        c = m(1, 8);
        n = C(6, (p) => (c + p) ** 2);
        s = "从 " + c + " × " + c + " 开始，依次用连续整数乘它自己。";
        i = "看看这些数能不能写成两个相同整数相乘的形式。";
        break;
      }
    }
    let b = e ? m(3, n.length - 1) : n.length - 1;
    return {
      k: 1,
      vals: n,
      gap: b,
      hint: i,
      how: s,
    };
  }
  function Ne(e, t) {
    if (t % 3 === 0) return Ce(2, e, Math.floor(t / 3), false);
    let n,
      s,
      i,
      a = t % 3 === 1 ? 1 : -1;
    if (e === 1 && t % 4 === 2) {
      let o = m(0, 22);
      n = C(8, (d) => x[o + Math.floor(d / 2)]);
      s = "按字母表顺序，每个字母连续出现两次。";
      i = "把相邻两个字母圈在一起，比较每一对。";
    } else if (e === 2 && t % 2 === 0) {
      let o = m(0, 6),
        d = m(19, 25);
      n = C(8, (c) => x[c % 2 ? d - Math.floor(c / 2) : o + c / 2]);
      i = "试试跳着读，把奇数位置和偶数位置分开。";
      s = "奇数位置从 " + x[o] + " 开始顺着字母表读，偶数位置从 " + x[d] + " 开始倒着读。";
    } else {
      let o = e === 2 ? m(2, 3) : e + 1;
      const d = C(7, (l) => (e === 2 ? Math.floor(l / 2) * (1 + o) + (l % 2) : l * o));
      let c = m(0, 25 - d[6]);
      n = d.map((l) => x[c + (a === 1 ? l : d[6] - l)]);
      s =
        (a === 1 ? "顺着" : "倒着") +
        "字母表，" +
        (e === 2 ? "走 1 格，再走 " + o + " 格，两步交替。" : "每次走 " + o + " 格。");
      i =
        e === 2
          ? "在字母表中标出这些字母，数一数每一步走了几格。"
          : "按字母表顺序数一数，看看是往前走还是往后走。";
    }
    return {
      k: 2,
      vals: n,
      gap: e ? m(3, n.length - 1) : n.length - 1,
      hint: i,
      how: s,
    };
  }
  function ge(e) {
    return e.k + "|" + e.vals.join(",");
  }
  function Ve(e, t = false) {
    let { vals: n, gap: s, k: i } = e,
      a = n[s],
      o;
    if ((i === 0 && (o = [...q(Array.from(new Set(n))), ...q(te.map((c, l) => l))]), i === 1)) {
      let c = Math.max(1, Math.abs(a - n[s - 1]));
      o = q([1, -1, 2, -2, c, -c, c + 1, -c - 1, 3, -3])
        .map((l) => a + l)
        .filter((l) => l >= 0);
    }
    if (i === 2) {
      let c = x.indexOf(a);
      o = [
        ...q(Array.from(new Set(n))),
        ...q([1, -1, 2, -2, 3, -3, 4, -4])
          .map((l) => x[c + l])
          .filter(Boolean),
      ];
    }
    const d = t ? [1, 3, 0, 2] : q([...new Set(o.filter((c) => c !== a))].slice(0, 3).concat(a));
    return {
      ...e,
      options: d,
    };
  }
  function xe(e, t, n, s, i = false) {
    for (let a = 0; a < 180; a++) {
      const o = a < 5 ? n : n + m(1, 80),
        d = e === 0 ? Ce(0, t, o, i) : e === 1 ? Ie(t, o) : Ne(t, o);
      if (!s.has(ge(d))) return Ve(d, i);
    }
    throw Error("暂时无法生成题目");
  }
  function Oe(e, t = false) {
    let { kind: n, level: s, count: i } = e,
      a = new Set(),
      o = [],
      d = t ? 0 : m(0, 360),
      c = q([0, 1, 2]);
    for (let l = 0; l < i; l++) {
      const b = n === 3 ? c[l % 3] : n,
        p = xe(b, s, d + (n === 3 ? Math.floor(l / 3) : l), a, t && l === 0 && b === 0 && !s);
      a.add(ge(p));
      o.push(p);
    }
    return o;
  }
  const Ze = {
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
  function h(e, t = 19) {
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
      Ze[e] +
      '"/></svg>'
    );
  }
  const Se = [
      "M50 5 A44 44 0 1 1 49.9 5Z",
      "M41 11 Q50 -3 59 11 L96 76 Q103 90 87 91 H13 Q-3 90 4 76Z",
      "M21 6H79Q92 6 92 19V78Q92 91 79 91H21Q8 91 8 78V19Q8 6 21 6Z",
      "M44 8Q50 -4 56 8L67 30 90 33Q103 35 94 45L76 62 80 86Q82 99 70 92L50 81 30 92Q18 99 20 86L24 62 6 45Q-3 35 10 33L33 30Z",
      "M43 6Q50 -1 57 6L94 43Q101 50 94 57L57 93Q50 100 43 93L6 57Q-1 50 6 43Z",
      "M50 92Q45 91 17 63C-18 28 21 -10 50 20C79 -10 118 28 83 63Q55 91 50 92Z",
      "M29 10 Q31 7 35 7H65Q70 7 72 11L94 45Q97 50 94 55L72 89Q70 93 65 93H35Q30 93 28 89L6 55Q3 50 6 45Z",
    ],
    le = [
      ["#85C6FF", "#4595FF", "#225DE9", "#204BC2"],
      ["#FFA08E", "#FF6659", "#E94042", "#D33940"],
      ["#FFE778", "#FFCC34", "#FFAC09", "#E7920A"],
      ["#86EAD5", "#28CE9B", "#0DB17B", "#09986E"],
      ["#C9ADFF", "#A17AFC", "#8054DF", "#6C47C4"],
      ["#FFABDA", "#FF76B6", "#EA529A", "#C4377D"],
      ["#93F2F9", "#43CEEA", "#03A5CB", "#068DBB"],
    ];
  function Ke() {
    const e = Se.map((t, n) => {
      const [s, i, a, o] = le[n];
      return (
        '<radialGradient id="grad' +
        n +
        '" cx="30%" cy="15%" r="87%"><stop stop-color="' +
        s +
        '"/><stop offset=".5" stop-color="' +
        i +
        '"/><stop offset="1" stop-color="' +
        a +
        '"/></radialGradient><symbol viewBox="0 0 100 102" id="fig' +
        n +
        '"><path d="' +
        t +
        '" fill="' +
        o +
        '" transform="translate(0 3)"/><path d="' +
        t +
        '" fill="url(#grad' +
        n +
        ')" stroke="' +
        i +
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
  function W(e, t) {
    return e
      ? '<span class="glyph g' + e + " len" + String(t).length + '">' + t + "</span>"
      : '<svg class="toy" role="img" aria-label="' +
          te[t] +
          '" viewBox="0 0 100 102"><use href="#fig' +
          t +
          '"/></svg>';
  }
  function Ue(e) {
    return e === 0
      ? '<span class="miniToys">' + [1, 0, 2].map((t) => W(0, t)).join("") + "</span>"
      : e === 3
        ? '<span class="mixToys">' + W(0, 3) + "<b>2</b><b>A</b></span>"
        : '<span class="typeface">' +
          (e === 1 ? "123" : "ABC")
            .split("")
            .map((t) => "<b>" + t + "</b>")
            .join("") +
          "</span>";
  }
  let w = [],
    S = 0,
    ne = false,
    P = false;
  function Me(e, t) {
    const n = document.createElement("canvas"),
      s = 827,
      i = 1169;
    n.width = 2 * s;
    n.height = 2 * i;
    const a = n.getContext("2d", {
      alpha: false,
    });
    a.scale(2, 2);
    a.fillStyle = "white";
    a.fillRect(0, 0, s, i);
    const o = "#16233B",
      d = "#495971",
      c = P ? "#222" : "#304ED2";
    function l(v, Q, H, L = 17, V = 500, T = "left", X = o, O = 740) {
      a.font = V + " " + L + 'px Arial,"PingFang SC","Microsoft YaHei",sans-serif';
      a.fillStyle = X;
      a.textAlign = T;
      a.textBaseline = "middle";
      a.fillText(v, Q, H, O);
    }
    function b(v, Q, H, L, V = "#CAD1DA", T = 1) {
      a.strokeStyle = V;
      a.lineWidth = T;
      a.beginPath();
      a.moveTo(v, Q);
      a.lineTo(H, L);
      a.stroke();
    }
    const p = 1 + e / 10,
      k = r.qs.length,
      M = r.qs.slice(e, e + 10);
    l(t ? "找规律 · 参考答案" : "找规律练习单", 51, 65, 32, 800);
    l(ke(r), 776, 67, 18, 600, "right", d);
    b(51, 103, 776, 103, o, 2);
    t
      ? l("方框里是对应的答案，每题下方附有规律说明。", 51, 138, 17, 500, "left", d)
      : (l("姓名", 51, 137),
        b(97, 151, 241, 151, d),
        l("班级", 293, 137),
        b(341, 151, 488, 151, d),
        l("日期", 541, 137),
        b(587, 151, 776, 151, d));
    l(
      t ? "核对每一项，试着说一说你是怎么想的。" : "观察每组的排列规律，在空框里画出图形或填入数字、字母。",
      51,
      185,
      17,
      650,
      "left",
      c,
    );
    const u = M.length <= 5 ? 149 : 87;
    M.forEach((v, Q) => {
      let H = 213 + u * Q + u * 0.5 - (t ? 13 : 0),
        L = M.length <= 5 ? 42 : 34;
      l(e + Q + 1 + ".", 53, H, 20, 700, "left", o);
      let V = Math.min(672 / v.vals.length, 96);
      v.vals.forEach((T, X) => {
        let O = 107 + V * (X + 0.5);
        if (!(
          X === v.gap &&
          ((a.lineWidth = 2),
          (a.strokeStyle = t ? c : d),
          t || a.setLineDash([6, 4]),
          a.strokeRect(O - L * 0.7 - 4, H - L * 0.7, L * 1.4 + 8, L * 1.4),
          a.setLineDash([]),
          !t)
        ))
          if (v.k === 0) {
            a.save();
            a.translate(O - L / 2, H - L / 2);
            a.scale(L / 100, L / 100);
            const ye = new Path2D(Se[T]);
            a.fillStyle = P ? "#fff" : le[T][1];
            a.fill(ye);
            a.strokeStyle = P ? o : le[T][3];
            a.lineWidth = P ? 4.5 : 2;
            a.stroke(ye);
            a.restore();
          } else l(String(T), O, H, M.length <= 5 ? 27 : 24, 700, "center", o, 52);
      });
      t && l(v.how, 105, H + 39, 15, 500, "left", d, 667);
      b(51, 213 + u * (Q + 1), 776, 213 + u * (Q + 1));
    });
    l((t ? "答案" : "练习") + "  " + p + " / " + Math.ceil(k / 10), 776, 1120, 15, 500, "right", d);
    return n.toDataURL("image/jpeg", 0.935);
  }
  function _() {
    w = [];
    for (let e = 0; e < r.qs.length; e += 10) w.push(Me(e, false));
    if (ne) for (let e = 0; e < r.qs.length; e += 10) w.push(Me(e, true));
    S = Math.min(S, w.length - 1);
    g("#printout").innerHTML = w.map((e) => '<img alt="A4 题单" src="' + e + '">').join("");
  }
  function Ee() {
    w = [];
    g("#printout").innerHTML = "";
    S = 0;
    ne = false;
  }
  function Y() {
    g("#pageImage").src = w[S];
    const e = Math.ceil(r.qs.length / 10);
    g("#pageControl").innerHTML =
      f("sheetPage", h("left", 16), "", -1, j("上一页") + (S ? "" : " disabled")) +
      "<span>" +
      (S >= e ? "答案" : "练习") +
      "　" +
      (S + 1) +
      " / " +
      w.length +
      "</span>" +
      f("sheetPage", h("right", 16), "", 1, j("下一页") + (S + 1 === w.length ? " disabled" : ""));
  }
  function ie() {
    I(
      "打印题单",
      '<div class="printOpts"><label><input type="checkbox" id="answerKey">附答案与解析</label><label><input type="checkbox" id="gray" ' +
        (P ? "checked" : "") +
        '>黑白打印</label></div><div class="paper"><img id="pageImage" alt="题单预览"></div><div id="pageControl"></div><div class="actions">' +
        f("jpg", h("image", 16) + "存本页图", "outline") +
        f("pdf", h("save", 16) + "存 PDF", "outline") +
        f("print", h("print", 17) + "打印", "blue") +
        "</div>",
      "sheetPreview",
    );
    _();
    Y();
    g("#answerKey").onchange = () => {
      ne = g("#answerKey").checked;
      _();
      Y();
    };
    g("#gray").onchange = () => {
      P = g("#gray").checked;
      _();
      Y();
    };
  }
  function Ge() {
    const e = [],
      t = [0];
    let n = 0;
    const s = (o) => {
        typeof o == "string" && (o = new TextEncoder().encode(o));
        n += o.length;
        e.push(o);
      },
      i = (o, d) => {
        t[o] = n;
        s(
          o +
            ` 0 obj
` +
            d +
            `
endobj
`,
        );
      };
    s(`%PDF-1.4
%`);
    s(new Uint8Array([210, 220, 225, 228, 10]));
    i(1, "<< /Type /Catalog /Pages 2 0 R >>");
    i(
      2,
      "<< /Type /Pages /Count " +
        w.length +
        " /Kids [" +
        w.map((o, d) => 3 + 3 * d + " 0 R").join(" ") +
        "] >>",
    );
    w.forEach((o, d) => {
      const c = 3 + 3 * d,
        l = `q
595.276 0 0 841.89 0 0 cm
/Img Do
Q
`;
      i(
        c,
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.276 841.89] /Resources << /XObject << /Img " +
          (c + 2) +
          " 0 R >> >> /Contents " +
          (c + 1) +
          " 0 R >>",
      );
      i(
        c + 1,
        "<< /Length " +
          l.length +
          ` >>
stream
` +
          l +
          "endstream",
      );
      const b = Uint8Array.from(atob(o.split(",")[1]), (p) => p.charCodeAt(0));
      t[c + 2] = n;
      s(
        c +
          2 +
          ` 0 obj
<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Width 1654 /Height 2338 /Length ` +
          b.length +
          ` >>
stream
`,
      );
      s(b);
      s(`
endstream
endobj
`);
    });
    const a = n;
    s(
      `xref
0 ` +
        t.length +
        `
0000000000 65535 f 
`,
    );
    for (const o of t.slice(1))
      s(
        String(o).padStart(10, "0") +
          ` 00000 n 
`,
      );
    s(
      `trailer
<< /Root 1 0 R /Size ` +
        t.length +
        ` >>
startxref
` +
        a +
        `
%%EOF`,
    );
    return new Blob(e, {
      type: "application/pdf",
    });
  }
  function we(e, t) {
    const n = document.createElement("a");
    n.href = e;
    n.download = t;
    document.body.appendChild(n);
    n.click();
    n.remove();
    e.startsWith("blob:") && setTimeout(() => URL.revokeObjectURL(e), 3e4);
  }
  function We(e, t) {
    e === "sheetPage" && ((S += t), Y());
    e === "jpg" && we(w[S], "找规律练习单-第" + (S + 1) + "页.jpg");
    e === "pdf" && we(URL.createObjectURL(Ge()), "找规律练习单" + (ne ? "（含答案）" : "") + ".pdf");
    e === "print" && window.print();
  }
  window.addEventListener("beforeprint", () => {
    w.length || _();
  });
  window.addEventListener("afterprint", () => {
    g("#pageImage") || Ee();
  });
  const g = (e) => document.querySelector(e),
    me = (e) => Array.from(document.querySelectorAll(e)),
    f = (e, t, n = "", s = "", i = "") =>
      '<button class="' + n + '" data-act="' + e + '" data-v="' + s + '" ' + i + ">" + t + "</button>",
    j = (e) => 'aria-label="' + e + '" title="' + e + '"',
    He = "math.patternbook.2",
    $e = (e) => "./" + e,
    ce = g("#practice"),
    de = g("#settings"),
    Z = g("#pop"),
    z = g("#shade");
  let pe,
    K,
    U = true,
    D = false,
    y = {
      audio: true,
      books: [],
    };
  try {
    const e = JSON.parse(localStorage.getItem(He));
    e &&
      Array.isArray(e.books) &&
      e.books.every((t) => Array.isArray(t.qs) && t.qs.length && t.cfg && t.qs[t.pos]) &&
      (y = e);
  } catch {
    U = false;
  }
  function B() {
    try {
      localStorage.setItem(He, JSON.stringify(y));
      U = true;
    } catch {
      U && $("本次记录仅在当前页面保留");
      U = false;
    }
  }
  function $(e) {
    g("#toast").textContent = e;
    g("#toast").classList.add("show");
    clearTimeout(pe);
    pe = setTimeout(() => g("#toast").classList.remove("show"), 2100);
  }
  function J(e) {
    if (!y.audio) return;
    const t = g("#audio");
    t.pause();
    t.src = $e("audio/" + e + ".mp3");
    t.volume = 0.52;
    t.play().catch(() => {});
  }
  function qe() {
    const e = g("#sound");
    e.innerHTML = h(y.audio ? "sound" : "mute", 21);
    e.setAttribute("aria-pressed", y.audio);
    e.setAttribute("aria-label", (e.title = y.audio ? "关闭音效" : "开启音效"));
  }
  function be(e, t = false, n = null) {
    let s = {
      cfg: {
        ...e,
      },
      qs: n || Oe(e, t),
      pos: 0,
      date: Date.now(),
      isRedo: !!n,
    };
    y.books.unshift(s);
    y.books.length = Math.min(y.books.length, 16);
    B();
    return s;
  }
  let r =
      y.books[0] ||
      be(
        {
          kind: 0,
          level: 0,
          count: 10,
        },
        true,
      ),
    A = {
      ...r.cfg,
    };
  const E = () => r.qs[r.pos],
    se = (e) => !!e.done,
    N = (e) => e.options[e.picked] === e.vals[e.gap],
    Qe = (e) => se(e) && N(e),
    Te = (e) => (e.done ? (N(e) ? "won" : "lost") : e.picked != null ? "pending" : ""),
    De = (e) => [e.qs.filter(se).length, e.qs.filter(Qe).length],
    ve = (e) => e.qs.every(se),
    ke = (e) => [e.isRedo ? "错题重练" : ue[e.cfg.kind], ee[e.cfg.level], e.qs.length + " 题"].join(" · "),
    Fe = () => matchMedia("(max-width:820px)").matches;
  function I(e, t, n = "") {
    z.hidden && (K = document.activeElement);
    z.hidden = false;
    document.body.classList.add("locked");
    g("#app").setAttribute("inert", "");
    Z.className = n;
    Z.innerHTML =
      '<div class="modalHead"><h2 id="modalName">' +
      e +
      "</h2>" +
      f("close", h("close", 20), "round", "", j("关闭")) +
      '</div><div class="modalBody">' +
      t +
      "</div>";
    Z.scrollTop = 0;
    Z.querySelector("[data-act=close]").focus({
      preventScroll: true,
    });
  }
  function F() {
    z.hidden ||
      ((z.hidden = true),
      (Z.innerHTML = ""),
      document.body.classList.remove("locked"),
      g("#app").removeAttribute("inert"),
      K != null &&
        K.isConnected &&
        K.focus({
          preventScroll: true,
        }),
      Ee());
  }
  function Be() {
    Fe() &&
      ce.getBoundingClientRect().top < 0 &&
      ce.scrollIntoView({
        block: "start",
      });
  }
  function Re() {
    return A.kind !== r.cfg.kind || A.level !== r.cfg.level || A.count !== r.cfg.count;
  }
  function fe() {
    const e = Re() || r.isRedo,
      t = (n, s, i) =>
        '<div class="switches" role="group" aria-label="' +
        s +
        '">' +
        i
          .map(([a, o]) => f(n, o, A[n] === a ? "sel" : "", a, 'aria-pressed="' + (A[n] === a) + '"'))
          .join("") +
        "</div>";
    de.className = "sheet" + (D ? " expanded" : "");
    de.innerHTML =
      '<div class="fold">' +
      f(
        "settings",
        h("tune", 20) +
          "出题设置<span>" +
          he[r.cfg.kind] +
          " · " +
          ee[r.cfg.level] +
          " · " +
          r.qs.length +
          "题</span>" +
          h(D ? "up" : "down", 15),
        "foldTitle",
        "",
        'aria-expanded="' + D + '"',
      ) +
      f("fresh", h("shuffle", 17) + "换一组", "blue miniGen") +
      '</div><div class="settingsBody"><h2>' +
      h("tune", 23) +
      '出题设置</h2><div class="field"><h3>题目类型</h3><div class="kinds">' +
      ue
        .map((n, s) =>
          f(
            "kind",
            Ue(s) + n + (s === A.kind ? '<span class="tick">' + h("check", 10) + "</span>" : ""),
            A.kind === s ? "sel" : "",
            s,
            'aria-pressed="' + (A.kind === s) + '"',
          ),
        )
        .join("") +
      '</div></div><div class="field"><h3>难度等级</h3>' +
      t(
        "level",
        "难度等级",
        ee.map((n, s) => [s, n]),
      ) +
      '</div><div class="field"><h3>每组题量</h3>' +
      t(
        "count",
        "每组题量",
        [5, 10, 15, 20].map((n) => [n, n + "题"]),
      ) +
      "</div>" +
      f("generate", h("shuffle", 21) + (e ? "按设置生成" : "生成新题"), "blue generate") +
      "</div>";
  }
  function re(e = false) {
    const t = e ? r.cfg : A;
    r = be(t);
    A = {
      ...r.cfg,
    };
    D = false;
    F();
    oe();
    J("mix");
    $(ue[r.cfg.kind] + " · " + ee[r.cfg.level] + " · 已生成 " + r.qs.length + " 题");
    Fe() &&
      de.scrollIntoView({
        block: "nearest",
      });
  }
  function Je() {
    const e = r.pos,
      t = r.qs.length,
      n = E();
    let s =
      '<span class="counter">第 <b>' +
      (e + 1) +
      '</b><span class="sep">/</span><em>' +
      t +
      '</em> 题</span><span class="progress" data-count="' +
      t +
      '">' +
      r.qs.map((i, a) => '<i class="' + Te(i) + (a === e ? " here" : "") + '"></i>').join("") +
      "</span>";
    return (
      '<div class="questionBar">' +
      f("index", s, "jump", "", j("第 " + (e + 1) + " 题，共 " + t + " 题，打开答题卡")) +
      '<div class="tools">' +
      f("replace", h("redo", 19) + "换一题", "ghost") +
      f("hint", h("bulb", 19) + (n.done ? "解析" : "提示"), "warm") +
      "</div></div>"
    );
  }
  function Pe(e) {
    let t = e.done,
      n = e.vals[e.gap];
    return (
      '<div class="board" style="--n:' +
      e.vals.length +
      '">' +
      e.vals
        .map((s, i) => {
          const a = i === e.gap;
          let o = a ? (t ? W(e.k, n) : '<strong aria-label="待填写">?</strong>') : W(e.k, s);
          return '<div class="slot' + (a ? (t ? " blank shown" : " blank") : "") + '">' + o + "</div>";
        })
        .join("") +
      "</div>"
    );
  }
  function Xe() {
    let e = E(),
      t = r.pos === r.qs.length - 1;
    const n = f("move", h("left", 17) + "上一题", "outline", -1, r.pos === 0 ? "disabled" : ""),
      s = f(t ? "index" : "move", t ? "答题卡" + h("list", 15) : "下一题" + h("right", 17), "outline", 1);
    let i = e.done
      ? ve(r)
        ? f("result", h("chart") + "查看成绩", "blue")
        : f("unanswered", "继续答题" + h("go"), "blue")
      : f("submit", h("yes", 21) + "检查答案", "blue");
    return '<div class="navRow">' + n + i + s + "</div>";
  }
  function _e(e) {
    const t = N(e),
      n = R(e.k, e.vals[e.gap]);
    return (
      '<div role="status" class="feedback ' +
      (t ? "good" : "oops") +
      '"><b>' +
      (t ? "答对了！" : "正确答案是 " + n + "。") +
      "</b>" +
      e.how +
      "</div>"
    );
  }
  function ae() {
    let e = E(),
      t = e.k === 1 ? "数" : he[e.k],
      n = e.options;
    ce.innerHTML =
      Je() +
      '<div class="work"><h2>问号处应该填哪个' +
      t +
      "？</h2>" +
      Pe(e) +
      '<div class="opts" role="group" aria-label="答案选项">' +
      n
        .map((s, i) => {
          const a = e.picked === i,
            o = e.done ? (s === e.vals[e.gap] ? "correct" : a ? "wrong" : "") : a ? "picked" : "";
          return f(
            "select",
            '<span class="code">' +
              x[i] +
              "</span>" +
              W(e.k, s) +
              (o ? '<span class="corner">' + h(o === "wrong" ? "close" : "check", 13) + "</span>" : ""),
            "option " + o,
            i,
            j("选项 " + x[i] + "，" + R(e.k, s)) + ' aria-pressed="' + a + '" ' + (e.done ? "disabled" : ""),
          );
        })
        .join("") +
      "</div>" +
      (e.done ? _e(e) : "") +
      "</div>" +
      Xe();
  }
  function oe() {
    fe();
    ae();
  }
  function je(e) {
    const t = E();
    t.done ||
      ((t.picked = e),
      me(".option").forEach((n, s) => {
        var i;
        n.classList.toggle("picked", s === e);
        n.setAttribute("aria-pressed", s === e);
        (i = n.querySelector(".corner")) == null || i.remove();
        s === e && n.insertAdjacentHTML("beforeend", '<span class="corner">' + h("check", 13) + "</span>");
      }),
      g(".progress .here").classList.add("pending"),
      J("pop"),
      B());
  }
  function ze() {
    const e = E();
    if (e.done) return;
    if (e.picked == null) {
      $("先选一个答案吧");
      g(".option").focus({
        preventScroll: true,
      });
      return;
    }
    e.done = true;
    B();
    ae();
    J(ve(r) && r.qs.every(Qe) ? "finish" : N(e) ? "right" : "again");
    const t = g(".feedback");
    t.getBoundingClientRect().bottom > innerHeight - 30 &&
      t.scrollIntoView({
        block: "nearest",
      });
  }
  function G(e) {
    r.qs[e] && (F(), (r.pos = e), B(), ae(), Be());
  }
  function Ae(e = false) {
    let [t, n] = De(r),
      s = r.qs.length,
      i = t - n;
    const a = e
      ? '<div class="score">' +
        h("trophy", 36) +
        "<b>" +
        n +
        " / " +
        s +
        "</b><strong>" +
        (n === s ? "全部答对，真棒！" : "答对 " + n + " 题，再看看错题吧") +
        "</strong></div>"
      : '<p class="countInfo">已答 ' + t + " / " + s + " 题　·　答对 " + n + " 题</p>";
    I(
      e ? "本组成绩" : "答题卡",
      a +
        '<div class="grid">' +
        r.qs
          .map((o, d) =>
            f(
              "jump",
              d + 1,
              Te(o) + (d === r.pos ? " current" : ""),
              d,
              j(
                "第 " +
                  (d + 1) +
                  " 题，" +
                  (o.done ? (N(o) ? "答对" : "答错") : o.picked != null ? "待检查" : "未作答"),
              ),
            ),
          )
          .join("") +
        '</div><div class="legend"><span class="won"></span>答对<span class="lost"></span>答错<span class="pending"></span>待检查<span></span>未答</div><div class="actions">' +
        (t === s
          ? f("fresh", "再来一组", "blue") + (i ? f("retry", "重练错题", "outline") : "")
          : f("unanswered", "继续答题", "blue")) +
        "</div>",
    );
  }
  function Ye() {
    I(
      "练习记录",
      '<p class="note">' +
        (U ? "保留当前浏览器最近 16 组练习，点击可继续作答。" : "当前浏览器无法保存，关闭后记录会丢失。") +
        '</p><div class="history">' +
        y.books
          .map((e, t) => {
            const [n, s] = De(e),
              i = new Date(e.date),
              a = (o) => String(o).padStart(2, "0");
            return f(
              "load",
              "<span><b>" +
                ke(e) +
                "</b><small>" +
                a(i.getMonth() + 1) +
                "月" +
                a(i.getDate()) +
                "日 " +
                a(i.getHours()) +
                ":" +
                a(i.getMinutes()) +
                "　" +
                (e === r ? "当前题组" : "") +
                "</small></span><span>已答 " +
                n +
                " 题<small>答对 " +
                s +
                " 题</small></span>" +
                h("right", 16),
              "item",
              t,
            );
          })
          .join("") +
        "</div>",
    );
  }
  function et() {
    const e = r.qs
      .filter((t) => se(t) && !N(t))
      .map((t) => ({
        ...t,
        options: q(t.options),
        picked: null,
        done: false,
      }));
    e.length &&
      ((r = be(r.cfg, false, e)),
      (A = {
        ...r.cfg,
      }),
      (D = false),
      F(),
      oe(),
      Be());
  }
  function Le() {
    const e = E(),
      t = xe(e.k, r.cfg.level, m(0, 400), new Set(r.qs.map(ge)));
    r.qs[r.pos] = t;
    F();
    B();
    ae();
    J("mix");
    $("已换好本题，其他题目不变");
  }
  function tt() {
    const e = E();
    I(
      e.done ? "规律解析" : "小提示",
      '<div class="tip">' +
        h("bulb", 36) +
        "<p>" +
        (e.done ? e.how : e.hint) +
        "</p></div>" +
        Pe(e) +
        (e.k === 2 ? '<div class="az">' + x.join(" ") + "</div>" : "") +
        f("close", e.done ? "知道了" : "我来试试", "blue wide"),
    );
  }
  function nt(e, t) {
    switch (e) {
      case "sound":
        y.audio = !y.audio;
        g("#audio").pause();
        B();
        J("pop");
        qe();
        $(y.audio ? "音效已开启" : "音效已关闭");
        break;
      case "history":
        Ye();
        break;
      case "load":
        r = y.books.splice(t, 1)[0];
        y.books.unshift(r);
        B();
        A = {
          ...r.cfg,
        };
        D = false;
        F();
        oe();
        break;
      case "close":
        F();
        break;
      case "settings":
        D = !D;
        fe();
        break;
      case "level":
      case "kind":
      case "count":
        A[e] = t;
        fe();
        break;
      case "generate":
        re();
        break;
      case "fresh":
        re(true);
        break;
      case "hint":
        tt();
        break;
      case "replace":
        E().done || E().picked != null
          ? I(
              "换一道题？",
              '<p class="note">本题的答案会被替换，其他题目保持不变。</p><div class="actions">' +
                f("close", "保留原题", "outline") +
                f("replaceNow", "确认换题", "blue") +
                "</div>",
            )
          : Le();
        break;
      case "replaceNow":
        Le();
        break;
      case "select":
        je(t);
        break;
      case "submit":
        ze();
        break;
      case "move":
        G(r.pos + t);
        break;
      case "index":
        Ae(ve(r));
        break;
      case "result":
        Ae(true);
        break;
      case "jump":
        G(t);
        break;
      case "unanswered": {
        let n = r.qs.findIndex((s, i) => !s.done && i > r.pos);
        G(n >= 0 ? n : r.qs.findIndex((s) => !s.done));
        break;
      }
      case "retry":
        et();
        break;
      case "sheets":
        Re()
          ? I(
              "要打印哪一组？",
              '<p class="note">当前练习为' +
                ke(r) +
                '。你已修改设置，可先按新设置生成题单。</p><div class="actions">' +
                f("printCurrent", "打印当前练习", "outline") +
                f("printNew", "生成新题单", "blue") +
                "</div>",
            )
          : ie();
        break;
      case "printCurrent":
        ie();
        break;
      case "printNew":
        re();
        clearTimeout(pe);
        g("#toast").classList.remove("show");
        ie();
        break;
      default:
        We(e, t);
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === z) {
      F();
      return;
    }
    const t = e.target.closest("[data-act]");
    !t || t.disabled || nt(t.dataset.act, Number(t.dataset.v));
  });
  document.addEventListener("keydown", (e) => {
    if (!z.hidden) {
      if ((e.key === "Escape" && F(), e.key === "Tab")) {
        const t = me("#pop button:enabled,#pop input"),
          n = t[t.length - 1];
        e.shiftKey && document.activeElement === t[0]
          ? (n.focus(), e.preventDefault())
          : !e.shiftKey && document.activeElement === n && (t[0].focus(), e.preventDefault());
      }
      return;
    }
    e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.repeat ||
      (/^[1-4]$/.test(e.key) && je(Number(e.key) - 1),
      e.key === "ArrowRight" && G(r.pos + 1),
      e.key === "ArrowLeft" && G(r.pos - 1),
      e.key === "Enter" && document.activeElement === document.body && !E().done && ze());
  });
  Ke();
  me("[data-icon]").forEach((e) => (e.outerHTML = h(e.dataset.icon, 20)));
  qe();
  oe();
})();
