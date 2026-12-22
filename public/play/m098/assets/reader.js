"use strict";

(() => {
  const pe = [
      [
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
        "ba4aa34c8b11",
        "7ed4258c91f9",
        "93677b62eaa7",
        "0d49d58227ee",
        "4e5300fd2e7c",
        "12e1b917e5e9",
        "309415c26d55",
        "ef5ff41a8a69",
        "f0ef52e5fb63",
        "ebf69f46d8bb",
        "a8abcdfd1f74",
      ],
      [
        "算一算门牌上的算式，把得数送到对应的小屋。",
        "数一数小屋里有几个图案，再送数字回家。",
        "中间的数比左边大一，比右边小一。",
        "看个位。个位是一、三、五、七、九的数是单数，其他的数是双数。",
        "和给出的数比一比，按小于、等于、大于，送数字回家。",
        "用目标数减去门牌上的数，就知道还差几了。",
        "欢迎来到数字小镇！拖数字到小屋，或先点数字，再点房子。",
        "没关系，仔细看门牌，再试一次吧！",
        "找对啦，欢迎回家！",
        "这一轮，数字都到家啦！",
        "三轮全部完成，你真棒！",
      ],
    ],
    b = (e) => document.querySelector(e),
    Xe = (e) => [...document.querySelectorAll(e)],
    ke = (e, t = 22, s = 24, r = "") =>
      `<svg class="${r}" width="${t}" height="${t}" viewBox="0 0 ${s} ${s}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,
    $e = {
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
    Ye = "M16 2L20.6 10.5 30 12 23 19 24.6 29 16 24.3 7.4 29 9 19 2 12 11.4 10.5Z",
    xe = {
      star: `<path d="${Ye}" fill="#ffba0f" stroke="#ed900b" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 2L20.6 10.5 30 12 16 16 2 12 11.4 10.5Z" fill="#ffec6a"/><path d="M16 2V16L2 12 11.4 10.5Z" fill="#fff399"/><path d="M16 16L9 19 7.4 29 16 24Z" fill="#ffda21"/><path d="M16 16L30 12 23 19 24.6 29Z" fill="#ff980f"/>`,
      cup: '<path d="M9 6H2q0 11 10 11m11-11h7q0 11-10 11M16 16v10M10 26h12" stroke="#e98113" stroke-width="3"/><path d="M6 3h20L24 14Q16 27 8 14Z" fill="#ffb115" stroke="#ed8d0e" stroke-width="1.4"/><path d="M8 4h7v13Q9 15 8 4" fill="#ffdd4b"/><path d="M7 3h18" stroke="#ffe97f" stroke-width="3"/><path d="M9 26h14l2 4H7z" fill="#ee7633"/><path d="M16 5l1.6 3.1 3.4.5-2.5 2.5.6 3.4L16 13l-3.1 1.5.6-3.4L11 8.6l3.4-.5z" fill="white"/>',
      book: '<path fill="#2c66d3" d="M5 5q0-3 4-3h17v27H9q-4 0-4-4z"/><path d="M9 23h16v4H9q-3-2 0-4" fill="white"/><path fill="#6698ff" d="M5 5q0-3 4-3h18v20H9q-3 0-4 3z"/><path d="M10 2v20" stroke="#386edf" stroke-width="2"/><path d="M15 8h8M15 12h6" stroke="white" stroke-width="2"/><path d="M17 24h5v7l-2.5-2-2.5 2" fill="#ff7658"/>',
      compass:
        '<circle cx="16" cy="16" r="15" fill="#fb9911"/><circle cx="16" cy="15" r="14" fill="#ffdb45"/><circle cx="16" cy="15" r="10.8" fill="#fff" stroke="#ed9e23" stroke-width="1"/><path d="M23 7l-4 11-6-6Z" fill="#ff6451"/><path d="M9 23l4-11 6 6Z" fill="#167ae6"/><circle cx="16" cy="15" r="2" fill="#19468a"/>',
    },
    u = (e, t = 21) =>
      xe[e] ? ke('<g stroke="none">' + xe[e] + "</g>", t, 32, "ico " + e) : ke(`<path d="${$e[e]}"/>`, t),
    Le = (() => {
      const e = ["+", "−", "×", "÷"],
        t = (f, p) => f + Math.floor(Math.random() * (p - f + 1)),
        s = (f, p) =>
          Array.from(
            {
              length: p - f + 1,
            },
            (d, a) => f + a,
          ),
        r = (f) => {
          const p = f.slice();
          for (let d = p.length - 1; d > 0; d--) {
            const a = t(0, d);
            [p[d], p[a]] = [p[a], p[d]];
          }
          return p;
        };
      function o(f) {
        const p = r(f),
          d = p.length === 6 ? [0, 1, 2, 3, 4, 5, 0, 4, 2] : s(0, 8);
        return [0, 3, 6].map((a) => r(d.slice(a, a + 3).map((l) => p[l % p.length])));
      }
      const i = (f, p = []) => ({
        label: f,
        voice: p,
      });
      function h(f, p, d = 0) {
        const a = r(
          p.flatMap((l, v) =>
            l.map(([w, L]) => ({
              n: w,
              home: v,
              why: L,
            })),
          ),
        );
        if (a.every((l, v) => !v || a[v - 1].home <= l.home)) {
          const l = t(1, a.length - 1);
          a.push(...a.splice(0, l));
        }
        return {
          homes: f,
          cards: a,
          target: d,
        };
      }
      function c(f, p = 0) {
        return h(
          f.map((d) => d.door),
          f.map((d) => [[d.n, d.why]]),
          p,
        );
      }
      function g(f, p, d, a) {
        const l = f + " " + e[p] + " " + d;
        return {
          door: i(l, [f, 101 + p, d, 105]),
          n: a,
          why: l + " = " + a + "，所以 " + a + " 住在这里。",
        };
      }
      function j(f) {
        if (f === 4) {
          const a = new Map();
          for (let L = 2; L <= 9; L++)
            for (let M = 2; M <= 9; M++) {
              const F = L * M;
              F <= 9 || (a.has(F) || a.set(F, []), a.get(F).push([L, M]));
            }
          const l = r([...a.keys()]),
            v = r(s(2, 9)),
            w = t(0, 1);
          return [0, 1, 2].map((L) =>
            c(
              r(
                [0, 1, 2].map((M) => {
                  if ((w + L + M) % 2) {
                    const we = v.pop(),
                      Me = t(2, 9);
                    return g(we * Me, 3, Me, we);
                  }
                  const F = l.pop(),
                    ye = a.get(F),
                    [Ie, Ue] = ye[t(0, ye.length - 1)];
                  return g(Ie, 2, Ue, F);
                }),
              ),
            ),
          );
        }
        const p = [10, 10, 20, 100][f];
        return o(s([2, 1, 3, 8][f], p)).map((a) => {
          const l = a.map((v) => (f === 0 || v === p ? 0 : v === 1 ? 1 : t(0, 1)));
          if (f && l.every((v) => v === l[0])) {
            const v = l[0] === 0 ? Math.min(...a) : Math.max(...a);
            l[a.indexOf(v)] = 1 - l[0];
          }
          return c(
            a.map((v, w) => {
              if (l[w]) {
                const M = t(Math.max(v + 1, [1, 1, 11, 31][f]), p);
                return g(M, 1, M - v, v);
              }
              const L = t(1, v - 1);
              return g(L, 0, v - L, v);
            }),
          );
        });
      }
      function T(f, p) {
        const d = [10, 20, 30, 50, 100][p];
        switch (f) {
          case 0:
            return j(p);
          case 1: {
            const a = [1, 1, 2, 3, 4][p],
              l = [5, 6, 8, 9, 10][p];
            return o(s(a, l)).map((v) =>
              c(
                v.map((w) => ({
                  door: i(String(w)),
                  n: w,
                  why: "一个一个数，共有 " + w + " 个，正好对应数字 " + w + "。",
                })),
              ),
            );
          }
          case 2:
            return o(s(1, d - 1)).map((a) =>
              c(
                a.map((l) => ({
                  door: i(l - 1 + " ? " + (l + 1)),
                  n: l,
                  why: "按顺序数，" + (l - 1) + "、" + l + "、" + (l + 1) + "，中间是 " + l + "。",
                })),
              ),
            );
          case 3: {
            const a = s(1, d),
              l = o(a.filter((w) => w % 2 === 1)),
              v = o(a.filter((w) => w % 2 === 0));
            return l.map((w, L) =>
              h(
                [i("单数"), i("双数")],
                [
                  w.map((M) => [M, M + " 个两两配对，还剩 1 个，所以是单数。"]),
                  v[L].map((M) => [M, M + " 个正好配成 " + M / 2 + " 对，所以是双数。"]),
                ],
              ),
            );
          }
          case 4:
            return r(s(3, d - 2))
              .slice(0, 3)
              .map((a) =>
                h(
                  [i("比 " + a + " 小"), i("等于 " + a), i("比 " + a + " 大")],
                  [
                    r(s(1, a - 1))
                      .slice(0, 2)
                      .map((l) => [l, l + " < " + a + "，在数线上排在 " + a + " 的左边。"]),
                    [[a, a + " = " + a + "，两个数一样大。"]],
                    r(s(a + 1, d))
                      .slice(0, 2)
                      .map((l) => [l, l + " > " + a + "，在数线上排在 " + a + " 的右边。"]),
                  ],
                  a,
                ),
              );
          case 5:
            return o(s(1, d - 1)).map((a) =>
              c(
                a.map((l) => ({
                  door: i(d - l + " + ?"),
                  n: l,
                  why: "补上 " + l + " 正好，" + (d - l) + " + " + l + " = " + d + "。",
                })),
                d,
              ),
            );
        }
        throw new RangeError("数字找家玩法超出范围");
      }
      return {
        make: T,
      };
    })(),
    W = b("#sound"),
    D = b("#voice"),
    me = (e) => {
      var t;
      return ((t = window.__tracks) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
    };
  let S,
    U = 0,
    de = [],
    K,
    ue;
  const ne = new Map();
  function he() {
    if (!(location.protocol === "file:" && !window.__tracks))
      try {
        S || (S = new (window.AudioContext || window.webkitAudioContext)());
        S.state === "suspended" && S.resume().catch(() => {});
      } catch {}
  }
  function A() {
    clearTimeout(ue);
    U++;
    D.pause();
    D.onended = D.onerror = null;
    for (const e of de)
      try {
        e.stop();
      } catch {}
    de = [];
    K == null || K.classList.remove("playing");
    K = null;
  }
  function R(e) {
    n.fx && ((W.src = me(e)), W.play().catch(() => {}));
  }
  async function We(e) {
    if (!ne.has(e)) {
      const t = (async () => {
        let s;
        if (window.__tracks) {
          const r = window.__tracks[e].split(",")[1];
          s = Uint8Array.from(atob(r), (o) => o.charCodeAt(0)).buffer;
        } else {
          const r = await fetch(me(e));
          if (!r.ok) throw Error();
          s = await r.arrayBuffer();
        }
        return await new Promise((r, o) => S.decodeAudioData(s, r, o));
      })();
      ne.set(e, t);
      t.catch(() => ne.delete(e));
    }
    return await ne.get(e);
  }
  async function z(e, t) {
    const s = K;
    if ((A(), t && s === t)) return;
    he();
    const r = U,
      o = e.map((j) => pe[0][j]);
    W.pause();
    K = t;
    K == null || K.classList.add("playing");
    const i = () => {
      r === U && A();
    };
    if (S)
      try {
        const j = await Promise.all(o.map(We));
        if (r !== U) return;
        if (S.state !== "running") throw Error();
        let T = S.currentTime + 0.025;
        j.forEach((f, p) => {
          let d = S.createBufferSource();
          d.buffer = f;
          d.connect(S.destination);
          p === j.length - 1 && (d.onended = i);
          d.start(T);
          de.push(d);
          T += f.duration + 0.017;
        });
        return;
      } catch {}
    let h = 0;
    const c = () => {
        r === U && (i(), be("暂时无法播放，请查看文字或稍后再试。"));
      },
      g = () => {
        if (r === U) {
          if (h === o.length) {
            i();
            return;
          }
          D.src = me(o[h++]);
          D.onended = g;
          D.onerror = c;
          D.play().catch(c);
        }
      };
    g();
  }
  function ae(e, t = 400) {
    clearTimeout(ue);
    n.talk &&
      n.fx &&
      !document.hidden &&
      (ue = setTimeout(() => {
        !document.hidden && (!$ || $ === "roundEnd" || $ === "victory") && z([e]);
      }, t));
  }
  Object.assign($e, {
    dice: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM7 7h.1m10 10h.1M12 12h.1M7 17h.1M17 7h.1",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    list: "M8 4H5q-1 0-1 2v15h16V6q0-2-1-2h-3M8 2h8v5H8zM8 12h8M8 16h5",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    shuffle: "M3 6h3c5 0 6 12 11 12h4m-4-4 4 4-4 4M3 18h3c2 0 3-1 4-3m4-6c1-2 2-3 4-3h3m-4-4 4 4-4 4",
    paw: "M5 11a1.8 2.6 -20 1 1 .1 0m5-4a1.8 2.6 -10 1 1 .1 0m5 0a1.8 2.6 10 1 1 .1 0m5 4a1.8 2.6 20 1 1 .1 0M12 19c-3 2-7 1-6-2s4-6 6-6 5 3 6 6-3 4-6 2Z",
  });
  const ie = ["算式找家", "数一数", "相邻数", "单双数", "比大小", "凑整找家"],
    Ce = ["小熊", "小兔", "小猫", "熊猫", "小鸡", "小狗"],
    Ae = ["红", "蓝", "黄"],
    Te = [10, 20, 30, 50, 100],
    Ke = (e, t) =>
      e === 0
        ? ["10 以内加法", "10 以内加减", "20 以内加减", "100 以内加减", "表内乘除"][t]
        : e === 1
          ? ["数到 5", "数到 6", "数到 8", "数到 9", "数到 10"][t]
          : e === 5
            ? "凑成 " + Te[t]
            : Te[t] + " 以内",
    C = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    te = (e) =>
      String(e)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    m = (e, t, s = "", r = "", o = "") =>
      `<button type="button" class="${s}" data-do="${e}" ${r ? 'aria-label="' + te(r) + '" title="' + te(r) + '"' : ""} ${o}>${t}</button>`,
    re = (e, t = "听一听") => m("speak:" + e, u("sound", 18), "hear", t),
    X = b("#modal"),
    Z = b("#houses"),
    N = b("#cards"),
    _ = b("#comment"),
    Re = "chestnut.homes.v1";
  let n = {
    m: 0,
    l: 0,
    fx: true,
    talk: true,
    voice: true,
    games: {},
    best: {},
    errors: [],
    total: 0,
  };
  try {
    const e = JSON.parse(localStorage.getItem(Re));
    e &&
      e.games &&
      e.best &&
      Array.isArray(e.errors) &&
      e.m >= 0 &&
      e.m < 6 &&
      e.l >= 0 &&
      e.l < 5 &&
      (n = e);
  } catch {}
  let x = -1,
    E = null,
    $ = "",
    Y = false,
    ee,
    He = false,
    qe,
    fe,
    B = null,
    oe = 0;
  const H = (e = n.m, t = n.l) => e + "." + t,
    y = () => n.games[H()],
    k = () => y().rows[y().at],
    q = (e) => e.cards.every((t) => t.done),
    Ve = (e) => q(e) && e.cards.every((t) => !t.miss),
    ze = (e) => e.rows.filter(Ve).length,
    Ze = () => Object.values(n.best).reduce((e, t) => e + t, 0),
    Je = (e, t) => {
      var s;
      return (s = n.games[H(e, t)]) == null ? undefined : s.won;
    },
    Qe = () => Object.values(n.games).filter((e) => e.won).length,
    ve = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  function be(e) {
    let t = b("#toast");
    t.textContent = e;
    t.hidden = false;
    clearTimeout(qe);
    qe = setTimeout(() => (t.hidden = true), 1750);
  }
  function O() {
    try {
      localStorage.setItem(Re, JSON.stringify(n));
    } catch {
      He || be("当前浏览器仅支持临时保存");
      He = true;
    }
  }
  function Ne(e = false) {
    if (!y() || e) {
      let t = Le.make(n.m, n.l);
      const s = y();
      for (
        let r = 0;
        r < 6 && s && t[0].cards.map((o) => o.n).join(".") === s.rows[0].cards.map((o) => o.n).join(".");
        r++
      )
        t = Le.make(n.m, n.l);
      n.games[H()] = {
        at: 0,
        rows: t,
        won: (s == null ? undefined : s.won) || false,
      };
    }
  }
  function I(e, t, s = false) {
    $ && le();
    A();
    x = -1;
    n.m = e;
    n.l = t;
    Ne(s);
    ge();
    O();
    R("tap");
    q(k()) ? J() : ae(107 + n.m, 200);
  }
  function se() {
    b("#wallet").innerHTML = m(
      "record",
      u("star", 29) + "<strong>" + Ze() + "</strong>",
      "pill starBtn",
      "我的星星和成绩",
    );
    b("#tools").innerHTML =
      m("sound", u(n.fx ? "sound" : "mute", 22), "round", n.fx ? "关闭游戏声音" : "开启游戏声音") +
      m("help", u("help", 23), "round", "玩法与设置");
    b("#status").innerHTML =
      m("levels", u("grid", 19) + ie[n.m] + u("down", 16), "pick", "选择玩法和关卡") +
      "<b>第 " +
      (n.l + 1) +
      ' 关</b><span class="sep"></span><span class="rounds" aria-label="第 ' +
      (y().at + 1) +
      ' 轮，共 3 轮">' +
      C(3)
        .map(
          (e) =>
            '<i class="' +
            (q(y().rows[e]) ? "filled" : e === y().at ? "on" : "") +
            '">' +
            (q(y().rows[e]) ? u("ok", 15) : e + 1) +
            "</i>",
        )
        .join("") +
      "</span>";
    b("#nav").innerHTML =
      m("levels", u("map", 21) + "选关") +
      m("clue", u("hint", 21) + "提示") +
      m("errors", u("note", 21) + "错题本" + (n.errors.length ? "<em>" + n.errors.length + "</em>" : "")) +
      m("new", u("shuffle", 20) + "换一组");
  }
  const Fe = (e, t) =>
    [
      "算出得数，把数字送回家",
      "数一数，每间小屋有几个图案？",
      "找出两个数中间的数字",
      "单数住红屋，双数住蓝屋",
      "和 " + t.target + " 比大小，把数字送回家",
      "把两个数凑成 " + t.target,
    ][e];
  function _e(e, t, s, r) {
    if (e === 1) {
      let o = Number(t.label);
      return (
        '<span class="dotbox d' +
        r +
        (o > 5 ? " two" : "") +
        '">' +
        C(o)
          .map(() => (r === 1 ? u("star", 14) : "<i></i>"))
          .join("") +
        "</span>"
      );
    }
    return "<span>" + te(t.label).replace("?", "<i>?</i>") + "</span>";
  }
  function et(e, t) {
    return e === 1 ? "数数图案" : t.label;
  }
  function Be(e, t, s = false, r = n.m, o = y().at) {
    let i = e.homes[t],
      h = s ? [] : e.cards.filter((T) => T.home === t),
      c = h.filter((T) => T.done),
      g = s
        ? ""
        : '<div class="slots">' +
          h.map((T, f) => (c[f] ? '<i class="occupied">' + c[f].n + "</i>" : "<i>?</i>")).join("") +
          "</div>",
      j = `<div class="cabin" style="background-position:${t * 50}% 0"><div class="plate type${r} ${i.label.length > 5 ? "thin" : ""}">${_e(r, i, t, o)}</div></div>${g}`;
    return m(
      (s ? "retryhouse:" : "home:") + t,
      j,
      "house roof" + t + (!s && c.length === h.length ? " full" : ""),
      Ae[t] + "色小屋，" + et(r, i) + (c.length ? "，已入住 " + c.map((T) => T.n).join("、") : ""),
      s ? "" : 'data-house="' + t + '"',
    );
  }
  const ce = (e, t) =>
    `<span class="pet f${e}" style="background-position:${(e % 3) * 50}% ${e < 3 ? 0 : 100}%"><b class="len${String(t).length}">${t}</b></span>`;
  function tt(e, t) {
    let s = (y().at * 3 + t) % 6;
    return m(
      "card:" + t,
      e.done ? '<i class="backhome">' + u("home", 26) + "<b>" + e.n + "</b></i>" : ce(s, e.n),
      "animal" + (e.done ? " parked" : ""),
      Ce[s] + "，数字 " + e.n + (e.done ? "，已回家" : ""),
      'data-card="' + t + '" aria-pressed="false" ' + (e.done ? "disabled" : ""),
    );
  }
  function ge() {
    clearTimeout(fe);
    Z.classList.remove("choose");
    se();
    const e = k(),
      t = e.cards.length;
    b("main").dataset.dense = t > 3 ? "yes" : "no";
    b("#mission").innerHTML = re(107 + n.m, "听玩法提示") + "<span>" + Fe(n.m, e) + "</span>";
    Z.dataset.count = e.homes.length;
    Z.innerHTML = e.homes.map((s, r) => Be(e, r)).join("");
    N.dataset.count = t;
    N.innerHTML = e.cards.map(tt).join("");
    x = -1;
    P();
  }
  function P(e = "", t = "") {
    clearTimeout(fe);
    _.className = t;
    e
      ? ((_.innerHTML = "<div>" + e + "</div>"), (fe = setTimeout(() => P(), 2200)))
      : q(k())
        ? (_.innerHTML = m("results", u("star", 22) + "全员到家，查看成绩", "ready"))
        : x >= 0
          ? (_.innerHTML = "<div>数字 <b>" + k().cards[x].n + "</b> 该住哪间小屋？</div>")
          : (_.innerHTML = "<div>" + u("paw", 18) + "拖到小屋，或先点数字再点小屋</div>");
  }
  function G(e) {
    x = e;
    N.querySelectorAll("button").forEach((t, s) => {
      t.setAttribute("aria-pressed", s === x ? "true" : "false");
      t.classList.toggle("selected", s === x);
    });
    Z.classList.toggle("choose", x >= 0);
    P();
  }
  function st(e) {
    let t = k().cards[e];
    if (!(!t || t.done)) {
      if (e === x) {
        G(-1);
        return;
      }
      G(e);
      n.fx && n.voice ? z([t.n], N.children[e]) : R("pickup");
    }
  }
  function rt(e, t) {
    const s = k(),
      r = s.homes[e];
    if (x >= 0) {
      De(x, e);
      return;
    }
    if (n.m === 0) {
      z(r.voice, t);
      return;
    }
    if (q(s)) {
      J();
      return;
    }
    P(n.m === 1 ? "数一数" + Ae[e] + "屋的图案，再选数字。" : "先点下方的数字，再点小屋。");
    n.fx && z([107 + n.m], t);
  }
  function nt(e, t) {
    if (ve()) return;
    const s = N.children[e].querySelector(".pet"),
      r = s.getBoundingClientRect(),
      o = Z.children[t].querySelector(".cabin").getBoundingClientRect(),
      i = s.cloneNode(true);
    i.style.cssText +=
      ";position:fixed;left:" +
      r.left +
      "px;top:" +
      r.top +
      "px;width:" +
      r.width +
      "px;height:" +
      r.width +
      "px;font-size:" +
      r.width +
      "px;z-index:18";
    b("#drag").append(i);
    s.style.opacity = "0";
    const c = o.x + o.width * 0.5 - r.x - r.width / 2,
      g = o.y + o.height * 0.78 - r.y - r.height / 2;
    i.animate &&
      i.animate(
        [
          {
            transform: "none",
          },
          {
            transform: "translate(" + c * 0.6 + "px," + (g * 0.64 - 20) + "px) scale(.78)",
          },
          {
            transform: "translate(" + c + "px," + g + "px) scale(.25)",
            opacity: 0,
          },
        ],
        {
          duration: 455,
          easing: "ease-in",
          fill: "forwards",
        },
      );
    setTimeout(() => i.remove(), 500);
  }
  function De(e, t, s = false) {
    const r = k(),
      o = r.cards[e];
    if (!o || o.done || Y) return;
    const i = Z.children[t];
    if ((A(), o.home !== t)) {
      o.miss = true;
      let c = n.m + "|" + o.n + "|" + r.homes.map((g) => g.label).join("|");
      n.errors = n.errors.filter((g) => g.uid !== c);
      n.errors.unshift({
        uid: c,
        m: n.m,
        l: n.l,
        at: y().at,
        homes: r.homes,
        target: r.target,
        card: {
          ...o,
        },
        wrong: t,
      });
      n.errors = n.errors.slice(0, 48);
      O();
      se();
      G(e);
      i.classList.remove("oops");
      i.offsetWidth;
      i.classList.add("oops");
      R("retry");
      ae(114, 460);
      P("再试试，<b>" + o.n + "</b> 住在另一间小屋。", "oopsMsg");
      return;
    }
    Y = true;
    o.done = true;
    n.total++;
    let h = q(r);
    if (h) {
      let c = y();
      c.at === 2 && (c.won = true);
      n.best[H()] = Math.max(n.best[H()] || 0, ze(c));
    }
    O();
    i.classList.add("welcome");
    s ? (N.children[e].querySelector(".pet").style.opacity = "0") : nt(e, t);
    P(u("ok", 17) + "<b>" + o.n + "</b> 到家啦！", "positive");
    R("door");
    setTimeout(
      () => {
        Y = false;
        Z.classList.remove("choose");
        ge();
        h ? J(true) : (P(u("ok", 17) + "<b>" + o.n + "</b> 到家啦！", "positive"), ae(115, 250));
      },
      ve() ? 110 : s ? 320 : 520,
    );
  }
  function le() {
    A();
    $ = "";
    X.hidden = true;
    X.innerHTML = "";
    b("main").removeAttribute("inert");
    document.body.classList.remove("locked");
    ee != null &&
      ee.isConnected &&
      ee.focus({
        preventScroll: true,
      });
  }
  function V(e, t, s) {
    A();
    b("#toast").hidden = true;
    $ || (ee = document.activeElement);
    $ = e;
    X.hidden = false;
    document.body.classList.add("locked");
    b("main").setAttribute("inert", "");
    X.innerHTML = `<section class="box ${e}" role="dialog" aria-modal="true" aria-labelledby="title"><div class="bar"><h2 id="title">${t}</h2>${m("close", u("close", 19), "round", "关闭")}</div><div class="inside">${s}</div></section>`;
    X.querySelector("button").focus({
      preventScroll: true,
    });
  }
  const Pe = (e, t = 19) =>
    '<div class="stars">' +
    C(3)
      .map((s) => '<i class="' + (s >= e ? "grey" : "") + '">' + u("star", t) + "</i>")
      .join("") +
    "</div>";
  function je(e) {
    oe = e;
    const t = ie
        .map((r, o) => m("group:" + o, r, o === e ? "active" : "", "", 'aria-pressed="' + (o === e) + '"'))
        .join(""),
      s = C(5)
        .map((r) => {
          let o = H(e, r),
            i = n.games[o],
            h = Je(e, r) ? "已通过" : i && (i.at || i.rows[0].cards.some((c) => c.done)) ? "继续" : "开始";
          return m(
            "level:" + r,
            "<b>" +
              (r + 1) +
              "</b><span>" +
              Ke(e, r) +
              "</span>" +
              Pe(n.best[o] || 0, 16) +
              "<small>" +
              h +
              "</small>",
            o === H() ? "here" : "",
          );
        })
        .join("");
    V(
      "levels",
      u("map", 26) + "选择关卡",
      `<div class="groups">${t}</div><div class="guide">${re(107 + e, "听玩法")}<p>${pe[1][e]}</p></div><div class="list">${s}</div>`,
    );
  }
  function ot() {
    let e = ie
      .map((t, s) => {
        let r = C(5).reduce((o, i) => o + (n.best[H(s, i)] || 0), 0);
        return m("group:" + s, "<span>" + t + "</span>" + u("star", 21) + r + " / 15 " + u("next", 16));
      })
      .join("");
    V(
      "records",
      u("cup", 27) + "我的成绩",
      `<div class="stats"><div><b>${Ze()} / 90</b>集到的星星</div><div><b>${Qe()} / 30</b>已通关</div><div><b>${n.total}</b>送回家次数</div></div><div class="list">${e}</div><p class="small">一轮全部一次送对可得 1 颗星。每关记最高星数，重新玩不会扣星。</p>`,
    );
  }
  function at() {
    const e = k(),
      t = x >= 0 ? x : e.cards.findIndex((i) => !i.done);
    if (t < 0) {
      J();
      return;
    }
    const s = e.cards[t],
      r = e.homes[s.home],
      o = [
        "分别算出三个门牌的得数，找出得数是 " + s.n + " 的小屋。",
        "可以按从左到右、从上到下的顺序数。找出刚好有 " + s.n + " 个图案的小屋。",
        "找找看，哪间屋的左边是 " + (s.n - 1) + "，右边是 " + (s.n + 1) + "？",
        "看 " + s.n + " 的个位。个位是 1、3、5、7、9 的是单数，个位是 0、2、4、6、8 的是双数。",
        "先看 " + s.n + " 和 " + e.target + " 是否相等。若不相等，数线上靠左的数更小。",
        "用 " + e.target + " 减去 " + s.n + "，得到的数应该写在哪间小屋的门牌上呢？",
      ][n.m];
    G(t);
    V(
      "clues",
      u("hint", 24) + "帮数字 " + s.n + " 找家",
      `<div class="hintface">${ce((y().at * 3 + t) % 6, s.n)}</div><div class="guide">${re(107 + n.m, "听玩法")}<p>${o}</p></div>${n.m === 0 ? '<p class="small">没选中数字时，点小屋可以听门牌算式。</p>' : ""}${m("close", "我来试一试", "primary wide")}`,
    );
  }
  function it() {
    if (ve()) return;
    let e = b("#confetti");
    e.innerHTML = C(36)
      .map(
        (t, s) =>
          '<i style="left:' +
          Math.random() * 98 +
          "%;animation-delay:" +
          Math.random() * 0.3 +
          "s;background:" +
          ["#ee5261", "#febb1d", "#499eff", "#8f66ff", "#30d592"][s % 5] +
          '"></i>',
      )
      .join("");
    setTimeout(() => (e.innerHTML = ""), 2200);
  }
  function J(e = false) {
    let t = y(),
      s = k(),
      r = t.at === 2,
      o = Ve(s),
      i = s.cards
        .slice()
        .sort((c, g) => c.home - g.home)
        .map((c) => {
          let g = s.homes[c.home],
            j = n.m === 1 ? g.label + " 个图案" : g.label;
          return `<div class="fact"><i class="dot roof${c.home}"></i><span>${te(j)}${n.m === 5 ? " = " + s.target : ""}</span>${u("arrow", 17)}<b>${c.n}</b>${m("explain:" + s.cards.indexOf(c), "怎么想", "why")}</div>`;
        })
        .join(""),
      h = n.l === 4 && n.m === 5;
    V(
      r ? "victory" : "roundEnd",
      u("cup", 27) + (r ? "闯关成功！" : "第 " + (t.at + 1) + " 轮全部到家！"),
      `<div class="prize">${Pe(ze(t), 41)}${re(r ? 117 : 116, "听鼓励")}</div><p class="summary">${r ? "本关一次送对 " + t.rows.flatMap((c) => c.cards).filter((c) => !c.miss).length + " / " + t.rows.flatMap((c) => c.cards).length + " 次" : o ? "全都一次送对，收集 1 颗星！" : "认真检查，所有小动物都到家了！"}</p>${i}<div id="because" hidden></div><div class="pair">${r ? m("again", "再玩一次", "secondary") : m("close", "看看小屋", "secondary")}${r ? m(h ? "record" : "next", h ? "我的成绩" : n.l === 4 ? "下一玩法" : "下一关" + u("next", 18), "primary") : m("continue", "下一轮" + u("next", 18), "primary")}</div>`,
    );
    e && (R(r ? "win" : "round"), (r || o) && it(), ae(r ? 117 : 116, 1e3));
  }
  function ct() {
    const e = n.errors
      .map((t, s) =>
        m(
          "review:" + s,
          "<b>" +
            t.card.n +
            "</b><span>" +
            ie[t.m] +
            "<small>第 " +
            (t.l + 1) +
            " 关 · " +
            Ke(t.m, t.l) +
            "</small></span>重练" +
            u("next", 16),
        ),
      )
      .join("");
    V(
      "errors",
      u("book", 26) + "错题本",
      e
        ? '<div class="list">' +
            e +
            '</div><p class="small">最近送错的 48 张数字卡会留在这里，重练答对后自动移出。</p>'
        : '<div class="empty">' +
            u("cup", 65) +
            "<h3>还没有错题</h3><p>送错的数字会记在这里，可以再练一次。</p></div>",
    );
  }
  function lt(e) {
    B = n.errors[e];
    const t = B;
    V(
      "retry",
      u("book", 25) + "错题重练",
      `<p class="summary">${Fe(t.m, t)}</p><div class="miniHouses">${t.homes.map((s, r) => Be(t, r, true, t.m, t.at)).join("")}</div><div class="hintface">${ce((t.at * 3) % 6, t.card.n)}</div><p id="retrymsg">点一下数字 ${t.card.n} 应该去的小屋。</p>${m("errors", "返回错题本", "secondary wide")}`,
    );
  }
  function dt(e) {
    if (B.card.home !== e) {
      b("#retrymsg").textContent = "还差一点点，再看一看门牌。";
      R("retry");
      return;
    }
    n.errors = n.errors.filter((t) => t.uid !== B.uid);
    se();
    O();
    V(
      "solved",
      u("star", 25) + "订正成功",
      `<div class="hintface">${ce((B.at * 3) % 6, B.card.n)}</div><p class="guide">${te(B.card.why)}</p><div class="pair">${m("close", "回小镇", "secondary")}${n.errors.length ? m("errors", "继续订正", "primary") : ""}</div>`,
    );
    R("door");
  }
  function Se() {
    const e = (t, s, r) =>
      m(
        "opt:" + t,
        "<span>" + s + "<small>" + r + "</small></span><i></i>",
        "switch" + (n[t] ? " on" : ""),
        "",
        'role="switch" aria-checked="' + n[t] + '"',
      );
    V(
      "help",
      u("help") + "玩法与设置",
      `<div class="guide">${re(113, "听操作说明")}<p>${pe[1][6]}</p></div><p>门口有几个空位，就能住几个数字。每关 3 轮，一轮全部一次送对得 1 颗星。遇到困难可以点“提示”，送错后也能接着玩。</p><p>算式找家时，不选数字，直接点门牌可以听算式。点数字再点它一次，可以取消选择。</p>${e("fx", "游戏声音", "控制音效和自动语音，手动点读仍然可用") + e("voice", "点数字时读数", "点选小动物时读出它手中的数字") + e("talk", "自动语音引导", "进入关卡、送对、送错和过关时播报")}<p class="small">每个玩法的进度都保存在本机浏览器。电脑上可按 1 至 6 选数字，再按 1 至 3 选小屋，按 Esc 取消。</p>${m("close", "知道了", "primary wide")}`,
    );
  }
  function ut(e) {
    var o;
    if (Y || E) return;
    const [t, s] = e.dataset.do.split(":"),
      r = Number(s);
    if ((he(), t === "speak")) {
      z([r], e);
      return;
    }
    if (t === "home") {
      rt(r, e);
      return;
    }
    switch ((A(), t)) {
      case "card":
        st(r);
        return;
      case "record":
        ot();
        break;
      case "levels":
        je(n.m);
        break;
      case "group":
        je(r);
        break;
      case "level":
        I(oe, r, ((o = n.games[H(oe, r)]) == null ? undefined : o.at) === 2 && q(n.games[H(oe, r)].rows[2]));
        return;
      case "sound":
        n.fx = !n.fx;
        W.pause();
        se();
        O();
        be(n.fx ? "游戏声音已开启" : "游戏声音已关闭，仍可点读");
        break;
      case "help":
        Se();
        break;
      case "opt":
        n[s] = !n[s];
        W.pause();
        Se();
        se();
        O();
        break;
      case "clue":
        at();
        break;
      case "continue":
        y().at++;
        I(n.m, n.l);
        return;
      case "new":
        if (y().at === 2 && q(k())) {
          I(n.m, n.l, true);
          return;
        }
        if (!y().at && !k().cards.some((i) => i.done || i.miss)) {
          I(n.m, n.l, true);
          return;
        }
        V(
          "new",
          u("shuffle") + "换一组题",
          `<p>新题会从本关第 1 轮开始。已经收集的星星和错题都会保留。</p><div class="pair">${m("close", "接着玩", "secondary")}${m("again", "换一组", "primary")}</div>`,
        );
        break;
      case "results":
        J();
        return;
      case "again":
        I(n.m, n.l, true);
        return;
      case "next": {
        const i = n.m + (n.l === 4 ? 1 : 0),
          h = (n.l + 1) % 5;
        let c = n.games[H(i, h)];
        I(i, h, (c == null ? undefined : c.at) === 2 && q(c.rows[2]));
        return;
      }
      case "errors":
        ct();
        break;
      case "review":
        lt(r);
        break;
      case "retryhouse":
        dt(r);
        return;
      case "explain": {
        const i = k().cards[r],
          h = k().homes[i.home];
        b("#because").hidden = false;
        b("#because").textContent = i.why;
        n.m === 0
          ? z([...h.voice.slice(0, 3), 106, i.n], e)
          : n.m === 5
            ? z([Number(h.label.split(" ")[0]), 101, i.n, 106, k().target], e)
            : z([i.n], e);
        return;
      }
      case "close":
        le();
        return;
    }
    R("tap");
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-do]");
    if (t && !t.disabled) {
      if (e.detail && t.hasAttribute("data-card") && performance.now() < Oe) return;
      ut(t);
    } else e.target === X && le();
  });
  let Oe = 0;
  const Ee = (e, t) => {
    const s = document.elementsFromPoint(e, t);
    for (let r of s) {
      const o = r.closest("[data-house]");
      if (o) return o;
    }
    return null;
  };
  function Ge(e) {
    var r;
    const t = E;
    if (!t.moved && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 6) return;
    if (!t.moved) {
      t.moved = true;
      A();
      R("pickup");
      G(t.i);
      const o = t.button.querySelector(".pet"),
        i = o.getBoundingClientRect();
      t.art = o.cloneNode(true);
      t.w = Math.min(140, Math.max(70, i.width * 0.79));
      t.offset = e.pointerType === "touch" ? t.w * 0.6 : t.w * 0.2;
      t.art.style.cssText += ";width:" + t.w + "px;height:" + t.w + "px;font-size:" + t.w + "px";
      b("#drag").append(t.art);
      t.button.classList.add("moving");
      document.body.classList.add("carrying");
    }
    t.art.style.transform =
      "translate3d(" + (e.clientX - t.w / 2) + "px," + (e.clientY - t.w * 0.5 - t.offset) + "px,0)";
    const s = Ee(e.clientX, e.clientY) || Ee(e.clientX, e.clientY - t.offset);
    t.h !== s &&
      ((r = t.h) == null || r.classList.remove("over"), (t.h = s), s == null || s.classList.add("over"));
  }
  N.addEventListener("pointerdown", (e) => {
    const t = e.target.closest("[data-card]");
    if (!($ || Y || E || !t || t.disabled || !e.isPrimary || e.button !== 0)) {
      he();
      E = {
        pointer: e.pointerId,
        i: Number(t.dataset.card),
        button: t,
        x: e.clientX,
        y: e.clientY,
        moved: false,
      };
      try {
        t.setPointerCapture(e.pointerId);
      } catch {}
    }
  });
  document.addEventListener(
    "pointermove",
    (e) => {
      !E || e.pointerId !== E.pointer || (e.cancelable && e.preventDefault(), Ge(e));
    },
    {
      passive: false,
    },
  );
  function Q(e, t = false) {
    var r;
    if (!E || (e && e.pointerId !== E.pointer)) return;
    e && !t && Ge(e);
    const s = E;
    if (((E = null), s.moved)) {
      if (
        ((Oe = performance.now() + 310),
        s.art.remove(),
        s.button.classList.remove("moving"),
        (r = s.h) == null || r.classList.remove("over"),
        document.body.classList.remove("carrying"),
        !t && s.h)
      ) {
        De(s.i, Number(s.h.dataset.house), true);
        return;
      }
      G(-1);
    }
  }
  document.addEventListener("pointerup", (e) => Q(e));
  document.addEventListener("pointercancel", (e) => Q(e, true));
  document.addEventListener("lostpointercapture", (e) => Q(e, true));
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.altKey || e.metaKey || e.repeat || Y)) {
      if (e.key === "Escape") {
        $ ? le() : (Q(null, true), G(-1), A());
        return;
      }
      if ($) {
        if (e.key === "Tab") {
          let t = Xe("#modal button:not(:disabled)"),
            s = t[0],
            r = t[t.length - 1];
          document.activeElement === s && e.shiftKey
            ? (e.preventDefault(), r.focus())
            : document.activeElement === r && !e.shiftKey && (e.preventDefault(), s.focus());
        }
        return;
      }
      if (/^[1-6]$/.test(e.key)) {
        let t = Number(e.key) - 1,
          s = (x < 0 ? N : Z).children[t];
        s && !s.disabled && (e.preventDefault(), s.click());
      }
    }
  });
  window.addEventListener("blur", () => Q(null, true));
  document.addEventListener("visibilitychange", () => {
    document.hidden && (Q(null, true), A(), W.pause());
  });
  Ne();
  ge();
  O();
  q(k()) && J();
})();
