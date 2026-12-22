(() => {
  const lt = {},
    s = (e) => document.querySelector(e),
    k = (e) => Array.from(document.querySelectorAll(e)),
    _ = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, a) => a,
      ),
    Ae = (e) => lt[e] || "./" + e,
    he = (e, t = "") => `<img alt="" class="${t}" src="${Ae("images/" + e + ".webp")}" draggable="false">`,
    Je = ["彩灯循环", "日历推算", "生肖轮回"],
    ct = ["找颜色", "数一数", "接着排"],
    le = ["红", "黄", "蓝", "绿", "紫", "橙"],
    ie = Array.from("一二三四五六日"),
    W = Array.from("鼠牛虎兔龙蛇马羊猴鸡狗猪"),
    dt = {
      play: '<path fill="currentColor" d="M6 4.5v15q0 1.6 1.6.6l12-7.2q1.3-.9 0-1.8l-12-7.2Q6 3 6 4.5Z"/>',
      pause:
        '<rect x="5" y="3" width="5" height="18" rx="2" fill="currentColor" stroke="none"/><rect x="14" y="3" width="5" height="18" rx="2" fill="currentColor" stroke="none"/>',
      stop: '<path d="M6 6h12v12H6z" fill="currentColor"/>',
      audio: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9q2.6 3 0 6m3-9q5 6 0 12"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m-5 0 5-5"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      left: '<path d="m15 5-7 7 7 7"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      swap: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
      shuffle: '<path d="M3 6h2c5 0 7 12 12 12h4m-3-3 3 3-3 3M3 18h2q2.2 0 4-3m5-6q1-3 4-3h3m-3-3 3 3-3 3"/>',
      reload: '<path d="M4 9a8.5 8.5 0 1 1 .6 7M4 4v6h6"/>',
      pen: '<path d="M4 15 16 3a1.5 1.5 0 0 1 2 0l3 3a1.5 1.5 0 0 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
      find: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
      music:
        '<path d="M9 17V6l12-3v11M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3" ry="2.6" fill="currentColor"/><ellipse cx="18" cy="14.5" rx="3" ry="2.6" fill="currentColor"/>',
      hint: '<path fill="#ffdb48" stroke="#b3690d" stroke-width="1.7" d="M9 17c0-4-4-4.5-4-9a7 7 0 0 1 14 0c0 4.5-4 5-4 9z"/><path stroke="white" d="M8 8q.3-2 2-3"/><path stroke="#86552b" d="M9 19.5h6M11 22h2"/>',
      erase: '<path d="M9 5H21V19H9L2 12Z M12 9l6 6m0-6-6 6"/>',
    },
    d = (e) =>
      `<svg class="icon ${e}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linejoin="round" stroke-linecap="round">${dt[e]}</svg>`,
    l = (e, t, a = "", i = "", c = "") =>
      `<button type="button" data-do="${e}" data-v="${i}" class="${a}" ${c}>${t}</button>`,
    I = (e, t) => ((e % t) + t) % t,
    ye = (e, t) => e + Math.floor(Math.random() * (t - e + 1)),
    ut = (e, t, a) => {
      let i = ye(e, t);
      i === a && (i = i === t ? e : i + 1);
      return i;
    },
    ft = 864e5,
    Fe = (e) => Date.parse(e + "T00:00:00Z"),
    ge = (e, t) => new Date(Fe(e) + t * ft),
    Se = (e) => e.toISOString().slice(0, 10),
    se = (e) => I(e.getUTCDay() - 1, 7),
    qe = (e) => `${e.getUTCFullYear()}年${e.getUTCMonth() + 1}月${e.getUTCDate()}日`,
    R = (e) => I(e - 2020, 12),
    Ke = "lightloop.local.1";
  let o = {
    wins: [0, 0, 0],
    attempts: [0, 0, 0],
    best: 0,
    voice: true,
    awarded: [],
    pattern: [0, 1, 2, 3],
    mistakes: [],
  };
  var Pe, Ie;
  try {
    const e = JSON.parse(localStorage.getItem(Ke));
    ((Pe = e == null ? undefined : e.wins) == null ? undefined : Pe.length) === 3 &&
      ((Ie = e == null ? undefined : e.pattern) == null ? undefined : Ie.length) >= 2 &&
      Object.assign(o, e);
  } catch {}
  function Be() {
    try {
      localStorage.setItem(Ke, JSON.stringify(o));
    } catch {}
  }
  const $e = () => o.wins.reduce((e, t) => e + t, 0);
  let n = 0,
    r = 0,
    u = o.pattern.slice(),
    H = 0;
  const Ue = new Date(),
    De = Se(new Date(Ue.getTime() - Ue.getTimezoneOffset() * 6e4));
  let x = De < "1900-01-01" || De > "2099-12-31" ? "2026-12-14" : De,
    m = Number(x.slice(0, 4)),
    S = [1, 1, 1],
    T = [37, 23, 17],
    v = 0,
    z = 20,
    ce = 0,
    F = 0,
    V = false,
    re = false,
    Me = false,
    C = [],
    Qe = [],
    ne = false,
    h = -1;
  const Ze = () => n > 0 || r !== 2,
    X = () => (n === 0 && r === 2 ? z : T[n]),
    Re = () => (!n && r === 2 ? z - 20 : H * 20),
    pt = () => [u.length, 7, 12][n],
    we = () => Array.from(new Set(u)),
    oe = (e) => u[I(e - 1, u.length)],
    j = (e) => le[e] + "灯",
    ue = (e, t) => (e === 0 ? j(t) : e === 1 ? "星期" + ie[t] : W[t] + "年"),
    mt = (e, t) => "ldz"[e] + t;
  function ht(e, t, a, i, c, f, $) {
    const w = e === 0 ? a.length : e === 1 ? 7 : 12,
      L = Math.floor(i / w),
      p = i % w,
      D = p || w;
    if (e === 0) {
      const M = a.filter((O) => O === c).length,
        N = a.slice(0, p).filter((O) => O === c).length,
        ee = t === 0 ? a[D - 1] : t === 1 ? M * L + N : _(3).map((O) => a[(i + O) % w]);
      return {
        q: L,
        r: p,
        pos: D,
        per: M,
        more: N,
        result: ee,
      };
    }
    const b = e === 1 ? se(ge($, 0)) : R($);
    return {
      q: L,
      r: p,
      start: b,
      result: I(b + f * p, w),
    };
  }
  const pe = () => ht(n, r, u, X(), v, S[n], n === 1 ? x : m),
    Ve = () => ({
      mode: n,
      kind: n ? 0 : r,
      pattern: n ? null : u.slice(),
      amount: X(),
      dir: S[n],
      color: n || r !== 1 ? null : v,
      anchor: n === 1 ? x : n === 2 ? m : null,
    }),
    be = (e) => JSON.stringify(e),
    Ye = () => be(Ve()),
    ze = () => ge(x, S[n] * X());
  function gt(e) {
    return e.mode === 0
      ? "每组" +
          e.pattern.map((t) => le[t]).join("") +
          " · " +
          [`第${e.amount}盏`, `前${e.amount}盏有几盏${j(e.color)}`, `第${e.amount}盏后接三盏`][e.kind]
      : e.anchor +
          (e.mode === 1 ? "" : "年") +
          " · " +
          e.amount +
          (e.mode === 1 ? "天" : "年") +
          (e.dir === 1 ? "后" : "前");
  }
  function vt(e) {
    n = e.mode;
    r = e.kind;
    n || ((u = e.pattern.slice()), (v = e.color ?? u[0]));
    n === 1 && (x = e.anchor);
    n === 2 && (m = e.anchor);
    S[n] = e.dir;
    n === 0 && r === 2 ? (z = e.amount) : ((T[n] = e.amount), (z = 20));
    E();
  }
  const Te = s("#display"),
    $t = s(".quiz"),
    bt = s("nav"),
    ae = s("article"),
    G = s("#overlay"),
    q = s("#reader"),
    Y = s("#fx");
  let de = 0,
    je = 0,
    Ge = 0,
    te = null,
    _e = 0,
    ke = null,
    K = [],
    U = 0,
    kt = "",
    Q = 1;
  function me(e) {
    const t = s("output");
    clearTimeout(je);
    t.textContent = e;
    je = setTimeout(() => (t.textContent = ""), 2e3);
  }
  function A(e) {
    o.voice && (Y.pause(), (Y.src = Ae("audio/" + e + ".mp3")), (Y.volume = 0.46), Y.play().catch(() => {}));
  }
  function P() {
    de++;
    clearTimeout(Ge);
    q.onended = q.onerror = null;
    q.pause();
    k(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  function B(e, t, a = false) {
    if ((P(), !o.voice && !a)) return;
    const i = de;
    e = [].concat(e);
    t == null || t.classList.add("speaking");
    function c() {
      if (i !== de) return;
      if (!e.length) {
        P();
        return;
      }
      q.onended = q.onerror = null;
      q.src = Ae("audio/" + e.shift() + ".mp3");
      const f = () => {
        de === i && (P(), me("请再点一次小喇叭"));
      };
      q.onended = () => {
        i === de && (Ge = setTimeout(c, 65));
      };
      q.onerror = f;
      q.play().catch(f);
    }
    c();
  }
  function We() {
    const e = s("[data-do=mute]");
    e.innerHTML = d(o.voice ? "audio" : "mute");
    e.setAttribute("aria-label", o.voice ? "关闭声音" : "打开声音");
    e.setAttribute("aria-pressed", o.voice);
  }
  const Z = (e) => `<i class="bead c${e}" aria-hidden="true"></i>`,
    Ne = (e, t) => (e === t ? " current" : ""),
    yt =
      '<svg class="wire" viewBox="0 0 500 24" preserveAspectRatio="none" aria-hidden="true"><path d="M-2 0Q250 36 502 0" stroke="#100f42" stroke-width="5.6" fill="none"/><path d="M-2 0Q250 36 502 0" stroke="#7774b6" stroke-width="2" fill="none"/></svg>';
  function wt(e, t) {
    return `<button type="button" class="lamp c${t}${h === e ? " selected" : ""}" data-do="bulb" data-v="${e}" aria-label="第${e}盏，${j(t)}"><span class="socket"></span><span class="orb"><b class="digits d${String(e).length}">${e}</b></span></button>`;
  }
  function Lt() {
    let e = "";
    for (let t = 0; t < 4; t++) {
      e += '<div class="strand">' + yt;
      for (let a = 1; a <= 5; a++) {
        const i = Re() + t * 5 + a;
        e += wt(i, oe(i));
      }
      e += "</div>";
    }
    return `<div class="strands">${e}</div>`;
  }
  function Mt() {
    const e = h > 0 ? Se(ze()) : x,
      t = new Date(Fe(e)),
      a = t.getUTCFullYear(),
      i = t.getUTCMonth(),
      c = new Date(Date.UTC(a, i, 1)),
      f = new Date(Date.UTC(a, i + 1, 0)),
      $ = se(c),
      w = f.getUTCDate();
    let L = ie
      .map((p, D) => l("week", p, "wk" + (D > 4 ? " weekend" : ""), D, 'aria-label="点读星期' + p + '"'))
      .join("");
    for (let p = 0; p < $; p++) L += "<i></i>";
    for (let p = 1; p <= w; p++) {
      let D = new Date(Date.UTC(a, i, p)),
        b = Se(D),
        M = se(D);
      L += l(
        "day",
        p,
        "day" +
          (b === x ? " baseDay" : "") +
          (h > 0 && b === e ? " destDay" : "") +
          (M > 4 ? " weekend" : ""),
        b,
        `aria-label="${qe(D)}，星期${ie[M]}"`,
      );
    }
    return `<div class="calBox"><div class="calTitle"><strong>${a} 年 ${i + 1} 月</strong>${h > 0 ? l("origin", d("reload") + "回到起点", "slim") : "<span>点日期，设置起点</span>"}</div><div class="month">${L}</div></div>`;
  }
  function Xe() {
    return `<div class="zoo">${W.map((e, t) => l("pet", he(t) + `<b>${e}</b>`, "pet" + (t === R(m) ? " basePet" : "") + (h === t ? " destPet" : ""), t, `aria-label="${e}"`)).join("")}</div>`;
  }
  function Tt() {
    return n
      ? n === 1
        ? `<label>起点日期 <input id="baseDay" type="date" min="1900-01-01" max="2099-12-31" value="${x}"></label><span class="anchor">星期${ie[se(ge(x, 0))]}</span>`
        : `<label>起点年份 <input id="baseYear" type="text" inputmode="numeric" maxlength="10" value="${m}" aria-label="起点年份"> 年</label><span class="anchor">${he(R(m))}${W[R(m)]}年</span>`
      : `<div class="period"><b>每组灯数</b><div class="segments">${[2, 3, 4, 5, 6].map((e) => l("period", e, Ne(e, u.length), e, 'aria-pressed="' + (u.length === e) + '"')).join("")}</div></div>${l("edit", d("pen") + "改灯序", "edit")}`;
  }
  function J() {
    s("#settings").innerHTML = Tt();
    Te.innerHTML = [Lt, Mt, Xe][n]();
    const e = l("play", d("play") + (n ? "顺序演示" : "彩灯演示"), "playBtn");
    s("#controls").innerHTML =
      e +
      l("speed", Q === 1 ? "1× 速度" : Q === 2 ? "2× 速度" : "0.5× 速度", "speedBtn") +
      l(
        "locate",
        d(!n && H ? "reload" : "find") +
          (!n && H ? "回到开头" : n ? (n === 1 ? "找这一天" : "找这一年") : "找这盏灯"),
        "findBtn",
      );
    n === 0 && r === 1 && (s("#controls [data-do=locate]").innerHTML = d("find") + "查看分组");
    n === 0 && r === 2 && (s("#controls [data-do=locate]").innerHTML = d("hint") + "看规律");
  }
  function g(e = true) {
    clearTimeout(_e);
    te = null;
    Te.classList.remove("running");
    k(".lit").forEach((a) => a.classList.remove("lit"));
    const t = s("[data-do=play]");
    t && (t.classList.remove("playing"), (t.innerHTML = d("play") + (n ? "顺序演示" : "彩灯演示")));
    e && P();
  }
  function xt() {
    if (te) {
      g();
      return;
    }
    g();
    P();
    Y.pause();
    (H || h !== -1 || s(".lamp.selected") || s(".lamp.marked")) && ((h = -1), (H = 0), J());
    const e = s("[data-do=play]");
    e.innerHTML = d("stop") + "停止演示";
    e.classList.add("playing");
    Te.classList.add("running");
    const t = n === 0 ? 20 : n === 1 ? 7 : 12;
    te = {
      index: 0,
    };
    function a() {
      if (!te) return;
      if (te.index === t) {
        g();
        return;
      }
      const i = te.index++,
        c = n === 0 ? oe(Re() + i + 1) : n === 1 ? I(se(ge(x, 0)) + i * S[1], 7) : I(R(m) + i * S[2], 12),
        f = n === 0 ? k(".lamp")[i] : n === 1 ? k(".wk")[c] : k(".pet")[c];
      k(".lit").forEach(($) => $.classList.remove("lit"));
      f == null || f.classList.add("lit");
      A("note" + (c % 6));
      _e = setTimeout(a, Math.max(300, (n === 0 ? 500 : 700) / Q));
    }
    a();
  }
  function Ct() {
    if (!Ce()) return;
    if ((g(), !n && r > 0)) {
      ot();
      return;
    }
    if (!n && H) {
      H = 0;
      h = -1;
      J();
      V || y();
      return;
    }
    const e = pe();
    h = n === 0 ? T[0] : n === 1 ? 1 : e.result;
    n || (H = Math.floor((T[0] - 1) / 20));
    J();
    const t = n === 0 ? "第 " + T[0] + " 盏" : n === 1 ? qe(ze()) : m + S[2] * X() + " 年";
    y(`${t} · ${ue(n, e.result)}`, "info");
    re = true;
    B(mt(n, e.result));
  }
  function Ht(e, t) {
    g();
    h = -1;
    k(".lamp.selected").forEach((c) => c.classList.remove("selected"));
    t.classList.add("selected");
    const a = oe(e),
      i = I(e - 1, u.length) + 1;
    y(`第 ${e} 盏是${j(a)}，在组内排第 ${i}。`, "info");
    A("note" + a);
    B("l" + a);
  }
  function Dt(e) {
    if (e < "1900-01-01" || e > "2099-12-31") {
      me("起点可选 1900 至 2099 年");
      return;
    }
    x = e;
    E();
    B("d" + se(ge(e, 0)));
  }
  function Et(e) {
    if (e === u.length) return;
    const t = u.slice(0, e);
    for (let a of _(6)) {
      if (t.length === e) break;
      t.includes(a) || t.push(a);
    }
    et(t);
  }
  function et(e) {
    z = 20;
    u = e.slice();
    o.pattern = u.slice();
    Be();
    u.includes(v) || (v = u[0]);
    E();
  }
  function ve(e = true) {
    e && ((K = u.slice()), (U = 0));
    He(
      "自编灯序",
      `<p>先选位置，再点颜色。可以重复选同一种颜色。</p><div class="draft">${K.map((t, a) => l("spot", Z(t) + "<span>" + (a + 1) + "</span>", Ne(a, U), a, 'aria-label="第' + (a + 1) + "盏，" + j(t) + '" aria-pressed="' + (a === U) + '"')).join("")}</div>
 <div class="palette">${le.map((t, a) => l("paint", Z(a) + t + "色", "c" + a, a)).join("")}</div>
 <div class="btns">${l("default", "恢复默认", "ghost") + l("apply", "用这组灯", "primary")}</div>`,
      "editor",
    );
  }
  const Le = () => (n === 2 ? Math.min(999, S[2] === 1 ? 9999 - m : m - 1) : 9999),
    Ee = () =>
      `<input id="number" aria-label="${["灯号或灯数", "间隔天数", "间隔年数"][n]}" inputmode="numeric" type="text" pattern="[0-9]*" maxlength="10" enterkeyhint="done" value="${X()}" autocomplete="off">`;
  function St() {
    let e = "";
    if (!n)
      (r === 0 && (e = `第 ${Ee()} 盏灯是什么颜色？`),
        r === 1 && (e = `前 ${Ee()} 盏中有几盏${l("target", j(v) + d("down"), "colorPick c" + v)}？`),
        r === 2 && (e = `第 ${z} 盏后面是哪三盏？`));
    else {
      const t = n === 1 ? "天" : "年";
      e = `${Ee()} ${l("dir", t + (S[n] === 1 ? "后" : "前") + d("swap"), "direction")}是${n === 1 ? "星期几" : "什么生肖"}？`;
    }
    return `<div class="ask">${e}</div>`;
  }
  function jt() {
    const e = s("#kind");
    e.innerHTML = n
      ? `<b>${n === 1 ? "每 7 天一周" : "每 12 年一轮"}</b>${l("ask", d("audio") + "听题", "speakBtn")}`
      : ct.map((a, i) => l("kind", a, Ne(i, r), i, 'aria-pressed="' + (i === r) + '"')).join("");
    s("#prompt").innerHTML = St();
    let t = "";
    if (n)
      n === 1
        ? (t = `<div class="weekPicks">${ie.map((a, i) => l("answer", "周" + a, "pick", i, 'aria-label="星期' + a + '"')).join("")}</div>`)
        : (t = `<div class="zooPicks">${W.map((a, i) => l("answer", a, "pick", i)).join("")}</div>`);
    else {
      const a = we()
        .slice()
        .sort((i, c) => i - c);
      r !== 1
        ? (r === 2 && (t = '<div id="tray"></div>'),
          (t += `<div class="choices k${a.length}">${a.map((i) => l("answer", Z(i) + `<b>${le[i]}色</b>`, "pick c" + i, i)).join("")}</div>`))
        : (t = `<form id="countForm"><label>一共有 <input aria-label="输入答案" type="text" id="count" inputmode="numeric" maxlength="10" placeholder="?" autocomplete="off"> 盏</label>${l("count", "提交答案", "primary")}</form>`);
    }
    s("#entry").innerHTML = t;
    !n && r === 2 && xe();
    y();
    Oe();
  }
  function xe() {
    s("#tray").innerHTML =
      _(3)
        .map((e) => `<span>${e < C.length ? Z(C[e]) : "?"}</span>`)
        .join("") + l("undo", d("erase"), "undo", "", 'aria-label="撤回一个颜色"');
  }
  function y(e = "", t = "") {
    const a = s("#feedback");
    if (((a.className = t), e)) a.innerHTML = e;
    else if (n === 0) {
      const i = r === 2 ? "依次点出三盏灯" : r === 1 ? "点颜色名可切换目标" : "点击数字可改灯号";
      a.innerHTML = l("ask", d("audio") + (r ? "听灯序" : "听题"), "speakBtn") + "<span>" + i + "</span>";
    } else a.textContent = n === 1 ? "起点当天不算第 1 天" : "按生肖年份计算，起点年不计入";
  }
  function Oe() {
    s("#actions").innerHTML =
      l("hint", d("hint") + "看解析", "pale") +
      l("next", V ? "下一题" + d("right") : d("shuffle") + "换一题", "primary");
  }
  function tt() {
    V = false;
    Me = false;
    re = false;
    F = 0;
    ne = false;
    Qe = [];
    C = [];
    k("#entry .pick").forEach((e) => {
      e.disabled = false;
      e.classList.remove("error", "rightAnswer");
    });
    k("#entry button").forEach((e) => (e.disabled = false));
    s("#count") && ((s("#count").value = ""), (s("#count").disabled = false));
    k(".lamp.marked").forEach((e) => e.classList.remove("marked"));
    s("#tray") && xe();
    y();
    Oe();
  }
  function nt(e) {
    g();
    (H || h !== -1 || s(".lamp.selected")) && ((H = 0), (h = -1), J());
    tt();
    return !/^\d{1,4}$/.test(e) || +e < 1 || +e > Le()
      ? ((Me = true), y("请输入 1 到 " + Le() + " 的整数。", "neg"), false)
      : (e !== String(T[n]) && (T[n] = +e), true);
  }
  function Ce() {
    if (!Ze()) return true;
    let e = s("#number").value.trim();
    return !/^\d{1,4}$/.test(e) || +e < 1 || +e > Le()
      ? (y("请输入 1 到 " + Le() + " 的整数。", "neg"), s("#number").focus(), false)
      : ((+e !== T[n] || Me) && nt(e), (s("#number").value = T[n]), true);
  }
  function E() {
    u.includes(v) || (v = u[0]);
    g();
    Y.pause();
    H = 0;
    h = -1;
    V = false;
    Me = false;
    re = false;
    F = 0;
    ne = false;
    Qe = [];
    C = [];
    document.body.dataset.mode = n;
    document.body.dataset.kind = r;
    k("nav button").forEach((e, t) => e.setAttribute("aria-pressed", t === n));
    J();
    jt();
    at();
  }
  function at() {
    s("#score").textContent = $e() > 99 ? "99+" : $e();
    s("[data-do=awards]").setAttribute(
      "aria-label",
      "我的星星，共 " + $e() + " 颗，待练 " + o.mistakes.length + " 题",
    );
    s("[data-do=awards]").classList.toggle("pending", !!o.mistakes.length);
  }
  function At() {
    const e = Ye();
    if (!n && r === 2) {
      const t = _(181)
          .map((c) => c + 20)
          .filter((c) => c !== z),
        a = t.filter((c) => oe(c + 1) !== oe(z + 1)),
        i = a.length ? a : t;
      z = i[ye(0, i.length - 1)];
    } else
      (n === 0 && r === 1 && (v = we()[ye(0, we().length - 1)]),
        (T[n] = ut(1, n === 2 ? 96 : n === 1 ? 180 : 200, T[n])));
    e === Ye() && Ze() && T[n]++;
    E();
    A("tap");
  }
  function qt() {
    const e = pe();
    return !n && r === 1
      ? e.result + " 盏" + j(v)
      : !n && r === 2
        ? e.result.map((t) => le[t]).join("、")
        : ue(n, e.result);
  }
  function it(e, t) {
    if (V || !Ce()) return;
    if ((g(), n === 0 && r === 2)) {
      if ((C.length === 3 && (C = []), C.push(e), xe(), A("note" + e), C.length < 3)) {
        y("再输入 " + (3 - C.length) + " 个颜色。", "info");
        return;
      }
      e = C.slice();
    }
    const a = JSON.stringify(e) === JSON.stringify(pe().result),
      i = Ve(),
      c = be(i);
    if ((F || o.attempts[n]++, F++, a)) {
      V = true;
      ne = !re && !o.awarded.includes(c) && F === 1;
      ne &&
        (o.wins[n]++,
        o.awarded.push(c),
        ce++,
        (o.best = Math.max(o.best, ce)),
        o.awarded.length > 1e3 && o.awarded.shift());
      !re && F === 1 && (o.mistakes = o.mistakes.filter(($) => be($) !== c));
      y(d("check") + " 答对了！" + qt() + (ne ? "　＋1 星" : ""), "pos");
      t && !(n === 0 && r === 2) && t.classList.add("rightAnswer");
      k("#entry button").forEach(($) => ($.disabled = true));
      s("#count") && (s("#count").disabled = true);
      !n && r === 0 && ((h = T[0]), (H = Math.floor((h - 1) / 20)), J());
      n && ((h = n === 1 ? 1 : pe().result), J());
      !n && r === 1 && Bt();
      Oe();
      const f = ce > 0 && ce % 5 === 0 && ne;
      A(f ? "finish" : "bell");
      B(f ? "end" : "win");
      zt();
    } else
      ((ce = 0),
        o.mistakes.some((f) => be(f) === c) ||
          (o.mistakes.unshift(i), (o.mistakes.length = Math.min(o.mistakes.length, 50))),
        !n && r === 2
          ? (s("#tray").classList.add("oops"),
            setTimeout(() => {
              var f;
              return (f = s("#tray")) == null ? undefined : f.classList.remove("oops");
            }, 440))
          : t && (t.classList.add("error"), (t.disabled = true)),
        s("#count") && (s("#count").focus(), s("#count").select()),
        y(F > 1 ? "再想一想，点「看解析」找规律。" : "差一点，再试一次！", "neg"),
        A("soft"),
        B("try"));
    Be();
    at();
  }
  function Bt() {
    k(".lamp").forEach((e) => e.classList.toggle("marked", +e.dataset.v <= X() && oe(+e.dataset.v) === v));
  }
  function st() {
    const e = s("#count").value.trim();
    if (!/^\d{1,4}$/.test(e) || +e > 9999) {
      y("请先输入 0 到 9999 的整数。", "neg");
      s("#count").focus();
      return;
    }
    it(+e, null);
  }
  function zt() {
    const e = document.createElement("div");
    e.className = "confetti";
    e.setAttribute("aria-hidden", "true");
    e.innerHTML = _(18)
      .map((t) => `<i class="c${t % 6}" style="--r:${t * 20}deg;--len:${ye(55, 132)}px"></i>`)
      .join("");
    $t.append(e);
    setTimeout(() => e.remove(), 840);
  }
  function He(e, t, a = "") {
    g();
    clearTimeout(je);
    s("output").textContent = "";
    kt = a;
    G.hidden &&
      ((ke = document.activeElement),
      (s("main").inert = true),
      document.body.classList.add("locked"),
      (G.hidden = false));
    ae.innerHTML =
      l("exit", d("close"), "closeBtn", "", 'aria-label="关闭"') + `<h2 id="modalTitle">${e}</h2>${t}`;
    ae.scrollTop = 0;
    ae.focus({
      preventScroll: true,
    });
  }
  function fe() {
    P();
    G.hidden = true;
    s("main").inert = false;
    document.body.classList.remove("locked");
    ae.innerHTML = "";
    ke == null ||
      ke.focus({
        preventScroll: true,
      });
  }
  const rt = () => (!n && r ? "听灯序" : "听口诀");
  function ot() {
    if (!Ce()) return;
    const { q: e, r: t, pos: a, result: i, per: c, more: f, start: $ } = pe(),
      w = X(),
      L = pt(),
      p = S[n],
      D = n === 1 ? "天" : "年";
    let b = `<div class="formula">${w} ÷ ${L} = ${e} <small>余 ${t}</small></div>`;
    if (!n)
      ((b += `<div class="sampleGroup">${u.map((M, N) => `<span class="${(r === 0 && N === a - 1) || (r === 1 && v === M) || (r === 2 && N === t) ? "picked" : ""}">${Z(M)}<small>${N + 1}</small></span>`).join("")}</div>`),
        (b += e
          ? `<p>每组有 <strong>${L}</strong> 盏，${w} 盏可以排满 <strong>${e}</strong> 组${t ? "，还多 " + t + " 盏" : "，刚好排完"}。</p>`
          : `<p>每组有 <strong>${L}</strong> 盏，${w} 盏还不够一组，直接看第一组。</p>`),
        r === 0
          ? (b += `<p>${t ? "余数是 " + t + "，看" + (e ? "下一组" : "第一组") + "的第 " + t + " 盏。" : "余数是 0，看最后一组的第 " + L + " 盏。"}</p><div class="resultLine">第 ${w} 盏是${Z(i)}${j(i)}</div>`)
          : r === 1
            ? (b += `<p>每组有 ${c} 盏${j(v)}。${t ? "剩下的 " + t + " 盏中，还有 " + f + " 盏" + j(v) + "。" : ""}</p><div class="resultLine">${e} × ${c} + ${f} = ${i} 盏</div>`)
            : (b += `<p>下一盏在组内排第 ${t + 1}。到末尾后回到第一盏，依次接出三盏。</p><div class="resultLine">${i.map((M) => Z(M) + le[M]).join(" → ")}</div>`));
    else {
      const M = _(t + 1).map((ee) => I($ + ee * p, L)),
        N = n === 1 ? qe(ze()) : m + p * w + " 年";
      b += `<p>${e ? "跳过 " + e + " 个完整的" + (n === 1 ? "星期" : "生肖周期") + "，仍是" + ue(n, $) + "。" : "起点是" + ue(n, $) + "。"}${t ? "从这里往" + (p > 0 ? "后" : "前") + "数 " + t + " " + D + "，起点记作 0。" : "余数为 0，所以和起点一样。"}</p>
  <div class="walk">${M.map((ee, O) => `<span><b>${n === 1 ? "周" + ie[ee] : W[ee]}</b><small>${O === 0 ? "起点" : O}</small></span>`).join(d("right"))}</div><div class="resultLine">${N} · ${ue(n, i)}</div>`;
    }
    re = true;
    He(
      "一步步找规律",
      b +
        `<div class="btns">${l("rule", d("audio") + rt(), "ghost") + l("exit", "我明白了", "primary")}</div>`,
      "detail",
    );
  }
  function Nt() {
    const e = [
      "点 2 到 6 选择每组灯数，用「改灯序」设置每盏灯的颜色。点灯泡能听颜色，点「彩灯演示」听规律。",
      "选择起点日期，输入相隔的天数。点星期名称可以听读音。点「天后」可以改为往前推算。点日历里的日期也能更换起点。",
      "输入起点年份和相隔的年数。点击生肖图可听名称。这里按年份做十二年周期练习，不用来判断具体生日的属相。",
    ][n];
    He(
      "怎么玩",
      `<p>${e}</p>${n ? "" : "<p><strong>找颜色</strong>　输入 1 到 9999 的灯号，猜那一盏的颜色。<br><strong>数一数</strong>　输入指定颜色的灯有几盏。<br><strong>接着排</strong>　接着最后一盏灯，依次点出后面三盏灯的颜色。</p>"}
 <p>独立一次答对新题得 1 颗星。答错的题会收进星星记录，重练时一次答对就能移出。看过解析或定位结果的题，本次不加星。</p>
 <div class="btns">${l("rule", d("audio") + rt(), "ghost") + l("exit", "开始玩", "primary")}</div>`,
    );
  }
  function Ot() {
    He(
      "我的星星",
      `<div class="prize">${he(15)}<span>${$e()} 颗星<small>最高连对 ${o.best} 题</small></span></div>
 <div class="scores">${Je.map((e, t) => `<span>${e}<b>${o.wins[t]}</b></span>`).join("")}</div>
 <h3>错题重练 · ${o.mistakes.length}</h3>${o.mistakes.length ? `<div class="errors">${o.mistakes.map((e, t) => l("review", gt(e) + d("right"), "review", t)).join("")}</div>` : "<p>还没有错题，继续挑战吧！</p>"}
 ${l("exit", "继续游戏", "primary wide")}`,
    );
  }
  const Ut = {
    mute() {
      o.voice = !o.voice;
      We();
      Be();
      g();
      Y.pause();
      me(o.voice ? "声音已开启" : "声音已关闭");
      A("tap");
    },
    awards: Ot,
    help: Nt,
    exit: fe,
    edit() {
      ve();
    },
    apply() {
      fe();
      et(K);
    },
    default() {
      K = _(K.length);
      U = 0;
      ve(false);
    },
    spot(e) {
      U = e;
      ve(false);
    },
    paint(e) {
      K[U] = e;
      U = (U + 1) % K.length;
      ve(false);
      A("note" + e);
    },
    mode(e) {
      e !== n && ((n = e), E());
    },
    kind(e) {
      n === 0 && e !== r && ((r = e), E());
    },
    period: Et,
    bulb: Ht,
    day(e, t) {
      Dt(t.dataset.v);
    },
    week(e, t) {
      g();
      B("d" + e, t);
    },
    pet(e, t) {
      g();
      B("z" + e, t);
      y("第 " + (e + 1) + " 个生肖是" + W[e] + "。", "info");
    },
    origin() {
      g();
      h = -1;
      J();
      V || y();
    },
    target() {
      const e = we();
      v = e[(e.indexOf(v) + 1) % e.length];
      E();
    },
    dir() {
      S[n] *= -1;
      E();
    },
    play: xt,
    speed() {
      Q = Q === 1 ? 2 : Q === 2 ? 0.5 : 1;
      s(".speedBtn").textContent = Q + "× 速度";
      A("tap");
    },
    locate: Ct,
    answer: it,
    count: st,
    undo() {
      C.length && (C.pop(), xe(), y());
    },
    next: At,
    hint: ot,
    review(e) {
      fe();
      vt(o.mistakes[e]);
    },
    ask(e, t) {
      if (t.classList.contains("speaking")) {
        P();
        return;
      }
      g();
      B(!n && r ? u.map((a) => "l" + a) : "ask" + n, t, true);
    },
    rule(e, t) {
      t.classList.contains("speaking") ? P() : B(!n && r ? u.map((a) => "l" + a) : "hint" + n, t, true);
    },
  };
  bt.innerHTML = Je.map((e, t) => l("mode", he([12, 13, 4][t]) + e, "tab", t)).join("");
  document.addEventListener("click", (e) => {
    if (e.target === G) {
      fe();
      return;
    }
    const t = e.target.closest("[data-do]");
    if (!t || t.disabled || (!G.hidden && !ae.contains(t))) return;
    const a = t.dataset.do;
    ["kind", "mode", "period", "speed", "dir", "edit", "help", "awards"].includes(a) && A("tap");
    Ut[a](+t.dataset.v, t);
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    (t.id === "number" || t.id === "count" || t.id === "baseYear") &&
      (t.value = t.value.replace(/[０-９]/g, (a) => String.fromCharCode(a.charCodeAt(0) - 65248)));
    t.id === "number" && nt(t.value);
    t.id === "baseYear" &&
      /^\d{4}$/.test(t.value) &&
      +t.value >= 1e3 &&
      +t.value <= 9e3 &&
      m !== +t.value &&
      (g(),
      (m = +t.value),
      (h = -1),
      tt(),
      (s(".anchor").innerHTML = he(R(m)) + W[R(m)] + "年"),
      (Te.innerHTML = Xe()));
  });
  document.addEventListener("focusin", (e) => {
    const t = e.target;
    (t.id === "number" || t.id === "baseYear" || t.id === "count") && t.select();
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "baseDay") {
      if (!t.value || t.value < t.min || t.value > t.max) {
        t.value = x;
        me("请选择 1900 至 2099 年的日期");
        return;
      }
      x = t.value;
      E();
    }
    if (t.id === "baseYear") {
      if (!/^\d{4}$/.test(t.value) || +t.value < 1e3 || +t.value > 9e3) {
        t.value = m;
        me("请输入 1000 到 9000 的年份");
        return;
      }
      m !== +t.value && ((m = +t.value), E());
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.id === "countForm" && st();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      G.hidden ? g() : fe();
      return;
    }
    if (!G.hidden && e.key === "Tab") {
      const t = k("article button:not(:disabled)"),
        a = t[0],
        i = t[t.length - 1];
      e.shiftKey && (document.activeElement === a || document.activeElement === ae)
        ? (e.preventDefault(), i == null || i.focus())
        : !e.shiftKey && document.activeElement === i && (e.preventDefault(), a == null || a.focus());
    }
    e.key === "Enter" && e.target.id === "number" && (e.preventDefault(), Ce() && e.target.blur());
    e.key === "Enter" && e.target.id === "baseYear" && e.target.blur();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (g(), Y.pause());
  });
  We();
  E();
})();
