(() => {
  const getById = (e) => document.getElementById(e),
    E = getById("board"),
    P = getById("side"),
    Ce = {
      play: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M10 8l6 4-6 4Z",
      pause: "M8 5v14M16 5v14",
      next: "M5 12h14M13 5l7 7-7 7",
      back: "M19 12H5M11 5l-7 7 7 7",
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 010 8m3-11a10 10 0 010 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0l6-6",
      ruler: "M2 19h20L2 3zM7 19v-3m4 3v-2M7 12l3 2H7z",
      target: "M21.5 12a9.5 9.5 0 1 1-9.5-9.5m5 9a5 5 0 1 1-5-5m0 5 7-7m0-3v3h3l-3 3h-3V5Z",
      pen: "M4 16L16 4q1.5-1.5 3 0l1 1q1.5 1.5 0 3L8 20l-5 1zM14 6l4 4m-5 10h8",
      reset: "M3 4v6h6M3.4 10A9 9 0 1 1 5 18",
      expand: "M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5",
      contract: "M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6",
      align: "M12 2v5m0 10v5M2 12h5m10 0h5m3 0a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 12h.1",
      zoom: "M16 16l6 6m-4-12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 6v8m-4-4h8",
      switch: "M3 7h18l-4-4m4 14H3l4 4",
      add: "M4 12h16M12 4v16",
      sub: "M4 12h16",
      check: "M4 12l5 5L20 6",
      rotate: "M20 5v6h-6m6 0a8.5 8.5 0 1 0-2.5 7.5",
      move: "M2 12h20M5 9l-3 3 3 3m14-6 3 3-3 3M12 2v20M9 5l3-3 3 3M9 19l3 3 3-3",
      lamp: "M9 18h6q0-2 2-4a7 7 0 1 0-10 0q2 2 2 4M10 21h4",
      x: "M5 5l14 14M5 19L19 5",
    },
    M = (e) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${Ce[e]}"/></svg>`,
    $ = (e, t, n = "", i = "") => `<button data-a="${e}" class="${n}" ${i}>${t}</button>`,
    F = Math.PI / 180,
    ke = Math.round,
    V = (e, t, n) => Math.min(n, Math.max(t, e)),
    z = (e) => ((e % 360) + 360) % 360,
    ee = (e, t) => z(e - t + 180) - 180,
    p = (e, t, n = 0, i = 0) => [n + Math.cos(e * F) * t, i - Math.sin(e * F) * t],
    H = (e, t, n, i, r = "") => `<path d="M${e}L${t}" fill="none" stroke="${n}" stroke-width="${i}" ${r}/>`,
    q = (e, t, n, i = "") => `<circle cx="${e[0]}" cy="${e[1]}" r="${t}" fill="${n}" ${i}/>`,
    te = (e, t, n, i, r = "") =>
      `<text x="${e[0]}" y="${e[1]}" dy=".34em" text-anchor="middle" font-weight="700" font-size="${i}" fill="${n}" ${r}>${t}</text>`,
    fe = (e, t, n) => `M${p(e, n)}A${n} ${n} 0 0 ${e > t ? 1 : 0} ${p(t, n)}`,
    G = (e, t) => {
      for (const n in t) e.setAttribute(n, t[n]);
    },
    ne = "#2166ec",
    R = "#fa7519",
    Z = "#203e63",
    Le = "#1751b7",
    ve = () => ({
      a: 0,
      b: 60,
      x: 0,
      y: 0,
      r: 0,
      dir: 1,
      show: true,
      zoom: false,
    });
  let Ae = ve(),
    a = Ae,
    l = "free",
    v,
    ie = {},
    d = null,
    T = null,
    He,
    he = 0,
    ge = 0,
    k = true,
    J = new Audio(),
    m = new Audio();
  let oe = false,
    re = [-410, -414, 820, 520],
    X = "",
    pe = 0;
  const Ee = (e) => "./audio/" + e + ".mp3",
    De = [
      "第一步，对准顶点。移动量角器，让量角器的中心和角的顶点重合。",
      "第二步，对齐零刻度线。转动量角器，让零刻度线和角的一条边重合。",
      "第三步，读出度数。从右边的零刻度开始，沿着内圈数到另一条边。看，这个角是六十度。",
    ];
  try {
    k = localStorage.getItem("math.arc.sound") !== "0";
  } catch {}
  function Me() {
    getById("sound").innerHTML = M(k ? "sound" : "mute");
    const e = k ? "关闭声音" : "开启声音";
    G(getById("sound"), {
      "aria-label": e,
      title: e,
      "aria-pressed": k,
    });
  }
  function x(e = "tap") {
    !k || !m.paused || ((J.volume = 0.53), (J.src = Ee(e)), J.play().catch(() => {}));
  }
  function O(e) {
    clearTimeout(He);
    getById("message").textContent = e;
    getById("message").classList.add("show");
    He = setTimeout(() => getById("message").classList.remove("show"), 2100);
  }
  function C() {
    return ke(Math.abs(ee(a.b, a.a)));
  }
  function K() {
    let e = ee(a.b, a.a);
    e !== 0 && Math.abs(e) !== 180 && (a.dir = Math.sign(e));
    return a.dir;
  }
  function ce() {
    return z(a.a + (K() === 1 ? 0 : 180));
  }
  function ue() {
    return Math.hypot(a.x, a.y) < 0.1;
  }
  function be() {
    return ue() && Math.abs(ee(a.r, ce())) < 0.1;
  }
  function ye() {
    return K() === 1 ? "内圈" : "外圈";
  }
  function _(e) {
    a.b = z(a.a + K() * V(ke(e), 0, 180));
  }
  function qe() {
    return l === "free" || (l === "teach" ? d.idx === 2 && d.t > 0.72 : v.state !== "todo");
  }
  function N(e) {
    return l === "free" || (l === "draw" && v.state === "todo" && e === "b");
  }
  const we = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function Q(e = false) {
    let t = [
      [-410, -414],
      [410, 106],
    ];
    for (const f of [a.a, a.b]) t.push(p(f, 374));
    if (a.show) {
      for (let f = 0; f <= 180; f += 3) t.push(p(f + a.r, 335, a.x, a.y));
      for (let f of [-333, 333])
        t.push([
          a.x + f * Math.cos(a.r * F) + 56 * Math.sin(a.r * F),
          a.y - f * Math.sin(a.r * F) + 56 * Math.cos(a.r * F),
        ]);
    }
    const n = t.slice(2).map((f) => f[0]),
      i = t.slice(2).map((f) => f[1]);
    let r = Math.min(-410, Math.min(...n) - 34),
      o = Math.max(410, Math.max(...n) + 34),
      c = Math.min(-414, Math.min(...i) - 34),
      b = Math.max(106, Math.max(...i) + 34);
    b > 155 && Math.min(...i) > -350 && (c = Math.min(-120, Math.min(...i) - 42));
    let u = Math.max(o - r, ((b - c) * 820) / 520),
      L = (u * 520) / 820,
      A = [(o + r - u) / 2, (c + b - L) / 2, u, L],
      D = re;
    cancelAnimationFrame(pe);
    l === "teach" && (A = [-451, -431, 902, 572]);
    const g = (f) => {
      re = D.map((h, y) => h + (A[y] - h) * f);
      E.setAttribute("viewBox", re.join(" "));
    };
    if (!e || we || A.every((f, h) => Math.abs(f - re[h]) < 1)) {
      g(1);
      return;
    }
    let j = performance.now();
    function W(f) {
      let h = V((f - j) / 190, 0, 1);
      g(1 - (1 - h) ** 3);
      h < 1 && (pe = requestAnimationFrame(W));
    }
    pe = requestAnimationFrame(W);
  }
  function Ve() {
    let e = "",
      t = "",
      n = "";
    for (let i = 0; i <= 180; i++) {
      const r = i % 10 === 0,
        o = i % 5 === 0;
      if (
        ((e += H(
          p(i, 326),
          p(i, r ? 288 : o ? 300 : 311),
          r ? "#163e67" : "#356084",
          r ? 2.8 : o ? 2.05 : 1.28,
        )),
        r)
      ) {
        let c = 180 - i;
        n += `<g transform="rotate(${90 - i})">${te([0, -269], c, Z, 22.5, `id="out${c}"`)}${te([0, -235], i, Le, 22.5, `id="in${i}"`)}</g>`;
      }
    }
    for (let i = 0; i < 2; i++)
      for (let r = 0; r <= 48; r++) {
        let o = (i ? 1 : -1) * (67 + r * 5);
        t += H([o, 26], [o, r % 10 === 0 ? 10 : r % 5 === 0 ? 14 : 19], "#507ca2", r % 10 === 0 ? 1.8 : 1.1);
      }
    getById("rdigits").innerHTML = n;
    getById("ticks").innerHTML = e;
    getById("smallTicks").innerHTML = t;
  }
  function je() {
    let e = `translate(${a.x} ${a.y}) rotate(${-a.r})`;
    for (const n of ["rface", "rdigits"])
      G(getById(n), {
        transform: e,
        visibility: a.show ? "visible" : "hidden",
      });
    if (X) {
      let n = getById(X);
      n.setAttribute("fill", X.startsWith("in") ? Le : Z);
      n.removeAttribute("style");
      X = "";
    }
    const t = C();
    a.show &&
      be() &&
      t % 10 === 0 &&
      qe() &&
      t > 0 &&
      ((X = (K() === 1 ? "in" : "out") + t),
      G(getById(X), {
        fill: "#c14b00",
        style: "paint-order:stroke;stroke:#fff5db;stroke-width:6;stroke-linejoin:round",
      }));
  }
  function I() {
    const e = C(),
      t = K(),
      n = a.a,
      i = n + t * e,
      r = (n + i) / 2,
      o = qe(),
      c = l === "teach",
      b = e < 10;
    je();
    const u = getById("spot");
    G(u, {
      visibility: c && d.idx === 0 ? "visible" : "hidden",
      r: c ? 17 + 8 * Math.sin(d.t * 20) : 0,
    });
    let L = e
      ? `<path d="${fe(n, i, 121)}L0 0Z" fill="url(#wedge)"/><path d="${fe(n, i, 121)}" stroke="${R}" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : "";
    if (e === 90) {
      const h = p(n, 42),
        y = p(i, 42),
        w = [h[0] + y[0], h[1] + y[1]];
      L = `<path d="M0 0L${h} ${w} ${y}Z" fill="#ffe3b6"/>` + H(h, w, R, 4) + H(y, w, R, 4);
    }
    o &&
      e >= 24 &&
      (L += te(
        p(r, e === 90 ? 113 : 161),
        e + "°",
        "#de5d09",
        29,
        'style="paint-order:stroke;stroke:#fff9ef;stroke-width:6;stroke-linejoin:round"',
      ));
    getById("sector").innerHTML = L;
    const A = p(n, b ? 162 : 373),
      D = p(i, 373);
    let g = "";
    for (let [h, y, w] of [
      [n, A, ne],
      [i, D, R],
    ]) {
      const B = p(h, 373);
      g += H([0, 0], B, "#fff", 9, 'opacity=".83"') + H([0, 0], B, w, 6.4, 'stroke-linecap="round"');
    }
    e === 0 && (g += H([0, 0], D, ne, 3.5, 'stroke-dasharray="11 9"'));
    getById("rays").innerHTML = g;
    let j = "";
    if (a.show && be() && e > 0) {
      const h = p(i, 323);
      if (((j += H(p(i, 332), p(i, 294), R, 3.5)), c && d.idx === 2)) {
        let y = V((d.t - 0.22) * 1.95, 0, 1) * e;
        j +=
          `<path d="${fe(n, n + t * y, 211)}" stroke="#1965f0" fill="none" stroke-width="5" stroke-linecap="round"/>` +
          q(p(n + t * y, 211), 9, ne);
        for (let w = 0; w <= y; w += 10) j += q(p(w, 235), 20, "none", 'stroke="#ed9613" stroke-width="3"');
      }
    }
    c && d.idx === 1 && (j += H([0, 0], p(a.r, 322), "#f99816", 5, 'stroke-dasharray="10 7"'));
    getById("cues").innerHTML = j;
    const W = (h, y, w) => {
      const B = N(h),
        et = h === "a";
      return `<g ${B ? `data-drag="${h}"` : ""}>${B ? q(y, 28, w, 'class="halo" opacity=".17"') : ""}${q(y, B ? 19 : 10, w, 'stroke="white" stroke-width="4"')}${B ? q(y, 5.7, "white") + q(y, 39, "transparent") : ""}</g>`;
    };
    let f = q([0, 0], 8, Z, 'stroke="white" stroke-width="3"');
    if (((!a.show || !ue()) && (f += te([0, 32], "O", Z, 20)), a.show)) {
      let h = c && d.idx === 0 ? "#eb840d" : Z;
      f += `<g transform="translate(${a.x} ${a.y})" data-drag="move">${q([0, 0], 17, "#fff", `stroke="${h}" stroke-width="3"`)}<path d="M-26 0H26M0 -26V26" stroke="${h}" stroke-width="2.7"/>${q([0, 0], 4.8, h)}${q([0, 0], 42, "transparent")}</g>`;
    }
    getById("handles").innerHTML = W("a", A, ne) + W("b", D, R) + f;
    l === "free" && Ze();
    Be();
  }
  function Be() {
    let e = getById("magnifier");
    if (((e.hidden = !a.zoom || !a.show || l === "teach"), e.hidden)) return;
    e.classList.toggle("other", p(a.b, 1)[0] < 0);
    e.classList.toggle("tight", Math.abs(p(a.b, 1)[0]) < 0.34);
    const t = z(a.b - a.r);
    if (!ue() || t > 180) {
      e.textContent = "先点「自动对齐」，再看刻度。";
      return;
    }
    let n = '<rect width="300" height="102" rx="12" fill="#ecf6ff"/>';
    for (let i = Math.max(0, t - 10); i <= Math.min(180, t + 10); i++) {
      let r = 150 + (t - i) * 14;
      n += H([r, 5], [r, i % 5 ? 20 : 30], Z, i % 5 ? 1 : 2);
      i % 5 === 0 && r > 17 && r < 283 && (n += te([r, 46], 180 - i, Z, 16) + te([r, 72], i, Le, 16));
    }
    n +=
      '<path d="M150 0V31M150 102V84" stroke="#fa7519" stroke-width="3"/><path d="M144 91L150 81L156 91Z" fill="#fa7519"/>';
    e.innerHTML = `<svg viewBox="0 0 300 102">${n}</svg>`;
  }
  function Ne(e) {
    let t = e > 90 ? 24 : 13,
      n = 31,
      i = 22;
    e === 180 && (t = 26);
    const r = p(e, i, t, n);
    return `<svg viewBox="0 0 52 36" aria-hidden="true"><g transform="translate(${t},31)"><path d="${fe(0, e, 10)}L0 0Z" fill="#ffdfac" stroke="#ffa633" stroke-width="1.2"/></g>${H([t, n], [t + i, n], ne, 3.5, 'stroke-linecap="round"')}${H([t, n], r, R, 3.5, 'stroke-linecap="round"')}${q([t, n], 2.5, Z)}</svg>`;
  }
  function Pe() {
    const e = [30, 45, 60, 90, 120, 180]
      .map((t) => $("preset:" + t, Ne(t) + t + "°", "", 'aria-pressed="false"'))
      .join("");
    P.innerHTML = `<div class="free-controls"><div class="control"><div class="row"><h2>当前角度</h2>${$("flip", M("switch") + "左右翻转", "subtle")}</div>
 <div class="tune">${$("minus", M("sub"), "nudge", 'aria-label="减小一度" title="减小一度"')}<button id="reading" data-a="exact" title="点击输入角度"></button><div id="exact" hidden><input inputmode="numeric" id="degree" maxlength="3" aria-label="输入角度" enterkeyhint="done">°${$("accept", M("check"), "", 'aria-label="确定角度"')}</div>${$("plus", M("add"), "nudge", 'aria-label="增加一度" title="增加一度"')}</div>
 <div class="defs"><b id="kind"></b><span id="meaning"></span></div>
 <div class="track"><input type="range" min="0" max="180" step="1" id="slider" aria-label="调整角度"><div class="scale"><span>0°</span><span>90°</span><span>180°</span></div></div></div>
 <div class="presets"><h3>常用角度</h3><div class="choices">${e}</div></div></div>`;
    getById("slider").oninput = (t) => {
      _(+t.target.value);
      I();
      Q();
    };
    getById("slider").onchange = () => x();
    getById("degree").oninput = (t) => (t.target.value = t.target.value.replace(/[^0-9]/g, "").slice(0, 3));
    getById("degree").onkeydown = (t) => {
      t.key === "Enter" && (t.preventDefault(), me(true));
      t.key === "Escape" && me(false);
    };
    getById("degree").onblur = () => me(true);
  }
  function me(e) {
    if (!getById("exact") || getById("exact").hidden) return;
    const t = getById("degree").value;
    if (((getById("exact").hidden = true), (getById("reading").hidden = false), e && t !== "")) {
      if (Number(t) > 180) {
        O("请输入 0 到 180 之间的整数");
        return;
      }
      _(Number(t));
      I();
      Q();
      x();
    }
  }
  function Te(e) {
    return e === 0
      ? ["零角", "两条边重合", "blue"]
      : e < 90
        ? ["锐角", "大于 0°，小于 90°", "green"]
        : e === 90
          ? ["直角", "正好是 90°", "blue"]
          : e < 180
            ? ["钝角", "大于 90°，小于 180°", "orange"]
            : ["平角", "正好是 180°", "purple"];
  }
  function Ze() {
    let e = C(),
      [t, n, i] = Te(e);
    getById("reading").innerHTML = e + "<sup>°</sup>";
    getById("kind").textContent = t;
    getById("meaning").textContent = n;
    getById("reading").setAttribute("aria-label", e + "度，点此输入角度");
    getById("kind").dataset.color = i;
    let r = getById("slider");
    r.style.setProperty("--fill", (e / 180) * 100 + "%");
    r.value = e;
    G(r, {
      "aria-valuetext": e + "度，" + t,
    });
    for (let o of P.querySelectorAll(".choices button"))
      o.setAttribute("aria-pressed", o.dataset.a === "preset:" + e);
    P.querySelector("[data-a=minus]").disabled = e === 0;
    P.querySelector("[data-a=plus]").disabled = e === 180;
  }
  function xe() {
    let e = l === "teach",
      t = l === "free";
    document.body.classList.toggle("teaching", e);
    for (let i of document.querySelectorAll("nav button,#teach"))
      i.setAttribute("aria-pressed", i.dataset.a === l);
    getById("ruler").setAttribute("aria-pressed", a.show);
    getById("zoom").setAttribute("aria-pressed", a.zoom);
    getById("align").disabled = getById("zoom").disabled = !a.show;
    let n = e
      ? ["把中心对准角的顶点", "让右边的 0° 线对齐蓝边", "沿蓝色内圈，从 0° 读到 60°"][d.idx]
      : t
        ? '<span><i class="pair"></i>拖圆点调角度</span>'
        : l === "draw"
          ? "<span>拖动橙点画角</span>"
          : "<span>找到蓝边对应的 0°</span>";
    !e && a.show && (n += `<span>${M("move")}拖中心移尺</span><span>${M("rotate")}拖尺面旋转</span>`);
    getById("hint").innerHTML = n;
    getById("reset").title = e ? "重新演示" : t ? "恢复初始角度" : "重置本题图形";
    G(getById("reset"), {
      "aria-label": getById("reset").title,
    });
  }
  function ae() {
    l === "free" ? Pe() : l === "teach" ? We() : Ke();
    xe();
    I();
    Q();
  }
  function Qe() {
    a.r = ce();
    a.x = a.y = 0;
    I();
    Q(true);
    x("align");
    O(K() === 1 ? "已对齐蓝边，从内圈 0° 读起" : "已对齐蓝边，从外圈 0° 读起");
  }
  function Fe(e) {
    const t = E.createSVGPoint();
    t.x = e.clientX;
    t.y = e.clientY;
    const n = t.matrixTransform(E.getScreenCTM().inverse());
    return [n.x, n.y];
  }
  function U(e, t) {
    return z(ke(Math.atan2(-t, e) / F));
  }
  function S(e, t) {
    return Math.hypot(e[0] - t[0], e[1] - t[1]);
  }
  function Re(e) {
    if (l === "teach" || T || e.button !== 0) return;
    let t = Fe(e),
      [n, i] = t;
    const r = re[2] / E.getBoundingClientRect().width,
      o = V(r * 22, 34, 65),
      c = C() < 10,
      b = p(a.a, c ? 162 : 373),
      u = p(a.b, 373);
    let L = [a.x, a.y],
      A = S(t, [0, 0]),
      D = S(t, L),
      g,
      j,
      W;
    if (N("b") && S(t, u) <= o && (!N("a") || S(t, u) <= S(t, b))) g = "b";
    else if (N("a") && S(t, b) <= o) g = "a";
    else if (a.show && D <= o) g = "move";
    else {
      let f = Math.abs(ee(U(n, i), a.a)),
        h = Math.abs(ee(U(n, i), a.b)),
        y = (n - a.x) * Math.cos(a.r * F) - (i - a.y) * Math.sin(a.r * F),
        w = (n - a.x) * Math.sin(a.r * F) + (i - a.y) * Math.cos(a.r * F);
      a.show && ((w < 0 && D >= 193 && D < 354) || (Math.abs(y) < 345 && w >= -38 && w < 63))
        ? (g = "rotate")
        : A > 52 &&
          A < 414 &&
          (N("b") || N("a")) &&
          (N("a") && f < h && f < 14 ? (g = "a") : N("b") && (g = "b"));
    }
    g &&
      (l === "draw" && g === "b" && v.state === "todo" && ze(),
      e.preventDefault(),
      E.setPointerCapture(e.pointerId),
      cancelAnimationFrame(pe),
      (T = {
        id: e.pointerId,
        type: g,
        start: t,
        x: a.x,
        y: a.y,
        r: a.r,
        theta: U(n - a.x, i - a.y),
        snap: V(r * 12, 11, 28),
        first: U(n, i),
        was: C(),
        initial: a[g],
        knob: g === "a" ? S(t, b) <= o : S(t, u) <= o,
      }),
      E.classList.add("isDown"),
      ["a", "b"].includes(g) && !T.knob && ((a[g] = U(n, i)), I()));
  }
  function Ue(e) {
    if (!T || T.id !== e.pointerId) return;
    let t = Fe(e),
      [n, i] = t,
      r = T;
    if (r.type === "move")
      ((a.x = V(r.x + n - r.start[0], -240, 240)),
        (a.y = V(r.y + i - r.start[1], -245, 210)),
        Math.hypot(a.x, a.y) < r.snap && (a.x = a.y = 0));
    else if (r.type === "rotate") {
      if (S(t, [a.x, a.y]) < 25) return;
      let o = z(r.r + U(n - a.x, i - a.y) - r.theta),
        c = ce();
      a.r = Math.abs(ee(o, c)) <= 3 ? c : o;
    } else {
      if (S(t, [0, 0]) < 28) return;
      let o = U(n, i);
      r.knob && (o = z(r.initial + o - r.first));
      a[r.type] = o;
      K();
    }
    ge ||
      (ge = requestAnimationFrame(() => {
        I();
        ge = 0;
      }));
  }
  function Ge(e) {
    if (!T || T.id !== e.pointerId) return;
    const t = T.type;
    T = null;
    E.classList.remove("isDown");
    E.hasPointerCapture(e.pointerId) && E.releasePointerCapture(e.pointerId);
    I();
    Q(true);
    (t === "move" && ue()) || (t === "rotate" && be())
      ? (x("align"), O(t === "move" ? "中心与顶点重合" : "零刻度线已对齐"))
      : x();
  }
  E.addEventListener("pointerdown", Re);
  E.addEventListener("pointermove", Ue);
  for (const e of ["pointerup", "pointercancel", "lostpointercapture"]) E.addEventListener(e, Ge);
  function Oe(e) {
    const t = (i, r, o) => i + Math.floor(Math.random() * (1 + Math.floor((r - i) / o))) * o;
    let n = [t(20, 80, 10), t(105, 165, 10), 90, t(26, 79, 1), t(97, 167, 1)];
    n[3] === n[0] && (n[3] += 2);
    n[4] === n[1] && (n[4] += 2);
    return {
      num: 0,
      targets: n,
      records: [],
      m: e,
    };
  }
  function Ie(e) {
    const t = e.num,
      n = [0, 180, 0, 15, 160][t],
      i = [1, -1, 1, 1, -1][t];
    let r = e.targets[t],
      o = e.m === "read" ? r : r >= 80 ? 40 : 115;
    e.init = {
      ...ve(),
      a: n,
      b: z(n + i * o),
      r: e.m === "read" && t >= 3 ? 0 : z(n + (i > 0 ? 0 : 180)),
      dir: i,
    };
    e.s = {
      ...e.init,
    };
    e.failed = 0;
    e.val = "";
    e.state = "todo";
    e.msg = "";
    e.tone = "";
  }
  function Ke() {
    let e = v,
      t = l === "read",
      n = e.num,
      i = e.targets[n],
      r = e.state !== "todo";
    if (e.complete) {
      let u = e.records.filter((L) => L === "yes").length;
      P.innerHTML = `<div class="result"><h2>本轮练习完成</h2><div class="big">${u}<small> / 5</small></div><p class="small">${u === 5 ? "全部一次答对，真棒！" : "有 " + u + " 题一次答对，再练一次吧！"}</p><div>${e.records.map((L, A) => `<div class="row"><span>第 ${A + 1} 题</span><strong>${e.targets[A]}° · ${Te(e.targets[A])[0]}</strong><b class="${L}">${L === "yes" ? "一次答对" : "已订正"}</b></div>`).join("")}</div>${$("again", M("reset") + "再练一组", "primary")}</div>`;
      return;
    }
    let o = t
        ? n >= 3
          ? "先转动量角器，让零刻度线对齐蓝边。"
          : "从蓝边的 0° 开始，读到橙边。"
        : "蓝边不动，拖动橙点或用按钮微调。",
      c = t
        ? `<label class="answer"><input id="answer" type="text" autocomplete="off" maxlength="3" inputmode="numeric" placeholder="?" enterkeyhint="done" aria-label="填写度数" value="${r ? i : e.val}" ${r ? "disabled" : ""}>°</label>`
        : `<div class="drawTune">${[-5, -1, 1, 5].map((u) => $("turn:" + u, (u > 0 ? "+" : "") + u + "°", "secondary", r ? "disabled" : "")).join("")}</div>`;
    P.innerHTML = `<div class="quiz"><div><div class="score"><strong>第 ${n + 1} / 5 题</strong><span>一次答对 ${e.records.filter((u) => u === "yes").length} 题</span></div><div class="pips">${[0, 1, 2, 3, 4].map((u) => '<i class="' + (e.records[u] || (n === u ? "now" : "")) + '"></i>').join("")}</div></div>
 <div class="question"><h2>${t ? "这个角是多少度？" : "画一个 <em>" + i + "°</em> 的角"}</h2><p class="small">${o}</p></div>${c}
 <div id="quizCtl"><p id="feedback" data-tone="${e.tone}" class="feedback" role="status">${e.msg || "小提示　" + (t ? "一个小格是 1°，五个小格是 5°。" : "一大格是 10°，先找整十度再数小格。")}</p>
 <div class="row">${r ? $("nextQ", (n === 4 ? "查看成绩" : "下一题") + M("next"), "primary") : $("tip", M("lamp") + "提示", "secondary") + $("check", M("check") + "检查答案", "primary")}</div>${r ? "" : $("reveal", "查看答案", "subtle", e.failed ? "" : "hidden")}</div></div>`;
    let b = getById("answer");
    b &&
      ((b.oninput = () => {
        b.value = b.value.replace(/[^0-9]/g, "").slice(0, 3);
        e.val = b.value;
        ze();
      }),
      (b.onkeydown = (u) => {
        u.key === "Enter" && (u.preventDefault(), $e());
      }));
  }
  function le(e, t = "") {
    v.msg = e;
    v.tone = t;
    getById("feedback") && ((getById("feedback").textContent = e), (getById("feedback").dataset.tone = t));
  }
  function ze() {
    v.tone === "miss" && le("调整后点「检查答案」，再试一次。");
  }
  function $e(e = false) {
    let t = v,
      n = t.targets[t.num],
      i = l === "read",
      r = i ? Number(t.val) : C();
    if (t.state === "todo") {
      if (!e && i && (!t.val || r > 180)) {
        le("请填入 0 到 180 之间的整数。", "miss");
        getById("answer").focus();
        return;
      }
      if (e || r === n) {
        let o = !e && !t.failed;
        t.state = e ? "reveal" : "right";
        t.records.push(o ? "yes" : "no");
        a.a = t.init.a;
        a.dir = t.init.dir;
        a.b = z(a.a + a.dir * n);
        a.r = ce();
        a.show = true;
        a.x = a.y = 0;
        a.zoom = false;
        le(
          (e ? "看图订正。" : "答对了！") + "从" + ye() + " 0° 读到 " + n + "°，这是" + Te(n)[0] + "。",
          e ? "" : "good",
        );
        x(e ? "align" : "right");
        ae();
      } else
        (t.failed++,
          le(
            i
              ? r + n === 180
                ? "读到另一圈啦！从" + ye() + "的 0° 开始读。"
                : r < n
                  ? "读数偏小，再数一数小格。"
                  : "读数偏大，再看一看。"
              : r < n
                ? "画得小了，再把角张大一点。"
                : "画得大了，把角缩小一点。",
            "miss",
          ),
          (P.querySelector("[data-a=reveal]").hidden = false),
          i && getById("answer").select(),
          x("retry"));
    }
  }
  function We() {
    let e = d.idx;
    P.innerHTML = `<div class="demo"><div><div class="score"><strong>测量教学 · 第 ${e + 1} 步</strong>${$("exit", M("x") + "退出", "subtle")}</div><div class="pips">${[0, 1, 2].map((t) => '<i class="' + (t < e ? "yes" : t === e ? "now" : "") + '"></i>').join("")}</div></div>
 <div><h2>${["对准顶点", "对齐零刻度线", "读出度数"][e]}</h2><p class="lesson">${De[e].split("。").slice(1).join("。")}</p></div>
 ${$("speak", M("play") + "播放讲解", "listen", 'id="speak"')}<div class="row">${$("prevL", M("back") + "上一步", "secondary", e === 0 ? "disabled" : "")}${$(e === 2 ? "exit" : "nextL", (e === 2 ? "自己试一试" : "下一步") + M("next"), "primary")}</div></div>`;
  }
  function Se() {
    m.onended = m.onpause = m.onplay = m.onerror = null;
    m.pause();
    m.removeAttribute("src");
    m.load();
  }
  function Xe() {
    if (!d) return;
    const e = d.idx;
    J.pause();
    m.src = Ee("lesson" + (e + 1));
    m.onended = () => {
      getById("speak") && ((getById("speak").innerHTML = M("rotate") + "重听讲解"), d.update(1));
    };
    m.onplay = () => {
      getById("speak") && (getById("speak").innerHTML = M("pause") + "暂停讲解");
    };
    m.onpause = () => {
      getById("speak") && (getById("speak").innerHTML = M("play") + "继续讲解");
    };
    m.onerror = () => {
      d && (d.update(1), O("录音无法播放，请检查音频文件"));
    };
    m.play().catch((t) => {
      t.name !== "AbortError" && d && (d.update(1), O("点播放按钮收听讲解"));
    });
  }
  function Y(e) {
    cancelAnimationFrame(he);
    Se();
    d = {
      idx: e,
      t: 0,
    };
    a = ve();
    const t = (o) => {
      d.t = o;
      const c = V((o - 0.23) / 0.58, 0, 1),
        b = 1 - c * c * (3 - 2 * c);
      a.x = e === 0 ? -64 * b : 0;
      a.y = e === 0 ? -53 * b : 0;
      a.r = e === 0 ? 12 : e === 1 ? 12 * b : 0;
    };
    t(we ? 1 : 0);
    ae();
    d.update = (o) => {
      t(o);
      I();
    };
    const n = performance.now(),
      i = d;
    function r(o) {
      if (i !== d || d.t >= 1) return;
      const c = V(k ? m.currentTime / [6.96, 7.608, 9.36][e] : (o - n) / (e === 2 ? 4900 : 3600), 0, 1);
      (c >= 1 || c - d.t >= 0.004) && d.update(c);
      c < 1 && (he = requestAnimationFrame(r));
    }
    we || (he = requestAnimationFrame(r));
    k && Xe();
  }
  function se(e) {
    if (!T) {
      if (
        (cancelAnimationFrame(he),
        Se(),
        (d = null),
        (l = e),
        getById("message").classList.remove("show"),
        l === "teach")
      ) {
        Y(0);
        return;
      }
      l === "free" ? (a = Ae) : (ie[l] || ((ie[l] = Oe(l)), Ie(ie[l])), (v = ie[l]), (a = v.s));
      ae();
    }
  }
  function Ye() {
    if (l === "teach") {
      Y(d.idx);
      return;
    }
    l === "free"
      ? (a = Ae = ve())
      : v.state === "todo"
        ? ((a = v.s =
            {
              ...v.init,
            }),
          (v.val = ""),
          (v.msg = ""),
          (v.tone = ""))
        : ((a.x = a.y = 0), (a.r = ce()), (a.show = true), (a.zoom = false));
    x();
    ae();
  }
  function de(e) {
    oe = e;
    document.body.classList.toggle("full", e);
    let t = oe ? "退出全屏" : "全屏";
    G(getById("expand"), {
      title: t,
      "aria-label": t,
    });
    getById("expand").innerHTML = M(oe ? "contract" : "expand");
  }
  async function Je() {
    if (oe) (document.fullscreenElement && (await document.exitFullscreen().catch(() => {})), de(false));
    else {
      try {
        await document.documentElement.requestFullscreen();
      } catch {}
      de(true);
    }
  }
  function _e(e, t) {
    let n = Number(t);
    if (["free", "read", "draw"].includes(e)) {
      se(e);
      x();
      return;
    }
    switch (e) {
      case "teach":
        se(l === "teach" ? "free" : "teach");
        return;
      case "exit":
        se("free");
        return;
      case "nextL":
        Y(d.idx + 1);
        return;
      case "prevL":
        Y(d.idx - 1);
        return;
      case "speak":
        if (!m.paused) {
          m.pause();
          return;
        }
        if (!k) {
          k = true;
          Me();
          try {
            localStorage.setItem("math.arc.sound", "1");
          } catch {}
        }
        !m.hasAttribute("src") || m.ended ? Y(d.idx) : m.play().catch(() => O("请再点一次播放"));
        return;
      case "sound":
        k = !k;
        Me();
        try {
          localStorage.setItem("math.arc.sound", k ? "1" : "0");
        } catch {}
        k ? (l === "teach" ? Y(d.idx) : x()) : (m.pause(), J.pause(), d && d.update(1));
        O(k ? "声音已开启" : "声音已关闭");
        return;
      case "expand":
        Je();
        return;
      case "reset":
        Ye();
        return;
      case "exact":
        getById("reading").hidden = true;
        getById("exact").hidden = false;
        getById("degree").value = C();
        getById("degree").focus();
        getById("degree").select();
        return;
      case "accept":
        me(true);
        return;
      case "align":
        Qe();
        return;
      case "ruler":
        a.show = !a.show;
        a.show || (a.zoom = false);
        break;
      case "zoom":
        a.zoom = !a.zoom;
        break;
      case "flip":
        a.a = z(180 - a.a);
        a.b = z(180 - a.b);
        a.x = -a.x;
        a.r = z(-a.r);
        a.dir = -a.dir;
        break;
      case "preset":
        _(n);
        break;
      case "minus":
      case "plus":
        _(C() + (e === "plus" ? 1 : -1));
        break;
      case "turn":
        _(C() + n);
        ze();
        break;
      case "check":
        $e();
        return;
      case "reveal":
        $e(true);
        return;
      case "nextQ":
        v.num === 4 ? ((v.complete = true), x("end")) : (v.num++, Ie(v), (a = v.s), x());
        ae();
        return;
      case "again":
        delete ie[l];
        se(l);
        x();
        return;
      case "tip":
        a.show || ((a.show = true), xe(), I(), Q());
        le(
          ue()
            ? be()
              ? "从" + ye() + "的 0° 开始，每大格 10°，每小格 1°。可放大刻度。"
              : "转动尺面，使零刻度线与蓝边重合。也可以点「自动对齐」。"
            : "先移动量角器，让中心对准顶点。",
        );
        x();
        return;
      default:
        return;
    }
    getById("message").classList.remove("show");
    x();
    xe();
    I();
    Q(true);
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-a]");
    t && !t.disabled && !T && _e(...t.dataset.a.split(":"));
  });
  document.addEventListener("keydown", (e) => {
    if (
      (e.key === "Escape" && oe && de(false),
      e.key === "Escape" && l === "teach" && se("free"),
      !(e.target.nodeName === "INPUT" || T) &&
        (l === "free" || (l === "draw" && v.state === "todo")) &&
        ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp"].includes(e.key))
    ) {
      let t = (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 1) * (e.shiftKey ? 5 : 1);
      e.preventDefault();
      _(C() + t);
      I();
      Q();
    }
  });
  document.addEventListener("fullscreenchange", () => de(!!document.fullscreenElement));
  document.addEventListener("visibilitychange", () => {
    document.hidden && (m.pause(), J.pause());
  });
  for (const e of document.querySelectorAll("[data-icon]")) e.outerHTML = M(e.dataset.icon);
  de(false);
  Me();
  Ve();
  ae();
})();
