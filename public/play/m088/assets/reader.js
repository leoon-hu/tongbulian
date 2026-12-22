"use strict";

(() => {
  const be = [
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
        "6569c3f72a93",
        "e740d46916f2",
        "4ec2a0c9b4e8",
        "3859d15f686e",
        "f793c7cfa816",
        "63e8ef955ff3",
        "ea54f76ddc46",
        "30d2b469e3c3",
        "47ede4b5ab54",
        "d7d0fd77b886",
        "52eab6ed0d93",
        "9f4766d0468a",
        "7d9c0570379d",
        "62f17fb2b4d9",
        "cf207c1508b1",
        "1d148137cc8c",
        "6bb58d147425",
        "776709aa5c95",
        "5291696b04d3",
        "35953eabe5c4",
        "08a434aff1a6",
      ],
      [
        "向日葵。",
        "郁金香。",
        "雏菊。",
        "玫瑰。",
        "薰衣草。",
        "百合。",
        "绣球花。",
        "康乃馨。",
        "荷花。",
        "牵牛花。",
        "三色堇。",
        "牡丹。",
        "两包种子合起来有多少粒？用加法算一算。",
        "水壶里原来的水量，减去浇花用掉的水量，就是剩下的水量。",
        "把肥料平均分给几盆花，用除法算出每盆分到多少。",
        "每排的花苗数量，乘以排数，就是花苗的总数。",
        "两株花的叶片相差多少？用多的减去少的。",
        "先用每束的花朵数乘以花束的数量，再加上剩下的花朵数。",
        "花开啦！快去看看你的收获吧！",
        "再想想，你一定能行！",
        "欢迎来到花园，小小园艺师！",
      ],
    ],
    $ = (e) => document.querySelector(e),
    Ge = (e) => [...document.querySelectorAll(e)],
    Le = (e, t = 22, s = 24, o = "") =>
      `<svg class="${o}" width="${t}" height="${t}" viewBox="0 0 ${s} ${s}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,
    Se = {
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
    Ne = "M16 2L20.6 10.5 30 12 23 19 24.6 29 16 24.3 7.4 29 9 19 2 12 11.4 10.5Z",
    ie = {
      star: `<path d="${Ne}" fill="#ffba0f" stroke="#ed900b" stroke-width="2.8" stroke-linejoin="round"/><path d="M16 2L20.6 10.5 30 12 16 16 2 12 11.4 10.5Z" fill="#ffec6a"/><path d="M16 2V16L2 12 11.4 10.5Z" fill="#fff399"/><path d="M16 16L9 19 7.4 29 16 24Z" fill="#ffda21"/><path d="M16 16L30 12 23 19 24.6 29Z" fill="#ff980f"/>`,
      cup: '<path d="M9 6H2q0 11 10 11m11-11h7q0 11-10 11M16 16v10M10 26h12" stroke="#e98113" stroke-width="3"/><path d="M6 3h20L24 14Q16 27 8 14Z" fill="#ffb115" stroke="#ed8d0e" stroke-width="1.4"/><path d="M8 4h7v13Q9 15 8 4" fill="#ffdd4b"/><path d="M7 3h18" stroke="#ffe97f" stroke-width="3"/><path d="M9 26h14l2 4H7z" fill="#ee7633"/><path d="M16 5l1.6 3.1 3.4.5-2.5 2.5.6 3.4L16 13l-3.1 1.5.6-3.4L11 8.6l3.4-.5z" fill="white"/>',
      book: '<path fill="#2c66d3" d="M5 5q0-3 4-3h17v27H9q-4 0-4-4z"/><path d="M9 23h16v4H9q-3-2 0-4" fill="white"/><path fill="#6698ff" d="M5 5q0-3 4-3h18v20H9q-3 0-4 3z"/><path d="M10 2v20" stroke="#386edf" stroke-width="2"/><path d="M15 8h8M15 12h6" stroke="white" stroke-width="2"/><path d="M17 24h5v7l-2.5-2-2.5 2" fill="#ff7658"/>',
      compass:
        '<circle cx="16" cy="16" r="15" fill="#fb9911"/><circle cx="16" cy="15" r="14" fill="#ffdb45"/><circle cx="16" cy="15" r="10.8" fill="#fff" stroke="#ed9e23" stroke-width="1"/><path d="M23 7l-4 11-6-6Z" fill="#ff6451"/><path d="M9 23l4-11 6 6Z" fill="#167ae6"/><circle cx="16" cy="15" r="2" fill="#19468a"/>',
    },
    c = (e, t = 21) =>
      ie[e] ? Le('<g stroke="none">' + ie[e] + "</g>", t, 32, "ico " + e) : Le(`<path d="${Se[e]}"/>`, t),
    Re = (() => {
      const e = [
          "向日葵",
          "郁金香",
          "雏菊",
          "玫瑰",
          "薰衣草",
          "百合",
          "绣球花",
          "康乃馨",
          "荷花",
          "牵牛花",
          "三色堇",
          "牡丹",
        ],
        t = ["粒", "杯", "勺", "株", "片", "朵"],
        s = [
          "要知道两包一共有多少粒，把两包里的种子数加起来。",
          "从水壶原来的水量中减去浇花用掉的水量。",
          "每盆分得同样多，用肥料的总勺数除以花盆数。",
          "每排的株数相同，有几排就有几个这样的数。可以用乘法。",
          "把两株花苗的叶子一一配对。用较多的片数减去较少的片数。",
          "先用乘法算扎成花束的朵数，再把没扎进花束的也算进去。",
        ],
        o = (r, f) => r + Math.floor(Math.random() * (f - r + 1)),
        l = (r) => r[o(0, r.length - 1)];
      function w(r) {
        for (let f = r.length - 1; f > 0; f--) {
          const h = o(0, f),
            L = r[f];
          r[f] = r[h];
          r[h] = L;
        }
        return r;
      }
      function u(r) {
        const f = r === 0 ? (o(1, 5) === 1 ? o(11, 19) : o(4, 10)) : r === 1 ? o(15, 50) : o(51, 100),
          h = o([1, 3, 10][r], f - [1, 3, 10][r]);
        return [f, h];
      }
      const T = [];
      for (let r = 2; r <= 9; r++) for (let f = 2; f <= 9; f++) T.push([r, f]);
      function y(r, f = false) {
        const [h, L] = r === 0 ? (o(1, 4) === 1 ? [11, 20] : [4, 10]) : r === 1 ? [12, 50] : [36, 100],
          [i, a] = l(T.filter(([M, q]) => M * q >= h && M * q + (f ? 1 : 0) <= L));
        return f ? [i, a, o(1, Math.min(a - 1, L - i * a))] : [i, a];
      }
      function g(r, f, h, L, i, a) {
        const M = new Set([r]),
          q = (j) => {
            j >= 1 && j <= f && M.size < 4 && M.add(j);
          };
        h === 5 && q(L * i);
        h === 3 && q(L + i);
        h === 2 && q(i);
        (h === 0 || h === 1 || h === 4) && q(r + l([-1, 1]) * (r > 12 ? 10 : 1));
        for (const j of w([r + 1, r - 1, r + 2, r - 2, r + 3, r - 3])) q(j);
        return w([...M]);
      }
      function v(r, f, h, L) {
        const [i, a, M] = L,
          q = t[r];
        let j, m, H, G;
        switch (r) {
          case 0:
            j = l([
              `一包${h}种子有 ${i} 粒，另一包有 ${a} 粒。两包一共有多少粒？`,
              `小园丁带来两包种子，红袋里有 ${i} 粒，蓝袋里有 ${a} 粒。一共有多少粒？`,
              `要播种啦！大熊的种子有 ${i} 粒，小兔的有 ${a} 粒，合起来有多少粒？`,
              `两包花种，一包有 ${i} 粒，一包有 ${a} 粒。全都播下去，能播多少粒？`,
            ]);
            m = i + a;
            H = `${i} + ${a}`;
            G = `两包合在一起，${H} = ${m}（粒）。一共有 ${m} 粒种子。`;
            break;
          case 1:
            j = l([
              `水壶里有 ${i} 杯水，给${h}浇水用掉了 ${a} 杯。还剩几杯水？`,
              `水壶里原来有 ${i} 杯水，浇花用去了 ${a} 杯。壶里还剩多少杯？`,
              `小园丁往空水壶里倒入 ${i} 杯水，浇花时用了 ${a} 杯。还剩几杯？`,
            ]);
            m = i - a;
            H = `${i} − ${a}`;
            G = `原来的水量减去用掉的水量，${H} = ${m}（杯）。壶里还剩 ${m} 杯水。`;
            break;
          case 2:
            j = l([
              `把 ${i} 勺肥料平均分给 ${a} 盆${h}，每盆能分到几勺？`,
              `小花房有 ${i} 勺肥料，正好平均分给 ${a} 盆花。每盆分到多少勺？`,
              `将 ${i} 勺肥料全部分给 ${a} 盆花苗，每盆一样多。每盆分几勺？`,
            ]);
            m = i / a;
            H = `${i} ÷ ${a}`;
            G = `平均分成 ${a} 份，${H} = ${m}（勺）。每盆分 ${m} 勺，${a} 盆合起来正好是 ${i} 勺。`;
            break;
          case 3:
            j = l([
              `把${h}苗栽成 ${i} 排，每排 ${a} 株。一共栽了多少株？`,
              `小园丁移栽了 ${i} 排花苗，每排都有 ${a} 株。一共有多少株花苗？`,
              `新花圃要种 ${i} 排花，每排种 ${a} 株。一共要准备多少株花苗？`,
            ]);
            m = i * a;
            H = `${i} × ${a}`;
            G = `每排 ${a} 株，${i} 排就是 ${i} 个 ${a}。算得 ${H} = ${m}（株），一共 ${m} 株。`;
            break;
          case 4:
            j = l([
              `修剪后，左边的花苗有 ${i} 片叶子，右边的有 ${a} 片。左边比右边多几片？`,
              `修枝后，红盆的花苗有 ${i} 片叶子，蓝盆的有 ${a} 片。蓝盆的少几片？`,
              `修剪后，第一株有 ${i} 片叶子，第二株有 ${a} 片。两株叶子相差多少片？`,
            ]);
            m = i - a;
            H = `${i} − ${a}`;
            G = `用较多的 ${i} 片减去较少的 ${a} 片，${H} = ${m}（片）。两者相差 ${m} 片。`;
            break;
          case 5:
            j = l([
              `花店扎好 ${i} 束花，每束 ${a} 朵，还剩 ${M} 朵没扎。原来有多少朵花？`,
              `小园丁把纸花扎成 ${i} 束，每束 ${a} 朵，还剩 ${M} 朵。一共做了多少朵纸花？`,
              `花篮里有 ${i} 束花，每束 ${a} 朵，另有 ${M} 朵散花。篮里共有多少朵花？`,
            ]);
            const ue = i * a;
            m = ue + M;
            H = `${i} × ${a} + ${M}`;
            G = `先算成束的花，${i} × ${a} = ${ue}（朵）。再算总数，${ue} + ${M} = ${m}（朵）。合起来就是 ${H} = ${m}（朵）。`;
            break;
        }
        const Ue = g(m, [20, 50, 100][f], r, i, a, M);
        return {
          step: r,
          question: j,
          unit: q,
          v: m,
          formula: H,
          choices: Ue,
          hint: s[r],
          solution: G,
          values: L,
        };
      }
      function x(r = 0, f = 0) {
        const h = e[f],
          [L, i] = u(r),
          [a, M] = y(r);
        return [[L - i, i], u(r), [a * M, a], y(r), u(r), y(r, true)].map((j, m) => v(m, r, h, j));
      }
      return {
        create: x,
      };
    })(),
    _ = $("#sound"),
    N = $("#voice"),
    $e = (e) => {
      var t;
      return ((t = window.__tracks) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
    };
  let V,
    Y = 0,
    he = [],
    D,
    me;
  const oe = new Map();
  function Ae() {
    if (!(location.protocol === "file:" && !window.__tracks))
      try {
        V || (V = new (window.AudioContext || window.webkitAudioContext)());
        V.state === "suspended" && V.resume().catch(() => {});
      } catch {}
  }
  function O() {
    clearTimeout(me);
    Y++;
    N.pause();
    N.onended = N.onerror = null;
    for (const e of he)
      try {
        e.stop();
      } catch {}
    he = [];
    D == null || D.classList.remove("playing");
    D = null;
  }
  function W(e) {
    n.fx && ((_.src = $e(e)), _.play().catch(() => {}));
  }
  async function Ke(e) {
    if (!oe.has(e)) {
      const t = (async () => {
        let s;
        if (window.__tracks) {
          const o = window.__tracks[e].split(",")[1];
          s = Uint8Array.from(atob(o), (l) => l.charCodeAt(0)).buffer;
        } else {
          const o = await fetch($e(e));
          if (!o.ok) throw Error();
          s = await o.arrayBuffer();
        }
        return await new Promise((o, l) => V.decodeAudioData(s, o, l));
      })();
      oe.set(e, t);
      t.catch(() => oe.delete(e));
    }
    return await oe.get(e);
  }
  async function ae(e, t) {
    const s = D;
    if ((O(), t && s === t)) return;
    Ae();
    const o = Y,
      l = e.map((g) => be[0][g]);
    _.pause();
    D = t;
    D == null || D.classList.add("playing");
    const w = () => {
      o === Y && O();
    };
    if (V)
      try {
        const g = await Promise.all(l.map(Ke));
        if (o !== Y) return;
        if (V.state !== "running") throw Error();
        let v = V.currentTime + 0.025;
        g.forEach((x, r) => {
          let f = V.createBufferSource();
          f.buffer = x;
          f.connect(V.destination);
          r === g.length - 1 && (f.onended = w);
          f.start(v);
          he.push(f);
          v += x.duration + 0.017;
        });
        return;
      } catch {}
    let u = 0;
    const T = () => {
        o === Y && (w(), ne("暂时无法播放，请查看文字或稍后再试。"));
      },
      y = () => {
        if (o === Y) {
          if (u === l.length) {
            w();
            return;
          }
          N.src = $e(l[u++]);
          N.onended = y;
          N.onerror = T;
          N.play().catch(T);
        }
      };
    y();
  }
  function C(e, t = false) {
    let s = e.formula.split(" ").map(
      (o) =>
        ({
          "+": 101,
          "−": 102,
          "×": 103,
          "÷": 104,
        })[o] ?? Number(o),
    );
    return t ? [...s, 106, e.v] : [...s, 105];
  }
  function we() {
    clearTimeout(me);
    !(!n.auto || document.hidden || p) &&
      (me = setTimeout(
        () => {
          document.hidden || p || (k().step === 6 ? ae([125], $("#congrats")) : ae(C(R()), $("#play")));
        },
        k().step === 6 ? 920 : 330,
      ));
  }
  Object.assign(Se, {
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19",
    change: "M20 4v6h-6M4 20v-6h6M20 10a8.3 8.3 0 0 0-15-3m-1 7a8.3 8.3 0 0 0 15 3",
    seed: "M12 21v-8C4 15 2 8 2 5q9 0 10 8m0-2c0-6 4-9 10-9q0 10-10 9M6 21h12",
    petals:
      "M9 6a3 3 0 1 1 6 0c3-3 8 2 4 5 5 2 1 9-3 6 0 6-8 6-8 0-4 3-8-4-3-6-4-3 1-8 4-5ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    tiles: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    album: "M12 6q5-4 10-2v15q-5-2-10 2-5-4-10-2V4q5-2 10 2v15",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    copybook: "M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4M11 8h5m-5 4h5m-5 4h3",
    eraseKey: "M9 4h13v16H9L2 12zM12 9l6 6m0-6-6 6",
    reward: "M19 8a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-5 7 2 7 2-3 3 1-3-8m-8 3-2 7-2-3-3 1 3-8",
  });
  ie.sunshine =
    '<g stroke="#ee8f08" stroke-width="2.1" stroke-linejoin="round"><path fill="#ffbb16" d="M16 1 20 6 26.5 5.5 26 12 31 16 26 20 26.5 26.5 20 26 16 31 12 26 5.5 26.5 6 20 1 16 6 12 5.5 5.5 12 6z"/><circle cx="16" cy="16" r="9.1" fill="#ffea51" stroke-width="1.5"/></g><path d="M10 15Q11 10 16 10" stroke="#fffdf0" stroke-width="2.8"/>';
  ie.daisy =
    '<g fill="#fffef8" stroke="#ef9666" stroke-width="1.4">' +
    Array.from(
      {
        length: 8,
      },
      (e, t) => '<ellipse cx="16" cy="7.6" rx="4.6" ry="7" transform="rotate(' + t * 45 + ' 16 16)"/>',
    ).join("") +
    '</g><circle cx="16" cy="16" r="6.3" fill="#ffca2e" stroke="#ef8d00" stroke-width="1.5"/>';
  const Z = be[1].slice(0, 12).map((e) => e.replace("。", "")),
    ye = ["播种", "浇水", "施肥", "移栽", "修枝", "扎花"],
    ge = ["播下种子", "给花浇水", "分配肥料", "移栽花苗", "修剪枝叶", "扎好花束"],
    de = ["萌芽", "成长", "挑战"],
    Ye = ["20 以内", "50 以内", "100 以内"],
    F = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    Ce = (e) => e[Math.floor(Math.random() * e.length)],
    le = () => matchMedia("(prefers-reduced-motion:reduce)").matches,
    d = (e, t, s = "", o = "", l = "") =>
      `<button type="button" data-do="${e}" class="${s}" ${o ? 'aria-label="' + o + '" title="' + o + '"' : ""} ${l}>${t}</button>`,
    z = (e, t = "听一听", s = "") => d("hear:" + e, c("sound", 18), "hear " + s, t),
    Q = (e, t) => {
      let s = e === "flowers" ? 4 : 3,
        o = e === "flowers" ? 3 : 2;
      return `<i class="art ${e}" style="background-position:${((t % s) * 100) / (s - 1)}% ${(Math.floor(t / s) * 100) / (o - 1)}%" aria-hidden="true"></i>`;
    },
    U = (e) => Q("tools", e),
    Ve = (e) => Q("flowers", e),
    Be = "garden.math.v1",
    B = $("#layer"),
    A = $("#panel");
  let n = {
    plant: 0,
    diff: 0,
    fx: true,
    auto: false,
    fill: false,
    sun: 0,
    blooms: {},
    beds: {},
    wrong: [],
  };
  try {
    const e = JSON.parse(localStorage.getItem(Be));
    e &&
      e.beds &&
      e.blooms &&
      Array.isArray(e.wrong) &&
      e.plant >= 0 &&
      e.plant < 12 &&
      e.diff >= 0 &&
      e.diff < 3 &&
      (n = e);
  } catch {}
  let p = "",
    X,
    je,
    Te = false,
    I = false,
    b = "",
    E = null,
    ee = "",
    S = 0;
  const te = (e = n.plant, t = n.diff) => e + "." + t,
    k = () => n.beds[te()],
    R = () => k().qs[k().step],
    Pe = (e) => e.wrong.length === 0,
    Me = () => Object.keys(n.blooms).length,
    J = () => (p === "practice" || ee === "practice" ? E : R()),
    We = (e) => e.replace(/\d+/g, "<strong>$&</strong>");
  function De(e = false) {
    if (e || !k()) {
      let t = Re.create(n.diff, n.plant);
      if (!k()) {
        const [s, o] = t[0].values;
        t[0].question = `一包${Z[n.plant]}种子有 ${s} 粒，另一包有 ${o} 粒。两包一共有多少粒？`;
      }
      n.beds[te()] = {
        qs: t.map((s) => ({
          ...s,
          wrong: [],
        })),
        step: 0,
        score: 0,
      };
    }
  }
  function se() {
    try {
      localStorage.setItem(Be, JSON.stringify(n));
    } catch {
      Te || ne("本次种植记录暂时保存在当前页面");
      Te = true;
    }
  }
  function ne(e) {
    const t = $("#toast");
    t.textContent = e;
    t.hidden = false;
    clearTimeout(je);
    je = setTimeout(() => (t.hidden = true), 1900);
  }
  function Ee() {
    O();
    p = "";
    B.hidden = true;
    B.innerHTML = "";
    document.body.classList.remove("locked");
    $("main").removeAttribute("inert");
    X != null &&
      X.isConnected &&
      X.focus({
        preventScroll: true,
      });
  }
  function P(e, t, s) {
    O();
    $("#toast").hidden = true;
    p || (X = document.activeElement);
    p = e;
    document.body.classList.add("locked");
    $("main").setAttribute("inert", "");
    B.hidden = false;
    B.innerHTML = `<section class="box ${e}" role="dialog" aria-modal="true" aria-labelledby="boxtitle"><div class="bar"><h2 id="boxtitle">${t}</h2>${d("close", c("close", 19), "round", "关闭")}</div><div class="inside">${s}</div></section>`;
    B.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function ke() {
    $("#score").innerHTML = d(
      "diary",
      c("sunshine", 30) + "<b>" + n.sun + "</b>",
      "sun",
      "我的阳光和种植日记",
    );
    $("#tools").innerHTML =
      d("fx", c(n.fx ? "sound" : "mute", 21), "round", n.fx ? "关闭音效" : "开启音效") +
      d("help", c("help", 22), "round", "玩法与设置");
    $("#nav").innerHTML =
      d("album", c("petals", 22) + "花朵图鉴 <small>" + Me() + "/12</small>") +
      d("diary", c("album", 21) + "种植日记") +
      d("wrong", c("copybook", 20) + "错题本" + (n.wrong.length ? "<em>" + n.wrong.length + "</em>" : ""));
  }
  function Fe(e = false) {
    let t = k().step;
    $("#patch").className = t === 6 ? "blossomed" : t >= 4 ? "buds" : "";
    $("#patch").innerHTML =
      `<div class="sign">${d("album", c("seed", 18) + Z[n.plant] + c("down", 14), "", "换花种，当前是" + Z[n.plant])}${z(107 + n.plant, "听花名")}</div>${d("plant", (t === 0 ? U(0) : "") + (t === 6 ? Ve(n.plant) : Q("grow", t)), "pot" + (e ? " pop" : ""), "查看" + Z[n.plant] + "的生长记录")}`;
  }
  function Ie(e) {
    if (le()) return;
    let t = $("#spray");
    t.className = e === 1 ? "drops" : e === 0 ? "sow" : "sprinkle";
    t.innerHTML = F(12)
      .map((s) => '<i style="--i:' + s + ";--d:" + (Math.random() * 22 - 11).toFixed(2) + 'px"></i>')
      .join("");
    setTimeout(() => (t.innerHTML = ""), 1e3);
  }
  function Je() {
    if (le()) return;
    const e = $("#rain");
    e.innerHTML = F(45)
      .map(
        (t) =>
          '<i style="left:' +
          Math.random() * 100 +
          "%;background:" +
          Ce(["#ffcb36", "#ff8363", "#ff9eb7", "#fef9ee", "#9cdd4e"]) +
          ";animation-delay:" +
          Math.random() * 0.55 +
          's"></i>',
      )
      .join("");
    setTimeout(() => (e.innerHTML = ""), 2800);
  }
  function Qe() {
    let e = k().step;
    return (
      '<div class="steps">' +
      ye
        .map((t, s) =>
          d(
            "phase:" + s,
            `<i>${U(s)}${s < e ? c("ok", 14) : ""}</i><span>${t}</span>`,
            s === e ? "active" : s < e ? "done" : "",
            "第 " + (s + 1) + " 步，" + ge[s],
          ),
        )
        .join("") +
      "</div>"
    );
  }
  function Xe() {
    let e = k().step;
    return `<div class="overview"><h2>${c("seed", 24)}种植任务</h2>${d("difficulty", de[n.diff] + "难度" + c("down", 15), "grade", "选择难度")}</div>${Qe()}`;
  }
  function fe(e, t = false) {
    const s = e.formula
      .split(" ")
      .map((o, l) => (l % 2 ? "<i>" + o + "</i>" : "<b>" + o + "</b>"))
      .join("");
    return `<div class="calc ${e.step === 5 ? "bigsum" : ""}">${s}<i>=</i><span class="unknown${t ? " solved" : ""}">${t ? e.v : "?"}</span><small>${e.unit}</small></div>`;
  }
  function _e(e) {
    return `<div class="fill"><div class="digits">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, "del", "ok"].map((t) => d("num:" + t, t === "del" ? c("eraseKey") : t === "ok" ? "确认" : t, "key k" + t, t === "del" ? "删除一位" : "")).join("")}</div></div>`;
  }
  function Ze(e, t = false) {
    const s = e.wrong.length > 0,
      o = e.wrong[e.wrong.length - 1];
    let l = n.fill
      ? _e(e)
      : '<div class="choices">' +
        e.choices
          .map((w, u) =>
            d(
              "answer:" + u,
              `<b>${w}</b><small>${e.unit}</small>`,
              "choice c" + u + (e.wrong.includes(w) ? " missed" : ""),
              "选择 " + w + e.unit,
              e.wrong.includes(w) ? "disabled" : "",
            ),
          )
          .join("") +
        "</div>";
    return `<div class="task"><div class="problem"><p>${We(e.question)}</p></div><div class="rowmath">${d("read", c("sound", 22), "listen", "听算式", t ? "" : 'id="play"')}${fe(e)}</div><div role="status" class="comment ${s ? "incorrect" : ""}">${s ? "比 " + o + (o > e.v ? " 小" : " 大") + "，再想一想！" + z(126, "听小兔鼓励") : ""}</div>${l}<div class="toolsRow">${d("demo", c("tiles", 18) + "摆一摆") + d("hint", c("hint", 19) + "提示") + d("entry", c(n.fill ? "tiles" : "pen", 17) + (n.fill ? "选答案" : "自己填"))}</div></div>`;
  }
  function et() {
    let e = k(),
      t = e.qs.filter(Pe).length;
    return `<div class="finish"><div class="tag">${c("daisy", 22)}完成 6 项任务</div><h2>${Z[n.plant]}开花啦！${d("hear:125", c("sound", 19), "hear", "听开花提示", 'id="congrats"')}</h2><div class="points"><div>${c("sunshine", 28)}<strong>+${e.score}</strong>阳光</div><div>${c("reward", 25)}<strong>${t}/6</strong>一次答对</div></div><p>已经收集 ${Me()} / 12 种花朵</p><div class="pair">${d("diary", "回看算式", "secondary") + d("next", "种下一盆" + c("arrow", 19), "primary")}</div>${d("again", "重新种一次", "under")}</div>`;
  }
  function K() {
    ke();
    Fe();
    A.innerHTML = k().step === 6 ? et() : Xe() + Ze(R());
    document.body.classList.toggle("typed", n.fill);
    n.fill && b && R() && (A.querySelector(".unknown").textContent = b);
    se();
  }
  function re(e, t, s = false) {
    O();
    p && Ee();
    E = null;
    b = "";
    ee = "";
    n.plant = e;
    n.diff = t;
    De(s);
    K();
    W("tap");
    we();
    window.scrollTo(0, 0);
  }
  function tt() {
    var s;
    let e = F(12).map((o) => (n.plant + o + 1) % 12),
      t =
        e.find((o) => !n.blooms[o]) ??
        e.find((o) => {
          var l;
          return ((l = n.beds[te(o)]) == null ? undefined : l.step) !== 6;
        }) ??
        e[0];
    re(t, n.diff, ((s = n.beds[te(t)]) == null ? undefined : s.step) === 6);
  }
  function Oe(e) {
    var g;
    if (I) return;
    const t = p === "practice",
      s = t ? E : R();
    if (!s || !Number.isInteger(e)) return;
    let o = k(),
      l = t ? B : A;
    if (((b = ""), e !== s.v)) {
      if ((s.wrong.includes(e) ? (s.wrong = [...s.wrong.filter((v) => v !== e), e]) : s.wrong.push(e), t))
        ce();
      else {
        let v = s.step + "-" + s.formula;
        n.wrong = n.wrong.filter((x) => x.id !== v);
        n.wrong.unshift({
          id: v,
          plant: n.plant,
          diff: n.diff,
          ...s,
          wrong: [e],
        });
        n.wrong = n.wrong.slice(0, 60);
        K();
      }
      W("retry");
      l.querySelector(".rowmath").classList.add("shake");
      return;
    }
    if (t) {
      n.wrong = n.wrong.filter((v) => v.id !== s.id);
      se();
      ke();
      P(
        "correct",
        c("sunshine", 27) + "订正成功",
        `<div class="readline">${fe(s, true)}${z("correct", "听完整算式")}</div><p>${s.solution}</p><div class="pair">${d("close", "回花园", "secondary")}${n.wrong.length ? d("wrong", "再练一题", "primary") : ""}</div>`,
      );
      W("right");
      return;
    }
    const w = Pe(s) ? 10 : 5;
    I = true;
    const u = o.step;
    o.step++;
    o.score += w;
    n.sun += w;
    o.step === 6 && (n.blooms[n.plant] = (n.blooms[n.plant] || 0) + 1);
    se();
    const T = A.querySelector(".comment");
    T.className = "comment good";
    T.innerHTML =
      c("sunshine", 22) +
      "+" +
      w +
      " 阳光　" +
      ["种子发芽啦！", "小苗喝饱啦！", "又长新叶啦！", "长出花苞啦！", "快要开花啦！", "花开啦！"][u];
    const y = A.querySelector(".unknown");
    y.textContent = s.v;
    y.classList.add("solved");
    A.classList.add("success");
    A.querySelectorAll("button").forEach((v) => (v.disabled = true));
    (g = A.querySelector(".choice.c" + s.choices.indexOf(s.v))) == null || g.classList.add("yep");
    W(u === 0 ? "seed" : u === 1 ? "water" : u === 5 ? "bloom" : "grow");
    Ie(u);
    u === 5 && Je();
    setTimeout(() => Fe(true), le() ? 10 : 290);
    setTimeout(
      () => {
        I = false;
        A.classList.remove("success");
        K();
        n.fill && scrollY > 0 && window.scrollTo(0, 0);
        we();
      },
      le() ? 180 : 1220,
    );
  }
  function ze(e) {
    let t = (p ? B : A).querySelector(".unknown");
    if (!(!t || I)) {
      if (e === "del") b = b.slice(0, -1);
      else if (e === "ok") {
        if (b === "") {
          ne("先输入一个数吧");
          return;
        }
        Oe(Number(b));
        return;
      } else if (/^[0-9]$/.test(e)) {
        let s = (b === "0" ? "" : b) + e;
        if (s.length > 3 || Number(s) > 100) {
          ne("答案在 100 以内哦");
          return;
        }
        b = s;
      }
      t.textContent = b || "?";
    }
  }
  function st() {
    const e = J();
    P(
      "hint",
      c("hint", 23) + "想一想",
      `<div class="readline">${fe(e)}${z("help", "听算式")}</div><div class="thought"><p>${e.hint}</p>${z(119 + e.step, "听解题提示")}</div><div class="pair">${d("demo", c("tiles", 18) + "摆一摆", "secondary")}${d("back", "回去算算", "primary")}</div>`,
    );
  }
  function nt(e) {
    p !== "hint" && p !== "demo" && (ee = p === "practice" ? "practice" : "normal");
    S = 0;
    e === "hint"
      ? st()
      : (P("demo", c("tiles") + "摆一摆 · " + ge[J().step], '<div id="workmat"></div>'), ve());
  }
  function ve() {
    const e = J(),
      [t, s, o] = e.values,
      l = e.step,
      w = [1, 1, t / s, t, 1, t + 1][l],
      u = S === w,
      T = (x, r = 0, f = 100, h = "") =>
        `<div class="bits ${x > 50 ? "many" : ""} ${h}">${F(x)
          .map((L) => '<i class="' + (L < r ? "paired" : L >= f ? "faded" : "") + '"></i>')
          .join("")}</div>`;
    let y = "",
      g = "",
      v = "";
    if (l === 0)
      ((y =
        '<div class="piles ' +
        (u ? "joined" : "") +
        '">' +
        T(t, 0, 100, "seed") +
        (u ? "" : "<b>+</b>") +
        T(s, 0, 100, "seed two") +
        "</div>"),
        (g = u ? "合在一起有 " + e.v + " 粒。" : "第一包 " + t + " 粒，第二包 " + s + " 粒。"),
        (v = "把两包合起来"));
    else if (l === 1)
      ((y = T(t, 0, u ? e.v : t, "drop")),
        (g = u ? "浇掉 " + s + " 杯，还剩 " + e.v + " 杯。" : "原来有 " + t + " 杯水。"),
        (v = "用掉 " + s + " 杯水"));
    else if (l === 2)
      ((y = `<div class="pots">${F(s)
        .map(() => "<div>" + Q("grow", 2) + "<b>" + S + " 勺</b></div>")
        .join("")}</div>`),
        (g = "共 " + t + " 勺，分给 " + s + " 盆。还剩 " + (t - S * s) + " 勺。"),
        (v = "每盆放 1 勺"));
    else if (l === 3)
      ((y = `<div class="rows" style="--cols:${s}">${F(t * s)
        .map((x) => (x < S * s ? c("seed", 19) : "<i></i>"))
        .join("")}</div>`),
        (g = "每排 " + s + " 株，已种 " + S + " 排，共 " + S * s + " 株。"),
        (v = "种下一排"));
    else if (l === 4)
      ((y =
        '<div class="compare"><b>' +
        t +
        " 片</b>" +
        T(t, u ? s : 0, 100, "leaf") +
        "<b>" +
        s +
        " 片</b>" +
        T(s, u ? s : 0, 100, "leaf") +
        "</div>"),
        (g = u ? "去掉相同的部分，多出 " + e.v + " 片叶子。" : "每行最多放 10 片，先找一样多的部分。"),
        (v = "一一配对"));
    else {
      let x = Math.min(S, t),
        r = u ? o : 0;
      y = `<div class="pots">${F(t)
        .map((f) => '<div class="' + (f >= x ? "dull" : "") + '">' + U(5) + "<b>" + s + " 朵</b></div>")
        .join("")}</div><div class="loose ${u ? "" : "dull"}">${F(o)
        .map(() => c("daisy", 25))
        .join("")}</div>`;
      g = "已摆 " + x + " 束和 " + r + " 朵散花，共 " + (x * s + r) + " 朵。";
      v = S === t ? "再加 " + o + " 朵散花" : "放上 1 束花";
    }
    $("#workmat").innerHTML =
      `<p>${e.question}</p><div class="models">${y}</div><p class="cap">${g}</p>${u ? '<div class="readline">' + fe(e, true) + z("model", "听完整算式") + "</div>" : ""}<div class="pair">${d("resetmat", c("reset", 16) + "重摆", "secondary") + d(u ? "back" : "more", u ? "回去作答" : v, "primary")}</div>`;
  }
  function He() {
    const e = Z.map((t, s) => {
      var l;
      const o = ((l = n.beds[te(s)]) == null ? undefined : l.step) || 0;
      return d(
        "flower:" + s,
        Ve(s) +
          "<b>" +
          t +
          "</b><small>" +
          (o === 6 ? "已开花" : o ? "进度 " + o + "/6" : n.blooms[s] ? "已收集" : "去种植") +
          "</small>" +
          (n.blooms[s] ? "<em>" + c("ok", 13) + "</em>" : ""),
        s === n.plant ? "selected" : "",
      );
    }).join("");
    P(
      "album",
      c("daisy", 27) + "花朵图鉴",
      `<div class="summary"><b>已收集 ${Me()} / 12 种</b>${d("difficulty", de[n.diff] + "难度" + c("down", 15), "grade")}</div><p class="note">点花盆选择要种的花，换花后会保留当前进度。</p><div class="gallery">${e}</div>`,
    );
  }
  function ot() {
    P(
      "difficulty",
      c("seed") + "选择难度",
      `<p>三档都能练习加、减、乘、除和两步计算。选择适合自己的数字范围吧！</p>${de.map((e, t) => d("diff:" + t, Q("grow", 1 + t * 2) + "<span><b>" + e + "难度</b><small>" + Ye[t] + "的计算</small></span>" + c(n.diff === t ? "ok" : "next"), "listrow" + (n.diff === t ? " chosen" : ""))).join("")}<p class="note">不同花种和难度的进度分别保存在本机。</p>`,
    );
  }
  function rt() {
    let e = k(),
      t = Object.values(n.blooms).reduce((o, l) => o + l, 0),
      s = e.qs
        .slice(0, e.step)
        .map(
          (o, l) =>
            `<div class="record"><div>${U(l)}<b>${ye[l]} · ${o.formula} = ${o.v}</b>${z("d" + l, "听完整算式")}</div><p>${o.solution}</p></div>`,
        )
        .join("");
    P(
      "diary",
      c("album", 24) + "种植日记",
      `<div class="summary"><b>${c("sunshine", 23)}${n.sun} 阳光</b><b>${c("daisy", 23)}累计开花 ${t} 次</b></div><h3>${Z[n.plant]} · ${de[n.diff]}难度　${e.step}/6</h3>${s || "<p>完成第一步后，就能在这里回看算式和解法。</p>"}${d("album", "查看其他花种", "secondary wide")}`,
    );
  }
  function it(e) {
    let t = k(),
      s = t.step > e;
    const o = s ? t.qs[e].solution : be[1][12 + e];
    P(
      "phase",
      U(e) + ge[e],
      `<div class="thought"><p>${o}</p>${z(s ? "d" + e : 119 + e, s ? "听完整算式" : "听提示")}</div>${d("close", "知道啦", "primary wide")}`,
    );
  }
  function at() {
    let e = n.wrong
      .map((t, s) =>
        d(
          "retry:" + s,
          U(t.step) +
            "<span><b>" +
            t.formula +
            " = ?</b><small>" +
            Z[t.plant] +
            " · " +
            ye[t.step] +
            "　上次选了 " +
            t.wrong[0] +
            "</small></span>重练" +
            c("next", 16),
          "listrow",
        ),
      )
      .join("");
    P(
      "wrong",
      c("copybook") + "错题本",
      e ||
        '<div class="empty">' +
          U(5) +
          "<h3>还没有错题</h3><p>做错的题会记录在这里，重新算对就会移出。</p></div>",
    );
  }
  function ce() {
    P("practice", U(E.step) + "错题重练", Ze(E, true) + d("wrong", "返回错题本", "under"));
    n.fill && b && (B.querySelector(".unknown").textContent = b);
  }
  function qe() {
    const e = (t, s) =>
      d(
        "set:" + t,
        "<b>" + s + "</b><i></i>",
        "switch" + (n[t] ? " on" : ""),
        "",
        'role="switch" aria-checked="' + n[t] + '"',
      );
    P(
      "help",
      c("help") + "玩法与设置",
      `<div class="thought">${Q("grow", 3)}<p>选一种花，完成 6 项数学任务，陪它从种子长到开花。</p></div><p>点喇叭听算式，点“提示”听解题方法。遇到难题，可以用“摆一摆”看看数量是怎么变的。</p><p>第一次答对收集 10 点阳光，改对得 5 点。点击“花朵图鉴”换花种，点“种植日记”回看解法。</p>${e("fx", "园艺音效")}${e("auto", "自动朗读算式")}${e("fill", "自己填数")}<p class="note">键盘可按 1 至 4 选答案，填数时按回车确认。进度和错题保存在当前浏览器。</p>${d("close", "开始种花", "primary wide")}`,
    );
  }
  let pe = "";
  function xe() {
    if (p === "hint" || p === "demo") {
      let s = ee;
      if (((ee = ""), s === "practice")) {
        ce();
        return;
      }
    }
    let e = p === "help",
      t = p === "practice" || p === "correct";
    Ee();
    t && ((b = ""), K());
    e && n.auto && we();
  }
  function lt(e) {
    if (I) return;
    const [t, s] = e.dataset.do.split(":"),
      o = Number(s);
    if ((Ae(), t === "read")) {
      ae(C(p === "practice" ? E : R()), e);
      return;
    }
    if (t === "hear") {
      const l =
        s === "help"
          ? C(J())
          : s === "model"
            ? C(J(), true)
            : s === "correct"
              ? C(E, true)
              : s.startsWith("d")
                ? C(k().qs[Number(s.slice(1))], true)
                : [o];
      ae(l, e);
      return;
    }
    switch ((O(), t)) {
      case "close":
      case "back":
        xe();
        return;
      case "fx":
        n.fx = !n.fx;
        _.pause();
        se();
        ke();
        ne(n.fx ? "音效已开启" : "音效已关闭，仍可点读");
        break;
      case "help":
        qe();
        break;
      case "set":
        n[s] = !n[s];
        b = "";
        K();
        qe();
        break;
      case "album":
        He();
        break;
      case "difficulty":
        pe = p;
        ot();
        break;
      case "diff":
        re(n.plant, o);
        pe === "album" && He();
        pe = "";
        return;
      case "flower":
        re(o, n.diff);
        return;
      case "diary":
      case "plant":
        rt();
        break;
      case "phase":
        it(o);
        break;
      case "wrong":
        b = "";
        at();
        break;
      case "retry":
        E = {
          ...n.wrong[o],
          wrong: [],
        };
        b = "";
        ce();
        break;
      case "entry":
        n.fill = !n.fill;
        b = "";
        se();
        K();
        p === "practice" && ce();
        break;
      case "num":
        ze(s);
        return;
      case "answer":
        Oe((p === "practice" ? E : R()).choices[o]);
        return;
      case "hint":
      case "demo":
        nt(t);
        break;
      case "more":
        S++;
        ve();
        W(J().step === 1 ? "water" : "tap");
        return;
      case "resetmat":
        S = 0;
        ve();
        break;
      case "next":
        tt();
        return;
      case "again":
        re(n.plant, n.diff, true);
        return;
    }
    W("tap");
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button[data-do]");
    t && !t.disabled ? lt(t) : e.target === B && xe();
  });
  document.addEventListener("keydown", (e) => {
    if (!(I || e.ctrlKey || e.metaKey || e.altKey || e.repeat)) {
      if (e.key === "Escape" && p) {
        xe();
        return;
      }
      if (e.key === "Tab" && p) {
        let t = Ge("#layer button:not(:disabled)"),
          s = t[0],
          o = t[t.length - 1];
        e.shiftKey && document.activeElement === s
          ? (e.preventDefault(), o.focus())
          : !e.shiftKey && document.activeElement === o && (e.preventDefault(), s.focus());
        return;
      }
      if (!((p && p !== "practice") || (!p && k().step === 6))) {
        if (
          n.fill &&
          (/^\d$/.test(e.key) ||
            e.key === "Backspace" ||
            (e.key === "Enter" && (!e.target.matches("button") || b.length || e.target.matches(".key"))))
        ) {
          e.preventDefault();
          O();
          ze(e.key === "Backspace" ? "del" : e.key === "Enter" ? "ok" : e.key);
          return;
        }
        if (!n.fill && /^[1-4]$/.test(e.key)) {
          let t = (p ? B : A).querySelectorAll(".choice")[Number(e.key) - 1];
          t && (e.preventDefault(), t.click());
        }
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (O(), _.pause());
  });
  De();
  K();
})();
