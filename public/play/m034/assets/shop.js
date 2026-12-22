(() => {
  const Z = {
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
    p = (e, s = 20) =>
      `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e === "pause" ? 4 : e === "check" ? 3 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="${Z[e]}"/></svg>`,
    ss = {
      map: '<path d="m3 8 9-4 9 4 9-4 2 22-11 4-9-4-10 4Z" fill="#fff3b2" stroke="#7653a5" stroke-width="2"/><path d="m4 16 10 4 5-4 11 5v4l-9 4-8-4-10 4Z" fill="#73df9c"/><path d="M11 5v21m10 3V9" stroke="#efa54d" stroke-width="1.7"/><path d="M16 10C16-1 31-1 31 10Q30 15 23 21Q16 14 16 10" fill="#ff6e54" stroke="#c93f4b" stroke-width="1.4"/><circle cx="23.5" cy="9" r="3.5" fill="white"/>',
      bolt: '<path d="M16 2h12l-8 12h8L10 32l4-14H6Z" fill="#ffcb2c" stroke="#fb8e19" stroke-width="2" stroke-linejoin="round"/><path d="M17 3h9L12 16H8Z" fill="#fff49c"/><path d="M16 17h8L12 28Z" fill="#ffe864"/>',
      book: '<g transform="rotate(8 16 16)"><rect x="5" y="3" width="24" height="29" rx="4" fill="#c83162"/><rect x="7" y="22" width="22" height="8" rx="3" fill="#fff3d4"/><rect x="5" y="2" width="24" height="24" rx="4" fill="#ff7870"/><path d="M10 3v22m3 2v6l3-2 3 2v-6" fill="#60dbff" stroke="#cf4356" stroke-width="1.4"/><path d="M15 9h9m-9 5h7" stroke="white" stroke-width="2.6" stroke-linecap="round"/></g>',
      star: '<path d="M15.2 3Q17 0 19 3L23 11 32 12Q35 13 33 16L26 22 28 30Q28 34 25 32L17 28 9 32Q6 34 6 30L8 22 1 16Q-1 13 2 12L11 11Z" fill="#ffb515" stroke="#e9880c" stroke-width="1.6"/><path d="M17 3 21 13 31 14 23 20 26 29 17 24 8 29 11 20 3 14 13 13Z" fill="#ffda39"/><path d="M17 3v15L3 14l10-1Z" fill="#fff492"/><path d="m17 18 14-4-8 6 3 9Z" fill="#ffc020"/>',
      lamp: '<path d="M12 24c0-5-6-5-6-12A11 11 0 1 1 28 12C28 19 22 19 22 24Z" fill="#ffdb49" stroke="#ee971b" stroke-width="2"/><path d="M11 12q0-5 5-6" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M15 24v-7l-3-3m7 10v-7l3-3" fill="none" stroke="#f6980f" stroke-width="2"/><rect x="11" y="24" width="12" height="6" rx="2.6" fill="#6874ac"/><rect x="14" y="30" width="6" height="2" rx="1" fill="#55639c"/><path d="M12 27h10" stroke="#c4dcff"/>',
    },
    N = (e, s = 24) =>
      `<svg aria-hidden="true" class="art ${e}" width="${s}" height="${s}" viewBox="0 0 34 34">${ss[e]}</svg>`,
    l = (e, s, t = "", n = "", a = "") =>
      `<button type="button" data-a="${e}" class="${t}" ${n ? 'aria-label="' + n + '"' : ""} ${a}>${s}</button>`,
    ce = p("arrow"),
    ys = p("next", 17);
  const Q = (e, s = 0) =>
      Array.from(
        {
          length: e,
        },
        (t, n) => n + s,
      ),
    me = (e) => {
      e = e.slice();
      for (let s = e.length - 1; s; s--) {
        const t = Math.floor(Math.random() * (s + 1));
        [e[s], e[t]] = [e[t], e[s]];
      }
      return e;
    };
  Z.play = "M7 3v18l14-9Z";
  Z.pen = "m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Z M14 6l4 4";
  Z.plus = "M5 12h14M12 5v14";
  Z.minus = "M5 12h14";
  Z.mix = "M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3";
  Z.swap = "M3 7h17m-5-5 5 5-5 5M21 17H4m5-5-5 5 5 5";
  const Se =
      '<svg class="sack" viewBox="0 0 76 84" aria-hidden="true"><use href="#sack" xlink:href="#sack"/></svg>',
    Re = (e) => "./audio/" + e + ".mp3",
    {
      tasks: ee,
      guide: ts,
      nums: ne,
      labels: ke,
    } = {
      tasks: [
        [8, 5, 0, "7cd4c2e0d875"],
        [9, 4, 0, "e7baada80fb6"],
        [8, 7, 0, "104086aff333"],
        [9, 3, 0, "618640904dc3"],
        [9, 7, 0, "4f9eefa6a666"],
        [6, 6, 0, "60e6aa51287b"],
        [5, 9, 0, "1ce55a4c1f72"],
        [4, 8, 0, "3cfe25403668"],
        [7, 6, 0, "8c007819d0af"],
        [7, 9, 0, "104f88f421d9"],
        [16, 4, 0, "7bc4032d1a07"],
        [14, 6, 0, "c29f6eab63cb"],
        [43, 7, 0, "fc33663d2a94"],
        [46, 24, 0, "edd5ac2c2a0f"],
        [35, 15, 0, "f0d777af6bf6"],
        [24, 9, 0, "0995a529cb3c"],
        [36, 6, 0, "7a45c1d2e5ac"],
        [55, 6, 0, "bf7dddd3154f"],
        [57, 7, 0, "80ca65a5f9b7"],
        [79, 4, 0, "518b77863cd8"],
        [37, 16, 0, "892a6e381e95"],
        [15, 17, 0, "b5b22804f63f"],
        [18, 13, 0, "480f2d38a87d"],
        [45, 29, 0, "02bbf25f6aba"],
        [49, 26, 0, "950ad6fdad67"],
        [38, 37, 0, "48be10b00d25"],
        [29, 49, 0, "ee05ce8bbe5f"],
        [35, 48, 0, "5331a8500207"],
        [29, 57, 0, "87c69a07974f"],
        [48, 43, 0, "daeeef37f353"],
        [13, 7, 1, "ee851bbb46ae"],
        [12, 5, 1, "f494013811dd"],
        [11, 4, 1, "2f131e2f94ae"],
        [13, 8, 1, "03304a0ef811"],
        [16, 8, 1, "bb692e0af574"],
        [17, 8, 1, "59714ca6092f"],
        [16, 9, 1, "dbbfcfa7bc9a"],
        [11, 9, 1, "9d01b6288de3"],
        [17, 9, 1, "239fdd2cab84"],
        [13, 9, 1, "af26f7d4a5ab"],
        [40, 5, 1, "3e0cf0fb11df"],
        [70, 6, 1, "a2d05d916d3d"],
        [80, 7, 1, "78ff0a880f65"],
        [70, 7, 1, "bb11fd4407d8"],
        [60, 41, 1, "c6ed83534921"],
        [21, 2, 1, "025648144e43"],
        [26, 7, 1, "32edc2983e46"],
        [34, 5, 1, "04e2b3c034b8"],
        [53, 4, 1, "decbfa4aea7f"],
        [81, 8, 1, "ed09027fceaf"],
        [46, 18, 1, "3957f93e3242"],
        [72, 18, 1, "7655c9973580"],
        [82, 34, 1, "8d70ef66c337"],
        [56, 28, 1, "d0e1219b7bb4"],
        [96, 48, 1, "027c56acff09"],
        [81, 76, 1, "c981dba1bd7a"],
        [74, 68, 1, "22d396b9ce23"],
        [92, 67, 1, "035b0bf214b3"],
        [95, 69, 1, "ffa5d82c2e4b"],
        [60, 59, 1, "cb5d8a638065"],
        [3, 7, 0, "46a17553d139"],
        [8, 6, 1, "447f53e6cae4"],
        [5, 4, 0, "cd8d0d0dfb0a"],
        [10, 3, 1, "1b1365d7d26a"],
        [4, 2, 0, "446c8f2a33ce"],
        [12, 4, 0, "e31d3c0dc858"],
        [18, 9, 1, "510269c8582c"],
        [9, 6, 0, "2d88ff168ad4"],
        [19, 6, 1, "7ce05cd59be4"],
        [3, 9, 0, "e91d19e2e554"],
        [21, 8, 1, "4d65894f87c5"],
        [54, 4, 0, "669de30d080c"],
        [44, 1, 1, "8e336d5fedde"],
        [84, 8, 0, "032cd1b42202"],
        [34, 4, 1, "3b07c26ecf85"],
        [27, 50, 0, "442596c728bd"],
        [50, 20, 1, "bcddf99f4985"],
        [87, 5, 0, "c96a0cd9ee33"],
        [54, 30, 1, "ae105118b344"],
        [33, 40, 0, "563daa5e6e17"],
        [46, 22, 0, "355f3176f524"],
        [90, 88, 1, "4d5afef95b27"],
        [49, 42, 1, "5d7091af2a60"],
        [34, 57, 0, "b452db83279e"],
        [58, 31, 1, "520d01e9d499"],
        [89, 3, 0, "4ed0f3dc40cc"],
        [84, 20, 1, "50289ed7d965"],
        [42, 25, 0, "b50eb56aecfc"],
        [16, 7, 1, "f03a12a094d4"],
        [74, 9, 0, "1d2f479569af"],
      ],
      nums: [
        "abd52b690242",
        "290432f30d4b",
        "2184ebed3ad1",
        "92463573a7f4",
        "ae5327381931",
        "5993bfa2aaca",
        "9add2310f186",
        "f5ca0e71ad7d",
        "a18f7b66dd59",
        "da77e29d9a5a",
        "172bb33730a4",
        "5f21f94748f9",
        "c757c1ee0313",
        "495d7ee0a999",
        "da5988dd10fe",
        "69ca7480843d",
        "2eb5f96d7d58",
        "9d3c525af7bd",
        "2b862f533a4b",
        "4eb63d65e6fa",
        "af0d25556275",
        "bd8fc3b148df",
        "44c248abed0c",
        "6bf01fc79b0e",
        "cda3c6aba78e",
        "9f352eb645b7",
        "99db6636bdc3",
        "83d9a867664a",
        "d71b105dec24",
        "7cee92a67031",
        "0b1f7e83cf71",
        "c3e727edd384",
        "7c6b46bf0874",
        "9dd7bf7f4e62",
        "9ebd374b6bcf",
        "642bb2e1977c",
        "5061bb083404",
        "cab188e94647",
        "d55f5a5995fa",
        "f17a99bd63a6",
        "4f22be2ba81c",
        "92c80f45a232",
        "d783956919f7",
        "2de480fe4acb",
        "11e6547ea066",
        "47cd853bade3",
        "bc5948011a67",
        "d00c0504a0b0",
        "fd0d92fb8a26",
        "242d9c0cb10b",
        "81ece5abe437",
        "dfdfa4d0f606",
        "7259f8359917",
        "e1beafd26d87",
        "618816d7aeb8",
        "0d1991ce66dd",
        "a9f752dbcca9",
        "86aa5a018e4d",
        "b5e0e106f53a",
        "780bfafe0793",
        "752f3e991a10",
        "c94e582f437d",
        "4981de01d08e",
        "d8f19f39b14e",
        "2f5de28d1ff1",
        "a4581335ffde",
        "f9276ed9d424",
        "7a186df24189",
        "fb8a2bc4e18e",
        "5c521811919b",
        "d73b231b3c82",
        "667bb7758b5d",
        "89fbc3557008",
        "a6a31c248e71",
        "92edac237cd2",
        "a8579f777e00",
        "b8614e32f7df",
        "99e9951f199b",
        "8d3185488f6a",
        "7c42e561ff8c",
        "19846938adae",
        "291974b0bb0a",
        "61d3b9153438",
        "0659a94b50c5",
        "c60e5f489d47",
        "3770bf1bcbd3",
        "4ffc9e15756c",
        "891b2e5e1dac",
        "acce6b826c79",
        "df6163c49824",
        "7f2c9d217f74",
        "13e6d0f4f734",
        "be0a7166c750",
        "e9e821d39074",
        "23366552b19c",
        "a57509d8c6e4",
        "253fb02d1bf7",
        "ba13dd5bce51",
        "a9dbd0d822a5",
        "8dca673de030",
        "27876aae3c25",
        "19af7811a665",
        "2c65056c682e",
      ],
      guide: {
        intro: "2495d051674d",
        pack: "6187aa165944",
        open: "e0955cf0c089",
        checkplus: "54910b699f55",
        checkminus: "e75237bca81c",
        plusone: "b21ad75e0518",
        minusone: "a1fd8aee8b88",
        unitplus: "e900373277c6",
        unitminus: "ae1f875bd518",
        pluszero: "e72378994996",
        plusten: "1b740bc86211",
        minusten: "e707b1ad94b4",
        normalplus: "8222541497a5",
        normalminus: "7eb46a1fa2e5",
        nobag: "0db562685150",
        whyplus: "fe332354a9a0",
        whyminus: "95cc4ea81989",
        whynormal: "d0b2f05da1ec",
      },
      labels: [
        "凑十装袋",
        "一位数相加",
        "整包装好",
        "跨过整十",
        "两位数相加",
        "进位小能手",
        "拆袋减一减",
        "十几减几",
        "整十拆袋",
        "两位减一位",
        "两位数相减",
        "退位小能手",
        "谁要换袋",
        "二十以内",
        "个位比一比",
        "整十与跨十",
        "混合练习",
        "糖果店长",
      ],
    },
    u = (e) => document.querySelector(e),
    le = (e) => Array.from(document.querySelectorAll(e)),
    J = u("#card"),
    G = u("#modal"),
    we = u("#shade"),
    L = u("#voice"),
    D = u("#fx"),
    je = ["进位加法", "退位减法", "混合挑战"],
    We = "sugar.ten.v1",
    Ye = () => ({
      level: 0,
      where: [0, 6, 12],
      best: {},
      runs: {},
      errors: [],
      sound: true,
    });
  let r = Ye(),
    m = null,
    S = "",
    X,
    Te,
    ze = false,
    g = false,
    ve = 0,
    xe = [28, 15, 0],
    ie = "",
    ae,
    re = 0;
  try {
    const e = JSON.parse(localStorage.getItem(We));
    e && e.runs && e.best && e.where.length === 3 && ke[e.level] && Array.isArray(e.errors) && (r = e);
  } catch {}
  function U(e) {
    clearTimeout(Te);
    u("#notice").textContent = e;
    u("#notice").classList.add("shown");
    Te = setTimeout(() => u("#notice").classList.remove("shown"), 1800);
  }
  function ge() {
    try {
      localStorage.setItem(
        We,
        JSON.stringify(r, (e, s) =>
          e === "card" && g && s === y()
            ? {
                ...s,
                phase: 0,
                miss: [],
              }
            : s,
        ),
      );
    } catch {
      ze || ((ze = true), U("暂时无法保存进度，仍然可以练习"));
    }
  }
  function oe() {
    le(".speak").forEach((e) => {
      const s = e.dataset.a === "say-" + ie && !L.paused;
      s !== e.classList.contains("playing") &&
        (e.classList.toggle("playing", s),
        e.setAttribute("aria-pressed", String(s)),
        (e.querySelector(".speaker").innerHTML = p(s ? "pause" : "audio", 21)));
    });
  }
  function x() {
    ++re;
    L.onerror = L.onended = null;
    ie = "";
    L.pause();
    D.pause();
    ae && (ae(), (ae = null));
    oe();
  }
  function ns(e) {
    if (e.startsWith("q")) {
      const [s, t, n] = e.slice(1).split("_").map(Number),
        a = ee.find((i) => i[0] === s && i[1] === t && i[2] === n);
      return a ? [a[3]] : [ne[s], ne[100 + n], ne[t], ne[102]];
    }
    return [ts[e]];
  }
  function be(e, s = false) {
    if (!s && e === ie && !L.paused) {
      x();
      return;
    }
    x();
    const t = ns(e),
      n = re;
    ie = e;
    return new Promise((a) => {
      ae = a;
      const i = () => {
          re === n && (x(), s || U("请再点一下喇叭"));
        },
        o = () => {
          if (re === n) {
            if (!t.length) {
              x();
              return;
            }
            L.src = Re(t.shift());
            L.onended = o;
            L.onerror = i;
            L.play()
              .then(oe)
              .catch((d) => {
                d.name !== "AbortError" && i();
              });
            oe();
          }
        };
      o();
    });
  }
  function I(e) {
    !r.sound || !L.paused || (D.pause(), (D.src = Re(e)), (D.volume = 0.46), D.play().catch(() => {}));
  }
  const E = (e, s = "", t = "", n = "听讲解") =>
      l("say-" + e, '<span class="speaker">' + p("audio", 21) + "</span>" + s, "speak " + t, n),
    W = (e) => new Promise((s) => setTimeout(s, e));
  function A() {
    g = false;
    ve++;
    x();
  }
  const B = () => m || r.runs[r.level],
    T = () => B().marks.length,
    z = () => T() === B().ids.length,
    q = () => B().ids[T()],
    y = () => B().card,
    C = () => !!(m != null && m.free),
    ye = (e) => "第 " + (e + 1) + " 关",
    Me = () => Math.floor(r.level / 6),
    de = (e) => ({
      ids: e,
      marks: [],
      card: null,
    }),
    Ge = (e) => Object.prototype.hasOwnProperty.call(r.best, e),
    Ie = () => Object.keys(r.best).length,
    as = () => Object.values(r.best).reduce((e, s) => e + s, 0);
  function ue([e, s, t]) {
    const n = e % 10,
      a = s % 10,
      i = Math.floor(e / 10),
      o = Math.floor(s / 10),
      d = t ? "−" : "+",
      c = t ? e - s : e + s,
      f = t ? n < a : n + a >= 10,
      h = c % 10,
      b = Math.floor(c / 10),
      v = t && f ? n + 10 : n,
      k = t && f ? i - 1 : i,
      K = t ? v - a : n + a,
      V = e + " " + d + " " + s,
      fe = v + " " + d + " " + a,
      he = k + " " + d + " " + o + (!t && f ? " + 1" : "");
    return {
      a: e,
      c: s,
      x: n,
      y: a,
      A: i,
      B: o,
      s: d,
      neg: t,
      value: c,
      d: h,
      t: b,
      change: f,
      unit: v,
      ten: k,
      oneSum: K,
      eq: V,
      stepU: fe,
      stepT: he,
      audio: "q" + e + "_" + s + "_" + t,
    };
  }
  const $ = () => ue(C() ? m.task : ee[q()]),
    se = () => !!m || Me() === 2;
  function Ne(e, s) {
    const t = me([...new Set([s, e - 1, e + 1, e - 2, e + 2].filter((n) => n !== e && n >= 0 && n <= 9))]);
    return me([e, t[0], t[1]]);
  }
  function rs(e) {
    return {
      phase: 0,
      wrong: false,
      miss: [],
      sets: [[1, 0], Ne(e.d, Math.abs(e.x - e.y)), Ne(e.t, e.A + (e.neg ? -e.B : e.B))],
    };
  }
  function Ee() {
    u("#left").innerHTML =
      l("levels", N("map") + "关卡", "nav") +
      l(
        "errors",
        N("book") + "错题本" + (r.errors.length ? '<i class="badge">' + r.errors.length + "</i>" : ""),
        "nav",
      );
    u("#right").innerHTML =
      l("custom", p("pen", 18) + "出题", "nav make", "自由出题") +
      l(
        "sound",
        p(r.sound ? "audio" : "mute", 22),
        "nav round",
        r.sound ? "关闭音效" : "打开音效",
        'aria-pressed="' + r.sound + '"',
      ) +
      l("help", p("help", 22), "nav round", "玩法说明");
  }
  function Pe() {
    return m
      ? '<div class="modes special">' +
          l("back", p("prev", 17) + "回闯关", "return") +
          "<strong>" +
          (C() ? "自由出题" : "错题重练") +
          "</strong>" +
          l(C() ? "custom" : "errors", C() ? "换题" : "错题本", "return") +
          "</div>"
      : '<div class="modes">' +
          je
            .map((e, s) =>
              l(
                "mode-" + s,
                p(["plus", "minus", "mix"][s], 23) + e,
                "mode m" + s,
                "",
                'aria-pressed="' + (Me() === s) + '"',
              ),
            )
            .join("") +
          "</div>";
  }
  function is(e, s) {
    const t = B(),
      n = '<span class="page">' + (T() + 1) + "<small> / " + t.ids.length + "</small></span>";
    return (
      '<div class="topLine"><div class="where">' +
      (C()
        ? '<span class="levelTag">试一试</span>'
        : m
          ? '<span class="levelTag">重练 ' + n + "</span>"
          : l("levels", ye(r.level) + p("down", 15), "levelTag", "选择关卡，" + ye(r.level)) +
            '<div class="count">' +
            n +
            '<div class="dots">' +
            t.ids
              .map(
                (i, o) =>
                  '<i class="' +
                  (o < T() || (o === T() && s === 3) ? "past" : o === T() ? "now" : "") +
                  '"></i>',
              )
              .join("") +
            "</div></div>") +
      '</div><div class="formula">' +
      E(e.audio, "", "readQ", "听算式，" + e.eq) +
      "<strong>" +
      e.a +
      "</strong><em>" +
      e.s +
      "</em><strong>" +
      e.c +
      '</strong><em>=</em><output class="' +
      (s === 3 ? "right" : "") +
      '">' +
      (s === 3 ? e.value : "?") +
      '</output></div><div class="tools">' +
      l("reset", p("undo", 19) + "<span>重摆</span>", "reset", "重新摆放") +
      l("demo", p(g ? "pause" : "play", 16) + (g ? "停止" : "演示"), "demo") +
      "</div></div>"
    );
  }
  function os(e, s) {
    let t = "",
      n = "";
    const a = s && e.change && e.neg;
    s &&
      e.change &&
      (e.neg ? ((t = "<sup>" + e.ten + "</sup>"), (n = "<sup>" + e.unit + "</sup>")) : (t = "<sub>1</sub>"));
    const i = (d, c) =>
        '<div class="digit ' + (c ? "current" : d !== "" ? "filled" : "") + '">' + (c ? "?" : d) + "</div>",
      o = s === 3 ? (e.t === 0 ? "" : e.t) : "";
    return (
      '<section class="paper" aria-label="同步竖式">' +
      l("reset", p("undo", 15), "paperReset", "重新摆放") +
      '<div class="written"><div></div><small>十位</small><small>个位</small><i></i><div class="tens">' +
      t +
      '<span class="' +
      (a ? "crossed" : "") +
      '">' +
      (e.A || "") +
      '</span></div><div class="units">' +
      n +
      '<span class="' +
      (a ? "crossed" : "") +
      '">' +
      e.x +
      "</span></div><em>" +
      e.s +
      "</em><div>" +
      (e.B || "") +
      "</div><div>" +
      e.y +
      "</div><hr><i></i>" +
      i(o, s === 2) +
      i(s >= 2 ? e.d : "", s === 1) +
      "</div></section>"
    );
  }
  function cs(e, s) {
    const { neg: t, A: n, B: a, change: i, x: o, y: d, t: c, d: f } = e,
      h = t ? (s === 3 ? c : n - Number(s > 0 && i)) : n + a + Number(s > 0 && i),
      b = t ? (s === 0 ? o : s === 1 ? e.unit : f) : s === 0 ? o + d : f;
    return {
      bags: h,
      pieces: b,
      offB: t && s === 2 ? a : 0,
      offU: t && s === 1 ? d : 0,
    };
  }
  const Qe = '<span class="cross">' + p("close", 24) + "</span>";
  function ls(e, s) {
    const { neg: t, A: n, B: a, x: i, y: o, change: d } = e,
      { bags: c, pieces: f, offB: h, offU: b } = cs(e, s),
      v = s === 0 && !se() && !g,
      k = s > 0 && d,
      K = Q(c)
        .map((w) => {
          const R = w >= c - h,
            j = k && !t && w === c - 1;
          return (
            '<div class="bundle' +
            (R ? " removed" : "") +
            (j ? " added" : "") +
            (v && t && w === c - 1 ? " pickBag" : "") +
            '" data-b="' +
            w +
            '">' +
            Se +
            (R ? Qe : "") +
            "</div>"
          );
        })
        .join(""),
      V = Q(f).map((w) => {
        const R = t ? k && w >= i : k || w >= i,
          j = w >= f - b;
        return (
          '<i class="bead' +
          (R ? " honey" : "") +
          (j ? " removed" : "") +
          '" data-u="' +
          w +
          '"><i></i>' +
          (j ? Qe : "") +
          "</i>"
        );
      }),
      fe = h ? c + " − " + h + " 袋" : !t && !s && a ? n + " + " + a + " 袋" : c + " 袋",
      he = b ? f + " − " + b + " 颗" : !t && !s ? i + " + " + o + " 颗" : f + " 颗",
      O = (w) => '<div class="rack">' + w.join("") + "</div>",
      $e = f > 10 || (f === 10 && v && !t),
      _e =
        t && k && s === 1
          ? (i ? O(V.slice(0, i)) : "") + '<div class="firstTen">' + O(V.slice(i)) + "</div>"
          : $e
            ? '<div class="firstTen">' + O(V.slice(0, 10)) + "</div>" + (f > 10 ? O(V.slice(10)) : "")
            : O(V),
      Le = c <= 1 ? 1 : c <= 4 ? 2 : 3,
      es =
        c === 0
          ? '<div class="emptybag">' + Se + "<small>" + (s === 0 ? "10 颗装 1 袋" : "0 袋") + "</small></div>"
          : '<div class="bags" style="--n:' + Le + ";--rows:" + Math.ceil(c / Le) + '">' + K + "</div>",
      Ce = (w, R, j, Be) => {
        const Ke =
            '<span class="cap"><b>' +
            (w ? "十位" : "个位") +
            "</b><strong>" +
            j +
            '</strong></span><span class="box">' +
            R +
            "</span>",
          Ve = "panel " + (w ? "packs" : "candy") + (Be ? " tappable" : "");
        return Be
          ? l("exchange", Ke, Ve, w ? "点糖袋，拆开一袋" : "点散糖，装成一袋")
          : '<div class="' + Ve + '">' + Ke + "</div>";
      };
    return (
      '<section class="trays" aria-label="糖果计数板">' +
      Ce(true, es, fe, v && t) +
      Ce(
        false,
        f
          ? '<div class="sweets row' + Math.ceil(f / 5) + '">' + _e + "</div>"
          : '<div class="nothing">0 <small>颗</small></div>',
        he,
        v && !t,
      ) +
      "</section>"
    );
  }
  function _(e, s) {
    const { x: t, y: n, neg: a, d: i, t: o, change: d } = e,
      c = a ? "退位" : "进位";
    return s
      ? s === 1
        ? [
            a ? (d ? "minusone" : "unitminus") : d ? (i ? "plusone" : "pluszero") : "unitplus",
            "个位写几？",
            e.stepU + (!a && d ? " = " + e.oneSum : " = ?"),
          ]
        : s === 2
          ? [
              o ? (a ? (d ? "minusten" : "normalminus") : d ? "plusten" : "normalplus") : "nobag",
              "十位写几？",
              e.stepT + " = ?",
            ]
          : [
              d ? (a ? "whyminus" : "whyplus") : "whynormal",
              g ? "演示完成" : "算对啦！",
              o
                ? a
                  ? d
                    ? "退 1 当 10，十位少了 1"
                    : "个位够减，不退位"
                  : d
                    ? "个位满十，十位多了 1"
                    : "个位不满十，不进位"
                : "十位是 0，得数只写个位",
            ]
      : se()
        ? [
            a ? "checkminus" : "checkplus",
            a ? "个位够减吗？" : "个位满十吗？",
            t + " " + e.s + " " + n + "，要不要" + c + "？",
          ]
        : a
          ? ["open", "不够减，十位退 1", "拆开 1 袋，换成 10 颗"]
          : ["pack", "满十，向十位进 1", "把 10 颗糖装成 1 袋"];
  }
  function ds(e, s) {
    const t = y(),
      [n, a, i] = _(e, s),
      o = g ? "disabled" : "",
      d = t.miss.length > 0,
      c = d ? (s === 0 ? "再看看个位" : s === 1 ? "数一数剩下的散糖" : "看清十位的变化") : a,
      f = E(
        n,
        "<span><b>" + c + "</b><small>" + i + "</small></span>",
        "prompt" + (d ? " retry" : ""),
        "听讲解，" + c + "，" + i,
      );
    let h = "";
    if (g) h = '<div class="watch">' + p("play", 19) + " 跟着小兔一起算</div>";
    else if (!s && !se())
      h = l("exchange", p("swap", 22) + (e.neg ? "拆 1 袋，退 1" : "装 1 袋，进 1"), "primary exchange");
    else if (s === 3) {
      const b = C() ? "换一道题" : T() === B().ids.length - 1 ? "看成绩" : "下一题";
      h = l(C() ? "custom" : "next", b + ce, "primary forward");
    } else
      h =
        '<div class="options ' +
        (s ? "" : "decide") +
        '">' +
        t.sets[s]
          .map((b, v) => {
            const k = t.miss.includes(b),
              K = s ? String(b) : (b ? "要" : "不") + (e.neg ? "退位" : "进位");
            return l(
              "pick-" + b,
              K + (k ? p("close", 16) : ""),
              "opt opt" + v + (k ? " bad" : ""),
              "选择" + K,
              k ? "disabled" : o,
            );
          })
          .join("") +
        "</div>";
    return '<section class="advice">' + f + '<div class="controls">' + h + "</div></section>";
  }
  function M() {
    if ((Ee(), B() || (r.runs[r.level] = de(Q(5, r.level * 5))), z())) {
      hs();
      ge();
      return;
    }
    const e = $();
    y() || (B().card = rs(e));
    const s = y().phase;
    J.className = "board ph" + s;
    J.innerHTML = Pe() + is(e, s) + '<div class="play">' + ls(e, s) + os(e, s) + ds(e, s) + "</div>";
    oe();
    ge();
  }
  const te = () => J.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  function us(e) {
    if (!te() || !e.change) return null;
    const s = u(".trays").getBoundingClientRect();
    return e.neg
      ? {
          bag: u(".bundle:last-child").getBoundingClientRect(),
          board: s,
        }
      : {
          items: le(".bead")
            .slice(0, 10)
            .map((t) => [t.getBoundingClientRect(), t.classList.contains("honey")]),
          board: s,
        };
  }
  function ps(e, s) {
    if (!s || !te()) return;
    const t = u(".trays"),
      n = (o) => ({
        x: o.x + o.width / 2,
        y: o.y + o.height / 2,
      }),
      a = n(e.neg ? s.bag : u(".bundle:last-child").getBoundingClientRect()),
      i = (o, d, c) => {
        const f = n(o),
          h = e.neg ? a : f,
          b = e.neg ? f : a,
          v = document.createElement("i");
        v.className = "bead fly" + (d ? " honey" : "");
        v.innerHTML = "<i></i>";
        v.style.cssText =
          "left:" +
          (h.x - s.board.x - o.width / 2) +
          "px;top:" +
          (h.y - s.board.y - o.height / 2) +
          "px;width:" +
          o.width +
          "px;height:" +
          o.height +
          "px";
        t.append(v);
        const k = b.x - h.x,
          K = b.y - h.y,
          V = v.animate(
            [
              {
                transform: "scale(" + (e.neg ? 0.35 : 1) + ")",
              },
              {
                transform: "translate(" + k * 0.52 + "px," + (K * 0.5 - 25) + "px)",
                offset: 0.47,
              },
              {
                transform: "translate(" + k + "px," + K + "px) scale(" + (e.neg ? 1 : 0.2) + ")",
              },
            ],
            {
              duration: 435,
              delay: c * 28,
              easing: "ease-in-out",
              fill: "backwards",
            },
          );
        V.onfinish = () => v.remove();
      };
    e.neg
      ? le(".bead")
          .slice(e.x)
          .forEach((o, d) => {
            i(o.getBoundingClientRect(), true, d);
            o.animate(
              [
                {
                  opacity: 0,
                },
                {
                  opacity: 1,
                },
              ],
              {
                duration: 100,
                delay: 430 + d * 28,
                fill: "backwards",
              },
            );
          })
      : (s.items.forEach(([o, d], c) => i(o, d, c)),
        u(".bundle:last-child").animate(
          [
            {
              transform: "scale(.1)",
              opacity: 0.2,
            },
            {
              transform: "scale(1.2)",
            },
            {
              transform: "scale(1)",
            },
          ],
          {
            duration: 450,
            delay: 350,
            fill: "backwards",
          },
        ));
  }
  function pe(e = false) {
    const s = $(),
      t = y(),
      n = t.phase,
      a = n === 0 ? us(s) : null;
    x();
    t.phase++;
    t.miss = [];
    t.phase === 3 && !e && !C() && (m || !t.wrong) && (r.errors = r.errors.filter((i) => i !== q()));
    M();
    n || ps(s, a);
    e || I(n === 2 ? "right" : n === 0 ? "go" : "pop");
    !e &&
      n === 2 &&
      te() &&
      u("output").animate(
        [
          {
            transform: "scale(.6)",
          },
          {
            transform: "scale(1.24)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 390,
        },
      );
    u("#live").textContent = _(s, t.phase).slice(1).join("，");
  }
  function He(e) {
    var i;
    if (z() || g || S) return;
    const s = y(),
      t = s.phase,
      n = $();
    if (t === 3 || s.miss.includes(e) || !s.sets[t].includes(e)) return;
    const a = t === 0 ? Number(n.change) : t === 1 ? n.d : n.t;
    if (e === a) {
      pe();
      return;
    }
    x();
    s.miss.push(e);
    s.wrong = true;
    !C() && !r.errors.includes(q()) && r.errors.push(q());
    M();
    I("again");
    u("#live").textContent = "再试试";
    te() &&
      ((i = u(".opt.bad:last-of-type, .opt.bad")) == null ||
        i.animate(
          [0, 5, -5, 3, 0].map((o) => ({
            transform: "translateX(" + o + "px)",
          })),
          {
            duration: 300,
          },
        ));
  }
  function Fe() {
    A();
    const e = y();
    e.phase = 0;
    e.miss = [];
    M();
  }
  async function fs() {
    if (g) {
      P();
      return;
    }
    Fe();
    g = true;
    const e = ve,
      s = () => ve === e && g;
    M();
    for (let t = 0; t < 3; t++) {
      if (!s()) return;
      const n = $(),
        a = t === 0 && n.change ? (n.neg ? "open" : "pack") : _(n, t)[0];
      if (
        (r.sound ? await Promise.race([be(a, true), W(9500)]) : await W(1530),
        !s() ||
          (te() &&
            u(".prompt").animate(
              [
                {
                  transform: "scale(1)",
                },
                {
                  transform: "scale(1.04)",
                },
                {
                  transform: "scale(1)",
                },
              ],
              {
                duration: 350,
              },
            ),
          await W(260),
          !s()))
      )
        return;
      pe(true);
      await W(910);
    }
    if (s()) {
      const t = $();
      if ((r.sound ? await Promise.race([be(_(t, 3)[0], true), W(8100)]) : await W(1200), !s())) return;
      A();
      y().phase = 0;
      y().miss = [];
      M();
      U("轮到你啦，自己试一试");
    }
  }
  function P() {
    g && (A(), y() && ((y().phase = 0), (y().miss = [])), M());
  }
  function Oe() {
    if (z() || C() || g || y().phase !== 3) return;
    A();
    const e = B();
    e.marks.push({
      k: q(),
      right: !y().wrong,
    });
    e.card = null;
    z() && !m && (r.best[r.level] = Math.max(r.best[r.level] || 0, e.marks.filter((s) => s.right).length));
    M();
    I(z() ? "finish" : "pop");
    window.scrollTo(0, 0);
  }
  function Y(e, s = false) {
    P();
    A();
    F();
    m = null;
    r.level = e;
    r.where[Me()] = e;
    s && (r.runs[e] = de(me(Q(5, e * 5))));
    M();
    window.scrollTo(0, 0);
    I("pop");
  }
  function Ze(e) {
    const s = Number.isInteger(e) ? [e] : r.errors.slice(0, 5);
    if (!s.length) {
      Je();
      return;
    }
    A();
    F();
    m = de(s);
    M();
    window.scrollTo(0, 0);
  }
  function hs() {
    const e = B(),
      s = e.ids.length,
      t = e.marks.filter((c) => c.right).length,
      n = Ie() === 18,
      a = m ? "重练完成！" : n ? "全部通关啦！" : t === 5 ? "满星过关！" : "过关啦！",
      i = m ? "错题本还有 " + r.errors.length + " 题" : ye(r.level) + " · " + ke[r.level],
      o = Q(18)
        .map((c) => (c + r.level + 1) % 18)
        .find((c) => !Ge(c)),
      d = m
        ? l("back", "回到闯关", "secondary") + (r.errors.length ? l("review", "继续重练", "primary") : "")
        : l("again", p("undo", 18) + "再玩一次", "secondary") +
          l(n ? "levels" : "go-" + o, (n ? "查看关卡" : "下一关") + ce, "primary");
    J.className = "board result";
    J.innerHTML =
      Pe() +
      '<div class="award">' +
      Q(s)
        .map((c) => (c < t ? N("star", 40) : p("star", 33)))
        .join("") +
      "</div><h2>" +
      a +
      "</h2><p>" +
      i +
      '</p><div class="scoreboard"><div><b>' +
      s +
      "</b>完成题数</div><div><b>" +
      t +
      "</b>一次答对</div><div><b>" +
      (s - t) +
      '</b>再试答对</div></div><div class="actions">' +
      d +
      '</div><h3>本轮回顾</h3><div class="rows">' +
      e.marks.map((c) => Xe(c.k, c.right)).join("") +
      "</div>";
  }
  function H(e, s, t) {
    S || (X = document.activeElement);
    P();
    x();
    S = e;
    G.innerHTML =
      '<div class="heading"><h2 id="heading">' +
      s +
      "</h2>" +
      l("close", p("close"), "round close", "关闭") +
      "</div>" +
      t;
    we.hidden = false;
    document.body.classList.add("lock");
    G.scrollTop = 0;
    G.focus({
      preventScroll: true,
    });
  }
  function F() {
    S &&
      (x(),
      (S = ""),
      (we.hidden = true),
      (G.innerHTML = ""),
      document.body.classList.remove("lock"),
      X != null &&
        X.isConnected &&
        X.focus({
          preventScroll: true,
        }));
  }
  function De() {
    const e = je
      .map(
        (s, t) =>
          "<h3>" +
          p(["plus", "minus", "mix"][t], 18) +
          s +
          '</h3><div class="levels">' +
          Q(6, t * 6)
            .map((n) => {
              const a = r.runs[n];
              return l(
                "go-" + n,
                "<b>" +
                  String(n + 1).padStart(2, "0") +
                  "</b><span>" +
                  ke[n] +
                  "</span><small>" +
                  (Ge(n)
                    ? N("star", 16) + r.best[n] + " / 5"
                    : a
                      ? "第 " + (a.marks.length + 1) + " 题"
                      : "5 道题") +
                  "</small>",
                "level" + (r.level === n && !m ? " selected" : ""),
              );
            })
            .join("") +
          "</div>",
      )
      .join("");
    H(
      "levels",
      "选择关卡",
      '<div class="overview">完成 ' +
        Ie() +
        " / 18 关<b>" +
        N("star", 23) +
        " " +
        as() +
        " / 90</b></div>" +
        e +
        '<div class="actions">' +
        (m ? l("back", "回到闯关", "secondary") : l("restart", p("undo", 17) + "重玩本关", "secondary")) +
        l("close", "继续游戏", "primary") +
        "</div>",
    );
  }
  function Xe(e, s = false) {
    const t = ue(ee[e]);
    return (
      '<div class="row">' +
      l(
        "inspect-" + e,
        (s ? p("check", 18) : N("lamp", 21)) + "<b>" + t.eq + " = " + t.value + "</b>" + p("next", 18),
        "detail",
      ) +
      E(t.audio, "", "", "听算式") +
      "</div>"
    );
  }
  function Je() {
    H(
      "errors",
      "错题本",
      r.errors.length
        ? '<div class="overview">待练 ' +
            r.errors.length +
            " 题" +
            l("review", "开始重练" + ce, "primary small") +
            "</div><p>点算式查看步骤，每次可重练 5 题。重练答对后移出。</p>" +
            r.errors.map((e) => Xe(e)).join("")
        : '<div class="empty">' +
            N("book", 74) +
            "<h3>错题本是空的</h3><p>闯关时答错的题会自动收在这里。</p>" +
            l("close", "继续游戏", "primary") +
            "</div>",
    );
  }
  function ms(e) {
    const s = ue(ee[e]),
      t = S === "errors",
      a = [
        s.change
          ? s.neg
            ? "个位不够减，从十位退 1，个位变成 " + s.unit + "。"
            : "个位满十，向十位进 1。"
          : "个位直接计算，不用" + (s.neg ? "退位" : "进位") + "。",
        "个位　" + s.stepU + " = " + s.oneSum + "，写 " + s.d,
        "十位　" + s.stepT + " = " + s.t + (s.t ? "" : "，省去开头的 0"),
      ];
    H(
      "detail",
      "分步讲解",
      '<div class="sample">' +
        s.eq +
        " = " +
        s.value +
        E(s.audio, "", "", "听题") +
        '</div><div class="explain">' +
        a
          .map((i, o) =>
            E(_(s, o === 0 ? 3 : o)[0], "<span>" + i + "</span>", "part", "听第" + (o + 1) + "步"),
          )
          .join("") +
        '</div><div class="actions">' +
        l(t ? "errors" : "close", p("prev", 16) + "返回", "secondary") +
        (t ? l("retry-" + e, "再试一试", "primary") : l("try-" + e, "动手摆一摆", "primary")) +
        "</div>",
    );
  }
  function vs() {
    H(
      "help",
      "糖果小铺怎么玩",
      E("intro", "听玩法", "part", "听玩法") +
        '<article><h3>10 颗散糖装成 1 袋</h3><p>每个写着 10 的袋子都装了 10 颗糖。十位数袋，个位数颗。加法中红色和黄色分别表示两次放入的糖。</p><h3>个位满十，向十位进 1</h3><p>点散糖或装袋按钮，把 10 颗装成 1 袋。先填个位，再算十位，别漏掉新装的这袋。</p><h3>个位不够减，从十位退 1</h3><p>点糖袋或拆袋按钮。拆开的 10 颗是黄色的，打叉的表示要拿走的。先减散糖，再减整袋。</p><h3>闯关和出题</h3><p>点喇叭听题或听讲解。演示会带你看一遍，再回到原题。关掉音效后仍可手动点读。混合题要先判断是否进位或退位。</p><p>每题一次答对得 1 颗星。每关 5 题，重玩保留最高星数。自由出题和重练不计星。进度只保存在当前浏览器。</p></article><div class="actions">' +
        l("clear", "清空记录", "plain") +
        l("close", "知道了", "primary") +
        "</div>",
    );
  }
  function Ae(e) {
    H(
      "confirm",
      e ? "清空记录？" : "重玩本关？",
      '<p class="warning">' +
        (e
          ? "将清除当前浏览器中本游戏的进度、星星和错题，无法恢复。"
          : "将打乱本关题目，从第一题重新开始。最高星数和其他关卡的进度都会保留。") +
        '</p><div class="actions">' +
        l("close", "取消", "secondary") +
        l(e ? "erase" : "again", e ? "确认清空" : "重新开始", "primary") +
        "</div>",
    );
  }
  function gs() {
    const [e, s, t] = xe,
      n = (a, i) =>
        '<input type="text" maxlength="2" inputmode="numeric" pattern="[0-9]*" id="' +
        a +
        '" value="' +
        i +
        '" aria-label="' +
        (a === "a" ? "第一个数" : "第二个数") +
        '" autocomplete="off">';
    H(
      "custom",
      "自由出题",
      '<p>输入 0 到 99 的整数，得数也要在这个范围内。</p><div class="sumform">' +
        n("a", e) +
        l("switch", t ? "−" : "+", "switch", "切换加法和减法") +
        n("c", s) +
        ' = ?</div><small class="tip">点中间的符号切换加减法</small><div class="samples">' +
        [
          [28, 15, 0],
          [42, 16, 1],
          [38, 2, 0],
          [60, 7, 1],
        ]
          .map((a, i) => l("sample-" + i, ue(a).eq, "chip"))
          .join("") +
        '</div><div class="error" role="alert"></div>' +
        l("start", "开始练习" + ce, "primary wide"),
    );
  }
  function Ue(e) {
    A();
    F();
    xe = e;
    m = {
      ...de([-1]),
      task: e,
      free: true,
    };
    M();
    window.scrollTo(0, 0);
  }
  function qe() {
    const e = [u("#a").value, u("#c").value],
      s = u(".switch").textContent === "−" ? 1 : 0;
    if (!e.every((a) => /^\d{1,2}$/.test(a))) {
      u(".error").textContent = "请把两个数都填好。";
      return;
    }
    const [t, n] = e.map(Number);
    if ((s && t < n) || (!s && t + n > 99)) {
      u(".error").textContent = s ? "第一个数不能比第二个数小。" : "两个数加起来不能超过 99。";
      return;
    }
    Ue([t, n, s]);
  }
  function bs(e) {
    const [s, t] = e.split("-"),
      n = Number(t);
    switch (s) {
      case "say":
        if (g) {
          P();
          return;
        }
        be(t);
        break;
      case "exchange":
        !z() && !g && y().phase === 0 && !se() && pe();
        break;
      case "pick":
        He(n);
        break;
      case "demo":
        fs();
        break;
      case "reset":
        Fe();
        I("pop");
        break;
      case "next":
        Oe();
        break;
      case "sound":
        r.sound = !r.sound;
        x();
        Ee();
        ge();
        I("pop");
        U(r.sound ? "已开启音效" : "已关闭音效，仍可点读");
        break;
      case "levels":
        De();
        break;
      case "go":
        Y(n);
        break;
      case "mode":
        Y(r.where[n]);
        break;
      case "back":
        Y(r.level);
        break;
      case "help":
        vs();
        break;
      case "close":
        F();
        break;
      case "custom":
        gs();
        break;
      case "switch":
        u(".switch").textContent = u(".switch").textContent === "+" ? "−" : "+";
        u(".error").textContent = "";
        break;
      case "sample": {
        const a = [
          [28, 15, 0],
          [42, 16, 1],
          [38, 2, 0],
          [60, 7, 1],
        ][n];
        u("#a").value = a[0];
        u("#c").value = a[1];
        u(".switch").textContent = a[2] ? "−" : "+";
        u(".error").textContent = "";
        break;
      }
      case "start":
        qe();
        break;
      case "errors":
        Je();
        break;
      case "review":
        Ze();
        break;
      case "retry":
        Ze(n);
        break;
      case "inspect":
        ms(n);
        break;
      case "try":
        Ue(ee[n].slice(0, 3));
        break;
      case "restart":
        Ae(false);
        break;
      case "again":
        Y(r.level, true);
        break;
      case "clear":
        Ae(true);
        break;
      case "erase":
        r = Ye();
        xe = [28, 15, 0];
        Y(0);
        U("已清除记录");
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === we) {
      F();
      return;
    }
    const s = e.target.closest("button[data-a]");
    s && !s.disabled && (!S || G.contains(s)) && bs(s.dataset.a);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.altKey || e.metaKey || e.repeat)) {
      if (S) {
        if (
          (e.key === "Escape" && F(),
          e.key === "Enter" && S === "custom" && e.target.matches("input") && (e.preventDefault(), qe()),
          e.key === "Tab")
        ) {
          const s = le("#modal button,#modal input"),
            t = s[0],
            n = s[s.length - 1];
          e.shiftKey && [G, t].includes(document.activeElement)
            ? (e.preventDefault(), n.focus())
            : !e.shiftKey && document.activeElement === n && (e.preventDefault(), t.focus());
        }
        return;
      }
      if (e.key === "Escape") {
        g ? P() : m ? Y(r.level) : De();
        return;
      }
      g ||
        z() ||
        (e.key === "Enter" && !e.target.closest("button") && (!y().phase && !se() ? pe() : Oe()),
        /^[0-9]$/.test(e.key) && y().phase > 0 && He(Number(e.key)));
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (P(), x());
  });
  M();
})();
