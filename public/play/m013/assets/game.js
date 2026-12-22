(() => {
  function le(e, t) {
    function n(l, f) {
      if (
        (typeof l == "string" && /^\d+$/.test(l) && (l = Number(l)), !Number.isInteger(l) || l < 0 || l > f)
      )
        throw new RangeError("请输入 0 到 " + f + " 之间的整数。");
      return l;
    }
    e = n(e, 9999);
    t = n(t, 999);
    const s = ["个位", "十位", "百位", "千位", "万位", "十万位", "百万位"],
      i = String(e),
      a = String(t),
      v = a.length > 1,
      m = [],
      Q = (l, f, H = 0) => ({
        kind: l,
        digits: f,
        shift: H,
        focus: [],
      }),
      b = [Q("a", i), Q("b", a)];
    function _(l, f, H = []) {
      m.push({
        title: l,
        caption: f,
        carry: H,
        rows: b.map((k) => ({
          ...k,
          focus: k.focus.slice(),
        })),
      });
      for (const k of b) k.focus = [];
    }
    function ie(l, f, H, k) {
      const w = k ? 0 : Math.floor(H / 10),
        M = String(k ? H : H % 10);
      l.digits = M + l.digits;
      l.focus = M.length === 2 ? [f, f + 1] : [f];
      return {
        next: w,
        note: "写 " + M + (w ? "，进 " + w : "") + "。",
      };
    }
    b[0].focus = [0];
    b[1].focus = [0];
    _("对齐数位", "个位对齐，从下面的个位开始乘。");
    for (let l = 0; l < a.length; l++) {
      const f = Number(a[a.length - l - 1]),
        H = "用" + s[l] + "的 " + f + " 乘",
        k = Q(v ? "partial" : "answer", "", l);
      if ((b.push(k), f === 0 || e === 0)) {
        b[0].focus = Array.from(i, (M, O) => O);
        b[1].focus = [l];
        k.digits = "0";
        k.focus = [l];
        _(H, e + " × " + f + " = 0，在" + s[l] + "写 0。");
        continue;
      }
      let w = 0;
      for (let M = 0; M < i.length; M++) {
        const O = Number(i[i.length - M - 1]),
          P = O * f + w,
          G = ie(k, M + l, P, M === i.length - 1);
        b[0].focus = [M];
        b[1].focus = [l];
        const B = M === 0 && l > 0 ? "从" + s[l] + "写起。" : "",
          V = O + " × " + f + (w ? " + " + w : "") + " = " + P;
        _(
          H,
          B + V + "，" + G.note,
          G.next
            ? [
                {
                  col: M + 1,
                  value: G.next,
                },
              ]
            : [],
        );
        w = G.next;
      }
    }
    if (v && e === 0) {
      for (const f of b.slice(2)) f.focus = [f.shift];
      const l = Q("answer", "0");
      l.focus = [0];
      b.push(l);
      _("合起来", "每一行的积都是 0，加起来还是 0。");
    } else if (v) {
      const l = b.slice(2),
        f = Q("answer", "");
      b.push(f);
      const H = Math.max(...l.map((w) => w.digits.length + w.shift));
      let k = 0;
      for (let w = 0; w < H; w++) {
        const M = [];
        for (const B of l) {
          const V = B.digits.length - 1 - (w - B.shift);
          V >= 0 && V < B.digits.length && ((B.focus = [w]), M.push(Number(B.digits[V])));
        }
        k && M.push(k);
        const O = M.reduce((B, V) => B + V, 0),
          P = ie(f, w, O, w === H - 1),
          G = M.length === 1 ? "这一列只有 " + O : M.join(" + ") + " = " + O;
        _(
          "相加算" + s[w],
          G + "，" + P.note,
          P.next
            ? [
                {
                  col: w + 1,
                  value: P.next,
                },
              ]
            : [],
        );
        k = P.next;
      }
    }
    const J = b[b.length - 1];
    J.focus = Array.from(J.digits, (l, f) => f);
    _("计算完成", e + " × " + t + " = " + J.digits + "。");
    return m;
  }
  const getById = (e) => document.getElementById(e),
    Y = getById("panel"),
    x = getById("pop"),
    Pe = (e) => "./assets/" + e + ".webp",
    je = (e) => "./audio/" + e + ".mp3",
    fe = [
      [1, 1, "一一得一"],
      [1, 2, "一二得二"],
      [2, 2, "二二得四"],
      [1, 3, "一三得三"],
      [2, 3, "二三得六"],
      [3, 3, "三三得九"],
      [1, 4, "一四得四"],
      [2, 4, "二四得八"],
      [3, 4, "三四十二"],
      [4, 4, "四四十六"],
      [1, 5, "一五得五"],
      [2, 5, "二五一十"],
      [3, 5, "三五十五"],
      [4, 5, "四五二十"],
      [5, 5, "五五二十五"],
      [1, 6, "一六得六"],
      [2, 6, "二六十二"],
      [3, 6, "三六十八"],
      [4, 6, "四六二十四"],
      [5, 6, "五六三十"],
      [6, 6, "六六三十六"],
      [1, 7, "一七得七"],
      [2, 7, "二七十四"],
      [3, 7, "三七二十一"],
      [4, 7, "四七二十八"],
      [5, 7, "五七三十五"],
      [6, 7, "六七四十二"],
      [7, 7, "七七四十九"],
      [1, 8, "一八得八"],
      [2, 8, "二八十六"],
      [3, 8, "三八二十四"],
      [4, 8, "四八三十二"],
      [5, 8, "五八四十"],
      [6, 8, "六八四十八"],
      [7, 8, "七八五十六"],
      [8, 8, "八八六十四"],
      [1, 9, "一九得九"],
      [2, 9, "二九十八"],
      [3, 9, "三九二十七"],
      [4, 9, "四九三十六"],
      [5, 9, "五九四十五"],
      [6, 9, "六九五十四"],
      [7, 9, "七九六十三"],
      [8, 9, "八九七十二"],
      [9, 9, "九九八十一"],
    ],
    Ve = {
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 5 2.3Q12 12.5 12 14m0 3v.1",
      close: "M5 5l14 14M19 5 5 19",
      down: "M5 9l7 7 7-7",
      next: "M4 12h16m-6-7 7 7-7 7",
      back: "M20 12H4m6-7-7 7 7 7",
      check: "M4 12l5 5L20 6",
      refresh: "M3 4v6h6M3.4 10a9 9 0 0 1 16-3M21 20v-6h-6m5.6 0a9 9 0 0 1-16 3",
      lamp: "M9 18h6q0-2 2-4a7 7 0 1 0-10 0q2 2 2 4M10 21h4M9 9l3 3 3-3m-3 3v5",
      pause: "M8 5v14m8-14v14",
      flag: "M4 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0",
      plus: "M4 12h16M12 4v16",
      minus: "M4 12h16",
      dots: "M4 3h5v5H4zM15 3h5v5h-5zM4 15h5v5H4zM15 15h5v5h-5z",
      calc: "M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2M8 7h8M8 12h.3m3.7 0h.3m3.7 0h.3M8 17h.3m3.7 0h.3m3.7 0h.3",
      book: "M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1ZM12 5v16",
      swap: "M3 7h17l-4-4m5 14H4l4 4",
      play: "M7 4l12 8L7 20Z",
      hide: "M3 3l18 18M10 5q7-2 12 7l-2 3M5 6q-2 2-3 6 5 9 15 6M9 9a4 4 0 0 0 6 6",
      eye: "M2 12Q12-3 22 12 12 27 2 12zm7 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0",
      del: "M9 5h12v14H9L2 12zM12 9l6 6m0-6-6 6",
      star: "M12 2l3 6 7 1-5 5 1.2 7L12 18l-6.2 3L7 14 2 9l7-1Z",
      pencil: "M4 16l-1 5 5-1L21 7a2 2 0 0 0 0-3L20 3q-1.5-1.5-3 0ZM14 6l4 4",
    },
    c = (e) => `<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${Ve[e]}"/></svg>`,
    d = (e, t, n = "", s = "") => `<button type="button" data-act="${e}" class="${n}" ${s}>${t}</button>`,
    S = (e) => document.querySelector('[data-act="' + e + '"]'),
    ce = (e, t) =>
      Array.from(
        {
          length: e,
        },
        (n, s) => t(s),
      ).join(""),
    q = (e) => Math.floor(Math.random() * e),
    I = (e = "read", t = "听算式") => d(e, c("sound"), "listen", `title="${t}" aria-label="${t}"`),
    te = (e) => (e ? "disabled" : ""),
    de = (e, t) => `<img draggable="false" class="${t || e}" src="${Pe(e)}" alt="">`,
    Xe = (e) => (getById("reader").textContent = e),
    me = (e, t) => (Math.max(e, t) * (Math.max(e, t) - 1)) / 2 + Math.min(e, t) - 1,
    Le = (e, t) => (e * t ? fe[me(e, t)][2] : "有 0 相乘，积是 0"),
    Ie = "multiply.orbit.1",
    U = (e, t) => Number.isInteger(e) && e >= 0 && e <= t;
  let o = {
      sound: true,
      stars: 0,
      best: [0, 0, 0, 0],
      wrong: [],
      rounds: 0,
    },
    ge = true;
  var Ee;
  try {
    const e = JSON.parse(localStorage.getItem(Ie));
    e &&
      U(e.stars, 1e8) &&
      U(e.rounds, 1e8) &&
      ((Ee = e.best) == null ? undefined : Ee.length) === 4 &&
      e.best.every((t) => U(t, 10)) &&
      Array.isArray(e.wrong) &&
      e.wrong.every((t) => Array.isArray(t) && t.length === 2 && U(t[0], 9999) && U(t[1], 999)) &&
      (o = e);
  } catch {
    ge = false;
  }
  function Qe() {
    getById("score").textContent = o.stars;
    getById("record").classList.toggle("many", o.stars > 99);
    getById("record").setAttribute("aria-label", "学习记录，已收集 " + o.stars + " 颗星");
  }
  function ne() {
    Qe();
    try {
      localStorage.setItem(Ie, JSON.stringify(o));
      ge = true;
    } catch {
      ge = false;
    }
  }
  let Be = 0,
    qe = 0,
    be = 0,
    pe = 0,
    D = null,
    W = null,
    A = "";
  const X = new Audio(),
    he = new Audio();
  function $e(e) {
    clearTimeout(qe);
    getById("note").textContent = e;
    getById("note").classList.add("on");
    qe = setTimeout(() => getById("note").classList.remove("on"), 1850);
  }
  function ye() {
    getById("sound").innerHTML = c(o.sound ? "sound" : "mute");
    getById("sound").setAttribute("aria-pressed", o.sound);
    getById("sound").setAttribute("aria-label", (getById("sound").title = o.sound ? "关闭声音" : "开启声音"));
  }
  function $(e = "tap") {
    o.sound && ((he.src = je(e)), (he.volume = 0.52), he.play().catch(() => {}));
  }
  function y() {
    pe++;
    X.onended = X.onerror = null;
    X.pause();
    he.pause();
    clearTimeout(be);
    D &&
      (D.classList.remove("playing"),
      D.setAttribute("aria-label", D.title),
      (D.innerHTML = c("sound")),
      (D = null));
    A = "";
    const e = W;
    W = null;
    e && e();
  }
  function T(e, t = null, n = null, s = null) {
    const i = t && t === D;
    if ((y(), i)) return;
    if ((t && !o.sound && ((o.sound = true), ne(), ye()), !o.sound)) {
      n == null || n();
      return;
    }
    t &&
      ((D = t),
      (t.innerHTML = c("pause")),
      t.classList.add("playing"),
      t.setAttribute("aria-label", "停止朗读"));
    const a = [e].flat(),
      v = pe;
    let m = 0;
    function Q() {
      v === pe && (y(), $e("请再点一次播放，或检查音频文件。"));
    }
    function b() {
      if (v === pe) {
        if (m === a.length) {
          y();
          n == null || n();
          return;
        }
        s == null || s(m);
        X.onended = b;
        X.onerror = Q;
        X.src = je(a[m++]);
        X.play().catch(Q);
      }
    }
    b();
  }
  function oe(e) {
    if (e < 100) return ["n" + e];
    if (e >= 1e4) {
      const a = e % 1e4;
      return [
        ...oe(Math.floor(e / 1e4)),
        "wan",
        ...(a ? [...(a < 1e3 ? ["n0"] : []), ...(a >= 10 && a < 20 ? ["u" + a] : oe(a))] : []),
      ];
    }
    let t = Math.floor(e / 1e3),
      n = Math.floor((e % 1e3) / 100),
      s = e % 100,
      i = [];
    t && i.push("k" + t);
    n && i.push("h" + n);
    s && (((!n && t) || (n && s < 10)) && i.push("n0"), i.push((s >= 10 && s < 20 ? "u" : "n") + s));
    return i;
  }
  const Me = (e, t, n = true) => [...oe(e), "multiply", ...oe(t), ...(n ? ["equal", ...oe(e * t)] : ["ask"])];
  function Se() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (getById("burst").innerHTML = ce(
        27,
        (e) =>
          `<b style="left:${q(96)}%;--move:${q(220) - 110}px;animation-delay:${q(370)}ms;background:${["#ffe346", "#418cff", "#4affe7", "#ae82ff", "#ff7f52"][e % 5]}"></b>`,
      ));
  }
  function ue(e, t) {
    y();
    x.innerHTML = `<div class="bar"><h2 id="cap">${e}</h2>${d("close", c("close"), "close", 'aria-label="关闭"')}</div>${t}`;
    x.hasAttribute("open") ||
      (document.body.classList.add("lock"),
      x.showModal ? x.showModal() : (document.body.classList.add("old"), x.setAttribute("open", "")));
    x.scrollTop = 0;
  }
  function ee() {
    y();
    x.close && x.open ? x.close() : x.removeAttribute("open");
    x.innerHTML = "";
    document.body.classList.remove("lock", "old");
  }
  function De(e, t, n, s = "") {
    return `<div class="eq ${s}"><span>${e}</span><i>×</i><span>${t}</span><i>=</i><strong>${n}</strong></div>`;
  }
  let u = 4,
    p = 3;
  const Ne = (e, t = "") => `<b class="${t}">${e}</b>`;
  function ze(e, t, n) {
    return `<div class="adjust ${t}"><label for="v${t}">${n}</label><div>${d("dec:" + t, c("minus"), "unit", te(!e) + ' aria-label="' + n + '减一"')}<input id="v${t}" type="text" inputmode="numeric" maxlength="1" value="${e}" autocomplete="off">${d("inc:" + t, c("plus"), "unit", te(e === 9) + ' aria-label="' + n + '加一"')}</div></div>`;
  }
  function we() {
    const e = u * p === 0,
      t = Math.max(u, p),
      n = Math.max(1, p);
    let s = e
      ? `<div class="empty">${de("planet")}<b>${p ? "每组有 0 颗星" : "没有分组"}</b><p>一共有 0 颗星。</p></div>`
      : ce(p, (i) =>
          d(
            "row:" + i,
            ce(u, () => de("star", "dot")),
            "starline",
            'aria-label="第 ' + (i + 1) + " 组，有 " + u + ' 颗星"',
          ),
        );
    Y.innerHTML = `<div class="field" style="--cols:${u || 1};--rows:${n}">
  <div class="fieldhead"><div>每组 ${Ne(u)} 颗星，共 ${Ne(p, "violet")} 组</div>${d("show", c("play") + "演示", "demo")}</div>
  <div id="stars">${s}</div>
  <div id="sum" class="sum"></div></div>
  <div class="formula">${De(u, p, u * p)}${I()}</div>
  <div class="settings">${ze(u, "x", "每组颗数")}${ze(p, "y", "组数")}</div>
  <div class="chant">${c("lamp")}<span>${e ? "规律" : "口诀"}</span><strong>${Le(u, p)}</strong>${I("chant", e ? "听规律" : "听口诀")}</div>
  <div class="actions">${d("swap", c("swap") + "交换乘数", "light")}${d("random", c("refresh") + "换一题", "primary")}</div>`;
    ve(p, false);
    for (const i of ["x", "y"]) {
      let a = getById("v" + i);
      a.onfocus = () => a.select();
      a.onclick = () => a.select();
      a.oninput = () => {
        if (((a.value = a.value.replace(/[^0-9]/g, "")), a.value !== "")) {
          y();
          Re(i, +a.value);
          let v = getById("v" + i);
          v.focus({
            preventScroll: true,
          });
          v.select();
        }
      };
      a.onblur = () => {
        a.value === "" && (a.value = i === "x" ? u : p);
      };
      a.onkeydown = (v) => {
        v.key === "Enter" && a.blur();
      };
    }
    Xe(u + "乘" + p + "等于" + u * p);
  }
  function Re(e, t) {
    e === "x" ? (u = t) : (p = t);
    we();
  }
  function ve(e, t) {
    document.querySelectorAll(".starline").forEach((s, i) => {
      s.classList.toggle("dim", t && i >= e);
      s.classList.toggle("bright", t && i === e - 1);
    });
    let n = getById("sum");
    n.classList.toggle("long", e >= 7);
    n.innerHTML =
      !u || !p
        ? "一共有 <b>0</b> 颗星"
        : e === 1
          ? "1 组有 <b>" + u + "</b> 颗星"
          : Array(e).fill(u).join(" + ") + " = <b>" + u * e + "</b>";
  }
  function Ce(e = null) {
    const t = A === "demo" && e === null;
    if ((y(), t)) return;
    if (!u || !p) {
      T("zero");
      return;
    }
    const n = S("show"),
      s = () => {
        ve(p, false);
        n.innerHTML = c("play") + "演示";
      };
    n.innerHTML = c("pause") + "停止";
    const i = e === null ? p : 1;
    if (o.sound)
      (T(
        Array.from(
          {
            length: i,
          },
          (v, m) => "n" + ((e ?? m) + 1) * u,
        ),
        null,
        () => {
          be = setTimeout(s, 780);
        },
        (v) => ve((e ?? v) + 1, true),
      ),
        (W = s),
        (A = "demo"));
    else {
      let m = function () {
        ve((e ?? v) + 1, true);
        be = setTimeout(++v === i ? y : m, 850);
      };
      var a = m;
      let v = 0;
      W = s;
      A = "demo";
      m();
    }
  }
  let N = 36,
    z = 24,
    L = le(N, z),
    h = L.length - 1;
  function Ke() {
    Y.innerHTML = `<div class="slate"><div class="bar"><h2>竖式演算</h2>${d("example", c("refresh") + "换例题", "small")}</div><div id="work"></div></div>
 <section class="right">
 <div class="bar"><h2>输入两个乘数</h2>${I("calcRead")}</div>
 <form id="multiply"><input type="text" inputmode="numeric" id="a" maxlength="16" value="${N}" aria-label="第一个乘数" autocomplete="off"><span>×</span><input type="text" inputmode="numeric" id="b" maxlength="16" value="${z}" aria-label="第二个乘数" autocomplete="off"><button class="primary" type="submit">计算</button></form>
 <div class="range">支持 0～9999 乘 0～999</div>
 <div id="calcinfo" aria-live="polite"></div>
 <div class="actions calcActions">${d("previous", c("back") + "上一步", "light")}${d("auto", c("play") + "演示", "primary")}${d("next", "下一步" + c("next"), "light")}</div></section>`;
    for (const e of ["a", "b"]) {
      const t = getById(e);
      t.onfocus = () => t.select();
      t.oninput = () => {
        y();
        t.value = t.value.normalize("NFKC").trim();
        const n = t.value !== "" && (!/^\d+$/.test(t.value) || +t.value > (e === "a" ? 9999 : 999));
        t.setAttribute("aria-invalid", String(n));
        getById("work").innerHTML = `<div class="waiting">${de("rocket")}<p>按「计算」查看竖式</p></div>`;
        getById("calcinfo").innerHTML =
          '<div class="instruction">输入整数，点「计算」看结果，也可以点「演示」跟着算。</div>';
        n &&
          (getById("calcinfo").firstChild.textContent =
            e === "a" ? "第一个乘数请填 0～9999 的整数。" : "第二个乘数请填 0～999 的整数。");
        S("previous").disabled = true;
        S("next").disabled = true;
      };
    }
    getById("multiply").onsubmit = (e) => {
      e.preventDefault();
      y();
      Te() && (R(L.length - 1), $("bell"), document.activeElement.blur());
    };
    R(h);
  }
  function Te() {
    for (const e of ["a", "b"]) {
      const t = getById(e);
      if (!/^\d+$/.test(t.value) || !U(+t.value, e === "a" ? 9999 : 999))
        return (t.focus(), $e(e === "a" ? "请输入 0～9999 的整数" : "请输入 0～999 的整数"), false);
    }
    N = Number(getById("a").value);
    z = Number(getById("b").value);
    getById("a").value = N;
    getById("b").value = z;
    L = le(N, z);
    h = L.length - 1;
    return true;
  }
  function We(e, t) {
    const n = t[t.length - 1].rows,
      s = Math.max(3, ...n.map((a) => a.digits.length + a.shift)) + 1,
      i = e.rows[e.rows.length - 1].kind === "answer" && e.rows.length > 3;
    return `<div class="paper" style="--w:${s};--h:${n.length}">${n
      .map((a, v) => {
        const m = e.rows[v],
          Q = v > 2 && a.kind === "answer",
          b = v === 1 ? "×" : v === n.length - 2 && n.length > 3 ? "+" : "",
          _ = ce(s, (ie) => {
            const J = s - 1 - ie,
              l = (m == null ? undefined : m.digits[m.digits.length - J + m.shift - 1]) ?? "",
              f = v === (i ? 2 : 0) ? e.carry.find((k) => k.col === J) : null;
            return `<span class="${(m == null ? undefined : m.focus.includes(J)) ? "hit" : ""}">${m ? (ie === 0 ? b : l) : ""}${f ? "<sup>" + f.value + "</sup>" : ""}</span>`;
          });
        return `<div class="rline ${a.kind} ${m && (v === 2 || Q) ? "under" : ""}">${_}</div>`;
      })
      .join("")}</div>`;
  }
  function R(e) {
    h = Math.min(L.length - 1, Math.max(e, 0));
    const t = L[h];
    getById("work").innerHTML = We(t, L);
    const n = L.length,
      s = h === n - 1;
    getById("calcinfo").innerHTML =
      `<div class="calcline"><strong>${t.title}</strong><span>${h + 1} / ${n}</span></div><div class="progress"><i style="width:${(100 * (h + 1)) / n}%"></i></div><div class="explain ${s ? "total" : ""}">${t.caption}${s ? I("solution", "听计算结果") : ""}</div>`;
    S("previous").disabled = !h;
    S("next").disabled = s;
    const i = A === "vertical";
    S("auto").innerHTML = i ? c("pause") + "暂停" : c("play") + (h === 0 || s ? "演示" : "继续");
  }
  function Ye() {
    let e = A === "vertical";
    if ((y(), e || (!getById("work").querySelector(".paper") && !Te()))) return;
    h === L.length - 1 && (h = 0);
    const t = () => {
      if (((A = "vertical"), R(h), h === L.length - 1)) {
        A = "";
        W = null;
        R(h);
        $("bell");
        return;
      }
      const n = L[h],
        s =
          h === 0
            ? "place"
            : n.title.startsWith("用十位") && !L[h - 1].title.startsWith("用十位")
              ? "tens"
              : n.carry.length && L.slice(0, h).every((a) => !a.carry.length) && n.title.startsWith("用")
                ? "carry"
                : n.title.startsWith("相加") && !L[h - 1].title.startsWith("相加")
                  ? "add"
                  : null,
        i = (a) => {
          A = "vertical";
          W = () => {
            getById("work") && R(h);
          };
          be = setTimeout(() => {
            W = null;
            h++;
            t();
          }, a);
        };
      s && o.sound
        ? (T(s, null, () => i(410)),
          (A = "vertical"),
          R(h),
          (W = () => {
            getById("work") && R(h);
          }))
        : ($("drop"), i(1830));
    };
    t();
  }
  let C = 3,
    E = 4,
    j = false,
    Z = true;
  function Ge() {
    Y.innerHTML = `<div class="tablebox"><div id="times" role="group" aria-label="九九乘法表"></div></div>
 <div class="right">
 <div class="bar"><h2>九九乘法口诀</h2>${I("gridRead", "听玩法")}</div>
 <div id="pair"></div><div class="sheetTip">点格子听口诀，观察同一行的积怎样变化。</div>
 <div class="actions">${d("hide", "", "light")}${d("all", "", "primary")}</div></div>`;
    se();
  }
  function se() {
    const e = !j || Z;
    getById("times").innerHTML = ce(100, (t) => {
      const n = Math.floor(t / 10),
        s = t % 10;
      if (!n || !s) return `<span class="edge ${n === C || s === E ? "headOn" : ""}">${n || s || "×"}</span>`;
      const i = n === C && s === E;
      return d(
        "cell:" + t,
        j && (!i || !Z) ? "？" : n * s,
        "cell " + (i ? "selected" : n === C || s === E ? "axis" : ""),
        `aria-pressed="${i}" aria-label="${n}乘${s}"`,
      );
    });
    getById("pair").innerHTML =
      De(C, E, e ? C * E : "?") +
      `<div class="chant">${c("book")}<strong>${e ? Le(C, E) : "先想一想"}</strong>${I("again", "听这句口诀")}</div>`;
    S("hide").innerHTML = c(j ? "eye" : "hide") + (j ? "显示答案" : "遮住答案");
    S("hide").setAttribute("aria-pressed", j);
    Y.querySelector(".sheetTip").textContent = j
      ? "先点一格想答案，再点同一格检查。"
      : "点格子听口诀，观察同一行的积怎样变化。";
    S("all").innerHTML = A === "list" ? c("pause") + "停止连读" : c("play") + "连读口诀";
  }
  function Ue() {
    const e = A === "list";
    y();
    !e &&
      (o.sound || ((o.sound = true), ye(), ne()),
      (j = false),
      (Z = true),
      T(
        fe.map((t, n) => "r" + n),
        null,
        null,
        (t) => {
          A = "list";
          C = fe[t][1];
          E = fe[t][0];
          se();
          S("all").innerHTML = c("pause") + "停止 " + (t + 1) + "/45";
        },
      ),
      (W = () => {
        getById("times") && se();
      }));
  }
  function et(e) {
    y();
    let t = Math.floor(e / 10),
      n = e % 10;
    Z = !j || (C === t && E === n && !Z);
    C = t;
    E = n;
    se();
    Z
      ? T("r" + me(C, E))
      : ($(), (getById("pair").querySelector(".chant strong").textContent = "再点一次揭晓"));
  }
  const He = ["表内乘法", "两位数 × 一位数", "两位数 × 两位数", "三位数 × 一位数"],
    ke = (e) =>
      [
        [1 + q(9), 1 + q(9)],
        [10 + q(90), 2 + q(8)],
        [10 + q(90), 10 + q(90)],
        [100 + q(900), 2 + q(8)],
      ][e];
  let g = null,
    F = 0;
  function xe(e = F, t = null) {
    F = e;
    const n = [];
    if (t) n.push(...t.map((s) => s.slice()));
    else
      for (; n.length < 10;) {
        const s = ke(F);
        n.some((i) => i.join() === s.join()) || n.push(s);
      }
    g = {
      review: !!t,
      at: 0,
      qs: n.map(([s, i]) => ({
        m: s,
        n: i,
        won: false,
        tried: false,
        hint: false,
        answer: "",
        feedback: "",
      })),
      ended: false,
    };
  }
  const K = () => g.qs[g.at],
    _e = (e) => e.m + " × " + e.n,
    Oe = () => g.qs.filter((e) => e.won && !e.tried).length;
  function ae() {
    if ((g || xe(), g.ended)) {
      st();
      return;
    }
    const e = g.qs.length,
      t = g.at,
      n = K();
    Y.innerHTML = `<div class="gameleft">
 <div class="bar">${d("level", (g.review ? "错题重练" : He[F]) + c("down"), "small")}<span>第 ${t + 1} / ${e} 题</span></div>
 <div class="meter">${g.qs.map((s, i) => '<i class="' + (s.won ? (s.tried ? "fixed" : "yes") : i === t ? "now" : "") + '"></i>').join("")}</div>
 <div class="problem"><button class="asked" data-act="listenQ" aria-label="听题目">${n.m} <i>×</i> ${n.n} <i>=</i></button><output id="answer"></output>${I("readQ", "听题目")}</div>
 <div class="feedback" role="status" id="feedback"></div>
 <div class="tips">${d("hint", c("lamp") + "提示", "small", te(n.won))}${d("paper", c("calc") + "看竖式", "small", te(!n.won && !n.tried))}</div></div>
 <div class="pad"><div class="padgrid">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "del"].map((s) => d("key:" + s, s === "del" ? c("del") : s === "clear" ? "清空" : s, typeof s == "string" ? "muted" : "digit", te(n.won) + (s === "del" ? ' aria-label="退格"' : ""))).join("")}</div>
 ${d("enter", n.won ? (t === e - 1 ? "看成绩" : "下一题") + c("next") : c("check") + "确认答案", "primary wide")}</div>`;
    Ae();
  }
  function tt(e) {
    if (e.m < 10 && e.n < 10)
      return "想一想，" + Math.min(e.m, e.n) + " × " + Math.max(e.m, e.n) + " 的乘法口诀怎么背？";
    const t = e.n > 9 ? e.n : e.m,
      n = e.n > 9 ? e.m : e.n,
      s = Math.floor(t / 10) * 10,
      i = t % 10;
    return i
      ? "分开算。先算 " + s + " × " + n + "，再加 " + i + " × " + n + " 的积。"
      : "先算 " + t / 10 + " × " + n + "，再把得到的数乘 10。";
  }
  function Ae() {
    const e = K(),
      t = getById("answer"),
      n = getById("feedback");
    t.textContent = e.answer || "?";
    t.className = e.won ? "good" : e.feedback === "bad" ? "bad" : "";
    n.className = "feedback " + t.className;
    n.textContent = e.won
      ? "答对了！" + (e.m <= 9 && e.n <= 9 ? Le(e.m, e.n) + "。" : _e(e) + " = " + e.m * e.n)
      : e.feedback === "bad"
        ? "再算一遍吧。可以点「看竖式」找出错在哪一步。"
        : e.hint
          ? tt(e)
          : "输入答案，再点确认。";
  }
  function Ze(e) {
    let t = K();
    if (!t.won) {
      if (e === "clear") t.answer = "";
      else if (e === "del") t.answer = t.answer.slice(0, -1);
      else {
        if ((t.feedback === "bad" && (t.answer = ""), t.answer.length >= 4)) return;
        t.answer = (t.answer + e).replace(/^0+(?=\d)/, "");
      }
      t.feedback = "";
      Ae();
      $();
    }
  }
  function Fe() {
    const e = K();
    if (e.won) {
      g.at + 1 === g.qs.length
        ? (g.review || (o.rounds++, (o.best[F] = Math.max(Oe(), o.best[F]))),
          ne(),
          (g.ended = true),
          ae(),
          T("end"),
          $("finish"),
          Se())
        : (g.at++, ae(), $("drop"));
      return;
    }
    if (e.answer === "") {
      $e("请先输入答案。");
      return;
    }
    +e.answer === e.m * e.n
      ? ((e.won = true),
        e.tried || (g.review || o.stars++, (o.wrong = o.wrong.filter(([t, n]) => t !== e.m || n !== e.n))),
        ne(),
        ae(),
        Se(),
        T("win"),
        $("bell"))
      : (o.wrong.some(([t, n]) => t === e.m && n === e.n) ||
          (o.wrong.unshift([e.m, e.n]), (o.wrong = o.wrong.slice(0, 60))),
        (e.tried = true),
        (e.feedback = "bad"),
        ne(),
        ae(),
        T("try"),
        $("no"));
  }
  function nt() {
    ue(
      "选择口算难度",
      '<div class="options">' +
        He.map((e, t) =>
          d("new:" + t, "<b>" + e + "</b><span>最佳 " + o.best[t] + " / 10</span>" + c("next"), "option"),
        ).join("") +
        "</div><p>每轮 10 题，选择难度会开始新的一轮。已收集的星星保留。</p>" +
        Je(),
    );
  }
  const Je = () =>
    d("wrong", c("book") + "错题本（" + o.wrong.length + "）", "light wide", te(!o.wrong.length));
  function st() {
    let e = g.qs.length,
      t = g.qs.filter((n) => n.tried).length;
    Y.innerHTML = `<div class="finish">${de("rocket")}<h2>${g.review ? "复习完成" : "闯关完成！"}</h2><p>一次答对 <strong>${Oe()}</strong> / ${e} 题</p></div><div class="right"><h2>${t ? "再看一遍这些题" : "全部一次答对！"}</h2>
 <div class="resultlist">${g.qs.map((n) => '<span class="' + (n.tried ? "fixed" : "") + '">' + _e(n) + " = " + n.m * n.n + "</span>").join("")}</div>
 <div class="actions">${t ? d("review", "再练错题", "light") : d("level", "换难度", "light")}${d("new:" + F, "再来一轮", "primary")}</div></div>`;
  }
  function it() {
    ue(
      "学习记录",
      `<div class="achieve">${de("star")}<strong>${o.stars}</strong> 颗星 · 完成 ${o.rounds} 轮</div>
 <p>闯关时每道题第一次就答对，可获得一颗星。错题重练时，第一次就答对会把它移出错题本。</p>
 ${He.map((e, t) => '<div class="best"><b>' + e + "</b>最佳 " + o.best[t] + " / 10</div>").join("")}
 <p>${ge ? "星星、成绩和最近 60 道错题保存在当前浏览器。" : "浏览器不允许本地保存，记录只会保留到关闭页面。"}</p>${Je()}`,
    );
  }
  function at() {
    ue(
      "错题本",
      `<p>每次最多练 10 题。第一次答对即可移出。</p><div class="wrongs">${o.wrong.map(([e, t], n) => d("single:" + n, e + " × " + t, "small")).join("")}</div>${d("reviewAll", "开始错题练习", "primary wide")}`,
    );
  }
  function rt() {
    ue(
      "乘法星球怎么玩？",
      `<div class="guide"><b>看图算</b>${I("explain:array", "听乘法讲解")}</div>
 <p>点击加减号，或输入 0 到 9 的数字。点「演示」逐组数星星，点任意一组看前几组的总数。「交换乘数」可以观察积是否改变。</p>
 <div class="guide"><b>列竖式</b>${I("explain:place", "听竖式讲解")}</div>
 <p>输入两个整数，点「计算」看完整竖式。点「演示」看进位和部分积，也可以逐步翻看。蓝色小数字是进位。</p>
 <div class="guide"><b>背口诀</b>${I("explain:grid", "听口诀表玩法")}</div>
 <p>点表格里的数字读口诀。遮住答案时，第一次点出算式，再点同一格揭晓答案。点「连读口诀」可以从头听完 45 句。</p>
 <div class="guide"><b>去闯关</b>${I("explain:start", "听闯关玩法")}</div>
 <p>点难度可切换题型。答错后可点「看竖式」核对。左上角的星星可以打开学习记录和错题本。</p>${d("close", "开始学习", "primary wide")}`,
    );
  }
  function re(e) {
    y();
    Be = e;
    Y.className = ["learn", "calcMode", "sheet", "playMode"][e];
    document.querySelectorAll("nav button").forEach((t, n) => t.setAttribute("aria-pressed", e === n));
    [we, Ke, Ge, ae][e]();
  }
  function lt(e) {
    getById("note").classList.remove("on");
    const [t, n] = e.dataset.act.split(":"),
      s = +n;
    switch (t) {
      case "read":
        T(Me(u, p), e);
        return;
      case "chant":
        T(u * p ? "r" + me(u, p) : "zero", e);
        return;
      case "explain":
        T(n, e);
        return;
      case "calcRead":
      case "solution": {
        if (!getById("work").querySelector(".paper")) {
          if (!Te()) return;
          R(h);
        }
        T(Me(N, z), e);
        return;
      }
      case "gridRead":
        T("grid", e);
        return;
      case "readQ":
      case "listenQ": {
        const i = K();
        T(Me(i.m, i.n, i.won), S("readQ"));
        return;
      }
      case "again":
        if (D === e) {
          y();
          return;
        }
        y();
        Z = true;
        se();
        T("r" + me(C, E), S("again"));
        return;
      case "auto":
        Ye();
        return;
      case "show":
        Ce();
        return;
      case "all":
        Ue();
        return;
      case "cell":
        et(s);
        return;
    }
    switch ((y(), t)) {
      case "sound":
        o.sound = !o.sound;
        ye();
        ne();
        $();
        $e(o.sound ? "声音已打开" : "声音已关闭");
        break;
      case "close":
        ee();
        break;
      case "record":
        it();
        break;
      case "help":
        rt();
        break;
      case "tab":
        re(s);
        $();
        break;
      case "row":
        Ce(s);
        break;
      case "inc":
      case "dec":
        Re(n, (n === "x" ? u : p) + (t === "inc" ? 1 : -1));
        $("drop");
        break;
      case "swap":
        [u, p] = [p, u];
        we();
        T("switch");
        $("undo");
        break;
      case "random": {
        let i, a;
        do [i, a] = ke(0);
        while (i === u && a === p);
        u = i;
        p = a;
        we();
        $("drop");
        break;
      }
      case "previous":
      case "next":
        R(h + (t === "next" ? 1 : -1));
        $();
        break;
      case "example": {
        let i, a;
        do [i, a] = ke(1 + q(3));
        while (i === N && a === z);
        N = i;
        z = a;
        L = le(N, z);
        h = L.length - 1;
        Ke();
        $("drop");
        break;
      }
      case "hide":
        j = !j;
        Z = !j;
        se();
        $();
        break;
      case "level":
        nt();
        break;
      case "key":
        Ze(n);
        break;
      case "hint":
        K().hint = true;
        K().feedback = "";
        Ae();
        $();
        break;
      case "enter":
        Fe();
        break;
      case "paper": {
        const i = K(),
          a = le(i.m, i.n);
        ue(
          "核对竖式",
          '<div class="miniwork">' +
            We(a[a.length - 1], a) +
            "</div>" +
            d("goto", "逐步看竖式", "primary wide") +
            "<p>演示结束后，点「去闯关」继续本题。</p>",
        );
        break;
      }
      case "goto": {
        const i = K();
        N = i.m;
        z = i.n;
        L = le(N, z);
        h = 0;
        ee();
        re(1);
        break;
      }
      case "new":
        x.hasAttribute("open") && ee();
        xe(s);
        re(3);
        $();
        break;
      case "wrong":
        at();
        break;
      case "single":
      case "reviewAll":
      case "review": {
        const i =
          t === "single"
            ? [o.wrong[s]]
            : t === "reviewAll"
              ? o.wrong.slice(0, 10)
              : g.qs.filter((a) => a.tried).map((a) => [a.m, a.n]);
        x.hasAttribute("open") && ee();
        i.length && (xe(F, i), re(3), $());
        break;
      }
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-act]");
    t && !t.disabled && lt(t);
  });
  document.addEventListener("keydown", (e) => {
    x.hasAttribute("open") ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      Be !== 3 ||
      !g ||
      g.ended ||
      (/^\d$/.test(e.key) || ["Backspace", "Delete"].includes(e.key)
        ? (e.preventDefault(),
          y(),
          Ze(e.key === "Backspace" ? "del" : e.key === "Delete" ? "clear" : e.key),
          e.target.closest("button") && e.target.blur())
        : e.key === "Enter" &&
          !e.repeat &&
          (!e.target.closest("button") || e.target.closest(".pad")) &&
          (e.preventDefault(), y(), Fe()));
  });
  x.addEventListener("cancel", (e) => {
    e.preventDefault();
    ee();
  });
  x.addEventListener("click", (e) => {
    if (e.target !== x) return;
    let t = x.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && ee();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && y();
  });
  document.querySelectorAll("[data-icon]").forEach((e) => (e.outerHTML = c(e.dataset.icon)));
  Qe();
  ye();
  re(0);
})();
