(() => {
  const getById = (e) => document.getElementById(e),
    Ge = {
      river: "4fee2efa69a3",
      phone: "8e9b0fec797d",
      title: "8b45ead5d0e9",
      bargeM: "52367daa7331",
      pierM: "65da03d42cb1",
      elephantM: "e00579f106b1",
      barge: "42ddcb32077c",
      pier: "f38c60ba5a5b",
      elephant: "ee660bc174fb",
      r0: "6187ad2b8e42",
      r1: "4526520f2446",
      r2: "874cde8e1d14",
      r3: "2a26510cd90e",
      r4: "8de9db95030c",
      r5: "00ca42e61ded",
    };
  function pe(e, t = false) {
    var i;
    const n = t ? e : Ge[e];
    return (
      ((i = getById("local-" + n)) == null ? undefined : i.textContent) ||
      (t ? "./audio/" + n + ".mp3" : "./images/" + n + ".webp")
    );
  }
  const G = getById("river"),
    a = G.getContext("2d"),
    L = getById("scene"),
    ge = document.createElement("canvas"),
    $ = ge.getContext("2d"),
    de = document.createElement("canvas"),
    A = de.getContext("2d");
  ge.setAttribute("aria-hidden", "true");
  L.insertBefore(ge, G);
  let g,
    b,
    s,
    M,
    v,
    K,
    C,
    oe,
    se,
    Xe,
    J = false,
    W = {},
    qe = 0,
    Me = 0,
    le = 0,
    Be = 0,
    B = 0,
    Q = 0,
    Y = 0,
    j = 1,
    we = -1e3;
  const R = matchMedia("(prefers-reduced-motion: reduce)"),
    te = () => Math.abs(Q) < 0.002 && Math.abs(B - Y) < 0.001,
    He = (e) => 0.092 - 0.062 * e,
    Oe = () => v - He(B) * s,
    _e = () => Oe() + He(T / 4e3) * s,
    ne = () => performance.now() / 1e3,
    be = {};
  function Ne(e) {
    return (
      be[e] ||
      (be[e] = new Promise((t, n) => {
        const i = new Image();
        i.onload = () => t(i);
        i.onerror = () => {
          delete be[e];
          n(new Error(e));
        };
        i.src = pe(e);
      }))
    );
  }
  async function Pe() {
    W.r5 ||
      (await Promise.all(
        Array.from(
          {
            length: 6,
          },
          async (e, t) => (W["r" + t] = await Ne("r" + t)),
        ),
      ));
  }
  function ve(e, t, n, i, r) {
    e.width = Math.ceil(n * r);
    e.height = Math.ceil(i * r);
    t.setTransform(r, 0, 0, r, 0, 0);
    t.imageSmoothingQuality = "high";
  }
  async function Qe() {
    const e = ++qe,
      t = L.clientWidth,
      n = L.clientHeight,
      i = window.innerWidth <= 720,
      r = i ? "M" : "";
    if (t < 4 || n < 4) return;
    try {
      const [P, k, _, Ve] = await Promise.all(
        [i ? "phone" : "river", "elephant" + r, "barge" + r, "pier" + r].map(Ne),
      );
      if (e !== qe) return;
      Object.assign(W, {
        river: P,
        elephant: k,
        barge: _,
        pier: Ve,
      });
    } catch {
      ae("画面加载失败，请刷新重试");
      return;
    }
    g = t;
    b = n;
    Xe = i;
    K = Math.min(devicePixelRatio || 1, 2.5, 2400 / Math.max(t, n));
    ve(ge, $, g, b, K);
    ve(G, a, g, b, K);
    const o = W.river,
      l = o.width / o.height,
      h = Math.max(g, b * l),
      p = h / l,
      q = i ? 0.43 : 0.35;
    $.drawImage(o, (g - h) * 0.53, (b - p) * q, h, p);
    const S = $.createRadialGradient(g * 0.5, 0, 0, g * 0.5, 0, Math.min(g * 0.49, b * 0.75));
    S.addColorStop(0, "rgba(255,247,221,.77)");
    S.addColorStop(0.49, "rgba(255,249,226,.32)");
    S.addColorStop(1, "rgba(255,252,233,0)");
    $.fillStyle = S;
    $.fillRect(0, 0, g, b);
    const x = g / b < 1.16;
    v = b * (x ? 0.728 : 0.76);
    s = Math.min(g * (x ? 0.815 : 0.716), b * 1.34);
    L.style.setProperty("--height", b + "px");
    const m = getById("title").getBoundingClientRect().bottom - L.getBoundingClientRect().top;
    s = Math.min(s, Math.max(b * 0.62, (v - m - 9) / (x ? 0.455 : 0.405)));
    M = Math.min(g - s - g * 0.009, g * 0.596 - s * 0.5);
    C = Math.min(g * (x ? 0.428 : 0.3), b * 0.634);
    oe = -C * (x ? 0.192 : 0.052);
    se = b * 0.986 - C;
    ve(de, A, s, s * 0.64, K);
    L.style.setProperty("--anchor", Math.round(M + s * 0.47) + "px");
    L.style.setProperty("--surface", Math.round(v) + "px");
    L.style.setProperty("--beam", s + "px");
    J = true;
    Ye();
    Ce(ne());
    ie();
  }
  function xe(e, t, n, i, r, o) {
    e.save();
    e.translate(t, n);
    e.scale(i, r);
    const l = e.createRadialGradient(0, 0, 0, 0, 0, 1);
    l.addColorStop(0, "rgba(22,16,11," + o + ")");
    l.addColorStop(1, "rgba(22,16,11,0)");
    e.fillStyle = l;
    e.fillRect(-1, -1, 2, 2);
    e.restore();
  }
  function $e() {
    const e = y.flatMap((o, l) => Array(o).fill(l));
    if (!e.length) return;
    const t = [0.15, 0.115, 0.092],
      n = 0.684;
    let i = 0.014,
      r = n;
    for (let o = 0, l = 0; o < e.length; l++) {
      let h = [],
        p = 0;
      for (; o < e.length;) {
        const m = e[o],
          P = (o + l * 3 + m * 2 + 1) % 6,
          k = t[m] * (1 + Math.sin(o * 7.1) * 0.042);
        if (p + k > r && h.length) break;
        h.push({
          w: k,
          id: P,
        });
        p += k * 0.91;
        o++;
      }
      const q = p + h[h.length - 1].w * 0.09;
      let S = 0.483 - q * 0.5 + 0.007 * Math.sin(4.3 * l),
        x = 0;
      for (const { w: m, id: P } of h) {
        const k = W["r" + P];
        if (!k) continue;
        const _ = (m * k.height) / k.width;
        xe(A, S + m / 2, i - 0.011, m * 0.89, 0.026, 0.9);
        A.drawImage(k, S, i - _, m, _);
        S += m * 0.91;
        x += _;
      }
      i -= (x / h.length) * 0.68;
      r = Math.max(0.29, Math.min(q - 0.028, r - 0.047));
    }
  }
  function Ye() {
    if (J) {
      if ((A.clearRect(0, 0, s, s * 0.64), A.save(), A.translate(0, 0.485 * s), A.scale(s, s), Ue())) {
        const e = g / b < 1.16 ? 0.596 : 0.526,
          t = W.elephant,
          n = (e * t.height) / t.width,
          i = 0.485 - e / 2;
        A.drawImage(t, i, 0.009 - n, e, n);
      } else y.some(Boolean) && $e();
      A.drawImage(W.barge, 0, -0.0547, 1, 0.164);
      A.restore();
    }
  }
  function Fe(e = false) {
    Y = (Ue() ? T : H()) / 4e3;
    e || R.matches ? ((B = Y), (Q = 0)) : Y !== B && (we = ne());
    Ye();
    ie();
    J && Ce(ne());
  }
  function et(e) {
    for (let t = 0; t < e; t += 0.008) {
      const n = Math.min(e - t, 0.008);
      Q += ((Y - B) * 99 - 13.8 * Q) * n;
      B += Q * n;
    }
    (te() || R.matches) && ((B = Y), (Q = 0));
  }
  function ie() {
    !Me && !document.hidden && J && (Me = requestAnimationFrame(tt));
  }
  function tt(e) {
    if (((Me = 0), !J || document.hidden)) return;
    const t = e / 1e3;
    t - le >= (te() && j >= 1 ? 1 / 24 : 1 / 60) - 0.001 &&
      (et(Math.min(0.09, t - le)),
      j < 1 && (j = R.matches ? 1 : Math.min(1, (t - Be) / 0.55)),
      (le = t),
      Ce(t));
    (!R.matches || !te() || j < 1) && ie();
  }
  function Le(e, t, n, i, r, o, l, h, p) {
    const q = e.height / r,
      S = o - n;
    a.save();
    const x = Math.max(0.9, 1.55 / K);
    for (let m = 0; m < h; m += x) {
      const P =
          Math.sin(l * 1.95 + m * 0.22) + 0.45 * Math.sin(m * 0.65 - l * 2.4) + 0.48 * Math.cos(m * 1.19 + l),
        k = (S - m * 1.26 - x + Math.min(m * 0.24, 5) * P) * q;
      if (k < 0) break;
      a.globalAlpha = p * Math.exp(-m / (i * 0.092)) * (0.8 + 0.16 * Math.sin(m * 1.1 - l));
      a.drawImage(e, 0, k, e.width, q * (x + 1), t + (2 + m * 0.19) * P, o + m - 0.5, i, x + 0.8);
    }
    a.restore();
  }
  function nt(e, t, n, i) {
    a.save();
    for (let r = 0; r < 95; r++) {
      let o = i * 0.88 + r * 1.4,
        l = (r * 0.6180339) % 1,
        h = ((r * 0.352736) % 1) ** 2,
        p = n * (0.006 + 0.023 * Math.sin(o) ** 2),
        q = e + (0.025 + 0.91 * l) * n + Math.cos(o) * 0.009 * n,
        S = t + 2 + h * n * 0.15;
      a.fillStyle = r % 4 === 1 ? "#162e24" : "#fff5d2";
      a.globalAlpha = (0.6 + 0.4 * Math.cos(o)) * (0.41 - 0.26 * h);
      a.fillRect(q, S, p, 0.45 + 0.64 * Math.abs(Math.sin(r)));
    }
    a.restore();
  }
  function at(e) {
    const t = _e(),
      n = M + s * 0.264,
      i = M + s * 0.691,
      r = c === 0 && !z;
    a.save();
    t > v + 0.2 && (a.globalAlpha = 0.71);
    a.lineCap = "round";
    a.lineWidth = Math.min(4, Math.max(2.5, 0.006 * s));
    r && (a.setLineDash([7, 6]), (a.globalAlpha = 0.84 + 0.14 * Math.sin(3 * e)));
    const o = r ? i : n + (i - n) * j;
    if (
      (a.beginPath(),
      a.moveTo(n, t - 1),
      a.lineTo(o, t - 1),
      (a.strokeStyle = "#452107"),
      (a.shadowColor = "rgba(45,22,2,.95)"),
      (a.shadowBlur = K * 3),
      a.stroke(),
      (a.shadowBlur = 0),
      (a.lineWidth *= 0.7),
      (a.strokeStyle = r ? "#fff8d8" : "#ffd064"),
      a.stroke(),
      a.setLineDash([]),
      !r)
    )
      for (const l of [n, o]) (a.beginPath(), a.moveTo(l, t - 5), a.lineTo(l, t + 2), a.stroke());
    if (r) {
      let l = M + s * 0.47;
      a.fillStyle = "#ffcf6b";
      a.beginPath();
      a.arc(l, t, 9 + Math.sin(3 * e) * 3, 0, Math.PI * 2);
      a.globalAlpha = 0.38;
      a.fill();
      a.globalAlpha = 1;
      a.fillStyle = "#fff6d3";
      a.beginPath();
      a.arc(l, t, 5, 0, Math.PI * 2);
      a.fill();
    }
    if (c === 2 && Math.abs(t - v) > 0.33) {
      let l = n - 5;
      a.lineWidth = 1.5;
      a.strokeStyle = "#ffedb5";
      a.beginPath();
      a.moveTo(l, t - 1);
      a.lineTo(l, v);
      a.lineTo(n + 13, v);
      a.stroke();
    }
    a.restore();
  }
  function Ce(e) {
    const t = Oe(),
      n = t - 0.485 * s;
    a.clearRect(0, 0, g, b);
    xe(a, M + 0.466 * s, v + 0.005 * s, 0.51 * s, 0.05 * s, 0.8);
    Le(de, M, n, s, 0.64 * s, v, e, b - v, 0.66);
    a.save();
    a.beginPath();
    a.moveTo(0, 0);
    a.lineTo(g, 0);
    a.lineTo(g, v);
    for (let r = 1; r >= 0; r -= 0.008)
      a.lineTo(M + r * s, v + 0.72 * Math.sin(r * 48 + e * 2) + 0.54 * Math.sin(r * 99 - e));
    a.lineTo(0, v);
    a.closePath();
    a.clip();
    a.drawImage(de, M, n, s, s * 0.64);
    a.restore();
    a.save();
    a.beginPath();
    for (let r = 0; r <= 120; r++) {
      const o = 0.024 + (0.858 * r) / 120;
      a.lineTo(M + o * s, v + 0.48 * Math.sin(o * 48 + e * 2) + 0.41 * Math.cos(o * 99 - e));
    }
    if (
      ((a.strokeStyle = "rgba(255,247,213," + (c === 2 ? 0.87 : 0.38) + ")"),
      (a.lineWidth = c === 2 ? 1.6 : 0.98),
      a.stroke(),
      a.restore(),
      nt(M, v, s, e),
      e - we < 1.9 && !R.matches)
    ) {
      a.save();
      for (let r = 0; r < 3; r++) {
        const o = (e - we - r * 0.18) / 1.35;
        o <= 0 ||
          o >= 1 ||
          ((a.strokeStyle = "rgba(253,244,211," + (1 - o) * 0.5 + ")"),
          a.beginPath(),
          a.ellipse(M + 0.47 * s, v, (0.42 + o * 0.17) * s, (0.003 + o * 0.068) * s, 0, 0, Math.PI),
          a.stroke());
      }
      a.restore();
    }
    !z && (c !== 0 || te()) && at(e);
    const i = se + C * 0.963;
    xe(a, oe + C * 0.48, i - 0.02 * C, C * 0.59, 0.065 * C, 0.58);
    Le(W.pier, oe, se, C, C, i, e, b - i, 0.85);
    a.save();
    a.beginPath();
    a.rect(0, 0, g, i);
    a.clip();
    a.drawImage(W.pier, oe, se, C, C);
    a.restore();
  }
  document.addEventListener("visibilitychange", () => {
    le = ne();
    ie();
  });
  var je;
  (je = R.addEventListener) == null || je.call(R, "change", ie);
  const it = ["刻水线", "象上岸", "装石头", "称石头", "算象重"],
    ue = ["大石", "中石", "小石"],
    Te = [500, 200, 100],
    u = (e) => '<svg aria-hidden="true"><use href="#' + e + '"/></svg>',
    f = (e, t, n = "primary", i = "") =>
      '<button type="button" class="' + n + '" data-act="' + e + '" ' + i + ">" + t + "</button>";
  let T = 3200,
    c = 0,
    z = false,
    y = [0, 0, 0],
    D = [],
    w = 0,
    ye = false;
  const X = (e) => e.reduce((t, n, i) => t + n * Te[i], 0),
    H = () => X(y),
    Ue = () => (c === 0 && !z) || c === 1 || c === 5;
  let F = true,
    ce = null,
    Ee,
    ee,
    Ae = "",
    U = 0,
    ke = false;
  const fe = new Audio(),
    V = new Audio();
  function ae(e) {
    getById("notice").hidden = false;
    getById("notice").textContent = e;
    clearTimeout(Ee);
    Ee = setTimeout(() => (getById("notice").hidden = true), 2400);
  }
  function Je() {
    const e = getById("sound");
    e.innerHTML = u(F ? "volume" : "mute");
    e.title = F ? "关闭声音" : "开启声音";
    e.setAttribute("aria-label", e.title);
  }
  function re(e) {
    F && (V.pause(), (V.src = pe(e, true)), (V.volume = 0.66), V.play().catch(() => {}));
  }
  function O() {
    fe.pause();
    ce = null;
    document.querySelectorAll("[data-act=listen]").forEach((e) => {
      e.innerHTML = u("talk") + (e.dataset.label || "听讲解");
      e.setAttribute("aria-pressed", "false");
    });
  }
  fe.onended = O;
  function Ze(e, t) {
    if (ce === e) {
      O();
      return;
    }
    O();
    F = true;
    Je();
    V.pause();
    fe.src = pe("guide" + e, true);
    ce = e;
    t.innerHTML = u("stop") + "停止";
    t.setAttribute("aria-pressed", "true");
    fe.play().catch(() => {
      ce === e && (O(), ae("请再次点按播放"));
    });
  }
  function Ke(e, t = "听讲解") {
    return f(
      "listen",
      u("talk") + t,
      "listen",
      'aria-pressed="false" data-track="' + e + '" data-label="' + t + '"',
    );
  }
  function N(e, t, n) {
    return (
      '<div class="text"><div class="headline"><h2>' + e + "</h2>" + Ke(n) + "</div><p>" + t + "</p></div>"
    );
  }
  function I(...e) {
    return '<div class="actions">' + e.join("") + "</div>";
  }
  function rt() {
    getById("app").dataset.phase = String(c);
    getById("progress").innerHTML = it
      .map(
        (e, t) =>
          '<li class="' +
          (t < c ? "done" : t === c ? "current" : "") +
          '" ' +
          (t === c ? 'aria-current="step"' : "") +
          "><i>" +
          (t < c ? u("check") : "一二三四五"[t]) +
          "</i><b>" +
          e +
          "</b></li>",
      )
      .join("");
  }
  function Z(e, t = "") {
    getById("cue").innerHTML = '<div class="label ' + t + '">' + e + "</div>";
  }
  function Ie() {
    rt();
    let e = "",
      t = "曹冲和父亲站在码头上，";
    if (c === 0 && !z)
      ((getById("cue").innerHTML = f("mark", u("pen") + "点这里刻线", "label hit")),
        (e =
          N("在船身上刻下记号", "大象已经上船了。沿着水面刻一条线，记住船沉了多深。", 1) +
          I(f("compare", u("boat") + "看空船", "sub"), f("mark", u("pen") + "刻下水线"))),
        (t += "大象站在木船上，虚线标出水面的位置。"));
    else if (c === 0)
      (Z("空船浮得高"),
        (e =
          N("比一比，空船浮多高？", "注意看船身露出水面的部分。请大象再上船，看看有什么变化。", 8) +
          I(f("compare", "请大象上船" + u("next")))),
        (t += "空船浮在江面上。"));
    else if (c === 1)
      (Z(u("check") + "已刻好水线", "match"),
        (e =
          N("请大象回到岸上", "猜一猜，大象上岸后，船上的刻线会往上升，还是往下沉？", 2) +
          I(f("land", "请大象上岸" + u("next")))),
        (t += "大象站在船上，刻线和水面齐平。"));
    else if (c === 2) {
      let n = H() - T,
        i = n === 0,
        r = n > 0;
      Z(
        u(i ? "check" : "down") + (i ? "刻线与水面齐平" : r ? "刻线低于水面" : "刻线高于水面"),
        i ? "match" : r ? "over" : "more",
      );
      const o = i
        ? "刚好，和原来一样深！"
        : r
          ? "太重了，取下一些石头"
          : H() === 0
            ? "装上石头，让船下沉"
            : n >= -200
              ? "还差一点，试试小石头"
              : "还不够重，再放一些";
      e = N(
        o,
        i
          ? "分批把石头搬到岸上，称出它们的重量。"
          : r
            ? "点减号取下几块石头，让船浮起来一点。"
            : "先放大石，再用小石调整，让刻线对准水面。",
        i ? 11 : r ? 9 : H() ? 10 : 3,
      );
      e +=
        '<div class="load">' +
        ue
          .map(
            (h, p) =>
              '<div class="pile">' +
              f(
                "add",
                '<img alt="" draggable="false" width="64" height="42" src="' +
                  pe("r" + [1, 2, 4][p]) +
                  '">' +
                  h +
                  " <strong>× " +
                  y[p] +
                  "</strong>",
                "rock",
                'data-index="' + p + '" aria-label="放入一块' + h + "，船上已有" + y[p] + '块"',
              ) +
              '<div class="picker">' +
              f(
                "remove",
                "−",
                "minus",
                'aria-label="取下一块' + h + '" data-index="' + p + '" ' + (y[p] ? "" : "disabled"),
              ) +
              f("add", "＋", "plus", 'aria-label="加一块' + h + '" data-index="' + p + '"') +
              "</div></div>",
          )
          .join("") +
        "</div>";
      e += I(i ? f("weigh", u("balance") + "去称石头") : f("advice", u("book") + "小提示", "sub"));
      t += o + "。" + ue.map((h, p) => h + y[p] + "块").join("，");
    } else
      c === 3
        ? (Z(w === 3 ? "石头已全部上岸" : "船上还有 " + y.reduce((n, i) => n + i, 0) + " 块石头"),
          (e =
            N(
              w === 3 ? "三批都称好了" : "把石头分批称一称",
              w === 3
                ? "三批重量都记下了。把它们相加，就能知道大象有多重。"
                : "把石头搬上岸，逐块称重，记下每一批的总重量。",
              w === 3 ? 5 : 4,
            ) +
            Re() +
            I(
              w === 3
                ? f("sum", "去算象重" + u("next"))
                : f("batch", u("balance") + "称第" + "一二三"[w] + "批"),
            )),
          (t += "已经称完" + w + "批石头。"))
        : c === 4
          ? (Z("空船上的刻线高于水面"),
            (e =
              N("这头大象有多重？", "把三批石头的重量加起来。", 5) +
              Re() +
              '<form id="solution"><label><input id="answer" inputmode="numeric" autocomplete="off" type="text" maxlength="5" pattern="[0-9]*" aria-label="大象重量，单位千克" placeholder="填总重"> 千克</label><button type="submit" class="primary">确认答案</button></form><p id="response" role="status"></p>'),
            (t += "船上的石头已全部搬上岸。"))
          : (Z(u("check") + "称象成功", "match"),
            (e =
              N(
                "这头大象重 <em>" + T + "</em> 千克",
                D.map(X).join(" ＋ ") +
                  " ＝ " +
                  T +
                  " 千克（模拟）<br>同一条船在同一处水里，其他东西不变，船沉得一样深，石头就和大象一样重。",
                6,
              ) + I(f("quiz", u("book") + "考考我", "sub"), f("new", u("repeat") + "再称一头"))),
            (t += "大象回到船上，刻线与水面齐平。"));
    getById("task").innerHTML = e;
    G.setAttribute("aria-label", t);
  }
  function Re() {
    return (
      '<div class="ledger">' +
      D.map(
        (e, t) =>
          '<div class="' +
          (t < w ? "recorded" : "") +
          '"><small>第' +
          "一二三"[t] +
          "批</small><span>" +
          (t < w ? "<strong>" + X(e) + "</strong> 千克" : "待称") +
          "</span></div>",
      ).join("") +
      "</div>"
    );
  }
  function ot() {
    D = Array.from(
      {
        length: 3,
      },
      () => [0, 0, 0],
    );
    y.forEach((e, t) => {
      for (let n = 0; n < e; n++) {
        const i = D.map(X);
        D[i.indexOf(Math.min(...i))][t]++;
      }
    });
  }
  function E(e, t, n = false) {
    O();
    c = e;
    Ie();
    Fe(n);
    t && re(t);
  }
  function ze(e) {
    if (e) {
      const t = Array.from(
        {
          length: 12,
        },
        (n, i) => 2600 + i * 100,
      ).filter((n) => n !== T);
      T = t[Math.floor(Math.random() * t.length)];
    }
    z = false;
    D = [];
    y = [0, 0, 0];
    w = 0;
    j = 1;
    E(0, "wash", true);
  }
  function st() {
    const e = getById("answer"),
      t = getById("response"),
      n = e.value.trim();
    if (!n) {
      t.textContent = "先填一个数，再确认哦。";
      e.focus();
      return;
    }
    if (Number(n) === T) {
      e.blur();
      E(5, "finish");
      return;
    }
    e.select();
    re("again");
    t.textContent =
      (Number(n) > T ? "大了些。" : "小了些。") +
      "先算前两批，是 " +
      (X(D[0]) + X(D[1])) +
      " 千克，再加第三批。";
  }
  function he(e, t, n) {
    O();
    Ae = n;
    getById("overlay").hidden && (ee = document.activeElement);
    getById("dialog").innerHTML =
      f("close", u("close"), "close", 'aria-label="关闭"') + '<h2 id="dialogTitle">' + e + "</h2>" + t;
    getById("overlay").hidden = false;
    getById("app").inert = true;
    getById("dialog").focus({
      preventScroll: true,
    });
    getById("dialog").scrollTop = 0;
  }
  function me() {
    O();
    getById("overlay").hidden = true;
    getById("app").inert = false;
    Ae = "";
    ee != null &&
      ee.isConnected &&
      ee.focus({
        preventScroll: true,
      });
  }
  function lt() {
    he(
      "曹冲想了个好办法",
      "<p>有人送给曹操一头大象。曹操问：“谁能称出这头大象有多重？”</p><p>有人提议造一杆大秤。可是，谁有那么大的力气，能提起这杆秤呢？</p><p>小小的曹冲想到了一个巧妙的办法。来，和他一起试试看吧！</p><aside>这次实验用今天的“千克”作单位。每头大象的重量都是模拟的。</aside>" +
        I(Ke(7, "听故事"), f("close", c === 0 ? "动手试试" : "继续实验")),
      "story",
    );
    Ze(7, getById("dialog").querySelector(".listen"));
  }
  const Se = [
    [
      "把大象请上岸后，船为什么浮高了？",
      ["船变宽了", "船上的东西变轻了", "江水一下子变少了"],
      1,
      "船上的重量减小，船就会向上浮，露出水面的船身变多。",
    ],
    [
      "装石头时，刻线已经在水面下面了，怎么办？",
      ["取下一些石头", "再加几块石头", "重新刻一道线"],
      0,
      "刻线在水面下，说明船沉得太深，石头比大象重了。",
    ],
    [
      "为什么要让水面回到同一道刻线？",
      ["这样才数得清石头", "这样才知道船有多长", "说明石头和大象一样重"],
      2,
      "同一条船在同一处水里，其他东西不变，船沉得一样深，说明两次装的东西一样重。",
    ],
  ];
  function De() {
    const e = Se[U];
    ke = false;
    he(
      "考考我　" + (U + 1) + " / 3",
      '<p class="question">' +
        e[0] +
        "</p>" +
        e[1].map((t, n) => f("choose", t, "option", 'data-index="' + n + '"')).join("") +
        '<p role="status" id="why"></p><div id="follow"></div>',
      "quiz",
    );
  }
  function ct(e, t) {
    if (ke) return;
    let n = Se[U][2] === e;
    t.classList.add(n ? "yes" : "no");
    re(n ? "even" : "again");
    getById("why").textContent = n ? Se[U][3] : "再想想，看看船和水面的位置。";
    n &&
      ((ke = true),
      (getById("follow").innerHTML = I(
        U === 2 ? f("close", "完成挑战" + u("check")) : f("next", "下一题" + u("next")),
      )));
  }
  function dt(e, t, n) {
    const i = e === "add" ? 1 : -1;
    if (i === -1 && !y[t]) return;
    if (i === 1 && H() + Te[t] > 4e3) {
      ae("船已经很沉了，请先取下几块石头。");
      re("again");
      return;
    }
    const r = "." + n.className + '[data-index="' + t + '"]',
      o = n === document.activeElement;
    if (((y[t] += i), E(2, H() === T ? "even" : "stone"), o)) {
      const l = document.querySelector(r);
      (l.disabled ? document.querySelector('.plus[data-index="' + t + '"]') : l).focus({
        preventScroll: true,
      });
    }
  }
  async function We(e) {
    const t = e.dataset.act,
      n = Number(e.dataset.index);
    if (t === "sound") {
      F = !F;
      Je();
      F ? re("brass") : (O(), V.pause());
      return;
    }
    if (t === "listen") {
      Ze(+e.dataset.track, e);
      return;
    }
    if (t === "story") {
      lt();
      return;
    }
    if (t === "close") {
      me();
      return;
    }
    if (t === "reset") {
      he(
        "重新开始？",
        "<p>回到大象刚上船的时候，这一次的刻线和称重记录会清空。</p>" +
          I(f("close", "继续实验", "sub"), f("confirm", "重新开始")),
        "reset",
      );
      return;
    }
    if (t === "confirm") {
      me();
      ze(false);
      return;
    }
    if (t === "new") {
      ze(true);
      return;
    }
    if (t === "quiz") {
      U = 0;
      De();
      return;
    }
    if (t === "choose") {
      ct(n, e);
      return;
    }
    if (t === "next") {
      U++;
      De();
      return;
    }
    if (!J) {
      ae("正在准备小船，请稍候");
      return;
    }
    if (t === "compare" && c === 0) {
      z = !z;
      E(0, "wash");
      return;
    }
    if (t === "mark" && c === 0 && !z) {
      te() || ((B = Y), (Q = 0));
      Be = ne();
      j = R.matches ? 1 : 0;
      E(1, "mark");
      Pe().catch(() => {});
      return;
    }
    if (t === "land" && c === 1 && !ye) {
      ye = true;
      e.disabled = true;
      e.textContent = "准备石头…";
      try {
        await Pe();
        c === 1 && e.isConnected && ((j = 1), E(2, "wash"));
      } catch {
        Ie();
        ae("石头加载失败，请再试一次。");
      } finally {
        ye = false;
      }
      return;
    }
    if ((t === "add" || t === "remove") && c === 2) {
      dt(t, n, e);
      return;
    }
    if (t === "advice") {
      const i = T - H();
      he(
        "怎样对准刻线？",
        '<p>刻线高于水面，石头还太轻，要往船上放石头。刻线低于水面，石头太重，要取下一些。</p><p class="hint">' +
          (i > 0
            ? "这一次，可以再放一块" + ue[Te.findIndex((r) => i >= r)]
            : "这一次，试着取下一块" +
              ue[
                y.findLastIndex ? y.findLastIndex((r) => r > 0) : 2 - [...y].reverse().findIndex((r) => r > 0)
              ]) +
          "。</p>" +
          I(f("close", "我来试试")),
        "hint",
      );
      return;
    }
    if (t === "weigh" && c === 2 && H() === T) {
      ot();
      E(3, "brass");
      return;
    }
    if (t === "batch" && c === 3 && w < 3) {
      y = y.map((i, r) => i - D[w][r]);
      w++;
      E(3, "brass");
      return;
    }
    t === "sum" && c === 3 && w === 3 && E(4);
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-act]");
    if (t && !t.disabled) We(t);
    else if (e.target === getById("overlay")) me();
    else if (e.target === G && c === 0 && !z && J) {
      const n = G.getBoundingClientRect(),
        i = e.clientX - n.left,
        r = e.clientY - n.top;
      i > M + 0.1 * s &&
        i < M + 0.9 * s &&
        Math.abs(r - v) < Math.max(26, 0.06 * s) &&
        We(document.querySelector("[data-act=mark]"));
    }
  });
  document.addEventListener("input", (e) => {
    e.target.id === "answer" &&
      ((e.target.value = e.target.value
        .replace(/[０-９]/g, (t) => String.fromCharCode(t.charCodeAt(0) - 65248))
        .replace(/[^0-9]/g, "")),
      (getById("response").textContent = ""));
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.id === "solution" && st();
  });
  document.addEventListener("keydown", (e) => {
    if (Ae && (e.key === "Escape" && (e.preventDefault(), me()), e.key === "Tab")) {
      const t = document.activeElement,
        n = getById("dialog").querySelectorAll("button");
      e.shiftKey && (t === n[0] || t === getById("dialog"))
        ? (e.preventDefault(), n[n.length - 1].focus())
        : !e.shiftKey && t === n[n.length - 1] && (e.preventDefault(), n[0].focus());
    }
  });
  Ie();
  Fe(true);
  Qe();
  const ut = new ResizeObserver(Qe);
  ut.observe(L);
})();
