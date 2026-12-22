(function (R) {
  "use strict";

  const E = {
      tri: "三角形",
      para: "平行四边形",
      trap: "梯形",
    },
    M = [
      ["tri", "倒着也算", "net2"],
      ["tri", "共用一个顶点", "fan3"],
      ["para", "斜斜的方格", "strip3"],
      ["trap", "找对平行边", "fence"],
      ["tri", "换一条底边", "split"],
      ["para", "横拼与竖拼", "grid"],
      ["trap", "一层层地数", "stack3"],
      ["tri", "大中小三种", "net3"],
      ["trap", "转个方向看", "net2"],
      ["tri", "照片里的三角形", "photo"],
      ["para", "照片里的平行四边形", "photo"],
      ["trap", "照片里的梯形", "photo"],
    ].map(([a, z, r], k) => ({
      type: a,
      title: z,
      board: r,
      id: k + 1,
    })),
    _ = (a, z) =>
      Array.from(
        {
          length: a,
        },
        (r, k) => z(k),
      );
  function Mt(a, z = true) {
    const r = [];
    let k = 1.47;
    const d = (...u) => r.push(u),
      v = (u, i, b, m, y) => d([u, y], [i, y], [m, y + 1], [b, y + 1]);
    if (/^net|^photo/.test(a)) {
      let u = a === "net2" ? 2 : 3;
      k = a === "photo" ? 1.86 : 1.32;
      for (let i = a === "photo" ? 1 : 0; i < u; i++)
        for (let b = 0; b <= i; b++) {
          const m = u - i + b * 2,
            y = [m, i],
            q = [m - 1, i + 1],
            B = [m + 1, i + 1];
          d(y, q, B);
          b < i && !(a === "photo" && !z && i === 1) && d(y, B, [m + 2, i]);
        }
    } else if (a.startsWith("fan")) {
      const u = Number(a.slice(-1));
      for (let i = 0; i < u; i++) d([u, 0], [2 * i, 1], [2 * i + 2, 1]);
    } else if (a === "split" || a === "split3") {
      const u = a === "split" ? 2 : 3;
      for (let i = 0; i < u; i++) d([u, 0], [i * 2, 1], [i * 2 + 2, 1]);
      for (let i = 0; i < u; i++) v(2 * i, 2 * i + 2, 4 * i - u, 4 * i + 4 - u, 1);
    } else if (a === "fence" || a === "fence4") {
      k = 1.83;
      const u = a === "fence" ? 3 : 4;
      for (let i = 0; i < u; i++)
        v(2 * i, 2 * i + 2, 2 * i - (i === 0 ? 1 : 0), 2 * i + 2 + (i === u - 1 ? 1 : 0), 0);
    } else if (a.startsWith("stack")) {
      const u = Number(a.slice(-1));
      for (let i = 0; i < u; i++) v(-i, 4 + i, -i - 1, 5 + i, i);
    } else if (a === "grid" || a.startsWith("strip")) {
      const u = a === "grid" ? 2 : Number(a.slice(-1)),
        i = a === "grid" ? 2 : 1;
      k = i === 2 ? 1.45 : 1.85;
      for (let b = 0; b < i; b++)
        for (let m = 0; m < u; m++) {
          const y = 3 * m - b,
            q = y + 3;
          v(y, q, y - (3 - i), q - (3 - i), b);
        }
    } else if (a === "diagonal") {
      k = 1.8;
      for (let u = 0; u < 2; u++) (d([u, 0], [u + 1, 0], [u, 1]), d([u + 1, 0], [u, 1], [u + 1, 1]));
    } else throw new Error(a);
    return {
      cells: r,
      aspect: k,
    };
  }
  const c = ([a, z], [r, k]) => a * k - z * r,
    $ = ([a, z], [r, k]) => [a - r, z - k],
    g = (a, z, r) => c($(z, a), $(r, z)),
    pt = (a) => {
      let z = 0;
      for (; a; a &= a - 1) z++;
      return z;
    },
    ft = new Map();
  function j(a, z = true) {
    const r = a + (z ? "T" : "F");
    if (ft.has(r)) return ft.get(r);
    const { cells: k, aspect: d } = Mt(a, z),
      v = [],
      u = new Map(),
      i = new Map(),
      b = (p) => (u.has(p + "") || (u.set(p + "", v.length), v.push(p)), u.get(p + "")),
      m = k.map((p, f) => {
        const h = p.map(b);
        h.forEach((L, et) => {
          const I = h[(et + 1) % h.length],
            H = L < I ? L + "-" + I : I + "-" + L;
          i.has(H) ||
            i.set(H, {
              a: L,
              b: I,
              mask: 0,
            });
          i.get(H).mask |= 1 << f;
        });
        return h;
      }),
      y = [...i.values()],
      q = v.map((p) => p[0]),
      B = v.map((p) => p[1]),
      F = Math.min(...q),
      S = Math.min(...B),
      W = Math.max(...q) - F,
      $t = Math.max(...B) - S,
      P = v.map(([p, f]) => [
        Math.round(((p - F) / W) * 300 * d * 100) / 100 + 20,
        ((f - S) / $t) * 300 + 20,
      ]),
      tt = [0, 0, 300 * d + 40, 340].join(" "),
      bt = (p) => [0, 1].map((f) => p.reduce((h, L) => h + P[L][f], 0) / p.length),
      mt = (p) => p.map((f) => P[f].join(",")).join(" ");
    function at(p) {
      const f = new Map(),
        h = [];
      for (const { a: x, b: T, mask: A } of y)
        if (pt(A & p) === 1) {
          h.push([x, T]);
          for (let [st, U] of [
            [x, T],
            [T, x],
          ])
            (f.has(st) || f.set(st, []), f.get(st).push(U));
        }
      const L = {
        mask: p,
        boundary: h,
        type: "apart",
      };
      if (!f.size || [...f.values()].some((x) => x.length !== 2)) return L;
      let et = [],
        I = f.keys().next().value,
        H = -1;
      do {
        et.push(I);
        let x = f.get(I).find((T) => T !== H);
        H = I;
        I = x;
      } while (I !== et[0] && et.length <= f.size);
      if (et.length !== f.size) return L;
      const G = et.filter(
          (x, T, A) => g(v[A[(T + A.length - 1) % A.length]], v[x], v[A[(T + 1) % A.length]]) !== 0,
        ),
        lt = G.length,
        nt = G.map((x, T) => $(v[G[(T + 1) % lt]], v[x]));
      let gt = "other",
        N = [];
      if ((lt === 3 && (gt = "tri"), lt === 4)) {
        for (let x = 0; x < 2; x++) c(nt[x], nt[x + 2]) === 0 && N.push(x);
        gt = ["other", "trap", "para"][N.length];
      }
      const ct = N.some((x) => nt[x][1] === 0);
      return {
        mask: p,
        boundary: h,
        corners: G,
        pairs: N,
        horizontal: ct,
        n: lt,
        type: gt,
        center: bt(G),
        size: pt(p),
      };
    }
    const it = {
      tri: [],
      para: [],
      trap: [],
    };
    for (let p = 1; p < 1 << m.length; p++) {
      const f = at(p);
      it[f.type] && it[f.type].push(f);
    }
    function D(p) {
      return Math.min(...p.corners.map((f) => v[f][1]));
    }
    function rt(p) {
      return Math.max(...p.corners.map((f) => v[f][1])) - D(p);
    }
    function ht(p) {
      return a === "photo" && p.type === "trap" && !p.horizontal ? 1 : 0;
    }
    for (const p of Object.values(it))
      (p.sort(
        (f, h) =>
          f.size - h.size ||
          ht(f) - ht(h) ||
          rt(f) - rt(h) ||
          D(f) - D(h) ||
          f.center[0] - h.center[0] ||
          f.center[1] - h.center[1] ||
          f.mask - h.mask,
      ),
        p.forEach((f, h) => {
          f.slot = h + 1;
        }));
    const wt = {
      key: a,
      pts: v,
      xy: P,
      lines: y,
      box: tt,
      faces: m,
      center: bt,
      polygons: mt,
      inspect: at,
      answers: it,
    };
    ft.set(r, wt);
    return wt;
  }
  R.Geometry = {
    levels: M,
    names: E,
    build: j,
    bits: pt,
    natural: _,
  };
})(typeof module == "object" ? module.exports : window);
window.LINES = {
  play: "小侦探，点一下图里的小块，再点收集。几块连在一起，也能拼成一个大图形哦！",
  tri: "请找出图中所有的三角形。",
  para: "请找出图中所有的平行四边形。",
  trap: "请找出图中所有的梯形。",
  tip1: "先找单个的小三角形，倒过来的也算哦！再看看整个大三角形。",
  tip2: "盯住最上面的顶点。先选一块，再选相邻的两块，最后把三块全选上。",
  tip3: "平行四边形有两组对边分别平行。先找一小块，再把相邻的几块拼起来。",
  tip4: "梯形只有一组对边平行。中间这一块有两组对边平行，所以不能算。",
  tip5: "先把中间的横线当作底，数上面的三角形。再换成最下面的横线做底，数一遍。",
  tip6: "先找单独的一格，再横着拼、竖着拼。最后别漏掉最外面的大平行四边形。",
  tip7: "从上往下数，一层一层地找。再找跨两层的，最后找跨三层的。",
  tip8: "小三角形有正的，也有倒的。找完小的，再找中号的，最后看整个大三角形。",
  tip9: "试试留下中间那块，再加上旁边的两块。转个方向，梯形也能斜着放！",
  tip10: "先按从上到下、从左到右的顺序找小三角形。再找跨了两层的大三角形。",
  tip11: "两块可以拼成小平行四边形。沿着平行的边继续看，还能找到更大的。",
  tip12: "先找上底和下底横着的梯形，再找斜着的。记得检查，只有一组对边平行。",
  "rule-tri": "沿着外圈走一遍，有三条直边、三个角，就是三角形。中间的线不用管。",
  "rule-para": "沿着外圈找四条直边。两组对边分别平行，就是平行四边形。长方形和正方形也算。",
  "rule-trap": "沿着外圈找四条直边。只有一组对边平行，才是梯形。换个方向放，它还是梯形。",
  hint: "看闪光的地方，试着把里面的小块都选上。",
  demo: "跟着亮起来的轮廓，一起数。里面的线不用数，每个不同的外框只数一次。",
  found: "找到了！再找找看。",
  repeat: "这个已经收集过啦，换一个试试！",
  miss: "再看看外面的轮廓，数一数有几条直边。",
  apart: "小块要沿着边连在一起，不能只碰到一个角哦。",
  win: "太棒了！一个也没漏，你得到了一颗星星！",
  "quiz-tri": "图里一共有几个三角形？",
  "quiz-para": "图里一共有几个平行四边形？",
  "quiz-trap": "图里一共有几个梯形？",
  right: "答对了！",
  low: "少数了，看看几块拼起来的大图形。",
  high: "多数了，检查一下，有没有重复数的？",
  finish: "恭喜你，十二关全部完成！记住，先小后大，按顺序数，不重不漏。",
  "score-0": "这次三道题都没答对。一起看演示，再试一次吧！",
  "score-1": "三道题答对了一道。看看另外两题的数法吧！",
  "score-2": "三道题答对了两道。再看看漏掉的那一题吧！",
  "score-3": "三道题全答对了！你真是图形小侦探！",
  empty: "先点图中的小块，再点收集。",
  clear: "已清空，可以重新选啦。",
  ready: "选对了！点收集图形吧。",
  four: "外圈有四条边，三角形只有三条。",
  "is-tri": "只有三条边，这是三角形。",
  "is-para": "有两组对边平行，这是平行四边形。",
  "is-trap": "只有一组对边平行，这是梯形。",
  "none-parallel": "这四条边里，没有互相平行的对边。",
  "line-on": "已加上顶边。",
  "line-off": "已去掉顶边。",
  map: "点一下你想玩的关卡。最后三关是照片里的题哦！",
  summary: "看看还有哪些星星没点亮，去关卡地图里接着挑战吧！",
  "sides-5": "外圈有五条边，再试试。",
  "sides-6": "外圈有六条边，再试试。",
  "sides-7": "外圈有七条边，再试试。",
};
(() => {
  const R = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三"];
  for (let M = 1; M <= 13; M++) {
    const _ = M === 2 ? "两" : R[M];
    LINES["step-" + M] = "第" + R[M] + "个。";
    M < 13 && (LINES["found-" + M] = "找到了！已收集" + _ + "个。");
    M <= 9 && (LINES["pick-" + M] = "已选" + _ + "块。");
  }
  const E = {
    tri: [5, 10, 6, 13, 12, 9],
    para: [6, 10, 9, 3, 4, 12, 8],
    trap: [6, 10, 5, 7, 3, 2, 12, 8],
  };
  for (const M of Object.keys(E))
    for (const _ of E[M])
      LINES["total-" + M + "-" + _] = "一共有" + (_ === 2 ? "两" : R[_]) + "个" + Geometry.names[M] + "。";
})();
(function () {
  "use strict";

  const { levels: R, names: E, build: M, bits: _, natural: Mt } = window.Geometry,
    c = (t) => document.querySelector(t),
    $ = (t, e = "") => `<svg class="ic ${e}" aria-hidden="true"><use href="#i-${t}"/></svg>`,
    g = (t, e, n = "", s = "") => `<button class="${n}" data-act="${t}" ${s}>${e}</button>`,
    pt = (t, e = "播放讲解") =>
      g("voice", $("sound"), "sound small", `data-audio="${t}" aria-label="${e}" title="${e}"`),
    ft = (t, e = "", n = LINES[t]) => `<div class="note ${e}"><span>${n}</span>${pt(t)}</div>`,
    j = c("#modal"),
    a = c("#inside"),
    z = "little-shape-detective-1";
  let r = {
    current: 1,
    top: true,
    found: {},
    stars: [],
    muted: false,
  };
  try {
    const t = JSON.parse(localStorage.getItem(z));
    t && R[t.current - 1] && t.found && Array.isArray(t.stars) && (r = t);
  } catch {}
  function k() {
    try {
      localStorage.setItem(z, JSON.stringify(r));
    } catch {}
  }
  let d,
    v,
    u,
    i,
    b,
    m = 0,
    y = 0,
    q = 0,
    B = 0,
    F = 0,
    S = null,
    W = null,
    $t = "",
    P = new Audio(),
    tt = null,
    bt = 0,
    mt = false,
    at = 0,
    it = 0,
    D = "";
  P.preload = "none";
  function rt(t) {
    const e = c("#audio-error");
    (j.open ? a : document.body).append(e);
    e.textContent = t;
    e.hidden = false;
    clearTimeout(bt);
    bt = setTimeout(() => (e.hidden = true), 3e3);
  }
  function ht() {
    const t = !!r.muted;
    P.muted = t;
    document.body.classList.toggle("is-muted", t);
    for (const e of document.querySelectorAll('[data-act="volume"]')) {
      const n = t ? "开启声音" : "关闭声音";
      e.title = n;
      e.setAttribute("aria-label", n);
      e.innerHTML = e.closest("nav")
        ? $(t ? "muted" : "sound") + "<span>" + n + "</span>"
        : t
          ? "开声音"
          : "静音";
    }
  }
  function wt() {
    h();
    r.muted = !r.muted;
    k();
    ht();
    rt(r.muted ? "已静音" : "声音已开启");
  }
  function p() {
    mt = false;
    c("#message").classList.remove("tap-intro");
  }
  function f() {
    tt &&
      (tt.classList.remove("playing"),
      tt.querySelector("svg:last-of-type use")?.setAttribute("href", "#i-sound"),
      tt.setAttribute("aria-pressed", "false"));
    tt = null;
  }
  function h() {
    at++;
    D = "";
    clearTimeout(it);
    p();
    P.onended = null;
    P.pause();
    f();
  }
  function L(t, e = false) {
    if ((h(), r.muted || document.hidden)) return;
    const n = at,
      s = t.filter(Boolean).flatMap((l) =>
        typeof l == "string"
          ? [
              {
                id: l,
                button: null,
              },
            ]
          : [l.dataset.audio, l.dataset.follow].filter(Boolean).map((w) => ({
              id: w,
              button: l,
            })),
      );
    function o() {
      if (n !== at) return;
      if ((f(), (D = ""), r.muted || document.hidden || !s.length)) {
        P.onended = null;
        return;
      }
      const { id: l, button: w } = s.shift();
      if (!Object.prototype.hasOwnProperty.call(LINES, l)) {
        o();
        return;
      }
      D = l;
      w?.isConnected &&
        ((tt = w),
        w.classList.add("playing"),
        w.setAttribute("aria-pressed", "true"),
        w.querySelector("svg:last-of-type use")?.setAttribute("href", "#i-pause"));
      P.onended = o;
      P.src = "audio/" + l + ".mp3";
      P.play().catch((C) => {
        n !== at ||
          l !== D ||
          (h(),
          C.name === "NotAllowedError"
            ? e
              ? ((mt = true), c("#message").classList.add("tap-intro"))
              : rt("请点一下喇叭播放语音。")
            : C.name !== "AbortError" && rt("声音没取到，检查一下网络再点一次。"));
      });
    }
    o();
  }
  function et(t) {
    if (r.muted) {
      rt("已静音，点右上角的声音开关就能听啦。");
      return;
    }
    if ((F && (V(), (c('[data-act="auto"]').textContent = "自动看")), t === tt)) {
      h();
      return;
    }
    L([t]);
  }
  const I = () => c("#message [data-audio]"),
    H = () => a.querySelector(".d-title [data-audio]"),
    G = (t, e) => "total-" + t + "-" + e;
  function lt(t = false, e = "") {
    N() ? L([e, I()], t) : L([e, t && I(), c("#listen"), c("#tip-audio")], t);
  }
  function nt() {
    r.muted || j.open || lt(true);
  }
  const gt = () => d.id + (d.board === "photo" && !r.top ? "b" : "a"),
    N = () => b.length === i;
  function ct(t, e = "level") {
    var n, s;
    Nt();
    clearTimeout(B);
    q = m = y = 0;
    r.current = t;
    d = R[t - 1];
    v = M(d.board, r.top);
    u = v.answers[d.type];
    i = u.length;
    b = (n = r.found)[(s = gt())] ?? (n[s] = []);
    k();
    c("#score").textContent = r.stars.length;
    c("#badge").innerHTML = $("flag") + "第 " + t + " 关";
    c("#question").innerHTML = "找出所有<strong>" + E[d.type] + "</strong>";
    c("#listen").dataset.audio = d.type;
    c("#listen").innerHTML = $("sound") + "听题";
    c("#listen").setAttribute("aria-label", "听题");
    c("#tip").textContent = LINES["tip" + t];
    c("#tip-audio").dataset.audio = "tip" + t;
    c("#tip-audio").innerHTML = $("sound");
    c("#tip-audio").title = "听小狐讲解";
    c("#top").hidden = d.board !== "photo";
    c("#top").textContent = (r.top ? "有顶边" : "无顶边") + " · 点此切换";
    c("#top").setAttribute("aria-pressed", String(r.top));
    U();
    St();
    N() ? T("已找齐 " + i + " 个" + E[d.type] + "！", "good", G(d.type, i)) : x();
    window.scrollTo(0, 0);
    e !== "open" && lt(false, e === "line" ? (r.top ? "line-on" : "line-off") : "");
  }
  function x() {
    T("点小块拼图，再点「收集图形」", "", "play", "hand");
  }
  function T(t, e = "", n = "", s = "") {
    let o = c("#message");
    clearTimeout(it);
    o.className = e;
    const l = (s ? $(s) : "") + `<span>${t}</span>`;
    o.innerHTML = n ? `<button data-audio="${n}" aria-label="${t} 点击听讲解">${l}${$("sound")}</button>` : l;
  }
  function A(t, e, n, s = "") {
    T(t, e, n, s);
    L([I()]);
  }
  function st(t, e = 0, n = "static", s = 0) {
    const { xy: o, faces: l, box: w, polygons: C } = t,
      X = n !== "tiny" && n !== "preview",
      Y = n === "play" || n === "success",
      O = e ? t.inspect(e) : null,
      yt = (J) => J.map(([Q, Z]) => "M" + o[Q].join(" ") + "L" + o[Z].join(" ")).join(""),
      Ft = yt(t.lines.map((J) => [J.a, J.b])),
      te = X ? 4.7 : 9,
      zt = n === "success" || n === "tiny" || n === "demo" ? "#008d74" : "#e78a09";
    let ut = `<svg viewBox="${w}" class="drawing" role="${Y ? "group" : "img"}" aria-label="${Y ? "点击小块选择或取消，拼好后点收集图形" : "图形示意图"}">`;
    if (
      (l.forEach((J, Q) => {
        let Z = !!(e & (1 << Q));
        const K = Y
          ? `role="button" aria-label="第 ${Q + 1} 块" aria-pressed="${Z && n !== "success"}" tabindex="0" data-face="${Q}"`
          : "";
        ut += `<polygon class="face ${Z ? (zt === "#008d74" ? "correct" : "selected") : ""}" points="${C(J)}" ${K}/>`;
      }),
      (ut += `<g pointer-events="none" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${Ft}" stroke="${X ? "#214c69" : "#83aabd"}" stroke-width="${te}" opacity="${n === "demo" ? 0.61 : 1}"/>`),
      O &&
        ((ut += `<path d="${yt(O.boundary)}" stroke="${zt}" stroke-width="${X ? 6.2 : 13}"/>`),
        n === "demo" && O.pairs?.length))
    ) {
      const J = O.corners;
      for (let Q of O.pairs)
        for (let Z of [Q, Q + 2]) {
          const K = o[J[Z]],
            vt = o[J[(Z + 1) % 4]],
            ee = [(K[0] + vt[0]) / 2, (K[1] + vt[1]) / 2];
          let qt = ((Math.atan2(vt[1] - K[1], vt[0] - K[0]) * 180) / Math.PI + 180) % 180;
          qt > 90 && (qt -= 180);
          const Wt = O.pairs.length === 2 && Q === 1,
            Pt = Wt ? "M-12 -10L-3 0L-12 10M1 -10L10 0L1 10" : "M-6 -10L5 0L-6 10";
          ut += `<g transform="translate(${ee}) rotate(${qt})"><path d="${Pt}" stroke="#fff" stroke-width="10"/><path d="${Pt}" stroke="${Wt ? "#7e50df" : "#d96b00"}" stroke-width="5.5"/></g>`;
        }
    }
    X &&
      o.forEach(([J, Q], Z) => {
        const K = O?.corners?.includes(Z);
        (!K && O?.corners && O.boundary.some((vt) => vt.includes(Z))) ||
          (ut += `<circle cx="${J}" cy="${Q}" r="${K ? 7.2 : 6.6}" fill="${K ? zt : "#fff"}" stroke="${K ? zt : "#214c69"}" stroke-width="3.8"/>`);
      });
    s && (ut += `<polygon points="${C(t.inspect(s).corners)}" class="guide"/>`);
    return ut + "</g></svg>";
  }
  function U(t = -1, e = true) {
    const n = c("#diagram");
    n.innerHTML = st(v, m || q, N() ? "static" : q ? "success" : "play", y);
    e && Dt(q);
    t !== -1 &&
      n.querySelector('[data-face="' + t + '"]')?.focus({
        preventScroll: true,
      });
  }
  function Bt(t, e) {
    const { mask: n, slot: s } = t,
      o = `<small>${s}</small>`,
      l = m === n;
    return b.includes(n)
      ? g(
          "review",
          st(v, n, "tiny") + o,
          "slot filled" + (e === n ? " new" : "") + (l ? " matching" : ""),
          `data-slot="${s}" aria-label="查看第 ${s} 格，${t.size} 块拼成的${E[d.type]}"`,
        )
      : l
        ? `<div class="slot preview new" data-slot="${s}" role="img" aria-label="第 ${s} 格预览，等待收集">${st(v, n, "preview")}${o}</div>`
        : `<div class="slot empty" data-slot="${s}" aria-hidden="true">${o}?</div>`;
  }
  function Dt(t = 0) {
    c("#count").innerHTML = `<b>${b.length}</b><small>/ ${i}</small>`;
    const e = c("#tiles"),
      n = i < 5 ? i : i <= 9 ? 3 : i <= 12 ? 4 : 5;
    e.style.setProperty("--cols", n);
    e.style.setProperty("--rows", Math.ceil(i / n));
    e.style.setProperty("--mobile", i <= 6 ? i : Math.ceil(i / 2));
    e.classList.toggle("many", i > 9);
    e.innerHTML = u.map((s) => Bt(s, t)).join("");
    c(".hint span").textContent = N() ? "再玩一次" : "给个提示";
    c(".hint svg use").setAttribute("href", N() ? "#i-restart" : "#i-idea");
  }
  function St() {
    c("#actions").innerHTML = N()
      ? g("review", $("book") + "复习一下", "secondary") +
        g("next", (d.id < 12 ? "下一关" : "闯关小结") + $("next"), "primary")
      : g("clear", $("erase") + "清空选择", "secondary") + g("collect", $("collect") + "收集图形", "primary");
  }
  function Tt(t, e = false) {
    if (!N())
      if (
        ((D.startsWith("pick-") || D === "ready") && h(),
        (q = 0),
        clearTimeout(B),
        (m ^= 1 << t),
        U(e ? t : -1),
        y && m === y)
      )
        A("选对了！点「收集图形」吧。", "good", "ready", "check");
      else if (y) T("沿着闪光的边，把里面选满。", "accent", "hint");
      else if (m) {
        const n = _(m),
          s = u.find((w) => w.mask === m),
          o = s
            ? b.includes(m)
              ? "第 " + s.slot + " 格已收集。"
              : "点收集放入第 " + s.slot + " 格。"
            : "点一下可以取消。";
        T("已选 " + n + " 块，" + o, "accent", "pick-" + n);
        const l = I();
        r.muted ||
          (it = setTimeout(() => {
            !D && l.isConnected && !j.open && L([l]);
          }, 450));
      } else x();
  }
  function Et() {
    const t = m || y;
    clearTimeout(B);
    q = m = y = 0;
    U();
    t ? A("已清空，可以重新选啦。", "accent", "clear") : x();
  }
  function Gt() {
    if (!m) {
      A("先点图中的小块，再点收集。", "accent", "empty", "hand");
      return;
    }
    const t = v.inspect(m);
    if (b.includes(m)) {
      m = 0;
      U();
      A("这个已经收集过啦，换一个试试！", "warn", "repeat");
      return;
    }
    if (t.type !== d.type) {
      let n =
        t.type === "apart"
          ? "apart"
          : t.n > 4
            ? "sides-" + t.n
            : d.type === "tri" && t.n === 4
              ? "four"
              : t.type === "other"
                ? "none-parallel"
                : "is-" + t.type;
      LINES[n] || (n = "miss");
      const s =
        n === "apart"
          ? "要沿着边连起来哦。"
          : n.startsWith("sides-")
            ? "外圈有 " + t.n + " 条边，再试试。"
            : LINES[n];
      A(s, "warn", n);
      return;
    }
    q = m;
    b.push(m);
    m = y = 0;
    const e = N() && !r.stars.includes(d.id);
    e && r.stars.push(d.id);
    k();
    c("#score").textContent = r.stars.length;
    N()
      ? ((q = 0), U(), St(), T("已找齐 " + i + " 个" + E[d.type] + "！", "good", G(d.type, i)), _t(e))
      : (U(),
        A("找到了！已收集 " + b.length + " 个。", "good", "found-" + b.length, "check"),
        (B = setTimeout(() => {
          let n = document.activeElement?.dataset.face;
          q = 0;
          U(n === undefined ? -1 : Number(n), false);
        }, 850)));
  }
  function Jt() {
    if (N()) {
      r.found[gt()] = [];
      ct(d.id);
      return;
    }
    clearTimeout(B);
    q = m = 0;
    y = u.find((t) => !b.includes(t.mask)).mask;
    U();
    A("把闪光边框里的小块都选上。", "accent", "hint");
  }
  function V() {
    clearInterval(F);
    F = 0;
  }
  function Nt() {
    h();
    V();
    $t = "";
    j.open && j.close();
  }
  function dt(t, e, n = "", s = "") {
    V();
    h();
    $t = s;
    a.querySelector("#audio-error") && document.body.append(c("#audio-error"));
    a.innerHTML =
      `<div class="d-title"><h2 id="dialog-title">${t}</h2>${n ? pt(n) + g("volume", "", "volume") : ""}${g("close", $("x"), "close", 'aria-label="关闭"')}</div>` +
      e;
    ht();
    j.open || j.showModal();
    j.scrollTop = 0;
  }
  function Qt() {
    const t = (e, n, s) =>
      `<div class="map-label">${e}</div><div class="map-list" style="--items:${s}">${R.slice(n - 1, n - 1 + s)
        .map((o) => {
          const l = r.stars.includes(o.id);
          return g(
            "level",
            `<strong>${o.id}</strong>${E[o.type]}${l ? $("star") : ""}`,
            "map-item" + (o.id === d.id ? " current" : "") + (l ? " done" : ""),
            `data-level="${o.id}" aria-label="第 ${o.id} 关，${o.title}，${E[o.type]}${l ? "，已完成" : ""}"`,
          );
        })
        .join("")}</div>`;
    dt(
      "关卡地图",
      t("先学会拼图形", 1, 4) +
        t("再按顺序数", 5, 5) +
        t("挑战照片里的题", 10, 3) +
        '<p class="fine">照片的顶边有点淡，最后三关可以切换有无顶边。<br>浅色辅助线不计入图形。两种画法分别保存进度。</p>' +
        g("quiz", $("test") + "来一次小测验", "subtle wide"),
      "map",
      "map",
    );
    L([H()]);
  }
  function jt(t, e = false) {
    dt(
      "怎么玩？",
      `<ol class="steps"><li>点一下选中小块，再点一下就取消。沿外圈数边，一条直线只算一条边。</li><li>收集册按小块数量从少到多排。拼对时，对应的格子会变黄。点「收集图形」就能把它变绿。</li><li>点绿色的小图能回看。遇到困难时，试试「给个提示」或「看演示」。</li></ol>
  <div class="topic">${Object.keys(E)
    .map((n) => g("type", E[n], n === t ? "on" : "", 'data-type="' + n + '"'))
    .join("")}</div>
  ${ft("rule-" + t, "mint")}${g("close", "我会了，开始找！", "primary wide")}`,
      "play",
      "help",
    );
    L([!e && H(), a.querySelector(".note [data-audio]")]);
  }
  function Kt() {
    if (d.id === 12) return Ut();
    ct(d.id + 1);
  }
  function Rt() {
    return Mt(
      19,
      (t) =>
        `<i class="spark" style="--x:${Math.cos(t * 3.56) * (62 + (t % 4) * 22)}px;--y:${Math.sin(t * 3.56) * 44 + 40}px;--r:${t * 65}deg;background:${["#ffb622", "#ec7765", "#5abfd5", "#22b391"][t % 4]}"></i>`,
    ).join("");
  }
  function It(t, e, n) {
    return t.key === "photo" && e === "trap"
      ? n.horizontal
        ? "横着放"
        : "斜着放"
      : t.key === "split" || t.key === "split3"
        ? Math.max(...n.corners.map((s) => t.pts[s][1])) === 1
          ? "中线做底"
          : "最下边做底"
        : t.key.startsWith("stack")
          ? n.size + " 层"
          : e === "tri" && (t.key.startsWith("net") || t.key === "photo")
            ? {
                1: "小",
                4: t.key === "net3" ? "中" : "大",
                9: "大",
              }[n.size] + "三角形"
            : n.size === 1
              ? "单独一块"
              : n.size + " 块拼成";
  }
  function Ht(t, e, n = null) {
    const s = new Map();
    for (const o of t.answers[e]) {
      const l = It(t, e, o);
      s.set(l, (s.get(l) || 0) + 1);
    }
    return [...s]
      .map(([o, l]) => `<span class="group ${n && o === It(t, e, n) ? "current" : ""}">${o} ${l} 个</span>`)
      .join(" ＋ ");
  }
  function _t(t) {
    const e = r.stars.length === 12;
    dt(
      "第 " + d.id + " 关 · " + d.title,
      `<div class="celebrate">${Rt()}${$("star", "medal")}<div class="big">${e ? "十二关全通啦！" : "全部找齐啦！"}</div><p>一共有 ${i} 个${E[d.type]}</p></div>
  <p class="breakdown">${Ht(v, d.type)}</p>
  <div class="row">${g("demo", $("demo") + "看数法", "secondary")}${g("next", (d.id === 12 ? "闯关小结" : "下一关") + $("next"), "primary")}</div>`,
      G(d.type, i),
      "win",
    );
    t && (H().dataset.follow = e ? "finish" : "win");
    L([H()]);
  }
  function Ut() {
    const t = r.stars.length,
      e = R.find((n) => !r.stars.includes(n.id));
    dt(
      "闯关小结",
      `<div class="celebrate">${$("star", "medal")}<div class="big">${t} / 12 颗星</div><p>${t === 12 ? "恭喜你，十二关全部完成！" : "还有 " + (12 - t) + " 关，继续加油！"}</p></div>
  <div class="note mint">先小后大，按顺序数。<br>沿外圈看直边，方向变了也要算。</div><div class="row">${e ? g("level", "继续第 " + e.id + " 关", "secondary", 'data-level="' + e.id + '"') : g("map", "关卡地图", "secondary")}${g("quiz", "小测验", "primary")}</div>`,
      t === 12 ? "finish" : "summary",
      "summary",
    );
    L([H()]);
  }
  function kt(t, e, n = 1, s = "demo") {
    const o = s === "review" ? t.answers[e].filter((C) => b.includes(C.mask)) : t.answers[e],
      l = Math.max(
        0,
        o.findIndex((C) => C.slot === n),
      );
    S = {
      m: t,
      type: e,
      index: l,
      list: o,
      kind: s,
    };
    const w = s === "quiz-demo" ? "quiz-back" : "close";
    dt(
      (s === "review" ? "我的收集册" : "数一数") + " · " + E[e],
      `<div class="paper" id="view"></div>
 <div class="sum" id="step-line"></div>
 <div class="breakdown" id="groups"></div><div class="pips" id="pips"></div>
 <div class="row play-steps" ${o.length === 1 ? "hidden" : ""}>${g("prev", "上一个", "secondary")}${g("auto", "自动看", "subtle")}${g("advance", "下一个", "primary")}</div>
 <p class="fine">${e === "tri" ? "看绿色的外圈，里面的线不用数。" : "箭头标记相同的两条边互相平行。"}</p>
 <div class="between"><button class="row" data-audio="rule-${e}">${$("sound")}听特征</button>${g(w, s === "quiz-demo" ? "回到小测验" : "回去试试" + $("next"), "subtle")}</div>`,
      "demo",
      s,
    );
    ot(l, s === "review" ? "step" : "intro");
  }
  function ot(t, e = "step") {
    const { m: n, type: s, list: o, kind: l } = S;
    S.index = t;
    const w = o[t];
    c("#view").innerHTML = st(n, w.mask, "demo");
    c("#groups").hidden = l === "review";
    l !== "review" && (c("#groups").innerHTML = Ht(n, s, w));
    const C = t === o.length - 1;
    let X = w.size === 1 ? "单独 1 块" : w.size + " 块拼成";
    s === "trap" && n.key === "photo" && (X += w.horizontal ? " · 横着放" : " · 斜着放");
    const Y = l === "review" ? `第 <b>${w.slot}</b> 格` : `第 <b>${w.slot}</b> / ${o.length} 个`;
    if (
      ((c("#step-line").innerHTML = `${Y} · ${X}`),
      (c("#pips").innerHTML = o
        .map((O, yt) => g("step", String(O.slot), yt === t ? "active" : "", 'data-index="' + yt + '"'))
        .join("")),
      (c('[data-act="prev"]').disabled = t === 0),
      (c('[data-act="advance"]').textContent = C ? "从头看" : "下一个"),
      C && V(),
      (c('[data-act="auto"]').textContent = F ? "暂停" : "自动看"),
      e !== "silent")
    ) {
      const O = C && l !== "review" ? G(s, o.length) : null;
      L([e === "intro" && H(), "step-" + w.slot, O]);
    }
  }
  function Vt() {
    if (F) {
      V();
      h();
      ot(S.index, "silent");
      return;
    }
    S.index === S.list.length - 1 && (S.index = 0);
    F = setInterval(() => ot(S.index + 1), 2e3);
    ot(S.index);
  }
  function At(t) {
    for (let e = t.length - 1; e > 0; e--) {
      const n = Math.floor(Math.random() * (e + 1));
      [t[e], t[n]] = [t[n], t[e]];
    }
    return t;
  }
  const Xt = (t) => t[Math.floor(Math.random() * t.length)];
  function Yt() {
    const t = {
      tri: ["net2", "fan4", "split", "fan3", "net3", "split3"],
      para: ["strip3", "strip4", "grid", "net2", "diagonal"],
      trap: ["stack3", "stack4", "fence", "fence4", "net2", "diagonal"],
    };
    W = {
      index: 0,
      items: Object.keys(t).map((e) => {
        let n = M(Xt(t[e])),
          s = n.answers[e].length;
        const o = At([s, ...At([-2, -1, 1, 2, 3].map((l) => l + s).filter((l) => l > 0)).slice(0, 3)]);
        return {
          type: e,
          m: n,
          n: s,
          options: o,
          answer: null,
        };
      }),
    };
    xt();
  }
  function xt(t = true) {
    const { index: e, items: n } = W,
      s = n[e],
      o = s.answer !== null,
      l = s.answer === s.n,
      w = l ? "right" : s.answer < s.n ? "low" : "high",
      C = l
        ? "答对了！一共有 " + s.n + " 个。"
        : (s.answer < s.n ? "少数了" : "多数了") + "，一共有 " + s.n + " 个。";
    dt(
      "小测验 · " + (e + 1) + " / 3",
      `<h3 class="quiz-q">${LINES["quiz-" + s.type]}</h3><div class="paper">${st(s.m)}</div>
 <div class="opts">${s.options.map((Y) => g("answer", String(Y), o ? (Y === s.n ? "yes" : Y === s.answer ? "no" : "") : "", 'data-value="' + Y + '" ' + (o ? "disabled" : ""))).join("")}</div>
 ${o ? ft(w, l ? "mint" : "warm", C) + `<div class="row">${g("quiz-demo", "看演示", "secondary")}${g("quiz-next", e === 2 ? "看成绩" : "下一题", "primary")}</div>` : '<p class="fine">先小后大，自己数一遍，再选答案。</p>'}`,
      "quiz-" + s.type,
      "quiz",
    );
    const X = o ? a.querySelector(".note [data-audio]") : H();
    o && (X.dataset.follow = G(s.type, s.n));
    t && L([X]);
  }
  function Zt() {
    if (++W.index < 3) return xt();
    Ct();
  }
  function Ct(t = true) {
    const e = W.items.filter((n) => n.answer === n.n).length;
    dt(
      "小测验成绩",
      `<div class="celebrate">${$("star", "medal")}<div class="big">答对 ${e} / 3 题</div></div>${W.items.map((n, s) => `<div class="between note ${n.answer === n.n ? "mint" : "warm"}"><span>${E[n.type]}<br>选了 ${n.answer} 个，共 ${n.n} 个</span>${g("result-demo", "看数法", "secondary", 'data-index="' + s + '"')}</div>`).join("")}<div class="row">${g("close", "回到闯关", "secondary")}${g("quiz", "再测一次", "primary")}</div>`,
      "score-" + e,
      "result",
    );
    t && L([H()]);
  }
  function Ot(t) {
    const e = W.items[t];
    kt(e.m, e.type, 1, "quiz-demo");
  }
  const Lt = {
    volume: wt,
    map: Qt,
    help: () => jt(d.type),
    type: (t) => jt(t.dataset.type, true),
    line: () => {
      r.top = !r.top;
      ct(d.id, "line");
    },
    level: (t) => ct(Number(t.dataset.level)),
    close: () => ($t === "quiz-demo" ? Lt["quiz-back"]() : Nt()),
    clear: Et,
    collect: Gt,
    hint: Jt,
    next: Kt,
    demo: () => kt(v, d.type),
    review: (t) => kt(v, d.type, Number(t.dataset.slot || 1), "review"),
    prev: () => {
      V();
      ot(S.index - 1);
    },
    advance: () => {
      V();
      ot((S.index + 1) % S.list.length);
    },
    step: (t) => {
      V();
      ot(Number(t.dataset.index));
    },
    auto: Vt,
    quiz: Yt,
    answer: (t) => {
      W.items[W.index].answer = Number(t.dataset.value);
      xt();
    },
    "quiz-next": Zt,
    "quiz-demo": () => Ot(W.index),
    "result-demo": (t) => Ot(Number(t.dataset.index)),
    "quiz-back": () => (W.index === 3 ? Ct(false) : xt(false)),
  };
  document.addEventListener("click", (t) => {
    if (mt) {
      if (t.target.closest("#message [data-audio]")) {
        nt();
        return;
      }
      t.target.closest("button") ? p() : nt();
    }
    const e = t.target.closest("[data-face]");
    if (e) {
      Tt(Number(e.dataset.face));
      return;
    }
    const n = t.target.closest("button");
    if (!(!n || n.disabled)) {
      if (n.dataset.audio) {
        et(n);
        return;
      }
      Lt[n.dataset.act]?.(n);
    }
  });
  document.addEventListener("keydown", (t) => {
    const e = t.target.closest("[data-face]");
    e && ["Enter", " "].includes(t.key) && (t.preventDefault(), mt && nt(), Tt(Number(e.dataset.face), true));
    t.key === "Escape" && !j.open && !N() && Et();
  });
  j.addEventListener("cancel", (t) => {
    t.preventDefault();
    Lt.close();
  });
  j.addEventListener("click", (t) => {
    t.target === j && Lt.close();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (h(), V(), S && j.open && c("#view") && ot(S.index, "silent"));
  });
  window.addEventListener("pagehide", () => {
    h();
    V();
  });
  ct(r.current, "open");
  ht();
  document.hidden
    ? document.addEventListener("visibilitychange", nt, {
        once: true,
      })
    : nt();
})();
