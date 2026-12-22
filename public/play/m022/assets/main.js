(() => {
  const z = (e) => "./" + e,
    $e = {
      flag: "M5 21V4q4-2 8-1t7 0v11q-4 2-8 0t-7 1",
      free: "M4 7h5m5 0h6M4 17h9m5 0h2M9 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M13 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.5 2.5q-1.5.8-1.5 2.2M12 17v.1",
      sound: "M3 9h4l5-5v16l-5-5H3zM16 8q3.7 4 0 8M19 4.6q6 7.4 0 14.8",
      mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
      star: "M12 2l3 6.4 7 1-5 4.9 1 7-6-3.4-6 3.4 1-7-5-4.9 7-1z",
      plus: "M5 12h14M12 5v14",
      minus: "M5 12h14",
      close: "M6 6l12 12M6 18 18 6",
      down: "M6 9l6 6 6-6",
      right: "M9 6l6 6-6 6",
      arrow: "M4 12h16m-6-6 6 6-6 6",
      group: "M12 8a4 4 0 1 0-8 0 4 4 0 1 0 8 0M1.5 20c0-8 13-8 13 0M16 4a4 4 0 0 1 0 8m1 3q5 0 5.5 5",
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      bulb: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8zM10 21h4m-2-4v-6m-2-2 2 2 2-2",
      check: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M7.8 12l3.1 3.1 5.7-6",
      undo: "M9 5 3 10l6 5M3 10h11q7 0 7 9",
      again: "M3 4v6h6M3 10a9 9 0 1 1 2.3 8",
      tick: "M5 12l5 5L20 7",
      edit: "M4 15 16 3q1.5-1.5 3 0l2 2q1.5 1.5 0 3L9 20l-6 1zM14 5l5 5M4 15l5 5",
      pointer:
        "M8 12V5a1.8 1.8 0 0 1 3.6 0v6-2a1.7 1.7 0 1 1 3.4 0v2-1a1.7 1.7 0 1 1 3.4 0v2a1.6 1.6 0 0 1 3.2 0v3c0 4-2.2 7-7.6 7-3.5 0-5.5-1.4-7.5-4l-3.7-4a1.8 1.8 0 0 1 2.4-2.6L8 14z",
    };
  function c(e, t = 20) {
    return `<svg aria-hidden="true" width="${t}" height="${t}" class="i-${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${$e[e]}"/></svg>`;
  }
  const o = (e) => document.querySelector(e),
    j = (e) => Array.from(document.querySelectorAll(e)),
    i = (e, t, a = "", n = "", r = "", l = "") =>
      `<button type="button" class="${a}" data-act="${e}" data-v="${n}" ${r ? 'aria-label="' + r + '" title="' + r + '"' : ""} ${l}>${t}</button>`,
    ke = `<svg class="defs" width="0" height="0" aria-hidden="true"><defs>
<linearGradient id="lead" x2="1" y2=".1"><stop stop-color="#5e524e"/><stop offset=".45" stop-color="#38343a"/><stop offset="1" stop-color="#1d2331"/></linearGradient>
<linearGradient id="wood"><stop stop-color="#e39d54"/><stop offset=".38" stop-color="#ffe1ad"/><stop offset="1" stop-color="#e5974d"/></linearGradient>
<linearGradient id="band"><stop stop-color="#81929a"/><stop offset=".36" stop-color="#f7fcff"/><stop offset=".79" stop-color="#b6c6cd"/><stop offset="1" stop-color="#70808a"/></linearGradient>
<linearGradient id="rubber"><stop stop-color="#ed4840"/><stop offset=".3" stop-color="#ff8680"/><stop offset=".68" stop-color="#fc6665"/><stop offset="1" stop-color="#e74740"/></linearGradient>
<symbol id="pencil" viewBox="0 0 24 136">
<path d="M1.5 28 11 .9a1.15 1.15 0 0 1 2 0L22.5 28v6h-21" fill="url(#wood)"/>
<path d="M8 9.5 11 .9a1.15 1.15 0 0 1 2 0l3 8.6q-4 2.5-8 0" fill="url(#lead)"/>
<path d="M1.5 28Q4 23 7 27q5-6 10 0 3-4 5.5 1v85h-21" fill="#ffb415"/>
<path d="M1.5 28Q4 23 7 27v85H1.5" fill="#ffdc51"/>
<path d="M17 27q3-4 5.5 1v85H17" fill="#ed8911"/>
<path d="M8 29v79" stroke="#ffce38" stroke-width="2.1" stroke-linecap="round"/>
<path d="M1.5 120h21v11q0 4.5-5 4.5h-11q-5 0-5-4.5" fill="url(#rubber)"/>
<rect x="1" y="111" width="22" height="12.5" rx="1.8" fill="url(#band)"/>
<path d="M1 114h22M1 120h22" stroke="#506e7b" opacity=".58" stroke-width="1.25"/>
</symbol></defs></svg>`,
    P =
      '<svg viewBox="0 0 24 136" class="pen" aria-hidden="true"><use href="#pencil" xlink:href="#pencil"/></svg>',
    te = (e) => P.repeat(e),
    A = [
      [12, 3],
      [6, 2],
      [9, 3],
      [8, 4],
      [10, 5],
      [12, 6],
      [14, 2],
      [15, 3],
      [16, 4],
      [20, 5],
      [18, 6],
      [30, 5],
      [7, 2],
      [10, 3],
      [14, 4],
      [17, 5],
      [23, 6],
      [29, 4],
    ],
    $ = ["小明", "小雨", "乐乐", "朵朵", "阳阳", "琪琪"],
    ae = "pencil.share.v1";
  let s = {
      mode: 0,
      index: 0,
      custom: [12, 3],
      wins: [],
      freeWins: 0,
      audio: true,
      boards: {},
    },
    W = true;
  var ee;
  try {
    const e = JSON.parse(localStorage.getItem(ae));
    e &&
      A[e.index] &&
      e.boards &&
      Array.isArray(e.wins) &&
      ((ee = e.custom) == null ? undefined : ee.length) === 2 &&
      (s = e);
  } catch {
    W = false;
  }
  let w = "",
    b,
    T,
    Q,
    ne,
    M,
    F,
    C,
    d,
    se,
    g = [...s.custom];
  const B = matchMedia("(prefers-reduced-motion: reduce)"),
    oe = (e) => e.reduce((t, a) => t + a, 0),
    re = (e) => Array(e).fill(0),
    ie = () => (s.mode ? s.custom : A[s.index]),
    y = () => ie()[0],
    m = () => ie()[1],
    q = () => Math.floor(y() / m()),
    G = () => y() % m(),
    h = () => {
      const e = s.mode ? "practice" : s.index;
      return (
        s.boards[e] ||
        (s.boards[e] = {
          counts: re(m()),
          past: [],
          solved: false,
        })
      );
    },
    u = () => h().counts,
    H = () => y() - oe(u()),
    U = () => u().every((e) => e === u()[0]),
    ce = () => U() && H() < m();
  function N() {
    try {
      localStorage.setItem(ae, JSON.stringify(s));
    } catch {
      W = false;
    }
  }
  function k() {
    var e;
    T && T.pause();
    T = null;
    (e = o(".talking")) == null || e.classList.remove("talking");
  }
  function f(e, t = false, a = null) {
    if (s.audio)
      try {
        if (t) {
          const r = a == null ? undefined : a.classList.contains("talking");
          if ((k(), r)) return;
        } else b == null || b.pause();
        const n = new Audio(z("audio/" + e + ".mp3"));
        t
          ? ((T = n),
            a == null || a.classList.add("talking"),
            (n.onended = () => {
              T === n && k();
            }))
          : (b = n);
        n.volume = t ? 0.88 : 0.52;
        n.play().catch(() => {
          T === n && (k(), a && E("没有播放成功，请再试一次"));
        });
      } catch {}
  }
  function E(e, t = 2050) {
    const a = o("#notice");
    clearTimeout(Q);
    a.textContent = e;
    a.hidden = false;
    Q = setTimeout(() => (a.hidden = true), t);
  }
  function we(e) {
    var a;
    f("wrong");
    f("oops", true);
    E(e, 3e3);
    const t = o("#players");
    if (!U()) {
      const n = Math.max(...u()),
        r = u().indexOf(n > q() ? n : Math.min(...u())),
        l = o('.child[data-i="' + r + '"] .pouch');
      l.classList.add("attention");
      setTimeout(() => l.classList.remove("attention"), 2600);
    }
    B.matches ||
      (a = t.animate) == null ||
      a.call(
        t,
        [
          {
            transform: "translateX(0)",
          },
          {
            transform: "translateX(-4px)",
          },
          {
            transform: "translateX(4px)",
          },
          {
            transform: "translateX(0)",
          },
        ],
        {
          duration: 260,
        },
      );
  }
  function X(e) {
    const t = e.getBoundingClientRect();
    return {
      x: t.left + t.width / 2,
      y: t.top + t.height / 2,
    };
  }
  function le(e, t, a = 0) {
    if (B.matches || !e || !t) return;
    const n = document.createElement("span");
    if (((n.className = "flying"), (n.innerHTML = P), o("#flight").append(n), !n.animate)) {
      n.remove();
      return;
    }
    const r = (p, v, K, L) => "translate(" + p + "px," + v + "px) rotate(" + L + "deg) scale(" + K + ")",
      l = n.animate(
        [
          {
            transform: r(e.x, e.y, 1, 0),
          },
          {
            transform: r((t.x + e.x) / 2, (t.y + e.y) / 2 - 52, 0.89, 19),
            offset: 0.45,
          },
          {
            transform: r(t.x, t.y, 0.52, 0),
          },
        ],
        {
          duration: 285,
          delay: a,
          easing: "ease-out",
        },
      );
    l.onfinish = l.oncancel = () => n.remove();
  }
  function xe(e) {
    var a;
    const t = o('.child[data-i="' + e + '"] img');
    B.matches ||
      (a = t == null ? undefined : t.animate) == null ||
      a.call(
        t,
        [
          {
            transform: "translateY(0)",
          },
          {
            transform: "translateY(-5%)",
          },
          {
            transform: "translateY(0)",
          },
        ],
        {
          duration: 310,
        },
      );
  }
  const de = (e) => o('.child[data-i="' + e + '"] .case');
  function R(e, t = false, a = null) {
    if (H() === 0) {
      E("待分铅笔已经发完啦");
      return;
    }
    if (t && H() < m()) return E("剩下的铅笔不够每人再分 1 支了");
    const n = t ? u().map((p, v) => v) : [e],
      r = j("#tray .real").reverse(),
      l = n.map((p, v) => a || X(r[v]));
    h().past.push(u().slice());
    n.forEach((p) => u()[p]++);
    D();
    n.forEach((p, v) => {
      le(l[v], X(de(p)), v * 42);
      xe(p);
    });
    f(t ? "round" : "give");
  }
  function Le(e) {
    if (!u()[e]) return;
    const t = X(de(e));
    h().past.push(u().slice());
    u()[e]--;
    D();
    const a = j("#tray .real").pop();
    le(t, X(a));
    f("take");
  }
  function Te() {
    const e = h().past.pop();
    e && ((h().counts = e), D(), f("take"));
  }
  function qe() {
    h().counts = re(m());
    h().past = [];
    h().solved = false;
    D();
    f("take");
  }
  function ue() {
    const e = Math.min(...u()),
      t = Math.max(...u());
    if (U())
      return H() >= m()
        ? "每人一样多了，剩下的铅笔还够每人再分 1 支。"
        : H()
          ? "每人一样多，剩下的铅笔不够再分一轮了！"
          : "每人一样多，铅笔也正好分完了！";
    const a = u().indexOf(t > q() ? t : e),
      n = "第 " + (a + 1) + " 位小朋友" + $[a];
    return t > q() ? n + "分得多了，先点减号收回 1 支试试。" : n + "分得少了，再给这位小朋友 1 支吧。";
  }
  function He() {
    if (!ce()) return we(ue());
    const e = !s.mode && !s.wins.includes(s.index);
    e && s.wins.push(s.index);
    s.mode && !h().solved && s.freeWins++;
    h().solved = true;
    N();
    Z();
    const t = e && s.wins.length === A.length;
    Ae(e, t);
    f(t ? "win" : "right");
    f(t ? "done" : e ? "star" : "good", true);
  }
  function J(e, t = false) {
    O();
    s.mode = 0;
    s.index = e;
    (t || h().solved) && delete s.boards[e];
    N();
    _();
    f("tap");
    window.scrollTo(0, 0);
  }
  function pe(e) {
    O();
    s.mode = 1;
    s.custom = e.slice();
    delete s.boards.practice;
    N();
    _();
    f("tap");
    window.scrollTo(0, 0);
  }
  function Ee(e) {
    if (e === s.mode) {
      e ? V() : he();
      return;
    }
    O();
    s.mode = e;
    N();
    _();
    f("tap");
    e && V();
  }
  function Ne() {
    let e;
    do e = [2 + Math.floor(Math.random() * 29), 2 + Math.floor(Math.random() * 5)];
    while (e[0] < e[1] || e.join() === s.custom.join());
    pe(e);
  }
  const fe = (e) =>
    `<img src="${z("assets/p" + e + ".webp")}" alt="" width="340" height="340" draggable="false">`;
  function Z() {
    o("#modes").innerHTML = ["闯关模式", "自由练习"]
      .map((e, t) =>
        i(
          "mode",
          c(t ? "free" : "flag", 20) + e,
          s.mode === t ? "active" : "",
          t,
          "",
          'aria-pressed="' + (s.mode === t) + '"',
        ),
      )
      .join("");
    o("#tools").innerHTML =
      i(
        "levels",
        c("star", 23) + "<b>" + s.wins.length + "</b><span>/ 18</span>",
        "stars",
        "",
        "选关，已得 " + s.wins.length + " 颗星",
      ) +
      i(
        "sound",
        c(s.audio ? "sound" : "mute", 21),
        "circle",
        "",
        s.audio ? "关闭声音" : "开启声音",
        'aria-pressed="' + s.audio + '"',
      ) +
      i("help", c("help", 22), "circle", "", "玩法说明");
  }
  function _() {
    Z();
    o("#chooser").innerHTML = s.mode
      ? i("settings", c("edit", 16) + "自定义题目" + c("down", 15), "tag")
      : i("levels", c("grid", 16) + "第 " + (s.index + 1) + " 关" + c("down", 16), "tag");
    o("#question").innerHTML =
      `<span>把 <b>${y()}</b> 支铅笔</span><span>平均分给 <b>${m()}</b> 个小朋友</span>`;
    o("#prompt").textContent = G() ? "每人最多分到几支？还剩几支？" : "每人能分到几支？";
    const e = o("#players");
    e.className = "players n" + m();
    e.innerHTML = u()
      .map(
        (t, a) => `<article class="child kid${a}" data-i="${a}">
 ${i("give", fe(a), "face", a, "给" + $[a] + "分一支铅笔")}
 <div class="pouch">
 ${i("give", "", "case", a, "放进" + $[a] + "的笔盒")}
 <div class="stepper">${i("take", c("minus", 22), "less", a, "从" + $[a] + "收回一支")}<span class="count"></span>${i("give", c("plus", 22), "more", a, "给" + $[a] + "一支")}</div>
 </div></article>`,
      )
      .join("");
    o("#gesture").innerHTML = c("pointer", 17) + "拖动铅笔，或点小朋友分配";
    o("#batch").innerHTML = i("round", c("group", 19) + "每人发 1 支", "batch");
    o("#actions").innerHTML =
      i("undo", c("undo", 20) + "撤销", "action") +
      i("reset", c("again", 19) + "重来", "action") +
      i("hint", c("bulb", 21) + "提示", "action hint") +
      i("check", c("check", 22) + "分好了", "primary");
    o("#tray").innerHTML = Array.from(
      {
        length: y(),
      },
      (t, a) => `<span class="slot" data-slot="${a}" aria-hidden="true">${P}</span>`,
    ).join("");
    o("#tray").className = "shelf" + (y() > 12 ? " many" : "") + (y() > 24 ? " lots" : "");
    o("#tray").style.setProperty("--whole", y());
    D();
  }
  function D() {
    var t;
    const e = H();
    (t = o(".attention")) == null || t.classList.remove("attention");
    j(".child").forEach((a, n) => {
      const r = u()[n],
        l = a.querySelector(".case"),
        p = a.querySelector(".count");
      l.dataset.n !== String(r) &&
        ((l.dataset.n = r),
        (l.innerHTML = r
          ? `<span class="miniPens" style="--n:${Math.min(r, 12)};--rows:${Math.ceil(r / 12)}">${te(r)}</span>`
          : `<span class="emptyCase">${c("edit", 17)}<span>${$[n]}<em>的笔盒</em></span></span>`),
        l.classList.toggle("has", !!r),
        (p.innerHTML = "<b>" + r + "</b> 支"),
        p.setAttribute("aria-label", $[n] + "有 " + r + " 支"));
      a.querySelector(".less").disabled = !r;
      a.querySelector(".more").disabled = !e;
    });
    j("#tray .slot").forEach((a, n) => a.classList.toggle("real", n < e));
    o("#left").innerHTML = "<b>" + e + "</b> 支";
    o(".batch").disabled = e < m();
    o('[data-act="undo"]').disabled = h().past.length === 0;
    o("#announce").textContent =
      u()
        .map((a, n) => $[n] + a + "支")
        .join("，") +
      "，待分" +
      e +
      "支。";
    N();
  }
  function S(e, t, a, n = "close") {
    w || (C = document.activeElement);
    o("#notice").hidden = true;
    k();
    clearInterval(ne);
    w = e;
    F = n;
    o("#layer").hidden = false;
    document.body.classList.add("locked");
    o("main").inert = o("header").inert = true;
    o("#layer").innerHTML =
      `<section class="popup ${e}" role="dialog" aria-modal="true" aria-labelledby="popTitle"><div class="popHead"><h2 id="popTitle">${t}</h2>${i(n, c("close", 20), "circle", "", "关闭")}</div><div class="popBody">${a}</div></section>`;
    o(".popHead button").focus({
      preventScroll: true,
    });
  }
  function O() {
    clearInterval(ne);
    clearTimeout(se);
    k();
    o("#layer").innerHTML = "";
    o("#layer").hidden = true;
    w = "";
    document.body.classList.remove("locked");
    o("main").inert = o("header").inert = false;
    C != null &&
      C.isConnected &&
      C.focus({
        preventScroll: true,
      });
  }
  const me = (e, t = "听讲解") => (s.audio ? i("talk", c("sound", 17) + t, "talk", e) : "");
  function Se() {
    S(
      "help",
      "怎么玩？",
      `<div class="rulebook">
 <p><b>1</b><span>点小朋友或加号，每次给这位小朋友 1 支。也能把下方的铅笔拖进笔盒。</span></p>
 <p><b>2</b><span>点「每人发 1 支」，就能一次分一轮。点减号收回一支，点「撤销」退回上一步。</span></p>
 <p><b>3</b><span>每个人一样多，剩下的又不够再分一轮，就可以点「分好了」。</span></p></div>
 <div class="note">闯关时每关首次分对可得一颗星。自由练习里可以自己出题。${W ? "进度只保存在当前浏览器。" : "当前浏览器可能无法保存进度。"}</div>
 ${i("close", "我知道了", "primary")}`,
    );
  }
  function he() {
    S(
      "levels",
      "选择关卡",
      `<div class="earned">${c("star", 22)}已收集 ${s.wins.length} / 18 颗星</div>` +
        ["初识平均分", "多分几轮", "认识余数"]
          .map(
            (e, t) => `<h3>${e}</h3>
 <div class="levelsGrid">${A.slice(t * 6, t * 6 + 6)
   .map(([a, n], r) => {
     const l = t * 6 + r,
       p = s.wins.includes(l);
     return i(
       "level",
       `<span>第 ${l + 1} 关${p ? c("star", 15) : ""}</span><small>${a} 支 · ${n} 人</small>`,
       (p ? "passed " : "") + (!s.mode && l === s.index ? "now" : ""),
       l,
     );
   })
   .join("")}</div>`,
          )
          .join("") +
        '<p class="footnote">关卡可自由选择，已完成的关卡可以再练习。</p>',
    );
  }
  function V() {
    g = s.custom.slice();
    S(
      "settings",
      "自由出题",
      `<p>选好铅笔数和人数，就可以开始分了。</p>
 <div class="editRow"><label for="qty">铅笔数量 <small>1～36 支</small></label>
 <div class="adjust">${i("less", c("minus"), "", "", "减少 1 支")}<input type="number" id="qty" inputmode="numeric" min="1" max="36" step="1" value="${g[0]}">${i("more", c("plus"), "", "", "增加 1 支")}</div></div>
 <input type="range" min="1" max="36" value="${g[0]}" aria-label="拖动调整铅笔数量" id="range">
 <h3>小朋友人数</h3><div id="people"></div><p id="warn" role="alert"></p>
 ${i("begin", "开始分铅笔" + c("arrow"), "primary") + i("random", "随机出一题", "secondary")}`,
    );
    ve();
  }
  function ve() {
    o("#people").innerHTML = [2, 3, 4, 5, 6]
      .map((e) =>
        i("people", e + " 人", g[1] === e ? "selected" : "", e, "", 'aria-pressed="' + (g[1] === e) + '"'),
      )
      .join("");
  }
  function Y(e, t = false) {
    const a = Math.max(1, Math.min(36, Math.round(e) || 1));
    t || (o("#qty").value = a);
    o("#range").value = a;
    g[0] = a;
    o("#warn").textContent = "";
  }
  function Ce() {
    const e = ce()
      ? "已经分好了，点「分好了」核对一下吧。"
      : oe(u())
        ? ue()
        : "先给每位小朋友 1 支，再看看能不能继续分一轮。";
    S(
      "hints",
      "分一分，想一想",
      `<p class="advice">${e}</p>
 <div class="note">平均分就是每人分到的数量一样多。${G() ? "剩下的够不够每人再分 1 支？" : "试着把这些铅笔正好分完。"}</div>
 ${G() ? "" : me("idea")}
 ${i("close", "我来试试", "primary") + i("demo", "看一遍分法", "secondary")}`,
    );
  }
  function je() {
    M = 0;
    S(
      "demo",
      "每人每轮分 1 支",
      `<div id="demonstrate" class="demonstrate"></div>
 <div class="demoActions">${i("demoNext", "演示一轮", "primary") + i("close", "回去自己分", "secondary")}</div>`,
    );
    ye();
  }
  function ye() {
    const e = M === q(),
      t = y() - M * m();
    o("#demonstrate").innerHTML = `<div class="faces">${u()
      .map((a, n) => "<span>" + fe(n) + "<b>" + M + " 支</b></span>")
      .join("")}</div>
 <div class="rest">已分 ${M} 轮，还有 <b>${t}</b> 支</div><div class="trayDemo">${te(t)}</div>
 <p>${e ? (t ? "只剩 " + t + " 支，不够再分给 " + m() + " 人了。" : "正好分完，每人都是 " + M + " 支。") : "还有 " + t + " 支，够每人再发 1 支。"}</p>`;
    o('[data-act="demoNext"]').textContent = e ? "重新演示" : "演示一轮";
  }
  function Ae(e, t) {
    const a = G(),
      n = q(),
      r = y(),
      l = m(),
      p = s.index === A.length - 1,
      v = t ? "18 关全部完成！" : e ? "获得一颗星！" : "分对啦！",
      K = s.mode
        ? i("random", "再来一题" + c("arrow"), "primary")
        : t || p
          ? i("levels", "查看关卡" + c("grid"), "primary")
          : i("next", "下一关" + c("arrow"), "primary");
    if (
      (S(
        "result",
        v,
        `<div class="celebrate">
 <div class="award">${c("star", 65)}</div><h3>每人 ${n} 支${a ? "，还剩 " + a + " 支" : "，正好分完！"}</h3>
 <div class="formula">${r} ÷ ${l} = ${n}${a ? " <span>…… " + a + "</span>" : ""}</div>
 <p>${a ? "剩下 " + a + " 支，比人数 " + l + " 少，不够再分一轮。" : "平均分给 " + l + " 人，每人分到的一样多。"}</p>
 <div class="verify">验算　${n} × ${l}${a ? " ＋ " + a : ""} = ${r}</div>
 ${a ? "" : me("share", "听一听除法的用处")}
 </div>${K}${i(s.mode ? "settings" : "replay", s.mode ? "换个数量" : "再练一次", "secondary")}`,
      ),
      !B.matches)
    ) {
      const L = document.createElement("div");
      L.className = "confetti";
      L.innerHTML = Array.from(
        {
          length: 25,
        },
        (De, Me) =>
          `<i style="left:${5 + Math.random() * 90}%;background:${["#ffa62a", "#21b49c", "#63a2ff", "#fd85af"][Me % 4]};animation-delay:${Math.random() * 0.55}s"></i>`,
      ).join("");
      o("#layer").append(L);
      se = setTimeout(() => L.remove(), 2200);
    }
  }
  function x(e, t, a) {
    const n = Number(t);
    switch (((o("#notice").hidden = true), clearTimeout(Q), e !== "talk" && k(), e)) {
      case "mode":
        Ee(n);
        break;
      case "levels":
        he();
        break;
      case "level":
        J(n);
        break;
      case "sound":
        s.audio = !s.audio;
        N();
        s.audio ? f("tap") : b == null || b.pause();
        Z();
        E(s.audio ? "声音已开启" : "声音已关闭");
        break;
      case "help":
        Se();
        break;
      case "settings":
        V();
        break;
      case "people":
        g[1] = n;
        ve();
        f("tap");
        break;
      case "more":
        Y(g[0] + 1);
        break;
      case "less":
        Y(g[0] - 1);
        break;
      case "begin": {
        const r = Number(o("#qty").value);
        if (!Number.isInteger(r) || r < 1 || r > 36) {
          o("#warn").textContent = "请输入 1 到 36 之间的整数。";
          o("#qty").focus();
          break;
        }
        pe([r, g[1]]);
        break;
      }
      case "random":
        Ne();
        break;
      case "round":
        R(0, true);
        break;
      case "give":
        R(n);
        break;
      case "take":
        Le(n);
        break;
      case "undo":
        Te();
        break;
      case "reset":
        qe();
        break;
      case "hint":
        Ce();
        break;
      case "demo":
        je();
        break;
      case "demoNext":
        M = M === q() ? 0 : M + 1;
        ye();
        f("round");
        break;
      case "talk":
        f(t, true, a);
        break;
      case "check":
        He();
        break;
      case "next":
        J(s.index + 1);
        break;
      case "replay":
        J(s.index, true);
        break;
      case "close":
        O();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (d) return;
    if (e.target === o("#layer")) {
      x(F);
      return;
    }
    const t = e.target.closest("button");
    if (!t || t.disabled || (w && !o("#layer").contains(t))) return;
    const { act: a, v: n } = t.dataset;
    if ((x(a, n, t), e.detail === 0 && !t.isConnected)) {
      const r = (w ? o("#layer") : document).querySelector(`[data-act="${a}"][data-v="${n}"]`);
      r &&
        r.focus({
          preventScroll: true,
        });
    }
  });
  document.addEventListener("input", (e) => {
    e.target.id === "range" && Y(Number(e.target.value));
    e.target.id === "qty" && Y(Number(e.target.value), true);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      d ? I() : w && x(F);
      return;
    }
    if (w) {
      if ((e.key === "Enter" && e.target.id === "qty" && x("begin"), e.key === "Tab")) {
        const t = j("#layer button:not(:disabled), #layer input"),
          a = t[t.length - 1];
        e.shiftKey && e.target === t[0]
          ? (e.preventDefault(), a.focus())
          : !e.shiftKey && e.target === a && (e.preventDefault(), t[0].focus());
      }
      return;
    }
    e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      d ||
      e.repeat ||
      (/^[1-6]$/.test(e.key) && Number(e.key) <= m() && x("give", Number(e.key) - 1),
      e.key === "Backspace" && (e.preventDefault(), x("undo")),
      e.key === "Enter" && !e.target.closest("button") && x("check"));
  });
  function be(e) {
    var t;
    return (t = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : t.closest(".child");
  }
  function ge(e) {
    var r;
    if (!d || e.pointerId !== d.id) return;
    const t = e.clientX,
      a = e.clientY;
    d.ghost.style.transform = `translate(${t}px,${a}px) rotate(12deg)`;
    Math.hypot(t - d.x, a - d.y) > 5 && (d.moved = true);
    const n = be(e);
    n !== d.over &&
      ((r = d.over) == null || r.classList.remove("hover"),
      (d.over = n),
      n == null || n.classList.add("hover"));
  }
  function I() {
    var t, a, n;
    if (!d) return;
    const e = d;
    d = null;
    (t = e.over) == null || t.classList.remove("hover");
    e.ghost.remove();
    e.slot.classList.remove("holding");
    (n = (a = e.slot).hasPointerCapture) != null && n.call(a, e.id) && e.slot.releasePointerCapture(e.id);
  }
  o("#tray").addEventListener("pointerdown", (e) => {
    if (w || d || e.button !== 0) return;
    const t = e.target.closest(".real");
    if (!t) return;
    e.preventDefault();
    t.setPointerCapture(e.pointerId);
    const a = document.createElement("span");
    a.className = "flying carry";
    a.innerHTML = P;
    o("#flight").append(a);
    t.classList.add("holding");
    d = {
      ghost: a,
      id: e.pointerId,
      slot: t,
      x: e.clientX,
      y: e.clientY,
    };
    ge(e);
  });
  document.addEventListener("pointermove", ge);
  document.addEventListener("pointerup", (e) => {
    if (!d || e.pointerId !== d.id) return;
    const t = be(e),
      a = d.moved;
    I();
    t
      ? (k(),
        (o("#notice").hidden = true),
        R(Number(t.dataset.i), false, {
          x: e.clientX,
          y: e.clientY,
        }))
      : a || E("按住铅笔拖给小朋友，也可以直接点小朋友。");
  });
  document.addEventListener("pointercancel", (e) => {
    (d == null ? undefined : d.id) === e.pointerId && I();
  });
  window.addEventListener("blur", I);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (I(), k(), b == null || b.pause());
  });
  o("#background").innerHTML =
    `<picture><source media="(max-aspect-ratio: 9/10)" srcset="${z("assets/mini.webp")}"><img src="${z("assets/school.webp")}" fetchpriority="high" alt=""></picture>` +
    ke;
  _();
})();
