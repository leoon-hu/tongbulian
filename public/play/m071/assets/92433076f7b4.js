(() => {
  const _e = {
      clear: "./audio/35f755cf7efe.mp3",
      correct: "./audio/504c6e9ef72e.mp3",
      land: "./audio/5da91260a960.mp3",
      move: "./audio/361be564f9e9.mp3",
      over: "./audio/990d61dcb405.mp3",
      rotate: "./audio/2e1c89211a28.mp3",
      start: "./audio/8b4aca3a5469.mp3",
      tap: "./audio/d5c02070a46e.mp3",
      win: "./audio/92bbde32c2ac.mp3",
      wrong: "./audio/dd90b50f4633.mp3",
    },
    W = (() => {
      const e = ["10以内加减", "20以内加减", "100以内加减", "乘法口诀", "表内除法", "四则混合"],
        t = [
          [6, "+", 3, [7, 8, 9]],
          [8, "+", 5, [11, 13, 14]],
          [43, "−", 17, [26, 36, 24]],
          [6, "×", 7, [36, 42, 48]],
          [56, "÷", 8, [7, 6, 8]],
          [36, "+", 27, [53, 62, 63]],
        ],
        o = (a) => Math.floor(Math.random() * a),
        n = (a) => [10, 20, 100][a] || 100;
      function r(a, d, c) {
        const p = Math.max(a, c),
          h = Math.min(a, c);
        if (d === "÷") return `想一想，${c}乘几等于${a}？`;
        if (d === "×")
          return h === 1
            ? "一个数乘1，大小会变吗？"
            : h === 2
              ? `试着把两个${p}加起来`
              : `先算${p}×${h - 1}，再加${p}`;
        if (d === "+") {
          const M = 10 - (p % 10);
          return M < 10 && h > M
            ? `从${h}里拿${M}给${p}凑成${p + M}`
            : h >= 10 && h % 10
              ? `先加${h - (h % 10)}，再加${h % 10}`
              : h >= 10
                ? `在${p}的基础上加${h / 10}个十`
                : `从${p}开始，向右走${h}格`;
        }
        return a === c
          ? `把${a}个全拿走，还剩几个？`
          : c >= 10 && c % 10
            ? `先减${c - (c % 10)}，再减${c % 10}`
            : c >= 10
              ? `从${a}里减去${c / 10}个十`
              : a % 10 === 0
                ? `想想${c}加几能得到${a}？`
                : a % 10 < c
                  ? `先减${a % 10}，再减${c - (a % 10)}`
                  : `从${a}开始，向左走${c}格`;
      }
      function l(a, d, c, p, h) {
        const M = d === "÷" || d === "×" ? 1 : 0,
          x = [1, -1, 2, -2];
        d === "×" ? ((h = 81), x.push(a, -a, c, -c)) : d === "÷" ? (h = 9) : h > 10 && x.push(10, -10);
        const O = [...new Set(x.map((Q) => p + Q).filter((Q) => Q >= M && Q <= h))],
          K = [O.splice(o(O.length), 1)[0]];
        K.push(O[o(O.length)]);
        K.splice(o(3), 0, p);
        return K;
      }
      function s(a, d, c, p, h) {
        const M = c === "+" ? d + p : c === "−" ? d - p : c === "×" ? d * p : d / p,
          x = h ? h.slice() : l(d, c, p, M, n(a));
        return {
          a: d,
          op: c,
          b: p,
          key: M,
          choices: x,
          hint: r(d, c, p),
        };
      }
      function u(a, d) {
        const c = a === 3 ? "×" : a === 4 ? "÷" : "+−×÷"[o(a === 5 ? 4 : 2)],
          p = n(a);
        let h = c === "+" ? 1 + o(p - 1) : c === "−" ? 2 + o(p - 1) : 1 + o(9);
        const M = c === "+" ? p - h : c === "−" ? h : 9;
        let x = 1 + o(M);
        if (d && d.op === c) {
          const O = (c === "÷" ? h * x : h) === d.a && x === d.b,
            K = (c === "+" || c === "×") && h === d.b && x === d.a;
          (O || K) && (M === 1 ? h-- : (x = (x % M) + 1));
        }
        return s(a, c === "÷" ? h * x : h, c, x);
      }
      return {
        modes: e,
        make: u,
        first: (a) => s(a, ...t[a]),
      };
    })(),
    $ = 8,
    P = 12,
    X = [4, 5, 6, 7, 8],
    Qe = [
      [
        [0, 0],
        [1, 0],
        [2, 0],
      ],
      [
        [0, 0],
        [0, 1],
        [1, 1],
      ],
      [
        [0, 0],
        [1, 0],
        [1, 1],
      ],
      [
        [0, 0],
        [1, 0],
        [2, 0],
        [0, 1],
        [2, 1],
      ],
      [
        [0, 1],
        [1, 1],
        [2, 1],
        [1, 0],
        [1, 2],
      ],
      [
        [0, 0],
        [1, 0],
        [2, 0],
        [1, 1],
        [2, 1],
      ],
      [
        [0, 2],
        [1, 2],
        [2, 2],
        [0, 0],
        [0, 1],
      ],
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [2, 1],
        [2, 2],
      ],
    ],
    Le = () => Array($).fill(0),
    G = (e) => Math.floor(Math.random() * e);
  function Ae(e = 1) {
    let t;
    e === 1 && (t = ["10000000", "11000003", "21000433", "22000444"]);
    e === 2 && (t = ["00000005", "33000115", "43000225", "44000255"]);
    e === 3 && (t = ["03000005", "33000055", "12000441", "11000411"]);
    e === 4 && (t = ["04000010", "44000011", "12000354", "22000334"]);
    e === 5 && (t = ["10000002", "11000332", "23000435", "33000445"]);
    return [
      ...Array.from(
        {
          length: P - 4,
        },
        Le,
      ),
      ...t.map((o) => [...o].map(Number)),
    ];
  }
  const Y = (e, t) => 1 + Math.max(...e.map((o) => o[t]));
  function Z(e, t) {
    let o = Qe[e],
      n = Y(o, 0);
    return {
      pts: o,
      color: t,
      x: Math.floor(($ - n) / 2),
      y: 0,
    };
  }
  function $e(e, t) {
    return {
      mode: e,
      calm: t,
      grid: Ae(),
      level: 1,
      score: 0,
      lines: 0,
      total: 0,
      solved: 0,
      first: 0,
      charge: 0,
      piece: Z(0, 5),
      next: Z(1, 3),
      q: W.first(e),
      bad: [],
      open: false,
      bag: [],
      end: "",
      played: false,
    };
  }
  function J(e, t, o, n = e.piece.pts) {
    return n.every(([r, l]) => t + r >= 0 && t + r < $ && o + l >= 0 && o + l < P && !e.grid[o + l][t + r]);
  }
  function le(e, t, o) {
    let n = e.piece;
    return J(e, n.x + t, n.y + o) ? ((n.x += t), (n.y += o), true) : false;
  }
  function qe(e) {
    const t = e.slice().sort(([o, n], [r, l]) => n - l || o - r);
    if (e.length > 3)
      for (const o of [1, 0])
        for (let n = 0; n < 3; n++) {
          const r = t.filter((l) => l[o] === n);
          if (r.length === 3) return r.concat(t.filter((l) => l[o] !== n));
        }
    return t;
  }
  function Ue(e) {
    let t = e.piece,
      o = Y(t.pts, 0),
      n = Y(t.pts, 1),
      r = t.pts.map(([u, a]) => [n - 1 - a, u]),
      l = Math.floor((o - 1) / 2) - Math.floor((n - 1) / 2),
      s = -l;
    for (let [u, a] of [
      [l, s],
      [l, 0],
      [0, 0],
      [-1, 0],
      [1, 0],
      [-2, 0],
      [2, 0],
      [0, -1],
      [0, -2],
      [-1, -1],
      [1, -1],
    ])
      if (J(e, t.x + u, t.y + a, r)) return ((t.x += u), (t.y += a), (t.pts = r), true);
    return false;
  }
  function de(e) {
    let { x: t, y: o } = e.piece;
    for (; J(e, t, o + 1);) o++;
    return o;
  }
  function Ce(e) {
    if (!e.bag.length) {
      e.bag = [0, 0, 0, 1, 2, 0, 1, 2, G(2) + 1];
      for (let n = 0; n < e.level + 1; n++) e.bag.push(3 + G(5));
    }
    let t = e.bag.splice(G(e.bag.length), 1)[0],
      o = ((e.piece.color + G(5)) % 6) + 1;
    return Z(t, o);
  }
  function Ve(e, t) {
    return e.open || e.end || !e.q.choices.includes(t) || e.bad.includes(t)
      ? false
      : ((e.played = true),
        t !== e.q.key
          ? (e.bad.push(t), false)
          : ((e.open = true),
            e.solved++,
            e.bad.length
              ? (e.score += 10)
              : (e.first++, (e.charge = Math.min(3, e.charge + 1)), (e.score += 20)),
            true));
  }
  function Ze(e) {
    return e.flatMap((t, o) => (t.every(Boolean) ? [o] : []));
  }
  function Ee(e, t) {
    t.length &&
      ((e.grid = [...t.map(Le), ...e.grid.filter((o, n) => !t.includes(n))]),
      (e.total += t.length),
      (e.score += 100 * t.length + 50 * (t.length - 1)),
      (e.lines = Math.min(e.lines + t.length, X[e.level - 1])),
      e.lines >= X[e.level - 1] && (e.end = e.level === X.length ? "win" : "stage"));
  }
  function ze(e) {
    if (((e.piece = e.next), !J(e, e.piece.x, 0))) {
      const o = [0, 1, 2, 3, 4, 5, 6, 7]
        .sort((n, r) => Math.abs(n - e.piece.x) - Math.abs(r - e.piece.x))
        .find((n) => J(e, n, 0));
      if (o === undefined) {
        e.end = "over";
        return;
      }
      e.piece.x = o;
    }
    e.next = Ce(e);
    e.q = W.make(e.mode, e.q);
    e.bad = [];
    e.open = false;
  }
  function et(e) {
    if (!e.open || e.end) return [];
    let t = e.piece;
    t.y = de(e);
    for (const [n, r] of t.pts) e.grid[t.y + r][t.x + n] = t.color;
    let o = Ze(e.grid);
    Ee(e, o);
    e.end || ze(e);
    return o;
  }
  function tt(e) {
    return e.end || e.charge !== 3 || !e.grid[P - 1].some(Boolean)
      ? false
      : ((e.charge = 0), Ee(e, [P - 1]), true);
  }
  function nt(e) {
    if (e.end !== "stage") return;
    const t = !e.open;
    e.level++;
    e.grid = Ae(e.level);
    e.lines = 0;
    e.end = "";
    e.bag = [];
    e.piece = Z(0, 5);
    t || ((e.q = W.make(e.mode, e.q)), (e.open = false), (e.bad = []));
    e.next = Ce(e);
  }
  const b = (e) => document.querySelector(e),
    C = b("#field"),
    Pe = C.getContext("2d"),
    U = b("#next"),
    Be = matchMedia("(prefers-reduced-motion: reduce)"),
    F = [
      [],
      ["#ffaecb", "#ff619e", "#f33778", "#af1f5f", "#ffdee4", "×", "#85113f"],
      ["#8ceaff", "#39b9ff", "#277bf3", "#2249bf", "#cefbff", "+", "#153c9e"],
      ["#a6ffeb", "#41ebc2", "#10c9a1", "#058b7d", "#e4fff5", "−", "#006552"],
      ["#e0b5ff", "#af79ff", "#8b4ded", "#5e31bd", "#f3eaff", "÷", "#4b218e"],
      ["#fff797", "#ffdd47", "#ffaf1c", "#e87a12", "#fffbd5", "+", "#783309"],
      ["#ffc183", "#ff905c", "#ff6443", "#ca3f26", "#fff1db", "×", "#972914"],
    ];
  function Ie(e, t, o, n, r, l) {
    l = Math.min(l, n / 2, r / 2);
    e.beginPath();
    e.moveTo(t + l, o);
    e.arcTo(t + n, o, t + n, o + r, l);
    e.arcTo(t + n, o + r, t, o + r, l);
    e.arcTo(t, o + r, t, o, l);
    e.arcTo(t, o, t + n, o, l);
    e.closePath();
  }
  function I(e, t, o, n, r, l, s) {
    Ie(e, t, o, n, r, l);
    e.fillStyle = s;
    e.fill();
  }
  function ae(e, t, o, n) {
    const r = e.createLinearGradient(0, t, 0, t + o);
    for (let l = 0; l < n.length; l++) r.addColorStop(l / (n.length - 1), n[l]);
    return r;
  }
  function oe(e, t, o, n, r, l) {
    e.beginPath();
    e.lineWidth = 0.225 * r;
    e.lineCap = "round";
    e.strokeStyle = l;
    const s = (u, a, d, c) => {
      e.moveTo(o + r * u, n + r * a);
      e.lineTo(o + r * d, n + r * c);
    };
    if (
      (t === "×"
        ? (s(-0.35, -0.35, 0.35, 0.35), s(-0.35, 0.35, 0.35, -0.35))
        : (s(-0.47, 0, 0.47, 0), t === "+" && s(0, -0.47, 0, 0.47)),
      e.stroke(),
      t === "÷")
    )
      for (const u of [-1, 1])
        (e.beginPath(), e.arc(o, n + u * 0.39 * r, r * 0.125, 0, Math.PI * 2), (e.fillStyle = l), e.fill());
  }
  function se(e, t, o, n, r, l = null) {
    let s = F[r],
      u = 0.026 * n;
    t += u;
    o += u;
    n -= 2 * u;
    const a = 0.223 * n;
    if (
      (I(e, t, o, n, n, a, s[3]),
      I(e, t, o, n, 0.912 * n, a, ae(e, o, n, [s[0], s[1], s[2]])),
      Ie(e, t + 0.026 * n, o + 0.023 * n, 0.947 * n, 0.863 * n, a * 0.86),
      (e.lineWidth = 0.033 * n),
      (e.strokeStyle = "#ffffff66"),
      e.stroke(),
      I(
        e,
        t + 0.073 * n,
        o + 0.097 * n,
        n * 0.854,
        n * 0.69,
        a * 0.75,
        ae(e, o, 0.88 * n, [s[0], s[1], s[2]]),
      ),
      I(e, t + 0.16 * n, o + 0.073 * n, 0.275 * n, 0.06 * n, n * 0.03, s[4]),
      I(e, t + 0.085 * n, o + 0.151 * n, 0.065 * n, 0.108 * n, n * 0.03, s[4]),
      I(e, t + 0.745 * n, o + 0.821 * n, 0.11 * n, 0.034 * n, n * 0.017, "#ffffff81"),
      l != null)
    ) {
      let d = l.toString();
      if (d === "*") ((e.fillStyle = s[4]), ue(e, t + 0.5 * n, o + 0.48 * n, 0.189 * n));
      else if (!/[0-9]/.test(d)) oe(e, d, t + 0.5 * n, o + 0.47 * n, 0.47 * n, s[6]);
      else {
        let c = d.length === 1 ? 0.66 : d.length === 2 ? 0.524 : 0.409;
        e.textAlign = "center";
        e.textBaseline = "alphabetic";
        e.font = "900 " + n * c + "px Arial, sans-serif";
        e.lineWidth = 0.015 * n;
        let p = o + n * 0.47 + (e.measureText(d).actualBoundingBoxAscent || n * c * 0.7) * 0.5;
        e.fillStyle = s[4];
        e.fillText(d, t + n * 0.5, p + n * 0.03);
        e.fillStyle = e.strokeStyle = s[6];
        e.strokeText(d, t + n * 0.5, p);
        e.fillText(d, t + n * 0.5, p);
      }
    } else
      n > 16 &&
        (oe(e, s[5], t + 0.5 * n, o + 0.502 * n, n * 0.39, "#ffffff52"),
        oe(e, s[5], t + 0.5 * n, o + 0.474 * n, n * 0.39, s[6] + "66"));
  }
  function ot() {
    const e = b("#dust"),
      t = e.getContext("2d"),
      o = e.getBoundingClientRect(),
      n = o.width,
      r = o.height,
      l = Math.min(1.5, devicePixelRatio || 1);
    e.width = Math.ceil(n * l);
    e.height = Math.ceil(r * l);
    t.scale(l, l);
    let s = 123461;
    const u = () => (s = Math.imul(s, 16807) >>> 0) / 4294967296;
    for (let a = 0; a < (n * r) / 2650; a++) {
      let d = n * u(),
        c = r * u(),
        p = 0.38 + u() ** 3 * 1.3;
      t.fillStyle = ["#9589ff", "#fff", "#86ccff", "#fcacee"][Math.floor(u() * 4)];
      t.globalAlpha = u() * 0.66 + 0.19;
      t.beginPath();
      t.arc(d, c, p, 0, 2 * Math.PI);
      t.fill();
    }
    for (let a = 0; a < (n * r) / 42e3; a++) {
      let d = n * u(),
        c = r * u(),
        p = 2.5 + u() * 4;
      t.fillStyle = t.shadowColor = ["#ffe9ac", "#a2adff", "#8eeaff", "#ffe7fc"][a % 4];
      t.shadowBlur = 10;
      t.globalAlpha = 0.6 + u() * 0.38;
      ue(t, d, c, p);
    }
  }
  function ue(e, t, o, n) {
    e.beginPath();
    e.moveTo(t, o - n * 1.32);
    e.quadraticCurveTo(t + n * 0.07, o - n * 0.1, t + n, o);
    e.quadraticCurveTo(t + n * 0.07, o + n * 0.1, t, o + n * 1.32);
    e.quadraticCurveTo(t - n * 0.07, o + n * 0.1, t - n, o);
    e.quadraticCurveTo(t - n * 0.07, o - n * 0.1, t, o - n * 1.32);
    e.fill();
  }
  function Ne() {
    const e = U.getContext("2d"),
      t = U.width,
      o = U.height,
      n = i.next,
      r = Y(n.pts, 0),
      l = Y(n.pts, 1),
      s = Math.min((t * 0.9) / r, (o * 0.96) / l, 86);
    e.clearRect(0, 0, t, o);
    for (const [u, a] of n.pts) se(e, (t - s * r) / 2 + s * u, (o - s * l) / 2 + s * a, s, n.color);
    U.setAttribute("aria-label", "下一块，" + n.pts.length + "格，宽" + r + "格，高" + l + "格");
  }
  let f = 0,
    R = null,
    T = null;
  function it(e, t, o) {
    if (Be.matches || t <= e.y) {
      o();
      return;
    }
    const n = {
      piece: e,
      dest: t,
      start: performance.now(),
      duration: Math.min(130, 66 + 9 * (t - e.y)),
      frac: 0,
    };
    T = n;
    const r = (l) => {
      if (T !== n) return;
      const s = Math.max(0, (l - n.start) / n.duration);
      if (s >= 1) {
        T = null;
        o();
        return;
      }
      n.frac = s * s;
      N();
      requestAnimationFrame(r);
    };
    requestAnimationFrame(r);
  }
  function rt(e, t, o) {
    let n = Math.min(o - t.y, 2.5);
    if (n < 0.05) return;
    let r = new Set();
    for (const [l, s] of qe(t.pts)) {
      if (r.has(l)) continue;
      r.add(l);
      let u = (o + s) * f;
      e.fillStyle = ae(e, u - n * f, n * f, [F[t.color][1] + "00", F[t.color][1] + "91"]);
      e.fillRect((l + t.x + 0.09) * f, u - n * f, 0.82 * f, n * f + 0.24 * f);
    }
  }
  const V = document.createElement("canvas");
  function pe() {
    const e = C.getBoundingClientRect();
    f = Math.max(16, Math.round((e.width / $) * Math.min(2.7, Math.max(devicePixelRatio || 1, 1.65))));
    V.width = C.width = $ * f;
    V.height = C.height = P * f;
    const t = V.getContext("2d");
    t.fillStyle = "#0e1034";
    t.fillRect(0, 0, f * $, f * P);
    for (let o = 0; o < P; o++)
      for (let n = 0; n < $; n++)
        I(
          t,
          (n + 0.018) * f,
          (o + 0.018) * f,
          f * 0.964,
          f * 0.964,
          f * 0.13,
          (n + o) % 2 ? "#1c1c4b" : "#1a1a47",
        );
    ot();
    N();
    Ne();
  }
  function lt(e, t, o) {
    const n = F[t.color],
      r = i.open ? "#78ffe3" : n[0];
    if (o === t.y) return;
    e.save();
    e.strokeStyle = r;
    e.lineWidth = 0.047 * f;
    e.lineCap = "round";
    e.setLineDash([f * 0.102, f * 0.116]);
    for (const [u, a] of t.pts) {
      let d = (t.x + u) * f,
        c = (o + a) * f;
      I(e, d + 0.072 * f, c + 0.069 * f, f * 0.856, f * 0.862, f * 0.165, r + "25");
      e.stroke();
    }
    e.setLineDash([]);
    let l = t.y + Y(t.pts, 1),
      s = o - l;
    if (s >= 2) {
      let u = (t.x + Y(t.pts, 0) / 2) * f;
      e.lineWidth = 0.068 * f;
      e.lineJoin = "round";
      for (let a = 0; a < 3; a++) {
        e.globalAlpha = 0.25 + a * 0.24;
        let d = (l + 0.52 + a * 0.28) * f;
        e.beginPath();
        e.moveTo(u - 0.21 * f, d);
        e.lineTo(u, d + 0.141 * f);
        e.lineTo(u + 0.21 * f, d);
        e.stroke();
      }
      for (let a = 1.8; a < s - 0.08; a += 0.4)
        ((e.fillStyle = r),
          (e.globalAlpha = 0.38),
          e.beginPath(),
          e.arc(u, (l + a) * f, 0.039 * f, 0, 7),
          e.fill());
    }
    e.restore();
  }
  function N() {
    if (!f) return;
    let e = Pe;
    e.drawImage(V, 0, 0);
    for (let t = 0; t < P; t++)
      for (let o = 0; o < $; o++) i.grid[t][o] && se(e, o * f, t * f, f, i.grid[t][o]);
    if (!i.end) {
      const t = i.piece,
        o = [i.q.a, i.q.op, i.q.b],
        n = de(i),
        r = T ? t.y + T.frac * (n - t.y) : t.y;
      T ? rt(e, t, r) : lt(e, t, n);
      e.save();
      e.shadowBlur = f * 0.32;
      e.shadowColor = F[t.color][2] + "aa";
      for (const [l, s] of t.pts)
        I(e, (l + t.x + 0.06) * f, (s + r + 0.06) * f, 0.88 * f, 0.88 * f, 0.16 * f, F[t.color][2]);
      e.restore();
      qe(t.pts).forEach(([l, s], u) => se(e, (t.x + l) * f, (r + s) * f, f, t.color, o[u] ?? "*"));
    }
    R && at();
  }
  function Re(e, t = false) {
    if (!e.length || Be.matches) return;
    const o = Array.from(
        {
          length: 34,
        },
        (l, s) => ({
          x: Math.random() * $,
          y: e[s % e.length] + 0.5,
          vx: Math.random() * 2.4 - 1.2,
          vy: -1.1 - Math.random() * 3.8,
          r: Math.random() * 0.11 + 0.04,
          c: F[(s % 6) + 1][0],
        }),
      ),
      n = {
        rows: e,
        rocket: t,
        particles: o,
        start: performance.now(),
        t: 0,
      };
    R = n;
    const r = (l) => {
      R === n &&
        ((n.t = Math.max(0, (l - n.start) / 625)), n.t > 1 ? (R = null) : requestAnimationFrame(r), N());
    };
    requestAnimationFrame(r);
  }
  function at() {
    const { t: e, rows: t, particles: o, rocket: n } = R,
      r = Pe;
    if ((r.save(), e < 0.55)) {
      let l = 1 - e / 0.55;
      r.globalAlpha = l;
      for (let s of t) {
        const u = (s + 0.5) * f;
        r.shadowBlur = 18;
        r.shadowColor = n ? "#ffab20" : "#41ffec";
        r.fillStyle = n ? "#ffec7e" : "#b6fff9";
        r.fillRect(0, u - l * f * 0.46, $ * f, l * f * 0.92);
        r.fillStyle = "#fff";
        r.fillRect(0, u - 0.105 * l * f, $ * f, 0.21 * l * f);
        r.shadowBlur = 0;
      }
    }
    r.globalAlpha = 1 - e;
    for (let l of o) {
      r.fillStyle = l.c;
      let s = (l.x + l.vx * e) * f,
        u = (l.y + l.vy * e + 3.2 * e * e) * f;
      ue(r, s, u, l.r * f);
    }
    r.restore();
  }
  const De = "sumdrop.space.v1",
    k = b("#modal"),
    ie = b("#modalbody");
  let m = {
    sound: true,
    records: {},
    wrongs: [],
    session: null,
  };
  var Te, Se;
  try {
    const e = JSON.parse(localStorage.getItem(De));
    ((Se = (Te = e == null ? undefined : e.session) == null ? undefined : Te.grid) == null
      ? undefined
      : Se.length) === P &&
      W.modes[e.session.mode] &&
      (m = e);
  } catch {}
  let i = m.session || $e(1, true),
    v = "",
    L = {},
    q = null,
    ge,
    j,
    ve = 0,
    fe = false;
  const z = () => m.records[i.mode] || 0;
  function S() {
    m.records[i.mode] = Math.max(z(), i.score);
    m.session = i;
    try {
      localStorage.setItem(De, JSON.stringify(m));
      fe = true;
    } catch {
      fe = false;
    }
  }
  const ce = new Map();
  function y(e) {
    if (m.sound && !(e === "move" && performance.now() - ve < 75)) {
      e === "move" && (ve = performance.now());
      try {
        let t = ce.get(e);
        t || ((t = new Audio(_e[e])), (t.volume = e === "move" ? 0.65 : 0.86), ce.set(e, t));
        t.paused || (t.currentTime = 0);
        t.play().catch(() => {});
      } catch {}
    }
  }
  function We() {
    b("#sound-icon").setAttribute("href", m.sound ? "#i-audio" : "#i-muted");
    const e = b('[data-action="sound"]');
    e.setAttribute("aria-label", m.sound ? "关闭音效" : "打开音效");
    e.setAttribute("aria-pressed", m.sound);
  }
  function st() {
    m.sound = !m.sound;
    We();
    S();
    m.sound ? y("tap") : ce.forEach((e) => e.pause());
  }
  function we(e, t = "ic") {
    return '<svg class="' + t + '" aria-hidden="true"><use href="#i-' + e + '"/></svg>';
  }
  function B(e, t) {
    b(e).textContent = t;
  }
  function E(e, t = 1130) {
    let o = b("#toast");
    clearTimeout(ge);
    o.textContent = e;
    o.hidden = !e;
    e && (ge = setTimeout(() => (o.hidden = true), t));
  }
  function he() {
    B("#score", i.score);
    b("#score").classList.toggle("large", i.score >= 1e4);
    B("#best", z());
    B("#level", i.level);
    B("#lines", i.lines);
    B("#target", X[i.level - 1]);
    b("#gauge").style.width = (i.lines / X[i.level - 1]) * 100 + "%";
    document.querySelectorAll(".meter i").forEach((t, o) => t.classList.toggle("hot", o < i.charge));
    const e = i.charge === 3;
    b("#boost").classList.toggle("ready", e);
    B("#fuelmsg", e ? "点击清除最底一行" : "首次答对充一格");
    B(".fuelname", e ? "发射火箭" : "火箭清底");
    b("#boost").setAttribute(
      "aria-label",
      e ? "发射火箭清除最底行" : "火箭能量 " + i.charge + " / 3。首次答对充一格",
    );
  }
  function Ye(e, t) {
    return [e.a, e.op, e.b, "=", t ? e.key : "?"]
      .map((o, n) => "<span" + (n === 4 ? ' class="result"' : "") + ">" + o + "</span>")
      .join("");
  }
  function Fe(e, t, o, n) {
    return e.choices
      .map(
        (r, l) =>
          '<button data-action="' +
          n +
          '" data-id="' +
          l +
          '" class="pick ' +
          (o && r === e.key ? "yes" : t.includes(r) ? "no" : "") +
          '" ' +
          (o || t.includes(r) ? "disabled" : "") +
          ">" +
          r +
          "</button>",
      )
      .join("");
  }
  function me() {
    const e = i.q;
    B("#mode", W.modes[i.mode]);
    B("#phase", i.open ? "方块已解锁" : "口算解锁");
    b("#problem").innerHTML = Ye(e, i.open);
    b("#problem").className =
      (i.open ? "unlocked " : "") + ((String(e.a) + e.b + (i.open ? e.key : "?")).length > 4 ? "tight" : "");
    b("#answers").innerHTML = Fe(e, i.bad, i.open, "answer");
    b("#answers").classList.toggle("solved", i.open);
    const t = b("#feedback");
    t.className = i.open ? "go" : i.bad.length ? "hint" : "";
    t.textContent = i.open
      ? i.calm
        ? "答对啦！摆好后点「速降」"
        : "答对啦！调整位置，点「速降」"
      : i.bad.length
        ? e.hint
        : i.calm
          ? "先答题，再摆好方块点速降"
          : "选出正确答案，方块就会下落";
  }
  function ne() {
    he();
    me();
    N();
    Ne();
  }
  const ye = (e) => [e.a, e.op, e.b].join("");
  function ft(e) {
    let t = ye(e);
    m.wrongs = [e, ...m.wrongs.filter((o) => ye(o) !== t)].slice(0, 80);
  }
  function He(e) {
    if (v || i.open || i.end || T) return;
    let t = i.q.choices[e];
    t == null ||
      i.bad.includes(t) ||
      (Ve(i, t)
        ? (y("correct"), E(""), i.charge === 3 && !i.bad.length && E("火箭已就绪！", 900), be())
        : (ft(i.q), y("wrong"), E("")),
      S(),
      me(),
      he(),
      N());
  }
  function be() {
    if ((clearTimeout(j), v || !i.open || i.calm || i.end)) return;
    const e = [885, 760, 635, 530, 445][i.level - 1];
    j = setTimeout(() => {
      v || i.end || !i.open || (le(i, 0, 1) ? (N(), be()) : Xe());
    }, e);
  }
  function Oe() {
    i.end && (clearTimeout(j), y(i.end === "over" ? "over" : "win"), A("end"));
  }
  function Xe() {
    clearTimeout(j);
    !T && it(i.piece, de(i), je);
  }
  function je() {
    const e = et(i);
    S();
    ne();
    Re(e);
    y(e.length ? "clear" : "land");
    e.length
      ? E((e.length > 1 ? "连消 " : "消除 ") + e.length + " 行   +" + (100 * e.length + 50 * (e.length - 1)))
      : E("");
    Oe();
  }
  function Ke() {
    if (!(v || i.end || T)) {
      if (i.charge < 3) {
        y("tap");
        E("首次答对充一格，满 3 格可清底", 1850);
        return;
      }
      if (!tt(i)) {
        E("最底行没有方块");
        return;
      }
      S();
      he();
      N();
      y("clear");
      E("火箭清底   +100");
      Re([P - 1], true);
      Oe();
    }
  }
  function H(e) {
    if (v || i.end || T) return;
    let t = false;
    if (e === "drop" || e === "step") {
      if (!i.open) {
        e === "drop" && (E("先答对这道口算题哦"), y("tap"));
        return;
      }
      if (e === "drop" || !le(i, 0, 1)) {
        Xe();
        return;
      }
      t = true;
    } else e === "rotate" ? (t = Ue(i)) : (t = le(i, e === "left" ? -1 : 1, 0));
    t && (y(e === "rotate" ? "rotate" : "move"), (i.played = true), N(), S());
  }
  function ke(e = i.mode, t = i.calm) {
    clearTimeout(j);
    R = null;
    T = null;
    i = $e(e, t);
    S();
    E("");
    ne();
    D();
    y("start");
  }
  function w(e, t, o = false) {
    return '<button class="act' + (o ? " gold" : "") + '" data-action="' + e + '">' + t + "</button>";
  }
  function Me() {
    return (
      '<div class="summary"><span><b>' +
      i.score +
      "</b>得分</span><span><b>" +
      i.total +
      "</b>消除行数</span><span><b>" +
      i.first +
      " / " +
      (i.solved + (i.bad.length && !i.open ? 1 : 0)) +
      "</b>首次答对</span></div>"
    );
  }
  function re() {
    return w("book", "错题重练 · " + m.wrongs.length);
  }
  function xe(e, t, o) {
    return (
      '<div class="options">' +
      t
        .map(
          (n, r) =>
            '<button class="select" aria-pressed="' +
            (r === o) +
            '" data-action="' +
            e +
            '" data-id="' +
            r +
            '">' +
            n +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function A(e, t = false) {
    if (T && ((T = null), je(), i.end)) return;
    clearTimeout(j);
    _();
    g = null;
    v = e;
    let o = "",
      n = "",
      r = "",
      l = "",
      s = true;
    if (e === "pause")
      ((o = "游戏暂停"),
        (n =
          Me() +
          "<p>" +
          W.modes[i.mode] +
          " · 第 " +
          i.level +
          " 关 · " +
          (i.calm ? "手动落块" : "自动下落") +
          '</p><p class="fine">本模式最高分 ' +
          z() +
          (fe ? "　进度已保存在本机" : "　浏览器未开启本地存储") +
          "</p>"),
        (r =
          w("resume", "继续游戏", true) +
          '<div class="pair">' +
          w("mode", "范围与速度") +
          re() +
          "</div>" +
          w("restart", "重新开始")));
    else if (e === "help")
      ((o = "怎么玩？"),
        (n =
          '<div class="steps"><div><span><strong>算一算</strong>　选出正确答案，方块就能动了。答错可以看提示再试，慢慢想。</span></div><div><span><strong>摆方块</strong>　左右拖动，轻点旋转，摆好了往下划就落下去。虚线框是落点，拼满一行就消除。</span></div><div><span><strong>给火箭充能</strong>　每题首次答对充一格。满三格点火箭，可清掉最底行。</span></div><div><span><strong>闯过五关</strong>　每关完成消行目标即可过关。顶部放不下新方块就结束。</span></div></div><p class="fine">点题目旁的范围可切换口算内容和下落方式。<br>键盘用 1、2、3 答题，← → 移动，↑ 旋转，空格速降，R 发射火箭，P 暂停。</p>'),
        (r = w("resume", "知道啦", true) + re()));
    else if (e === "mode")
      (t ||
        (L = {
          mode: i.mode,
          calm: i.calm,
        }),
        (o = "挑战设置"),
        (n =
          "<h3>口算范围</h3>" +
          xe("setMode", W.modes, L.mode) +
          "<h3>答对以后</h3>" +
          xe("setSpeed", ["自动下落", "手动落块"], +L.calm) +
          '<p class="fine">' +
          (L.calm ? "方块会等你摆好，按速降才落下。" : "答对后开始下落，过关后速度会加快。") +
          "</p>"),
        L.mode !== i.mode && i.played && (n += "<p><strong>切换口算范围会重新开局。</strong></p>"),
        (r = w("apply", L.mode !== i.mode ? "开始新挑战" : "确定", true)));
    else if (e === "restart")
      ((o = "重新开始？"),
        (n = "<p>本局将从第 1 关重新开始，最高分和错题会保留。</p>"),
        (r = w("reset", "重新开始", true) + w("resume", "继续本局")));
    else if (e === "end")
      ((s = false),
        (o =
          i.end === "stage"
            ? "第 " + i.level + " 关通过！"
            : i.end === "over"
              ? "方块堆到顶了"
              : "五关全部通过！"),
        (l = we(i.end === "over" ? "star" : "cup", "medal")),
        (n = Me() + "<p>本模式最高分 <strong>" + z() + "</strong></p>"),
        i.end === "stage" && (n += "<p>下一关的目标是消除 " + X[i.level] + " 行。</p>"),
        (r =
          (i.end === "stage"
            ? w("continue", "进入第 " + (i.level + 1) + " 关", true)
            : w("reset", "再来一局", true)) +
          '<div class="pair">' +
          re() +
          w("mode", "挑战设置") +
          "</div>"));
    else if (e === "book")
      ((o = "错题重练"),
        (n = m.wrongs.length
          ? "<p>还有 <strong>" +
            m.wrongs.length +
            '</strong> 道题，重新算一遍吧。</p><p class="fine">独立答对的题目会从错题本移除。<br>看过提示的题目，稍后会再出现。</p>'
          : "<p>暂时没有错题，继续挑战吧！</p>"),
        (r = (m.wrongs.length ? w("retry", "开始重练", true) : "") + w("resume", "返回游戏")));
    else if (e === "review") {
      o = "错题重练";
      let { q: a, bad: d, ok: c } = q;
      n =
        '<div class="eq">' +
        Ye(a, c) +
        '</div><div class="picks">' +
        Fe(a, d, c, "check") +
        '</div><p class="nudge">' +
        (c
          ? d.length
            ? "答对啦！稍后再独立试一次。"
            : "答对了！这道题已从错题本移除。"
          : d.length
            ? a.hint
            : "剩余 " + m.wrongs.length + " 题") +
        "</p>";
      r =
        (c && m.wrongs.length ? w("retry", "继续练习", true) : "") +
        w("resume", m.wrongs.length ? "返回游戏" : "全部订正，返回游戏", !m.wrongs.length);
    }
    let u = ie.scrollTop;
    ie.innerHTML =
      (s ? '<button class="close" data-action="resume" aria-label="关闭">' + we("close") + "</button>" : "") +
      l +
      '<h2 id="modtitle">' +
      o +
      "</h2>" +
      n +
      '<div class="actions">' +
      r +
      "</div>";
    k.open || (k.showModal ? k.showModal() : (k.setAttribute("open", ""), k.classList.add("legacy")));
    ie.scrollTop = t ? u : 0;
  }
  function D() {
    if (i.end) {
      A("end");
      return;
    }
    v = "";
    (k.open || k.hasAttribute("open")) && (k.close ? k.close() : k.removeAttribute("open"));
    be();
  }
  function Ge(e, t) {
    switch ((y("tap"), e)) {
      case "resume":
        D();
        break;
      case "restart":
      case "mode":
      case "book":
        A(e);
        break;
      case "reset":
        ke();
        break;
      case "setMode":
        L.mode = t;
        A("mode", true);
        break;
      case "setSpeed":
        L.calm = !!t;
        A("mode", true);
        break;
      case "apply":
        L.mode !== i.mode ? ke(L.mode, L.calm) : ((i.calm = L.calm), S(), me(), D());
        break;
      case "continue":
        nt(i);
        R = null;
        S();
        ne();
        D();
        y("start");
        E("第 " + i.level + " 关开始！");
        break;
      case "retry": {
        let o = m.wrongs[0],
          n = o.choices.slice();
        for (let r = 2; r > 0; r--) {
          let l = G(r + 1);
          [n[l], n[r]] = [n[r], n[l]];
        }
        q = {
          q: {
            ...o,
            choices: n,
          },
          bad: [],
          ok: false,
        };
        A("review");
        break;
      }
      case "check": {
        if (q.ok) return;
        let o = q.q.choices[t];
        if (o === q.q.key) {
          q.ok = true;
          let n = m.wrongs.shift();
          q.bad.length && m.wrongs.push(n);
          S();
          y("correct");
        } else (q.bad.push(o), y("wrong"));
        A("review", true);
        break;
      }
    }
  }
  let ee,
    g = null;
  function _() {
    clearTimeout(ee);
    ee = null;
  }
  function ct(e) {
    _();
    const t = () => {
      H(e);
      ee = setTimeout(t, 115);
    };
    ee = setTimeout(t, 345);
  }
  let te = null;
  document.addEventListener(
    "touchstart",
    (e) => {
      const t = e.target.closest("button[data-action]"),
        o = e.touches[0];
      te =
        t && !t.disabled && !t.closest(".ctrl") && e.touches.length === 1
          ? {
              b: t,
              x: o.clientX,
              y: o.clientY,
            }
          : null;
    },
    {
      passive: true,
    },
  );
  document.addEventListener("touchcancel", () => (te = null));
  document.addEventListener(
    "touchend",
    (e) => {
      const t = te;
      if (((te = null), !t || e.touches.length || !e.cancelable)) return;
      const o = e.changedTouches[0];
      Math.hypot(o.clientX - t.x, o.clientY - t.y) > 16 ||
        (t.b.contains(document.elementFromPoint(o.clientX, o.clientY)) && (e.preventDefault(), t.b.click()));
    },
    {
      passive: false,
    },
  );
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button[data-action]");
    if (!t || t.disabled) return;
    let o = t.dataset.action,
      n = Number(t.dataset.id);
    if (v) {
      k.contains(t) && Ge(o, n);
      return;
    }
    o === "answer"
      ? He(n)
      : ["pause", "help", "mode"].includes(o)
        ? (S(), y("tap"), A(o))
        : o === "sound"
          ? st()
          : o === "boost"
            ? Ke()
            : e.detail === 0 && H(o);
  });
  b(".ctrl").addEventListener("pointerdown", (e) => {
    let t = e.target.closest("button");
    if (!t || e.button !== 0 || !e.isPrimary || v) return;
    let o = t.dataset.action;
    t.setPointerCapture(e.pointerId);
    H(o);
    (o === "left" || o === "right") && ct(o);
  });
  for (let e of ["pointerup", "pointercancel", "lostpointercapture"]) document.addEventListener(e, _);
  C.addEventListener("pointerdown", (e) => {
    e.button !== 0 ||
      !e.isPrimary ||
      v ||
      i.end ||
      (C.setPointerCapture(e.pointerId),
      (g = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        drag: false,
        step: C.clientWidth / $,
        piece: i.piece,
      }));
  });
  C.addEventListener("pointermove", (e) => {
    if (!g || e.pointerId !== g.id || g.piece !== i.piece || v) return;
    let t = e.clientX - g.x;
    if (Math.abs(t) > g.step * 0.65) {
      let o = Math.round(t / g.step);
      g.drag = true;
      for (let n = 0; n < Math.abs(o); n++) H(o > 0 ? "right" : "left");
      g.x += o * g.step;
    }
  });
  C.addEventListener("pointercancel", () => (g = null));
  C.addEventListener("pointerup", (e) => {
    if (!g || e.pointerId !== g.id) return;
    let t = g;
    g = null;
    !(t.piece !== i.piece || v) &&
      (e.clientY - t.y > t.step * 1.05
        ? H("drop")
        : !t.drag && Math.abs(e.clientY - t.y) < t.step * 0.5 && H("rotate"));
  });
  k.addEventListener("cancel", (e) => {
    e.preventDefault();
    D();
  });
  k.addEventListener("click", (e) => {
    e.target === k && D();
  });
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    let t = e.key.toLowerCase(),
      o = Number(t) - 1;
    if (v) {
      v === "pause" && t === "p" && !e.repeat && D();
      v === "review" &&
        [0, 1, 2].includes(o) &&
        !e.repeat &&
        !q.ok &&
        !q.bad.includes(q.q.choices[o]) &&
        Ge("check", o);
      return;
    }
    let n = {
      arrowleft: "left",
      arrowright: "right",
      arrowdown: "step",
      arrowup: "rotate",
      " ": "drop",
    }[t];
    if (n) {
      if ((e.preventDefault(), e.repeat && (n === "drop" || n === "rotate"))) return;
      H(n);
      let r = b('[data-action="' + n + '"]');
      r && (r.classList.add("pushed"), setTimeout(() => r.classList.remove("pushed"), 110));
    } else
      e.repeat ||
        ([0, 1, 2].includes(o) && He(o),
        (t === "escape" || t === "p") && (e.preventDefault(), S(), A("pause")),
        t === "r" && Ke());
  });
  function Je() {
    _();
    g = null;
    S();
    !v && !i.end && i.open && A("pause");
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && Je();
  });
  window.addEventListener("pagehide", Je);
  window.addEventListener("blur", () => {
    _();
    g = null;
  });
  window.addEventListener("resize", pe);
  new ResizeObserver(pe).observe(C);
  We();
  S();
  ne();
  pe();
  i.end ? A("end") : i.played && A("pause");
})();
