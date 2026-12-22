"use strict";

(() => {
  const Ve = [
      "837d304cddcf",
      "4cdb4a905f68",
      "258c7987db02",
      "39c37f81550b",
      "d768461ae4c5",
      "63cdc269121a",
      "77f915ca9d5e",
      "231d539d9d88",
      "cafc875f4e92",
      "d13449de3771",
      "bb524bacfd17",
      "baab92391c9d",
      "66f1a739426b",
      "ad4a35ed823f",
      "099c2df19fb8",
      "aab8f7a78c87",
      "57dae4a327fd",
      "48318f8169de",
      "fca208807f12",
      "b31831d6f530",
      "72b8f7205608",
      "7bb5dfe58c6d",
      "46ea5e68bcb2",
      "d8bfd2b3b848",
      "1ab99ae9e3d5",
      "f9d66f84fb54",
      "e1f2854e6cd1",
      "da113e8cc744",
      "b8c4dae342ac",
      "bf4893a71d82",
      "2ad3b49376d7",
      "ce39eb6bda6b",
      "8ec31854a37b",
      "2a7f9c5ae8cb",
      "4eedbec90500",
      "4e75fc15e68e",
      "fbd6b2646928",
      "6eb79681c5d4",
      "265d5b45d613",
      "a58fe045ab3c",
      "61f5669e5959",
      "11e8e4c896f3",
      "5d7d28e4d6e2",
      "58dcb72cc4e7",
      "79c69d01a4be",
      "13c7f8e9e835",
      "a79349d747f5",
      "d1c90d02e1d5",
      "f5aac475359c",
      "9fde1c60f4bb",
      "a1d026f26e5c",
      "3f723ebd670e",
      "d91891d370b4",
      "286f3639b469",
      "30c20687cdd9",
      "d4d631647251",
      "aab00ccf93ee",
      "bb9d19352dea",
      "2c45fc1c472b",
      "7fabd868cf41",
      "79e4d053ffb1",
      "5fca94927317",
      "578b6be924f3",
      "fb33b2bf1ccc",
      "69eec2e6fbaf",
      "b1e0ba390297",
      "6dfce9a3cbe1",
      "42161a6278e7",
      "dfec8055fd85",
      "4ee51a0f24c7",
      "92f061606b26",
      "70142cb984f7",
      "ed187a002acd",
      "5a27c9c47abb",
      "a8521b2e7aab",
      "6da3eca7d188",
      "e91879d6373a",
      "6bc0b8a2e3f0",
      "406a82c51115",
      "5593edb8df9d",
      "7afd9f149f61",
      "51489db9925c",
      "fcc9f47b5a28",
      "e8fc79e2f14e",
      "a52d395b3314",
      "afda691c87c5",
      "8157a9e99611",
      "791eaee73db2",
      "c8e96baaee0c",
      "c778fa058ad3",
      "3b09c4632087",
      "016bd392bffb",
      "8dce655300ca",
      "e58794c359d9",
      "3bd7728ae3eb",
      "fc6ab51c6619",
      "e70e9a3030a0",
      "e2c773891a8d",
      "36cb7c821d3c",
      "6e23aeb03e5b",
      "969fed86445a",
      "1cb615690a2f",
      "dc91fa3e94ac",
      "d422186158c1",
      "9b47d4479c30",
      "39451b690688",
      "ad5a37a0b508",
      "7f9601a54c9b",
      "c57e68aadbfd",
      "e3e5da927132",
      "b3b1cd08294c",
      "e9dc0e45cae6",
      "95071e8e0253",
      "070b596d0364",
      "7b2ded6298c8",
      "4bffdcca372d",
    ],
    select = (e) => document.querySelector(e),
    le = (e) => [...document.querySelectorAll(e)],
    xe = (e, t = 22, s = 24, n = "") =>
      `<svg class="${n}" width="${t}" height="${t}" viewBox="0 0 ${s} ${s}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,
    je = {
      next: "M9 5l7 7-7 7",
      close: "M6 6l12 12M6 18 18 6",
      back: "M20 12H4m7-7-7 7 7 7",
      down: "M5 9l7 7 7-7",
      sound: "M3 9h4l5-5v16l-5-5H3zm13 0q3 3 0 6m3-10q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6",
      stop: "M6 5h12v14H6z",
      lock: "M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5zm7 4v2",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 4.4 2.6Q12 12 12 14m0 3v.1",
      pin: "M12 22S4 14.5 4 9a8 8 0 1 1 16 0c0 5.5-8 13-8 13zm3-13a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
      note: "M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M11 8h5m-5 5h4",
      pen: "M15 5l4 4M3 21l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16zm10 0h8",
      ok: "M4 12l5 5L20 6",
      hint: "M8.5 17c0-4-4-4-4-9a7.5 7.5 0 0 1 15 0c0 5-4 5-4 9zM10 21h4m-2-4v-6m-3-2 3 3 3-3",
      reset: "M3 11a9 9 0 1 1 3 8M3 4v7h7",
      undo: "M9 4l-6 6 6 6m-6-6h11q7 0 7 10",
      del: "M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7",
      flag: "M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0",
      erase: "M3 15l10-12 9 7-10 11H9zm4-5 9 7m-6 4h11",
      home: "M2 12 12 3l10 9m-17-1v10h5v-7h4v7h5V11",
      map: "M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15m8-12v15",
    },
    Ke = "M16 2L20.6 10.5 30 12 23 19 24.6 29 16 24.3 7.4 29 9 19 2 12 11.4 10.5Z",
    Le = {
      star: `<path d="${Ke}" fill="#ffba0f" stroke="#ed900b" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 2L20.6 10.5 30 12 16 16 2 12 11.4 10.5Z" fill="#ffec6a"/><path d="M16 2V16L2 12 11.4 10.5Z" fill="#fff399"/><path d="M16 16L9 19 7.4 29 16 24Z" fill="#ffda21"/><path d="M16 16L30 12 23 19 24.6 29Z" fill="#ff980f"/>`,
      cup: '<path d="M9 6H2q0 11 10 11m11-11h7q0 11-10 11M16 16v10M10 26h12" stroke="#e98113" stroke-width="3"/><path d="M6 3h20L24 14Q16 27 8 14Z" fill="#ffb115" stroke="#ed8d0e" stroke-width="1.4"/><path d="M8 4h7v13Q9 15 8 4" fill="#ffdd4b"/><path d="M7 3h18" stroke="#ffe97f" stroke-width="3"/><path d="M9 26h14l2 4H7z" fill="#ee7633"/><path d="M16 5l1.6 3.1 3.4.5-2.5 2.5.6 3.4L16 13l-3.1 1.5.6-3.4L11 8.6l3.4-.5z" fill="white"/>',
      book: '<path fill="#2c66d3" d="M5 5q0-3 4-3h17v27H9q-4 0-4-4z"/><path d="M9 23h16v4H9q-3-2 0-4" fill="white"/><path fill="#6698ff" d="M5 5q0-3 4-3h18v20H9q-3 0-4 3z"/><path d="M10 2v20" stroke="#386edf" stroke-width="2"/><path d="M15 8h8M15 12h6" stroke="white" stroke-width="2"/><path d="M17 24h5v7l-2.5-2-2.5 2" fill="#ff7658"/>',
      compass:
        '<circle cx="16" cy="16" r="15" fill="#fb9911"/><circle cx="16" cy="15" r="14" fill="#ffdb45"/><circle cx="16" cy="15" r="10.8" fill="#fff" stroke="#ed9e23" stroke-width="1"/><path d="M23 7l-4 11-6-6Z" fill="#ff6451"/><path d="M9 23l4-11 6 6Z" fill="#167ae6"/><circle cx="16" cy="15" r="2" fill="#19468a"/>',
    },
    u = (e, t = 21) =>
      Le[e] ? xe('<g stroke="none">' + Le[e] + "</g>", t, 32, "ico " + e) : xe(`<path d="${je[e]}"/>`, t),
    ce = ["糖果坡", "云朵谷", "彩虹桥", "飞跃峡谷", "星光环线"],
    ee = ["10 以内加减", "20 以内加减", "100 以内加减", "表内乘除", "四则混合"],
    Be = ["+", "−", "×", "÷"],
    U = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    Y = (e) => Math.floor(e / 6),
    ve = (e) => [10, 20, 100, 81, 100][Y(e)],
    F = (e, t) => e + Math.floor(Math.random() * (t - e + 1)),
    Te = (e) => e[F(0, e.length - 1)];
  function I(e) {
    const t = e.slice();
    for (let s = t.length - 1; s > 0; s--) {
      const n = F(0, s);
      [t[s], t[n]] = [t[n], t[s]];
    }
    return t;
  }
  const Pe = (e, t, s) => [e + s, e - s, e * s, e / s][t];
  function qe(e, t, s) {
    let n = new Set([e]),
      o = I([1, -1, 2, -2, 3, -3, 10, -10].filter((i) => e + i >= 0 && e + i <= t));
    s === 2 && e > 10 && o.unshift(Te([-1, 1]) * F(3, 8));
    for (let i of o) {
      if (n.size === 4) break;
      e + i >= 0 && e + i <= t && n.add(e + i);
    }
    return I([...n]);
  }
  function Ge(e, t, s) {
    const n = Y(e),
      o = ve(e),
      i = e % 6;
    let d;
    n < 3
      ? i === 0 || i === 1
        ? (d = [i])
        : i === 2 || i === 3
          ? (d = [(i + t) % 2])
          : (d = [0, 1])
      : n === 3
        ? (d = [2 + ((t + i) % 2)])
        : (d = [
            [2, 0, 1, 3, 2],
            [3, 2, 0, 1, 3],
            [0, 2, 1, 3, 0],
            [1, 3, 2, 0, 1],
            [2, 1, 3, 0, 2],
            [3, 0, 2, 1, 3],
          ][i].slice(t, t + 1));
    let c = [];
    for (const r of d) {
      const p = r < 2 ? (n === 2 && i < 2 ? 19 : o) : 9;
      for (let m = r <= 1 ? 1 : 2; m <= p; m++) {
        const f = Pe(s, r, m);
        f < 0 ||
          f > o ||
          !Number.isInteger(f) ||
          (f === 0 && t < 4) ||
          (r === 2 && (s < 2 || s > 9)) ||
          (r === 3 && (f < 2 || f > 9)) ||
          (r < 2 && n === 4 && m > 35) ||
          (r < 2 && n === 2 && i > 1 && m < 4) ||
          c.push([r, m, f]);
      }
    }
    return I(c);
  }
  function de(e, t = false) {
    let s = e % 6,
      n = Y(e),
      o = ve(e);
    const i = new Set();
    function d(r, p, m) {
      if (p === 5) return [];
      if (i.has(r + "_" + p)) return;
      let f = Ge(e, p, r);
      if (
        (t && e === 0 && p === 0 && (f = [[0, 3, 5]]),
        m && f.sort((k, b) => +(k[2] === m.a) - +(b[2] === m.a)),
        n < 3 && s <= 1 && p < 4)
      ) {
        const b = (s === 0 ? o - r : r) / (5 - p);
        let z = (y) => Math.abs(y[1] - b);
        (t && e === 0 && p === 0) ||
          (f = I(f.sort((y, S) => z(y) - z(S)).slice(0, Math.max(2, Math.round(b * 1.1)))));
      }
      for (const [k, b, z] of f) {
        let y = {
            a: r,
            op: k,
            b,
            v: z,
            choices: qe(z, o, k),
            miss: [],
            help: false,
          },
          S = d(z, p + 1, y);
        if (S) return [y, ...S];
      }
      i.add(r + "_" + p);
    }
    let c = I(U(o).map((r) => r + 1));
    n < 3 && s === 0 && (c = c.filter((r) => r <= o * 0.36));
    n < 3 && s === 1 && (c = c.filter((r) => r >= o * 0.74));
    n === 2 && s > 1 && (c = c.filter((r) => r > 10));
    t && e === 0 && (c = [2]);
    for (let r of c) {
      const p = d(r, 0, null);
      if (p)
        return {
          level: e,
          questions: p,
          index: 0,
        };
    }
    throw Error("无法生成关卡");
  }
  function Xe(e, t) {
    let s = de(e);
    for (
      let n = 0;
      n < 7 && t && s.questions[0].a === t.questions[0].a && s.questions[0].b === t.questions[0].b;
      n++
    )
      s = de(e);
    return s;
  }
  function _e(e) {
    const { a: t, op: s, b: n, v: o } = e;
    if (s === 0) {
      const i = 10 - (t % 10);
      return i < n && i !== 10
        ? [
            "先凑整十",
            `把 ${n} 拆成 ${i} 和 ${n - i}。先算 ${t} ＋ ${i}，再加 ${n - i}。`,
            t < 10 ? 112 : null,
          ]
        : n >= 10 && n % 10
          ? ["分开加", `把 ${n} 分成 ${n - (n % 10)} 和 ${n % 10}，先加整十数，再加个位。`, null]
          : ["往前数", `从 ${t} 出发，往大的方向走 ${n} 格。`, null];
    }
    if (s === 1) {
      const i = t % 10;
      return i && n > i
        ? ["先退到整十", `把 ${n} 拆成 ${i} 和 ${n - i}。先算 ${t} − ${i}，再减 ${n - i}。`, 113]
        : n > 10 && n % 10
          ? ["分开减", `从 ${t} 先减 ${n - (n % 10)}，然后再减 ${n % 10}。`, null]
          : ["往回数", `从 ${t} 出发，往小的方向走 ${n} 格。`, null];
    }
    return s === 2
      ? ["用乘法口诀", `想一想，${n} 个 ${t} 相加是多少？可以每次加 ${t}，一共数 ${n} 次。`, 114]
      : ["想乘法，算除法", `想一想，${n} 乘几等于 ${t}？这个数就是商。`, 115];
  }
  function Re(e) {
    const { a: t, op: s, b: n, v: o } = e;
    return s === 0
      ? `用减法验算　${o} − ${n} = ${t}`
      : s === 1
        ? `用加法验算　${o} + ${n} = ${t}`
        : s === 2
          ? `${n} 个 ${t} 相加　${Array(n).fill(t).join(" + ")} = ${o}`
          : `用乘法验算　${n} × ${o} = ${t}`;
  }
  const E = (e) => e.a + " " + Be[e.op] + " " + e.b,
    P = (e) => !e.miss.length && !e.help,
    $e = (e) => e.questions.filter((t, s) => s < e.index && P(t)).length,
    D = (e, t = false) => [e.a, 101 + e.op, e.b, ...(t ? [106, e.v] : [105])],
    fe = select("#ride"),
    ze = select("#rail"),
    We = select("#cart"),
    Ye = select("#coins");
  let re = 0,
    ue = null,
    Se;
  const _ = (e, t, s) => Math.min(s, Math.max(e, t)),
    et = [
      [0.74, 0.24, 0.86, 0, 0.71, 0.43],
      [0.7, 0.05, 0.8, 0.22, 0.96, 0.4],
      [0.35, 0.86, 0.23, 0.68, 0.03, 0.55],
      [0.58, 0.11, 0.46, 0.96, 0.28, 0.64],
      [0.71, 0.2, 0, 0.9, 0.44, 0.2],
    ];
  function te() {
    const e = fe.clientWidth,
      t = fe.clientHeight,
      s = Math.min(e * 0.178, t * 0.365, 142),
      n = Math.min((e - Math.max(s * 1.14, e * 0.15)) / 5, 238),
      o = (e - 5 * n) / 2,
      i = Math.max(s * 0.96, t * 0.25),
      d = Math.min(t * 0.86 - i, n * 1.17),
      c = et[Y(a.level)].map((v) => i + v * d),
      r = (v) => o + v * n,
      p = (v) => {
        let w = _(v, 0, 5),
          x = Math.min(Math.floor(w), 4),
          A = w - x;
        return c[x] + (c[x + 1] - c[x]) * A * A * (3 - 2 * A);
      };
    let m = `M-10 ${c[0]} H${o} `;
    for (let v = 0; v < 5; v++)
      m += `C${r(v + 1 / 3)} ${c[v]} ${r(v + 2 / 3)} ${c[v + 1]} ${r(v + 1)} ${c[v + 1]} `;
    m += "H" + (e + 10);
    const f = _(e / 710, 0.68, 1.18),
      k = Math.max(39, Math.min(100, n * 0.72)),
      b = Math.ceil(e / k),
      z = e / b;
    let y = "",
      S = "",
      we = "";
    for (let v = 0; v < b; v++) {
      const w = z * (v + 0.5),
        x = w + z,
        A = p((w - o) / n) + 10 * f,
        ae = p((x - o) / n) + 10 * f;
      v < b - 1 && (y += `M${w} ${A}L${x} ${t + 10}M${x} ${ae}L${w} ${t + 10} `);
      S += `M${w} ${A}V${t + 10} `;
      we += `<circle cx="${w}" cy="${A + 18 * f}" r="${2.4 * f}" fill="#fff4ba"/>`;
    }
    const M = (v, w, x, A = 0, ae = 0, ye = "") =>
        `<path d="${v}" fill="none" transform="translate(${ae * f} ${A * f})" stroke="${w}" stroke-width="${x * f}" ${ye ? 'stroke-dasharray="' + ye + '"' : ""}/>`,
      Ze =
        M(y, "#3b7795", 6) +
        M(y, "#8ad7df", 3, -1) +
        M(S, "#336781", 13) +
        M(S, "#58b6d1", 9, 0) +
        M(S, "#b6f3ec", 3, 0, -3) +
        we,
      Fe =
        M(m, "#733940", 7, 17) +
        M(m, "#df4f2c", 4, 16) +
        M(m, "#913b2e", 16, 9, 0, 7 * f + " " + 10 * f) +
        M(m, "#ffb22e", 14, 8.5, 0, 4 * f + " " + 13 * f) +
        M(m, "#9c3329", 10, 3) +
        M(m, "#ff5634", 7, 2) +
        M(m, "#ffed96", 2.8, -1);
    ze.setAttribute("viewBox", "0 0 " + e + " " + t);
    ze.innerHTML = Ze + Fe;
    let Ie = _(e * 0.074, 24, 45);
    Ye.innerHTML =
      U(5)
        .map(
          (v) =>
            `<div class="pickup" style="left:${r(v + 1)}px;top:${c[v + 1] - 12 * f}px;--i:${v}">${u("star", Ie)}</div>`,
        )
        .join("") +
      `<div class="flag" style="left:${Math.min(e - Math.max(28, Math.min(49, window.innerWidth * 0.037 + 7)), r(5) + s * 0.58)}px;top:${c[5]}px"></div>`;
    We.style.width = s + "px";
    ue = {
      x: r,
      y: p,
      w: e,
      h: t,
      dx: n,
      size: s,
      scale: f,
    };
    Oe(re);
  }
  function Oe(e) {
    if (((re = e), !ue)) return;
    const { x: t, y: s, dx: n, size: o, scale: i } = ue;
    let d = (o * 0.246) / n,
      c = e,
      r = 0;
    for (let f = 0; f < 4; f++)
      ((r = Math.atan2(s(c + d) - s(c - d), 2 * n * d)), (d = (o * 0.246 * Math.cos(r)) / n));
    let p = (s(c + d) + s(c - d)) / 2 - 1.6 * (Math.cos(r) === 1 ? 0 : Math.abs(Math.sin(r))),
      m = t(c) + o * 0.014;
    We.style.transform = `translate3d(${m - o * 0.5}px,${p - 2 * i}px,0) rotate(${r}rad) translateY(-100%)`;
    Ye.querySelectorAll(".pickup").forEach((f, k) => f.classList.toggle("got", k + 1 <= e + 0.15));
  }
  function tt(e, t) {
    const s = e - 1,
      n = me() ? 90 : l.gentle ? 1700 : 1050;
    let o = performance.now();
    const i = (d) => {
      const c = _((d - o) / n, 0, 1);
      let r = c * c * (3 - 2 * c);
      if ((me() && (r = c < 1 ? 0 : 1), Oe(s + r), c >= 1)) {
        t();
        return;
      }
      Se = requestAnimationFrame(i);
    };
    Se = requestAnimationFrame(i);
  }
  function nt(e = 28) {
    if (!me())
      for (let t = 0; t < e; t++) {
        let s = document.createElement("i");
        s.style.cssText =
          "left:" +
          F(1, 99) +
          "%;background:" +
          Te(["#ff663c", "#ffcb08", "#18c896", "#6e64fa", "#54bdff"]) +
          ";animation-delay:" +
          F(0, 290) +
          "ms";
        select("#confetti").append(s);
        setTimeout(() => s.remove(), 2e3);
      }
  }
  const V = select("#sound"),
    T = select("#voice"),
    be = (e) => {
      var t;
      return ((t = window.__tracks) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
    };
  let L,
    N = 0,
    he = [],
    C,
    pe;
  const G = new Map();
  function Ne() {
    if (!(location.protocol === "file:" && !window.__tracks))
      try {
        L || (L = new (window.AudioContext || window.webkitAudioContext)());
        L.state === "suspended" && L.resume().catch(() => {});
      } catch {}
  }
  function O() {
    clearTimeout(pe);
    N++;
    T.pause();
    T.onended = T.onerror = null;
    for (const e of he)
      try {
        e.stop();
      } catch {}
    he = [];
    C == null || C.classList.remove("playing");
    C = null;
  }
  function Q(e) {
    l.fx && ((V.src = be(e)), V.play().catch(() => {}));
  }
  async function st(e) {
    if (!G.has(e)) {
      const t = (async () => {
        let s;
        if (window.__tracks) {
          const n = window.__tracks[e].split(",")[1];
          s = Uint8Array.from(atob(n), (o) => o.charCodeAt(0)).buffer;
        } else {
          const n = await fetch(be(e));
          if (!n.ok) throw Error();
          s = await n.arrayBuffer();
        }
        return await new Promise((n, o) => L.decodeAudioData(s, n, o));
      })();
      G.set(e, t);
      t.catch(() => G.delete(e));
    }
    return await G.get(e);
  }
  async function ne(e, t) {
    const s = C;
    if ((O(), t && s === t)) return;
    Ne();
    const n = N,
      o = e.map((p) => Ve[p]);
    V.pause();
    C = t;
    C == null || C.classList.add("playing");
    const i = () => {
      n === N && O();
    };
    if (L)
      try {
        const p = await Promise.all(o.map(st));
        if (n !== N) return;
        if (L.state !== "running") throw Error();
        let m = L.currentTime + 0.025;
        p.forEach((f, k) => {
          let b = L.createBufferSource();
          b.buffer = f;
          b.connect(L.destination);
          k === p.length - 1 && (b.onended = i);
          b.start(m);
          he.push(b);
          m += f.duration + 0.017;
        });
        return;
      } catch {}
    let d = 0;
    const c = () => {
        n === N && (i(), ge("暂时无法播放，请查看文字或稍后再试。"));
      },
      r = () => {
        if (n === N) {
          if (d === o.length) {
            i();
            return;
          }
          T.src = be(o[d++]);
          T.onended = r;
          T.onerror = c;
          T.play().catch(c);
        }
      };
    r();
  }
  function se(e = 240) {
    clearTimeout(pe);
    !(!l.auto || document.hidden || g) &&
      (pe = setTimeout(() => {
        !document.hidden &&
          !g &&
          !J &&
          (a.index < 5 ? ne(D(j()), select("#read")) : ne([$e(a) === 5 ? 111 : 110], select("#cheer")));
      }, e));
  }
  Object.assign(je, {
    history: "M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2",
    bookline: "M6 3h14v18H6a2 2 0 0 1-2-2V5q0-2 2-2ZM8 3v18M12 8h4m-4 4h4",
    shuffle: "M3 6h3c5 0 6 12 11 12h4m-4-4 4 4-4 4M3 18h3c2 0 3-1 4-3m4-6c1-2 2-3 4-3h3m-4-4 4 4-4 4",
    play: "M7 4v16l13-8z",
    settings:
      "M4 6h7m5 0h4M4 12h2m5 0h9M4 18h10m5 0h1M13.5 3.5A2.5 2.5 0 1 1 13.4 3.5M8.5 9.5A2.5 2.5 0 1 1 8.4 9.5M16.5 15.5A2.5 2.5 0 1 1 16.4 15.5",
  });
  const Qe = "fox.coaster.1",
    me = () => matchMedia("(prefers-reduced-motion:reduce)").matches,
    h = (e, t, s = "", n = "", o = "") =>
      `<button type="button" class="${s}" data-do="${e}" ${n ? 'aria-label="' + n + '" title="' + n + '"' : ""} ${o}>${t}</button>`,
    B = (e, t = "", s = "") => h("hear:" + e, u("sound", 20), "speaker", "听" + t, s),
    K = select("#board"),
    R = select("#pop");
  let J = false,
    g = "",
    Z,
    Ae,
    Ce = false,
    q = null,
    ot = 0;
  let l = {
    level: 0,
    runs: {},
    best: {},
    wrong: [],
    fx: true,
    auto: false,
    gentle: false,
  };
  try {
    const e = JSON.parse(localStorage.getItem(Qe));
    e && e.runs && e.best && Array.isArray(e.wrong) && e.level >= 0 && e.level < 30 && (l = e);
  } catch {}
  let a = (l.runs[l.level] ??= de(l.level, true));
  const j = () => a.questions[a.index],
    Je = () => Object.values(l.best).reduce((e, t) => e + t, 0),
    it = () => Object.keys(l.best).length;
  function ge(e) {
    const t = select("#toast");
    t.textContent = e;
    t.hidden = false;
    clearTimeout(Ae);
    Ae = setTimeout(() => (t.hidden = true), 1900);
  }
  function W() {
    try {
      localStorage.setItem(Qe, JSON.stringify(l));
    } catch {
      Ce || ge("本次练习仅临时保存");
      Ce = true;
    }
  }
  function H(e, t, s) {
    O();
    g || (Z = document.activeElement);
    g = e;
    select("main").setAttribute("inert", "");
    document.body.classList.add("locked");
    R.innerHTML = `<section class="dialog ${e}" role="dialog" aria-modal="true" aria-labelledby="title"><div class="bar"><h2 id="title">${t}</h2>${h("close", u("close"), "circle", "关闭")}</div><div class="inside">${s}</div></section>`;
    R.hidden = false;
    R.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function Ue() {
    O();
    g = "";
    R.hidden = true;
    R.innerHTML = "";
    document.body.classList.remove("locked");
    select("main").removeAttribute("inert");
    Z != null &&
      Z.isConnected &&
      Z.focus({
        preventScroll: true,
      });
  }
  function oe() {
    select("#scores").innerHTML = h(
      "stars",
      u("star", 29) + "<strong>" + Je() + "</strong>",
      "collection",
      "通关星星和进度",
    );
    select("#tools").innerHTML =
      h("fx", u(l.fx ? "sound" : "mute", 22), "circle", l.fx ? "关闭音效" : "打开音效") +
      h("help", u("help", 23), "circle", "玩法和设置");
    select("#actions").innerHTML =
      h("change", u("shuffle", 20) + "换一组") +
      h("map", u("map", 21) + "关卡地图") +
      h("wrong", u("bookline", 20) + "错题本" + (l.wrong.length ? "<em>" + l.wrong.length + "</em>" : ""));
  }
  function rt() {
    return h(
      "list",
      "<span>第 <b>" +
        (a.index + 1) +
        "</b> / 5 步</span><i>" +
        a.questions
          .map(
            (e, t) =>
              '<u class="' +
              (t === a.index ? "current" : t < a.index ? (P(e) ? "won" : "retry") : "") +
              '"></u>',
          )
          .join("") +
        "</i>",
      "progress",
      "本关第 " + (a.index + 1) + " 步，查看本关记录",
    );
  }
  function De(e, t = false) {
    const s = e.a >= 100 || e.b >= 100 || (e.a >= 10 && e.b >= 10);
    let n = e.miss.length > 0;
    const o = n
      ? "再试一次，答案比 " +
        e.miss[e.miss.length - 1] +
        (e.miss[e.miss.length - 1] > e.v ? " 小。" : " 大。")
      : t
        ? "重新算一次，答对就移出错题本。"
        : "";
    let i = n || t ? o : a.index === 0 ? "选出正确答案，让小车出发！" : "用上一步的答案接着算吧！";
    const d = `<div class="equation ${s ? "long" : ""}" aria-label="${E(e)} 等于几"><strong>${e.a}</strong><b>${Be[e.op]}</b><strong>${e.b}</strong><b>=</b><span id="unknown">?</span></div>`;
    return (
      `<div class="problem">${h("read", u("sound", 25), "reader", "听算式", t ? "" : 'id="read"')}${d}${h("hint", u("hint", 23) + "<span>提示</span>", "tipbutton", "看提示")}</div>` +
      `<div id="msg" aria-live="polite" class="${n ? "warn" : ""}">${i}${n ? B(109, "鼓励") : ""}</div><div class="answers">${e.choices.map((r, p) => h("choose:" + p, "<span>" + r + "</span>", "option c" + p + (e.miss.includes(r) ? " nope" : ""), "选择 " + r, e.miss.includes(r) ? "disabled" : "")).join("")}</div>`
    );
  }
  function ie() {
    if ((oe(), a.index === 5)) {
      at();
      return;
    }
    K.innerHTML = `<div class="status">${h("map", "<b>第 " + (a.level + 1) + " 关</b><span>" + ee[Y(a.level)] + "</span>" + u("down", 16), "level", "选择关卡，当前第 " + (a.level + 1) + " 关，" + ee[Y(a.level)])}${rt()}</div>${De(j())}`;
  }
  function at() {
    let e = $e(a);
    K.innerHTML = `<div class="final"><h2>${u("cup", 37)}${e === 5 ? "满星到站！" : "顺利到站！"}${B(e === 5 ? 111 : 110, "过关提示", 'id="cheer"')}</h2><div class="medals">${a.questions.map((t) => '<i class="' + (P(t) ? "" : "empty") + '">' + u("star", 43) + "</i>").join("")}</div><p>第 ${a.level + 1} 关 · 完成 5 步，收集 ${e} 颗星</p><div class="pair">${h("list", u("history") + "回看算式", "pale")}${h("again", "再玩一次", "pale")}${a.level === 29 ? h("stars", "查看成绩", "mainBtn") : h("next", "下一关" + u("next", 19), "mainBtn")}</div></div>`;
  }
  function X(e, t = false) {
    g && Ue();
    O();
    l.level = e;
    (t || !l.runs[e]) && (l.runs[e] = Xe(e, l.runs[e]));
    a = l.runs[e];
    W();
    ie();
    re = a.index;
    te();
    Q("start");
    se(620);
    scrollY > 0 && window.scrollTo(0, 0);
  }
  function lt(e) {
    let t = g === "redo" ? q : j();
    if (J || !t || t.miss.includes(t.choices[e])) return;
    const s = t.choices[e],
      n = g === "redo";
    if (s !== t.v) {
      t.miss.push(s);
      n ||
        ((l.wrong = l.wrong.filter((c) => c.key !== E(t))),
        l.wrong.unshift({
          key: E(t),
          a: t.a,
          op: t.op,
          b: t.b,
          v: t.v,
          level: a.level,
          wrong: s,
        }),
        (l.wrong = l.wrong.slice(0, 80)),
        W());
      n ? Me() : ie();
      select(n ? ".redo .answers" : ".answers").classList.add("shake");
      Q("try");
      return;
    }
    if (n) {
      l.wrong = l.wrong.filter((d) => d.key !== E(t));
      W();
      oe();
      H(
        "correct",
        u("star") + "订正成功",
        `<div class="sum">${E(t)} = ${t.v}${B("solved", "正确算式")}</div><p>${Re(t)}</p><div class="pair">${h("close", "返回游戏", "pale")}${l.wrong.length ? h("wrong", "继续订正", "mainBtn") : ""}</div>`,
      );
      Q("right");
      return;
    }
    J = true;
    K.classList.add("accepted");
    let o = le(".option")[e];
    o.classList.add("yes");
    o.insertAdjacentHTML("beforeend", u("ok"));
    select("#unknown").textContent = t.v;
    select("#unknown").classList.add("right");
    le("#board button").forEach((d) => (d.disabled = true));
    select("#msg").className = "good";
    select("#msg").textContent = P(t) ? "答对了！获得一颗星" : "这次算对啦，继续前进！";
    a.index++;
    const i = a.index === 5;
    i && (l.best[a.level] = Math.max(l.best[a.level] || 0, $e(a)));
    W();
    Q("go");
    tt(a.index, () => {
      J = false;
      K.classList.remove("accepted");
      ie();
      i ? (nt(42), Q("finish"), se(1350)) : se(200);
    });
  }
  const ct = (e, t = 5) =>
    U(t)
      .map((s) => '<i class="' + (s < e ? "" : "empty") + '">' + u("star", 15) + "</i>")
      .join("");
  function Ee(e) {
    ot = e;
    let t = ce
        .map((n, o) => h("page:" + o, o + 1, o === e ? "active" : "", n, 'aria-pressed="' + (o === e) + '"'))
        .join(""),
      s = U(6)
        .map((n) => {
          let o = e * 6 + n,
            i = l.runs[o];
          return h(
            "level:" + o,
            `<b>第 ${o + 1} 关</b><div>${ct(l.best[o] || 0)}</div><small>${o === a.level ? "所在关卡" : l.best[o] != null ? "已完成" : i != null && i.index ? "已走 " + i.index + " 步" : "去挑战"}</small>`,
            o === a.level ? "here" : "",
          );
        })
        .join("");
    H(
      "map",
      u("compass", 28) + "关卡地图",
      `<div class="routeTabs">${t}</div><div class="routeTitle"><h3>${ce[e]}</h3><span>${ee[e]}</span></div><div class="levels">${s}</div><p class="fine">每条线路有 6 关。可自由选关，进度会分别保留。</p>`,
    );
  }
  function dt() {
    H(
      "stars",
      u("cup", 28) + "我的成绩",
      `<div class="summary"><b>${Je()} / 150 颗星</b><span>已通过 ${it()} / 30 关</span></div>${ce.map((e, t) => h("page:" + t, `<span><b>${e}</b><small>${ee[t]}</small></span>${u("star", 21)}${U(6).reduce((s, n) => s + (l.best[t * 6 + n] || 0), 0)} / 30 ${u("next", 16)}`, "row")).join("")}<p class="fine">每步首次答对得 1 颗星。每关通关后计入历史最高星数。</p>`,
    );
  }
  function ft() {
    let e = a.questions
      .slice(0, a.index)
      .map(
        (t, s) =>
          `<div class="detail"><div>${P(t) ? u("star", 23) : u("ok", 21)}<b>${E(t)} = ${t.v}</b>${B("q" + s, "完整算式")}</div><p>${Re(t)}</p></div>`,
      )
      .join("");
    H(
      "history",
      u("history", 25) + "第 " + (a.level + 1) + " 关记录",
      `<p>每一步的结果，都是下一步的起点。${a.index && a.index < 5 ? B(108, "加油提示") : ""}</p>${e || '<div class="null">算对第一步，就能在这里看到算式。</div>'}${a.index < 5 ? "<p>现在来算　" + E(j()) + " = ?</p>" : ""}${h("close", "返回游戏", "mainBtn wide")}`,
    );
  }
  function ut() {
    let e = l.wrong
      .map((t, s) =>
        h(
          "redo:" + s,
          `<span><b>${E(t)} = ?</b><small>第 ${t.level + 1} 关　上次选了 ${t.wrong}</small></span>重练 ${u("next", 18)}`,
          "row",
        ),
      )
      .join("");
    H(
      "wrong",
      u("book", 25) + "错题本",
      e ||
        '<div class="null">' +
          u("cup", 64) +
          "<h3>还没有错题</h3><p>答错的算式会收在这里，重做答对后自动移出。</p></div>",
    );
  }
  function Me() {
    H("redo", u("book", 26) + "错题重练", De(q, true) + h("wrong", "返回错题本", "link"));
  }
  function ht() {
    const e = g === "redo",
      t = e ? q : j();
    let [s, n, o] = _e(t),
      i = "";
    if (t.op < 2 && Math.max(t.a, t.b, t.v) <= 20) {
      let d = t.op === 0 ? t.v : t.a;
      i =
        '<div class="dots">' +
        U(d)
          .map(
            (c) =>
              '<i class="' + (t.op === 0 ? (c >= t.a ? "plus" : "") : c >= t.v ? "minus" : "") + '"></i>',
          )
          .join("") +
        "</div>";
    }
    H(
      e ? "redoHint" : "hint",
      u("hint") + s,
      `<div class="sum">${E(t)} = ? ${B("current", "算式")}</div>${i}<div class="reason"><p>${n}</p>${o != null ? B(o, "提示") : ""}</div>${h("resume", "我再算算", "mainBtn wide")}`,
    );
  }
  function He() {
    const e = (t, s, n) =>
      h(
        "toggle:" + t,
        "<span><b>" + s + "</b><small>" + n + "</small></span><i></i>",
        "row switch " + (l[t] ? "on" : ""),
        "",
        'role="switch" aria-checked="' + l[t] + '"',
      );
    H(
      "settings",
      u("help", 25) + "玩法和设置",
      `<div class="reason"><p>每算对一步，小车就会前进一站。连续完成 5 步就到终点！</p>${B(107, "玩法")}</div><p>上一步的答案是下一步的第一个数。首次答对可得星星，点提示不扣星。点步数能回看算式。</p>${e("auto", "自动读题", "开始后自动读出每步算式和通关提示")}${e("fx", "游戏音效", "关闭后仍可点喇叭听算式")}${e("gentle", "慢速行驶", "让小车开慢一点，方便观察")}<p class="fine">电脑可按 1 至 4 选择答案，按空格读题。进度和错题只保存在当前浏览器。</p>${h("close", "知道了", "mainBtn wide")}`,
    );
  }
  function ke() {
    if (g === "redoHint") {
      Me();
      return;
    }
    let e = g === "settings";
    Ue();
    e && l.auto && se(120);
  }
  function pt(e) {
    var o, i;
    let [t, s] = e.dataset.do.split(":"),
      n = Number(s);
    if (!J) {
      if ((Ne(), t === "read")) {
        ne(D(g === "redo" ? q : j()), e);
        return;
      }
      if (t === "hear") {
        const d =
          s === "current"
            ? D(g === "redoHint" ? q : j())
            : s === "solved"
              ? D(q, true)
              : s.startsWith("q")
                ? D(a.questions[Number(s.slice(1))], true)
                : [n];
        ne(d, e);
        return;
      }
      switch ((O(), t)) {
        case "map":
          Ee(Y(a.level));
          break;
        case "stars":
          dt();
          break;
        case "page":
          Ee(n);
          break;
        case "level":
          X(n, n !== a.level && ((o = l.runs[n]) == null ? undefined : o.index) === 5);
          return;
        case "list":
          ft();
          break;
        case "choose":
          lt(n);
          return;
        case "next":
          X(a.level + 1, ((i = l.runs[a.level + 1]) == null ? undefined : i.index) === 5);
          return;
        case "again":
          X(a.level, true);
          return;
        case "hint":
          ht();
          break;
        case "change":
          if (a.index === 5 || (!a.index && !j().miss.length)) {
            X(a.level, true);
            return;
          }
          H(
            "change",
            u("shuffle") + "更换算式",
            `<p>换一组会从本关第一步重新出发，已获得的历史成绩和错题会保留。</p><div class="pair">${h("close", "接着算", "pale")}${h("again", "换一组", "mainBtn")}</div>`,
          );
          break;
        case "wrong":
          ut();
          break;
        case "redo": {
          const d = l.wrong[n];
          q = {
            ...d,
            miss: [],
            choices: qe(d.v, ve(d.level), d.op),
          };
          Me();
          break;
        }
        case "fx":
          l.fx = !l.fx;
          V.pause();
          oe();
          W();
          ge(l.fx ? "已开启游戏音效" : "音效已关闭，仍可点读");
          break;
        case "help":
          He();
          break;
        case "toggle":
          l[s] = !l[s];
          He();
          oe();
          W();
          break;
        case "resume":
        case "close":
          ke();
          return;
      }
      Q("tick");
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-do]");
    t ? pt(t) : e.target === R && ke();
  });
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || J || e.repeat) return;
    if (e.key === "Escape" && g) {
      ke();
      return;
    }
    if (e.key === "Tab" && g) {
      const s = le("#pop button:not(:disabled)"),
        n = s[0],
        o = s[s.length - 1];
      e.shiftKey && document.activeElement === n
        ? (o.focus(), e.preventDefault())
        : !e.shiftKey && document.activeElement === o && (n.focus(), e.preventDefault());
      return;
    }
    let t = g ? R : K;
    if (/^[1-4]$/.test(e.key)) {
      let s = t.querySelectorAll(".option")[Number(e.key) - 1];
      s && (e.preventDefault(), s.click());
    }
    if (e.code === "Space" && !e.target.matches("button")) {
      let s = t.querySelector(".reader");
      s && (e.preventDefault(), s.click());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (O(), V.pause());
  });
  re = a.index;
  ie();
  te();
  W();
  window.ResizeObserver ? new ResizeObserver(te).observe(fe) : window.addEventListener("resize", te);
})();
