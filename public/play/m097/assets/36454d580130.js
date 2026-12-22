(() => {
  const Xe = {
    sound:
      '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor" stroke-width="1.6"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    muted:
      '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor" stroke-width="1.4"/><path d="m16 10 5 5m0-5-5 5"/>',
    book: '<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15M5 9l3 .5M5 13l3 .5M16 10l3-.5M16 14l3-.5"/>',
    help: '<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3 3 0 1 1 4.4 2.4q-1.4.8-1.4 2.5M12 17h.01"/>',
    tick: '<path d="M4 12l5 5L20 6" stroke-width="3"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    pause: '<path d="M8 5V19M16 5V19" stroke-width="4"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    go: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    reset: '<path d="M4 9a8.5 8.5 0 1 1 0 6M4 4v5h5"/>',
    plus: '<path d="M4 12h16M12 4v16" stroke-width="3"/>',
    minus: '<path d="M4 12h16" stroke-width="3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    flag: '<path d="M5 21V3" stroke="#447e72" stroke-width="2.6"/><path d="M6 4q3-2 7 0t8 0v10q-4 2-8 0t-7 0Z" fill="#ff8153" stroke="#df5a31" stroke-width="1.4"/>',
    star: '<path d="m12 1.5 3.22 6.46 7.1 1.08-5.15 4.99 1.24 7.22L12 17.84l-6.42 3.41 1.24-7.22L1.7 9l7.1-1Z" fill="#ffcf33" stroke="#d88a16" stroke-width="1.5"/><path d="m7 10 3-.5L12 6" stroke="#fff6bf" stroke-width="1.6"/>',
    bulb: '<path d="M9 16q0-1-2.5-4a7 7 0 1 1 11 0Q15 15 15 16Z" fill="#ffdb4b" stroke="#c58712" stroke-width="1.6"/><path d="M12 16v-5l-2-2m2 2 2-2" stroke="#ef9a23"/><path d="M10 21h4m-5-2.5h6" stroke="#856047"/><path d="M7 8q.6-3 3-3.5" stroke="#fff8cb"/>',
    hand: '<path d="M8 13V5a2 2 0 0 1 4 0v6a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4q0 6-7 6c-5 0-6-3-10-8q1-4 5-1Z"/>',
    pack: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7 12 3 3 6-6"/>',
  };
  function f(e, t = 20) {
    return (
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      Xe[e] +
      "</svg>"
    );
  }
  function ce() {
    return '<svg aria-hidden="true" viewBox="0 0 100 110"><use href="#apple"/></svg>';
  }
  function de(e) {
    return e
      ? '<svg aria-hidden="true" viewBox="0 0 40 40">' +
          (e === 1
            ? '<rect x="3" y="6" width="34" height="28" fill="#fff9db" stroke="#a35b2d" stroke-width="3.5" rx="3"/><path d="M11 7v26M20 7v26M29 7v26" stroke="#a1723e" stroke-width="2"/>' +
              [3, 2, 4]
                .map((s, r) =>
                  Array.from(
                    {
                      length: s,
                    },
                    (n, i) =>
                      '<rect fill="' +
                      ["#f5753c", "#409bda", "#41b56c"][r] +
                      '" x="' +
                      (7 + r * 9) +
                      '" y="' +
                      (26 - 5 * i) +
                      '" width="8" height="4.6" rx="2"/>',
                  ).join(""),
                )
                .join("")
            : e === 2
              ? '<path d="M20 6v28M12 35h16M4 13l32-5" stroke="#216883" stroke-width="3.2" stroke-linecap="round"/><path d="M8 13L2 25h12zm23-4-6 12h12z" fill="none" stroke="#7c6641" stroke-width="1.8"/><path d="M0 24h16q-1 7-8 7t-8-7" fill="#fc8d38"/><path d="M23 20h16q-1 7-8 7t-8-7" fill="#ffb628"/><circle cx="20" cy="10" r="4" fill="#ffd34e" stroke="#c17611" stroke-width="1.3"/>'
              : '<rect x="1" y="22" width="11" height="14" rx="2" fill="#4facf2"/><rect x="14" y="14" width="11" height="22" rx="2" fill="#ffae37"/><rect x="27" y="5" width="11" height="31" rx="2" fill="#f4775c"/><path d="M3 16L20 3M13 3h7v7" fill="none" stroke="#428f72" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>') +
          "</svg>"
      : ce();
  }
  const select = (e) => document.querySelector(e),
    be = (e) => Array.from(document.querySelectorAll(e)),
    v = (e, t) => (select(e).innerHTML = t),
    [Be, ve] = [
      {
        0: "9e839316f643",
        1: "9d18ee5fc542",
        2: "58381c925eae",
        3: "4a55db55109f",
        4: "18c0686a1fbc",
        5: "eb5c38b1e199",
        6: "c3a2e96c554a",
        7: "6593ed1b9419",
        8: "5f5f7143c020",
        9: "99a0fde7fb19",
        10: "e81f0390d1bd",
        11: "b7469e7852db",
        12: "4d0061c263db",
        13: "5aa12e9bdbe0",
        14: "c8705f49c874",
        15: "9656690e8af4",
        16: "bc1254e477bb",
        17: "a115091cbdd5",
        18: "145b54a78c9a",
        19: "d80f7d63c7f6",
        20: "25464675c697",
        21: "b79c77fd7670",
        22: "c8e229527a7b",
        23: "7faa6c5b7e96",
        24: "98e26215387b",
        25: "71ab92500443",
        26: "29096986894d",
        27: "bc0333c231ca",
        28: "685cff67a2dc",
        29: "ce848f850450",
        30: "a34f6e192372",
        31: "74cca6f22e16",
        32: "36f6f0321f80",
        33: "03f20fc1edea",
        34: "88ae8bd88750",
        35: "41c4a6ac8d50",
        36: "50815b97fc6f",
        37: "f758c308db63",
        38: "2d556946b517",
        39: "2b51986b3db1",
        40: "40948666e212",
        41: "c68d401ce0c1",
        42: "3067aecac79e",
        43: "507373bce529",
        44: "2ee437e8e0c3",
        45: "af430c019770",
        46: "ab636e857e68",
        47: "a0186a7d6c3e",
        48: "f9f7f2b3bdba",
        49: "7cc83dfe1fb2",
        50: "98cc32d00014",
        51: "a290b1763b71",
        52: "1c818d991f8e",
        53: "941a93d37335",
        54: "63669bc9e21e",
        55: "cb9100d87eea",
        56: "3d70e42ef4a6",
        57: "b7cb620fc4eb",
        58: "d45abc2ff094",
        59: "d930db9406b8",
        60: "b0f90b837588",
        61: "122ebdff7b53",
        62: "b90bbc9be8ec",
        63: "ca083b9820b8",
        64: "bf2fdc6199f6",
        65: "eca28e2529aa",
        66: "3d6be6120f60",
        67: "bc4412fccc62",
        68: "4a0fa300eb58",
        69: "0dd889164500",
        70: "2c8140a8e23d",
        71: "2c5cf00eaa27",
        72: "2e179c20725f",
        73: "bca681171a3d",
        74: "7ff92f16ae32",
        75: "3defab920432",
        76: "67a13532e92c",
        77: "87d46f972f35",
        78: "ff46a85fd9fd",
        79: "28634d38f4fd",
        80: "391603e238ec",
        81: "f3f4d852d9d6",
        82: "81f7491366fc",
        83: "f19b1132f764",
        84: "14c6d68cd6df",
        85: "8e8761f270ba",
        86: "f37624a7098c",
        87: "b276af8ea618",
        88: "7b16602d74f8",
        89: "cf8b6c35ad71",
        90: "af6f27937c27",
        91: "ca047f55d378",
        92: "f557382bc705",
        93: "fb05d210fe13",
        94: "5590d29c5d60",
        95: "9471fd3f3926",
        96: "c9af7d3ac408",
        97: "c2f7de1930f6",
        98: "5af8fbcfcabf",
        99: "958c1199b6d1",
        100: "03ac94ac8e82",
        count: "304ce5135214",
        place: "ac681a3ee947",
        compare: "48101f566eff",
        up: "b0fbe9f1e48e",
        down: "83bd02966826",
        countTip: "269e37177787",
        placeTip: "fe608044d34b",
        compareTip: "409a0edc8bd0",
        orderTip: "4ecda158761a",
        yay: "db0d961f64de",
        retry: "92850f047c98",
        bai: "e7465e783abd",
        qian: "b97dfb3a8a2a",
      },
      [
        [
          [
            [7, [5, 6, 7, 8]],
            [2, [1, 2, 3, 4]],
            [4, [1, 2, 3, 4]],
            [1, [1, 2, 3, 5]],
            [3, [1, 2, 3, 5]],
            [5, [4, 5, 6, 7]],
            [6, [6, 7, 8, 9]],
            [9, [7, 8, 9, 10]],
            [8, [7, 8, 9, 10]],
            [10, [6, 8, 9, 10]],
          ],
          [
            [5, [5, 3, 6, 4]],
            [0, [1, 3, 0, 2]],
            [2, [4, 1, 3, 2]],
            [8, [9, 8, 10, 7]],
            [1, [0, 3, 1, 2]],
            [6, [6, 8, 4, 5]],
            [4, [3, 5, 2, 4]],
            [10, [8, 10, 7, 9]],
            [7, [9, 6, 7, 8]],
            [9, [9, 7, 10, 8]],
          ],
          [
            [11, [13, 11, 14, 12]],
            [14, [12, 15, 14, 13]],
            [12, [12, 14, 11, 13]],
            [15, [14, 16, 13, 15]],
            [13, [11, 13, 14, 12]],
            [17, [17, 16, 18, 15]],
            [16, [17, 14, 15, 16]],
            [19, [18, 20, 19, 17]],
            [18, [16, 18, 19, 17]],
            [20, [20, 18, 17, 19]],
          ],
        ],
        [
          [23, 32, 10, 41, 14, 50, 65, 72, 90, 88],
          [132, 105, 150, 203, 230, 400, 501, 617, 808, 902],
          [1234, 1203, 1230, 1000, 1008, 1080, 1800, 2304, 2043, 7009],
        ],
        [
          [
            [6, 8],
            [5, 2],
            [4, 4],
            [0, 3],
            [9, 7],
            [10, 9],
            [1, 2],
            [0, 0],
            [8, 10],
            [7, 6],
          ],
          [
            [14, 9],
            [25, 52],
            [40, 40],
            [60, 59],
            [39, 41],
            [81, 18],
            [99, 100],
            [36, 37],
            [90, 90],
            [73, 72],
          ],
          [
            [98, 102],
            [420, 402],
            [305, 350],
            [608, 608],
            [700, 699],
            [999, 1000],
            [890, 809],
            [529, 529],
            [506, 507],
            [901, 899],
          ],
        ],
        [
          [
            [0, [3, 1, 5]],
            [0, [7, 4, 6]],
            [1, [2, 8, 5]],
            [1, [6, 9, 3]],
            [0, [1, 4, 0]],
            [1, [9, 7, 10]],
            [0, [8, 6, 7]],
            [1, [4, 5, 3]],
            [1, [0, 10, 1]],
            [0, [9, 10, 8]],
          ],
          [
            [0, [40, 20, 50, 30]],
            [1, [12, 4, 23, 17]],
            [1, [11, 8, 9, 10]],
            [0, [42, 24, 41, 14]],
            [1, [51, 54, 50, 53]],
            [0, [28, 31, 30, 29]],
            [0, [70, 17, 71, 7]],
            [1, [63, 36, 60, 6]],
            [0, [99, 98, 100, 97]],
            [1, [90, 100, 0, 9]],
          ],
          [
            [0, [400, 250, 80, 105, 320]],
            [1, [99, 101, 9, 100, 110]],
            [0, [305, 503, 35, 350, 53]],
            [1, [470, 704, 740, 407, 74]],
            [0, [203, 199, 201, 200, 202]],
            [1, [600, 606, 66, 660, 6]],
            [1, [431, 314, 134, 413, 341]],
            [0, [900, 89, 809, 908, 890]],
            [1, [999, 991, 99, 990, 909]],
            [0, [10, 0, 101, 1, 100]],
          ],
        ],
      ],
    ],
    c = (e, t, s = "", r = "", n = "") =>
      '<button type="button" data-a="' +
      e +
      '" data-v="' +
      r +
      '" class="' +
      s +
      '" ' +
      n +
      ">" +
      t +
      "</button>",
    k = (e) => 'aria-label="' + e + '" title="' + e + '"',
    re = (e, t, s, r = "circle") => c(e, f(t, 21), r, "", k(s)),
    J = (e, t, s = "") => c("listen", f("sound", 19) + s, "listen", e, k(t) + ' aria-pressed="false"'),
    T = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (s, r) => t(r),
      ).join(""),
    C = ["数一数", "认数位", "比大小", "排顺序"],
    Q = [
      ["1～10", "0～10", "11～20"],
      ["两位数", "三位数", "四位数"],
      ["10 以内", "100 以内", "1000 以内"],
      ["3 个数", "4 个数", "5 个数"],
    ],
    Ue = [
      [
        "按顺序选择，先试着每个苹果都点一次。",
        "认识 0，并从打乱顺序的选项里找答案。",
        "先数够 10 个，再看还有几个。",
      ],
      ["分清十位和个位。", "从百位开始，留意中间的 0。", "加入千位，读一读带 0 的数。"],
      ["看一看，两边各有多少个苹果？", "先看位数，再从最高位开始比较。", "看相邻数，分清十位和百位。"],
      ["用 3 张数字卡排队。", "在 100 以内练习升序和降序。", "给 5 个数排队，仔细看排列方向。"],
    ],
    N = ["个", "十", "百", "千"],
    ne = "零一二三四五六七八九";
  function ge(e) {
    if (e === 0) return [0];
    let t = [],
      s = false;
    for (let r = 3; r >= 0; r--) {
      const n = Math.floor(e / 10 ** r) % 10;
      if (n === 0) {
        t.length && (s = true);
        continue;
      }
      s && (t.push(0), (s = false));
      (r === 1 && n === 1 && !t.length) || t.push(n);
      r && t.push([null, 10, "bai", "qian"][r]);
    }
    return t;
  }
  function te(e) {
    return ge(e)
      .map(
        (t) =>
          ne[t] ||
          {
            10: "十",
            bai: "百",
            qian: "千",
          }[t],
      )
      .join("");
  }
  function B(e) {
    if (e <= 100) return [e];
    const t = ge(e);
    e % 100 >= 20 && t.splice(e % 10 ? -3 : -2, 3, e % 100);
    return t;
  }
  function ke(e, t) {
    return Array.from(
      {
        length: t,
      },
      (s, r) => {
        const n = t - 1 - r;
        return (Math.floor(e / 10 ** n) % 10) + " 个" + (n ? N[n] : "一");
      },
    ).join("、");
  }
  const ye = "xiao.number.school.v1",
    _ = (e, t) => Number.isInteger(e) && e >= 0 && e < t;
  let l = {
      where: [0, 30, 60, 90],
      mode: 0,
      stars: [],
      errors: [],
      sound: true,
      card: 7,
    },
    Me = true;
  try {
    const e = JSON.parse(localStorage.getItem(ye));
    e &&
      _(e.mode, 4) &&
      e.where.length === 4 &&
      e.where.every((t, s) => _(t, 120) && Math.floor(t / 30) === s) &&
      _(e.card, 101) &&
      [e.stars, e.errors].every((t) => Array.isArray(t) && t.every((s) => _(s, 120))) &&
      (l = e);
  } catch {}
  function R() {
    try {
      localStorage.setItem(ye, JSON.stringify(l));
    } catch {
      Me = false;
    }
  }
  const ue = (e, t) => l.stars.filter((s) => s >= e && s < e + t).length,
    w = select("#voice"),
    E = select("#sfx"),
    we = (e) => {
      var t;
      return (
        ((t = document.getElementById("mp-" + e)) == null ? undefined : t.textContent) ||
        "./audio/" + e + ".mp3"
      );
    };
  let H = "",
    $ = 0,
    O = false,
    xe;
  function ie() {
    be("[data-a=listen]").forEach((e) => {
      const t = H === e.dataset.v;
      e.setAttribute("aria-pressed", t);
      e.querySelector("svg").outerHTML = f(t ? "pause" : "sound", 19);
    });
  }
  function I() {
    if (
      (clearTimeout(ee),
      select("#toast").classList.remove("visible"),
      $++,
      w.pause(),
      (w.onended = null),
      (w.onerror = null),
      E.pause(),
      clearTimeout(xe),
      O)
    ) {
      O = false;
      const e = select("[data-a=demo]");
      e && (e.textContent = "带我数");
    }
    H && ((H = ""), ie());
  }
  function x(e, t = "", s = null) {
    const r = ++$;
    H = t;
    ie();
    let n = 0;
    function i() {
      if (r !== $) return;
      if (n === e.length) {
        w.onended = null;
        w.onerror = null;
        H = "";
        ie();
        s && s();
        return;
      }
      w.onended = i;
      const d = () => {
        r === $ && (I(), Le("没有播放成功，请再点一次喇叭。"));
      };
      w.onerror = d;
      w.src = we(Be[e[n++]]);
      w.play().catch(d);
    }
    i();
  }
  function U(e = "tap") {
    l.sound && (E.pause(), (E.src = we("fx/" + e)), (E.volume = 0.56), E.play().catch(() => {}));
  }
  function Ae(e) {
    const t = e === H;
    if ((I(), t)) return;
    let s;
    e.startsWith("n")
      ? (s = B(Number(e.slice(1))))
      : e.startsWith("all")
        ? (s = L.flatMap(B))
        : e === "place"
          ? (s = ["place", ...B(a)])
          : e === "compare"
            ? (s = ["compare", ...B(a[0]), ...B(a[1])])
            : (s = [e]);
    x(s, e);
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && I();
  });
  let ee;
  function Le(e) {
    clearTimeout(ee);
    select("#toast").textContent = e;
    select("#toast").classList.add("visible");
    ee = setTimeout(() => select("#toast").classList.remove("visible"), 2e3);
  }
  const j = select("#overlay"),
    A = select("#modal");
  let Z;
  function X(e, t, s = "", r = "") {
    j.hidden &&
      ((Z = document.activeElement),
      (j.hidden = false),
      document.body.classList.add("fixed"),
      (select("header").inert = true),
      (select("main").inert = true));
    A.className = r;
    A.innerHTML =
      '<div class="row pophead"><h2 id="popTitle">' +
      e +
      "</h2>" +
      re("close", "close", "关闭") +
      '</div><div class="scroll">' +
      t +
      "</div>" +
      (s ? '<div class="bottom">' + s + "</div>" : "");
    A.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function W() {
    I();
    !j.hidden &&
      ((j.hidden = true),
      (A.innerHTML = ""),
      (select("header").inert = false),
      (select("main").inert = false),
      document.body.classList.remove("fixed"),
      Z != null &&
        Z.isConnected &&
        Z.focus({
          preventScroll: true,
        }));
  }
  document.addEventListener("keydown", (e) => {
    if (!j.hidden && (e.key === "Escape" && W(), e.key === "Tab")) {
      const t = be("#modal button:not(:disabled),#modal input");
      ((e.shiftKey && document.activeElement === t[0]) ||
        (!e.shiftKey && document.activeElement === t[t.length - 1])) &&
        (e.preventDefault(), t[e.shiftKey ? t.length - 1 : 0].focus());
    }
  });
  function Je() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      v(
        "#confetti",
        T(
          29,
          (e) =>
            '<b style="left:' +
            Math.round(Math.random() * 98) +
            "%;background:" +
            ["#ed7a4a", "#ffa41a", "#16be96", "#409cff", "#ae7bed"][e % 5] +
            ";--turn:" +
            Math.round(Math.random() * 700) +
            "deg;animation-delay:" +
            Math.random() * 0.33 +
            's"></b>',
        ),
      );
  }
  let m, o, y, q, a, h, S, P, p, b, g, L, F, Y;
  const ae = (e) => (e < 0 ? "＜" : e > 0 ? "＞" : "＝"),
    Qe = (e) => (e < 0 ? "小于" : e > 0 ? "大于" : "等于");
  function He() {
    const [e, t] = a,
      s = String(e),
      r = String(t);
    if (e === t) return "两边都是 " + e + "，所以要选等号。";
    if (s.length !== r.length)
      return e + " 是" + ne[s.length] + "位数，" + t + " 是" + ne[r.length] + "位数。位数多的数大。";
    const n = [...s].findIndex((i, d) => i !== r[d]);
    return (
      (n ? "前面各位相同，" : "") +
      "看" +
      N[s.length - n - 1] +
      "位，" +
      s[n] +
      " " +
      ae(e - t) +
      " " +
      r[n] +
      "，所以 " +
      e +
      " " +
      ae(e - t) +
      " " +
      t +
      "。"
    );
  }
  function Se(e) {
    const t = [
        [],
        [1],
        [2],
        [1, 2],
        [2, 2],
        [2, 1, 2],
        [2, 2, 2],
        [2, 3, 2],
        [3, 2, 3],
        [3, 3, 3],
        [3, 4, 3],
        [3, 5, 3],
        [4, 4, 4],
        [4, 5, 4],
        [4, 5, 5],
        [5, 5, 5],
        [3, 4, 5, 4],
        [4, 5, 4, 4],
        [4, 5, 4, 5],
        [5, 6, 5, 3],
        [5, 6, 5, 4],
      ][e],
      s = [];
    t.forEach((r, n) => {
      let i =
          t.length === 1
            ? 35
            : t.length === 2
              ? 20 + n * 29
              : t.length === 3
                ? 14 + n * 21
                : [14.6, 28.8, 43, 59.1][n],
        d =
          t.length === 4
            ? e >= 19
              ? 14.8
              : 15.5
            : r === 1
              ? 0
              : r === 2
                ? e === 5
                  ? 35
                  : 30
                : r === 3
                  ? n === 1
                    ? 30
                    : 24
                  : r === 4
                    ? n === 1
                      ? 22
                      : 19
                    : n === 1
                      ? 17
                      : 15.1;
      for (let M = 0; M < r; M++) s.push([50 + (M - (r - 1) / 2) * d, i]);
    });
    return s;
  }
  function Te() {
    let e = a[0] <= 4 ? 19 : a[0] <= 10 ? 15.5 : a[0] <= 15 ? 13.6 : 11.8;
    select("#tree").style.setProperty("--fruit", e + "%");
    select("#fruits").classList.toggle("tight", a[0] >= 11);
    v(
      "#fruits",
      Se(a[0])
        .map(([t, s], r) => {
          const n = p.indexOf(r) + 1;
          return c(
            "fruit",
            ce() + (n ? "<b>" + n + "</b>" : ""),
            "fruit" + (n ? " marked" : ""),
            r,
            'style="left:' +
              t +
              "%;top:" +
              s +
              "%;--tilt:" +
              [-7, 6, 3, -4, -8, 4, 7][r % 7] +
              'deg" aria-label="' +
              (n ? "第 " + n + " 个苹果" : "还没数过的苹果") +
              '" aria-pressed="' +
              !!n +
              '"',
          );
        })
        .join(""),
    );
  }
  function qe(e, t = false) {
    const s = p.indexOf(e);
    if (s === -1) {
      p.push(e);
      const n = select('[data-a=fruit][data-v="' + e + '"]');
      n.classList.add("marked");
      n.setAttribute("aria-pressed", "true");
      n.setAttribute("aria-label", "第 " + p.length + " 个苹果");
      n.insertAdjacentHTML("beforeend", "<b>" + p.length + "</b>");
    }
    const r = s < 0 ? p.length : s + 1;
    if (!h) {
      let n =
        s >= 0
          ? "这个苹果数过啦，再找没标记的。"
          : p.length === a[0]
            ? "数完了！一共有几个？"
            : "已经数了 " + p.length + " 个，继续找一找。";
      t && (n = "跟着数，已数到 " + p.length + "。");
      V(n);
    }
    !t && l.sound && x([r]);
  }
  function Pe() {
    if ((W(), (p = []), Te(), !a[0])) {
      V("树上没有苹果，用 0 表示。");
      x([0]);
      return;
    }
    O = true;
    const e = () => {
      if (O) {
        if (p.length >= a[0]) {
          O = false;
          V("数完了！请选出最后数到的数。");
          return;
        }
        qe(p.length, true);
        x([p.length], "", () => {
          xe = setTimeout(e, 130);
        });
      }
    };
    e();
  }
  function z(e, t) {
    return Math.floor(e / 10 ** t) % 10;
  }
  function Ke() {
    const e = y + 2,
      t = T(e, (s) => {
        const r = e - s - 1,
          n = z(b, r),
          i = N[r] + "位";
        return (
          '<div class="column col' +
          r +
          '">' +
          c(
            "add",
            f("plus", 22),
            "adjust",
            r,
            k(i + "加一") + (h || b + 10 ** r >= 10 ** e ? " disabled" : ""),
          ) +
          '<div class="rail" role="group" aria-label="' +
          i +
          '">' +
          T(9, (d) =>
            c(
              "bead",
              "<span></span>",
              9 - d <= n ? "filled" : "",
              r * 10 + 9 - d,
              k(i + "拨到 " + (9 - d)) + (h ? " disabled" : ""),
            ),
          ) +
          '</div><div class="marker"><span>' +
          i +
          "</span><b>" +
          n +
          "</b></div>" +
          c("subtract", f("minus", 22), "adjust", r, k(i + "减一") + (h || b < 10 ** r ? " disabled" : "")) +
          "</div>"
        );
      });
    return '<div class="counter" style="--cols:' + e + '">' + t + "</div>";
  }
  function Ve(e, t) {
    var me;
    if (h) return;
    const s = e === "bead" ? Math.floor(t / 10) : t,
      r = 10 ** s,
      n = z(b, s),
      i = e === "bead" ? (t % 10) - n : e === "add" ? 1 : -1,
      d = b + i * r;
    if (d < 0 || d >= 10 ** (y + 2)) return;
    const M = b;
    b = d;
    U("tick");
    let G = "";
    n + i >= 10 && (G = n === 9 ? "满十进一，" + M + " ＋ " + r + " ＝ " + b : "");
    n + i < 0 && (G = "退一当十，" + M + " − " + r + " ＝ " + b);
    const Ie = select("#lab").contains(document.activeElement);
    v("#lab", Ke());
    D();
    Ie &&
      ((me = select('#lab [data-a="' + e + '"][data-v="' + t + '"]')) == null ||
        me.focus({
          preventScroll: true,
        }));
    G && V(G, "accent");
  }
  function De() {
    let e = a.map((t, s) => {
      const r = String(t),
        n =
          y === 0
            ? '<div class="miniApples">' + T(10, (i) => "<i>" + (i < t ? ce() : "") + "</i>") + "</div>"
            : '<div class="values">' +
              T(r.length, (i) => "<span>" + N[r.length - 1 - i] + "位<b>" + r[i] + "</b></span>") +
              "</div>";
      return (
        '<div class="numberCard c' +
        s +
        '"><div class="figure"><b>' +
        t +
        "</b>" +
        J("n" + t, "读数字 " + t) +
        "</div>" +
        n +
        "</div>"
      );
    });
    return (
      '<div class="comparison">' +
      e[0] +
      '<span class="relation ' +
      (h ? "settled" : "") +
      '">' +
      (h ? ae(a[0] - a[1]) : "?") +
      "</span>" +
      e[1] +
      "</div>"
    );
  }
  function Ce() {
    return (
      '<div class="clothesline"><div class="direction">' +
      (a[0] ? "大" : "小") +
      f("go", 36) +
      (a[0] ? "小" : "大") +
      '</div><div class="line">' +
      T(
        L.length,
        (e) =>
          '<div class="peg ' +
          (e < g.length ? "held" : e === g.length ? "active" : "") +
          '"><i></i>' +
          (g[e] ?? "?") +
          "</div>",
      ) +
      "</div></div>"
    );
  }
  function he() {
    select("#scene").className = "mode" + o;
    select("#tree").hidden = o !== 0;
    select("#lab").hidden = o === 0;
    o === 0 ? Te() : v("#lab", o === 1 ? Ke() : o === 2 ? De() : Ce());
  }
  function Ee() {
    const e = [
        "树上有几个苹果？",
        "在计数器上拨出 <b>" + a + "</b>",
        "哪一个符号合适？",
        a[0] ? "从大到小排一排" : "从小到大排一排",
      ][o],
      t = ["count", "place", "compare", a[0] ? "down" : "up"][o];
    v("#prompt", "<h2>" + e + "</h2>" + J(t, "听题目"));
    v(
      "#controls",
      c("levels", f("flag", 20) + "第 <b>" + (q + 1) + "</b> / 10 题", "level", "", k("选择练习题")) +
        (P ? "<small>错题重练</small>" : "") +
        c("levels", Q[o][y] + f("down", 16), "range", "", k("切换难度")),
    );
  }
  function V(e, t = "") {
    const s = select("#message");
    s && ((s.className = t), (s.innerHTML = e));
  }
  function Ze() {
    return o === 0
      ? a[0]
        ? "先点苹果数一数，再选答案"
        : "树上没有苹果，想想用哪个数表示。"
      : o === 1
        ? "当前读数　<b>" + b + "</b>　" + te(b)
        : o === 2
          ? "点击下方的符号，比较两个数的大小"
          : "按" + (a[0] ? "从大到小" : "从小到大") + "的顺序，依次点击数字";
  }
  function D() {
    let e = "",
      t = Ze(),
      s = "";
    if (h) {
      const r = P
        ? l.errors.length
          ? "继续重练"
          : "查看错题"
        : ue(m - q, 10) === 10
          ? "本组成绩"
          : "下一题";
      e =
        '<div class="complete">' +
        (o === 3 ? J("all", "按顺序读一读", "跟读") : "") +
        c("next", r + f("go", 22), "primary") +
        "</div>";
      s = "success";
      t =
        o === 0
          ? "答对了！树上有 " + a[0] + " 个苹果。"
          : o === 1
            ? "拨对了！" + a + " 读作" + te(a) + "。"
            : o === 2
              ? "答对了！" + a[0] + " " + Qe(a[0] - a[1]) + " " + a[1] + "。"
              : "顺序正确！你会给数字排队啦。";
    } else if (o === 1)
      e =
        '<div class="abtns">' +
        J("n" + b, "读当前数字", "读数") +
        c("submit", f("tick", 21) + "检查答案", "primary") +
        "</div>";
    else {
      const r = o === 0 ? a[1] : o === 2 ? ["＜", "＝", "＞"] : a[1];
      e =
        '<div class="answers n' +
        r.length +
        '">' +
        r
          .map((n, i) => {
            const d = o === 3 && g.includes(n),
              M = o === 3 ? i === Y : F.includes(i);
            return c(
              "pick",
              n,
              "choice choice" + i + (d ? " used" : "") + (M ? " bad" : ""),
              i,
              (o === 2 ? k(["小于", "等于", "大于"][i]) : "") + (d || (M && o !== 3) ? " disabled" : ""),
            );
          })
          .join("") +
        "</div>";
    }
    v(
      "#tray",
      '<div id="message" role="status" class="' +
        s +
        '">' +
        t +
        '</div><div class="answerBar">' +
        c(
          "reset",
          f("reset", 23) + "<span>" + (h ? "再练" : ["重数", "归零", "重来", "重排"][o]) + "</span>",
          "aux again",
        ) +
        e +
        c("hint", f(h ? "book" : "bulb", 25) + "<span>" + (h ? "讲解" : "提示") + "</span>", "aux hint") +
        "</div>",
    );
  }
  function fe() {
    v(
      "#topics",
      C.map((e, t) => c("mode", de(t) + e, t === o ? "on" : "", t, 'aria-pressed="' + (t === o) + '"')).join(
        "",
      ),
    );
    v(
      "#tools",
      c("stats", f("star", 24) + "<b>" + l.stars.length + "</b>", "badge", "", k("学习记录和错题")) +
        c("card", f("book", 20) + "<span>数字卡</span>", "book", "", k("打开数字卡")) +
        re("sound", l.sound ? "sound" : "muted", l.sound ? "关闭声音" : "打开声音") +
        re("help", "help", "玩法说明"),
    );
  }
  function K(e, t = false) {
    W();
    clearTimeout(ee);
    select("#toast").classList.remove("visible");
    v("#confetti", "");
    m = e;
    o = Math.floor(m / 30);
    y = Math.floor((m % 30) / 10);
    q = m % 10;
    a = ve[o][y][q];
    p = [];
    F = [];
    g = [];
    Y = -1;
    b = 0;
    S = false;
    h = false;
    P = t;
    L = o === 3 ? [...a[1]].sort((s, r) => (a[0] ? r - s : s - r)) : [];
    l.where[o] = m;
    l.mode = o;
    R();
    fe();
    Ee();
    he();
    D();
    scrollY > 0 && window.scrollTo(0, 0);
  }
  function oe(e) {
    l.sound && !S && x(["retry"]);
    S = true;
    l.errors.includes(m) || l.errors.unshift(m);
    R();
    U("again");
    D();
    V(e, "oops");
  }
  function le() {
    if (
      ((h = true),
      l.stars.includes(m) || l.stars.push(m),
      S || (l.errors = l.errors.filter((e) => e !== m)),
      o === 0 && p.length < a[0])
    )
      for (let e = 0; e < a[0]; e++) p.includes(e) || p.push(e);
    R();
    fe();
    he();
    D();
    U(ue(m - q, 10) === 10 ? "win" : "right");
    Je();
    l.sound && x(["yay"]);
  }
  function Oe(e) {
    if (!(h || F.includes(e))) {
      if (o === 3) {
        const t = a[1][e];
        if (g.includes(t)) return;
        if (L[g.length] !== t) {
          Y = e;
          oe("再看一看，先选剩下的数里最" + (a[0] ? "大" : "小") + "的。");
          return;
        }
        if ((g.push(t), (Y = -1), g.length === L.length)) {
          le();
          return;
        }
        v("#lab", Ce());
        D();
        V("选对了！还有 " + (L.length - g.length) + " 个数。", "success");
        l.sound && x(B(t));
        return;
      }
      if (o === 0 ? a[1][e] === a[0] : Math.sign(a[0] - a[1]) === e - 1) {
        le();
        return;
      }
      F.push(e);
      oe(
        o === 0
          ? a[0] === 0
            ? "一个也没有时，用什么数表示？"
            : p.length === a[0]
              ? "再看一下，最后数到几？"
              : "再试试，每数一个就点一下苹果。"
          : a[0] === a[1]
            ? "两边一样多，该用哪个符号？"
            : "再试试，符号的大口朝向较大的数。",
      );
    }
  }
  function ze() {
    if (!h) {
      if (b === a) {
        le();
        return;
      }
      for (let e = y + 1; e >= 0; e--)
        if (z(a, e) !== z(b, e)) {
          oe("再看看" + N[e] + "位，需要 " + z(a, e) + " 颗珠子。");
          return;
        }
    }
  }
  function Fe() {
    const e = ["点一个，数一个", "看看每一位", "从哪一位开始比？", "给数字排队"][o],
      t = ["countTip", "placeTip", "compareTip", "orderTip"][o],
      s = '<div class="row tiphead"><h3>' + e + "</h3>" + J(t, "听提示", "听提示") + "</div>";
    let r,
      n = c("close", h ? "知道啦" : "我来试试", "primary");
    if (o === 0) {
      const i = a[0];
      r = i
        ? "每点一个苹果，它就会带上一个序号。数过的苹果不用再数，最后一个序号就是苹果的总数。"
        : "树上一个苹果也没有。没有时，可以用数字 0 表示。";
      h && i > 10 && (r += " 先数出 10 个，再加上 " + (i - 10) + " 个，就是 " + i + " 个。");
      !h && i && (n = c("demo", f("sound") + "带我数", "second") + n);
    } else if (o === 1)
      ((r =
        "从右往左，个位、十位、百位、千位上的 1 分别表示 1、10、100、1000。点加减号，或直接点杆上的位置拨珠。"),
        (r += '<div class="tip">' + a + " 读作" + te(a) + "，由 " + ke(a, y + 2) + " 组成。</div>"));
    else if (o === 2)
      ((r = "先看位数，位数多的数大。位数相同，从最高位开始比较。每一位都相同，两个数就相等。"),
        h || S
          ? (r += '<div class="tip">' + He() + "</div>")
          : (r += '<div class="tip">大口朝向大数，尖角指向小数。<br>例如　3 ＜ 5　　5 ＞ 3　　3 ＝ 3</div>'));
    else {
      r = a[0]
        ? "每次都找出剩下的数中最大的一个，放在下一个空位里。"
        : "每次都找出剩下的数中最小的一个，放在下一个空位里。";
      const i = L.slice(g.length);
      r +=
        '<div class="tip">' +
        (h
          ? L.join(a[0] ? " ＞ " : " ＜ ")
          : "要比较的数有 " +
            a[1].filter((d) => i.includes(d)).join("、") +
            "。" +
            (S ? "下一张应选 " + i[0] + "。" : "")) +
        "</div>";
    }
    X(h ? "知识讲解" : "小提示", s + '<div class="copy">' + r + "</div>", n);
  }
  function se(e = y) {
    const t = o * 30 + e * 10,
      s =
        '<div class="tabs">' + Q[o].map((i, d) => c("group", i, d === e ? "on" : "", d)).join("") + "</div>",
      r =
        '<p class="caption">' +
        Ue[o][e] +
        '</p><div class="levels">' +
        T(10, (i) => {
          const d = t + i;
          return c(
            "open",
            "<b>" + (i + 1) + "</b>" + f("star", 17) + (l.errors.includes(d) ? "<em></em>" : ""),
            (l.stars.includes(d) ? "earned " : "") + (d === m ? "this" : ""),
            d,
          );
        }) +
        '</div><p class="muted">答对点亮星星，橙点表示需要重练。</p>';
    let n = t;
    for (let i = 0; i < 10; i++)
      if (!l.stars.includes(t + i)) {
        n = t + i;
        break;
      }
    X(
      C[o] + " · 选择练习",
      s + r,
      c("errors", "错题本", "second") +
        c("open", (n === t ? "从第 1 题开始" : "继续第 " + (n - t + 1) + " 题") + f("go", 17), "primary", n),
    );
  }
  function Ye(e) {
    const t = Math.floor(e / 30),
      s = Math.floor((e % 30) / 10),
      r = ve[t][s][e % 10];
    return t === 0
      ? "数苹果 · " + Q[t][s]
      : t === 1
        ? "拨出 " + r
        : t === 2
          ? r[0] + "　？　" + r[1]
          : (r[0] ? "从大到小" : "从小到大") + " · " + r[1].join("、");
  }
  function je() {
    let e = l.errors;
    const t = '<p class="muted">重新练习时，第一次就答对的题会自动移出。</p>',
      s = e
        .map((r) =>
          c(
            "retry",
            "<div><small>" +
              C[Math.floor(r / 30)] +
              "　" +
              Q[Math.floor(r / 30)][Math.floor((r % 30) / 10)] +
              " · 第 " +
              ((r % 10) + 1) +
              " 题</small><b>" +
              Ye(r) +
              "</b></div><span>重练 " +
              f("next", 16) +
              "</span>",
            "entry",
            r,
          ),
        )
        .join("");
    X(
      "错题本 · " + e.length + " 题",
      e.length ? t + s : '<div class="empty">' + f("pack", 48) + "<h3>暂时没有错题</h3></div>" + t,
      c("close", "返回", "second") +
        (e.length ? c("retry", "开始重练", "primary", e[0]) : c("levels", "选题练习", "primary")),
    );
  }
  function Ne() {
    const e = l.stars.length,
      t =
        '<div class="total">' +
        f("star", 39) +
        "<b>" +
        e +
        '</b> / 120</div><p class="summary">' +
        (e === 120 ? "所有星星都收集齐啦！" : "每题首次答对，获得一颗星。") +
        "</p>",
      s = C.map((r, n) => {
        const i = ue(n * 30, 30);
        return c(
          "mode",
          de(n) +
            "<b>" +
            r +
            '</b><progress max="30" value="' +
            i +
            '"></progress><span>' +
            i +
            " / 30</span>" +
            f("next", 18),
          "stats",
          n,
        );
      }).join("");
    X(
      "我的星星",
      t +
        s +
        '<p class="muted">' +
        (Me ? "星星、错题和练习题号保存在当前浏览器中。" : "当前浏览器无法保存进度，关闭本页后记录会消失。") +
        "</p>",
      c("errors", "错题本 · " + l.errors.length, "second") + c("close", "继续练习", "primary"),
    );
  }
  function Re() {
    const e = m - q,
      t = l.errors.filter((n) => n >= e && n < e + 10);
    let s = -1;
    for (let n = 1; n <= 120; n++) {
      const i = (e + 9 + n) % 120;
      if (!l.stars.includes(i)) {
        s = i;
        break;
      }
    }
    const r =
      '<div class="total">' +
      f("star", 44) +
      '<b>10 / 10</b></div><p class="summary">' +
      C[o] +
      " · " +
      Q[o][y] +
      ' 的 10 道题都完成啦！</p><div class="tip">' +
      (t.length
        ? "这组还有 " + t.length + " 道曾经答错的题，再试试独立完成。"
        : s < 0
          ? "你集齐了 120 颗星，完成全部练习！"
          : "下一组去试试「" +
            C[Math.floor(s / 30)] +
            " · " +
            Q[Math.floor(s / 30)][Math.floor((s % 30) / 10)] +
            "」。") +
      "</div>";
    X(
      "本组完成",
      r,
      (t.length ? c("retry", "错题重练", "second", t[0]) : c("levels", "再练一遍", "second")) +
        (s >= 0 ? c("open", "继续挑战", "primary", s) : c("stats", "查看成绩", "primary")),
    );
  }
  function We() {
    if (P) {
      if (!l.errors.length) {
        je();
        return;
      }
      K(l.errors.find((t) => t !== m) ?? m, true);
      return;
    }
    const e = m - q;
    for (let t = 1; t < 10; t++) {
      const s = e + ((q + t) % 10);
      if (!l.stars.includes(s)) {
        K(s);
        return;
      }
    }
    Re();
  }
  function Ge() {
    const e = [
      "点一下苹果，听读音、看序号。点过的苹果不会重复计算。",
      "点加减号拨珠，也可以直接点杆上的位置。按“检查答案”看看拨对了没有。",
      "先看位数，再从最高位比起。选出合适的符号。",
      "看清从小到大还是从大到小，依次点选数字卡。",
    ];
    X(
      "怎么玩",
      C.map(
        (t, s) => '<div class="guide">' + de(s) + "<div><h3>" + t + "</h3><p>" + e[s] + "</p></div></div>",
      ).join("") +
        '<p class="muted">点题号或范围可以选题，点星星查看成绩和错题。关闭声音后，主动点喇叭依然可以听读音。</p>',
      c("card", "数字卡", "second") + c("close", "开始练习", "primary"),
    );
  }
  function _e() {
    X(
      "数字卡 · 0～100",
      '<div id="visual"></div><div class="ruler"><b>0</b><input id="slider" type="range" min="0" max="100" step="1" aria-label="选择数字"><b>100</b></div><div id="shift"></div>',
      c("close", "返回练习", "primary"),
      "cards",
    );
    select("#slider").value = l.card;
    pe(l.card);
  }
  function pe(e) {
    l.card = e;
    R();
    const t = e <= 10 ? 10 : e <= 20 ? 20 : 100,
      s =
        e === 0
          ? "一个也没有，就用 0 表示。"
          : e === 100
            ? "10 个十就是 1 个百。"
            : e < 10
              ? e + " 个一就是 " + e + "。"
              : ke(e, 2) + "，合起来是 " + e + "。",
      r =
        '<div class="ten t' +
        t +
        '">' +
        T(t, (i) => '<i class="' + (i < e ? (Math.floor(i / 10) % 2 ? "orange" : "green") : "") + '"></i>') +
        "</div>",
      n =
        '<div class="num"><b>' +
        e +
        "</b><strong>" +
        te(e) +
        "</strong>" +
        J("n" + e, "朗读 " + e) +
        "</div>";
    v("#visual", n + r + '<p class="summary">' + s + "</p>");
    v(
      "#shift",
      [-10, -1, 1, 10]
        .map((i) =>
          c("shift", (i < 0 ? "−" : "+") + Math.abs(i), "", i, e + i < 0 || e + i > 100 ? "disabled" : ""),
        )
        .join(""),
    );
    select("#slider").value = e;
  }
  A.addEventListener("input", (e) => {
    e.target.id === "slider" && (I(), pe(+e.target.value));
  });
  A.addEventListener("change", (e) => {
    e.target.id === "slider" && l.sound && (I(), x([l.card]));
  });
  function $e(e, t) {
    if (e === "listen") {
      Ae(t);
      return;
    }
    const s = Number(t);
    switch (
      (I(),
      ["pick", "fruit", "add", "subtract", "bead", "sound", "hint", "shift", "submit", "demo"].includes(e) ||
        U(),
      e)
    ) {
      case "close":
        W();
        break;
      case "help":
        Ge();
        break;
      case "sound":
        l.sound = !l.sound;
        R();
        fe();
        U();
        Le(l.sound ? "已打开声音" : "已静音，仍可主动点读");
        break;
      case "card":
        _e();
        break;
      case "shift":
        pe(l.card + s);
        l.sound && x([l.card]);
        break;
      case "mode":
        s !== o || !j.hidden || P ? K(l.where[s]) : se();
        break;
      case "levels":
        se();
        break;
      case "group":
        se(s);
        break;
      case "errors":
        je();
        break;
      case "retry":
        K(s, true);
        break;
      case "open":
        K(s);
        break;
      case "stats":
        Ne();
        break;
      case "reset":
        h ? K(m, P) : ((p = []), (g = []), (Y = -1), (b = 0), (F = []), he(), D());
        break;
      case "hint":
        U("hint");
        Fe();
        break;
      case "fruit":
        qe(s);
        break;
      case "demo":
        Pe();
        break;
      case "add":
      case "subtract":
      case "bead":
        Ve(e, s);
        break;
      case "pick":
        Oe(s);
        break;
      case "submit":
        ze();
        break;
      case "next":
        We();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === j) {
      W();
      return;
    }
    const t = e.target.closest("[data-a]");
    t && !t.disabled && $e(t.dataset.a, t.dataset.v);
  });
  K(l.where[l.mode]);
})();
