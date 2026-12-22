(() => {
  const h = ["擦黑板", "扫地", "拖地", "倒垃圾", "摆桌椅", "擦桌子", "整理书", "浇花"],
    j = ["小红", "小明", "小雨"],
    R = (t) =>
      Array.from(
        {
          length: t,
        },
        () => [],
      ),
    Pt = (t) => t.map((e) => e.slice()),
    $ = (t) => t.reduce((e, n) => e + n, 0);
  function Xt(t, e) {
    const [n, a, s, o] = t,
      i = s.map((g, d) => (g ? d : -1)).filter((g) => g >= 0),
      l = R(8),
      c = R(8);
    for (const [g, d] of o) (l[d].push(g), c[g].push(d));
    return {
      title: n,
      n: a,
      tasks: i,
      base: s,
      edges: o,
      before: l,
      after: c,
      minutes: (g, d) => s[g] - (e && d === 0 ? 2 : 0),
      fast: e,
    };
  }
  function et(t, e) {
    const n = Array(8).fill(-1),
      a = R(t.n),
      s = Array(t.n).fill(0),
      o = [],
      i = [];
    for (let M = 0; M < e.length; M++)
      for (const y of e[M]) {
        if (!t.base[y] || n[y] >= 0) return null;
        n[y] = M;
      }
    let l = e.flat().length;
    for (; l;) {
      let M = false;
      for (let y = 0; y < t.n; y++) {
        let O = e[y][a[y].length];
        if (O === undefined || t.before[O].some((H) => !o[H])) continue;
        const q = s[y];
        let z = q,
          ot = a[y].length ? a[y][a[y].length - 1].k : null;
        for (const H of t.before[O]) o[H].end >= z && ((z = o[H].end), (ot = H));
        const Z = t.minutes(O, y),
          D = z + Z,
          S = {
            k: O,
            u: y,
            start: z,
            end: D,
            length: Z,
            wait: z - q,
            prev: ot,
          };
        a[y].push(S);
        i.push(S);
        o[O] = S;
        s[y] = D;
        l--;
        M = true;
      }
      if (!M) return null;
    }
    const c = Math.max(...s),
      x = [],
      g = a[s.indexOf(c)];
    let d = g[g.length - 1];
    for (; d;) (x.unshift(d.k), (d = o[d.prev]));
    return {
      line: a,
      ends: s,
      by: o,
      path: x,
      time: c,
      sorted: i.sort((M, y) => M.start - y.start || M.u - y.u),
    };
  }
  function Kt(t) {
    const { tasks: e, n, before: a, after: s, minutes: o } = t,
      i = (q) => o(q, 0) + Math.max(0, ...s[q].map(i)),
      l = e.slice().sort((q, z) => i(z) - i(q)),
      c = Array(8).fill(0),
      x = Array(n).fill(0),
      g = R(n);
    let d = 1 / 0,
      M = null,
      y = 1 / 0;
    function O(q, z, ot, Z, D = 0) {
      if (!(Z > d || (Z === d && D >= y))) {
        if (q === e.length) {
          d = Z;
          y = D;
          M = Pt(g);
          return;
        }
        for (const S of l) {
          if (c[S]) continue;
          let H = 0;
          for (const C of a[S]) {
            if (!c[C]) {
              H = -1;
              break;
            }
            H < c[C] && (H = c[C]);
          }
          if (!(H < 0))
            for (let C = 0; C < n; C++) {
              const mt = x[C],
                K = Math.max(mt, H),
                rt = K + o(S, C);
              K < z ||
                (K === z && C <= ot) ||
                rt > d ||
                (rt === d && D >= y) ||
                (g[C].push(S),
                (c[S] = x[C] = rt),
                O(q + 1, K, C, Math.max(rt, Z), D + K - mt),
                g[C].pop(),
                (c[S] = 0),
                (x[C] = mt));
            }
        }
      }
    }
    O(0, 0, -1, 0);
    return {
      time: d,
      rows: M,
      schedule: et(t, M),
    };
  }
  function Ct(t, e, n, a) {
    const s = t.map((o) => o.filter((i) => i !== e));
    s[n].splice(a ?? s[n].length, 0, e);
    return s;
  }
  function Ht(t, e) {
    const n = new Set([e]);
    function a(s) {
      for (const o of t.after[s]) n.has(o) || (n.add(o), a(o));
    }
    a(e);
    return n;
  }
  function Et(t, e) {
    return t <= e ? 3 : t <= e + 2 ? 2 : 1;
  }
  const [P, Ut] = [
      [
        ["放学大扫除", 2, [5, 10, 8, 3], [[1, 2]]],
        ["课间十分钟", 2, [4, 6, 0, 3, 5], []],
        ["图书角整理", 2, [0, 7, 0, 4, 0, 6, 5, 4], [[6, 5]]],
        [
          "干净的地面",
          2,
          [6, 7, 5, 4, 5],
          [
            [4, 1],
            [1, 2],
          ],
        ],
        [
          "绿植小天地",
          2,
          [7, 6, 4, 0, 0, 5, 0, 4],
          [
            [7, 1],
            [1, 2],
          ],
        ],
        [
          "周五大扫除",
          2,
          [6, 8, 6, 5, 0, 5, 4],
          [
            [1, 2],
            [6, 5],
          ],
        ],
        ["三人值日组", 3, [6, 6, 4, 4, 7, 5], [[1, 2]]],
        [
          "窗边阅读角",
          3,
          [5, 7, 5, 0, 4, 5, 6, 0],
          [
            [6, 5],
            [4, 1],
            [1, 2],
          ],
        ],
        [
          "教室焕新日",
          3,
          [7, 8, 5, 4, 6, 5, 0, 5],
          [
            [0, 1],
            [1, 2],
            [4, 5],
          ],
        ],
        [
          "家长会准备",
          3,
          [6, 8, 7, 4, 5, 6, 5],
          [
            [1, 2],
            [6, 5],
            [4, 5],
          ],
        ],
        [
          "校园开放日",
          3,
          [7, 9, 5, 4, 6, 5, 4, 6],
          [
            [7, 1],
            [1, 2],
            [6, 5],
          ],
        ],
        [
          "金牌值日生",
          3,
          [8, 7, 5, 6, 5, 6, 6, 4],
          [
            [4, 1],
            [1, 2],
            [6, 5],
            [0, 3],
          ],
        ],
      ],
      {
        room: "6fdc213fa6d9",
        phone: "6e12f41a4e06",
        title: "4f0aef974e89",
        kid0: "4c65a6ff245f",
        kid1: "14ea4ec1a68c",
        kid2: "a3e7a8f0e27e",
        cup: "558bd1e9e95a",
        t0: "a577702ffe07",
        t1: "eac967cc6153",
        t2: "a7b2d870f503",
        t3: "c77ade21a19f",
        t4: "1ede314ced6a",
        t5: "20c9d81415c8",
        t6: "0118e6626569",
        t7: "e53b349c2442",
      },
    ],
    select = (t) => document.querySelector(t),
    ct = (t) => Array.from(document.querySelectorAll(t)),
    W = (t, e) => {
      select(t).innerHTML = e;
    },
    qt = (t, e = false) => {
      var n;
      return (
        ((n = document.getElementById("inline-" + t)) == null ? undefined : n.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    F = (t) => '<img alt="" draggable="false" src="' + qt(Ut[t]) + '">',
    Vt = {
      star: '<path stroke="#e68308" stroke-width="1.5" fill="#ffcc25" d="M11 2.8q1-2 2 0l2.5 5 5.6.8q2.1.4.6 2l-4 4 1 5.6q.3 2-1.5 1L12 18.7 6.8 21.3q-1.9 1-1.6-1l1-5.7-4-4q-1.5-1.7.6-2l5.7-.8Z"/><path d="m5 10.4 4.5-.8 2.3-4.5" stroke="#fff5ad"/>',
      grid: '<path fill="currentColor" stroke-width="1" d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
      sound: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<path d="M6.9 7C6.9 1 17.4 1 17.4 7c0 4-5.4 3.5-5.4 7.5M12 20h.1" stroke-width="3.6"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      plus: '<path d="M5 12h14M12 5v14" stroke-width="2.8"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      bulb: '<path d="M8 16c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8Z" fill="#ffd037" stroke="#aa5a08" stroke-width="1.6"/><path d="M9 11l3 3 3-3" stroke="#eb8b1b"/><path d="M8 8q.5-3 3-3.6" stroke="white"/><path d="M9 19h6m-5 3h4" stroke="#96551a"/>',
      bulb2:
        '<path d="M13 2 4 14h7l-1 8 10-13h-8L15 2Z" fill="#ffd84b" stroke="#e58213" stroke-width="1.7"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
      down: '<path d="m5 9 7 7 7-7" stroke-width="3"/>',
      back: '<path d="M3 10h11a6 6 0 1 1 0 12H8M9 4l-6 6 6 6"/>',
      reset: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
      play: '<path d="M6 4v16l14-8z" fill="currentColor"/>',
      pause:
        '<rect x="5" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="15" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
      flag: '<path d="M5 22V3" stroke="#f9ffdd" stroke-width="2.5"/><path d="M6 3c5-5 9 6 15 0v10c-6 6-10-5-15 0Z" fill="#ff795a" stroke="#ffe891" stroke-width="1.3"/>',
      list: '<rect x="4" y="4" width="16" height="18" rx="3" fill="#cefbeb"/><rect x="9" y="2" width="6" height="4" rx="1" fill="#fff"/><path d="m8 13 3 3 5-6"/>',
      chart:
        '<rect x="2" y="3" width="20" height="18" rx="4" fill="#cefbeb"/><path d="M6 8h6m-3 4h9m-12 4h8"/>',
      watch: '<circle cx="12" cy="14" r="8.5"/><path d="M12 2v3M9 2h6m4 5 2-2m-9 9 3-4"/>',
      lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
    },
    b = (t, e = 20) =>
      '<svg aria-hidden="true" width="' +
      e +
      '" height="' +
      e +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
      Vt[t] +
      "</svg>",
    I = (t) => ' aria-label="' + t + '"',
    p = (t, e, n = "", a = "", s = "") =>
      '<button type="button" data-act="' +
      t +
      '" data-v="' +
      a +
      '" class="' +
      n +
      '" ' +
      s +
      ">" +
      e +
      "</button>",
    zt = "duty.team.1",
    E = select("#mask"),
    dt = select("#modal"),
    B = select("#sound");
  let u = {
    index: 0,
    fast: 0,
    sound: true,
    win: {},
    draft: {},
  };
  try {
    const t = JSON.parse(localStorage.getItem(zt));
    t != null && t.win && t.draft && P[t.index] && [0, 1].includes(t.fast) && (u = t);
  } catch {}
  let r,
    T,
    A,
    f,
    w = -1,
    J = [],
    m = null,
    v = null,
    U,
    ht,
    V = null,
    St = 0,
    nt = 0,
    _ = null;
  const ft = () => u.fast + "-" + u.index;
  function tt() {
    u.draft[ft()] = A;
    try {
      localStorage.setItem(zt, JSON.stringify(u));
    } catch {}
  }
  function L(t) {
    var e;
    if (u.sound)
      try {
        const n = qt(t, true);
        B.pause();
        B.volume = 0.63;
        B.getAttribute("src") === n && B.readyState ? (B.currentTime = 0) : (B.src = n);
        (e = B.play()) == null || e.catch(() => {});
      } catch {}
  }
  function N(t, e = 2150) {
    clearTimeout(ht);
    select("#toast").textContent = t;
    select("#toast").classList.add("show");
    ht = setTimeout(() => select("#toast").classList.remove("show"), e);
  }
  function vt() {
    clearTimeout(ht);
    select("#toast").classList.remove("show");
  }
  function Y(t, e, n = "", a = "") {
    vt();
    E.hidden && (U = document.activeElement);
    E.hidden = false;
    document.body.classList.add("locked");
    dt.className = a;
    dt.innerHTML =
      '<div class="modalHead"><h2 id="caption">' +
      t +
      "</h2>" +
      p("close", b("close"), "close", "", I("关闭")) +
      '</div><div class="scroll">' +
      e +
      "</div>" +
      (n ? '<div class="mBtns">' + n + "</div>" : "");
    select(".modalHead button").focus({
      preventScroll: true,
    });
  }
  function st() {
    E.hidden ||
      ((E.hidden = true),
      (dt.innerHTML = ""),
      document.body.classList.remove("locked"),
      U != null &&
        U.isConnected &&
        U.focus({
          preventScroll: true,
        }));
  }
  const Lt = () => $(Object.values(u.win).map((t) => t.stars)),
    Tt = (t) =>
      '<span class="stars">' +
      [1, 2, 3].map((e) => '<i class="' + (e > t ? "dim" : "") + '">' + b("star", 18) + "</i>").join("") +
      "</span>";
  function kt() {
    W(
      "#score",
      p(
        "map",
        b("star", 25) + "<b>" + Lt() + "</b><span> / " + 6 * P.length + "</span>",
        "cap",
        "",
        I("选择关卡，已获" + Lt() + "颗星"),
      ),
    );
    W(
      "#topBtns",
      p(
        "audio",
        b(u.sound ? "sound" : "mute", 22),
        "cap round",
        "",
        I(u.sound ? "关闭音效" : "开启音效") + ' aria-pressed="' + u.sound + '"',
      ) + p("help", b("help", 21), "cap round", "", I("游戏规则")),
    );
  }
  function Ot(t, e = "mode") {
    return (
      '<div class="switch">' +
      ["标准模式", "高手模式"]
        .map((n, a) => p(e, (a ? b("bulb2", 17) : "") + n, "", a, 'aria-pressed="' + (t === a) + '"'))
        .join("") +
      "</div>"
    );
  }
  function _t() {
    const t = r.edges.map(([n, a]) => "<i>" + h[n] + " → " + h[a] + "</i>").join(""),
      e =
        r.edges.length === 1
          ? "先" + h[r.edges[0][0]] + "，再" + h[r.edges[0][1]]
          : t || "所有任务都可以先做";
    W(
      "#board",
      '<div class="btop">' +
        p("map", b("grid", 17) + "第 " + (u.index + 1) + " 关" + b("down", 15), "choose") +
        "<h2>" +
        r.title +
        "</h2>" +
        Ot(u.fast) +
        '</div><div class="bsub"><span class="target">' +
        b("flag", 20) +
        "目标 <b>" +
        T.time +
        '</b> 分钟</span><div class="rules"><span class="deps">' +
        e +
        "</span>" +
        (r.edges.length < 2 ? "<span>每人同时只能做一件事</span>" : "") +
        (r.fast ? "<strong>小红每项快 2 分钟</strong>" : "") +
        "</div></div>",
    );
  }
  function ut(t) {
    return r.before[t].filter((e) => !f.by[e]);
  }
  const X = () => r.tasks.filter((t) => !f.by[t]);
  function yt() {
    const t = X(),
      e = !t.length;
    let n =
      w !== -1
        ? "把「" + h[w] + "」分给谁？"
        : e
          ? "点已分配的任务，可以调整顺序"
          : "先点任务，再点同学，也可以拖动";
    r.fast && w === -1 && !e && (n = "粉色是小红的用时。点任务，再点同学。");
    const a =
      p("undo", b("back", 17) + "撤销", "ghost", "", J.length ? "" : "disabled") +
      p("reset", b("reset", 18) + "重排", "ghost", "", f.time ? "" : "disabled");
    W(
      "#todo",
      '<div class="bar"><h2>' +
        b("list", 24) +
        "值日任务<small>" +
        f.sorted.length +
        "/" +
        r.tasks.length +
        '</small></h2><div id="guide">' +
        n +
        '</div><div class="tools">' +
        a +
        '</div></div><div class="pool size' +
        r.tasks.length +
        '">' +
        r.tasks
          .map((s) => {
            const o = f.by[s],
              i = w === s,
              l = ut(s),
              c = "task color" + s + (o ? " assigned" : "") + (i ? " chosen" : ""),
              x = o
                ? '<span class="tag">' + b("ok", 13) + j[o.u] + "</span>"
                : l.length
                  ? '<span class="padlock">' + b("lock", 14) + "</span>"
                  : i
                    ? '<span class="sel">' + b("ok", 14) + "</span>"
                    : "",
              g = r.fast
                ? '<small class="fastTime">' + r.base[s] + "分 <em>" + r.minutes(s, 0) + "分</em></small>"
                : "<small><b>" + r.base[s] + "</b> 分钟</small>",
              d =
                h[s] +
                r.base[s] +
                "分钟" +
                (r.fast ? "，小红" + r.minutes(s, 0) + "分钟" : "") +
                (o ? "，已分给" + j[o.u] : l.length ? "，要先安排" + l.map((M) => h[M]).join("和") : "");
            return p(
              "task",
              F("t" + s) + '<span class="detail">' + h[s] + g + "</span>" + x,
              c,
              s,
              I(d) + ' data-k="' + s + '" aria-pressed="' + i + '"',
            );
          })
          .join("") +
        "</div>",
    );
  }
  function Bt(t) {
    const e = t <= 12 ? 2 : t <= 30 ? 5 : 10;
    return {
      step: e,
      max: Math.max(1, Math.ceil(t / e)) * e,
    };
  }
  const G = (t, e) => (t / e) * 100 + "%";
  function wt() {
    const { step: t, max: e } = Bt(Math.max(f.time, T.time)),
      n = Array.from(
        {
          length: e / t + 1,
        },
        (a, s) => '<span style="left:' + G(s * t, e) + '">' + s * t + "</span>",
      ).join("");
    W(
      "#schedule",
      '<div class="bar"><h2>' +
        b("chart", 24) +
        '分工时间表</h2><div class="key"><i class="swatch"></i>等待<span>单位：分钟</span></div></div><div id="axis" style="--gap:' +
        G(t, e) +
        '"><div class="ticks">' +
        n +
        "</div>" +
        f.line
          .map((a, s) => {
            const o = a.length,
              i = w >= 0,
              l = i ? "安排" + h[w] : "点击分配任务",
              c = a
                .map(
                  (d) =>
                    (d.wait
                      ? '<span class="wait" style="left:' +
                        G(d.start - d.wait, e) +
                        ";width:" +
                        G(d.wait, e) +
                        '">' +
                        ("等" + d.wait + "分") +
                        "</span>"
                      : "") +
                    p(
                      "block",
                      F("t" + d.k) + "<span>" + h[d.k] + "<small>" + d.length + "分</small></span>",
                      "block color" + d.k,
                      d.k,
                      'style="left:' +
                        G(d.start, e) +
                        ";width:" +
                        G(d.length, e) +
                        '" data-k="' +
                        d.k +
                        '" ' +
                        I(j[s] + h[d.k] + "，第" + d.start + "到" + d.end + "分钟，点击调整"),
                    ),
                )
                .join(""),
              x = p(
                "person",
                F("kid" + s) + "<span>" + j[s] + '<small class="status"></small></span>',
                "student",
                s,
                I("分给" + j[s]),
              ),
              g =
                '<div class="lane" data-u="' +
                s +
                '">' +
                p("person", o ? "" : b("plus", 18) + l, "rail", s, I("给" + j[s] + "分配任务")) +
                c +
                '<i class="needle"></i></div>';
            return (
              '<div class="row kid' +
              s +
              (i ? " ready" : "") +
              '" data-row="' +
              s +
              '">' +
              x +
              g +
              p("person", "<b>" + f.ends[s] + "</b>分", "end", s, I(j[s] + "预计" + f.ends[s] + "分钟完成")) +
              "</div>"
            );
          })
          .join("") +
        "</div>",
    );
    _ = () => {
      for (const a of ct(".wait"))
        (a.classList.toggle("narrow", a.clientWidth < 44), a.classList.toggle("mini", a.clientWidth < 15));
      for (const a of ct(".block")) {
        const s = a.clientWidth;
        a.classList.toggle("skinny", s < 107);
        a.classList.toggle("tiny", s < 54);
        a.classList.toggle("micro", s < 26);
      }
    };
    _();
  }
  function $t() {
    const t =
      f.time === 0
        ? "大家可以同时开工"
        : X().length
          ? "还剩 " + X().length + " 项未分配"
          : "看最后一个人何时完工";
    W(
      "#bottom",
      '<div class="summary">' +
        b("watch", 33) +
        "<div><span>总用时</span><small>" +
        t +
        "</small></div><b>" +
        f.time +
        '</b>分钟</div><div class="operate">' +
        p("hint", b("bulb", 23) + "提示", "yellow") +
        p("run", b("play", 20) + "开始值日", "primary") +
        "</div>",
    );
  }
  function at() {
    f = et(r, A);
    select("#app").classList.toggle("many", r.tasks.length > 4);
    select("#app").classList.toggle("trio", r.n === 3);
    yt();
    wt();
    $t();
  }
  function lt(t, e) {
    it();
    st();
    Dt();
    u.index = t;
    u.fast = e;
    r = Xt(P[t], e);
    T = Kt(r);
    A = u.draft[ft()] || R(r.n);
    (!Array.isArray(A) ||
      A.length !== r.n ||
      A.some((n) => !Array.isArray(n) || n.some((a) => !Number.isInteger(a))) ||
      !et(r, A)) &&
      (A = R(r.n));
    w = -1;
    J = [];
    kt();
    _t();
    at();
    tt();
  }
  function bt(t, e = "put") {
    if (!et(r, t)) {
      const n = r.edges.find(([a, s]) =>
        t.some((o) => o.includes(a) && o.includes(s) && o.indexOf(a) > o.indexOf(s)),
      );
      L("oops");
      N(n ? "顺序反了，要先" + h[n[0]] + "再" + h[n[1]] + "。" : "这会让任务互相等待，换个顺序试试。");
      return false;
    }
    JSON.stringify(t) !== JSON.stringify(A) && (J.push(A), J.length > 50 && J.shift(), (A = t), tt(), L(e));
    w = -1;
    vt();
    st();
    at();
    return true;
  }
  function It(t) {
    var a;
    const e = ut(t);
    if (!e.length) return false;
    L("oops");
    N("要先安排" + e.map((s) => h[s]).join("和") + "，才能安排" + h[t] + "。");
    const n = select('.task[data-k="' + e[0] + '"]');
    (a = n == null ? undefined : n.animate) == null ||
      a.call(
        n,
        [
          {
            transform: "scale(1)",
          },
          {
            transform: "scale(1.055)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 280,
          iterations: 2,
        },
      );
    return true;
  }
  function te(t) {
    if (f.by[t]) {
      gt(t);
      return;
    }
    It(t) || (L("tap"), (w = w === t ? -1 : t), yt(), wt());
  }
  function pt(t, e, n) {
    It(t) || bt(Ct(A, t, e, n));
  }
  function At(t) {
    if (w !== -1) {
      pt(w, t);
      return;
    }
    const e = X().filter((n) => !ut(n).length);
    if (!e.length) {
      Zt(f, "我的分工");
      return;
    }
    L("tap");
    Y(
      "给" + j[t] + "分任务",
      "<p>选一项，排在" +
        j[t] +
        '的任务末尾。</p><div class="picklist">' +
        e
          .map((n) =>
            p(
              "give",
              F("t" + n) + h[n] + "<span>" + r.minutes(n, t) + "分</span>",
              "pick color" + n,
              t + "-" + n,
            ),
          )
          .join("") +
        "</div>",
    );
  }
  function gt(t, e = f.by[t].u) {
    const n = f.by[t],
      a = A[e].filter((i) => i !== t);
    let s = "";
    for (let i = 0; i <= a.length; i++) {
      const l = Ct(A, t, e, i),
        c = et(r, l),
        x = i === 0 ? "排在最前" : "在" + h[a[i - 1]] + "后",
        g = n.u === e && A[e].indexOf(t) === i;
      s += p(
        "insert",
        "<span>" +
          x +
          "</span><b>" +
          (c ? (g ? "当前 · " : "") + c.by[t].start + "～" + c.by[t].end + " 分" : "顺序冲突") +
          "</b>",
        "slot" + (g ? " here" : ""),
        i,
        c ? "" : "disabled",
      );
    }
    V = {
      k: t,
      u: e,
    };
    const o = Array.from(Ht(r, t)).filter((i) => f.by[i]).length;
    Y(
      "调整" + h[t],
      "<p>现在由" +
        j[n.u] +
        "负责，用时 " +
        n.length +
        ' 分钟。选择同学，再点新位置。</p><div class="pupils">' +
        A.map((i, l) =>
          p(
            "who",
            F("kid" + l) + j[l] + " " + r.minutes(t, l) + "分",
            "kid" + l,
            l,
            'aria-pressed="' + (l === e) + '"',
          ),
        ).join("") +
        "</div>" +
        s +
        (o > 1 ? '<p class="note">撤回时，依赖它的另外 ' + (o - 1) + " 项也会一起退回。</p>" : ""),
      p("drop", "撤回任务", "outline") + p("close", "返回", "primary"),
    );
  }
  function jt(t = u.fast) {
    St = t;
    const e = t
        ? "小红做每项任务都快 2 分钟，粉色数字是她的用时。"
        : "每个人的速度相同，试着让大家同时忙起来。",
      n =
        Ot(t, "mapMode") +
        "<p>" +
        e +
        '</p><div class="map">' +
        P.map(([a, s], o) => {
          const i = u.win[t + "-" + o];
          return p(
            "level",
            "<span>" +
              String(o + 1).padStart(2, "0") +
              "</span><b>" +
              a +
              "</b>" +
              Tt((i == null ? undefined : i.stars) || 0) +
              "<small>" +
              (i ? "最好 " + i.time + " 分" : s + " 人 · " + P[o][2].filter(Boolean).length + " 项") +
              "</small>",
            u.index === o && u.fast === t ? "current" : "",
            o,
          );
        }).join("") +
        "</div>";
    Y("选择关卡", n, p("help", "玩法说明", "outline") + p("close", "继续挑战", "primary"), "mapBox");
  }
  function ee() {
    Y(
      "怎么玩？",
      "<h3>把工作分给同学</h3><p>先点任务，再点同学。也能直接把任务拖到同学的时间栏。点已分配的任务可换人、调顺序或撤回。</p><h3>看懂时间表</h3><p>不同同学可以同时开工，每人一次只能做一项。先安排箭头左边的任务，右边的任务才能开始。斜纹表示正在等同学。</p><p>例如，小红做了 10 分钟，小明同时做了 8 分钟。两人都完成时只过了 <b>10 分钟</b>。</p><h3>挑战最短时间</h3><p>分好后点“开始值日”观看过程。达到目标得 3 星，超过 1～2 分钟得 2 星，完成其他有效安排得 1 星。可以反复尝试。</p><p>高手模式中，小红每项比别人快 2 分钟。两种模式分别记录成绩，保存在当前浏览器里。</p>",
      p("close", "我知道了", "primary"),
    );
  }
  function Yt(t) {
    return (
      '<div class="explain">' +
      t.line
        .map(
          (e, n) =>
            '<div class="kid' +
            n +
            '"><b>' +
            F("kid" + n) +
            j[n] +
            "<em>" +
            t.ends[n] +
            " 分钟</em></b><p>" +
            (e.length
              ? e
                  .map(
                    (a) => (a.wait ? "<i>等 " + a.wait + " 分</i> → " : "") + h[a.k] + " " + a.length + " 分",
                  )
                  .join(" → ")
              : "不用安排任务") +
            "</p></div>",
        )
        .join("") +
      "</div>"
    );
  }
  function Ft(t) {
    const e = t.path;
    return e.length
      ? '<p class="math">' +
          e.map((n) => h[n] + " " + t.by[n].length).join(" ＋ ") +
          " ＝ <b>" +
          t.time +
          " 分钟</b></p>"
      : "";
  }
  function Zt(t, e) {
    Y(
      e,
      Yt(t) +
        "<h3>哪些任务决定总时间？</h3>" +
        Ft(t) +
        "<p>这几项必须接着做。其他能同时完成的任务，时间不用再加一遍。</p>",
      p("close", "继续调整", "primary"),
    );
  }
  function ne() {
    let t = "";
    const e = f.sorted.find((a) => a.wait > 0);
    f.time > T.time
      ? (t = e
          ? j[e.u] + "在" + h[e.k] + "之前等了 " + e.wait + " 分钟。能把别的短任务移到这里吗？"
          : "试着把最后完成的同学手里的一项工作，分给先完成的同学。")
      : X().length
        ? (t = r.fast
            ? "小红每项能省 2 分钟。让她多做几项，别忘了看她会不会最后才完成。"
            : r.edges.length
              ? "先安排有先后关系的任务，比如" +
                h[r.edges[0][0]] +
                "和" +
                h[r.edges[0][1]] +
                "。其他人可以同时做别的事。"
              : "把任务时间相加，共 " + $(r.base) + " 分钟。分给 " + r.n + " 人，试着让每人承担的时间接近。")
        : (t = "你的分工已经达到目标！点“开始值日”看看同学们怎么配合。");
    const n = T.schedule.sorted[0];
    Y(
      "想一想",
      "<p>" +
        t +
        "</p><h3>试试这个开头</h3><p>让" +
        j[n.u] +
        "先" +
        h[n.k] +
        "，需要 " +
        n.length +
        ' 分钟。再看看谁能同时开工。</p><p class="note">总时间取所有人中最晚的完成时间。目标是 ' +
        T.time +
        " 分钟。</p>",
      p("solution", "看参考分工", "outline") + p("close", "自己试试", "primary"),
    );
  }
  function se() {
    const t = Math.ceil($(r.base) / r.n),
      e = T.schedule;
    let n = "按下面的分工只要 " + e.time + " 分钟。游戏比较了可行的分工和顺序，其他同样快的排法也能得满星。";
    !r.fast &&
      t === e.time &&
      (n =
        "一共 " +
        $(r.base) +
        " 分钟的工作，分给 " +
        r.n +
        " 个人。就算谁都不等，也至少需要 " +
        t +
        " 分钟。");
    const a = (s) => r.minutes(s, 0) + Math.max(0, ...r.before[s].map(a));
    if (Math.max(...r.tasks.map(a)) === e.time) {
      const s = r.tasks.find((i) => a(i) === e.time),
        o = [s];
      for (; r.before[o[0]].length;) o.unshift(r.before[o[0]].slice().sort((i, l) => a(l) - a(i))[0]);
      n =
        o.map((i) => h[i]).join("、") +
        "必须按顺序做，" +
        (r.fast ? "即使全交给小红，" : "") +
        "最少也要 " +
        o.map((i) => r.minutes(i, 0)).join(" ＋ ") +
        " ＝ " +
        e.time +
        " 分钟。";
    }
    Y(
      "一种最快的分法",
      "<p>" + n + "</p>" + Yt(e) + '<p class="note">每个人的任务从左到右依次完成，等待也算时间。</p>',
      p("close", "回去试试", "primary"),
    );
  }
  function ae() {
    const t = X();
    if (t.length) {
      let e = t.find((n) => !ut(n).length);
      w === -1 && ((w = e), yt(), wt());
      L("tap");
      N("还有 " + t.length + " 项，点一位同学来" + h[w] + "吧！");
      return;
    }
    vt();
    L("start");
    w = -1;
    m = {
      start: performance.now(),
      elapsed: 0,
      min: -1,
      paused: false,
    };
    document.body.classList.add("playing");
    W(
      "#bottom",
      '<div class="summary">' +
        b("watch", 32) +
        '<div><span>已过</span></div><b>0</b>分钟</div><div class="operate">' +
        p("pause", b("pause", 17) + "暂停", "yellow") +
        p("skip", "看结果" + b("arrow", 19), "primary") +
        "</div>",
    );
    xt(m.start);
  }
  function xt(t) {
    if (!m || m.paused) return;
    const e = t - m.start,
      n = e / Math.max(185, Math.min(380, 6100 / f.time));
    if (n >= f.time) {
      Gt();
      return;
    }
    if (m.min !== Math.floor(n)) {
      m.min = Math.floor(n);
      select(".summary b").textContent = m.min;
      const a = f.sorted.filter((s) => s.end <= n);
      a.some((s) => s.end === m.min) && L("check");
      select("#guide").textContent = "完成 " + a.length + " / " + r.tasks.length + " 项";
      f.line.forEach((s, o) => {
        const i = s.find((l) => l.start <= n && l.end > n);
        select(".row.kid" + o + " .status").textContent = i
          ? h[i.k]
          : s.length
            ? f.ends[o] <= n
              ? "完成"
              : "等待"
            : "休息";
      });
      for (const s of f.sorted) {
        const o = select('.block[data-k="' + s.k + '"]');
        o.classList.toggle("working", n >= s.start && n < s.end);
        o.classList.toggle("finished", n >= s.end);
        select('.task[data-k="' + s.k + '"]').classList.toggle("working", n >= s.start && n < s.end);
      }
    }
    select("#axis").style.setProperty("--now", G(n, Bt(f.time).max));
    m.frame = requestAnimationFrame(xt);
  }
  function Mt() {
    if (!m) return;
    const t = select("[data-act=pause]");
    m.paused
      ? ((m.paused = false),
        (m.start = performance.now() - m.elapsed),
        (t.innerHTML = b("pause", 17) + "暂停"),
        xt(performance.now()))
      : ((m.paused = true),
        (m.elapsed = performance.now() - m.start),
        cancelAnimationFrame(m.frame),
        (t.innerHTML = b("play", 17) + "继续"));
  }
  function Dt() {
    m && (cancelAnimationFrame(m.frame), (m = null), document.body.classList.remove("playing"));
  }
  function Gt() {
    var n;
    if (!m) return;
    Dt();
    const t = Et(f.time, T.time),
      e = (n = u.win[ft()]) == null ? undefined : n.time;
    (!e || f.time < e) &&
      (u.win[ft()] = {
        stars: t,
        time: f.time,
      });
    tt();
    kt();
    at();
    L(t === 3 ? "win" : "done");
    Qt(true);
  }
  function Jt(t) {
    return t.map((e, n) => j[n] + (e ? "用时 " + e + " 分钟" : "没有分到任务")).join("，");
  }
  function Qt(t) {
    const e = Et(f.time, T.time),
      n = e === 3,
      a = f.time - T.time,
      s = n ? "最短时间，挑战成功！" : "值日完成啦！",
      o = u.index === P.length - 1,
      i = n ? "你找到了最快的分工！" : "再省 " + a + " 分钟就能拿到 3 星。";
    if (
      (Y(
        s,
        '<div class="victory">' +
          F("cup") +
          Tt(e) +
          "<p>总用时 <b>" +
          f.time +
          "</b> 分钟</p><p>" +
          i +
          '</p></div><div class="calc">' +
          Jt(f.ends) +
          "。<br>最晚完成的同学决定总时间。</div>" +
          Ft(f) +
          '<div class="more">' +
          p("mine", "我的分工") +
          p("solution", "参考分工") +
          p("bonus", "加练一题") +
          "</div>",
        p("close", n ? "换个排法" : "再试一次", "outline") +
          p(o ? "map" : "next", (o ? "选择关卡" : "下一关") + b("arrow"), "primary"),
        "result",
      ),
      t && n && !matchMedia("(prefers-reduced-motion:reduce)").matches)
    )
      for (let l = 0; l < 24; l++) {
        const c = document.createElement("div");
        c.className = "confetti";
        c.style.background = ["#ffbe30", "#ff7389", "#28bd99", "#56a6ff"][l % 4];
        c.style.left = 10 + Math.random() * 80 + "vw";
        document.body.append(c);
        c.animate(
          [
            {
              transform: "translateY(0) rotate(0deg)",
            },
            {
              transform: "translateY(90vh) rotate(640deg)",
              opacity: 0,
            },
          ],
          {
            duration: 1200 + Math.random() * 950,
            delay: Math.random() * 450,
            fill: "both",
          },
        ).onfinish = () => c.remove();
      }
  }
  let Rt = null;
  function ie() {
    const t = f.ends,
      e = Math.min(...t),
      n = t.indexOf(e),
      a = Math.random() < 0.5 ? 3 : Math.max(4, f.time - e + 2),
      s = e + a,
      o = Math.max(...t.filter((c, x) => x !== n)),
      i = Math.max(o, s),
      l = Array.from(new Set([i, f.time + a, f.time, s, $(t) + a, i - 1, i + 2, i + 3])).slice(0, 4);
    for (let c = 3; c > 0; c--) {
      const x = Math.floor(Math.random() * (c + 1));
      [l[c], l[x]] = [l[x], l[c]];
    }
    Rt = {
      ans: i,
      low: e,
      more: a,
      end: s,
      rest: o,
      u: n,
    };
    Y(
      "加练一题",
      "<p>按照你刚才的分工，" +
        Jt(t) +
        '。</p><p class="challenge">' +
        j[n] +
        (e ? "完成后还要独自送材料" : "从一开始就去送材料") +
        "，实际要用 " +
        a +
        ' 分钟。其他人用时不变，全部做完要几分钟？</p><div class="options">' +
        l.map((c) => p("check", c + " 分钟", "", c)).join("") +
        '</div><p class="bonusMsg" role="status">先算送完材料的时间，再和其他同学比一比。</p>',
      p("result", "返回成绩", "outline") + p("close", "回到分工", "primary"),
    );
  }
  function oe(t) {
    const { ans: e, low: n, more: a, end: s, rest: o, u: i } = Rt,
      l = select('.options [data-v="' + t + '"]');
    !l ||
      l.disabled ||
      ((l.disabled = true),
      t === e
        ? (L("done"),
          l.classList.add("good"),
          (l.innerHTML = b("ok", 19) + t + " 分钟"),
          ct(".options button").forEach((c) => (c.disabled = true)),
          (select(".bonusMsg").textContent =
            "答对啦！" +
            j[i] +
            "用时 " +
            n +
            " ＋ " +
            a +
            " ＝ " +
            s +
            " 分钟。其他人最晚在第 " +
            o +
            " 分钟完成，所以总用时是 " +
            e +
            " 分钟。"))
        : (L("oops"),
          l.classList.add("bad"),
          (select(".bonusMsg").textContent =
            j[i] + "送完材料时是第 " + s + " 分钟。和 " + o + " 分钟比较，哪个时间更晚？")));
  }
  function re(t, e) {
    if (!(m && !["audio", "pause", "skip"].includes(t)))
      switch (t) {
        case "mode":
          +e !== u.fast &&
            (lt(u.index, +e),
            N(+e ? "高手模式，小红每项快 2 分钟。" : "标准模式，大家的速度相同。"),
            L("tap"));
          break;
        case "level":
          lt(+e, St);
          L("tap");
          break;
        case "next":
          lt(u.index + 1, u.fast);
          L("tap");
          break;
        case "mapMode":
          jt(+e);
          L("tap");
          break;
        case "map":
          jt();
          L("tap");
          break;
        case "audio":
          u.sound = !u.sound;
          B.pause();
          kt();
          tt();
          L("tap");
          N(u.sound ? "音效已开启" : "音效已关闭");
          break;
        case "help":
          ee();
          L("tap");
          break;
        case "close":
          st();
          break;
        case "task":
          te(+e);
          break;
        case "person":
          At(+e);
          break;
        case "block":
          w === -1 ? gt(+e) : At(f.by[+e].u);
          break;
        case "who":
          gt(V.k, +e);
          break;
        case "insert":
          pt(V.k, V.u, +e);
          break;
        case "drop": {
          const n = Ht(r, V.k);
          bt(
            A.map((a) => a.filter((s) => !n.has(s))),
            "back",
          );
          break;
        }
        case "give": {
          const [n, a] = e.split("-");
          pt(+a, +n);
          break;
        }
        case "undo":
          J.length && ((w = -1), (A = J.pop()), tt(), L("back"), at());
          break;
        case "reset":
          f.time && (bt(R(r.n), "back"), N("已清空，点撤销可恢复。"));
          break;
        case "hint":
          ne();
          L("tap");
          break;
        case "solution":
          se();
          break;
        case "bonus":
          ie();
          break;
        case "check":
          oe(+e);
          break;
        case "result":
          Qt(false);
          break;
        case "mine":
          Zt(f, "我的分工");
          break;
        case "run":
          ae();
          break;
        case "pause":
          Mt();
          break;
        case "skip":
          Gt();
          break;
      }
  }
  let Q = null;
  document.addEventListener("pointerdown", (t) => {
    if (!t.isPrimary || t.pointerType !== "touch") {
      Q = null;
      return;
    }
    const e = t.target.closest("button:enabled");
    Q = e
      ? {
          id: t.pointerId,
          b: e,
          x: t.clientX,
          y: t.clientY,
        }
      : null;
    nt = 0;
  });
  document.addEventListener("pointercancel", () => {
    Q = null;
  });
  document.addEventListener("pointerup", (t) => {
    const e = Q;
    !e ||
      e.id !== t.pointerId ||
      (v != null && v.active) ||
      Math.hypot(t.clientX - e.x, t.clientY - e.y) > 8 ||
      !e.b.contains(t.target) ||
      setTimeout(() => {
        Q !== e || !e.b.isConnected || ((Q = null), (nt = performance.now() + 260), e.b.click());
      }, 65);
  });
  document.addEventListener("click", (t) => {
    if (((Q = null), t.detail && performance.now() < nt)) return;
    if (t.target === E) {
      st();
      return;
    }
    const e = t.target.closest("button[data-act]");
    !e || e.disabled || (!E.hidden && !E.contains(e)) || re(e.dataset.act, e.dataset.v);
  });
  function Wt() {
    var t;
    ct(".over").forEach((e) => e.classList.remove("over"));
    (t = select(".insertLine")) == null || t.remove();
  }
  function it() {
    var t;
    v &&
      (v.active && (nt = performance.now() + 230),
      (t = select("#ghost")) == null || t.remove(),
      v.b.classList.remove("picked"),
      Wt(),
      (v = null));
  }
  function Nt(t, e) {
    var g;
    const n = (g = document.elementFromPoint(t, e)) == null ? undefined : g.closest("[data-row]");
    if (!n) return null;
    const a = +n.dataset.row,
      s = n.querySelector(".lane"),
      o = s.getBoundingClientRect(),
      i = Array.from(s.querySelectorAll(".block")).filter((d) => +d.dataset.k !== v.k),
      l = i.findIndex((d) => {
        const M = d.getBoundingClientRect();
        return t < M.x + M.width / 2;
      }),
      c = t < o.left || l === -1 ? i.length : l,
      x =
        c === i.length
          ? i.length
            ? i[i.length - 1].getBoundingClientRect().right - o.x
            : 0
          : i[c].getBoundingClientRect().x - o.x;
    return {
      u: a,
      index: c,
      row: n,
      lane: s,
      left: x,
    };
  }
  document.addEventListener("pointerdown", (t) => {
    if (!E.hidden || m || t.button !== 0 || v) return;
    nt = 0;
    const e = t.target.closest("[data-k]");
    !e ||
      (w >= 0 && e.classList.contains("block")) ||
      ((v = {
        id: t.pointerId,
        k: +e.dataset.k,
        b: e,
        x: t.clientX,
        y: t.clientY,
        active: false,
      }),
      e.setPointerCapture(t.pointerId));
  });
  document.addEventListener("pointermove", (t) => {
    if (!v || t.pointerId !== v.id) return;
    const e = t.clientX,
      n = t.clientY;
    if (!v.active) {
      if (Math.hypot(e - v.x, n - v.y) < 7) return;
      v.active = true;
      v.b.classList.add("picked");
      const s = document.createElement("div");
      s.id = "ghost";
      s.innerHTML = F("t" + v.k) + h[v.k];
      document.body.append(s);
    }
    select("#ghost").style.transform = "translate(" + (e - 45) + "px," + (n - 61) + "px) rotate(-4deg)";
    const a = Nt(e, n);
    Wt();
    a &&
      (a.row.classList.add("over"),
      a.lane.insertAdjacentHTML("beforeend", '<i class="insertLine" style="left:' + a.left + 'px"></i>'));
    n > innerHeight - 28 && window.scrollBy(0, 12);
    n < 26 && window.scrollBy(0, -12);
  });
  document.addEventListener("pointerup", (t) => {
    if (!v || v.id !== t.pointerId) return;
    const e = v,
      n = Nt(t.clientX, t.clientY);
    it();
    e.active &&
      n &&
      requestAnimationFrame(() => {
        e.b.isConnected && !m && E.hidden && pt(e.k, n.u, n.index);
      });
  });
  for (const t of ["lostpointercapture", "pointercancel"])
    document.addEventListener(t, (e) => {
      e.pointerId === (v == null ? undefined : v.id) && it();
    });
  document.addEventListener("keydown", (t) => {
    if (
      (t.key === "Escape" && (E.hidden ? (m ? Mt() : w >= 0 && ((w = -1), at())) : st()),
      !E.hidden && t.key === "Tab")
    ) {
      const e = Array.from(dt.querySelectorAll("button:enabled")),
        n = e[0],
        a = e[e.length - 1];
      document.activeElement === (t.shiftKey ? n : a) && (t.preventDefault(), (t.shiftKey ? a : n).focus());
    }
  });
  window.addEventListener("blur", it);
  window.addEventListener("resize", () => (_ == null ? undefined : _()));
  document.addEventListener("visibilitychange", () => {
    document.hidden && (m && !m.paused && Mt(), B.pause(), it());
  });
  lt(u.index, u.fast);
})();
