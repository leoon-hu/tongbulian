(() => {
  const F = {
      up: "./audio/up.mp3",
      down: "./audio/down.mp3",
      reset: "./audio/reset.mp3",
      ten: "./audio/ten.mp3",
      yes: "./audio/yes.mp3",
      oops: "./audio/oops.mp3",
      win: "./audio/win.mp3",
    },
    Le = {
      零: "./audio/num/d0.mp3",
      一: "./audio/num/d1.mp3",
      二: "./audio/num/d2.mp3",
      三: "./audio/num/d3.mp3",
      四: "./audio/num/d4.mp3",
      五: "./audio/num/d5.mp3",
      六: "./audio/num/d6.mp3",
      七: "./audio/num/d7.mp3",
      八: "./audio/num/d8.mp3",
      九: "./audio/num/d9.mp3",
      十: "./audio/num/ten.mp3",
      一十: "./audio/num/s1.mp3",
      二十: "./audio/num/s2.mp3",
      三十: "./audio/num/s3.mp3",
      四十: "./audio/num/s4.mp3",
      五十: "./audio/num/s5.mp3",
      六十: "./audio/num/s6.mp3",
      七十: "./audio/num/s7.mp3",
      八十: "./audio/num/s8.mp3",
      九十: "./audio/num/s9.mp3",
      一百: "./audio/num/b1.mp3",
      二百: "./audio/num/b2.mp3",
      三百: "./audio/num/b3.mp3",
      四百: "./audio/num/b4.mp3",
      五百: "./audio/num/b5.mp3",
      六百: "./audio/num/b6.mp3",
      七百: "./audio/num/b7.mp3",
      八百: "./audio/num/b8.mp3",
      九百: "./audio/num/b9.mp3",
      一千: "./audio/num/q1.mp3",
      二千: "./audio/num/q2.mp3",
      三千: "./audio/num/q3.mp3",
      四千: "./audio/num/q4.mp3",
      五千: "./audio/num/q5.mp3",
      六千: "./audio/num/q6.mp3",
      七千: "./audio/num/q7.mp3",
      八千: "./audio/num/q8.mp3",
      九千: "./audio/num/q9.mp3",
      一万: "./audio/num/w1.mp3",
      二万: "./audio/num/w2.mp3",
      三万: "./audio/num/w3.mp3",
      四万: "./audio/num/w4.mp3",
      五万: "./audio/num/w5.mp3",
      六万: "./audio/num/w6.mp3",
      七万: "./audio/num/w7.mp3",
      八万: "./audio/num/w8.mp3",
      九万: "./audio/num/w9.mp3",
    },
    V = (() => {
      const e = "零一二三四五六七八九",
        t = ["一", "十", "百", "千", "万"];
      function n(u) {
        if (!Number.isInteger(u) || u < 0 || u > 99999) throw new RangeError("请使用 0 到 99999 的整数");
        const f = [];
        for (let m = 4; m >= 0; m--) {
          const v = 10 ** m,
            h = Math.floor(u / v) % 10;
          (h || (m === 0 && u === 0)) &&
            f.push({
              digit: h,
              place: v,
              unit: t[m],
              value: h * v,
            });
        }
        return f;
      }
      function o(u) {
        const f = [];
        let m = 0;
        for (const { digit: v, place: h, unit: g } of n(u))
          (m > 10 * h && f.push("零"),
            !m && h === 10 && v === 1 ? f.push("十") : f.push(e[v] + (h === 1 ? "" : g)),
            (m = h));
        return f;
      }
      const r = (u) => o(u).join(""),
        l = {
          2: ["x", "x0", "xx", "xx", "xx", "x0", "xx", "xx", "xx", "xx"],
          3: ["xx", "x00", "xxx", "xx0", "x0x", "xxx", "x0x", "xxx", "xx0", "xxx"],
          4: ["xxx", "x000", "xxxx", "xx00", "x0xx", "xxx0", "xx0x", "x00x", "xxxx", "x0x0"],
          5: ["xxxx", "x0000", "xxxxx", "xxx00", "x0xxx", "xxxx0", "xx00x", "x000x", "xxxxx", "x0x0x"],
        };
      function s(u) {
        if (!Number.isInteger(u) || !l[u]) throw new RangeError("请选择 2 到 5 个数位");
        const f = new Set(),
          m = () => 1 + Math.floor(Math.random() * 9);
        return l[u].map((v) => {
          let h = Number(v.replace(/x/g, m));
          const g = 10 ** (v.length - 1);
          for (; f.has(h);) h = h >= 9 * g ? h - 8 * g : h + g;
          f.add(h);
          return h;
        });
      }
      return {
        read: r,
        words: o,
        parts: n,
        practice: s,
      };
    })(),
    a = (e) => document.querySelector(e),
    k = (e) => Array.from(document.querySelectorAll(e)),
    Ae = {
      bead: "M5 3v3m0 6v9M12 3v10m0 6v2M19 3v5m0 6v7M4 6h2a2.8 2.8 0 0 1 0 5.6H4A2.8 2.8 0 0 1 4 6M11 13h2a2.8 2.8 0 0 1 0 5.6h-2a2.8 2.8 0 0 1 0-5.6M18 8h2a2.8 2.8 0 0 1 0 5.6h-2A2.8 2.8 0 0 1 18 8",
      aim: "M21 12a9 9 0 1 1-9-9M16.4 12a4.4 4.4 0 1 1-4.4-4.4m0 4.4 6-6V3l3-2v3h2l-2 2h-3",
      write: "M21 6 8 19l-5 1 1-5L17 2q1-1 2 0l2 2q1 1 0 2M14 5l4 4M13 21h8",
      help: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9a3.1 2.9 0 1 1 5 2.3c-1.5 1-2 1.2-2 2.7m0 3v.1",
      volume: "M11 4 5.6 8H3q-1 0-1 1v6q0 1 1 1h2.6l5.4 4zM15 8a5.6 5.6 0 0 1 0 8m3-11a9.2 9.2 0 0 1 0 14",
      mute: "M11 4 5.6 8H3q-1 0-1 1v6q0 1 1 1h2.6l5.4 4zM16 9l6 6m0-6-6 6",
      undo: "M8 4 3 9l5 5M3 9h12a5.5 5.5 0 0 1 0 11h-4",
      clean: "M2 13 13 2q1-1 2 0l7 7-11 12H9l-7-7ZM7 8l9 8m-5 5h11",
      eye: "M2 12Q12-4 22 12Q12 28 2 12M15 12a3 3 0 1 1-6 0a3 3 0 0 1 6 0",
      keys: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M7 9h.1m4.9 0h.1m4.9 0h.1M7 13h.1m4.9 0h.1m4.9 0h.1M9 16.5h6",
      shuffle: "M3 6h2q3 0 5 3m4 6q2 3 4 3h3m-3-3 3 3-3 3M3 18h2C11 18 12 6 18 6h3m-3-3 3 3-3 3",
      book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
      blocks: "M8 2h8v8H8zM2 14h8v8H2zM14 14h8v8h-8z",
      hand: "M8 12V4a2 2 0 1 1 4 0v6-1q2-2 3 1 2-2 3 1 3-1 3 2v2q0 6-5 7h-4q-3 0-5-3l-4-6q-.5-3 2-2l3 3Z",
      x: "M6 6l12 12M18 6 6 18",
      next: "M4 12h16m-7-7 7 7-7 7",
      ok: "m4 12 5 5L20 6",
      plus: "M5 12h14m-7-7v14",
      minus: "M5 12h14",
      del: "M9 5h12q1 0 1 1v12q0 1-1 1H9l-7-7zM12 9l6 6m0-6-6 6",
      again: "M3 4v6h6M3 10a9 9 0 1 1 2 8",
      star: "M12 2 15 8.3 22 9l-5 5 1.3 7L12 18l-6.3 3L7 14 2 9l7-.7Z",
    };
  function P(e) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + Ae[e] + '"/></svg>';
  }
  k("[data-i]").forEach((e) => (e.outerHTML = P(e.dataset.i)));
  const fe = "counting-toy.1";
  let L = {};
  try {
    L = JSON.parse(localStorage.getItem(fe)) || {};
  } catch {}
  let A = L.sound !== false;
  function pe() {
    a("#audio").innerHTML = P(A ? "volume" : "mute");
    a("#audio").setAttribute("aria-pressed", A);
    a("#audio").title = A ? "关闭拨珠和答题音效" : "开启拨珠和答题音效";
  }
  pe();
  let w,
    Y = new Map(),
    z = 0,
    j = [],
    se = 0;
  const Ee = location.protocol === "file:" && !F.up.startsWith("data:");
  function X() {
    if (Ee) return;
    const e = window.AudioContext || window.webkitAudioContext;
    try {
      !w && e && (w = new e());
      w && w.state !== "running" && w.resume().catch(() => {});
    } catch {}
  }
  function me(e) {
    Y.has(e) ||
      Y.set(
        e,
        fetch(e)
          .then((t) => {
            if (!t.ok) throw Error();
            return t.arrayBuffer();
          })
          .then((t) => w.decodeAudioData(t))
          .catch((t) => {
            throw (Y.delete(e), t);
          }),
      );
    return Y.get(e);
  }
  function b(e) {
    if (!A) return;
    let t = performance.now();
    if (!((e === "up" || e === "down") && t - se < 48)) {
      if (((se = t), X(), !w)) {
        new Audio(F[e]).play().catch(() => {});
        return;
      }
      me(F[e])
        .then((n) => {
          if (!A || performance.now() - t > 700) return;
          let o = w.createBufferSource();
          o.buffer = n;
          o.connect(w.destination);
          o.start();
        })
        .catch(() => {});
    }
  }
  function M() {
    z++;
    j.forEach((e) => {
      try {
        e.stop ? e.stop() : e.pause();
      } catch {}
    });
    j = [];
    k(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  function he(e, t) {
    const n = t.classList.contains("speaking");
    if ((M(), n)) return;
    const o = z,
      r = V.words(e).map((u) => Le[u]);
    t.classList.add("speaking");
    const l = () => {
      o === z && (t.classList.remove("speaking"), (j = []));
    };
    function s() {
      const u = new Audio();
      j.push(u);
      let f = 0;
      function m() {
        if (o === z) {
          if (f === r.length) return l();
          u.src = r[f++];
          u.play().catch(() => {
            o === z && (l(), q("请检查浏览器的声音设置。"));
          });
        }
      }
      u.onended = m;
      m();
    }
    if ((X(), !w)) return s();
    Promise.all(r.map(me))
      .then((u) => {
        if (o !== z) return;
        let f = w.currentTime + 0.02;
        for (let m of u) {
          let v = w.createBufferSource();
          v.buffer = m;
          v.connect(w.destination);
          v.start(f);
          j.push(v);
          f += m.duration - 0.047;
        }
        j[j.length - 1].onended = l;
      })
      .catch(() => {
        o === z && s();
      });
  }
  a("#audio").onclick = () => {
    M();
    A = !A;
    pe();
    A && b("up");
    N();
    q(A ? "游戏音效已开启" : "游戏音效已关闭，仍可点读。");
  };
  const H = ["个", "十", "百", "千", "万"],
    G = ["一", "十", "百", "千", "万"],
    Te = (e) => [2, 3, 4, 5].includes(e);
  let d = [0, 1, 2].includes(L.mode) ? L.mode : 0,
    p = Te(L.width) ? L.width : 4,
    x = Number.isInteger(L.number) && L.number >= 0 && L.number < 1e5 ? L.number : 3527,
    C = [],
    i = null,
    c = null,
    ue,
    O = {};
  function He(e, t) {
    return (
      e &&
      Array.isArray(e.questions) &&
      e.questions.length > 0 &&
      e.questions.length <= 10 &&
      e.questions.every((n) => Number.isInteger(n) && n > 0 && n < 10 ** t) &&
      Array.isArray(e.missed) &&
      e.missed.length <= e.questions.length &&
      e.missed.every((n) => e.questions.includes(n)) &&
      Number.isInteger(e.step) &&
      e.step >= 0 &&
      e.step < e.questions.length &&
      Number.isInteger(e.value) &&
      e.value >= 0 &&
      e.value < 10 ** t &&
      typeof e.input == "string" &&
      /^\d{0,5}$/.test(e.input) &&
      e.input.length <= t
    );
  }
  var ce;
  for (let e = 1; e < 3; e++)
    for (let t = 2; t <= 5; t++) {
      let n = e + "-" + t,
        o = (ce = L.games) == null ? undefined : ce[n];
      He(o, t) && (O[n] = o);
    }
  function N() {
    try {
      localStorage.setItem(
        fe,
        JSON.stringify({
          width: p,
          mode: d,
          number: x,
          sound: A,
          games: O,
        }),
      );
    } catch {}
  }
  const ve = () => d + "-" + p,
    I = () => 10 ** p - 1,
    Z = () => i.questions[i.step],
    y = () => (d === 0 ? x : d === 1 ? i.value : Z()),
    T = () => !d || (d === 1 && !i.right),
    E = (e, t) => Math.floor(e / 10 ** t) % 10;
  function Ce() {
    return i != null && i.done
      ? "一轮练完啦，休息一下眼睛吧！"
      : d === 1
        ? i.right
          ? "拨对啦！读一读这个数吧。"
          : "先找最高位，再一位一位往右拨。"
        : d === 2
          ? i.right
            ? "写对啦！你数得真仔细。"
            : "从左往右数，中间空位写 0。"
          : x
            ? x === I()
              ? "每一位都有 9 颗，这是能拨出的最大数！"
              : x % 10 === 9
                ? "个位再加 1，看看十位会怎样？"
                : x % 10 === 0
                  ? "个位没有珠子，写数时要用 0 占位。"
                  : /0+[1-9]/.test(x)
                    ? "中间连续的 0，读数时只读一个零。"
                    : "上下拖动珠子，数字会怎么变？"
            : "现在是 0，试着在十位拨一颗珠吧！";
  }
  function ee(e, t) {
    if (d !== 0) return "";
    const n = E(e, t);
    return n
      ? t === 0
        ? "个位有 " + n + " 颗珠，表示 " + n + " 个一。"
        : H[t] + "位有 " + n + " 颗珠，表示 " + n + " 个" + G[t] + "，也就是 " + n * 10 ** t + "。"
      : e >= 10 ** t
        ? H[t] + "位上没有珠子，写 0 占位。"
        : "";
  }
  function q(e, t = 3600) {
    clearTimeout(ue);
    a("#bubble").textContent = e || Ce();
    e && t && (ue = setTimeout(() => q(), t));
  }
  function xe(e) {
    return [...String(e)]
      .reverse()
      .map((t, n) => '<span class="tile c' + n + '">' + t + "</span>")
      .reverse()
      .join("");
  }
  function be(e) {
    return V.parts(e)
      .map((t) => '<span class="c' + Math.round(Math.log10(t.place)) + '">' + t.value + "</span>")
      .join("<b>+</b>");
  }
  function Se(e) {
    return V.parts(e)
      .map((t) => t.digit + " 个" + t.unit)
      .join("、");
  }
  function te() {
    let e = "",
      t = "",
      n = "";
    for (let o = p - 1; o >= 0; o--) {
      let r = H[o] + "位",
        l = "c" + o;
      e +=
        '<div class="pole ' +
        l +
        '" data-rod="' +
        o +
        '" aria-label="' +
        r +
        '"><div class="pin"></div><div class="track">' +
        Array.from(
          {
            length: 9,
          },
          (s, u) => '<span class="bead" style="--k:' + u + '"></span>',
        ).join("") +
        "</div></div>";
      t += '<span class="' + l + '">' + r + "</span>";
      n +=
        '<div class="pair ' +
        l +
        '">' +
        [-1, 1]
          .map(
            (s) =>
              '<button data-step="' +
              s +
              '" data-col="' +
              o +
              '" aria-label="' +
              r +
              (s === 1 ? "加" : "减") +
              '一">' +
              P(s === 1 ? "plus" : "minus") +
              "</button>",
          )
          .join("") +
        "</div>";
    }
    a("#rods").innerHTML = e;
    a("#labels").innerHTML = t;
    a("#buttons").innerHTML = n;
    a("#body").setAttribute("data-size", p);
    k(".pole").forEach((o) => {
      o.onpointerdown = Ne;
      o.onkeydown = (r) => {
        if (!T() || c) return;
        let l = +o.dataset.rod;
        ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "Home", "End"].includes(r.key) &&
          (r.preventDefault(),
          ["Home", "End"].includes(r.key)
            ? Ie(l, r.key === "End" ? 9 : 0)
            : de(l, ["ArrowUp", "ArrowRight"].includes(r.key) ? 1 : -1));
      };
    });
    k(".pair button").forEach(
      (o) =>
        (o.onclick = () => {
          T() && !c && de(+o.dataset.col, +o.dataset.step);
        }),
    );
  }
  function D(e = true) {
    const t = y();
    k(".pole").forEach((n) => {
      const o = +n.dataset.rod,
        r = E(t, o),
        l = T();
      n.setAttribute("role", l ? "slider" : "img");
      n.tabIndex = l ? 0 : -1;
      n.setAttribute("aria-label", H[o] + "位" + (l ? "" : "，" + r + " 颗珠子"));
      l
        ? (n.setAttribute("aria-valuemin", 0),
          n.setAttribute("aria-valuemax", 9),
          n.setAttribute("aria-valuenow", r))
        : ["aria-valuemin", "aria-valuemax", "aria-valuenow"].forEach((s) => n.removeAttribute(s));
      n.querySelectorAll(".bead").forEach((s, u) => {
        const f = u < r;
        f && e && !s.classList.contains("on") && !c
          ? (s.classList.remove("hop"), s.offsetWidth, s.classList.add("hop"))
          : f || s.classList.remove("hop");
        s.classList.toggle("on", f);
      });
    });
    a("#body").classList.toggle("locked", !T());
    a("#undo").disabled = !C.length || !T();
    a("#clear").disabled = t === 0 || !T();
    k(".pair button").forEach((n) => (n.disabled = !T()));
    d ||
      ((a("#digits").innerHTML = xe(t)),
      a("#digits").setAttribute("aria-label", "写作 " + t),
      (a("#chinese").textContent = V.read(t)),
      (a("#parts").innerHTML = be(t)),
      a("#parts").setAttribute("aria-label", Se(t)));
  }
  function ne(e, t = p) {
    C.push([e, t]);
    C.length > 80 && C.shift();
  }
  function ie(e) {
    d ? d === 1 && (i.value = e) : (x = e);
    i && i.feedback && ((i.feedback = ""), K());
  }
  function $(e, t, n) {
    !T() || c || e === y() || (M(), ne(y()), ie(e), D(), b(t), q(n), N());
  }
  function Ie(e, t) {
    let n = E(y(), e),
      o = y() + (t - n) * 10 ** e;
    $(o, n < t ? "up" : "down", ee(o, e));
  }
  function de(e, t) {
    let n = y() + t * 10 ** e;
    if (n < 0 || n > I()) {
      q(n < 0 ? "不够减啦！试试别的数位。" : "这里最多能拨到 " + I() + "。");
      b("oops");
      return;
    }
    let o = "",
      r = E(y(), e),
      l = t === 1 ? r === 9 : r === 0;
    if (l) {
      let s = e;
      for (; s < p - 1 && E(y(), s) === r;) s++;
      s === e + 1
        ? (o =
            t === 1
              ? "10 个" + G[e] + "换成了 1 个" + G[s] + "。"
              : "从" + H[s] + "位借 1，换成 10 个" + G[e] + "。")
        : (o = t === 1 ? "连续进位！" + H[s] + "位多了 1 颗珠。" : "连续退位！从" + H[s] + "位借了 1。");
    }
    $(n, l ? "ten" : t === 1 ? "up" : "down", o || ee(n, e));
  }
  function Ne(e) {
    if (c || !T() || e.button !== 0 || !e.isPrimary) return;
    e.preventDefault();
    M();
    A && X();
    const t = e.currentTarget,
      n = +t.dataset.rod;
    t.classList.remove("hint");
    c = {
      el: t,
      i: n,
      id: e.pointerId,
      y: e.clientY,
      box: t.querySelector(".track").getBoundingClientRect(),
      n: y(),
      moving: false,
    };
    t.classList.add("selected");
    t.setPointerCapture(e.pointerId);
  }
  function ge(e, t) {
    if (!c || e.pointerId !== c.id) return;
    let { el: n, box: o, i: r, n: l, y: s } = c;
    if ((Math.abs(e.clientY - s) > 4 && (c.moving = true), !c.moving && !t)) return;
    let u = E(l, r),
      f = E(y(), r),
      m = o.height / 9,
      v = Math.ceil((o.bottom - e.clientY) / m),
      h = Math.ceil((o.bottom - s) / m),
      g = c.moving && h > 0 && h <= u ? u + Math.round((s - e.clientY) / m) : v;
    !c.moving && g === u && g--;
    g = Math.max(0, Math.min(9, g));
    g !== f && (ie(l + (g - u) * 10 ** r), b(g > f ? "up" : "down"), D(false), q());
    t && Q();
  }
  function Q() {
    if (!c) return;
    let { el: e, n: t, id: n } = c;
    c = null;
    e.hasPointerCapture(n) && e.releasePointerCapture(n);
    e.classList.remove("selected");
    t !== y() && (ne(t), D(false), q(ee(y(), +e.dataset.rod)), N());
  }
  window.addEventListener("pointermove", (e) => ge(e, false));
  window.addEventListener("pointerup", (e) => ge(e, true));
  window.addEventListener("pointercancel", (e) => {
    c && e.pointerId === c.id && Q();
  });
  window.addEventListener("blur", Q);
  window.addEventListener("resize", Q);
  a("#clear").onclick = () => $(0, "reset", "已清空，再拨一个数吧。");
  a("#undo").onclick = () => {
    if (!T() || !C.length || c) return;
    M();
    let [e, t] = C.pop();
    ie(e);
    p !== t && ((p = t), ae(), te());
    D();
    N();
    b("down");
    q();
  };
  a("#say").onclick = (e) => he(x, e.currentTarget);
  a("#random").onclick = () => {
    let e = 10 ** (p - 1),
      t = e + Math.floor(Math.random() * (10 ** p - e));
    t === x && (t = t === I() ? e : t + 1);
    $(t, "ten");
  };
  function ae() {
    k("[data-level]").forEach((e) => e.setAttribute("aria-pressed", +e.dataset.level === p));
  }
  function J() {
    M();
    C = [];
    !d && x > I() && (p = String(x).length);
    ae();
    k("nav button").forEach((e) => e.setAttribute("aria-pressed", +e.dataset.mode === d));
    a("#body").setAttribute("data-mode", d);
    a("#learn").hidden = d !== 0;
    a("#quiz").hidden = d === 0;
    i = null;
    d && ((i = O[ve()] || we()), oe());
    a("#bottomText").textContent = d === 2 ? "每一列有几颗珠子，就写几。" : "上下拖动珠子，或点 ＋、－ 拨数";
    te();
    D(false);
    q();
    N();
  }
  k("nav button").forEach(
    (e) =>
      (e.onclick = () => {
        d === +e.dataset.mode || c || ((d = +e.dataset.mode), b("up"), J());
      }),
  );
  k("[data-level]").forEach(
    (e) =>
      (e.onclick = () => {
        if (p === +e.dataset.level || c) return;
        M();
        b("up");
        const t = p;
        if (((p = +e.dataset.level), d)) {
          J();
          return;
        }
        ne(x, t);
        let n = x > I();
        n && (x %= I() + 1);
        ae();
        te();
        D(false);
        q(n ? "保留了末尾 " + p + " 位，点撤销可恢复。" : "");
        N();
      }),
  );
  function we(e) {
    return (O[ve()] = {
      questions: e || V.practice(p),
      step: 0,
      missed: [],
      value: 0,
      input: "",
      right: false,
      done: false,
      feedback: "",
      review: !!e,
    });
  }
  function ke() {
    return (
      '<div class="keypad">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, "c", 0, "d"]
        .map(
          (e) =>
            '<button data-key="' +
            e +
            '"' +
            (e === "d" ? ' aria-label="删除一位"' : "") +
            ">" +
            (e === "c" ? "清空" : e === "d" ? P("del") : e) +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function B(e, t, n, o = "go") {
    return '<button id="' + e + '" class="' + o + '">' + P(n) + t + "</button>";
  }
  function K() {
    a("#feedback") &&
      ((a("#feedback").textContent = i.right ? "答对了！" + V.read(Z()) : i.feedback || ""),
      (a("#feedback").className = i.right ? "correct" : ""));
  }
  function oe() {
    let e = Z(),
      t = a("#quiz"),
      n = i.questions.length;
    if (i.done) {
      t.innerHTML =
        '<div class="score"><div class="stars">' +
        P("star").repeat(3) +
        "</div><h2>" +
        (i.review ? "错题练完啦！" : "本轮完成！") +
        "</h2><p>一次答对 <b>" +
        (n - i.missed.length) +
        "</b> / " +
        n +
        " 题</p>" +
        (i.missed.length
          ? '<div class="errorlist">再练一练　' +
            i.missed.join("、") +
            "</div>" +
            B("review", "重练错题", "again")
          : "<p>全部一次答对，真棒！</p>") +
        B("restart", "再来十题", "shuffle", i.missed.length ? "secondary" : "go") +
        "</div>";
      a("#review") && (a("#review").onclick = () => le([...i.missed]));
      a("#restart").onclick = () => le();
      return;
    }
    let o =
      '<div class="row topq"><h2>' +
      P(d === 1 ? "aim" : "write") +
      (d === 1 ? "请拨出" : "请写出珠子表示的数") +
      "</h2><small>" +
      (i.review ? "错题 " : "") +
      "第 " +
      (i.step + 1) +
      " / " +
      n +
      ' 题</small></div><div class="meter">' +
      i.questions
        .map(
          (r, l) =>
            '<i class="' +
            (l < i.step || (l === i.step && i.right) ? "full" : l === i.step ? "now" : "") +
            '"></i>',
        )
        .join("") +
      "</div>";
    d === 1 || i.right
      ? (o +=
          '<div class="tiles" id="goal">' +
          xe(e) +
          '</div><div class="row listen">' +
          B("listen", "读一读", "volume", "speak") +
          "</div>")
      : (o += '<output id="written" aria-label="写下的数"></output>' + ke());
    o += '<p id="feedback" role="status"></p>';
    i.right
      ? (o +=
          '<div class="parts">' +
          be(e) +
          "</div>" +
          B("next", i.step + 1 === n ? "看看成绩" : "下一题", "next"))
      : (o += B("check", "检查答案", "ok"));
    t.innerHTML = o;
    a("#listen") && (a("#listen").onclick = (r) => he(e, r.currentTarget));
    a("#written") && (U(), k("#quiz [data-key]").forEach((r) => (r.onclick = () => re(r.dataset.key))));
    a("#check") && (a("#check").onclick = Me);
    a("#next") && (a("#next").onclick = De);
    K();
  }
  function le(e) {
    M();
    b("ten");
    we(e);
    J();
  }
  function Me() {
    if (c || !i || i.right) return;
    if ((M(), d === 2 && !i.input)) {
      i.feedback = "请先用数字键写一个数。";
      K();
      return;
    }
    let e = Z(),
      t = d === 1 ? i.value : Number(i.input);
    if (t === e) ((i.right = true), (i.feedback = ""), (C = []), b("yes"), oe(), D(false), q());
    else {
      b("oops");
      i.missed.includes(e) || i.missed.push(e);
      let n = p - 1;
      for (; n > 0 && E(e, n) === E(t, n);) n--;
      i.feedback =
        d === 1
          ? H[n] + "位的珠子" + (E(t, n) > E(e, n) ? "多" : "少") + "了，再拨一拨。"
          : "再数一数" + H[n] + "位的珠子。";
      d === 2 && ((i.input = ""), U());
      let o = a('[data-rod="' + n + '"]');
      o.classList.remove("hint");
      o.offsetWidth;
      o.classList.add("hint");
      K();
    }
    N();
  }
  function De() {
    !(i != null && i.right) ||
      i.done ||
      (M(),
      i.step + 1 === i.questions.length
        ? ((i.done = true), b("win"))
        : (i.step++, (i.value = 0), (i.input = ""), (i.right = false), (i.feedback = ""), (C = []), b("up")),
      oe(),
      D(false),
      q(i.done ? "一轮练完啦，休息一下眼睛吧！" : "", i.done ? 0 : 3200),
      N());
  }
  let R = "",
    S = false,
    _;
  function U() {
    let e = S ? R : i.input;
    a(S ? "#draft" : "#written").innerHTML = e || "<span>请输入数字</span>";
  }
  function re(e) {
    let t = S ? R : i.input;
    if ((M(), e === "c")) t = "";
    else if (e === "d") t = t.slice(0, -1);
    else if (/^\d$/.test(e)) {
      if (t.length >= p) {
        S
          ? (a("#note").textContent = "最多输入 " + p + " 位数字。")
          : ((i.feedback = "最多输入 " + p + " 位数字。"), K());
        b("oops");
        return;
      }
      t = (t === "0" ? "" : t) + e;
    } else return;
    b(/^\d$/.test(e) ? "up" : "down");
    S
      ? (document.activeElement === a("#close") &&
          a("#apply").focus({
            preventScroll: true,
          }),
        (R = t),
        (a("#note").textContent = "可输入 0 到 " + I()))
      : ((i.input = t), (i.feedback = ""), K(), N());
    U();
  }
  function ye(e, t) {
    c ||
      (M(),
      (_ = document.activeElement),
      (a("#dialogTitle").textContent = e),
      (a("#inside").innerHTML = t),
      (a("#shade").hidden = false),
      a("#close").focus({
        preventScroll: true,
      }),
      document.body.classList.add("modal"));
  }
  function W() {
    a("#shade").hidden = true;
    S = false;
    a("#inside").innerHTML = "";
    document.body.classList.remove("modal");
    _ &&
      _.focus({
        preventScroll: true,
      });
  }
  a("#close").onclick = W;
  a("#shade").onclick = (e) => {
    e.target === a("#shade") && W();
  };
  a("#help").onclick = () =>
    ye(
      "怎么玩？",
      '<div class="guide"><h3>自由拨珠</h3>点杆上的位置，直接放到相应的颗数。按住珠子上下拖，或点每一列的加减键。点最上面一颗珠子可以减一颗。<h3>试试进位和退位</h3>输入 19，点个位的 ＋，看 10 个一换成 1 个十。再点个位的 －，看看 20 怎样变回 19。<h3>照数拨珠 · 看珠写数</h3>对照给出的数字拨珠，或数一数每列的珠子写出数字。每轮 10 题，答错可以再试，最后能重练错题。<h3>小提示</h3>切换数位或玩法后，练习进度会分别保存在本机浏览器里。音效开关不影响手动点读。</div>' +
        B("ok", "知道啦", "ok"),
    );
  a("#inside").addEventListener("click", (e) => {
    e.target.closest("#ok") && W();
  });
  function qe() {
    if (!R) {
      a("#note").textContent = "请先输入一个数。";
      b("oops");
      return;
    }
    let e = +R;
    W();
    $(e, "ten");
  }
  a("#edit").onclick = () => {
    c ||
      ((S = true),
      (R = ""),
      ye(
        "输入数字",
        '<output id="draft"></output><p id="note" role="status">可输入 0 到 ' +
          I() +
          "</p>" +
          ke() +
          B("apply", "拨出这个数", "ok"),
      ),
      U(),
      k("#inside [data-key]").forEach((e) => (e.onclick = () => re(e.dataset.key))),
      (a("#apply").onclick = qe));
  };
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const t = !a("#shade").hidden;
    if (t && e.key === "Escape") {
      W();
      return;
    }
    if (t && e.key === "Tab") {
      let n = k("#popup button"),
        o = n[0],
        r = n[n.length - 1];
      e.shiftKey && document.activeElement === o
        ? (e.preventDefault(), r.focus())
        : !e.shiftKey && document.activeElement === r && (e.preventDefault(), o.focus());
      return;
    }
    (S || (!t && d === 2 && !i.right)) &&
      (/^\d$/.test(e.key) || ["Backspace", "Delete"].includes(e.key)
        ? (e.preventDefault(), re(e.key === "Backspace" ? "d" : e.key === "Delete" ? "c" : e.key))
        : e.key === "Enter" &&
          document.activeElement !== a("#close") &&
          (e.preventDefault(), S ? qe() : Me()));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (Q(), M());
  });
  J();
})();
