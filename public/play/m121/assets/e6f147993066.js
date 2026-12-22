"use strict";

(() => {
  const select = (t) => document.querySelector(t),
    rt = (t) => Array.from(document.querySelectorAll(t)),
    T = (t, e) => {
      select(t).innerHTML = e;
    },
    [ft, Gt] = [
      {
        bg: "fa401d923ac1",
        night: "a305153a31d5",
        phone: "e6bfaee9becb",
        dark: "fe5e40615059",
        title: "2cb6e5cc56cc",
        bear0: "55da4b7137d7",
        bear1: "3678945ecf3d",
        bear2: "e532f8e56ddc",
        bear3: "fe17ed486c99",
        bear4: "d6a3e209985c",
        bear5: "e0526728c4e2",
      },
      [
        "9c9ebcd31734",
        "e8346a6c6397",
        "c9a52c34b2e8",
        "1ffbcec3a815",
        "56a4ebfdb4eb",
        "cc815a300b51",
        "2e5fa3bd06c6",
        "c2e1100ecd31",
        "1eb7f396a8b9",
        "512d5a741670",
        "84e5e56b5fb6",
        "2ffb4dfaaa8b",
        "ba73fbfdef4b",
        "69f3ca602d81",
        "b5cbff0b0e0d",
        "a07be80c678c",
        "1f5fcb9f50cc",
        "8ed01ace8863",
        "8553ec895cd3",
        "e72324602292",
        "bcef16014f0c",
        "9e934315c1e2",
        "732508821074",
        "5acc435570fe",
        "9589c8a95e75",
        "64df7df48add",
        "af02b9da02da",
        "c525e9927d8e",
        "f467e60b24db",
        "02605700d4eb",
        "151e830514e6",
        "14f29453a823",
        "a0ffab0f16f9",
        "e4dfb4f0f07b",
        "89f8c33de536",
        "341c9d486043",
        "5d74a9ba9a22",
        "ff883238f222",
        "f2223e4796d8",
        "d7d56220d676",
        "49a7dee64e29",
        "60cce5d72d78",
        "a8ba46a65be7",
        "cc949d789e01",
        "543e45e2cb57",
        "dfdedb5af9af",
        "4c05b874e724",
        "5e36bdb4e846",
        "d8b4533a28d8",
        "4c78c8c5d7a1",
        "d3e4e6fbf469",
        "3f29103e1793",
        "801199659bd2",
        "0cdb37e0be57",
        "ec0dce08c4e5",
        "3dbedf1c1635",
        "36f662db6774",
        "f9d8a946a471",
        "7441c7100767",
        "05c017c87a65",
        "8e26684d2bc7",
        "6735aa27412b",
        "210cee7aa607",
        "59775ef924f5",
        "ca198bc3d37d",
        "8eac64c142cf",
        "293a01edcd37",
        "42c0ef9ed64e",
        "3e80f8da7007",
        "8b3f8adbfad6",
        "efd1c48dccc4",
        "40d8e6025c9c",
        "0340ebd441d1",
        "89c730d6ac92",
        "bf17a2036daa",
        "00e73f61a75e",
        "f9aa410d1c6d",
        "1ec4959316d4",
        "13856329f274",
        "3ccd4eeb197a",
        "7bbdf448f7ab",
        "6b10f52013ef",
        "91c481ec5061",
        "0061ad7c5b8b",
        "6b407344a582",
        "37bafd42ea0b",
        "24beb05f01c4",
        "68230a22f609",
        "d535caf89973",
        "037cae631d12",
        "5ad724740a73",
        "62102d01bc6e",
        "279737da0fa4",
        "a0ee357d13b1",
        "f1caac61daeb",
        "a5ac6bad97a1",
        "3cf7d1c66815",
        "06458a79fcb2",
        "1af3dbb91fa2",
        "9757389ef6d6",
        "90389787baaa",
        "9dffef9b39c4",
        "15d210e3f27c",
        "1d3ad0f42cb2",
        "492893a0741e",
        "4db002ced8a2",
        "155cf85f3d6c",
        "ee18675ae4e2",
        "32cc138fe50d",
        "865cbcff8d46",
        "e475cbea6f9c",
        "9c5d9fc9e28f",
        "8534e99b3144",
        "9b9fe5ffd753",
        "52e73e6f2a85",
        "3b8d4864fec7",
      ],
    ],
    Y = (t, e = false) => {
      var s;
      return (
        ((s = document.getElementById("data-" + t)) == null ? undefined : s.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    Jt = {
      mov: '<path d="M9 12V4a2 2 0 1 1 4 0v6l2-1 5 2q2 .5 2 3l-1 6q0 2-2 2h-8q-2 0-4-2l-5-6c0-2 1-3 3-2l4 3Z"/><path d="M5 7Q2 6 3 3"/>',
      clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2.5"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="m12 12 9-9"/>',
      calc: '<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12h.2m3.8 0h.2M16 12h.2M8 17h.2m3.8 0h.2M16 17h.2"/>',
      sound: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<path d="M6.9 7C6.9 1 17.4 1 17.4 7c0 4-5.4 3.5-5.4 7.5M12 20h.1" stroke-width="3.6"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      yes: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      star: '<path d="M10.7 2.5q1.3-2.4 2.6 0l2.5 5.1 5.7.8q2.1.3.7 2l-4.4 4.3 1.1 6q.3 2-1.7 1l-5.2-2.8-5.3 2.8q-2 1-1.6-1l1-6-4.3-4.3q-1.4-1.7.7-2l5.7-.8Z" fill="#ffcd16" stroke="#d47b00" stroke-width="1.6"/><path d="m4.2 10.5 4.7-.9 2.7-5" stroke="#fffdec" opacity=".9" stroke-width="1.8"/>',
      hint: '<path d="M8 16c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8Z" fill="#fff37a" stroke="#ab6110" stroke-width="1.6"/><path d="M9 11l3 3 3-3" stroke="#f0a12b"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#865318" stroke-width="2.5"/>',
      stop: '<rect x="4.5" y="4.5" width="15" height="15" rx="2" fill="currentColor"/>',
      roll: '<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(12 12 12)"/><path d="M8 6h.1M12 12h.1M16 18h.1m1.2-10H17M7 16h-.1" stroke-width="2.8"/>',
      repeat: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
      play: '<path d="M6 4v16l14-8z" stroke-width="2" fill="currentColor"/>',
      dial: '<rect x="2" y="4" width="20" height="16" rx="4"/><path d="M6 10v4m6-1v.1m0-2.2V11m4-1v4m2-4v4" stroke-width="1.8"/>',
      minus: '<path d="M5 12h14" stroke-width="3"/>',
      plus: '<path d="M5 12h14M12 5v14" stroke-width="3"/>',
      moon: '<path d="M19 17A9 9 0 0 1 8 4a9.3 9.3 0 1 0 11 13Z" fill="#ffd54b" stroke="#cc8727"/>',
      sun: '<circle cx="12" cy="12" r="5.5" fill="#ffce43" stroke="#f7a600"/><path d="M12 1v2m0 18v2m11-11h-2M3 12H1m18.7-7.7-1.4 1.4M5.7 18.3l-1.4 1.4m15.4 0-1.4-1.4M5.7 5.7 4.3 4.3" stroke="#f59e10"/>',
      flag: '<path d="M5 22V3m0 1c6-5 8 5 16 0v10c-8 5-10-5-16 0" fill="#ff8859" stroke="#d85b30"/>',
    },
    h = (t, e = 21) =>
      '<svg aria-hidden="true" width="' +
      e +
      '" height="' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">' +
      Jt[t] +
      "</svg>",
    u = (t, e, s = "", i = "", n = "") =>
      '<button type="button" class="' +
      s +
      '" data-act="' +
      t +
      '" data-v="' +
      i +
      '" ' +
      n +
      ">" +
      e +
      "</button>",
    C = (t) => 'aria-label="' + t + '"',
    Kt = ["凌晨", "早上", "上午", "中午", "下午", "晚上"],
    st = ["自由拨钟", "看钟认时", "我来拨钟", "算时间"],
    Xt = ["mov", "clock", "target", "calc"],
    Bt = [60, 30, 5, 1],
    At = ["整时", "半时", "5分钟", "1分钟"],
    mt = [
      ["起床", 420],
      ["上学", 490],
      ["午餐", 720],
      ["运动", 975],
      ["阅读", 1170],
      ["睡觉", 1260],
    ],
    G = (t) => ((Math.round(t) % 1440) + 1440) % 1440,
    z = (t) => Math.floor(G(t) / 60),
    y = (t) => G(t) % 60,
    A = (t) => z(t) % 12 || 12,
    K = (t) => String(t).padStart(2, "0"),
    I = (t, e = true) => K(e ? z(t) : A(t)) + ":" + K(y(t)),
    it = (t) => Kt[[6, 9, 12, 14, 18, 24].findIndex((e) => z(t) < e)],
    gt = (t) => z(t) < 6 || z(t) >= 18,
    kt = (t) => A(t) + "时" + (y(t) ? K(y(t)) + "分" : "整"),
    E = (t) => Math.floor(Math.random() * t),
    N = (t) => t[E(t.length)],
    ut = (t) => {
      let e = [...t];
      for (let s = e.length - 1; s > 0; s--) {
        let i = E(s + 1);
        [e[s], e[i]] = [e[i], e[s]];
      }
      return e;
    },
    Ht = "clockgarden.primary.2",
    S = select("#mask"),
    V = select("#dialog"),
    D = select("#voice"),
    L = select("#fx"),
    g = select("#dial");
  let o = {
    free: 610,
    scale: true,
    format: false,
    sound: true,
    diff: [0, 2, 1, 2],
    runs: {},
    history: [
      null,
      ...[0, 1, 2].map(() => ({
        ok: 0,
        all: 0,
        rounds: 0,
      })),
    ],
    mistakes: [],
  };
  var Tt;
  try {
    const t = JSON.parse(localStorage.getItem(Ht));
    ((Tt = t == null ? undefined : t.history) == null ? undefined : Tt.length) === 4 &&
      t != null &&
      t.runs &&
      Array.isArray(t.mistakes) &&
      (o = {
        ...o,
        ...t,
      });
  } catch {}
  let c = 0,
    d = o.free,
    f = null,
    yt,
    tt = 0,
    X = "",
    U,
    v = null,
    k = null,
    M = null;
  function P() {
    try {
      localStorage.setItem(Ht, JSON.stringify(o));
    } catch {
      B("浏览器无法存储记录，进度将保留到关闭页面。");
    }
  }
  function B(t, e = 1750) {
    clearTimeout(yt);
    select("#toast").textContent = t;
    select("#toast").classList.add("visible");
    yt = setTimeout(() => select("#toast").classList.remove("visible"), e);
  }
  function H(t) {
    var e;
    if (!(!o.sound || X))
      try {
        L.pause();
        const s = Y("fx/" + t, true);
        L.getAttribute("src") === s && L.readyState ? (L.currentTime = 0) : (L.src = s);
        L.volume = t === "tick" ? 0.54 : 0.7;
        (e = L.play()) == null || e.catch(() => {});
      } catch {}
  }
  function jt() {
    rt("[data-act=say]").forEach((t) => {
      const e = !!X && X === t.dataset.v;
      t.classList.toggle("talking", e);
      t.setAttribute("aria-pressed", e);
      t.innerHTML = h(e ? "stop" : "sound", t.dataset.v === "time" ? 25 : 20);
    });
  }
  function w() {
    tt++;
    X = "";
    D.onended = null;
    D.onerror = null;
    D.pause();
    jt();
  }
  function dt(t, e) {
    const s = X === e;
    if ((w(), L.pause(), s)) return;
    const i = tt;
    X = e;
    jt();
    let n = 0;
    const a = () => {
      tt === i && (w(), B("无法播放，请检查音频文件。"));
    };
    function m() {
      if (i === tt) {
        if (n === t.length) {
          w();
          return;
        }
        D.src = Y(Gt[t[n++]], true);
        D.onended = m;
        D.onerror = a;
        D.play().catch(a);
      }
    }
    m();
  }
  const xt = (t, e = false) => [z(t) + (e ? 24 : 0), 48 + y(t)];
  function Zt(t) {
    t === "time"
      ? (j(), dt(xt(d, o.format), t))
      : dt(t === "task" ? (c === 1 ? [108] : [109, ...xt(b().x)]) : [+t], t);
  }
  function vt(t, e) {
    return u("say", h("sound", t === "time" ? 25 : 20), "voice", t, C(e));
  }
  function at(t, e, s = "", i = "") {
    var n;
    j();
    w();
    J();
    Q();
    S.hidden && (U = document.activeElement);
    S.hidden = false;
    document.body.classList.add("locked");
    V.className = i;
    V.innerHTML =
      '<div class="heading"><h2 id="caption">' +
      t +
      "</h2>" +
      u("close", h("close", 20), "circle", "", C("关闭")) +
      '</div><div class="body">' +
      e +
      "</div>" +
      (s ? '<div class="actions">' + s + "</div>" : "");
    (n = V.querySelector("button")) == null ||
      n.focus({
        preventScroll: true,
      });
  }
  function $() {
    S.hidden ||
      (w(),
      (S.hidden = true),
      document.body.classList.remove("locked"),
      (V.innerHTML = ""),
      U != null &&
        U.isConnected &&
        U.focus({
          preventScroll: true,
        }));
  }
  function nt() {
    let t = o.history.slice(1).reduce((e, s) => e + s.ok, 0);
    T(
      "#records",
      u(
        "stats",
        h("star", 25) +
          '<b class="' +
          (t >= 100 ? "many" : "") +
          '">' +
          (t > 999 ? "999+" : t) +
          "</b><span>练习记录</span>",
        "pill score",
        "",
        C("练习记录，累计 " + t + " 颗星"),
      ),
    );
    T(
      "#config",
      u(
        "sound",
        h(o.sound ? "sound" : "mute"),
        "pill circle",
        "",
        C(o.sound ? "关闭音效" : "开启音效") + ' aria-pressed="' + o.sound + '"',
      ) + u("help", h("help"), "pill circle", "", C("玩法和知识点")),
    );
  }
  function Nt() {
    nt();
    T("#tabs", st.map((t, e) => u("mode", h(Xt[e], 22) + t, "mode", e)).join(""));
    T(
      "#legend",
      '<span class="hLabel"><i></i>时针短</span><span class="mLabel"><i></i>分针长</span>' +
        u("scale", '分钟刻度<i class="switch"></i>', "scale"),
    );
    T(
      "#day",
      '<div class="routine"><b>小熊的<br>一天</b></div><div class="moments">' +
        mt
          .map(([t, e], s) =>
            u(
              "event",
              '<img src="' +
                Y(ft["bear" + s]) +
                '" width="72" height="72" alt=""><span>' +
                t +
                "<small>" +
                I(e) +
                "</small></span>",
              "event",
              s,
              C("小熊" + I(e) + t),
            ),
          )
          .join("") +
        "</div>",
    );
    Ut();
    F(0);
  }
  const b = () => (f == null ? undefined : f.list[f.index]),
    _ = () => c === 0 || (c === 2 && b() && !b().done),
    Mt = (t, e) => [Math.sin((t * Math.PI) / 180) * e, -Math.cos((t * Math.PI) / 180) * e],
    et = (t, e) => ((((t - e) % 360) + 540) % 360) - 180,
    Ct = (t) => {
      const e = g.getBoundingClientRect(),
        s = t.clientX - e.left - e.width / 2,
        i = e.top + e.height / 2 - t.clientY;
      return [((Math.atan2(s, i) * 180) / Math.PI + 360) % 360, (Math.hypot(s, i) * 400) / e.width];
    };
  function Ut() {
    let t = "",
      e = "",
      s = "";
    for (let i = 0; i < 60; i++) {
      const n = i * 6,
        a = i % 5 === 0;
      if (
        ((t +=
          '<path transform="rotate(' +
          n +
          ')" d="M0 -162v' +
          (a ? 13 : 6) +
          '" stroke="' +
          (a ? "#224b80" : "#7095b6") +
          '" stroke-width="' +
          (a ? 5 : 2.8) +
          '"/>'),
        !a)
      )
        continue;
      const [m, p] = Mt(n, 126),
        [r, x] = Mt(n, 177);
      e += '<text x="' + m + '" y="' + (p + 12.3) + '">' + (i / 5 || 12) + "</text>";
      s += '<text x="' + r + '" y="' + (x + 6.5) + '">' + K(i) + "</text>";
    }
    g.innerHTML =
      '<svg id="face" viewBox="-200 -200 400 400" aria-hidden="true"><defs><linearGradient id="rim" x2="0" y2="1"><stop stop-color="#abfaff"/><stop offset=".05" stop-color="#48e3ff"/><stop offset=".43" stop-color="#1dbaff"/><stop offset=".77" stop-color="#1299ff"/><stop offset="1" stop-color="#1672ed"/></linearGradient><radialGradient id="paper"><stop stop-color="#fff"/><stop offset=".83" stop-color="#fffefa"/><stop offset=".95" stop-color="#fffcf1"/><stop offset="1" stop-color="#f4edcf"/></radialGradient><linearGradient id="blue"><stop stop-color="#2779ed"/><stop offset=".49" stop-color="#3aafff"/><stop offset=".51" stop-color="#2091ff"/><stop offset="1" stop-color="#1660ef"/></linearGradient><linearGradient id="red"><stop stop-color="#ff4f38"/><stop offset=".49" stop-color="#ff8264"/><stop offset=".51" stop-color="#ff5b47"/><stop offset="1" stop-color="#fc3242"/></linearGradient><radialGradient id="hub" cx=".3" cy=".15" r=".9"><stop stop-color="#fffada"/><stop offset=".5" stop-color="#ffe244"/><stop offset="1" stop-color="#ffa31f"/></radialGradient></defs><circle r="198" fill="url(#rim)" stroke="#0a65c8" stroke-width="3"/><path d="M-178 -70 A192 192 0 0 1 143 -127" fill="none" stroke="#e5fcff" opacity=".7" stroke-width="5" stroke-linecap="round"/><circle r="184" fill="#b5ecff" stroke="#1670c4" stroke-width="3"/><circle r="181" cy="1" fill="url(#paper)" stroke="#b4d9ee" stroke-width="1.5"/><g transform="translate(0 1) scale(.96)" text-anchor="middle"><g stroke-linecap="round">' +
      t +
      '</g><path id="pin" d="M-3.4 -150Q-3.4 -147 0 -147T3.4 -150V-162Q3.4 -165 0 -165T-3.4 -162Z" fill="#ff4931" stroke="#fff4da" stroke-width="1.25"/><g class="numbers">' +
      e +
      '</g><g id="guides">' +
      s +
      '</g><g class="hands"><g id="hourHand"><path d="M-10 16 Q-10 24 0 24 T10 16 L9 -49 H15 Q18 -49 16 -53 L3 -76 Q0 -80 -3 -76 L-16 -53 Q-18 -49 -15 -49 H-9Z" fill="url(#blue)" stroke="#1954cb" stroke-width="2.7"/></g><g id="minuteHand"><path d="M-5.5 21 Q-5.5 28 0 28 T5.5 21 L5 -83 H9.5 Q12 -83 10 -86 L2 -104 Q0 -108 -2 -104 L-10 -86 Q-12 -83 -9.5 -83 H-5Z" fill="url(#red)" stroke="#dd383b" stroke-width="2.1"/></g><g id="secondHand" style="display:none"><path d="M0 31V-156" stroke="#008b6b" stroke-width="3" stroke-linecap="round"/><circle cy="-155" r="5.3" fill="#23db91" stroke="#007e5a" stroke-width="2"/><circle cy="30" r="4" fill="#00946b"/></g><circle r="17" fill="#fff" stroke="#254779" stroke-width="3"/><circle r="12.8" fill="url(#hub)" stroke="#ec8a12" stroke-width="1.7"/><ellipse rx="5" ry="3" cx="-3" cy="-6" fill="#fff"/></g></g></svg>';
    g.setAttribute("role", "img");
    g.addEventListener("pointerdown", Vt);
    g.addEventListener("pointermove", Lt);
    g.addEventListener("pointerup", (i) => {
      (k == null ? undefined : k.id) === i.pointerId && (Lt(i), Q());
    });
    for (const i of ["lostpointercapture", "pointercancel"])
      g.addEventListener(i, (n) => {
        (k == null ? undefined : k.id) === n.pointerId && Q();
      });
  }
  function Vt(t) {
    if (!_() || k || t.button !== 0) return;
    const [e, s] = Ct(t);
    if (s < 16 || s > 203) return;
    j();
    w();
    J();
    const i = Math.abs(et(e, d * 0.5)),
      n = Math.abs(et(e, d * 6)),
      a = (s <= 86 && i < 29 && (i < n + 7 || n >= 29)) || (s <= 109 && i <= 15 && n > 13),
      m = !a && ((s < 109 && n < 28) || (s >= 143 && n < 3)),
      p = a || (!m && s < 143),
      r = a || m ? d : d + Math.round(et(e, p ? z(d) * 30 : d * 6) / (p ? 30 : 6)) * (p ? 60 : 1);
    t.preventDefault();
    k = {
      id: t.pointerId,
      a: e,
      total: 0,
      base: r,
      isHour: p,
    };
    g.setPointerCapture(t.pointerId);
    g.classList.add("held", p ? "hours" : "minutes");
    O(r);
    H("tick");
  }
  let wt = 0;
  function Lt(t) {
    if (!k || t.pointerId !== k.id) return;
    const [e, s] = Ct(t);
    if (s < 13) return;
    k.total += et(e, k.a);
    k.a = e;
    const i = G(k.base + (k.isHour ? Math.round(k.total / 30) * 60 : Math.round(k.total / 6)));
    d !== i && (O(i), performance.now() - wt > 95 && (H("tick"), (wt = performance.now())));
  }
  function Q() {
    if (!k) return;
    const t = k.id;
    k = null;
    g.hasPointerCapture(t) && g.releasePointerCapture(t);
    g.classList.remove("held", "hours", "minutes");
    P();
  }
  function zt(t) {
    select("#pin").setAttribute("transform", "rotate(" + t * 6 + ")");
    select("#hourHand").setAttribute("transform", "rotate(" + t * 0.5 + ")");
    select("#minuteHand").setAttribute("transform", "rotate(" + t * 6 + ")");
  }
  function St() {
    select("#guides").style.display = o.scale ? "" : "none";
    select("[data-act=scale]").setAttribute("aria-pressed", o.scale);
  }
  function Wt(t) {
    t &&
      !select("#sky2 img").hasAttribute("src") &&
      ((select("#sky2 source").srcset = Y(ft.dark)), (select("#sky2 img").src = Y(ft.night)));
    document.body.classList.toggle("night", t);
  }
  function bt(t) {
    const e = A(t),
      s = y(t),
      i = (e % 12) + 1;
    return s
      ? s < 16
        ? "时针刚过" + e
        : s > 45
          ? "时针快到" + i + "，还没到"
          : "时针在" + e + "和" + i + "之间"
      : "时针指向" + e;
  }
  function Dt(t) {
    const e = y(t),
      s = Math.floor(e / 5) || 12;
    return "分针" + (e % 5 ? "过" + s + "又走了" + (e % 5) + "小格" : "指向" + s);
  }
  function Yt(t) {
    return "<strong>" + bt(t) + "</strong>，<em>" + Dt(t) + "</em>";
  }
  function O(t, e = false) {
    const s = G(t);
    (s === d && !e) || ((d = s), c === 0 && (o.free = d), c === 2 && _() && (b().given = d), q());
  }
  function q() {
    zt(d);
    St();
    const t = _();
    g.classList.toggle("active", !!t);
    g.setAttribute(
      "aria-label",
      c ? (t ? "可拖动的钟面" : "请观察钟面") : "钟面，" + it(d) + kt(d) + "，可拖动时针和分针",
    );
    Wt(c === 0 && gt(d));
    !c &&
      ((select("#period").innerHTML = h(gt(d) ? "moon" : "sun", 24) + it(d)),
      (select("#hours").textContent = K(o.format ? z(d) : A(d))),
      (select("#mins").textContent = K(y(d))),
      (select("#tip").innerHTML = v ? "分针走一圈，时针走一大格" : Yt(d)),
      rt(".event").forEach((e, s) => e.setAttribute("aria-pressed", d === mt[s][1])));
  }
  function Rt() {
    return (
      '<div class="steps">' +
      [60, 5, 1]
        .map((t, e) => {
          const s = e ? t + "分" : "1时",
            i = e ? t + "分钟" : "1小时";
          return (
            '<div class="step ' +
            (e === 0 ? "hour" : "") +
            '">' +
            u("adjust", h("minus", 19), "", -t, C("减少" + i)) +
            "<b>" +
            s +
            "</b>" +
            u("adjust", h("plus", 19), "", t, C("增加" + i)) +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function Ft() {
    rt(".format button").forEach((t, e) => t.setAttribute("aria-pressed", !!e === o.format));
    q();
  }
  function qt() {
    T("#round", "");
    T(
      "#panel",
      '<div class="topline"><h2>' +
        h("dial", 25) +
        '电子钟</h2><div class="format">' +
        [12, 24].map((t, e) => u("format", t + "时制", "", e)).join("") +
        '</div></div><div class="display"><div id="period"></div><div class="digital"><span id="hours"></span><i>:</i><span id="mins"></span></div>' +
        vt("time", "听一听现在的钟面时间") +
        '</div><div id="tip" aria-live="polite"></div>' +
        Rt() +
        '<div class="freeActions">' +
        u("now", h("clock", 19) + "现在时间", "soft") +
        u("random", h("roll", 20) + "随机时间", "soft") +
        u("demo", h("play", 18) + "走针演示", "primary") +
        "</div>",
    );
    Ft();
  }
  function j(t = false) {
    if (!v) return;
    const e = v.minute;
    cancelAnimationFrame(v.id);
    v = null;
    P();
    select("#secondHand").style.display = "none";
    !c &&
      select("#tip") &&
      (q(),
      (select("[data-act=demo]").innerHTML = h("play", 18) + "走针演示"),
      t && (H("right"), B(e ? "秒针走了60小格，正好是1分钟！" : "分针走了60小格，正好是1小时！", 2450)));
  }
  function $t() {
    if (v) {
      j();
      return;
    }
    at(
      "走针演示",
      '<p>从当前钟面出发，观察长针和短针怎么动。</p><div class="demoList">' +
        [
          ["体验1分钟", "按实际速度，跟着绿色秒针数一数。", 1],
          ["快看1分钟", "用6秒看秒针走一圈，分针走一小格。", 10],
          ["快看1小时", "用6秒看分针走一圈，时针走一大格。", 600],
        ]
          .map(([e, s, i]) =>
            u("speed", h("play", 22) + "<span><b>" + e + "</b><small>" + s + "</small></span>", "soft", i),
          )
          .join("") +
        "</div>",
    );
  }
  function _t(t) {
    $();
    w();
    const e = t < 600;
    v = {
      start: performance.now(),
      base: d,
      minute: e,
      tick: -1,
    };
    select("[data-act=demo]").innerHTML = h("stop", 18) + "停止演示";
    const s = select("#secondHand");
    e && (s.style.display = "");
    select("#tip").textContent = e ? "秒针走一圈，分针走一小格" : "分针走一圈，时针走一大格";
    const i = (n) => {
      const a = Math.min(60, Math.max(0, (n - v.start) / (t === 1 ? 1e3 : 100))),
        m = G(v.base + Math.floor(e ? a / 60 : a));
      if ((m !== d && O(m), a >= 60)) {
        j(true);
        return;
      }
      e && s.setAttribute("transform", "rotate(" + a * 6 + ")");
      Math.floor(a) !== v.tick &&
        ((v.tick = Math.floor(a)),
        e &&
          (select("#tip").innerHTML =
            '<span style="color:#008564">秒针走了' + v.tick + "秒</span>，60秒就是1分钟"),
        v.tick && (t === 1 || v.tick % 5 === 0) && H("tick"));
      zt(v.base + (e ? a / 60 : a));
      v.id = requestAnimationFrame(i);
    };
    v.id = requestAnimationFrame(i);
  }
  function pt(t) {
    _() && (j(), w(), O(d + t), H("tick"));
  }
  function J() {
    M && (clearTimeout(M.timer), (M = null), P());
  }
  document.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-act=adjust]");
    if (!e || t.button !== 0 || M || !_() || k) return;
    const s = +e.dataset.v;
    M = {
      id: t.pointerId,
    };
    e.setPointerCapture(t.pointerId);
    pt(s);
    const i = () => {
      M && (pt(s), (M.timer = setTimeout(i, 135)));
    };
    M.timer = setTimeout(i, 480);
  });
  for (const t of ["lostpointercapture", "pointerup", "pointercancel"])
    document.addEventListener(t, (e) => {
      e.pointerId === (M == null ? undefined : M.id) && J();
    });
  window.addEventListener("blur", () => {
    Q();
    J();
    j();
  });
  const te = (t, e) => (e ? Math.round((100 * t) / e) + "%" : "—"),
    ee = (t) => ["只练整时", "整时和半时", "每5分钟", "精确到分"][t],
    R = (t) =>
      t % 60 === 0 ? t / 60 + "小时" : t < 60 ? t + "分钟" : Math.floor(t / 60) + "小时" + (t % 60) + "分",
    W = (t) => t.kind === "span",
    ct = (t) => (W(t) ? t.y - t.x : t.kind === "back" ? t.x : t.kind === "finish" ? t.y : t.x % 720),
    Ot = (t, e) => (W(t) ? R(e) : I(e, !!t.kind)),
    se = (t) => Ot(t, ct(t)),
    Pt = (t) =>
      t.kind
        ? t.kind === "span"
          ? t.job + "从" + I(t.x) + "到" + I(t.y) + "，用了多长时间？"
          : t.kind === "back"
            ? t.job + "用了" + R(t.y - t.x) + "，" + I(t.y) + "结束。几点开始？"
            : I(t.x) + "开始" + t.job + "，用了" + R(t.y - t.x) + "。几点结束？"
        : "钟面上是几点？",
    ie = (t) => (t.given != null ? "请拨到 " + it(t.x) + kt(t.x) : Pt(t));
  function It(t, e) {
    const s = Bt[e],
      i = {
        errors: [],
        hint: false,
        done: false,
      };
    if (t === 3) {
      const r = N(
          [
            [60, 120, 180],
            [30, 60, 90, 150],
            [15, 20, 25, 35, 40, 45, 50, 65, 70, 75, 85, 95],
            [13, 18, 24, 29, 34, 37, 43, 51, 57, 64, 73, 81, 89],
          ][e],
        ),
        x = s * (Math.ceil(420 / s) + E(Math.floor((840 - r) / s))),
        Z = N(
          r >= 90
            ? ["参观博物馆", "乘坐火车", "参加运动会", "游览公园", "参加夏令营活动"]
            : ["阅读", "画画", "练习书法", "做手工", "散步", "拼拼图"],
        );
      Object.assign(i, {
        x,
        y: x + r,
        kind: N(["finish", "span", "span", "back"]),
        job: Z,
      });
    } else if (((i.x = 420 + s * E(840 / s)), t === 2))
      return ((i.given = G(i.x + N([60, -60, ...(e ? [s, -s, -s * 2, s * 3] : [120, -180])]))), i);
    const n = ct(i),
      a = W(i) ? 0 : i.kind ? 360 : 0,
      m = W(i) ? 301 : i.kind ? 1440 : 720;
    let p = ut(
      [
        ...new Set(
          [s, 2 * s, 3 * s, 60, 120, 180, ...[5, 10, 15, 30].filter((r) => r >= s)].flatMap((r) => [
            n + r,
            n - r,
          ]),
        ),
      ].filter((r) => r >= a && r < m && (!W(i) || r > 0)),
    );
    if (!i.kind && e > 0) {
      const r = ((y(i.x) - (y(i.x) % 5)) * 12 + (z(i.x) % 12) * 5) % 720;
      r !== n && r % s === 0 && (p = [r, ...p.filter((x) => x !== r)]);
    }
    i.choices = ut([n, ...p.slice(0, 3)]);
    return i;
  }
  function ht(t, e) {
    o.diff[t] = e;
    const s = [];
    for (let i = 0; i < 5; i++) {
      let n = It(t, e);
      for (
        let a = 0;
        a < 80 && s.some((m) => (t === 3 ? m.x === n.x && m.y === n.y : m.x % 720 === n.x % 720));
        a++
      )
        n = It(t, e);
      s.push(n);
    }
    o.runs[t] = {
      list: s,
      index: 0,
      g: e,
    };
  }
  function F(t) {
    j();
    Q();
    J();
    w();
    $();
    c = t;
    document.body.classList.toggle("quiz", !!t);
    rt(".mode").forEach((e, s) => e.setAttribute("aria-pressed", s === t));
    select("#day").hidden = !!t;
    select("#round").hidden = !t;
    t ? (o.runs[t] || ht(t, o.diff[t]), (f = o.runs[t]), ot()) : ((d = o.free), (f = null), qt());
    P();
  }
  function ne(t) {
    if (!t.kind) {
      const p = A(t.x),
        r = y(t.x);
      return r
        ? r === 30
          ? "时针在" + p + "和" + ((p % 12) + 1) + "正中间，分针指向6，是" + p + "时半。"
          : bt(t.x) +
            "，读作" +
            p +
            "时。" +
            (r < 5
              ? "分针从12走了" + r + "小格。"
              : Math.floor(r / 5) + "大格" + (r % 5 ? "又" + (r % 5) + "小格" : "") + "是" + r + "分。")
        : "时针指向" + p + "，分针指向12，是" + p + "时整。";
    }
    const e = t.y - t.x,
      s = I(t.x),
      i = I(t.y),
      n =
        t.kind === "back"
          ? i + " − " + R(e) + " = " + s
          : t.kind === "finish"
            ? s + " + " + R(e) + " = " + i
            : i + " − " + s + " = " + R(e),
      a = 60 - y(t.x),
      m = e - a;
    return y(t.x) && m > 0
      ? "从" + s + "到" + I(t.x + a) + "是" + a + "分钟，再到" + i + "是" + R(m) + "。" + n + "。"
      : n + "。";
  }
  function Et(t) {
    return t.kind
      ? t.kind === "span"
        ? "从开始时间往后数。跨过整点时，可以分成两段算。"
        : t.kind === "back"
          ? "结束时间减去用时。分钟不够减，就把1小时换成60分钟。"
          : "开始时间加上用时。满60分钟，要向小时进1。"
      : c === 2
        ? (y(t.x)
            ? "时针要在" + A(t.x) + "和" + ((A(t.x) % 12) + 1) + "之间。"
            : "时针对准" + A(t.x) + "。") +
          Dt(t.x) +
          "。"
        : bt(t.x) + "。从12开始数分针走了几格，每大格是5分。";
  }
  function ot() {
    const t = b(),
      e = f.index,
      s = !t;
    if (
      (T(
        "#round",
        '<div class="levels">' +
          At.map((p, r) =>
            u("grade", p, "", r, 'aria-pressed="' + (r === f.g) + '" ' + C("难度，" + ee(r))),
          ).join("") +
          '</div><div class="progress">' +
          h("flag", 19) +
          "<b>" +
          (f.reviewId ? "错题重练" : s ? "已完成" : "第 " + (e + 1) + " / " + f.list.length + " 题") +
          "</b></div>",
      ),
      s)
    ) {
      const p = f.list.filter((x) => x.won).length;
      T(
        "#panel",
        '<div class="result"><div class="award">' +
          h("star", 62) +
          "</div><h2>" +
          (p === f.list.length ? "全部答对，真棒！" : "这轮完成啦！") +
          "</h2><p>" +
          st[c] +
          " · 收获 " +
          p +
          " / " +
          f.list.length +
          ' 颗星</p></div><div class="actions">' +
          u("stats", "练习记录", "soft") +
          u("again", h("repeat", 20) + "再来一轮", "primary") +
          "</div>",
      );
      const r = f.list[f.list.length - 1];
      d = r.y || r.x;
      q();
      return;
    }
    d = c === 2 && !t.done ? t.given : t.kind === "back" ? t.y : t.x;
    let i =
      '<div class="qtitle"><h2>' +
      (c === 2 ? "请把钟面拨到" : Pt(t)) +
      "</h2>" +
      (c !== 3 ? vt("task", "听题") : "") +
      "</div>";
    c === 2
      ? (i += '<div class="aim"><span>' + it(t.x) + "</span>" + kt(t.x) + "</div>" + (t.done ? "" : Rt()))
      : (i +=
          '<div class="choices">' +
          t.choices
            .map((p, r) => {
              const x = t.done && p === ct(t),
                Z = t.errors.includes(p);
              return u(
                "choice",
                Ot(t, p) + (x || Z ? h(x ? "yes" : "close", 18) : ""),
                "choice" + (x ? " good" : Z ? " bad" : ""),
                r,
                Z || t.done ? "disabled" : "",
              );
            })
            .join("") +
          "</div>");
    let n = t.done
      ? ne(t)
      : t.hint
        ? Et(t)
        : c === 1
          ? "先看短时针，再看长分针。"
          : c === 2
            ? "拖动指针或按加减键，按钟面作答。"
            : "用24时制，1小时等于60分钟。";
    const a = t.errors.length > 0,
      m = t.done
        ? t.missed
          ? "答案是 " + se(t)
          : t.won
            ? "答对啦！+1 星"
            : "答对啦！"
        : a
          ? "再想一想"
          : t.hint
            ? "小提示"
            : "";
    a &&
      !t.done &&
      !t.hint &&
      (n =
        c === 2
          ? A(d) === A(t.x)
            ? "检查分针的位置，每小格是1分钟。"
            : "看看短时针，小时还没拨对。"
          : Et(t));
    i +=
      '<div role="status" class="feedback ' +
      (t.done && !t.missed ? "ok" : a ? "oops" : "") +
      '">' +
      (m ? "<b>" + m + "</b> " : "") +
      n +
      "</div>";
    i +=
      '<div class="actions">' +
      (t.done
        ? u(
            "next",
            (f.reviewId ? "返回练习" : e === f.list.length - 1 ? "查看成绩" : "下一题") + h("arrow", 20),
            "primary",
          )
        : u("hint", h("hint", 21) + (t.hint ? "收起提示" : "看提示"), "warm") +
          (c === 2
            ? u("submit", h("yes") + "确认拨钟", "primary")
            : u("pass", "看答案" + h("arrow", 17), "soft"))) +
      "</div>";
    T("#panel", i);
    q();
  }
  function oe(t) {
    if (f.reviewId || t.reviewId) return;
    const e = {
      ...t,
      errors: [],
      done: false,
      hint: false,
      won: false,
      missed: false,
    };
    c === 2 && (e.given = G(t.x + N([-60, 120, 60, -120])));
    const s = Date.now() + "-" + E(9e3);
    e.reviewId = s;
    t.reviewId = s;
    o.mistakes.unshift({
      id: s,
      m: c,
      g: f.g,
      q: e,
    });
    o.mistakes.length = Math.min(24, o.mistakes.length);
  }
  function lt(t, e = false) {
    const s = b();
    if (!s || s.done) return;
    const i = !e && t === ct(s);
    if (!i && !e) {
      if (c === 2 && s.errors.includes(t)) {
        B("先拨动指针，再确认一次。");
        return;
      }
      if (s.errors.includes(t)) return;
      s.errors.push(t);
    }
    !s.counted &&
      ((s.counted = true), o.history[c].all++, i && !s.hinted ? ((s.won = true), o.history[c].ok++) : oe(s));
    i || e || s.errors.length >= 2
      ? ((s.done = true),
        (s.missed = !i),
        f.reviewId && i && s.won && (o.mistakes = o.mistakes.filter((a) => a.id !== f.reviewId)),
        f.index === f.list.length - 1 && o.history[c].rounds++,
        H(i ? "right" : "try"))
      : H("try");
    P();
    nt();
    ot();
    s.done && i && Qt();
  }
  function Qt() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = select("#panel").getBoundingClientRect();
    for (let e = 0; e < 14; e++) {
      const s = document.createElement("div");
      s.className = "spark";
      s.innerHTML = h("star", 12 + E(14));
      s.style.left = t.left + t.width * 0.5 + "px";
      s.style.top = t.top + t.height * 0.55 + "px";
      document.body.append(s);
      const i = E(290) - 145,
        n = -60 - E(160);
      s.animate(
        [
          {
            transform: "translate(-50%,-50%) scale(.2)",
          },
          {
            transform: "translate(" + i + "px," + n + "px) rotate(130deg)",
            offset: 0.7,
            opacity: 1,
          },
          {
            transform: "translate(" + i + "px," + (n + 36) + "px) rotate(170deg)",
            opacity: 0,
          },
        ],
        {
          duration: 800 + E(300),
          easing: "ease-out",
        },
      ).onfinish = () => s.remove();
    }
  }
  function re() {
    const t = o.mistakes;
    let e =
      '<p>不用提示，第一次就答对，获得一颗星。</p><div class="chart"><div><span>练习</span><span>答题数</span><span>得星数</span><span>得星率</span></div>' +
      o.history
        .map((s, i) =>
          i
            ? "<div><b>" +
              st[i] +
              "</b><span>" +
              s.all +
              "</span><span>" +
              h("star", 17) +
              s.ok +
              "</span><span>" +
              te(s.ok, s.all) +
              "</span></div>"
            : "",
        )
        .join("") +
      "</div>";
    e += "<h3>再练一练 <small>" + t.length + " 题</small></h3>";
    e += t.length
      ? "<p>最多保留24题。重练时独立答对，这道题就会移出。</p>" +
        t
          .map(
            ({ m: s, q: i }, n) =>
              '<div class="review"><div><b>' +
              st[s] +
              "</b><span>" +
              (s === 1 ? "看钟选时间 · " + At[t[n].g] : ie(i)) +
              "</span></div>" +
              u("review", "重练", "soft", n) +
              "</div>",
          )
          .join("")
      : "<p>错题和用过提示的题会收在这里。</p>";
    at("练习记录", e, u("clear", "清空记录", "light") + u("close", "继续学习", "primary"));
  }
  function ae() {
    at(
      "怎么玩？",
      '<div class="rules">' +
        [
          "时针短，指小时。分针长，指分钟。",
          "分针走一小格是1分钟，走一大格是5分钟。",
          "分针走一圈，时针走一大格。1小时等于60分钟。",
        ]
          .map((t, e) => "<div>" + vt("" + (113 + e), "听知识点" + (e + 1)) + "<p>" + t + "</p></div>")
          .join("") +
        "</div><h3>试试自由拨钟</h3><p>拖蓝色短针调小时，拖红色长针调分钟。两针重合时，靠近中心拨时针，抓住最外端拨分针。也可以按住加减键连续调整。</p><p>点电子钟旁的小喇叭听报时，点小熊看一天的作息。选择走针演示，观察绿色秒针走一圈，60秒就是1分钟。右上角喇叭只控制游戏音效。</p><h3>从整时到1分钟</h3><p>看钟选时间，或按题目拨钟。钟面每12小时重复一次，拨对时、分就算正确。算时间使用同一天的24时制。</p><p>每轮5题，独立一次答对得星。切换难度会开始新一轮，点左上角星星可查看本机练习记录。</p>",
      u("close", "知道啦", "primary"),
    );
  }
  function ce(t) {
    const e = o.mistakes[t];
    if (!e) return;
    const s = o.runs[e.m],
      i = {
        ...e.q,
        errors: [],
        counted: false,
        hinted: false,
      };
    i.choices && (i.choices = ut(i.choices));
    o.runs[e.m] = {
      g: e.g,
      index: 0,
      list: [i],
      reviewId: e.id,
      back: s != null && s.reviewId ? s.back : s,
    };
    F(e.m);
  }
  function de() {
    const t = f.back;
    t ? (o.runs[c] = t) : delete o.runs[c];
    F(c);
  }
  function le(t, e, s) {
    var i;
    if (t === "adjust") {
      s.detail || (pt(+e), P());
      return;
    }
    if ((Q(), J(), t === "say")) {
      Zt(e);
      return;
    }
    switch (
      (w(),
      t !== "demo" && j(),
      ["sound", "choice", "submit", "next", "pass", "demo"].includes(t) || H("tap"),
      t)
    ) {
      case "sound":
        o.sound = !o.sound;
        L.pause();
        nt();
        H("tap");
        B(o.sound ? "游戏音效已开启" : "游戏音效已关闭");
        break;
      case "stats":
        re();
        break;
      case "help":
        ae();
        break;
      case "review":
        ce(+e);
        break;
      case "close":
        $();
        break;
      case "clear":
        at(
          "清空练习记录？",
          "<p>本机的星星、错题和进行中的练习都将清空，清空后无法恢复。</p>",
          u("stats", "取消", "soft") + u("erase", "确认清空", "primary"),
        );
        break;
      case "erase":
        o.runs = {};
        o.mistakes = [];
        o.history.slice(1).forEach((n) => {
          n.ok = n.all = n.rounds = 0;
        });
        nt();
        F(c);
        B("记录已清空");
        break;
      case "mode":
        F(+e);
        break;
      case "scale":
        o.scale = !o.scale;
        St();
        break;
      case "format":
        o.format = !!+e;
        Ft();
        break;
      case "event":
        O(mt[+e][1]);
        break;
      case "now": {
        const n = new Date();
        O(n.getHours() * 60 + n.getMinutes());
        break;
      }
      case "random":
        O(d + 5 + E(287) * 5 - y(d));
        break;
      case "demo":
        $t();
        break;
      case "speed":
        _t(+e);
        break;
      case "grade":
        (+e !== f.g || !b() || f.reviewId) && (ht(c, +e), F(c));
        break;
      case "again":
        ht(c, f.g);
        F(c);
        break;
      case "hint":
        b().hint = !b().hint;
        b().hinted = true;
        ot();
        break;
      case "choice":
        lt(b().choices[+e]);
        break;
      case "pass":
        lt(0, true);
        break;
      case "submit":
        lt(d % 720);
        break;
      case "next":
        if (!((i = b()) != null && i.done)) return;
        if (f.reviewId) {
          de();
          break;
        }
        f.index++;
        H(b() ? "tap" : "win");
        ot();
        b() || Qt();
        break;
    }
    P();
  }
  document.addEventListener("click", (t) => {
    if (t.target === S) {
      $();
      return;
    }
    const e = t.target.closest("button[data-act]");
    !e || e.disabled || (!S.hidden && !S.contains(e)) || le(e.dataset.act, e.dataset.v, t);
  });
  document.addEventListener("keydown", (t) => {
    if (!S.hidden && (t.key === "Escape" && $(), t.key === "Tab")) {
      const e = Array.from(V.querySelectorAll("button:enabled")),
        s = e[0],
        i = e[e.length - 1];
      document.activeElement === (t.shiftKey ? s : i) && (t.preventDefault(), (t.shiftKey ? i : s).focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (j(), w(), L.pause(), Q(), J());
  });
  Nt();
})();
