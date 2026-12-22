(() => {
  function ke(e, t, n, s = false) {
    function i(o) {
      for (let f = o.length - 1; f > 0; f--) {
        const y = Math.floor(Math.random() * (f + 1));
        [o[f], o[y]] = [o[y], o[f]];
      }
      return o;
    }
    const r = (o, f) =>
        Array.from(
          {
            length: f - o + 1,
          },
          (y, $) => o + $,
        ),
      l = () => i(r(0, 5)),
      q = (o, f, y, $) => {
        const A = f.map((w) => o + w).filter((w) => w >= y && w <= $);
        return i([o, ...i(A).slice(0, 2)]);
      };
    function m(o, f, y) {
      const $ = r(f + 1, 160 - (o - 1) * (y - 1)),
        A = [f, ...i($).slice(0, o - 1)].sort((E, N) => E - N),
        w = l(),
        L = A.map((E, N) => ({
          id: w[N],
          h: E + N * (y - 1),
        })),
        _ = L[0].id,
        we = L[o - 1].id;
      i(L);
      const Me = n ? 1 : -1,
        oe = L.slice(1).map((E, N) => (E.h - L[N].h) * Me);
      (oe.every((E) => E > 0) || oe.every((E) => E < 0)) && ([L[0], L[1]] = [L[1], L[0]]);
      return {
        kids: L,
        low: _,
        high: we,
      };
    }
    if (e === 0) {
      const o = s && (t === 4 ? [128, 108, 150, 118] : t === 5 ? [128, 112, 150, 121, 140] : null);
      return i(r(100, 120).filter((y) => !o || y !== Math.min(...o)))
        .slice(0, 5)
        .map((y, $) => ({
          type: "sort",
          kids:
            $ === 0 && o
              ? o.map((A, w) => ({
                  id: w,
                  h: A,
                }))
              : m(t, y, 5).kids,
          choices: [],
          answer: null,
        }));
    }
    if (e === 1) {
      const o = i(r(100, 120)),
        f = ["high", "low"].map(($, A) => {
          const w = m(4, o[A], 6);
          return {
            type: $,
            kids: w.kids,
            choices: [],
            answer: w[$],
          };
        }),
        y = i(r(5, 60))
          .slice(0, 3)
          .map(($) => {
            const A = 100 + Math.floor(Math.random() * (61 - $)),
              w = l(),
              L = i([
                {
                  id: w[0],
                  h: A,
                },
                {
                  id: w[1],
                  h: A + $,
                },
              ]),
              _ = q($, [-10, -5, -2, -1, 1, 2, 5, 10], 1, 60);
            return {
              type: "diff",
              kids: L,
              choices: _,
              answer: $,
            };
          });
      return f.concat(y);
    }
    const V = l();
    return i(r(101, 159).filter((o) => o % 5 !== 0))
      .slice(0, 5)
      .map((o, f) => ({
        type: "measure",
        kids: [
          {
            id: V[f],
            h: o,
          },
        ],
        choices: q(o, [-5, -2, -1, 1, 2, 5], 100, 160),
        answer: o,
      }));
  }
  const getById = (e) => document.getElementById(e),
    I = getById("board"),
    k = getById("pop"),
    xe = (e) => "./assets/" + e + ".webp",
    de = (e) => "./audio/" + e + ".mp3",
    Le = {
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14m0 3v.1",
      close: "M5 5l14 14M19 5 5 19",
      down: "M5 9l7 7 7-7",
      next: "M4 12h16m-6-7 7 7-7 7",
      check: "M4 12l5 5L20 6",
      lamp: "M9 18h6q0-2 2-4a7 7 0 1 0-10 0q2 2 2 4M10 21h4M10 14l2-2 2 2",
      pause: "M8 5v14m8-14v14",
      sort: "M3 19h18M5 15v-3M12 15V8M19 15V4",
      ruler: "M3 15L15 3l6 6L9 21zm3-3 3 3m0-6 2 2m1-5 3 3",
      swap: "M2 7l4-4 4 4M6 3v17m8-4 4 4 4-4m-4 4V3",
      undo: "M4 9h10q7 0 7 6t-7 6H9M9 4 4 9l5 5",
      group: "M2 20v-2q0-4 6-4t6 4v2M8 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M16 4a3.6 3.6 0 0 1 0 7m1 3q5 .5 5 5v1",
      hide: "M3 3l18 18M10 5q7-2 12 7l-2 3M5 6q-2 2-3 6 5 9 15 6M9 9a4 4 0 0 0 6 6",
      eye: "M2 12Q12-3 22 12 12 27 2 12zm7 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0",
      star: "M12 1l3.4 6.7L23 9l-5.5 5.3 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6L1 9l7.6-1.3Z",
      grip: "M9 6v.2M15 6v.2M9 12v.2M15 12v.2M9 18v.2M15 18v.2",
      hand: "M7.5 12V5a2 2 0 0 1 4 0v6-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.7 1.7 0 0 1 3.4 0v3q0 7-6 8h-4q-3 0-5-3l-4-6q-1-3 2-2l3 3z",
      again: "M3 4v6h6M3.5 10a9 9 0 1 1 .5 6",
      win: "M6 3h12v6a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 16v5M7 21h10",
    },
    c = (e) => `<svg class="ic ${e}" aria-hidden="true" viewBox="0 0 24 24"><path d="${Le[e]}"/></svg>`,
    p = (e, t, n = "", s = "") => `<button type="button" data-do="${e}" class="${n}" ${s}>${t}</button>`,
    R = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (n, s) => t(s),
      ).join("");
  const ee = (e, t) => p("play:" + e, c("sound"), "say", `title="${t}" aria-label="${t}"`),
    F = ["排排队", "比身高", "读尺子"],
    j = ["小宇", "朵朵", "小博", "青青", "乐乐", "安安"],
    le = "height.line.v1";
  let d = {
      stars: 0,
      sound: true,
      won: [0, 0, 0],
      best: [0, 0, 0],
    },
    J = true;
  try {
    let e = JSON.parse(localStorage.getItem(le));
    e &&
      [e.best, e.won].every(
        (t) => Array.isArray(t) && t.length === 3 && t.every((n) => Number.isSafeInteger(n) && n >= 0),
      ) &&
      Number.isSafeInteger(e.stars) &&
      e.stars >= 0 &&
      typeof e.sound == "boolean" &&
      (d = e);
  } catch {
    J = false;
  }
  function ue() {
    getById("score").textContent = d.stars;
    getById("record").classList.toggle("many", d.stars >= 100);
    getById("record").setAttribute("aria-label", "学习记录，已得 " + d.stars + " 颗星");
    getById("sound").innerHTML = c(d.sound ? "sound" : "mute");
    getById("sound").title = d.sound ? "关闭声音" : "开启声音";
    getById("sound").setAttribute("aria-label", getById("sound").title);
    getById("sound").setAttribute("aria-pressed", String(d.sound));
  }
  function te() {
    ue();
    try {
      localStorage.setItem(le, JSON.stringify(d));
      J = true;
    } catch {
      J = false;
    }
  }
  let re = 0;
  function pe(e) {
    clearTimeout(re);
    getById("tip").textContent = e;
    getById("tip").classList.add("on");
    re = setTimeout(() => getById("tip").classList.remove("on"), 1800);
  }
  const P = new Audio(),
    D = new Audio();
  let K = 0,
    T = null;
  function S() {
    if ((K++, (P.onended = P.onerror = null), P.pause(), D.pause(), T)) {
      T.classList.remove("playing");
      T.setAttribute("aria-label", T.title);
      const e = T.querySelector("svg");
      e && (e.outerHTML = c("sound"));
      T = null;
    }
  }
  function M(e = "tap") {
    d.sound && ((D.volume = 0.43), (D.src = de(e)), D.play().catch(() => {}));
  }
  function X(e, t = null) {
    const n = t && T === t;
    if ((S(), n || (t && !d.sound && ((d.sound = true), te()), !d.sound))) return;
    if (t) {
      T = t;
      t.classList.add("playing");
      t.setAttribute("aria-label", "停止朗读");
      const m = t.querySelector("svg");
      m && (m.outerHTML = c("pause"));
    }
    const s = [e].flat(),
      i = K;
    let r = 0;
    function l() {
      i === K && (S(), pe("播放失败，请再点一次。"));
    }
    function q() {
      if (i === K) {
        if (r >= s.length) {
          S();
          return;
        }
        P.onended = q;
        P.onerror = l;
        P.src = de(s[r++]);
        P.play().catch(l);
      }
    }
    q();
  }
  function heightTracks(centimeters) {
    if (centimeters < 100) return ["n" + centimeters, "cm"];
    const remainder = centimeters - 100;
    const tracks = ["h1"];
    if (remainder > 0 && remainder < 10) tracks.push("n0");
    // 115 厘米读作“一百、一、十五、厘米”，复用本活动的数字录音。
    if (remainder >= 10 && remainder < 20) tracks.push("n1");
    if (remainder) tracks.push("n" + remainder);
    return [...tracks, "cm"];
  }
  function fe() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const e = (t) => Math.floor(Math.random() * t);
    getById("confetti").innerHTML = R(
      24,
      () =>
        `<b style="left:${e(96)}%;--shift:${e(146) - 73}px;animation-delay:${e(310)}ms;background:${["#ffd338", "#47aafa", "#ef5679", "#6beaca", "#ff831d"][e(5)]}"></b>`,
    );
  }
  function ne(e, t) {
    S();
    C();
    k.innerHTML = `<div class="top"><h2 id="title">${e}</h2>${p("close", c("close"), "close", 'aria-label="关闭"')}</div>${t}`;
    document.body.classList.add("lock");
    k.showModal ? k.showModal() : (k.setAttribute("open", ""), document.body.classList.add("old"));
  }
  function Z() {
    S();
    k.close && k.open ? k.close() : k.removeAttribute("open");
    document.body.classList.remove("lock", "old");
    k.innerHTML = "";
  }
  const qe = {
    up: "按 <b>从矮到高</b> 排队",
    down: "按 <b>从高到矮</b> 排队",
    high: "谁的个子<b>最高</b>？",
    low: "谁的个子<b>最矮</b>？",
    diff: "身高相差<b>多少厘米</b>？",
    measure: "这位小朋友<b>有多高</b>？",
  };
  let v = 0,
    z = matchMedia("(max-width:600px)").matches ? 4 : 5,
    O = true,
    Y = true;
  const he = [null, null, null],
    a = () => he[v],
    u = () => a().qs[a().index],
    g = () => v === 0,
    G = () => (g() ? (O ? "up" : "down") : u().type),
    H = () => u().type === "high" || u().type === "low";
  function Q(e = false) {
    he[v] = {
      qs: ke(v, z, O, e),
      index: 0,
      points: 0,
      ended: false,
    };
    me();
  }
  function me() {
    Object.assign(a(), {
      picked: -1,
      history: [],
      won: false,
      failed: false,
      bad: [],
      msg: "",
      tone: "",
    });
  }
  function Ae() {
    const e = a(),
      t = g()
        ? p(
            "number",
            c("group") + z + " 人" + c("down"),
            "number",
            'aria-label="选择排队人数，当前 ' + z + ' 人"',
          )
        : p("hint", c("lamp") + "提示", "number", e.won ? "disabled" : "");
    return `<div class="toolbar">
  <div class="progress"><span>第 <strong>${e.index + 1}</strong> / 5 题</span><div>${R(5, (n) => '<i class="' + (n < e.index || (n === e.index && e.won) ? "done" : n === e.index ? "here" : "") + '"></i>')}</div></div>
  <h2>${ee(G(), "听题目")}<span>${qe[G()]}</span>${g() ? p("reverse", c("swap"), "flip", 'aria-label="切换排队方向" title="切换排队方向" ' + (e.won ? "disabled" : "")) : ""}</h2>
  ${t}
 </div>`;
  }
  function Ee() {
    return `<div class="scale" aria-hidden="true"><small>厘米</small>${R(17, (e) => `<div style="bottom:${(e / 16) * 100}%" class="tick ${e % 2 ? "minor" : ""}">${e % 2 ? "" : `<b>${e * 10}</b>`}</div>`)}</div>`;
  }
  function He(e) {
    const t = Math.floor(e / 10) * 10 - 5,
      n = (e - t) / 20;
    return `<div class="magnify" aria-label="放大的刻度，从${t}到${t + 20}厘米，每小格一厘米">
  <div class="lens">${R(21, (s) => `<div class="mark ${s % 5 ? "" : "bold"}" style="bottom:${s * 5}%">${s % 5 ? "" : `<b>${t + s}</b>`}</div>`)}</div>
  <i class="pin" style="bottom:${n * 100}%"></i>
  <b class="unit">每小格<br>1 厘米</b></div>
  <svg aria-hidden="true" class="guide" viewBox="0 0 100 100" preserveAspectRatio="none">
   <path d="M0 ${100 - e / 1.6}H54L100 ${100 - n * 100}" />
   <circle cx="54" cy="${100 - e / 1.6}" r="1.35"/></svg>`;
  }
  function ce() {
    return a().won || (g() || H() ? Y : v === 1);
  }
  function Te(e, t) {
    const n = u(),
      s = a(),
      i = g() || H(),
      r = s.bad.includes(e.id),
      l = e.id === s.picked,
      q = s.won && (g() || !H() || e.id === n.answer),
      m = e.h + " 厘米",
      V = t + 1 + "号，" + j[e.id] + (ce() ? "，" + m : "");
    let ie = ce()
      ? p(
          "cm:" + e.h,
          `<b>${e.h}</b><span>厘米</span>${c("sound")}`,
          "bubble",
          `aria-label="听${j[e.id]}的身高，${m}" title="听身高"`,
        )
      : "";
    return `<div class="pupil ${l ? "picked" : ""} ${r ? "markBad" : ""} ${q ? "good" : ""}" data-id="${e.id}" style="--idx:${t};--ht:${e.h / 1.6}%">
  <i class="shadow"></i>
  ${p("kid:" + e.id, `<img draggable="false" src="${xe("k" + e.id)}" alt=""><span class="name">${g() && !s.won ? c("grip") : q ? c("check") : ""}${j[e.id]}</span>`, "kid", `aria-label="${V}" aria-pressed="${l}" ${s.won || !i ? "disabled" : ""}`)}
  ${ie}</div>`;
  }
  function Ie() {
    const e = u();
    return `<div class="court n${e.kids.length}"><div id="ground">${Ee()}<div id="row" style="--n:${e.kids.length}">${e.kids.map(Te).join("")}</div>${v === 2 ? He(e.answer) : ""}</div></div>`;
  }
  function be() {
    const e = a(),
      t = u();
    return e.msg
      ? e.msg
      : e.picked >= 0
        ? "已选" + j[e.picked] + "，再点一人交换位置"
        : g()
          ? "拖动小朋友，或点两人交换位置"
          : H()
            ? "点选符合条件的小朋友"
            : t.type === "diff"
              ? "看一看身高，选出相差的厘米数"
              : "看右边放大的刻度，选出身高";
  }
  function Se() {
    const e = a(),
      t = u(),
      n = p(
        "show",
        c(Y ? "hide" : "eye") + (Y ? "隐藏身高" : "显示身高"),
        "minorBtn",
        'aria-pressed="' + Y + '"',
      ),
      s = e.won
        ? p("next", (e.index === 4 ? "看成绩" : "下一题") + c("next"), "primary")
        : g()
          ? p("check", c("check") + "检查队伍", "primary")
          : H()
            ? n
            : `<div class="choices">${t.choices.map((l) => p("answer:" + l, `<b>${l}</b> 厘米`, "option " + (e.bad.includes(l) ? "err" : ""))).join("")}</div>`,
      i =
        g() && !e.won
          ? `<div class="aux">${n}${p("undo", c("undo") + "撤销", "minorBtn", e.history.length ? "" : "disabled")}${p("hint", c("lamp") + "提示", "minorBtn")}</div>`
          : "",
      r =
        e.won && t.choices.length
          ? "result"
          : e.won
            ? "ok"
            : g()
              ? "move"
              : t.type === "diff"
                ? "minus"
                : v === 2
                  ? "scale"
                  : "near";
    return `<div class="footer ${e.won ? "passed" : ""} ${i ? "arrange" : ""}">
 <div class="note ${e.tone}" role="status">${c(e.won ? "check" : e.tone ? "lamp" : "hand")}<span>${be()}</span>${!e.won || t.choices.length ? ee(r, e.won ? "听答案" : "听讲解") : ""}</div>
 ${i}${s}</div>`;
  }
  function b() {
    const e = a();
    document.querySelectorAll("nav button").forEach((t, n) => t.setAttribute("aria-pressed", v === n));
    I.className = ["sortMode", "compareMode", "measureMode"][v] + (e.won ? " won" : "");
    e.ended
      ? (I.innerHTML = `<div class="finish">${c("win")}<h2>${F[v]}挑战完成！</h2>
   <div class="medals">${R(5, (t) => `<span class="${t < e.points ? "shine" : ""}">${c("star")}</span>`)}</div>
   <p>5 道题中，有 <b>${e.points}</b> 道一次答对</p>
   <p>${e.points === 5 ? "全部一次答对，真棒！" : "再试一轮，看看能不能多拿一颗星。"}</p>
   <div class="actions">${p("another", "去" + F[(v + 1) % 3], "minorBtn")}${p("restart", c("again") + "再来一轮", "primary")}</div></div>`)
      : ((I.innerHTML = Ae() + Ie() + Se()), (getById("live").textContent = be()));
  }
  function U(e) {
    C();
    v = e;
    a() || Q(e === 0);
    b();
  }
  function B() {
    Object.assign(a(), {
      bad: [],
      picked: -1,
      msg: "",
      tone: "",
    });
  }
  function W(e) {
    const t = a(),
      n = u();
    t.history.push(n.kids.slice());
    t.history.length > 50 && t.history.shift();
    n.kids = e;
    B();
    b();
    M("drop");
  }
  function ve(e) {
    const t = a(),
      n = u().kids;
    t.bad = [n[e - 1].id, n[e].id];
    const s = j[n[e - 1].id],
      i = j[n[e].id];
    t.msg = s + "和" + i + "的位置可以互换";
    t.tone = "oops";
  }
  function ge() {
    return u().kids.findIndex((t, n, s) => n > 0 && (O ? s[n - 1].h > t.h : s[n - 1].h < t.h));
  }
  function Be() {
    const e = a(),
      t = u();
    B();
    e.tone = "help";
    let n;
    if (g()) {
      const s = ge();
      s !== -1 ? (ve(s), (n = "again")) : (e.msg = "看起来排好了，点检查吧！");
    } else
      H()
        ? ((e.msg = "脚跟对齐，比较头顶的位置。"), (n = "near"))
        : t.type === "diff"
          ? ((e.msg = "用较高的身高减去较矮的身高。"), (n = "minus"))
          : ((e.msg = "从 " + Math.floor(t.answer / 10) * 10 + " 往上数，每小格 1 厘米。"), (n = "scale"));
    b();
    n && X(n);
  }
  function $e() {
    const e = a(),
      t = u();
    if ((B(), (e.won = true), (e.tone = "right"), e.failed || (d.stars++, e.points++), g()))
      e.msg = O ? "排对啦！从左到右越来越高。" : "排对啦！从左到右越来越矮。";
    else if (H()) {
      const n = t.kids.find((s) => s.id === t.answer);
      e.msg = j[n.id] + (t.type === "high" ? "最高" : "最矮") + "，身高 " + n.h + " 厘米。";
    } else if (t.type === "diff") {
      const [n, s] = t.kids.map((i) => i.h).sort((i, r) => r - i);
      e.msg = `${n} − ${s} = ${t.answer}（厘米）`;
    } else
      e.msg =
        "读对了！" + Math.floor(t.answer / 10) * 10 + " + " + (t.answer % 10) + " = " + t.answer + "（厘米）";
    e.index === 4 && (d.won[v]++, (d.best[v] = Math.max(d.best[v], e.points)));
    te();
    b();
    fe();
    X(g() ? "ok" : "win");
    M("bell");
  }
  function Ce() {
    const e = ge();
    if (e === -1) {
      $e();
      return;
    }
    B();
    a().failed = true;
    ve(e);
    b();
    X("again");
    M("no");
  }
  function ye(e) {
    const t = a(),
      n = u();
    if (e === n.answer) {
      $e();
      return;
    }
    t.failed = true;
    t.bad = [e];
    t.tone = "oops";
    t.msg = H()
      ? "再比一比，看看谁的头顶" + (n.type === "high" ? "最高" : "最低") + "。"
      : n.type === "diff"
        ? "再算一次，用大数减小数。"
        : "看准橙色的线，再数一遍小格。";
    b();
    X("try");
    M("no");
  }
  function Pe(e) {
    if (!g()) {
      H() && ye(e);
      return;
    }
    const t = a(),
      n = u().kids.slice(),
      s = t.picked;
    if (s === e || s === -1) (B(), (t.picked = s === e ? -1 : e), b(), M());
    else {
      const i = n.findIndex((l) => l.id === e),
        r = n.findIndex((l) => l.id === s);
      [n[i], n[r]] = [n[r], n[i]];
      W(n);
    }
  }
  function je() {
    const e = a();
    e.index === 4 ? ((e.ended = true), b(), fe(), X("end"), M("finish")) : (e.index++, me(), b(), M("drop"));
  }
  function Xe() {
    ne(
      "选择排队人数",
      `<div class="numbers">${R(4, (e) => p("count:" + (e + 3), c("group") + (e + 3) + " 人", "minorBtn", 'aria-pressed="' + (e + 3 === z) + '"'))}</div><p>更换人数会开启新一轮排队练习。已经得到的星星会保留。</p>`,
    );
  }
  function Ne() {
    ne(
      "怎么玩？",
      [
        [
          "排排队",
          "move",
          "拖动一人插到想去的位置，或依次点两人交换。点题目旁的双箭头，切换从矮到高或从高到矮。点人数可选 3 到 6 人。",
        ],
        ["比身高", "minus", "点出最高或最矮的小朋友，再试着算身高差。点头顶的数字可以听身高。"],
        ["读尺子", "scale", "看头顶的横线在右边放大尺上对准哪一格。每小格表示 1 厘米。"],
      ]
        .map(([t, n, s]) => `<h3>${t}${ee(n, "听讲解")}</h3><p>${s}</p>`)
        .join("") + p("close", "知道了", "primary wide"),
    );
  }
  function Ye() {
    ne(
      "学习记录",
      `<div class="earned">${c("star")}我收集了 <b>${d.stars}</b> 颗星</div>
 <p>每轮 5 题。第一次就答对可得一颗星，答错后可以继续练习。</p>
 ${F.map((e, t) => `<div class="stat"><b>${e}</b><span>完成 ${d.won[t]} 轮</span><span>最佳 ${d.best[t]} / 5</span></div>`).join("")}<p>${J ? "成绩保存在当前浏览器。" : "浏览器未开启本地存储，关闭后记录会消失。"}</p>${p("close", "继续练习", "primary wide")}`,
    );
  }
  function ze(e) {
    const [t, n] = e.dataset.do.split(":"),
      s = +n,
      i = a();
    if ((getById("tip").classList.remove("on"), t === "cm" || t === "play")) {
      X(t === "cm" ? heightTracks(s) : n === "result" ? heightTracks(u().answer) : n, e);
      return;
    }
    switch ((S(), t)) {
      case "record":
        Ye();
        break;
      case "sound":
        d.sound = !d.sound;
        te();
        M();
        pe(d.sound ? "声音已打开" : "声音已关闭");
        break;
      case "help":
        Ne();
        break;
      case "close":
        Z();
        break;
      case "tab":
        U(s);
        M();
        break;
      case "reverse":
        O = !O;
        B();
        b();
        X(G());
        break;
      case "number":
        Xe();
        break;
      case "count":
        Z();
        z !== s && ((z = s), Q(), b(), M());
        break;
      case "show":
        Y = !Y;
        b();
        M();
        break;
      case "check":
        Ce();
        break;
      case "kid":
        Pe(s);
        break;
      case "answer":
        ye(s);
        break;
      case "hint":
        Be();
        break;
      case "undo":
        i.history.length && ((u().kids = i.history.pop()), B(), b(), M("undo"));
        break;
      case "next":
        je();
        break;
      case "restart":
        Q();
        b();
        M();
        break;
      case "another":
        U((v + 1) % 3);
        a().ended && (Q(), b());
        M();
        break;
    }
  }
  let x = null,
    se = 0;
  function C() {
    if (!x) return;
    const e = x;
    x = null;
    e.row.classList.remove("moving");
    e.person.classList.remove("float");
    e.person.style.removeProperty("transform");
    e.items.forEach((t, n) => t.style.setProperty("--idx", n));
    e.hit.hasPointerCapture(e.pointer) && e.hit.releasePointerCapture(e.pointer);
  }
  I.addEventListener("pointerdown", (e) => {
    if (!g() || a().won || e.button !== 0 || x || !e.isPrimary) return;
    const t = e.target.closest(".kid");
    if (!t || t.disabled) return;
    se = 0;
    const n = getById("row"),
      s = t.parentNode,
      i = Array.from(n.children),
      r = i.indexOf(s);
    x = {
      hit: t,
      person: s,
      row: n,
      items: i,
      i: r,
      to: r,
      x: e.clientX,
      y: e.clientY,
      box: n.getBoundingClientRect(),
      pointer: e.pointerId,
      active: false,
    };
    t.setPointerCapture(e.pointerId);
  });
  I.addEventListener(
    "touchmove",
    (e) => {
      x && e.cancelable && e.preventDefault();
    },
    {
      passive: false,
    },
  );
  I.addEventListener("pointermove", (e) => {
    const t = x;
    if (!t || e.pointerId !== t.pointer) return;
    const n = e.clientX - t.x,
      s = e.clientY - t.y,
      i = t.box;
    if (!t.active) {
      if (Math.abs(n) < 7) return;
      t.active = true;
      t.row.classList.add("moving");
      t.person.classList.add("float");
      S();
    }
    const r = t.items.length,
      l = Math.max(0, Math.min(r - 1, Math.floor(((e.clientX - i.left) / i.width) * r)));
    t.to = l;
    t.person.style.transform = `translate(${Math.max((-t.i * i.width) / r, Math.min(((r - 1 - t.i) * i.width) / r, n))}px, ${Math.min(2, Math.max(-24, s - 10))}px)`;
    t.items.forEach((q, m) => {
      const V = m < t.i && m >= l ? m + 1 : m > t.i && m <= l ? m - 1 : m;
      q.style.setProperty("--idx", V);
    });
  });
  I.addEventListener("pointerup", (e) => {
    const t = x;
    if (!t || e.pointerId !== t.pointer || (C(), !t.active)) return;
    se = performance.now() + 320;
    const n = t.box;
    if (
      t.to === t.i ||
      e.clientY < n.top - 65 ||
      e.clientY > n.bottom + 80 ||
      e.clientX < n.left - 55 ||
      e.clientX > n.right + 55
    )
      return;
    const s = u().kids.slice();
    if ((s.splice(t.to, 0, s.splice(t.i, 1)[0]), e.pointerType === "touch")) {
      const i = u();
      setTimeout(() => {
        !a().ended && i === u() && !a().won && W(s);
      }, 0);
    } else W(s);
  });
  for (const e of ["pointercancel", "lostpointercapture"])
    I.addEventListener(e, (t) => {
      (x == null ? undefined : x.pointer) === t.pointerId && C();
    });
  window.addEventListener("blur", C);
  window.addEventListener("resize", C);
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-do]");
    !t || t.disabled || x || (e.detail && performance.now() < se && t.classList.contains("kid")) || ze(t);
  });
  document.addEventListener("keydown", (e) => {
    e.key === "Escape" && !k.hasAttribute("open") && (x ? C() : a().picked !== -1 && (B(), b()));
  });
  k.addEventListener("cancel", (e) => {
    e.preventDefault();
    Z();
  });
  k.addEventListener("click", (e) => {
    if (e.target !== k) return;
    const t = k.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && Z();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (C(), S());
  });
  document.querySelectorAll("[data-icon]").forEach((e) => (e.outerHTML = c(e.dataset.icon)));
  ue();
  U(0);
})();
