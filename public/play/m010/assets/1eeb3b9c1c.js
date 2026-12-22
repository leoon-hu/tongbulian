(() => {
  const Et = {},
    jt = {},
    vt = (() => {
      const t = [
          {
            name: "乘法变除法",
            desc: "从乘法算式找出求每行颗数或行数的除法。",
          },
          {
            name: "除法变乘法",
            desc: "用除数和商相乘，检查除法算得对不对。",
          },
          {
            name: "平均分星星",
            desc: "知道一共分几份，算出每份有几颗。",
          },
          {
            name: "星星分几组",
            desc: "知道每组有几颗，算出能分几组。",
          },
          {
            name: "找回方框数",
            desc: "用乘除法的关系，补上算式里缺的数。",
          },
          {
            name: "星星大挑战",
            desc: "看懂星星的排法，分两步解决问题。",
          },
        ],
        e = (u) => u[Math.floor(Math.random() * u.length)];
      function a(u) {
        const h = u.slice();
        for (let n = h.length - 1; n > 0; n--) {
          const o = Math.floor(Math.random() * (n + 1));
          [h[n], h[o]] = [h[o], h[n]];
        }
        return h;
      }
      const l = Array.from(
          {
            length: 9,
          },
          (u, h) => h + 1,
        ),
        d = [];
      for (const u of l)
        for (const h of l) {
          if (u < 2 || h < 2) continue;
          const n = u * h,
            o = l.filter((r) => n % r === 0 && n / r <= 9 && r !== u && r !== h);
          d.push({
            a: u,
            b: h,
            c: n,
            alt: o,
          });
        }
      const i = (u, h) => u + " × " + h + " = " + u * h,
        f = (u, h) => u + " ÷ " + h + " = " + u / h;
      function g(u, h, n, o, r, p, m) {
        const v = a([o, ...r]);
        return {
          a: u.a,
          b: u.b,
          source: h,
          prompt: n,
          choices: v,
          answer: o,
          hint: p,
          explain: m,
        };
      }
      function w(u, h, n, o, r, p, m) {
        const v = o > 19 ? 10 : 2,
          E = a([1, -1, v, -v, 3, -3])
            .map((T) => o + T)
            .filter((T) => (o < 10 ? T >= 1 && T <= 9 : T >= 10 && T <= 81))
            .slice(0, 2);
        return g(
          u,
          h,
          n,
          o + r,
          E.map((T) => T + r),
          p,
          m,
        );
      }
      function b(u, h) {
        const { a: n, b: o, c: r, alt: p } = u,
          m = h % 2 === 0;
        return g(
          u,
          i(n, o),
          m ? "求每行有几颗星星，选哪道除法？" : "求星星摆了几行，选哪道除法？",
          f(r, m ? n : o),
          [f(r, m ? o : n), f(r, e(p))],
          m ? "用总颗数除以行数。" : "用总颗数除以每行颗数。",
          m
            ? r + " 颗平均摆成 " + n + " 行，" + f(r, n) + "，每行 " + o + " 颗。"
            : r + " 颗每行摆 " + o + " 颗，" + f(r, o) + "，正好摆 " + n + " 行。",
        );
      }
      function y(u, h) {
        const { a: n, b: o, c: r, alt: p } = u,
          m = h % 2 ? o : n,
          v = r / m,
          E = e(p),
          T = e(l.filter((et) => et !== m && et !== v && et * v < 10 == r < 10)),
          Q = e([i(m, v), i(v, m)]);
        return g(
          u,
          f(r, m),
          "用除数和商验算，选哪道乘法？",
          Q,
          [i(E, r / E), i(v, T)],
          "找到除号后面的数和等号后面的数，把它们相乘。",
          "除数是 " + m + "，商是 " + v + "。" + Q + "，正好得到被除数 " + r + "。",
        );
      }
      function k(u, h) {
        const { a: n, b: o, c: r } = u,
          [p, m, v] = [
            ["摆成", "行", "行"],
            ["装进", "个袋子里", "袋"],
            ["分给", "人", "人"],
            ["贴在", "张卡片上", "张卡片"],
            ["串成", "条手链", "条手链"],
            ["放进", "个盒子里", "个盒子"],
          ][h],
          E = r + " 颗星星平均" + p + " " + n + " " + m + "，每" + v + "有几颗？";
        return w(
          u,
          "",
          E,
          o,
          " 颗",
          "把图中的每行看成一份，数数一行有几颗。",
          f(r, n) + "，所以每" + v + "有 " + o + " 颗。",
        );
      }
      function V(u, h) {
        const { b: n, c: o, a: r } = u,
          [p, m, v] = [
            ["行", "摆", "摆成"],
            ["袋", "装", "装满"],
            ["组", "分", "分成"],
            ["张卡片", "贴", "贴满"],
            ["条手链", "串", "串成"],
            ["个盒子", "放", "装满"],
          ][h];
        return w(
          u,
          "",
          "有 " + o + " 颗星星，每" + p + m + " " + n + " 颗，正好" + v + "几" + p + "？",
          r,
          " " + p,
          "每行正好是 " + n + " 颗。数一数，图中有几行？",
          f(o, n) + "，正好" + v + " " + r + " " + p + "。",
        );
      }
      function W(u, h) {
        const { a: n, b: o, c: r } = u,
          p = "用积除以已知的乘数。",
          m = "用被除数除以商。",
          [v, E, T, Q] = [
            ["□ × " + o + " = " + r, n, p, f(r, o)],
            [n + " × □ = " + r, o, p, f(r, n)],
            ["□ ÷ " + n + " = " + o, r, "除数乘商，就能找回被除数。", i(n, o)],
            [r + " ÷ □ = " + o, n, m, f(r, o)],
            [r + " ÷ " + o + " = □", n, "想一想，几乘 " + o + " 才等于 " + r + "？", i(n, o)],
            [r + " ÷ □ = " + n, o, m, f(r, n)],
          ][h];
        return w(u, v, "方框里应该填几？", E, "", T, Q + "，所以 □ 里填 " + E + "。");
      }
      function tt(u, h) {
        const { a: n, b: o, c: r } = u,
          [p, m, v, E, T] = [
            [
              r + " 颗星星平均分给 " + n + " 人。两人一共分到几颗？",
              o * 2,
              " 颗",
              "先求每人分到几颗，再求两人的总数。",
              f(r, n) + "，" + i(o, 2) + "（颗）。",
            ],
            [
              r + " 颗星星，每袋装 " + o + " 颗。送出 2 袋，还剩几袋？",
              n - 2,
              " 袋",
              "先求一共能装几袋，再减去送出的袋数。",
              f(r, o) + "，" + n + " − 2 = " + (n - 2) + "（袋）。",
            ],
            [
              "图中有 " + n + " 行星星，每行 " + o + " 颗。再添同样的一行，一共有几颗？",
              r + o,
              " 颗",
              "先求添完后有几行，再乘每行颗数。",
              n + " + 1 = " + (n + 1) + "，" + i(n + 1, o) + "（颗）。",
            ],
            [
              n + " 行星星，每行 " + o + " 颗。改成每行 " + n + " 颗，能摆几行？",
              o,
              " 行",
              "重新摆放后，总颗数不变。先乘再除。",
              i(n, o) + "，" + f(r, n) + "（行）。",
            ],
            [
              r + " 颗星星平均分成 " + n + " 组。每组拿走 1 颗后，每组还剩几颗？",
              o - 1,
              " 颗",
              "一行就是一组，先算每组原来有几颗。",
              f(r, n) + "，" + o + " − 1 = " + (o - 1) + "（颗）。",
            ],
            [
              "每张卡片贴 " + o + " 颗星星。" + r + " 颗贴完，还差几张卡片才够 9 张？",
              9 - n,
              " 张",
              "先算出能贴满几张卡片，再和 9 张比较。",
              f(r, o) + "，9 − " + n + " = " + (9 - n) + "（张）。",
            ],
          ][h];
        return w(u, "", p, m, v, E, T);
      }
      function At(u) {
        const h = [b, y, k, V, W, tt][u],
          n = a(
            d.filter((p) =>
              u < 2 ? p.alt.length && p.a !== p.b : u !== 5 || (p.a >= 3 && p.a <= 8 && p.a !== p.b),
            ),
          ),
          o = new Set(),
          r = [];
        for (const p of n) {
          const m = Math.min(p.a, p.b) * 10 + Math.max(p.a, p.b);
          if (!o.has(m) && (o.add(m), r.push(h(p, r.length)), r.length === 6)) break;
        }
        return a(r);
      }
      return {
        levels: t,
        deck: At,
      };
    })(),
    select = (t) => document.querySelector(t),
    H = (t) => Array.from(document.querySelectorAll(t));
  const ft = ["行数", "每行颗数", "总颗数"],
    Ct = {
      sound: '<path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      mute: '<path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      twinkle: '<path d="M9 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6"/>',
      play: '<circle cx="12" cy="12" r="10"/><path d="M10 7.8v8.4l6-4.2Z" fill="currentColor" stroke-width="1"/>',
      stop: '<circle cx="12" cy="12" r="10"/><rect x="8" y="8" width="8" height="8" rx="1" stroke="none" fill="currentColor"/>',
      plus: '<path d="M4 12h16M12 4v16" stroke-width="3"/>',
      minus: '<path d="M4 12h16" stroke-width="3"/>',
      swap: '<path d="M3 8h17l-5-5m6 13H4l5 5"/>',
      shuffle: '<path d="M4 9a8.6 8.6 0 0 1 15-3l2 4V4m0 6h-6M20 15a8.6 8.6 0 0 1-15 3l-2-4v6m0-6h6"/>',
      cross: '<path d="M6 6l12 12M6 18 18 6"/>',
      back: '<path d="m15 5-7 7 7 7"/>',
      arrow: '<path d="m9 5 7 7-7 7"/>',
      next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      check: '<path d="M4 12l5 5L20 6" stroke-width="3.1"/>',
      bulb: '<path d="M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8ZM10 21h4"/>',
    },
    A = (t) =>
      '<svg class="ic ' +
      t +
      '" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3">' +
      Ct[t] +
      "</svg>",
    yt = (t) => Et[t] || "./assets/" + t + ".webp",
    R = (t) => '<img draggable="false" alt="" src="' + yt(t) + '">',
    P = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, a) => a,
      ),
    M = (t, e) => {
      const a = select(t);
      a && (a.onclick = e);
    },
    S = (t, e) => H(t).forEach((a) => (a.onclick = () => e(a))),
    N = (t, e) => (select(t).textContent = e),
    _ = (t, e, a = "magic") => '<button id="' + t + '" class="' + a + '">' + e + "</button>",
    wt = "little-star-class-24",
    s = {
      a: 3,
      b: 4,
      step: 0,
      sound: true,
      best: {},
      rounds: {},
      wrong: [],
    },
    Mt = {};
  try {
    let t = JSON.parse(localStorage.getItem(wt));
    t &&
      t.rounds &&
      t.best &&
      Array.isArray(t.wrong) &&
      [t.a, t.b].every((e) => e >= 1 && e <= 9 && Number.isInteger(e)) &&
      Object.assign(s, t);
  } catch {}
  let O = "learn",
    D,
    C,
    K,
    ht,
    pt = true,
    $ = 0,
    nt = 0;
  function q(t) {
    clearTimeout(ht);
    N("#toast", t);
    select("#toast").classList.toggle("visible", !!t);
    t && (ht = setTimeout(() => select("#toast").classList.remove("visible"), 1700));
  }
  function I() {
    select("#badge").hidden = !s.wrong.length;
    N("#badge", s.wrong.length);
    try {
      localStorage.setItem(wt, JSON.stringify(s));
    } catch {
      pt && q("此浏览器暂时无法保存进度");
      pt = false;
    }
  }
  function L(t) {
    if (s.sound)
      try {
        const e = (Mt[t] ??= new Audio(jt[t] || "./audio/" + t + ".mp3"));
        e.volume = 0.61;
        e.currentTime = 0;
        e.play().catch(() => {});
      } catch {}
  }
  function bt() {
    select("#sound").innerHTML = A(s.sound ? "sound" : "mute");
    select("#sound").setAttribute("aria-pressed", s.sound);
    select("#sound").title = s.sound ? "关闭音效" : "开启音效";
  }
  function kt(t, e, a = null, l = J) {
    select("#veil").hidden && (D = document.activeElement);
    K = a;
    C = l;
    q("");
    N("#subject", t);
    select("#body").innerHTML = e;
    select("#back").hidden = !a;
    select("#veil").hidden = false;
    document.body.classList.add("overlay");
    select("#body").scrollTop = 0;
    select("#close").focus({
      preventScroll: true,
    });
  }
  function J() {
    select("#veil").hidden = true;
    document.body.classList.remove("overlay");
    select("#body").innerHTML = "";
    K = C = null;
    D != null &&
      D.isConnected &&
      D.focus({
        preventScroll: true,
      });
  }
  function ct(t) {
    U();
    q("");
    const e = t === O;
    O = t;
    const a = t === "learn",
      l = t === "play",
      d = !a && !l;
    select("#frame").classList.toggle("flat", d);
    select("#frame").classList.toggle("exercise", l);
    select("#view").hidden = d;
    select("#lesson").hidden = !a;
    select("#adjust").hidden = !a;
    select("#quiz").hidden = !l;
    select("#gameFoot").hidden = !l;
    select("#extra").hidden = !d;
    select("#caption").disabled = !a;
    select("#caption").title = a ? "点这里演示星星的摆放过程" : "";
    H("[data-view]").forEach((i) => i.setAttribute("aria-pressed", i.dataset.view === (l ? "path" : O)));
    e || window.scrollTo(0, 0);
  }
  function z(t) {
    ct(t);
    t === "learn" ? F(false) : t === "chart" ? Ot() : Nt();
  }
  const qt = () => !matchMedia("(prefers-reduced-motion:reduce)").matches;
  function B(t, e, a = 580, l = 0) {
    qt() &&
      t.animate &&
      t.animate(e, {
        duration: a,
        delay: l,
        easing: "cubic-bezier(.27,.05,.13,1)",
      });
  }
  function st() {
    if (!$ || select("#view").hidden) return;
    const t = select("#cluster"),
      e = select("#matrix"),
      a = $,
      l = nt,
      d = Math.min(62, t.clientWidth / (1.14 * l + 0.36), t.clientHeight / (1.47 * a - 0.14));
    if (!(d <= 0)) {
      for (const [i, f] of Object.entries({
        px: d,
        cg: d * 0.14,
        rg: d * 0.17,
        yp: d * 0.15,
        xp: d * 0.25,
        rad: d * 0.45,
      }))
        e.style.setProperty("--" + i, f + "px");
      e.classList.toggle("dense", d < 22);
    }
  }
  function xt(t, e, a, l = false) {
    const d = select("#matrix");
    ($ !== t || nt !== e || l) &&
      (($ = t),
      (nt = e),
      (d.innerHTML = P(t)
        .map(() => '<div class="starrow">' + R("star").repeat(e) + "</div>")
        .join("")),
      d.setAttribute("aria-label", t + " 行星星，每行 " + e + " 颗"),
      st());
    O === "learn" &&
      H(".starrow").forEach((i, f) => {
        const g = a === 1 ? 0 : Math.floor((f * 430) / t);
        a !== 1 &&
          B(
            i,
            [
              {
                background: "#fff7b771",
                transform: "scale(1.04)",
              },
              {
                transform: "scale(1)",
              },
            ],
            440,
            g,
          );
        Array.from(i.children).forEach((w, b) => {
          var y;
          (y = w.getAnimations) == null || y.call(w).forEach((k) => k.cancel());
          B(
            w,
            [
              {
                transform: "scale(.5) rotate(-29deg)",
                opacity: 0.35,
              },
              {
                transform: "scale(1.12) rotate(6deg)",
                opacity: 1,
                offset: 0.65,
              },
              {
                transform: "scale(1)",
              },
            ],
            380,
            a === 1 ? (b * 430) / e : g,
          );
        });
      });
  }
  const Lt = [
    ["a", "b", "c"],
    ["c", "a", "b"],
    ["c", "b", "a"],
  ];
  let G = null,
    ot = "";
  function U() {
    clearTimeout(G);
    G = null;
    select("#studio").classList.remove("showing");
    select("#caption").setAttribute("aria-pressed", "false");
    H("#matrix .dim").forEach((t) => t.classList.remove("dim"));
    O === "learn" && (select("#caption").innerHTML = ot);
  }
  function St() {
    if (O !== "learn") return;
    if (G !== null) {
      U();
      L("tap");
      return;
    }
    const { a: t, b: e, step: a } = s,
      l = a === 1 ? e : t,
      d = H("#matrix img");
    q("");
    select("#studio").classList.add("showing");
    select("#caption").setAttribute("aria-pressed", "true");
    d.forEach((g) => {
      var w;
      (w = g.getAnimations) == null || w.call(g).forEach((b) => b.cancel());
      g.classList.add("dim");
    });
    let i = 0;
    function f() {
      i++;
      d.forEach((y, k) => {
        (a === 1 ? k % e : Math.floor(k / e)) === i - 1 &&
          (y.classList.remove("dim"),
          B(
            y,
            [
              {
                transform: "scale(.64)",
              },
              {
                transform: "scale(1.08)",
              },
              {
                transform: "scale(1)",
              },
            ],
            300,
          ));
      });
      const g = i === l,
        w = t * e - i * e,
        b = [
          "<b>" + i + "</b> 行，每行 <b>" + e + "</b> 颗，共 <b>" + i * e + "</b> 颗",
          g
            ? "<b>" + t * e + "</b> 颗分完了，每行 <b>" + e + "</b> 颗"
            : "分了 <b>" + i + "</b> 轮，每行 <b>" + i + "</b> 颗，还剩 <b>" + t * (e - i) + "</b> 颗",
          g
            ? "每行 <b>" + e + "</b> 颗，正好摆了 <b>" + t + "</b> 行"
            : "已摆 <b>" + i + "</b> 行，用了 <b>" + i * e + "</b> 颗，还剩 <b>" + w + "</b> 颗",
        ][a];
      select("#caption").innerHTML = A("stop") + "<span>" + b + "</span>";
      L(g ? "good" : "tap");
      G = setTimeout(g ? U : f, g ? 2300 : 980);
    }
    f();
  }
  function F(t = true) {
    U();
    q("");
    const { a: e, b: a, step: l } = s,
      d = {
        a: e,
        b: a,
        c: e * a,
      },
      i = e * a,
      f = [e + " × " + a + " = " + i, i + " ÷ " + e + " = " + a, i + " ÷ " + a + " = " + e];
    N("#ca", e);
    N("#cb", a);
    H("[data-key]").forEach((b) => {
      let y = s[b.dataset.key] + +b.dataset.delta;
      b.disabled = y < 1 || y > 9;
    });
    select("#goal").innerHTML =
      "<small>" + (l ? "除法" : "乘法") + "</small>" + ["求总数", "求每行颗数", "求行数"][l];
    ot =
      A("play") +
      "<span>" +
      [
        "有 <b>" + e + "</b> 行，每行 <b>" + a + "</b> 颗，一共有几颗？",
        "<b>" + i + "</b> 颗平均摆成 <b>" + e + "</b> 行，每行有几颗？",
        "<b>" + i + "</b> 颗，每行摆 <b>" + a + "</b> 颗，可以摆几行？",
      ][l] +
      "</span>";
    select("#caption").innerHTML = ot;
    select("#explain").innerHTML = [
      "行数 × 每行颗数 = <b>总颗数</b>",
      "总颗数 ÷ 行数 = <b>每行颗数</b>",
      "总颗数 ÷ 每行颗数 = <b>行数</b>",
    ][l];
    N("#change span", ["变成除法", "换个除法", "变回乘法"][l]);
    const g = H(".tile"),
      w = g.map((b) => b.getBoundingClientRect().left);
    g.forEach((b, y) => {
      var W;
      (W = b.getAnimations) == null || W.call(b).forEach((tt) => tt.cancel());
      const k = b.dataset.unit,
        V = Lt[l].indexOf(k);
      b.style.gridColumn = 1 + V * 2;
      b.style.zIndex = V === 2 ? 3 : 1;
      b.querySelector("b").textContent = d[k];
      b.title = "把" + ft[y] + "变成答案";
      b.setAttribute("aria-label", ft[y] + " " + d[k] + "，" + b.title);
    });
    N("#op", l ? "÷" : "×");
    H("[data-step]").forEach((b, y) => {
      b.textContent = f[y];
      b.setAttribute("aria-pressed", l === y);
      b.setAttribute("aria-label", ["求总颗数", "求每行颗数", "求行数"][y] + "，" + f[y]);
    });
    t &&
      (g.forEach((b, y) => {
        const k = w[y] - b.getBoundingClientRect().left;
        Math.abs(k) > 1
          ? B(
              b,
              [
                {
                  transform: "translateX(" + k + "px)",
                },
                {
                  transform: "translate(" + k * 0.5 + "px," + (k > 0 ? -27 : 26) + "px) scale(.87)",
                  offset: 0.46,
                },
                {
                  transform: "none",
                },
              ],
              620,
            )
          : B(
              b,
              [
                {
                  transform: "scale(.85)",
                },
                {
                  transform: "scale(1)",
                },
              ],
              420,
            );
      }),
      B(
        select("#op"),
        [
          {
            transform: "rotate(-90deg) scale(.4)",
            opacity: 0.3,
          },
          {
            transform: "none",
            opacity: 1,
          },
        ],
        480,
      ));
    xt(e, a, l);
    I();
  }
  function X(t) {
    s.step = t;
    L("flip");
    F();
    s.a === s.b && t === 2 && q("两个乘数相同，两道除法写法一样");
  }
  function it(t, e, a = 0) {
    s.a = t;
    s.b = e;
    s.step = a;
    F();
    L("new");
  }
  const Z = "零一二三四五六七八九";
  function mt(t, e) {
    let a = t * e;
    return (
      Z[Math.min(t, e)] +
      Z[Math.max(t, e)] +
      (a < 10 ? "得" + Z[a] : a === 10 ? "一十" : Z[Math.floor(a / 10)] + "十" + (a % 10 ? Z[a % 10] : ""))
    );
  }
  function Ot() {
    select("#extra").innerHTML =
      '<div class="sectionHead"><h2>' +
      R("book") +
      '九九乘法表</h2><button class="minor" id="resume">回到课堂</button></div><p class="subtitle">左边是行数，上面是每行颗数。点一个积，看看它怎样变成除法。</p><div id="table">' +
      P(10)
        .map((t) =>
          P(10)
            .map((e) =>
              t * e
                ? '<button data-a="' +
                  t +
                  '" data-b="' +
                  e +
                  '" class="' +
                  (t === s.a && e === s.b ? "now" : t === e ? "square" : "") +
                  '" aria-label="' +
                  t +
                  " 乘 " +
                  e +
                  " 等于 " +
                  t * e +
                  '">' +
                  t * e +
                  "</button>"
                : "<b>" + (t || e || "×") + "</b>",
            )
            .join(""),
        )
        .join("") +
      '</div><p id="rhyme">' +
      s.a +
      " × " +
      s.b +
      " = " +
      s.a * s.b +
      "　" +
      mt(s.a, s.b) +
      "</p>";
    S("#table button", (t) => {
      ct("learn");
      it(+t.dataset.a, +t.dataset.b);
      q(mt(s.a, s.b));
    });
    M("#resume", () => z("learn"));
  }
  function zt() {
    H("[data-pic]").forEach((t) => (t.src = yt(t.dataset.pic)));
    H("[data-ic]").forEach((t) => (t.outerHTML = A(t.dataset.ic)));
    bt();
    M("#sound", () => {
      s.sound = !s.sound;
      Object.values(Mt).forEach((t) => t.pause());
      bt();
      I();
      L("tap");
      q(s.sound ? "音效已开" : "音效已关");
    });
    M("#change", () => X((s.step + 1) % 3));
    M("#studio", St);
    S("[data-unit]", (t) => X(Lt.findIndex((e) => e[2] === t.dataset.unit)));
    S("[data-step]", (t) => X(+t.dataset.step));
    S("[data-key]", (t) => {
      const e = t.dataset.key,
        a = +t.dataset.delta;
      s[e] = Math.max(1, Math.min(9, s[e] + a));
      L("tap");
      F();
    });
    M("#rotate", () => {
      it(s.b, s.a, s.step);
      q(s.a + " 行，每行 " + s.b + " 颗，总数不变");
    });
    M("#random", () => {
      let t, e;
      do ((t = 2 + Math.floor(Math.random() * 8)), (e = 2 + Math.floor(Math.random() * 8)));
      while (t === s.a && e === s.b);
      it(t, e);
    });
    M("#wrong", () => {
      L("tap");
      ut();
    });
    S("[data-view]", (t) => {
      z(t.dataset.view);
      L("tap");
    });
    M("#close", () => (C == null ? undefined : C()));
    M("#back", () => (K == null ? undefined : K()));
    M("#veil", (t) => {
      t.target === select("#veil") && (C == null || C());
    });
    window.addEventListener("resize", st);
    window.ResizeObserver && new ResizeObserver(st).observe(select("#cluster"));
    z("learn");
  }
  document.addEventListener("keydown", (t) => {
    var e, a, l;
    if (!(t.altKey || t.ctrlKey || t.metaKey || t.repeat)) {
      if (!select("#veil").hidden) {
        if (t.key === "Escape") {
          (e = K || C) == null || e();
          return;
        }
        if (t.key === "Tab") {
          const d = H("#dialog button:not(:disabled)").filter((f) => f.offsetWidth);
          let i = d.indexOf(document.activeElement);
          (i === -1 || (!i && t.shiftKey) || (i === d.length - 1 && !t.shiftKey)) &&
            (t.preventDefault(), (a = d[t.shiftKey ? d.length - 1 : 0]) == null || a.focus());
        }
        return;
      }
      if (
        (O === "learn" &&
          ["ArrowLeft", "ArrowRight"].includes(t.key) &&
          (t.preventDefault(), X((s.step + (t.key === "ArrowLeft" ? 2 : 1)) % 3)),
        O === "play")
      ) {
        const d = "abc".indexOf(t.key.toLowerCase());
        d >= 0 && ((l = H("[data-ans]")[d]) == null || l.click());
      }
    }
  });
  const lt = vt.levels;
  let x = 0,
    j = null;
  const Tt = (t) =>
    '<span class="rating" aria-label="' +
    t +
    ' 颗奖星">' +
    P(3)
      .map((e) => '<i class="' + (e < t ? "lit" : "") + '">' + R("star") + "</i>")
      .join("") +
    "</span>";
  function Nt() {
    const t = Object.keys(s.best).length;
    select("#extra").innerHTML =
      '<div class="sectionHead"><h2>' +
      R("cup") +
      '星星闯关</h2><b class="total">已通关 ' +
      t +
      ' / 6</b></div><p class="subtitle">每关 6 题。挑一关开始，答错可以再试，离开会自动记住进度。</p><div class="levels">' +
      lt
        .map((e, a) => {
          const l = s.rounds[a],
            d = s.best[a] || 0,
            i = l ? "继续第 " + (l.at + 1) + " 题" : d ? "再闯一次" : "开始挑战";
          return (
            '<button data-level="' +
            a +
            '"><span class="index">' +
            (a + 1) +
            "</span><strong>" +
            e.name +
            '</strong><span class="desc">' +
            e.desc +
            '</span><span class="overall">' +
            Tt(d) +
            "<b>" +
            i +
            A("arrow") +
            "</b></span></button>"
          );
        })
        .join("") +
      "</div>";
    S("[data-level]", (e) => {
      x = +e.dataset.level;
      j = null;
      s.rounds[x] ??= {
        cards: vt.deck(x),
        at: 0,
        perfect: 0,
        hits: [],
        help: false,
        solved: false,
      };
      L("new");
      dt();
    });
  }
  const Y = () => j || s.rounds[x],
    Ht = () => Y().cards[Y().at];
  function dt() {
    const t = Y(),
      e = Ht(),
      a = !!j;
    ct("play");
    xt(e.a, e.b, -1);
    const l = a ? "错题重练" : "第 " + (x + 1) + " 关 · " + lt[x].name;
    select("#caption").innerHTML = a
      ? "再试一次，你能行！"
      : x === 0
        ? "仔细看，哪道除法符合图意？"
        : x === 1
          ? "乘回去，检查除法算得对不对。"
          : x === 5
            ? "先想一想，第一步算什么？"
            : "看图想一想。";
    select("#gameFoot").innerHTML =
      '<button class="minor" id="list">' +
      A("back") +
      (a ? "错题本" : "选关") +
      "</button>" +
      (a
        ? '<span class="total">剩余 ' + s.wrong.length + " 题</span>"
        : '<span class="steps">' +
          t.cards
            .map(
              (d, i) =>
                '<i class="' +
                (i < t.at || (i === t.at && t.solved) ? "done" : i === t.at ? "active" : "") +
                '"></i>',
            )
            .join("") +
          "</span>") +
      _("help", "提示" + A("bulb"), "minor");
    M("#list", () => {
      a ? ((j = null), z("learn"), ut()) : z("path");
    });
    select("#quiz").innerHTML =
      '<div class="sectionHead"><h2>' +
      l +
      '</h2><span class="total">' +
      (a ? "复习" : t.at + 1 + " / 6") +
      '</span></div><div class="problem">' +
      (e.source ? "<strong>" + e.source + "</strong>" : "") +
      "<p>" +
      e.prompt +
      '</p></div><div class="choices">' +
      e.choices
        .map((d, i) => '<button data-ans="' + i + '"><b>' + "ABC"[i] + "</b>" + d + "</button>")
        .join("") +
      '</div><div id="feedback" aria-live="polite"></div>';
    M("#help", () => {
      L("hint");
      t.help = true;
      I();
      at();
    });
    S("[data-ans]", (d) => {
      const i = +d.dataset.ans;
      if (!(t.solved || t.hits.includes(i))) {
        if (e.choices[i] === e.answer) {
          t.solved = true;
          const f = !t.hits.length && !t.help;
          f && t.perfect++;
          a && f && (s.wrong = s.wrong.filter((g) => !gt(g, e)));
          L("good");
        } else (L("try"), t.hits.push(i), !a && !s.wrong.some((f) => gt(f, e)) && s.wrong.unshift(e));
        I();
        at();
      }
    });
    I();
    at();
  }
  function gt(t, e) {
    return t.prompt === e.prompt && t.source === e.source && t.a === e.a && t.b === e.b;
  }
  function at() {
    const t = Y(),
      e = Ht();
    H("[data-ans]").forEach((l, d) => {
      const i = t.solved && e.choices[d] === e.answer,
        f = t.hits.includes(d);
      l.disabled = t.solved || f;
      l.className = i ? "hit" : f ? "miss" : "";
      (i || f) && (l.querySelector("b").innerHTML = A(i ? "check" : "cross"));
    });
    const a = t.solved;
    if (((select("#help").disabled = a), a)) {
      let l = j && (t.help || t.hits.length),
        d = j
          ? l
            ? "独立再练一次"
            : s.wrong.length
              ? "下一道错题"
              : "完成复习"
          : t.at === 5
            ? "查看成绩"
            : "下一题";
      select("#feedback").innerHTML =
        '<div class="analysis">' +
        A("check") +
        "<span>" +
        e.explain +
        "</span></div>" +
        _("next", d + A("next"));
      j || (H(".steps i")[t.at].className = "done");
      M("#next", () => {
        if (j) {
          l ? rt(e) : s.wrong.length ? rt(s.wrong[0]) : ((j = null), z("learn"), ut());
          return;
        }
        if (t.at === 5) {
          Kt(t);
          return;
        }
        t.at++;
        t.help = false;
        t.hits = [];
        t.solved = false;
        L("tap");
        dt();
      });
    } else {
      let l = t.help || t.hits.length ? e.hint : "";
      select("#feedback").innerHTML = (t.hits.length ? "<strong>再试试！</strong>" : "") + l;
      t.hits.length || t.help
        ? (select("#feedback").className = "guide")
        : (select("#feedback").className = "");
    }
    a && (select("#feedback").className = "");
  }
  function Kt(t) {
    const e = t.perfect === 6 ? 3 : t.perfect >= 4 ? 2 : 1;
    s.best[x] = Math.max(s.best[x] || 0, e);
    delete s.rounds[x];
    I();
    L("win");
    z("path");
    const a = P(6)
      .map((l) => (x + l + 1) % 6)
      .find((l) => !s.best[l]);
    kt(
      "挑战完成",
      '<div class="center">' +
        R("cup") +
        Tt(e) +
        "<h3>" +
        lt[x].name +
        "</h3><p>完成 6 题，独立一次答对 " +
        t.perfect +
        ' 题。</p><p class="mute">' +
        (e === 3 ? "太棒了，点亮了全部三颗星！" : "不用提示、一次答对 4 题得两星，6 题得三星。") +
        '</p><div class="row">' +
        _("again", "再练本关", "soft") +
        _("advance", a === undefined ? "返回选关" : "下一关" + A("next")) +
        "</div></div>",
    );
    M("#again", () => {
      J();
      select('[data-level="' + x + '"]').click();
    });
    M("#advance", () => {
      J();
      a !== undefined && select('[data-level="' + a + '"]').click();
    });
  }
  function rt(t) {
    J();
    L("new");
    let e = t.choices.slice();
    for (let a = 2; a > 0; a--) {
      let l = Math.floor(Math.random() * (a + 1));
      [e[a], e[l]] = [e[l], e[a]];
    }
    j = {
      cards: [
        {
          ...t,
          choices: e,
        },
      ],
      at: 0,
      hits: [],
      help: false,
      solved: false,
      perfect: 0,
    };
    dt();
  }
  function ut() {
    const t = s.wrong;
    kt(
      "错题本",
      t.length
        ? '<p class="mute">不用提示、一次答对，就能把这道题移出错题本。</p>' +
            t
              .map(
                (e, a) =>
                  '<button class="record" data-err="' +
                  a +
                  '"><span><small>' +
                  e.a +
                  " 行，每行 " +
                  e.b +
                  " 颗　" +
                  e.source +
                  "</small>" +
                  e.prompt +
                  "</span>" +
                  A("arrow") +
                  "</button>",
              )
              .join("")
        : '<div class="center">' +
            R("note") +
            "<h3>没有待复习的错题</h3><p>闯关时答错的题会自动记在这里。</p>" +
            _("toPath", "去闯关") +
            "</div>",
    );
    M("#toPath", () => {
      J();
      z("path");
    });
    S("[data-err]", (e) => rt(t[+e.dataset.err]));
  }
  zt();
})();
