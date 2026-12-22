(() => {
  const [O, xe] = [
      [
        [
          "苹果溪谷",
          "1–2 年级",
          "bunny",
          "小白兔",
          ["看图加法", "看图减法", "比大小", "凑十法", "退位减法", "百以内加减"],
        ],
        [
          "松果林地",
          "2–3 年级",
          "squirrel",
          "小松鼠",
          ["看图乘法", "乘法口诀", "平均分", "口诀求商", "找乘数", "松鼠分果"],
        ],
        [
          "花鹿山坡",
          "3–4 年级",
          "deer",
          "小花鹿",
          ["加减规律", "翻倍规律", "先乘后加", "括号运算", "长方形周长", "长方形面积"],
        ],
        [
          "智慧树屋",
          "5–6 年级",
          "owl",
          "小猫头鹰",
          ["小数加减", "小数乘法", "同分母分数", "分数比大小", "百分数", "购物折扣"],
        ],
      ],
      {
        wide: "76d9aac7dc1d",
        tall: "b4be8d4c2602",
        logo: "c19b88539f09",
        fox: "72111db4b135",
        leap: "1071d74ec6ee",
        flag: "0ad9a4b77abe",
        stone: "8ec6e1ccb9c6",
        grass: "1ae252185fc1",
        star: "dbdd21a61cdc",
        apple: "bc6e6070b96e",
        acorn: "e05672d18eaa",
        shroom: "388fa5cacbc1",
        carrot: "1966940f2b4d",
        map: "7872953f2f32",
        bulb: "dc0bc3e4bffa",
        book: "b6764b83f1db",
        cup: "dfd192074c00",
        bunny: "335a8ae998f1",
        squirrel: "c868e1df8dde",
        deer: "d7ec223d15ff",
        owl: "cc7177901ab8",
      },
    ],
    select = (t) => document.querySelector(t),
    te = (t) => Array.from(document.querySelectorAll(t)),
    C = (t, n) => {
      select(t).innerHTML = n;
    },
    ce = (t, n = false) => {
      var e;
      return (
        ((e = document.getElementById("inline-" + t)) == null ? undefined : e.textContent) ||
        (n ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    p = (t, n = "") => '<img alt="" draggable="false" class="' + n + '" src="' + ce(xe[t]) + '">',
    ke = {
      sound: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<path d="M7 7a5 5 0 0 1 10 0c0 4-5 4-5 8M12 20h.1" stroke-width="3.4"/>',
      close: '<path d="M6 6l12 12M18 6 6 18" stroke-width="3"/>',
      ok: '<path d="M4 12l5 5 11-11" stroke-width="3"/>',
      next: '<path d="M4 12h16M13 5l7 7-7 7" stroke-width="3"/>',
      back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
      redo: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
      leaf: '<path fill="currentColor" d="M5 17C1 7 12 5 21 3c0 10-3 18-13 16l9-11Z"/><path d="m3 21 11-10"/>',
      star: '<path d="M10.6 3q1.4-2.8 2.8 0l2.6 4.9 5.2.8q2.3.4.4 2.4L18 15l.9 5q.2 2.5-2.4 1.2L12 19l-4.5 2.2Q5 22.4 5 20l1-5-3.6-3.9Q.5 9 2.8 8.7L8 7.9Z" stroke-width="1.8"/>',
    },
    M = (t, n = 22) =>
      '<svg width="' +
      n +
      '" height="' +
      n +
      '" viewBox="0 0 24 24" aria-hidden="true" stroke-width="2.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
      ke[t] +
      "</svg>",
    E = (t) => ' aria-label="' + t + '"',
    d = (t, n, e = "", s = "", o = "") =>
      '<button type="button" class="' +
      e +
      '" data-act="' +
      t +
      '" data-v="' +
      s +
      '" ' +
      o +
      ">" +
      n +
      "</button>",
    S = (t) => String(t).replace(/[&<>"']/g, (n) => "&#" + n.charCodeAt(0) + ";"),
    se = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    le = "woodland.river.math.1",
    H = select("#shade"),
    Q = select("#dialog"),
    j = select("#sound");
  let a = {
    index: 0,
    sessions: {},
    best: {},
    errors: [],
    sound: true,
  };
  try {
    const t = JSON.parse(localStorage.getItem(le));
    t != null &&
      t.sessions &&
      t.best &&
      Array.isArray(t.errors) &&
      Number.isInteger(t.index) &&
      t.index >= 0 &&
      t.index < 24 &&
      (a = t);
  } catch {}
  let b = null,
    Me = 0,
    Z,
    D = null,
    T = 0;
  const x = () => b || a.sessions[a.index],
    z = () => x().qs[x().i],
    ne = (t) => Math.floor(t / 6),
    de = (t) => O[ne(t)][4][t % 6],
    P = () => Object.values(a.best).reduce((t, n) => t + n, 0),
    V = (t) => L(6).filter((n) => a.best[t * 6 + n] !== undefined).length,
    ue = (t) => t.earned.filter(Boolean).length,
    q = (t) => t.right && t.i === t.qs.length - 1,
    K = (t) => [t.eq, t.ask, t.diagram, t.scene].join("|");
  function R() {
    try {
      localStorage.setItem(le, JSON.stringify(a));
    } catch {}
  }
  function F(t) {
    var n;
    if (a.sound)
      try {
        const e = ce(t, true);
        j.pause();
        j.volume = 0.58;
        j.getAttribute("src") === e && j.readyState ? (j.currentTime = 0) : (j.src = e);
        (n = j.play()) == null || n.catch(() => {});
      } catch {}
  }
  function I(t, n, e = "", s = "") {
    H.hidden && (Z = document.activeElement);
    H.hidden = false;
    document.body.classList.add("locked");
    Q.className = s;
    Q.innerHTML =
      '<div class="dhead"><h2 id="heading">' +
      t +
      "</h2>" +
      d("close", M("close"), "close", "", E("关闭")) +
      '</div><div class="pages">' +
      n +
      "</div>" +
      (e ? '<div class="actions">' + e + "</div>" : "");
    select(".close").focus({
      preventScroll: true,
    });
  }
  function X() {
    H.hidden ||
      ((H.hidden = true),
      (Q.innerHTML = ""),
      document.body.classList.remove("locked"),
      Z != null &&
        Z.isConnected &&
        Z.focus({
          preventScroll: true,
        }));
  }
  const L = (t) =>
      Array.from(
        {
          length: t,
        },
        (n, e) => e,
      ),
    c = (t, n) => t + Math.floor(Math.random() * (n - t + 1));
  function U(t) {
    const n = t.slice();
    for (let e = n.length - 1; e > 0; e--) {
      const s = c(0, e);
      [n[e], n[s]] = [n[s], n[e]];
    }
    return n;
  }
  const we = (t) => t[c(0, t.length - 1)];
  function f(t, n, e, s, o = {}) {
    const { step: r = 1, choices: i = [], scene: l = null, ask: h = "", unit: g = "", diagram: w = null } = o,
      m = String(n);
    let k;
    if (["＞", "＜", "＝"].includes(m)) k = ["＜", "＝", "＞"];
    else {
      const v = Number(n),
        N = U([1, -1, 2, -2]).map((u) => +(v + u * r).toFixed(2)),
        A = [
          ...new Set(
            [...i, ...N, v + 3 * r]
              .filter((u) => u >= 0 && u !== v)
              .map((u) => String(+u.toFixed(2)))
              .filter((u) => u !== m),
          ),
        ];
      k = U([m, ...A.slice(0, 2)]);
    }
    return {
      eq: t,
      ans: m,
      opts: k,
      tip: e,
      explain: s,
      scene: l,
      ask: h,
      unit: g,
      diagram: w,
    };
  }
  const W = (t, n) => (t === n ? "＝" : t < n ? "＜" : "＞"),
    J = (t, n, e) => (e === "+" ? t + n : t - n);
  function Se(t, n = false) {
    let e = c(2, 9),
      s = c(2, 9),
      o = we(["+", "−"]),
      r = c(2, 8);
    if (t === 0)
      return (
        (e = n ? 3 : c(1, 5)),
        (s = n ? 2 : c(1, 5)),
        f(
          e + " + " + s + " = ?",
          e + s,
          "点一下每个苹果，从左到右数一数。",
          "从 " + e + " 接着数 " + s + " 下，得到 " + (e + s) + "。",
          {
            scene: ["apple", e, s, "+"],
          },
        )
      );
    if (t === 1)
      return (
        (e = c(4, 9)),
        (s = c(1, e - 1)),
        f(
          e + " − " + s + " = ?",
          e - s,
          "划线的蘑菇被摘走了，数数剩下几个。",
          e + " 个蘑菇摘走 " + s + " 个，还剩 " + (e - s) + " 个。",
          {
            scene: ["shroom", e - s, s, "−"],
          },
        )
      );
    if (t === 2)
      return (
        (e = c(1, 5)),
        (s = c(1, 5)),
        f(
          e + " ? " + s,
          W(e, s),
          "开口朝着大的数。两边一样多，就用等号。",
          e === s
            ? "两边各有 " + e + " 根胡萝卜。"
            : (e > s ? "左边" : "右边") + "多了 " + Math.abs(e - s) + " 根胡萝卜。",
          {
            scene: ["carrot", e, s, "?"],
          },
        )
      );
    if (t === 3)
      return (
        (e = c(6, 9)),
        (s = c(11 - e, 9)),
        f(
          e + " + " + s + " = ?",
          e + s,
          "从 " + s + " 里拿出 " + (10 - e) + " 给 " + e + "，先凑成 10。",
          e + " + " + (10 - e) + " = 10，再算 10 + " + (e + s - 10) + " = " + (e + s) + "。",
          {
            ask: "先凑成 10，再相加",
          },
        )
      );
    if (t === 4)
      return (
        (e = c(11, 18)),
        (s = c(e - 9, 9)),
        f(
          e + " − " + s + " = ?",
          e - s,
          "把 " + e + " 拆成 10 和 " + (e - 10) + "，先算 10 − " + s + "。",
          "10 − " + s + " = " + (10 - s) + "，再加 " + (e - 10) + " 得 " + (e - s) + "。",
          {
            ask: "十几减几",
          },
        )
      );
    if (t === 5) {
      e = c(20, 86);
      s = c(10, Math.min(99 - e, e - 1));
      const i = J(e, s, o),
        l = s - (s % 10);
      return f(
        e + " " + o + " " + s + " = ?",
        i,
        "把 " + s + " 拆成 " + l + " 和 " + (s % 10) + "，先算整十数。",
        e +
          " " +
          o +
          " " +
          l +
          " = " +
          J(e, l, o) +
          "，再" +
          (o === "+" ? "加" : "减") +
          " " +
          (s % 10) +
          " 得 " +
          i +
          "。",
        {
          ask: "百以内加减法",
          choices: [i + 10, i - 1],
        },
      );
    }
    if (t === 6 || t === 7)
      return (
        t === 6 && ((e = c(2, 5)), (s = c(2, 3))),
        f(
          e + " × " + s + " = ?",
          e * s,
          "有 " + s + " 个 " + e + "，可以把 " + e + " 连加 " + s + " 次。",
          s <= 5
            ? Array(s).fill(e).join(" + ") + " = " + e * s + "。"
            : e + " × " + (s - 1) + " + " + e + " = " + e * s + "。",
          {
            scene: t === 6 ? ["acorn", e, s, "×"] : null,
            ask: t === 6 ? "" : "想一想乘法口诀",
            choices: U([e + s, e * s - s, e * s + e]),
          },
        )
      );
    if (t === 8 || t === 9)
      return (
        t === 8 && ((e = c(2, 5)), (s = c(2, 3))),
        f(
          e * s + " ÷ " + s + " = ?",
          e,
          "想一想，哪个数乘 " + s + " 等于 " + e * s + "？",
          e + " × " + s + " = " + e * s + "，所以商是 " + e + "。",
          {
            scene: t === 8 ? ["acorn", e, s, "÷"] : null,
            ask: t === 8 ? "" : "用乘法口诀求商",
          },
        )
      );
    if (t === 10)
      return f(
        "? × " + s + " = " + e * s,
        e,
        "用积除以已经知道的乘数。",
        e * s + " ÷ " + s + " = " + e + "，再代回去验算。",
        {
          ask: "找一找藏起来的乘数",
        },
      );
    if (t === 11) {
      s = c(2, 7);
      r = c(2, 9 - s);
      const i = s + r;
      return f(
        "每只分到 ? 颗",
        i,
        "先算松果总数，再除以松鼠的只数。",
        "先算 " + e * s + " + " + e * r + " = " + e * i + "（颗），再算 " + e * i + " ÷ " + e + " = " + i + "（颗）。",
        {
          ask: "两篮松果分别有 " + e * s + " 颗和 " + e * r + " 颗，平均分给 " + e + " 只松鼠。",
          choices: [i - 1, s],
        },
      );
    }
    if (t === 12 || t === 13) {
      let i = t === 12 ? L(5).map((m) => e + s * m) : L(5).map((m) => e * [1, 2, 4, 8, 16][m]);
      t === 12 && c(0, 1) && i.reverse();
      const l = c(2, 4),
        h = i[l],
        g = i[1] - i[0],
        w = t === 13 ? "乘 2" : g > 0 ? "加 " + g : "减 " + -g;
      i[l] = "?";
      return f(
        i.join("，"),
        h,
        "比较相邻两个数，看看每次都" + (t === 12 ? "加或减几。" : "乘了几。"),
        "每次都" + w + "，所以这里填 " + h + "。",
        {
          ask: "找规律，填一填",
          step: t === 13 ? 2 : 1,
        },
      );
    }
    if (t === 14)
      return f(
        e + " + " + s + " × " + r + " = ?",
        e + s * r,
        "先乘除，后加减。先算 " + s + " × " + r + "。",
        s + " × " + r + " = " + s * r + "，再加 " + e + " 得 " + (e + s * r) + "。",
        {
          ask: "注意运算顺序",
          choices: [(e + s) * r, e + s * r + 1],
        },
      );
    if (t === 15)
      return f(
        "(" + e + " + " + s + ") × " + r + " = ?",
        (e + s) * r,
        "先算小括号里的加法，再乘 " + r + "。",
        e + " + " + s + " = " + (e + s) + "，再乘 " + r + " 得 " + (e + s) * r + "。",
        {
          ask: "先算哪一步？",
          choices: [e + s * r, (e + s) * r - r],
        },
      );
    if (t === 16 || t === 17) {
      s = c(2, 7);
      e = c(s + 1, 12);
      const i = t === 16,
        l = i ? 2 * (e + s) : e * s;
      return f(
        (i ? "周长" : "面积") + " = ? " + (i ? "米" : "平方米"),
        l,
        i ? "周长是四条边的长度之和。" : "一排有几个 1 平方米？一共有几排？",
        i ? "（" + e + " + " + s + "）× 2 = " + l + "（米）" : e + " × " + s + " = " + l + "（平方米）",
        {
          diagram: [e, s],
          choices: [e + s, i ? e * s : 2 * (e + s)],
        },
      );
    }
    if (t === 18) {
      e = c(35, 85);
      s = c(11, e - 1);
      const i = J(e, s, o);
      return f(
        e / 10 + " " + o + " " + s / 10 + " = ?",
        i / 10,
        "把小数点对齐，再按位计算。",
        "先算 " + e + " " + o + " " + s + " = " + i + "，再除以 10。",
        {
          ask: "小数加减法",
          step: 0.1,
          choices: [(i + 1) / 10, (i + 10) / 10],
        },
      );
    }
    if (t === 19)
      return (
        (e = c(11, 39)),
        f(
          e / 10 + " × " + s / 10 + " = ?",
          (e * s) / 100,
          "先按整数相乘，再看两个因数一共有几位小数。",
          e + " × " + s + " = " + e * s + "，积的小数点左移两位。",
          {
            ask: "小数乘法",
            step: 0.1,
            choices: [(e * s) / 10, (e * s + 1) / 100],
          },
        )
      );
    if (t === 20)
      return (
        (r = c(5, 12)),
        (e = c(2, r - 2)),
        (s = c(1, o === "+" ? r - e - 1 : e - 1)),
        f(
          e + "/" + r + " " + o + " " + s + "/" + r + " = ?/" + r,
          J(e, s, o),
          "分母不变，只把分子相加或相减。",
          "分子是 " + e + " " + o + " " + s + " = " + J(e, s, o) + "，分母仍是 " + r + "。",
          {
            ask: "分子应该填几？",
          },
        )
      );
    if (t === 21) {
      const i = c(2, 8);
      e = c(1, i - 1);
      s = c(1, r - 1);
      return f(
        e + "/" + i + " ? " + s + "/" + r,
        W(e * r, s * i),
        "两个分数都化成分母为 " + i * r + " 的分数，再比较分子。",
        "通分后，" + e * r + "/" + i * r + " " + W(e * r, s * i) + " " + s * i + "/" + i * r + "。",
        {
          ask: "分数比大小",
        },
      );
    }
    return t === 22
      ? ((e = c(2, 15) * 10),
        (s = c(1, 9) * 10),
        f(
          e + " 的 " + s + "% 是 ?",
          (e * s) / 100,
          "把 " + s + "% 化成小数，再用 " + e + " 乘这个小数。",
          e + " × " + s / 100 + " = " + (e * s) / 100 + "。",
          {
            ask: "求一个数的百分之几",
            step: e / 10,
          },
        ))
      : ((e = c(2, 20) * 10),
        (s = c(5, 9)),
        f(
          "现价 ? 元",
          (e * s) / 10,
          s + " 折就是按原价的 " + s * 10 + "% 付款。",
          e + " × " + s / 10 + " = " + (e * s) / 10 + "（元）",
          {
            ask: "森林商店的背包原价 " + e + " 元，现在打 " + s + " 折。",
            choices: [e - (e * s) / 10, e],
          },
        ));
  }
  function Ce(t, n = false) {
    const e = [];
    for (let s = 0; s < 5; s++) {
      let o;
      for (
        let r = 0;
        r < 120 &&
        ((o = Se(t, n && s === 0)),
        !!e.some((i) => i.eq === o.eq && i.ask === o.ask && String(i.diagram) === String(o.diagram)));
        r++
      );
      n && s === 0 && t === 0 && (o.opts = ["4", "5", "6"]);
      e.push(o);
    }
    return e;
  }
  function fe(t) {
    return {
      qs: t,
      i: 0,
      earned: [],
      wrong: [],
      right: false,
    };
  }
  function B(t, n = false) {
    const e = !a.sessions[0] && t === 0;
    b = null;
    a.index = t;
    (n || !x()) && (a.sessions[t] = fe(Ce(t, e)));
    X();
    oe();
    R();
  }
  function re() {
    C(
      "#score",
      d(
        "map",
        p("star") + "<b>" + P() + "</b><small>/ 120</small>",
        "total",
        "",
        E("已得 " + P() + " 颗星，打开关卡地图"),
      ),
    );
    C(
      "#settings",
      d(
        "sound",
        M(a.sound ? "sound" : "mute", 26),
        "round",
        "",
        E(a.sound ? "关闭音效" : "打开音效") + ' aria-pressed="' + a.sound + '"',
      ) + d("help", M("help", 24), "round", "", E("玩法说明")),
    );
  }
  function pe() {
    const t = x(),
      n = t.qs.length,
      e = b ? "错题重练" : "第 " + (a.index + 1) + " 关",
      s = L(n)
        .map(
          (o) =>
            '<span class="mark ' +
            (t.earned[o] === true ? "lit" : t.earned[o] === false ? "passed" : o === t.i ? "here" : "") +
            '">' +
            (t.earned[o] ? p("star") : t.earned[o] === false ? M("ok") : M("star")) +
            "</span>",
        )
        .join("");
    C(
      "#info",
      '<div class="level"><b>' +
        e +
        "</b>" +
        (b ? "" : de(a.index)) +
        '</div><div class="track"><strong>' +
        (t.i + 1) +
        " / " +
        n +
        '</strong><span class="marks">' +
        s +
        "</span></div>",
    );
  }
  const Ne = {
    apple: "苹果",
    shroom: "蘑菇",
    carrot: "胡萝卜",
    acorn: "橡果",
  };
  function je([t, n, e, s]) {
    let o = 0;
    const r = (h = false) =>
        h
          ? '<span class="fruit gone">' + p(t) + "</span>"
          : d("count", p(t) + "<i></i>", "fruit", o++, E("数一数" + Ne[t]) + ' aria-pressed="false"'),
      i = (h, g = false) =>
        L(h)
          .map(() => r(g))
          .join("");
    return s === "×" || s === "÷"
      ? '<div class="picture packs">' +
          L(e)
            .map(() => '<div class="pack">' + i(n) + "</div>")
            .join("") +
          "</div>"
      : '<div class="picture" style="--count:' +
          Math.max(n + e + 1, 6) +
          '"><div class="pair">' +
          i(n) +
          "</div>" +
          (s === "−" ? "" : "<b>" + (s === "?" && x().right ? S(z().ans) : s) + "</b>") +
          '<div class="pair">' +
          i(e, s === "−") +
          "</div></div>";
  }
  function qe([t, n]) {
    return (
      '<div class="geo" aria-label="长 ' +
      t +
      " 米，宽 " +
      n +
      ' 米"><div class="rect" style="aspect-ratio:' +
      t +
      "/" +
      n +
      '"><b>' +
      t +
      " 米</b><i>" +
      n +
      " 米</i></div></div>"
    );
  }
  function he() {
    const t = z(),
      n = x(),
      e = t.eq.replaceAll(" ", "").length,
      s = t.scene
        ? je(t.scene)
        : t.diagram
          ? qe(t.diagram)
          : '<div class="ask">' + S(t.ask).replace("，", "，<br>") + "</div>",
      o = S(t.eq).replace("?", n.right ? '<em class="solved">' + S(t.ans) + "</em>" : "<em>?</em>");
    C(
      "#question",
      s +
        '<div class="formula ' +
        (e > 10 ? "wide" : /[\u4e00-\u9fff]/.test(t.eq) ? "words" : e >= 8 ? "medium" : "") +
        '">' +
        o +
        "</div>",
    );
    me();
    n.right && te(".fruit").forEach((r) => (r.disabled = true));
  }
  function me() {
    const t = select(".formula");
    if (!t) return;
    t.style.fontSize = "";
    const n = select("#question").clientWidth - 10,
      e = t.scrollWidth;
    e > n && (t.style.fontSize = ((parseFloat(getComputedStyle(t).fontSize) * n) / e) * 0.98 + "px");
  }
  window.addEventListener("resize", me);
  function Ae(t) {
    if (x().right) return;
    const n = te(".fruit.on");
    t.classList.contains("on")
      ? (t.classList.remove("on"),
        t.setAttribute("aria-pressed", "false"),
        n
          .filter((e) => e !== t)
          .sort((e, s) => e.textContent - s.textContent)
          .forEach((e, s) => (e.querySelector("i").textContent = s + 1)),
        (t.querySelector("i").textContent = ""))
      : (t.classList.add("on"),
        t.setAttribute("aria-pressed", "true"),
        (t.querySelector("i").textContent = n.length + 1));
    F("count");
  }
  function G() {
    const t = x(),
      n = z();
    C(
      "#stones",
      n.opts
        .map((e, s) => {
          const o = t.wrong.includes(e),
            r = t.right && e === n.ans;
          return d(
            "answer",
            p("stone") + "<span>" + S(e) + "</span>" + (r || o ? "<i>" + M(r ? "ok" : "close") + "</i>" : ""),
            "rock pos" + s + (o ? " miss" : r ? " hit" : "") + (e.length >= 4 ? " slim" : ""),
            s,
            E("答案 " + S(e)) + (t.right || o ? " disabled" : ""),
          );
        })
        .join(""),
    );
  }
  function Y() {
    const t = x(),
      n = z();
    let e;
    if (t.right) e = n.explain;
    else if (t.wrong.length) {
      const s = Number(n.ans),
        o = Number(t.wrong[t.wrong.length - 1]);
      e = Number.isFinite(s) ? (s > o ? "小了点，再选一次！" : "大了点，再选一次！") : "再比一比，试试看！";
    } else e = b ? "再试一次，你可以的！" : "点石头，帮我过河！";
    C(
      "#line",
      '<div class="bubble ' + (t.right ? "correct" : t.wrong.length ? "oops" : "") + '">' + S(e) + "</div>",
    );
  }
  function $() {
    const t = x(),
      n = b ? d("leave", M("back") + "返回闯关", "bar") : d("map", p("map") + "关卡地图", "bar"),
      e = t.right
        ? d(q(t) ? "result" : "next", (q(t) ? "看成绩" : "下一题") + M("next"), "bar go")
        : d("hint", p("bulb") + "提示", "bar hint"),
      s = d("book", p("book") + "错题本" + (a.errors.length ? "<i>" + a.errors.length + "</i>" : ""), "bar");
    C("#tools", n + e + s);
  }
  function _() {
    D && (D.cancel(), (D = null));
    select("#fox").classList.remove("hopping");
    select("#fox").classList.toggle("won", x().right);
  }
  function oe() {
    T++;
    _();
    re();
    pe();
    he();
    Y();
    G();
    $();
  }
  function ee(t, n = 12) {
    if (se() || !t.animate) return;
    const e = t.getBoundingClientRect();
    for (let s = 0; s < n; s++) {
      const o = document.createElement("span");
      o.className = "spark";
      o.style.left = e.left + e.width / 2 + "px";
      o.style.top = e.top + e.height * 0.4 + "px";
      o.style.background = ["#fff7aa", "#ffe040", "#fff", "#ffb332"][s % 4];
      document.body.append(o);
      const r = (s * Math.PI * 2) / n,
        i = c(44, 120);
      o.animate(
        [
          {
            transform: "scale(.3)",
          },
          {
            opacity: 1,
            offset: 0.42,
          },
          {
            transform:
              "translate(" +
              Math.round(Math.cos(r) * i) +
              "px," +
              Math.round(Math.sin(r) * i - 38) +
              "px) scale(.6) rotate(120deg)",
            opacity: 0,
          },
        ],
        {
          duration: c(450, 850),
          delay: c(0, 55),
          fill: "both",
          easing: "ease-out",
        },
      ).onfinish = () => o.remove();
    }
  }
  function He(t) {
    const n = select("#fox"),
      e = select(".pos" + t),
      s = select(".goal");
    if (se() || !n.animate) {
      _();
      return;
    }
    const o = T,
      r = n.getBoundingClientRect(),
      i = e.getBoundingClientRect(),
      l = s.getBoundingClientRect(),
      h = i.left + i.width * 0.5 - r.left - r.width * 0.5,
      g = i.top + i.height * 0.21 - r.bottom,
      w = l.left + l.width * 0.28 - r.left - r.width * 0.5,
      m = l.bottom - l.height * 0.12 - r.bottom,
      k = Math.min(r.height, 90),
      v = L(37).map((N) => {
        const A = N > 18,
          u = A ? (N - 18) / 18 : N / 18,
          be = A ? h + (w - h) * u : h * u,
          ve = A ? g + (m - g) * u : g * u,
          ye = A ? 0.83 - 0.14 * u : 1 - 0.17 * u;
        return {
          transform:
            "translate(" +
            be +
            "px," +
            (ve - k * 4 * u * (1 - u)) +
            "px) scale(" +
            ye +
            ") rotate(" +
            (-9 + 18 * u) +
            "deg)",
        };
      });
    n.classList.add("hopping");
    D = n.animate(v, {
      duration: 990,
      fill: "both",
    });
    window.setTimeout(() => {
      o === T && ee(e);
    }, 490);
    D.onfinish = () => {
      o === T && (_(), ee(s, 7));
    };
  }
  function ge(t) {
    var r;
    const n = x(),
      e = z(),
      s = e.opts[t];
    if (n.right || n.wrong.includes(s) || s === undefined) return;
    if (s !== e.ans) {
      if (!n.wrong.length && !b) {
        const l = K(e);
        a.errors = a.errors.filter((h) => K(h.q) !== l);
        a.errors.unshift({
          q: e,
          k: a.index,
        });
      }
      n.wrong.push(s);
      F("splash");
      G();
      Y();
      $();
      R();
      const i = select(".pos" + t);
      se() ||
        (r = i.animate) == null ||
        r.call(
          i,
          [0, -7, 7, -4, 4, 0].map((l) => ({
            transform: "translateX(" + l + "px)",
          })),
          {
            duration: 290,
          },
        );
      return;
    }
    const o = !n.wrong.length;
    n.right = true;
    n.earned.push(o);
    b
      ? o && (a.errors = a.errors.filter((i) => K(i.q) !== K(e)))
      : q(n) && (a.best[a.index] = Math.max(ue(n), a.best[a.index] || 0));
    F(q(n) ? "star" : "hop");
    R();
    re();
    pe();
    he();
    G();
    Y();
    $();
    He(t);
  }
  function Fe() {
    const t = x();
    !t.right || q(t) || ((t.right = false), t.i++, (t.wrong = []), F("tap"), R(), oe());
  }
  function Le() {
    I(
      "小狐狸过河",
      '<div class="hello">' +
        p("leap") +
        "<strong>选对石头，跳过小河！</strong></div><h3>看一看，点一点</h3><p>读黑板上的题，点写着正确答案的石头。看图题里，点一下果子就能给它编号，再点一次可以取消。</p><h3>答错也没关系</h3><p>你可以换一块石头再试，也能点“提示”看解题方法。错题会自动存进错题本，重练时一次答对就会移出。</p><h3>点亮森林地图</h3><p>每关 5 题，一次答对得 1 颗星。答完一关后，最好成绩计入总星数。每片林区完成 6 关，就能收集一位动物伙伴。</p><p>可以自由选关。练习进度和错题保存在当前浏览器中。</p>",
      d("close", "我知道了", "primary"),
    );
  }
  function Ee() {
    const t = z();
    I(
      "小狐狸提示",
      '<div class="coach">' +
        p("fox") +
        "<p>" +
        S(t.tip) +
        '</p></div><div class="example">' +
        S(t.eq) +
        "</div>",
      d("close", "我来试试", "primary"),
    );
  }
  function ie(t = ne(a.index)) {
    Me = t;
    const [n, e, s, o, r] = O[t],
      i = V(t),
      l = O.map(([w, m, k], v) =>
        d(
          "tab",
          p(k) + "<span>" + w + "</span><small>" + m + "</small>",
          "tab" + (V(v) === 6 ? " collected" : ""),
          v,
          'aria-pressed="' + (v === t) + '"',
        ),
      ).join(""),
      h = r
        .map((w, m) => {
          const k = t * 6 + m,
            v = a.best[k],
            N = a.sessions[k],
            A = k === a.index && !b,
            u = N && !q(N) ? "第 " + (N.i + 1) + " 题" : v !== undefined ? "已完成" : "开始";
          return d(
            "level",
            "<i>" +
              (k + 1) +
              "</i><div><strong>" +
              w +
              "</strong><small>" +
              u +
              "</small></div>" +
              (v !== undefined ? "<b>" + p("star") + v + "</b>" : M("next", 17)),
            "node" + (A ? " current" : "") + (v !== undefined ? " finished" : ""),
            k,
          );
        })
        .join(""),
      g =
        '<div class="tabs">' +
        l +
        '</div><div class="chapter"><strong>' +
        n +
        "</strong><span>完成 " +
        i +
        ' / 6 关</span></div><div class="nodes">' +
        h +
        '</div><div class="reward">' +
        p(i === 6 ? "cup" : s) +
        "<span>" +
        (i === 6 ? "你收集到了" + o + "！" : "再完成 " + (6 - i) + " 关，收集" + o + "！") +
        "</span><b>" +
        p("star") +
        P() +
        " / 120</b></div>";
    I("关卡地图", g, d("close", "继续游戏", "primary"), "atlas");
  }
  function ze() {
    const t = a.errors.length,
      n = a.errors
        .map(({ k: s, q: o }, r) =>
          d(
            "single",
            "<div><small>第 " +
              (s + 1) +
              " 关 · " +
              de(s) +
              "</small><strong>" +
              S(o.eq) +
              "</strong>" +
              (o.diagram || o.ask.length > 9
                ? "<span>" + S(o.diagram ? o.diagram.join(" 米 × ") + " 米" : o.ask) + "</span>"
                : "") +
              "</div><b>重练 " +
              M("next", 16) +
              "</b>",
            "entry",
            r,
          ),
        )
        .join(""),
      e = t
        ? "<p>重练时一次答对，这道题就会移出错题本。</p>" + n
        : '<div class="empty">' +
          p("book") +
          "<h3>错题本里还没有题目</h3><p>闯关时答错的题会自动记在这里。</p></div>";
    I(
      "错题本" + (t ? "（" + t + "）" : ""),
      e,
      t ? d("practice", "重练 " + Math.min(t, 5) + " 题", "primary") : d("close", "继续游戏", "primary"),
    );
  }
  function ae(t) {
    const n = t === undefined ? a.errors.slice(0, 5).map((e) => e.q) : [a.errors[t].q];
    b = fe(
      n.map((e) => ({
        ...e,
        opts: isNaN(Number(e.ans)) ? e.opts : U(e.opts),
      })),
    );
    X();
    oe();
  }
  function Je() {
    const t = x(),
      n = ue(t),
      e = a.index;
    if (!q(t)) return;
    const s = Object.keys(a.best).length === 24,
      o = ne(e),
      r = !b && V(o) === 6,
      i = b ? "leap" : s ? "cup" : r ? O[o][2] : n === 5 ? "cup" : "leap",
      l = b ? "重练完成" : s ? "森林探险全部完成！" : "第 " + (e + 1) + " 关完成！",
      h = b
        ? "这次移出了 " + n + " 道错题。"
        : r
          ? "收集到伙伴" + O[o][3] + "！"
          : "本关最高纪录为 " + a.best[e] + " 颗星。",
      g =
        '<div class="summary">' +
        p(i) +
        "<h3>一次答对 " +
        n +
        " / " +
        t.qs.length +
        " 题</h3><div>" +
        t.earned.map((m) => (m ? p("star") : M("star", 30))).join("") +
        "</div><p>" +
        h +
        "</p></div>",
      w = b
        ? d("leave", "返回闯关", "primary") + (a.errors.length ? d("book", "继续重练", "simple") : "")
        : d("retry", M("redo", 19) + "再玩一次", "simple") +
          d(
            e === 23 || s ? "map" : "advance",
            e === 23 || s ? "关卡地图" : "下一关 " + M("next", 18),
            "primary",
          );
    I(l, g, w, "finish");
    F("win");
    ee(select(".summary img"), 23);
  }
  function Ze(t, n, e) {
    switch ((["answer", "sound", "count", "hint", "result", "next", "close"].includes(t) || F("tap"), t)) {
      case "next":
        Fe();
        break;
      case "level":
        B(n, a.sessions[n] && q(a.sessions[n]));
        break;
      case "advance":
        B((a.index + 1) % 24, !!a.sessions[(a.index + 1) % 24] && q(a.sessions[(a.index + 1) % 24]));
        break;
      case "retry":
        B(a.index, true);
        break;
      case "leave":
        B(a.index);
        break;
      case "answer":
        ge(n);
        break;
      case "count":
        Ae(e);
        break;
      case "map":
        ie();
        break;
      case "tab":
        ie(n);
        break;
      case "book":
        ze();
        break;
      case "hint":
        F("hint");
        Ee();
        break;
      case "help":
        Le();
        break;
      case "practice":
        ae();
        break;
      case "single":
        ae(n);
        break;
      case "result":
        Je();
        break;
      case "close":
        X();
        break;
      case "sound":
        a.sound = !a.sound;
        R();
        j.pause();
        re();
        F("tap");
        break;
    }
  }
  document.addEventListener("click", (t) => {
    if (t.target === H) {
      X();
      return;
    }
    const n = t.target.closest("button[data-act]");
    !n || n.disabled || (!H.hidden && !H.contains(n)) || Ze(n.dataset.act, +n.dataset.v, n);
  });
  document.addEventListener("keydown", (t) => {
    if (H.hidden)
      !t.repeat && !t.ctrlKey && !t.metaKey && !t.altKey && ["1", "2", "3"].includes(t.key) && ge(+t.key - 1);
    else if ((t.key === "Escape" && X(), t.key === "Tab")) {
      const n = te("#dialog button:enabled"),
        e = n[0],
        s = n[n.length - 1];
      document.activeElement === (t.shiftKey ? e : s) && (t.preventDefault(), (t.shiftKey ? s : e).focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && j.pause();
  });
  C(".home", p("grass"));
  C(".goal", p("flag"));
  C("#fox", p("fox", "stand"));
  C(
    "#fireflies",
    L(16)
      .map(
        (t) =>
          '<i style="left:' + c(2, 98) + "%;top:" + c(10, 86) + "%;animation-delay:-" + t * 0.75 + 's"></i>',
      )
      .join(""),
  );
  B(a.index);
})();
