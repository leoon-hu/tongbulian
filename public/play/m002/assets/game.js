(() => {
  const Ke = (() => {
      const e = [10, 20, 100, 1e3, 9999],
        t = (a, l) => Math.sign(Number(a) - Number(l)) + 1,
        n = ["小于", "等于", "大于"],
        s = ["＜", "＝", "＞"],
        r = (a, l) => a + Math.floor(Math.random() * (l - a + 1)),
        c = (a) => a[r(0, a.length - 1)],
        v = (a) => {
          for (let l = a.length - 1; l; l--) {
            const h = r(0, l);
            [a[h], a[l]] = [a[l], a[h]];
          }
          return a;
        };
      function I(a, l) {
        if (l === 1) {
          const y = r(0, a);
          return [y, y];
        }
        const h = r(a <= 10 ? 1 : Math.ceil(a * 0.3), a);
        let L = r(0, h - 1);
        Math.random() < 0.5 && (L = Math.max(0, h - r(1, Math.min(h, 9))));
        return l === 0 ? [L, h] : [h, L];
      }
      function ce(a, l) {
        const h = v([0, 0, 0, 2, 2, 2, 0, 2, 1, 1]),
          L = v([1, 0, 0, 1, 1, 0, 1, 0, 1, 0]),
          y = new Set(),
          Ze = h.map((W, qe) => {
            const B = a === 1 ? -1 : L[qe],
              $ = (x) => (B === -1 ? x.join("_") : [B, W, x[1 - B]].join("_"));
            let Q;
            for (let x = 0; x < 40 && ((Q = I(l, W)), !!y.has($(Q))); x++);
            if (y.has($(Q))) {
              e: for (let x = 0; x <= l; x++)
                for (let Z = 0; Z <= l; Z++)
                  if (t(x, Z) === W && !y.has($([x, Z]))) {
                    Q = [x, Z];
                    break e;
                  }
            }
            y.add($(Q));
            B >= 0 && (Q[B] = "");
            return {
              v: Q.map(String),
              hole: B,
              op: W,
              attempts: 0,
              done: false,
            };
          });
        return {
          limit: l,
          items: Ze,
          i: 0,
        };
      }
      function De(a, l, h) {
        if (a.hole < 0) return l === a.op;
        if (!/^\d{1,4}$/.test(String(l)) || Number(l) > h) return false;
        const L = a.v.slice();
        L[a.hole] = l;
        return t(...L) === a.op;
      }
      function Je(a) {
        if (((a = Number(a)), a <= 100)) return ["n" + a];
        const l = [],
          h = Math.floor(a / 1e3),
          L = Math.floor(a / 100) % 10,
          y = a % 100;
        h && l.push("n" + h * 1e3);
        L && l.push("n" + L * 100);
        y && (((h && !L) || y < 10) && l.push("n0"), l.push((y >= 10 && y < 20 ? "tail" : "n") + y));
        return l;
      }
      return {
        limits: e,
        compare: t,
        labels: n,
        marks: s,
        rng: r,
        pick: c,
        pair: I,
        make: ce,
        accepts: De,
        spoken: Je,
      };
    })(),
    Re = {
      pencil: '<path d="m4 16-1 5 5-1L20 8a3.6 3.6 0 0 0-5-5Z"/><path d="m13 5 6 6M4 16l4 4"/>',
      relation: '<path d="m8.5 6-6.2 6 6.2 6m7-12 6.2 6-6.2 6"/>',
      num: '<rect width="19" height="19" x="2.5" y="2.5" rx="5"/><path d="m6.7 9 2-1.5v9m4.3-8q4.6-2 4.2 1.4c0 1.3-4.4 4.1-4.4 6.6h4.6" stroke-width="1.9"/>',
      ear: '<path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="M16 8q3.5 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M3 9h4l5-5v16l-5-5H3Zm13 1 5 5m0-5-5 5"/>',
      help: '<path d="M7 8c0-7 11-7 10-.2-.4 3.3-5 3.4-5 7" stroke-width="3.7"/><circle cx="12" cy="20" r="1.9" stroke="none" fill="currentColor"/>',
      swap: '<path d="M3 8h17l-4.5-4.5M21 16H4l4.5 4.5"/>',
      delete:
        '<path d="M10 4H20Q22 4 22 6V18Q22 20 20 20H10Q8 20 7 18L2 12l6-7Z"/><path d="m11 9 6 6m0-6-6 6"/>',
      shuffle:
        '<path d="M3 6h2.5c5 0 7 12 12 12H21m-4-4 4 4-4 4M3 18h2.5c2.1 0 3.3-1.9 4-3M14 9c1.2-1.6 2.2-3 4-3h3m-4-4 4 4-4 4"/>',
      arrow: '<path d="M3 12h17m-7-7 7 7-7 7" stroke-width="3.3"/>',
      down: '<path d="m6 9 6 6 6-6" stroke-width="3"/>',
      check: '<path d="m4 12 5.5 5.5L21 6" stroke-width="3.4"/>',
      close: '<path d="m6 6 12 12m0-12L6 18" stroke-width="3"/>',
      pause: '<path d="M8 5v14M16 5v14" stroke-width="4.8"/>',
      back: '<path d="M3 9a9 9 0 1 1 1 9M3 3v7h7"/>',
      lt: '<path d="M19 4 4 12l15 8" stroke-width="3.4"/>',
      gt: '<path d="m5 4 15 8-15 8" stroke-width="3.4"/>',
      eq: '<path d="M4 8h16M4 16h16" stroke-width="3.2"/>',
    },
    u = (e, t = 22) =>
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="' +
      t +
      '" height="' +
      t +
      '" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      Re[e] +
      "</svg>",
    A = (e, t = 24) =>
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 48 48"><use href="#' +
      e +
      '"/></svg>',
    Oe = `<svg width="0" height="0" aria-hidden="true">
<defs>
<radialGradient id="peel" cx=".32" cy=".23" r=".86"><stop stop-color="#ffef64"/><stop offset=".43" stop-color="#ffb31e"/><stop offset=".78" stop-color="#ff8912"/><stop offset="1" stop-color="#f05b00"/></radialGradient>
<linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fff38a"/><stop offset=".4" stop-color="#ffdf20"/><stop offset="1" stop-color="#ff9e06"/></linearGradient>
<linearGradient id="leaf" x2=".5" y2="1"><stop stop-color="#bef850"/><stop offset="1" stop-color="#10af39"/></linearGradient>
<g id="orange">
<ellipse cx="24" cy="44" rx="16" ry="3" fill="#a47636" opacity=".18"/>
<path d="M24 11C42 7 48 23 43 35 39 44 25 47 16 44 0 41 0 21 9 14Q15 9 24 11Z" fill="url(#peel)" stroke="#e96c06" stroke-width="1.1"/>
<path d="M22 15Q20 6 14 5" stroke="#915114" stroke-linecap="round" stroke-width="3.2" fill="none"/>
<path d="M22 13Q24 1 41 2 37 18 22 13" fill="url(#leaf)" stroke="#498d18" stroke-width="1.1"/>
<path d="M22 13Q29 7 36 6" fill="none" stroke="#34832c" stroke-width="1.4"/>
<path d="M10 23Q11 17 16 17" fill="none" stroke="#fffada" stroke-linecap="round" stroke-width="4.2"/>
<circle cx="10" cy="29" r="1.5" fill="#fff6a5"/>
<path d="M31 32v.4m5-2v.2m-3 4v.1" stroke-linecap="round" stroke="#dd5809" stroke-width="2"/>
</g>
<g id="star"><path d="M21 5Q24 0 27 5L32 14 43 16Q48 17 44 22L36 29 38 41Q38 46 33 44L24 39 14 44Q9 46 10 40L12 29 4 21Q1 17 6 16L16 14Z" fill="url(#gold)" stroke="#ea8505" stroke-width="2.6" stroke-linejoin="round"/><path d="m10 20 9-2 5-10" fill="none" stroke="#fffac2" stroke-width="3.6" stroke-linecap="round"/></g>
<g id="lamp"><path d="M17 33C17 27 8 25 9 15A15 14 0 1 1 39 17C39 25 31 28 31 33Z" fill="url(#gold)" stroke="#e58a11" stroke-width="2.5"/><path d="M15 16Q15 10 22 8" stroke="white" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M24 34V23l-5-4m5 4 5-4" stroke="#d17523" stroke-width="2.7" stroke-linecap="round" fill="none"/><path d="M17 33H31V39Q24 49 17 39Z" fill="#98bada" stroke="#536f97" stroke-width="2.4"/><path d="M16 37H32" stroke="#536f97" stroke-width="2.6" stroke-linecap="round"/></g>
</defs></svg>`,
    Ue = {
      n0: "837d304cddcf",
      n1: "4cdb4a905f68",
      n2: "258c7987db02",
      n3: "39c37f81550b",
      n4: "d768461ae4c5",
      n5: "63cdc269121a",
      n6: "77f915ca9d5e",
      n7: "231d539d9d88",
      n8: "cafc875f4e92",
      n9: "d13449de3771",
      n10: "bb524bacfd17",
      n11: "baab92391c9d",
      n12: "66f1a739426b",
      n13: "ad4a35ed823f",
      n14: "099c2df19fb8",
      n15: "aab8f7a78c87",
      n16: "57dae4a327fd",
      n17: "48318f8169de",
      n18: "fca208807f12",
      n19: "b31831d6f530",
      n20: "72b8f7205608",
      n21: "7bb5dfe58c6d",
      n22: "46ea5e68bcb2",
      n23: "d8bfd2b3b848",
      n24: "1ab99ae9e3d5",
      n25: "f9d66f84fb54",
      n26: "e1f2854e6cd1",
      n27: "da113e8cc744",
      n28: "b8c4dae342ac",
      n29: "bf4893a71d82",
      n30: "2ad3b49376d7",
      n31: "ce39eb6bda6b",
      n32: "8ec31854a37b",
      n33: "2a7f9c5ae8cb",
      n34: "4eedbec90500",
      n35: "4e75fc15e68e",
      n36: "fbd6b2646928",
      n37: "6eb79681c5d4",
      n38: "265d5b45d613",
      n39: "a58fe045ab3c",
      n40: "61f5669e5959",
      n41: "11e8e4c896f3",
      n42: "5d7d28e4d6e2",
      n43: "58dcb72cc4e7",
      n44: "79c69d01a4be",
      n45: "13c7f8e9e835",
      n46: "a79349d747f5",
      n47: "d1c90d02e1d5",
      n48: "f5aac475359c",
      n49: "9fde1c60f4bb",
      n50: "a1d026f26e5c",
      n51: "3f723ebd670e",
      n52: "d91891d370b4",
      n53: "286f3639b469",
      n54: "30c20687cdd9",
      n55: "d4d631647251",
      n56: "aab00ccf93ee",
      n57: "bb9d19352dea",
      n58: "2c45fc1c472b",
      n59: "7fabd868cf41",
      n60: "79e4d053ffb1",
      n61: "5fca94927317",
      n62: "578b6be924f3",
      n63: "fb33b2bf1ccc",
      n64: "69eec2e6fbaf",
      n65: "b1e0ba390297",
      n66: "6dfce9a3cbe1",
      n67: "42161a6278e7",
      n68: "dfec8055fd85",
      n69: "4ee51a0f24c7",
      n70: "92f061606b26",
      n71: "70142cb984f7",
      n72: "ed187a002acd",
      n73: "5a27c9c47abb",
      n74: "a8521b2e7aab",
      n75: "6da3eca7d188",
      n76: "e91879d6373a",
      n77: "6bc0b8a2e3f0",
      n78: "406a82c51115",
      n79: "5593edb8df9d",
      n80: "7afd9f149f61",
      n81: "51489db9925c",
      n82: "fcc9f47b5a28",
      n83: "e8fc79e2f14e",
      n84: "a52d395b3314",
      n85: "afda691c87c5",
      n86: "8157a9e99611",
      n87: "791eaee73db2",
      n88: "c8e96baaee0c",
      n89: "c778fa058ad3",
      n90: "3b09c4632087",
      n91: "016bd392bffb",
      n92: "8dce655300ca",
      n93: "e58794c359d9",
      n94: "3bd7728ae3eb",
      n95: "fc6ab51c6619",
      n96: "e70e9a3030a0",
      n97: "e2c773891a8d",
      n98: "36cb7c821d3c",
      n99: "6e23aeb03e5b",
      n100: "969fed86445a",
      equal: "ad5a37a0b508",
      n1000: "ad3ee617377a",
      n200: "001540f4c5f4",
      n2000: "12bf23ab8d61",
      n300: "855969460b69",
      n3000: "2d6dfabf2e47",
      n400: "a882968dc655",
      n4000: "ba44a950be19",
      n500: "75eb155dc036",
      n5000: "eb647252e44a",
      n600: "971a4447f73a",
      n6000: "bbe35bc129ab",
      n700: "02cbd73a93b8",
      n7000: "2e2c585e61cf",
      n800: "7ac6d12c6609",
      n8000: "b1ef4cf7458e",
      n900: "67f1d4cbf630",
      n9000: "ee2c572cd793",
      tail10: "47cc26b93ba0",
      tail11: "997be50be8f3",
      tail12: "1292da8b9a07",
      tail13: "86de881fc66c",
      tail14: "7e84951dde3c",
      tail15: "80a0b1496fa8",
      tail16: "a2a68c99544d",
      tail17: "a80609c2845a",
      tail18: "86b6a72681e2",
      tail19: "8cac7930d1dd",
      rule: "5180b0af573b",
      gt: "31c24c96bcac",
      lt: "2519587e70d9",
      and: "5c58d83621b6",
      what: "475d51d5df60",
      ask: "79c028d51402",
      welcome: "e34ca4dab979",
      fill: "79a903489f7b",
      tip: "8c3b0ccde4ce",
      place: "e732af97ebb9",
      count: "b7db013db672",
      empty: "40d376b692a7",
      done: "38593d3cc498",
      range: "f907cb270be1",
    },
    xe = (e) => "./audio/" + e + ".mp3",
    {
      limits: V,
      marks: de,
      labels: te,
      compare: fe,
      make: Te,
      accepts: Ge,
      pick: Xe,
      pair: Pe,
      spoken: z,
    } = Ke,
    p = (e) => document.querySelector(e),
    F = (e) => [...document.querySelectorAll(e)],
    Ee = p("main"),
    Se = p("#board"),
    S = p("#voice"),
    q = p("#effect"),
    Y = p("#modal"),
    pe = p("#overlay");
  p("#art").innerHTML = Oe;
  const d = (e, t, n = "", s = "", r = "") =>
      '<button type="button" data-do="' +
      e +
      '" class="' +
      n +
      '" ' +
      (s ? 'aria-label="' + s + '" ' : "") +
      r +
      ">" +
      t +
      "</button>",
    He = "croc.compare.v1",
    Ie = ["自由输入", "填符号", "填数字"],
    Fe = ["lt", "eq", "gt"],
    be = ["lt", "equal", "gt"];
  let o = {
    mode: 0,
    limits: [10, 10, 10],
    sessions: {},
    stars: 0,
    sound: true,
    rounds: 0,
    mistakes: [],
    custom: ["8", "5"],
  };
  try {
    const e = JSON.parse(localStorage.getItem(He)),
      t = (r) =>
        Array.isArray(r) && r.length === 2 && r.every((c) => typeof c == "string" && /^\d{0,4}$/.test(c)),
      n = (r) => t(r.v) && [-1, 0, 1].includes(r.hole) && [0, 1, 2].includes(r.op),
      s = (r) =>
        V.includes(r.limit) &&
        Array.isArray(r.items) &&
        r.items.length <= 10 &&
        Number.isInteger(r.i) &&
        r.items[r.i] &&
        r.items.every(n);
    e &&
      [0, 1, 2].includes(e.mode) &&
      Number.isSafeInteger(e.stars) &&
      Number.isSafeInteger(e.rounds) &&
      t(e.custom) &&
      e.limits.length === 3 &&
      e.limits.every((r) => V.includes(r)) &&
      Object.values(e.sessions).every(s) &&
      e.mistakes.every((r) => n(r) && V.includes(r.limit)) &&
      (o = e);
  } catch {}
  let g = 0,
    T = true,
    O = false,
    k = "",
    U = -1,
    N = "",
    K,
    ue,
    ee = 0,
    C = "",
    ye = false;
  const i = () => o.mode,
    m = () => o.sessions[i()],
    E = () => m().items[m().i],
    b = () => o.limits[i()],
    M = () => (i() ? E().v : o.custom),
    f = () => (i() ? E().done : O),
    ne = (e) => !f() && (i() === 0 || (i() === 2 && E().hole === e)),
    Qe = (e) => u(Fe[e], 40);
  function ie() {
    try {
      localStorage.setItem(He, JSON.stringify(o));
    } catch {
      ye || ((ye = true), ae("浏览器暂时不能保存进度，可以继续练习"));
    }
  }
  function je() {
    clearTimeout(ue);
    p("#toast").classList.remove("visible");
  }
  function ae(e) {
    clearTimeout(ue);
    p("#toast").textContent = e;
    p("#toast").classList.add("visible");
    ue = setTimeout(() => p("#toast").classList.remove("visible"), 1700);
  }
  function G() {
    const e = p('#buttons [data-do="hear"]');
    if (e) {
      const t = C === "hear";
      e.innerHTML = u(t ? "pause" : "ear", 21) + (t ? "停止" : f() ? "听结果" : "听题");
      e.setAttribute("aria-pressed", String(t));
    }
    for (const t of F(".listen")) {
      const n = t.dataset.do === C;
      t.classList.toggle("talking", n);
      t.setAttribute("aria-pressed", String(n));
      t.querySelector(".voiceIcon").innerHTML = u(n ? "pause" : "ear", 20);
    }
  }
  function w() {
    ee++;
    C = "";
    S.onended = S.onerror = null;
    S.pause();
    q.pause();
    G();
  }
  function R(e, t = "hear", n = true) {
    if (!n && !o.sound) return;
    if (t === C && n) {
      w();
      return;
    }
    w();
    const s = ee;
    let r = 0;
    C = t;
    G();
    function c() {
      ee === s && (w(), n && ae("录音加载失败，请再点一次"));
    }
    function v() {
      if (s !== ee) return;
      if (r >= e.length) {
        C = "";
        S.onended = S.onerror = null;
        G();
        return;
      }
      const I = e[r++];
      S.onended = v;
      S.onerror = c;
      S.src = xe(Ue[I]);
      S.play().catch((ce) => {
        ce.name !== "AbortError" && c();
      });
    }
    v();
  }
  function H(e) {
    !o.sound || C || (q.pause(), (q.src = xe(e)), (q.volume = 0.63), q.play().catch(() => {}));
  }
  function Ce() {
    if (k === "missing") return [i() ? "fill" : "empty"];
    if (k === "range") return ["range"];
    const e = M(),
      t = e[0],
      n = e[1];
    return f()
      ? [...z(t), be[fe(t, n)], ...z(n)]
      : !i() && e.includes("")
        ? ["welcome"]
        : i() === 2
          ? [...(E().hole === 0 ? ["what"] : z(t)), be[E().op], ...(E().hole === 1 ? ["what"] : z(n))]
          : [...z(t), "and", ...z(n), "ask"];
  }
  const oe = (e, t, n = "", s = "") =>
    d(e, '<i class="voiceIcon">' + u("ear", 20) + "</i>" + t, "listen " + n, s);
  function Ne() {
    p("#stars").innerHTML = d(
      "score",
      A("star", 30) + "<b>" + o.stars + "</b>",
      "float stars",
      "我的星星，共 " + o.stars + " 颗",
    );
    p("#menu").innerHTML =
      d(
        "sound",
        u(o.sound ? "ear" : "mute", 24),
        "float audio",
        o.sound ? "关闭音效和自动朗读" : "打开音效和自动朗读",
        'aria-pressed="' + o.sound + '"',
      ) + d("help", u("help", 23), "float help", "玩法说明");
    p("#tabs").innerHTML = Ie.map((e, t) =>
      d(
        "mode-" + t,
        u(["pencil", "relation", "num"][t]) + e,
        "tab" + (i() === t ? " chosen" : ""),
        e,
        'aria-pressed="' + (i() === t) + '"',
      ),
    ).join("");
  }
  function We() {
    if (!i()) return "";
    const e = m(),
      t = e.items.filter((n) => n.done).length;
    return (
      '<div class="track"><b>第 ' +
      (e.i + 1) +
      " / " +
      e.items.length +
      ' 题</b><div class="dots" aria-hidden="true">' +
      e.items.map((n, s) => '<i class="' + (s < t ? "lit" : e.i === s ? "nextdot" : "") + '"></i>').join("") +
      "</div>" +
      d("range", b() + " 以内" + u("down", 17), "range", "选择练习范围，当前为 " + b() + " 以内") +
      "</div>"
    );
  }
  const me = () => Math.max(...M().map(Number)) <= 10,
    $e = ["个", "十", "百", "千"];
  function _e() {
    const [e, t] = M().map(Number);
    if (e === t) return -1;
    for (let n = 3; n >= 0; n--) if (Math.floor(e / 10 ** n) !== Math.floor(t / 10 ** n)) return n;
    return -1;
  }
  function Ae(e) {
    const t = M()[e];
    if (t === "") return '<span class="empty">点数字填入</span>';
    if (!me()) {
      const n = Math.max(...M().map((r) => r.length)),
        s = f() ? _e() : -1;
      return (
        '<div class="places">' +
        Array.from(
          {
            length: n,
          },
          (r, c) => {
            const v = n - c - 1,
              I = t[t.length - v - 1];
            return (
              '<span class="' +
              (v === s ? "keyplace" : "") +
              '">' +
              $e[v] +
              "<b>" +
              (I === undefined ? "–" : I) +
              "</b></span>"
            );
          },
        ).join("") +
        "</div>"
      );
    }
    return t === "0"
      ? '<span class="empty">0 个橘子</span>'
      : '<div class="fruit">' +
          Array.from(
            {
              length: Number(t),
            },
            () => A("orange", 40),
          ).join("") +
          "</div>";
  }
  function we(e) {
    const t = M()[e],
      n = ne(e) || !i(),
      s = (e ? "右" : "左") + "边的数",
      r = n
        ? 'inputmode="none" maxlength="4" autocomplete="off" spellcheck="false"'
        : 'readonly tabindex="-1"',
      c =
        '<input type="text" enterkeyhint="done" pattern="[0-9]*" aria-label="' +
        s +
        '" data-side="' +
        e +
        '" ' +
        r +
        ' value="' +
        t +
        '" placeholder="?" size="4">';
    return (
      '<div class="numcard ' +
      (e ? "peach" : "sky") +
      (n ? " editable" : "") +
      (g === e && ne(e) ? " hasfocus" : "") +
      '" data-card="' +
      e +
      '" data-size="' +
      t.length +
      '">' +
      (n ? '<i class="tinyPen">' + u("pencil", 16) + "</i>" : "") +
      c +
      '<div class="picture" aria-hidden="true">' +
      Ae(e) +
      "</div></div>"
    );
  }
  function Be() {
    const e = M(),
      t = f() ? fe(...e) : i() === 2 ? E().op : -1;
    return (
      '<div class="middle"><div class="sign ' +
      (t < 0 ? "unknown" : f() ? "right" : "known") +
      '" aria-label="' +
      (t < 0 ? "待比较" : te[t]) +
      '">' +
      (t < 0 ? "?" : Qe(t)) +
      "</div>" +
      (i() ? (t >= 0 ? "<b>" + te[t] + "</b>" : "") : d("swap", u("swap", 24), "swap", "交换左右两个数")) +
      "</div>"
    );
  }
  function j() {
    if (k === "missing") return i() ? "先填一个数字吧" : "左右两边都要填上数字";
    if (k === "range") return "请输入 0～" + (i() ? b() : 9999) + " 的整数";
    if (f()) {
      const [e, t] = M();
      return (i() ? "答对啦！" : "") + e + " " + te[fe(e, t)] + " " + t;
    }
    return k === "wrong"
      ? i() === 1
        ? "再看看，两边一样大吗？"
        : "换一个数试试吧"
      : ["点数字框，输入两个数", "选一选，填入正确的符号", "填一个合适的数"][i()];
  }
  function he() {
    return (
      '<div class="message ' +
      (f() ? "good" : k ? "warn" : "") +
      '">' +
      oe("hear", "<span>" + j() + "</span>", "read", f() ? "听结果，" + j() : "听题，" + j()) +
      d("tip", A("lamp", 24) + "提示", "hint") +
      "</div>"
    );
  }
  function Me() {
    const e = (t) => d("key-" + t, String(t), "digit");
    return (
      '<div class="keys">' +
      [1, 2, 3, 4, 5].map(e).join("") +
      d("del", u("delete", 25), "del", "删除一位") +
      [6, 7, 8, 9, 0].map(e).join("") +
      d("clear", "清空", "clear", i() ? "清空输入" : "清空两边") +
      "</div>"
    );
  }
  function et() {
    return (
      '<div class="relations">' +
      te
        .map((e, t) =>
          d(
            "sign-" + t,
            Qe(t) + "<span>" + e + "</span>",
            "relation s" + t + (U === t ? " wrong" : "") + (f() && t === E().op ? " selected" : ""),
            e,
            f() ? "disabled" : "",
          ),
        )
        .join("") +
      "</div>"
    );
  }
  function ze() {
    return i() === 1
      ? et() +
          '<div class="actions">' +
          d("again", u("back", 20) + "重练", "minor", "重新练一组") +
          d(
            f() ? "next" : "hear",
            f() ? (m().i === m().items.length - 1 ? "看成绩" : "下一题") + u("arrow") : u("ear") + "听题",
            "primary",
          ) +
          "</div>"
      : i()
        ? f()
          ? '<div class="explain">' +
            A("star", 34) +
            "<b>" +
            M().join(" " + de[E().op] + " ") +
            '</b><small>这个数填对啦！</small></div><div class="actions">' +
            d("hear", u("ear", 20) + "听结果", "minor") +
            d("next", (m().i === m().items.length - 1 ? "看成绩" : "下一题") + u("arrow"), "primary") +
            "</div>"
          : Me() +
            '<div class="actions">' +
            d("again", u("back", 20) + "重练", "minor", "重新练一组") +
            d("compare", "检查" + u("check"), "primary") +
            "</div>"
        : Me() +
          '<div class="actions">' +
          d("random", u("shuffle", 21) + "换一组", "minor") +
          d(f() ? "hear" : "compare", f() ? u("ear") + "听结果" : "比一比" + u("arrow"), "primary") +
          "</div>";
  }
  function X() {
    Ne();
    Ee.dataset.mode = i();
    Se.innerHTML =
      We() +
      '<div id="words">' +
      he() +
      '</div><div class="numbers">' +
      we(0) +
      Be() +
      we(1) +
      '</div><div id="buttons">' +
      ze() +
      "</div>";
    G();
    ie();
  }
  function re() {
    p("#words").innerHTML = he();
    F(".numcard").forEach((t, n) => {
      const s = t.querySelector("input"),
        r = M()[n];
      s.value !== r && (s.value = r);
      t.classList.toggle("hasfocus", g === n && ne(n));
      t.dataset.size = r.length;
      t.querySelector(".picture").innerHTML = Ae(n);
    });
    p(".middle").outerHTML = Be();
    p("#buttons").innerHTML = ze();
    G();
    ie();
  }
  function ve() {
    O = false;
    k = "";
    U = -1;
    T = true;
    g = i() === 2 ? E().hole : 0;
  }
  function ge(e) {
    w();
    o.mode = e;
    e && !m() && (o.sessions[e] = Te(e, b()));
    ve();
    X();
  }
  function Ve(e) {
    if (i() && !ne(e)) return;
    g = e;
    T = true;
    F(".numcard").forEach((n, s) => n.classList.toggle("hasfocus", s === e));
    const t = p('[data-side="' + e + '"]');
    try {
      t.focus({
        preventScroll: true,
      });
      t.select();
    } catch {}
  }
  function D(e, t) {
    if (i() === 1 || (i() === 2 && f())) return;
    w();
    const n = M(),
      s = i() ? b() : 9999;
    if (t === "clear") (i() ? (n[g] = "") : ((o.custom = ["", ""]), (g = 0)), (T = true));
    else {
      const r = n[g];
      let c = String(e).normalize("NFKC").trim();
      if (
        (t === "digit" && (c = (T ? "" : r) + c),
        t === "del" && (c = r.slice(0, -1)),
        !/^\d*$/.test(c) || Number(c) > s || c.length > 4)
      ) {
        ae("请输入 0～" + s + " 的整数");
        const v = p('[data-side="' + g + '"]');
        v && (v.value = r);
        i() === 2 && r !== "" && (T = true);
        i() === 2 && ((k = "range"), (p("#words").innerHTML = he()));
        H("wrong");
        return;
      }
      n[g] = c === "" ? "" : String(Number(c));
      T = false;
    }
    k = "";
    O = false;
    U = -1;
    re();
    H(t === "del" || t === "clear" ? "erase" : "key");
  }
  function tt() {
    i() || (w(), o.custom.reverse(), (g = 1 - g), (T = true), (k = ""), re(), H("key"));
  }
  function nt() {
    w();
    const e = Math.max(...M().map(Number)),
      t = V.find((s) => s >= e) || 9999;
    let n;
    do n = Pe(t, Xe([0, 0, 1, 2, 2])).map(String);
    while (n.join() === o.custom.join());
    o.custom = n;
    ve();
    X();
    H("key");
  }
  function _(e) {
    p("#live").textContent = e;
  }
  function se(e) {
    if (i() && f()) return;
    w();
    const t = M();
    if (i() !== 1 && t.includes("")) {
      g = t.indexOf("");
      T = true;
      k = "missing";
      O = false;
      re();
      _(j());
      H("wrong");
      return;
    }
    if (!i()) {
      O = true;
      k = "";
      T = true;
      re();
      _(j());
      R(Ce(), "hear", false);
      return;
    }
    const n = E();
    if (!Ge(n, i() === 1 ? e : t[n.hole], b())) {
      if (((U = e), (k = "wrong"), n.attempts++, (T = true), n.attempts === 1)) {
        const s = {
          ...n,
          v: n.v.slice(),
          mode: i(),
          limit: b(),
          done: false,
        };
        s.hole >= 0 && (s.v[s.hole] = "");
        o.mistakes.unshift(s);
        o.mistakes = o.mistakes.slice(0, 40);
      }
      X();
      _(j());
      H("wrong");
      return;
    }
    n.done = true;
    o.stars++;
    U = -1;
    k = "";
    X();
    _(j());
    H("correct");
    rt();
  }
  function rt() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches || !Ee.animate) return;
    const e = p(".middle").getBoundingClientRect();
    for (let t = 0; t < 12; t++) {
      const n = document.createElement("i");
      n.className = "pop";
      n.innerHTML = A("star", 12 + Math.random() * 16);
      n.style.left = e.left + e.width * 0.5 + "px";
      n.style.top = e.top + e.height * 0.4 + "px";
      document.body.append(n);
      const s = (2 * Math.PI * t) / 12,
        r = n.animate(
          [
            {
              transform: "scale(0)",
            },
            {
              opacity: 1,
              offset: 0.66,
            },
            {
              opacity: 0,
              transform:
                "translate(" +
                Math.round(Math.cos(s) * 110) +
                "px," +
                Math.round(Math.sin(s) * 82 - 30) +
                "px) rotate(65deg) scale(.6)",
            },
          ],
          {
            duration: 600,
            easing: "ease-out",
          },
        );
      r.onfinish = () => n.remove();
    }
  }
  function Ye() {
    !i() ||
      !f() ||
      (w(),
      m().i === m().items.length - 1
        ? (m().counted || ((m().counted = true), o.rounds++, ie()), ct(), H("finish"))
        : (m().i++, ve(), X()));
  }
  function le(e, t = false) {
    const n = i();
    if (!n || !V.includes(e)) return;
    let s;
    if (t) {
      const r = m()
        .items.filter((c) => c.attempts)
        .map((c) => {
          const v = c.v.slice();
          c.hole >= 0 && (v[c.hole] = "");
          return {
            ...c,
            v,
            attempts: 0,
            done: false,
          };
        });
      if (!r.length) return;
      s = {
        items: r,
        limit: e,
        i: 0,
      };
    } else s = Te(n, e);
    P();
    o.limits[n] = e;
    o.sessions[n] = s;
    ge(n);
  }
  function J(e, t, n) {
    N || (K = document.activeElement);
    w();
    N = e;
    Y.innerHTML =
      '<div class="head"><h2 id="title">' +
      t +
      "</h2>" +
      d("close", u("close"), "close", "关闭") +
      "</div>" +
      n;
    pe.hidden = false;
    document.body.classList.add("lock");
    Y.scrollTop = 0;
    Y.focus({
      preventScroll: true,
    });
  }
  function P() {
    N &&
      (w(),
      (N = ""),
      (pe.hidden = true),
      (Y.innerHTML = ""),
      document.body.classList.remove("lock"),
      K != null &&
        K.isConnected &&
        K.focus({
          preventScroll: true,
        }));
  }
  const ke = () => d("close", "知道了", "primary wide"),
    st = () => (i() === 2 ? ["fill", "tip"] : [me() ? "count" : "place", "tip"]);
  function it() {
    const e =
      i() === 2
        ? "<p>空格在大口这一边，就填比已知数大的数。空格在尖角这一边，就填比它小的数。等号两边的数要一样大。</p><p>可以填 0～" +
          b() +
          "，只要比较结果正确就算答对。</p>"
        : me()
          ? "<p>一排最多 5 个橘子。把两边的橘子一一配对，哪边还剩下橘子，哪边的数就大。</p>"
          : "<p>位数多的数更大。位数相同就从最高位比起，碰到相同的数字，再往右看一位。</p><p>例如 42 和 47，十位都是 4，个位 2 比 7 小，所以 42 ＜ 47。</p>";
    J(
      "tip",
      "小鳄鱼的口诀",
      oe("readtip", "听提示", "pill") +
        '<div class="rule"><div>7 ' +
        u("gt", 30) +
        " 3</div><div>2 " +
        u("lt", 30) +
        " 6</div><div>4 " +
        u("eq", 30) +
        ' 4</div></div><p class="bold">大口朝大数，尖角朝小数。两个数一样大，就用等号。</p>' +
        e +
        ke(),
    );
  }
  function at() {
    J(
      "help",
      "怎么玩",
      oe("readhelp", "听玩法", "pill") +
        "<h3>自由输入</h3><p>点左边或右边的数字框，用下方按键输入 0～9999 的整数，点“比一比”看结果。重新点一下数字框可以覆盖原数。点中间的双向箭头能交换两边。</p><h3>填符号</h3><p>在两个数之间填入 ＜、＝ 或 ＞。点“提示”可以听小鳄鱼的比较口诀。</p><h3>填数字</h3><p>看清符号，在空白处填入一个符合条件的数，点“检查”。答案可能不止一个。</p><h3>练习与星星</h3><p>每组 10 题，每题答对收集 1 颗星。两种练习分别保存，点范围按钮切换难度。点左上角星星可以查看最近的错题。关闭音效后仍可手动点读。</p><p>电脑上可用左右方向键切换数字框，按回车键确认，填符号也可用键盘。记录只保存在当前浏览器中。</p>" +
        ke(),
    );
  }
  function ot() {
    J(
      "range",
      "练习范围",
      '<p>每组 10 题，起点都是 0。选择新范围会重新出题。</p><div class="choices">' +
        V.map((e) =>
          d("set-" + e, e + " 以内" + (e === b() ? u("check", 18) : ""), "pick" + (e === b() ? " now" : "")),
        ).join("") +
        "</div>",
    );
  }
  function Le(e) {
    J(
      "again",
      "换一组题吗？",
      "<p>开始一组新的 " +
        e +
        " 以内" +
        Ie[i()] +
        '练习。已获得的星星会保留，本组题目会更换。</p><div class="actions">' +
        d("close", "取消", "minor") +
        d("start-" + e, "开始练习", "primary") +
        "</div>",
    );
  }
  function ct() {
    const e = m(),
      t = e.items.length,
      n = e.items.filter((s) => s.attempts).length;
    J(
      "summary",
      "完成一组啦！",
      '<div class="total">' +
        A("star", 52) +
        "收集了 " +
        t +
        ' 颗星</div><p class="bold">共 ' +
        t +
        " 题，第一次就答对了 " +
        (t - n) +
        " 题。</p>" +
        oe("readdone", "听一听", "pill") +
        '<div class="actions">' +
        (n ? d("redo", "重练错题", "minor") : d("range", "换难度", "minor")) +
        d("start-" + b(), "再练一组", "primary") +
        "</div>",
    );
  }
  function lt() {
    const e = o.mistakes
      .map((t) => {
        const n = t.v.map((r) => (r === "" ? "□" : r));
        return (
          '<div class="record"><b>' +
          (n[0] + " " + (t.hole < 0 ? "○" : de[t.op]) + " " + n[1]) +
          "</b><small>" +
          t.limit +
          " 以内</small><strong>" +
          (t.hole < 0 ? "填 " + de[t.op] : "可填 " + dt(t)) +
          "</strong></div>"
        );
      })
      .join("");
    J(
      "records",
      "我的星星",
      '<div class="total">' +
        A("star", 40) +
        o.stars +
        " 颗星</div><p>练习每答对一题就能拿到一颗星，已经完成 " +
        o.rounds +
        " 组。</p><h3>最近的错题</h3>" +
        (e || "<p>暂时没有错题。去试试填符号和填数字吧！</p>") +
        ke(),
    );
  }
  function dt(e) {
    const t = Number(e.v[1 - e.hole]),
      [n, s] = e.op === 1 ? [t, t] : e.op === 2 - e.hole * 2 ? [t + 1, e.limit] : [0, t - 1];
    return n === s ? n : n + "～" + s;
  }
  function ut(e) {
    const [t, n] = e.split("-"),
      s = Number(n);
    switch (t) {
      case "mode":
        s !== i() && ge(s);
        break;
      case "key":
        D(n, "digit");
        break;
      case "clear":
      case "del":
        D("", t);
        break;
      case "compare":
        se();
        break;
      case "swap":
        tt();
        break;
      case "sign":
        se(s);
        break;
      case "random":
        nt();
        break;
      case "next":
        Ye();
        break;
      case "range":
        ot();
        break;
      case "set":
        s === b() ? P() : m().items.some((r) => r.done || r.attempts) && !m().counted ? Le(s) : le(s);
        break;
      case "again":
        Le(b());
        break;
      case "start":
        le(s);
        break;
      case "redo":
        le(b(), true);
        break;
      case "tip":
        it();
        break;
      case "help":
        at();
        break;
      case "score":
        lt();
        break;
      case "sound":
        w();
        o.sound = !o.sound;
        ie();
        Ne();
        H("key");
        ae(o.sound ? "已开启音效和自动朗读" : "已关闭音效，仍可手动点读");
        break;
      case "hear":
        R(Ce());
        break;
      case "readtip":
        R(st(), t);
        break;
      case "readdone":
        R(["done"], t);
        break;
      case "readhelp":
        R([["welcome"], ["rule"], ["fill"]][i()], t);
        break;
      case "close":
        P();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if ((je(), e.target === pe)) {
      P();
      return;
    }
    if (N && !Y.contains(e.target)) return;
    const t = e.target.closest("button[data-do]");
    if (t && !t.disabled) {
      ut(t.dataset.do);
      return;
    }
    const n = e.target.closest(".numcard.editable");
    n && Ve(+n.dataset.card);
  });
  document.addEventListener("focusin", (e) => {
    e.target.matches("input[data-side]:not([readonly])") &&
      ((g = Number(e.target.dataset.side)),
      (T = true),
      F(".numcard").forEach((t, n) => t.classList.toggle("hasfocus", g === n)),
      e.target.select());
  });
  Se.addEventListener("input", (e) => {
    e.target.matches("input[data-side]:not([readonly])") &&
      ((g = Number(e.target.dataset.side)), D(e.target.value, "raw"));
  });
  document.addEventListener("paste", (e) => {
    var n;
    if (N || i() === 1 || (i() === 2 && f())) return;
    const t = (n = e.clipboardData) == null ? undefined : n.getData("text");
    t !== undefined && (e.preventDefault(), D(t, "raw"));
  });
  document.addEventListener("keydown", (e) => {
    var n;
    if ((je(), e.ctrlKey || e.metaKey || e.altKey || e.isComposing)) return;
    if (N) {
      if ((e.key === "Escape" && P(), e.key === "Tab")) {
        const s = F("#modal button:not(:disabled)"),
          r = s[0],
          c = s[s.length - 1];
        e.shiftKey && [r, Y].includes(document.activeElement)
          ? (e.preventDefault(), c.focus())
          : !e.shiftKey && document.activeElement === c && (e.preventDefault(), r.focus());
      }
      return;
    }
    const t = e.key.normalize("NFKC");
    if (t === "Enter") {
      if (
        e.repeat ||
        ((n = document.activeElement) != null &&
          n.matches("button") &&
          document.activeElement !== document.body)
      )
        return;
      e.preventDefault();
      f() && i()
        ? Ye()
        : i() !== 1
          ? se()
          : document.activeElement.matches(".relation") && document.activeElement.click();
      return;
    }
    if (i() === 1) {
      !f() && "<=>".includes(t) && (e.preventDefault(), se("<=>".indexOf(t)));
      return;
    }
    if (!i() && ["ArrowLeft", "ArrowRight"].includes(t)) {
      e.preventDefault();
      Ve(t === "ArrowRight" ? 1 : 0);
      return;
    }
    (i() === 2 && f()) ||
      (/^\d$/.test(t) && (e.preventDefault(), D(t, "digit")),
      (t === "Backspace" || t === "Delete") && (e.preventDefault(), D("", t === "Delete" ? "clear" : "del")));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && w();
  });
  ge(i());
})();
