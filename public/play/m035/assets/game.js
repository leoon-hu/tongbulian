(() => {
  const se = [
      [5, 2, "13e889b8f612"],
      [2, 1, "870784250490"],
      [3, 1, "f6e064ce911e"],
      [3, 2, "b77e052a842c"],
      [4, 2, "5b745da21aaa"],
      [4, 1, "540cff48b86f"],
      [5, 1, "9e0d7d42a8f0"],
      [4, 3, "9a9cb38745ee"],
      [5, 3, "051ec1ddfa1a"],
      [5, 4, "3d9d56450469"],
      [3, 0, "52608ab6cf10"],
      [2, 2, "8be75a79de13"],
      [1, 1, "d2ea567a45cc"],
      [2, 0, "0946cb0e5199"],
      [4, 4, "aa33cd6ec1f8"],
      [5, 0, "94dedef98773"],
      [0, 0, "551276691995"],
      [5, 5, "7b6b003d3ee4"],
      [3, 3, "1a2b0958332f"],
      [1, 0, "7b698edfb8da"],
      [4, 0, "66d49b989c84"],
      [6, 3, "c0dab41ca225"],
      [6, 2, "ddf57b868126"],
      [6, 5, "5de524111c2e"],
      [6, 1, "677d92270413"],
      [6, 4, "3b39f3eaf20b"],
      [6, 6, "59a651e838f7"],
      [6, 0, "b636743d82e3"],
      [7, 4, "b69be0d12ab2"],
      [7, 5, "bb40a4cce8bf"],
      [7, 2, "21afda7be7a1"],
      [7, 6, "b4f112ff1546"],
      [7, 0, "ec1b0288a2aa"],
      [7, 3, "ee8411735d9f"],
      [7, 1, "ea362d880523"],
      [7, 7, "634cc79c30b7"],
      [8, 3, "e1db8d8b6ee6"],
      [8, 7, "f910eb79850e"],
      [8, 6, "447f53e6cae4"],
      [8, 4, "747d0f4e0fc0"],
      [8, 1, "e0734a98c39b"],
      [8, 5, "f7227743545b"],
      [8, 2, "0319fec1e11c"],
      [8, 0, "792a825dbf16"],
      [9, 5, "ec2fa99a9939"],
      [8, 8, "d30b42187a3c"],
      [9, 6, "4d437ae7e4d5"],
      [9, 7, "f56e104f961f"],
      [9, 1, "6b9390529a56"],
      [9, 4, "22f6ec1c22b2"],
      [9, 0, "fdb16450eab1"],
      [9, 8, "40b89ac195a5"],
      [9, 2, "d6e83587e313"],
      [9, 3, "ff0d44800caf"],
      [9, 9, "066b58a558f9"],
      [10, 1, "d814c34af2ef"],
      [10, 8, "e8edb8183904"],
      [10, 3, "1b1365d7d26a"],
      [10, 6, "e616b6df77f9"],
      [10, 5, "2b7c24b5c0c0"],
      [10, 9, "fca7479c6ee5"],
      [10, 4, "4aa948cb502e"],
      [10, 7, "5616ce5ab23e"],
      [10, 2, "a248f9bc129d"],
      [10, 10, "cdd8cf583e5d"],
      [10, 0, "5bccf62d59c2"],
      "6f85d915a44c",
      "742e302cd6e0",
      "a134530538f7",
      "4d92a681c6d8",
      "c7c8246bdb74",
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
    w = se.slice(0, 66),
    I = se.slice(66, 73),
    ve = se.slice(73),
    l = (e) => document.querySelector(e),
    P = (e) => Array.from(document.querySelectorAll(e)),
    $ = l("#board"),
    Z = l("#modal"),
    ne = l("#shade"),
    f = l("#read"),
    V = l("#fx"),
    re = {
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
      `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e === "pause" ? 4 : e === "check" ? 3 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="${re[e]}"/></svg>`,
    Je = {
      map: '<path d="m3 8 9-4 9 4 9-4 2 22-11 4-9-4-10 4Z" fill="#fff3b2" stroke="#7653a5" stroke-width="2"/><path d="m4 16 10 4 5-4 11 5v4l-9 4-8-4-10 4Z" fill="#73df9c"/><path d="M11 5v21m10 3V9" stroke="#efa54d" stroke-width="1.7"/><path d="M16 10C16-1 31-1 31 10Q30 15 23 21Q16 14 16 10" fill="#ff6e54" stroke="#c93f4b" stroke-width="1.4"/><circle cx="23.5" cy="9" r="3.5" fill="white"/>',
      bolt: '<path d="M16 2h12l-8 12h8L10 32l4-14H6Z" fill="#ffcb2c" stroke="#fb8e19" stroke-width="2" stroke-linejoin="round"/><path d="M17 3h9L12 16H8Z" fill="#fff49c"/><path d="M16 17h8L12 28Z" fill="#ffe864"/>',
      book: '<g transform="rotate(8 16 16)"><rect x="5" y="3" width="24" height="29" rx="4" fill="#c83162"/><rect x="7" y="22" width="22" height="8" rx="3" fill="#fff3d4"/><rect x="5" y="2" width="24" height="24" rx="4" fill="#ff7870"/><path d="M10 3v22m3 2v6l3-2 3 2v-6" fill="#60dbff" stroke="#cf4356" stroke-width="1.4"/><path d="M15 9h9m-9 5h7" stroke="white" stroke-width="2.6" stroke-linecap="round"/></g>',
      star: '<path d="M15.2 3Q17 0 19 3L23 11 32 12Q35 13 33 16L26 22 28 30Q28 34 25 32L17 28 9 32Q6 34 6 30L8 22 1 16Q-1 13 2 12L11 11Z" fill="#ffb515" stroke="#e9880c" stroke-width="1.6"/><path d="M17 3 21 13 31 14 23 20 26 29 17 24 8 29 11 20 3 14 13 13Z" fill="#ffda39"/><path d="M17 3v15L3 14l10-1Z" fill="#fff492"/><path d="m17 18 14-4-8 6 3 9Z" fill="#ffc020"/>',
      lamp: '<path d="M12 24c0-5-6-5-6-12A11 11 0 1 1 28 12C28 19 22 19 22 24Z" fill="#ffdb49" stroke="#ee971b" stroke-width="2"/><path d="M11 12q0-5 5-6" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M15 24v-7l-3-3m7 10v-7l3-3" fill="none" stroke="#f6980f" stroke-width="2"/><rect x="11" y="24" width="12" height="6" rx="2.6" fill="#6874ac"/><rect x="14" y="30" width="6" height="2" rx="1" fill="#55639c"/><path d="M12 27h10" stroke="#c4dcff"/>',
    },
    M = (e, t = 24) =>
      `<svg aria-hidden="true" class="art ${e}" width="${t}" height="${t}" viewBox="0 0 34 34">${Je[e]}</svg>`,
    a = (e, t, s = "", n = "", i = "") =>
      `<button type="button" data-a="${e}" class="${s}" ${n ? 'aria-label="' + n + '"' : ""} ${i}>${t}</button>`,
    W = u("arrow"),
    Se = u("next", 17),
    be = (e) =>
      '<span class="stars">' +
      [1, 2, 3].map((t) => (e >= t ? M("star", 30) : u("star", 29))).join("") +
      "</span>",
    ie = (e, t = 0) =>
      Array.from(
        {
          length: e,
        },
        (s, n) => n + t,
      ),
    ee = (e) => {
      e = e.slice();
      for (let t = e.length - 1; t; t--) {
        const s = Math.floor(Math.random() * (t + 1));
        [e[t], e[s]] = [e[s], e[t]];
      }
      return e;
    };
  re.play = "M7 3v18l14-9Z";
  re.pen = "m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Z M14 6l4 4";
  const ae = [
      "小鱼游走了",
      "数数还剩几条",
      "认识数字零",
      "池塘里的变化",
      "减一减",
      "谁游走了",
      "数到八",
      "找出剩下的",
      "九条小鱼",
      "十以内减法",
      "小猫的挑战",
    ],
    ge = "orchard.pond.v2.fish",
    ke = () => ({
      level: 0,
      runs: {},
      best: Array(11).fill(0),
      errors: [],
      sound: true,
    });
  let r = ke(),
    h = null,
    x = "",
    K = null,
    T = "",
    ue = false,
    pe,
    p = false,
    F = 0,
    b = [5, 2];
  try {
    const e = JSON.parse(localStorage.getItem(ge));
    e && e.best.length === 11 && e.runs && ae[e.level] && Array.isArray(e.errors) && (r = e);
  } catch {}
  const U = () => {
    try {
      localStorage.setItem(ge, JSON.stringify(r));
    } catch {
      ue || ((ue = true), R("浏览器暂时不能存进度，仍可继续练习"));
    }
  };
  function R(e) {
    const t = l("#toast");
    clearTimeout(pe);
    t.textContent = e;
    t.classList.add("shown");
    pe = setTimeout(() => t.classList.remove("shown"), 1750);
  }
  const ye = (e) => "./audio/" + e + ".mp3";
  function q() {
    P('[data-a^="say-"]').forEach((e) => {
      const t = !f.paused && e.dataset.a === "say-" + T;
      if (t === e.classList.contains("speaking")) return;
      e.classList.toggle("speaking", t);
      e.setAttribute("aria-pressed", String(t));
      const s = e.querySelector("svg");
      s && (s.outerHTML = u(t ? "pause" : "audio", Number(s.getAttribute("width"))));
    });
  }
  function S() {
    T = "";
    f.pause();
    V.pause();
    f.onerror = null;
    q();
  }
  function D(e, t = false) {
    if (t && !r.sound) return;
    if (e === T && !f.paused && !t) {
      f.pause();
      q();
      return;
    }
    V.pause();
    (T !== e || f.error || t) && (f.pause(), (T = e), (f.src = ye(e)));
    const s = () => {
      T === e && (S(), t || R("播放未成功，请再点一次"));
    };
    f.onerror = s;
    f.play()
      .then(q)
      .catch((n) => {
        n.name !== "AbortError" && s();
      });
    q();
  }
  function L(e) {
    !r.sound || !f.paused || (V.pause(), (V.src = ye(e)), (V.volume = 0.46), V.play().catch(() => {}));
  }
  f.onended = () => {
    T = "";
    q();
  };
  f.onpause = q;
  const j = (e, t = "", s = "round", n = "听题") => a("say-" + e, u("audio", 20) + t, "listen " + s, n),
    C = (e) => w[e][0] + -1 * w[e][1],
    oe = (e) => w[e][0] + " − " + w[e][1],
    _ = (e) => ({
      ids: e,
      marks: [],
      card: null,
      done: false,
    }),
    g = () => h || r.runs[r.level] || (r.runs[r.level] = _(ie(6, r.level * 6))),
    A = () => g().ids[g().marks.length],
    v = () => g().card,
    E = () => w[A()],
    H = () => h && h.free,
    Ee = () => g().marks.length + 1 === g().ids.length,
    ce = (e) => "第 " + (e + 1) + " 关",
    Me = (e) => (e === 6 ? 3 : e >= 4 ? 2 : 1),
    J = () => v().moved.length === E()[1];
  function Ne(e) {
    const t = C(e),
      s = ze(t);
    return {
      moved: [],
      counted: [],
      miss: [],
      solved: false,
      choices: s,
    };
  }
  function ze(e) {
    const t = ee([e - 1, e + 1, e + 2, e - 2].filter((s) => s >= 0 && s <= 10));
    return ee([e, ...t.slice(0, 2)]);
  }
  function we() {
    const e = g(),
      t = e.card,
      s = h
        ? a("return", u("prev", 16) + "回闯关", "flag")
        : a("levels", u("flag", 17) + ce(r.level) + u("down", 15), "flag"),
      n = e.ids
        .map(
          (i, o) =>
            '<i class="' +
            (o < e.marks.length ? "past" : o === e.marks.length ? (t.solved ? "past" : "now") : "") +
            '"></i>',
        )
        .join("");
    return (
      '<div class="progress">' +
      s +
      (H()
        ? '<b class="freeTitle">自由摆一摆</b>' + a("setup", u("pen", 17) + "换数字", "small")
        : '<div class="steps">' +
          (h ? "重练" : "") +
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
  function G() {
    l("#left").innerHTML =
      a("levels", M("map") + "关卡", "nav") +
      a(
        "errors",
        M("book", 23) + "错题本" + (r.errors.length ? '<i class="badge">' + r.errors.length + "</i>" : ""),
        "nav",
      );
    l("#right").innerHTML =
      a("setup", M("lamp", 23) + "自由摆", "nav") +
      a(
        "sound",
        u(r.sound ? "audio" : "mute", 21),
        "nav round",
        r.sound ? "关闭音效" : "开启音效",
        'aria-pressed="' + r.sound + '"',
      ) +
      a("help", u("help", 23), "nav round", "玩法说明");
  }
  const O = () => {
    const [e, t] = E(),
      s = v(),
      n = (i) => !s.moved.includes(i);
    return [ie(e).filter(n), []];
  };
  function Fe() {
    const e = v(),
      [t, s] = E(),
      n = C(A()),
      i = s - e.moved.length,
      o = e.moved.length > 0;
    let c, d;
    e.solved
      ? ((c = "答对啦！还剩 <b>" + n + "</b> 条小鱼"), (d = 4))
      : !n && !i
        ? ((c = "一个也没有，用哪个数表示呢？"), (d = 5))
        : s
          ? i > 0
            ? ((c = (o ? "再点" : "点") + " <b>" + i + "</b> 条小鱼，让它们游走"), (d = 1))
            : ((c = "数一数，还剩几条小鱼？"), (d = 2))
          : ((c = "没有小鱼游走，还剩几条？"), (d = 3));
    return j(I[d], "<span>" + c + "</span>", "prompt", "听提示，" + c.replace(/<[^>]+>/g, ""));
  }
  function De(e, t) {
    const s = v(),
      n = s.counted.indexOf(e),
      i = false,
      o = "fish",
      c = !J() && true;
    let d = c ? "让小鱼游走" : J() ? "点数小鱼" : i ? "已移动的黄苹果" : "红苹果";
    return a(
      "piece-" + e,
      "<i></i>" + (n === -1 ? "" : "<span>" + (n + 1) + "</span>"),
      "piece " + o + (c ? " active" : "") + (n < 0 ? "" : " counted"),
      d,
      'data-p="' + e + '"',
    );
  }
  function Q(e, t) {
    const s = e.length,
      n = s <= 2 ? Math.max(1, s) : (s <= 4, Math.ceil(s / 2));
    return (
      '<div class="group ' +
      t +
      " size" +
      Math.min(s, 8) +
      '" style="--cols:' +
      n +
      '">' +
      (s ? e.map((i) => De(i)).join("") : '<div class="nil" aria-label="没有小鱼">0</div>') +
      "</div>"
    );
  }
  function Oe() {
    const [e, t] = O();
    return (
      '<div class="pond">' +
      [0, 1, 2, 3, 4, 5, 6].map((n) => '<i class="bubble bu' + n + '"></i>').join("") +
      Q(e, "pool") +
      "</div>"
    );
  }
  function We() {
    const [e, t, s] = E(),
      n = v();
    return (
      a("againScene", u("undo", 18) + "<span>重摆</span>", "reset", "重新摆放") +
      '<div class="sum"><b>' +
      e +
      "</b><em>−</em><b>" +
      t +
      '</b><em>=</em><output class="' +
      (n.solved ? "win" : "") +
      '">' +
      (n.solved ? C(A()) : "?") +
      "</output></div>" +
      j(s, "<span>听题</span>", "play", "听算式")
    );
  }
  function je() {
    const e = v();
    if (e.solved)
      return (
        '<div class="advance">' +
        a("againScene", u("undo") + "再摆一次", "minor") +
        a(H() ? "setup" : "next", (H() ? "换一道题" : Ee() ? "看成绩" : "下一题") + W, "primary") +
        "</div>"
      );
    const t = p ? "disabled" : "";
    return (
      '<div class="options">' +
      e.choices
        .map((s, n) => {
          const i = e.miss.includes(s);
          return a(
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
  function Ye() {
    const e = v();
    return (
      '<span class="rule"></span><strong>' +
      (e.solved
        ? "真棒，算对了！"
        : p
          ? "跟着一起数一数"
          : e.miss.length
            ? "再数一数，选一选"
            : "选出正确答案") +
      '</strong><span class="rule"></span>'
    );
  }
  function Y() {
    const e = g();
    if ((G(), e.done)) {
      Ke();
      return;
    }
    e.card || (e.card = Ne(A()));
    $.innerHTML =
      we() +
      '<div class="line"><div id="prompt"></div><div id="demoBtn"></div></div><div id="scene"></div><div class="formula"></div><div class="command"></div><div id="choices"></div>';
    m();
  }
  function m() {
    l("#prompt").innerHTML = Fe();
    l("#demoBtn").innerHTML = a("demo", u(p ? "pause" : "play", 15) + (p ? "停止" : "演示"), "demo");
    l("#scene").innerHTML = Oe();
    l(".formula").innerHTML = We();
    l(".command").innerHTML = Ye();
    l("#choices").innerHTML = je();
    l(".progress").outerHTML = we();
    xe();
    q();
    U();
  }
  function xe() {
    P("#scene .group").forEach((e) => {
      const t = e.clientWidth,
        s = Math.min(e.clientHeight, l("#scene").clientHeight - 4),
        n = Number(e.style.getPropertyValue("--cols")),
        i = e.querySelectorAll(".piece").length;
      if (!i) return;
      const o = Math.floor(Math.min((t - 10) / n, ((s - 8) / (i > n ? 2 : 1)) * 1.37, 133));
      e.style.setProperty("--dim", Math.max(18, o) + "px");
    });
  }
  const Le = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function le() {
    const e = l("#scene").getBoundingClientRect(),
      t = {};
    P("#scene .piece").forEach((s) => {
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
        const o = n.x + n.w / 2 - i.x - i.w / 2,
          c = n.y + n.h / 2 - i.y - i.h / 2;
        Math.abs(o) + Math.abs(c) > 2 &&
          l('#scene [data-p="' + s + '"]').animate(
            [
              {
                transform: "translate(" + o + "px," + c + "px)",
              },
              {
                transform: "translate(" + o * 0.5 + "px," + (c * 0.5 - 12) + "px)",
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
      } else {
        const o = document.createElement("span");
        o.className = "swim";
        o.style.cssText = "left:" + n.x + "px;top:" + n.y + "px;width:" + n.w + "px;height:" + n.h + "px";
        l("#scene").append(o);
        const c = o.animate(
          [
            {
              transform: "translate(0,0)",
            },
            {
              transform: "translate(-24px,-13px)",
              offset: 0.32,
            },
            {
              transform: "translate(-" + (n.x + n.w + 18) + "px,8px)",
            },
          ],
          {
            duration: 535,
            easing: "ease-in",
          },
        );
        c.onfinish = () => o.remove();
      }
    }
  }
  function te(e, t = false) {
    if (p && !t) return;
    const s = v();
    if (s.solved) return;
    const [n, i] = E(),
      [o, c] = O();
    if (!o.includes(e) && !c.includes(e)) return;
    const d = le();
    if (!J()) (s.moved.push(e), S(), m(), Te(d), L("out"), J() && !C(A()) && !t && D(I[5], true));
    else {
      const y = s.counted.indexOf(e);
      y < 0 && s.counted.push(e);
      const de = y < 0 ? s.counted.length : y + 1;
      m();
      D(ve[de], true);
      l("#speech").textContent = "数到 " + de;
    }
  }
  const X = (e) => new Promise((t) => setTimeout(t, e));
  function k() {
    p = false;
    F++;
    S();
  }
  function qe() {
    k();
    const e = v();
    e.moved = [];
    e.counted = [];
    e.solved = false;
    m();
  }
  async function Qe() {
    if (p) {
      k();
      m();
      return;
    }
    qe();
    p = true;
    m();
    const e = F,
      t = () => p && e === F;
    for (await X(250); t() && !J();) {
      const [n, i] = O();
      te(n[n.length - 1], true);
      await X(675);
    }
    if (!t()) return;
    const [s] = O();
    s.length || (D(ve[0], true), await X(850));
    for (const n of s) {
      if (!t()) return;
      te(n, true);
      await X(805);
    }
    t() && ((p = false), m());
  }
  function He(e) {
    const t = v(),
      s = t.choices[e],
      n = g(),
      i = A(),
      o = C(i);
    if (t.solved || p || t.miss.includes(s) || s === undefined) return;
    if ((S(), s !== o)) {
      t.miss.push(s);
      !H() && !r.errors.includes(i) && r.errors.push(i);
      m();
      G();
      L("no");
      l("#speech").textContent = "再试试";
      const d = F;
      setTimeout(() => {
        d === F && !x && v() === t && !t.solved && f.paused && D(I[6], true);
      }, 380);
      return;
    }
    const c = le();
    if (!J()) {
      const [d, y] = E();
      t.moved.push(...O()[0].slice(o));
    }
    if (
      ((t.solved = true),
      !H() && (h || !t.miss.length) && (r.errors = r.errors.filter((d) => d !== i)),
      m(),
      G(),
      Te(c),
      L("yay"),
      (l("#speech").textContent = "答对啦！" + oe(i) + " = " + o),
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
  function Be() {
    const e = g(),
      t = e.card;
    !t ||
      !t.solved ||
      H() ||
      (k(),
      e.marks.push({
        id: A(),
        first: !t.miss.length,
      }),
      (e.card = null),
      e.marks.length === e.ids.length &&
        ((e.done = true),
        h || (r.best[r.level] = Math.max(Me(e.marks.filter((s) => s.first).length), r.best[r.level]))),
      U(),
      Y(),
      L(e.done ? "win" : "tap"),
      window.scrollTo(0, 0));
  }
  function z(e, t = false) {
    k();
    B();
    h = null;
    r.level = e;
    t && (r.runs[e] = _(ee(ie(6, 6 * e))));
    Y();
    U();
    window.scrollTo(0, 0);
    L("tap");
  }
  function Xe() {
    if (!r.errors.length) {
      Ve();
      return;
    }
    k();
    B();
    h = _(r.errors.slice(0, 6));
    Y();
    window.scrollTo(0, 0);
  }
  function fe() {
    const e = w.findIndex(([t, s]) => t === b[0] && s === b[1]);
    e < 0 ||
      (k(),
      B(),
      (h = {
        ..._([e]),
        free: true,
      }),
      Y(),
      window.scrollTo(0, 0));
  }
  function Ke() {
    const e = g(),
      t = e.marks.filter((y) => y.first).length,
      s = e.marks.length,
      n = !!h,
      i = r.level === 10,
      o = n ? "重练完成！" : r.best.every(Boolean) ? "全部通关啦！" : t === s ? "满星过关！" : "过关啦！",
      c = n ? "错题本还有 " + r.errors.length + " 题" : ce(r.level) + " · " + ae[r.level],
      d = n
        ? a("return", "回到闯关", "primary") + (r.errors.length ? a("review", "继续重练", "minor") : "")
        : a("again", u("undo") + "再玩一次", "minor") +
          a(i ? "levels" : "go-" + (r.level + 1), (i ? "查看关卡" : "下一关") + W, "primary");
    $.innerHTML = `<div class="done">${n ? M("star", 66) : be(Me(t))}<h2>${o}</h2><p>${c}</p><div class="tally"><div><b>${s}</b>完成题数</div><div><b>${t}</b>一次答对</div><div><b>${s - t}</b>再试答对</div></div><div class="advance">${d}</div>
 <h3>本轮回顾</h3><div class="answers">${e.marks.map((y) => Ce(y.id, y.first)).join("")}</div></div>`;
  }
  function Ce(e, t) {
    return (
      '<div class="row">' +
      a(
        "inspect-" + e,
        (t ? u("check", 16) : M("lamp", 18)) + "<b>" + oe(e) + " = " + C(e) + "</b>" + Se,
        "detail",
      ) +
      j(w[e][2]) +
      "</div>"
    );
  }
  function N(e, t, s) {
    x || (K = document.activeElement);
    const n = p;
    k();
    n && m();
    x = e;
    Z.innerHTML =
      '<div class="head"><h2 id="name">' +
      t +
      "</h2>" +
      a("close", u("close"), "close round", "关闭") +
      "</div>" +
      s;
    ne.hidden = false;
    document.body.classList.add("lock");
    Z.scrollTop = 0;
    Z.focus({
      preventScroll: true,
    });
  }
  function B() {
    x &&
      (S(),
      (x = ""),
      (ne.hidden = true),
      (Z.innerHTML = ""),
      document.body.classList.remove("lock"),
      K &&
        K.isConnected &&
        K.focus({
          preventScroll: true,
        }));
  }
  function Ae() {
    N(
      "map",
      "选择关卡",
      `<div class="total"><span>已完成 ${r.best.filter(Boolean).length} / 11 关</span><b>${M("star")} ${r.best.reduce((e, t) => e + t, 0)} / 33</b></div>
 <div class="levels">${ae
   .map((e, t) => {
     const s = r.runs[t];
     return a(
       "go-" + t,
       "<b>" +
         String(t + 1).padStart(2, "0") +
         "</b><span>" +
         e +
         "</span>" +
         (r.best[t]
           ? be(r.best[t])
           : "<small>" + (s && !s.done ? "练到第 " + (s.marks.length + 1) + " 题" : "6 道题") + "</small>"),
       "level " + (r.level === t && !h ? "selected" : ""),
       ce(t) + " " + e,
     );
   })
   .join("")}</div><p class="tip">每关 6 题，哪一关都可以玩。</p>
 <div class="advance">${h ? a("return", "回到闯关", "minor") : a("restart", u("undo", 17) + "重玩本关", "minor")}${a("close", "继续游戏" + W, "primary")}</div>`,
    );
  }
  function Ve() {
    const e = r.errors.length;
    N(
      "errors",
      "错题本",
      e
        ? '<div class="total"><span>待练 ' +
            e +
            " 题</span>" +
            a("review", "开始重练" + W, "primary small") +
            '</div><p class="tip">点算式看讲解。每次最多练 6 题，重练答对就能移出。</p><div class="errlist">' +
            r.errors.map((t) => Ce(t, false)).join("") +
            "</div>"
        : '<div class="empty">' +
            M("book", 72) +
            "<h3>还没有错题</h3><p>没答对的算式会收在这里。</p>" +
            a("close", "知道了", "primary") +
            "</div>",
    );
  }
  function Re(e) {
    const [t, s, n] = w[e],
      i = C(e),
      o = x === "errors",
      c = "原来有 " + t + " 条小鱼，游走 " + s + " 条，还剩 " + i + " 条。";
    N(
      "detail",
      "想一想",
      '<div class="sample">' +
        oe(e) +
        " = " +
        i +
        j(n) +
        '</div><p class="words">' +
        c +
        (i ? "" : "一个也没有，用 0 表示。") +
        '</p><div class="advance">' +
        a(o ? "errors" : "close", u("prev") + "返回", "minor") +
        a("try-" + e, "动手摆一摆", "primary") +
        "</div>",
    );
  }
  function Ze() {
    const [e, t] = b,
      s = ["原来有", "游走了"],
      n = [10, e],
      i = (o, c) =>
        '<div class="stepper"><span>' +
        s[c] +
        "</span>" +
        a("minus-" + c, "−", "dial", "减少" + s[c], o === 0 ? "disabled" : "") +
        "<b>" +
        o +
        "</b>" +
        a("plus-" + c, "+", "dial", "增加" + s[c], o === n[c] ? "disabled" : "") +
        "</div>";
    N(
      "setup",
      "自由摆一摆",
      '<p class="tip">先选小鱼总数，再选要游走几条。</p>' +
        i(e, 0) +
        i(t, 1) +
        '<div class="sample">' +
        e +
        " − " +
        t +
        " = ?</div>" +
        a("custom", "开始摆一摆" + W, "primary wide"),
    );
  }
  function he(e, t) {
    b[e] = Math.max(0, Math.min(e ? b[0] : 10, b[e] + t));
    b[1] = Math.min(b[0], b[1]);
    Ze();
    L("tap");
  }
  function Ge() {
    N(
      "help",
      "怎么玩",
      j(I[0], "听玩法", "play", "听玩法") +
        '<article><h3>先动手</h3><p>减号前是原来的数量，减号后是要游走的数量。点一条小鱼，它就会游走。</p><h3>再数一数</h3><p>点画面中的小鱼，听听数到几了。空空的就选 0。点“演示”可以看一遍，点“重摆”可以从头摆。</p><h3>选答案</h3><p>可以直接点数字作答。第一次就答对，得到一颗小星星。每关做完 6 题就过关，按一次答对的题数评星。6 题得三星，4 或 5 题得两星，其余得一星。</p><p>错题可单独重练。自由摆不记成绩。游戏记录保存在当前浏览器。关闭音效后，仍能手动点读。</p></article><div class="advance">' +
        a("clear", "清除记录", "bare") +
        a("close", "知道了", "primary") +
        "</div>",
    );
  }
  function me(e) {
    N(
      "ask",
      e ? "清除学习记录？" : "重玩本关？",
      '<p class="words">' +
        (e
          ? "将清空这款游戏在当前浏览器的进度、错题和星星，无法恢复。"
          : "将重新排列本关的题目，保留最高星级和其他关卡的进度。") +
        '</p><div class="advance">' +
        a("close", "取消", "minor") +
        a(e ? "erase" : "again", e ? "确认清除" : "重新开始", "primary") +
        "</div>",
    );
  }
  function Ie(e) {
    const [t, s] = e.split("-"),
      n = Number(s);
    switch (t) {
      case "levels":
        Ae();
        break;
      case "go":
        z(n);
        break;
      case "errors":
        Ve();
        break;
      case "review":
        Xe();
        break;
      case "inspect":
        Re(n);
        break;
      case "try":
        b = w[n].slice(0, 2);
        fe();
        break;
      case "setup":
        Ze();
        break;
      case "minus":
        he(n, -1);
        break;
      case "plus":
        he(n, 1);
        break;
      case "custom":
        fe();
        break;
      case "return":
        z(r.level);
        break;
      case "help":
        Ge();
        break;
      case "clear":
        me(true);
        break;
      case "erase":
        k();
        B();
        r = ke();
        b = [5, 2];
        z(0);
        R("已清除记录");
        break;
      case "restart":
        me(false);
        break;
      case "again":
        z(r.level, true);
        break;
      case "sound":
        r.sound = !r.sound;
        S();
        G();
        U();
        L("tap");
        R(r.sound ? "已开启音效和报数" : "已关闭音效和报数，仍可点读");
        break;
      case "say":
        p && (k(), m());
        D(s);
        break;
      case "demo":
        Qe();
        break;
      case "againScene":
        qe();
        L("tap");
        break;
      case "piece":
        te(n);
        break;
      case "pick":
        He(n);
        break;
      case "next":
        Be();
        break;
      case "close":
        B();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === ne) {
      B();
      return;
    }
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && (!x || Z.contains(t)) && Ie(t.dataset.a);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.altKey || e.metaKey || e.repeat)) {
      if (x) {
        if ((e.key === "Escape" && B(), e.key === "Tab")) {
          const t = P("#modal button:not(:disabled)"),
            s = t[0],
            n = t[t.length - 1];
          e.shiftKey && [Z, s].includes(document.activeElement)
            ? (e.preventDefault(), n.focus())
            : !e.shiftKey && document.activeElement === n && (e.preventDefault(), s.focus());
        }
        return;
      }
      if (e.key === "Escape") {
        p ? (k(), m()) : h ? z(r.level) : Ae();
        return;
      }
      g().done ||
        (e.key === "Enter" && !document.activeElement.closest("button") && v().solved && !H() && Be(),
        /^[123]$/.test(e.key) && !v().solved && He(Number(e.key) - 1));
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      const e = p;
      k();
      e && m();
    }
  });
  window.addEventListener("resize", xe);
  Y();
})();
