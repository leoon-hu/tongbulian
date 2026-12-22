(() => {
  const Qe = [
      "11 一一 得一",
      "12 一二 得二",
      "22 二二 得四",
      "13 一三 得三",
      "23 二三 得六",
      "33 三三 得九",
      "14 一四 得四",
      "24 二四 得八",
      "34 三四 十二",
      "44 四四 十六",
      "15 一五 得五",
      "25 二五 一十",
      "35 三五 十五",
      "45 四五 二十",
      "55 五五 二十五",
      "16 一六 得六",
      "26 二六 十二",
      "36 三六 十八",
      "46 四六 二十四",
      "56 五六 三十",
      "66 六六 三十六",
      "17 一七 得七",
      "27 二七 十四",
      "37 三七 二十一",
      "47 四七 二十八",
      "57 五七 三十五",
      "67 六七 四十二",
      "77 七七 四十九",
      "18 一八 得八",
      "28 二八 十六",
      "38 三八 二十四",
      "48 四八 三十二",
      "58 五八 四十",
      "68 六八 四十八",
      "78 七八 五十六",
      "88 八八 六十四",
      "19 一九 得九",
      "29 二九 十八",
      "39 三九 二十七",
      "49 四九 三十六",
      "59 五九 四十五",
      "69 六九 五十四",
      "79 七九 六十三",
      "89 八九 七十二",
      "99 九九 八十一",
    ],
    ze = {};
  const select = (e) => document.querySelector(e),
    F = (e) => Array.from(document.querySelectorAll(e)),
    Ke = {
      book: '<path d="M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21"/>',
      card: '<rect x="6" y="6" width="16" height="15" rx="3"/><path d="M2 16V6Q2 2 6 2H17M10 11H18M10 16H15"/>',
      pad: '<path d="M7 5h10q4 0 5 8l.5 3q.2 6-5 2l-2-2H8l-2 2q-5 4-4.5-2l.5-3q1-8 5-8zM6 11h4M8 9v4M16 12h.2m2-2h.2"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      list: '<path d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13"/>',
      note: '<rect x="4" y="3" width="16" height="19" rx="3" fill="#ff9a60" stroke="#f68550"/><path stroke="white" d="M9 10h7m-7 5h5"/><path d="M2.5 7h3M2.5 12h3M2.5 17h3" stroke="#bd552e"/>',
      sound: '<path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2Z"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      muted: '<path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2Z"/><path d="m16 9 6 6m0-6-6 6"/>',
      eye: '<path d="M2 12Q12-4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3.5"/>',
      hide: '<path d="M3 3l18 18M10 5q7-1 12 7l-3 4M6 7l-4 5q6 10 15 6M9 10q-2 6 5 5"/>',
      play: '<path fill="currentColor" d="M6 4v16l14-8Z"/>',
      pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
      left: '<path d="M15 5l-7 7 7 7"/>',
      right: '<path d="M9 5l7 7-7 7"/>',
      down: '<path d="M5 9l7 7 7-7"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
      x: '<path d="M5 5l14 14M5 19 19 5"/>',
      swap: '<path d="M3 7h17l-4-4M21 17H4l4 4"/>',
      tick: '<path d="M4 12l5 5 11-11" stroke-width="3"/>',
      again: '<path d="M4 3v6h6M4 8a9 9 0 1 1 0 9"/>',
      shuffle: '<path d="M2 6h2q4 0 7 6t7 6h4l-3-3M2 18h2q2 0 4-3m6-6q2-3 4-3h4l-3-3M19 9l3-3M19 21l3-3"/>',
      time: '<circle cx="12" cy="14" r="8.5"/><path d="M12 9v5l3 1M9 2h6m-3 0v3M19 7l2-2"/>',
      focus:
        '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12l9-9M17 7h4m-4 0V3"/>',
      light: '<path d="M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4M10 9l2 2 2-2M12 11v6"/>',
      speed: '<path d="M4 18a9 9 0 1 1 16 0ZM12 14l5-5M6 11l1 1m5-6v1"/>',
    },
    c = (e) =>
      '<svg aria-hidden="true" class="icon ' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">' +
      Ke[e] +
      "</svg>",
    y = '<svg aria-hidden="true" class="star" viewBox="0 0 32 32"><use href="#littleStar"/></svg>';
  F("i[data-i]").forEach((e) => (e.outerHTML = c(e.dataset.i)));
  const ve = "orbit99-memory-v1",
    ge = {
      heard: {},
      wrong: {},
      mastered: {},
      grades: {},
      best: 0,
      record: 0,
      sfx: true,
      rate: 1,
      last: 8,
    };
  let r = ge;
  try {
    const e = JSON.parse(localStorage.getItem(ve));
    e &&
      e.wrong &&
      e.heard &&
      (r = {
        ...ge,
        ...e,
      });
  } catch {}
  let M = "learn",
    L = +r.last,
    g = false,
    R = "full",
    I = false,
    C = false,
    B = 0,
    W = null,
    D = null,
    v = null,
    me,
    X,
    j = null;
  const J = matchMedia("(max-width:800px)");
  let V = new Image();
  V.alt = "";
  V.draggable = false;
  V.className = "cat";
  V.src = "./assets/kitty" + (J.matches ? 268 : 568) + ".webp";
  const Be = () => V.outerHTML,
    G = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, a) => a,
      );
  function T(e) {
    let t = e.slice();
    for (let a = t.length - 1; a > 0; a--) {
      let s = Math.floor(Math.random() * (a + 1));
      [t[s], t[a]] = [t[a], t[s]];
    }
    return t;
  }
  const p = Qe.map((e, t) => {
      let [a, s, i] = e.split(" "),
        l = +a[0],
        o = +a[1];
      return {
        id: t,
        a: l,
        b: o,
        n: l * o,
        k: a,
        p: s,
        end: i,
        text: s + i,
        eq: l + "×" + o,
      };
    }),
    Q = () => p[L],
    q = G(45),
    U = (e) => q.filter((t) => p[t].b === e),
    A = (e, t) => e.setAttribute("aria-pressed", t ? "true" : "false");
  function E(e, t = 1650) {
    clearTimeout(me);
    select("#message").textContent = e;
    select("#message").classList.toggle("show", !!e);
    me = setTimeout(() => select("#message").classList.remove("show"), t);
  }
  function O() {
    let e = Object.keys(r.wrong).length;
    select("#badge").hidden = !e;
    select("#badge").textContent = e;
    try {
      localStorage.setItem(ve, JSON.stringify(r));
    } catch {}
  }
  function ke() {
    select("#sfx").innerHTML = c(r.sfx ? "sound" : "muted");
    A(select("#sfx"), r.sfx);
    select("#sfx").title = r.sfx ? "关闭游戏音效" : "开启游戏音效";
  }
  const we = (e) => ze[e] || "./audio/" + e + ".mp3";
  function w(e) {
    if (!r.sfx) return;
    const t = (W ??= new Audio());
    t.src = we(e);
    t.volume = 0.5;
    t.play().catch(() => {});
  }
  function b() {
    B++;
    D && (D.pause(), (D.onended = null), (D.onerror = null));
    v == null || v.classList.remove("talking");
    v = null;
    C = false;
    Y = -1;
    ee();
  }
  function Me(e, t, a) {
    const s = (D ??= new Audio()),
      i = ++B;
    v == null || v.classList.remove("talking");
    v = t;
    s.onended = () => {
      B === i && (v == null || v.classList.remove("talking"), (v = null), a == null || a());
    };
    s.onerror = () => {
      B === i && (b(), E("读音播放失败，请再试一次"));
    };
    s.src = we(p[e].k);
    s.playbackRate = r.rate;
    v == null || v.classList.add("talking");
    s.play()
      .then(() => {
        var l;
        i === B &&
          ((r.heard[e] = 1),
          O(),
          ue(),
          (l = select('.cell[data-id="' + e + '"]')) == null || l.classList.add("heard"));
      })
      .catch((l) => {
        i === B && l.name !== "AbortError" && (b(), E("请再点一下喇叭播放"));
      });
  }
  function P(e, t) {
    b();
    Me(e, t);
  }
  function ce(e, t, a) {
    b();
    E("");
    select("#shade").hidden ? (X = document.activeElement) : j == null || j();
    j = a;
    document.body.classList.add("overlay");
    select("#shade").hidden = false;
    select("#dialogTitle").textContent = e;
    select("#content").innerHTML = t;
    select("#content").scrollTop = 0;
    select("#close").focus({
      preventScroll: true,
    });
  }
  function S() {
    select("#shade").hidden ||
      (b(),
      j == null || j(),
      (j = null),
      (select("#shade").hidden = true),
      (select("#content").innerHTML = ""),
      document.body.classList.remove("overlay"),
      X == null ||
        X.focus({
          preventScroll: true,
        }));
  }
  select("#sfx").onclick = () => {
    r.sfx = !r.sfx;
    r.sfx || W == null || W.pause();
    ke();
    O();
    w("tap");
    E(r.sfx ? "游戏音效已开启" : "已关闭游戏音效，口诀仍可点读");
  };
  select("#shade").onclick = (e) => {
    e.target === select("#shade") && S();
  };
  select("#close").onclick = S;
  function de(e, t) {
    t
      ? ((r.mastered[e] = 1), delete r.wrong[e])
      : ((r.wrong[e] = (r.wrong[e] || 0) + 1), delete r.mastered[e]);
    O();
  }
  let Y = -1;
  function ue() {
    const e = Object.keys(r.heard).length;
    select("#listened").innerHTML = "<span>已点读</span> <b>" + e + "</b> / 45 句";
    select(".progressTrack i").style.width = (e / 45) * 100 + "%";
    select("#rate").innerHTML =
      c("speed") + (r.rate === 1 ? "正常速度" : r.rate === 0.8 ? "慢速" : "快速") + c("down");
  }
  function ee() {
    const e = C ? "暂停" : Y >= 0 ? "接着读" : R === "full" ? "全表连读" : "本行连读";
    select("#allRead").innerHTML = c(C ? "pause" : "play") + e;
    A(select("#allRead"), C);
  }
  function ae() {
    let e = Q(),
      t = R === "row";
    select("#matrix").hidden = t;
    select("#rows").hidden = !t;
    A(select("#grid"), !t);
    A(select("#row"), t);
    select("#cover").innerHTML = c(g ? "eye" : "hide") + (g ? "显答案" : "遮答案");
    A(select("#cover"), g);
    select("#cells").innerHTML = t
      ? ""
      : p
          .map(
            ({ id: a, a: s, b: i, n: l, eq: o, text: f, p: k }) =>
              '<button class="cell row' +
              i +
              (r.heard[a] ? " heard" : "") +
              '" data-id="' +
              a +
              '" style="grid-column:' +
              s +
              ";grid-row:" +
              i +
              '" aria-label="' +
              (g ? o : f) +
              '"><span>' +
              o +
              "<i>=</i><b>" +
              (g ? "?" : l) +
              "</b></span><small>" +
              (g ? k + "…" : f) +
              "</small></button>",
          )
          .join("");
    select("#rows").innerHTML = t
      ? '<div id="numbers">' +
        G(9)
          .map(
            (a) =>
              '<button data-row="' +
              (a + 1) +
              '" aria-pressed="' +
              (a + 1 === e.b) +
              '">' +
              (a + 1) +
              "</button>",
          )
          .join("") +
        '</div><div class="rowTitle">' +
        e.b +
        ' 的口诀</div><div class="singleRow">' +
        U(e.b)
          .map((a) => {
            let s = p[a];
            return (
              '<button class="cell row' +
              s.b +
              '" data-id="' +
              a +
              '"><span>' +
              s.eq +
              " = " +
              (g ? "?" : s.n) +
              "</span><small>" +
              (g ? s.p + "…" : s.text) +
              "</small>" +
              c("sound") +
              "</button>"
            );
          })
          .join("") +
        "</div>"
      : "";
    fe();
    ee();
    ue();
  }
  function ye(e, t) {
    return (
      '<div class="array" style="--a:' +
      e +
      ";--b:" +
      t +
      ";--large:" +
      Math.max(e, t) +
      '" aria-label="' +
      e +
      " 行，每行 " +
      t +
      ' 颗星星">' +
      y.repeat(e * t) +
      "</div>"
    );
  }
  function Ne() {
    let { a: e, b: t, n: a } = Q();
    I && ([e, t] = [t, e]);
    const s = ye(e, t),
      i = e + " 行，每行 " + t + " 颗",
      l = Array(e).fill(t).join(" + "),
      o = g ? "?" : a;
    select("#mini").innerHTML =
      '<button id="zoom" aria-label="看图理解">' + s + "<span>看图理解 " + c("right") + "</span></button>";
    select("#zoom").onclick = Te;
    select("#diagram").innerHTML = xe(e, t, s, i, l, o, false);
    select("#diagram [data-flip]").onclick = Le;
    select("#diagram [data-go]").onclick = () => z("game");
  }
  function xe(e, t, a, s, i, l, o) {
    return (
      '<div class="diagramTop">' +
      (o ? "<b>" + e + " × " + t + " = " + l + "</b>" : "<h2>" + c("light") + "看图理解</h2>") +
      "<button data-flip>" +
      c("swap") +
      '交换位置</button></div><div class="model">' +
      a +
      '</div><p class="caption">' +
      s +
      '</p><div class="sum ' +
      (e > 6 ? "more" : "") +
      '">' +
      i +
      " <em>= " +
      l +
      "</em></div>" +
      (o
        ? '<button id="got" class="primary">我知道了</button>'
        : '<button class="go" data-go>' + c("pad") + "去闯关" + c("arrow") + "</button>")
    );
  }
  function Le() {
    I = !I;
    w("tap");
    fe();
    select("#shade").hidden || Te();
  }
  function Te() {
    let { a: e, b: t, n: a } = Q();
    I && ([e, t] = [t, e]);
    ce(
      "看图理解",
      xe(e, t, ye(e, t), e + " 行，每行 " + t + " 颗", Array(e).fill(t).join(" + "), g ? "?" : a, true),
    );
    select("#content [data-flip]").onclick = Le;
    select("#got").onclick = S;
  }
  function fe() {
    const { a: e, b: t, n: a, p: s, text: i } = Q();
    F(".cell").forEach((l) => {
      const o = +l.dataset.id === L;
      A(l, o);
      l.tabIndex = o ? 0 : -1;
    });
    select("#counter").textContent = "第 " + (L + 1) + " / 45 句";
    select("#equation").innerHTML =
      (I ? t : e) + " <i>×</i> " + (I ? e : t) + " <i>=</i> <strong>" + (g ? "?" : a) + "</strong>";
    select("#chant").textContent = g ? s + "……" : i;
    Ne();
  }
  function Z(e, t = true) {
    let a = p[e].b !== Q().b;
    L = e;
    I = false;
    r.last = e;
    O();
    a && R === "row" ? ae() : fe();
    t && P(e, select("#listen"));
  }
  function he(e, t = false) {
    var s;
    b();
    let a = R === "row" ? U(Q().b) : q;
    Z(a[(a.indexOf(L) + a.length + e) % a.length]);
    t &&
      ((s = select('.cell[aria-pressed="true"]')) == null ||
        s.focus({
          preventScroll: true,
        }));
  }
  function Pe() {
    if (C) {
      b();
      Y = L;
      ee();
      return;
    }
    const e = Y;
    b();
    let t = R === "row" ? U(Q().b) : q;
    Z(t.includes(e) ? e : t[0], false);
    C = true;
    ee();
    const a = () => {
      C &&
        Me(L, select("#listen"), () => {
          if (!C) return;
          const s = t.indexOf(L);
          if (s === t.length - 1) {
            b();
            E(R === "row" ? "本行已读完" : "全表已读完");
            return;
          }
          Z(t[s + 1], false);
          a();
        });
    };
    a();
  }
  select("#prev").onclick = () => he(-1);
  select("#next").onclick = () => he(1);
  select("#listen").onclick = (e) => P(L, e.currentTarget);
  select("#allRead").onclick = Pe;
  select("#rate").onclick = () => {
    r.rate = r.rate === 1 ? 0.8 : r.rate === 0.8 ? 1.2 : 1;
    D && (D.playbackRate = r.rate);
    ue();
    O();
    E("朗读速度 " + r.rate + " 倍");
  };
  select("#cover").onclick = () => {
    b();
    g = !g;
    ae();
  };
  select(".board").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    t &&
      (t.dataset.id != null && Z(+t.dataset.id),
      t.dataset.view && (b(), (R = t.dataset.view), ae()),
      t.dataset.row && (b(), Z(U(+t.dataset.row)[0], false)));
  });
  function re() {
    (J.matches ? select("#phoneKitty") : select("#kittySlot")).appendChild(V);
  }
  J.addEventListener ? J.addEventListener("change", re) : J.addListener(re);
  let d = null,
    h = null,
    qe = 0,
    ne = 0,
    Ze = 1,
    x = false;
  const He = select("#play"),
    $ = (e) => (He.innerHTML = e),
    m = (e, t, a = "", s = "primary") =>
      '<button class="' + s + '" id="' + e + '">' + (a ? c(a) : "") + t + "</button>",
    u = (e, t) => {
      const a = select(e);
      a && (a.onclick = t);
    },
    Ce = (e) => '<button class="return" id="return">' + c("left") + e + "</button>",
    Ve = (e, t, a = "") =>
      '<div class="banner"><div><h2>' + e + "</h2><p>" + t + "</p>" + a + "</div>" + Be() + "</div>",
    je = (e, t) => '<div class="steps"><i style="width:' + (100 * e) / t + '%"></i></div>',
    $e = (e) => (e.k + 1 < e.ids.length ? "下一题" : "看成绩");
  function Ae() {
    clearInterval(qe);
    clearTimeout(ne);
    x = false;
  }
  function se() {
    Ae();
    d = null;
    h = null;
    b();
    E("");
  }
  function z(e) {
    S();
    se();
    M = e;
    for (let t of F("nav button")) A(t, t.dataset.tab === M);
    select("#learn").hidden = M !== "learn";
    He.hidden = M === "learn";
    M === "learn" && ($(""), ae(), re());
    M === "recall" && Je();
    M === "game" && _();
    window.scrollTo(0, 0);
  }
  function Je() {
    h = {
      k: 0,
      ids: q.slice(),
      row: 0,
      random: false,
      reveal: false,
      ok: 0,
      again: [],
    };
    $(
      '<section class="practice paper"><div class="row"><h2>' +
        c("card") +
        "背诵练习</h2>" +
        m("random", "顺序背", "list", "soft") +
        '</div><div class="ranges">' +
        ["全部", ...G(9).map((e) => e + 1)]
          .map((e, t) => '<button data-set="' + t + '">' + e + "</button>")
          .join("") +
        '</div><div id="flash"></div></section>',
    );
    u("#random", () => {
      h.random = !h.random;
      te();
    });
    select(".ranges").onclick = (e) => {
      let t = e.target.closest("button");
      t && ((h.row = +t.dataset.set), te());
    };
    ie();
  }
  function te(e) {
    let t = e || (h.row ? U(h.row) : q);
    Object.assign(h, {
      k: 0,
      ids: h.random ? T(t) : t.slice(),
      reveal: false,
      ok: 0,
      again: [],
    });
    b();
    ie();
  }
  function ie() {
    const e = h,
      t = p[e.ids[e.k]],
      a = e.reveal;
    select("#random").innerHTML = e.random ? c("shuffle") + "随机背" : c("list") + "顺序背";
    F(".ranges button").forEach((s) => A(s, +s.dataset.set === e.row));
    select("#flash").innerHTML =
      '<div class="scorebar"><span>第 ' +
      (e.k + 1) +
      " / " +
      e.ids.length +
      " 句</span><span>" +
      y +
      "已记住 " +
      e.ok +
      " 句</span></div>" +
      je(e.k, e.ids.length) +
      '<div class="flipCard"><p>' +
      (a ? "听一听，核对答案" : "先背出完整口诀，再看答案") +
      "</p><h3>" +
      t.p +
      "<strong>" +
      (a ? t.end : " ？") +
      "</strong></h3><div>" +
      t.a +
      " × " +
      t.b +
      " = " +
      (a ? t.n : " ?") +
      "</div>" +
      (a ? m("readFlash", "听口诀", "sound", "glass") : "") +
      '</div><div class="pairBtns">' +
      (a
        ? m("reviewLater", "还要练", "again", "soft") + m("remember", "记住了", "tick")
        : m("showFlash", "翻开看看", "eye")) +
      "</div>";
    u("#showFlash", () => {
      h.reveal = true;
      ie();
      P(t.id, select("#readFlash"));
    });
    u("#readFlash", () => P(t.id, select("#readFlash")));
    u("#reviewLater", () => be(false));
    u("#remember", () => be(true));
  }
  function be(e) {
    b();
    let t = h.ids[h.k];
    if ((e ? h.ok++ : (h.again.push(t), de(t, false)), w(e ? "right" : "tap"), ++h.k < h.ids.length)) {
      h.reveal = false;
      ie();
      return;
    }
    select("#flash").innerHTML =
      '<div class="summary">' +
      y +
      "<h2>这组背完啦！</h2><p>记住 " +
      h.ok +
      " 句，还有 " +
      h.again.length +
      ' 句要练。</p><div class="pairBtns">' +
      m("oneMore", "再背一遍", "again", "soft") +
      (h.again.length ? m("moreRecall", "复习这组", "book") : m("goplay", "去闯关", "pad")) +
      "</div></div>";
    u("#oneMore", () => te());
    u("#moreRecall", () => te(h.again));
    u("#goplay", () => z("game"));
  }
  function _() {
    se();
    const e = Object.keys(r.mastered).length;
    $(
      '<section class="lobby paper">' +
        Ve(
          "乘法星球大挑战",
          "选择一颗星球，练习和它有关的 9 道乘法题。",
          '<div class="earned">' + y + "闯关已掌握 " + e + " / 45 句</div>",
        ) +
        '<div class="missions"><div class="map"><h2>' +
        c("focus") +
        '星球闯关</h2><div id="levels">' +
        G(9)
          .map((t) => {
            let a = t + 1,
              s = r.grades[a];
            return (
              '<button class="planet row' +
              a +
              '" data-planet="' +
              a +
              '"><b>' +
              a +
              "</b><span>" +
              a +
              " 的口诀<small>" +
              (s != null ? y + " 最佳 " + s + "/9" : "开始挑战") +
              "</small></span></button>"
            );
          })
          .join("") +
        '</div></div><div class="extra"><h2>' +
        c("pad") +
        '小游戏</h2><button id="pairs" style="grid-area: 2 / 1 / -1 / -1" class="bonus pair">' +
        c("card") +
        "<span>星星配对<small>" +
        (r.record ? "最少 " + r.record + " 次配对" : "把算式和得数配成对") +
        "</small></span>" +
        c("right") +
        "</button></div></div></section>",
    );
    select("#levels").onclick = (t) => {
      const a = t.target.closest("button");
      a && N("level", +a.dataset.planet);
    };
    u("#quick", () => N("quick"));
    u("#pairs", oe);
  }
  function _e(e) {
    return T(q.filter((t) => p[t].a === e || p[t].b === e));
  }
  function N(e, t = 0, a = []) {
    S();
    se();
    t && (Ze = t);
    let s = e === "level" ? _e(t) : T(e === "quick" ? q : a);
    if (!s.length) {
      _();
      return;
    }
    d = {
      kind: e,
      l: t,
      ids: s,
      k: 0,
      correct: 0,
      done: 0,
      errors: [],
      combo: 0,
      max: 0,
      until: 0,
      locked: false,
    };
    $(
      '<section class="quiz paper"><div class="row">' +
        Ce("返回游戏") +
        "<h2>" +
        (e === "level" ? t + " 的口诀" : e === "quick" ? "60 秒挑战" : "错题重练") +
        "</h2>" +
        (e === "quick" ? m("pause", "暂停", "pause", "soft") : '<span class="spacer"></span>') +
        '</div><div id="question"></div></section>',
    );
    u("#return", _);
    u("#pause", Ee);
    w("start");
    e === "quick" && ((d.until = Date.now() + 6e4), (qe = setInterval(Re, 130)));
    Oe();
    window.scrollTo(0, 0);
  }
  function Re() {
    if (!d || d.kind !== "quick" || x) return;
    const e = Math.max(0, d.until - Date.now());
    if (e <= 0) {
      pe();
      return;
    }
    select("#time").textContent = Math.ceil(e / 1e3) + " 秒";
    select(".steps i").style.width = e / 600 + "%";
  }
  function Ee() {
    !d ||
      d.kind !== "quick" ||
      x ||
      ((x = true),
      (d.remain = d.until - Date.now()),
      clearTimeout(ne),
      ce(
        "挑战已暂停",
        '<div class="paused">' +
          c("time") +
          "<h3>还剩 " +
          Math.ceil(d.remain / 1e3) +
          " 秒</h3>" +
          m("resume", "继续挑战", "play") +
          "</div>",
        () => {
          d && x && ((d.until = Date.now() + d.remain), (x = false), d.locked && le());
        },
      ),
      u("#resume", S));
  }
  function Ge(e, t, a) {
    const s = a
      ? G(9).map((i) => i + 1)
      : [
          ...new Set([
            t.n - t.a,
            t.n + t.b,
            t.n + 1,
            t.n - 1,
            t.n + t.a,
            t.n - t.b,
            t.n + 2,
            t.n - 2,
            ...p.filter((i) => Math.abs(i.n - t.n) <= 10).map((i) => i.n),
          ]),
        ];
    return T([e, ...T(s.filter((i) => i > 0 && i !== e && i <= 81)).slice(0, 3)]);
  }
  function Oe() {
    const e = d,
      t = p[e.ids[e.k]],
      a = e.kind === "quick",
      s = e.kind === "level" ? t.b === e.l : Math.random() > 0.5,
      [i, l] = s ? [t.b, t.a] : [t.a, t.b],
      o = e.kind === "level" && e.k % 3 === 2;
    e.locked = false;
    e.answer = o ? l : t.n;
    const f = i + " × " + (o ? "<b>?</b>" : l) + " = " + (o ? t.n : "<b>?</b>");
    select("#question").innerHTML =
      '<div class="scorebar"><span>' +
      (a
        ? c("time") + '<b id="time">' + Math.max(1, Math.ceil((e.until - Date.now()) / 1e3) || 60) + " 秒</b>"
        : "第 " + (e.k + 1) + " / " + e.ids.length + " 题") +
      "</span><span>" +
      y +
      "答对 " +
      e.correct +
      " 题</span></div>" +
      je(a ? 1 : e.k, a ? 1 : e.ids.length) +
      '<div class="problem"><p>' +
      (o ? "缺了哪个乘数？" : e.combo >= 2 ? "已连对 " + e.combo + " 题，加油！" : "算一算，选出正确的得数") +
      "</p><h3>" +
      f +
      '</h3></div><div class="answers">' +
      Ge(e.answer, t, o)
        .map(
          (k, H) =>
            '<button class="row' +
            [2, 5, 7, 9][H] +
            '" data-value="' +
            k +
            '"><span>' +
            "ABCD"[H] +
            "</span>" +
            k +
            "</button>",
        )
        .join("") +
      '</div><div id="feedback" role="status"></div>';
    a && e.until && Re();
    select(".answers") &&
      (select(".answers").onclick = (k) => {
        let H = k.target.closest("button");
        H && Ue(+H.dataset.value);
      });
  }
  function Ue(e) {
    const t = d;
    if (!t || t.locked || x) return;
    const a = p[t.ids[t.k]],
      s = e === t.answer,
      i = t.kind === "quick";
    if (i && Date.now() >= t.until) {
      pe();
      return;
    }
    t.locked = true;
    t.done++;
    de(a.id, s);
    s ? (t.correct++, (t.max = Math.max(t.max, ++t.combo))) : ((t.combo = 0), t.errors.push(a.id));
    w(s ? "right" : "again");
    select(".problem b").textContent = t.answer;
    s && De(select(".problem"));
    i || (select(".steps i").style.width = ((t.k + 1) * 100) / t.ids.length + "%");
    F(".answers button").forEach((l) => {
      l.disabled = true;
      let o = +l.dataset.value;
      o === t.answer ? l.classList.add("yes") : e === o && l.classList.add("no");
    });
    select(".scorebar span:last-child").innerHTML = y + "答对 " + t.correct + " 题";
    select("#feedback").innerHTML =
      '<div class="' +
      (s ? "good" : "oops") +
      '">' +
      (s ? "答对啦！" : "再记一记") +
      '<button id="soundOne">' +
      a.text +
      c("sound") +
      "</button></div>" +
      (i ? "" : m("continue", $e(t), "right"));
    u("#soundOne", () => P(a.id, select("#soundOne")));
    i ? (ne = setTimeout(le, s ? 460 : 1150)) : u("#continue", le);
  }
  function le() {
    const e = d;
    if (!(!e || x)) {
      if ((b(), ++e.k >= e.ids.length)) {
        if (e.kind !== "quick") {
          pe();
          return;
        }
        e.ids.push(...T(q));
      }
      Oe();
    }
  }
  function Se(e) {
    return e
      .map((t) => {
        const a = p[t];
        return (
          '<div class="mistake"><button data-learn="' +
          t +
          '"><b>' +
          a.eq +
          " = " +
          a.n +
          "</b><span>" +
          a.text +
          '</span></button><button aria-label="听' +
          a.text +
          '" data-hear="' +
          t +
          '">' +
          c("sound") +
          "</button></div>"
        );
      })
      .join("");
  }
  function pe() {
    Ae();
    b();
    const e = d,
      t = e.kind === "quick",
      a = e.kind === "level",
      s = [...new Set(e.errors)].filter((i) => r.wrong[i]);
    a && (r.grades[e.l] = Math.max(r.grades[e.l] || 0, e.correct));
    t && (r.best = Math.max(r.best, e.correct));
    O();
    d = null;
    w("win");
    $(
      '<section class="paper summary"><div class="medals">' +
        y.repeat(3) +
        "</div><h2>" +
        (t ? "时间到！" : s.length ? "本轮完成！" : "全部答对！") +
        "</h2><h3>答对 <b>" +
        e.correct +
        "</b> / " +
        e.done +
        " 题</h3><p>最长连对 " +
        e.max +
        " 题" +
        (t ? "　最高答对 " + r.best + " 题" : "") +
        '</p><div class="pairBtns">' +
        m("menu", "返回游戏", "", "soft") +
        (s.length
          ? m("fix", "再练错题", "again")
          : a && e.l < 9
            ? m("newLevel", "下一关", "right")
            : m("repeat", e.kind === "review" ? "看口诀表" : "再来一次", "again")) +
        "</div>" +
        (s.length ? '<div class="errors">' + Se(s) + "</div>" : "") +
        "</section>",
    );
    u("#fix", () => N("review", 0, s));
    u("#menu", _);
    u("#newLevel", () => N("level", e.l + 1));
    u("#repeat", () => (e.kind === "review" ? z("learn") : N(e.kind, e.l)));
  }
  function oe() {
    se();
    w("start");
    let e = [];
    for (let o of T(q)) if ((e.some((f) => p[f].n === p[o].n) || e.push(o), e.length === 6)) break;
    const t = T(
      e.flatMap((o) => [
        {
          i: o,
          type: 0,
        },
        {
          i: o,
          type: 1,
        },
      ]),
    );
    $(
      '<section class="quiz paper"><div class="row">' +
        Ce("返回游戏") +
        "<h2>星星配对</h2>" +
        m("change", "换一组", "again", "soft") +
        '</div><p class="instruction">点选一个算式和它的得数，把它们配成一对。</p><div class="scorebar"><span id="pairCount">已配对 0 / 6</span><span id="tries">尝试 0 次</span></div><div id="deck">' +
        t
          .map(
            ({ i: o, type: f }, k) =>
              '<button data-card="' +
              k +
              '" class="pairTile ' +
              (f ? "number" : "formula") +
              '">' +
              (f ? p[o].n : p[o].eq) +
              "</button>",
          )
          .join("") +
        '</div><div id="pairResult" role="status"></div></section>',
    );
    u("#return", _);
    u("#change", oe);
    let a = null,
      s = false,
      i = 0,
      l = 0;
    select("#deck").onclick = (o) => {
      const f = o.target.closest("button");
      if (!f || s || f.disabled) return;
      const k = t[+f.dataset.card];
      if (a === f) {
        f.classList.remove("picked");
        a = null;
        return;
      }
      if (!a || t[+a.dataset.card].type === k.type) {
        a == null || a.classList.remove("picked");
        a = f;
        f.classList.add("picked");
        w("tap");
        return;
      }
      const H = t[+a.dataset.card],
        Fe = k.i === H.i;
      if (
        (f.classList.add("picked"), (s = true), l++, (select("#tries").textContent = "尝试 " + l + " 次"), Fe)
      ) {
        De(f);
        i++;
        select("#pairCount").textContent = "已配对 " + i + " / 6";
        for (let K of [a, f])
          ((K.disabled = true), (K.className = "pairTile matched"), (K.innerHTML += c("tick")));
        select("#pairResult").textContent = p[k.i].text + "，配对成功！";
        w("right");
        a = null;
        s = false;
        i === 6 &&
          ((r.record = r.record ? Math.min(r.record, l) : l),
          O(),
          w("win"),
          (select("#pairResult").innerHTML = "<b>全部配对成功！</b>" + m("againPairs", "再来一次", "again")),
          u("#againPairs", oe));
      } else {
        w("again");
        a.classList.add("no");
        f.classList.add("no");
        const K = k.type ? H.i : k.i;
        de(K, false);
        select("#pairResult").textContent = "再试试，" + p[K].text + "。";
        ne = setTimeout(() => {
          for (let Ie of [f, a]) Ie.classList.remove("picked", "no");
          a = null;
          s = false;
        }, 750);
      }
    };
  }
  function De(e) {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const t = document.createElement("span");
    t.className = "burst";
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = y.repeat(8);
    Array.from(t.children).forEach((a, s) => {
      const i = (s * Math.PI) / 4 + 0.12;
      a.style.setProperty("--x", Math.cos(i) * 90 + "px");
      a.style.setProperty("--y", Math.sin(i) * 75 + "px");
    });
    e.appendChild(t);
    setTimeout(() => t.remove(), 680);
  }
  function We() {
    const e = Object.keys(r.wrong).map(Number);
    ce(
      "错题本",
      e.length
        ? '<div class="reviewTop"><span>还有 ' +
            e.length +
            " 句要练</span>" +
            m("retry", "错题重练", "again") +
            '</div><p class="explain">点击算式回到口诀表，重练答对后自动移出。</p><div class="errors">' +
            Se(e) +
            "</div>"
        : '<div class="empty">' +
            y +
            "<h3>暂时没有错题</h3><p>答错的口诀和标记“还要练”的口诀会收在这里。</p>" +
            m("stay", "继续练习", "book") +
            "</div>",
    );
    u("#stay", S);
    u("#retry", () => {
      z("game");
      N("review", 0, e);
    });
  }
  function Xe(e) {
    e !== M && (z(e), w("tap"));
  }
  select("nav").onclick = (e) => {
    const t = e.target.closest("button");
    t && Xe(t.dataset.tab);
  };
  select("#mistakes").onclick = () => {
    if ((d == null ? undefined : d.kind) === "quick") {
      E("限时挑战结束后再查看错题吧");
      return;
    }
    We();
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    t &&
      (t.dataset.hear != null && P(+t.dataset.hear, t),
      t.dataset.learn != null && ((g = false), (R = "full"), z("learn"), Z(+t.dataset.learn)));
  });
  document.addEventListener("keydown", (e) => {
    var t, a;
    if (!select("#shade").hidden) {
      if ((e.key === "Escape" && S(), e.key === "Tab")) {
        let s = F(".dialog button:not(:disabled)").filter((l) => l.offsetParent),
          i = s.indexOf(document.activeElement);
        ((!e.shiftKey && i === s.length - 1) || (e.shiftKey && i === 0)) &&
          (e.preventDefault(), s[e.shiftKey ? s.length - 1 : 0].focus());
      }
      return;
    }
    e.repeat ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      (M === "learn" &&
        ["ArrowLeft", "ArrowRight"].includes(e.key) &&
        (e.preventDefault(), he(e.key === "ArrowLeft" ? -1 : 1, true)),
      M === "game" &&
        d &&
        ("1234abcd".includes(e.key.toLowerCase()) &&
          ((t = F(".answers button")["1234abcd".indexOf(e.key.toLowerCase()) % 4]) == null || t.click()),
        e.key === "ArrowRight" && ((a = select("#continue")) == null || a.click())));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (b(), (d == null ? undefined : d.kind) === "quick" && !x && Ee());
  });
  O();
  ke();
  z("learn");
})();
