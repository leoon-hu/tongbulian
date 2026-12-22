(() => {
  const Ee = {
      plus: '<path d="M12 4v16M4 12h16" stroke-width="3.4"/>',
      minus: '<path d="M4 12h16" stroke-width="3.4"/>',
      tiles:
        '<rect x="3" y="3" rx="1.5" width="7" height="7"/><rect x="14" y="3" rx="1.5" width="7" height="7"/><rect x="3" y="14" rx="1.5" width="7" height="7"/><rect x="14" y="14" rx="1.5" width="7" height="7"/>',
      ruler:
        '<path d="m2 15 13-13 7 7-13 13Z" stroke-width="2.1"/><path d="m6 12 2 2m1-5 3 3m0-6 2 2" stroke-width="2.1"/>',
      measure: '<path d="M3 5v14M21 5v14M3 12h18M7 8l-4 4 4 4m10-8 4 4-4 4"/>',
      ear: '<path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="M16 8q3.5 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M3 9h4l5-5v16l-5-5H3Zm13 1 5 5m0-5-5 5"/>',
      help: '<path d="M7 8c0-7 11-7 10-.2-.4 3.3-5 3.4-5 7" stroke-width="3.7"/><circle cx="12" cy="20" r="1.9" stroke="none" fill="currentColor"/>',
      shuffle:
        '<path d="M3 6h2.5c5 0 7 12 12 12H21m-4-4 4 4-4 4M3 18h2.5c2.1 0 3.3-1.9 4-3M14 9c1.2-1.6 2.2-3 4-3h3m-4-4 4 4-4 4"/>',
      arrow: '<path d="M3 12h17m-7-7 7 7-7 7" stroke-width="3.3"/>',
      down: '<path d="m6 9 6 6 6-6" stroke-width="3"/>',
      check: '<path d="m4 12 5.5 5.5L21 6" stroke-width="3.4"/>',
      close: '<path d="m6 6 12 12m0-12L6 18" stroke-width="3"/>',
      pause: '<path d="M8 5v14M16 5v14" stroke-width="4.8"/>',
      back: '<path d="M3 9a9 9 0 1 1 1 9M3 3v7h7"/>',
    },
    m = (e, t = 22) =>
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="' +
      t +
      '" height="' +
      t +
      '" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      Ee[e] +
      "</svg>",
    B = (e, t = 24) =>
      '<svg aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" viewBox="0 0 48 48"><use href="#' +
      e +
      '"/></svg>',
    Ue = `<svg width="0" height="0" aria-hidden="true">
<defs>
<linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fff38a"/><stop offset=".4" stop-color="#ffdf20"/><stop offset="1" stop-color="#ff9e06"/></linearGradient>

<g id="star"><path d="M21 5Q24 0 27 5L32 14 43 16Q48 17 44 22L36 29 38 41Q38 46 33 44L24 39 14 44Q9 46 10 40L12 29 4 21Q1 17 6 16L16 14Z" fill="url(#gold)" stroke="#ea8505" stroke-width="2.6" stroke-linejoin="round"/><path d="m10 20 9-2 5-10" fill="none" stroke="#fffac2" stroke-width="3.6" stroke-linecap="round"/></g>
<g id="lamp"><path d="M17 33C17 27 8 25 9 15A15 14 0 1 1 39 17C39 25 31 28 31 33Z" fill="url(#gold)" stroke="#e58a11" stroke-width="2.5"/><path d="M15 16Q15 10 22 8" stroke="white" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M24 34V23l-5-4m5 4 5-4" stroke="#d17523" stroke-width="2.7" stroke-linecap="round" fill="none"/><path d="M17 33H31V39Q24 49 17 39Z" fill="#98bada" stroke="#536f97" stroke-width="2.4"/><path d="M16 37H32" stroke="#536f97" stroke-width="2.6" stroke-linecap="round"/></g>
</defs></svg>`,
    { tasks: S, voices: We } = {
      tasks: [
        ["铅笔", "这支铅笔大约长多少厘米？", 14, 5, 548, 99],
        ["橡皮", "这块橡皮大约长多少厘米？", 4, 2, 548, 169],
        ["钥匙", "这把钥匙大约长多少厘米？", 6, 2, 539, 226],
        ["圆珠笔", "这支圆珠笔大约长多少厘米？", 13, 5, 548, 96],
        ["回形针", "这个回形针大约长多少厘米？", 3, 1, 548, 150],
        ["牙刷", "这把牙刷大约长多少厘米？", 16, 5, 548, 114],
        ["蜡笔", "这支蜡笔大约长多少厘米？", 9, 3, 548, 102],
        ["树叶", "这片树叶大约长多少厘米？", 7, 2, 548, 189],
        ["书桌", "这张书桌大约长多少分米？", 12, 5, 548, 221],
        ["滑板", "这块滑板大约长多少分米？", 8, 2, 548, 169],
        ["羽毛球拍", "这支羽毛球拍大约长多少分米？", 7, 2, 548, 195],
        ["沙发", "这张沙发大约长多少分米？", 18, 5, 548, 221],
        ["雨伞", "这把雨伞收起来大约长多少分米？", 9, 3, 548, 147],
        ["玩具车", "这辆玩具车大约长多少分米？", 3, 1, 542, 245],
        ["电视柜", "这个电视柜大约长多少分米？", 15, 5, 548, 154],
        ["电子琴", "这架电子琴大约长多少分米？", 10, 3, 548, 179],
        ["校车", "这辆校车大约长多少米？", 11, 5, 548, 211],
        ["小汽车", "这辆小汽车大约长多少米？", 4, 1, 530, 244],
        ["木桥", "这座木桥大约长多少米？", 16, 5, 548, 164],
        ["皮划艇", "这艘皮划艇大约长多少米？", 5, 2, 548, 103],
        ["小飞机", "这架小飞机大约长多少米？", 18, 5, 548, 219],
        ["公园长椅", "这张公园长椅大约长多少米？", 2, 1, 526, 254],
        ["货车", "这辆货车大约长多少米？", 9, 3, 548, 246],
        ["客船", "这艘客船大约长多少米？", 14, 5, 548, 227],
      ],
      voices: {
        n1: "4cdb4a905f68",
        n2: "258c7987db02",
        n3: "39c37f81550b",
        n4: "d768461ae4c5",
        n5: "63cdc269121a",
        n6: "77f915ca9d5e",
        n7: "231d539d9d88",
        n8: "cafc875f4e92",
        n9: "d13449de3771",
        n10: "bb524bacfd17",
        n11: "baab92391c9d",
        n12: "66f1a739426b",
        n13: "ad4a35ed823f",
        n14: "099c2df19fb8",
        n15: "aab8f7a78c87",
        n16: "57dae4a327fd",
        n17: "48318f8169de",
        n18: "fca208807f12",
        n19: "b31831d6f530",
        n20: "72b8f7205608",
        cm: "851d79fd0f51",
        m: "0fa2ccca0807",
        method: "4b2c918cb373",
        q0: "d16e2bc504eb",
        q1: "aaf23d9331ed",
        q2: "33a4b85703e8",
        q3: "b8aa2835b359",
        q4: "a98a681c0999",
        q5: "5fd09a02b2a6",
        q6: "365b557c8503",
        q7: "73c455034334",
        q8: "08dc16793318",
        q9: "5782d036fe49",
        q10: "14fa04fabd4a",
        q11: "f46a34d3c402",
        q12: "f962948bcb73",
        q13: "aa81a77a33bf",
        q14: "ffeaea339e0a",
        q15: "1f7bac1142d4",
        q16: "1994e57514cd",
        q17: "fbb5f35b1d4a",
        q18: "9a35abb1ba8e",
        q19: "3fee083a843c",
        q20: "799dcb816545",
        q21: "639c48f0618d",
        q22: "1626fbb165b2",
        q23: "33471f1fb59f",
        dm: "ce03ee3786b0",
        reference: "2233a74864d9",
        think: "33cc7a97ad78",
        rule: "9d2e291d4ecb",
        correct: "393674e5197e",
        near: "69847065cf86",
        far: "c664cdadd98b",
        actual: "dcb5f63d16b3",
        more: "2e4aae306a95",
        less: "950271efd5b9",
        cmRule: "e9fafb25712b",
        dmRule: "88fcdffe5e87",
        mRule: "885218617b0a",
        done: "62a161727dd2",
      },
    },
    be = (e) => "./audio/" + e + ".mp3",
    ve = (e) => "./art/" + e + ".webp",
    select = (e) => document.querySelector(e),
    ke = (e) => [...document.querySelectorAll(e)],
    Ae = select("main"),
    $ = select("#lesson"),
    ie = select("#overlay"),
    D = select("#modal"),
    w = select("#voice"),
    U = select("#effect");
  select("#art").innerHTML = Ue;
  const X = ["厘米", "分米", "米"],
    re = ["cm", "dm", "m"];
  const Be = ["1 分米 = 10 厘米", "1 米 = 10 分米", "1 米 = 100 厘米"],
    we = "panda.estimates.v1",
    M = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, r) => r,
      ),
    O = (e) => e.reduce((t, r) => t + r, 0),
    o = (e, t, r = "", i = "", n = "") =>
      '<button type="button" data-do="' +
      e +
      '" class="' +
      r +
      '" ' +
      (i ? 'aria-label="' + i + '" ' : "") +
      n +
      ">" +
      t +
      "</button>",
    E = (e, t, r = "", i = "") => o(e, "<i>" + m("ear", 20) + "</i>" + t, "listen " + r, i),
    ae = (e, t = 22) =>
      '<span class="stars" aria-label="' +
      e +
      ' 颗星">' +
      M(3)
        .map((r) => '<i class="' + (r < e ? "lit" : "dim") + '">' + B("star", t) + "</i>")
        .join("") +
      "</span>",
    ye = () => ({
      unit: 0,
      ids: [0, 8, 16],
      sound: true,
      est: M(24).map(() => 10),
      shown: M(24).map(() => false),
      best: M(24).map(() => 0),
    });
  let s = ye(),
    f = false,
    x = "",
    W,
    G = 0,
    ee,
    H = "",
    he,
    pe = false;
  const _ = (e, t, r = 0) =>
    Array.isArray(e) && e.length === 24 && e.every((i) => Number.isInteger(i) && i >= r && i <= t);
  try {
    const e = JSON.parse(localStorage.getItem(we));
    e &&
      [0, 1, 2].includes(e.unit) &&
      e.ids.length === 3 &&
      e.ids.every((t, r) => Number.isInteger(t) && Math.floor(t / 8) === r) &&
      _(e.est, 20, 1) &&
      _(e.best, 3) &&
      _(
        e.shown.map((t) => (t === true ? 1 : t === false ? 0 : 2)),
        1,
      ) &&
      (s = e);
  } catch {}
  const d = () => s.ids[s.unit],
    c = () => X[s.unit],
    b = () => S[d()],
    h = () => s.shown[d()],
    u = () => s.est[d()],
    Ne = (e, t) => {
      const r = S[e][2],
        i = Math.abs(t - r);
      return i === 0 ? 3 : i <= Math.max(1, Math.floor(r / 5)) ? 2 : 1;
    },
    g = (e) => M(8).map((t) => t + 8 * e),
    te = (e) => g(e).filter((t) => !s.shown[t]),
    Ce = (e) => O(g(e).map((t) => s.best[t])),
    Z = () => Ne(d(), u()),
    T = () => u() - b()[2],
    I = () => re[s.unit];
  function ne() {
    try {
      localStorage.setItem(we, JSON.stringify(s));
    } catch {
      pe || ((pe = true), oe("当前浏览器无法保存进度，可以继续玩"));
    }
  }
  function oe(e) {
    clearTimeout(he);
    select("#toast").textContent = e;
    select("#toast").classList.add("visible");
    he = setTimeout(() => select("#toast").classList.remove("visible"), 1800);
  }
  function R() {
    ke(".listen").forEach((e) => {
      const t = e.dataset.do === H;
      e.setAttribute("aria-pressed", String(t));
      e.classList.toggle("speaking", t);
      e.querySelector("i").innerHTML = m(t ? "pause" : "ear", 21);
    });
  }
  function k() {
    clearTimeout(ee);
    G++;
    H = "";
    w.onended = w.onerror = null;
    w.pause();
    U.pause();
    R();
  }
  function y(e, t, r = true) {
    if (!r && !s.sound) return;
    if (r && H === t) {
      k();
      return;
    }
    k();
    H = t;
    R();
    let i = 0;
    const n = G,
      l = () => {
        G === n && (k(), r && oe("录音未能播放，请再点一次"));
      },
      j = () => {
        if (n === G) {
          if (i === e.length) {
            H = "";
            w.onended = w.onerror = null;
            R();
            return;
          }
          w.src = be(We[e[i++]]);
          w.onended = j;
          w.onerror = l;
          w.play().catch((z) => {
            z.name !== "AbortError" && l();
          });
        }
      };
    j();
  }
  function L(e) {
    !s.sound ||
      H ||
      (U.pause(), (U.src = be(e)), (U.volume = e === "tick" ? 0.42 : 0.72), U.play().catch(() => {}));
  }
  function Ge() {
    return ["q" + d(), "reference", "n" + b()[3], I()];
  }
  function ge() {
    const e = [["", "far", "near", "correct"][Z()], "actual", "n" + b()[2], I()];
    T() && e.push(T() > 0 ? "more" : "less", "n" + Math.abs(T()), I());
    return e;
  }
  function Me() {
    select("#tally").innerHTML = o(
      "library",
      B("star", 30) + "<b>" + O(s.best) + "</b>",
      "float total",
      "我的星星，共 " + O(s.best) + " 颗，查看题目",
    );
    select("#menu").innerHTML =
      o(
        "sound",
        m(s.sound ? "ear" : "mute", 23),
        "float",
        s.sound ? "关闭音效和自动朗读" : "开启音效和自动朗读",
        'aria-pressed="' + s.sound + '"',
      ) + o("help", m("help", 23), "float", "玩法说明");
    select("#tabs").innerHTML = X.map((e, t) =>
      o(
        "tab-" + t,
        e + "<small>" + re[t] + "</small>",
        "unit" + (t === s.unit ? " active" : ""),
        e,
        'aria-pressed="' + (t === s.unit) + '"',
      ),
    ).join("");
  }
  function xe() {
    const e = g(s.unit)
      .map((t) => '<i class="' + (s.shown[t] ? "done " : "") + (t === d() ? "current" : "") + '"></i>')
      .join("");
    return (
      '<div class="progress">' +
      o(
        "library",
        m("tiles", 18) + "第 " + ((d() % 8) + 1) + " / 8 题",
        "choose",
        "选择题目，第 " + ((d() % 8) + 1) + " 题",
      ) +
      '<div class="dots" aria-hidden="true">' +
      e +
      "</div>" +
      o(
        h() ? "how" : "tip",
        B("lamp", 23) + (h() ? "方法" : f ? "收起" : "提示"),
        "tip",
        h() ? "听测量方法" : f ? "收起提示" : "看估算提示",
      ) +
      "</div>"
    );
  }
  function Oe() {
    const [e, t, r, i, n, l] = b();
    return (
      '<div class="question">' +
      E("question", "<span>" + t + "</span>", "ask", "听题，" + t) +
      '</div><div id="paper" class="' +
      (h() ? "measured" : f ? "helping" : "") +
      '"><div class="object"><div class="dimension"><i></i><b>' +
      (h() ? r : "?") +
      " " +
      c() +
      '</b><i></i></div><div class="illustration"><img id="thing" alt="' +
      e +
      '" width="' +
      n +
      '" height="' +
      l +
      '" fetchpriority="high" draggable="false" src="' +
      ve(d()) +
      '"></div><div class="measure">' +
      (h()
        ? '<div class="ruler" aria-label="从 0 刻度量到 ' + r + " " + c() + '"></div>'
        : '<div class="refarea"><div class="blocks"></div><div class="caption">' +
          (f ? "每段 " : "参考长度 ") +
          "<strong>" +
          i +
          " " +
          c() +
          "</strong></div></div>") +
      "</div></div></div>"
    );
  }
  function K() {
    const e = select("#paper");
    if (!e || !e.clientWidth) return;
    const [t, r, i, n, l, j] = b(),
      z = select(".illustration"),
      le = e.clientWidth,
      He = [
        0.79, 0.66, 0.68, 0.76, 0.6, 0.82, 0.71, 0.74, 0.7, 0.74, 0.64, 0.81, 0.68, 0.62, 0.78, 0.7, 0.73,
        0.7, 0.81, 0.73, 0.8, 0.6, 0.69, 0.75,
      ][d()],
      Y = Math.min(le * He, ((z.clientHeight - 5) * l) / j),
      v = Y / i,
      ce = (le - Y) / 2,
      de = select(".object");
    if (((de.style.width = Y + "px"), (de.style.left = ce + "px"), !h())) {
      const p = f ? Math.floor(i / n) : 1;
      let P = M(p)
        .map((Te) => '<i class="bar" style="width:' + n * v + "px;animation-delay:" + Te * 100 + 'ms"></i>')
        .join("");
      const C = f ? i % n : 0;
      C && (P += '<i class="extra" style="width:' + C * v + 'px"></i>');
      select(".blocks").innerHTML = P;
      select(".refarea").style.setProperty("--ref", n * v + "px");
      return;
    }
    const V = i + Math.min(2, Math.max(0, Math.floor((ce - 26) / v))),
      ue = select(".ruler");
    let F = "";
    for (let p = 0; p <= V; p++) {
      const C =
        p === 0 ||
        p === i ||
        ((v >= 24 || (p % 5 === 0 && v >= 4.6)) && Math.abs(p - i) * v >= 28 && p * v >= 22);
      F +=
        '<i data-tick="' +
        p +
        '" class="tick ' +
        (p === i ? "target" : "") +
        '" style="left:' +
        (p * v + 15) +
        'px">' +
        (C ? "<b>" + p + "</b>" : "") +
        "</i>";
      p < V && v > 19 && (F += '<i class="half" style="left:' + ((p + 0.5) * v + 15) + 'px"></i>');
    }
    ue.style.width = V * v + 30 + "px";
    ue.innerHTML = F;
  }
  function Ze() {
    const e = u(),
      t =
        '<div class="adjust">' +
        o("minus", m("minus", 23), "step", "减少一" + c(), e <= 1 ? "disabled" : "") +
        '<div class="range"><div class="track"><div></div></div><input type="range" id="slider" aria-label="估计长度，单位为' +
        c() +
        '" min="1" max="20" value="' +
        e +
        '" step="1"><div class="ticks">' +
        [1, 5, 10, 15, 20]
          .map((r) => '<span style="left:' + ((r - 1) * 100) / 19 + '%">' + r + "</span>")
          .join("") +
        "</div></div>" +
        o("plus", m("plus", 23), "step", "增加一" + c(), e >= 20 ? "disabled" : "") +
        "</div>";
    return (
      '<div class="readout">我估计 <output id="number" for="slider">' +
      e +
      "</output> " +
      c() +
      "</div>" +
      t +
      '<div class="actions">' +
      o("skip", m("shuffle", 21) + "换一题", "soft") +
      o("check", m("ruler", 26) + "量一量", "cta") +
      "</div>"
    );
  }
  function Ie() {
    const e = Z(),
      t = T(),
      r = ["", "再看看刻度", "很接近啦！", "估得真准！"][e],
      i = t ? (t > 0 ? "多估了 " : "少估了 ") + Math.abs(t) + " " + c() : "正好一样长",
      n = !te(s.unit).length;
    return (
      '<div class="answer"><div class="praise">' +
      ae(e, 31) +
      "<strong>" +
      r +
      "</strong></div>" +
      E(
        "result",
        "<span>估计 " + u() + " " + c() + "<em></em>" + i + "</span>",
        "listenResult",
        "听测量结果，图中长 " + b()[2] + " " + c() + "，" + i,
      ) +
      '</div><div class="actions">' +
      o("retry", m("back", 20) + "再估一次", "soft") +
      o(n ? "summary" : "next", (n ? "看成绩" : "下一题") + m("arrow", 23), "cta") +
      "</div>"
    );
  }
  function Q() {
    Me();
    $.className = h() ? "checked" : "estimating";
    $.innerHTML =
      xe() +
      '<div id="work"><div id="view">' +
      Oe() +
      '</div><div id="panel">' +
      (h() ? Ie() : Ze()) +
      "</div></div>";
    K();
    h() || Le();
    ne();
    R();
  }
  function Le() {
    select("#number").textContent = u();
    select("#slider").value = u();
    select("#slider").setAttribute("aria-valuetext", u() + " " + c());
    select(".range").style.setProperty("--ratio", ((u() - 1) * 100) / 19 + "%");
    select('[data-do="minus"]').disabled = u() <= 1;
    select('[data-do="plus"]').disabled = u() >= 20;
  }
  function J(e) {
    if (h() || x) return;
    const t = Math.max(1, Math.min(20, e));
    u() !== t && ((s.est[d()] = t), Le(), L("tick"), ne());
  }
  function q(e) {
    e < 0 ||
      e >= 24 ||
      (A(), k(), (f = false), (s.unit = Math.floor(e / 8)), (s.ids[s.unit] = e), Q(), L("tap"));
  }
  function se(e) {
    const t = d() % 8;
    let r = M(8).map((i) => s.unit * 8 + ((i + 1 + t) % 8));
    e && (r = r.filter((i) => !s.shown[i]));
    r.length ? q(r[0]) : De();
  }
  function Re() {
    if (h()) return;
    k();
    f = !f;
    select("#paper").classList.toggle("helping", f);
    select(".caption").innerHTML =
      (f ? "每段 " : "参考长度 ") + "<strong>" + b()[3] + " " + c() + "</strong>";
    select(".progress").outerHTML = xe();
    K();
    f &&
      (y(["reference", "n" + b()[3], I(), "think"], "hint", false),
      (select("#live").textContent = "把蓝条排一排，看看有几段。每段 " + b()[3] + c()));
  }
  function je() {
    h() ||
      (k(),
      (f = false),
      (s.shown[d()] = true),
      (s.best[d()] = Math.max(s.best[d()], Z())),
      Q(),
      L("slide"),
      (select("#live").textContent =
        "图中长 " + b()[2] + " " + c() + "，" + select(".listenResult span").textContent),
      s.sound &&
        (ee = setTimeout(() => {
          L(["", "retry", "near", "great"][Z()]);
          ee = setTimeout(() => y(ge(), "result", false), 470);
        }, 310)));
  }
  function fe() {
    k();
    f = false;
    s.shown[d()] = false;
    s.est[d()] = 10;
    Q();
    L("tap");
  }
  function N(e, t, r) {
    x || (W = document.activeElement);
    k();
    x = e;
    D.innerHTML =
      '<div class="headline"><h2 id="heading">' +
      t +
      "</h2>" +
      o("close", m("close"), "round", "关闭") +
      "</div>" +
      r;
    ie.hidden = false;
    document.body.classList.add("lock");
    D.scrollTop = 0;
    D.focus({
      preventScroll: true,
    });
  }
  function A() {
    x &&
      (k(),
      (x = ""),
      (ie.hidden = true),
      (D.innerHTML = ""),
      document.body.classList.remove("lock"),
      W != null &&
        W.isConnected &&
        W.focus({
          preventScroll: true,
        }));
  }
  const qe = () => o("close", "知道了", "cta wide");
  function me(e = s.unit) {
    const t = X.map((i, n) =>
        o(
          "group-" + n,
          i + " " + g(n).filter((l) => s.best[l]).length + "/8",
          "unit" + (e === n ? " active" : ""),
        ),
      ).join(""),
      r = g(e)
        .map((i) => {
          const [n] = S[i];
          return o(
            "pick-" + i,
            '<img src="' + ve(i) + '" alt="" decoding="async"><b>' + n + "</b>" + ae(s.best[i], 16),
            "card" + (i === d() ? " now" : ""),
            "第 " + ((i % 8) + 1) + " 题，" + n + "，已得 " + s.best[i] + " 颗星",
          );
        })
        .join("");
    N(
      "library",
      "选择题目",
      '<div class="libraryScore"><span>已完成 ' +
        s.best.filter(Boolean).length +
        " / 24 题</span><b>" +
        B("star", 22) +
        O(s.best) +
        ' / 72</b></div><nav class="subtabs">' +
        t +
        '</nav><div class="gallery">' +
        r +
        '</div><div class="libFoot">' +
        o("reset", "清空进度", "plain") +
        o("close", "继续练习" + m("arrow", 19), "cta") +
        "</div>",
    );
  }
  function De() {
    const e = s.unit,
      t = Ce(e),
      r = [(e + 1) % 3, (e + 2) % 3].find((l) => te(l).length),
      i = r === undefined,
      n = g(e)
        .sort((l, j) => s.best[l] - s.best[j])
        .filter((l) => s.best[l] < 3);
    N(
      "summary",
      i ? "三组都完成啦！" : c() + "练习完成啦！",
      '<div class="awards">' +
        B("star", 48) +
        "<b>" +
        t +
        " / 24</b><span>本组最高星数</span></div>" +
        E("end", "听一听", "mini") +
        "<p>本组 8 题中，有 " +
        g(e).filter((l) => s.best[l] === 3).length +
        " 题估得完全准确。" +
        (n.length ? "点下面的物品，可以再估一次。" : "你已经集齐本组所有星星！") +
        '</p><div class="recap">' +
        n.map((l) => o("repeat-" + l, S[l][0] + ae(s.best[l], 17), "recapItem")).join("") +
        '</div><div class="actions">' +
        o("library", "选题", "soft") +
        (i ? o("restart", "再练一组", "cta") : o("pick-" + te(r)[0], "练习" + X[r] + m("arrow", 20), "cta")) +
        "</div>",
    );
    L("finish");
  }
  function Je() {
    N(
      "method",
      "怎样读尺子",
      E("method", "听讲解", "mini") +
        "<p>把物品的左端对准尺子的 <b>0 刻度</b>，再看它的右端对着哪个刻度。尺子上相邻两条长刻度线之间是 1 " +
        c() +
        '。</p><div class="formula">' +
        b()[0] +
        "的图示长度 = " +
        b()[2] +
        " " +
        c() +
        "</div><p>你的估计是 " +
        u() +
        " " +
        c() +
        "。" +
        (T()
          ? "大数减小数，相差 " +
            Math.max(b()[2], u()) +
            " − " +
            Math.min(b()[2], u()) +
            " = " +
            Math.abs(T()) +
            " " +
            c() +
            "。"
          : "和图示长度正好相同。") +
        "</p>" +
        qe(),
    );
  }
  function Se() {
    N(
      "help",
      "长度怎样估",
      E("intro", "听玩法", "mini") +
        '<h3>先找参照，再估长度</h3><p>蓝条和物品按同样的比例绘制。想想物品有几段蓝条那么长。点“提示”可把蓝条排在一起，末尾的虚线框表示不足一整段。</p><h3>拖一拖，量一量</h3><p>拖动滑块或点加减号，选出 1～20 的整数，再点“量一量”。图中给出的是这道题的示例长度，不同题目的比例可能不同。请用图中的尺子验证，屏幕不能当实物尺。</p><h3>听听单位怎么换</h3><div class="units">' +
        Be.map((e, t) => E("rule-" + t, e, "rule")).join("") +
        "</div><h3>收集小星星</h3><p>准确得 3 星。相差不超过图示长度的五分之一，或只差 1 个单位，得 2 星。完成其他估算得 1 星。每题保留最高星数，进度只存在当前浏览器。</p><p>点喇叭听题或听结果，再点停止。关闭自动声音后仍可手动点读。电脑也可以用方向键和回车键操作。</p>" +
        qe(),
    );
  }
  function Xe(e) {
    const [t, r] = e.split("-"),
      i = Number(r);
    switch (t) {
      case "sound":
        k();
        s.sound = !s.sound;
        Me();
        ne();
        L("tap");
        oe(s.sound ? "已开启音效和自动朗读" : "已关闭音效，仍可点读");
        break;
      case "library":
        me();
        break;
      case "group":
        me(i);
        break;
      case "pick":
        q(i);
        break;
      case "tab":
        i !== s.unit && q(s.ids[i]);
        break;
      case "help":
        Se();
        break;
      case "intro":
        y(["rule"], "intro");
        break;
      case "rule":
        y([re[i] + "Rule"], e);
        break;
      case "question":
        y(h() ? ["q" + d()] : Ge(), t);
        break;
      case "tip":
        Re();
        break;
      case "plus":
        J(u() + 1);
        break;
      case "minus":
        J(u() - 1);
        break;
      case "check":
        je();
        break;
      case "skip":
        se(false);
        break;
      case "next":
        se(true);
        break;
      case "result":
        y(ge(), t);
        break;
      case "how":
        Je();
        break;
      case "method":
        y(["method"], t);
        break;
      case "retry":
        fe();
        break;
      case "repeat":
        q(i);
        fe();
        break;
      case "summary":
        De();
        break;
      case "end":
        y(["done"], t);
        break;
      case "restart":
        g(s.unit).forEach((n) => {
          s.shown[n] = false;
          s.est[n] = 10;
        });
        q(s.unit * 8);
        break;
      case "reset":
        N(
          "reset",
          "清空练习记录？",
          '<p>将清除当前浏览器中长度估算的星星和进度，无法恢复。</p><div class="actions">' +
            o("close", "取消", "soft") +
            o("erase", "确认清空", "cta") +
            "</div>",
        );
        break;
      case "erase":
        A();
        s = {
          ...ye(),
          sound: s.sound,
        };
        q(0);
        break;
      case "close":
        A();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === ie) {
      A();
      return;
    }
    const t = e.target.closest("button[data-do]");
    t && !t.disabled && (!x || D.contains(t)) && Xe(t.dataset.do);
  });
  $.addEventListener("input", (e) => {
    e.target.id === "slider" && J(+e.target.value);
  });
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.key;
    if (x) {
      if ((t === "Escape" && A(), t === "Tab")) {
        const r = ke("#modal button:not(:disabled)"),
          i = r[0],
          n = r[r.length - 1];
        e.shiftKey && [i, D].includes(document.activeElement)
          ? (e.preventDefault(), n.focus())
          : !e.shiftKey && document.activeElement === n && (e.preventDefault(), i.focus());
      }
      return;
    }
    if (t === "Escape") {
      k();
      return;
    }
    if (t === "Enter" && !document.activeElement.closest("button")) {
      e.preventDefault();
      e.repeat || (h() ? se(true) : je());
      return;
    }
    !h() &&
      ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "+", "-", "="].includes(t) &&
      (e.preventDefault(), J(u() + (["ArrowLeft", "ArrowDown", "-"].includes(t) ? -1 : 1)));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && k();
  });
  window.addEventListener("resize", K);
  Q();
  "ResizeObserver" in window && new ResizeObserver(K).observe(Ae);
})();
