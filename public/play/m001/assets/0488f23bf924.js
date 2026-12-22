(() => {
  const st = [
      [3, 2, 4, 5, 6, 7, 8, 9],
      [2, 3, 4, 5, 6, 7, 8, 9],
      [10, 11, 12, 15, 16, 18, 20, 25],
    ],
    rt = [
      [1, 1, 1, 1, 1, 1, 1, 1],
      [9, 10, 10, 11, 11, 12, 12, 13],
      [4, 12, 3, 12, 2, 12, 4, 12],
    ],
    A = st.flatMap((t, e) =>
      t.map((i, s) => ({
        b: i,
        d: e === 0 || (e === 2 && s % 2 === 0) ? 1 : -1,
        start: rt[e][s],
        group: e,
      })),
    ),
    o = 6;
  function M(t, e) {
    const { b: i, d: s, start: a } = A[t],
      h = a + e * s,
      c = [0, 1, 2].map((d) => (h + d * s) * i),
      y = (h + 3 * s) * i;
    return {
      b: i,
      d: s,
      nums: c,
      target: y,
      factor: h + 3 * s,
      expr: c[2] + (s === 1 ? " ＋ " : " − ") + i,
    };
  }
  function C(t) {
    const e = t.slice();
    for (let i = e.length - 1; i > 0; i--) {
      let s = Math.floor(Math.random() * (i + 1));
      [e[s], e[i]] = [e[i], e[s]];
    }
    return e;
  }
  function at() {
    const t = C([0, 1, 2, 3]).concat(C([0, 1, 2, 3]).slice(0, 2));
    t[3] === t[4] && ([t[4], t[5]] = [t[5], t[4]]);
    return t;
  }
  function lt(t, e) {
    const { target: i, b: s, d: a, nums: h } = t,
      c = C([i + 1, i - 1, i + 2, i - 2, i + 3, i - 3]),
      y = C([i + s * a, i + 2 * s * a, i - 4 * s * a]),
      d = [];
    for (const b of [y[0], c[0], c[1], ...y, ...c])
      if ((b > 0 && b !== i && !d.includes(b) && !h.includes(b) && d.push(b), d.length === 3)) break;
    const $ = C(d);
    $.splice(e, 0, i);
    return $;
  }
  function V(t) {
    const e = at();
    return {
      index: t,
      leg: 0,
      order: e,
      sets: e.map((i, s) => lt(M(t, s), i)),
      bad: [],
      hint: false,
      errors: [],
      aided: [],
      chain: 0,
      longest: 0,
    };
  }
  function ot(t) {
    return !t ||
      !Number.isInteger(t.index) ||
      !A[t.index] ||
      !Number.isInteger(t.leg) ||
      t.leg < 0 ||
      t.leg > o ||
      ![t.errors, t.aided, t.bad, t.sets].every(Array.isArray) ||
      t.sets.length !== o ||
      ![t.chain, t.longest].every((e) => Number.isInteger(e) && e >= 0 && e <= o)
      ? false
      : t.sets.every(
          (e, i) =>
            Array.isArray(e) &&
            e.length === 4 &&
            new Set(e).size === 4 &&
            e.every((s) => Number.isInteger(s) && s > 0 && s < 500) &&
            e.includes(M(t.index, i).target),
        ) &&
          [...t.errors, ...t.aided].every((e) => Number.isInteger(e) && e >= 0 && e < o) &&
          t.bad.every((e) => Number.isInteger(e) && e !== M(t.index, t.leg).target);
  }
  function X(t) {
    const e = new Set([...t.aided, ...t.errors]).size;
    return e === 0 ? 3 : e < 3 ? 2 : 1;
  }
  const ct = {
      help: '<path stroke-width="3.2" d="M6.6 8.3a5.5 5.5 0 1 1 8.3 4.3c-2.3 1.3-2.9 1.5-2.9 3.2"/><circle cx="12" cy="20.2" r=".9" fill="currentColor"/>',
      sound:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M15.8 8.6a5 5 0 0 1 0 6.8M19 5a10 10 0 0 1 0 14"/>',
      mute: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
      check: '<path d="M4 12.5 9.5 18 20 6" stroke-width="3.4"/>',
      down: '<path d="m5 9 7 7 7-7" stroke-width="3"/>',
      next: '<path d="M4 12h16m-7-7 7 7-7 7" stroke-width="2.8"/>',
      up: '<path d="M4 17 12 8l8 9"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      grid: '<g stroke-width="1.3" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></g>',
      again: '<path d="M4 9A8.6 8.6 0 1 1 4 16M3 3v7h7"/>',
      lamp: '<path fill="#ffcb27" stroke="#e38c06" d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z"/><path d="M10 21h4" stroke="#a65507"/><path d="M9 8q0-2 2-2.5" stroke="white"/>',
      fire: '<path fill="#ff6125" stroke="#f74213" stroke-width=".7" d="M10 1C12 6 5 8 7 12 5 12 4 10 4 9-7 31 34 25 19 6c1 4-1 4-2 5C17 6 14 2 10 1Z"/><path fill="#ffcc17" stroke="none" d="M12 10c1 4-4 4-4 8a4.5 4.5 0 0 0 9-1c0-3-3-6-5-7Z"/><path stroke="none" fill="#fff68c" d="M12 16c1 2-2 3-1 5 2 2 4 0 3-2Z"/>',
      star: '<path fill="currentColor" d="m12 2 3 6.4 7.1 1-5.3 4.9 1.5 7.1-6.3-3.7-6.3 3.7 1.5-7.1-5.3-4.9 7.1-1Z" stroke-width="1.5"/>',
      trophy:
        '<path d="M6 5H2q0 8 7 8m9-8h4q0 8-7 8m-3 2v5" stroke="#e38909"/><path d="M6 3h12q0 12-6 12T6 3Z" fill="#ffcf24" stroke="#f49a06" stroke-width="1.4"/><path stroke="#6c3b23" d="M8 21h8"/><path stroke="#fff9ca" d="M9 6v3"/>',
    },
    l = (t) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ct[t]}</svg>`,
    r = (t, e = document) => e.querySelector(t),
    K = (t, e = document) => [...e.querySelectorAll(t)],
    f = (t, e, i = "", s = "") =>
      `<button data-action="${t}" class="${i}" ${s ? 'aria-label="' + s + '"' : ""}>${e}</button>`,
    Y = (t) =>
      `<span class="stars" aria-label="${t}颗星">${[1, 2, 3].map((e) => `<i class="${e <= t ? "earned" : ""}">${l("star")}</i>`).join("")}</span>`,
    tt = "math-relay.garden.v2",
    k = r("#game"),
    w = r(".veil"),
    H = r(".dialog"),
    E = r("#panel"),
    dt = ["顺数接力", "倒数接力", "进阶接力"];
  let n = V(0),
    p = Array(24).fill(0),
    g = true,
    q = false,
    L = "",
    T = null;
  const et = matchMedia("(prefers-reduced-motion: reduce)");
  let Q;
  function J(t) {
    clearTimeout(Q);
    const e = r(".notice");
    e.textContent = t;
    e.hidden = false;
    Q = setTimeout(() => (e.hidden = true), 2200);
  }
  try {
    let t = JSON.parse(localStorage.getItem(tt));
    t &&
      (ot(t.race) && (n = t.race),
      Array.isArray(t.top) &&
        t.top.length === 24 &&
        t.top.every((e) => [0, 1, 2, 3].includes(e)) &&
        (p = t.top),
      (g = t.enabled !== false));
  } catch {}
  function S() {
    try {
      localStorage.setItem(
        tt,
        JSON.stringify({
          race: n,
          enabled: g,
          top: p,
        }),
      );
    } catch {
      J("浏览器无法保存进度，请在本页继续。");
    }
  }
  const x = new Audio(),
    I = new Audio(),
    u = r("#read"),
    nt = (t) => {
      var e;
      return (
        ((e = document.getElementById("snd-" + t)) == null ? undefined : e.textContent) ||
        "./audio/" + t + ".mp3"
      );
    };
  function m(t) {
    g && ((x.src = nt(t)), (x.volume = 0.62), x.play().catch(() => {}));
  }
  function it() {
    let t = r("#sound");
    t.innerHTML = l(g ? "sound" : "mute");
    t.title = g ? "关闭游戏音效" : "打开游戏音效";
    t.setAttribute("aria-label", t.title);
  }
  function v() {
    I.pause();
    u.innerHTML = l("sound");
    u.title = "朗读题目";
    u.setAttribute("aria-label", u.title);
    u.classList.remove("playing");
  }
  I.onended = v;
  function ut() {
    if (u.classList.contains("playing")) {
      v();
      return;
    }
    x.pause();
    I.src = nt("r" + (n.index * o + n.leg + 1));
    u.innerHTML = l("stop");
    u.classList.add("playing");
    u.title = "停止朗读";
    u.setAttribute("aria-label", u.title);
    I.play().catch((t) => {
      t.name !== "AbortError" && (v(), J("音频没有载入，请检查音频文件。"));
    });
  }
  function Z(t, e) {
    return `<div class="runner r${e} kind${t % 4}"><div class="art"><i></i>${e === 0 ? '<b class="baton"></b>' : ""}</div></div>`;
  }
  const B = r("#field");
  function ft() {
    const t = (n.index + n.leg) % 4;
    B.classList.remove("passing");
    r("#runners").innerHTML = Z(t, 0) + Z(t + 1, 1) + Z(t + 2, 2);
    const e = t;
    r("#passing").className = "kind" + e;
  }
  function D() {
    const t = n.leg === o;
    r("#levels").innerHTML = l("grid") + "<span>第 " + (n.index + 1) + " 关</span>" + l("down");
    r("#levels").setAttribute("aria-label", "第" + (n.index + 1) + "关，选择关卡");
    r("#steps").innerHTML = Array.from(
      {
        length: o,
      },
      (e, i) =>
        `<span class="${i < n.leg ? "past" : i === n.leg ? "now" : ""}">${i < n.leg ? l("check") : i + 1}</span>`,
    ).join("");
    r("#steps").setAttribute("aria-label", t ? "已完成全部6棒" : `第${n.leg + 1}棒，共6棒`);
    r("#combo").textContent = n.chain;
  }
  const O = () => M(n.index, Math.min(n.leg, o - 1));
  function _(t) {
    const e = O(),
      i = r("#question");
    i.className = t;
    t === "right"
      ? (i.innerHTML = `${e.expr} ＝ ${e.target}`)
      : t === "hint"
        ? (i.innerHTML = `每次${e.d > 0 ? "加" : "减"} ${e.b}<small>${e.expr} ＝ ?</small>`)
        : t === "wrong"
          ? (i.innerHTML = `再试试<small>${e.d > 0 ? "往后加" : "往回减"} ${e.b}，${e.expr} ＝ ?</small>`)
          : (i.innerHTML = `下一个 <b>${e.b}</b> 的倍数是几？`);
    r("#hint").classList.toggle("active", t === "hint");
    r("#hint span").textContent = t === "hint" ? "收起" : "提示";
    r("#hint").setAttribute("aria-expanded", String(t === "hint"));
  }
  function F() {
    v();
    D();
    ft();
    const t = O(),
      e = Math.min(o - 1, n.leg);
    E.classList.remove("correct");
    _(n.hint ? "hint" : n.bad.length ? "wrong" : "normal");
    r("#chain").innerHTML =
      t.nums.map((i) => `<span class="tile ${i > 99 ? "long" : ""}">${i}</span>${l("next")}`).join("") +
      '<span class="tile missing">?</span>';
    r("#chain").setAttribute("aria-label", t.nums.join("、") + "，下一个数是几？");
    r("#choices").innerHTML = n.sets[e]
      .map((i, s) => {
        const a = n.bad.includes(i);
        return `<button class="choice c${s}${a ? " missed" : ""}" ${a ? "disabled" : ""} data-action="pick" data-value="${i}" aria-label="选择 ${i}">${i}</button>`;
      })
      .join("");
  }
  function W(t, e) {
    t.includes(e) || t.push(e);
  }
  function ht() {
    v();
    n.hint = !n.hint;
    n.hint ? (W(n.aided, n.leg), m("hint")) : m("tap");
    _(n.hint ? "hint" : "normal");
    S();
  }
  function pt(t) {
    if (q || t.disabled || n.leg >= o) return;
    v();
    const e = O(),
      i = Number(t.dataset.value);
    if (i !== e.target) {
      n.chain = 0;
      W(n.bad, i);
      W(n.errors, n.leg);
      t.disabled = true;
      t.classList.add("missed");
      n.hint = false;
      _("wrong");
      D();
      S();
      m("retry");
      return;
    }
    q = true;
    const s = !n.bad.length;
    n.chain = s ? n.chain + 1 : 0;
    n.longest = Math.max(n.chain, n.longest);
    n.leg++;
    n.hint = false;
    n.bad = [];
    n.leg === o && (p[n.index] = Math.max(p[n.index], X(n)));
    S();
    D();
    r(".missing").textContent = e.target;
    e.target > 99 && r(".missing").classList.add("long");
    t.classList.add("win");
    bt(e);
    E.classList.add("correct");
    B.classList.add("passing");
    k.classList.add("busy");
    E.setAttribute("aria-busy", "true");
    m(n.chain > 0 && n.chain % 3 === 0 ? "combo" : "pass");
    setTimeout(
      () => {
        q = false;
        k.classList.remove("busy");
        E.removeAttribute("aria-busy");
        n.leg === o ? (B.classList.remove("passing"), G(true)) : F();
      },
      et.matches ? 600 : 1e3,
    );
  }
  function bt(t) {
    r("#question").className = "right";
    r("#question").textContent = t.expr + " ＝ " + t.target;
  }
  function z(t) {
    A[t] && ((n = V(t)), S(), N(true), F(), m("start"));
  }
  function j(t, e) {
    L || ((T = document.activeElement), v());
    L = e;
    w.hidden = false;
    w.setAttribute("aria-hidden", "false");
    k.setAttribute("inert", "");
    k.setAttribute("aria-hidden", "true");
    r("#inside").innerHTML = t;
    H.className = "dialog " + e;
    H.scrollTop = 0;
    H.focus({
      preventScroll: true,
    });
  }
  function N(t = false) {
    if (!t && n.leg === o) {
      L !== "won" && G(false);
      return;
    }
    L = "";
    w.hidden = true;
    w.setAttribute("aria-hidden", "true");
    k.removeAttribute("inert");
    k.removeAttribute("aria-hidden");
    T != null &&
      T.isConnected &&
      T.focus({
        preventScroll: true,
      });
  }
  const P = () => f("close", l("close"), "exit", "关闭");
  function R(t) {
    const e = dt.map((s, a) => f("tab" + a, s, "tab " + (a === t ? "selected" : ""))).join("");
    let i = "";
    for (let s = t * 8; s < t * 8 + 8; s++) {
      const a = A[s],
        h = s + 1 + "关",
        c = a.b + " 的倍数";
      i += f(
        "level" + s,
        `<span>第${s + 1}关</span><strong>${a.b} ${a.d === 1 ? "↑" : "↓"}</strong>${Y(p[s])}`,
        "level " + (n.index === s ? "current" : ""),
        `第${h}，${c}，${a.d === 1 ? "顺数" : "倒数"}，${p[s]}颗星`,
      );
    }
    j(
      `${P()}<h2 id="heading">选择关卡</h2>
 <div class="counter">${l("star")} ${p.reduce((s, a) => s + a, 0)} / 72 <span></span>已完成 ${p.filter((s) => s > 0).length} / 24 关</div>
 <div class="tabs">${e}</div>
 <div class="legend">看数字找倍数　↑ 顺数　↓ 倒数</div>
 <div class="levelgrid">${i}</div>
 <div class="bottom">${f("restart", l("again") + "重玩本关", "light") + f("close", n.leg === o ? "返回成绩" : "继续接力", "mainbutton")}</div>`,
      "map",
    );
  }
  function gt() {
    j(
      `${P()}<h2 id="heading">接力怎么玩？</h2>
 <div class="instructions">
 <p><b>1　找规律</b>看三个数，每次增加或减少多少？</p>
 <div class="example">3 ${l("next")} 6 ${l("next")} 9 ${l("next")} <b>12</b></div>
 <p>每次加 3，所以下一个是 9 ＋ 3 ＝ 12。因为 3 × 4 ＝ 12，所以 12 是 3 的倍数。倒数时，每次减去同一个数。</p>
 <p><b>2　传接力棒</b>选出紧接着的一个数。答对就交棒，答错可以再试。点题目旁的喇叭听题，也可以按键盘上的 1 至 4 选择答案。</p>
 <p><b>3　赢星星</b>每关 6 棒。首次就答对且不用提示的棒数达到 6 得 3 星，达到 4 得 2 星，其余通关得 1 星。点左上方的关卡按钮可选关或重玩。</p>
 </div>${f("close", "知道啦", "mainbutton full")}`,
      "help",
    );
  }
  function U(t) {
    j(
      `${P()}<h2 id="heading">${t === n.index ? "重玩第 " + (t + 1) + " 关？" : "切换到第 " + (t + 1) + " 关？"}</h2>
 <p class="confirmtext">当前已完成 ${n.leg} 棒。这一轮的进度将重新开始，已经获得的星星会保留。</p>
 <div class="bottom">${f("close", "继续本关", "light") + f("go" + t, "确定开始", "mainbutton")}</div>`,
      "confirm",
    );
  }
  function G(t) {
    const e = p.every((d) => d > 0),
      i = X(n),
      s = new Set([...n.errors, ...n.aided]).size;
    let a = n.index + 1;
    a === 24 && (a = p.findIndex((d) => !d));
    const h = A[n.index],
      c = M(n.index, 5),
      y = Array.from(
        {
          length: 6,
        },
        (d, $) => {
          const b = M(n.index, $);
          return `<div class="equation"><span>第 ${$ + 1} 棒</span><b>${b.expr} ＝ ${b.target}</b><span>${n.errors.includes($) ? "已纠正" : n.aided.includes($) ? "用了提示" : "一次答对"}</span></div>`;
        },
      ).join("");
    j(
      `<div class="cup">${l("trophy")}</div>
 <h2 id="heading">${e ? "全部 24 关已完成！" : `第 ${n.index + 1} 关接力成功！`}</h2>
 ${Y(i)}
 <div class="summary"><div><b>${6 - n.errors.length} / 6</b>一次答对</div><div><b>${n.longest}</b>最多连对</div><div><b>${6 - s}</b>独立答对</div></div>
 <div class="last">${c.factor} × ${h.b} ＝ ${c.target}，${c.target} 是 ${h.b} 的倍数。</div>
 <details><summary>回顾这 6 棒</summary>${y}</details>
 <div class="bottom">${f("replay", l("again") + "再玩一次", "light") + f(a >= 0 ? "go" + a : "map", a >= 0 ? "下一关" + l("next") : "选择关卡", "mainbutton")}</div>
 ${a >= 0 ? f("map", l("grid") + "查看关卡", "link") : ""}`,
      "won",
    );
    t && (m("finish"), mt());
  }
  function mt() {
    if (et.matches) return;
    let t = document.createElement("div");
    t.className = "confetti";
    t.setAttribute("aria-hidden", "true");
    for (let e = 0; e < 44; e++) {
      let i = document.createElement("b");
      i.style.cssText = `left:${Math.random() * 100}%;--turn:${Math.random() * 620}deg;--time:${1 + Math.random() * 0.8}s;animation-delay:${Math.random() * 0.4}s`;
      t.append(i);
    }
    document.body.append(t);
    setTimeout(() => t.remove(), 2450);
  }
  document.addEventListener("click", (t) => {
    if (q) return;
    if (t.target === w) {
      N();
      return;
    }
    const e = t.target.closest("button[data-action]");
    if (!e || e.disabled || (L && !w.contains(e))) return;
    const i = e.dataset.action;
    if (i === "pick") {
      pt(e);
      return;
    }
    if (i === "read") {
      ut();
      return;
    }
    if (i === "hint") {
      ht();
      return;
    }
    if (i === "mute") {
      g = !g;
      x.pause();
      S();
      it();
      m("tap");
      J(g ? "游戏音效已开启" : "游戏音效已关闭，仍可点按听题");
      return;
    }
    if (
      (m("tap"),
      i === "map" && R(A[n.index].group),
      i === "help" && gt(),
      i === "close" && N(),
      (i === "restart" || i === "replay") &&
        (n.leg < o && (n.leg || n.hint || n.bad.length) ? U(n.index) : z(n.index)),
      i.startsWith("tab") && R(+i.slice(3)),
      i.startsWith("go") && z(+i.slice(2)),
      i.startsWith("level"))
    ) {
      const s = +i.slice(5);
      if (s === n.index && n.leg < o) {
        N();
        return;
      }
      n.leg < o && (n.leg || n.hint || n.bad.length) ? U(s) : z(s);
    }
  });
  document.addEventListener("keydown", (t) => {
    if (L) {
      if ((t.key === "Escape" && (t.preventDefault(), N()), t.key === "Tab")) {
        const e = K("button,summary", H),
          i = e[0],
          s = e[e.length - 1];
        t.shiftKey && (t.target === i || t.target === H) && (t.preventDefault(), s.focus());
        !t.shiftKey && t.target === s && (t.preventDefault(), i.focus());
      }
      return;
    }
    q ||
      t.repeat ||
      t.ctrlKey ||
      t.altKey ||
      t.metaKey ||
      (/^[1-4]$/.test(t.key) && K(".choice")[+t.key - 1].click());
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (v(), x.pause());
  });
  K("[data-icon]").forEach((t) => (t.innerHTML = l(t.dataset.icon)));
  it();
  F();
  n.leg === o && G(false);
})();
