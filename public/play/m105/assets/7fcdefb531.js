(() => {
  const lt = {
      tap: "./audio/tap.mp3",
      sun: "./audio/sun.mp3",
      part: "./audio/part.mp3",
      cloud: "./audio/cloud.mp3",
      rain: "./audio/rain.mp3",
      snow: "./audio/snow.mp3",
      yes: "./audio/yes.mp3",
      try: "./audio/try.mp3",
      win: "./audio/win.mp3",
    },
    Qt = {
      total: "./audio/voice/total.mp3",
      sun: "./audio/voice/sun.mp3",
      part: "./audio/voice/part.mp3",
      cloud: "./audio/voice/cloud.mp3",
      rain: "./audio/voice/rain.mp3",
      snow: "./audio/voice/snow.mp3",
      0: "./audio/voice/d0.mp3",
      1: "./audio/voice/d1.mp3",
      2: "./audio/voice/d2.mp3",
      3: "./audio/voice/d3.mp3",
      4: "./audio/voice/d4.mp3",
      5: "./audio/voice/d5.mp3",
      6: "./audio/voice/d6.mp3",
      7: "./audio/voice/d7.mp3",
      8: "./audio/voice/d8.mp3",
      9: "./audio/voice/d9.mp3",
      10: "./audio/voice/d10.mp3",
      11: "./audio/voice/d11.mp3",
      12: "./audio/voice/d12.mp3",
      13: "./audio/voice/d13.mp3",
      14: "./audio/voice/d14.mp3",
      15: "./audio/voice/d15.mp3",
      16: "./audio/voice/d16.mp3",
      17: "./audio/voice/d17.mp3",
      18: "./audio/voice/d18.mp3",
      19: "./audio/voice/d19.mp3",
      20: "./audio/voice/d20.mp3",
      21: "./audio/voice/d21.mp3",
      22: "./audio/voice/d22.mp3",
      23: "./audio/voice/d23.mp3",
      24: "./audio/voice/d24.mp3",
      25: "./audio/voice/d25.mp3",
      26: "./audio/voice/d26.mp3",
      27: "./audio/voice/d27.mp3",
      28: "./audio/voice/d28.mp3",
      29: "./audio/voice/d29.mp3",
      30: "./audio/voice/d30.mp3",
      31: "./audio/voice/d31.mp3",
    },
    Zt = (() => {
      const t = ["晴天", "多云", "阴天", "雨天", "雪天"],
        e = (r) => r[Math.floor(Math.random() * r.length)],
        a = (r) => r + " 天";
      function i(r) {
        const d = r.slice();
        for (let u = d.length - 1; u > 0; u--) {
          const b = Math.floor(Math.random() * (u + 1));
          [d[u], d[b]] = [d[b], d[u]];
        }
        return d;
      }
      function s(r, d, u, b) {
        return {
          title: r,
          options: i([d, ...i(u).slice(0, 3)]),
          answer: d,
          explain: b,
        };
      }
      function o(r, d, u, b = 0) {
        const L = [-3, -2, -1, 1, 2, 3].map((w) => w + d).filter((w) => w >= b && w <= 31);
        return s(r, a(d), L.map(a), u);
      }
      function c(r) {
        const d = Math.max(...r.map((f) => f.n)),
          u = r.filter((f) => f.n === d);
        if (u.length > 1) {
          const f = u.length,
            K = f === 5 ? "五种天气" : u.map((z) => z.name).join("、"),
            R = [2, 3, 4, 5].filter((z) => z !== f).map((z) => z + " 种");
          return s("天数并列最多的天气有几种？", f + " 种", R, K + "各有 " + a(d) + "，共 " + f + " 种。");
        }
        const b = Math.min(...r.map((f) => f.n)),
          L = r.filter((f) => f.n === b),
          w = L.length === 1 && Math.random() < 0.5,
          S = w ? L[0] : u[0],
          _ = w ? "最少" : "最多";
        return s(
          "哪种天气的天数" + _ + "？",
          S.name,
          t.filter((f) => f !== S.name),
          S.name + "有 " + a(S.n) + "，天数" + _ + "。",
        );
      }
      function h(r) {
        if (!Array.isArray(r) || r.length !== 5 || !t.every((m, k) => Number.isInteger(r[k]) && r[k] >= 0))
          throw new RangeError("请提供五种天气的天数，每项为非负整数。");
        const d = r.reduce((m, k) => m + k, 0);
        if (d < 1 || d > 31) throw new RangeError("总天数应在 1 到 31 之间。");
        const u = t.map((m, k) => ({
            name: m,
            n: r[k],
          })),
          b = e(u),
          L = [];
        for (let m = 0; m < u.length; m++)
          for (let k = m + 1; k < u.length; k++) {
            const ct = u[m],
              rt = u[k];
            L.push(ct.n >= rt.n ? [ct, rt] : [rt, ct]);
          }
        const w = L.filter(([, m]) => m.n > 0),
          S = L.filter(([m, k]) => m.n > k.n),
          _ = w.filter(([m, k]) => m.n > k.n),
          f = e(_.length ? _ : S.length ? S : L),
          K = w.length ? w : S,
          [R, z] = e(K.length > 1 ? K.filter((m) => m !== f) : K),
          [P, Q] = f,
          X = P.n - Q.n,
          Pt =
            X === 0
              ? P.name + "和" + Q.name + "相差几天？"
              : e([P.name + "比" + Q.name + "多几天？", Q.name + "比" + P.name + "少几天？"]);
        return [
          o(b.name + "有几天？", b.n, "看图可知，" + b.name + "有 " + a(b.n) + "。"),
          c(u),
          o(Pt, X, P.n + " − " + Q.n + " = " + X + "（天）。" + (X ? "" : "两种天气的天数一样多。")),
          o(
            R.name + "和" + z.name + "一共有几天？",
            R.n + z.n,
            R.n + " + " + z.n + " = " + (R.n + z.n) + "（天）。",
          ),
          o("一共记录了多少天的天气？", d, r.join(" + ") + " = " + d + "（天）。", 1),
        ];
      }
      return {
        quiz: h,
      };
    })(),
    select = (t) => document.querySelector(t),
    x = (t) => Array.from(document.querySelectorAll(t)),
    Jt = {
      help: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9a3.1 2.9 0 1 1 5 2.3c-1.5 1-2 1.2-2 2.7m0 3v.1",
      sound: "M11 4 5.6 8H3q-1 0-1 1v6q0 1 1 1h2.6l5.4 4zM15 8a5.6 5.6 0 0 1 0 8m3-11a9.2 9.2 0 0 1 0 14",
      mute: "M11 4 5.6 8H3q-1 0-1 1v6q0 1 1 1h2.6l5.4 4zM16 9l6 6m0-6-6 6",
      undo: "M8 4 3 9l5 5M3 9h12a5.5 5.5 0 0 1 0 11h-4",
      eraser: "M2 13 13 2q1-1 2 0l7 7-11 12H9l-7-7ZM7 8l9 8m-5 5h11",
      shuffle: "M3 6h2q3 0 5 3m4 6q2 3 4 3h3m-3-3 3 3-3 3M3 18h2C11 18 12 6 18 6h3m-3-3 3 3-3 3",
      hand: "M8 12V4a2 2 0 1 1 4 0v6-1q2-2 3 1 2-2 3 1 3-1 3 2v2q0 6-5 7h-4q-3 0-5-3l-4-6q-.5-3 2-2l3 3Z",
      x: "M6 6l12 12M18 6 6 18",
      star: "M12 2 15 8.3 22 9l-5 5 1.3 7L12 18l-6.3 3L7 14 2 9l7-.7Z",
      pen: "M20 7 9 18l-6 2 2-6L16 3a3 3 0 0 1 4 4m-6-2 5 5M13 21h8",
      left: "m15 5-7 7 7 7",
      right: "m9 5 7 7-7 7",
      spark: "M9 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M19 2v6m-3-3h6m-3 11v4m-2-2h4",
      chart: "M3 21h18M5 16v-5m7 5V3m7 13V7",
      table: "M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M2 9h20M2 15h20M9 9v12M16 9v12",
      today: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M8 3v4m8-4v4M3 10h18M9 15l2 2 4-4",
      print:
        "M6 8V3h12v5M6 18H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2M6 14h12v7H6zM17 11h1",
      bin: "M4 6h16M6 6l1 14q0 1 1 1h8q1 0 1-1l1-14M9 6V3h6v3m-5 4v7m4-7v7",
      cup: "M6 3h12v7a6 6 0 0 1-12 0zM6 5H2q0 8 5 8m11-8h4q0 8-5 8m-5 3v5m-5 0h10",
      pause: "M8 6v12m8-12v12",
      ok: "M4 12l5 5L20 6",
      plus: "M5 12h14M12 5v14",
      again: "M3 4v6h6M3 10a9 9 0 1 1 2 8",
    };
  function H(t) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + Jt[t] + '"/></svg>';
  }
  x("[data-icon]").forEach((t) => (t.outerHTML = H(t.dataset.icon)));
  const qt = "math.skytally.1";
  let O = {};
  try {
    O = JSON.parse(localStorage.getItem(qt)) || {};
  } catch {}
  let B = O.sound !== false;
  function Lt() {
    select("#audio").innerHTML = H(B ? "sound" : "mute");
    select("#audio").setAttribute("aria-pressed", B);
    select("#audio").title = B ? "关闭游戏音效" : "开启游戏音效";
  }
  Lt();
  let A,
    tt = new Map(),
    N = 0,
    V = [],
    yt = 0;
  const Yt = location.protocol === "file:" && !lt.tap.startsWith("data:");
  function At() {
    if (Yt) return;
    const t = window.AudioContext || window.webkitAudioContext;
    try {
      !A && t && (A = new t());
      A && A.state !== "running" && A.resume().catch(() => {});
    } catch {}
  }
  function xt(t) {
    tt.has(t) ||
      tt.set(
        t,
        fetch(t)
          .then((e) => {
            if (!e.ok) throw Error();
            return e.arrayBuffer();
          })
          .then((e) => A.decodeAudioData(e))
          .catch((e) => {
            throw (tt.delete(t), e);
          }),
      );
    return tt.get(t);
  }
  function g(t) {
    if (!B) return;
    let e = performance.now();
    if (!(t === "tap" && e - yt < 48)) {
      if (((yt = e), At(), !A)) {
        new Audio(lt[t]).play().catch(() => {});
        return;
      }
      xt(lt[t])
        .then((a) => {
          if (!B || performance.now() - e > 700) return;
          let i = A.createBufferSource();
          i.buffer = a;
          i.connect(A.destination);
          i.start();
        })
        .catch(() => {});
    }
  }
  function T() {
    N++;
    V.forEach((t) => {
      try {
        t.stop ? t.stop() : t.pause();
      } catch {}
    });
    V = [];
    dt(false);
  }
  function dt(t) {
    const e = select("#listen"),
      a = t ? "停止" : "听统计";
    e.setAttribute("aria-label", a);
    e.title = a;
    e.classList.toggle("speaking", t);
    e.innerHTML = H(t ? "pause" : "sound") + "<span>" + a + "</span>";
  }
  function $t() {
    const t = select("#listen").classList.contains("speaking");
    if ((T(), t)) return;
    const e = N,
      a = ["total", D, ...nt.flatMap((o, c) => [o, q[c]])].map((o) => Qt[o]);
    dt(true);
    const i = () => {
      e === N && (dt(false), (V = []));
    };
    function s() {
      const o = new Audio();
      V.push(o);
      let c = 0;
      function h() {
        if (e === N) {
          if (c === a.length) return i();
          o.src = a[c++];
          o.play().catch(() => {
            e === N && (i(), j("无法播放，请检查浏览器声音设置。"));
          });
        }
      }
      o.onended = () => {
        c % 2 === 0 && c < a.length ? setTimeout(h, 120) : h();
      };
      h();
    }
    if ((At(), !A)) return s();
    Promise.all(a.map(xt))
      .then((o) => {
        if (e !== N) return;
        let c = A.currentTime + 0.02;
        o.forEach((h, r) => {
          const d = A.createBufferSource();
          d.buffer = h;
          d.connect(A.destination);
          d.start(c);
          V.push(d);
          c += h.duration + (r % 2 ? 0.12 : 0);
        });
        V[V.length - 1].onended = i;
      })
      .catch(() => {
        e === N && s();
      });
  }
  select("#listen").onclick = $t;
  select("#audio").onclick = () => {
    T();
    B = !B;
    Lt();
    B && g("tap");
    gt();
    j(B ? "音效已开启。" : "音效已关闭，仍能点听统计。");
  };
  const nt = ["sun", "part", "cloud", "rain", "snow"],
    v = ["晴天", "多云", "阴天", "雨天", "雪天"],
    Wt = ["日", "一", "二", "三", "四", "五", "六"],
    at = (t) => '<i class="symbol w' + t + '" aria-hidden="true"></i>',
    Tt = (t, e) => 12 * t + e,
    ft = (t) => Math.floor(t / 12),
    it = (t) => t % 12,
    mt = () => {
      const t = new Date();
      return Tt(t.getFullYear(), t.getMonth());
    },
    Et = (t) => new Date(ft(t), it(t) + 1, 0).getDate(),
    Ht = (t) => (new Date(ft(t), it(t), 1).getDay() + 6) % 7,
    Ct = 1900 * 12,
    St = 2100 * 12 - 1,
    vt = (t) => Number.isInteger(t) && t >= Ct && t <= St,
    Gt = Tt(2026, 11),
    Z = new Map(),
    J = {};
  for (const [t, e] of Object.entries(O.books || {})) {
    const a = t.split(".");
    !/^[01]\.\d+$/.test(t) ||
      !vt(+a[1]) ||
      (Array.isArray(e) &&
        e.length === Et(+a[1]) &&
        e.every((i) => Number.isInteger(i) && i >= -1 && i < 5) &&
        (J[t] = e));
  }
  let y = O.mode === 1 ? 1 : 0,
    I = [Gt, mt()];
  var kt;
  for (let t = 0; t < 2; t++) vt((kt = O.months) == null ? undefined : kt[t]) && (I[t] = O.months[t]);
  let M = 0,
    p = -1,
    C = [],
    q = [],
    D = 0,
    jt = 0,
    l = null;
  const E = () => I[y],
    W = () => y + "." + E(),
    Y = () => ft(E()) + "年" + (it(E()) + 1) + "月";
  function gt() {
    try {
      localStorage.setItem(
        qt,
        JSON.stringify({
          mode: y,
          months: I,
          books: J,
          sound: B,
        }),
      );
      select("#warning").hidden = true;
    } catch {
      select("#warning").hidden = false;
    }
  }
  function _t(t, e) {
    const a = [0, 1, 0, 3, 3, 2, 0, 0, 1, 2, 3, 1, 0, 0, 1, 4, 4, 2, 0, 1, 0, 3, 0, 1, 2, 3, 4, 0, 1, 3, 0];
    if (e) return a.slice(0, t);
    let i = [0, 1, 2, 3, 4, 0, 1, 3, 0, 2];
    for (; i.length < t;) i.push(a[Math.floor(Math.random() * a.length)]);
    for (let s = t - 1; s > 0; s--) {
      let o = Math.floor(Math.random() * (s + 1));
      [i[s], i[o]] = [i[o], i[s]];
    }
    return i;
  }
  function zt() {
    const t = W();
    Z.has(t) || Z.set(t, []);
    let e = Z.get(t);
    e.push(C.slice());
    e.length > 55 && e.shift();
  }
  function bt(t) {
    C = J[W()] = t;
    Bt();
    gt();
  }
  function Bt() {
    var t;
    q = Array(5).fill(0);
    D = 0;
    C.forEach((e) => {
      e >= 0 && (q[e]++, D++);
    });
    select("#undo").disabled = !((t = Z.get(W())) != null && t.length);
    select("#clear").disabled = D === 0;
    select("#challenge").disabled = D === 0;
  }
  const Dt = () => x("[data-stamp]");
  function Ut() {
    select("#stamps").innerHTML = [0, 1, 2, 3, 4, -1]
      .map(
        (t) =>
          '<button class="stamp w' +
          t +
          '" data-stamp="' +
          t +
          '">' +
          (t === -1 ? H("eraser") + "擦除" : at(t) + v[t]) +
          "</button>",
      )
      .join("");
    Dt().forEach(
      (t) =>
        (t.onclick = () => {
          T();
          M = +t.dataset.stamp;
          g(M === -1 ? "tap" : nt[M]);
          p = -1;
          st();
          ut();
          j(M === -1 ? "点日期，擦去那一天的天气。" : "点一个日期，记为" + v[M] + "。");
        }),
    );
    ut();
  }
  function ut() {
    Dt().forEach((t) => t.setAttribute("aria-pressed", M === +t.dataset.stamp));
  }
  function Nt() {
    T();
    p = -1;
    let t = W(),
      e = Et(E()),
      a = Ht(E());
    C = J[t] ?? (J[t] = y ? Array(e).fill(-1) : _t(e, true));
    select("#demo").setAttribute("aria-pressed", y === 0);
    select("#mine").setAttribute("aria-pressed", y === 1);
    select("#shuffle").hidden = y !== 0;
    select("#today").hidden = y === 0;
    select("#month").textContent = Y();
    select("#prev").disabled = E() === Ct;
    select("#next").disabled = E() === St;
    const i = select("#dates");
    i.innerHTML = "";
    i.style.setProperty("--weeks", Math.ceil((a + e) / 7));
    i.classList.toggle("six", a + e > 35);
    let s = new Date();
    for (let o = 0; o < e; o++) {
      let c = document.createElement("button");
      c.className = "day";
      c.dataset.day = o + 1;
      o || (c.style.gridColumnStart = a + 1);
      y && E() === mt() && o + 1 === s.getDate() && c.setAttribute("aria-current", "date");
      c.onclick = () => Xt(o);
      i.append(c);
    }
    Bt();
    ot();
    F();
    gt();
  }
  function ot(t = -1) {
    const e = Ht(E());
    x(".day").forEach((a, i) => {
      const s = C[i];
      a.className = "day w" + s;
      a.dataset.weather = s;
      a.setAttribute(
        "aria-label",
        it(E()) + 1 + "月" + (i + 1) + "日 周" + Wt[(i + e + 1) % 7] + " " + (v[s] || "未记录"),
      );
      a.innerHTML = "<span>" + (i + 1) + "</span>" + (s < 0 ? H("plus") : at(s));
      t === i && a.classList.add("ink");
    });
    select("#printhead").textContent = Y() + (y ? "　我的记录" : "　示例练习") + "　　姓名 ____________";
  }
  function Xt(t) {
    if ((T(), g(nt[M] || "tap"), (p = -1), C[t] === M)) {
      st();
      j(t + 1 + " 日已经" + (M < 0 ? "是空白啦。" : "记为" + v[M] + "啦。"));
      return;
    }
    zt();
    let e = C.slice();
    e[t] = M;
    bt(e);
    ot(t);
    F();
    j(
      M === -1
        ? "已擦除 " + (t + 1) + " 日的记录。"
        : t + 1 + " 日是" + v[M] + "，本月已记了 " + q[M] + " 天" + v[M] + "。",
    );
  }
  function Vt(t, e) {
    T();
    g("tap");
    zt();
    p = -1;
    bt(t);
    ot();
    F();
    j(e);
  }
  function G(t, e) {
    l || !vt(e) || ((t !== y || I[t] !== e) && ((y = t), (I[t] = e), (M = 0), ut(), Nt()), g("tap"));
  }
  select("#demo").onclick = () => G(0, I[0]);
  select("#mine").onclick = () => G(1, I[1]);
  select("#prev").onclick = () => G(y, E() - 1);
  select("#next").onclick = () => G(y, E() + 1);
  select("#today").onclick = () => G(1, mt());
  select("#shuffle").onclick = () => Vt(_t(C.length, false), "换好啦！现在什么天气最多？");
  select("#clear").onclick = () =>
    et(
      "清空这个月吗？",
      "<p>只清空" + Y() + "的" + (y ? "个人记录" : "示例记录") + "，其他月份不变。</p>",
      () => Vt(Array(C.length).fill(-1), "清空啦。点撤销可以恢复。"),
      "确定清空",
    );
  select("#undo").onclick = () => {
    const t = Z.get(W());
    t != null && t.length && (T(), g("tap"), (p = -1), bt(t.pop()), ot(), F(), j("已撤销上一步。"));
  };
  let wt = 0;
  function j(t, e = 3500) {
    if ((clearTimeout(wt), t)) e && (wt = setTimeout(() => j(), e));
    else {
      const a = Math.max(...q),
        i = v.filter((s, o) => q[o] === a);
      t =
        p >= 0
          ? "再点一次，显示全部日期。"
          : D
            ? select("#chart").offsetHeight === 0
              ? "每个“正”代表 5 天。点一点，自己来数！"
              : i.length === 1
                ? i[0] + "最多，有 " + a + " 天。点柱子找找是哪几天！"
                : i.length === 5
                  ? "五种天气的天数一样多！"
                  : i.length + " 种天气并列最多，各有 " + a + " 天。"
            : "选一个天气印章，开始记录吧！";
    }
    select("#speech").textContent = t;
  }
  function It(t) {
    if (t === 0) return '<span class="none">—</span>';
    const e = ["M4 4h16", "M12 4v16", "M12 11h7", "M6 10v10", "M2 20h20"];
    let a = "";
    for (let i = 0; i < t; i += 5)
      a +=
        '<svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
        e.slice(0, Math.min(5, t - i)).join("") +
        '"/></svg>';
    return (
      '<div class="tally" aria-label="' + Math.floor(t / 5) + " 个正，余 " + (t % 5) + ' 笔">' + a + "</div>"
    );
  }
  function te() {
    const t = Math.max(...q),
      e = t <= 6 ? 1 : t <= 12 ? 2 : t <= 18 ? 3 : t <= 24 ? 4 : 5,
      a = Math.max(4, Math.ceil(t / e)),
      i = a * e;
    select("#chart").dataset.unit = e;
    select("#guides").innerHTML = Array.from(
      {
        length: a + 1,
      },
      (s, o) => '<div style="bottom:' + (o / a) * 100 + '%"><span>' + o * e + "</span></div>",
    ).join("");
    select("#bars").children.length ||
      ((select("#bars").innerHTML = v
        .map(
          (s, o) =>
            '<button class="bar w' +
            o +
            '" data-kind="' +
            o +
            '"><span class="stick"><strong></strong></span><span class="axis">' +
            at(o) +
            s +
            "</span></button>",
        )
        .join("")),
      x(".bar").forEach((s) => (s.onclick = () => Mt(+s.dataset.kind))));
    x(".bar").forEach((s, o) => {
      const c = q[o];
      s.querySelector(".stick").style.height = (100 * c) / i + "%";
      s.querySelector("strong").textContent = c;
      s.setAttribute("aria-label", v[o] + " " + c + " 天");
      s.disabled = !!l;
      s.classList.toggle("zero", !c);
    });
  }
  function ee() {
    select("#colnames").innerHTML =
      '<tr><th scope="col">天气</th>' +
      v
        .map(
          (t, e) =>
            '<th class="w' +
            e +
            '" scope="col"><button data-kind="' +
            e +
            '" ' +
            (l ? "disabled" : "") +
            ">" +
            t +
            "</button></th>",
        )
        .join("") +
      "</tr>";
    select("#summary").innerHTML =
      '<tr><th scope="row">画正字</th>' +
      q
        .map(
          (t, e) =>
            '<td><button data-practice="' +
            e +
            '" title="点一点，画正字" aria-label="' +
            v[e] +
            '，点一点画正字">' +
            It(t) +
            "</button></td>",
        )
        .join("") +
      '</tr><tr><th scope="row">天数</th>' +
      q.map((t) => "<td>" + t + "</td>").join("") +
      "</tr>";
    x("[data-practice]").forEach((t) => (t.onclick = () => ne(+t.dataset.practice)));
    x("#colnames button").forEach((t) => (t.onclick = () => Mt(+t.dataset.kind)));
  }
  function Mt(t) {
    l ||
      (T(),
      (p = p === t ? -1 : t),
      g(p < 0 ? "tap" : nt[t]),
      st(),
      j(),
      p === t &&
        matchMedia("(max-width:800px)").matches &&
        select("#calendar").getBoundingClientRect().bottom < 190 &&
        select("#calendar").scrollIntoView({
          block: "start",
          behavior: "smooth",
        }));
  }
  function st() {
    const t = p >= 0;
    x("[data-kind]").forEach((a) => {
      const i = +a.dataset.kind === p;
      a.setAttribute("aria-pressed", i);
      a.classList.toggle("faded", t && !i);
    });
    x(".day").forEach((a, i) => {
      a.classList.toggle("match", C[i] === p && t);
      a.classList.toggle("faded", C[i] !== p && t && q[p] > 0);
    });
    const e = select("#reportNote");
    e.hidden = !t;
    t && (e.textContent = v[p] + "有 " + q[p] + " 天，" + (q[p] ? "已圈出对应日期。" : "日历里还没有记录。"));
  }
  function U(t) {
    jt = t;
    select("#stats").dataset.view = t;
    select("#view0").setAttribute("aria-pressed", t === 0);
    select("#view1").setAttribute("aria-pressed", t === 1);
    j();
  }
  select("#view0").onclick = () => {
    U(0);
    g("tap");
  };
  select("#view1").onclick = () => {
    U(1);
    g("tap");
  };
  function F() {
    select("#count").innerHTML = "共 <b>" + D + "</b> 天";
    te();
    ee();
    st();
    j();
  }
  let ht;
  function $() {
    select("#shade").hidden = true;
    select("#inside").replaceChildren();
    document.body.classList.remove("modal");
    ht &&
      ht.focus({
        preventScroll: true,
      });
  }
  function et(t, e, a, i) {
    T();
    g("tap");
    ht = document.activeElement;
    select("#title").textContent = t;
    select("#inside").innerHTML =
      e +
      '<div class="row dialogActs">' +
      (a ? '<button id="back">取消</button>' : "") +
      '<button id="accept" class="primary">' +
      (i || "知道啦") +
      "</button></div>";
    select("#shade").hidden = false;
    document.body.classList.add("modal");
    select("#accept").onclick = () => {
      $();
      a && a();
    };
    a && (select("#back").onclick = $);
    select("#close").focus({
      preventScroll: true,
    });
  }
  select("#help").onclick = () =>
    et(
      "怎么玩？",
      "<h3>记录天气</h3><p>先选下方的天气印章，再点日期。同一天只记一种天气。选擦除再点日期就能删掉记录。</p><h3>学会统计</h3><p>看统计表时，点表格里的笔画，就可以自己数。一天画一笔，五笔写成一个“正”。条形图左边的刻度表示天数。点柱子，日历会圈出对应的日期。</p><h3>读图挑战</h3><p>每轮 5 题，答错后可以再试。题目根据这个月已记录的天气生成。</p><h3>保留观察结果</h3><p>示例是练习用的模拟数据。请在“我的记录”里填写观察结果。数据按月份保存在本机浏览器，可打印留存。音效开关不影响手动播放统计。</p>",
    );
  select("#close").onclick = $;
  select("#shade").onclick = (t) => {
    t.target === select("#shade") && $();
  };
  document.addEventListener("keydown", (t) => {
    if (select("#shade").hidden) {
      t.key === "Escape" && p !== -1 && Mt(p);
      return;
    }
    if ((t.key === "Escape" && $(), t.key === "Tab")) {
      let e = select("#close"),
        a = select("#accept");
      document.activeElement === e && t.shiftKey
        ? (t.preventDefault(), a.focus())
        : document.activeElement === a && !t.shiftKey && (t.preventDefault(), e.focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && T();
  });
  select("#print").onclick = () => {
    T();
    window.print();
  };
  function ne(t) {
    const e = C.flatMap((c, h) => (c === t ? [h + 1] : [])),
      a = e.length;
    let i = new Set();
    if (!a) {
      et("数一数 · " + v[t], "<p>" + Y() + "还没有记录" + v[t] + "，统计表中填 0 天，不用画笔画。</p>");
      return;
    }
    const s = e
      .map((c) => '<button data-mark="' + c + '" aria-pressed="false">' + c + "日</button>")
      .join("");
    et(
      "数一数 · " + v[t],
      '<div class="countIntro">' +
        at(t) +
        "<div>" +
        Y() +
        "的" +
        v[t] +
        '<p>点一天添一笔，再点一次可以取消。</p></div></div><div id="marks">' +
        s +
        '</div><div id="inkpad"></div><p id="caption" role="status"></p>',
      null,
      "回到统计表",
    );
    function o(c) {
      var S;
      let h = i.size,
        r = Math.floor(h / 5),
        d = h % 5,
        u = a === h,
        b = "";
      for (let _ = 0; _ < a; _ += 5)
        b += '<div class="square">' + (h > _ ? It(Math.min(5, h - _)) : "") + "</div>";
      select("#inkpad").innerHTML = b;
      c && ((S = x("#inkpad .mark").pop()) == null || S.classList.add("fresh"));
      const L = Array(r).fill("5");
      d && L.push(d + "");
      const w = select("#caption");
      w.classList.toggle("complete", u);
      w.textContent = u
        ? "数对啦！" + (L.length > 1 ? L.join(" + ") + " = " + a + "（天）" : v[t] + "一共有 " + a + " 天。")
        : "已数 " +
          h +
          " 天。" +
          (r ? "写好 " + r + " 个“正”" + (d ? "，又添了 " + d + " 笔。" : "。") : "每 5 笔写成一个“正”。");
    }
    x("#marks button").forEach(
      (c) =>
        (c.onclick = () => {
          const h = +c.dataset.mark,
            r = !i.has(h);
          r ? i.add(h) : i.delete(h);
          c.setAttribute("aria-pressed", r);
          o(r);
          g(i.size === a ? "win" : r && i.size % 5 === 0 ? "yes" : "tap");
        }),
    );
    o(false);
  }
  let Rt = 0,
    Ot = 0;
  function pt(t) {
    D &&
      (l || ((Rt = jt), (Ot = window.scrollY)),
      T(),
      g("tap"),
      (p = -1),
      (l = {
        list: t || Zt.quiz(q),
        i: 0,
        errors: [],
        wrong: false,
        solved: false,
      }),
      document.body.classList.add("playing"),
      (select("nav").hidden = true),
      (select("#route").hidden = false),
      (select("#game").hidden = false),
      (select("#calendar").hidden = true),
      (select("#friend").hidden = true),
      (select("#print").hidden = true),
      U(0),
      F(),
      Kt(),
      window.scrollTo(0, 0));
  }
  function Ft() {
    T();
    g("tap");
    l = null;
    document.body.classList.remove("playing");
    select("nav").hidden = false;
    select("#route").hidden = true;
    select("#game").hidden = true;
    select("#calendar").hidden = false;
    select("#friend").hidden = false;
    select("#print").hidden = false;
    U(Rt);
    F();
    window.scrollTo(0, Ot);
  }
  function ae() {
    return (
      '<div class="row qtop"><h2>' +
      H("cup") +
      "读图挑战</h2><b>第 " +
      (l.i + 1) +
      " / " +
      l.list.length +
      ' 题</b></div><div class="dots">' +
      l.list.map((t, e) => '<i class="' + (e < l.i ? "done" : e === l.i ? "here" : "") + '"></i>').join("") +
      "</div>"
    );
  }
  function Kt() {
    const t = l.list[l.i];
    l.wrong = false;
    l.solved = false;
    select("#game").innerHTML =
      ae() +
      '<div class="ask">' +
      t.title +
      '</div><div class="answers">' +
      t.options
        .map((e, a) => '<button data-ans="' + a + '"><b>' + "ABCD"[a] + "</b>" + e + "</button>")
        .join("") +
      '</div><div id="feedback" role="status">每格表示 ' +
      select("#chart").dataset.unit +
      ' 天。看图选一选。</div><button id="advance" class="primary" hidden>' +
      (l.i === l.list.length - 1 ? "查看成绩" : "下一题") +
      H("right") +
      "</button>";
    x("[data-ans]").forEach((e) => (e.onclick = () => ie(e)));
    select("#advance").onclick = () => {
      l != null && l.solved && (++l.i === l.list.length ? oe() : (g("tap"), Kt()));
    };
  }
  function ie(t) {
    if (!l || l.solved) return;
    const e = l.list[l.i],
      a = select("#feedback");
    if (e.options[+t.dataset.ans] !== e.answer) {
      g("try");
      t.classList.add("wrong");
      t.disabled = true;
      t.querySelector("b").innerHTML = H("x");
      l.wrong || (l.errors.push(e), (l.wrong = true));
      a.className = "incorrect";
      a.textContent =
        "再试试！" +
        (/相差|比/.test(e.title)
          ? "用较大的天数减去较小的天数。"
          : e.title.includes("一共")
            ? "把题目提到的天数加起来。"
            : e.title.includes("并列")
              ? "数一数有几根柱子同样高，而且都是最高的。"
              : e.title.includes("最")
                ? "比一比五根柱子的高度。"
                : "找到对应天气，看看柱子上的数。");
      return;
    }
    l.solved = true;
    g("yes");
    t.classList.add("right");
    t.querySelector("b").innerHTML = H("ok");
    x("[data-ans]").forEach((i) => (i.disabled = true));
    a.className = "correct";
    a.textContent = "答对了！" + e.explain;
    select("#advance").hidden = false;
    select("#advance").getBoundingClientRect().bottom > innerHeight &&
      select("#advance").scrollIntoView({
        block: "nearest",
      });
  }
  function oe() {
    g("win");
    const t = l.errors.length,
      e = l.list.length;
    select("#game").innerHTML =
      '<div class="finish"><div class="stars">' +
      H("star").repeat(3) +
      "</div><h2>" +
      (t ? "挑战完成！" : "全部答对！") +
      "</h2><p>一次答对 <b>" +
      (e - t) +
      "</b> / " +
      e +
      " 题</p>" +
      (t ? '<button class="primary" id="retry">' + H("again") + "重练错题</button>" : "") +
      '<button class="' +
      (t ? "plain" : "primary") +
      '" id="more">' +
      H("shuffle") +
      '再来五题</button><button id="home">回到天气日历</button></div>';
    t && (select("#retry").onclick = () => pt([...l.errors]));
    select("#more").onclick = () => pt();
    select("#home").onclick = Ft;
  }
  select("#return").onclick = Ft;
  select("#challenge").onclick = () => pt();
  Ut();
  U(0);
  Nt();
})();
