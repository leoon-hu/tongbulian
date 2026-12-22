"use strict";

(() => {
  const G = ["小学", "初中", "高中"],
    Y = [75, 40, 40],
    Be = ["综合考试", "上下句", "名句默写", "看句识篇", "作者出处"],
    at = ["接下句", "补上句", "看句识篇", "作者出处", "默写下句", "默写上句"],
    h = (e) => e.normalize("NFC").replace(/[\s。！？，；：、.,!?:;“”「」‘’《》〈〉\u200b]/gu, ""),
    Ke = (e) => String(e).replace(/[，。？！；：]+$/, ""),
    K = (e) => e.replace(/（[^）]*）/g, "").split("·")[0],
    Ye = (e) => e.slice(0, 3).join("_");
  function Ue(e) {
    return () => {
      e = (e + 1831565813) | 0;
      let t = Math.imul(e ^ (e >>> 15), 1 | e);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ne(e, t = Math.random) {
    const s = e.slice();
    for (let a = s.length - 1; a > 0; a--) {
      const n = Math.floor(t() * (a + 1));
      [s[a], s[n]] = [s[n], s[a]];
    }
    return s;
  }
  function bt(e) {
    const t = new Map(),
      s = new Map();
    e.forEach(([l, u, m, v, b], T) => {
      b.forEach((g) => {
        const $ = h(g);
        t.set($, t.has($) ? -1 : T);
      });
      const S = K(l);
      s.set(S, (s.get(S) || 0) + 1);
    });
    const a = (l) => {
        const [u, , , , m] = e[l];
        return e.some((v, b) => b !== l && v[0] === u) ? u + " · " + Ke(m[0]) : u;
      },
      n = (l) => e[l][4].map(Ke),
      o = [...new Set(e.flatMap((l, u) => n(u)))],
      c = e.map((l, u) => a(u)),
      d = [...new Set(e.map((l) => l[2]))];
    function j(l, u) {
      const m = n(l),
        v = [[], [], [], []],
        b = e[l][0],
        T = K(b),
        S = (g) => h(g).length >= 3 && h(g).length <= 12;
      if (
        (m.forEach((g, $) => {
          if (!(t.get(h(g)) !== l || !S(g))) {
            for (let w = 0; w < 2; w++) {
              const k = $ + (w ? -1 : 1);
              !m[k] ||
                !S(m[k]) ||
                h(m[k]) === h(g) ||
                T.includes(h(m[k])) ||
                (v[0].push([l, w, $]), v[1].push([l, 4 + w, $]));
            }
            !b.includes(h(g)) && !c[l].endsWith(g) && s.get(T) === 1 && v[2].push([l, 2, $]);
            s.get(T) > 1 &&
              !b.includes(h(g)) &&
              !c[l].endsWith(g) &&
              !c.some((w, k) => k !== l && K(w) === T && e[k][4].some((C) => h(C) === h(g))) &&
              v[2].push([l, 2, $]);
            g.includes(e[l][2]) || v[3].push([l, 3, $]);
          }
        }),
        !v[2].length)
      ) {
        const g = m.findIndex(($) => t.get(h($)) === l && !c[l].includes($));
        g >= 0 && v[2].push([l, 2, g]);
      }
      return u ? v[u - 1] : v.flat();
    }
    function F(l) {
      const u = Ue(l.seed),
        m = l.ids || e.map((w, k) => k),
        v = m.map((w) => ne(j(w, l.mode), u)),
        b = [],
        T = new Set(),
        S = l.n,
        g = (w) => {
          const [k, C, N] = w,
            z = k + "-" + (C === 2 || C === 3 ? C : C + "-" + N);
          return T.has(z) ? false : (b.push([...w, Math.floor(u() * 4294967295)]), T.add(z), true);
        };
      let $ = ne([0, 1, 2, 3, 4], u);
      for (let w = 0; b.length < S; w++) {
        let k = b.length;
        for (const C of ne(
          v.map((N, z) => z),
          u,
        )) {
          if (b.length >= S) break;
          const N = $[b.length % $.length];
          let z = v[C];
          l.mode ||
            (z = z.slice().sort((pe, ue) => +(Math.min(ue[1], 4) === N) - +(Math.min(pe[1], 4) === N)));
          z.some(g);
        }
        if (b.length === k) break;
      }
      return b;
    }
    function M(l) {
      const [u, m, v, b] = l,
        T = Ue(b),
        [S, g, $, w, k, C] = e[u],
        N = n(u),
        z = N[v],
        pe = m === 0 || m === 4,
        ue = v + (pe ? 1 : -1);
      let R,
        se = [],
        he,
        me,
        Pe = "";
      const Se = (x, ae) =>
        ne([...new Set(x)], T)
          .filter((fe) => h(fe) !== h(R) && h(fe) !== h(z))
          .sort((fe, $t) => ae($t) - ae(fe))
          .slice(0, 3);
      m === 2
        ? ((R = c[u]),
          (he = "这句诗词出自哪一篇？"),
          (se = Se(c, (x) => +(K(x) !== K(S)) * 2 + +(x.length < 11))))
        : m === 3
          ? ((R = $),
            (he = "这句诗词的作者或出处是？"),
            (se = Se(d, (x) => Number(e.some((ae) => ae[2] === x && ae[1] === g)))))
          : ((R = N[ue]),
            (he = (m >= 4 ? "请默写" : "请选择") + (pe ? "下一句" : "上一句")),
            (Pe = "《" + (S.includes(h(R)) ? K(S) : S) + "》"),
            m < 4 &&
              (se = Se(
                o.filter((x) => !N.includes(x)),
                (x) => -Math.abs(h(x).length - h(R).length),
              )));
      let Je = m === 2 || m === 3 ? Math.max(0, Math.min(v - (v % 2), N.length - 2)) : Math.min(v, ue);
      me = k.slice(Je, Je + 2).join("");
      const vt = se.length ? ne([...se, R], T) : [],
        gt = C.find((x) => me.includes(x[0]) && x[0].length > 1) || C.find((x) => me.includes(x[0]));
      return {
        id: u,
        type: m,
        i: v,
        key: R,
        options: vt,
        question: he,
        sub: Pe,
        cue: z,
        context: me,
        t: S,
        era: g,
        author: $,
        book: w,
        raw: k,
        note: gt,
        notes: C,
      };
    }
    return {
      get: M,
      generate: F,
      candidates: j,
    };
  }
  const wt = (e, t) => !!t && h(t) === h(e.key),
    yt = (e, t) => Math.round((1e3 * e) / t) / 10;
  function ze(e) {
    const t = [
      1,
      e.s,
      e.mode,
      e.n,
      e.time,
      ...[0, 8, 16, 24].map((a) => (e.seed >>> a) & 255),
      ...(e.ids || []),
    ];
    let s = 7;
    for (const a of t) s = (s * 31 + a) & 255;
    return btoa(String.fromCharCode(...t, s))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=/g, "");
  }
  function nt(e) {
    try {
      if (!/^[A-Za-z0-9_-]{12,124}$/.test(e)) return;
      const t = Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (m) => m.charCodeAt(0)),
        s = t.pop();
      if (t.length < 9 || t.reduce((m, v) => (m * 31 + v) & 255, 7) !== s) return;
      const [a, n, o, c, d, j, F, M, l, ...u] = t;
      return a !== 1 ||
        n > 2 ||
        o > 4 ||
        ![5, 10, 20, 30].includes(c) ||
        ![0, 5, 10, 15, 20, 30, 45, 60].includes(d) ||
        new Set(u).size !== u.length ||
        u.some((m) => m >= Y[n])
        ? undefined
        : {
            s: n,
            mode: o,
            n: c,
            time: d,
            seed: (j | (F << 8) | (M << 16) | (l << 24)) >>> 0,
            ids: u.length ? u : null,
          };
    } catch {}
  }
  const f = (e) => document.querySelector(e),
    ee = f("#app"),
    q = f("#box"),
    kt = f("#nav"),
    ge = f("#fx"),
    Mt = {
      time: "M12 7v5l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
      history: "M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2",
      sheet: "M5 4h14v17H5zM9 4V2h6v2M9 9h6m-6 4h6m-6 4h4",
      book: "M3 5q4-2 9 1 5-3 9-1v14q-5-2-9 1-5-3-9-1V5m9 1v14",
      pen: "M4 16 16 4l4 4L8 20l-5 1zM14 6l4 4M12 21h9",
      wrong: "M6 3h13a1 1 0 0 1 1 1v17H6a2 2 0 0 1-2-2V5q0-2 2-2M4 19q0-2 2-2h14M10 7l5 5m0-5-5 5",
      info: "M12 11v5m0-9v.1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
      vol: "M3 10h4l5-5v14l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",
      mute: "M3 10h4l5-5v14l-5-5H3zM16 10l5 5m-5 0 5-5",
      right: "m9 6 6 6-6 6",
      left: "m15 6-6 6 6 6",
      down: "m6 9 6 6 6-6",
      arr: "M3 12h17m-7-7 7 7-7 7",
      close: "M6 6l12 12M6 18 18 6",
      check: "m4 12 5 5L20 6",
      flag: "M5 22V4m0 0q3-2 7 0t8 0v10q-4 2-8 0t-7 0",
      share: "M12 15V2m-5 5 5-5 5 5M6 10H3v11h18V10h-3",
      grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
      list: "M9 6h12m-12 6h12M9 18h12M4 6h.6M4 12h.6M4 18h.6",
      count: "M5 3h14l-2 3v13l2 2H5l2-2V6zM10 10h4m-4 4h4",
      search: "M17 17l4 4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",
      star: "m12 2 3 7 7 .5-5.5 5 1.7 7-6.2-4-6.2 4 1.7-7-5.5-5L9 9z",
      copy: "M8 8h12v13H8zM4 16V3h11",
      again: "M3 12a9 9 0 1 1 2 6M3 5v7h7",
    },
    p = (e, t = 20) =>
      `<svg aria-hidden="true" viewBox="0 0 24 24" width="${t}" height="${t}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${Mt[e]}"/></svg>`,
    qe = (e) =>
      String(e ?? "").replace(
        /[&<>"']/g,
        (t) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[t],
      );
  function r(e, t, s = "", a = "", n = "") {
    return `<button type="button" data-a="${e}" data-i="${a}" class="${s}" ${n}>${t}</button>`;
  }
  const U = (e, t, s, a) => r(e, t, a ? "active" : "", s, `aria-pressed="${a}"`),
    xt = (e) => (e ? "disabled" : ""),
    J = (e, t) => {
      try {
        const suffix = ":shici1:" + e;
        const stored = localStorage.getItem("play" + suffix);
        if (stored !== null) return JSON.parse(stored) ?? t;
        const legacy = Object.keys(localStorage).find((key) => key.endsWith(suffix));
        return legacy ? (JSON.parse(localStorage.getItem(legacy)) ?? t) : t;
      } catch {
        return t;
      }
    };
  let Xe,
    Qe = true;
  function X(e) {
    clearTimeout(Xe);
    let t = f("#toast");
    t.textContent = e;
    t.classList.add("show");
    Xe = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function _(e, t) {
    try {
      localStorage.setItem("play:shici1:" + e, JSON.stringify(t));
    } catch {
      Qe && X("存储空间不足，本次记录可能无法保留");
      Qe = false;
    }
  }
  let W = J("sound", true);
  function it() {
    let e = f("#sound");
    e.innerHTML = p(W ? "vol" : "mute");
    e.title = W ? "关闭音效" : "打开音效";
    e.setAttribute("aria-label", e.title);
    e.setAttribute("aria-pressed", W);
  }
  function Q(e = "note") {
    W && ((ge.src = "./audio/" + e + ".mp3"), (ge.volume = 0.5), ge.play().catch(() => {}));
  }
  const qt = ["./assets/v0.js?v=46da67f0e9", "./assets/v1.js?v=fd377e57d8", "./assets/v2.js?v=70a707d03f"],
    V = [],
    ve = [];
  function P(e) {
    return V[e]
      ? Promise.resolve(V[e])
      : ve[e]
        ? ve[e]
        : (ve[e] = new Promise((t, s) => {
            const a = document.createElement("script");
            a.src = qt[e];
            const n = () => {
              a.remove();
              ve[e] = null;
              s(Error("题库载入失败，请检查网络或文件后重试"));
            };
            a.onload = () => {
              try {
                const c = a.bank;
                V[e] = {
                  data: c,
                  ...bt(c),
                };
                a.remove();
                t(V[e]);
              } catch {
                n();
              }
            };
            a.onerror = n;
            document.head.append(a);
          }));
  }
  const Ne = () => crypto.getRandomValues(new Uint32Array(1))[0],
    jt = "ABCD";
  const De = (e) => {
      let t = new Date(e);
      return (
        t.getFullYear() +
        "年" +
        (t.getMonth() + 1) +
        "月" +
        t.getDate() +
        "日 " +
        ye(t.getHours()) +
        ":" +
        ye(t.getMinutes())
      );
    },
    ye = (e) => String(e).padStart(2, "0"),
    re = (e) => ye(Math.floor(e / 60)) + ":" + ye(e % 60),
    te = (e) => G[e.s] + " · " + (e.retry ? "错题重练" : Be[e.mode]),
    St = (e) => (e ? e + " 分钟" : "不限时"),
    rt = (e) => (e.ids ? "已选 " + e.ids.length + " 首" : "全部 " + Y[e.s] + " 首"),
    ot = {
      0: "接句、默写、识篇、作者",
      1: "选择诗句的上一句或下一句",
      2: "用键盘输入缺失的诗句",
      3: "根据诗句选择篇名",
      4: "根据诗句判断作者或出处",
    };
  let y = J("config", {
      s: 0,
      mode: 0,
      n: 10,
      time: 0,
      ids: null,
    }),
    I = J("history", []),
    D = J("errors", [[], [], []]),
    i = J("run", null),
    le = "",
    A = y.s,
    O = null,
    E = null,
    ke = false,
    H,
    $e = "",
    be,
    He = false;
  function ce(e) {
    le = e;
    document.body.dataset.page = e;
    kt.innerHTML =
      e === "test"
        ? r("leave", p("left", 17) + "暂离考试", "leave")
        : ["home", "mistakes", "history"]
            .map((t, s) =>
              r(
                t,
                p(["pen", "wrong", "history"][s], 18) + ["在线考试", "错题本", "考试记录"][s],
                e === t ? "current" : "",
              ),
            )
            .join("");
    f("footer button").hidden = e === "test";
    f("#hero").hidden = e !== "home";
  }
  function de() {
    window.scrollTo(0, 0);
    ee.focus({
      preventScroll: true,
    });
  }
  function B(e, t, s = "") {
    q.className = s;
    q.innerHTML = `<div class="pophead"><h2 id="dTitle">${e}</h2>${r("close", p("close"), "icon", "", 'aria-label="关闭窗口"')}</div>${t}`;
    q.open || (q.showModal ? q.showModal() : q.setAttribute("open", ""));
    q.scrollTop = 0;
  }
  function L() {
    q.open && (q.close ? q.close() : q.removeAttribute("open"));
  }
  function Le(e, t, s, a) {
    B(
      e,
      `<p class="desc">${t}</p><div class="pair">${r("close", "取消", "base")}${r(s, a, "base solid")}</div>`,
    );
  }
  function Ve() {
    ce("home");
    let e = y;
    const t = G.map((n, o) =>
        r(
          "stage",
          `<img src="./assets/land${o}.webp" alt="" draggable="false"><span>${n}<small>${Y[o]} 首</small></span><i>${p("check", 15)}</i>`,
          "stage st" + o + (e.s === o ? " on" : ""),
          o,
          `aria-pressed="${o === e.s}"`,
        ),
      ).join(""),
      s = (n, o, c, d = "") => `<div class="row ${d}"><span class="label">${p(n, 19)}${o}</span>${c}</div>`,
      a = (n, o, c) => r(n, `<strong>${o}</strong><small>${c}</small>${p("right", 17)}`, "chooser");
    ee.innerHTML = `<section class="paper setup">
 ${i ? `<div class="resume">${p("time")}<span>${te(i.c)} · 已答 ${Z(i)}/${i.q.length}</span>${r("resume", "继续考试 " + p("right", 14), "text")}</div>` : ""}
 <div class="heading"><h2>${p("book", 23)}选择学段</h2>${r("info", p("info", 16) + "考试说明", "text minor")}</div>
 <div class="stages">${t}</div>
 <div class="fields">
 ${s("list", "考试范围", a("scope", e.ids ? rt(e) : "全部篇目", e.ids ? "重新选择" : Y[e.s] + " 首 · 按册选篇"))}
 ${s("pen", "考试题型", a("mode", Be[e.mode], ot[e.mode]))}
 ${s("sheet", "试题数量", `<div class="chips">${[5, 10, 20, 30].map((n) => U("count", n + " 题", n, n === e.n)).join("")}</div>`)}
 ${s("time", "考试时长", `<div class="chips times">${[0, 5, 10, 20, 30].map((n) => U("time", n ? `<span>${n} 分<span class="unit">钟</span></span>` : "不限时", n, n === e.time)).join("")}</div>`)}
 </div>
 <div class="start">${r("start", "开始考试 " + p("arr", 23), "solid big")}${r("share", p("share", 18) + "分享试卷", "base")}</div>
 </section>
 <div class="below">${r("join", "使用试卷码参加考试 " + p("right", 15), "text")}</div>`;
  }
  function ie(e, t) {
    y[e] = t;
    e === "s" && (y.ids = null);
    _("config", y);
    Ve();
    Q();
  }
  function Ht() {
    B(
      "考试说明",
      '<div class="prose"><h3>怎么出卷？</h3><p>先选学段。在“考试范围”里可按册或逐篇勾选。每套试卷满分 100 分，各题等分，最终得分保留至多一位小数。可用题目较少时，以开考前提示的数量为准。</p><h3>怎么答题？</h3><p>综合考试包含选句、识篇、作者出处和手动默写。默写只填缺少的一句，常用标点和空格不计分，字词以本题库所录版本为准。可用答题卡跳题或标记待检查的题。</p><h3>什么时候交卷？</h3><p>不限时的卷子，做完检查好再交。选了时长的卷子，到时间会自动交卷，暂离也会继续计时。未答题按错题计入。交卷后可看原文、注释和得分，答对的错题会从错题本移除。</p><h3>怎样让全班做同一份卷子？</h3><p>点“分享试卷”，把试卷码或已上线的链接发给同学。大家的题目与选项顺序一致，各做各的。成绩只存在当前浏览器，可复制成绩发给老师。</p></div>',
    );
  }
  function Lt() {
    B(
      "选择题型",
      Be.map((e, t) =>
        r(
          "pickMode",
          `<span>${e}<small>${ot[t]}</small></span>${y.mode === t ? p("check") : ""}`,
          "mode" + (y.mode === t ? " on" : ""),
          t,
        ),
      ).join(""),
    );
  }
  function Tt() {
    const e = V[y.s].data;
    H = new Set(y.ids || e.map((n, o) => o));
    $e = "";
    const t = "一二三四五六七八九",
      s = (n) =>
        n === "课标选读"
          ? 80
          : n.includes("年级")
            ? t.indexOf(n[0]) * 3 + "上中下".indexOf(n[3])
            : (n.startsWith("选择") ? 5 : 0) + "上中下".indexOf(n.slice(-2, -1)),
      a = [...new Set(e.map((n) => n[3]))].sort((n, o) => s(n) - s(o));
    B(
      G[y.s] + " · 选择篇目",
      `<div class="filters"><select id="volume" aria-label="按教材分册选择"><option value="">全部册别</option>${a.map((n) => `<option>${n}</option>`).join("")}</select><input id="query" type="search" placeholder="搜篇名、作者或诗句" aria-label="搜索篇目"></div><div class="tools"><span id="sum"></span>${r("all", "全选筛选结果", "text")}${r("only", "只选当前", "text")}${r("none", "清空", "text")}</div><div id="poems"></div><div class="pair">${r("close", "取消", "base")}${r("apply", "确认选择", "solid base")}</div>`,
      "scope",
    );
    oe();
  }
  function lt() {
    let e = f("#query").value.trim(),
      t = f("#volume").value;
    return V[y.s].data.flatMap(([s, a, n, o, c], d) =>
      (!t || o === t) && (s + n + c.join("")).includes(e) ? [d] : [],
    );
  }
  function ct() {
    f("#sum").textContent = "已选 " + H.size + " 首";
    f('[data-a="apply"]').disabled = !H.size;
  }
  function oe() {
    let e = V[y.s].data;
    f("#poems").innerHTML =
      lt()
        .map((t) => {
          const [s, a, n, o, c] = e[t];
          return `<label class="selectItem"><input type="checkbox" value="${t}" ${H.has(t) ? "checked" : ""}><span>${s}<small>${n} · ${o}　${c[0]}</small></span></label>`;
        })
        .join("") || '<p class="desc">没有匹配的篇目，试试其他关键词。</p>';
    ct();
  }
  function Ct() {
    B(
      "使用试卷码",
      `<p class="desc">输入老师或同学发来的试卷码，也可以粘贴完整链接。</p><input id="enter" maxlength="500" placeholder="请输入试卷码" aria-label="试卷码"><p id="invalid" role="alert"></p>${r("import", "查看试卷", "solid base full")}`,
    );
  }
  function Me(e, t = false) {
    be = e;
    const { q: s, c: a } = e,
      n = ze(a),
      o = /^https?:$/.test(location.protocol),
      c = o ? location.href.split("#")[0] + "#paper=" + n : n;
    B(
      t ? "分享同一份试卷" : "确认考试",
      `<div class="summary"><h3>${te(a)}</h3>${rt(a)}　·　${s.length} 题　·　${St(a.time)}</div>
 ${s.length < a.n ? `<p class="warn">所选篇目中此题型可用的不重复试题只有 ${s.length} 道，本卷按 ${s.length} 题计分。</p>` : ""}
 ${t ? `<p class="desc">${o ? "把链接发给同学，点开即可参加同一场练习。" : "在打开同一版网页后，点“使用试卷码参加考试”并粘贴下面的代码。"}</p><textarea id="shareText" readonly aria-label="试卷信息">${qe(c)}</textarea><div class="pair">${r("copyCode", "复制试卷码", "base")}${o ? r("copy", "复制链接", "base solid") : r("openShared", "参加本卷", "base solid")}</div>${o ? r("openShared", "参加本卷 " + p("right", 16), "text center") : ""}` : `<p class="desc">满分 100 分。${a.time ? "开始后计时，暂离不暂停，到时自动交卷。" : "本卷不限时，交卷后查看成绩。"}</p>${i ? '<p class="warn">开始新考试将替换当前未交卷的进度。</p>' : ""}<div class="pair">${r("close", "取消", "base")}${r("begin", "开始答题", "solid base")}</div>`}`,
    );
  }
  async function Ae(e, t = false, s = false) {
    const n = (await P(e.s)).generate(e);
    if (!n.length) {
      X("请扩大篇目范围后重试");
      return;
    }
    const o = {
      q: n,
      c: e,
    };
    s || t || i || n.length !== e.n ? Me(o, t) : dt(o);
  }
  async function Te(e) {
    try {
      if (!navigator.clipboard) throw Error();
      await navigator.clipboard.writeText(e);
      L();
      X("已复制");
    } catch {
      const t = f("#shareText");
      if (t) {
        t.value = e;
        t.focus();
        t.select();
        try {
          if (document.execCommand("copy")) {
            L();
            X("已复制");
            return;
          }
        } catch {}
      }
      t
        ? (f("#dTitle").textContent = "请长按选中的文字复制")
        : B("复制成绩", `<p>请长按下方文字复制。</p><textarea id="shareText" readonly>${qe(e)}</textarea>`);
    }
  }
  const Z = (e) => e.answers.filter((t) => h(t)).length;
  function dt(e) {
    L();
    let { c: t, q: s } = e;
    i = {
      c: t,
      q: s,
      answers: s.map(() => ""),
      flags: s.map(() => false),
      start: Date.now(),
      idx: 0,
      uid: Ne() + "_" + Date.now(),
    };
    _("run", i);
    Q("page");
    Ie();
  }
  function Ie() {
    O = V[i.c.s];
    ce("test");
    ee.innerHTML = `<div class="testbar"><div><span>${te(i.c)}</span><small>${i.q.length} 题 · 满分 100 分</small></div>
 ${i.c.time ? `<div id="clock">${p("time", 19)}<span></span></div>` : `<div style="margin-left: auto"></div>`}${r("submit", "交卷", "base solid")}</div>
 <div class="examgrid"><article class="paper" id="test"></article><aside id="aside" class="paper"></aside></div>`;
    Oe();
    Ee();
  }
  function Oe() {
    const { q: e, idx: t, answers: s, flags: a } = i,
      n = O.get(e[t]),
      o = s[t];
    f("#test").innerHTML =
      `<div class="qhead"><div><span class="tag">${at[n.type]}</span>第 <b>${t + 1}</b> / ${e.length} 题</div>${r("flag", p("flag", 16) + (a[t] ? "已标记" : "标记"), "text " + (a[t] ? "gold" : ""), "", `aria-pressed="${a[t]}"`)}</div>
 <div class="meter"><i style="width:${(Z(i) * 100) / e.length}%"></i></div>
 <div class="stem"><h2>${n.question}</h2><p>${n.cue}</p>${n.sub ? `<small>${n.sub}</small>` : ""}</div>
 <div class="options">${n.type < 4 ? n.options.map((c, d) => U("answer", `<i>${jt[d]}</i><span>${c}</span>`, d, c === o)).join("") : `<label for="write">默写${n.type === 4 ? "下" : "上"}句</label><input id="write" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="48" value="${qe(o)}" placeholder="在这里输入诗句"><small>只填缺少的一句，标点和空格不计。</small>`}</div>
 <div class="moves">${r("jump", p("left", 17) + "上一题", "base", t - 1, xt(t === 0))}${r("card", p("grid", 18) + "答题卡", "text onmobile")}${t === e.length - 1 ? r("submit", "交卷", "base solid") : r("jump", "下一题" + p("right", 17), "base solid", t + 1)}</div>`;
    Re();
    de();
  }
  function Re() {
    const { q: e, idx: t, flags: s, answers: a } = i,
      n = `<div class="heading"><h3>答题卡</h3><span>已答 ${Z(i)} / ${e.length}</span></div><div class="grid">${e.map((c, d) => r("jump", d + 1, (h(a[d]) ? "answered " : "") + (d === t ? "here " : "") + (s[d] ? "marked" : ""), d, `aria-label="第${d + 1}题，${h(a[d]) ? "已答" : "未答"}${s[d] ? "，已标记" : ""}"`)).join("")}</div><div class="legend"><span>未答</span><span>已答</span><span>已标记</span></div>`;
    f("#aside").innerHTML = n + r("submit", "检查并交卷", "base full");
    const o = f(".meter i");
    o && (o.style.width = (Z(i) * 100) / e.length + "%");
    return n;
  }
  function We(e) {
    return Math.max(0, Math.floor((Date.now() - e.start) / 1e3));
  }
  function je() {
    return i && i.c.time > 0 && We(i) >= i.c.time * 60;
  }
  function Ee() {
    if (!i) return;
    if (je()) {
      xe(true);
      return;
    }
    if (le !== "test" || !i.c.time) return;
    const e = i.c.time * 60,
      t = We(i);
    f("#clock span").textContent = e ? "剩余 " + re(e - t) : "用时 " + re(t);
    f("#clock").classList.toggle("warn", !!e && e - t < 61);
  }
  function zt() {
    const e = i.q.length - Z(i),
      t = i.flags.filter(Boolean).length;
    B(
      "确认交卷",
      `<p class="desc">共 ${i.q.length} 题，已答 ${Z(i)} 题。${t ? "有 " + t + " 题标记待检查。" : ""}</p>${
        e
          ? `<p class="warn">还有 ${e} 题没答，交卷后这些题将按错题计入。</p>${r(
              "jump",
              "去做第一个未答题 " + p("right", 16),
              "text",
              i.answers.findIndex((s) => !h(s)),
            )}`
          : "<p>交卷后可以查看原文、答案和得分。</p>"
      }<div class="pair">${r("close", "继续检查", "base")}${r("finish", "确认交卷", "solid base")}</div>`,
    );
  }
  let we = false;
  async function xe(e = false) {
    if (!(!i || we)) {
      we = true;
      try {
        const t = i,
          { c: s, q: a, answers: n } = t,
          o = await P(s.s);
        if (t !== i) return;
        L();
        let c = a.map((M, l) => wt(o.get(M), n[l]));
        const d = c.filter(Boolean).length;
        let j = {
          ...t,
          marks: c,
          points: yt(d, a.length),
          time: e ? s.time * 60 : We(t),
          auto: e,
          end: e ? t.start + s.time * 6e4 : Date.now(),
        };
        I = [j, ...J("history", I).filter((M) => M.uid !== t.uid)].slice(0, 30);
        D = J("errors", D);
        const F = new Map(D[s.s].map((M) => [Ye(M.q), M]));
        a.forEach((M, l) => {
          const u = Ye(M);
          c[l]
            ? F.delete(u)
            : F.set(u, {
                q: M,
                value: n[l],
                when: j.end,
              });
        });
        D[s.s] = [...F.values()].sort((M, l) => l.when - M.when);
        _("errors", D);
        _("history", I);
        i = null;
        _("run", null);
        O = o;
        A = s.s;
        Q(d >= a.length * 0.6 ? "seal" : "learn");
        ut(j);
      } finally {
        we = false;
      }
    }
  }
  function pt(e, t, s, a) {
    let n = "";
    if (e.type >= 4 && !s && t) {
      const o = h(t),
        c = h(e.key);
      n = `<div class="diff">${Array.from(c)
        .map((d, j) => (d === o[j] ? d : `<mark>${d}</mark>`))
        .join("")}</div>`;
    }
    return `<article class="review ${s ? "pass" : "fail"}"><div class="split"><b>${a + 1}. ${at[e.type]}</b><span>${s ? "正确" : h(t) ? "答错" : "未答"}</span></div><h3>${e.cue}</h3>
 <p>你的答案　<strong>${h(t) ? qe(t) : "未作答"}</strong></p>${s ? "" : `<p class="key">正确答案　<strong>${e.key}</strong></p>${n}`}
 <div class="context"><b>《${e.t}》</b> ${e.era} · ${e.author}<p>${e.context}</p>${e.note ? `<small>${e.note[0]}　${e.note[1]}</small>` : ""}</div>${r("poem", "查看原文与注释 " + p("right", 15), "text", e.id)}</article>`;
  }
  function ut(e) {
    ce("result");
    E = e;
    ke = false;
    let { points: t, marks: s, q: a, c: n, auto: o } = e,
      c = s.filter(Boolean).length,
      d = a.length - c;
    ee.innerHTML = `<div class="narrow"><div class="summary paper result"><div class="split"><h2>考试成绩</h2><span>${te(n)}</span></div><div class="points">${t}<small> 分</small></div><div>答对 ${c} 题　·　答错或未答 ${d} 题${n.time ? "　·　用时 " + re(e.time) : ""}</div><small>${De(e.end)}${o ? "　时间到，已自动交卷" : ""}</small>
 <div class="actions">${d ? r("retry", "重练错题", "base solid") : r("home", "再来一卷", "base solid")}${r("repeat", "重做本卷", "base")}${r("copyResult", p("copy", 15) + "复制成绩", "base")}</div>
 </div><div class="heading reviewhead"><h2>逐题解析</h2><div class="chips">${U("review", "全部", 0, true)}${d ? U("review", "只看错题", 1, false) : ""}</div></div><div id="reviews"></div><div class="pair">${r("history", "考试记录", "base")}${r("home", "回到首页", "solid base")}</div></div>`;
    ht();
    de();
  }
  function ht() {
    document.querySelectorAll('[data-a="review"]').forEach((e) => {
      let t = +e.dataset.i === Number(ke);
      e.classList.toggle("active", t);
      e.setAttribute("aria-pressed", t);
    });
    f("#reviews").innerHTML = E.q
      .map((e, t) => (ke && E.marks[t] ? "" : pt(O.get(e), E.answers[t], E.marks[t], t)))
      .join("");
  }
  function At(e) {
    let [t, s, a, n, o, c] = O.data[e];
    B(
      t,
      `<center>${s} · ${a}　${n}</center><div class="original">${o.map((d) => `<div>${d}</div>`).join("")}</div><h3>重点字词</h3><div class="prose">${c.map(([d, j]) => `<p><b>${d}</b>　${j}</p>`).join("")}</div>`,
    );
  }
  function Ze() {
    ce("history");
    ee.innerHTML = `<section class="narrow paper"><div class="heading"><h2>${p("history")}考试记录</h2>${I.length ? r("clearHist", "清空记录", "text minor") : ""}</div><p class="muted">本浏览器保留最近 30 次成绩，点击可查看答卷。</p>
 ${i ? r("resume", "继续未完成的考试 " + p("right", 18), "base full") : ""}
 ${I.map((e, t) => r("record", `<div>${te(e.c)} · ${e.q.length} 题<small>${De(e.end)}${e.c.time ? "　用时 " + re(e.time) : ""}</small></div><b>${e.points} 分</b>${p("right", 15)}`, "record", t)).join("") || mt("history", "还没有考试记录", "交卷后，成绩和答卷会保存在这里。")}</section>`;
    de();
  }
  function mt(e, t, s) {
    return `<div class="empty">${p(e, 42)}<h3>${t}</h3><p>${s}</p>${r("home", "去考试 " + p("arr", 17), "base solid")}</div>`;
  }
  async function Ce(e) {
    A = e;
    O = await P(A);
    ce("mistakes");
    const t = D[A];
    ee.innerHTML = `<section class="narrow"><div class="paper"><div class="heading"><h2>${p("wrong", 22)}错题本</h2>${t.length ? r("clearWrong", "清空本学段", "text minor") : ""}</div><div class="chips tabs">${G.map((s, a) => U("tab", s + " " + D[a].length, a, A === a)).join("")}</div>${t.length ? `<p class="muted">答对后自动移除。每次最多练习 20 题，先练最近的错题。</p>${r("redo", "重练 " + Math.min(t.length, 20) + " 道错题", "base solid full")}` : mt("book", "这个学段还没有错题", "考试中答错或未答的题目会收录到这里。")}</div>
 ${t.map(({ q: s, value: a }, n) => pt(O.get(s), a, false, n)).join("")}</section>`;
    de();
  }
  function Et() {
    B(
      "篇目与来源",
      `<div class="prose"><p>从本地《诗词书房》分学段选编，共 155 篇。部分长篇按选段出题，题库版本与手中教材可能有个别用字或册次差异。</p><p>初、高中诗文数据依 CC BY-SA 4.0 提供，署名及许可见各学段说明。程序、试卷界面和配图单独制作。</p>${G.map((e, t) => `<a class="mode" href="../c091/credits/${["primary", "middle", "high"][t]}/index.html" target="_blank" rel="noopener">${e} · ${Y[t]} 首　编校与来源 ${p("right", 16)}</a>`).join("")}</div>`,
    );
  }
  function _e(e) {
    !i || e < 0 || e >= i.q.length || (L(), (i.idx = e), _("run", i), Q("page"), Oe());
  }
  function ft(e) {
    !i || je() || ((i.answers[i.idx] = e), _("run", i), Re());
  }
  function Ge() {
    L();
    Ve();
    de();
  }
  function et(e, t) {
    Me({
      c: {
        s: t,
        retry: true,
        time: 0,
        mode: 0,
        ids: [...new Set(e.map((s) => s[0]))],
      },
      q: e.map(([s, a, n]) => [s, a, n, Ne()]),
    });
  }
  async function _t(e, t, s) {
    if (je()) {
      await xe(true);
      return;
    }
    switch ((le === "test" && e === "home" && (e = "leave"), e)) {
      case "home":
        Ge();
        break;
      case "close":
        L();
        break;
      case "sound":
        W = !W;
        _("sound", W);
        it();
        W ? Q() : ge.pause();
        break;
      case "info":
        Ht();
        break;
      case "sources":
        Et();
        break;
      case "stage":
        t !== y.s && ie("s", t);
        break;
      case "scope":
        await P(y.s);
        Tt();
        break;
      case "none":
        H.clear();
        oe();
        break;
      case "all":
      case "only":
        e === "only" && H.clear();
        lt().forEach((a) => H.add(a));
        oe();
        break;
      case "apply":
        if (!H.size) return;
        L();
        ie("ids", H.size === Y[y.s] ? null : [...H].sort((a, n) => a - n));
        break;
      case "count":
        ie("n", t);
        break;
      case "time":
        ie("time", t);
        break;
      case "mode":
        Lt();
        break;
      case "pickMode":
        L();
        ie("mode", t);
        break;
      case "start":
      case "share":
        await Ae(
          {
            ...y,
            seed: Ne(),
          },
          e === "share",
        );
        break;
      case "join":
        Ct();
        break;
      case "import": {
        const a = nt(f("#enter").value.trim().split("#paper=").pop());
        a ? await Ae(a, false, true) : (f("#invalid").textContent = "无法识别，请检查是否完整复制了试卷码。");
        break;
      }
      case "copy":
        await Te(f("#shareText").value);
        break;
      case "copyCode":
        await Te(ze(be.c));
        break;
      case "openShared":
        Me(be);
        break;
      case "begin":
        dt(be);
        break;
      case "resume":
        i && (await P(i.c.s), i && Ie());
        break;
      case "leave":
        Le(
          "暂离考试",
          "答题进度会保存在本浏览器。" + (i.c.time ? "计时会继续，到时自动交卷。" : ""),
          "exit",
          "暂离",
        );
        break;
      case "exit":
        Ge();
        break;
      case "answer": {
        let a = O.get(i.q[i.idx]);
        ft(a.options[t]);
        Q();
        document.querySelectorAll('[data-a="answer"]').forEach((n) => {
          n.classList.toggle("active", n === s);
          n.setAttribute("aria-pressed", n === s);
        });
        break;
      }
      case "jump":
        _e(t);
        break;
      case "flag":
        i.flags[i.idx] = !i.flags[i.idx];
        _("run", i);
        Oe();
        break;
      case "card":
        B("答题进度", Re() + r("submit", "检查并交卷", "base solid full"));
        break;
      case "submit":
        zt();
        break;
      case "finish":
        await xe();
        break;
      case "review":
        ke = !!t;
        ht();
        break;
      case "mistakes":
        await Ce(A);
        break;
      case "tab":
        await Ce(t);
        break;
      case "retry":
        et(
          E.q.filter((a, n) => !E.marks[n]),
          E.c.s,
        );
        break;
      case "redo":
        et(
          D[A].slice(0, 20).map((a) => a.q),
          A,
        );
        break;
      case "repeat":
        Me({
          c: E.c,
          q: E.q,
        });
        break;
      case "copyResult": {
        let a = E;
        await Te(`中小学必背诗词在线考试
${te(a.c)}　${De(a.end)}
得分 ${a.points}/100　答对 ${a.marks.filter(Boolean).length}/${a.q.length} 题${a.c.time ? "　用时 " + re(a.time) : ""}
${a.c.retry ? "错题重练" : "试卷码 " + ze(a.c)}`);
        break;
      }
      case "poem":
        At(t);
        break;
      case "history":
        Ze();
        break;
      case "clearHist":
        Le("清空考试记录", "确定删除此浏览器里的所有历史答卷？错题本会保留。", "deleteHist", "确定清空");
        break;
      case "deleteHist":
        L();
        I = [];
        _("history", I);
        Ze();
        break;
      case "clearWrong":
        Le("清空错题", "确认删除本浏览器错题本里的全部" + G[A] + "题目？", "deleteWrong", "确定清空");
        break;
      case "deleteWrong":
        L();
        D[A] = [];
        _("errors", D);
        await Ce(A);
        break;
      case "record":
        O = await P(I[t].c.s);
        ut(I[t]);
        break;
    }
  }
  function Fe(e) {
    console.error(e);
    L();
    X(e.message.includes("题库") ? e.message : "加载失败，请刷新重试");
  }
  document.addEventListener("click", async (e) => {
    let t = e.target.closest("[data-a]");
    if (!(!t || t.disabled || He || we)) {
      He = true;
      try {
        await _t(t.dataset.a, Number(t.dataset.i), t);
      } catch (s) {
        Fe(s);
      } finally {
        He = false;
      }
    }
  });
  document.addEventListener("input", (e) => {
    e.target.id === "query" && oe();
    e.target.id === "write" && ft(e.target.value);
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "volume") {
      const t = tt($e),
        s = H.size === t.length && t.every((a) => H.has(a));
      $e = e.target.value;
      s && (H = new Set(tt($e)));
      oe();
    }
    if (e.target.closest("#poems")) {
      const t = e.target;
      H[t.checked ? "add" : "delete"](+t.value);
      ct();
    }
  });
  function tt(e) {
    return V[y.s].data.flatMap((t, s) => (!e || e === t[3] ? [s] : []));
  }
  document.addEventListener("keydown", (e) => {
    var s;
    if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === "Enter" && e.target.id === "enter") {
      f('[data-a="import"]').click();
      return;
    }
    if (q.open || le !== "test" || !i || e.target.id === "write") return;
    e.key === "ArrowRight" && _e(i.idx + 1);
    e.key === "ArrowLeft" && _e(i.idx - 1);
    let t = "abcd".indexOf(e.key.toLowerCase());
    t >= 0 && ((s = document.querySelectorAll('[data-a="answer"]')[t]) == null || s.click());
  });
  q.addEventListener("click", (e) => {
    if (e.target === q) {
      const t = q.getBoundingClientRect();
      (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && L();
    }
  });
  function st() {
    if (!location.hash.startsWith("#paper=") || le === "test") return;
    const e = nt(location.hash.slice(7));
    try {
      history.replaceState(null, "", location.href.split("#")[0]);
    } catch {}
    if (e) return Ae(e, false, true).catch(Fe);
    X("试卷码无效，请重新复制");
  }
  async function Bt() {
    it();
    Ve();
    je() ? await xe(true) : i && !location.hash && (await P(i.c.s), Ie());
    await st();
    setInterval(Ee, 500);
    document.addEventListener("visibilitychange", Ee);
    window.addEventListener("hashchange", st);
  }
  Bt().catch(Fe);
})();
