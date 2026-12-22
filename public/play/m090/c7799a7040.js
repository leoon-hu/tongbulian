(() => {
  const A = [
      {
        name: "10以内加法",
        items: [
          {
            code: "p01",
            expr: "3 + 5",
            answer: 8,
            choices: [8, 6, 9, 7],
            hint: "从 5 接着数 3 个数，6、7、8。",
          },
          {
            code: "p02",
            expr: "2 + 4",
            answer: 6,
            choices: [7, 5, 6, 8],
            hint: "从 4 往后数两步，先到 5，再到 6。",
          },
          {
            code: "p03",
            expr: "6 + 1",
            answer: 7,
            choices: [6, 7, 8, 5],
            hint: "加 1，就是找 6 后面的那个数。",
          },
          {
            code: "p04",
            expr: "4 + 5",
            answer: 9,
            choices: [8, 7, 10, 9],
            hint: "先算 5 加 5 得 10，再少算 1。",
          },
          {
            code: "p05",
            expr: "7 + 3",
            answer: 10,
            choices: [9, 10, 8, 7],
            hint: "伸出 7 根手指，再伸出剩下的 3 根。",
          },
        ],
      },
      {
        name: "10以内减法",
        items: [
          {
            code: "p06",
            expr: "7 − 2",
            answer: 5,
            choices: [4, 6, 3, 5],
            hint: "从 7 往回数两步，6、5。",
          },
          {
            code: "p07",
            expr: "8 − 5",
            answer: 3,
            choices: [3, 2, 4, 5],
            hint: "想一想，5 再添几就凑成 8？",
          },
          {
            code: "p08",
            expr: "9 − 3",
            answer: 6,
            choices: [8, 5, 6, 7],
            hint: "从 9 往回数三步，8、7、6。",
          },
          {
            code: "p09",
            expr: "10 − 6",
            answer: 4,
            choices: [5, 4, 3, 6],
            hint: "两只手合起来有 10 根手指，弯下 6 根。",
          },
          {
            code: "p10",
            expr: "6 − 4",
            answer: 2,
            choices: [2, 3, 4, 1],
            hint: "把 6 分成 4 和另一个数，另一个数是几？",
          },
        ],
      },
      {
        name: "凑十加法",
        items: [
          {
            code: "p11",
            expr: "9 + 4",
            answer: 13,
            choices: [12, 14, 11, 13],
            hint: "把 4 分成 1 和 3。9 先加 1，再加 3。",
          },
          {
            code: "p12",
            expr: "8 + 7",
            answer: 15,
            choices: [14, 16, 15, 13],
            hint: "8 再加 2 就是 10，7 用去 2 还剩 5。",
          },
          {
            code: "p13",
            expr: "6 + 5",
            answer: 11,
            choices: [11, 10, 12, 13],
            hint: "从 5 里拿出 4 和 6 凑十，还剩 1。",
          },
          {
            code: "p14",
            expr: "7 + 9",
            answer: 16,
            choices: [15, 16, 17, 14],
            hint: "先给 9 添 1 凑十，再把剩下的 6 加上。",
          },
          {
            code: "p15",
            expr: "8 + 9",
            answer: 17,
            choices: [18, 16, 17, 15],
            hint: "先算 8 加 10，再减去多加的 1。",
          },
        ],
      },
      {
        name: "退位减法",
        items: [
          {
            code: "p16",
            expr: "12 − 5",
            answer: 7,
            choices: [6, 7, 8, 9],
            hint: "把 5 分成 2 和 3，先减到 10，再减 3。",
          },
          {
            code: "p17",
            expr: "14 − 8",
            answer: 6,
            choices: [7, 5, 8, 6],
            hint: "10 减 8 得 2，再加回 4。",
          },
          {
            code: "p18",
            expr: "15 − 9",
            answer: 6,
            choices: [6, 7, 5, 8],
            hint: "先减 10，多减了 1，要再加回 1。",
          },
          {
            code: "p19",
            expr: "17 − 8",
            answer: 9,
            choices: [7, 8, 9, 10],
            hint: "想一想，8 加几等于 17？",
          },
          {
            code: "p20",
            expr: "13 − 9",
            answer: 4,
            choices: [5, 6, 3, 4],
            hint: "把 13 分成 10 和 3，先算 10 减 9。",
          },
        ],
      },
      {
        name: "两位数加减",
        items: [
          {
            code: "p21",
            expr: "23 + 14",
            answer: 37,
            choices: [37, 36, 38, 27],
            hint: "先算 20 加 10，再把 3 加 4 的和添上。",
          },
          {
            code: "p22",
            expr: "46 − 21",
            answer: 25,
            choices: [35, 24, 25, 26],
            hint: "先减 20，再减 1。",
          },
          {
            code: "p23",
            expr: "28 + 7",
            answer: 35,
            choices: [34, 35, 36, 25],
            hint: "先从 7 里拿出 2，给 28 凑成 30。",
          },
          {
            code: "p24",
            expr: "52 − 6",
            answer: 46,
            choices: [44, 47, 56, 46],
            hint: "先减 2 到 50，再减 4。",
          },
          {
            code: "p25",
            expr: "39 + 26",
            answer: 65,
            choices: [65, 55, 64, 66],
            hint: "把 39 看成 40 来加，最后减去多加的 1。",
          },
        ],
      },
      {
        name: "表内乘法",
        items: [
          {
            code: "p26",
            expr: "2 × 4",
            answer: 8,
            choices: [6, 8, 10, 12],
            hint: "4 个 2 相加，也可以算 4 加 4。",
          },
          {
            code: "p27",
            expr: "5 × 3",
            answer: 15,
            choices: [8, 10, 20, 15],
            hint: "想一想，3 个 5 连加是多少？",
          },
          {
            code: "p28",
            expr: "6 × 7",
            answer: 42,
            choices: [36, 48, 42, 49],
            hint: "6 个 6 是 36，再添一个 6。",
          },
          {
            code: "p29",
            expr: "8 × 4",
            answer: 32,
            choices: [32, 28, 36, 24],
            hint: "先算 2 个 8，再把这个数加倍。",
          },
          {
            code: "p30",
            expr: "9 × 8",
            answer: 72,
            choices: [63, 72, 81, 64],
            hint: "先算 8 个 10，再减掉 8 个 1。",
          },
        ],
      },
      {
        name: "表内除法",
        items: [
          {
            code: "p31",
            expr: "12 ÷ 3",
            answer: 4,
            choices: [3, 6, 5, 4],
            hint: "把 12 平均分成 3 份，每份有几个？",
          },
          {
            code: "p32",
            expr: "20 ÷ 5",
            answer: 4,
            choices: [6, 3, 4, 5],
            hint: "想乘法口诀，几乘 5 等于 20？",
          },
          {
            code: "p33",
            expr: "42 ÷ 6",
            answer: 7,
            choices: [7, 8, 6, 9],
            hint: "6 乘 6 得 36，再加一个 6 就是 42。",
          },
          {
            code: "p34",
            expr: "48 ÷ 8",
            answer: 6,
            choices: [8, 5, 6, 7],
            hint: "想一想，几个 8 合起来是 48？",
          },
          {
            code: "p35",
            expr: "63 ÷ 7",
            answer: 9,
            choices: [8, 9, 7, 6],
            hint: "找一找，哪句乘法口诀里有 7 和 63？",
          },
        ],
      },
      {
        name: "加减两步算",
        items: [
          {
            code: "p36",
            expr: "3 + 5 + 2",
            answer: 10,
            choices: [9, 8, 11, 10],
            hint: "先算 3 加 5，再把 2 加上。",
          },
          {
            code: "p37",
            expr: "15 − 3 − 4",
            answer: 8,
            choices: [8, 7, 9, 10],
            hint: "先从 15 里减去 3，还要再减去 4。",
          },
          {
            code: "p38",
            expr: "8 + 6 − 3",
            answer: 11,
            choices: [10, 12, 11, 9],
            hint: "从左往右算，先算 8 加 6。",
          },
          {
            code: "p39",
            expr: "20 − 7 + 5",
            answer: 18,
            choices: [17, 18, 12, 8],
            hint: "先减 7，得到 13，再加 5。",
          },
          {
            code: "p40",
            expr: "16 + 9 − 6",
            answer: 19,
            choices: [18, 20, 21, 19],
            hint: "先算 16 加 9，得到 25，再减 6。",
          },
        ],
      },
      {
        name: "先乘除后加减",
        items: [
          {
            code: "p41",
            expr: "5 + 3 × 4",
            answer: 17,
            choices: [17, 32, 15, 20],
            hint: "先算 3 乘 4，再把积与 5 相加。",
          },
          {
            code: "p42",
            expr: "7 × 4 − 6",
            answer: 22,
            choices: [20, 22, 24, 28],
            hint: "先用口诀算出 7 乘 4，再减 6。",
          },
          {
            code: "p43",
            expr: "24 ÷ 4 + 8",
            answer: 14,
            choices: [12, 13, 14, 2],
            hint: "先算 24 除以 4，再把商加上 8。",
          },
          {
            code: "p44",
            expr: "18 − 6 ÷ 2",
            answer: 15,
            choices: [6, 12, 14, 15],
            hint: "先算 6 除以 2，再用 18 减去商。",
          },
          {
            code: "p45",
            expr: "4 × 5 + 9",
            answer: 29,
            choices: [29, 28, 26, 56],
            hint: "先算 4 乘 5 得 20，再加 9。",
          },
        ],
      },
      {
        name: "小括号",
        items: [
          {
            code: "p46",
            expr: "(3 + 5) × 2",
            answer: 16,
            choices: [13, 16, 14, 18],
            hint: "先算括号里的 3 加 5，再乘 2。",
          },
          {
            code: "p47",
            expr: "24 ÷ (4 + 2)",
            answer: 4,
            choices: [8, 5, 4, 6],
            hint: "先算 4 加 2，再用 24 除以这个和。",
          },
          {
            code: "p48",
            expr: "7 × (9 − 6)",
            answer: 21,
            choices: [18, 57, 24, 21],
            hint: "先算 9 减 6，再用 7 乘这个差。",
          },
          {
            code: "p49",
            expr: "(18 − 6) ÷ 2",
            answer: 6,
            choices: [6, 15, 5, 7],
            hint: "先算 18 减 6，再把差平均分成两份。",
          },
          {
            code: "p50",
            expr: "36 ÷ (9 − 3)",
            answer: 6,
            choices: [1, 7, 6, 5],
            hint: "先算括号里的 9 减 3，再用 36 除以差。",
          },
        ],
      },
    ],
    wi = ["./art/a1413a7343.webp", "./art/dd8afd8766.webp", "./art/50bba20cf1.webp", "./art/c124f314e2.webp"],
    Ti = [
      "./audio/p01.mp3",
      "./audio/p02.mp3",
      "./audio/p03.mp3",
      "./audio/p04.mp3",
      "./audio/p05.mp3",
      "./audio/p06.mp3",
      "./audio/p07.mp3",
      "./audio/p08.mp3",
      "./audio/p09.mp3",
      "./audio/p10.mp3",
      "./audio/p11.mp3",
      "./audio/p12.mp3",
      "./audio/p13.mp3",
      "./audio/p14.mp3",
      "./audio/p15.mp3",
      "./audio/p16.mp3",
      "./audio/p17.mp3",
      "./audio/p18.mp3",
      "./audio/p19.mp3",
      "./audio/p20.mp3",
      "./audio/p21.mp3",
      "./audio/p22.mp3",
      "./audio/p23.mp3",
      "./audio/p24.mp3",
      "./audio/p25.mp3",
      "./audio/p26.mp3",
      "./audio/p27.mp3",
      "./audio/p28.mp3",
      "./audio/p29.mp3",
      "./audio/p30.mp3",
      "./audio/p31.mp3",
      "./audio/p32.mp3",
      "./audio/p33.mp3",
      "./audio/p34.mp3",
      "./audio/p35.mp3",
      "./audio/p36.mp3",
      "./audio/p37.mp3",
      "./audio/p38.mp3",
      "./audio/p39.mp3",
      "./audio/p40.mp3",
      "./audio/p41.mp3",
      "./audio/p42.mp3",
      "./audio/p43.mp3",
      "./audio/p44.mp3",
      "./audio/p45.mp3",
      "./audio/p46.mp3",
      "./audio/p47.mp3",
      "./audio/p48.mp3",
      "./audio/p49.mp3",
      "./audio/p50.mp3",
    ],
    Xi = {
      tap: "./audio/fx/tap.mp3",
      cue: "./audio/fx/cue.mp3",
      ball: "./audio/fx/ball.mp3",
      rail: "./audio/fx/rail.mp3",
      pocket: "./audio/fx/pocket.mp3",
      success: "./audio/fx/success.mp3",
      miss: "./audio/fx/miss.mp3",
      win: "./audio/fx/win.mp3",
    },
    select = (i) => document.querySelector(i),
    x = select("#arena"),
    j = select("dialog"),
    si = select("#toast"),
    oi = {
      star: '<path fill="#ffcb25" stroke="#ee8c14" d="M10.6 3a1.55 1.55 0 0 1 2.8 0l2.1 4.55 5.1.65a1.55 1.55 0 0 1 .9 2.65l-3.8 3.6.95 5.1a1.55 1.55 0 0 1-2.3 1.58L12 18.65l-4.35 2.48a1.55 1.55 0 0 1-2.3-1.58l.95-5.1-3.8-3.6a1.55 1.55 0 0 1 .9-2.65l5.1-.65Z"/><path stroke="white" d="m11 8 1-2"/>',
      volume:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
      silent: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      fs: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
      shrink: '<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4.2 2.5Q12 12.6 12 14m0 3v.1"/>',
      next: '<path d="m10 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12m0-12L6 18"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',
      trophy:
        '<path d="M6 6H2q1 8 6 7m10-7h4q-1 8-6 7M12 15v5m-4 1h8" stroke="#df8622"/><path fill="#ffce29" stroke="#df8622" d="M5 3h14q0 13-7 13T5 3Z"/><path d="M8 6q0 3 1 4" stroke="white"/>',
      loop: '<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
      flag: '<path d="M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
    };
  function g(i) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${oi[i]}</svg>`;
  }
  function E(i, t = "") {
    return `<img class="${t}" alt="" src="${wi[i]}" draggable="false">`;
  }
  function m(i, t, a = "", s = "", n = "") {
    return `<button type="button" class="${a}" data-do="${i}" ${s ? `aria-label="${s}" title="${s}"` : ""} ${n}>${t}</button>`;
  }
  function U(i, t, a) {
    return m(i, g(t), "circle", a);
  }
  Object.assign(oi, {
    duel: '<path fill="#5bc1eb" stroke="#3382bc" stroke-width="1.2" d="M2 4h5l14 15-3 3L3 8Z"/><path d="m21 14-8 8" stroke="#e48b32" stroke-width="2.4"/><path fill="#ff7451" stroke="#e95839" stroke-width="1.2" d="M22 4h-5L3 19l3 3L21 8Z"/><path d="m3 14 8 8" stroke="#ffb833" stroke-width="2.4"/>',
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
  });
  const li = (i) =>
    Array.from(
      {
        length: i,
      },
      (t, a) => a,
    );
  function Gi(i) {
    const t = [...i];
    for (let a = t.length - 1; a > 0; a--) {
      const s = Math.floor(Math.random() * (a + 1));
      [t[a], t[s]] = [t[s], t[a]];
    }
    return t;
  }
  Object.assign(oi, {
    play: '<path d="M6 3 21 12 6 21Z" fill="currentColor"/>',
    gear: '<path d="M3 6h5m4 0h9M3 18h10m4 0h4"/><circle cx="10" cy="6" r="2.5"/><circle cx="15" cy="18" r="2.5"/>',
  });
  const qi = (i) => [...document.querySelectorAll(i)],
    ji = "billiards.math.v1",
    Vi = () => ({
      level: 0,
      records: {},
      sound: true,
      assist: true,
    });
  let v = Vi(),
    e,
    yi,
    vi = false;
  try {
    const i = JSON.parse(localStorage.getItem(ji));
    i &&
      Number.isInteger(i.level) &&
      A[i.level] &&
      i.records &&
      (v = {
        ...v,
        ...i,
      });
  } catch {}
  function ri() {
    try {
      localStorage.setItem(ji, JSON.stringify(v));
    } catch {
      vi || ((vi = true), ci("浏览器限制了储存，本次成绩只在页面内保留。"));
    }
  }
  const B = () =>
      A.reduce((i, t, a) => {
        var s;
        return i + (((s = v.records[a]) == null ? undefined : s.stars) || 0);
      }, 0),
    Di = () => A.filter((i, t) => v.records[t]).length;
  function ci(i) {
    si.textContent = i;
    clearTimeout(yi);
    si.classList.add("on");
    yi = setTimeout(() => si.classList.remove("on"), 1800);
  }
  const F = new Audio();
  function V() {
    F.pause();
    qi(".reading").forEach((i) => i.classList.remove("reading"));
  }
  function Ei(i, t) {
    const a = t == null ? undefined : t.classList.contains("reading");
    if ((V(), a)) return;
    F.src = Ti[i];
    t == null || t.classList.add("reading");
    const s = () => (t == null ? undefined : t.classList.remove("reading"));
    F.onended = s;
    F.play().catch((n) => {
      s();
      n.name !== "AbortError" && ci("点读暂时无法播放，请检查音频文件");
    });
  }
  const Ci = {},
    Mi = {};
  function Z(i, t = 1) {
    if (!v.sound || performance.now() - (Mi[i] ?? -1e3) < 62) return;
    Mi[i] = performance.now();
    let a = (Ci[i] ??= new Audio(Xi[i]));
    a.volume = K((i === "ball" || i === "rail" ? 0.49 : 0.66) * t, 0, 1);
    a.paused || (a.currentTime = 0);
    a.play().catch(() => {});
  }
  function Ni(i) {
    return `<span class="stars" aria-label="${i} 颗星">${li(3)
      .map((t) => `<i class="${t < i ? "lit" : ""}">${g("star")}</i>`)
      .join("")}</span>`;
  }
  function Ki() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (select("#burst").innerHTML = li(26)
        .map(
          (i) =>
            `<i style="left:${Math.random() * 99}%;--t:${Math.random() * 0.25}s;--x:${Math.random() * 200 - 100}px">${g("star")}</i>`,
        )
        .join(""));
  }
  const Ii = (i) => m("say:" + i, g("volume"), "say", "朗读");
  function S(i, t) {
    V();
    j.innerHTML = `<div class="cap"><h2 id="ttl">${i}</h2>${U("close", "close", "关闭")}</div><div class="inner">${t}</div>`;
    j.open || j.showModal();
    j.scrollTop = 0;
  }
  function ai() {
    V();
    j.open && j.close();
  }
  const h = 920,
    y = 540,
    p = 40,
    D = 56,
    N = h + 2 * D,
    W = y + 2 * D,
    T = 1 / 240,
    P = [
      [0, 0],
      [h / 2, -3],
      [h, 0],
      [0, y],
      [h / 2, y + 3],
      [h, y],
    ],
    K = (i, t, a) => Math.max(t, Math.min(a, i)),
    _ = (i, t) => Math.hypot(i.x - t.x, i.y - t.y),
    R = (i, t) => {
      const a = Math.hypot(i, t) || 1;
      return {
        x: i / a,
        y: t / a,
      };
    },
    Qi = (i) => 380 + i * 15,
    Pi = 70;
  function Ui(i, t) {
    return i.map(([a, s], n) => ({
      i: n,
      x: a,
      y: s,
      vx: 0,
      vy: 0,
      num: (t == null ? undefined : t[n - 1]) || 0,
      off: false,
    }));
  }
  function Fi(i, t, a) {
    let s = i[0],
      n = Qi(a);
    s.vx = n * Math.cos(t);
    s.vy = n * Math.sin(t);
  }
  function Ri(i, t) {
    let a = false;
    for (const s of i) {
      if (s.off) continue;
      const n = Math.hypot(s.vx, s.vy);
      if (!n) continue;
      a = true;
      const c = Math.max(0, 1 - (770 * T) / n);
      if (((s.x += s.vx * T), (s.y += s.vy * T), (s.vx *= c), (s.vy *= c), s.y < 60 || s.y > y - 60)) {
        for (let I = 0; I < 6; I++) {
          const [f, u] = P[I];
          if ((f - s.x) ** 2 + (u - s.y) ** 2 < 51 ** 2) {
            s.off = true;
            s.hole = I;
            t == null || t("pocket", s);
            break;
          }
        }
        if (s.off) continue;
      }
      let o = 0;
      (s.x < p || s.x > h - p) &&
        ((s.y > 65 && s.y < y - 65) || s.x < 0 || s.x > h) &&
        ((s.x = K(s.x, p, h - p)), (o = Math.abs(s.vx)), (s.vx = o * 0.81 * (s.x < h / 2 ? 1 : -1)));
      (s.y < p || s.y > y - p) &&
        ((s.x > 65 && s.x < h - 65 && Math.abs(s.x - h / 2) > 53) || s.y < 0 || s.y > y) &&
        ((s.y = K(s.y, p, y - p)), (o = Math.abs(s.vy)), (s.vy = o * 0.81 * (s.y < y / 2 ? 1 : -1)));
      o > 65 && (t == null || t("rail", s, o));
    }
    for (let s = 0; s < i.length; s++) {
      const n = i[s];
      if (!n.off)
        for (let c = s + 1; c < i.length; c++) {
          const o = i[c];
          if (o.off) continue;
          const I = o.x - n.x,
            f = o.y - n.y,
            u = Math.hypot(I, f);
          if (u >= p * 2 || !u) continue;
          const M = I / u,
            C = f / u,
            H = (2 * p - u) / 2 + 0.001;
          n.x -= H * M;
          n.y -= H * C;
          o.x += H * M;
          o.y += H * C;
          const J = (n.vx - o.vx) * M + (n.vy - o.vy) * C;
          if (J <= 0) continue;
          const $ = 0.985 * J;
          n.vx -= $ * M;
          n.vy -= $ * C;
          o.vx += $ * M;
          o.vy += $ * C;
          J > 48 && (t == null || t("ball", o, J, n));
        }
    }
    return a;
  }
  function Bi(i, t, a) {
    const s = i[0],
      n = i[t],
      [c, o] = P[a],
      I = R(c - n.x, o - n.y),
      f = {
        x: n.x - 2 * p * I.x,
        y: n.y - 2 * p * I.y,
      },
      u = R(f.x - s.x, f.y - s.y),
      M = u.x * I.x + u.y * I.y;
    return {
      i: t,
      pocket: a,
      g: f,
      cos: M,
      a: Math.atan2(u.y, u.x),
    };
  }
  function xi(i, t) {
    const a = i[0],
      s = Math.cos(t),
      n = Math.sin(t);
    let c = Math.min(
        s > 0 ? (h - p - a.x) / s : (p - a.x) / s,
        Math.abs(n) < 1e-8 ? 1e5 : n > 0 ? (y - p - a.y) / n : (p - a.y) / n,
      ),
      o = 0;
    for (const u of i.slice(1)) {
      const M = u.x - a.x,
        C = u.y - a.y,
        H = s * M + n * C,
        J = M * n - C * s;
      if (H <= 0 || Math.abs(J) >= 2 * p) continue;
      const $ = H - Math.sqrt(4 * p * p - J * J);
      $ < c && ((o = u.i), (c = $));
    }
    let I = {
        x: a.x + s * c,
        y: a.y + n * c,
      },
      f = i[o];
    return {
      g: I,
      hit: o,
      dir: R(f.x - I.x, f.y - I.y),
    };
  }
  const Oi = [
      [
        [
          [232, 275],
          [354, 135],
          [728, 145],
          [347, 409],
          [716, 375],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [224, 278],
          [354, 104],
          [753, 128],
          [328, 405],
          [715, 360],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [215, 259],
          [332, 145],
          [762, 115],
          [371, 412],
          [759, 396],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [220, 282],
          [398, 134],
          [728, 160],
          [333, 403],
          [744, 376],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [266, 250],
          [370, 112],
          [762, 140],
          [343, 437],
          [759, 367],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [211, 263],
          [392, 108],
          [752, 117],
          [328, 433],
          [708, 384],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [269, 302],
          [362, 151],
          [696, 168],
          [364, 428],
          [755, 382],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [189, 287],
          [331, 123],
          [762, 136],
          [381, 415],
          [741, 408],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [225, 238],
          [333, 124],
          [749, 125],
          [318, 425],
          [763, 430],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [191, 284],
          [361, 122],
          [746, 155],
          [372, 439],
          [767, 399],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [231, 293],
          [353, 140],
          [711, 160],
          [327, 424],
          [757, 376],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [245, 288],
          [378, 135],
          [754, 111],
          [359, 452],
          [718, 395],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [258, 254],
          [358, 109],
          [763, 149],
          [393, 410],
          [712, 373],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [251, 278],
          [369, 89],
          [715, 158],
          [368, 391],
          [738, 371],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [201, 314],
          [390, 149],
          [738, 120],
          [334, 441],
          [712, 375],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [183, 243],
          [401, 96],
          [758, 126],
          [323, 375],
          [753, 408],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [196, 315],
          [337, 105],
          [756, 145],
          [403, 444],
          [745, 382],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [219, 259],
          [324, 116],
          [748, 119],
          [396, 413],
          [757, 431],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [191, 272],
          [393, 131],
          [754, 112],
          [353, 452],
          [755, 420],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [251, 256],
          [376, 117],
          [761, 125],
          [388, 389],
          [726, 344],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [202, 288],
          [367, 145],
          [729, 142],
          [324, 396],
          [762, 424],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [233, 236],
          [376, 121],
          [756, 120],
          [380, 376],
          [736, 379],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [189, 306],
          [336, 160],
          [756, 133],
          [383, 428],
          [741, 397],
        ],
        [1, 2, 4, 5],
      ],
      [
        [
          [253, 270],
          [380, 116],
          [744, 156],
          [372, 412],
          [737, 398],
        ],
        [1, 2, 4, 5],
      ],
    ],
    ni = select("#felt"),
    q = select("#pool");
  let r = ni.getContext("2d"),
    l = q.getContext("2d"),
    Y,
    z;
  const Yi = Math.PI * 2;
  function ki() {
    const i = x.clientWidth,
      t = x.clientHeight;
    Y = t > i;
    const a = Math.min(2.6, window.devicePixelRatio || 1),
      s = Math.round(Math.max(i, t) * a);
    if (!(q.width === (Y ? Math.round((s * W) / N) : s) && q.height === (Y ? s : Math.round((s * W) / N)))) {
      q.width = ni.width = Y ? Math.round((s * W) / N) : s;
      q.height = ni.height = Y ? s : Math.round((s * W) / N);
      z = s / N;
      for (const n of [r, l])
        (n.setTransform(z, 0, 0, z, D * z, D * z), Y && (n.translate(0, h), n.rotate(-Math.PI / 2)));
      ee();
      Ji();
      G();
    }
  }
  function _i(i) {
    return Y
      ? {
          left: (100 * (i.y + D)) / W,
          top: (100 * (h - i.x + D)) / N,
        }
      : {
          left: (100 * (i.x + D)) / N,
          top: (100 * (i.y + D)) / W,
        };
  }
  function di(i) {
    const t = q.getBoundingClientRect(),
      a = (i.clientX - t.left) / t.width,
      s = (i.clientY - t.top) / t.height;
    return Y
      ? {
          x: h + D - s * N,
          y: a * W - D,
        }
      : {
          x: a * N - D,
          y: s * W - D,
        };
  }
  function w(i, ...t) {
    t.forEach((a, s) => i.addColorStop(s / (t.length - 1), a));
    return i;
  }
  function O(i, t, a, s, n, c = 0) {
    i.beginPath();
    i.arc(t, a, s, 0, Yi);
    c ? ((i.lineWidth = c), (i.strokeStyle = n), i.stroke()) : ((i.fillStyle = n), i.fill());
  }
  function ie(i, t, a, s, n, c) {
    r.fillStyle = c;
    r.beginPath();
    r.moveTo(i + n, t);
    r.arcTo(i + a, t, i + a, t + s, n);
    r.arcTo(i + a, t + s, i, t + s, n);
    r.arcTo(i, t + s, i, t, n);
    r.arcTo(i, t, i + a, t, n);
    r.fill();
  }
  function k(i, t, a, s, n, c, o) {
    i.beginPath();
    i.moveTo(t, a);
    i.lineTo(s, n);
    i.lineWidth = c;
    i.strokeStyle = o;
    i.stroke();
  }
  function ee() {
    r.lineCap = "round";
    const i = (o, I) => ie(-o, -o, h + o * 2, y + o * 2, o * 0.97, I),
      t = ["#582518", "#ffd285", "#e48945", "#ac4921", "#7b2915", "#dd8234", "#68200a"];
    i(56, "#4c2417");
    i(
      53,
      w(
        r.createLinearGradient(0, -53, 0, y + 53),
        "#fff7cb",
        "#ffb759",
        "#f59037",
        "#c66d37",
        "#fdd276",
        "#833613",
      ),
    );
    i(49, "#843813");
    for (let o = 0; o < 4; o++) {
      r.save();
      r.translate([0, h, h, 0][o], [0, 0, y, y][o]);
      r.rotate((o * Math.PI) / 2);
      const I = o % 2 ? y : h;
      r.fillStyle = w(r.createLinearGradient(0, -48, 0, -12), ...t);
      r.fillRect(0, -48, I, 36);
      for (let f = 0; f < 22; f++) {
        let u = -18 - ((f * 29) % 27);
        k(r, 0, u, I, u + Math.sin(f * 1.25) * 1.8, 0.55, f % 3 ? "#6614043e" : "#ffe8ab73");
      }
      k(r, 0, -46, I, -46, 2, "#ffe597");
      k(r, 0, -19, I, -19, 2.4, "#ffc661");
      for (let f = 1; f < (o % 2 ? 4 : 8); f++)
        f !== 4 &&
          (r.save(),
          r.translate((f * I) / (o % 2 ? 4 : 8), -32),
          r.rotate(Math.PI / 4),
          (r.fillStyle = "#682411"),
          r.fillRect(-5, -5, 12, 12),
          (r.fillStyle = "#fff6bf"),
          r.fillRect(-5, -5, 10, 10),
          (r.fillStyle = "#ffc555"),
          r.fillRect(-5, -5, 5, 10),
          r.restore());
      r.restore();
    }
    i(17, "#482014");
    i(14, "#053d39");
    i(
      3,
      w(
        r.createRadialGradient(h * 0.46, y * 0.39, 20, h * 0.48, y * 0.46, 560),
        "#1fbd87",
        "#0bac7c",
        "#069469",
        "#008465",
        "#006052",
      ),
    );
    let a = document.createElement("canvas");
    a.width = a.height = 156;
    const s = a.getContext("2d"),
      n = s.createImageData(156, 156);
    let c = 87;
    for (let o = 0; o < n.data.length; o += 4)
      ((c = (c * 16807) % 2147483647),
        (n.data[o] = n.data[o + 1] = n.data[o + 2] = c % 2 ? 255 : 0),
        (n.data[o + 3] = c % 23));
    s.putImageData(n, 0, 0);
    i(2, r.createPattern(a, "repeat"));
    for (let o = 0; o < 4; o++) {
      r.save();
      r.translate([0, h, h, 0][o], [0, 0, y, y][o]);
      r.rotate((o * Math.PI) / 2);
      const I = o % 2 ? y : h;
      for (let f = 0; f < (o % 2 ? 1 : 2); f++) {
        const u = (f * h) / 2 + 43,
          M = (o % 2 ? I : ((f + 1) * h) / 2) - 43;
        r.beginPath();
        r.moveTo(u - 8, -14);
        r.lineTo(M + 8, -14);
        r.lineTo(M - 8, 5);
        r.lineTo(u + 8, 5);
        r.closePath();
        r.fillStyle = w(
          r.createLinearGradient(0, -14, 0, 5),
          "#003630",
          "#118667",
          "#21bc86",
          "#087459",
          "#014436",
        );
        r.fill();
        k(r, u - 3, -9, M + 3, -9, 1.7, "#77e6afc2");
        r.fillStyle = w(r.createLinearGradient(0, 5, 0, 30), "#042b33a0", "#00302931", "#04344400");
        r.fillRect(u + 8, 5, M - u - 16, 25);
      }
      r.restore();
    }
    k(r, 232, 7, 232, y - 7, 2, "#c1ffe056");
    r.strokeStyle = "#c1ffe047";
    r.lineWidth = 2;
    r.beginPath();
    r.arc(232, y / 2, 120, Math.PI / 2, (3 * Math.PI) / 2);
    r.stroke();
    O(r, 232, y / 2, 5, "#d3ffe394");
    O(r, h * 0.75, y / 2, 4, "#d3ffe380");
    for (const [o, I] of P) {
      const f = w(
        r.createLinearGradient(o - 14, I - 54, o + 14, I + 54),
        "#ffdf75",
        "#fff4c2",
        "#cb7022",
        "#ffda64",
        "#ac511a",
      );
      O(r, o, I, 53, "#5a2d15");
      O(r, o, I, 50, f);
      O(r, o, I, 45, "#714821");
      O(r, o, I, 43, w(r.createLinearGradient(o, I - 40, o, I + 40), "#302f32", "#171921", "#56515a"));
      O(r, o, I, 35, w(r.createLinearGradient(o, I - 35, o, I + 35), "#00050b", "#010615", "#0a161d"));
      r.beginPath();
      r.arc(o, I, 39, 0.18 * Math.PI, 0.79 * Math.PI);
      r.strokeStyle = "#d1daf452";
      r.lineWidth = 2;
      r.stroke();
    }
  }
  const te = [
    ["#fff", "#fbffff", "#e9f6ff", "#afcee0", "#6e96b0"],
    ["#ffb4a0", "#ff4937", "#f01b17", "#be0817", "#6f0217"],
    ["#9fe6ff", "#339dff", "#0a62fd", "#0736b4", "#041c78"],
    ["#fff79b", "#ffdd11", "#ffbd06", "#ed8100", "#ab4700"],
    ["#f0c2ff", "#c16bff", "#8832f4", "#5513c5", "#330877"],
  ];
  function se(i, t) {
    l.translate(i, t);
    Y && l.rotate(Math.PI / 2);
  }
  function Li(i, t, a, s = 1) {
    l.save();
    se(t, a);
    l.scale(s, s);
    const n = te[i.i],
      c = w(l.createRadialGradient(0, 0, 10, 0, 0, 55), "#00141bd9", "#0020239c", "#0a243100");
    l.save();
    l.translate(3, 19);
    l.scale(1, 0.72);
    O(l, 0, 0, 56, c);
    l.restore();
    O(l, 0, 0, p, w(l.createRadialGradient(-15, -18, 1, -8, -9, 52), ...n));
    O(l, 0, 0, p - 1, "#ffffff5e", 1.6);
    l.save();
    l.rotate(-0.47);
    l.beginPath();
    l.ellipse(-1, -25, 22, 10, 0, 0, Yi);
    l.fillStyle = w(l.createLinearGradient(0, -36, 0, -15), "#ffffffeb", "#ffffff18");
    l.fill();
    O(l, -11, -27, 4.3, "#ffffffdc");
    l.restore();
    l.beginPath();
    l.arc(0, 0, 35, 0.19 * Math.PI, 0.55 * Math.PI);
    l.lineWidth = 2.4;
    l.strokeStyle = "#ffffff74";
    l.stroke();
    i.num &&
      (O(l, 0, 0, 26.8, "#1a172246"),
      O(l, 0, -1, 25.7, w(l.createLinearGradient(0, -27, 0, 25), "#fff", "#fff", "#f4f1ee")),
      (l.fillStyle = "#151932"),
      (l.textAlign = "center"),
      (l.textBaseline = "middle"),
      (l.font = "1000 " + (i.num > 9 ? "32" : "42") + "px Arial, sans-serif"),
      l.fillText(i.num, 0, 1, 46));
    l.restore();
  }
  function ae(i, t, a) {
    l.save();
    l.translate(i.x, i.y);
    l.rotate(t);
    l.translate(-p - 12 - a, 0);
    l.shadowColor = "#002523bb";
    l.shadowBlur = 7 * z;
    l.shadowOffsetY = 7 * z;
    l.beginPath();
    l.moveTo(-380, -14);
    l.lineTo(0, -6);
    l.lineTo(0, 6);
    l.lineTo(-380, 14);
    l.closePath();
    l.fillStyle = w(
      l.createLinearGradient(0, -11, 0, 11),
      "#763417",
      "#dc9135",
      "#fff2ad",
      "#ffc967",
      "#b55a18",
      "#663313",
    );
    l.fill();
    l.shadowColor = "transparent";
    l.clip();
    for (const [s, n, c] of [
      [-380, 236, ["#180f22", "#ad3923", "#ee8845", "#ac2714", "#211021"]],
      [-179, 38, ["#081538", "#27778d", "#319fb0", "#113155", "#070e22"]],
      [-184, 5, ["#ae5929", "#fffab5", "#f19b10"]],
      [-150, 5, ["#ae5929", "#fffab5", "#f19b10"]],
      [-139, 3, ["#3d161d", "#891f0e"]],
      [-130, 3, ["#3d161d", "#891f0e"]],
      [-32, 4, ["#0d2c53", "#185675"]],
      [-28, 19, ["#a67e4b", "#fff", "#e3c791"]],
      [-9, 9, ["#063152", "#65eaff", "#04264c"]],
    ])
      ((l.fillStyle = w(l.createLinearGradient(0, -10, 0, 10), ...c)), l.fillRect(s, -16, n, 32));
    l.restore();
  }
  function ne() {
    const i = e.balls[0],
      { g: t, hit: a, dir: s } = xi(e.balls, e.angle),
      n = e.balls[a],
      c = R(t.x - i.x, t.y - i.y);
    l.save();
    l.lineCap = "round";
    const o = {
        x: i.x + c.x * 1.28 * p,
        y: i.y + c.y * 1.28 * p,
      },
      I = a ? p : 0;
    let f = {
      x: t.x - c.x * I,
      y: t.y - c.y * I,
    };
    if (
      (!a &&
        !e.aimed &&
        (f = {
          x: i.x + c.x * 349,
          y: i.y + c.y * 349,
        }),
      l.setLineDash([9, 13]),
      _(i, t) > 2.25 * p && k(l, o.x, o.y, f.x, f.y, 4.6, "#faffffec"),
      l.setLineDash([]),
      a)
    ) {
      O(l, t.x, t.y, p, "#ffffff1f");
      O(l, t.x, t.y, p, "#ffffffcc", 2.7);
      O(l, n.x, n.y, p + 9, "#ffec80", 4.5);
      let u = {
        x: n.x + s.x * 142,
        y: n.y + s.y * 142,
      };
      if (e.path) {
        let [M, C] = P[e.path.pocket];
        u.x = M - s.x * 62;
        u.y = C - s.y * 62;
        O(l, M, C, 49, "#fff381", 6);
      }
      l.setLineDash([7, 9]);
      k(l, n.x + s.x * p, n.y + s.y * p, u.x, u.y, 5, "#ffea66");
      l.setLineDash([]);
      l.translate(u.x, u.y);
      l.rotate(Math.atan2(s.y, s.x));
      k(l, -11, -10, 2, 0, 5, "#fff399");
      k(l, -11, 10, 2, 0, 5, "#fff399");
    } else O(l, f.x, f.y, 12, "#eaffff", 3);
    l.restore();
    ae(i, e.angle, e.loading ? e.power * 0.71 : 0);
  }
  function G() {
    if (!(!(e != null && e.balls) || !z)) {
      l.clearRect(-D, -D, N, W);
      e.phase === "aim" && ne();
      for (const i of e.balls)
        if (!i.off) Li(i, i.x, i.y);
        else if (i.sink > 0) {
          const [t, a] = P[i.hole],
            s = i.sink;
          Li(i, t + (i.x - t) * s, a + (i.y - a) * s, s);
        }
    }
  }
  function oe(i, t = false) {
    ei();
    ai();
    select("#actions").classList.remove("ended");
    v.level = i;
    ri();
    e = {
      level: i,
      dual: t,
      n: 0,
      limit: t ? 10 : 5,
      miss: 0,
      first: 0,
      hits: [0, 0],
      shots: 0,
      track: [],
      hints: 0,
      used: false,
    };
    Wi();
  }
  const Q = ["蓝队", "红队"];
  function Wi() {
    V();
    e.q = A[e.level].items[e.n % 5];
    e.cfg = Oi[e.level === 0 && e.n === 0 ? 0 : Math.floor(Math.random() * Oi.length)];
    e.numbers = Gi(e.q.choices);
    e.used = false;
    e.fail = 0;
    Ai();
    Si();
  }
  function Si(i) {
    e.path = null;
    e.aimed = false;
    e.phase = "aim";
    e.power = Pi;
    e.angle = -0.046;
    e.balls = Ui(e.cfg[0], e.numbers);
    e.pot = null;
    e.scratch = false;
    e.loading = false;
    e.settle = 0;
    select("#announce").className = "";
    x.classList.remove("rolling");
    select("#actions").inert = false;
    select("#shoot").disabled = false;
    select("#power").value = e.power;
    ii();
    Ji();
    G();
    X(i);
  }
  function Ai() {
    const i = e.dual,
      t = A[e.level],
      a = e.q.expr,
      s = i
        ? `<div class="versus"><b>蓝 ${e.hits[0]}</b><b>${e.hits[1]} 红</b></div>`
        : `<div class="dots">${li(5)
            .map(
              (c) => `<i class="${c < e.n ? "done" : c === e.n ? "now" : ""}">${c < e.n ? g("ok") : ""}</i>`,
            )
            .join("")}</div>`,
      n = a.length > 9 ? "long" : a.length > 7 ? "mid" : "";
    select("#hud").innerHTML =
      m(
        "levels",
        `<strong>第 ${e.level + 1} 关 ${g("down")}</strong><small>${t.name}</small>`,
        "level",
        "选择关卡",
      ) +
      `<div class="eq ${n}"><b>${a} = <em>?</em></b>${Ii(+e.q.code.slice(1) - 1)}</div>
 <div class="progress">${i ? `<b class="turn p${e.n % 2}">${Q[e.n % 2]}出杆</b>` : `<b>第 ${e.n + 1} / 5 题</b>`}${s}</div>`;
    select("#starcount").textContent = B();
  }
  function X(i) {
    const t = select("#coach");
    t.innerHTML = `<span>${i || (v.assist ? "点一下答案球瞄准，再按「击球」" : "在球桌上滑动瞄准，再按「击球」")}</span>`;
  }
  function Ji() {
    e != null &&
      e.balls &&
      ((select("#targets").innerHTML = e.balls
        .slice(1)
        .map((i) => {
          const { left: t, top: a } = _i(i);
          return m("aim:" + i.i, "", "target", "瞄准 " + i.num + " 号球", `style="left:${t}%;top:${a}%"`);
        })
        .join("")),
      (select("#targets").inert = e.phase !== "aim"));
  }
  function fi(i, t = null) {
    if (e.phase !== "aim") return;
    e.angle = i;
    e.path = t;
    e.aimed = true;
    let a = xi(e.balls, i).hit;
    if (a) {
      let s = e.balls[a].num;
      X(t ? `已瞄准 <b>${s}</b> 号球，按「击球」出杆` : `瞄准 <b>${s}</b> 号球，可滑动微调方向`);
    } else X("白色虚线是白球的路线，试试瞄准彩球");
    G();
  }
  function ui(i) {
    if (e.phase !== "aim") return;
    const t = e.balls[i],
      a = e.balls[0],
      s = v.assist ? Bi(e.balls, i, e.cfg[1][i - 1]) : null;
    fi((s == null ? undefined : s.a) ?? Math.atan2(t.y - a.y, t.x - a.x), s);
    Z("tap", 0.7);
  }
  function ii() {
    select("#value").textContent = e.power + "%";
    select("#bar").style.setProperty("--pct", e.power + "%");
    select("#power").value = e.power;
  }
  function pi() {
    if (e.phase !== "aim" || j.open) return;
    V();
    e.loading = false;
    e.phase = "shoot";
    e.shots++;
    select("#actions").inert = true;
    select("#targets").inert = true;
    x.classList.add("rolling");
    Z("cue");
    Fi(e.balls, e.angle, e.power);
    X("看看哪颗球会进袋…");
    const i = e;
    let t = performance.now(),
      a = 0;
    function s(n) {
      if (i !== e || e.phase !== "shoot") return;
      const c = K((n - t) / 1e3, 0, 0.066);
      if (((t = n), j.open)) {
        requestAnimationFrame(s);
        return;
      }
      a += c * 0.81;
      let o = true;
      for (; a >= T;) {
        a -= T;
        o = Ri(e.balls, le);
        for (const I of e.balls) I.sink > 0 && (I.sink = Math.max(0, I.sink - T * 7));
        (e.pot || !o) && (e.settle += T);
      }
      G();
      e.settle > 0.225 ? re() : requestAnimationFrame(s);
    }
    requestAnimationFrame(s);
  }
  function le(i, t, a) {
    i === "pocket" && ((t.sink = 1), t.i ? e.pot || (e.pot = t) : (e.scratch = true));
    Z(i, a ? K(a / 700, 0.22, 1) : 1);
  }
  function re() {
    var u;
    const i = (u = e.pot) == null ? undefined : u.num,
      t = i === e.q.answer,
      a = e.n % 2,
      s = e.dual ? Q[a] + " " : "";
    e.phase = "score";
    let n, c;
    t
      ? ((n = s + "好球！"),
        (c = `${e.q.expr} = <b>${i}</b>`),
        !e.fail && !e.used && e.first++,
        e.hits[a]++,
        Z("success"))
      : ((n = i ? `${i} 号球进袋` : e.scratch ? "白球落袋啦" : "这杆没进袋"),
        (c = e.dual
          ? `${e.q.expr} = <b>${e.q.answer}</b>`
          : i
            ? "答案不对，再算一算！"
            : e.power < 65
              ? "试试把力度调到 70%"
              : v.assist
                ? "点一下号码球，就能自动瞄准"
                : "调整方向，再试一次"),
        e.miss++,
        e.fail++,
        Z("miss"));
    e.track.push({
      index: e.n % 5,
      num: i,
      ok: t,
      used: e.used,
      turn: a,
    });
    const o = select("#announce");
    if (
      ((o.innerHTML = `<strong>${n}</strong><span>${c}</span>`),
      (o.className = t ? "good" : "oops"),
      X(
        e.n === e.limit - 1 && (t || e.dual)
          ? "本局结束，看看成绩吧！"
          : e.dual
            ? `下一杆轮到 ${Q[1 - a]}`
            : t
              ? "回答正确，准备下一题！"
              : "稍等一下，再来一杆！",
      ),
      t || e.dual)
    )
      if (e.dual) Ai();
      else {
        const M = select(".dots .now");
        M.className = "done";
        M.innerHTML = g("ok");
      }
    const I = e;
    function f() {
      if (e === I) {
        if (j.open) {
          setTimeout(f, 150);
          return;
        }
        if (!t && !e.dual) {
          Si(e.fail > 1 ? "点「提示」看看这道题怎么算" : undefined);
          return;
        }
        if (e.n + 1 === e.limit) {
          ce();
          return;
        }
        e.n++;
        Wi();
      }
    }
    setTimeout(f, t ? 1050 : 1450);
  }
  function ce() {
    if (
      ((e.phase = "end"),
      select("#actions").classList.add("ended"),
      (select("#again").innerHTML =
        m("go:" + e.level, g("loop") + "再来一局", "mint", "", 'data-duo="' + +e.dual + '"') +
        (e.level === 9
          ? m("levels", "选关" + g("next"), "gold")
          : m("go:" + (e.level + 1), "下一关" + g("next"), "gold", "", 'data-duo="' + +e.dual + '"'))),
      (select("#announce").className = ""),
      (e.stars = e.first === 5 ? 3 : e.first >= 3 ? 2 : 1),
      !e.dual)
    ) {
      const i = v.records[e.level];
      e.best = !i || i.stars < e.stars || (i.stars === e.stars && i.shots > e.shots);
      e.best &&
        (v.records[e.level] = {
          stars: e.stars,
          shots: e.shots,
        });
      ri();
      select("#starcount").textContent = B();
    }
    Z("win");
    Ki();
    hi();
  }
  function Ie() {
    select("h1").innerHTML = "<span>数学桌球</span>" + E(3, "tiger") + E(2, "title");
    select("#tools").innerHTML =
      m("levels", g("star") + '<b id="starcount">' + B() + "</b><small>/30</small>", "count", "星星与关卡") +
      m("mode", g("duel") + "<span>双人对战</span>", "mode", "切换玩法") +
      U("settings", v.sound ? "volume" : "silent", "声音与瞄准设置") +
      U("how", "help", "玩法说明") +
      (document.fullscreenEnabled ? U("full", document.fullscreenElement ? "shrink" : "fs", "切换全屏") : "");
    select("#actions").innerHTML =
      m("hint", g("bulb") + "提示", "hint") +
      '<div class="control"><label for="power">力度 <b id="value">70%</b></label><div id="bar"><input type="range" min="0" max="100" step="1" value="70" id="power"></div></div>' +
      m("shoot", '<i class="shootBall"></i>击球', "gold shot", "击球，轻按出杆或按住蓄力", 'id="shoot"') +
      '<div id="again"></div>';
  }
  function de() {
    const i = select("[data-do=mode]");
    i.innerHTML = e.dual ? g("trophy") + "<span>单人闯关</span>" : g("duel") + "<span>双人对战</span>";
    select(".hint").innerHTML = e.dual ? g("trophy") + "比分" : g("bulb") + "提示";
    i.title = e.dual ? "切换到单人闯关" : "切换到双人对战";
  }
  function fe() {
    S(
      "选择关卡",
      `<div class="overall">${g("trophy")} 已过 ${Di()} / 10 关 <b>${g("star")} ${B()} / 30</b></div>
 <div class="levels">${A.map((i, t) => {
   var a;
   return m(
     "level:" + t,
     `<i>${t + 1}</i><span>${i.name}${Ni(((a = v.records[t]) == null ? undefined : a.stars) || 0)}</span>`,
     t === e.level ? "here" : "",
   );
 }).join("")}</div>
 <p class="minor">${e.dual ? "双人对战每关各打 5 杆，单人闯关可收集星星。" : "每关完成 5 题可得 1 星，独立一杆进球 3 题得 2 星，5 题全中得 3 星。"}</p>
 ${m("level:" + e.level, g("loop") + " 重新挑战本关", "mint full")}`,
    );
  }
  function ue(i, t) {
    e.phase !== "end" && (e.n || e.shots || e.used)
      ? S(
          "开始新一局？",
          `<div class="center"><h3>第 ${i + 1} 关 · ${A[i].name}</h3>${t ? "双人对战" : "单人闯关"}将从第 1 题开始，本局进度会重置。</div><div class="row">${m("close", "继续本局", "mint") + m("go:" + i, "开始新局", "gold", "", 'data-duo="' + +t + '"')}</div>`,
        )
      : mi(i, t);
  }
  function mi(i, t) {
    oe(i, t);
    de();
  }
  function pe() {
    const i = e.dual ? "单人闯关" : "双人对战";
    S(
      "切换到" + i + "？",
      `<div class="center">${E(3, "reward")}<h3>${i}</h3>${e.dual ? "自己练习，打进正确的号码球就能进入下一题。" : "蓝队先打，两人轮流出杆。每队各打 5 杆，打进正确的球得 1 分。"}</div>
 <div class="row">${m("close", "取消", "mint") + m("go:" + e.level, "重新开局", "gold", "", 'data-duo="' + +!e.dual + '"')}</div>`,
    );
  }
  function me() {
    S(
      "怎么玩",
      `<div class="steps">
 <h3>① 算一算</h3><p>看上面的算式，点小喇叭可以听题。比如 3 + 5 = 8，就找 8 号球。</p>
 <h3>② 瞄准答案球</h3><p>轻点彩球，系统会帮你瞄准袋口。白虚线是白球的路线，黄虚线是彩球的方向。也能在桌面上滑动，自行调整角度。</p>
 <h3>③ 轻按击球</h3><p>初始力度 70% 就够用。也可以拖动力度条，或按住「击球」蓄力，松手出杆。</p>
 <h3>④ 看谁进袋</h3><p>第一颗进袋的彩球算作答案。白球不计分。单人答错能重试，双人每杆换人，双方依次挑战同一组题。</p>
 </div>${m("close", "知道了", "gold full")}`,
    );
  }
  function he() {
    S(
      "游戏设置",
      bi("sound", "游戏音效", "球杆、碰球和过关提示音") +
        bi("assist", "辅助瞄准", "点选号码球时，自动计算进袋方向") +
        '<p class="minor">点读由算式旁的小喇叭单独控制。</p>' +
        m("close", "完成", "gold full"),
    );
  }
  function bi(i, t, a) {
    return m(
      "toggle:" + i,
      `<span>${t}<small>${a}</small></span><i class="switch ${v[i] ? "on" : ""}"></i>`,
      "setting",
      "",
      'role="switch" aria-checked="' + v[i] + '"',
    );
  }
  function ge() {
    if (e.dual) {
      S(
        "对战比分",
        '<div class="summary"><div>蓝队<b>' +
          e.hits[0] +
          " 分</b></div><div>红队<b>" +
          e.hits[1] +
          ' 分</b></div></div><p class="center minor">第 ' +
          (e.n + 1) +
          " / 10 杆，轮到" +
          Q[e.n % 2] +
          "出杆。</p>" +
          m("close", "继续对战", "gold full"),
      );
      return;
    }
    e.used || (e.hints++, (e.used = true));
    S(
      "想一想",
      `<div class="center">${E(3, "reward")}<h3>${e.q.expr} = ? ${Ii(+e.q.code.slice(1) - 1)}</h3><p class="tip">${e.q.hint}</p></div>
 ${m("close", "我来试试", "gold full")}`,
    );
  }
  function hi() {
    const [i, t] = e.hits,
      a = e.dual,
      s = e.level === 9,
      n = a
        ? i === t
          ? "平分秋色！"
          : (i > t ? "蓝队" : "红队") + "获胜！"
        : e.stars === 3
          ? "五题全中，太棒了！"
          : Di() === 10
            ? "全部关卡已通过！"
            : "闯关成功！",
      c = a
        ? `<div class="summary"><div>蓝队<b>${i} 分</b></div><div>红队<b>${t} 分</b></div></div>`
        : `${Ni(e.stars)}<div class="summary"><div>出杆<b>${e.shots} 次</b></div><div>独立一杆进球<b>${e.first} 题</b></div><div>提示<b>${e.hints} 次</b></div></div>`;
    S(
      n,
      `<div class="result">${E(3, "reward")}${c}
 <p class="minor">第 ${e.level + 1} 关 · ${A[e.level].name} ${a ? "" : " · 最佳 " + v.records[e.level].stars + " 星 " + v.records[e.level].shots + " 杆"}</p>
 <div class="row">${m("go:" + e.level, g("loop") + "再来一局", "mint", "", 'data-duo="' + +a + '"') + (s ? m("levels", "选关" + g("next"), "gold") : m("go:" + (e.level + 1), "下一关" + g("next"), "gold", "", 'data-duo="' + +a + '"'))}</div>
 ${m("review", g("loop") + " 本局回顾", "link full")}</div>`,
    );
  }
  function ye() {
    const i = A[e.level].items,
      t = (e.dual ? e.track : i.map((a, s) => e.track.filter((n) => n.index === s).slice(-1)[0]))
        .map((a) => {
          const s = i[a.index],
            n = e.track.filter((c) => c.index === a.index);
          return `<div class="review"><div>${e.dual ? Q[a.turn] + " " : ""}${s.expr} = ${s.answer}</div>
  <span>${e.dual ? (a.ok ? "答对" : a.num ? a.num + " 号球" : "未进球") : n.length + " 杆" + (a.used ? " · 提示" : "")}</span>${Ii(+s.code.slice(1) - 1)}
  ${!e.dual && (n.length > 1 || a.used) ? "<small>" + s.hint + "</small>" : ""}</div>`;
        })
        .join("");
    S("本局回顾", t + m("results", "返回成绩", "mint full"));
  }
  let L, b;
  function ei() {
    if (!b) return;
    const i = b.power;
    b = null;
    e.loading = false;
    e.power = i;
    select("#shoot").classList.remove("held");
    ii();
    G();
  }
  function zi(i) {
    const t = di(i),
      a = e.balls[0];
    _(t, a) > 9 && fi(Math.atan2(t.y - a.y, t.x - a.x));
  }
  x.addEventListener("pointerdown", (i) => {
    if (e.phase !== "aim" || !i.isPrimary || i.button > 0 || b) return;
    const t = di(i),
      a = e.balls.slice(1).find((s) => _(s, t) < p * 1.36);
    L = {
      p: t,
      i: a == null ? undefined : a.i,
      id: i.pointerId,
    };
    i.target.setPointerCapture(i.pointerId);
  });
  x.addEventListener("pointermove", (i) => {
    (L == null ? undefined : L.id) !== i.pointerId ||
      e.phase !== "aim" ||
      (_(L.p, di(i)) > 12 && ((L.i = null), (L.moved = true)), L.moved && zi(i));
  });
  x.addEventListener("pointerup", (i) => {
    (L == null ? undefined : L.id) === i.pointerId &&
      (e.phase === "aim" && (L.i ? ui(L.i) : zi(i)), (L = null));
  });
  x.addEventListener("lostpointercapture", () => (L = null));
  function ve(i) {
    if (e.phase !== "aim" || !i.isPrimary || i.button > 0 || b || L) return;
    const t = select("#shoot");
    t.setPointerCapture(i.pointerId);
    t.classList.add("held");
    b = {
      id: i.pointerId,
      power: e.power,
      at: performance.now(),
    };
    const a = b;
    function s(n) {
      if (b !== a) return;
      let c = n - b.at - 280;
      if (c > 0) {
        e.loading = true;
        const o = (c / 950 + b.power / 90 - 0.11) % 2;
        e.power = Math.round(10 + 90 * (1 - Math.abs(o - 1)));
        ii();
        G();
      }
      requestAnimationFrame(s);
    }
    requestAnimationFrame(s);
  }
  function Me(i) {
    if ((b == null ? undefined : b.id) !== i.pointerId) return;
    const t = select("#shoot"),
      a = t.getBoundingClientRect();
    if (
      i.clientX < a.left - 24 ||
      i.clientY < a.top - 24 ||
      i.clientX > a.right + 24 ||
      i.clientY > a.bottom + 24
    ) {
      ei();
      return;
    }
    b = null;
    t.classList.remove("held");
    pi();
  }
  function Zi() {
    ei();
    L = null;
    V();
  }
  window.addEventListener("blur", Zi);
  document.addEventListener("visibilitychange", () => {
    document.hidden && Zi();
  });
  function gi() {
    if (e.phase === "end") {
      if (select("#ttl").textContent === "本局回顾" || select("#ttl").textContent === "选择关卡") {
        hi();
        return;
      }
      ai();
      x.classList.remove("rolling");
      select("#actions").inert = false;
      select("#announce").innerHTML = m("results", "查看成绩", "gold");
      select("#announce").className = "finished";
      X("本局结束，点「查看成绩」继续");
      return;
    }
    ai();
  }
  j.addEventListener("cancel", (i) => {
    i.preventDefault();
    gi();
  });
  j.addEventListener("click", (i) => {
    if (i.target === j) {
      const t = j.getBoundingClientRect();
      (i.clientX < t.left || i.clientX > t.right || i.clientY < t.top || i.clientY > t.bottom) && gi();
    }
  });
  document.addEventListener("click", (i) => {
    const t = i.target.closest("[data-do]");
    if (!t) return;
    const [a, s] = t.dataset.do.split(":"),
      n = +s;
    if (a === "shoot") {
      !i.detail && !b && pi();
      return;
    }
    if (a === "aim") {
      i.detail || ui(n);
      return;
    }
    if (a === "say") {
      Ei(n, t);
      return;
    }
    if (a === "full") {
      document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen().catch(() => ci("当前浏览器暂不支持全屏"));
      return;
    }
    if (!(e.phase === "shoot" || e.phase === "score"))
      switch ((a !== "toggle" && Z("tap"), a)) {
        case "mode":
          pe();
          break;
        case "levels":
          fe();
          break;
        case "level":
          ue(n, e.dual);
          break;
        case "go":
          mi(n, !!+t.dataset.duo);
          break;
        case "hint":
          ge();
          break;
        case "close":
          gi();
          break;
        case "results":
          hi();
          break;
        case "review":
          ye();
          break;
        case "how":
          me();
          break;
        case "settings":
          he();
          break;
        case "toggle":
          v[s] = !v[s];
          ri();
          s === "sound"
            ? (v.sound || Object.values(Ci).forEach((c) => c.pause()),
              (select("[data-do=settings]").innerHTML = g(v.sound ? "volume" : "silent")))
            : e.phase === "aim" && ((e.aimed = false), (e.path = null), (e.angle = -0.046), G(), X());
          t.setAttribute("aria-checked", v[s]);
          t.querySelector("i").classList.toggle("on", v[s]);
          Z("tap");
          break;
      }
  });
  document.addEventListener("fullscreenchange", () => {
    const i = select("[data-do=full]");
    i && (i.innerHTML = g(document.fullscreenElement ? "shrink" : "fs"));
  });
  document.addEventListener("keydown", (i) => {
    j.open ||
      e.phase !== "aim" ||
      b ||
      i.altKey ||
      i.ctrlKey ||
      i.metaKey ||
      (i.key >= "1" && i.key <= "4" && i.key.length === 1 && ui(+i.key),
      i.target.id !== "power" &&
        ((i.key === "ArrowLeft" || i.key === "ArrowRight") &&
          (i.preventDefault(), fi(e.angle + (i.key === "ArrowLeft" ? -1 : 1) * (i.shiftKey ? 0.002 : 0.016))),
        i.code === "Space" && !i.target.closest("button") && (i.preventDefault(), pi())));
  });
  Ie();
  const ti = select("#shoot");
  ti.addEventListener("pointerdown", ve);
  ti.addEventListener("pointerup", Me);
  ti.addEventListener("lostpointercapture", ei);
  ti.addEventListener("contextmenu", (i) => i.preventDefault());
  select("#power").addEventListener("input", (i) => {
    e.phase === "aim" && ((e.power = +i.target.value), ii());
  });
  const Hi = matchMedia("(orientation:portrait)");
  function $i() {
    const i = wi[Hi.matches ? 1 : 0];
    select("#scene").style.backgroundImage = 'url("' + i + '")';
  }
  $i();
  Hi.addEventListener("change", $i);
  mi(v.level, false);
  new ResizeObserver(ki).observe(x);
  ki();
})();
