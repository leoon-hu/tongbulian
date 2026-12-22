"use strict";

(() => {
  const d = (e) => document.querySelector(e);
  const p = (e, t) => (d(e).innerHTML = t);
  const [b, Se] = [
      [
        {
          chapter: "树屋营地",
          name: "林间小径",
          nums: [2, 9, 5, 12, 1, 7, 10, 3, 15, 8, 11, 4],
          tip: "质数恰好有两个因数，分别是 1 和它本身。",
        },
        {
          chapter: "树屋营地",
          name: "松果坡",
          nums: [16, 3, 13, 2, 5, 18, 15, 12, 8, 11, 4, 20],
          tip: "2 是唯一的偶质数，比 2 大的偶数都是合数。",
        },
        {
          chapter: "树屋营地",
          name: "树洞探秘",
          nums: [1, 19, 6, 10, 3, 9, 17, 4, 15, 5, 18, 14],
          tip: "1 只有一个因数，既不是质数，也不是合数。",
        },
        {
          chapter: "树屋营地",
          name: "蘑菇圈",
          nums: [7, 8, 1, 13, 12, 17, 9, 19, 11, 16, 2, 20],
          tip: "奇数也可能是合数，比如 9＝3×3。",
        },
        {
          chapter: "树屋营地",
          name: "蜂蜜罐",
          nums: [18, 12, 5, 16, 11, 15, 3, 6, 10, 19, 13, 9],
          tip: "5 只有 1 和 5 两个因数，15 却还可以写成 3×5。",
        },
        {
          chapter: "树屋营地",
          name: "树屋钥匙",
          nums: [17, 4, 20, 8, 9, 14, 7, 1, 2, 3, 6, 13],
          tip: "从 4 到 20，除以 2 和除以 3 都有余数的就是质数。",
        },
        {
          chapter: "藤桥峡谷",
          name: "苔石阶",
          nums: [23, 26, 15, 24, 1, 29, 21, 17, 27, 22, 13, 2],
          tip: "看到 21 可以想乘法口诀，三七二十一，所以 21 是合数。",
        },
        {
          chapter: "藤桥峡谷",
          name: "鹦鹉谷",
          nums: [25, 11, 31, 6, 28, 33, 13, 29, 23, 9, 30, 32],
          tip: "25 颗果子正好能排成 5 行，每行 5 颗，说明 25 还有因数 5。",
        },
        {
          chapter: "藤桥峡谷",
          name: "石门花纹",
          nums: [38, 19, 35, 37, 5, 39, 17, 16, 34, 27, 36, 14],
          tip: "个位是 5 且大于 5 的数都有因数 5，比如 35＝5×7。",
        },
        {
          chapter: "藤桥峡谷",
          name: "藤蔓秋千",
          nums: [41, 20, 22, 2, 37, 45, 43, 40, 25, 31, 42, 7],
          tip: "把 45 的各位数字相加得到 9，所以 45 能被 3 整除。",
        },
        {
          chapter: "藤桥峡谷",
          name: "猴群哨站",
          nums: [1, 47, 44, 49, 13, 46, 27, 23, 11, 48, 50, 41],
          tip: "49 虽然不能被 2、3、5 整除，却正好等于 7×7。",
        },
        {
          chapter: "藤桥峡谷",
          name: "飞越藤桥",
          nums: [43, 39, 42, 21, 33, 29, 5, 35, 49, 2, 9, 47],
          tip: "大于 3 的数，如果各位数字之和是 3 的倍数，就可以排除。",
        },
        {
          chapter: "瀑布秘境",
          name: "水雾林",
          nums: [52, 53, 58, 51, 43, 56, 47, 59, 54, 55, 57, 31],
          tip: "51 和 57 都有因数 3，可以分别算一算它们除以 3 的商。",
        },
        {
          chapter: "瀑布秘境",
          name: "溪流浅滩",
          nums: [61, 66, 2, 64, 60, 67, 62, 63, 13, 53, 68, 65],
          tip: "乘法口诀能帮你认出合数，比如 63＝7×9。",
        },
        {
          chapter: "瀑布秘境",
          name: "翡翠潭",
          nums: [37, 72, 69, 71, 74, 59, 75, 70, 19, 76, 73, 78],
          tip: "把 69 拆成 60 加 9，两部分都能被 3 整除。",
        },
        {
          chapter: "瀑布秘境",
          name: "彩虹瀑布",
          nums: [80, 77, 41, 83, 79, 82, 61, 81, 84, 47, 85, 89],
          tip: "比 11 大且两个数字相同的两位数都是合数，比如 77＝7×11。",
        },
        {
          chapter: "瀑布秘境",
          name: "水帘洞",
          nums: [87, 92, 67, 88, 53, 91, 86, 71, 90, 29, 93, 83],
          tip: "个位是 1 的数也可能有因数 7，比如 91＝7×13。",
        },
        {
          chapter: "瀑布秘境",
          name: "水晶罗盘",
          nums: [100, 89, 95, 97, 94, 96, 83, 49, 73, 99, 63, 98],
          tip: "检查 97 时，依次试除 2、3、5、7，看看哪次能除尽。",
        },
        {
          chapter: "宝藏神殿",
          name: "月光石门",
          nums: [2, 21, 87, 89, 15, 1, 71, 51, 83, 93, 17, 35],
          tip: "别把 1 和 2 混在一起，1 只有一个因数，2 恰好有两个。",
        },
        {
          chapter: "宝藏神殿",
          name: "方砖迷阵",
          nums: [9, 49, 43, 25, 79, 64, 81, 97, 1, 67, 4, 36],
          tip: "一个大于 1 的整数乘自己，所得的积一定是合数。",
        },
        {
          chapter: "宝藏神殿",
          name: "三叶图腾",
          nums: [61, 3, 63, 75, 69, 57, 89, 73, 45, 47, 51, 2],
          tip: "排除 3 的倍数时，要保留质数 3 自己。",
        },
        {
          chapter: "宝藏神殿",
          name: "七星石柱",
          nums: [91, 53, 77, 41, 7, 49, 1, 35, 63, 97, 79, 21],
          tip: "从 7×2 数到 7×14，排除这些乘积，保留 7。",
        },
        {
          chapter: "宝藏神殿",
          name: "黄金锁",
          nums: [5, 25, 95, 1, 65, 59, 85, 73, 11, 45, 55, 83],
          tip: "排除大于 5 且个位是 5 的数时，别漏掉质数 5。",
        },
        {
          chapter: "宝藏神殿",
          name: "开启宝箱",
          nums: [91, 97, 83, 49, 2, 87, 1, 89, 77, 67, 93, 59],
          tip: "100 以内的合数一定能被 2、3、5、7 中的某个数整除。",
        },
      ],
      {
        phone: "75907ae123fd",
        sky: "313f5da222ad",
        title: "c0166b23be4c",
        kit: "20a0a631703a",
        chest: "98feb47ebc13",
        map: "4e7fe9ecf41f",
        star: "d9a55056f59c",
        glass: "9f2998746a97",
      },
    ],
    O = (e) =>
      Array.from(
        {
          length: e,
        },
        (t, s) => s,
      ),
    Ce = {
      squares:
        '<rect x="2" y="2" height="20" width="20" rx="4" fill="#fff7d6" stroke="#a85512"/><path d="M3 9h18M3 15h18M9 3v18m6-18v18" stroke="#df9553" stroke-width="1.5"/><path d="M5 6h1M11.5 12h1m5 6h1" stroke-width="3" stroke="#df6514"/>',
      sieve:
        '<path d="M3 5h18v3l-7 7v5l-4 2v-7L3 8Z" fill="#43cbb3" stroke="#187c76"/><path d="M4 8h16" stroke="#b8fff4"/><circle cx="8" cy="2.5" r="1.3" stroke="none" fill="#ff8939"/><circle cx="14" cy="2" r="1.4" stroke="none" fill="#31ad97"/>',
      chart: '<path d="M4 19V9m8 10V4m8 15v-6" stroke-width="4"/>',
      badge:
        '<path d="M1 9 12 3 23 9 12 15Z" stroke="#155694" fill="#63caff"/><path d="M6 12v6q6 5 12 0v-6l-6 3z" fill="#2087df" stroke="#155694"/><path d="M22 10v7" stroke="#d87022"/>',
      flame:
        '<path d="M13 2c-1 5 4 5 3 10 2-2 3-3 3-5 8 12-5 18-12 14Q-1 16 5 8q1 2 3 3-1-6 5-9Z" fill="#ff6d18" stroke="#da470b" stroke-width="1.3"/><path d="M12 11c-1 4-4 3-4 7 0 5 8 5 8-1q-2-1-4-6" stroke="none" fill="#ffe346"/>',
      time: '<path d="M10 2h4m-2 0v3m6 2 2-2"/><circle cx="12" cy="13" r="8.5" fill="#fff9dc"/><path d="M12 8v5l3 2" stroke-width="2.6"/>',
      trophy:
        '<path d="M5 5H2q0 8 6 8m11-8h3q0 8-6 8M12 15v4m-5 2h10" stroke-width="2.6"/><path d="M6 3h12q0 13-6 13T6 3Z" fill="#ffcc22"/><path d="M9 6q0 2 1 4" stroke="#fff7c4"/>',
      exit: '<path d="M11 4H4v16h7m4-13 5 5-5 5m-6-5h11" stroke-width="2.6"/>',
      play: '<path d="M7 3l13 9-13 9z" fill="currentColor"/>',
      sound:
        '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6.5 7 0 14" stroke-width="2.5"/>',
      mute: '<path d="M2 9v6h4l6 5V4L6 9Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke-width="2.8"/>',
      help: '<path d="M6.8 7.5C6.8 1 17.6 1 17.6 7.6c0 4.1-5.5 3.7-5.5 7.3M12 20h.1" stroke-width="3.4"/>',
      arrow: '<path d="M3 12h18m-7-7 7 7-7 7" stroke-width="2.7"/>',
      down: '<path d="M6 9l6 6 6-6" stroke-width="2.7"/>',
      close: '<path d="M6 6l12 12M6 18 18 6" stroke-width="3"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="3"/>',
      star: '<path d="M11 2q1-1.8 2 0l2.7 5.5 6 .9q1.9.3.5 1.9l-4.5 4.4 1.1 6.2q.2 1.8-1.5.9L12 19l-5.4 2.8q-1.8.9-1.4-1l1-6.1-4.4-4.4q-1.5-1.5.5-1.9l6-.9Z" fill="currentColor" stroke="var(--rim,currentColor)" stroke-width="1.5"/><path d="m5.4 10.3 4-.6 2.2-4.2" stroke="white" opacity=".8" stroke-width="1.7"/>',
      hint: '<path d="M8 16c0-3-4-4-4-8a8 8 0 0 1 16 0c0 4-4 5-4 8Z" fill="#fff68a" stroke="#a45914" stroke-width="1.6"/><path d="m10 12 2 2 2-2" stroke="#e08c1e"/><path d="M8 8q.5-3 3-3.6" stroke="#fff"/><path d="M9 19h6m-5 3h4" stroke="#774519" stroke-width="2.5"/>',
      stop: '<rect x="4.5" y="4.5" width="15" height="15" rx="2" fill="currentColor"/>',
      again: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" stroke-width="3"/>',
      book: '<path d="M3 5q6-2 9 1 3-3 9-1v15q-5-2-9 0-4-2-9 0z" fill="#ffce70" stroke="#164a9f" stroke-width="2"/><path d="M2 3q6-2 10 1 4-3 10-1v14q-6-2-10 .9Q8 15 2 17z" fill="#fffbe6" stroke="#3777b0" stroke-width="1.5"/><path d="M12 4v14M5 7l4 .3M5 10l4 .3m6-3 4-.3m-4 3.3 3-.3" stroke="#bc9765" stroke-width="1.4"/><path d="M15 2v5l2-1 2 1V2Z" stroke="none" fill="#ff7051"/>',
      back: '<path d="M21 12H4m7-7-7 7 7 7" stroke-width="2.7"/>',
    },
    l = (e, t = 22) =>
      '<svg viewBox="0 0 24 24" aria-hidden="true" width="' +
      t +
      '" height="' +
      t +
      '" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">' +
      Ce[e] +
      "</svg>",
    r = (e, t, s = "", n = "", a = "") =>
      '<button data-act="' + e + '" class="' + s + '" data-v="' + n + '" ' + a + ">" + t + "</button>",
    Ee = (e, t = true) => '<i class="' + (t ? "gold" : "emptyStar") + '">' + l("star", e) + "</i>",
    ve = (e, t = 24) =>
      '<span class="stars" aria-label="' +
      e +
      ' 星">' +
      O(3)
        .map((s) => Ee(t, s < e))
        .join("") +
      "</span>",
    se = (e, t = false) => {
      var s;
      return (
        ((s = document.getElementById("local-" + e)) == null ? undefined : s.textContent) ||
        (t ? "./audio/" + e + ".mp3" : "./images/" + e + ".webp")
      );
    },
    m = (e, t = "") => '<img draggable="false" alt="' + t + '" src="' + se(Se[e]) + '">',
    Ze = (e) => {
      const t = [...e];
      for (let s = t.length - 1; s > 0; s--) {
        let n = Math.floor(Math.random() * (s + 1));
        [t[s], t[n]] = [t[n], t[s]];
      }
      return t;
    },
    ke = "hunt.prime.1",
    C = d("#shade"),
    T = d("#dialog"),
    D = d("#speech"),
    ge = d("#fx"),
    Q = O(100).map((e) => e + 1),
    R = (e) => Q.filter((t) => e % t === 0),
    E = (e) => Number.isInteger(e) && e >= 2 && R(e).length === 2,
    F = (e) => (e === 1 ? "都不是" : E(e) ? "质数" : "合数"),
    ne = (e) =>
      e === 1
        ? "1 只有一个因数，既不是质数，也不是合数。"
        : E(e)
          ? e + " 只有 1 和 " + e + " 两个因数，所以是质数。"
          : e + " = " + R(e)[1] + " × " + e / R(e)[1] + "，除了 1 和它本身，还有别的因数，所以是合数。",
    J = () => ({
      picked: [],
      attempts: 0,
      marked: false,
    });
  let i = {
      index: 0,
      sound: true,
      levels: b.map(() => J()),
      best: b.map(() => 0),
      wrong: [],
      sieve: 0,
      hundred: J(),
      perfect: false,
    },
    le,
    N,
    W = 0,
    k = null,
    ie = "";
  var fe, me;
  try {
    const e = JSON.parse(localStorage.getItem(ke));
    e &&
      b[e.index] &&
      ((fe = e.best) == null ? undefined : fe.length) === b.length &&
      (me = e.levels) != null &&
      me.every((t) => Array.isArray(t.picked)) &&
      e.hundred &&
      Array.isArray(e.wrong) &&
      (i = e);
  } catch {}
  const y = () => b[i.index],
    Z = () => i.levels[i.index],
    be = () => i.best.reduce((e, t) => e + t, 0);
  function M() {
    try {
      localStorage.setItem(ke, JSON.stringify(i));
    } catch {
      H("浏览器无法保存，进度只在本页有效");
    }
  }
  function H(e) {
    clearTimeout(le);
    d("#toast").textContent = e;
    d("#toast").classList.add("show");
    le = setTimeout(() => d("#toast").classList.remove("show"), 2150);
  }
  const de = {
    tap: ge,
  };
  let v = ge;
  function g(e) {
    var t;
    if (i.sound)
      try {
        v.pause();
        v = de[e] || (de[e] = new Audio());
        v.getAttribute("src") ? (v.currentTime = 0) : (v.src = se("fx/" + e, true));
        v.volume = e === "tap" || e === "select" ? 0.37 : 0.67;
        (t = v.play()) == null || t.catch(() => {});
      } catch {}
  }
  function U(e, t = "朗读") {
    return r("say", l("sound", 20), "speaker", e, 'aria-label="' + t + '" title="' + t + '"');
  }
  function x() {
    ++W;
    D.pause();
    k != null &&
      k.isConnected &&
      ((k.innerHTML = l("sound", 20)), k.classList.remove("on"), k.setAttribute("aria-pressed", "false"));
    k = null;
  }
  function Ae(e) {
    var n;
    const t = e === k;
    if ((x(), t)) return;
    const s = W;
    k = e;
    v.pause();
    e.innerHTML = l("stop", 19);
    e.classList.add("on");
    e.setAttribute("aria-pressed", "true");
    D.src = se(e.dataset.v, true);
    (n = D.play()) == null ||
      n.catch(() => {
        s === W && (x(), H("没有找到朗读音频，请检查文件是否完整"));
      });
  }
  D.onended = x;
  function u(e, t, s, n = "", a = "") {
    var o;
    ie = e;
    x();
    d("#toast").classList.remove("show");
    C.hidden && (N = document.activeElement);
    C.hidden = false;
    document.body.classList.add("locked");
    T.className = a;
    d(".scene").inert = true;
    T.innerHTML =
      '<div class="cap"><h2 id="label">' +
      t +
      "</h2>" +
      r("close", l("close", 20), "cross", "", 'aria-label="关闭"') +
      '</div><div class="body">' +
      s +
      "</div>" +
      (n ? '<div class="actions">' + n + "</div>" : "");
    (o = T.querySelector("button")) == null ||
      o.focus({
        preventScroll: true,
      });
  }
  function re() {
    C.hidden ||
      (document.body.classList.remove("locked"),
      (C.hidden = true),
      (d(".scene").inert = false),
      (T.innerHTML = ""),
      N != null &&
        N.isConnected &&
        N.focus({
          preventScroll: true,
        }),
      (ie = ""));
  }
  const Te = matchMedia("(prefers-reduced-motion: reduce)");
  function j(e, t) {
    const s = t.filter(E),
      n = e.picked.filter((o) => !E(o)),
      a = s.filter((o) => !e.picked.includes(o));
    return {
      targets: s,
      bad: n,
      miss: a,
      ok: !n.length && !a.length,
    };
  }
  const ye = (e) => Math.max(1, 4 - e.attempts);
  function V() {
    p(
      "#achievements",
      r(
        "stats",
        m("star") + "<b>" + be() + "</b><span>/ 72</span>",
        "starsBtn",
        "",
        'aria-label="查看星星和探险进度"',
      ),
    );
    p(
      "#menu",
      r(
        "wrong",
        l("book", 23) + "错题本" + (i.wrong.length ? "<sup>" + i.wrong.length + "</sup>" : ""),
        "logBtn",
      ) +
        r(
          "sound",
          l(i.sound ? "sound" : "mute"),
          "roundBtn",
          "",
          'aria-label="' + (i.sound ? "关闭音效" : "打开音效") + '"',
        ) +
        r("help", l("help"), "roundBtn", "", 'aria-label="玩法说明"'),
    );
  }
  function Qe() {
    p("#friend", m("kit", "小猫探险家"));
    p("#chest", m("chest"));
    p(
      "#tools",
      r("learn", l("book", 26) + "质数课堂") +
        r("hundred", l("squares", 24) + "百数挑战") +
        r("sieve", l("sieve", 25) + "筛法实验") +
        r("lookup", m("glass") + "查数字"),
    );
  }
  function ae(e, t, s = false) {
    const n = t.picked.includes(e);
    let a = n ? "chosen" : "",
      o = n ? "已选" : "未选",
      h = n ? "check" : "";
    t.marked &&
      (n && E(e)
        ? ((a = "hit"), (o = "选对了"))
        : n
          ? ((a = "bad"), (h = "close"), (o = "误选"))
          : E(e)
            ? ((a = "miss"), (h = "漏"), (o = "漏选"))
            : ((a = "dim"), (o = e === 1 ? "不是质数" : "合数")));
    return r(
      s ? "cell" : "tile",
      e + (h ? "<span>" + (h === "漏" ? "漏" : l(h, s ? 9 : 17)) + "</span>" : ""),
      a,
      e,
      'aria-label="' + e + "，" + o + '" ' + (t.marked ? "" : 'aria-pressed="' + n + '"'),
    );
  }
  function we() {
    const e = Z();
    p("#status", "已选 <b>" + e.picked.length + "</b> 个");
  }
  function X() {
    const e = Z(),
      t = j(e, y().nums);
    if (
      (V(),
      p("#level", m("map") + "第 " + (i.index + 1) + " 关" + l("down", 17)),
      d("#level").setAttribute("aria-label", "选择关卡，当前第 " + (i.index + 1) + " 关 " + y().name),
      (d("#board").className = e.marked ? "checked" : ""),
      !e.marked)
    )
      (p("#task", U("voice/intro", "听题") + "找出所有质数"),
        we(),
        p(
          "#controls",
          r("hint", l("hint", 23) + "提示", "cream") +
            r("submit", l("check", 25) + "提交答案", "primary") +
            r("clear", l("again", 21) + "重选", "cream"),
        ));
    else {
      p("#task", t.ok ? "全部找对啦！" : "再看看标记的数");
      p(
        "#status",
        t.ok
          ? ve(ye(e), 23)
          : "<span>误选 " + t.bad.length + "</span><span>漏选 " + t.miss.length + "</span>",
      );
      const s = r("retry", l("again", 20) + (t.ok ? "重玩" : "再试一次"), t.ok ? "cream" : "primary"),
        n = r("next", (i.index === 23 ? "看成绩" : "下一关") + l("arrow", 21), t.ok ? "primary" : "cream");
      p("#controls", r("explain", l("hint", 22) + "解析", "cream") + (t.ok ? n + s : s + n));
    }
    p(
      "#grid",
      y()
        .nums.map((s) => ae(s, e))
        .join(""),
    );
  }
  function G(e, t = false) {
    b[e] && (t && (i.levels[e] = J()), (i.index = e), x(), M(), re(), X());
  }
  function Ue(e, t, s) {
    const n = s ? i.hundred : Z();
    if (n.marked) {
      _(t, s ? "hundred" : "");
      return;
    }
    const a = n.picked,
      o = a.indexOf(t);
    o < 0 ? (a.push(t), g("select")) : (a.splice(o, 1), g("deselect"));
    M();
    const h = document.activeElement === e,
      c = document.createElement("div");
    c.innerHTML = ae(t, n, s);
    const f = c.firstElementChild;
    e.replaceWith(f);
    h &&
      f.focus({
        preventScroll: true,
      });
    s ? (d("#chosen100").textContent = a.length) : we();
  }
  function Y(e = false) {
    const t = e ? i.hundred : Z(),
      s = e ? Q : y().nums;
    if (t.marked) return;
    if (!t.picked.length) {
      H("先点选你认为是质数的数字吧！");
      return;
    }
    x();
    t.marked = true;
    t.attempts++;
    const n = j(t, s);
    for (let a of [...n.bad, ...n.miss]) ((i.wrong = i.wrong.filter((o) => o !== a)), i.wrong.unshift(a));
    if (
      (n.ok && (e ? (i.perfect = true) : (i.best[i.index] = Math.max(i.best[i.index], ye(t)))),
      M(),
      e ? (V(), z()) : X(),
      n.ok)
    ) {
      const a = e || (i.index + 1) % 6 === 0;
      g(a ? "treasure" : "win");
      He(d(e ? "#chosen100" : "#task"), a ? 42 : 24);
      e ||
        (d("#chest").classList.remove("unlock"),
        d("#chest").offsetWidth,
        d("#chest").classList.add("unlock"));
    } else (g("wrong"), e || H("点任意数字，查看它的因数"));
  }
  function he(e = false) {
    const t = e ? i.hundred : Z();
    t.marked && j(t, e ? Q : y().nums).ok && (t.attempts = 0);
    t.picked = [];
    t.marked = false;
    M();
    e ? z() : (re(), X());
  }
  function Le() {
    const e = j(Z(), y().nums),
      t = (s, n, a) =>
        n.length
          ? '<h3 class="' +
            a +
            '">' +
            s +
            "</h3>" +
            n
              .map(
                (o) =>
                  '<div class="explain"><p>' +
                  ne(o) +
                  "</p>" +
                  U("number/" + o, "听 " + o + " 的解析") +
                  "</div>",
              )
              .join("")
          : "";
    u(
      "explain",
      "第 " + (i.index + 1) + " 关解析",
      '<div class="answerSet">本关质数<br><strong>' +
        e.targets
          .slice()
          .sort((s, n) => s - n)
          .join("、") +
        "</strong></div>" +
        t("误选的数字", e.bad, "red") +
        t("漏选的质数", e.miss, "amber") +
        (e.ok
          ? t(
              "其余数字为什么不选？",
              y().nums.filter((s) => !E(s)),
              "",
            )
          : ""),
      r("close", "返回查看", "light") +
        (e.ok
          ? r("next", i.index === 23 ? "看成绩" : "下一关", "primary")
          : r("retry", "再试一次", "primary")),
    );
  }
  function pe(e = Math.floor(i.index / 6)) {
    const t = O(6).map((n) => e * 6 + n),
      s = O(4)
        .map((n) => r("chapter", b[n * 6].chapter, n === e ? "active" : "", n))
        .join("");
    u(
      "map",
      "探险地图",
      '<div class="tabs">' +
        s +
        '</div><div class="levels">' +
        t
          .map((n) =>
            r(
              "go",
              "<b>第 " + (n + 1) + " 关</b><span>" + b[n].name + "</span>" + ve(i.best[n], 20),
              n === i.index ? "active" : "",
              n,
            ),
          )
          .join("") +
        "</div><p>可以自由选关，每关保留已选数字和最高星级。</p>",
      r("stats", m("star") + "我的成绩", "light") + r("close", "回到本关", "primary"),
    );
  }
  function ue() {
    const e = i.best.filter(Boolean).length,
      t = e === 24,
      s = O(4)
        .map((n) => {
          const a = i.best.slice(n * 6, n * 6 + 6);
          return r(
            "chapter",
            b[n * 6].chapter + "<span>" + a.filter(Boolean).length + " / 6 关</span>" + l("arrow", 17),
            "path",
            n,
          );
        })
        .join("");
    u(
      "stats",
      t ? "全部通关啦！" : "我的探险记录",
      '<div class="intro">' +
        m("chest") +
        "<div><b>" +
        be() +
        " / 72 颗星星</b><p>已完成 " +
        e +
        " / 24 关<br>百数挑战" +
        (i.perfect ? "已完成" : "待完成") +
        "</p></div></div>" +
        s +
        "<p>首次提交全对得 3 星，第二次全对得 2 星，之后全对得 1 星。通关后可以重玩，保留最高星级。</p>",
      r("wrong", "错题本 · " + i.wrong.length, "light") +
        (t ? r("hundred", "百数挑战", "primary") : r("unfinished", "继续闯关", "primary")),
    );
  }
  function Ne() {
    u(
      "hint",
      "探险提示",
      '<div class="intro">' +
        m("kit") +
        "<b>" +
        y().tip +
        "</b></div><h3>这关怎么找？</h3><p>先看数字有没有大于 1、又小于它本身的因数。如果有，这个数就是合数。记得把 1 单独排除。</p>",
      r("learn", "质数课堂", "light") + r("close", "我来试试", "primary"),
    );
  }
  function Oe() {
    u(
      "help",
      "怎么玩？",
      '<div class="intro">' +
        m("kit") +
        "<b>把一关里的质数都找出来！</b></div><h3>点选数字</h3><p>点击数字选中，再点一次取消。可以用提示，选完点“提交答案”。点击左上角的关卡按钮换关。</p><h3>看懂标记</h3><p>绿色勾表示选对，红色叉表示误选，黄色“漏”表示漏选。提交后点数字就能看因数、听解析。误选和漏选的数字都会收入错题本，重练答对后移出。</p><h3>试试学习工具</h3><p>用百数挑战找齐 25 个质数，用筛法实验观察怎样一步步排除合数，还能单独查询 1 到 100 的任意整数。</p><p>左上角星星可以查看成绩。右上角控制游戏音效，朗读单独点小喇叭播放。进度保存在本机浏览器。</p>",
      r("close", "开始寻找", "primary"),
    );
  }
  function He(e, t) {
    if (Te.matches || !e) return;
    const s = e.getBoundingClientRect(),
      n = s.left + s.width / 2,
      a = s.top + s.height / 2,
      o = ["#ffe33f", "#fa608b", "#06e8cb", "#9474fa", "#ff9642", "#5bc5ff"];
    for (let h = 0; h < t; h++) {
      const c = document.createElement("i"),
        f = ((h + Math.random()) * 2 * Math.PI) / t,
        A = (0.3 + Math.random() * 0.7) * Math.min(280, window.innerWidth * 0.47);
      c.className = "confetti";
      c.style.background = o[h % 6];
      c.style.left = n + "px";
      c.style.top = a + "px";
      document.body.appendChild(c);
      const I = Math.cos(f) * A,
        L = Math.sin(f) * A;
      if (!c.animate) {
        c.remove();
        continue;
      }
      c.animate(
        [
          {
            transform: "scale(.35)",
          },
          {
            transform: "translate(" + I + "px," + (L - 55) + "px) rotate(270deg)",
            offset: 0.57,
            opacity: 1,
          },
          {
            transform: "translate(" + I * 1.3 + "px," + (L + 68) + "px) rotate(535deg)",
            opacity: 0,
          },
        ],
        {
          duration: 790 + Math.random() * 580,
          easing: "ease-out",
        },
      ).onfinish = () => c.remove();
    }
  }
  let P = "",
    q = [],
    S = 0,
    $ = 0,
    w = null;
  const B = (e, t, s) =>
    '<div class="lesson"><div><h3>' +
    e +
    "</h3><p>" +
    t +
    "</p></div>" +
    U("voice/" + s, "听讲解") +
    "</div>";
  function je() {
    u(
      "learn",
      "质数课堂",
      B("什么是质数？", "大于 1 的自然数中，只有 1 和它本身这两个因数的数，叫作质数。也叫素数。", "rule") +
        B(
          "什么是合数？",
          "大于 1 的自然数中，除了 1 和它本身，还有其他因数的数，叫作合数。比如 6 = 2 × 3。",
          "composite",
        ) +
        B("1 要单独记", "1 只有一个因数，既不是质数，也不是合数。", "one") +
        B("最特别的 2", "2 是唯一的偶质数。比 2 大的偶数都还含有因数 2。", "two"),
      r("lookup", "查数字", "light") + r("sieve", "动手筛一筛", "primary"),
    );
  }
  function oe(e) {
    const t = R(e);
    return (
      '<div class="intro reason"><strong>' +
      e +
      "</strong><div><b>" +
      (e === 1 ? "既非质数也非合数" : F(e)) +
      "</b><p>共有 " +
      t.length +
      " 个因数</p></div>" +
      U("number/" + e, "听 " + e + " 的解析") +
      '</div><p class="why">' +
      ne(e) +
      '</p><h3>全部因数</h3><div class="factors">' +
      t.map((s) => "<span>" + s + "</span>").join("") +
      '</div><h3>乘法配对</h3><div class="pairs">' +
      t
        .filter((s) => s * s <= e)
        .map((s) => "<span>" + s + " × " + e / s + " = " + e + "</span>")
        .join("") +
      "</div>"
    );
  }
  function _(e, t = "") {
    P = t;
    u(
      "inspect",
      e + " 的秘密",
      oe(e),
      r("close", l("back", 18) + "返回", "light") + r("lookup", "查其他数字", "primary"),
    );
  }
  function Ie() {
    u(
      "lookup",
      "查数字",
      '<form id="search"><label for="num">输入 1 到 100 的整数</label><div class="searchbox"><input id="num" type="text" inputmode="numeric" autocomplete="off" placeholder="例如 49" maxlength="5"><button type="submit" class="primary">查询</button></div></form><div class="quick">' +
        [1, 2, 37, 49, 91, 97].map((e) => r("find", e, "", e)).join("") +
        '</div><div id="found" aria-live="polite">' +
        oe(49) +
        "</div>",
    );
  }
  function xe(e) {
    if ((x(), !Number.isInteger(e) || e < 1 || e > 100)) {
      p("#found", '<p class="red">请输入 1 到 100 之间的整数。</p>');
      return;
    }
    d("#num").value = String(e);
    d("#num").blur();
    p("#found", oe(e));
  }
  function z() {
    const e = i.hundred,
      t = j(e, Q),
      s = e.marked
        ? t.ok
          ? "全部找齐啦！"
          : "误选 " + t.bad.length + " 个，漏选 " + t.miss.length + " 个"
        : "选出 1 到 100 里的所有质数",
      n = e.marked
        ? t.ok
          ? "点数字看因数，听讲解。"
          : "绿色为选对，红色为误选，黄色为漏选。点数字看解析。"
        : "选好后点提交，可以分几次完成。";
    u(
      "hundred",
      "百数挑战",
      '<div class="brief"><b>' +
        s +
        '</b><span>已选 <em id="chosen100">' +
        e.picked.length +
        '</em> 个</span></div><div class="matrix">' +
        Q.map((a) => ae(a, e, true)).join("") +
        "</div><p>" +
        n +
        "</p>",
      e.marked
        ? r("reset100", l("again", 17) + "再试一次", "light") + r("sieve", "看筛法", "primary")
        : r("reset100", "重选", "light") + r("submit100", "提交答案", "primary"),
      "large",
    );
  }
  const K = [2, 3, 5, 7];
  function ee() {
    const e = i.sieve,
      t = e === 5,
      s = K[e - 2];
    let n = 0;
    const a = Q.map((c) => {
        const f = (e > 1 && c === 1) || K.slice(0, Math.max(0, e - 2)).some((L) => c > L && c % L === 0),
          A = f || (e === 1 && c === 1) || (c > s && c % s === 0);
        A || n++;
        const I = f
          ? "out"
          : A
            ? "removed"
            : t
              ? "survive"
              : K.slice(0, Math.max(0, e - 1)).includes(c)
                ? "keep"
                : "";
        return r("inspectS", c, I, c, 'aria-label="' + c + (A ? " 已划去" : " 保留") + '"');
      }).join(""),
      o =
        e === 0
          ? "从 1 到 100 开始，先排除 1。"
          : e === 1
            ? "1 只有一个因数，先把它划去。"
            : "保留 " + s + "，划去 " + s + " 的其他倍数。",
      h = e === 0 ? "划去 1" : t ? "再筛一次" : "筛 " + K[e - 1] + " 的倍数";
    u(
      "sieve",
      "筛法实验",
      '<div class="brief">' +
        U(t ? "voice/done" : "voice/sieve", "听筛法讲解") +
        "<b>" +
        (t ? "筛出了 25 个质数！" : "第 " + e + " / 5 步") +
        "</b><span>剩余 <em>" +
        n +
        '</em> 个</span></div><p class="instruction">' +
        o +
        '</p><div class="matrix sieve">' +
        a +
        "</div><p>" +
        (t
          ? "所有 100 以内的合数，都能被 2、3、5、7 中至少一个整除。绿色的数都是质数。"
          : "浅灰表示已划去，红色斜线表示刚划去。点任意数字看因数。") +
        "</p>",
      r(e ? "prevStep" : "close", e ? "上一步" : "返回", "light") + r("advance", h, "primary"),
      "large",
    );
  }
  function Me() {
    const e = i.wrong;
    if (!e.length)
      return u(
        "wrong",
        "错题本",
        '<div class="empty">' +
          m("kit") +
          "<h3>错题本是空的</h3><p>提交后，漏选和误选的数字都会收在这里。</p></div>",
        r("close", "返回练习", "primary"),
      );
    u(
      "wrong",
      "错题本 · " + e.length + " 个",
      '<p>点数字看解析。重练时选对类别，这个数字就会从错题本移出。</p><div class="errorList">' +
        e.map((t) => r("inspectW", t, "", t)).join("") +
        "</div>",
      r("review", "开始重练 " + Math.min(e.length, 10) + " 个", "primary"),
    );
  }
  function te() {
    const e = q[S],
      t = w !== null;
    u(
      "drill",
      "错题重练 · " + (S + 1) + " / " + q.length,
      '<div class="bigNumber">' +
        e +
        '</div><h3 class="drillText">' +
        (t ? (w === F(e) ? "答对啦！" : "来看看原因") : "这个数属于哪一类？") +
        '</h3><div class="options">' +
        ["质数", "合数", "都不是"]
          .map((s) =>
            r("decide", s, t ? (s === F(e) ? "active" : s === w ? "error" : "") : "", s, t ? "disabled" : ""),
          )
          .join("") +
        "</div>" +
        (t ? '<div class="lesson"><p>' + ne(e) + "</p>" + U("number/" + e, "听解析") + "</div>" : ""),
      t ? r("drillNext", S + 1 === q.length ? "看成绩" : "下一个", "primary") : "",
    );
  }
  function Be() {
    w !== null &&
      (S++,
      (w = null),
      S < q.length
        ? te()
        : u(
            "result",
            "本次重练",
            '<div class="empty">' +
              m("chest") +
              "<h3>订正了 " +
              $ +
              " / " +
              q.length +
              " 个数字</h3><p>" +
              (i.wrong.length ? "还有 " + i.wrong.length + " 个数字可以继续练习。" : "错题本已清空！") +
              "</p></div>",
            (i.wrong.length ? r("wrong", "再练一轮", "light") : "") + r("close", "返回闯关", "primary"),
          ));
  }
  function ce() {
    if (ie === "inspect") {
      if (P === "hundred") return z();
      if (P === "sieve") return ee();
      if (P === "wrong") return Me();
    }
    re();
  }
  function Ke(e) {
    const { act: t, v: s } = e.dataset,
      n = Number(s);
    switch (
      (["say", "tile", "cell", "submit", "submit100", "advance", "prevStep", "decide", "sound"].includes(t) ||
        g("tap"),
      t)
    ) {
      case "say":
        Ae(e);
        break;
      case "sound":
        i.sound = !i.sound;
        i.sound ? g("tap") : v.pause();
        V();
        M();
        H(i.sound ? "音效已打开" : "音效已关闭，仍可点喇叭听讲解");
        break;
      case "close":
        ce();
        break;
      case "tile":
      case "cell":
        Ue(e, n, t === "cell");
        break;
      case "clear":
      case "retry":
        he();
        break;
      case "submit":
        Y();
        break;
      case "submit100":
        Y(true);
        break;
      case "reset100":
        he(true);
        break;
      case "next":
        i.index === 23 ? ue() : G(i.index + 1);
        break;
      case "stats":
        ue();
        break;
      case "unfinished":
        G(i.best.findIndex((a) => !a));
        break;
      case "map":
        pe();
        break;
      case "chapter":
        pe(n);
        break;
      case "go":
        G(n);
        break;
      case "explain":
        Le();
        break;
      case "hint":
        Ne();
        break;
      case "help":
        Oe();
        break;
      case "learn":
        je();
        break;
      case "lookup":
        Ie();
        break;
      case "find":
        xe(n);
        break;
      case "hundred":
        z();
        break;
      case "sieve":
        ee();
        break;
      case "advance":
      case "prevStep":
        i.sieve = t === "advance" ? (i.sieve + 1) % 6 : Math.max(0, i.sieve - 1);
        M();
        ee();
        g(i.sieve === 5 ? "win" : "sieve");
        break;
      case "inspectS":
        _(n, "sieve");
        break;
      case "inspectW":
        _(n, "wrong");
        break;
      case "wrong":
        Me();
        break;
      case "review":
        q = Ze(i.wrong).slice(0, 10);
        S = $ = 0;
        w = null;
        te();
        break;
      case "decide": {
        if (w !== null) return;
        const a = q[S];
        w = s;
        s === F(a) ? ((i.wrong = i.wrong.filter((o) => o !== a)), $++, M(), V(), g("right")) : g("wrong");
        te();
        break;
      }
      case "drillNext":
        Be();
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === C) {
      ce();
      return;
    }
    const t = e.target.closest("[data-act]");
    !t || t.disabled || (!C.hidden && !T.contains(t)) || Ke(t);
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id !== "search") return;
    e.preventDefault();
    const t = d("#num").value.trim();
    xe(/^\d+$/.test(t) ? Number(t) : NaN);
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.altKey || e.metaKey || e.isComposing)) {
      if (C.hidden)
        e.key === "Enter" &&
          document.activeElement.tagName !== "BUTTON" &&
          !e.repeat &&
          !Z().marked &&
          (e.preventDefault(), Y());
      else if ((e.key === "Escape" && (e.preventDefault(), ce()), e.key === "Tab")) {
        const t = [...T.querySelectorAll("button:not(:disabled),input")].filter(
            (n) => n.getClientRects().length,
          ),
          s = t[t.length - 1];
        e.shiftKey && document.activeElement === t[0]
          ? (e.preventDefault(), s.focus())
          : !e.shiftKey && document.activeElement === s && (e.preventDefault(), t[0].focus());
      }
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (x(), v.pause());
  });
  Qe();
  X();
})();
