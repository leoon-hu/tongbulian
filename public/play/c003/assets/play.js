(() => {
  const g = [
      [
        "横",
        "héng",
        "十",
        1,
        "从左往右写，右边稍高一点。",
        "M10 51 Q36 51 77 43 Q84 42 91 50 Q95 57 86 56 Q54 55 21 63 Q14 64 9 55 Q6 51 10 51Z",
        "f9a5bdcbde45",
      ],
      [
        "竖",
        "shù",
        "木",
        2,
        "从上往下写，挺直像树干。",
        "M42 10 Q42 5 54 10 Q62 14 58 23 L56 74 Q55 89 50 95 Q44 89 44 73 L44 23Z",
        "809e4cc2e941",
      ],
      [
        "撇",
        "piě",
        "八",
        1,
        "从右上向左下，收笔轻轻提起。",
        "M70 11 Q80 12 84 21 Q84 26 79 31 Q56 75 15 88 Q9 89 15 84 Q46 62 63 26 Q66 19 66 14 Q66 11 70 11Z",
        "bd1ebb297a30",
      ],
      [
        "点",
        "diǎn",
        "火",
        1,
        "轻轻落笔，向右下方按一按。",
        "M33 22 Q44 22 62 37 Q78 50 75 68 Q71 86 56 72 Q49 64 42 46 Q32 28 33 22Z",
        "19e00fe635e2",
      ],
      [
        "捺",
        "nà",
        "人",
        2,
        "向右下方由轻到重，最后向右出锋。",
        "M11 20 Q14 16 20 23 Q51 60 89 74 Q95 77 91 79 L72 84 Q65 86 60 81 Q36 61 11 25Z",
        "44ca2669c4a0",
      ],
      [
        "提",
        "tí",
        "虫",
        5,
        "从左下向右上挑，越写越轻。",
        "M11 64 Q25 66 81 31 Q92 24 84 35 Q54 60 30 77 Q23 83 15 74 Q11 69 11 64Z",
        "a1dfb9fefa78",
      ],
      [
        "横折",
        "héng zhé",
        "口",
        2,
        "先写横，转个角，再向下写竖。",
        "M11 23 Q36 24 70 16 Q76 15 85 24 Q90 28 84 34 Q79 42 72 80 Q69 92 62 84 Q59 81 60 74 L69 30 Q62 29 27 35 Q17 39 11 23Z",
        "695abfff14cd",
      ],
      [
        "横撇",
        "héng piě",
        "水",
        2,
        "先向右写横，再向左下撇出去。",
        "M9 22 Q33 22 70 15 Q75 12 87 23 Q91 28 82 34 Q58 76 15 89 Q8 90 15 84 Q46 65 67 29 L25 36 Q16 37 9 22Z",
        "a772a26ef4bc",
      ],
      [
        "横钩",
        "héng gōu",
        "你",
        4,
        "向右写横，末端向左下钩。",
        "M7 45 Q23 45 69 36 Q77 32 90 46 Q96 53 86 53 Q77 54 64 63 Q57 67 60 61 L69 47 Q50 48 22 57 Q14 59 7 45Z",
        "d108ca155ec0",
      ],
      [
        "竖折",
        "shù zhé",
        "山",
        2,
        "先向下，再折向右，转角要分明。",
        "M14 19 Q20 14 31 24 Q34 26 31 35 L30 69 Q61 65 75 62 Q83 60 91 71 Q93 77 85 76 Q55 75 27 82 Q21 86 15 76 Q20 54 17 30Z",
        "b8475663ff0a",
      ],
      [
        "竖弯",
        "shù wān",
        "四",
        4,
        "向下写竖，圆圆地转向右，末尾不钩。",
        "M15 16 Q15 10 27 16 Q35 19 32 28 Q27 59 36 64 Q44 71 72 65 Q82 63 88 72 Q94 80 81 81 Q39 86 27 75 Q15 67 18 37 Q19 23 15 16Z",
        "008c61143d3e",
      ],
      [
        "竖提",
        "shù tí",
        "长",
        3,
        "先向下写竖，再向右上提。",
        "M25 10 Q27 6 40 13 Q47 17 43 28 L42 69 L73 51 Q80 47 76 55 L42 87 Q36 95 28 83 Q25 79 29 72 L29 24Z",
        "bd599b2f1cbd",
      ],
      [
        "竖钩",
        "shù gōu",
        "小",
        1,
        "直直往下，末端向左上钩。",
        "M46 10 Q47 6 60 12 Q66 15 64 25 L65 75 Q65 87 55 94 Q51 96 47 89 L29 71 Q25 66 33 68 L49 72 Q54 71 52 60 L50 25Z",
        "ca7e86cb10be",
      ],
      [
        "撇折",
        "piě zhé",
        "云",
        3,
        "向左下撇，再折向右略往上写。",
        "M49 12 Q55 11 63 20 Q67 25 60 30 L30 67 L82 57 Q87 56 85 60 L30 82 Q20 89 15 73 Q14 69 20 64 Q39 43 47 20Z",
        "ae7507e666f9",
      ],
      [
        "撇点",
        "piě diǎn",
        "女",
        1,
        "先向左下撇，转向右下写长点。",
        "M50 7 Q62 10 65 18 Q66 20 61 25 L33 55 Q72 63 79 79 Q83 96 70 89 Q48 68 22 63 Q12 60 21 50 Q43 26 50 7Z",
        "6d75b3966b3c",
      ],
      [
        "弯钩",
        "wān gōu",
        "手",
        4,
        "向下写出微微的弧度，再向左上钩。",
        "M31 10 Q37 4 51 17 Q77 44 67 76 Q64 87 54 94 Q49 97 46 89 L29 72 Q26 67 33 69 L49 73 Q55 76 57 58 Q59 31 31 10Z",
        "b95b983b7e11",
      ],
      [
        "斜钩",
        "xié gōu",
        "我",
        5,
        "向右下斜行，末端向上钩。",
        "M16 10 Q25 6 32 16 Q44 59 72 73 Q77 75 79 49 Q82 44 83 53 L87 85 Q88 95 75 91 Q33 79 16 10Z",
        "a42da65723ab",
      ],
      [
        "卧钩",
        "wò gōu",
        "心",
        2,
        "斜向右下弯，弧线平缓，最后向上钩。",
        "M9 33 Q16 32 23 40 Q39 63 68 65 Q75 65 65 41 Q64 36 69 39 L88 62 Q97 76 79 80 Q30 84 9 33Z",
        "4246ed578505",
      ],
      [
        "横折折",
        "héng zhé zhé",
        "凹",
        2,
        "横、短竖、横，两次转折连成一笔。",
        "M10 26 Q23 27 50 20 Q56 18 64 27 Q67 31 62 36 L58 62 L76 59 Q81 57 90 66 Q94 73 85 73 Q69 72 52 77 Q43 79 43 69 L48 34 L21 39 Q12 38 10 26Z",
        "08798c4847f3",
      ],
      [
        "横折弯",
        "héng zhé wān",
        "船",
        8,
        "向右写横，折向下，再圆转向右。",
        "M11 24 L46 18 Q55 13 63 25 Q65 28 61 32 Q48 67 65 66 Q72 66 78 63 Q84 62 91 72 Q94 81 69 80 Q31 82 47 31 L23 37 Q14 36 11 24Z",
        "fb31c788f314",
      ],
      [
        "横折提",
        "héng zhé tí",
        "话",
        2,
        "横折之后向下，末尾向右上提。",
        "M13 22 L51 15 Q58 12 66 22 Q70 26 64 33 L61 67 L84 53 Q93 50 85 58 L58 87 Q52 95 44 81 Q49 60 49 29 L26 36 Q17 37 13 22Z",
        "b1df04759e04",
      ],
      [
        "横折钩",
        "héng zhé gōu",
        "刀",
        1,
        "写横，折向下，末端向左上钩。",
        "M9 21 Q35 20 67 14 Q75 10 86 22 Q91 26 84 33 Q80 73 71 85 Q65 93 58 91 L38 70 Q35 64 42 67 L57 72 Q67 77 70 27 Q51 27 23 34 Q15 34 9 21Z",
        "34972a840881",
      ],
      [
        "横斜钩",
        "héng xié gōu",
        "风",
        2,
        "先写横，再斜向右下，末端向上钩。",
        "M9 19 L45 13 Q52 10 60 19 Q63 22 60 30 Q62 58 78 72 L82 49 Q84 46 85 53 L89 83 Q90 95 77 90 Q48 79 46 26 L22 32 Q13 32 9 19Z",
        "8e408b249b2a",
      ],
      [
        "竖折折",
        "shù zhé zhé",
        "鼎",
        6,
        "先向下，再向右，接着折向下。",
        "M19 11 Q26 8 35 19 L32 40 L64 34 Q69 31 78 41 Q81 44 77 51 L73 80 Q70 100 64 87 Q60 80 63 47 L27 54 Q20 57 17 45 Q23 30 19 11Z",
        "a91f8625b69d",
      ],
      [
        "竖折撇",
        "shù zhé piě",
        "专",
        3,
        "先写短竖，折向右，再向左下撇。",
        "M22 12 Q28 10 39 18 L33 40 L70 34 Q78 30 86 43 Q88 47 81 51 L31 90 Q22 94 28 85 L64 48 L27 55 Q18 57 17 46 Q22 35 22 12Z",
        "5a0a013a1159",
      ],
      [
        "竖弯钩",
        "shù wān gōu",
        "儿",
        2,
        "竖下去，圆转向右，再向上钩。",
        "M19 9 Q27 8 35 17 Q27 63 36 70 Q46 79 74 73 L79 50 Q82 45 83 54 L90 76 Q93 86 77 88 Q35 94 24 79 Q16 71 20 27Z",
        "2c7af81e2e6a",
      ],
      [
        "横折折折",
        "héng zhé zhé zhé",
        "凸",
        4,
        "向右、向下、再向右、再向下，连续转三次。",
        "M8 15 L46 10 Q53 8 61 19 L57 43 L74 40 Q80 37 89 48 L83 80 Q76 103 71 83 L74 54 L50 57 Q43 58 43 51 L47 24 L20 28 Q13 28 8 15Z",
        "10b92507e264",
      ],
      [
        "横折折撇",
        "héng zhé zhé piě",
        "及",
        2,
        "从横起笔，折向左下再向右，最后写撇。",
        "M12 17 L58 9 Q64 7 74 18 Q76 21 70 25 L54 42 L73 38 Q79 36 87 48 Q87 50 80 55 Q60 84 20 92 Q14 91 21 87 Q49 74 67 51 L42 57 Q35 57 34 47 L54 22 L25 29 Q17 29 12 17Z",
        "f1825fb41bbe",
      ],
      [
        "横折弯钩",
        "héng zhé wān gōu",
        "几",
        2,
        "写横，折向下，圆转向右再钩起。",
        "M8 18 L46 11 Q51 8 61 17 Q64 20 60 27 Q46 71 67 73 L76 72 L81 49 Q83 43 85 56 L91 77 Q94 88 70 88 Q30 89 46 25 L19 31 Q12 30 8 18Z",
        "65610a1ba3e5",
      ],
      [
        "横撇弯钩",
        "héng piě wān gōu",
        "那",
        5,
        "写横和短撇，再接弯钩，一笔写完。",
        "M15 16 L60 10 Q68 5 79 19 L54 43 Q89 62 67 87 Q61 95 55 89 L33 70 Q31 66 37 67 L55 72 Q74 68 42 48 Q38 44 43 39 L59 23 L27 30 Q18 29 15 16Z",
        "d2da9652b913",
      ],
      [
        "竖折折钩",
        "shù zhé zhé gōu",
        "马",
        2,
        "写短竖，折向右，再折向下，最后出钩。",
        "M21 13 Q27 10 38 20 L31 40 L71 33 Q76 31 85 43 Q79 51 77 66 Q72 91 61 92 L37 72 Q34 67 41 70 L57 74 Q63 77 69 47 L24 54 Q16 55 15 45 Q23 29 21 13Z",
        "fc51c0561ee0",
      ],
      [
        "横折折折钩",
        "héng zhé zhé zhé gōu",
        "奶",
        4,
        "从横起笔，连续转折三次，末尾向左上钩。",
        "M10 17 L57 9 Q65 7 74 19 L56 42 L75 38 Q78 36 89 47 Q80 59 76 76 Q72 89 61 94 L39 74 Q36 70 43 71 L57 75 Q66 79 72 51 L46 56 Q38 57 35 48 L55 23 L23 30 Q15 30 10 17Z",
        "35a4a01c7241",
      ],
    ],
    getById = (e) => document.getElementById(e),
    F = getById("board"),
    c = getById("sheet"),
    V = getById("voice"),
    $ = getById("effect"),
    ge = {
      star: '<path fill="#ffbe14" stroke="#a7560c" d="M13.8 3Q16-1 18.2 3L22 10 30 11Q33 12 30 16L25 21 26 28Q26 32 22 30L16 26.5 9 30Q5 32 6 27L7 21 2 16Q-1 12 2 11L10 10Z"/><path fill="#ffe74b" d="M16 3L21 12 29 13 22 19 23 26 16 23 9 26 10 19 3 13 12 12Z"/><path stroke="#fffbd2" d="M11 14l2-1 3-6"/>',
      sound:
        '<path fill="currentColor" d="M3 12h5l8-7v22l-8-7H3z"/><path stroke-width="3" d="M21 11q5 5 0 10M25 6q10 10 0 20"/>',
      mute: '<path fill="currentColor" d="M3 12h5l8-7v22l-8-7H3z"/><path stroke-width="3" d="M21 12l8 8m-8 0 8-8"/>',
      down: '<path d="M5 11l11 11 11-11" stroke-width="6"/>',
      hint: '<g stroke="#80480c"><path d="M11 23l-1-4a9 9 0 1 1 12 0l-1 4Z" fill="#fff284"/><path d="M11 23h10v4H11Zm2 4 1 3h4l1-3" fill="#62cfe4"/><path d="M14 22l-1-8 3 3 3-3-1 8M1 13h2m26 0h2M4 3l2 3M28 3l-2 3"/><path d="M10 12q0-3 4-5" stroke="white" stroke-width="3"/></g>',
      shuffle:
        '<path d="M3 8h4q4 0 8 8t8 8h5M3 24h4q4 0 8-8t8-8h5M22 3l6 5-6 5m0 6 6 5-6 5" stroke="#055985" stroke-width="7"/><path d="M3 8h4q4 0 8 8t8 8h5M3 24h4q4 0 8-8t8-8h5M22 3l6 5-6 5m0 6 6 5-6 5" stroke="#fff" stroke-width="3"/>',
      learn:
        '<g stroke="#572979"><path d="M2 6H30V27Q20 26 16 29Q11 26 2 27Z" fill="#a676e7"/><path fill="#fffbd9" d="M4 3Q11 3 16 6Q21 3 28 3V24Q21 23 16 26Q10 23 4 24ZM16 6V26"/><path stroke="#b48672" d="M7 10l5 1m-5 4 5 1m8-5 5-1m-5 6 5-1"/></g>',
      stamp:
        '<g fill="currentColor" stroke="none"><ellipse cx="12" cy="7" rx="3.5" ry="5"/><ellipse cx="21" cy="7" rx="3.5" ry="5"/><ellipse cx="5" cy="15" rx="3.5" ry="4.6" transform="rotate(-22 5 15)"/><ellipse cx="27" cy="15" rx="3.5" ry="4.6" transform="rotate(22 27 15)"/><path d="M7 22Q16 5 25 22Q30 31 20 29Q16 27 12 29Q2 31 7 22"/></g>',
    };
  function b(e, t = "") {
    return `<svg aria-hidden="true" class="${t}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ge[e]}</svg>`;
  }
  const le = "tbl.stroke.v1",
    l = {
      level: 0,
      fx: true,
      read: true,
      review: [],
      stars: Array(18).fill(0),
      high: Array(18).fill(0),
    };
  try {
    Object.assign(l, JSON.parse(localStorage.getItem(le)));
  } catch {}
  const I = () => {
      try {
        localStorage.setItem(le, JSON.stringify(l));
      } catch {}
    },
    ne = [
      [0, 1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10, 11],
      [12, 13, 14, 15, 16, 17],
      [18, 19, 20, 21, 22, 23],
      [24, 25, 26, 27, 28, 29],
      [30, 31, 21, 22, 28, 25],
    ],
    be = ["笔画配名称", "例字找笔画", "听音找笔画"],
    xe = [
      "点一点，把<b>笔画</b>和<b>名称</b>配成对",
      "找出和<b>红色一笔</b>相同的笔画",
      "点<b>喇叭</b>听名称，再找对应笔画",
    ],
    S = (e) => {
      const t = [...e];
      for (let s = t.length - 1; s > 0; s--) {
        const a = Math.floor(Math.random() * (s + 1));
        [t[a], t[s]] = [t[s], t[a]];
      }
      return t;
    },
    ke = () => l.stars.reduce((e, t) => e + t, 0),
    o = (e, t, s = "", a = "", i = "") =>
      `<button class="${s}" data-go="${e}" data-n="${a}" ${i}>${t}</button>`,
    re = (e) =>
      Array.from(
        {
          length: 3,
        },
        (t, s) => b("star", s < e ? "lit" : ""),
      ).join(""),
    R = (e) => g[e][0];
  function Y(e, t = true) {
    return `<svg class="ink" aria-hidden="true" viewBox="0 0 100 100">${t ? '<path d="M0 50H100M50 0V100" stroke="#a9d4dc" stroke-width="1" stroke-dasharray="5 4" fill="none"/>' : ""}<path fill="currentColor" d="${g[e][5]}"/></svg>`;
  }
  function oe(e) {
    const t = window.BrushExamples[g[e][2]];
    return `<svg class="char" aria-hidden="true" viewBox="0 0 1024 1024"><g transform="translate(0 900) scale(1 -1)">${t.map((s, a) => (a === g[e][3] - 1 ? "" : `<path d="${s}" fill="#223e50"/>`)).join("")}<path d="${t[g[e][3] - 1]}" fill="#ea3828"/></g></svg>`;
  }
  function ce(e, t, s) {
    e.pause();
    e.src = t;
    e.volume = s;
    e.play().catch(() => {});
  }
  function C(e) {
    l.fx && ce($, "./audio/fx/" + e + ".mp3", e === "tap" ? 0.34 : 0.52);
  }
  function T(e, t = false) {
    (t || l.read) && ce(V, "./audio/" + g[e][6] + ".mp3", 1);
  }
  let n,
    q,
    w,
    r,
    d = -1,
    y,
    N,
    M,
    G,
    U,
    W,
    k = false,
    B = false,
    J,
    E,
    h = -1,
    L = "",
    H = 0,
    fe = 0,
    de = "",
    O = new Set();
  function Z(e) {
    getById("guide").innerHTML = e;
  }
  function A() {
    clearTimeout(E);
    Z(xe[q]);
  }
  function Me(e, t = 1700) {
    clearTimeout(E);
    Z(e);
    E = setTimeout(A, t);
  }
  function _() {
    getById("level").innerHTML = (n < 0 ? "错题练习" : "第 " + (n + 1) + " 关") + b("down");
    getById("level").setAttribute("aria-label", (n < 0 ? "错题练习" : "第" + (n + 1) + "关") + "，选择关卡");
    getById("score").textContent = N;
    getById("total").textContent = y + " / 6";
    getById("track").innerHTML = '<i class="on"></i>'.repeat(y) + "<i></i>".repeat(6 - y);
    getById("audioSettings").innerHTML = b(l.fx || l.read ? "sound" : "mute");
  }
  function Ee(e) {
    let [t, s, a] = r[e],
      i = g[t];
    const u = {
      s: "笔画图",
      t: i[0],
      l: "听音 " + a,
      e: i[2] + "字里的红色笔画",
    }[s];
    let f;
    if (
      (s === "s" && (f = Y(t)),
      s === "e" && (f = oe(t)),
      s === "l" && (f = b("sound", "soundicon") + '<span class="soundnum">' + a + " 号</span>"),
      s === "t")
    ) {
      const v = i[0].length;
      f = `<small class="${v >= 4 ? "long tiny" : v === 3 ? "long" : ""}">${i[1]}</small><b class="size${v}">${i[0]}</b>`;
    }
    return o(
      "pick",
      f,
      "card deal",
      e,
      `data-kind="${s}" aria-label="第${e + 1}格，${u}" aria-pressed="false"`,
    );
  }
  function ue() {
    let e = 0;
    r.forEach((t) => {
      t && t[1] === "l" && (t[2] = ++e);
    });
    F.innerHTML = r.map((t, s) => `<div class="slot">${t ? Ee(s) : b("stamp", "stamp")}</div>`).join("");
    for (let t of F.querySelectorAll("button"))
      t.addEventListener("animationend", () => t.classList.remove("deal"), {
        once: true,
      });
  }
  function X(e, t) {
    pe();
    clearTimeout(J);
    clearTimeout(E);
    V.pause();
    n = e;
    q = e < 0 ? 0 : Math.floor(e / 6);
    e >= 0 && (l.level = e);
    I();
    w = t || ne[e % 6];
    const s = ["t", "e", "l"];
    let a = 0;
    do
      r = S(
        w.flatMap((i) => [
          [i, "s"],
          [i, s[q]],
        ]),
      );
    while (
      ++a < 60 &&
      r.some((i, u) => {
        var f, v, Q;
        return (
          ((f = r[u + 1]) == null ? undefined : f[0]) === i[0] ||
          ((v = r[u + 3]) == null ? undefined : v[0]) === i[0] ||
          ((Q = r[u + 4]) == null ? undefined : Q[0]) === i[0]
        );
      })
    );
    k = B = false;
    O = new Set();
    d = h = -1;
    y = N = M = G = U = W = 0;
    ue();
    _();
    A();
  }
  function Le() {
    let e = S(l.review).slice(0, 6);
    if (!e.length) {
      P();
      return;
    }
    const t = S(g.map((s, a) => a).filter((s) => !e.includes(s)));
    X(-1, e.concat(t.slice(0, 6 - e.length)));
  }
  function j() {
    h < 0 || (F.querySelectorAll(".mark").forEach((e) => e.classList.remove("mark")), (h = -1));
  }
  function we(e) {
    var s;
    if (k || B) return;
    const t = e >= 0 ? r[e][0] : d >= 0 ? r[d][0] : S(r.filter(Boolean))[0][0];
    if (t !== h) {
      j();
      h = t;
      W++;
      M = 0;
      d >= 0 && r[d][0] !== t && K(-1);
      for (let a = 0; a < r.length; a++)
        ((s = r[a]) == null ? undefined : s[0]) === t && x(a).classList.add("mark");
      T(t, q === 2);
      Z("试试发光的两张卡片吧！");
      clearTimeout(E);
    }
  }
  const x = (e) => {
    var t;
    return (t = F.children[e]) == null ? undefined : t.querySelector("button");
  };
  function K(e) {
    d >= 0 && x(d) && (x(d).classList.remove("pick"), x(d).setAttribute("aria-pressed", "false"));
    d = e;
    e >= 0 && (x(e).classList.add("pick"), x(e).setAttribute("aria-pressed", "true"));
  }
  function Qe(e) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = e.getBoundingClientRect(),
      s = getById("burst");
    for (let a = 0; a < 11; a++) {
      const i = document.createElement("i"),
        u = (a / 11) * 2 * Math.PI,
        f = 43 + Math.random() * 61;
      i.style.cssText = `left:${t.x + t.width / 2 - 6}px;top:${t.y + t.height / 2 - 6}px;--x:${Math.cos(u) * f}px;--y:${Math.sin(u) * f}px;background:${["#fff89b", "#faffff", "#ffc32a", "#ffa285"][a % 4]}`;
      s.append(i);
      setTimeout(() => i.remove(), 760);
    }
  }
  function He(e) {
    if (k || B || !r[e]) return;
    const [t, s] = r[e];
    h >= 0 && h !== t && (j(), A());
    x(e).classList.remove("deal");
    const a = s === "t" || s === "l";
    if ((a && T(t, s === "l"), d === e)) {
      K(-1);
      h < 0 && A();
      return;
    }
    if (d === -1 || r[d][1] === s) {
      K(e);
      a || C("tap");
      h < 0 &&
        (clearTimeout(E),
        Z(
          s === "s"
            ? ["哪张卡片是它的名称？", "哪个字里藏着这一笔？", "听一听，哪张卡读的是它？"][q]
            : "找一找，哪一笔和它配对？",
        ));
      return;
    }
    const i = d,
      u = r[i][0],
      f = r[i][1],
      v = x(i),
      Q = x(e);
    if (((k = true), K(-1), clearTimeout(E), t !== u)) {
      U++;
      M = 0;
      j();
      C("retry");
      for (const p of [t, u]) (O.add(p), l.review.includes(p) || l.review.push(p));
      I();
      Z("再看一眼，试试别的搭配");
      v.classList.add("miss");
      Q.classList.add("miss");
      J = setTimeout(() => {
        for (let p of [v, Q]) p.classList.remove("miss");
        k = false;
        A();
      }, 680);
      return;
    }
    const te = h === t;
    j();
    te || (M++, (G = Math.max(G, M)), O.has(t) || ((l.review = l.review.filter((p) => p !== t)), I()));
    const se = te ? 5 : 10 + 2 * Math.min(Math.max(0, M - 1), 5);
    y++;
    N += se;
    _();
    const he = M > 1 ? M + " 连消！" : "配对成功！";
    Z(`<b>${R(t)}</b> ${he}<span class="bonus">+${se}</span>`);
    !a && ((f !== "l" && f !== "t") || V.paused) && T(t);
    C("star");
    for (const p of [v, Q]) (p.classList.add("clear"), Qe(p));
    J = setTimeout(() => {
      for (const p of [i, e]) ((r[p] = null), (F.children[p].innerHTML = b("stamp", "stamp")));
      y === 6 ? ((B = true), (J = setTimeout(Ce, 500))) : ((k = false), (E = setTimeout(A, 900)));
    }, 410);
  }
  function Ae() {
    if (k || B) return;
    j();
    K(-1);
    let e = r.filter(Boolean),
      t = S(e);
    e.every((s, a) => s === t[a]) && t.push(t.shift());
    r = r.map((s) => (s ? t.shift() : null));
    ue();
    C("sail");
    Me("卡片已洗好，继续配对吧！");
  }
  function pe() {
    c.open && (c.close ? c.close() : c.removeAttribute("open"));
    c.innerHTML = "";
    L = "";
  }
  function z(e, t, s) {
    L = e;
    c.innerHTML = `<div class="titlebar"><h2 id="caption">${t}</h2>${o("exit", "×", "close", "", 'aria-label="关闭"')}</div>${s}`;
    c.open || (c.showModal ? c.showModal() : c.setAttribute("open", ""));
    c.scrollTop = 0;
  }
  function ee() {
    if (L === "note") {
      V.pause();
      de === "book" ? P() : D();
      return;
    }
    if (B && L !== "win") {
      D();
      return;
    }
    if (L === "win") {
      X(n, w);
      return;
    }
    pe();
  }
  function Ce() {
    k = false;
    n >= 0 &&
      ((l.stars[n] = Math.max(me(), l.stars[n])),
      (l.high[n] = Math.max(l.high[n], N)),
      (l.level = n === 17 ? 0 : n + 1),
      I());
    C("crown");
    D();
  }
  const me = () => (U + W === 0 ? 3 : U + W <= 2 ? 2 : 1);
  function D() {
    const e = me();
    z(
      "win",
      n === 17 ? "闯到最后一关啦！" : n === -1 ? "错题练习完成" : "第 " + (n + 1) + " 关完成！",
      `<div class="end">
 <div class="endstars">${re(e)}</div>
 <div class="finalscore">${N} 分</div>
 <p>${e === 3 ? "六对全对，一次提示也没用！" : "已消除 6 对，最高连消 " + G + " 对。"}<br><small>${U} 次配错　·　${W} 次提示${n >= 0 ? "　·　最高 " + l.high[n] + " 分" : ""}</small></p>
 <h3>点笔画名称复习</h3><div class="recap">${w.map((t) => o("recap", R(t), "", t)).join("")}</div>
 <div class="controls">${o("again", "再玩一次", "pill blue")}${n >= 0 && n < 17 ? o("next", "下一关", "pill sun") : o("levels", "选择关卡", "pill sun")}</div>
 ${n !== 17 && n >= 0 ? o("levels", "选择关卡", "textbtn") : ""}
 ${l.review.length ? o("review", "练习易错笔画", "textbtn") : ""}</div>`,
    );
  }
  function ye() {
    z(
      "levels",
      "选择关卡",
      `<div class="grade"><span>已过 ${l.stars.filter(Boolean).length} / 18 关</span><span>★ ${ke()} / 54</span></div>
 ${be
   .map(
     (e, t) =>
       `<h3>${t + 1}. ${e}</h3><div class="levels">${ne
         .map((s, a) => {
           let i = t * 6 + a;
           return o(
             "stage",
             i + 1 + `<span class="stars">${re(l.stars[i])}</span>`,
             i === n ? "active" : "",
             i,
             `aria-label="第 ${i + 1} 关，${l.stars[i]} 星"`,
           );
         })
         .join("")}</div>`,
   )
   .join("")}
 <div class="controls">${o("again", "本关重玩", "pill blue")}${o("learn", "笔画本", "pill berry")}</div>`,
    );
  }
  function P() {
    let e = H === 0 ? g.map((t, s) => s) : H === 1 ? w : l.review;
    z(
      "book",
      "笔画本",
      `<div class="tabs">${["全部 32", "本关 6", "易错 " + l.review.length].map((t, s) => o("list", t, s === H ? "active" : "", s)).join("")}</div>
 ${H === 2 && e.length ? `<p><small>独立配对成功后移出易错本。不足六对时会加入其他笔画。</small></p>${o("review", "开始练习", "listen")}` : ""}
 <div class="notebook">${e.map((t) => o("note", Y(t, false) + R(t) + (l.review.includes(t) ? "<i>●</i>" : ""), "entry", t, `data-size="${R(t).length}"`)).join("")}</div>
 ${e.length ? "" : "<p>目前没有易错笔画，继续加油！</p>"}
 <p><small>点卡片学习写法和例字，橙点表示易错笔画。</small></p>`,
    );
  }
  function ae(e, t) {
    fe = e;
    de = t;
    const [s, a, i, u, f] = g[e];
    z(
      "note",
      s,
      `<section class="noteview">${o("repeat", b("sound") + a, "listen")}
 <div class="line">${Y(e)}<b>→</b>${oe(e)}</div><p>“${i}”的第 <b>${u}</b> 笔是<b>${s}</b>。</p><p>${f}</p>
 <div class="controls">${o("exit", t === "book" ? "回笔画本" : "回成绩单", "pill blue")}${o("repeat", "听一听", "pill sun")}</div></section>`,
    );
    T(e);
  }
  function ve() {
    const e = (t, s, a) =>
      `<div class="setting"><div><b>${s}</b><small>${a}</small></div>${o(t, l[t] ? "开" : "关", "switch", "", `role="switch" aria-label="${s}" aria-checked="${l[t]}"`)}</div>`;
    z(
      "sound",
      "声音设置",
      e("read", "自动点读", "点名称卡或配对成功时读笔画。") +
        e("fx", "游戏音效", "选择、消除和通关时的声音。") +
        `<p><small>听音关的喇叭和笔画本的“听一听”可随时手动播放。</small></p><div class="controls">${o("exit", "继续游戏", "pill green")}</div>`,
    );
  }
  function Ze() {
    z(
      "help",
      "怎么玩？",
      `<div class="tipbox">${Y(0)}<b>＋</b><b>横</b>${b("star", "helpstar")}</div>
 <p><b>点两张配对的卡片</b>，它们就会消失。每关消完 6 对就过关。点击左上角的关卡按钮可选关。</p>
 <p>第 1～6 关，笔画配名称。<br>第 7～12 关，找出例字里红色的那一笔。<br>第 13～18 关，点喇叭听读音，再选笔画。</p>
 <p>再点选中的卡可以取消，点同类卡可以换选。遇到困难可点“提示”或“洗牌”。</p>
 <p><b>怎么得星？</b> 独立配对得 10 分，连消每次多加 2 分，最多 20 分。提示配对得 5 分。配错和提示合计 0 次获三星，1～2 次获两星，其余获一星。</p>
 <p><small>星星、最高分、易错笔画和关卡记录保存在当前浏览器。例字采用 Hanzi Writer Data 的字形，© 1999 Arphic Technology Co., Ltd.，无担保，可按 <a href="./assets/ARPHICPL.TXT" target="_blank" rel="noopener">文鼎公共授权书</a> 再分发。点读为预先合成的语音。</small></p>
 <div class="controls">${o("again", "本关重玩", "pill blue")}${o("exit", "知道啦", "pill green")}</div>`,
    );
  }
  const Xe = {
    pick: He,
    hint: () => we(-1),
    shuffle: Ae,
    levels: ye,
    sound: ve,
    help: Ze,
    exit: ee,
    stage: (e) => X(e),
    again: () => X(n, w),
    next: () => X(n + 1),
    review: Le,
    learn: () => {
      H = 0;
      P();
    },
    list: (e) => {
      H = e;
      P();
    },
    note: (e) => ae(e, "book"),
    recap: (e) => ae(e, "win"),
    repeat: () => T(fe, true),
    fx: () => ie("fx"),
    read: () => ie("read"),
  };
  function ie(e) {
    l[e] = !l[e];
    I();
    e === "fx" ? ($.pause(), C("tap")) : (V.pause(), T(w[0]));
    _();
    ve();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-go]");
    !t || t.disabled || k || (c.open && !c.contains(t)) || Xe[t.dataset.go](Number(t.dataset.n));
  });
  c.addEventListener("cancel", (e) => {
    e.preventDefault();
    L !== "win" && ee();
  });
  c.addEventListener("click", (e) => {
    if (e.target !== c || L === "win") return;
    const t = c.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && ee();
  });
  for (const e of document.querySelectorAll("nav button"))
    e.insertAdjacentHTML("afterbegin", b(e.dataset.go));
  getById("star").innerHTML = b("star");
  window.addEventListener("pagehide", () => {
    V.pause();
    $.pause();
  });
  X(l.level);
})();
