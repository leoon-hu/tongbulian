(() => {
  const De = (() => {
      const e = [
          {
            w: 4,
            h: 3,
            name: "小熊门厅",
            holes: [],
            stock: {
              D: 6,
            },
          },
          {
            w: 5,
            h: 2,
            name: "星光走廊",
            holes: [],
            stock: {
              D: 5,
            },
          },
          {
            w: 6,
            h: 3,
            name: "饼干小屋",
            holes: [],
            stock: {
              I: 6,
            },
          },
          {
            w: 5,
            h: 3,
            name: "彩虹长廊",
            holes: [],
            stock: {
              I: 5,
            },
          },
          {
            w: 6,
            h: 4,
            name: "方糖厨房",
            holes: [],
            stock: {
              O: 6,
            },
          },
          {
            w: 7,
            h: 3,
            name: "阳光露台",
            holes: [],
            stock: {
              I: 7,
            },
          },
          {
            w: 3,
            h: 3,
            name: "花心小院",
            holes: [4],
            stock: {
              D: 4,
            },
          },
          {
            w: 4,
            h: 4,
            name: "四季角落",
            holes: [0, 3, 12, 15],
            stock: {
              D: 6,
            },
          },
          {
            w: 5,
            h: 3,
            name: "茉莉茶室",
            holes: [6, 7, 8],
            stock: {
              I: 4,
            },
          },
          {
            w: 5,
            h: 4,
            name: "蔷薇花廊",
            holes: [0, 5, 14, 19],
            stock: {
              O: 4,
            },
          },
          {
            w: 5,
            h: 5,
            name: "丁香庭院",
            holes: [0, 7, 24],
            stock: {
              D: 11,
            },
          },
          {
            w: 6,
            h: 4,
            name: "薄荷温室",
            holes: [0, 9, 15],
            stock: {
              I: 7,
            },
          },
          {
            w: 3,
            h: 2,
            name: "拐角露台",
            holes: [],
            stock: {
              L: 2,
            },
          },
          {
            w: 4,
            h: 3,
            name: "风车小屋",
            holes: [],
            stock: {
              L: 4,
            },
          },
          {
            w: 5,
            h: 4,
            name: "蘑菇书房",
            holes: [0, 19],
            stock: {
              L: 6,
            },
          },
          {
            w: 4,
            h: 4,
            name: "旋转舞厅",
            holes: [],
            stock: {
              T: 4,
            },
          },
          {
            w: 5,
            h: 4,
            name: "蝴蝶花圃",
            holes: [0, 6, 13, 19],
            stock: {
              T: 4,
            },
          },
          {
            w: 6,
            h: 5,
            name: "月亮剧场",
            holes: [],
            stock: {
              L: 10,
            },
          },
          {
            w: 4,
            h: 3,
            name: "拼花门厅",
            holes: [],
            stock: {
              D: 2,
              O: 2,
            },
          },
          {
            w: 5,
            h: 3,
            name: "木马乐园",
            holes: [],
            stock: {
              I: 3,
              D: 3,
            },
          },
          {
            w: 4,
            h: 4,
            name: "积木教室",
            holes: [],
            stock: {
              T: 2,
              L: 2,
              D: 1,
            },
          },
          {
            w: 5,
            h: 4,
            name: "星星餐厅",
            holes: [0, 19],
            stock: {
              L: 2,
              T: 2,
              O: 1,
            },
          },
          {
            w: 6,
            h: 4,
            name: "宝石塔楼",
            holes: [8],
            stock: {
              I: 3,
              T: 2,
              L: 2,
            },
          },
          {
            w: 6,
            h: 5,
            name: "彩虹城堡",
            holes: [14],
            stock: {
              I: 4,
              T: 2,
              L: 3,
            },
          },
        ],
        t = {
          D: [
            [0, 0],
            [1, 0],
          ],
          I: [
            [0, 0],
            [1, 0],
            [2, 0],
          ],
          O: [
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1],
          ],
          L: [
            [0, 0],
            [0, 1],
            [1, 1],
          ],
          T: [
            [0, 0],
            [1, 0],
            [2, 0],
            [1, 1],
          ],
          S: [[0, 0]],
        },
        s = {},
        n = {
          D: 2,
          I: 2,
          O: 1,
          L: 4,
          T: 4,
          S: 1,
        };
      for (const i of Object.keys(t)) {
        let d = t[i];
        s[i] = [d];
        for (let u = 1; u < n[i]; u++) {
          const h = Math.max(...d.map((m) => m[1]));
          d = d.map(([m, w]) => [h - w, m]).sort((m, w) => m[1] - w[1] || m[0] - w[0]);
          s[i].push(d);
        }
      }
      function r(i, d = 0) {
        const u = s[i];
        return u[((d % u.length) + u.length) % u.length];
      }
      function f(i, d = []) {
        const { w: u, h, holes: m, stock: w } = i,
          L = {
            ...w,
          },
          l = Object.keys(w),
          a = new Uint8Array(u * h),
          H = Number.isInteger,
          z = (y, W, Z) => y.every(([T, M]) => W + T < u && Z + M < h && !a[(Z + M) * u + W + T]);
        let S = a.length;
        for (const y of m) {
          if (!H(y) || y < 0 || y >= a.length || a[y]) return null;
          a[y] = 1;
          S--;
        }
        if (
          l.some((y) => !s[y] || !H(L[y]) || L[y] < 0) ||
          l.reduce((y, W) => y + L[W] * t[W].length, 0) !== S
        )
          return null;
        for (const y of d) {
          if (!y) return null;
          const { type: W, r: Z, x: T, y: M } = y;
          if (!(L[W] > 0) || ![Z, T, M].every(H) || Z < 0 || Z > 3 || T < 0 || M < 0) return null;
          const $ = r(W, Z);
          if (!z($, T, M)) return null;
          for (const [we, ke] of $) a[(M + ke) * u + T + we] = 1;
          L[W]--;
        }
        const I = Array.from(a, () => []);
        for (const y of l)
          L[y] &&
            s[y].forEach((W, Z) => {
              for (let T = 0; T < h; T++)
                for (let M = 0; M < u; M++) {
                  if (!z(W, M, T)) continue;
                  const $ = W.map(([we, ke]) => (T + ke) * u + M + we);
                  I[$[0]].push({
                    move: {
                      type: y,
                      r: Z,
                      x: M,
                      y: T,
                    },
                    indexes: $,
                  });
                }
            });
        const K = [],
          Se = new Set();
        function Ye(y) {
          for (; a[y];) y++;
          if (y === a.length) return true;
          const W = a.join("") + ":" + l.map((Z) => L[Z]).join();
          if (Se.has(W)) return false;
          for (const { move: Z, indexes: T } of I[y])
            if (!(!L[Z.type] || T.some((M) => a[M]))) {
              for (const M of T) a[M] = 1;
              if ((L[Z.type]--, K.push(Z), Ye(y + 1))) return true;
              K.pop();
              L[Z.type]++;
              for (const M of T) a[M] = 0;
            }
          Se.add(W);
          return false;
        }
        return Ye(0) ? K : null;
      }
      return {
        levels: e,
        shapes: t,
        cells: r,
        solve: f,
      };
    })(),
    Q = {
      close: "M6 6l12 12M18 6 6 18",
      up: "m7 14 5-5 5 5",
      down: "m6 9 6 6 6-6",
      next: "m9 6 6 6-6 6",
      prev: "m15 6-6 6 6 6",
      arrow: "M3 12h17m-6-6 6 6-6 6",
      check: "m4 12 5 5L20 6",
      undo: "M4 9a9 9 0 1 1 .5 7M4 4v6h6",
      audio: "M3 9h4l5-5v16l-5-5H3Zm13-1q3 4 0 8m3-11q6 7 0 14",
      mute: "M3 9h4l5-5v16l-5-5H3ZM17 10l5 5m0-5L17 15",
      back: "M9 5h11q2 0 2 2v10q0 2-2 2H9q-1 0-2-1l-5-6 5-6q1-1 2-1Zm3 4 6 6m0-6-6 6",
      flag: "M5 21V4q4-2 7 0t8 0v10q-4 2-8 0t-7 0",
      lock: "M7 10V8a5 5 0 0 1 10 0v2M5 10h14v11H5zM12 14v3",
      pause: "M8 5v14M16 5v14",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM9 9a3 3 0 1 1 5 2.3q-2 1-2 2.7M12 17h.01",
      map: "m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15",
      clock: "M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM10 2h4m-2 4V3m0 11 3-3m3-3 2-2",
      star: "m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4L7 14.5l-5-5 7-1Z",
    },
    k = (e, t = 20) =>
      `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e === "pause" ? 4 : e === "check" ? 3 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="${Q[e]}"/></svg>`,
    Je = {
      map: '<path d="m3 8 9-4 9 4 9-4 2 22-11 4-9-4-10 4Z" fill="#fff3b2" stroke="#7653a5" stroke-width="2"/><path d="m4 16 10 4 5-4 11 5v4l-9 4-8-4-10 4Z" fill="#73df9c"/><path d="M11 5v21m10 3V9" stroke="#efa54d" stroke-width="1.7"/><path d="M16 10C16-1 31-1 31 10Q30 15 23 21Q16 14 16 10" fill="#ff6e54" stroke="#c93f4b" stroke-width="1.4"/><circle cx="23.5" cy="9" r="3.5" fill="white"/>',
      bolt: '<path d="M16 2h12l-8 12h8L10 32l4-14H6Z" fill="#ffcb2c" stroke="#fb8e19" stroke-width="2" stroke-linejoin="round"/><path d="M17 3h9L12 16H8Z" fill="#fff49c"/><path d="M16 17h8L12 28Z" fill="#ffe864"/>',
      book: '<g transform="rotate(8 16 16)"><rect x="5" y="3" width="24" height="29" rx="4" fill="#c83162"/><rect x="7" y="22" width="22" height="8" rx="3" fill="#fff3d4"/><rect x="5" y="2" width="24" height="24" rx="4" fill="#ff7870"/><path d="M10 3v22m3 2v6l3-2 3 2v-6" fill="#60dbff" stroke="#cf4356" stroke-width="1.4"/><path d="M15 9h9m-9 5h7" stroke="white" stroke-width="2.6" stroke-linecap="round"/></g>',
      star: '<path d="M15.2 3Q17 0 19 3L23 11 32 12Q35 13 33 16L26 22 28 30Q28 34 25 32L17 28 9 32Q6 34 6 30L8 22 1 16Q-1 13 2 12L11 11Z" fill="#ffb515" stroke="#e9880c" stroke-width="1.6"/><path d="M17 3 21 13 31 14 23 20 26 29 17 24 8 29 11 20 3 14 13 13Z" fill="#ffda39"/><path d="M17 3v15L3 14l10-1Z" fill="#fff492"/><path d="m17 18 14-4-8 6 3 9Z" fill="#ffc020"/>',
      lamp: '<path d="M12 24c0-5-6-5-6-12A11 11 0 1 1 28 12C28 19 22 19 22 24Z" fill="#ffdb49" stroke="#ee971b" stroke-width="2"/><path d="M11 12q0-5 5-6" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M15 24v-7l-3-3m7 10v-7l3-3" fill="none" stroke="#f6980f" stroke-width="2"/><rect x="11" y="24" width="12" height="6" rx="2.6" fill="#6874ac"/><rect x="14" y="30" width="6" height="2" rx="1" fill="#55639c"/><path d="M12 27h10" stroke="#c4dcff"/>',
    },
    A = (e, t = 24) =>
      `<svg aria-hidden="true" class="art ${e}" width="${t}" height="${t}" viewBox="0 0 34 34">${Je[e]}</svg>`,
    p = (e, t, s = "", n = "", r = "") =>
      `<button type="button" data-a="${e}" class="${s}" ${n ? 'aria-label="' + n + '"' : ""} ${r}>${t}</button>`,
    Ue = k("arrow"),
    Et = k("next", 17),
    Ve = (e) =>
      '<span class="stars">' +
      [1, 2, 3].map((t) => (e >= t ? A("star", 30) : k("star", 29))).join("") +
      "</span>",
    Ge = (e, t = 0) =>
      Array.from(
        {
          length: e,
        },
        (s, n) => n + t,
      ),
    qe = (e) => {
      e = e.slice();
      for (let t = e.length - 1; t; t--) {
        const s = Math.floor(Math.random() * (t + 1));
        [e[t], e[s]] = [e[s], e[t]];
      }
      return e;
    };
  Q.play = "M7 3v18l14-9Z";
  Q.pen = "m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Z M14 6l4 4";
  Q.plus = "M5 12h14M12 5v14";
  Q.minus = "M5 12h14";
  Q.rotate = "M20 10a8.4 8.4 0 1 0-.6 6.1M20 4v6h-6";
  Q.erase = "m3 14 10-10q1-1 2 0l6 6q1 1 0 2l-8 8H8l-5-5zM8 9l9 7m-6 4h10";
  Q.clear = "M4 7h16M10 3h4l1 4H9Zm-4 4 1 13q0 1 1 1h8q1 0 1-1l1-13m-8 4v6m4-6v6";
  Q.grid = "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z";
  Je.tiles =
    '<path d="m2 16 10 4v10L2 25Z" fill="#288abb"/><path d="m12 20 18-10v10L12 30Z" fill="#144f87"/><path d="M2 16 20 7l10 4-18 10Z" fill="#72ddff"/><g transform="translate(2 -4)"><path d="m1 12 10 5v5L1 17Z" fill="#ee7621"/><path d="m11 17 17-9v6l-17 8Z" fill="#bf561f"/><path d="m1 12 17-8 10 4-17 9Z" fill="#ffce4a"/></g>';
  const pe = [
      ["#ffea8e", "#ffc431", "#f5a21c", "#b9660c", "#944b13"],
      ["#80efd6", "#34c6ac", "#0aa690", "#087662", "#065e54"],
      ["#9ddfff", "#53baf7", "#3297e6", "#186cb5", "#1c5491"],
      ["#ffb48d", "#ff8761", "#f0614c", "#c04328", "#993123"],
      ["#d7c7ff", "#b29aff", "#9574ea", "#6a47b9", "#553194"],
      ["#dcfa98", "#9add5e", "#72c444", "#51972d", "#437829"],
    ],
    vt =
      '<svg class="plant" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="51" cy="83" rx="33" ry="8" fill="#99542a40"/><path d="M26 48h48l-6 34q-18 12-36 0Z" fill="#c56029" stroke="#853914" stroke-width="3"/><path d="m32 58 6 23q9 4 18 2l3-25" fill="#f58c4b"/><rect x="21" y="44" width="58" height="15" rx="6" fill="#ffa75b" stroke="#9a471a" stroke-width="3"/><path d="M50 47C29 23 36 13 49 5Q69 18 50 47M47 52Q13 56 9 23 36 16 47 52M50 52Q58 17 90 25 86 55 50 52Z" fill="#78c749" stroke="#33752c" stroke-width="3"/><path d="m18 31 19 14m23 0 20-13M50 15v23" stroke="#398d2d" stroke-width="3" stroke-linecap="round"/><path d="M49 28C35 5 15 33 36 39 15 58 43 67 49 52 57 70 83 55 64 39 87 26 61 6 49 28Z" fill="#fffbea" stroke="#b87829" stroke-width="2"/><circle cx="50" cy="40" r="10" stroke="#dd7e06" stroke-width="2" fill="#ffce18"/></svg>',
    gt = () =>
      '<svg width="0" height="0"><defs>' +
      pe
        .map(
          ([e, t, s], n) =>
            '<linearGradient x1=".25" y1="0" x2=".6" y2="1" id="tone' +
            n +
            '"><stop stop-color="' +
            e +
            '"/><stop offset=".4" stop-color="' +
            t +
            '"/><stop offset="1" stop-color="' +
            s +
            '"/></linearGradient>',
        )
        .join("") +
      '<pattern width="170" height="104" patternUnits="userSpaceOnUse" id="grain"><path d="M-5 30Q25 21 68 29T175 28M-8 68Q35 57 65 67T175 68M-6 88Q48 78 101 90T177 87M21 15Q73 8 112 14M85 54Q120 58 140 52" stroke="#833b0b" stroke-width="2.3" opacity=".13" fill="none"/><ellipse cx="65" cy="48" rx="25" ry="5" stroke="#fff" fill="none" stroke-width="2" opacity=".24"/><ellipse cx="65" cy="48" rx="14" ry="3" fill="#72441f" opacity=".1"/></pattern></defs></svg>';
  function yt(e) {
    const t = new Map(),
      s = (l, a) => l + "," + a,
      n = (l, a, H, z) => {
        const S = s(l, a),
          I = s(H, z);
        t.get(I) === S ? t.delete(I) : t.set(S, I);
      },
      r = [],
      f = (l, a) => e.some(([H, z]) => l === H && a === z);
    for (const [l, a] of e)
      (f(l, a - 1) || n(l, a, l + 1, a),
        f(l + 1, a) ? r.push("M" + (l + 1) * 100 + " " + (100 * a + 11) + "v78") : n(l + 1, a, l + 1, a + 1),
        f(l, a + 1) ? r.push("M" + (l * 100 + 11) + " " + (a + 1) * 100 + "h78") : n(l + 1, a + 1, l, a + 1),
        f(l - 1, a) || n(l, a + 1, l, a));
    let i = t.keys().next().value;
    const d = [];
    for (let l = 0; l < t.size; l++) (d.push(i.split(",").map(Number)), (i = t.get(i)));
    const u = d.length,
      h = d.filter(([l, a], H) => {
        const [z, S] = d[(H + u - 1) % u],
          [I, K] = d[(H + 1) % u];
        return (l - z) * (K - a) !== (a - S) * (I - l);
      }),
      m = h.length,
      w = h.map(([l, a], H) => {
        const [z, S] = h[(H + m - 1) % m],
          [I, K] = h[(H + 1) % m];
        return [
          l * 100 - (Math.sign(a - S) + Math.sign(K - a)) * 5,
          a * 100 + (Math.sign(l - z) + Math.sign(I - l)) * 5 - 2,
        ];
      });
    return [
      w
        .map(([l, a], H) => {
          const [z, S] = w[(H + m - 1) % m],
            [I, K] = w[(H + 1) % m];
          return (
            (H ? "L" : "M") +
            (l + Math.sign(z - l) * 12) +
            " " +
            (a + Math.sign(S - a) * 12) +
            "Q" +
            l +
            " " +
            a +
            " " +
            (l + Math.sign(I - l) * 12) +
            " " +
            (a + Math.sign(K - a) * 12)
          );
        })
        .join("") + "Z",
      r.join(""),
    ];
  }
  const xe = {};
  function ue(e) {
    const { type: t, r: s, color: n } = e,
      r = t + s + "_" + n;
    if (xe[r]) return xe[r];
    const f = De.cells(t, s),
      [i, d] = yt(f),
      u = le(t, s),
      [, , , h, m] = pe[n],
      w = ([L, l], a) =>
        '<g transform="translate(' +
        (100 * L + a) +
        " " +
        (100 * l + (a === 21 ? 18 : 75)) +
        ')"><circle r="5" cy="1" fill="' +
        m +
        '" opacity=".58"/><circle r="3.8" cy="-.8" fill="#fff8dc" opacity=".8"/></g>';
    return (xe[r] =
      '<svg class="tile" aria-hidden="true" viewBox="0 0 ' +
      u.w * 100 +
      " " +
      u.h * 100 +
      '"><path d="' +
      i +
      '" stroke-width="4" stroke="' +
      m +
      '" fill="' +
      h +
      '" transform="translate(0 5)"/><path d="' +
      i +
      '" stroke="' +
      h +
      '" stroke-width="3" fill="url(#tone' +
      n +
      ')"/><path d="' +
      i +
      '" fill="url(#grain)" stroke="#fffeeb" stroke-opacity=".42" stroke-width="3"/><path d="' +
      d +
      '" fill="none" stroke="' +
      m +
      '" stroke-dasharray="6 6" stroke-width="2" opacity=".39"/>' +
      w(f[0], 21) +
      w(f[f.length - 1], 79) +
      "</svg>");
  }
  const Pe = (e) => "./audio/" + e + ".mp3",
    {
      cards: bt,
      voices: wt,
      methodText: kt,
    } = {
      voices: {
        base: "6a8cbeec3afc",
        flower: "99f2ce5c15ab",
        bend: "354ad7678ea3",
        mix: "a896827ce7a1",
        free: "748c9afa4147",
        guide: "0d6a54862a6c",
        stuck: "2744b506aeb8",
        wrong: "ee3d54baaa74",
        play: "002b619e7495",
        complete: "7ce1406058f5",
        divide: "68b658d69886",
        area: "e43b1645ed6f",
        subtract: "4eda1855f2d3",
        cut: "d8be5613cf09",
        per: "4e43e570efb5",
        rotate: "37ffc9455acf",
        times: "3679d21b14a1",
        sum: "faf5ead2a701",
        remain: "0c9403ab6e94",
        q0: "5b27ad416775",
        q1: "084e7b1193bd",
        q2: "672122792c43",
        q3: "cbc70e14c34f",
        q4: "6365d8e0fedf",
        q5: "d49176c40be1",
        q6: "856c05a492b1",
        q7: "3a7826582be5",
        q8: "baf02bfce8c9",
        q9: "a07f7e3bc0c5",
        q10: "e8d9e62c8c9e",
        q11: "ba82d4e6c0b5",
        q12: "477dbbde5917",
        q13: "1900592650ce",
        q14: "83ff2ad5bd6e",
        q15: "b472e9a6b5df",
        q16: "ddc67c7647f9",
        q17: "815d8f6fb03a",
        q18: "67e87ba287c8",
        q19: "0a252ff8f1ce",
        q20: "05ede6980434",
        q21: "aa0996a2e192",
        q22: "6343235db840",
        q23: "83397bdbb905",
      },
      cards: [
        [
          "每块砖占2格。铺满12格，一共要几块砖？",
          6,
          "块",
          "12 ÷ 2 = 6 块",
          "每两格放一块砖，一共能分成六组。",
          "divide",
        ],
        [
          "每排5格，共2排。地板一共有多少格？",
          10,
          "格",
          "5 × 2 = 10 格",
          "两排都有五格，合起来是十格。",
          "area",
        ],
        [
          "一排有6格。3格长的砖横着铺，一排要几块？",
          2,
          "块",
          "6 ÷ 3 = 2 块",
          "只看其中一排，两块长砖正好接成六格。",
          "divide",
        ],
        [
          "每排5格，一共有3排。地板有多少格？",
          15,
          "格",
          "5 × 3 = 15 格",
          "每排五格，三排就是三个五。",
          "area",
        ],
        [
          "大方砖每块占4格。铺满24格要几块？",
          6,
          "块",
          "24 ÷ 4 = 6 块",
          "每块大方砖占两排两列，一块就盖住四格。",
          "divide",
        ],
        [
          "每排7格，一共有3排。铺满要盖住多少格？",
          21,
          "格",
          "7 × 3 = 21 格",
          "每排七格，三排是二十一格。",
          "area",
        ],
        ["9格里有一盆花，能铺砖的有多少格？", 8, "格", "9 − 1 = 8 格", "花盆占的那一格不用铺。", "subtract"],
        [
          "16格里有4盆花。剩下的用双格砖铺，要几块？",
          6,
          "块",
          "(16 − 4) ÷ 2 = 6 块",
          "减去四个角上的花盆，还要铺十二格。",
          "cut",
        ],
        [
          "15格里有3盆花，可以铺几块3格砖？",
          4,
          "块",
          "(15 − 3) ÷ 3 = 4 块",
          "花盆占三格，余下十二格。每块三格。",
          "cut",
        ],
        [
          "20格里有4格放花，要铺砖的有多少格？",
          16,
          "格",
          "20 − 4 = 16 格",
          "左右两边的四盆花合起来占四格。",
          "subtract",
        ],
        [
          "25格里有3盆花。用双格砖铺，要几块？",
          11,
          "块",
          "(25 − 3) ÷ 2 = 11 块",
          "可铺二十二格，每两格用一块砖。",
          "cut",
        ],
        [
          "每排6格，共4排，3格放花。能铺砖的有多少格？",
          21,
          "格",
          "6 × 4 − 3 = 21 格",
          "先算出长方形有二十四格，再去掉三格。",
          "subtract",
        ],
        [
          "2块一样的拐角砖铺满6格。每块占几格？",
          3,
          "格",
          "6 ÷ 2 = 3 格",
          "把六格平均分成两份，每份三格。",
          "per",
        ],
        [
          "拐角砖原来占3格。转了个方向，现在占几格？",
          3,
          "格",
          "转动前后都是 3 格",
          "形状和大小不变，转动只改变朝向。",
          "rotate",
        ],
        [
          "20格里有2盆花。用3格的拐角砖，要几块？",
          6,
          "块",
          "(20 − 2) ÷ 3 = 6 块",
          "空地有十八格，六块拐角砖正好铺满。",
          "cut",
        ],
        [
          "4块一样的丁字砖铺满16格。每块占几格？",
          4,
          "格",
          "16 ÷ 4 = 4 格",
          "每块丁字砖都有四个小方格。",
          "per",
        ],
        [
          "5列4排，4格放花。铺满要几块丁字砖？",
          4,
          "块",
          "(5 × 4 − 4) ÷ 4 = 4 块",
          "十六格空地，每块丁字砖占四格。",
          "cut",
        ],
        ["每块拐角砖占3格，10块一共铺多少格？", 30, "格", "3 × 10 = 30 格", "十个三相加就是三十。", "times"],
        [
          "2块大方砖和2块双格砖，一共铺多少格？",
          12,
          "格",
          "4 × 2 + 2 × 2 = 12 格",
          "大方砖占八格，双格砖占四格。",
          "sum",
        ],
        [
          "15格里先铺3块3格砖，还剩多少格？",
          6,
          "格",
          "15 − 3 × 3 = 6 格",
          "三块三格砖占九格，剩下六格铺双格砖。",
          "remain",
        ],
        [
          "16格里先铺2块丁字砖和2块拐角砖，还剩几格？",
          2,
          "格",
          "16 − 4 × 2 − 3 × 2 = 2 格",
          "丁字砖占八格，拐角砖占六格，还差一块双格砖。",
          "remain",
        ],
        [
          "2块拐角砖和2块丁字砖，一共占多少格？",
          14,
          "格",
          "3 × 2 + 4 × 2 = 14 格",
          "只算这两种砖，先不算大方砖。",
          "sum",
        ],
        [
          "24格里留一格放花。铺砖的面积是多少格？",
          23,
          "格",
          "24 − 1 = 23 格",
          "一格花盆不铺砖，其余二十三格都铺满。",
          "subtract",
        ],
        [
          "30格里一格放花。先铺4块3格砖，还剩多少格？",
          17,
          "格",
          "30 − 1 − 3 × 4 = 17 格",
          "减去花盆和十二格长砖，剩下十七格。",
          "remain",
        ],
      ],
      methodText: {
        divide: "看看一块砖能盖住几格，用格数除以每块砖占的格数。",
        area: "数一数每排有几格，再乘以总排数。",
        subtract: "先算整个长方形的格数，再减去花盆占的格数。",
        cut: "先去掉花盆占的格子，再想想每块砖占几格。",
        per: "把铺好的格子平均分给每块砖，看看每块能分到几格。",
        rotate: "转一转，数一数，砖上的小方格有没有变多或变少？",
        times: "每块砖占的格数，乘以砖的块数，就是铺好的面积。",
        sum: "先算每种砖各占几格，再把格数加起来。",
        remain: "从能铺砖的格数里，减去题目中先铺好的那些格。",
      },
    },
    select = (e) => document.querySelector(e),
    Re = (e) => Array.from(document.querySelectorAll(e)),
    se = select("#game"),
    G = select("#modal"),
    Ze = select("#shade"),
    Y = select("#voice"),
    _ = select("#fx"),
    { levels: Ce, shapes: Fe, cells: Oe, solve: Me } = De,
    Le = {
      D: 2,
      I: 2,
      O: 1,
      L: 4,
      T: 4,
      S: 1,
    },
    oe = {
      D: "双格砖",
      I: "三格长砖",
      O: "大方砖",
      L: "拐角砖",
      T: "丁字砖",
      S: "小方砖",
    },
    xt = ["认识地砖", "绕开花盆", "转动拼块", "组合挑战"],
    Mt = ["蜂蜜黄", "薄荷绿", "天空蓝", "珊瑚红", "葡萄紫", "青苹果"],
    $e = "tile.cottage.v1",
    ie = (e = false) => ({
      placed: [],
      type: e ? "D" : null,
      r: 0,
      undo: [],
      wrong: [],
      passed: false,
      opts: [],
      color: 0,
    }),
    _e = () => ({
      n: 0,
      stages: {},
      best: {},
      sound: true,
      free: false,
      studio: {
        ...ie(true),
        w: 5,
        h: 4,
      },
    });
  let Be,
    o = _e(),
    E = "",
    ee,
    J = "",
    Ae,
    Ee = false,
    c = null,
    b = null,
    de = 0,
    q = null,
    et = 0;
  try {
    const e = JSON.parse(localStorage.getItem($e));
    e && e.stages && e.studio && e.best && Ce[e.n] && (o = e);
  } catch {}
  select("#defs").innerHTML = gt();
  const g = () => (o.free ? o.studio : o.stages[o.n]),
    x = () =>
      o.free
        ? {
            w: o.studio.w,
            h: o.studio.h,
            holes: [],
            name: "自由铺",
            stock: {
              D: 99,
              I: 99,
              O: 99,
              L: 99,
              T: 99,
              S: 99,
            },
          }
        : Ce[o.n],
    re = () => bt[o.n],
    X = () => (b ? b.placed : g().placed),
    tt = (e) => e.reduce((t, s) => t + s, 0),
    fe = () => x().w * x().h - x().holes.length,
    We = () => tt(X().map((e) => Fe[e.type].length)),
    O = () => !b && fe() === We(),
    Ne = () => !o.free && O() && g().passed,
    ae = (e) => x().stock[e] - X().filter((t) => t.type === e).length,
    st = (e) => "第 " + (e + 1) + " 关",
    ze = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    He = () => tt(Object.values(o.best)),
    le = (e, t) => {
      const s = Oe(e, t);
      return {
        w: 1 + Math.max(...s.map((n) => n[0])),
        h: 1 + Math.max(...s.map((n) => n[1])),
      };
    },
    he = (e, t = x().w) => Oe(e.type, e.r).map(([s, n]) => e.x + s + (e.y + n) * t);
  function me() {
    const e = Array(x().w * x().h).fill(-1);
    for (const t of x().holes) e[t] = -2;
    X().forEach((t, s) => he(t).forEach((n) => (e[n] = s)));
    return e;
  }
  function nt(e, t = me()) {
    const { w: s, h: n } = x(),
      r = le(e.type, e.r);
    return (
      e.x >= 0 &&
      e.y >= 0 &&
      e.x + r.w <= s &&
      e.y + r.h <= n &&
      ae(e.type) > 0 &&
      he(e).every((f) => t[f] === -1)
    );
  }
  const ot = {
    D: 2,
    I: 0,
    O: 1,
    L: 3,
    T: 4,
    S: 5,
  };
  function ce(e = g().type) {
    if (o.free) return g().color;
    if (o.n >= 18) return ot[e];
    const t = new Set(
      X()
        .slice(-2)
        .map((s) => s.color),
    );
    for (let s = 0; s < 6; s++) {
      const n = (X().length + s) % 6;
      if (!t.has(n)) return n;
    }
    return 0;
  }
  function rt() {
    if (!g()) {
      const t = (o.stages[o.n] = ie());
      o.n === 0 &&
        !o.best[0] &&
        (t.placed = [
          {
            type: "D",
            r: 0,
            x: 0,
            y: 0,
            color: 0,
          },
          {
            type: "D",
            r: 1,
            x: 0,
            y: 1,
            color: 1,
          },
        ]);
    }
    const e = g();
    if (
      (!b &&
        !O() &&
        (!e.type || ae(e.type) <= 0) &&
        ((e.type = Object.keys(x().stock).find((t) => ae(t) > 0)), (e.r = 0)),
      !o.free && !e.opts.length)
    ) {
      const t = re()[1],
        s = qe([t - 2, t - 1, t + 1, t + 2].filter((n) => n > 0));
      e.opts = qe([t, ...s.slice(0, 2)]);
    }
  }
  function at() {
    try {
      localStorage.setItem($e, JSON.stringify(o));
    } catch {
      Ee || ((Ee = true), D("暂时不能保存进度，可以继续玩"));
    }
  }
  function D(e) {
    clearTimeout(Ae);
    select("#toast").textContent = e;
    select("#toast").classList.add("on");
    Ae = setTimeout(() => select("#toast").classList.remove("on"), 1800);
  }
  function P() {
    Re(".listen").forEach((e) => {
      const t = !Y.paused && e.dataset.a === "say-" + J;
      t !== e.classList.contains("speaking") &&
        (e.classList.toggle("speaking", t),
        e.setAttribute("aria-pressed", String(t)),
        (e.querySelector(".speaker").innerHTML = k(t ? "pause" : "audio", 21)));
    });
  }
  function C() {
    clearTimeout(Be);
    J = "";
    Y.onerror = null;
    Y.pause();
    _.pause();
    P();
  }
  function ve() {
    ["base", "flower", "bend", "mix", "free"].includes(J) || C();
  }
  function N(e) {
    !o.sound || !Y.paused || (_.pause(), (_.src = Pe(e)), (_.volume = 0.58), _.play().catch(() => {}));
  }
  function R(e, t = false) {
    if (t && !o.sound) return;
    if (J === e && !Y.paused && !t) {
      C();
      return;
    }
    C();
    J = e;
    const s = () => {
      J === e && (C(), t || D("录音加载失败，请再点一次"));
    };
    Y.onerror = s;
    Y.src = Pe(wt[e]);
    Y.play()
      .then(P)
      .catch((n) => {
        n.name !== "AbortError" && s();
      });
    P();
  }
  Y.onended = () => {
    J = "";
    P();
  };
  Y.onpause = P;
  const ne = (e, t = "", s = "", n = "听讲解") =>
    p("say-" + e, '<i class="speaker">' + k("audio", 21) + "</i>" + t, "listen " + s, n);
  function it() {
    select("#left").innerHTML =
      p("levels", A("map") + "关卡", "nav") +
      p(o.free ? "back" : "free", o.free ? k("prev", 16) + "回闯关" : A("tiles") + "自由铺", "nav");
    select("#right").innerHTML =
      p("levels", A("star") + He(), "nav bank", "已得 " + He() + " 颗星，查看关卡") +
      p(
        "sound",
        k(o.sound ? "audio" : "mute", 21),
        "nav circle",
        o.sound ? "关掉音效" : "打开音效",
        'aria-pressed="' + o.sound + '"',
      ) +
      p("help", k("help", 22), "nav circle", "怎么玩");
  }
  function Lt() {
    const e = x(),
      t = We(),
      s = o.free
        ? A("tiles", 25) + "<strong>自由铺</strong>"
        : p("levels", st(o.n) + k("down", 16), "flag", "选择关卡") + "<strong>" + e.name + "</strong>",
      n =
        !o.free && O()
          ? '<span class="finished">' + k("check", 19) + " 拼铺完成</span>"
          : '<div class="meter"><i style="width:' +
            (t * 100) / fe() +
            '%"></i></div><span>已铺 <b>' +
            t +
            "</b> / " +
            fe() +
            " 格</span>";
    return '<div class="bar"><div>' + s + '</div><div class="progress">' + n + "</div></div>";
  }
  function lt(e) {
    const { w: t, h: s } = x(),
      n = le(e.type, e.r);
    return (
      "left:" +
      (100 * e.x) / t +
      "%;top:" +
      (100 * e.y) / s +
      "%;width:" +
      (100 * n.w) / t +
      "%;height:" +
      (100 * n.h) / s +
      "%"
    );
  }
  function Ht() {
    const e = x(),
      t = g(),
      s = me(),
      n = c != null && c.move ? he(c.move) : [],
      r = !!b || (!o.free && O()),
      f = s
        .map((d, u) => {
          const h = "第" + (Math.floor(u / e.w) + 1) + "排第" + ((u % e.w) + 1) + "格";
          if (d === -2)
            return '<div class="cell flower" role="img" aria-label="' + h + '，花盆">' + vt + "</div>";
          const m = n.includes(u),
            w = d >= 0 ? oe[X()[d].type] + "，点一下收回" : m ? "提示位置" : "空格";
          return p(
            "pos-" + u,
            m ? k("plus", 23) : "",
            "cell" + (m ? " suggested" : "") + (d >= 0 ? " occupied" : ""),
            h + "，" + w,
            r ? "disabled" : "",
          );
        })
        .join(""),
      i = X()
        .map(
          (d, u) =>
            '<div aria-hidden="true" class="fixed' +
            (c != null && c.drop && u >= t.placed.length - c.drop ? " discard" : "") +
            '" style="' +
            lt(d) +
            '">' +
            ue(d) +
            "</div>",
        )
        .join("");
    return (
      '<div class="scene"><div class="frame"><div id="floor" style="--col:' +
      e.w +
      ";--row:" +
      e.h +
      '">' +
      f +
      i +
      '</div></div><div class="measure"><i></i>' +
      e.h +
      " 排 × " +
      e.w +
      " 列" +
      (e.holes.length ? "　花盆占 " + e.holes.length + " 格" : "") +
      "<i></i></div></div>"
    );
  }
  function ct() {
    const e = select(".scene"),
      t = select(".frame");
    if (!e || !t) return;
    const s = x(),
      n = t.offsetWidth - select("#floor").offsetWidth || 28,
      r = e.clientHeight - select(".measure").offsetHeight - 9,
      f = Math.max(20, Math.floor(Math.min((e.clientWidth - n - 2) / s.w, (r - n) / s.h)));
    select("#floor").style.width = s.w * f + "px";
    select("#floor").style.height = s.h * f + "px";
  }
  function Tt() {
    const e = g(),
      t = Object.keys(x().stock),
      s = t
        .map((n) => {
          const r = n === e.type,
            f = ae(n),
            i = {
              type: n,
              r: r ? e.r : 0,
              color: r ? ce(n) : ot[n],
            };
          let d = le(n, i.r);
          const u = '<span class="specimen" style="--w:' + d.w + ";--h:" + d.h + '">' + ue(i) + "</span>",
            h = '<span class="info"><b>' + oe[n] + "</b><small>每块 " + Fe[n].length + " 格</small></span>";
          return p(
            "use-" + n,
            u + (o.free ? "" : (t.length === 1 ? h : "") + "<strong>× " + f + "</strong>"),
            "sample" + (r ? " focus" : ""),
            oe[n] + (o.free ? "" : "，剩余 " + f + " 块"),
            (f ? "" : "disabled ") + 'aria-pressed="' + r + '"',
          );
        })
        .join("");
    return '<div class="stock ' + (o.free ? "many" : t.length === 1 ? "one" : "multi") + '">' + s + "</div>";
  }
  function Zt() {
    return o.free
      ? ["free", "选地砖和颜色，点空格铺上"]
      : c != null && c.drop
        ? ["stuck", "退回 " + c.drop + " 块就能接着铺"]
        : c != null && c.move
          ? ["guide", "点发光的格子铺上这块砖"]
          : o.n >= 18
            ? ["mix", "选一块砖，铺满空格"]
            : o.n >= 12
              ? ["bend", "转一转，拼出合适的方向"]
              : o.n >= 6
                ? ["flower", "避开花盆，铺满空格"]
                : ["base", "点空格铺砖，铺满地板"];
  }
  function Ct() {
    const e = g(),
      [t, s] = Zt(),
      n = Le[e.type] === 1,
      r = o.free
        ? ""
        : p(
            c != null && c.drop ? "rescue" : "hint",
            A("lamp", 20) + (c != null && c.drop ? "退回" : "提示"),
            "tip",
          ),
      f = o.free
        ? '<div class="colors">' +
          Mt.map((m, w) =>
            p(
              "color-" + w,
              e.color === w ? k("check", 17) : "",
              "color shade" + w,
              m,
              'aria-pressed="' + (e.color === w) + '" style="background:' + pe[w][1] + '"',
            ),
          ).join("") +
          "</div>"
        : "",
      i = p(
        "turn",
        n ? "不用旋转" : k("rotate", 23) + "旋转" + (o.free ? "" : "地砖"),
        "primary turn",
        n ? "这种地砖不用旋转" : "顺时针旋转地砖",
        n ? "disabled" : "",
      ),
      d = p("undo", k("undo", 20) + "撤销", "second undo", "撤销上一步", e.undo.length ? "" : "disabled"),
      u = p("reset", k("erase", 19) + "重铺", "second reset"),
      h = o.free ? p("size", k("grid", 17) + "换尺寸", "flat") : p("demo", k("play", 14) + "看演示", "flat");
    return (
      '<div class="line">' +
      ne(t, "<span>" + s + "</span>", "prompt", "听玩法，" + s) +
      r +
      "</div>" +
      Tt() +
      f +
      '<div class="buttons">' +
      i +
      d +
      u +
      '</div><div class="below">' +
      h +
      "<span>点已铺的砖可收回</span></div>"
    );
  }
  function Ot() {
    const [e, t, s, n, r, f] = re(),
      i = g(),
      d = i.wrong.length;
    if (Ne()) {
      const h = Object.keys(o.best).length === 24,
        m = o.best[o.n],
        w = Ge(24)
          .map((L) => (o.n + 1 + L) % 24)
          .find((L) => !o.best[L]);
      return (
        '<div class="score">' +
        Ve(m) +
        "<h2>" +
        (h ? "全部铺好啦！" : "这间屋子铺好啦！") +
        "</h2></div>" +
        ne(f, "<span><b>" + n + "</b><small>" + r + "</small></span>", "solution", "听计算方法") +
        '<div class="actions">' +
        p("redo", k("undo", 18) + "再玩", "second") +
        p(h ? "levels" : "go-" + w, (h ? "看关卡" : "下一关") + Ue, "primary") +
        "</div>"
      );
    }
    const u = i.opts
      .map((h, m) =>
        p(
          "answer-" + h,
          h + "<small>" + s + "</small>",
          "opt p" + m + (i.wrong.includes(h) ? " bad" : ""),
          "选择 " + h + s,
          i.wrong.includes(h) ? "disabled" : "",
        ),
      )
      .join("");
    return (
      '<div class="quizhead"><strong>' +
      A("star", 21) +
      "铺好啦，算一算</strong>" +
      p("mathhint", A("lamp", 20) + "提示", "tip") +
      "</div>" +
      ne("q" + o.n, "<span>" + e + "</span>", "quiz", "听题，" + e) +
      '<div class="options">' +
      u +
      "</div>" +
      (i.clue || d ? ne(f, "<span>" + (d ? "再试试！" : "") + kt[f] + "</span>", "mathhelp", "听提示") : "")
    );
  }
  function Bt() {
    if (b)
      return (
        '<div class="demoCard"><strong>铺法演示</strong><div class="demoCount">已铺 ' +
        b.placed.length +
        " / " +
        b.all.length +
        " 块</div><p>这是一种铺法，你也可以试试别的摆法。</p>" +
        p("stop", "回去自己铺", "primary") +
        "</div>"
      );
    if (o.free && O()) {
      const e = x(),
        t = Object.keys(oe)
          .map((s) => [s, X().filter((n) => n.type === s).length])
          .filter((s) => s[1] > 0);
      return (
        '<div class="freeDone"><h2>新地板铺好啦！</h2><b>' +
        e.h +
        " × " +
        e.w +
        " = " +
        fe() +
        " 格</b><p>共用了 " +
        X().length +
        ' 块地砖</p><div class="summary">' +
        t.map(([s, n]) => "<span>" + oe[s] + " × " + n + "</span>").join("") +
        '</div></div><div class="actions">' +
        p("undo", "撤销", "second") +
        p("reset", "重铺", "second") +
        p("size", "换尺寸", "primary") +
        "</div>"
      );
    }
    return O() ? Ot() : Ct();
  }
  function B() {
    rt();
    it();
    const e = O();
    se.className =
      (o.free ? "free " : "") + (b ? "demoing" : e ? (Ne() ? "success" : "quizMode") : "playing");
    se.innerHTML = Lt() + '<div class="body">' + Ht() + '<section class="panel">' + Bt() + "</section></div>";
    ct();
    P();
    b || at();
  }
  function Te(e, t = g().type, s = g().r) {
    const n = x().w,
      r = me();
    return r[e] !== -1
      ? null
      : c != null && c.move && c.move.type === t && c.move.r === s && he(c.move).includes(e)
        ? c.move
        : Oe(t, s)
            .map(([i, d]) => ({
              type: t,
              r: s,
              x: (e % n) - i,
              y: Math.floor(e / n) - d,
            }))
            .find((i) => nt(i, r));
  }
  function Ie(e) {
    const t = select(e);
    !t ||
      !t.animate ||
      ze() ||
      t.animate(
        [
          {
            transform: "translateY(-7px) scale(1.05)",
            opacity: 0.68,
          },
          {
            transform: "scale(.965)",
            offset: 0.72,
          },
          {
            transform: "none",
          },
        ],
        {
          duration: 235,
          easing: "ease-out",
        },
      );
  }
  function je() {
    if (!se.animate || ze()) return;
    const e = select(".frame"),
      t = e.getBoundingClientRect(),
      s = se.getBoundingClientRect();
    for (let n = 0; n < 24; n++) {
      const r = document.createElement("i"),
        f = (n % 2 === 0 ? 1 : -1) * (0.45 + Math.random() * 0.9),
        i = Math.random();
      r.className = "confetti";
      r.style.cssText =
        "top:" +
        (t.y + t.height * (0.24 + 0.5 * i) - s.y) +
        "px;left:" +
        (t.x + t.width * (n % 2 ? 0.09 : 0.89) - s.x) +
        "px;background:" +
        pe[n % 6][1];
      se.append(r);
      const d = r.animate(
        [
          {
            transform: "scale(.2)",
          },
          {
            opacity: 1,
            transform: "translate(" + f * 45 + "px,-67px) rotate(150deg)",
            offset: 0.48,
          },
          {
            opacity: 0,
            transform: "translate(" + f * 85 + "px,60px) rotate(340deg)",
          },
        ],
        {
          duration: 700 + Math.random() * 400,
          easing: "ease-out",
        },
      );
      d.onfinish = () => r.remove();
    }
  }
  function ge() {
    const e = g();
    e.undo.push([e.placed.slice(), e.type, e.r, e.color]);
    e.undo.length > 40 && e.undo.shift();
  }
  function dt() {
    const e = g();
    if (!e.undo.length) return;
    ve();
    c = null;
    const [t, s, n, r] = e.undo.pop();
    e.placed = t;
    e.type = s;
    e.r = n;
    e.color = r;
    e.passed = false;
    B();
    N("lift");
  }
  function ft(e, t, s = true) {
    O() ||
      b ||
      !x().stock[e] ||
      ae(e) <= 0 ||
      ((c = null), (g().type = e), (g().r = t), ve(), B(), s && (N("rotate"), Ie(".sample.focus .specimen")));
  }
  function pt() {
    const e = g();
    !O() && !b && Le[e.type] > 1 && ft(e.type, (e.r + 1) % Le[e.type]);
  }
  function Wt(e) {
    D("这里放不下，换个位置或转一转");
    N("no");
    const t = select('[data-a="pos-' + e + '"]');
    !ze() &&
      t != null &&
      t.animate &&
      t.animate(
        [
          {
            background: "#ff846e",
          },
          {
            background: "",
          },
        ],
        {
          duration: 429,
        },
      );
  }
  function ut(e) {
    if (!e || !nt(e) || b || E || O()) return;
    ve();
    ge();
    g().placed.push({
      ...e,
      color: ce(),
    });
    c = null;
    B();
    Ie(".fixed:last-child");
    O()
      ? (C(),
        N("win"),
        je(),
        !o.free && o.sound && (Be = setTimeout(() => R("complete", true), 620)),
        (select("#live").textContent = o.free ? "铺完啦！" : "铺完啦，来算一算！"))
      : (N("place"), (select("#live").textContent = "已铺 " + We() + " 格"));
  }
  function Nt(e) {
    if (b || E || (!o.free && O())) return;
    const t = me()[e];
    if (t !== -2)
      if (t >= 0) {
        ve();
        ge();
        c = null;
        const s = g(),
          [n] = s.placed.splice(t, 1);
        s.type = n.type;
        s.r = n.r;
        o.free && (s.color = n.color);
        B();
        N("lift");
      } else {
        const s = Te(e);
        s ? ut(s) : Wt(e);
      }
  }
  function ht() {
    if (b || O() || o.free) return;
    const e = g(),
      t = x();
    let s = 0,
      n = Me(t, e.placed);
    for (; !n && s < e.placed.length;) (s++, (n = Me(t, e.placed.slice(0, -s))));
    if (!(n != null && n.length)) {
      D("试试先撤销一块砖");
      return;
    }
    if ((C(), s))
      c = {
        drop: s,
      };
    else {
      const r = n[0];
      e.type = r.type;
      e.r = r.r;
      c = {
        move: r,
      };
    }
    B();
    R(s ? "stuck" : "guide", true);
  }
  function zt() {
    c != null && c.drop && (ge(), g().placed.splice(-c.drop), (c = null), rt(), ht());
  }
  function It(e) {
    const t = g(),
      [s, n] = re();
    if (!(o.free || !O() || Ne() || t.wrong.includes(e) || !t.opts.includes(e))) {
      if ((C(), e !== n)) {
        t.wrong.push(e);
        t.clue = true;
        B();
        N("no");
        o.sound && (Be = setTimeout(() => R("wrong", true), 465));
        select("#live").textContent = "再试试，注意题目问的是什么";
        return;
      }
      t.passed = true;
      o.best[o.n] = Math.max(o.best[o.n] || 0, t.wrong.length ? 2 : 3);
      B();
      N("star");
      je();
      select("#live").textContent = "答对了，" + re()[3];
    }
  }
  function jt(e = false) {
    const t = g();
    if ((C(), (c = null), e)) {
      const s = o.n;
      o.stages[s] = ie();
    } else (ge(), (t.placed = []), (t.r = 0), (t.passed = false));
    B();
    N("lift");
  }
  function F(e = true) {
    de++;
    b && (C(), (b = null), e && B());
  }
  async function St() {
    if (o.free || b) return;
    c = null;
    C();
    const e = Me(x(), []),
      t = ++de;
    b = {
      all: e,
      placed: [],
    };
    B();
    R("play", true);
    const s = (n) => new Promise((r) => setTimeout(r, n));
    await s(450);
    for (const n of e) {
      if (!b || t !== de) return;
      b.placed.push({
        ...n,
        color: ce(n.type),
      });
      B();
      Ie(".fixed:last-child");
      N("place");
      await s(740);
    }
    b &&
      t === de &&
      (N("win"),
      je(),
      (select(".demoCard strong").textContent = "演示完成"),
      (select(".demoCard p").textContent = "你的地板还保留着，回去试一试吧！"));
  }
  function te(e, t = false) {
    F(false);
    U();
    C();
    c = null;
    o.n = e;
    o.free = false;
    t && (o.stages[e] = ie());
    B();
    N("place");
    window.scrollTo(0, 0);
  }
  function Ke() {
    F(false);
    U();
    C();
    c = null;
    o.free = true;
    B();
    window.scrollTo(0, 0);
  }
  function ye(e, t, s) {
    E || (ee = document.activeElement);
    F();
    C();
    E = e;
    G.innerHTML =
      '<div class="heading"><h2 id="heading">' +
      t +
      "</h2>" +
      p("close", k("close", 22), "circle close", "关闭") +
      "</div>" +
      s;
    Ze.hidden = false;
    document.body.classList.add("lock");
    G.scrollTop = 0;
    G.focus({
      preventScroll: true,
    });
  }
  function U() {
    E &&
      (C(),
      (E = ""),
      (Ze.hidden = true),
      (G.innerHTML = ""),
      document.body.classList.remove("lock"),
      ee != null &&
        ee.isConnected &&
        ee.focus({
          preventScroll: true,
        }));
  }
  function mt() {
    const e = xt
      .map(
        (t, s) =>
          "<h3>" +
          A("tiles", 21) +
          t +
          '</h3><div class="levels">' +
          Ge(6, s * 6)
            .map((n) => {
              const r = Ce[n];
              return p(
                "go-" + n,
                "<b>" +
                  String(n + 1).padStart(2, "0") +
                  "</b><span>" +
                  r.name +
                  "</span>" +
                  (o.best[n] ? Ve(o.best[n]) : "<small>" + r.h + " 排 × " + r.w + " 列</small>"),
                "level" + (!o.free && o.n === n ? " current" : ""),
                st(n) + r.name,
              );
            })
            .join("") +
          "</div>",
      )
      .join("");
    ye(
      "levels",
      "选择关卡",
      '<div class="total">已完成 ' +
        Object.keys(o.best).length +
        " / 24 关<b>" +
        A("star", 22) +
        He() +
        " / 72</b></div>" +
        e +
        '<div class="actions">' +
        p(o.free ? "back" : "close", "继续闯关" + Ue, "primary") +
        "</div>",
    );
  }
  let j = [];
  function Xe() {
    const e = (t, s, n) =>
      '<div class="dial">' +
      t +
      p("less-" + s, k("minus", 20), "dialKey", "减少" + t, j[s] === 2 ? "disabled" : "") +
      "<b>" +
      j[s] +
      "</b>" +
      p("more-" + s, k("plus", 20), "dialKey", "增加" + t, j[s] === n ? "disabled" : "") +
      "</div>";
    ye(
      "size",
      "换个房间",
      "<p>选择地板的排数和列数。换尺寸后，自由铺里的旧图案会清空。</p>" +
        e("排数", 0, 5) +
        e("列数", 1, 7) +
        '<div class="areaText">' +
        j[0] +
        " × " +
        j[1] +
        " = " +
        j[0] * j[1] +
        ' 格</div><div class="actions">' +
        p("close", "取消", "second") +
        p("apply", "开始新图案", "primary") +
        "</div>",
    );
  }
  function Yt() {
    ye(
      "help",
      "铺地板怎么玩",
      ne("base", "听玩法", "explain", "听玩法") +
        '<article><h3>选一块，铺上去</h3><p>点选地砖，再点地板上的空格。也可以把地砖拖过去。不能重叠、越界或铺在花盆上。每个浅色小方格算 1 格。</p><h3>转一转，换个方向</h3><p>点“旋转”让砖顺时针转 90 度。正方形转了还一样。点已经铺好的砖可以收回，“撤销”能返回上一步。铺满后会进入数学题。</p><h3>卡住了怎么办？</h3><p>点“提示”看可用位置。若现有铺法无法继续，可退回几块。点“看演示”学习一种完整铺法，返回后能接着自己铺。</p><h3>算面积，收星星</h3><p>铺好地砖并答对数学题就能过关。第一次答对得 3 颗星，再试答对得 2 颗。重玩保留最高星数，使用铺砖提示不会扣星。</p><h3>自由铺</h3><p>选喜欢的地砖和颜色，试试用不同块数铺出相同面积。每种砖都不限数量。点喇叭可以听题和提示，关音效后仍可手动点读。</p><p>记录保存在当前浏览器中。电脑可按 R 旋转，按 Z 撤销。</p></article><div class="actions">' +
        p("clear", "清空记录", "plain") +
        p("close", "知道了", "primary") +
        "</div>",
    );
  }
  function Qe(e) {
    ye(
      "confirm",
      e ? "清空记录？" : "重新铺砖？",
      '<p class="warn">' +
        (e
          ? "将清除本游戏在当前浏览器的关卡进度、星星和自由铺图案，无法恢复。"
          : "取回当前地板上的所有砖，重新开始铺。") +
        '</p><div class="actions">' +
        p("close", "取消", "second") +
        p(e ? "erase" : "rebuild", e ? "确认清空" : "重新铺", "primary") +
        "</div>",
    );
  }
  function qt(e) {
    const [t, s] = e.split("-"),
      n = Number(s),
      r = g();
    switch (t) {
      case "sound":
        o.sound = !o.sound;
        C();
        it();
        at();
        N("place");
        D(o.sound ? "已开启音效" : "已关闭音效，仍可点读");
        break;
      case "levels":
        mt();
        break;
      case "help":
        Yt();
        break;
      case "close":
        U();
        break;
      case "free":
        Ke();
        break;
      case "back":
        te(o.n);
        break;
      case "go":
        te(n);
        break;
      case "undo":
        dt();
        break;
      case "turn":
        pt();
        break;
      case "hint":
        ht();
        break;
      case "rescue":
        zt();
        break;
      case "demo":
        St();
        break;
      case "stop":
        F();
        break;
      case "pos":
        Nt(n);
        break;
      case "use":
        ft(s, s === r.type ? r.r : 0);
        break;
      case "color":
        r.color = n;
        B();
        N("rotate");
        break;
      case "reset":
        r.placed.length ? Qe(false) : D("地板已经是空的啦");
        break;
      case "rebuild":
        U();
        jt();
        break;
      case "redo":
        te(o.n, true);
        break;
      case "say":
        R(s);
        break;
      case "answer":
        It(n);
        break;
      case "mathhint":
        r.clue = true;
        B();
        R(re()[5]);
        break;
      case "size":
        j = [r.h, r.w];
        Xe();
        break;
      case "less":
      case "more":
        j[n] = Math.min(n ? 7 : 5, Math.max(2, j[n] + (t === "less" ? -1 : 1)));
        Xe();
        break;
      case "apply":
        o.studio = {
          ...ie(true),
          h: j[0],
          w: j[1],
        };
        Ke();
        break;
      case "clear":
        Qe(true);
        break;
      case "erase":
        o = _e();
        U();
        te(0);
        D("记录已清空");
        break;
    }
  }
  function V(e) {
    var s;
    if (((s = select(".hovering")) == null || s.remove(), !e)) return;
    const t = document.createElement("div");
    t.className = "fixed hovering";
    t.style.cssText = lt(e);
    t.innerHTML = ue({
      ...e,
      color: ce(e.type),
    });
    select("#floor").append(t);
  }
  function At(e) {
    if (!q) {
      if (e.pointerType === "mouse" && !E && !b && !O()) {
        const i = e.target.closest(".cell:not(.flower)");
        i ? (i.classList.contains("occupied") ? V(null) : V(Te(Number(i.dataset.a.slice(4))))) : V(null);
      }
      return;
    }
    if (e.pointerId !== q.id) return;
    const t = q;
    if (!t.ghost && Math.hypot(t.x - e.clientX, t.y - e.clientY) > 7) {
      t.ghost = document.createElement("div");
      t.ghost.className = "ghost";
      const i = le(t.type, t.r);
      t.ghost.style.width = 36 * i.w + "px";
      t.ghost.style.height = 36 * i.h + "px";
      t.ghost.innerHTML = ue({
        type: t.type,
        r: t.r,
        color: ce(t.type),
      });
      document.body.append(t.ghost);
      t.el.classList.add("drag");
    }
    if (!t.ghost) return;
    t.ghost.style.left = e.clientX + "px";
    t.ghost.style.top = e.clientY + "px";
    const s = select("#floor").getBoundingClientRect(),
      n = x(),
      r = Math.floor(((e.clientX - s.left) * n.w) / s.width),
      f = Math.floor(((e.clientY - s.top) * n.h) / s.height);
    t.move = r >= 0 && f >= 0 && r < n.w && f < n.h ? Te(r + f * n.w, t.type, t.r) : null;
    t.ghost.style.opacity = t.move ? ".2" : ".88";
    V(t.move);
  }
  function be(e) {
    if (!q || (e && e.pointerId !== q.id)) return;
    const t = q;
    q = null;
    t.ghost &&
      (t.ghost.remove(),
      t.el.classList.remove("drag"),
      V(null),
      (et = performance.now() + 120),
      (e == null ? undefined : e.type) === "pointerup" &&
        (t.move ? ((g().type = t.type), (g().r = t.r), ut(t.move)) : D("请把整块砖放在空格里")));
  }
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".sample:not(:disabled)");
    if (!t || q || !e.isPrimary || e.button !== 0 || E || b) return;
    const s = t.dataset.a.split("-")[1];
    q = {
      x: e.clientX,
      y: e.clientY,
      el: t,
      id: e.pointerId,
      type: s,
      r: g().type === s ? g().r : 0,
    };
    t.setPointerCapture(e.pointerId);
  });
  document.addEventListener("pointermove", At);
  document.addEventListener("pointerup", be);
  document.addEventListener("pointercancel", be);
  window.addEventListener("blur", () => {
    be();
    V(null);
  });
  document.addEventListener("click", (e) => {
    if (e.detail && performance.now() < et) return;
    if (e.target === Ze) {
      U();
      return;
    }
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && (!E || G.contains(t)) && qt(t.dataset.a);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey || e.altKey || e.repeat || q)) {
      if (E) {
        if ((e.key === "Escape" && U(), e.key === "Tab")) {
          const t = Re("#modal button:not(:disabled)"),
            s = t[0],
            n = t[t.length - 1];
          e.shiftKey && [G, s].includes(document.activeElement)
            ? (e.preventDefault(), n.focus())
            : !e.shiftKey && document.activeElement === n && (e.preventDefault(), s.focus());
        }
        return;
      }
      if (e.key === "Escape") {
        b ? F() : o.free ? te(o.n) : mt();
        return;
      }
      b || (O() && !o.free) || (e.key.toLowerCase() === "r" && pt(), e.key.toLowerCase() === "z" && dt());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (be(), F(), C());
  });
  window.addEventListener("resize", ct);
  B();
})();
