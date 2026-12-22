(() => {
  const Ge = (() => {
      function e(a) {
        let n = 0;
        for (let l = 1; l < a; l *= 3) n++;
        return n;
      }
      function t(a, n, l, u) {
        if (a.length !== n.length) return Math.sign(a.length - n.length);
        const f = u === "light" ? -1 : 1;
        return a.includes(l) ? f : n.includes(l) ? -f : 0;
      }
      function r(a, n, l, u, f) {
        return a.filter((M) => t(n, l, M, f) === u);
      }
      function o(a) {
        const n = Math.floor((a.length + 1) / 3);
        return {
          left: a.slice(0, n),
          right: a.slice(n, 2 * n),
          rest: a.slice(2 * n),
        };
      }
      return {
        limit: e,
        compare: t,
        narrow: r,
        plan: o,
      };
    })(),
    p = (e) => document.querySelector(e),
    W = (e) => Array.from(document.querySelectorAll(e)),
    m = (e, t) => (p(e).innerHTML = t),
    E = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (r, o) => t(o),
      ).join(""),
    [re, k] = [
      {
        light2: "7d11fb55167d",
        heavy2: "e8f42459ad0e",
        light3: "773ed6d971df",
        heavy3: "790a007ce014",
        light4: "6e363b63238c",
        heavy4: "5d72c6678962",
        light5: "4165b54f10be",
        heavy5: "e4f7624023d2",
        light6: "6ca04872655b",
        heavy6: "2b0a84a0b93b",
        light7: "0d5dcb2f40a4",
        heavy7: "0738af61d229",
        light8: "c16678892292",
        heavy8: "5b6461a7354e",
        light9: "1c3c150608aa",
        heavy9: "22d83596150e",
        light10: "7f506c621ad9",
        heavy10: "5f81d1def865",
        light11: "aa3c68812971",
        heavy11: "84a11ea59c86",
        light12: "97977098dcf0",
        heavy12: "4c906c86b169",
        light13: "e44ed470efc3",
        heavy13: "4f68000bee6d",
        light14: "3bbf2425ae40",
        heavy14: "84beb356f8bf",
        light15: "682486fa869d",
        heavy15: "d3a52e16cf1a",
        light16: "eda136b9c80c",
        heavy16: "5ee93da55ff7",
        light17: "8b7cdb11c56f",
        heavy17: "06a3119a9b00",
        light18: "89446324e123",
        heavy18: "444a0d45974f",
        light19: "308bc6e0fac6",
        heavy19: "b9b7491f87e9",
        light20: "1273a13d7aa1",
        heavy20: "74fcf9399ba3",
        light21: "766f6db3c330",
        heavy21: "11ed9697b2e5",
        light22: "0502e2c13fca",
        heavy22: "529346879728",
        light23: "1bf055b85d39",
        heavy23: "fd23979db9f9",
        light24: "d9168f1f38bd",
        heavy24: "f02745be7fc7",
        light25: "3ff17740bbca",
        heavy25: "549b9801761e",
        light26: "2d42f3df688f",
        heavy26: "f86ed07e446a",
        light27: "e289a1785d8b",
        heavy27: "5d751dfb82b8",
        help: "0c46f2069cb4",
        method: "b0bcb7a2ade8",
        equal: "7b5d5d92999d",
        left: "c70886fa515b",
        right: "ec1a4bdf61c3",
        success: "15b78e6c55ee",
        again: "3843da915704",
        limit: "e5d2bdc2ebe8",
      },
      [
        [3, "light"],
        [4, "heavy"],
        [5, "light"],
        [6, "heavy"],
        [8, "light"],
        [9, "heavy"],
        [10, "light"],
        [12, "heavy"],
        [15, "light"],
        [18, "heavy"],
        [24, "light"],
        [27, "heavy"],
      ],
    ],
    je = ["free", "quest", "guide"],
    Ye = ["自由实验", "闯关挑战", "方法演示"],
    De = {
      lab: '<path d="M8 3h8m-6 0v7l-7 10q-.5 1.5 2 1.5h14q2 0 2-1.5l-7-10V3M7 15q2-2 5-1t5 0M11 18h.1"/>',
      flag: '<path d="M5 22V3c4-4 8 4 16 0v12c-7 4-12-4-16 0"/>',
      book: '<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15M5 9l3 .5M5 13l3 .5M16 10l3-.5M16 14l3-.5"/>',
      demo: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M6 22l3-4m9 4-3-4M10 8v6l5-3z"/>',
      sound:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor" stroke-width="1.4"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
      muted:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor" stroke-width="1.4"/><path d="m16 10 5 5m0-5-5 5"/>',
      help: '<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3 3 0 1 1 4.4 2.4q-1.4.8-1.4 2.5M12 17h.01"/>',
      pause: '<path d="M8 5V19M16 5V19" stroke-width="4"/>',
      tick: '<path d="M4 12l5 5L20 6" stroke-width="2.8"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      go: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
      reset: '<path d="M4 9a8.5 8.5 0 1 1 0 6M4 4v5h5"/>',
      refresh: '<path d="M3 10a9 9 0 0 1 15-5l2 3m0-5v5h-5M21 14a9 9 0 0 1-15 5l-2-3m0 5v-5h5"/>',
      split:
        '<rect x="9" y="2" width="6" height="5" rx="1"/><path d="M12 7v9M4 16v-5h16v5"/><rect x="1.5" y="16.5" width="5" height="5" rx="1"/><rect x="9.5" y="16.5" width="5" height="5" rx="1"/><rect x="17.5" y="16.5" width="5" height="5" rx="1"/>',
      scale: '<path d="M12 3v17M8 21h8M3 7l18-2M6 7L2 16q4 5 8 0zm12-2-4 9q4 5 8 0zM2 16h8m4-2h8"/>',
      search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
      mark: '<circle cx="12" cy="12" r="10" fill="#fa7157" stroke="#d54c3d" stroke-width="1.5"/><circle cx="12" cy="12" r="6.5" stroke="#fff"/><circle cx="12" cy="12" r="2" fill="white" stroke="white"/><path d="m12 12 6-6V3l3-2v3h3l-2 3H19" fill="#4c9ebe" stroke="#275b7c" stroke-width="1.5"/>',
      trophy:
        '<path d="M6 5H2q0 8 6 8m10-8h4q0 8-6 8M12 14v6m-5 1h10" stroke="#ca7415"/><path d="M5 3h14l-1 7a6 6 0 0 1-12 0z" fill="#ffcd44" stroke="#e59516"/><path d="M9 6v4" stroke="#fff2c3"/>',
      star: '<path d="m12 1.5 3.22 6.46 7.1 1.08-5.15 4.99 1.24 7.22L12 17.84l-6.42 3.41 1.24-7.22L1.7 9l7.1-1Z" fill="#ffce38" stroke="#d89117" stroke-width="1.5"/><path d="m7 10 3-.5L12 6" stroke="#fff6ba" stroke-width="1.6"/>',
      bulb: '<path d="M9 16q0-1-2.5-4a7 7 0 1 1 11 0Q15 15 15 16Z" fill="#ffdc58" stroke="#d78b14" stroke-width="1.6"/><path d="M12 16v-5l-2-2m2 2 2-2" stroke="#e19418"/><path d="M10 21h4m-5-2.5h6" stroke="#855c2b"/>',
      clipboard:
        '<rect x="4" y="4" width="16" height="18" rx="2" fill="#5ca9e8" stroke="#2b75b7"/><rect x="6.5" y="6.2" width="11" height="13.3" rx="1" fill="white" stroke="none"/><rect x="8" y="2" width="8" height="5" rx="1.5" fill="#ffcf61" stroke="#d38113" stroke-width="1.2"/><path d="M9 11h6m-6 4h4" stroke="#3b84be" stroke-width="1.6"/>',
      list: '<path d="M8 6h12M8 12h12M8 18h12M3 6h.3M3 12h.3M3 18h.3"/>',
      play: '<path d="M6 4v16l14-8z" fill="currentColor"/>',
    },
    h = (e, t = 20) =>
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      De[e] +
      "</svg>",
    H = (e) => 'aria-label="' + e + '" title="' + e + '"',
    i = (e, t, r = "", o = "", a = "") =>
      '<button type="button" data-a="' +
      e +
      '" data-v="' +
      o +
      '" class="' +
      r +
      '" ' +
      a +
      ">" +
      t +
      "</button>",
    oe = (e, t, r) => i(e, h(t, 21), "round", "", H(r)),
    N = (e, t = "听题", r = "") => i("read", h("sound", 18) + r, "voice", e, H(t) + ' aria-pressed="false"'),
    S = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, r) => r + 1,
      ),
    A = ["左盘", "右盘", "未上盘"],
    x = (e) => (e === "light" ? "偏轻" : "偏重"),
    _ = (e) => e.join("、") || "无",
    ce = (e) => (e < 0 ? "右盘重，左盘轻" : e > 0 ? "左盘重，右盘轻" : "两盘平衡"),
    he = (e) => (e < 0 ? "right" : e > 0 ? "left" : "equal"),
    Qe = (e, t) => (e === 0 ? 2 : (e === 1) == (t === "heavy") ? 0 : 1),
    { limit: F, compare: Je, narrow: Re, plan: X } = Ge,
    Be = "school.scale.find.01",
    Ue = () => ({
      sound: true,
      mode: "free",
      level: 0,
      awards: k.map(() => 0),
      games: {},
    });
  let d = Ue(),
    Te = true,
    c,
    s;
  function We(e) {
    return (
      e &&
      Number.isInteger(e.n) &&
      e.n >= 2 &&
      e.n <= 27 &&
      ["light", "heavy"].includes(e.dir) &&
      S(e.n).includes(e.secret) &&
      ["ready", "think", "shown", "done"].includes(e.phase) &&
      Array.isArray(e.pans) &&
      e.pans.length === 2 &&
      Array.isArray(e.pool) &&
      e.pool.length &&
      Array.isArray(e.log)
    );
  }
  try {
    const e = JSON.parse(localStorage.getItem(Be));
    e &&
      je.includes(e.mode) &&
      e.games &&
      k[e.level] &&
      Array.isArray(e.awards) &&
      e.awards.length === k.length &&
      e.awards.every((t) => [0, 1, 2, 3].includes(t)) &&
      Object.values(e.games).every(We) &&
      (d = e);
  } catch {}
  function Y() {
    try {
      localStorage.setItem(Be, JSON.stringify(d));
    } catch {
      Te = false;
    }
  }
  function O(e, t, r = 0, o = false) {
    let a = o ? Math.max(1, Math.min(e, Math.round((e * 2) / 3))) : Math.floor(Math.random() * e) + 1;
    !o && a === r && e > 2 && (a = ((a + Math.floor(Math.random() * (e - 1))) % e) + 1);
    const n = {
      n: e,
      dir: t,
      secret: a,
      pool: S(e),
      pans: [[], []],
      side: 0,
      log: [],
      phase: "ready",
      assisted: false,
      mistake: false,
    };
    if (o) {
      const l = X(n.pool);
      n.pans = [l.left, l.right];
    }
    return n;
  }
  function Ee(e) {
    const [t, r] = e === "quest" ? k[d.level] : [9, "light"];
    return d.games[e] || (d.games[e] = O(t, r, 0, e === "guide"));
  }
  const C = () => s.log[s.log.length - 1],
    L = () => !b && c !== "guide" && s.phase === "ready",
    He = () => 1 + +(s.log.length <= F(s.n)) + +(!s.assisted && !s.mistake),
    Z = p("#fx"),
    K = p("#voice");
  let V = "",
    ae = 0,
    ne;
  const fe = (e) => {
    var t;
    return (
      ((t = document.getElementById("mp-" + e)) == null ? undefined : t.textContent) ||
      "./audio/" + e + ".mp3"
    );
  };
  function ue() {
    W("[data-a=read]").forEach((e) => {
      const t = V === e.dataset.v;
      e.setAttribute("aria-pressed", t);
      e.querySelector("svg").outerHTML = h(t ? "pause" : "sound", 18);
    });
  }
  function j() {
    ae++;
    K.pause();
    Z.pause();
    V && ((V = ""), ue());
  }
  K.onended = () => {
    V = "";
    ue();
  };
  function pe(e) {
    const t = V === e;
    if ((j(), t || !re[e])) return;
    const r = ++ae;
    V = e;
    ue();
    K.src = fe(re[e]);
    K.play().catch(() => {
      r === ae && (j(), I("语音未能播放，请再试一次。"));
    });
  }
  function y(e = "tap") {
    d.sound && (Z.pause(), (Z.volume = 0.54), (Z.src = fe("fx/" + e)), Z.play().catch(() => {}));
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && j();
  });
  function I(e) {
    clearTimeout(ne);
    p("#toast").textContent = e;
    p("#toast").classList.add("visible");
    ne = setTimeout(() => p("#toast").classList.remove("visible"), 2100);
  }
  function P() {
    clearTimeout(ne);
    p("#toast").classList.remove("visible");
  }
  const Q = p("#shade"),
    J = p("#modal");
  let z;
  function w(e, t, r = "", o = "") {
    P();
    Q.hidden &&
      ((z = document.activeElement),
      (Q.hidden = false),
      document.body.classList.add("fixed"),
      (p("header").inert = true),
      (p("main").inert = true));
    J.className = o;
    J.innerHTML =
      '<div class="row pophead"><h2 id="caption">' +
      e +
      "</h2>" +
      oe("close", "close", "关闭") +
      '</div><div class="inside">' +
      t +
      "</div>" +
      (r ? '<div class="bottom">' + r + "</div>" : "");
    J.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function G() {
    j();
    !Q.hidden &&
      ((Q.hidden = true),
      (J.innerHTML = ""),
      document.body.classList.remove("fixed"),
      (p("header").inert = false),
      (p("main").inert = false),
      z != null &&
        z.isConnected &&
        z.focus({
          preventScroll: true,
        }));
  }
  document.addEventListener("keydown", (e) => {
    if (!Q.hidden && (e.key === "Escape" && G(), e.key === "Tab")) {
      const t = W("#modal button:not(:disabled),#modal input");
      ((e.shiftKey && document.activeElement === t[0]) ||
        (!e.shiftKey && document.activeElement === t[t.length - 1])) &&
        (e.preventDefault(), t[e.shiftKey ? t.length - 1 : 0].focus());
    }
  });
  function Xe() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      m(
        "#confetti",
        E(
          32,
          (e) =>
            '<b style="left:' +
            Math.round(Math.random() * 98) +
            "%;background:" +
            ["#f8764b", "#ffbb2b", "#18bc92", "#409cff", "#ae7bed"][e % 5] +
            ";--turn:" +
            Math.round(Math.random() * 700) +
            "deg;animation-delay:" +
            Math.random() * 0.33 +
            's"></b>',
        ),
      );
  }
  const Oe = 400,
    Pe = 111,
    ye = 218,
    Ne = 9;
  function q(e, t, r = "x") {
    return (
      '<linearGradient id="' +
      e +
      '" x2="' +
      (r === "x" ? 1 : 0) +
      '" y2="' +
      (r === "y" ? 1 : 0) +
      '">' +
      t
        .split(" ")
        .map((o, a, n) => '<stop offset="' + a / (n.length - 1) + '" stop-color="#' + o + '"/>')
        .join("") +
      "</linearGradient>"
    );
  }
  function $e() {
    const e =
        q("pole", "073e48 0a797c 17a29b 67e1c5 169f91 006467 064653 08706b") +
        q("base", "68d9bc 27b8a1 0b8f84 096169 0a4855", "y") +
        q("beamFinish", "97f4d5 30c4ae 159989 077b78 075462 083e51", "y") +
        q("brass", "a65c18 dd8822 f4b435 ffe483 fff8bd ffe677 f4ab28 cf741b f1ad27 ffe892 c57a20") +
        q("rim", "fff6b4 ffd466 f8a829 c66c16", "y") +
        q("inner", "a76320 f4a635 ffdf79", "y") +
        q("steel", "254257 6d96a0 253e51") +
        '<radialGradient id="bolt" cx=".39" cy=".26" r=".66"><stop stop-color="#fffcd4"/><stop offset=".47" stop-color="#ffda59"/><stop offset=".84" stop-color="#ed9420"/><stop offset="1" stop-color="#b76120"/></radialGradient><radialGradient id="shadeFoot"><stop stop-color="#632d0f" stop-opacity=".5"/><stop offset="1" stop-color="#572400" stop-opacity="0"/></radialGradient><radialGradient id="blueBall" cx=".32" cy=".21" r=".81"><stop stop-color="#96dcff"/><stop offset=".3" stop-color="#49a8ff"/><stop offset=".65" stop-color="#257aee"/><stop offset=".91" stop-color="#0d51bd"/><stop offset="1" stop-color="#17428e"/></radialGradient>',
      t = `<ellipse cx="401" cy="381" rx="154" ry="25" fill="url(#shadeFoot)"/>
 <path d="M298 358Q302 341 334 336H466Q498 341 502 358V372Q501 386 400 386T298 372Z" fill="url(#pole)" stroke="#174859" stroke-width="3"/>
 <path d="M299 361Q334 373 400 373T501 361V370Q456 381 400 381T299 370Z" fill="url(#brass)"/>
 <path d="M298 357Q304 333 335 330H465Q496 333 502 357Q482 369 400 369T298 357" fill="url(#base)" stroke="#135d5d" stroke-width="2.5"/>
 <path d="M307 357Q327 363 403 364" fill="none" stroke="#a7fcdf" stroke-width="3" stroke-linecap="round" opacity=".72"/>
 <ellipse cx="400" cy="342" rx="66" ry="12" fill="#04535a"/>
 <path d="M338 342V331Q339 326 350 325H450Q462 326 462 331V342Q408 352 338 342Z" fill="url(#brass)" stroke="#ae6924" stroke-width="2.5"/>
 <path d="M347 329C383 302 373 180 377 126H423C427 180 417 302 453 329Q409 339 347 329Z" fill="url(#pole)" stroke="#154b4e" stroke-width="3.5"/>
 <path d="M377 184Q378 296 359 322" stroke="#adf2d1" stroke-width="3" opacity=".75" fill="none"/>
 <rect x="367" y="143" width="66" height="17" rx="6" fill="url(#brass)" stroke="#9c622a" stroke-width="2"/>
 <rect x="369" y="163" width="62" height="6" rx="3" fill="url(#brass)"/>
 <path d="M358 300H442L446 312H354Z" fill="url(#brass)" stroke="#9b6324" stroke-width="2"/>
 <path d="M400 288V183" fill="none" stroke="#116460" stroke-width="3" stroke-linecap="round" opacity=".38"/>
 <circle cx="400" cy="255" r="20" fill="url(#bolt)" stroke="#77492b" stroke-width="2"/>
 <circle cx="400" cy="255" r="15" fill="#0b716f" stroke="#fff0a2" stroke-width="1.5"/>
 <path d="M400 244l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#ffdf72"/>`,
      r = `<path d="M400 126L328 52Q400 -13 472 52Z" stroke="#12515d" stroke-width="4" stroke-linejoin="round" fill="url(#base)"/>
 <path d="M400 117L338 53Q400 2 462 53Z" fill="#fff8dc" stroke="#cb8935" stroke-width="3"/>
 <g stroke-linecap="round">${E(19, (n) => '<path d="M400 34V' + (n === 9 ? 49 : n % 3 === 0 ? 45 : 39) + '" stroke="' + (n === 9 ? "#e36139" : "#4f5f59") + '" stroke-width="' + (n % 3 === 0 ? 3.5 : 2) + '" transform="rotate(' + (n - 9) * 4.3 + ' 400 111)"/>')}</g>`,
      o = `<g id="beam">
 <path d="M395 104L400 41 405 104Z" fill="#ed5244" stroke="#ac3328" stroke-width="1.7" stroke-linejoin="round"/>
 <path d="M182 101Q269 105 365 90L435 90Q531 105 618 101L618 121Q513 118 426 139H374Q287 118 182 121Z" fill="url(#beamFinish)" stroke="#124c55" stroke-width="3.5" stroke-linejoin="round"/>
 <path d="M192 111Q290 114 368 101M432 101Q510 114 608 111" stroke="#fdd36c" stroke-width="3" fill="none"/>
 <path d="M195 104Q280 106 360 94M440 94Q521 106 605 104" fill="none" stroke="#77e3ce" stroke-width="2.8"/>
 ${[182, 618].map((n) => '<circle cx="' + n + '" cy="111" r="18" fill="url(#base)" stroke="#104656" stroke-width="3"/>').join("")}
 </g>
 <circle cx="400" cy="111" r="39" fill="url(#pole)" stroke="#12454c" stroke-width="3.5"/>
 <circle cx="400" cy="111" r="32" fill="url(#rim)" stroke="#a16a2a" stroke-width="2"/>
 <circle cx="400" cy="111" r="24" fill="url(#base)" stroke="#8e551b" stroke-width="2.5"/>
 <circle cx="400" cy="111" r="15" fill="url(#bolt)" stroke="#ffc24b" stroke-width="2"/>
 <path d="M394 105Q398 101 404 104" stroke="#fffde2" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      a = (n) => `<g id="pan${n}" data-side="${n}" transform="translate(${n ? 618 : 182} 111)">
 <path d="M-137 78Q0 27 137 78V211H-137Z" fill="transparent" class="hit"/>
 <path d="M0 0V20" stroke="#4b3425" stroke-width="5"/>
 <path d="M-112 146L0 15 112 146" stroke="#5c4434" stroke-width="5.6" fill="none" stroke-linejoin="round"/>
 <path d="M-112 145L0 14 112 145" stroke="#ffde84" stroke-width="2" fill="none" stroke-linejoin="round"/>
 <circle r="11.5" fill="url(#bolt)" stroke="#935b20" stroke-width="2"/>
 <circle cy="18" r="5.8" fill="url(#bolt)" stroke="#935b20" stroke-width="2"/>
 <ellipse cy="153" rx="127" ry="19" fill="url(#inner)" stroke="#ad6520" stroke-width="3"/>
 <ellipse cy="155" rx="109" ry="12.5" fill="#fcbd46"/>
 <ellipse cy="160" rx="87" ry="7" fill="url(#shadeFoot)"/>
 <g id="stack${n}"></g>
 <path d="M-125 154Q-112 200 0 202T125 154Q0 177-125 154Z" fill="url(#brass)" stroke="#a55b1c" stroke-width="3"/>
 <path d="M-112 164Q-85 197 0 196Q55 197 93 181" stroke="#ffe693" stroke-width="3" opacity=".83" fill="none"/>
 <path d="M-130 147Q0 173 130 147V157Q126 164 118 164Q0 188-118 164Q-126 164-130 157Z" fill="url(#rim)" stroke="#ac621a" stroke-width="2.6" stroke-linejoin="round"/>
 <path d="M-118 152Q0 175 118 152" stroke="#fff7b4" stroke-width="3.2" stroke-linecap="round" fill="none"/>
 <circle cx="-112" cy="147" r="6" fill="url(#bolt)" stroke="#a6692e" stroke-width="2"/><circle cx="112" cy="147" r="6" fill="url(#bolt)" stroke="#a6692e" stroke-width="2"/>
 </g>`;
    m(
      "#balance",
      '<svg viewBox="0 0 800 418" width="800" height="418" aria-hidden="true" preserveAspectRatio="none"><defs>' +
        e +
        "</defs>" +
        t +
        r +
        o +
        a(0) +
        a(1) +
        "</svg>",
    );
  }
  function _e(e) {
    const t = [
      [],
      [1],
      [2],
      [3],
      [3, 1],
      [3, 2],
      [3, 2, 1],
      [4, 3],
      [4, 3, 1],
      [4, 3, 2],
      [4, 3, 2, 1],
      [5, 4, 2],
      [5, 4, 3],
      [5, 4, 3, 1],
    ][e];
    if (!t) return [];
    let r =
      e <= 3 ? 58 : e <= 5 ? 51 : e === 6 || e === 7 ? 45 : e <= 9 ? 43 : e === 10 ? 35 : e <= 12 ? 36 : 33;
    const o = [];
    for (const [a, n] of t.entries())
      for (let l = 0; l < n; l++) o.push([(l - (n - 1) / 2) * r, 161 - r * 0.5 - a * r * 0.87, r * 0.49]);
    return o;
  }
  function et(e) {
    const t = s.pans[e],
      r = _e(t.length);
    let o = t
      .map((a, n) => {
        const [l, u, f] = r[n];
        return (
          '<g data-on="' +
          a +
          '" class="mounted" transform="translate(' +
          l +
          " " +
          u +
          ')"><circle r="' +
          f +
          '" fill="url(#blueBall)" stroke="#123c83" stroke-width="1.2"/><ellipse cx="' +
          -f * 0.4 +
          '" cy="' +
          -f * 0.64 +
          '" rx="' +
          f * 0.26 +
          '" ry="' +
          f * 0.1 +
          '" fill="#efffff" transform="rotate(-14)"/><text text-anchor="middle" y="' +
          f * 0.35 +
          '" fill="white" font-size="' +
          f * (a > 9 ? 0.95 : 1.12) +
          '" font-family="Arial,sans-serif" font-weight="800">' +
          a +
          "</text></g>"
        );
      })
      .join("");
    !o &&
      s.phase === "ready" &&
      c !== "guide" &&
      (o =
        '<g transform="translate(0 110)" class="addMark ' +
        (s.side === e ? "selected" : "") +
        '"><circle r="28" stroke-width="3" stroke-dasharray="6 5"/><path d="M-11 0H11M0-11V11" stroke-width="5.5" stroke-linecap="round"/></g>');
    m("#stack" + e, o);
  }
  let Ae = 0,
    we = 0,
    b = false;
  function ie(e) {
    Ae = e;
    const t = (e * Math.PI) / 180,
      r = ye * Math.cos(t),
      o = ye * Math.sin(t);
    p("#beam").setAttribute("transform", "rotate(" + e + " 400 111)");
    for (const a of [0, 1]) {
      const n = a ? 1 : -1;
      p("#pan" + a).setAttribute("transform", "translate(" + (Oe + n * r) + " " + (Pe + n * o) + ")");
    }
  }
  function tt(e, t) {
    b = true;
    const r = -e * Ne,
      o = Ae;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ie(r);
      b = false;
      t();
      return;
    }
    let a = null;
    const n = (l) => {
      a === null && (a = l);
      const u = Math.min((l - a) / 1020, 1),
        f = e
          ? r + (o - r) * Math.exp(-5.7 * u) * (Math.cos(11 * u) + 0.5 * Math.sin(11 * u))
          : 5 * Math.sin(14 * u) * Math.exp(-3.3 * u);
      ie(u === 1 ? r : f);
      u < 1 ? (we = requestAnimationFrame(n)) : ((b = false), t());
    };
    we = requestAnimationFrame(n);
  }
  function Ce() {
    m(
      "#tabs",
      je
        .map((a, n) =>
          i(
            "mode",
            h(["lab", "flag", "demo"][n], 21) + Ye[n],
            a === c ? "current" : "",
            a,
            'aria-pressed="' + (c === a) + '"',
          ),
        )
        .join(""),
    );
    m(
      "#tools",
      i(
        "levels",
        h("trophy", 24) + "<b>" + d.awards.filter(Boolean).length + "</b><small>/ " + k.length + "</small>",
        "score",
        "",
        H("闯关成绩"),
      ) +
        oe("audio", d.sound ? "sound" : "muted", d.sound ? "关闭声音" : "开启声音") +
        oe("help", "help", "使用帮助"),
    );
    const e = c === "quest" ? "levels" : "setup",
      t = F(s.n),
      r = c === "quest" ? i("levels", "第 " + (d.level + 1) + " 关" + h("down", 15), "flag") : h("mark", 30),
      o = (a, n) => i(e, a + h("down", 15), "picker", n);
    m(
      "#mission",
      '<div class="question">' +
        r +
        "<div>从" +
        o(s.n + " 个", "number") +
        "小球中找出 1 个" +
        o(x(s.dir), "dir") +
        "的次品</div>" +
        N(s.dir + s.n) +
        '</div><div class="taskTools">' +
        i(
          "method",
          h("bulb", 20) + "<span>目标</span><b>" + t + " 次以内</b>",
          "target",
          "",
          H("了解称量次数"),
        ) +
        i(
          "new",
          h("refresh", 18) +
            "<span>" +
            (c === "quest" ? "重试" : c === "guide" ? "重演" : "换一题") +
            "</span>",
          "change",
        ) +
        "</div>",
    );
  }
  function ge() {
    const e = s.phase === "ready";
    for (let t of [0, 1]) et(t);
    p("#stage").className = "stage " + (L() ? "editable" : "");
    m(
      "#choices",
      A.slice(0, 2)
        .map((t, r) => {
          var n;
          const o = L() && r === s.side,
            a = !e && !b && ((n = C()) == null ? undefined : n.result) === (r === 0 ? 1 : -1) ? " heavy" : "";
          return i(
            "side",
            (o ? h("tick", 16) : "") + t + " <b>" + s.pans[r].length + "</b>",
            "panLabel p" + r + (o ? " selected" : "") + a,
            r,
            'aria-pressed="' + o + '" ' + (L() ? "" : "disabled"),
          );
        })
        .join(""),
    );
  }
  const $ = (e, t = "") => '<span class="orb ' + t + '"><span>' + e + "</span></span>";
  function me() {
    const e = s.pool,
      t = S(s.n)
        .map((r) => {
          const o = s.pans.findIndex((u) => u.includes(r)),
            a = !e.includes(r);
          let n = "slot" + (a ? " removed" : "") + (o < 0 ? "" : " in side" + o);
          const l = r + " 号球" + (a ? "，已排除" : "") + (o === -1 ? "" : "，" + A[o] + "上，点击取回");
          return i(
            "ball",
            $(r) + (o < 0 ? "" : "<i>" + ["左", "右"][o] + "</i>") + (a ? "<em></em>" : ""),
            n,
            r,
            H(l) + (L() ? "" : " disabled"),
          );
        })
        .join("");
    p("#balls").className = "balls " + (s.n > 18 ? "many" : s.n > 9 ? "medium" : "few");
    m("#balls", t);
  }
  function Ke(e) {
    const t = Qe(e.result, s.dir);
    return e.after.length === e.before.length
      ? "没有缩小范围，换种分法试试。"
      : (e.result === 0 ? "两盘平衡，次品没上盘。" : x(s.dir) + "的次品在" + A[t] + "。") +
          (e.after.length === 1
            ? "只剩 " + e.after[0] + " 号球。"
            : "还要检查 " + e.after.length + " 个球。");
  }
  function be() {
    const e = c === "guide",
      t = s.phase === "ready",
      r = s.pool.length === 1,
      o = s.phase === "think",
      a = s.phase === "done",
      n = e ? "先看分组，再观察天平的变化。" : "点球放入" + A[s.side] + "，也可直接拖到盘中";
    let l = b ? "天平正在摆动…" : t ? n : a ? "已找到 " + s.pool[0] + " 号球" : ce(C().result),
      u =
        t && !e
          ? i("clear", h("reset", 16) + "清空两盘", "emptyPans")
          : b
            ? ""
            : t
              ? i("method", h("book", 17) + "三分法", "emptyPans")
              : N(he(C().result), "听结果");
    m(
      "#bar",
      '<div class="prompt ' +
        (t ? "" : "res") +
        '" role="status">' +
        (t && !b ? "<strong>小球区</strong>" : "") +
        "<span>" +
        l +
        "</span></div>" +
        u,
    );
    let f;
    b
      ? (f = i("weigh", h("scale", 22) + "称量中…", "primary", "", "disabled"))
      : a
        ? (f =
            i("new", h("reset", 18) + "再来一次", "secondary") +
            i("report", h("book") + "实验报告", "primary"))
        : o
          ? (f =
              '<div class="infer"><b>次品在哪一组？</b><div>' +
              A.map((M, ze) => i("deduce", M, "secondary", ze)).join("") +
              "</div></div>")
          : e
            ? (f =
                i("method", h("book") + "看原理", "secondary") +
                i(
                  t ? "weigh" : r ? "solve" : "continue",
                  h(t ? "play" : r ? "search" : "go") + (t ? "演示称量" : r ? "揭晓答案" : "下一步分组"),
                  "primary",
                ))
            : (f =
                (t ? i("split", h("split") + "一键分组", "secondary") : "") +
                (t
                  ? i("weigh", h("scale", 23) + "开始称量", "primary")
                  : r
                    ? ""
                    : i("continue", h("go", 21) + "继续称量", "primary")) +
                i("answer", h("search", 21) + "我找到了", "find" + (r ? " ready" : "")));
    m("#moves", f);
  }
  function st() {
    const e = s.log.length,
      t = s.log
        .map((n, l) => {
          const u = n.result,
            f = l === e - 1 && s.phase === "think";
          return i(
            "entry",
            '<div class="row"><strong>第 ' +
              (l + 1) +
              ' 次</strong><b class="outcome ' +
              (u ? "" : "even") +
              '">' +
              (u ? ce(u) : "两盘平衡") +
              "</b>" +
              h("next", 16) +
              '</div><div class="pansText"><span>左　' +
              _(n.left) +
              "</span><span>右　" +
              _(n.right) +
              "</span></div><small>" +
              (f
                ? "请判断次品在哪一组"
                : n.after.length === 1
                  ? "待查　" + _(n.after) + " 号球"
                  : "剩余 " + n.after.length + " 个待查") +
              "</small>",
            "entry",
            l,
          );
        })
        .reverse()
        .join(""),
      r =
        '<div class="row recordHead"><h2>' +
        h("clipboard", 27) +
        "称量记录</h2>" +
        i("history", h("list", 17) + "查看全部", "all") +
        "</div>",
      o =
        '<div class="stats">' +
        [
          ["已称", e, "次"],
          ["待查", s.pool.length, "个"],
          ["已排除", s.n - s.pool.length, "个"],
        ]
          .map(([n, l, u]) => "<div><span>" + n + "</span><b>" + l + "</b> " + u + "</div>")
          .join("") +
        "</div>";
    m(
      "#records",
      r +
        o +
        '<div class="logs ' +
        (e ? "" : "lined") +
        '">' +
        (e
          ? t
          : '<div class="noLogs"><svg width="78" height="72" aria-hidden="true" viewBox="0 0 80 72"><g stroke="#92b7b5" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="8" width="46" height="59" rx="6" fill="#e4f2ef" transform="rotate(-8 37 35)"/><rect x="19" y="8" width="43" height="57" rx="5" fill="#fafeff"/><path d="M28 25h23M28 35h16M28 45h10"/><rect x="31" y="4" width="19" height="10" rx="3" fill="#c5e3df"/><path d="M45 48l22-23 7 6-22 24-11 3z" fill="#ffde8c"/><path d="m44 49 7 6m13-26 6 6"/></g></svg><p>还没有称量记录</p><span>称一称，看看哪边重吧！</span></div>') +
        "</div>",
    );
  }
  function rt() {
    const e = s.pool.length,
      t = X(s.pool),
      r = s.dir === "light" ? "较轻" : "较重",
      o = [t.left.length, t.right.length, t.rest.length];
    let a = "把 " + e + " 个球分成 " + o.join("、") + " 三组，先称数量相同的两组。";
    e === 2 && (a = "把两个球各放一边，" + r + "的那一个就是次品。");
    s.phase === "think" && (a = "要找" + x(s.dir) + "的球。天平下降的一边更重，上升的一边更轻。");
    s.phase === "shown" && (a = Ke(C()) + (e === 1 ? "" : "把待查的球继续分组。"));
    s.phase === "done" &&
      (a =
        "找到了！共称 " +
        s.log.length +
        " 次。" +
        (s.log.length <= F(s.n) ? "想一想，每次最多有几种结果？" : "试试三分法，争取用更少的次数。"));
    s.phase === "ready" && c === "quest" && (a = "每次两盘放同样多的球。称完后，自己判断次品在哪一组。");
    s.phase === "ready" &&
      c === "guide" &&
      (a =
        "左盘、右盘各放 " +
        t.left.length +
        " 个球，" +
        (t.rest.length ? "另有 " + t.rest.length + " 个待查球不上盘。" : "直接比较这两个球。"));
    m(
      "#advice",
      '<div class="coachTitle">' +
        h("bulb", 22) +
        "老师提示</div><p>" +
        a +
        "</p>" +
        i("method", "三分法原理" + h("next", 15), "textLink"),
    );
  }
  function D() {
    Y();
    Ce();
    ge();
    be();
    me();
    st();
    rt();
    ie(s.phase === "ready" ? 0 : -C().result * Ne);
  }
  function ke() {
    Y();
    ge();
    be();
    me();
  }
  function T(e, t = null) {
    G();
    P();
    m("#confetti", "");
    c = d.mode = e;
    t && (d.games[c] = t);
    s = Ee(c);
    D();
    window.scrollTo(0, 0);
  }
  function le(e, t) {
    const r = O(e, t, (s == null ? undefined : s.n) === e ? s.secret : 0, c === "guide");
    T(c, r);
  }
  function Ve(e) {
    L() && ((s.side = e), ke(), y());
  }
  function R(e, t) {
    if (!L()) return;
    const r = s.pans.findIndex((o) => o.includes(e));
    if (r !== t) {
      if (t !== -1 && s.pans[t].length >= Math.floor(s.n / 2)) {
        I("这一盘已放满，另一盘也要留出同样多的球。");
        return;
      }
      r !== -1 && (s.pans[r] = s.pans[r].filter((o) => o !== e));
      t !== -1 && (s.pans[t].push(e), s.pans[t].sort((o, a) => o - a), (s.side = t));
      ke();
      y("drop");
    }
  }
  function ee(e) {
    const t = X(s.pool);
    e ? (s.pans = [t.left, t.right]) : (s.pans = [[], []]);
    s.phase = "ready";
    s.side = 0;
    D();
  }
  function ot() {
    if (b || s.phase !== "ready") return;
    const [e, t] = s.pans;
    if (e.length !== t.length || !e.length) {
      const n =
        e.length || t.length
          ? "两盘数量要相同。左盘 " + e.length + " 个，右盘 " + t.length + " 个。"
          : "先在两边各放同样多的小球。";
      I(n);
      y("again");
      ((e.length && !t.length) || (t.length && !e.length)) && ((s.side = +!!e.length), ke());
      return;
    }
    const r = Je(e, t, s.secret, s.dir),
      o = Re(s.pool, e, t, r, s.dir),
      a = {
        left: [...e],
        right: [...t],
        before: [...s.pool],
        after: o,
        result: r,
      };
    j();
    y("weigh");
    tt(r, () => {
      s.log.push(a);
      c === "quest" ? (s.phase = "think") : ((s.pool = o), (s.phase = "shown"));
      D();
      d.sound && pe(he(r));
    });
    ge();
    be();
    me();
  }
  function at(e) {
    if (s.phase !== "think") return;
    const t = C(),
      r = Qe(t.result, s.dir);
    if (e !== r) {
      s.mistake = true;
      Y();
      const o =
        t.result === 0
          ? "两盘一样重，偏" + (s.dir === "light" ? "轻" : "重") + "的球会在盘上吗？"
          : "找" + x(s.dir) + "的球，要看" + (s.dir === "light" ? "上升" : "下降") + "的那一边。";
      I(o);
      y("again");
      return;
    }
    s.phase = "shown";
    s.pool = t.after;
    D();
    y("right");
    I("判断正确！" + (s.pool.length > 1 ? "还剩 " + s.pool.length + " 个球。" : "现在可以指出次品了。"));
  }
  function Ie() {
    s.pool.length === 1 &&
      ((s.phase = "done"),
      c === "quest" && (d.awards[d.level] = Math.max(d.awards[d.level], He())),
      D(),
      Se(),
      Xe(),
      y("win"),
      d.sound && nt());
  }
  function nt() {
    K.src = fe(re.success);
    K.play().catch(() => {});
  }
  let B = 0;
  function it() {
    B = 0;
    const e = "哪个球是次品？",
      t = S(s.n)
        .map((r) => i("guess", $(r), "guess", r, H("选择 " + r + " 号球")))
        .join("");
    w(
      e,
      '<p class="muted">你要找的是<b>' +
        x(s.dir) +
        '</b>的小球。选中一个号码，再确认答案。</p><div class="guessGrid">' +
        t +
        '</div><p id="feedback" role="status">请根据称量记录作出判断。</p>',
      i("close", "继续实验", "secondary") + i("confirm", "确认答案", "primary", "", "disabled"),
      "guessDialog",
    );
  }
  function lt(e) {
    B = e;
    W(".guess").forEach((t) => {
      t.classList.toggle("picked", +t.dataset.v === e);
      t.setAttribute("aria-pressed", String(+t.dataset.v === e));
    });
    p("#feedback").textContent = "你选择了 " + e + " 号球。";
    p("[data-a=confirm]").disabled = false;
  }
  function dt() {
    if (!B) return;
    if (s.pool.length === 1 && s.pool[0] === B) {
      Ie();
      return;
    }
    const e = s.pool.includes(B);
    e || ((s.mistake = true), Y());
    p("#feedback").textContent = e
      ? "还有 " + s.pool.length + " 个球可能是次品，证据不够。再称一称，直到只剩一个。"
      : B + " 号球已被称量结果排除，再想想看。";
    d.sound && pe("again");
  }
  function Se() {
    const e = s.log.length,
      t = F(s.n),
      r = He(),
      o =
        e < t
          ? "这次正好提前锁定了次品。要保证每种情况都能找到，最多需要 " + t + " 次。"
          : e === t
            ? "达成了 " + t + " 次以内找到的目标！"
            : "下一次试试把小球尽量平均分成三组，争取 " + t + " 次内找到。",
      a = c === "quest" ? "第 " + (d.level + 1) + " 关 · 挑战成功" : "成功找出次品";
    let n =
      '<div class="reveal">' +
      $(s.pool[0]) +
      "<h3>" +
      s.pool[0] +
      " 号球" +
      x(s.dir) +
      "</h3><p>从 " +
      s.n +
      " 个小球中，称了 " +
      e +
      " 次。</p></div>";
    c === "quest" &&
      (n +=
        '<div class="rating">' +
        Ze(r) +
        '</div><p class="tiny">找对得一星，次数达标加一星，独立分组且推理无误再加一星。</p>');
    n += '<p class="note">' + o + "</p>" + i("history", h("list", 17) + "回看称量过程", "textLink");
    const l =
      c === "quest"
        ? i(
            d.level === k.length - 1 ? "levels" : "next",
            d.level === k.length - 1 ? "查看成绩" : "下一关" + h("go", 18),
            "primary",
          )
        : i("new", h("reset", 17) + (c === "guide" ? "再看一次" : "再来一题"), "primary");
    w(a, n, i("close", "返回", "secondary") + l);
  }
  let g = null,
    U = 0;
  function Fe(e, t) {
    const r = p("#stage").getBoundingClientRect();
    if (t < r.top || t > r.bottom || e < r.left || e > r.right) return -1;
    const o = (e - r.left) / r.width;
    return o < 0.45 ? 0 : o > 0.55 ? 1 : -1;
  }
  function ve() {
    var e;
    (e = p("#floatBall")) == null || e.remove();
    p("#stage").removeAttribute("data-hover");
    document.body.classList.remove("dragging");
    g = null;
  }
  document.addEventListener("pointerdown", (e) => {
    if (((U = 0), !Q.hidden || !L() || b || g || e.button !== 0 || !e.isPrimary)) return;
    const t = e.target.closest("[data-a=ball],[data-on]");
    if (!t) return;
    const r = Number(t.dataset.on || t.dataset.v);
    g = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      n: r,
      from: s.pans.findIndex((o) => o.includes(r)),
      moving: false,
    };
  });
  document.addEventListener(
    "pointermove",
    (e) => {
      if (!g || e.pointerId !== g.id) return;
      const t = e.clientX,
        r = e.clientY;
      !g.moving &&
        Math.hypot(t - g.x, r - g.y) > 7 &&
        ((g.moving = true),
        document.body.classList.add("dragging"),
        document.body.insertAdjacentHTML("beforeend", '<div id="floatBall">' + $(g.n) + "</div>"));
      g.moving &&
        (e.preventDefault(),
        (p("#floatBall").style.transform = "translate(" + t + "px," + r + "px) translate(-50%,-58%)"),
        (p("#stage").dataset.hover = Fe(t, r)));
    },
    {
      passive: false,
    },
  );
  document.addEventListener("pointercancel", ve);
  document.addEventListener("pointerup", (e) => {
    if (!(!g || e.pointerId !== g.id)) {
      if (g.moving) {
        U = performance.now() + 330;
        const t = Fe(e.clientX, e.clientY);
        (t >= 0 || (g.from !== -1 && e.clientY > p("#stage").getBoundingClientRect().bottom)) && R(g.n, t);
      } else
        e.pointerType === "touch" &&
          ((U = performance.now() + 330), j(), P(), R(g.n, g.from < 0 ? s.side : -1));
      ve();
    }
  });
  window.addEventListener("blur", ve);
  const Ze = (e) =>
      E(3, (t) => '<span class="' + (t < e ? "earned" : "faded") + '">' + h("star", 23) + "</span>"),
    ct = (e) => (e.length ? e.map((t) => "<i>" + t + "</i>").join("") : "无");
  function Me(e) {
    if (!s.log.length) {
      w(
        "称量记录",
        '<p class="note">每称一次，都会记下左盘、右盘上的球和称量结果。先在左右盘放入同样多的小球试试吧。</p>',
        i("close", "去实验", "primary"),
      );
      return;
    }
    const t = c === "quest" && s.phase === "think",
      r = s.log
        .map((o, a) => {
          const n = t && a === s.log.length - 1,
            l = (u, f) => '<div class="historyRow"><b>' + u + "</b><div>" + ct(f) + "</div></div>";
          return (
            '<article id="row' +
            a +
            '"><div class="row"><strong>第 ' +
            (a + 1) +
            " 次 · " +
            ce(o.result) +
            "</strong>" +
            N(he(o.result), "听称量结果") +
            "</div>" +
            l("左盘", o.left) +
            l("右盘", o.right) +
            (n ? "" : l("待查", o.after)) +
            "<p>" +
            (n ? "等待你判断次品在哪一组。" : Ke(o)) +
            "</p></article>"
          );
        })
        .reverse();
    if (
      (w("称量记录 · " + s.log.length + " 次", r.join(""), i("close", "返回实验", "primary"), "history"),
      e !== undefined)
    ) {
      const o = p("#row" + e);
      o.classList.add("high");
      o.scrollIntoView({
        block: "center",
      });
    }
  }
  function xe() {
    const e = s.pool.length === 1 ? s.n : s.pool.length,
      { left: t, right: r, rest: o } = X(S(e)),
      a = F(e),
      l = [t.length, r.length, o.length]
        .map(
          (f, M) =>
            "<div><b>" +
            A[M] +
            "</b><strong>" +
            f +
            ' 个</strong><div class="dots">' +
            E(f, () => "<i></i>") +
            "</div></div>",
        )
        .join(""),
      u =
        '<div class="row"><h3>' +
        e +
        " 个球怎么分？</h3>" +
        N("method", "听讲解", "听讲解") +
        '</div><p class="text">把待查的球尽量平均分成三组，选两组数量相同的来称。' +
        (e === 2 ? "只有两个球时，左右盘各放一个。" : "") +
        '</p><div class="groups">' +
        l +
        '</div><div class="rules"><p><b>天平平衡</b>　' +
        (o.length ? "次品在没上盘的 " + o.length + " 个球里。" : "所有待查球都已上盘，不会出现平衡。") +
        "</p><p><b>左重右轻</b>　查" +
        (s.dir === "light" ? "右盘" : "左盘") +
        "的 " +
        t.length +
        " 个球。</p><p><b>右重左轻</b>　查" +
        (s.dir === "light" ? "左盘" : "右盘") +
        "的 " +
        t.length +
        ' 个球。</p></div><div class="row smallTitle"><h3>怎样保证找出来？</h3>' +
        N("limit", "听次数规律") +
        '</div><p class="text">每次称量最多有三种结果。' +
        (a === 1
          ? "这次把两个球各放一边，称 <b>1 次</b>就能确定次品。"
          : a -
            1 +
            " 次最多分清 " +
            3 ** (a - 1) +
            " 个球。要从 " +
            e +
            " 个球里保证找到次品，至少要准备称 <b>" +
            a +
            " 次</b>。每次把待查的球继续分组，直到只剩一个。") +
        '</p><div class="capacity">' +
        [3, 9, 27]
          .map(
            (f, M) =>
              '<div class="' +
              (M + 1 === a ? "on" : "") +
              '">' +
              (M + 1) +
              " 次<b>最多 " +
              f +
              " 个</b></div>",
          )
          .join("") +
        "</div>";
    w(
      "三分法原理",
      u,
      i("close", "知道了", "secondary") +
        (c === "guide" ? i("new", "重新演示", "primary") : i("watch", "看分步演示", "primary")),
      "method",
    );
  }
  function ht() {
    const e = [
        ["选一盘，放小球", "先点“左盘”或“右盘”，再点下方的小球。也可以拖到盘中。点已放好的球就能取回。"],
        [
          "两边要放一样多",
          "放好后点“开始称量”。下降的一边较重，上升的一边较轻。也可以点“一键分组”看怎样分。",
        ],
        [
          "根据结果排除",
          "平衡时，排除两盘上的球。不平衡时，找轻球就查轻的一边，找重球就查重的一边。灰色球是已排除的正品，仍然可以用来称。",
        ],
        ["确认答案", "根据记录，直到只剩一个球可能是次品。点“我找到了”，选择号码并确认。"],
      ],
      t =
        '<div class="row"><h3>天平怎么玩？</h3>' +
        N("help", "听玩法", "听玩法") +
        "</div>" +
        e
          .map(
            ([r, o], a) =>
              '<div class="helpLine"><i>' + (a + 1) + "</i><div><b>" + r + "</b><p>" + o + "</p></div></div>",
          )
          .join("") +
        '<p class="tiny">闯关需要自己判断次品在哪一组。每关最多三颗星。关闭声音后还可以主动点读。' +
        (Te ? "进度保存在当前浏览器。" : "浏览器无法保存，关闭后将失去进度。") +
        "</p>";
    w("实验说明", t, i("method", "三分法原理", "secondary") + i("close", "开始实验", "primary"));
  }
  let v;
  function qe() {
    v = {
      n: s.n,
      dir: s.dir,
    };
    const e = S(26)
        .map((r) => i("num", r + 1, "", r + 1))
        .join(""),
      t = i("dir", "偏轻", "", "light") + i("dir", "偏重", "", "heavy");
    w(
      "设置题目",
      '<div class="row"><h3>小球数量</h3><b id="chosen"></b></div><div class="nums">' +
        e +
        '</div><div class="row"><h3>次品特点</h3><div class="bias">' +
        t +
        '</div></div><p id="suggest" class="note"></p><p class="tiny">开始新题后，本局称量记录会清空。</p>',
      i("close", "取消", "secondary") + i("apply", "开始新题", "primary"),
      "setup",
    );
    de();
  }
  function de() {
    for (const e of W(".nums button,.bias button")) {
      const t = [String(v.n), v.dir].includes(e.dataset.v);
      e.classList.toggle("on", t);
      e.setAttribute("aria-pressed", t);
    }
    m("#chosen", v.n + " 个");
    m("#suggest", "只有一个球" + x(v.dir) + "，其余球一样重。试着在 " + F(v.n) + " 次称量以内找到它。");
  }
  function te() {
    const e = d.awards.filter(Boolean).length,
      t = d.awards.reduce((a, n) => a + n, 0),
      r = k
        .map(([a, n], l) =>
          i(
            "level",
            "<b>第 " +
              (l + 1) +
              " 关</b><span>" +
              a +
              " 个 · " +
              x(n) +
              '</span><div class="rating">' +
              Ze(d.awards[l]) +
              "</div>",
            c === "quest" && l === d.level ? "on" : "",
            l,
          ),
        )
        .join(""),
      o =
        '<div class="row"><h3>完成 ' +
        e +
        " / " +
        k.length +
        ' 关</h3><strong class="trophy">' +
        h("star") +
        t +
        " / " +
        k.length * 3 +
        '</strong></div><div class="levelGrid">' +
        r +
        '</div><p class="tiny">找对、次数达标、独立分组且推理无误，各得一星。重练保留最好成绩。选择其他关卡会开始新题。</p>';
    w(
      "闯关挑战",
      o,
      i("close", "返回", "secondary") +
        i(
          "questStart",
          c !== "quest" && d.games.quest ? "继续闯关" : c === "quest" ? "重试本关" : "开始挑战",
          "primary",
        ),
      "challenge",
    );
  }
  function se(e) {
    d.level = e;
    const [t, r] = k[e];
    T("quest", O(t, r));
  }
  function ft() {
    if (s.phase === "done" || (!s.log.length && (!s.pans.flat().length || c === "guide"))) {
      le(s.n, s.dir);
      return;
    }
    w(
      c === "guide" ? "重新演示" : "重新开始",
      '<p class="text">本局的称量记录会清空，' +
        (c === "guide" ? "从第一步重新演示。" : "次品将重新随机安排。") +
        "已获得的星星会保留。</p>",
      i("close", "继续本局", "secondary") + i("confirmNew", "重新开始", "primary"),
    );
  }
  function Le(e, t) {
    const r = Number(t);
    if (e === "read") {
      pe(t);
      return;
    }
    switch (
      (j(),
      P(),
      ["weigh", "ball", "audio", "confirm", "solve", "side", "deduce", "split"].includes(e) || y(),
      e)
    ) {
      case "close":
        G();
        break;
      case "audio":
        d.sound = !d.sound;
        Ce();
        Y();
        y();
        I(d.sound ? "声音已打开" : "已静音，仍可主动点读");
        break;
      case "help":
        ht();
        break;
      case "mode":
        t === c
          ? t === "quest"
            ? te()
            : t === "guide"
              ? xe()
              : qe()
          : t === "quest" && !d.games.quest
            ? te()
            : T(t);
        break;
      case "levels":
        te();
        break;
      case "questStart":
        c !== "quest" && d.games.quest ? T("quest") : se(d.level);
        break;
      case "level":
        c === "quest" && r === d.level && s.phase !== "done" ? G() : se(r);
        break;
      case "next":
        se(d.level + 1);
        break;
      case "new":
        ft();
        break;
      case "confirmNew":
        le(s.n, s.dir);
        break;
      case "method":
        xe();
        break;
      case "watch":
        T("guide", O(s.n, s.dir, 0, true));
        break;
      case "setup":
        qe();
        break;
      case "num":
        v.n = r;
        de();
        break;
      case "dir":
        v.dir = t;
        de();
        break;
      case "apply":
        le(v.n, v.dir);
        break;
      case "side":
        Ve(r);
        break;
      case "ball":
        R(r, s.pans.some((o) => o.includes(r)) ? -1 : s.side);
        break;
      case "clear":
        ee(false);
        break;
      case "split":
        s.assisted = true;
        ee(true);
        y("drop");
        break;
      case "weigh":
        ot();
        break;
      case "deduce":
        at(r);
        break;
      case "history":
        Me();
        break;
      case "entry":
        Me(r);
        break;
      case "answer":
        it();
        break;
      case "guess":
        lt(r);
        break;
      case "confirm":
        dt();
        break;
      case "continue":
        ee(c === "guide");
        break;
      case "solve":
        Ie();
        break;
      case "report":
        Se();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.detail && performance.now() < U) return;
    const t = e.target.closest("[data-a]");
    if (b) {
      (t == null ? undefined : t.dataset.a) === "audio" && Le("audio", "");
      return;
    }
    if (e.target === Q) {
      G();
      return;
    }
    if (t && !t.disabled) {
      Le(t.dataset.a, t.dataset.v);
      return;
    }
    const r = e.target.closest("[data-on]"),
      o = e.target.closest("[data-side]");
    r ? R(+r.dataset.on, -1) : o && Ve(+o.dataset.side);
  });
  $e();
  T(d.mode);
})();
