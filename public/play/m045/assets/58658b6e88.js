(() => {
  const N = [
      ["加减小站", "20 以内连加、连减和加减混合"],
      ["百数花田", "100 以内进位和退位"],
      ["乘除果园", "连乘、连除"],
      ["风车山坡", "乘除混合，从左往右"],
      ["乘法溪谷", "乘法与加减法"],
      ["除法小镇", "除法与加减法"],
      ["括号树林", "加减法中的小括号"],
      ["星光山洞", "括号与乘法"],
      ["蓝湖码头", "括号与除法"],
      ["百位高桥", "三位数加减法"],
      ["整十农场", "整十数和整百数的混合运算"],
      ["彩虹总站", "综合挑战"],
    ],
    he = {
      "+": "加",
      "−": "减",
      "×": "乘",
      "÷": "除",
    },
    A = (e) => e === "×" || e === "÷";
  function q(e, n, t) {
    if (n === "÷" && t === 0) throw Error("除数不能是 0，换个数试试。");
    const s = n === "+" ? e + t : n === "−" ? e - t : n === "×" ? e * t : e / t;
    if (s < 0) throw Error("这道题会算出负数，请把被减数调大一些。");
    if (!Number.isInteger(s)) throw Error("本次只练整除，请换成能除尽的数。");
    if (s > 9999) throw Error("每一步的结果都要在 9999 以内。");
    return s;
  }
  function S(e) {
    const n = e
        .normalize("NFKC")
        .trim()
        .replace(/[＝=][?？]?\s*$/, "")
        .replace(/([0-9])\s+(?=\d)/, "!")
        .replace(/\s/g, "")
        .replace(/[-–—]/g, "−")
        .replace(/[xX*·]/g, "×")
        .replace(/[/:]/g, "÷"),
      t = /^(\()?(\d{1,3})([+−×÷])(\()?(\d{1,3})(\))?([+−×÷])(\d{1,3})(\))?$/.exec(n);
    if (!t) throw Error("请填 3 个不超过三位的整数和 2 个运算符，例如 8＋3×4。");
    const [, s, o, r, i, u, k, c, m, v] = t;
    if (!!s != !!k || !!i != !!v || (s && i)) throw Error("小括号要成对，只能圈住其中一步。");
    const d = +o,
      p = +u,
      g = +m,
      w = !!i || (!s && A(c) && !A(r)),
      K = w ? 1 : 0,
      B = [d + " " + r + " " + p, p + " " + c + " " + g],
      y = w ? q(p, c, g) : q(d, r, p),
      ue = w ? q(d, r, y) : q(y, c, g),
      de =
        s || i
          ? "有小括号，先算括号里面的部分。"
          : A(r) !== A(c)
            ? "先算乘除，再算加减。"
            : (A(r) ? "乘法和除法" : "加法和减法") + "同级，按顺序从左往右算。",
      pe = (s ? "(" : "") + d + r + (i ? "(" : "") + p + (k ? ")" : "") + c + g + (v ? ")" : ""),
      fe =
        (s ? "(" : "") +
        d +
        " " +
        r +
        " " +
        (i ? "(" : "") +
        p +
        (k ? ")" : "") +
        " " +
        c +
        " " +
        g +
        (v ? ")" : "");
    return {
      src: pe,
      text: fe,
      first: K,
      parts: B,
      value: y,
      last: ue,
      rule: de,
      group: s ? 1 : i ? 2 : 0,
      steps: [w ? [p, c, g] : [d, r, p], w ? [d, r, y] : [y, c, g]],
      nums: [d, p, g],
      ops: [r, c],
    };
  }
  function te([e, n, t]) {
    if (n === "÷") return "想一想，" + t + " 乘几等于 " + e + "？";
    if (n === "×") {
      if (e <= 1 || t <= 1) return "任何数乘 0 得 0，乘 1 得它本身。";
      const r = Math.min(e, t),
        i = Math.max(e, t);
      if (r <= 4) return "把 " + r + " 个 " + i + " 加起来试试。";
      const u = i >= 10 ? Math.floor(i / 10) * 10 : 5;
      return i === u
        ? "先算 " +
            r +
            " × " +
            (u >= 10 ? u / 10 : 4) +
            "，再" +
            (u >= 10 ? "把积扩大到 10 倍。" : "加一个 " + r + "。")
        : "拆一拆，先算 " + r + " × " + u + "，再加 " + r + " × " + (i - u) + "。";
    }
    if (!t || !e) return "想一想，0 在这一步里会让另一个数发生什么变化？";
    const s = n === "+" ? 10 - (e % 10) : e % 10,
      o =
        s && s < 10 && t > s
          ? s
          : t >= 100
            ? Math.floor(t / 100) * 100
            : t >= 10
              ? Math.floor(t / 10) * 10
              : 0;
    return !o || o === t
      ? "从 " + e + " 开始，往" + (n === "+" ? "大" : "小") + "的方向数 " + t + " 下。"
      : "把 " +
          t +
          " 拆成 " +
          o +
          " 和 " +
          (t - o) +
          "，先算 " +
          e +
          " " +
          n +
          " " +
          o +
          "，再" +
          (n === "+" ? "加 " : "减 ") +
          (t - o) +
          "。";
  }
  function ne(e, n) {
    const t = (d, p) => d + Math.floor(Math.random() * (p - d + 1)),
      s = (d) => d[t(0, d.length - 1)],
      o = () => t(2, 9),
      r = () => s(["+", "−"]);
    let i = o(),
      u = o(),
      k = o(),
      c = t(2, 5),
      m = o(),
      v = i * u;
    switch (e) {
      case 0:
      case 1:
      case 9: {
        const d = e === 0 ? 20 : e === 1 ? 100 : 999,
          p = e === 9 ? 100 : e ? 11 : 2,
          g = t(p, d),
          w = t(p, Math.min(d - p, e === 9 ? 570 : d)),
          K = t(2, e ? (e === 1 ? 65 : 300) : 9),
          B = s([
            ["+", "−"],
            ["−", "+"],
            ["+", "+"],
            ["−", "−"],
          ]);
        if (e === 1 && (B[0] === "+" ? (g % 10) + (w % 10) < 10 : g % 10 >= w % 10)) return;
        const y = S(g + B[0] + w + B[1] + K);
        return y.value > d || y.last > d || y.value < 1 || y.last === 0 || K === w ? undefined : y.src;
      }
      case 2:
        return n % 2 ? i * u * c + "÷" + u + "÷" + c : i + "×" + t(2, 4) + "×" + c;
      case 3:
        return n % 2
          ? v + "÷" + i + "×" + k
          : i + "×" + u + "÷" + s([i, u, ...[2, 3, 4, 5, 6, 7, 8, 9].filter((d) => v % d === 0)]);
      case 4:
      case 5: {
        const d = e === 4 ? i + "×" + u : v + "÷" + u,
          p = e === 4 ? v : i,
          g = t(5, 20),
          w = r();
        return n % 2 ? d + w + (w === "−" ? t(1, p - 1) : g) : (w === "−" ? p + g : g) + w + d;
      }
      case 6:
        return n % 2 ? "(" + t(10, 45) + r() + k + ")" + r() + u : t(30, 66) + "−(" + i + r() + u + ")";
      case 7:
      case 8: {
        const d = t(1, i - 1);
        if (e === 8 && n % 2) return "(" + (v + k) + "−" + k + ")÷" + u;
        const p = Math.random() < 0.5 ? "(" + (i + m) + "−" + m + ")" : "(" + d + "+" + (i - d) + ")";
        return e === 8 ? v + "÷" + p : n % 2 ? p + "×" + u : u + "×" + p;
      }
      case 10:
        return [
          i * 100 + "−" + u * 10 + "×" + c,
          i * 10 + "+" + u * 10 + "÷" + u,
          "(" + (v * 10 + m * 10) + "−" + m * 10 + ")÷" + u,
          v * 10 + "÷" + i + "+" + k * 10,
          "(" + i * 10 + "+" + u * 10 + ")×" + c,
        ][n % 5];
      case 11:
        return ne([4, 5, 7, 8, 10][n % 5], n);
    }
  }
  function me(e, n = false) {
    let t = n ? ["18−6+5"] : [];
    for (let s = 0; s < 800 && t.length < 5; s++)
      try {
        let o = ne(e, t.length);
        if (!o) continue;
        let r = S(o);
        if (
          r.value === 0 ||
          r.last < 1 ||
          r.parts[0] === r.parts[1] ||
          t.includes(r.src) ||
          r.value > 999 ||
          r.last > 999
        )
          continue;
        t.push(r.src);
      } catch {}
    if (t.length !== 5) throw Error("生成题目失败");
    return t;
  }
  function ge(e, n) {
    const t = n === 1 ? e.value : e.last,
      [s, o, r] = e.steps[n - 1],
      i = [t - 1, t + 1, t + 2, t - 2];
    o === "×" && i.push(t - s, t + r);
    o === "÷" && i.push(r);
    t > 14 && i.push(t - 10, t + 10);
    const u = (c) => {
        for (let m = c.length - 1; m > 0; m--) {
          let v = Math.floor(Math.random() * (m + 1));
          [c[m], c[v]] = [c[v], c[m]];
        }
        return c;
      },
      k = u([...new Set(i.filter((c) => c >= 0 && c !== t && c <= 9999))]);
    return u([t, ...k.slice(0, 2)]);
  }
  const l = (e) => document.querySelector(e),
    se = "rail.lessons.2",
    h = {
      audio:
        '<svg class="ico audio" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h4l6-5v18l-6-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q6 7 0 14"/></svg>',
      mute: '<svg class="ico mute" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M2 8h4l6-5v18l-6-5H2z" fill="currentColor"/><path d="M16 9l6 6m0-6-6 6"/></svg>',
      star: '<svg class="ico star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M10.4 2.9q1.6-3 3.2 0l2.1 4.2 4.9.8q3.2.4.8 2.9L18 14.4l.8 5q.5 3-2.2 1.6L12 18.6 7.4 21q-2.7 1.4-2.2-1.6l.8-5-3.4-3.6q-2.4-2.5.8-2.9l4.9-.8z" fill="#ffcd24" stroke="#ef8e16" stroke-width="1.6"/><path d="M5 10l4-.5 2-4" stroke="#fff8bd" stroke-width="2"/></svg>',
      check:
        '<svg class="ico check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M4 12l5 5L20 6" stroke-width="3.4"/></svg>',
      close:
        '<svg class="ico close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M5 5l14 14M5 19L19 5"/></svg>',
      next: '<svg class="ico next" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M3 12h17m-7-7 7 7-7 7" stroke-width="3"/></svg>',
      refresh:
        '<svg class="ico refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M20 10a8 8 0 1 0-1 6M20 4v6h-6"/></svg>',
      del: '<svg class="ico del" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M22 4H9L2 12l7 8h13zM12 9l6 6m-6 0 6-6"/></svg>',
      pad: '<svg class="ico pad" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.2m3.7 0h.2m3.7 0h.2m3.7 0h.2M6 12h.2m3.7 0h.2m3.7 0h.2m3.7 0h.2M9 15h6"/></svg>',
      speak:
        '<svg class="ico speak" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M2 10v4q0 2 2 2h4l9 4V4L8 8H4q-2 0-2 2z" fill="#89d6ff"/><path d="M8 8v8m-3 0 2 6h4l-2-6M21 9q2 3 0 6"/></svg>',
    },
    ae = {
      voice: "./audio/eeb01ef55d.mp3",
      win: "./audio/9ff8e8b66e.mp3",
      step: "./audio/b75435b65e.mp3",
      finish: "./audio/2f93ca9aba.mp3",
      oops: "./audio/e8ec2b01b0.mp3",
      hint: "./audio/0dc9e0eb35.mp3",
      tap: "./audio/e04b180b16.mp3",
      travel: "./audio/6c59ab4b87.mp3",
      depart: "./audio/e6792ed329.mp3",
    },
    ve = (e) =>
      String(e)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    f = (e, n, t = "", s = "") => `<button data-act="${e}" class="${t}" data-value="${ve(s)}">${n}</button>`,
    z = l("#fx"),
    b = l("#speech"),
    E = l("#mask"),
    M = l("#dialog"),
    P = () => ({
      idx: 0,
      phase: 0,
      answers: [],
      bad: false,
      help: false,
      earned: [],
      input: "",
    }),
    re = (e, n = false) => ({
      ...P(),
      kind: "main",
      lv: e,
      list: me(e, n),
    });
  let a;
  var ee;
  try {
    let e = JSON.parse(localStorage.getItem(se));
    if (e && e.main && ((ee = e.best) == null ? undefined : ee.length) === 12 && Array.isArray(e.wrong)) {
      for (const n of [e.main, e.extra]) n && n.list.forEach(S);
      a = e;
    }
  } catch {}
  a ||
    (a = {
      main: re(0, true),
      extra: null,
      best: Array(12).fill(-1),
      wrong: [],
      sound: true,
      fill: false,
    });
  let H,
    G,
    $ = "",
    Q = 0,
    Y = false;
  function I() {
    try {
      localStorage.setItem(se, JSON.stringify(a));
    } catch {
      Y || ((Y = true), R("浏览器未开启存档，本次进度仅在当前页面保留。"));
    }
  }
  a.cleared ??= a.best.map((e) => e >= 0);
  const x = () => a.extra || a.main,
    V = () => S(x().list[x().idx]),
    oe = () => a.best.reduce((e, n) => e + Math.max(0, n), 0);
  function R(e) {
    const n = l("#toast");
    n.textContent = e;
    n.classList.add("visible");
    clearTimeout(G);
    G = setTimeout(() => n.classList.remove("visible"), 1850);
  }
  function L(e) {
    !a.sound || !b.paused || ((z.src = ae[e]), z.play().catch(() => {}));
  }
  function we() {
    if (!b.paused) {
      b.pause();
      b.currentTime = 0;
      return;
    }
    z.pause();
    b.src = ae.voice;
    b.play().catch(() => R("请检查浏览器的声音权限"));
  }
  function X() {
    b.pause();
  }
  for (let e of ["play", "pause", "ended"])
    b.addEventListener(e, () =>
      document.querySelectorAll("[data-act=hear]").forEach((n) => {
        n.classList.toggle("playing", !b.paused);
        n.querySelector("span").textContent = b.paused ? "听玩法" : "停止";
      }),
    );
  document.addEventListener("visibilitychange", () => {
    document.hidden && (X(), z.pause());
  });
  function j(e, n, t = "") {
    l("#toast").classList.remove("visible");
    E.hidden && (H = document.activeElement);
    $ = t;
    E.hidden = false;
    M.innerHTML = `<header><h2 id="title">${e}</h2><button class="x" data-act="close" aria-label="关闭">${h.close}</button></header>${n}`;
    document.body.classList.add("locked");
    l("#page").inert = true;
    M.scrollTop = 0;
    M.focus({
      preventScroll: true,
    });
  }
  function T() {
    E.hidden = true;
    $ = "";
    M.innerHTML = "";
    l("#page").inert = false;
    document.body.classList.remove("locked");
    H != null &&
      H.isConnected &&
      H.focus({
        preventScroll: true,
      });
  }
  function ke() {
    return `<div class="summary">${h.star} 已收集 ${oe()} / 60 颗星 · 已通关 ${a.cleared.filter(Boolean).length} / 12</div>`;
  }
  function Z(e) {
    j(
      e ? "我的星星" : "选择关卡",
      ke() +
        '<p>每关 5 题，每题独立答对可得 1 颗星，保留每关最高记录。可以任选一关练习。</p><div class="list">' +
        N.map(([n, t], s) =>
          f(
            "open",
            `<span class="lv">${String(s + 1).padStart(2, "0")}</span><span><strong>${n}</strong><small>${t}</small></span><em>${s === a.main.lv && a.main.earned.length < 5 ? "继续" : a.best[s] >= 0 ? h.star + a.best[s] + (a.cleared[s] ? h.check : "") : h.next}</em>`,
            "row " + (a.main.lv === s ? "selected" : ""),
            s,
          ),
        ).join("") +
        "</div>" +
        (a.extra ? f("resume", "返回当前关卡", "cta") : ""),
      "map",
    );
  }
  function xe(e) {
    if (e === a.main.lv) {
      ie();
      return;
    }
    if ((a.main.idx > 0 && a.main.earned.length < 5) || (a.main.phase !== 0 && a.main.earned.length < 5)) {
      j(
        "前往" + N[e][0] + "？",
        '<p>切换后，当前关卡要从第 1 题重新开始。已获得的星星和错题都会保留。</p><div class="actions">' +
          f("levels", "再想想", "pale") +
          f("switch", "确认换关", "cta", e) +
          "</div>",
      );
      return;
    }
    O(e);
  }
  function O(e) {
    a.main = re(e);
    a.extra = null;
    J();
    L("depart");
  }
  function J() {
    T();
    C();
    scrollTo(0, 0);
  }
  function ie() {
    a.extra = null;
    J();
  }
  function ye() {
    j(
      "自己出题",
      `<p>输入三个数和两个运算符。可以用一对小括号，除法要能除尽。</p>
 <input id="manual" maxlength="25" placeholder="例如  8 + 3 × 4" aria-label="两步计算算式" inputmode="none" autocomplete="off">
 <div id="warning" role="alert"></div>
 <div class="keyboard custom">${["7", "8", "9", "+", "−", "4", "5", "6", "×", "÷", "1", "2", "3", "(", ")", "0", "清空", "退格"].map((e) => f("type", e === "退格" ? h.del : e, "0123456789".includes(e) ? "" : "function", e)).join("")}${f("try", "开始", "cta")}</div>`,
      "manual",
    );
    l("#manual").focus({
      preventScroll: true,
    });
    M.querySelector('[data-value="退格"]').setAttribute("aria-label", "退格");
  }
  function be(e) {
    const n = l("#manual"),
      t = n.selectionStart,
      s = n.selectionEnd;
    e === "清空"
      ? (n.value = "")
      : e === "退格"
        ? n.setRangeText("", t === s ? Math.max(0, t - 1) : t, s, "end")
        : (n.value.length < 25 || t !== s) && n.setRangeText(e, t, s, "end");
    l("#warning").textContent = "";
    n.focus({
      preventScroll: true,
    });
  }
  function le() {
    try {
      const e = S(l("#manual").value);
      a.extra = {
        ...P(),
        kind: "own",
        list: [e.src],
      };
      J();
      L("depart");
    } catch (e) {
      l("#warning").textContent = e.message;
    }
  }
  function $e() {
    j(
      "小熊列车怎么玩",
      `<div class="guide"><h3>先选顺序，再分两步算</h3><p>点算式中的运算符，或点下方的小车票，选出先算的部分。算出第一步得数后，小火车就会开往下一站。</p>
 <div class="example"><b>8 ＋ <mark>3 × 4</mark></b><span>第一步　3 × 4 ＝ 12</span><span>第二步　8 ＋ 12 ＝ 20</span></div>
 <h3>记住运算顺序</h3><p>有小括号先算括号里面。没有括号先乘除后加减。同级运算从左往右算。</p>
 <p>用“填空”练心算，用“自己出题”练作业。做错的题会自动收进错题本，再独立答对就能移出。</p>
 <p>每题全程答对且没看提示得 1 颗星。关闭音效后，仍可主动点播玩法。</p>
 </div><div class="actions">${f("hear", h.speak + "<span>听玩法</span>", "pale")}${f("close", "开始练习", "cta")}</div>`,
    );
  }
  function Me() {
    const e = a.wrong.length
      ? "最近做错的题在这里，独立答对后自动移出。"
      : "还没有错题。遇到算错的题，小熊会帮你记在这里。";
    j(
      "错题本 · " + a.wrong.length,
      `<p>${e}</p>` +
        (a.wrong.length
          ? f("review", "依次重练 " + a.wrong.length + " 题", "cta", "all") +
            '<div class="list">' +
            a.wrong
              .map((n, t) =>
                f(
                  "review",
                  `<span><strong>${S(n.src).text}</strong><small>${["运算顺序", "第一步计算", "第二步计算"][n.where]} · 错了 ${n.count} 次</small></span><em>重练 ${h.next}</em>`,
                  "row",
                  t,
                ),
              )
              .join("") +
            "</div>"
          : f("close", "继续练习", "cta")) +
        (a.extra ? f("resume", "回到闯关", "pale wide") : ""),
      "book",
    );
  }
  function Le(e) {
    const n = e === "all" ? a.wrong.map((t) => t.src) : [a.wrong[+e].src];
    a.extra = {
      ...P(),
      kind: "review",
      list: n,
    };
    J();
  }
  function _() {
    let e = x(),
      n = a.main.lv;
    l("#stars").textContent = oe();
    l("#count").hidden = !a.wrong.length;
    l("#count").textContent = a.wrong.length;
    l("#sound").innerHTML = a.sound ? h.audio : h.mute;
    l("#sound").setAttribute("aria-label", a.sound ? "关闭音效" : "开启音效");
    l("#name").innerHTML = a.extra ? "返回闯关" : `第 ${n + 1} 关 <i></i> ${N[n][0]}`;
    l("#levels").setAttribute(
      "aria-label",
      a.extra ? "返回闯关" : "第 " + (n + 1) + " 关 " + N[n][0] + "，选择关卡",
    );
    l("#progress").innerHTML =
      (a.extra
        ? "<strong>" + (e.kind === "own" ? "自己出题" : "错题重练") + "</strong>"
        : '<div class="tally">' +
          e.list
            .map((t, s) => `<i class="${s < e.earned.length ? "passed" : e.idx === s ? "active" : ""}"></i>`)
            .join("") +
          "</div>") +
      "<span>第 <b>" +
      (1 + e.idx) +
      "</b> / " +
      e.list.length +
      " 题</span>";
  }
  function Ce(e, n) {
    const t = (c) => "<span>" + c + "</span>",
      s = (c) =>
        n === 0
          ? `<button data-act="pick" data-value="${c}" class="sign s${c}" aria-label="先算${c ? "右" : "左"}边的${he[e.ops[c]]}法">${e.ops[c]}</button>`
          : t(e.ops[c]),
      o = e.nums.map((c, m) =>
        t(
          ((m === 0 && e.group === 1) || (m === 1 && e.group === 2) ? "(" : "") +
            c +
            ((m === 1 && e.group === 1) || (m === 2 && e.group === 2) ? ")" : ""),
        ),
      );
    let r = o[0] + s(0) + o[1] + s(1) + o[2];
    const i = `<span class="${n === 3 ? "okval" : "box"}">${n === 3 ? e.last : "?"}</span>`;
    n === 1 &&
      (r = e.first
        ? o[0] + s(0) + "<mark>" + o[1] + s(1) + o[2] + "</mark>"
        : "<mark>" + o[0] + s(0) + o[1] + "</mark>" + s(1) + o[2]);
    n === 2 &&
      (r = e.steps[1].map((c, m) => (m === (e.first ? 2 : 0) ? "<mark>" + c + "</mark>" : t(c))).join(""));
    const u =
        n === 2
          ? '<div class="note">' + e.text + "　→　" + e.parts[e.first] + " = " + e.value + "</div>"
          : "",
      k = n === 2 ? e.steps[1].join("").length : e.src.length;
    l("#equation").innerHTML =
      u +
      `<div class="formula${k >= 9 ? " long" : ""}" style="--chars:${k + 2 + (n === 0 ? 1 : 0) + (n === 3 ? String(e.last).length - 1 : 0)}">${r}<span>=</span>${i}</div>`;
  }
  function Se(e, n) {
    const t = n.phase;
    let s = [
      "先算哪一步？",
      "第一步的得数是多少？",
      "第二步的得数是多少？",
      n.bad || n.help ? "算对了，顺利到站！" : "完美到站！",
    ][t];
    l("#ask").innerHTML = t === 3 ? h.check + s + (n.bad || n.help || n.kind !== "main" ? "" : h.star) : s;
    const o = l("#choices");
    if (((o.className = ""), t === 0))
      ((o.innerHTML = e.parts
        .map((r, i) => f("pick", `<i>${"AB"[i]}</i><b>${r}</b>`, "option " + (i ? "orange" : "blue"), i))
        .join("")),
        e.parts[0] === e.parts[1] &&
          o.querySelectorAll("i").forEach((r, i) => (r.textContent = i ? "右" : "左")));
    else if (t === 3) {
      const r = n.idx === n.list.length - 1;
      o.innerHTML =
        `<div class="solution"><span>① ${e.steps[0].join(" ")} = ${e.value}</span><span>② ${e.steps[1].join(" ")} = ${e.last}</span></div>` +
        f(r ? "result" : "advance", (r ? (a.extra ? "完成练习" : "查看成绩") : "下一题") + h.next, "cta big");
    } else
      a.fill
        ? (o.innerHTML = `<button class="entry" data-act="pad">${e.steps[t - 1].join(" ")} = <b>${n.input || "填答案"}</b> ${h.pad}</button>`)
        : (o.innerHTML = n.answers
            .map((r, i) => f("answer", String(r), "option " + ["blue", "orange", "green"][i], r))
            .join(""));
  }
  function C() {
    const e = x(),
      n = V(),
      t = e.phase;
    _();
    const s = l("#rail"),
      o = Math.max(t - 1, 0);
    s.style.setProperty("--at", o * 50 + "%");
    s.dataset.pos = o;
    document.querySelectorAll(".node").forEach((r, i) => r.classList.toggle("on", i <= o));
    document.querySelectorAll(".stops span").forEach((r, i) => r.classList.toggle("on", i === o));
    l(".ticket").dataset.step = t;
    l("#clue").hidden = true;
    l("#clue").className = "";
    l("#foot [data-act=hint] span").textContent = t === 3 ? "看解析" : "看提示";
    l("#mode").innerHTML = a.fill ? h.refresh + "切换到选择模式" : h.pad + "切换到填空模式";
    l("#below").hidden = t === 3;
    Ce(n, t);
    Se(n, e);
    I();
    ce();
  }
  function ce() {
    for (const e of document.querySelectorAll(".formula,.option b,.solution span,.note")) {
      e.style.removeProperty("font-size");
      const n = e.clientWidth;
      e.scrollWidth > n &&
        n > 0 &&
        (e.style.fontSize = ((parseFloat(getComputedStyle(e).fontSize) * n) / e.scrollWidth) * 0.97 + "px");
    }
  }
  window.addEventListener("resize", ce);
  function U(e, n = false) {
    const t = l("#clue");
    t.hidden = false;
    t.className = n ? "oops" : "";
    t.textContent = e;
    t.getBoundingClientRect().bottom > innerHeight - 12 &&
      t.scrollIntoView({
        block: "nearest",
      });
  }
  function je() {
    const e = V(),
      n = x(),
      t = n.phase,
      s = t < 2 ? 0 : 1;
    if (t === 3) {
      U(e.rule + "先算 " + e.parts[e.first] + "，把得数 " + e.value + " 放回原式。");
      return;
    }
    const o = !l("#clue").hidden && l("#clue").textContent.startsWith("试试");
    let r =
      t === 0
        ? e.rule + " 先找" + (e.first ? "右边" : "左边") + "的“" + e.ops[e.first] + "”。"
        : o
          ? "这一步是 " + e.steps[s].join(" ") + " = " + (s ? e.last : e.value) + "，再自己算一遍吧。"
          : "试试这样算：" + te(e.steps[s]);
    U(r);
    n.help = true;
    I();
    L("hint");
  }
  function Ee(e, n, t) {
    e.bad = true;
    const s = a.wrong.find((r) => r.src === n.src);
    a.wrong = a.wrong.filter((r) => r !== s);
    a.wrong.unshift({
      src: n.src,
      where: e.phase,
      count: ((s == null ? undefined : s.count) || 0) + 1,
    });
    L("oops");
    const o =
      e.phase === 0
        ? n.rule + " 再选一次。"
        : (e.phase === 1 ? "先算 " : "再算 ") +
          n.steps[e.phase - 1].join(" ") +
          "，" +
          te(n.steps[e.phase - 1]);
    e.input = "";
    _();
    $ === "input"
      ? ((l("#padmsg").textContent = o),
        (l("#val").textContent = "?"),
        (l(".entry b").textContent = "填答案"))
      : (U(o, true),
        t == null || t.classList.add("err"),
        setTimeout(() => (t == null ? undefined : t.classList.remove("err")), 350));
    I();
  }
  function Te() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.body.animate) return;
    const e = l("#equation"),
      n = e.getBoundingClientRect();
    for (let t = 0; t < 16; t++) {
      const s = document.createElement("span");
      s.className = "burst";
      s.innerHTML = h.star;
      document.body.appendChild(s);
      s.style.left = n.left + n.width / 2 + "px";
      s.style.top = n.top + 25 + "px";
      const o = (2 * Math.PI * t) / 16,
        r = Math.min(n.width * 0.4, 195) * (0.6 + Math.random() * 0.4);
      s.animate(
        [
          {
            transform: "scale(.2)",
          },
          {
            opacity: 1,
            offset: 0.35,
          },
          {
            opacity: 0,
            transform: "translate(" + Math.cos(o) * r + "px," + (Math.sin(o) * r + 28) + "px) rotate(170deg)",
          },
        ],
        {
          duration: 650 + t * 15,
          fill: "forwards",
        },
      ).onfinish = () => s.remove();
    }
  }
  function W(e, n) {
    const t = x(),
      s = V(),
      o = t.phase;
    if (!(o > 2 || performance.now() < Q)) {
      if (e !== [s.first, s.value, s.last][o]) {
        Ee(t, s, n);
        return;
      }
      $ === "input" && T();
      Q = performance.now() + 240;
      t.phase++;
      t.input = "";
      o === 2
        ? (!t.bad && !t.help && (a.wrong = a.wrong.filter((r) => r.src !== s.src)),
          t.earned.push(+(!t.bad && !t.help)),
          a.extra ||
            ((a.best[t.lv] = Math.max(
              a.best[t.lv],
              t.earned.reduce((r, i) => r + i, 0),
            )),
            t.earned.length === 5 && (a.cleared[t.lv] = true)),
          L(t.idx === t.list.length - 1 ? "finish" : "win"))
        : (L(o === 0 ? "step" : "travel"), (t.answers = ge(s, o + 1)));
      C();
      o === 2 && Te();
      o < 2 && a.fill && D();
    }
  }
  function Be() {
    const e = x();
    e.phase !== 3 ||
      e.idx >= e.list.length - 1 ||
      (Object.assign(e, P(), {
        idx: e.idx + 1,
        earned: e.earned,
      }),
      C(),
      L("tap"));
  }
  function Ae() {
    const e = x(),
      n = e.earned.reduce((s, o) => s + o, 0),
      t = a.extra
        ? (e.kind === "own"
            ? f("write", "再出一题", "cta")
            : a.wrong.length
              ? f("book", "再看错题", "cta")
              : "") + f("resume", "返回闯关", "pale")
        : f("again", "再练一轮", "pale") +
          (e.lv < 11 ? f("next", "下一关 " + h.next, "cta") : f("levels", "选择关卡", "cta"));
    j(
      a.extra ? "练习完成" : N[e.lv][0] + " · 顺利到站",
      `<div class="summary">${h.star} 独立答对 ${n} / ${e.list.length} 题</div>` +
        (a.extra ? "" : "<p>每题独立答对得 1 颗星。已保存本关最好成绩。</p>") +
        '<div class="recap">' +
        e.list
          .map((s, o) => {
            let r = S(s);
            return `<div>${e.earned[o] ? h.star : h.check} <b>${r.text} = ${r.last}</b><small>${r.steps[0].join(" ")} = ${r.value}　→　${r.steps[1].join(" ")} = ${r.last}</small></div>`;
          })
          .join("") +
        '</div><div class="actions">' +
        t +
        "</div>",
    );
  }
  function D() {
    const e = x(),
      n = e.phase;
    if (!a.fill || (n !== 1 && n !== 2)) return;
    let t = V();
    j(
      "第" + (n === 1 ? "一" : "二") + "步 · 填得数",
      `<p class="context">原式　${t.text}</p><div class="padq">${t.steps[n - 1].join(" ")} ＝ <b id="val">${e.input || "?"}</b></div><div id="padmsg" role="status">${n === 1 ? t.rule : "第一步的得数是 " + t.value + "。"}</div>
 <div class="keyboard">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "退格", 0, "确定"].map((s) => f("key", s === "退格" ? h.del : s, s === "确定" ? "cta" : "", s)).join("")}</div>`,
      "input",
    );
    M.querySelector('[data-value="退格"]').setAttribute("aria-label", "退格");
  }
  function F(e) {
    const n = x();
    if (e === "确定") {
      if (!n.input) {
        l("#padmsg").textContent = "先填上得数吧。";
        return;
      }
      W(+n.input);
      return;
    }
    e === "退格"
      ? (n.input = n.input.slice(0, -1))
      : n.input.length < 4 && (n.input = (n.input + e).replace(/^0(\d)/, "$1"));
    l("#val").textContent = n.input || "?";
    l(".entry b").textContent = n.input || "填答案";
    I();
  }
  const He = {
    close: T,
    levels: () => Z(false),
    stars: () => Z(true),
    open: (e) => xe(+e),
    switch: (e) => O(+e),
    resume: ie,
    help: $e,
    hear: we,
    book: Me,
    review: Le,
    write: ye,
    type: be,
    try: le,
    pad: D,
    key: F,
    hint: je,
    mode() {
      a.fill = !a.fill;
      C();
      R(a.fill ? "填空模式 · 自己输入得数" : "选择模式 · 选择正确的得数");
      a.fill && (D(), $ === "input" && l("#toast").classList.remove("visible"));
    },
    sound() {
      a.sound = !a.sound;
      z.pause();
      X();
      _();
      I();
      a.sound && L("tap");
      R(a.sound ? "音效已开启" : "音效已关闭，仍可听玩法");
    },
    pick: (e, n) => W(+e, n),
    answer: (e, n) => W(+e, n),
    advance: Be,
    result: Ae,
    again: () => O(a.main.lv),
    next: () => O((a.main.lv + 1) % 12),
  };
  document.addEventListener("click", (e) => {
    if (e.target === E) {
      T();
      C();
      return;
    }
    const n = e.target.closest("button[data-act]");
    if (!n) return;
    let t = n.dataset.act;
    if (
      (t === "levels" && a.extra && E.hidden && (t = "resume"),
      t !== "hear" && X(),
      t === "close" && $ === "input")
    ) {
      T();
      C();
      return;
    }
    He[t](n.dataset.value, n);
  });
  document.addEventListener("keydown", (e) => {
    var n;
    if (!(e.ctrlKey || e.altKey || e.metaKey)) {
      if (!E.hidden) {
        if (e.key === "Escape") {
          T();
          C();
          return;
        }
        if (e.key === "Tab") {
          const t = M.querySelectorAll("button,input"),
            s = t[t.length - 1];
          (document.activeElement === (e.shiftKey ? t[0] : s) || document.activeElement === M) &&
            (e.preventDefault(), (e.shiftKey ? s : t[0]).focus());
          return;
        }
        $ === "manual" && e.key === "Enter" && e.target.id === "manual"
          ? (e.preventDefault(), le())
          : $ === "input" &&
            (/^\d$/.test(e.key) ||
              (["Backspace", "Enter"].includes(e.key) && e.target.tagName !== "BUTTON")) &&
            (e.preventDefault(), F(e.key === "Backspace" ? "退格" : e.key === "Enter" ? "确定" : e.key));
        return;
      }
      e.repeat ||
        (e.target.tagName === "BUTTON" && ["Enter", " "].includes(e.key)) ||
        (x().phase === 0 && /^[abAB12]$/.test(e.key)
          ? W(/^[aA1]$/.test(e.key) ? 0 : 1)
          : x().phase === 3 && e.key === "Enter"
            ? l("#choices button").click()
            : a.fill && /^\d$/.test(e.key)
              ? (D(), $ === "input" && F(e.key))
              : x().phase !== 0 &&
                /^[1-3]$/.test(e.key) &&
                ((n = document.querySelectorAll("#choices .option")[+e.key - 1]) == null || n.click()));
    }
  });
  C();
})();
