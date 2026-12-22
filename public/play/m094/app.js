"use strict";

(() => {
  const He = "img/bunny.webp?v=9cae846842",
    i = (e) => document.querySelector(e),
    R = (e) => Array.from(document.querySelectorAll(e)),
    ze = {
      help: '<path d="M7 8a5 5 0 1 1 8 3.8c-2.5 1.7-3 2-3 4" stroke-width="3"/><circle cx="12" cy="20" r="1.7" stroke="none" fill="currentColor"/>',
      book: '<path d="M12 6Q8 3 2 4.5v15Q8 18 12 21q4-3 10-1.5v-15Q16 3 12 6v15M5.4 9l3.2.6m6.9 0 3.2-.6"/>',
      sound: '<path d="M2.5 9v6H7l5 5V4L7 9Z" fill="currentColor"/><path d="M16 9q3 3 0 6m3-9q6 6 0 12"/>',
      off: '<path d="M2.5 9v6H7l5 5V4L7 9Z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      down: '<path d="m5 9 7 7 7-7" stroke-width="3"/>',
      divide:
        '<circle cx="12" cy="5" r="2.8"/><circle cx="5" cy="19" r="2.8"/><circle cx="19" cy="19" r="2.8"/><path d="M12 8v4m-7 4v-4h14v4"/>',
      join: '<path d="M5 20v-4q0-3 3-4l4-2 4 2q3 1 3 4v4M12 10V3M7 8l5-5 5 5"/>',
      pen: '<path d="m4 15-1 6 6-1L21 8q1-1 0-2l-3-3q-1-1-2 0Zm8-8 5 5M4 15l5 5M14 21h7"/>',
      check: '<path d="m4.5 12.5 5 5 10-11" stroke-width="3.5"/>',
      next: '<path d="m9 5 7 7-7 7" stroke-width="3"/>',
      prev: '<path d="m15 5-7 7 7 7" stroke-width="3"/>',
      close: '<path d="m5 5 14 14M19 5 5 19"/>',
      again: '<path d="M3 11a9 9 0 1 1 2.2 7M2 5v6h6"/>',
      minus: '<path stroke-width="3.5" d="M5 12h14"/>',
      plus: '<path stroke-width="3.5" d="M5 12h14M12 5v14"/>',
      hint: '<path d="M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8ZM9 19h6M11 22h2"/>',
      idea: '<path d="M6 16c0-3-3-3-3-8a9 9 0 1 1 18 0c0 5-3 5-3 8Z" fill="#ffcc40" stroke="#ed9c25" transform="translate(2 2) scale(.84)"/><path d="M9 19h6M11 22h2" stroke="#a06630"/><path d="M12 5q-3 .6-3.4 3" stroke="#fff6bf"/>',
    };
  function f(e) {
    return (
      '<svg class="i i-' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" aria-hidden="true">' +
      ze[e] +
      "</svg>"
    );
  }
  function u(e, t, o = "", s = "", r = "") {
    return '<button data-act="' + e + '" class="' + o + '" data-id="' + s + '" ' + r + ">" + t + "</button>";
  }
  R("[data-icon]").forEach((e) => (e.outerHTML = f(e.dataset.icon)));
  const _ = matchMedia("(prefers-reduced-motion:reduce)").matches,
    ue = "strawberry-bonds/v1",
    P = 10,
    a = {
      on: true,
      cap: 10,
      only: 0,
      zero: false,
      mode: 0,
      solved: {},
      current: {},
      total: 0,
      wins: 0,
    };
  try {
    Object.assign(a, JSON.parse(localStorage.getItem(ue)));
  } catch {}
  let ie,
    ce = false,
    H,
    T = [],
    z = "",
    Q,
    $ = 6,
    c,
    n,
    m,
    fe = 0;
  function M() {
    try {
      localStorage.setItem(ue, JSON.stringify(a));
    } catch {
      ce || (pe("当前浏览器仅保留本次练习进度"), (ce = true));
    }
  }
  function pe(e) {
    clearTimeout(ie);
    const t = i("#notify");
    t.hidden = false;
    t.textContent = e;
    ie = setTimeout(() => (t.hidden = true), 1850);
  }
  function he(e) {
    return new Audio("audio/" + e + ".mp3");
  }
  function q(e) {
    if (!a.on) return;
    const t = he(e);
    t.volume = e === "tap" ? 0.29 : 0.52;
    T = T.filter((o) => !o.paused && !o.ended);
    T.length > 4 && T.shift().pause();
    T.push(t);
    t.play().catch(() => {});
  }
  function E() {
    H && (H.pause(), (H = null));
    R(".reading").forEach((e) => e.classList.remove("reading"));
  }
  function v(e, t, o = false) {
    const s = t?.classList.contains("reading");
    if ((E(), s || (!o && !a.on))) return;
    const r = he(e);
    H = r;
    t?.classList.add("reading");
    r.onended = () => {
      r === H && E();
    };
    r.play().catch((l) => {
      r === H && l.name !== "AbortError" && (E(), pe("请再点一次喇叭"));
    });
  }
  function me() {
    const e = i("#sound");
    e.innerHTML = f(a.on ? "sound" : "off");
    e.setAttribute("aria-pressed", a.on);
    e.title = a.on ? "关闭音效" : "开启音效";
  }
  function S(e) {
    !_ &&
      e?.animate &&
      e.animate(
        [
          {
            transform: "scale(1)",
          },
          {
            transform: "scale(1.17)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 270,
        },
      );
  }
  function be(e = false) {
    if (_ || !document.body.animate) return;
    const t = i("#total").getBoundingClientRect(),
      o = i("#sparkles");
    for (let s = 0; s < (e ? 58 : 28); s++) {
      const r = document.createElement("i"),
        l = Math.random() * Math.PI * 2,
        p = 80 + Math.random() * 200;
      r.className = s % 2 ? "confetti" : "confetti dot";
      r.style.cssText =
        "background:" +
        ["#ff607b", "#ffb426", "#3ce0b8", "#7bbafa", "#ffdc3d"][s % 5] +
        ";top:" +
        (e ? -10 : t.y + t.height / 2) +
        "px;left:" +
        (e ? Math.random() * innerWidth : t.x + t.width / 2) +
        "px";
      o.append(r);
      const h = e ? (Math.random() - 0.5) * 260 : p * Math.cos(l),
        d = e ? innerHeight + 90 : Math.sin(l) * p;
      r.animate(
        [
          {
            transform: "scale(.6)",
            opacity: 0,
          },
          {
            opacity: 1,
            offset: 0.17,
          },
          {
            transform: "translate(" + h + "px," + d + "px) rotate(400deg)",
            opacity: 0,
          },
        ],
        {
          duration: e ? 1350 + Math.random() * 750 : 680 + Math.random() * 390,
          delay: Math.random() * 130,
          fill: "both",
          easing: e ? "linear" : "ease-out",
        },
      ).onfinish = () => r.remove();
    }
  }
  function Se(e, t, o = false) {
    if (_ || !document.body.animate || !e || !t) return;
    const s = document.createElement("span");
    s.className = "flying berry";
    const r = e.x + e.width / 2,
      l = e.y + e.height / 2,
      p = t.x + t.width / 2 - r,
      h = t.y + t.height / 2 - l;
    s.style.cssText = "left:" + r + "px;top:" + l + "px;";
    i("#sparkles").append(s);
    s.animate(
      [
        {
          transform: "translate(-50%,-50%) scale(.92)",
        },
        {
          transform:
            "translate(calc(-50% + " +
            p * 0.57 +
            "px),calc(-50% + " +
            (h * 0.4 - 30) +
            "px)) scale(1.14) rotate(10deg)",
        },
        {
          transform: "translate(calc(-50% + " + p + "px),calc(-50% + " + h + "px)) scale(.56)",
          opacity: 0.1,
        },
      ],
      {
        duration: o ? 305 : 270,
        easing: "ease-out",
      },
    ).onfinish = () => s.remove();
  }
  const Be = i("#chart"),
    x = i("#supply"),
    Ne = i("#baskets"),
    W = i("#bottom");
  function Ie(e, t) {
    return e + Math.floor(Math.random() * (t - e + 1));
  }
  function I(e) {
    const t = e.slice();
    for (let o = t.length - 1; o > 0; --o) {
      const s = Ie(0, o);
      [t[o], t[s]] = [t[s], t[o]];
    }
    return t;
  }
  function ge() {
    return [a.mode, a.only ? "n" + a.only : "c" + a.cap, Number(a.zero)].join("-");
  }
  function j(e, t) {
    return Array.from(
      {
        length: Math.max(0, t - e + 1),
      },
      (o, s) => e + s,
    );
  }
  function k(e) {
    return j(a.zero ? 0 : 1, a.zero ? e : e - 1);
  }
  function B(e) {
    return a.solved[e] || [];
  }
  function G(e) {
    return k(e).filter((t) => !B(e).includes(t));
  }
  function ve() {
    return {
      points: 0,
      clean: 0,
      plan: [],
      q: null,
    };
  }
  function ye() {
    const e = a.total === 0 && c.points === 0,
      t = a.only;
    if (!c.plan.length) {
      let g = t ? [t] : j(2, a.cap);
      if (((c.plan = I(g)), e && !t)) {
        const C = Math.min(6, a.cap);
        c.plan = c.plan.filter((Z) => Z !== C);
        c.plan.push(C);
      } else c.plan.length > 1 && c.plan.at(-1) === c.q?.n && c.plan.unshift(c.plan.pop());
    }
    const o = c.plan.pop(),
      s = k(o);
    let r = I(s.filter((g) => c.q?.n !== o || c.q?.a !== g))[0] ?? s[0];
    e && s.includes(2) && (r = 2);
    const l = a.mode === 1 ? o : o - r,
      p = t ? Math.min(20, Math.max(5, o + 2)) : a.cap,
      h = j(a.mode === 1 ? 2 : a.zero ? 0 : 1, p).filter((g) => g !== l),
      d = I(h.filter((g) => Math.abs(g - l) <= 4)),
      y = I([l, ...[...new Set([...d, ...I(h)])].slice(0, 3)]);
    c.q = {
      n: o,
      a: r,
      slots: Array(o).fill(2),
      choices: y,
      wrong: [],
      hint: false,
      helped: false,
      miss: false,
      done: false,
      extra: false,
      paid: false,
      last: -1,
    };
  }
  function V() {
    const e = ge();
    c = a.current[e] ?? (a.current[e] = ve());
    c.q || ye();
    n = c.q;
    X();
    M();
  }
  function w() {
    return a.mode === 0 ? [0, 1, 2].map((e) => n.slots.filter((t) => t === e).length) : [n.a, n.n - n.a, 0];
  }
  function Pe() {
    const [e] = w();
    return n.done
      ? (a.mode === 1 ? "j" : "r") + n.n + "-" + e
      : a.mode
        ? a.mode === 1
          ? "add"
          : "f" + n.n + "-" + n.a
        : "s" + n.n;
  }
  function Oe() {
    const e = a.mode,
      [t, o] = w(),
      s = (r, l = "") => '<b class="' + l + '">' + r + "</b>";
    return n.done
      ? e === 1
        ? s(t, "lft") + " 和 " + s(o, "rgt") + " 合成 " + s(n.n)
        : s(n.n) + " 可以分成 " + s(t, "lft") + " 和 " + s(o, "rgt")
      : e === 0
        ? "把 " + s(n.n) + " 颗草莓分到两个篮子里"
        : e === 1
          ? "两篮草莓合起来有几颗？"
          : s(n.n) + " 可以分成 " + s(n.a, "lft") + " 和几？";
  }
  function ke() {
    return n.done
      ? a.mode
        ? "答对啦！再读一遍分合式吧"
        : "真棒！你找到了 " + k(n.n).filter((e) => B(n.n).includes(e)).length + " 种分法"
      : n.hint && a.mode === 1
        ? "看上面的两组草莓，接着数一数"
        : n.hint && a.mode === 2
          ? "数一数浅绿色格子里的草莓"
          : a.mode === 0
            ? a.zero
              ? "拖动草莓或点篮子，可以有一个空篮子"
              : "拖动草莓或点篮子，每篮至少放 1 颗"
            : a.mode === 1
              ? "数一数，选出两篮草莓的总数"
              : "看分合图，选出右篮缺少的数";
  }
  function b(e, t = false) {
    const o = i("#clue");
    o.textContent = e;
    o.classList.toggle("warning", t);
  }
  function X() {
    A();
    E();
    i("#app").dataset.mode = a.mode;
    i("#app").classList.toggle("done", n.done);
    i("#app").classList.toggle("hinted", n.hint && !n.done);
    i("#app").classList.toggle("many", n.n > 10);
    i("#stars").textContent = c.points;
    i("#cap").textContent = a.only ? "练 " + a.only : a.cap + " 以内";
    R('[data-act="mode"]').forEach((e, t) => e.setAttribute("aria-pressed", t === a.mode));
    me();
    i("#ask").innerHTML = Oe();
    b(ke());
    i("#read").setAttribute("aria-label", n.done ? "朗读分合式" : "朗读题目");
    U();
    Re();
  }
  function we() {
    const t = 250 - ((i("#total").offsetWidth / Math.max(1, i(".junction").clientWidth)) * 250 + 13);
    i("#arrow0").setAttribute("d", a.mode === 1 ? "M" + (t - 16) + " 20l16 10-14 11" : "m92 49 10 18 19-10");
    i("#arrow1").setAttribute(
      "d",
      a.mode === 1 ? "M" + (516 - t) + " 20l-16 10 14 11" : "m408 49-10 18-19-10",
    );
  }
  window.addEventListener("resize", we);
  function U() {
    const e = a.mode,
      t = n.n,
      [o, s, r] = w(),
      l = (e === 0 && !n.done) || (e !== 0 && n.hint && !n.done);
    x.hidden = !l;
    x.className = (e ? "hintrow" : "picking") + (t > 10 ? " crowded" : "") + (t >= 8 ? " wide" : "");
    x.style.setProperty("--cols", Math.min(t, 10));
    l
      ? ((x.innerHTML = j(0, t - 1)
          .map((d) =>
            e
              ? '<span class="unit ' + (d < o ? "red" : "aqua") + '"><span class="berry"></span></span>'
              : n.slots[d] !== 2
                ? '<span class="unit vacancy"></span>'
                : u(
                    "hold",
                    '<span class="berry"></span>',
                    "unit fresh" + (n.last === d ? " picked" : ""),
                    d,
                    'aria-label="第 ' +
                      (d + 1) +
                      ' 颗草莓，选择后点篮子" aria-pressed="' +
                      (n.last === d) +
                      '"',
                  ),
          )
          .join("")),
        x.setAttribute("aria-label", e ? "分组数一数" : "还有 " + r + " 颗草莓要分"))
      : (x.innerHTML = "");
    const p = i("#total");
    p.textContent = e === 1 && !n.done ? "?" : t;
    p.classList.toggle("unknown", e === 1 && !n.done);
    we();
    const h = e === 0 && !n.done;
    Ne.innerHTML = [o, s]
      .map((d, y) => {
        const g = y ? "右" : "左",
          C = y === 1 && e === 2 && !n.done,
          Z = C ? "?" : d,
          N = d <= 3 ? 3 : d <= 8 ? 4 : 5,
          F = Math.ceil(d / N),
          ne = d <= 3 ? 24 : d <= 6 ? 20 : d <= 10 ? 17 : d <= 15 ? 14 : 12,
          Te = ne * 0.98,
          ae =
            '<span class="basket"><span class="back"></span>' +
            (C
              ? '<span class="secret">?</span>'
              : j(0, d - 1)
                  .map(($e, se) => {
                    const oe = d - 1 - se,
                      re = Math.floor(oe / N),
                      qe = oe % N,
                      je = Math.min(N, d - re * N),
                      Ae = 50 + (qe - (je - 1) / 2) * Te,
                      Ce = 43 - re * (F > 3 ? 18 : F === 3 ? 21 : 28);
                    return (
                      '<span aria-hidden="true" class="berry nested" style="width:' +
                      ne +
                      "%;left:" +
                      Ae +
                      "%;top:" +
                      Ce +
                      "%;transform:translate(-50%,-75%) rotate(" +
                      (F < 3 ? ((se % 3) - 1) * 9 : 0) +
                      'deg)"></span>'
                    );
                  })
                  .join("")) +
            '<span class="lip"></span></span>';
        return (
          '<section class="bin bin' +
          y +
          (C ? " hiddenFruit" : "") +
          '" data-bin="' +
          y +
          '">' +
          (h
            ? u("move", ae, "binBox", y, 'aria-label="' + g + "篮有 " + d + ' 颗，点击放入一颗"')
            : '<div class="binBox">' + ae + "</div>") +
          '<div class="count">' +
          (h
            ? u("less", f("minus"), "adj", y, 'aria-label="从' + g + '篮取出一颗" ' + (d ? "" : "disabled"))
            : "") +
          "<b>" +
          Z +
          "</b>" +
          (h
            ? u("move", f("plus"), "adj plus", y, 'aria-label="放入' + g + '篮一颗" ' + (r ? "" : "disabled"))
            : "") +
          "</div></section>"
        );
      })
      .join("");
  }
  function Re() {
    const e = n.done,
      t = a.mode === 0,
      [o, s] = w();
    if (e) {
      const r = c.points === P;
      W.innerHTML =
        '<div class="formula"><span>' +
        o +
        "</span> + <span>" +
        s +
        "</span> = <strong>" +
        n.n +
        '</strong></div><div class="bar">' +
        (t && k(n.n).length > 1
          ? u("other", f("again") + "换种分法", "soft")
          : u("book", f("book") + "分合本", "soft")) +
        u("next", (r ? "查看成绩" : "下一题") + f("next"), "primary") +
        "</div>";
    } else
      t
        ? (W.innerHTML =
            '<div class="bar">' +
            (n.paid
              ? u("next", c.points === P ? "成绩" : "下一题", "soft")
              : u("reset", f("again") + "重来", "soft")) +
            u("check", f("check") + "检查答案", "primary") +
            u("hint", f("idea") + "提示", "soft") +
            "</div>")
        : (W.innerHTML =
            '<div class="answers" aria-label="选择答案">' +
            n.choices
              .map((r) =>
                u(
                  "answer",
                  r,
                  "choice" + (n.wrong.includes(r) ? " wrong" : ""),
                  r,
                  n.wrong.includes(r) ? "disabled" : "",
                ),
              )
              .join("") +
            '</div><div class="bar secondary">' +
            u("hint", f("idea") + "提示", "soft") +
            u("reset", f("again") + "重来", "soft") +
            "</div>");
  }
  function le(e) {
    return x.children[e]?.getBoundingClientRect();
  }
  function de(e) {
    return i(".bin" + e + " .basket")?.getBoundingClientRect();
  }
  function ee(e, t, o) {
    if (n.done || a.mode || e < 0 || e >= n.slots.length || t === n.slots[e]) return;
    const s = n.slots[e],
      r = s === 2 ? le(e) : de(s);
    n.slots[e] = t;
    n.last = -1;
    U();
    const l = t === 2 ? le(e) : de(t);
    o || Se(r, l, t === 2);
    t !== 2 ? (S(i(".bin" + t + " .count b")), q("p" + ((w()[t] - 1) % 7))) : q("out");
    const [p, h, d] = w();
    d
      ? b("还有 " + d + " 颗，放进哪个篮子呢？")
      : !a.zero && (!p || !h)
        ? b("两个篮子都要有草莓哦！", true)
        : b("分好啦！点“检查答案”看看吧");
    M();
  }
  function Ve(e) {
    let t = n.last >= 0 ? n.last : n.slots.indexOf(2);
    if (t < 0) {
      b("已经分完啦！点减号可以拿回一颗");
      S(i(".bin" + e + " .count"));
      return;
    }
    ee(t, e);
  }
  function Me() {
    if (((n.helped = true), (n.hint = true), a.mode)) (X(), v(a.mode === 1 ? "hintAdd" : "hintFill"));
    else {
      const [e, t, o] = w(),
        s = G(n.n),
        l = (s.length ? s : k(n.n)).find((h) => h >= e && n.n - h >= t) ?? s[0] ?? 1;
      let p;
      !o && e === l
        ? (p = "数一数，再点“检查答案”")
        : e > l
          ? (p = "从左篮拿回 " + (e - l) + " 颗，再放进右篮")
          : t > n.n - l
            ? (p = "从右篮拿回 " + (t - n.n + l) + " 颗，再放进左篮")
            : l > e
              ? (p = "试试再往左篮放 " + (l - e) + " 颗")
              : (p = "把剩下的 " + o + " 颗放进右篮");
      b(p);
      q("lamp");
      S(i(".bin" + (e === l ? 1 : 0) + " .basket"));
      e === 0 && t === 0 && l === 1 ? v("hintSplit") : o && e === 0 && t === 0 && v("splitHelp");
    }
    M();
  }
  function D(e = false) {
    n.slots.fill(2);
    n.wrong = [];
    n.last = -1;
    n.hint = false;
    n.done = false;
    e && ((n.extra = true), (n.old = k(n.n).filter((t) => B(n.n).includes(t))));
    X();
    e && b(G(n.n).length ? "换一种分法试试，星星不重复计入" : "你已找到所有分法，可以自由练习");
    M();
  }
  function Xe() {
    const [e, t, o] = w();
    if (o) {
      b("还有 " + o + " 颗草莓没分完哦", true);
      v("splitAll");
      S(x);
      return;
    }
    if (!a.zero && (!e || !t)) {
      n.miss = true;
      b("每个篮子里至少放 1 颗哦", true);
      v("empty");
      S(i(".bin" + (e ? 1 : 0) + " .basket"));
      M();
      return;
    }
    if (n.extra && G(n.n).length && B(n.n).includes(e)) {
      b("这种分法试过了，再换一种吧！", true);
      v("swap");
      return;
    }
    xe();
  }
  function Ye(e, t) {
    if (n.done || n.wrong.includes(e)) return;
    const o = a.mode === 1 ? n.n : n.n - n.a;
    if (e === o) {
      xe();
      return;
    }
    n.miss = true;
    n.wrong.push(e);
    t.disabled = true;
    t.classList.add("wrong");
    q("no");
    b("再数一数，试试" + (e > o ? "小" : "大") + "一点的数", true);
    n.wrong.length > 1 ? Me() : v("again");
    M();
  }
  function xe() {
    if (n.done) return;
    const [e, t] = w();
    n.done = true;
    n.last = -1;
    n.hint = false;
    a.solved[n.n] || (a.solved[n.n] = []);
    B(n.n).includes(e) || a.solved[n.n].push(e);
    n.paid ||
      ((n.paid = true), c.points++, a.total++, !n.miss && !n.helped && c.clean++, c.points === P && a.wins++);
    X();
    M();
    q("yay");
    be();
    S(i("#stars"));
  }
  function Ze() {
    if (c.points >= P) {
      Ee(true);
      return;
    }
    ye();
    n = c.q;
    X();
    M();
  }
  function Fe(e) {
    e !== a.mode && ((a.mode = e), V());
  }
  function A() {
    m?.el?.remove();
    m = null;
    R(".dragging,.hovered").forEach((e) => e.classList.remove("dragging", "hovered"));
  }
  Be.addEventListener("pointerdown", (e) => {
    if (z || a.mode !== 0 || n.done || m || e.button !== 0 || !e.isPrimary) return;
    const t = e.target.closest(".fresh,.binBox");
    if (!t) return;
    const o = t.matches(".fresh") ? +t.dataset.id : n.slots.lastIndexOf(+t.dataset.id);
    o < 0 ||
      (m = {
        index: o,
        sx: e.clientX,
        sy: e.clientY,
        id: e.pointerId,
        target: t,
      });
  });
  function Le(e, t) {
    return document.elementFromPoint(e, t)?.closest("[data-bin]");
  }
  window.addEventListener("pointermove", (e) => {
    if (!(!m || e.pointerId !== m.id)) {
      if (!m.el) {
        if (Math.hypot(m.sx - e.clientX, m.sy - e.clientY) < 7) return;
        const t = (m.el = document.createElement("div"));
        t.className = "carry berry";
        document.body.append(t);
        m.target.classList.add("dragging");
        try {
          m.target.setPointerCapture(e.pointerId);
        } catch {}
      }
      m.el.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0) translate(-50%,-68%) rotate(9deg)";
      R(".hovered").forEach((t) => t.classList.remove("hovered"));
      Le(e.clientX, e.clientY)?.classList.add("hovered");
    }
  });
  window.addEventListener("pointerup", (e) => {
    if (!m || e.pointerId !== m.id) return;
    const { index: t, el: o } = m;
    if ((A(), !o)) return;
    fe = performance.now() + 200;
    const s = Le(e.clientX, e.clientY);
    s && ee(t, +s.dataset.bin, true);
  });
  window.addEventListener("pointercancel", A);
  window.addEventListener("blur", A);
  const te = i("#modal"),
    L = i("#box");
  function Y(e, t, o) {
    E();
    A();
    z || (Q = document.activeElement);
    z = e;
    te.hidden = false;
    L.className = e;
    document.body.classList.add("popup");
    L.innerHTML =
      '<div class="boxTop"><h2 id="dialogTitle">' +
      t +
      "</h2>" +
      u("close", f("close"), "close", "", 'aria-label="关闭"') +
      "</div>" +
      o;
    L.scrollTop = 0;
    L.focus({
      preventScroll: true,
    });
  }
  function O() {
    E();
    te.hidden = true;
    L.innerHTML = "";
    z = "";
    document.body.classList.remove("popup");
    Q?.isConnected &&
      Q.focus({
        preventScroll: true,
      });
  }
  function We() {
    const e = a.zero ? " checked" : "";
    Y(
      "range",
      "选择练习范围",
      '<h3>随机练习</h3><div class="ranges">' +
        [5, 10, 20].map((t) => u("set", t + " 以内", !a.only && a.cap === t ? "cur" : "", t)).join("") +
        '</div><h3>专练一个数</h3><div class="numbers">' +
        j(2, 20)
          .map((t) => u("only", t, t === a.only ? "cur" : "", t))
          .join("") +
        '</div><label class="zero">包含 0 <input id="zero" type="checkbox"' +
        e +
        '></label><p class="note">打开后，允许其中一个篮子是空的。不同玩法和练习范围会分别保存本轮进度。</p>' +
        u("close", "继续练习", "primary full"),
    );
  }
  function K(e, t) {
    a.cap = e;
    a.only = t;
    O();
    V();
  }
  function De() {
    Y(
      "help",
      "一起分草莓",
      '<div class="how"><h3>' +
        f("divide") +
        "分一分</h3><p>拖动草莓，或直接点篮子放入一颗。点减号拿回，也可以在两篮之间拖动。分完点“检查答案”，再试试其他分法。</p><h3>" +
        f("join") +
        "合一合</h3><p>数数两篮各有几颗，选出合起来的总数。</p><h3>" +
        f("pen") +
        '填一填</h3><p>从总数里去掉左篮的数量，选出右篮还缺的数。遇到困难可以点“提示”。</p></div><p class="note">每题答对得一颗星。每轮有 10 题，点左上角的星星查看进度。点“分合本”能查看发现过的分法。</p>' +
        u("close", "我会啦", "primary full"),
    );
  }
  function J(e) {
    $ = e;
    const t = k(e).filter((s) => B(e).includes(s)),
      o = k(e)
        .map((s) => {
          const r = t.includes(s);
          return (
            '<div class="pair ' +
            (r ? "solved" : "") +
            '"><b>' +
            e +
            "</b><span>可以分成</span><b>" +
            (r ? s : "?") +
            "</b><span>和</span><b>" +
            (r ? e - s : "?") +
            "</b>" +
            (r
              ? u("line", f("sound"), "listen", s, 'aria-label="听分合式"')
              : '<span class="locked">待发现</span>') +
            "</div>"
          );
        })
        .join("");
    Y(
      "book",
      f("book") + " 我的分合本",
      '<div class="pagePick">' +
        u("turn", f("prev"), "turn", -1, 'aria-label="上一个数" ' + (e === 2 ? "disabled" : "")) +
        "<label>" +
        e +
        " 的分合 " +
        f("down") +
        '<select id="num" aria-label="选择数字">' +
        j(2, 20)
          .map((s) => "<option " + (s === e ? "selected" : "") + ">" + s + "</option>")
          .join("") +
        "</select></label>" +
        u("turn", f("next"), "turn", 1, 'aria-label="下一个数" ' + (e === 20 ? "disabled" : "")) +
        '</div><p class="note">已发现 ' +
        t.length +
        " / " +
        k(e).length +
        ' 种分法 · 左右交换也算一种</p><div class="pairs">' +
        o +
        "</div>" +
        u("practice", "练习 " + e + " 的分合", "primary full", e),
    );
  }
  function Ee(e = false) {
    const t = e || c.points === P;
    Y(
      "score",
      t ? "挑战完成！" : "我的星星",
      '<div class="reward"><img alt="" src="' +
        He +
        '"><div><b>' +
        c.points +
        ' / 10</b><span>本轮星星</span></div></div><div class="numberscore"><div><b>' +
        c.clean +
        "</b>独立答对</div><div><b>" +
        a.total +
        "</b>累计答对</div><div><b>" +
        a.wins +
        "</b>完成轮数</div></div>" +
        u(t ? "new" : "close", t ? "再来一轮" : "继续游戏", "primary full") +
        u("book", f("book") + "打开分合本", "simple"),
    );
    e && (be(true), v("reward"));
  }
  function Ke(e) {
    const t = ge();
    a.current[t] = ve();
    O();
    V();
  }
  L.addEventListener("change", (e) => {
    e.target.id === "zero" && ((a.zero = e.target.checked), V());
    e.target.id === "num" && J(+e.target.value);
  });
  document.addEventListener("click", (e) => {
    if (e.target === te) {
      O();
      return;
    }
    const t = e.target.closest("[data-act]");
    if (!t || t.disabled || (t.closest("#chart") && e.detail && performance.now() < fe)) return;
    const o = t.dataset.act,
      s = Number(t.dataset.id);
    if (o === "read") {
      v(Pe(), t, true);
      return;
    }
    if (o === "line") {
      v("r" + $ + "-" + s, t, true);
      return;
    }
    switch ((E(), ["sound", "move", "less", "check", "answer", "hint"].includes(o) || q("tap"), o)) {
      case "mode":
        Fe(s);
        break;
      case "range":
        We();
        break;
      case "sound":
        a.on = !a.on;
        T.forEach((r) => r.pause());
        q("tap");
        me();
        M();
        break;
      case "help":
        De();
        break;
      case "hold":
        n.last = n.last === s ? -1 : s;
        U();
        b(n.last < 0 ? ke() : "选好了，点一个篮子放进去吧！");
        break;
      case "move":
        Ve(s);
        break;
      case "less":
        ee(n.slots.lastIndexOf(s), 2);
        break;
      case "reset":
        D();
        break;
      case "other":
        D(true);
        break;
      case "hint":
        Me();
        break;
      case "check":
        Xe();
        break;
      case "answer":
        Ye(s, t);
        break;
      case "next":
        Ze();
        break;
      case "round":
        Ee();
        break;
      case "new":
        Ke();
        break;
      case "close":
        O();
        break;
      case "turn":
        J($ + s);
        break;
      case "book":
        J(n.n);
        break;
      case "practice":
        a.mode = 0;
        K(a.cap, s);
        n.done && D(true);
        break;
      case "set":
        K(s, 0);
        break;
      case "only":
        K(a.cap, s);
        break;
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Escape" && (z ? O() : A()), e.key === "Tab" && z)) {
      const t = [...L.querySelectorAll("button:not(:disabled), input, select")];
      e.shiftKey && (document.activeElement === L || document.activeElement === t[0])
        ? (e.preventDefault(), t.at(-1).focus())
        : !e.shiftKey && document.activeElement === t.at(-1) && (e.preventDefault(), t[0].focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (E(), T.forEach((e) => e.pause()), A());
  });
  V();
})();
