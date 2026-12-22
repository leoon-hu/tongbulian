(() => {
  const N = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"],
    O = ["贝壳湾", "灯塔港", "飞瀑谷", "火山岛", "水晶洞", "黄金城"],
    fe = [
      ["10 以内加法", "10 以内减法", "20 以内加减", "进位加法", "退位减法", "加减两步算"],
      ["两位数加法", "两位数减法", "表内乘法", "表内除法", "乘加与乘减", "综合挑战"],
      ["三位数加法", "三位数减法", "乘一位数", "两位数除法", "三位数除法", "综合挑战"],
      ["两位数乘法", "除以两位数", "乘加与乘减", "除加与除减", "连乘与连除", "综合挑战"],
      ["小数加法", "小数减法", "小数乘整数", "小数除整数", "小数乘除", "综合挑战"],
      ["同分母加减", "异分母加减", "分数乘整数", "整数除以分数", "分数乘除", "综合挑战"],
    ],
    Oe = [
      "20 以内加减",
      "百以内加减和乘除口诀",
      "三位数加减和一位数乘除",
      "两位数乘除和混合运算",
      "小数四则运算",
      "分数四则运算",
    ],
    me = ["add", "sub", "mul", "div"],
    T = ["+", "−", "×", "÷"],
    c = (e, a) => e + Math.floor(Math.random() * (a - e + 1)),
    L = () => c(0, 1);
  function ce(e) {
    const a = e.slice();
    for (let t = a.length - 1; t > 0; t--) {
      const i = c(0, t);
      [a[t], a[i]] = [a[i], a[t]];
    }
    return a;
  }
  function ve(e, a) {
    for (; a;) [e, a] = [a, e % a];
    return e;
  }
  function ie(e, a) {
    const t = ve(e, a);
    return t === a ? String(e / a) : e / t + "/" + a / t;
  }
  const He = (e) => Number(e.toFixed(4));
  function le(e) {
    const [a, t = 1] = String(e).split("/");
    return a / t;
  }
  const R = (e, a, t) => He([e + t, e - t, e * t, e / t][a]);
  function se(e) {
    return e.a + " " + T[e.op] + " " + e.b + (e.more ? " " + T[e.more[0]] + " " + e.more[1] : "");
  }
  function oe(e) {
    const a = [];
    e >= 100 && (a.push(e - (e % 100)), (e %= 100), e && e < 10 && a.push(0));
    (e || !a.length) && a.push(a.length && e >= 10 && e < 20 ? "t" + (e - 10) : e);
    return a.map(String);
  }
  function ue(e) {
    const a = String(e);
    if (a.includes("/")) {
      let [t, i] = a.split("/");
      return [...oe(+i), "frac", ...oe(+t)];
    }
    if (a.includes(".")) {
      let [t, i] = a.split(".");
      return [...oe(+t), "dot", ...i];
    }
    return oe(+a);
  }
  function pe(e) {
    return [...ue(e.a), me[e.op], ...ue(e.b), ...(e.more ? [me[e.more[0]], ...ue(e.more[1])] : []), "ask"];
  }
  function Pe(e, a, t) {
    let i,
      o,
      n,
      r = null,
      p,
      m,
      v,
      g = 1;
    if (e === 0) {
      if (a < 2)
        ((n = a),
          n ? ((i = c(3, 10)), (o = c(1, i))) : ((i = c(1, 9)), (o = c(1, 10 - i))),
          t && ((i = 6), (o = 3)));
      else if (a === 2) ((n = L()), (i = c(11, 18)), (o = c(1, n ? i - 10 : 20 - i)));
      else if (a < 5)
        ((n = a === 4 ? 1 : 0),
          n ? ((i = c(11, 18)), (o = c(i - 9, 9))) : ((i = c(2, 9)), (o = c(11 - i, 9))));
      else {
        i = c(4, 11);
        n = L();
        o = c(1, n ? i - 2 : 7);
        const l = R(i, n, o),
          d = L();
        r = [d, c(1, Math.min(9, d ? l : 20 - l))];
      }
    } else if (e === 1)
      ((n = a),
        a === 0
          ? ((i = c(12, 78)), (o = c(11, 100 - i)))
          : a === 1
            ? ((i = c(25, 99)), (o = c(11, i - 1)))
            : a === 2
              ? ((i = c(2, 9)), (o = c(2, 9)))
              : a === 3
                ? ((o = c(2, 9)), (i = c(2, 9) * o))
                : ((i = c(2, 9)), (o = c(2, 9)), (n = 2), (r = [L(), c(1, Math.min(15, i * o))])));
    else if (e === 2)
      ((n = Math.min(3, a)),
        a === 0
          ? ((i = c(103, 799)), (o = c(103, 999 - i)))
          : a === 1
            ? ((i = c(210, 999)), (o = c(101, i - 10)))
            : a === 2
              ? ((i = c(12, 99)), (o = c(2, 9)))
              : ((o = c(2, 9)),
                (i =
                  o *
                  (a === 3
                    ? c(Math.ceil(10 / o), Math.floor(99 / o))
                    : c(Math.ceil(100 / o), Math.floor(999 / o))))));
    else if (e === 3) {
      if (a === 0) ((i = c(11, 69)), (o = c(11, 39)), (n = 2));
      else if (a === 1) ((o = c(11, 39)), (i = o * c(2, Math.floor(999 / o))), (n = 3));
      else if (a < 4)
        ((n = a),
          (o = c(2, 9)),
          (i = n === 2 ? c(11, 34) : o * c(12, 79)),
          (r = [L(), c(2, Math.min(49, R(i, n, o) - 1))]));
      else {
        n = L() + 2;
        o = c(2, 9);
        let l = c(2, 9);
        i = n === 2 ? c(2, 12) : c(2, 11) * o * l;
        r = [n, l];
      }
    } else if (e === 4) {
      if (((n = a), a < 2)) {
        let l = L() ? 10 : 100,
          d = c(11, 969);
        d % 10 === 0 && d++;
        let b = c(1, d - 1);
        i = d / l;
        o = b / l;
        g = 1 / l;
        m = "把小数点对齐，先从最右边的一位算起。";
        v =
          "把两个数都扩大到原来的 " +
          l +
          " 倍，算出 " +
          d +
          " " +
          T[n] +
          " " +
          b +
          " = " +
          R(d, n, b) +
          "，再把结果除以 " +
          l +
          "。";
      } else {
        n = a === 4 ? 2 + L() : a;
        let l = 10 * c(0, 8) + c(1, 9),
          d = c(2, 9);
        n === 2
          ? ((i = l / 10),
            (o = a === 4 ? d / 10 : d),
            (g = a === 4 ? 0.01 : 0.1),
            (m = "先当作整数相乘。再数一数，两个因数一共有几位小数？"),
            (v =
              "先算 " +
              l +
              " × " +
              d +
              " = " +
              l * d +
              "。两个因数共有" +
              (a === 4 ? "两" : "一") +
              "位小数，从积的右边数出" +
              (a === 4 ? "两" : "一") +
              "位，点上小数点。"))
          : ((l * d) % 10 === 0 && (d = 3),
            (i = (l * d) / (a === 4 ? 100 : 10)),
            (o = a === 4 ? d / 10 : d),
            (g = 0.1),
            (m =
              a === 4
                ? "把被除数和除数同时扩大到原来的 10 倍，商不变。"
                : "先按整数除法算，注意商的小数点要和被除数的小数点对齐。"),
            (v =
              a === 4
                ? "两个数同时乘 10，得到 " + (l * d) / 10 + " ÷ " + d + " = " + l / 10 + "。"
                : "先算 " + l * d + " ÷ " + d + " = " + l + "，再把商缩小到原来的十分之一。"));
      }
    } else {
      const l = () => {
        let B = c(2, 10),
          Z = c(1, B - 1),
          Le = ve(Z, B);
        return [Z / Le, B / Le];
      };
      let [d, b] = l(),
        [w, h] = l(),
        q,
        M;
      if (a < 2) {
        if (((n = L()), a === 0)) ((b = h = c(3, 12)), (d = c(1, b - 1)), (w = c(1, b - 1)));
        else for (; b === h;) [w, h] = l();
        n && d * h < w * b && ([d, b, w, h] = [w, h, d, b]);
        M = (b * h) / ve(b, h);
        let B = d * (M / b),
          Z = w * (M / h);
        q = n ? B - Z : B + Z;
        i = d + "/" + b;
        o = w + "/" + h;
        m =
          a === 0
            ? "分母不变，只把分子相加或相减。最后检查能不能约分。"
            : "先把两个分数通分，再把分子相加或相减。";
        v =
          (a === 1
            ? "通分后是 " + B + "/" + M + " " + T[n] + " " + Z + "/" + M + "。"
            : "分母保持 " + M + "。") +
          "分子算 " +
          B +
          " " +
          T[n] +
          " " +
          Z +
          " = " +
          q +
          "，结果是 " +
          ie(q, M) +
          "。";
      } else
        a < 4
          ? a === 2
            ? ((i = d + "/" + b),
              (o = b * c(2, 12)),
              (n = 2),
              (q = d * o),
              (M = b),
              (m = "把整数和分母先约分，再乘分子。"),
              (v =
                "把 " +
                o +
                " 平均分成 " +
                b +
                " 份，每份 " +
                o / b +
                "。取 " +
                d +
                " 份，就是 " +
                (o / b) * d +
                "。"))
            : ((i = c(2, 12) * w),
              (o = w + "/" + h),
              (n = 3),
              (q = i * h),
              (M = w),
              (m = "除以一个分数，就是乘这个分数的倒数。"),
              (v =
                "改成 " +
                i +
                " × " +
                h +
                "/" +
                w +
                "，先算 " +
                i +
                " ÷ " +
                w +
                " = " +
                i / w +
                "，再乘 " +
                h +
                "。"))
          : ((n = L() + 2),
            (i = d + "/" + b),
            (o = w + "/" + h),
            n === 3 && ([w, h] = [h, w]),
            (q = d * w),
            (M = b * h),
            (m =
              n === 3
                ? "把除法改为乘法，第二个分数要换成它的倒数。"
                : "分子相乘，分母相乘。可以先交叉约分。"),
            (v =
              (n === 3 ? "改为 " + i + " × " + w + "/" + h + "。" : "") +
              "分子相乘是 " +
              q +
              "，分母相乘是 " +
              M +
              "，结果是 " +
              ie(q, M) +
              "。"));
      p = ie(q, M);
      g = 1 / M;
    }
    const y = R(le(i), n, le(o));
    if ((p == null && (p = String(r ? R(y, ...r) : y)), r))
      ((m = "这道题从左到右，先算前两个数。"),
        (v = `先算 ${i} ${T[n]} ${o} = ${y}，再算 ${y} ${T[r[0]]} ${r[1]} = ${p}。`));
    else if (!v)
      if (n < 2 && e === 0)
        !n && i < 10 && i + o > 10
          ? ((m = `想一想，${i} 加几能凑成 10？`),
            (v = `把 ${o} 分成 ${10 - i} 和 ${i + o - 10}。${i} 先加 ${10 - i} 凑成 10，再加 ${i + o - 10}。`))
          : n && i > 10 && i - o < 10
            ? ((m = "先从 10 里面减，再把剩下的个位数加回来。"),
              (v = `把 ${i} 分成 10 和 ${i - 10}。10 − ${o} = ${10 - o}，再加 ${i - 10} 就是 ${p}。`))
            : ((m = `从 ${i} 开始，往${n ? "回" : "后"}数 ${o} 下。`), (v = m + "数到的数是 " + p + "。"));
      else if (n < 2) {
        let l = Math.floor(o / 10) * 10;
        m = "相同数位要对齐，从个位开始算。";
        v = `先算 ${i} ${T[n]} ${l} = ${R(i, n, l)}${o % 10 ? "，再" + (n ? "减去" : "加上") + (o % 10) : ""}。`;
      } else if (n === 2 && i >= 10) {
        let l = Math.floor(i / 10) * 10;
        m = "把第一个数按十位和个位拆开，分别相乘。";
        v = `${l} × ${o} = ${l * o}，${i % 10} × ${o} = ${(i % 10) * o}，两部分相加是 ${p}。`;
      } else
        n === 2
          ? ((m = "想想乘法口诀，或把 " + o + " 重复相加 " + i + " 次。"),
            (v = `${i} 个 ${o} 相加，结果是 ${p}。也可以用 ${p} ÷ ${o} = ${i} 验算。`))
          : ((m = `想一想，${o} 乘几等于 ${i}？`), (v = `用乘法验算，${p} × ${o} = ${i}，所以商是 ${p}。`));
    const K = new Set([p]),
      J = Math.round(1 / g);
    for (const l of ce(e === 0 ? [-3, -2, -1, 1, 2, 3] : [1, -1, 2, -2, 3, -3, 5, -5, 10, -10])) {
      const d = Math.round(le(p) * J) + l;
      if (
        !(d < 0 || (e === 0 && d > (a < 2 ? 10 : 20))) &&
        (K.add(e === 5 ? ie(d, J) : String(He(d / J))), K.size === 4)
      )
        break;
    }
    return {
      a: i,
      b: o,
      op: n,
      more: r,
      ans: p,
      hint: m,
      why: v,
      opts: ce([...K]),
    };
  }
  function We(e, a, t = false) {
    const i = a === 5 && e > 0 ? ce([0, 1, 2, 3, 4]) : Array(5).fill(a),
      o = [];
    for (let n of i) {
      let r;
      do r = Pe(e, n, t && o.length === 0);
      while (o.some((p) => se(p) === se(r)));
      o.push(r);
    }
    return o;
  }
  function G(e) {
    return "./" + e;
  }
  const Fe = {
    0: "audio/voice/abd52b690242.mp3",
    1: "audio/voice/290432f30d4b.mp3",
    2: "audio/voice/2184ebed3ad1.mp3",
    3: "audio/voice/92463573a7f4.mp3",
    4: "audio/voice/ae5327381931.mp3",
    5: "audio/voice/5993bfa2aaca.mp3",
    6: "audio/voice/9add2310f186.mp3",
    7: "audio/voice/f5ca0e71ad7d.mp3",
    8: "audio/voice/a18f7b66dd59.mp3",
    9: "audio/voice/da77e29d9a5a.mp3",
    10: "audio/voice/172bb33730a4.mp3",
    11: "audio/voice/5f21f94748f9.mp3",
    12: "audio/voice/c757c1ee0313.mp3",
    13: "audio/voice/495d7ee0a999.mp3",
    14: "audio/voice/da5988dd10fe.mp3",
    15: "audio/voice/69ca7480843d.mp3",
    16: "audio/voice/2eb5f96d7d58.mp3",
    17: "audio/voice/9d3c525af7bd.mp3",
    18: "audio/voice/2b862f533a4b.mp3",
    19: "audio/voice/4eb63d65e6fa.mp3",
    20: "audio/voice/af0d25556275.mp3",
    21: "audio/voice/bd8fc3b148df.mp3",
    22: "audio/voice/44c248abed0c.mp3",
    23: "audio/voice/6bf01fc79b0e.mp3",
    24: "audio/voice/cda3c6aba78e.mp3",
    25: "audio/voice/9f352eb645b7.mp3",
    26: "audio/voice/99db6636bdc3.mp3",
    27: "audio/voice/83d9a867664a.mp3",
    28: "audio/voice/d71b105dec24.mp3",
    29: "audio/voice/7cee92a67031.mp3",
    30: "audio/voice/0b1f7e83cf71.mp3",
    31: "audio/voice/c3e727edd384.mp3",
    32: "audio/voice/7c6b46bf0874.mp3",
    33: "audio/voice/9dd7bf7f4e62.mp3",
    34: "audio/voice/9ebd374b6bcf.mp3",
    35: "audio/voice/642bb2e1977c.mp3",
    36: "audio/voice/5061bb083404.mp3",
    37: "audio/voice/cab188e94647.mp3",
    38: "audio/voice/d55f5a5995fa.mp3",
    39: "audio/voice/f17a99bd63a6.mp3",
    40: "audio/voice/4f22be2ba81c.mp3",
    41: "audio/voice/92c80f45a232.mp3",
    42: "audio/voice/d783956919f7.mp3",
    43: "audio/voice/2de480fe4acb.mp3",
    44: "audio/voice/11e6547ea066.mp3",
    45: "audio/voice/47cd853bade3.mp3",
    46: "audio/voice/bc5948011a67.mp3",
    47: "audio/voice/d00c0504a0b0.mp3",
    48: "audio/voice/fd0d92fb8a26.mp3",
    49: "audio/voice/242d9c0cb10b.mp3",
    50: "audio/voice/81ece5abe437.mp3",
    51: "audio/voice/dfdfa4d0f606.mp3",
    52: "audio/voice/7259f8359917.mp3",
    53: "audio/voice/e1beafd26d87.mp3",
    54: "audio/voice/618816d7aeb8.mp3",
    55: "audio/voice/0d1991ce66dd.mp3",
    56: "audio/voice/a9f752dbcca9.mp3",
    57: "audio/voice/86aa5a018e4d.mp3",
    58: "audio/voice/b5e0e106f53a.mp3",
    59: "audio/voice/780bfafe0793.mp3",
    60: "audio/voice/752f3e991a10.mp3",
    61: "audio/voice/c94e582f437d.mp3",
    62: "audio/voice/4981de01d08e.mp3",
    63: "audio/voice/d8f19f39b14e.mp3",
    64: "audio/voice/2f5de28d1ff1.mp3",
    65: "audio/voice/a4581335ffde.mp3",
    66: "audio/voice/f9276ed9d424.mp3",
    67: "audio/voice/7a186df24189.mp3",
    68: "audio/voice/fb8a2bc4e18e.mp3",
    69: "audio/voice/5c521811919b.mp3",
    70: "audio/voice/d73b231b3c82.mp3",
    71: "audio/voice/667bb7758b5d.mp3",
    72: "audio/voice/89fbc3557008.mp3",
    73: "audio/voice/a6a31c248e71.mp3",
    74: "audio/voice/92edac237cd2.mp3",
    75: "audio/voice/a8579f777e00.mp3",
    76: "audio/voice/b8614e32f7df.mp3",
    77: "audio/voice/99e9951f199b.mp3",
    78: "audio/voice/8d3185488f6a.mp3",
    79: "audio/voice/7c42e561ff8c.mp3",
    80: "audio/voice/19846938adae.mp3",
    81: "audio/voice/291974b0bb0a.mp3",
    82: "audio/voice/61d3b9153438.mp3",
    83: "audio/voice/0659a94b50c5.mp3",
    84: "audio/voice/c60e5f489d47.mp3",
    85: "audio/voice/3770bf1bcbd3.mp3",
    86: "audio/voice/4ffc9e15756c.mp3",
    87: "audio/voice/891b2e5e1dac.mp3",
    88: "audio/voice/acce6b826c79.mp3",
    89: "audio/voice/df6163c49824.mp3",
    90: "audio/voice/7f2c9d217f74.mp3",
    91: "audio/voice/13e6d0f4f734.mp3",
    92: "audio/voice/be0a7166c750.mp3",
    93: "audio/voice/e9e821d39074.mp3",
    94: "audio/voice/23366552b19c.mp3",
    95: "audio/voice/a57509d8c6e4.mp3",
    96: "audio/voice/253fb02d1bf7.mp3",
    97: "audio/voice/ba13dd5bce51.mp3",
    98: "audio/voice/a9dbd0d822a5.mp3",
    99: "audio/voice/8dca673de030.mp3",
    100: "audio/voice/f908f1e427da.mp3",
    200: "audio/voice/001540f4c5f4.mp3",
    300: "audio/voice/855969460b69.mp3",
    400: "audio/voice/a882968dc655.mp3",
    500: "audio/voice/75eb155dc036.mp3",
    600: "audio/voice/971a4447f73a.mp3",
    700: "audio/voice/02cbd73a93b8.mp3",
    800: "audio/voice/7ac6d12c6609.mp3",
    900: "audio/voice/67f1d4cbf630.mp3",
    t0: "audio/voice/47cc26b93ba0.mp3",
    t1: "audio/voice/997be50be8f3.mp3",
    t2: "audio/voice/1292da8b9a07.mp3",
    t3: "audio/voice/86de881fc66c.mp3",
    t4: "audio/voice/7e84951dde3c.mp3",
    t5: "audio/voice/80a0b1496fa8.mp3",
    t6: "audio/voice/a2a68c99544d.mp3",
    t7: "audio/voice/a80609c2845a.mp3",
    t8: "audio/voice/86b6a72681e2.mp3",
    t9: "audio/voice/8cac7930d1dd.mp3",
    add: "audio/voice/27876aae3c25.mp3",
    sub: "audio/voice/19af7811a665.mp3",
    mul: "audio/voice/cd9e30b76160.mp3",
    div: "audio/voice/c91ce7adcbce.mp3",
    ask: "audio/voice/2c65056c682e.mp3",
    dot: "audio/voice/b67949bffb26.mp3",
    frac: "audio/voice/efd096af8281.mp3",
  };
  let V,
    A,
    D = 0,
    we = false,
    be = [],
    x;
  const te = new Map();
  function j(e) {
    !f.sound ||
      we ||
      (x && x.pause(),
      (x = new Audio(G("audio/fx/" + e + ".mp3"))),
      (x.volume = {
        tap: 0.36,
        ding: 0.62,
        idea: 0.57,
        page: 0.58,
        retry: 0.53,
        star: 0.48,
        win: 0.63,
      }[e]),
      x.play().catch(() => {}));
  }
  function qe(e) {
    we = e;
    const a = getById("hear");
    a &&
      ((a.innerHTML = u(e ? "stop" : "volume") + "<small>" + (e ? "停止" : "听题") + "</small>"),
      a.setAttribute("aria-label", e ? "停止朗读" : "听题"),
      a.classList.toggle("playing", e),
      a.setAttribute("aria-pressed", String(e)));
  }
  function H() {
    D++;
    A && ((A.onended = A.onerror = null), A.pause(), (A = null));
    for (let e of be) {
      e.onended = null;
      try {
        e.stop();
      } catch {}
    }
    be = [];
    qe(false);
  }
  function Te(e, a) {
    if (D !== e) return;
    A = new Audio();
    function t() {
      D === e && (H(), ye("没能播放，请再点一次听题"));
    }
    function i() {
      if (D === e) {
        if (!a.length) {
          H();
          return;
        }
        A.src = G(a.shift());
        A.play().catch(t);
      }
    }
    A.onended = i;
    A.onerror = t;
    i();
  }
  async function Je() {
    const e = we;
    if ((H(), e)) return;
    x && x.pause();
    const a = D,
      t = pe(U()).map((o) => Fe[o]);
    qe(true);
    const i = window.AudioContext || window.webkitAudioContext;
    if (!i || (location.protocol === "file:" && !G(t[0]).startsWith("data:"))) return Te(a, t);
    try {
      V = V || new i();
      await V.resume();
      const o = await Promise.all(
        t.map(
          async (r) => (
            te.has(r) ||
              te.set(
                r,
                (async () => {
                  const p = await fetch(G(r));
                  if (!p.ok) throw Error();
                  return await V.decodeAudioData(await p.arrayBuffer());
                })(),
              ),
            te.get(r)
          ),
        ),
      );
      if (a !== D) return;
      let n = V.currentTime + 0.03;
      o.forEach((r, p) => {
        const m = V.createBufferSource();
        m.buffer = r;
        m.connect(V.destination);
        be.push(m);
        p === o.length - 1 &&
          (m.onended = () => {
            D === a && H();
          });
        const v = r.getChannelData(0);
        let g = 0,
          y = v.length - 1;
        for (; g < y && Math.abs(v[g]) < 0.003;) g++;
        for (; y > g && Math.abs(v[y]) < 0.003;) y--;
        const K = Math.max(0, g / r.sampleRate - 0.035),
          J = Math.min(r.duration, y / r.sampleRate + 0.05);
        m.start(n, K, J - K);
        n +=
          J -
          K +
          (["add", "sub", "mul", "div", "ask"].includes(pe(U())[p + 1]) || me.includes(pe(U())[p])
            ? 0.088
            : 0);
      });
    } catch {
      te.clear();
      a === D && Te(a, t);
    }
  }
  const getById = (e) => document.getElementById(e),
    selectAll = (e) => document.querySelectorAll(e),
    Ce = {
      isle0: "art/53549a7085db.webp",
      medal0: "art/6cf10f1862ae.webp",
      isle1: "art/a2cb4357981b.webp",
      medal1: "art/e5b6c79e558b.webp",
      isle2: "art/5b3099910882.webp",
      medal2: "art/9a6f81f25989.webp",
      isle3: "art/0801adf1232f.webp",
      medal3: "art/cd513cc57e63.webp",
      isle4: "art/19eea6249156.webp",
      medal4: "art/0437f5197ae6.webp",
      isle5: "art/e73898001c19.webp",
      medal5: "art/c03b0b04261d.webp",
    },
    Ne = "archipelago-math-v1",
    Re = {
      volume: '<path d="M2 9h4l5-4v14l-5-4H2Z" fill="currentColor"/><path d="M15 8q4 4 0 8M18 5q7 7 0 14"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2.5" fill="currentColor"/>',
      mute: '<path d="M2 9h4l5-4v14l-5-4H2ZM16 9l6 6m-6 0 6-6"/>',
      cap: '<path d="M2 9 12 4l10 5-10 5Z" fill="currentColor"/><path d="M6 14v3q6 5 12 0v-3M22 10v7"/>',
      down: '<path d="m5 9 7 7 7-7" stroke-width="3"/>',
      map: '<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3Z" fill="#fff3bf"/><path d="M9 3v15m6-12v15"/><path d="m4.5 10 2 2m0-2-2 2" stroke="#ee552a" stroke-width="1.7"/>',
      star: '<path stroke-width="1.5" fill="currentColor" d="m12 2 3.1 6.2 7 1-5 4.9 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-4.9 7-1Z"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      close: '<path d="m6 6 12 12m-12 0 12-12" stroke-width="3"/>',
      lamp: '<path d="M9 17q0-1-2-3a7 7 0 1 1 10 0q-2 2-2 3z" fill="#ffe56b"/><path d="M10 21h4M12 17v-6m-2-1 2 2 2-2"/>',
      book: '<path d="M6 3h13v18H6a2 2 0 1 1 0-4h13M4 19V5a2 2 0 0 1 2-2m3 0v8l3-2 3 2V3"/>',
      flag: '<path d="M5 22V3q4-2 8 0t7 0v11q-3 2-7 0t-8 0"/>',
      go: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      arrow: '<path d="m9 5 7 7-7 7"/>',
      reset: '<path d="M4 4v6h6M4 10a8 8 0 1 1 .35 6"/>',
      lock: '<rect x="5" y="10" width="14" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      trophy: '<path d="M6 3v4q0 9 6 9t6-9V3ZM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 4v4m-4 1h8"/>',
    };
  function u(e) {
    return `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${Re[e]}</svg>`;
  }
  selectAll("[data-i]").forEach((e) => (e.outerHTML = u(e.dataset.i)));
  function E(e) {
    return String(e)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function je(e) {
    return `<img alt="" src="${G(Ce["isle" + e])}">`;
  }
  function X(e) {
    let [a, t] = String(e).split("/");
    return t
      ? `<span class="frac" aria-label="${E(t)}分之${E(a)}"><span>${E(a)}</span><span>${E(t)}</span></span>`
      : E(a);
  }
  function ke(e, a = false) {
    return [
      X(e.a),
      T[e.op],
      X(e.b),
      ...(e.more ? [T[e.more[0]], X(e.more[1])] : []),
      "=",
      a ? X(e.ans) : "<b>?</b>",
    ]
      .map((t) => "<span>" + t + "</span>")
      .join("");
  }
  const Ue = () => ({
    s: 0,
    stars: Array(6).fill(0),
    runs: Array(6).fill(null),
    wrong: [],
  });
  let f = {
      g: 0,
      books: N.map(Ue),
      sound: true,
    },
    he = true;
  var Ee;
  try {
    const e = JSON.parse(localStorage.getItem(Ne));
    e &&
      N[e.g] &&
      ((Ee = e.books) == null ? undefined : Ee.length) === 6 &&
      e.books.every((a) => {
        var t, i;
        return (
          ((t = a.runs) == null ? undefined : t.length) === 6 &&
          ((i = a.stars) == null ? undefined : i.length) === 6 &&
          Array.isArray(a.wrong) &&
          O[a.s]
        );
      }) &&
      ((f = e), (he = false));
  } catch {}
  let k = null,
    Ae,
    Y,
    W = "",
    ze = 0;
  const $ = () => f.books[f.g],
    S = () => $().s,
    F = () => k || $().runs[S()],
    Q = () => F().i,
    U = () => F().qs[Q()],
    ee = (e) => e.given.reduce((a, t, i) => a + (t === e.qs[i].ans ? 1 : 0), 0),
    _ = (e) => e.stars.reduce((a, t) => a + t, 0),
    $e = () => true,
    de = () => {
      try {
        localStorage.setItem(Ne, JSON.stringify(f));
      } catch {}
    };
  function ye(e) {
    getById("notice").hidden = false;
    getById("notice").textContent = e;
    clearTimeout(Ae);
    Ae = setTimeout(() => (getById("notice").hidden = true), 1900);
  }
  function Be(e) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (let a = 0; a < e; a++) {
        const t = document.createElement("i");
        t.innerHTML = u("star");
        const i = (Math.PI * 2 * a) / e,
          o = 10 + Math.random() * 22;
        t.style.cssText = `--x:${Math.cos(i) * o}vmin;--y:${Math.sin(i) * o}vmin;animation-delay:${Math.random() * 0.14}s`;
        getById("stars").append(t);
        setTimeout(() => t.remove(), 1200);
      }
  }
  const Me = ["珍珠贝", "航海舵", "飞鱼", "烈焰", "紫晶", "皇冠"];
  function De(e) {
    return `<img alt="${Me[e]}勋章" src="${G(Ce["medal" + e])}">`;
  }
  function Ge() {
    const e = $(),
      a = e.stars.filter(Boolean).length,
      t = e.stars
        .map(
          (i, o) =>
            `<div class="prize ${i ? "owned" : "shadow"}"><div>${De(o)}${i ? "" : u("lock")}</div><b>${Me[o]}勋章</b><small>${O[o]}</small>${xe(i)}</div>`,
        )
        .join("");
    ae(
      "vault",
      u("trophy") + " 我的宝藏",
      `<div class="mapNote"><span>${N[f.g]} · 勋章 ${a}/6</span><span class="tally">${u("star")} ${_(e)} / 18</span></div>
 <div class="gallery">${t}</div><p class="desc">${a === 6 ? "六枚勋章已集齐！" + (_(e) === 18 ? "满星通关，你是海岛数学家！" : "重玩关卡可以刷新星级。") : "每通过一关就能获得一枚勋章。"}</p>${C("toMap", "查看闯关地图", "map")}`,
    );
    getById("toMap").onclick = Se;
  }
  getById("vault").onclick = Ge;
  function Ie() {
    getById("stash").innerHTML = u("star") + _($()) + " / 18";
    getById("grade").innerHTML = u("cap") + N[f.g] + u("down");
    getById("grade").setAttribute("aria-label", "切换年级，当前" + N[f.g]);
    getById("sound").innerHTML = u(f.sound ? "volume" : "mute");
    getById("sound").setAttribute("aria-pressed", String(f.sound));
    getById("sound").title = f.sound ? "关闭音效" : "打开音效";
  }
  function I(e, a = false) {
    if ((H(), z(), (k = null), !$e(e))) return;
    const t = $();
    t.s = e;
    (!t.runs[e] || a) &&
      (t.runs[e] = {
        qs: We(f.g, e, he && e === 0 && f.g === 0),
        i: 0,
        given: [],
      });
    he = false;
    de();
    re();
  }
  function xe(e) {
    return `<span class="trio" aria-label="${e}颗星">${[1, 2, 3].map((a) => `<i class="${e >= a ? "lit" : ""}">${u("star")}</i>`).join("")}</span>`;
  }
  function Qe() {
    const e = F(),
      a = e.qs.length;
    return `<div class="meter"><strong>第 ${Q() + 1} <span>/ ${a} 题</span></strong><div class="pips" aria-label="已答对 ${ee(e)} 题">${e.qs
      .map((t, i) => {
        const o = e.given.length > i,
          n = e.given[i] === t.ans;
        return `<i class="${o ? (n ? "yes" : "no") : Q() === i ? "active" : ""}">${o ? u(n ? "check" : "close") : ""}</i>`;
      })
      .join("")}</div></div>`;
  }
  function _e() {
    getById("bottom").innerHTML = k
      ? `<span>${u("book")}错题重练</span><button id="exit">返回闯关 ${u("arrow")}</button>`
      : `<span>${u("flag")}答对 3 题通关</span><button id="mistakes">${u("book")}错题本${$().wrong.length ? " <b>" + $().wrong.length + "</b>" : ""}${u("arrow")}</button>`;
    k ? (getById("exit").onclick = () => I(S())) : (getById("mistakes").onclick = Ve);
  }
  function C(e, a, t = "go", i = "primary") {
    return `<button id="${e}" class="${i}">${a}${u(t)}</button>`;
  }
  function re() {
    Ie();
    _e();
    const e = F(),
      a = S(),
      t = Q();
    if (
      ((getById("ribbon").innerHTML =
        `<div class="band">${k ? u("book") + "错题挑战" : je(a) + "<b>第 " + (a + 1) + " 关</b><em></em>" + O[a]}</div>`),
      t >= e.qs.length)
    ) {
      ea();
      return;
    }
    const i = U(),
      o = e.given[t],
      n = o !== undefined,
      r = o === i.ans,
      p =
        String(i.a).length +
        String(i.b).length +
        (i.more ? String(i.more[1]).length + 2 : 0) +
        (n ? String(i.ans).length : 1),
      m = p <= 5 ? "" : p <= 8 ? "mid" : p <= 11 ? "small" : "tiny",
      v = n
        ? `<div class="result ${r ? "right" : "oops"}" role="status">
 <h3>${u(r ? "check" : "lamp")}${r ? ["答对了！", "好样的！", "算得真准！"][t % 3] : "你选了 " + E(o) + "，正确答案是 " + E(i.ans)}</h3>
 <p>${E(i.why)}</p>
 ${C("next", t + 1 < e.qs.length ? "下一题" : k ? "查看练习结果" : "查看成绩")}
 </div>`
        : `<div class="options">${i.opts.map((g, y) => `<button class="choice c${y} ${g.length > 4 ? "wide" : ""}"><b>${"ABCD"[y]}</b><span>${X(g)}</span></button>`).join("")}</div>`;
    if (
      ((getById("panel").innerHTML = `<div class="status">
 <button id="hear" class="light">${u("volume")}<small>听题</small></button>
 ${Qe()}
 <button id="hint" class="light">${u("lamp")}<small>提示</small></button>
 </div><div class="math ${m} ${n ? "solved" : ""}" aria-live="polite">${ke(i, n)}</div>${v}`),
      (getById("hear").onclick = Je),
      (getById("hint").onclick = aa),
      n)
    ) {
      getById("next").onclick = Ye;
      getById("next").disabled = true;
      const g = getById("next");
      setTimeout(
        () => {
          g.disabled = false;
        },
        Math.max(0, ze + 280 - Date.now()),
      );
    } else selectAll(".choice").forEach((g, y) => (g.onclick = () => Xe(y)));
    requestAnimationFrame(Ke);
  }
  function Ke() {
    const e = document.querySelector(".math");
    if (e) {
      e.style.fontSize = "";
      let a = parseFloat(getComputedStyle(e).fontSize);
      for (; e.scrollWidth > e.clientWidth + 1 && a > 17;) ((a -= 1), (e.style.fontSize = a + "px"));
    }
  }
  window.addEventListener("resize", Ke);
  function Xe(e) {
    const a = F();
    if (!a || Q() >= a.qs.length || a.given.length > Q() || W) return;
    const t = U(),
      i = t.opts[e],
      o = i === t.ans;
    if (i == null) return;
    ze = Date.now();
    H();
    a.given.push(i);
    const n = $();
    n.wrong = n.wrong.filter((r) => se(r) !== se(t));
    o ||
      n.wrong.unshift({
        ...t,
        miss: i,
        from: k ? t.from : S(),
      });
    n.wrong = n.wrong.slice(0, 60);
    !k && a.given.length === 5 && (n.stars[S()] = Math.max(n.stars[S()], ee(a) - 2));
    de();
    re();
    j(o ? "ding" : "retry");
    o && Be(8);
  }
  function Ye() {
    if (W) return;
    const e = F();
    if (!(e.given.length <= e.i))
      if ((H(), e.i++, de(), re(), e.i === e.qs.length)) {
        const a = k ? ee(e) === e.qs.length : ee(e) >= 3;
        j(a ? "win" : "idea");
        a && Be(24);
      } else j("tap");
  }
  function ea() {
    const e = F(),
      a = ee(e),
      t = S(),
      i = a >= 3;
    let o, n, r, p, m;
    k
      ? ((o = a === e.qs.length ? "错题全答对啦！" : "练习完成"),
        (n = $().wrong.length
          ? "错题本里还有 " + $().wrong.length + " 题，随时可以再练。"
          : "错题本已经清空！"),
        (r = $().wrong.length ? "继续练错题" : "返回闯关"),
        (p = $().wrong.length ? () => ge() : () => I(t)))
      : ((o = i ? (t === 5 ? "成功登上黄金城！" : a === 5 ? "完美通关！" : "闯关成功！") : "再试一次吧！"),
        (n = i
          ? t === 5
            ? N[f.g] + "六关全部通过，已收集 " + _($()) + " 颗星！"
            : "下一站 · " + O[t + 1] + "，挑战" + fe[f.g][t + 1]
          : "再答对 " + (3 - a) + " 题就能过关了。"),
        (r = i ? (t === 5 ? "查看闯关地图" : "下一关") : "再挑战一次"),
        (p = i
          ? t === 5
            ? Se
            : () => {
                var v;
                return I(t + 1, ((v = $().runs[t + 1]) == null ? undefined : v.i) === 5);
              }
          : () => I(t, true)),
        (m = i ? C("again", "再玩本关", "reset", "ghost") : C("tips", "查看错题", "book", "ghost")));
    getById("panel").innerHTML = `<div class="summary ${!k && i ? "won" : ""}">${!k && i ? De(t) : ""}
 ${xe(k ? Math.round((a / e.qs.length) * 3) : Math.max(0, a - 2))}
 <h2>${o}</h2><strong>答对 ${a} / ${e.qs.length} 题${!k && i ? " · " + Me[t] + "勋章" : ""}</strong><p>${n}</p>
 <div>${m || ""}${C("continue", r)}</div></div>`;
    getById("continue").onclick = () => {
      j("page");
      p();
    };
    getById("again") && (getById("again").onclick = () => I(t, true));
    getById("tips") && (getById("tips").onclick = Ve);
  }
  function ae(e, a, t) {
    H();
    W || (Y = document.activeElement);
    W = e;
    getById("game").inert = true;
    getById("shade").hidden = false;
    document.body.classList.add("open");
    const i = getById("modal");
    i.className = e;
    i.innerHTML = `<div class="popHead"><h2 id="caption">${a}</h2><button id="close" aria-label="关闭">${u("close")}</button></div>${t}`;
    getById("close").onclick = z;
    i.scrollTop = 0;
    i.focus({
      preventScroll: true,
    });
    j(e === "hint" ? "idea" : "page");
  }
  function z() {
    W &&
      ((W = ""),
      (getById("shade").hidden = true),
      (getById("game").inert = false),
      document.body.classList.remove("open"),
      Y != null &&
        Y.isConnected &&
        Y.focus({
          preventScroll: true,
        }));
  }
  function Ze() {
    ae(
      "grades",
      "选择年级",
      `<div class="gradeList">${N.map((e, a) => {
        const t = _(f.books[a]);
        return `<button class="line ${a === f.g ? "selected" : ""}"><span><strong>${e}</strong><small>${Oe[a]}</small></span><span class="tally">${u("star")} ${t}/18</span>${u(a === f.g ? "check" : "arrow")}</button>`;
      }).join("")}</div>`,
    );
    selectAll(".gradeList button").forEach(
      (e, a) =>
        (e.onclick = () => {
          if (a === f.g && !k) {
            z();
            return;
          }
          f.g = a;
          I(S());
          j("tap");
        }),
    );
  }
  function Se() {
    const e = $();
    let a = O.map((t, i) => {
      const o = $e(i),
        n = e.runs[i],
        r = e.stars[i];
      return `<button class="island ${o ? (S() === i ? "current" : "") : "locked"}" data-node="${i}" aria-label="第${i + 1}关 ${t} ${fe[f.g][i]} ${o ? r + "星" : "待解锁"}">
  <span class="view">${je(i)}<b>${o ? i + 1 : u("lock")}</b></span>
  <span class="islandName">${t}</span><small>${fe[f.g][i]}</small>${r ? xe(r) : `<em>${o ? (n && n.i < 5 ? "继续闯关" : "开始挑战") : "待解锁"}</em>`}
  </button>`;
    }).join("");
    ae(
      "route",
      u("map") + " 闯关地图",
      `<div class="mapNote"><span>${N[f.g]} · 每关 5 题</span><span class="tally">${u("star")} ${_(e)} / 18</span></div>
 <div class="islands">${a}</div>
 <p class="desc">想玩哪一关就点哪一关。答对 3 题得一星，4 题得两星，满分得三星。</p>
 ${C("switch", "切换年级", "down", "ghost")}`,
    );
    getById("switch").onclick = Ze;
    selectAll("[data-node]").forEach(
      (t) =>
        (t.onclick = () => {
          const i = Number(t.dataset.node);
          if (!$e(i)) {
            ye("先通过第 " + i + " 关「" + O[i - 1] + "」");
            return;
          }
          const o = e.runs[i];
          if (i === S() && !k && o && o.i < 5) {
            z();
            return;
          }
          I(i, o && o.i >= 5);
          j("tap");
        }),
    );
  }
  function ne(e, a = false) {
    return `<i class="pearl ${e} ${a ? "cross" : ""}"></i>`;
  }
  function aa() {
    const e = U();
    if (!e) return;
    let a = "";
    f.g === 0 &&
      !e.more &&
      (a = `<div class="pearls">${
        e.op
          ? Array.from(
              {
                length: e.a,
              },
              (i, o) => ne("blue", o >= e.a - e.b),
            ).join("")
          : ne("blue").repeat(e.a) + ne("orange").repeat(e.b)
      }</div><p class="caption">${e.op ? "数数没被划掉的小珠子。" : "两种颜色的小珠子一共有几颗？"}</p>`);
    f.g === 1 &&
      e.op === 2 &&
      !e.more &&
      (a = `<div class="pearls grid" style="grid-template-columns:repeat(${e.b},1fr)">${ne("blue").repeat(e.a * e.b)}</div><p class="caption">每排 ${e.b} 颗，一共 ${e.a} 排。</p>`);
    ae(
      "hint",
      u("lamp") + " 小虎提示",
      `<div class="mini">${ke(e)}</div>${a}<p class="explain">${E(e.hint)}</p>${C("understand", "我来试试", "check")}`,
    );
    getById("understand").onclick = z;
  }
  function ge(e = null) {
    const a = e === null ? $().wrong.slice(0, 5) : [$().wrong[e]];
    a.length &&
      (z(),
      (k = {
        qs: a.map((t) => ({
          ...t,
          opts: ce(t.opts),
        })),
        given: [],
        i: 0,
      }),
      re(),
      j("tap"));
  }
  function Ve() {
    const e = $().wrong,
      a = e
        .map(
          (t, i) =>
            `<button class="line" data-miss="${i}"><span><span class="mini">${ke(t)}</span><small>${O[t.from]} · 上次选了 ${E(t.miss)}</small></span><b>重练 ${u("arrow")}</b></button>`,
        )
        .join("");
    ae(
      "notebook",
      u("book") + " " + N[f.g] + "错题本",
      a
        ? `<p class="desc">还有 ${e.length} 题待巩固，答对后自动移出。</p>
 ${C("revise", e.length > 5 ? "练习最近 5 题" : "练习全部错题", "go")}<div class="wrongs">${a}</div>`
        : `<div class="empty">${u("trophy")}<h3>还没有错题</h3><p>答错的题会收在这里，可以随时回来练。</p></div>${C("back", "返回闯关")}`,
    );
    getById("back") && (getById("back").onclick = z);
    getById("revise") && (getById("revise").onclick = () => ge());
    selectAll("[data-miss]").forEach((t, i) => (t.onclick = () => ge(i)));
  }
  getById("map").onclick = Se;
  getById("grade").onclick = Ze;
  getById("sound").onclick = () => {
    H();
    x && x.pause();
    f.sound = !f.sound;
    de();
    Ie();
    j("tap");
    ye(f.sound ? "音效已开启" : "音效已关闭，仍可点听题");
  };
  getById("shade").onclick = (e) => {
    e.target === getById("shade") && z();
  };
  document.addEventListener("keydown", (e) => {
    var a, t;
    if (W) {
      if ((e.key === "Escape" && z(), e.key === "Tab")) {
        const i = selectAll("#modal button"),
          o = i[0],
          n = i[i.length - 1];
        e.shiftKey && (document.activeElement === o || document.activeElement === getById("modal"))
          ? (e.preventDefault(), n.focus())
          : !e.shiftKey && document.activeElement === n && (e.preventDefault(), o.focus());
      }
      return;
    }
    if (!e.repeat) {
      if (/^[1-4abcd]$/i.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey) {
        let i = "abcd".indexOf(e.key.toLowerCase());
        (a = selectAll(".choice")[i === -1 ? Number(e.key) - 1 : i]) == null || a.click();
      }
      e.key === "Enter" &&
        document.activeElement.tagName !== "BUTTON" &&
        ((t = getById("next")) == null || t.click());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (H(), x && x.pause());
  });
  I(S());
})();
