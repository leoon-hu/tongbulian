(() => {
  const ne = [
      [3, 2, "779cc524fbb7"],
      [1, 1, "63351cba37c7"],
      [2, 1, "a81f597530d6"],
      [1, 2, "250fa22a8155"],
      [2, 2, "190b5ebc22b1"],
      [3, 1, "565067fb3cfd"],
      [4, 1, "f50b327a501f"],
      [1, 3, "c0513fd9e500"],
      [2, 3, "3c04c45b30b3"],
      [1, 4, "5bd894c41150"],
      [3, 0, "c2b2f2d2b09f"],
      [0, 2, "4b53756b37b2"],
      [0, 1, "906b4ef3fda5"],
      [2, 0, "bc441c19e474"],
      [0, 4, "0dcd39e72ccf"],
      [5, 0, "71212db91d10"],
      [0, 0, "50cf10796161"],
      [0, 5, "4f9c5b08a1a2"],
      [0, 3, "daff5683ae34"],
      [1, 0, "1e6cdb0cf7cf"],
      [4, 0, "19bbd0ae37c0"],
      [3, 3, "c6cc454e7d26"],
      [4, 2, "446c8f2a33ce"],
      [1, 5, "63247339db07"],
      [5, 1, "7927d62e2ba1"],
      [2, 4, "15990efe4053"],
      [0, 6, "9317790639c7"],
      [6, 0, "eee00dfa8a98"],
      [3, 4, "4d75c1cfb3aa"],
      [2, 5, "529245b2d331"],
      [5, 2, "6668e4390dd3"],
      [1, 6, "b0c2cfcf3ccd"],
      [7, 0, "48c9efa3030e"],
      [4, 3, "14c1efebe616"],
      [6, 1, "7f06d5c3c79b"],
      [0, 7, "6b6db7de2c01"],
      [5, 3, "1f46e52307e0"],
      [1, 7, "c63906068d4c"],
      [2, 6, "1b1b78aa0c32"],
      [4, 4, "838c79e1e121"],
      [7, 1, "ff839d16aef8"],
      [3, 5, "3fdc34028ebd"],
      [6, 2, "4099a417b594"],
      [8, 0, "b2d940aaf574"],
      [4, 5, "602ce26cb4f5"],
      [0, 8, "4915fb985ab1"],
      [3, 6, "328a7497e05b"],
      [2, 7, "e565f819ca7a"],
      [8, 1, "b202dd4891e3"],
      [5, 4, "cd8d0d0dfb0a"],
      [9, 0, "7ee554cf3deb"],
      [1, 8, "f2f459342ad1"],
      [7, 2, "f1245f5292e3"],
      [6, 3, "8a7dac365bfa"],
      [0, 9, "cc92125db19f"],
      [9, 1, "f6d7529a62f9"],
      [2, 8, "ccae371a9986"],
      [7, 3, "1f84767e4a7b"],
      [4, 6, "df7bd7449116"],
      [5, 5, "424475db128d"],
      [1, 9, "802445e4917e"],
      [6, 4, "13a122a45f54"],
      [3, 7, "46a17553d139"],
      [8, 2, "0d83e6039e5b"],
      [0, 10, "6fc4eb8da033"],
      [10, 0, "79926fd82ad9"],
      "57aa547cfe44",
      "bb0e47c26107",
      "c4b458773677",
      "d83449bdf4bc",
      "c5143f62b9b9",
      "8890a0037312",
      "6cb3415ae50f",
      "d3eb10ec6f29",
      "ee0caebd09d8",
      "1193e8a89f8d",
      "0ef925d62489",
      "4b07a6bb8444",
      "b1e7dc317982",
      "7e3ae5d20449",
      "ee5fb5afbcf3",
      "0ebd449e31fd",
      "6feac421982b",
      "88747e9da1e5",
    ],
    w = ne.slice(0, 66),
    U = ne.slice(66, 73),
    ve = ne.slice(73),
    l = (e) => document.querySelector(e),
    J = (e) => Array.from(document.querySelectorAll(e)),
    $ = l("#board"),
    A = l("#modal"),
    re = l("#shade"),
    p = l("#read"),
    Z = l("#fx"),
    ie = {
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
    u = (e, t = 20) =>
      `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e === "pause" ? 4 : e === "check" ? 3 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="${ie[e]}"/></svg>`,
    Ae = {
      map: '<path d="m3 8 9-4 9 4 9-4 2 22-11 4-9-4-10 4Z" fill="#fff3b2" stroke="#7653a5" stroke-width="2"/><path d="m4 16 10 4 5-4 11 5v4l-9 4-8-4-10 4Z" fill="#73df9c"/><path d="M11 5v21m10 3V9" stroke="#efa54d" stroke-width="1.7"/><path d="M16 10C16-1 31-1 31 10Q30 15 23 21Q16 14 16 10" fill="#ff6e54" stroke="#c93f4b" stroke-width="1.4"/><circle cx="23.5" cy="9" r="3.5" fill="white"/>',
      bolt: '<path d="M16 2h12l-8 12h8L10 32l4-14H6Z" fill="#ffcb2c" stroke="#fb8e19" stroke-width="2" stroke-linejoin="round"/><path d="M17 3h9L12 16H8Z" fill="#fff49c"/><path d="M16 17h8L12 28Z" fill="#ffe864"/>',
      book: '<g transform="rotate(8 16 16)"><rect x="5" y="3" width="24" height="29" rx="4" fill="#c83162"/><rect x="7" y="22" width="22" height="8" rx="3" fill="#fff3d4"/><rect x="5" y="2" width="24" height="24" rx="4" fill="#ff7870"/><path d="M10 3v22m3 2v6l3-2 3 2v-6" fill="#60dbff" stroke="#cf4356" stroke-width="1.4"/><path d="M15 9h9m-9 5h7" stroke="white" stroke-width="2.6" stroke-linecap="round"/></g>',
      star: '<path d="M15.2 3Q17 0 19 3L23 11 32 12Q35 13 33 16L26 22 28 30Q28 34 25 32L17 28 9 32Q6 34 6 30L8 22 1 16Q-1 13 2 12L11 11Z" fill="#ffb515" stroke="#e9880c" stroke-width="1.6"/><path d="M17 3 21 13 31 14 23 20 26 29 17 24 8 29 11 20 3 14 13 13Z" fill="#ffda39"/><path d="M17 3v15L3 14l10-1Z" fill="#fff492"/><path d="m17 18 14-4-8 6 3 9Z" fill="#ffc020"/>',
      lamp: '<path d="M12 24c0-5-6-5-6-12A11 11 0 1 1 28 12C28 19 22 19 22 24Z" fill="#ffdb49" stroke="#ee971b" stroke-width="2"/><path d="M11 12q0-5 5-6" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M15 24v-7l-3-3m7 10v-7l3-3" fill="none" stroke="#f6980f" stroke-width="2"/><rect x="11" y="24" width="12" height="6" rx="2.6" fill="#6874ac"/><rect x="14" y="30" width="6" height="2" rx="1" fill="#55639c"/><path d="M12 27h10" stroke="#c4dcff"/>',
    },
    M = (e, t = 24) =>
      `<svg aria-hidden="true" class="art ${e}" width="${t}" height="${t}" viewBox="0 0 34 34">${Ae[e]}</svg>`,
    o = (e, t, s = "", n = "", i = "") =>
      `<button type="button" data-a="${e}" class="${s}" ${n ? 'aria-label="' + n + '"' : ""} ${i}>${t}</button>`,
    I = u("arrow"),
    Xe = u("next", 17),
    be = (e) =>
      '<span class="stars">' +
      [1, 2, 3].map((t) => (e >= t ? M("star", 30) : u("star", 29))).join("") +
      "</span>",
    Y = (e, t = 0) =>
      Array.from(
        {
          length: e,
        },
        (s, n) => n + t,
      ),
    te = (e) => {
      e = e.slice();
      for (let t = e.length - 1; t; t--) {
        const s = Math.floor(Math.random() * (t + 1));
        [e[t], e[s]] = [e[s], e[t]];
      }
      return e;
    };
  ie.play = "M7 3v18l14-9Z";
  ie.pen = "m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Z M14 6l4 4";
  const oe = [
      "苹果合起来",
      "数数一共几个",
      "认识数字零",
      "红黄好朋友",
      "加一加",
      "凑成七",
      "凑成八",
      "数数两组苹果",
      "九个苹果",
      "凑成十",
      "小熊的挑战",
    ],
    ge = "orchard.pond.v2.apple",
    ke = () => ({
      level: 0,
      runs: {},
      best: Array(11).fill(0),
      errors: [],
      sound: true,
    });
  let r = ke(),
    m = null,
    x = "",
    P = null,
    T = "",
    ue = false,
    fe,
    f = false,
    V = 0,
    b = [3, 2];
  try {
    const e = JSON.parse(localStorage.getItem(ge));
    e && e.best.length === 11 && e.runs && oe[e.level] && Array.isArray(e.errors) && (r = e);
  } catch {}
  const G = () => {
    try {
      localStorage.setItem(ge, JSON.stringify(r));
    } catch {
      ue || ((ue = true), R("浏览器暂时不能存进度，仍可继续练习"));
    }
  };
  function R(e) {
    const t = l("#toast");
    clearTimeout(fe);
    t.textContent = e;
    t.classList.add("shown");
    fe = setTimeout(() => t.classList.remove("shown"), 1750);
  }
  const ye = (e) => "./audio/" + e + ".mp3";
  function H() {
    J('[data-a^="say-"]').forEach((e) => {
      const t = !p.paused && e.dataset.a === "say-" + T;
      if (t === e.classList.contains("speaking")) return;
      e.classList.toggle("speaking", t);
      e.setAttribute("aria-pressed", String(t));
      const s = e.querySelector("svg");
      s && (s.outerHTML = u(t ? "pause" : "audio", Number(s.getAttribute("width"))));
    });
  }
  function N() {
    T = "";
    p.pause();
    Z.pause();
    p.onerror = null;
    H();
  }
  function O(e, t = false) {
    if (t && !r.sound) return;
    if (e === T && !p.paused && !t) {
      p.pause();
      H();
      return;
    }
    Z.pause();
    (T !== e || p.error || t) && (p.pause(), (T = e), (p.src = ye(e)));
    const s = () => {
      T === e && (N(), t || R("播放未成功，请再点一次"));
    };
    p.onerror = s;
    p.play()
      .then(H)
      .catch((n) => {
        n.name !== "AbortError" && s();
      });
    H();
  }
  function L(e) {
    !r.sound || !p.paused || (Z.pause(), (Z.src = ye(e)), (Z.volume = 0.46), Z.play().catch(() => {}));
  }
  p.onended = () => {
    T = "";
    H();
  };
  p.onpause = H;
  const F = (e, t = "", s = "round", n = "听题") => o("say-" + e, u("audio", 20) + t, "listen " + s, n),
    C = (e) => w[e][0] + 1 * w[e][1],
    ae = (e) => w[e][0] + " + " + w[e][1],
    _ = (e) => ({
      ids: e,
      marks: [],
      card: null,
      done: false,
    }),
    g = () => m || r.runs[r.level] || (r.runs[r.level] = _(Y(6, r.level * 6))),
    E = () => g().ids[g().marks.length],
    v = () => g().card,
    Q = () => w[E()],
    q = () => m && m.free,
    Ne = () => g().marks.length + 1 === g().ids.length,
    ce = (e) => "第 " + (e + 1) + " 关",
    Me = (e) => (e === 6 ? 3 : e >= 4 ? 2 : 1),
    X = () => v().moved.length === Q()[1];
  function ze(e) {
    const t = C(e),
      s = Be(t);
    return {
      moved: [],
      counted: [],
      miss: [],
      solved: false,
      choices: s,
    };
  }
  function Be(e) {
    const t = te([e - 1, e + 1, e + 2, e - 2].filter((s) => s >= 0 && s <= 10));
    return te([e, ...t.slice(0, 2)]);
  }
  function we() {
    const e = g(),
      t = e.card,
      s = m
        ? o("return", u("prev", 16) + "回闯关", "flag")
        : o("levels", u("flag", 17) + ce(r.level) + u("down", 15), "flag"),
      n = e.ids
        .map(
          (i, c) =>
            '<i class="' +
            (c < e.marks.length ? "past" : c === e.marks.length ? (t.solved ? "past" : "now") : "") +
            '"></i>',
        )
        .join("");
    return (
      '<div class="progress">' +
      s +
      (q()
        ? '<b class="freeTitle">自由摆一摆</b>' + o("setup", u("pen", 17) + "换数字", "small")
        : '<div class="steps">' +
          (m ? "重练" : "") +
          n +
          "<strong>" +
          (e.marks.length + 1) +
          "<small> / " +
          e.ids.length +
          '</small></strong></div><span class="score">' +
          M("star", 26) +
          " " +
          (e.marks.filter((i) => i.first).length + Number(t.solved && !t.miss.length)) +
          "</span>") +
      "</div>"
    );
  }
  function W() {
    l("#left").innerHTML =
      o("levels", M("map") + "关卡", "nav") +
      o(
        "errors",
        M("book", 23) + "错题本" + (r.errors.length ? '<i class="badge">' + r.errors.length + "</i>" : ""),
        "nav",
      );
    l("#right").innerHTML =
      o("setup", M("lamp", 23) + "自由摆", "nav") +
      o(
        "sound",
        u(r.sound ? "audio" : "mute", 21),
        "nav round",
        r.sound ? "关闭音效" : "开启音效",
        'aria-pressed="' + r.sound + '"',
      ) +
      o("help", u("help", 23), "nav round", "玩法说明");
  }
  const D = () => {
    const [e, t] = Q(),
      s = v(),
      n = (i) => !s.moved.includes(i);
    return [[...Y(e), ...s.moved], Y(t, e).filter(n)];
  };
  function Ve() {
    const e = v(),
      [t, s] = Q(),
      n = C(E()),
      i = s - e.moved.length,
      c = e.moved.length > 0;
    let a, d;
    e.solved
      ? ((a = "答对啦！一共有 <b>" + n + "</b> 个苹果"), (d = 4))
      : !n && !i
        ? ((a = "一个也没有，用哪个数表示呢？"), (d = 5))
        : s
          ? i > 0
            ? ((a = (c ? "再点" : "点") + " <b>" + i + "</b> 个黄苹果，移到左边"), (d = 1))
            : ((a = "数一数，一共有几个苹果？"), (d = 2))
          : ((a = "没有黄苹果，一共有几个苹果？"), (d = 3));
    return F(U[d], "<span>" + a + "</span>", "prompt", "听提示，" + a.replace(/<[^>]+>/g, ""));
  }
  function Re(e, t) {
    const s = v(),
      n = s.counted.indexOf(e),
      i = e >= Q()[0],
      c = i ? "gold" : "red",
      a = !X() && i && !s.moved.includes(e);
    let d = a ? "把黄苹果移到左边" : X() ? "点数苹果" : i ? "已移动的黄苹果" : "红苹果";
    return o(
      "piece-" + e,
      "<i></i>" + (n === -1 ? "" : "<span>" + (n + 1) + "</span>"),
      "piece " + c + (a ? " active" : "") + (n < 0 ? "" : " counted"),
      d,
      'data-p="' + e + '"',
    );
  }
  function ee(e, t) {
    const s = e.length,
      n = s <= 2 ? Math.max(1, s) : s <= 4 ? 2 : Math.ceil(s / 2);
    return (
      '<div class="group ' +
      t +
      " size" +
      Math.min(s, 8) +
      '" style="--cols:' +
      n +
      '">' +
      (s ? e.map((i) => Re(i)).join("") : '<div class="nil" aria-label="没有苹果">0</div>') +
      "</div>"
    );
  }
  function Oe() {
    const [e, t] = D();
    return t.length
      ? '<div class="parts" style="--portion:' +
          Math.max(33, Math.min(67, 50 + (e.length - t.length) * 4)) +
          '%">' +
          ee(e, "redbox") +
          '<div class="join" aria-hidden="true">+</div>' +
          ee(t, "goldbox") +
          "</div>"
      : ee(e, "full");
  }
  function De() {
    const [e, t, s] = Q(),
      n = v();
    return (
      o("againScene", u("undo", 18) + "<span>重摆</span>", "reset", "重新摆放") +
      '<div class="sum"><b>' +
      e +
      "</b><em>+</em><b>" +
      t +
      '</b><em>=</em><output class="' +
      (n.solved ? "win" : "") +
      '">' +
      (n.solved ? C(E()) : "?") +
      "</output></div>" +
      F(s, "<span>听题</span>", "play", "听算式")
    );
  }
  function Ie() {
    const e = v();
    if (e.solved)
      return (
        '<div class="advance">' +
        o("againScene", u("undo") + "再摆一次", "minor") +
        o(q() ? "setup" : "next", (q() ? "换一道题" : Ne() ? "看成绩" : "下一题") + I, "primary") +
        "</div>"
      );
    const t = f ? "disabled" : "";
    return (
      '<div class="options">' +
      e.choices
        .map((s, n) => {
          const i = e.miss.includes(s);
          return o(
            "pick-" + n,
            s + (i ? u("close", 17) : ""),
            "choice choice" + n + (i ? " nope" : ""),
            "选择 " + s,
            i ? "disabled" : t,
          );
        })
        .join("") +
      "</div>"
    );
  }
  function Fe() {
    const e = v();
    return (
      '<span class="rule"></span><strong>' +
      (e.solved
        ? "真棒，算对了！"
        : f
          ? "跟着一起数一数"
          : e.miss.length
            ? "再数一数，选一选"
            : "选出正确答案") +
      '</strong><span class="rule"></span>'
    );
  }
  function K() {
    const e = g();
    if ((W(), e.done)) {
      Pe();
      return;
    }
    e.card || (e.card = ze(E()));
    $.innerHTML =
      we() +
      '<div class="line"><div id="prompt"></div><div id="demoBtn"></div></div><div id="scene"></div><div class="formula"></div><div class="command"></div><div id="choices"></div>';
    h();
  }
  function h() {
    l("#prompt").innerHTML = Ve();
    l("#demoBtn").innerHTML = o("demo", u(f ? "pause" : "play", 15) + (f ? "停止" : "演示"), "demo");
    l("#scene").innerHTML = Oe();
    l(".formula").innerHTML = De();
    l(".command").innerHTML = Fe();
    l("#choices").innerHTML = Ie();
    l(".progress").outerHTML = we();
    xe();
    H();
    G();
  }
  function xe() {
    J("#scene .group").forEach((e) => {
      const t = e.clientWidth,
        s = Math.min(e.clientHeight, l("#scene").clientHeight - 4),
        n = Number(e.style.getPropertyValue("--cols")),
        i = e.querySelectorAll(".piece").length;
      if (!i) return;
      const c = Math.floor(Math.min((t - 10) / n, ((s - 8) / (i > n ? 2 : 1)) * 1, 112));
      e.style.setProperty("--dim", Math.max(18, c) + "px");
    });
  }
  const Le = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function le() {
    const e = l("#scene").getBoundingClientRect(),
      t = {};
    J("#scene .piece").forEach((s) => {
      const n = s.getBoundingClientRect();
      t[s.dataset.p] = {
        x: n.x - e.x,
        y: n.y - e.y,
        w: n.width,
        h: n.height,
      };
    });
    return t;
  }
  function Te(e) {
    if (Le() || !$.animate) return;
    const t = le();
    for (const s of Object.keys(e)) {
      const n = e[s],
        i = t[s];
      if (i) {
        const c = n.x + n.w / 2 - i.x - i.w / 2,
          a = n.y + n.h / 2 - i.y - i.h / 2;
        Math.abs(c) + Math.abs(a) > 2 &&
          l('#scene [data-p="' + s + '"]').animate(
            [
              {
                transform: "translate(" + c + "px," + a + "px)",
              },
              {
                transform: "translate(" + c * 0.5 + "px," + (a * 0.5 - 12) + "px)",
                offset: 0.43,
              },
              {
                transform: "translate(0,0)",
              },
            ],
            {
              duration: 360,
              easing: "cubic-bezier(.18,.7,.32,1)",
            },
          );
      }
    }
  }
  function se(e, t = false) {
    if (f && !t) return;
    const s = v();
    if (s.solved) return;
    const [n, i] = Q(),
      [c, a] = D();
    if (!c.includes(e) && !a.includes(e)) return;
    const d = le();
    if (X()) {
      const y = s.counted.indexOf(e);
      y < 0 && s.counted.push(e);
      const de = y < 0 ? s.counted.length : y + 1;
      h();
      O(ve[de], true);
      l("#speech").textContent = "数到 " + de;
    } else {
      if (!a.includes(e)) {
        R("点右边的黄苹果，把它们移过来");
        return;
      }
      s.moved.push(e);
      N();
      h();
      Te(d);
      L("p" + ((s.moved.length - 1) % 7));
      X() && !C(E()) && !t && O(U[5], true);
    }
  }
  const j = (e) => new Promise((t) => setTimeout(t, e));
  function k() {
    f = false;
    V++;
    N();
  }
  function He() {
    k();
    const e = v();
    e.moved = [];
    e.counted = [];
    e.solved = false;
    h();
  }
  async function Ke() {
    if (f) {
      k();
      h();
      return;
    }
    He();
    f = true;
    h();
    const e = V,
      t = () => f && e === V;
    for (await j(250); t() && !X();) {
      const [n, i] = D();
      se(i[0], true);
      await j(675);
    }
    if (!t()) return;
    const [s] = D();
    s.length || (O(ve[0], true), await j(850));
    for (const n of s) {
      if (!t()) return;
      se(n, true);
      await j(805);
    }
    t() && ((f = false), h());
  }
  function qe(e) {
    const t = v(),
      s = t.choices[e],
      n = g(),
      i = E(),
      c = C(i);
    if (t.solved || f || t.miss.includes(s) || s === undefined) return;
    if ((N(), s !== c)) {
      t.miss.push(s);
      !q() && !r.errors.includes(i) && r.errors.push(i);
      h();
      W();
      L("no");
      l("#speech").textContent = "再试试";
      const d = V;
      setTimeout(() => {
        d === V && !x && v() === t && !t.solved && p.paused && O(U[6], true);
      }, 380);
      return;
    }
    const a = le();
    if (!X()) {
      const [d, y] = Q();
      t.moved.push(...D()[1]);
    }
    if (
      ((t.solved = true),
      !q() && (m || !t.miss.length) && (r.errors = r.errors.filter((d) => d !== i)),
      h(),
      W(),
      Te(a),
      L("yay"),
      (l("#speech").textContent = "答对啦！" + ae(i) + " = " + c),
      !Le() && $.animate)
    ) {
      const d = l(".score .star");
      d &&
        d.animate(
          [
            {
              transform: "scale(1)",
            },
            {
              transform: "scale(1.42) rotate(20deg)",
            },
            {
              transform: "scale(1)",
            },
          ],
          {
            duration: 480,
          },
        );
    }
  }
  function Se() {
    const e = g(),
      t = e.card;
    !t ||
      !t.solved ||
      q() ||
      (k(),
      e.marks.push({
        id: E(),
        first: !t.miss.length,
      }),
      (e.card = null),
      e.marks.length === e.ids.length &&
        ((e.done = true),
        m || (r.best[r.level] = Math.max(Me(e.marks.filter((s) => s.first).length), r.best[r.level]))),
      G(),
      K(),
      L(e.done ? "win" : "tap"),
      window.scrollTo(0, 0));
  }
  function B(e, t = false) {
    k();
    S();
    m = null;
    r.level = e;
    t && (r.runs[e] = _(te(Y(6, 6 * e))));
    K();
    G();
    window.scrollTo(0, 0);
    L("tap");
  }
  function je() {
    if (!r.errors.length) {
      Qe();
      return;
    }
    k();
    S();
    m = _(r.errors.slice(0, 6));
    K();
    window.scrollTo(0, 0);
  }
  function pe() {
    const e = w.findIndex(([t, s]) => t === b[0] && s === b[1]);
    e < 0 ||
      (k(),
      S(),
      (m = {
        ..._([e]),
        free: true,
      }),
      K(),
      window.scrollTo(0, 0));
  }
  function Pe() {
    const e = g(),
      t = e.marks.filter((y) => y.first).length,
      s = e.marks.length,
      n = !!m,
      i = r.level === 10,
      c = n ? "重练完成！" : r.best.every(Boolean) ? "全部通关啦！" : t === s ? "满星过关！" : "过关啦！",
      a = n ? "错题本还有 " + r.errors.length + " 题" : ce(r.level) + " · " + oe[r.level],
      d = n
        ? o("return", "回到闯关", "primary") + (r.errors.length ? o("review", "继续重练", "minor") : "")
        : o("again", u("undo") + "再玩一次", "minor") +
          o(i ? "levels" : "go-" + (r.level + 1), (i ? "查看关卡" : "下一关") + I, "primary");
    $.innerHTML = `<div class="done">${n ? M("star", 66) : be(Me(t))}<h2>${c}</h2><p>${a}</p><div class="tally"><div><b>${s}</b>完成题数</div><div><b>${t}</b>一次答对</div><div><b>${s - t}</b>再试答对</div></div><div class="advance">${d}</div>
 <h3>本轮回顾</h3><div class="answers">${e.marks.map((y) => Ce(y.id, y.first)).join("")}</div></div>`;
  }
  function Ce(e, t) {
    return (
      '<div class="row">' +
      o(
        "inspect-" + e,
        (t ? u("check", 16) : M("lamp", 18)) + "<b>" + ae(e) + " = " + C(e) + "</b>" + Xe,
        "detail",
      ) +
      F(w[e][2]) +
      "</div>"
    );
  }
  function z(e, t, s) {
    x || (P = document.activeElement);
    const n = f;
    k();
    n && h();
    x = e;
    A.innerHTML =
      '<div class="head"><h2 id="name">' +
      t +
      "</h2>" +
      o("close", u("close"), "close round", "关闭") +
      "</div>" +
      s;
    re.hidden = false;
    document.body.classList.add("lock");
    A.scrollTop = 0;
    A.focus({
      preventScroll: true,
    });
  }
  function S() {
    x &&
      (N(),
      (x = ""),
      (re.hidden = true),
      (A.innerHTML = ""),
      document.body.classList.remove("lock"),
      P &&
        P.isConnected &&
        P.focus({
          preventScroll: true,
        }));
  }
  function Ee() {
    z(
      "map",
      "选择关卡",
      `<div class="total"><span>已完成 ${r.best.filter(Boolean).length} / 11 关</span><b>${M("star")} ${r.best.reduce((e, t) => e + t, 0)} / 33</b></div>
 <div class="levels">${oe
   .map((e, t) => {
     const s = r.runs[t];
     return o(
       "go-" + t,
       "<b>" +
         String(t + 1).padStart(2, "0") +
         "</b><span>" +
         e +
         "</span>" +
         (r.best[t]
           ? be(r.best[t])
           : "<small>" + (s && !s.done ? "练到第 " + (s.marks.length + 1) + " 题" : "6 道题") + "</small>"),
       "level " + (r.level === t && !m ? "selected" : ""),
       ce(t) + " " + e,
     );
   })
   .join("")}</div><p class="tip">每关 6 题，哪一关都可以玩。</p>
 <div class="advance">${m ? o("return", "回到闯关", "minor") : o("restart", u("undo", 17) + "重玩本关", "minor")}${o("close", "继续游戏" + I, "primary")}</div>`,
    );
  }
  function Qe() {
    const e = r.errors.length;
    z(
      "errors",
      "错题本",
      e
        ? '<div class="total"><span>待练 ' +
            e +
            " 题</span>" +
            o("review", "开始重练" + I, "primary small") +
            '</div><p class="tip">点算式看讲解。每次最多练 6 题，重练答对就能移出。</p><div class="errlist">' +
            r.errors.map((t) => Ce(t, false)).join("") +
            "</div>"
        : '<div class="empty">' +
            M("book", 72) +
            "<h3>还没有错题</h3><p>没答对的算式会收在这里。</p>" +
            o("close", "知道了", "primary") +
            "</div>",
    );
  }
  function Ye(e) {
    const [t, s, n] = w[e],
      i = C(e),
      c = x === "errors",
      a = t + " 个红苹果和 " + s + " 个黄苹果合起来，一共有 " + i + " 个。";
    z(
      "detail",
      "想一想",
      '<div class="sample">' +
        ae(e) +
        " = " +
        i +
        F(n) +
        '</div><p class="words">' +
        a +
        (i ? "" : "一个也没有，用 0 表示。") +
        '</p><div class="advance">' +
        o(c ? "errors" : "close", u("prev") + "返回", "minor") +
        o("try-" + e, "动手摆一摆", "primary") +
        "</div>",
    );
  }
  function Ze() {
    const [e, t] = b,
      s = ["红苹果", "黄苹果"],
      n = [10, 10 - e],
      i = (c, a) =>
        '<div class="stepper"><span>' +
        s[a] +
        "</span>" +
        o("minus-" + a, "−", "dial", "减少" + s[a], c === 0 ? "disabled" : "") +
        "<b>" +
        c +
        "</b>" +
        o("plus-" + a, "+", "dial", "增加" + s[a], c === n[a] ? "disabled" : "") +
        "</div>";
    z(
      "setup",
      "自由摆一摆",
      '<p class="tip">选两种苹果的数量，加起来不超过 10 个。</p>' +
        i(e, 0) +
        i(t, 1) +
        '<div class="sample">' +
        e +
        " + " +
        t +
        " = ?</div>" +
        o("custom", "开始摆一摆" + I, "primary wide"),
    );
  }
  function me(e, t) {
    b[e] = Math.max(0, Math.min(e ? 10 - b[0] : 10, b[e] + t));
    b[1] = Math.min(10 - b[0], b[1]);
    Ze();
    L("tap");
  }
  function We() {
    z(
      "help",
      "怎么玩",
      F(U[0], "听玩法", "play", "听玩法") +
        '<article><h3>先动手</h3><p>加法把两部分合起来。点一下右边的黄苹果，它就会移到左边。</p><h3>再数一数</h3><p>点画面中的苹果，听听数到几了。空空的就选 0。点“演示”可以看一遍，点“重摆”可以从头摆。</p><h3>选答案</h3><p>可以直接点数字作答。第一次就答对，得到一颗小星星。每关做完 6 题就过关，按一次答对的题数评星。6 题得三星，4 或 5 题得两星，其余得一星。</p><p>错题可单独重练。自由摆不记成绩。游戏记录保存在当前浏览器。关闭音效后，仍能手动点读。</p></article><div class="advance">' +
        o("clear", "清除记录", "bare") +
        o("close", "知道了", "primary") +
        "</div>",
    );
  }
  function he(e) {
    z(
      "ask",
      e ? "清除学习记录？" : "重玩本关？",
      '<p class="words">' +
        (e
          ? "将清空这款游戏在当前浏览器的进度、错题和星星，无法恢复。"
          : "将重新排列本关的题目，保留最高星级和其他关卡的进度。") +
        '</p><div class="advance">' +
        o("close", "取消", "minor") +
        o(e ? "erase" : "again", e ? "确认清除" : "重新开始", "primary") +
        "</div>",
    );
  }
  function Ue(e) {
    const [t, s] = e.split("-"),
      n = Number(s);
    switch (t) {
      case "levels":
        Ee();
        break;
      case "go":
        B(n);
        break;
      case "errors":
        Qe();
        break;
      case "review":
        je();
        break;
      case "inspect":
        Ye(n);
        break;
      case "try":
        b = w[n].slice(0, 2);
        pe();
        break;
      case "setup":
        Ze();
        break;
      case "minus":
        me(n, -1);
        break;
      case "plus":
        me(n, 1);
        break;
      case "custom":
        pe();
        break;
      case "return":
        B(r.level);
        break;
      case "help":
        We();
        break;
      case "clear":
        he(true);
        break;
      case "erase":
        k();
        S();
        r = ke();
        b = [3, 2];
        B(0);
        R("已清除记录");
        break;
      case "restart":
        he(false);
        break;
      case "again":
        B(r.level, true);
        break;
      case "sound":
        r.sound = !r.sound;
        N();
        W();
        G();
        L("tap");
        R(r.sound ? "已开启音效和报数" : "已关闭音效和报数，仍可点读");
        break;
      case "say":
        f && (k(), h());
        O(s);
        break;
      case "demo":
        Ke();
        break;
      case "againScene":
        He();
        L("tap");
        break;
      case "piece":
        se(n);
        break;
      case "pick":
        qe(n);
        break;
      case "next":
        Se();
        break;
      case "close":
        S();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === re) {
      S();
      return;
    }
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && (!x || A.contains(t)) && Ue(t.dataset.a);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.altKey || e.metaKey || e.repeat)) {
      if (x) {
        if ((e.key === "Escape" && S(), e.key === "Tab")) {
          const t = J("#modal button:not(:disabled)"),
            s = t[0],
            n = t[t.length - 1];
          e.shiftKey && [A, s].includes(document.activeElement)
            ? (e.preventDefault(), n.focus())
            : !e.shiftKey && document.activeElement === n && (e.preventDefault(), s.focus());
        }
        return;
      }
      if (e.key === "Escape") {
        f ? (k(), h()) : m ? B(r.level) : Ee();
        return;
      }
      g().done ||
        (e.key === "Enter" && !document.activeElement.closest("button") && v().solved && !q() && Se(),
        /^[123]$/.test(e.key) && !v().solved && qe(Number(e.key) - 1));
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      const e = f;
      k();
      e && h();
    }
  });
  window.addEventListener("resize", xe);
  K();
})();
