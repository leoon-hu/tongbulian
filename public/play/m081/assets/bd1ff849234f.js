(() => {
  const { sin: O, cos: Ie, sqrt: $e, PI: He, abs: Ne, exp: ee, pow: Pt, min: x, max: h, floor: Be } = Math,
    bt = He * 2,
    j = (e, t = 0, a = 1) => x(a, h(t, e)),
    lt = (e, t = e) => {
      let a = document.createElement("canvas");
      a.width = e;
      a.height = t;
      return a;
    },
    Te = [],
    to = [
      [-0.49, -0.2, 0.42],
      [0.18, 0.26, -0.34],
      [0.58, 0.46, 0.29],
    ];
  function Nt(e, t, a = 0) {
    const i = e * e,
      o = (e - 2) * 0.5,
      n = e * 0.5,
      s = lt(e),
      r = s.getContext("2d"),
      l = r.createImageData(e, e),
      u = l.data,
      [v, c, $] = to[t],
      k = Ie(v),
      L = O(v),
      d = Ie(c + a),
      f = O(c + a),
      A = Ie($ + a * 0.046),
      Q = O($ + a * 0.046);
    let C = 117 + t,
      D = () => ((C ^= C << 13), (C ^= C >>> 17), (C ^= C << 5), (C >>> 0) / 4294967295);
    const M = 1 / o;
    for (let re = 0; re < e; re++) {
      const Y = (n - re - 0.5) / o;
      for (let K = 0; K < e; K++) {
        const N = (K + 0.5 - n) / o,
          z = N * N + Y * Y;
        if (z > 1 + M) continue;
        const H = $e(h(0, 1 - z)),
          de = 4 * (re * e + K);
        let y = k * N - L * Y,
          R = L * N + k * Y,
          ye = d * H + f * R;
        R = d * R - f * H;
        let ce = A * y + Q * ye,
          Qe = A * ye - Q * y,
          Ue = (Ne(ce) - 0.535 - 0.68 * R * R) * 0.91;
        const we = x(Ne(R), Ne(ce), Ne(Ue)),
          J = j((0.033 - we) / (M * 1.25) + 0.5),
          U = ee(-((we - 0.041) ** 2) * 7200);
        let Z = -N * 0.48 + Y * 0.8 + H * 0.39,
          Ce = N * 0.83 + Y * 0.45 - H * 0.06,
          q = 0.39 + 0.55 * h(0, Z) + 0.19 * h(0, Ce) + 0.21 * H + 0.085 * Y;
        const Me = Pt(1 - H, 3),
          X = Pt(h(0, -Y), 9);
        let W = Me * (0.1 + 0.9 * h(0, Y + 0.43));
        const Qt = Math.asin(j(R, -1, 1)),
          Lt = Qt * 37.5,
          St = Be(Lt + 0.5);
        let Ct = Math.atan2(ce, Qe) * h(0.1, $e(h(0, 1 - R * R))) * 33 + (St & 1) * 0.5,
          qe = Ct - Be(Ct + 0.5) + 0.09 * (D() - 0.5),
          et = Lt - St + 0.08 * (D() - 0.5);
        const Ut = qe * qe + et * et,
          Mt = j(1 - Ut * 4.75),
          Tt = D() - 0.5,
          qt = x(1, e / 235);
        let Et = (Mt - 0.48) * 0.15 + (et - 0.4 * qe) * Mt * 0.48 + Tt * 0.15;
        const At = (1 - J) * qt;
        q += Et * At - 0.14 * U;
        let It =
          ee(-10 * ((N + 0.46) ** 2 + (Y - 0.65) ** 2 + (H - 0.6) ** 2)) * 0.25 +
          h(0, Ce) ** 8 * 0.5 +
          0.22 * W;
        It *= 0.54 + h(0, Et * 5 + 0.55) * At;
        const eo = ee(-((we - 0.056) ** 2) * 19e3) * 0.09 * h(0, Z);
        let tt = It + eo,
          ot = 246 * q + 20,
          it = 105 * q ** 1.45 + 7,
          nt = 23 * q + 7,
          at = 9 + 17 * q + Tt * 9 + U * 4;
        ot = ot * (1 - J) + at * J;
        it = it * (1 - J) + at * J;
        nt = nt * (1 - J) + (at + 3) * J;
        u[de] = ot + 150 * tt + W * 75 + X * 60;
        u[de + 1] = it + 167 * tt + W * 120 + X * 29;
        u[de + 2] = nt + 185 * tt + W * 180 + X * 9;
        u[de + 3] = 255 * j(0.5 + (1 - z) / (M * 2));
      }
    }
    r.putImageData(l, 0, 0);
    return s;
  }
  function oo(e, t) {
    const a = h(220, x(436, Math.ceil((4 * t) / 8) * 8));
    (!Te[e] || Te[e].width !== a) && (Te[e] = Nt(a, e));
    return Te[e];
  }
  function pe(e, t, a, i, o, n) {
    const s = e.createLinearGradient(t, a, i, o);
    for (const [r, l] of n) s.addColorStop(r, l);
    return s;
  }
  function vt(e, t, a, i, o, n) {
    n = x(n, i / 2, o / 2);
    e.beginPath();
    e.moveTo(t + n, a);
    e.arcTo(t + i, a, t + i, a + o, n);
    e.arcTo(t + i, a + o, t, a + o, n);
    e.arcTo(t, a + o, t, a, n);
    e.arcTo(t, a, t + i, a, n);
    e.closePath();
  }
  function T(e, t, a, i, o, n, s = 0) {
    e.fillStyle = n;
    s ? (vt(e, t, a, i, o, s), e.fill()) : e.fillRect(t, a, i, o);
  }
  function le(e, t, a, i, o, n, s, r = 1) {
    e.lineWidth = s;
    e.strokeStyle = n;
    vt(e, t, a, i, o, r);
    e.stroke();
  }
  function F(e, t, a, i, o, n) {
    e.beginPath();
    e.ellipse(t, a, i, o, 0, 0, bt);
    e.fillStyle = n;
    e.fill();
  }
  function fe(e, t, a, i) {
    e.beginPath();
    e.moveTo(...t[0]);
    for (let o = 1; o < t.length; o++) e.lineTo(...t[o]);
    e.lineWidth = i;
    e.strokeStyle = a;
    e.stroke();
  }
  function io(e, t) {
    const a = pe(e, -72, 0, 72, 0, [
        [0, "#060e20"],
        [0.07, "#48658b"],
        [0.09, "#29446a"],
        [0.29, "#152d4c"],
        [0.76, "#091a37"],
        [0.94, "#284565"],
        [1, "#060b1a"],
      ]),
      i = pe(e, 0, 0, 0, 368, [
        [0, "#fbfeff"],
        [0.027, "#7493ae"],
        [0.06, "#203654"],
        [0.34, "#587699"],
        [0.68, "#233858"],
        [0.92, "#111c37"],
        [1, "#7391b5"],
      ]);
    e.lineCap = "round";
    e.lineJoin = "round";
    F(e, 1, t, 148, 12, "#040b2380");
    F(e, 1, t, 104, 7, "#020818aa");
    T(e, -51, 194, 102, t - 196, a, 3);
    T(e, -72, 359, 144, h(20, t - 359), a, 8);
    T(e, -64, 368, 4, t - 382, "#5184c988");
    T(e, 57, 367, 3, t - 380, "#527bb460");
    T(e, -71, t - 17, 142, 17, "#040d1b", 4);
    for (let n of [-1, 1]) {
      let s = [
        [0, 339],
        [n * 238, 350],
      ];
      fe(e, s, "#071022", 28);
      fe(
        e,
        [
          [n * 22, 338],
          [n * 227, 343],
        ],
        "#446082",
        7,
      );
      fe(
        e,
        [
          [n * 35, 356],
          [n * 247, 295],
        ],
        "#071224",
        17,
      );
      fe(
        e,
        [
          [n * 35, 352],
          [n * 247, 291],
        ],
        "#445972",
        5,
      );
    }
    e.shadowColor = "#000917bb";
    e.shadowBlur = 9;
    e.shadowOffsetY = 5;
    le(e, -310, 8, 620, 354, "#04122b", 18, 6);
    e.shadowBlur = 0;
    e.shadowOffsetY = 0;
    T(
      e,
      -304,
      13,
      608,
      342,
      pe(e, -235, 0, 91, 358, [
        [0, "#91c9ff86"],
        [0.25, "#649adc68"],
        [0.65, "#38659875"],
        [1, "#7dc1f561"],
      ]),
      5,
    );
    le(e, -310, 7, 620, 354, i, 13, 6);
    le(e, -316, 2, 632, 367, "#9ebdcc", 2, 5);
    le(e, -300, 17, 600, 330, "#1e3045", 5);
    e.save();
    vt(e, -302, 13, 604, 342, 4);
    e.clip();
    for (const n of [-346, -292, -201, 213, 274, 323])
      ((e.lineCap = "butt"),
        fe(
          e,
          [
            [n, 0],
            [n - 240, 370],
          ],
          "#d5eeff12",
          n === -201 ? 75 : 23,
        ));
    for (let n of [-1, 1]) {
      const s = e.createRadialGradient(n * 306, 40, 2, n * 302, 40, 230);
      s.addColorStop(0, "#aff0ff70");
      s.addColorStop(1, "#9cbaff00");
      T(e, -316, 0, 632, 366, s);
      for (let r = 0; r < 7; r++) {
        let l = n * (282 - r * 22),
          u = 72 + r * 5;
        e.save();
        e.translate(l, u);
        e.rotate(n * -0.24);
        e.shadowColor = "white";
        e.shadowBlur = 9;
        T(e, -7, -2, 14, 4, "#ffffff56", 2);
        e.restore();
      }
    }
    e.restore();
    le(e, -290, 26, 580, 315, "#f2fbff", 9, 2);
    le(e, -104, 143, 208, 156, "#10203540", 16, 1);
    le(e, -104, 141, 208, 156, "#f6fcff", 12, 1);
    for (let n of [-307, 307])
      for (let s of [10, 91, 245, 332]) (F(e, n, s, 5, 5, "#041026"), F(e, n - 1, s - 1, 3, 3, "#bbd0e4"));
    for (let n of [-251, 251])
      for (let s of [48, 314])
        (T(e, n - 9, s - 8, 18, 16, "#162d4c89", 3),
          F(e, n, s, 5.5, 5.5, "#cedcf8"),
          F(e, n, s, 2.5, 2.5, "#47556e"));
    const o = pe(e, 0, 338, 0, 379, [
      [0, "#537cbb"],
      [0.13, "#224e9d"],
      [0.64, "#102c62"],
      [0.82, "#0b1c41"],
      [1, "#060f29"],
    ]);
    T(e, -322, 340, 644, 37, o, 8);
    for (let n of [-305, 305])
      T(
        e,
        n - 16,
        296,
        32,
        74,
        pe(e, n - 16, 0, n + 16, 0, [
          [0, "#122c68"],
          [0.22, "#2a5094"],
          [1, "#0e2346"],
        ]),
        5,
      );
    for (let n of [-268, -140, 140, 268])
      (T(e, n, 341, 2, 33, "#091a36"), T(e, n + 2, 341, 2, 29, "#9bb8ea59"));
    T(e, -35, 276, 70, 73, "#1a2335", 4);
    T(e, -32, 279, 64, 63, "#a92c0e", 3);
    T(e, -31, 281, 62, 8, "#fe6e24");
    for (const n of [-24, 24])
      for (const s of [287, 333]) (F(e, n, s, 3.5, 3.5, "#541a14"), F(e, n, s - 1, 2, 2, "#ffc996"));
    fe(
      e,
      [
        [-24, 332],
        [-74, 308],
      ],
      "#c13610",
      9,
    );
    fe(
      e,
      [
        [24, 332],
        [74, 308],
      ],
      "#c13610",
      9,
    );
  }
  const Pe = 12,
    st = [3, 43, 67, 92, 116, 139, 159, 178],
    no = [94, 87, 77, 61, 52, 50, 51, 53];
  function ao(e, t, a) {
    let i = [];
    for (let o = 0; o < st.length; o++) {
      const n = o / (st.length - 1),
        s = st[o],
        r = [];
      let l = e * x(1, n * 1.65);
      for (let u = 0; u < Pe; u++) {
        const v = ((u + (o % 2) * 0.5) * bt) / Pe,
          c = Ie(v),
          $ = O(v);
        let k = no[o] + l * (9 + 9 * n) + n * O(u * 2.6 + o * 0.7) * 2;
        const L = k * c + t * n * n + l * 5 * c * $,
          d = s - $ * k * 0.135 + l * (n * 19 + 7 * O(n * He)) + a * $ * n;
        r.push([L, d, $]);
      }
      i.push(r);
    }
    return i;
  }
  function so(e, t, a) {
    e.lineCap = "round";
    e.lineJoin = "round";
    let i = [];
    for (let n = 1; n < t.length; n++)
      for (let s = 0; s < Pe; s++) {
        let r = t[n][s];
        for (let l of [0, n % 2 ? 1 : -1]) {
          let u = t[n - 1][(s + l + Pe) % Pe];
          r[2] + u[2] >= 0 === a && i.push([r, u]);
        }
      }
    function o(n, s, r) {
      e.beginPath();
      for (let [[l, u], [v, c]] of i) (e.moveTo(l, u + r), e.lineTo(v, c + r));
      e.lineWidth = s;
      e.strokeStyle = n;
      e.stroke();
    }
    o("#0d193580", a ? 5.1 : 4.6, 1);
    o(a ? "#d7e3ec" : "#97acc3", a ? 3.65 : 3.2, 0);
    o(a ? "#ffffff" : "#d1e0f0", a ? 1.72 : 1.27, -0.62);
    for (let n of t)
      for (let [s, r, l] of n) l >= 0 === a && F(e, s, r, 2.5, 2.55, a ? "#f6ffff" : "#bccddd");
  }
  function ro(e, t) {
    e.lineCap = "round";
    const a = pe(e, -99, 0, 99, 0, [
      [0, "#ff7f25"],
      [0.12, "#ff4504"],
      [0.5, "#f73202"],
      [0.83, "#fe4c07"],
      [1, "#ff8922"],
    ]);
    for (let [i, o, n] of [
      [16, 2, "#56170b"],
      [14, 1, "#b52608"],
      [11, 0, a],
      [4, -3, "#ff973c"],
      [1.55, -4.4, "#ffdc8e"],
    ])
      (e.beginPath(),
        e.ellipse(0, o, 96, 14, 0, t ? He : 0, t ? bt : He),
        (e.lineWidth = i),
        (e.strokeStyle = n),
        e.stroke());
  }
  const Ee = document.getElementById("court"),
    g = Ee.getContext("2d"),
    E = document.getElementById("field"),
    ae = [...document.querySelectorAll(".answer")],
    co = window.matchMedia("(prefers-reduced-motion: reduce)");
  let be = {},
    Ye,
    Wt = [],
    w = null,
    Le = null;
  let ht = 0;
  function Ht() {
    const e = E.clientWidth,
      t = E.clientHeight;
    if (e < 10 || t < 30) return;
    const a = x(2.3, window.devicePixelRatio || 1.5, $e(5e6 / (e * t)));
    Ee.width = Math.round(e * a);
    Ee.height = Math.round(t * a);
    g.setTransform(a, 0, 0, a, 0, 0);
    const i = document.getElementById("hud").getBoundingClientRect().bottom - E.getBoundingClientRect().top,
      o = t * (e / t < 0.81 ? 0.578 : 0.601),
      n = e / 2,
      s = o - i,
      r = x(s / 552, e / 917),
      l = i + (s - 492 * r) * 0.42,
      u = l + 303 * r,
      v = 96 * r,
      c = x(t * 0.112, e * 0.138, 157),
      $ = x(e * 0.321, 3.05 * c),
      k = t * 0.83,
      L = (k - c + o) * 0.5 + t * 0.004;
    be = {
      w: e,
      h: t,
      dpr: a,
      y0: i,
      ground: o,
      cx: n,
      scale: r,
      cy: u,
      top: l,
      rim: v,
      radius: c,
      dist: $,
      slotY: k,
      guideY: L,
    };
    E.style.setProperty("--guide", L + "px");
    E.style.setProperty("--ringY", u - v * 1.04 + "px");
    E.style.setProperty("--floor", o + "px");
    E.style.setProperty("--size", c * 2 + "px");
    ae.forEach((f, A) => {
      f.style.left = n + (A - 1) * $ + "px";
      f.style.top = k + "px";
    });
    Ye = lt(Ee.width, Ee.height);
    const d = Ye.getContext("2d");
    d.setTransform(a, 0, 0, a, 0, 0);
    d.save();
    d.translate(n, l);
    d.scale(r, r);
    s > 20 && io(d, (o - l + 5) / r);
    d.restore();
    Wt = ae.map((f, A) => {
      let Q = oo(A, c),
        C = Q.width,
        D = lt(C),
        M = D.getContext("2d");
      M.translate(0, C);
      M.scale(1, -1);
      M.drawImage(Q, 0, 0);
      M.setTransform(1, 0, 0, 1, 0, 0);
      M.globalCompositeOperation = "destination-in";
      T(
        M,
        0,
        0,
        C,
        C,
        pe(M, 0, 0, 0, C, [
          [0, "#0009"],
          [0.42, "#0002"],
          [0.71, "#0000"],
        ]),
      );
      return D;
    });
    V(performance.now());
  }
  function Ft(e, t, a, i = 0, o = 1) {
    let n = a * (1.33 + 0.14 * i),
      s = a * (0.238 + 0.063 * i);
    g.save();
    g.translate(e, t);
    g.scale(n, s);
    g.globalAlpha *= o;
    let r = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    r.addColorStop(0, "#210d03ed");
    r.addColorStop(0.27, "#381605c9");
    r.addColorStop(0.56, "#3a130671");
    r.addColorStop(1, "#27120100");
    F(g, 0, 0, 1, 1, r);
    g.restore();
  }
  function Ot(e, t, a, i, o = null, n = 1) {
    if (a <= 0) return;
    const r = o !== null ? Nt(h(40, x(178, Math.round(a * 2.5))), i, o) : Te[i];
    g.save();
    g.globalAlpha = j(n);
    g.drawImage(r, e - a, t - a, 2 * a, 2 * a);
    g.restore();
  }
  function Bt(e, t, a, i, o = 1) {
    const { slotY: n, radius: s } = be,
      r = n + s * 0.976,
      l = (n - a) / s;
    g.save();
    g.globalAlpha = 0.56 * o;
    g.drawImage(Wt[e], t - i, r - 3, i * 2, i * 1.58);
    g.restore();
    Ft(t, r, s, l, o * h(0.25, 1 - l * 0.3));
    Ot(t, a, i, e, null, o);
  }
  function lo(e, t) {
    const { cx: a, cy: i, scale: o, rim: n, radius: s, dist: r, slotY: l, y0: u, ground: v, h: c, w: $ } = be,
      k = e.i,
      L = e.side,
      d = 0.91,
      f = j(t / d),
      A = s / (n * 0.51),
      Q = a + r * e.offset,
      C = l - s * e.rise,
      D = a + n * (e.ok ? e.aim : 0.86 * L),
      M = i - (e.ok ? 0 : 0.5 * n),
      re = h(22, x(i - u - n * 0.87, c * 0.098)),
      Y = ($e(h(6, C - M + re)) + $e(re * A)) ** 2,
      K = 1 + (A - 1) * f;
    let N = (Q * (1 - f) + D * A * f) / K,
      z = (C * (1 - f) + M * A * f - Y * f * (1 - f)) / K,
      H = s / K,
      de = e.ok && f > 0.94 && z + H > i - n * 0.16;
    const y = t - d;
    let R = 0,
      ye = 0,
      ce = 0;
    if (y >= 0) {
      const we = (M - C + Y) / (A * d),
        J = (D - Q) / (A * d),
        U = e.ok ? h(we * 0.81, 180 * o) : -x(we * 0.62, 285 * o),
        Z = (e.ok ? 1410 : 1730) * o,
        Ce = v + (e.ok ? 26 : 100) * o - H,
        q = ($e(U * U + 2 * Z * (Ce - M)) - U) / Z,
        Me = y - q;
      if (((N = D + (e.ok ? J * 0.78 : L * o * 470) * y), (H *= 1 + (e.ok ? 0.05 : 0.35) * y), Me <= 0))
        z = M + U * y + 0.5 * Z * y * y;
      else {
        let X = Me,
          W = (U + Z * q) * 0.54;
        for (; X > (2 * W) / Z && W > 15;) ((X -= (2 * W) / Z), (W *= 0.59));
        z = Ce + o * 32 * Me + (W <= 15 ? 0 : -X * W + 0.5 * Z * X * X);
        !e.bounce && t < 1.84 && ((e.bounce = true), Se("bounce"));
      }
      e.ok
        ? ((de = z - H < i + 204 * o),
          (ye = O(j(y / 0.43) * He) * 1.19),
          (R = L * (O(y * 17) * ee(-y * 4) * 33 + 10 * ye)),
          (ce = O(y * 19) * ee(-y * 5) * 12))
        : ((R = L * 17 * O(y * 23) * ee(-y * 7)), (ce = O(y * 28) * ee(-y * 8) * 10));
    }
    const Qe = x(1.32, t),
      Ue = v + ((l + s - v) * (1 - f)) / K + h(0, y) * o * (e.ok ? 52 : 155);
    Ft(N, Ue, H, 1, 0.38 * j((1.9 - t) * 3));
    return {
      x: N,
      y: z,
      r: H,
      back: de,
      drift: R,
      pulse: ye,
      depth: ce,
      wobble: y > 0 && !e.ok ? Ie(y * 73) * ee(-11 * y) * 6 : 0,
      spin: Qe * 6.37 + h(0, t - 1.32) * 6,
      fade: j((1.94 - t) * 3.3),
    };
  }
  function V(e) {
    const { w: t, h: a, cx: i, cy: o, scale: n, radius: s, slotY: r, dist: l } = be;
    if (!Ye || n <= 0) return;
    g.clearRect(0, 0, t, a);
    g.drawImage(Ye, 0, 0, t, a);
    let u = Le,
      v = u ? (e - u.start) * 0.001 : 0;
    const c = u ? lo(u, v) : null;
    let $ = ao(
      (c == null ? undefined : c.pulse) || 0,
      (c == null ? undefined : c.drift) || 0,
      (c == null ? undefined : c.depth) || 0,
    );
    function k(d) {
      g.save();
      g.translate(i, o);
      g.scale(n, n);
      g.translate(0, (c == null ? undefined : c.wobble) || 0);
      so(g, $, d);
      ro(g, d);
      g.restore();
    }
    function L() {
      Ot(c.x, c.y, c.r, u.i, c.spin, c.fade);
    }
    k(false);
    c != null && c.back && L();
    k(true);
    for (let d = 0; d < 3; d++) {
      if ((u && d === u.i) || (w && d === w.i)) continue;
      let f = i + (d - 1) * l;
      Bt(d, f, r, s);
      u && F(g, f, r, s * 0.996, s * 0.996, "#07112450");
    }
    if (w) {
      let { dx: d, dy: f, i: A } = w;
      Bt(A, i + (A - 1) * l + d, r + f, s);
    }
    c && !c.back && L();
  }
  function Dt(e) {
    const t = Le;
    if (!t) return;
    const a = (e - t.start) * 0.001;
    if ((a >= 0.91 && !t.hit && ((t.hit = true), Kt(t.ok)), V(e), a > 1.94)) {
      Le = null;
      zt();
      V(performance.now());
      return;
    }
    ht = requestAnimationFrame(Dt);
  }
  function fo(e, t, a, i) {
    const { radius: o, dist: n } = be,
      s = performance.now();
    Le = {
      i: e,
      ok: t,
      hit: false,
      side: e === 1 ? (Math.random() < 0.5 ? -1 : 1) : e - 1,
      aim: j(a / o, -1, 1) * 0.14,
      offset: e - 1 + a / n,
      rise: -i / o,
      start: s,
    };
    co.matches ? ((Le = null), Kt(t), zt(), V(s)) : (Se("throw"), (ht = requestAnimationFrame(Dt)));
  }
  function me() {
    if (!w) return;
    const e = ae[w.i];
    e.style.removeProperty("--dx");
    e.style.removeProperty("--dy");
    e.classList.remove("holding");
    w = null;
    E.classList.remove("grip");
  }
  function uo() {
    cancelAnimationFrame(ht);
    Le = null;
    me();
    Ye && V(performance.now());
  }
  function po() {
    ae.forEach((t, a) => {
      t.addEventListener("pointerdown", (o) => {
        !kt() ||
          w ||
          o.button > 0 ||
          !o.isPrimary ||
          (t.setPointerCapture(o.pointerId),
          (w = {
            i: a,
            x: o.clientX,
            y: o.clientY,
            id: o.pointerId,
            dx: 0,
            dy: -6,
          }),
          E.classList.add("grip"),
          t.classList.add("holding"),
          t.style.setProperty("--dy", "-6px"),
          V(performance.now()));
      });
      t.addEventListener("pointermove", (o) => {
        if (!w || o.pointerId !== w.id) return;
        const { radius: n, dist: s } = be;
        w.dx = j((o.clientX - w.x) * 0.54, -s * 0.55, s * 0.55);
        w.dy = j((o.clientY - w.y) * 0.53, -n * 1.4, 0);
        t.style.setProperty("--dx", w.dx + "px");
        t.style.setProperty("--dy", w.dy + "px");
        V(performance.now());
      });
      t.addEventListener("pointerup", (o) => {
        if (!w || o.pointerId !== w.id) return;
        const { dx: n, dy: s, x: r, y: l } = w,
          u = o.clientY - l < -13 || Math.hypot(o.clientX - r, o.clientY - l) < h(22, be.radius * 0.45);
        me();
        t.dataset.time = String(performance.now());
        u ? mt(a, n, s) : V(performance.now());
      });
      function i(o) {
        w && w.id === o.pointerId && (me(), V(performance.now()));
      }
      t.addEventListener("pointercancel", i);
      t.addEventListener("lostpointercapture", i);
      t.addEventListener("click", (o) => {
        (o.detail === 0 || !t.dataset.time || performance.now() - Number(t.dataset.time) > 650) &&
          mt(a, 0, 0);
      });
    });
    let e = () => {
      me();
      Ht();
    };
    window.addEventListener("resize", e);
    window.ResizeObserver && new ResizeObserver(e).observe(E);
    Ht();
  }
  const ve = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"],
    gt = [
      "20 以内加减法",
      "百以内加减与乘除口诀",
      "三位数加减和一位数乘除",
      "两位数乘除和混合运算",
      "小数加减乘除",
      "分数乘除与小数运算",
    ],
    te = ["+", "−", "×", "÷"],
    ft = ["add", "sub", "mul", "div"],
    p = (e, t) => Be(Math.random() * (t - e + 1)) + e,
    Yt = (e) => e[p(0, e.length - 1)];
  function Ge(e) {
    e = e.slice();
    for (let t = e.length - 1; t; t--) {
      const a = p(0, t);
      [e[t], e[a]] = [e[a], e[t]];
    }
    return e;
  }
  const De = (e) => Math.round(e * 100) / 100,
    We = (e, t, a) => De([e + a, e - a, e * a, e / a][t]),
    ie = (e) =>
      e.a +
      " " +
      te[e.op] +
      " " +
      (String(e.b).includes("/") ? "(" + e.b + ")" : e.b) +
      (e.more ? " " + te[e.more[0]] + " " + e.more[1] : "");
  function mo(e) {
    function t(a) {
      let i = String(a);
      if (i.includes("/")) {
        const [o, n] = i.split("/");
        i = `<span class="fraction"><span>${o}</span><span>${n}</span></span>`;
      }
      return i;
    }
    return t(e.a) + " " + te[e.op] + " " + t(e.b) + (e.more ? " " + te[e.more[0]] + " " + e.more[1] : "");
  }
  function Fe(e) {
    const t = [];
    e >= 100 && (t.push(e - (e % 100)), (e %= 100), e && e < 10 && t.push(0));
    (e || !t.length) && t.push(t.length && e >= 10 && e < 20 ? "t" + (e - 10) : e);
    return t.map(String);
  }
  function rt(e) {
    const t = String(e);
    if (t.includes("/")) {
      let [a, i] = t.split("/");
      return [...Fe(+i), "frac", ...Fe(+a)];
    }
    if (t.includes(".")) {
      let [a, i] = t.split(".");
      return [...Fe(+a), "dot", ...i];
    }
    return Fe(+t);
  }
  function dt(e) {
    return [...rt(e.a), ft[e.op], ...rt(e.b), ...(e.more ? [ft[e.more[0]], ...rt(e.more[1])] : []), "ask"];
  }
  function bo(e, t, a) {
    var L;
    let i,
      o,
      n,
      s,
      r,
      l = null,
      u = false;
    if (e === 0)
      ((n = t % 2),
        a
          ? ((i = 8), (o = 5), (n = 0))
          : n
            ? ((i = p(6, 20)), (o = p(1, i)))
            : ((i = p(2, 15)), (o = p(1, 20 - i))),
        n === 1 && o > 10
          ? (r = "先从 " + i + " 减去 10，再减去 " + (o - 10) + "。")
          : n === 0 && i < 10 && i + o > 10
            ? (r = `${i} 先加 ${10 - i} 凑成 10，再加 ${i + o - 10}。`)
            : n === 1 && i > 10 && i - o < 10 && o <= 10
              ? (r = `从 10 里减去 ${x(10, o)}${o > 10 ? "，还要从剩下的 " + (i - 10) + " 里减去 " + (o - 10) : "，再加回 " + (i - 10)}。`)
              : (r = n ? `从 ${i} 开始往回数 ${o} 个数。` : `从 ${i} 开始往后数 ${o} 个数。`));
    else if (e === 1)
      ((n = t % 4),
        n === 0 && ((i = p(11, 79)), (o = p(11, 100 - i))),
        n === 1 && ((i = p(30, 99)), (o = p(11, i - 1))),
        n === 2 && ((i = p(2, 9)), (o = p(2, 9))),
        n === 3 && ((o = p(2, 9)), (i = p(2, 9) * o)));
    else if (e === 2)
      ((n = t % 4),
        n === 0 && ((i = p(101, 849)), (o = p(36, 999 - i))),
        n === 1 && ((i = p(141, 999)), (o = p(28, i - 13))),
        n === 2 && ((i = p(12, 98)), (o = p(2, 9))),
        n === 3 && ((o = p(2, 9)), (i = p(11, 59) * o)));
    else if (e === 3) {
      if (
        (t % 3 === 0 && ((n = 2), (i = p(11, 39)), (o = p(11, 24))),
        t % 3 === 1 && ((n = 3), (o = p(11, 39)), (i = p(3, 21) * o)),
        t % 3 === 2)
      ) {
        n = Yt([2, 3]);
        o = p(3, 9);
        i = n === 2 ? p(6, 18) : o * p(6, 28);
        const d = We(i, n, o);
        l = [p(0, 1), p(2, x(24, d - 1))];
        s = We(d, ...l);
        r = `先算 ${i} ${te[n]} ${o} = ${d}，再算 ${d} ${te[l[0]]} ${l[1]}。`;
      }
    } else if (e === 4 || t % 5 === 4) {
      u = true;
      n = t % 4;
      let d = p(1, 8) * 10 + p(1, 9),
        f = p(1, d - 1);
      n < 2
        ? ((i = d / 10), (o = f / 10), (r = `对齐小数点。先算 ${d} ${te[n]} ${f}，再把结果除以 10。`))
        : n === 2
          ? e === 5
            ? ((i = p(2, 9) / 10),
              (o = p(2, 9) / 10),
              (r = "先按整数相乘，两个因数各有一位小数，积从右边数出两位小数。"))
            : ((i = d / 10), (o = p(2, 9)), (r = `先算 ${d} × ${o}，再把积缩小到原来的十分之一。`))
          : ((o = p(2, 9)),
            (i = (d * o) / 10),
            e === 5
              ? ((i = De(i / 10)), (o = De(o / 10)), (r = "被除数和除数同时乘 10，商不变。"))
              : (r = `把 ${i} 扩大到 10 倍再除以 ${o}，最后把商除以 10。`));
    } else {
      const [d, f] = Yt([
        [1, 2],
        [1, 3],
        [2, 3],
        [1, 4],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 5],
        [5, 6],
        [3, 8],
        [5, 8],
        [7, 8],
        [7, 10],
      ]);
      i = d + "/" + f;
      t % 2
        ? ((n = 3),
          (o = d + "/" + f),
          (i = p(2, 11) * d),
          (s = (i / d) * f),
          (r = `除以 ${d}/${f} 就是乘 ${f}/${d}，先算 ${i} ÷ ${d}，再乘 ${f}。`))
        : ((n = 2),
          (o = f * p(2, 12)),
          (s = (o / f) * d),
          (r = `把 ${o} 平均分成 ${f} 份，每份 ${o / f}，取其中 ${d} 份。`));
    }
    if ((s === undefined && (s = We(i, n, o)), !r))
      if (n < 2) {
        let d = Be(o / 10) * 10;
        r = `先算 ${i} ${te[n]} ${d} = ${We(i, n, d)}${o % 10 ? "，再" + (n ? "减" : "加") + " " + (o % 10) : ""}。`;
      } else if (n === 2 && i > 10) {
        let d = Be(i / 10) * 10;
        r = `把 ${i} 拆成 ${d} 和 ${i % 10}，两部分各乘 ${o}，再相加。`;
      } else n === 2 ? (r = `${i} 个 ${o} 相加，结果是 ${s}。`) : (r = `用乘法验算，${s} × ${o} = ${i}。`);
    const v = new Set([s]),
      c = u ? (((L = String(s).split(".")[1]) == null ? undefined : L.length) === 2 ? 0.01 : 0.1) : 1;
    let $ = u ? [c, -c, c * 2, -c * 2, 1, -1] : e ? [-10, 10, -1, 1, 2, -2, 5, -5] : [-2, 2, 1, -1, 3, -3];
    for (let d of Ge($)) {
      let f = De(s + d);
      if ((f >= 0 && f < 1e3 && (e || f <= 20) && String(f).length < 6 && v.add(f), v.size === 3)) break;
    }
    let k = Ge([...v]);
    a && e === 0 && (k = [11, 13, 15]);
    return {
      a: i,
      b: o,
      op: n,
      more: l,
      ans: s,
      opts: k,
      why: r,
    };
  }
  function vo(e, t = false) {
    const a = Ge([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
      i = [];
    for (let o = 0; o < 10; o++) {
      let n;
      do n = bo(e, a[o], t && o === 0);
      while (i.some((s) => ie(s) === ie(n)));
      i.push(n);
    }
    return i;
  }
  function Ve(e) {
    return "./" + e;
  }
  const ho = {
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
  let ue,
    G,
    oe = 0,
    yt = false,
    ut = [],
    _;
  const Oe = new Map();
  function Se(e) {
    !b.sound ||
      yt ||
      ((_ = new Audio(Ve("audio/fx/" + e + ".mp3"))),
      (_.volume = {
        tap: 0.34,
        throw: 0.47,
        bounce: 0.66,
        swish: 0.6,
        rim: 0.52,
        star: 0.42,
      }[e]),
      _.play().catch(() => {}));
  }
  function Zt(e) {
    yt = e;
    const t = getById("hear");
    t &&
      ((t.innerHTML = je(e ? "stop" : "volume")),
      t.setAttribute("aria-label", e ? "停止朗读" : "听题"),
      t.classList.toggle("playing", e),
      t.setAttribute("aria-pressed", String(e)));
  }
  function se() {
    oe++;
    G && ((G.onended = G.onerror = null), G.pause(), (G = null));
    for (let e of ut) {
      e.onended = null;
      try {
        e.stop();
      } catch {}
    }
    ut = [];
    Zt(false);
  }
  function Rt(e, t) {
    if (oe !== e) return;
    G = new Audio();
    function a() {
      oe === e && (se(), yo("没能播放，请再点一次听题"));
    }
    function i() {
      if (oe === e) {
        if (!t.length) {
          se();
          return;
        }
        G.src = Ve(t.shift());
        G.play().catch(a);
      }
    }
    G.onended = i;
    G.onerror = a;
    i();
  }
  async function go() {
    const e = yt;
    if ((se(), e)) return;
    _ && _.pause();
    const t = oe,
      a = dt(ne()).map((o) => ho[o]);
    Zt(true);
    const i = window.AudioContext || window.webkitAudioContext;
    if (!i || (location.protocol === "file:" && !Ve(a[0]).startsWith("data:"))) return Rt(t, a);
    try {
      ue = ue || new i();
      await ue.resume();
      const o = await Promise.all(
        a.map(
          async (s) => (
            Oe.has(s) ||
              Oe.set(
                s,
                (async () => {
                  const r = await fetch(Ve(s));
                  if (!r.ok) throw Error();
                  return await ue.decodeAudioData(await r.arrayBuffer());
                })(),
              ),
            Oe.get(s)
          ),
        ),
      );
      if (t !== oe) return;
      let n = ue.currentTime + 0.03;
      o.forEach((s, r) => {
        const l = ue.createBufferSource();
        l.buffer = s;
        l.connect(ue.destination);
        ut.push(l);
        r === o.length - 1 &&
          (l.onended = () => {
            oe === t && se();
          });
        const u = s.getChannelData(0);
        let v = 0,
          c = u.length - 1;
        for (; v < c && Math.abs(u[v]) < 0.003;) v++;
        for (; c > v && Math.abs(u[c]) < 0.003;) c--;
        const $ = Math.max(0, v / s.sampleRate - 0.035),
          k = Math.min(s.duration, c / s.sampleRate + 0.05);
        l.start(n, $, k - $);
        n +=
          k -
          $ +
          (["add", "sub", "mul", "div", "ask"].includes(dt(ne())[r + 1]) || ft.includes(dt(ne())[r])
            ? 0.088
            : 0);
      });
    } catch {
      Oe.clear();
      t === oe && Rt(t, a);
    }
  }
  const getById = (e) => document.getElementById(e),
    he = getById("mask"),
    ke = getById("panel"),
    Mo = getById("answers"),
    je = (e) => `<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#${e}"/></svg>`,
    I = (e, t, a = "") => `<button data-do="${e}" class="${a}">${t}</button>`,
    Gt = "math.basket.1";
  let b = {
      sound: true,
      level: 0,
      games: [],
      books: [],
      high: [],
    },
    S = null,
    Ke = "",
    P = "ready",
    jt,
    Ae = null;
  try {
    let e = JSON.parse(localStorage.getItem(Gt));
    e && e.games && e.books && ve[e.level] && (b = e);
  } catch {}
  function Je() {
    try {
      localStorage.setItem(Gt, JSON.stringify(b));
    } catch {}
  }
  function yo(e) {
    clearTimeout(jt);
    getById("note").textContent = e;
    jt = setTimeout(() => (getById("note").textContent = ""), 1700);
  }
  function ze(e = false) {
    return {
      set: vo(b.level, e),
      marks: [],
      i: 0,
    };
  }
  function Xe() {
    return (b.games[b.level] ??= ze(true));
  }
  function B() {
    return S || Xe();
  }
  function ne() {
    return B().set[B().i];
  }
  function ge() {
    return (b.books[b.level] ??= []);
  }
  const wt = () => B().marks.filter(Boolean).length;
  function pt() {
    let e = B().marks,
      t = 0;
    for (; e[e.length - 1 - t];) t++;
    return t;
  }
  function wo() {
    let e = 0,
      t = 0;
    for (const a of B().marks) ((t = a ? t + 1 : 0), (e = h(t, e)));
    return e;
  }
  const $o = [
    "M4 1H21L18 4H7Z",
    "M22 2V17L19 19V5Z",
    "M22 21V36L19 33V19Z",
    "M4 37L7 34H18L21 37Z",
    "M3 21L6 19V33L3 36Z",
    "M3 2L6 5V19L3 17Z",
    "M4 19L7 17.4H18L21 19L18 20.6H7Z",
  ];
  function ct(e) {
    const t = String(e).padStart(2, "0"),
      a = ["012345", "12", "01643", "01623", "5612", "05623", "056234", "012", "0123456", "012356"];
    let i = [...t]
      .map(
        (o, n) =>
          `<g transform="translate(${n * 26},0)">${$o.map((s, r) => `<path opacity="${a[+o].includes(r) ? 1 : 0.09}" d="${s}"/>`).join("")}</g>`,
      )
      .join("");
    return `<svg viewBox="0 0 ${26 * t.length} 38" style="stroke:none;fill:currentColor" role="img" aria-label="${e}">${i}</svg>`;
  }
  function $t() {
    const e = B();
    getById("scoreTitle").textContent = S ? "答对" : "得分";
    getById("score").innerHTML = ct(wt() * (S ? 1 : 10));
    getById("countTitle").textContent = S ? "复习" : "题目";
    getById("count").innerHTML = ct(x(e.i + 1, e.set.length)) + "<i>/</i>" + ct(e.set.length);
    getById("track").innerHTML = e.set
      .map(
        (t, a) =>
          `<i class="${a < e.marks.length ? (e.marks[a] ? "hit" : "miss") : e.i === a ? "now" : ""}"></i>`,
      )
      .join("");
    getById("badge").hidden = !ge().length;
    getById("badge").textContent = ge().length;
    getById("sound").innerHTML = je(b.sound ? "volume" : "quiet");
    getById("sound").setAttribute("aria-pressed", String(b.sound));
    getById("review").hidden = !S;
    getById("review").innerHTML = "错题重练　" + I("return", "退出");
  }
  function Vt() {
    let e = getById("problem");
    e.style.fontSize = "";
    const t = e.parentNode,
      a = t.clientWidth - getById("hear").offsetWidth - parseFloat(getComputedStyle(t).columnGap) - 9,
      i = x(1, a / h(1, e.scrollWidth), t.clientHeight / h(1, e.scrollHeight));
    i < 1 && (e.style.fontSize = h(10, parseFloat(getComputedStyle(e).fontSize) * i) + "px");
  }
  function xe() {
    se();
    uo();
    const e = B(),
      t = ne();
    P = e.marks.length > e.i ? "feedback" : "ready";
    getById("grades").innerHTML = ve
      .map((i, o) => I("grade-" + o, i, o === b.level ? "current" : ""))
      .join("");
    getById("grades").children[b.level].setAttribute("aria-current", "true");
    $t();
    E.classList.remove("flying", "result");
    getById("bonus").className = "";
    getById("bonus").textContent = "";
    getById("feedback").hidden = true;
    getById("problem").innerHTML = mo(t) + " = <em>?</em>";
    getById("a11y").textContent = ve[b.level] + "，第" + (e.i + 1) + "题，" + ie(t) + " 等于多少？";
    let a = pt();
    getById("guide").querySelector("span").innerHTML =
      a >= 2 ? je("flame") + "<strong>" + a + " 连中</strong>　继续投篮" : "点击或上滑篮球投篮";
    ae.forEach((i, o) => {
      const n = String(t.opts[o]);
      i.textContent = n;
      i.classList.remove("sent");
      i.style.setProperty(
        "--font",
        n.length <= 2 ? 0.4 : n.length === 3 ? 0.328 : n.length === 4 ? 0.267 : 0.229,
      );
      i.setAttribute("aria-label", "投篮，答案 " + n);
      i.disabled = P !== "ready";
    });
    Vt();
    Je();
    P === "feedback" && Jt();
  }
  function kt() {
    return P === "ready" && he.hidden;
  }
  function mt(e, t = 0, a = 0) {
    if (!kt()) return;
    se();
    me();
    P = "flying";
    const i = ne().opts[e] === ne().ans;
    ae.forEach((o, n) => {
      o.classList.toggle("sent", e === n);
      o.disabled = true;
    });
    E.classList.add("flying");
    fo(e, i, t, a);
  }
  function Kt(e) {
    const t = ne(),
      a = B();
    if (a.marks.length !== a.i) return;
    a.marks.push(e);
    S || (b.high[b.level] = h(10 * wt(), b.high[b.level] || 0));
    const i = ge(),
      o = i.findIndex((s) => ie(s) === ie(t));
    !e && o < 0 && (i.unshift(t), i.length > 60 && i.pop());
    e && o >= 0 && i.splice(o, 1);
    $t();
    Je();
    Se(e ? "swish" : "rim");
    const n = e ? (S ? "命中！" : pt() > 1 ? pt() + " 连中！ +10" : "好球！ +10") : "差一点！";
    getById("bonus").textContent = n;
    getById("bonus").className = e ? "win" : "loss";
    getById("a11y").textContent = n + " " + ie(t) + " 等于 " + t.ans;
  }
  function zt() {
    P === "flying" && (B().marks[B().i] ? Xt() : Jt());
  }
  function Jt() {
    P = "feedback";
    E.classList.remove("flying");
    E.classList.add("result");
    getById("bonus").className = "";
    getById("bonus").textContent = "";
    const e = ne();
    getById("feedback").innerHTML =
      `<strong>${ie(e)} = ${e.ans}</strong><p>${e.why}</p>${I("next", (B().marks.length === B().set.length ? "查看成绩" : "下一球") + je("arrow"), "primary")}`;
    getById("feedback").hidden = false;
    ae.forEach((t) => (t.disabled = true));
    Je();
  }
  function Xt() {
    const e = B();
    if (e.i + 1 < e.set.length) {
      e.i++;
      xe();
      return;
    }
    P = "end";
    E.classList.remove("flying", "result");
    getById("feedback").hidden = true;
    getById("bonus").textContent = "";
    ae.forEach((t) => t.classList.remove("sent"));
    xt();
  }
  function _e() {
    Ke !== "summary" &&
      ((he.hidden = true),
      (Ke = ""),
      (ke.innerHTML = ""),
      E.removeAttribute("inert"),
      Ae != null &&
        Ae.isConnected &&
        Ae.focus({
          preventScroll: true,
        }),
      P === "end" && xt(true));
  }
  function Ze() {
    Ke = "";
    P = "ready";
    _e();
  }
  function Re(e, t, a, i = false) {
    var o;
    se();
    me();
    getById("note").textContent = "";
    he.hidden && (Ae = document.activeElement);
    he.hidden = false;
    Ke = e;
    E.setAttribute("inert", "");
    ke.innerHTML = `<h2 id="heading">${t}${i ? "" : I("close", je("close"), "close").replace("<button", '<button aria-label="关闭"')}</h2>${a}`;
    ke.scrollTop = 0;
    (o = ke.querySelector("button")) == null ||
      o.focus({
        preventScroll: true,
      });
  }
  function xt(e = false) {
    e || Se("star");
    const t = B().set.length,
      a = wt();
    Re(
      "summary",
      S ? "复习完成" : a === t ? "全中！投篮高手" : "本场结束",
      `<div class="center"><small>${ve[b.level]} · ${S ? "错题重练" : gt[b.level]}</small><div class="total">${S ? a : a * 10}<span>${S ? "题" : "分"}</span></div><div class="cards"><div><b>${a}/${t}</b>命中</div><div><b>${wo()}</b>最高连中</div><div><b>${b.high[b.level] || 0}</b>历史最高分</div></div></div><div class="row">${ge().length ? I("retry", "重练错题", "plain") : I("other", "换年级", "plain")}${I(S ? "return" : "restart", S ? "返回练习" : "再来一局", "primary")}</div>`,
      true,
    );
  }
  function ko() {
    const e = ge();
    Re(
      "book",
      ve[b.level] + " · 错题本",
      e.length
        ? `<p><small>独立投中后，这道题就会移出错题本。复习不影响比赛得分。</small></p><div class="row">${I("retry", "重练 " + x(10, e.length) + " 题", "primary")}</div><br>${e.map((t, a) => I("single-" + a, ie(t) + " = ? <span>重练 →</span>", "record")).join("")}`
        : `<p>暂时没有错题。投失的题会自动存到这里。</p><div class="row">${I("close", "知道了", "primary")}</div>`,
    );
  }
  function xo() {
    Re(
      "help",
      "玩法说明",
      `<p><strong>${ve[b.level]} · ${gt[b.level]}</strong></p><p>算出记分牌上的题，点击或向上滑动写有正确答案的篮球。电脑上也可以按 1、2、3 投左、中、右三个球。</p><p>每局 10 球，每球 10 分。投失后会显示正确答案和提示，在错题本里可以重练。</p><p>算式旁的喇叭可以听题，右上角的喇叭控制球场音效。随时切换年级，进度会保存在本机浏览器。</p><small>本年级最高分 ${b.high[b.level] || 0} 分</small><div class="row">${I("reset", "重新开局", "plain")}${I("close", "继续比赛", "primary")}</div>`,
    );
  }
  function Lo(e) {
    Ze();
    S = null;
    b.level = e;
    const t = Xe();
    t.marks.length === t.set.length && t.marks[t.i] && (b.games[e] = ze());
    xe();
    Se("tap");
  }
  function _t(e) {
    if (P === "flying") return;
    const [t, a] = e.split("-");
    if (t === "hear") return go();
    if (t === "close") return _e();
    if (t === "help") return xo();
    if (t === "sound") {
      b.sound = !b.sound;
      _ && _.pause();
      $t();
      Je();
      Se("tap");
      yo(b.sound ? "球场音效已开启" : "音效已关闭，仍可点击听题");
      return;
    }
    if (t === "grade") {
      (+a !== b.level || S || P === "end") && Lo(+a);
      return;
    }
    if (t === "book") return ko();
    if (t === "other")
      return Re(
        "other",
        "选择年级",
        ve.map((i, o) => I("grade-" + o, i + "<span>" + gt[o] + "</span>", "record")).join(""),
      );
    if (t === "reset")
      return Re(
        "confirm",
        "重新开局？",
        '<p>将从本年级第 1 球重新开始，保留错题和最高分。</p><div class="row">' +
          I("close", "取消", "plain") +
          I("restart", "重新开始", "primary") +
          "</div>",
      );
    if (t === "restart") {
      Ze();
      S = null;
      b.games[b.level] = ze();
      xe();
      return;
    }
    if (t === "retry" || t === "single") {
      let i = t === "single" ? [ge()[+a]] : ge().slice(0, 10);
      if (!i.length) return;
      Ze();
      S = {
        set: i.map((o) => ({
          ...o,
          opts: Ge(o.opts),
        })),
        i: 0,
        marks: [],
      };
      xe();
      return;
    }
    if (t === "return") {
      Ze();
      S = null;
      const i = Xe();
      i.marks.length === i.set.length && (b.games[b.level] = ze());
      xe();
      return;
    }
    t === "next" && P === "feedback" && Xt();
  }
  document.addEventListener("click", (e) => {
    if (e.target === he) return _e();
    const t = e.target.closest("button[data-do]");
    t && !t.disabled && (he.hidden || ke.contains(t)) && _t(t.dataset.do);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey || e.altKey || e.repeat)) {
      if (!he.hidden) {
        if ((e.key === "Escape" && _e(), e.key === "Tab")) {
          let t = [...ke.querySelectorAll("button")],
            a = t.indexOf(document.activeElement);
          e.preventDefault();
          t[(a + t.length + (e.shiftKey ? -1 : 1)) % t.length].focus();
        }
        return;
      }
      /^[123]$/.test(e.key) && kt() && (e.preventDefault(), mt(+e.key - 1));
      e.key === "Enter" &&
        P === "feedback" &&
        document.activeElement === document.body &&
        (e.preventDefault(), _t("next"));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (se(), _ && _.pause(), w && (me(), V(performance.now())));
  });
  window.addEventListener("resize", Vt);
  function So() {
    let e = Xe();
    e.marks.length > e.i && e.marks[e.i] && e.i < 9 && e.i++;
    xe();
    po();
    e.marks.length === e.set.length &&
      e.marks[e.i] &&
      ((P = "end"), (getById("feedback").hidden = true), xt(true));
  }
  So();
})();
