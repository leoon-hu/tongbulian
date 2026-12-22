(() => {
  const getById = (e) => document.getElementById(e),
    E = (e) => [...document.querySelectorAll(e)],
    z = [
      [3, 4, 8, "三四十二", 0],
      [2, 3, 4, "二三得六", 1],
      [2, 4, 7, "二四得八", 2],
      [3, 3, 5, "三三得九", 3],
      [2, 5, 11, "二五一十", 0],
      [3, 5, 12, "三五十五", 1],
      [4, 5, 13, "四五二十", 2],
      [1, 4, 6, "一四得四", 3],
      [2, 2, 2, "二二得四", 0],
      [1, 1, 0, "一一得一", 1],
      [1, 2, 1, "一二得二", 2],
      [1, 3, 3, "一三得三", 3],
      [4, 4, 9, "四四十六", 0],
      [1, 5, 10, "一五得五", 1],
      [5, 5, 14, "五五二十五", 2],
      [1, 6, 15, "一六得六", 3],
      [2, 6, 16, "二六十二", 0],
      [3, 6, 17, "三六十八", 1],
      [4, 6, 18, "四六二十四", 2],
      [5, 6, 19, "五六三十", 3],
      [6, 6, 20, "六六三十六", 0],
      [1, 7, 21, "一七得七", 1],
      [2, 7, 22, "二七十四", 2],
      [3, 7, 23, "三七二十一", 3],
      [4, 7, 24, "四七二十八", 0],
      [5, 7, 25, "五七三十五", 1],
      [6, 7, 26, "六七四十二", 2],
      [7, 7, 27, "七七四十九", 3],
      [1, 8, 28, "一八得八", 0],
      [2, 8, 29, "二八十六", 1],
      [3, 8, 30, "三八二十四", 2],
      [4, 8, 31, "四八三十二", 3],
      [5, 8, 32, "五八四十", 0],
      [6, 8, 33, "六八四十八", 1],
      [7, 8, 34, "七八五十六", 2],
      [8, 8, 35, "八八六十四", 3],
      [1, 9, 36, "一九得九", 0],
      [2, 9, 37, "二九十八", 1],
      [3, 9, 38, "三九二十七", 2],
      [4, 9, 39, "四九三十六", 3],
      [5, 9, 40, "五九四十五", 0],
      [6, 9, 41, "六九五十四", 1],
      [7, 9, 42, "七九六十三", 2],
      [8, 9, 43, "八九七十二", 3],
      [9, 9, 44, "九九八十一", 0],
    ],
    re = (e) => e,
    Te = {
      grid: "M5 3h3q2 0 2 2v3q0 2-2 2H5Q3 10 3 8V5q0-2 2-2ZM16 3h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2V5q0-2 2-2ZM5 14h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM16 14h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2v-3q0-2 2-2Z",
      voice: "M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6m3-9q6 6 0 12",
      mute: "M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",
      again: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
      tick: "M4 12l5 5L20 6",
      next: "M5 12h14m-7-7 7 7-7 7",
      close: "M5 5l14 14M19 5 5 19",
      flip: "M3 8h17l-5-5M21 16H4l5 5",
      down: "M12 4v16m-7-7 7 7 7-7",
      flag: "M5 21V4m0 1c5-6 9 4 15-1v10c-6 5-10-5-15 1",
      play: "M7 4v16l12-8Z",
      arrow: "M8 4l8 8-8 8",
    },
    m = (e) =>
      `<svg viewBox="0 0 24 24" class="svg" aria-hidden="true"><path d="${Te[e]}" fill="${e === "play" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    y = (e, t = "", a = "") =>
      `<img class="${t}" draggable="false" src="${re("./art/" + e + ".webp")}" alt="${a}">`,
    C = ["乘变除", "除变乘", "魔法填空"],
    G = matchMedia("(prefers-reduced-motion:reduce)"),
    me = "factor_mage_v2",
    h = z.length,
    ee = (e, t) => Number.isInteger(e) && e >= 0 && e < t;
  let q = {};
  try {
    q = JSON.parse(localStorage.getItem(me)) || {};
  } catch {}
  let s = ee(q.mode, 3) ? q.mode : 0,
    J = C.map((e, t) => {
      var a;
      return ee((a = q.cursors) == null ? undefined : a[t], h) ? q.cursors[t] : 0;
    }),
    L = C.map((e, t) =>
      z.map((a, o) => {
        var r, i;
        return ((i = (r = q.done) == null ? undefined : r[t]) == null ? undefined : i[o]) === true;
      }),
    ),
    P = C.map((e, t) =>
      z.map((a, o) => {
        var r, i;
        return ((i = (r = q.mistakes) == null ? undefined : r[t]) == null ? undefined : i[o]) === true;
      }),
    ),
    k = q.muted === true,
    S = q.flipped === true,
    v,
    l,
    c,
    f,
    ie,
    le,
    x,
    V,
    A,
    R,
    u,
    ue,
    O,
    se = 0,
    K = [],
    te = -1,
    ae = false;
  const U = (e) => L[e].filter(Boolean).length,
    F = () => C.reduce((e, t, a) => e + U(a), 0),
    ce = () => P.flat().filter(Boolean).length;
  function X() {
    try {
      localStorage.setItem(
        me,
        JSON.stringify({
          mode: s,
          cursors: J,
          done: L,
          mistakes: P,
          flipped: S,
          muted: k,
        }),
      );
    } catch {}
  }
  function be(e) {
    clearTimeout(ue);
    getById("toast").textContent = e;
    getById("toast").hidden = false;
    ue = setTimeout(() => (getById("toast").hidden = true), 2250);
  }
  const D = new Audio(),
    T = new Audio();
  D.preload = T.preload = "none";
  let w = null,
    _ = 0;
  function I() {
    _++;
    T.pause();
    T.onended = null;
    T.onerror = null;
    w == null || w.classList.remove("speaking");
    w = null;
  }
  function p(e) {
    var t;
    k ||
      ((D.volume = 0.36), (D.src = re("./audio/" + e + ".mp3")), (t = D.play()) == null || t.catch(() => {}));
  }
  function g(e, t = null, a = false) {
    a && k && ((k = false), de(), X());
    const o = t && w === t && a;
    if ((I(), o || k)) return;
    const r = _,
      i = Array.isArray(e) ? e : [e];
    w = t;
    w == null || w.classList.add("speaking");
    let d = 0;
    const b = () => {
        _ === r && (I(), be("语音没有播放，请再点一次。"));
      },
      $ = () => {
        var H;
        if (_ === r) {
          if (d >= i.length) {
            I();
            return;
          }
          T.src = re("./audio/" + i[d++] + ".mp3");
          (H = T.play()) == null ||
            H.catch((Q) => {
              Q.name !== "AbortError" && b();
            });
        }
      };
    T.onended = $;
    T.onerror = b;
    $();
  }
  function oe(e, t = -1) {
    const a = e.map((o, r) =>
      o === "×" ? "times" : o === "÷" ? "divide" : o === "=" ? "equals" : r === t ? "blank" : "n" + o,
    );
    return t === 4 ? [...a.slice(0, 3), "ask"] : a;
  }
  function de() {
    getById("sound").innerHTML = m(k ? "mute" : "voice");
    getById("sound").setAttribute("aria-pressed", String(!k));
    getById("sound").setAttribute("aria-label", k ? "打开声音" : "关闭声音");
  }
  function he() {
    getById("score").innerHTML = y("star") + "<b>" + F() + "</b><small>/135</small>";
    getById("score").setAttribute("aria-label", "查看已获得的 " + F() + " 颗星与错题");
  }
  function xe() {
    getById("map").innerHTML = m("grid") + "<span>选关</span>";
    getById("flip").innerHTML = m("flip") + "换个分法";
    getById("hint").innerHTML = y("light") + "看提示";
    getById("rhyme").innerHTML = y("book") + "听口诀";
    getById("read").innerHTML = m("voice") + "读算式";
    getById("foxVoice").innerHTML = m("voice");
    de();
    he();
  }
  function ge() {
    const [e, t, a, o, r] = z[v];
    l = S ? t : e;
    c = S ? e : t;
    f = l * c;
    ie = "r" + a;
    le = o;
    x = r;
    const i = [l, "×", c, "=", f],
      d = [f, "÷", l, "=", c];
    V = s === 0 ? i : s === 1 ? d : null;
    s < 2 ? ((A = s === 0 ? d : i), (R = 4)) : ((A = [i, d, i, d][x]), (R = x < 2 ? 2 : 0));
    u = A[R];
  }
  function Le() {
    const e = `<b>${f}</b> 颗星平分成 <b>${l}</b> 份，<br>每份有几颗？`,
      t = `每份 <b>${c}</b> 颗，共 <b>${l}</b> 份，<br>一共有几颗星星？`,
      a = `<b>${f}</b> 颗星，每份 <b>${c}</b> 颗，<br>能分成几份？`;
    return s === 0 ? e : s === 1 ? t : [e, a, a, t][x];
  }
  function fe(e, t = -1, a = []) {
    return e
      .map((o, r) =>
        r % 2 === 1
          ? `<span class="op">${o}</span>`
          : `<b class="token ${r === t ? "unknown" : a[r / 2] || ""}">${r === t ? "?" : o}</b>`,
      )
      .join("");
  }
  function Se() {
    let e = new Set([u]),
      t =
        u === f
          ? [u + 1, u - 1, u + l, u - c, l + c, u + 2, u + 3]
          : [l, c, u - 1, u + 1, u - 2, u + 2, u + 3, u - 3];
    for (let o of t) o > 0 && o <= (s === 1 || u === f ? 81 : 9) && e.size < 4 && e.add(o);
    for (let o = 1; e.size < 4; o++) e.add(o);
    const a = [...e];
    for (let o = 3; o > 0; o--) {
      let r = Math.floor(Math.random() * (o + 1));
      [a[o], a[r]] = [a[r], a[o]];
    }
    return a
      .map((o, r) => `<button class="answer a${r}" data-go="answer" data-i="${o}">${o}</button>`)
      .join("");
  }
  function ve() {
    getById("question").innerHTML = Le();
    getById("modes").innerHTML = C.map(
      (e, t) => `<button data-go="mode" data-i="${t}" aria-pressed="${t === s}">${e}</button>`,
    ).join("");
    getById("level").innerHTML = m("flag") + "第 <b>" + (v + 1) + "</b> / 45 关" + (L[s][v] ? y("star") : "");
    getById("given").innerHTML = V
      ? fe(V, -1, s === 0 ? ["blue", "red", "violet"] : ["violet", "blue", "red"])
      : y("wand") + "<b>谁藏起来了？</b>";
    getById("show").innerHTML = s < 2 ? m("down") + "看变身" + m("play") : m("play") + "演示分组";
    getById("target").innerHTML = fe(
      A,
      R,
      s === 0
        ? ["violet", "blue", "red"]
        : s === 1
          ? ["blue", "red", "violet"]
          : ["violet", "blue", "violet"],
    );
    getById("choices").innerHTML = Se();
    j("选择正确的数字，填入问号");
  }
  function j(e, t = false) {
    getById("message").textContent = e;
    getById("message").classList.toggle("bad", t);
  }
  function ye(e = false) {
    const t = getById("field");
    let a = e ? E(".dot").map((o) => o.getBoundingClientRect()) : [];
    if (
      ((t.className = (S ? "columns" : "rows") + (l >= 6 ? " dense" : "")),
      t.style.setProperty("--a", l),
      t.style.setProperty("--b", c),
      (t.innerHTML = Array.from(
        {
          length: l,
        },
        (o, r) =>
          `<button class="group" data-go="group" data-i="${r}" aria-label="数一数第 ${r + 1} 份">${y("star", "dot").repeat(c)}</button>`,
      ).join("")),
      (te = -1),
      $e(),
      a.length === f && !G.matches)
    ) {
      const o = E(".dot"),
        r = o.map((i) => i.getBoundingClientRect());
      o.forEach((i, d) => {
        const b = a[d],
          $ = r[d];
        i.animate(
          [
            {
              transform: `translate(${b.left - $.left}px,${b.top - $.top}px) scale(.88)`,
            },
            {
              transform: "none",
            },
          ],
          {
            duration: 490,
            delay: (d % 9) * 22,
            easing: "cubic-bezier(.2,.75,.29,1)",
          },
        );
      });
    }
  }
  function $e() {
    getById("caption").innerHTML =
      te < 0 ? `<b>${l}</b> 份 <i>·</i> 点一份数一数` : `第 <b>${te + 1}</b> 份有 <b>${c}</b> 颗`;
  }
  function Z(e, t, a = false, o = false) {
    !ee(e, 3) ||
      !ee(t, h) ||
      (W(false),
      (s = e),
      (v = t),
      (J[s] = t),
      (S = a),
      (ae = o),
      (getById("app").className = "mode" + e),
      ge(),
      ye(),
      ve(),
      X(),
      window.scrollTo(0, 0));
  }
  function pe() {
    S = !S;
    ge();
    ve();
    ye(true);
    X();
    p("magic");
    g(l === c ? "same" : "swap", getById("flip"));
    j(l === c ? "方向换了，份数和每份的数量仍然相同。" : "总数没变，看看新的算式吧！");
  }
  function Ce(e) {
    const t = E(".group");
    t.forEach((a) => a.classList.remove("focus"));
    t[e].classList.add("focus");
    te = e;
    $e();
    p("ting");
    g("n" + c, t[e]);
    G.matches ||
      t[e].querySelectorAll("img").forEach((a, o) =>
        a.animate(
          [
            {
              transform: "scale(1)",
            },
            {
              transform: "scale(1.25) translateY(-4%)",
            },
            {
              transform: "scale(1)",
            },
          ],
          {
            duration: 360,
            delay: o * 105,
          },
        ),
      );
  }
  function ke() {
    se++;
    for (let e of K) e.cancel();
    K = [];
  }
  function Ne() {
    const e = se;
    if ((p("fly"), s === 2)) {
      g("look", getById("show"));
      j("数一数每份有几颗，再数一共有几份。");
      E(".group").forEach((i, d) => {
        G.matches ||
          K.push(
            i.animate(
              [
                {
                  backgroundColor: "#ffc34000",
                },
                {
                  backgroundColor: "#ffb53e77",
                },
                {
                  backgroundColor: "#ffc34000",
                },
              ],
              {
                duration: 520,
                delay: d * 172,
              },
            ),
          );
      });
      return;
    }
    g(["watch", "g" + s], getById("show"));
    const t = E("#given .token"),
      a = E("#target .token"),
      o = s === 0 ? [2, 0, 1] : [1, 2, 0];
    if ((j(s === 0 ? "积放在最前面，除以其中一个乘数。" : "把除数和商相乘。"), G.matches)) return;
    const r = t.map((i) => i.getBoundingClientRect());
    a.forEach((i, d) => {
      const b = i.getBoundingClientRect(),
        $ = r[o[d]],
        H = $.left - b.left + ($.width - b.width) / 2,
        Q = $.top - b.top + ($.height - b.height) / 2;
      K.push(
        t[o[d]].animate(
          [
            {
              transform: "scale(1)",
            },
            {
              transform: "scale(1.18)",
              filter: "brightness(1.12)",
            },
            {
              transform: "scale(1)",
            },
          ],
          {
            duration: 360,
            delay: d * 340,
          },
        ),
      );
      K.push(
        i.animate(
          [
            {
              opacity: 0,
              transform: `translate(${H}px,${Q}px) scale(.85)`,
            },
            {
              opacity: 1,
              transform: `translate(${H * 0.4}px,${Q * 0.5}px) scale(.95)`,
              offset: 0.55,
            },
            {
              opacity: 1,
              transform: "none",
            },
          ],
          {
            delay: 180 + d * 340,
            duration: 600,
            easing: "ease-in-out",
            fill: "backwards",
          },
        ),
      );
    });
    setTimeout(() => {
      e === se && j("哪个数字应该飞进问号？");
    }, 1530);
  }
  function He(e, t) {
    if (e !== u) {
      P[s][v] = true;
      X();
      t.classList.add("wrong");
      t.disabled = true;
      p("soft");
      g("try");
      j((e > u ? "有点大了" : "有点小了") + "，再试一次！", true);
      return;
    }
    let a = !L[s][v];
    L[s][v] = true;
    P[s][v] = false;
    X();
    he();
    let o = a && F() === 135,
      r = a && U(s) === 45;
    p(r ? "prize" : "chime");
    Ze(o, r);
    g(o ? "finish" : r ? "medal" : a ? "win" : "end");
    Be();
  }
  function Ee() {
    if (ae) {
      let t = P.flat().findIndex((a) => a);
      if (t !== -1) {
        Z(Math.floor(t / h), t % h, false, true);
        return;
      }
      Me();
      return;
    }
    let e = L[s].findIndex((t, a) => !t && a > v);
    e < 0 && (e = L[s].indexOf(false));
    e < 0 && (e = (v + 1) % h);
    Z(s, e);
    p("pop");
  }
  function Ue(e) {
    let t = e.dataset.go,
      a = Number(e.dataset.i);
    switch (
      (ke(),
      ["fox", "read", "play", "verse", "equation"].includes(t) || I(),
      (getById("toast").hidden = true),
      t)
    ) {
      case "mode":
        s === a ? ne(a, Math.floor(v / 15)) : Z(a, J[a]);
        p("pop");
        break;
      case "flip":
        pe();
        break;
      case "show":
        Ne();
        break;
      case "group":
        Ce(a);
        break;
      case "map":
        ne(s, Math.floor(v / 15));
        p("pop");
        break;
      case "page":
        ne(Math.floor(a / 3), a % 3);
        p("pop");
        break;
      case "level":
        Z(Math.floor(a / h), a % h);
        p("magic");
        break;
      case "review":
        Z(Math.floor(a / h), a % h, false, true);
        p("magic");
        break;
      case "sound":
        k = !k;
        X();
        de();
        k ? D.pause() : p("pop");
        be(k ? "声音已关闭" : "声音已开启");
        break;
      case "help":
        Ae();
        p("pop");
        break;
      case "score":
        Me();
        p("pop");
        break;
      case "errors":
        Oe();
        p("pop");
        break;
      case "close":
        W();
        p("back");
        break;
      case "next":
        Ee();
        break;
      case "sibling":
        W();
        pe();
        break;
      case "answer":
        He(a, e);
        break;
      case "fox":
        g(s === 0 ? "share" : s === 1 ? "m1" : ["share", "m2", "m2", "m1"][x], getById("speech"), true);
        break;
      case "read":
        g([...(V ? oe(V) : []), ...oe(A, R)], e, true);
        break;
      case "play":
        g(e.dataset.key, e, true);
        break;
      case "equation":
        g(oe(we()[a]), e, true);
        break;
      case "rhyme":
        De();
        break;
      case "verse":
        g(ie, e, true);
        break;
      case "hint":
        Ie();
        p("pop");
        break;
      case "proof":
        je();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-go]");
    t && !t.disabled ? Ue(t) : e.target === getById("veil") && W();
  });
  document.addEventListener("keydown", (e) => {
    if (!getById("veil").hidden && (e.key === "Escape" && (e.preventDefault(), W()), e.key === "Tab")) {
      const t = E("#card button:not(:disabled)"),
        a = t[0],
        o = t[t.length - 1],
        r = document.activeElement;
      e.shiftKey && (r === a || r === getById("card")) && (e.preventDefault(), o == null || o.focus());
      !e.shiftKey && r === o && (e.preventDefault(), a == null || a.focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (I(), D.pause());
  });
  function Be() {
    G.matches ||
      ((getById("particles").innerHTML = Array.from(
        {
          length: 30,
        },
        (e, t) =>
          `<i style="left:${Math.random() * 100}%;--dx:${Math.random() * 130 - 65}px;background:${["#ffeb59", "#65eeff", "#ff797c", "#f8c847"][t % 4]};animation-delay:${Math.random() * 0.5}s"></i>`,
      ).join("")),
      setTimeout(() => getById("particles").replaceChildren(), 2300));
  }
  const M = (e, t, a = -1, o = "purple") =>
      `<button class="wide ${o}" data-go="${e}" data-i="${a}">${t}</button>`,
    B = (...e) => '<div class="actions">' + e.join("") + "</div>",
    Y = (e, t) => `<button class="play" data-go="play" data-key="${e}">${m("voice")}${t}</button>`;
  function N(e, t, a = "") {
    getById("veil").hidden && (O = document.activeElement);
    getById("app").setAttribute("inert", "");
    getById("veil").hidden = false;
    document.body.classList.add("lock");
    const o = getById("card");
    o.className = a;
    o.innerHTML = `<button class="close" data-go="close" aria-label="关闭">${m("close")}</button><h2 id="headline">${e}</h2>${t}`;
    o.scrollTop = 0;
    o.focus({
      preventScroll: true,
    });
  }
  function W(e = true) {
    I();
    ke();
    getById("particles").replaceChildren();
    getById("card").replaceChildren();
    getById("veil").hidden = true;
    getById("app").removeAttribute("inert");
    getById("toast").hidden = true;
    document.body.classList.remove("lock");
    e &&
      O != null &&
      O.isConnected &&
      !O.disabled &&
      O.focus({
        preventScroll: true,
      });
  }
  function ne(e, t) {
    let a = C.map(
        (i, d) =>
          `<button data-go="page" data-i="${d * 3 + Math.floor(J[d] / 15)}" aria-pressed="${d === e}">${i}</button>`,
      ).join(""),
      o = [0, 1, 2]
        .map(
          (i) =>
            `<button data-go="page" data-i="${e * 3 + i}" aria-pressed="${i === t}">${i * 15 + 1} – ${i * 15 + 15} 关</button>`,
        )
        .join(""),
      r = z
        .map(([i, d], b) => {
          if (Math.floor(b / 15) !== t) return "";
          let $ = L[e][b] ? y("star") : "";
          const H = e === 0 ? i + "×" + d : e === 1 ? i * d + "÷" + i : "填空";
          return `<button data-go="level" data-i="${e * h + b}" class="cell ${e === s && v === b ? "here" : ""}"><b>${b + 1}</b><small>${H}</small>${$}</button>`;
        })
        .join("");
    N(
      "魔法关卡",
      `<div class="tabs">${a}</div><p class="total">本册已点亮 ${U(e)} / 45 颗星</p><div class="pages">${o}</div><div class="grid">${r}</div>` +
        B(M("errors", "错题本（" + ce() + "）", -1, "ivory"), M("close", "继续练习")),
      "map",
    );
  }
  function Oe() {
    const e = P.flat()
      .map((t, a) => {
        if (!t) return "";
        const o = Math.floor(a / h),
          r = a % h;
        return `<button class="retry" data-go="review" data-i="${a}">${C[o]} · 第 ${r + 1} 关${m("arrow")}</button>`;
      })
      .join("");
    N(
      "错题本",
      e
        ? '<p>选一道题重做，答对后自动移出。</p><div class="mistakes">' + e + "</div>"
        : y("heart", "hero") + "<p>暂时没有待复习的题目。</p>",
      "mistakeView",
    );
  }
  function Me() {
    const e = C.map(
      (t, a) =>
        `<button class="award" data-go="page" data-i="${3 * a + Math.floor(J[a] / 15)}">${y(U(a) === 45 ? "cup" : "book")}<b>${t}</b><span>${U(a)} / 45</span>${m("arrow")}</button>`,
    ).join("");
    N(
      F() === 135 ? "乘除小魔法师" : "我的星星",
      `<div class="earned">${y("star")} ${F()} / 135</div>${e}<p class="sub">每关答对点亮一颗星。换个分法再练，星星不会重复计算。</p>` +
        B(M("errors", "错题本（" + ce() + "）", -1, "ivory"), M("close", "继续练习")),
    );
  }
  function Ae() {
    N(
      "小狐狸的魔法课",
      `<div class="manual">${Y("welcome", "听小狐狸打招呼")}<p><b>观察星星</b>　一个框是一份。点一下，听听这一份有几颗星。点“换个分法”，横排和竖排会互换。</p><p><b>看算式变身</b>　同一批星星可以写成乘法，也可以写成除法。点“看变身”观察数字换位置。</p>${Y("trans", "听变身秘诀")}<p><b>选出答案</b>　点下方的数字填空，答对就能点亮一颗星。魔法填空会把算式里的一个数藏起来。</p>${Y("how", "听玩法")}<p class="sub">点星星可查看错题。学习进度保存在当前浏览器。点读按钮会打开声音。</p></div>` +
        B(M("close", "我来试试")),
    );
  }
  function we() {
    const e = [
      [l, "×", c, "=", f],
      [c, "×", l, "=", f],
      [f, "÷", l, "=", c],
      [f, "÷", c, "=", l],
    ];
    return l === c ? [e[0], e[2]] : e;
  }
  function qe() {
    return (
      '<div class="family">' +
      we()
        .map((e, t) => `<button data-go="equation" data-i="${t}">${e.join(" ")}${m("voice")}</button>`)
        .join("") +
      "</div>"
    );
  }
  function De() {
    N(
      "乘法口诀",
      y("book", "hero") +
        `<button class="verse" data-go="verse">${le} ${m("voice")}</button><p class="sub">点算式听读法</p>` +
        qe() +
        B(M("close", "回去答题")),
    );
    g(ie, document.querySelector(".verse"), true);
  }
  function Ie() {
    const e =
        s < 2
          ? [
              "把积放到除号前，除以其中一个乘数，结果就是另一个乘数。",
              "把除数和商乘起来，就能得到原来的被除数。",
            ][s]
          : [
              "用积除以已知的乘数，就能找到另一个乘数。",
              "用被除数除以商，就能找出除数。",
              "想一想，几乘这个数，能得到右边的积？",
              "把除数和商乘起来，就能找到被除数。",
            ][x],
      t = s < 2 ? "g" + s : ["m3", "m4", "m3", "m5"][x],
      a =
        s === 0
          ? f + " ÷ " + l
          : s === 1
            ? l + " × " + c
            : [f + " ÷ " + l, f + " ÷ " + c, f + " ÷ " + c, l + " × " + c][x];
    N(
      "小狐狸的提示",
      y("light", "hero") +
        "<p>" +
        e +
        '</p><div class="example">试着算一算　' +
        a +
        "</div>" +
        Y(t, "听提示") +
        Y("hint", "小窍门") +
        B(M("rhyme", "听口诀", -1, "ivory"), M("close", "我来算")),
    );
    g(t, document.querySelector("#card .play"));
  }
  function je() {
    N(
      "同一组数的算式",
      "<p>共 " +
        f +
        " 颗星，分成 " +
        l +
        " 份，每份 " +
        c +
        " 颗。</p>" +
        qe() +
        '<p class="sub">' +
        (l === c ? "两个乘数相同，换一下位置还是同一道算式。" : "点算式听读法，也可以换个分法继续练习。") +
        "</p>" +
        B(M("sibling", "换个分法", -1, "ivory"), M("next", "下一关")),
    );
  }
  function Ze(e, t) {
    const a = e ? "乘除小魔法师！" : t ? "本册全部通关！" : "变身成功！",
      o = ae ? (ce() ? "下一道错题" : "完成复习") : U(s) === h ? "去选关" : "下一关";
    N(
      a,
      y(t ? "cup" : "star", "hero gold") +
        `<div class="solved">${A.join(" ")}</div><button data-go="verse" class="verse">${le} ${m("voice")}</button><p>${f} 颗星，分成 ${l} 份，每份 ${c} 颗。</p>` +
        B(M("proof", "看关联算式", -1, "ivory"), M(!ae && U(s) === h ? "map" : "next", o + m("next"))),
      "won",
    );
  }
  xe();
  Z(s, J[s], S);
})();
