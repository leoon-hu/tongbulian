(() => {
  const [P, kt] = [
      [
        ["气球派对", "2 年级", ["乘法入门", "五的口诀", "六的口诀", "七八口诀", "九的口诀", "口诀大赛"]],
        ["旋转木马", "2 年级", ["平均分", "除以四五", "除以六", "除以七八", "除以九", "口诀求商"]],
        ["飞车赛道", "2–3 年级", ["找因数", "找被除数", "找除数", "连乘连除", "乘除混合", "乘法巧算"]],
        ["摩天轮", "3–4 年级", ["购票总价", "分享奖品", "安排座舱", "整十乘除", "两位数乘", "两步应用"]],
      ],
      {
        wide: "35b16680cd08",
        tall: "fc30e49c91a0",
        logo: "ee4648926731",
        pup: "ef9db64189b3",
        yip: "b777c945c537",
        ticket: "92896596a37b",
        cup: "a64cf7273de2",
        map: "4891babde5b3",
        bulb: "f9a9f853776d",
        journal: "2e5c35df4557",
        gift: "f7d645e5cf4a",
        zone0: "101b3c0d1732",
        zone1: "d6394f9c2b6a",
        zone2: "5168d3e816fb",
        zone3: "833607fccf03",
        toy0: "7880924c7b0b",
        toy1: "2796881df4fc",
        toy2: "ed1cd74d4747",
        toy3: "199d7120150b",
        ride0: "6a28ec6f3100",
        ride1: "4d422b77b771",
        ride2: "f5adf759868e",
        ride3: "4e0c0efb1b8c",
        ride4: "fa2fb0ec4a6d",
        ride5: "eb183c877ff3",
        ride6: "1fe17016cf6a",
        ride7: "45ccdb18db7e",
        ride8: "7f5b0563c0ae",
        ride9: "5c31d5ad0b5e",
        ride10: "70275b1ef3d6",
        ride11: "2405d4465557",
        ride12: "cb386b21219b",
        ride13: "6cdee6cc7f5b",
        ride14: "77990715b4dc",
        ride15: "8d9699eade63",
      },
    ],
    select = (t) => document.querySelector(t),
    _ = (t) => Array.from(document.querySelectorAll(t)),
    q = (t, e) => {
      select(t).innerHTML = e;
    },
    dt = (t, e = false) => {
      var n;
      return (
        ((n = document.getElementById("inline-" + t)) == null ? undefined : n.textContent) ||
        (e ? "./audio/" + t + ".mp3" : "./images/" + t + ".webp")
      );
    },
    v = (t, e = "") => '<img alt="" draggable="false" class="' + e + '" src="' + dt(kt[t]) + '">',
    xt = {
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
    k = (t, e = 22) =>
      '<svg width="' +
      e +
      '" height="' +
      e +
      '" viewBox="0 0 24 24" aria-hidden="true" stroke-width="2.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
      xt[t] +
      "</svg>",
    H = (t) => ' aria-label="' + t + '"',
    m = (t, e, n = "", r = "", c = "") =>
      '<button type="button" class="' +
      n +
      '" data-act="' +
      t +
      '" data-v="' +
      r +
      '" ' +
      c +
      ">" +
      e +
      "</button>",
    L = (t) => String(t).replace(/[&<>"']/g, (e) => "&#" + e.charCodeAt(0) + ";"),
    st = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    lt = "math.funpark.1",
    K = select("#shade"),
    tt = select("#dialog"),
    S = select("#sound"),
    U = (t) =>
      Array.from(
        {
          length: t,
        },
        (e, n) => n,
      ),
    et = ["草莓兔", "奶糖熊", "薄荷龙", "星光独角兽"],
    F = [8, 22, 38, 52];
  let a = {
    index: 0,
    sessions: {},
    best: {},
    errors: [],
    sound: true,
    tickets: 0,
    owned: [],
    newToy: -1,
  };
  try {
    const t = JSON.parse(localStorage.getItem(lt));
    t != null &&
      t.sessions &&
      t.best &&
      Array.isArray(t.errors) &&
      Number.isInteger(t.index) &&
      t.index >= 0 &&
      t.index < 24 &&
      t.owned &&
      (a = t);
  } catch {}
  let w = null,
    Mt = 0,
    W,
    Ct = 0;
  const x = () => w || a.sessions[a.index],
    Z = () => x().qs[x().i],
    Q = (t) => Math.floor(t / 6),
    T = () => (w ? w.levels[w.i] : a.index),
    jt = (t) => P[Q(t)][2][t % 6],
    At = (t) => U(6).filter((e) => a.best[t * 6 + e] !== undefined).length,
    ut = () => Object.keys(a.best).length,
    ft = (t) => t.earned.filter(Boolean).length,
    E = (t) => t.right && t.i === t.qs.length - 1,
    G = (t) => [t.eq, t.ask].join("|");
  function V() {
    try {
      localStorage.setItem(lt, JSON.stringify(a));
    } catch {}
  }
  function N(t) {
    var e;
    if (a.sound)
      try {
        const n = dt(t, true);
        S.pause();
        S.volume = 0.58;
        S.getAttribute("src") === n && S.readyState ? (S.currentTime = 0) : (S.src = n);
        (e = S.play()) == null || e.catch(() => {});
      } catch {}
  }
  function R(t, e, n = "", r = "") {
    K.hidden && (W = document.activeElement);
    K.hidden = false;
    document.body.classList.add("locked");
    tt.className = r;
    tt.innerHTML =
      '<div class="dhead"><h2 id="heading">' +
      t +
      "</h2>" +
      m("close", k("close"), "close", "", H("关闭")) +
      '</div><div class="pages">' +
      e +
      "</div>" +
      (n ? '<div class="actions">' + n + "</div>" : "");
    select(".close").focus({
      preventScroll: true,
    });
  }
  function I() {
    K.hidden ||
      ((K.hidden = true),
      (tt.innerHTML = ""),
      document.body.classList.remove("locked"),
      W != null &&
        W.isConnected &&
        W.focus({
          preventScroll: true,
        }));
  }
  function Nt(t, e = false) {
    if (!Number.isInteger(t) || t < 0 || t >= 24) throw new RangeError("关卡号应为 0 到 23");
    const n = (s, i) =>
        Array.from(
          {
            length: i - s + 1,
          },
          ($, h) => s + h,
        ),
      r = (s) => s[Math.floor(Math.random() * s.length)];
    function c(s) {
      const i = s.slice();
      for (let $ = i.length - 1; $ > 0; $--) {
        const h = Math.floor(Math.random() * ($ + 1));
        [i[$], i[h]] = [i[h], i[$]];
      }
      return i;
    }
    function l(s, i, $, h, o = "", A = [], O = 1) {
      const D = c([1, -1, 2, -2, 3, -3, 4, 5]).map((j) => i + j * O),
        C = [...new Set([...c(A), ...D])].filter((j) => Number.isInteger(j) && j > 0 && j <= 999 && j !== i);
      return {
        eq: s,
        ans: String(i),
        opts: c([i, ...C.slice(0, 3)]).map(String),
        hint: $,
        why: h,
        ask: o,
      };
    }
    function f(s, i) {
      const $ = "零一二三四五六七八九",
        h = s * i,
        o = $[h % 10],
        A = Math.floor(h / 10),
        O = h < 10 ? "得" + o : h === 10 ? "一十" : (A === 1 ? "" : $[A]) + "十" + (h % 10 ? o : "");
      return $[Math.min(s, i)] + $[Math.max(s, i)] + O;
    }
    const g = [],
      u = (s, i, $ = false) => {
        for (const h of s) for (const o of i) (!$ || h <= o) && g.push([h, o]);
      },
      p = n(2, 9),
      M = [[2, 3, 4], [5], [6], [7, 8], [9], p],
      z = [[2, 3], [4, 5], [6], [7, 8], [9], p];
    t < 6
      ? u(t === 0 ? n(2, 4) : p, M[t], t === 0 || t === 5)
      : t < 12
        ? u(p, z[t - 6])
        : t === 15
          ? u(n(2, 5), n(2, 5))
          : t === 17
            ? u(n(11, 19), [5, 9])
            : t === 22
              ? u(
                  n(11, 39).filter((s) => s % 10),
                  p,
                )
              : t === 16 || t === 23
                ? u([4, 6, 8, 9], p)
                : u(p, p, t === 13 || t === 18);
    const B = c(g);
    if (e && t === 0) {
      const s = B.findIndex(([i, $]) => i === 3 && $ === 4);
      B.unshift(...B.splice(s, 1));
    }
    const vt = r([0, 1]);
    function rt(s, i, $) {
      if ($) return r(p.filter((o) => o !== i));
      const h = p.filter((o) => (s * i) % o === 0 && o !== s && o !== i && o < s * i);
      return h.length ? r(h) : s;
    }
    return B.slice(0, 5).map(([s, i], $) => {
      const h = ($ + vt) % 2 === 1,
        o = s * i,
        A = `${s} × ${i} = ?`,
        O = `${o} ÷ ${i} = ?`,
        D = [o - s, o + s, o - i, o + i, s + i];
      if (t < 6) {
        const d = l(
          A,
          o,
          `想一想，${i} 个 ${s} 相加是多少？`,
          `${f(s, i)}，${i} 个 ${s} 合起来是 ${o}。`,
          "",
          D,
        );
        e && t === 0 && $ === 0 && (d.opts = ["9", "12", "15", "18"]);
        return d;
      }
      if (t < 12) {
        const d = t === 6 ? `把 ${o} 个圆点平均分成 ${i} 份。` : `哪个数乘 ${i} 能得到 ${o}？`;
        return l(O, s, d, `${s} × ${i} = ${o}，所以商是 ${s}。`, "", [i, s - 1, s + 1]);
      }
      if (t === 12)
        return l(
          h ? `${i} × ? = ${o}` : `? × ${i} = ${o}`,
          s,
          "用积除以已知的因数。",
          `${o} ÷ ${i} = ${s}，缺少的因数是 ${s}。`,
        );
      if (t === 13)
        return l(
          `? ÷ ${i} = ${s}`,
          o,
          "整除时，被除数等于商乘除数。",
          `${s} × ${i} = ${o}，被除数是 ${o}。`,
          "",
          D,
        );
      if (t === 14)
        return l(`${o} ÷ ? = ${s}`, i, "整除时，用被除数除以商。", `${o} ÷ ${s} = ${i}，除数是 ${i}。`);
      if (t === 15) {
        const d = r(n(2, 6)),
          y = o * d;
        return h
          ? l(
              `${y}÷${d}÷${i} = ?`,
              s,
              "连除时，从左往右依次计算。",
              `${y} ÷ ${d} = ${o}，再除以 ${i} 得 ${s}。`,
            )
          : l(
              `${s}×${i}×${d} = ?`,
              y,
              "先求前两个数的积，再乘第三个数。",
              `${s} × ${i} = ${o}，再乘 ${d} 得 ${y}。`,
              "",
              [o, y - d, y + d, o + d],
            );
      }
      if (t === 16) {
        const d = rt(s, i, h);
        return h
          ? l(
              `${o}÷${i}×${d} = ?`,
              s * d,
              "乘除同级，先算左边的除法。",
              `${o} ÷ ${i} = ${s}，再乘 ${d} 得 ${s * d}。`,
              "",
              [s * d - d, s * d + d, s + d],
            )
          : l(
              `${s}×${i}÷${d} = ?`,
              o / d,
              "乘除同级，先算左边的乘法。",
              `${s} × ${i} = ${o}，再除以 ${d} 得 ${o / d}。`,
            );
      }
      if (t === 17) {
        const d = s * 10;
        return i === 5
          ? l(A, o, "乘 5 可以先乘 10，再除以 2。", `${s} × 10 = ${d}，${d} 的一半是 ${o}。`, "", D, 5)
          : l(A, o, `先求 10 个 ${s} 的和，再减去 1 个 ${s}。`, `${s} × 10 − ${s} = ${o}。`, "", [
              d,
              d - 9,
              o - 9,
              o + 9,
            ]);
      }
      if (t === 18) {
        const d = r(["小火车", "碰碰车", "摩天轮", "旋转木马", "海盗船"]);
        return l(
          A,
          o,
          "把每张票的价格乘买的张数。",
          `${i} 张票共 ${s} × ${i} = ${o} 元。`,
          `${d}票每张${s}元，买${i}张要多少元？`,
          D,
        );
      }
      if (t === 19) {
        const [d, y] = r([
          ["张", "贴纸"],
          ["枚", "徽章"],
          ["个", "气球"],
          ["颗", "糖果"],
          ["张", "奖券"],
        ]);
        return l(
          O,
          s,
          "平均分时，用奖品总数除以人数。",
          `每人分到 ${o} ÷ ${i} = ${s} ${d}。`,
          `${o}${d}${y}平均分给${i}人，每人分到多少${d}？`,
        );
      }
      if (t === 20)
        return l(
          O,
          s,
          "用总人数除以每个座舱能坐的人数。",
          `${o} ÷ ${i} = ${s}，能坐满 ${s} 个舱。`,
          `${o}人坐摩天轮，每舱坐${i}人，正好坐满几舱？`,
        );
      if (t === 21) {
        const d = s * 10,
          y = o * 10;
        return h
          ? l(
              `${y} ÷ ${i} = ?`,
              d,
              `把 ${y} 看成 ${o} 个十，再平均分。`,
              `${o} ÷ ${i} = ${s}，${s} 个十就是 ${d}。`,
              `${y}张奖券平均分给${i}个班，每班得多少张？`,
              [s],
              10,
            )
          : l(
              `${d} × ${i} = ?`,
              y,
              `把 ${d} 看成 ${s} 个十，再乘 ${i}。`,
              `${s} × ${i} = ${o}，${o} 个十是 ${y}。`,
              `每排有${d}盏彩灯，${i}排共多少盏？`,
              [o, y - d, y + d],
              10,
            );
      }
      if (t === 22) {
        const d = s - (s % 10),
          y = s % 10;
        return l(
          A,
          o,
          `把 ${s} 拆成 ${d} 和 ${y}，分别乘 ${i}。`,
          `${d} × ${i} + ${y} × ${i} = ${o}。`,
          `每辆小火车有${s}个座位，${i}辆共有几个座位？`,
          [d * i + y, o - 10, o + 10],
        );
      }
      const C = rt(s, i, h),
        j = s * C;
      return h
        ? l(
            `${o}÷${i}×${C} = ?`,
            j,
            "先算一张票多少元，再乘买的张数。",
            `每张 ${s} 元，${C} 张共 ${s} × ${C} = ${j} 元。`,
            `${i}张同价门票共${o}元，买${C}张要多少元？`,
            [j + s, j - s, o],
          )
        : l(
            `${s}×${i}÷${C} = ?`,
            o / C,
            "先算气球总数，再除以组数。",
            `共有 ${o} 个，每组分到 ${o / C} 个。`,
            `每袋${s}个气球，${i}袋拆开平分给${C}组，每组几个？`,
          );
    });
  }
  const qt = ["气球", "木马", "赛车", "座舱"],
    Lt = [
      "点破写着正确答案的气球！",
      "选对木马，让它跳起来！",
      "选对赛车，冲过终点！",
      "选对座舱，坐上摩天轮！",
    ],
    J = () => a.errors.length,
    pt = () => F.some((t, e) => a.tickets >= t && !a.owned.includes(e));
  function ht(t) {
    return {
      qs: t,
      i: 0,
      wrong: [],
      earned: [],
      right: false,
    };
  }
  function X(t, e = false) {
    w = null;
    a.index = t;
    (e || !x()) && (a.sessions[t] = ht(Nt(t, !x() && !t)));
    I();
    Y();
    V();
  }
  function nt() {
    q(
      "#wallet",
      m(
        "shop",
        v("ticket") + "<b>" + a.tickets + "</b><small>奖券</small>",
        "money",
        "",
        H("我的奖券 " + a.tickets + " 张，打开兑奖屋"),
      ),
    );
    q(
      "#settings",
      m(
        "sound",
        k(a.sound ? "sound" : "mute", 24),
        "circle",
        "",
        H(a.sound ? "关闭音效" : "打开音效") + ' aria-pressed="' + a.sound + '"',
      ) + m("help", k("help", 23), "circle", "", H("玩法说明")),
    );
  }
  function St() {
    const t = Z(),
      e = x(),
      n = T(),
      r = Q(n),
      c = w ? "错题重练" : "第 " + (n + 1) + " 关";
    q("#ribbon", "<b>" + c + "</b><i></i>" + P[r][0]);
    const l = e.right ? "<strong>" + L(t.ans) + "</strong>" : "<em>?</em>",
      f = L(t.eq).replace("?", l),
      g = t.ask ? '<div class="ask">' + L(t.ask).replace("，", "，<wbr>") + "</div>" : "";
    select("#question").className =
      (t.ask ? "story " : "") + (t.eq.replaceAll(" ", "").length >= 7 ? "long" : "");
    q("#question", g + '<div id="eq">' + f + "</div>");
    mt();
    const u = e.qs
      .map(
        (p, M) =>
          '<i class="' +
          (e.earned[M] === true ? "ace" : e.earned[M] === false ? "retry" : e.i === M ? "now" : "") +
          '"></i>',
      )
      .join("");
    q("#tracker", '<div class="meter">' + u + "</div><b>" + (e.i + 1) + " / " + e.qs.length + "</b>");
  }
  function mt() {
    const t = select("#eq");
    if (!t) return;
    t.style.fontSize = "";
    const e = select("#question").clientWidth - 5,
      n = t.scrollWidth;
    n > e && (t.style.fontSize = Math.floor((parseFloat(getComputedStyle(t).fontSize) * e) / n) + "px");
  }
  window.addEventListener("resize", mt);
  function gt() {
    const t = Z(),
      e = x(),
      n = Q(T()),
      r = e.wrong[e.wrong.length - 1];
    let c = Lt[n];
    r && (c = +r > +t.ans ? "大了点，试试更小的数。" : "小了点，试试更大的数。");
    e.right && (c = t.why);
    q(
      "#instruction",
      '<div class="tip ' +
        (e.right ? "good" : r ? "try" : "") +
        '">' +
        v(e.right ? "yip" : "pup") +
        "<span>" +
        L(c) +
        "</span></div>",
    );
  }
  function it() {
    const t = x(),
      e = (l, f, g, u = "", p = "") => m(l, v(f) + "<span>" + g + "</span>" + p, "menu " + u),
      n = w ? m("leave", k("back") + "回乐园", "menu") : e("map", "map", "关卡地图"),
      r = t.right
        ? m(E(t) ? "result" : "next", (E(t) ? "看成绩" : "下一题") + k("next"), "menu go")
        : e("hint", "bulb", "提示", "idea"),
      c = e("book", "journal", "错题本", "", J() ? "<i>" + J() + "</i>" : "");
    q("#tools", n + r + c + e("shop", "gift", "兑奖屋", "", pt() ? '<i class="dot"></i>' : ""));
  }
  function Et(t) {
    return t === 1
      ? '<div aria-hidden="true" class="carousel"><i></i></div>'
      : t === 2
        ? '<div aria-hidden="true" class="course"><i></i></div>'
        : t === 3
          ? '<div aria-hidden="true" class="wheel">' +
            U(8)
              .map((e) => '<i style="--n:' + e + '"></i>')
              .join("") +
            "<b></b></div>"
          : "";
  }
  const Kt =
    '<svg viewBox="0 0 56 100" class="thread" aria-hidden="true"><path d="M27 -1C-3 28 56 38 32 62S16 84 34 104" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  function $t() {
    const t = x(),
      e = Z(),
      n = Q(T());
    select("#choices").className = "zone" + n + (t.right ? " resolved" : "");
    q(
      "#choices",
      Et(n) +
        e.opts
          .map((r, c) => {
            const l = t.wrong.includes(r),
              f = t.right && r === e.ans,
              g = l ? " miss" : f ? " hit" : "",
              u =
                '<div class="piece">' +
                (n === 0 ? Kt : "") +
                v("ride" + (4 * n + c), "figure") +
                "<b>" +
                L(r) +
                "</b>" +
                (l || f ? '<span class="stamp">' + k(l ? "close" : "ok") + "</span>" : "") +
                "</div>";
            return m(
              "answer",
              u,
              "item item" + c + g + (r.length >= 3 ? " digits" : ""),
              c,
              H(qt[n] + " " + L(r)) + (l || t.right ? " disabled" : ""),
            );
          })
          .join(""),
    );
  }
  function Y() {
    Ct++;
    select("#game").dataset.region = Q(T());
    nt();
    St();
    gt();
    $t();
    it();
  }
  function ot(t, e = 15, n = false) {
    if (st() || !(t != null && t.animate)) return;
    const r = t.getBoundingClientRect(),
      c = r.left + r.width / 2,
      l = r.top + r.height * 0.45;
    for (let f = 0; f < e; f++) {
      const g = document.createElement("i"),
        u = (Math.PI * 2 * f) / e,
        p = (n ? 100 : 46) + Math.random() * (n ? 185 : 85);
      g.className = "confetti";
      g.style.left = c + "px";
      g.style.top = l + "px";
      g.style.background = ["#ff456d", "#ffba22", "#43cfff", "#f8ff65", "#22dda6", "#af73fa"][f % 6];
      document.body.append(g);
      const M = Math.cos(u) * p,
        z = Math.sin(u) * p - (n ? 122 : 37);
      g.animate(
        [
          {
            transform: "scale(.1)",
          },
          {
            transform: "translate(" + M + "px," + z + "px) rotate(200deg)",
            offset: 0.44,
            opacity: 1,
          },
          {
            transform: "translate(" + M * 1.36 + "px," + (z + p * 1.75) + "px) rotate(560deg)",
            opacity: 0,
          },
        ],
        {
          duration: (n ? 1050 : 640) + Math.random() * 340,
          delay: (f % 4) * 14,
          fill: "both",
          easing: "ease-out",
        },
      ).onfinish = () => g.remove();
    }
  }
  function Ot(t, e) {
    const n = e.getBoundingClientRect(),
      r = select("#wallet").getBoundingClientRect(),
      c = document.createElement("div");
    if (
      ((c.className = "bonus"),
      (c.innerHTML = v("ticket") + "+" + t),
      (c.style.left = n.left + n.width / 2 + "px"),
      (c.style.top = n.top + n.height * 0.45 + "px"),
      document.body.appendChild(c),
      st() || !c.animate)
    ) {
      c.remove();
      return;
    }
    const l = r.left + r.width / 2 - n.left - n.width / 2,
      f = r.top + r.height / 2 - n.top - n.height * 0.45;
    c.animate(
      [
        {
          transform: "translate(-50%,-50%) scale(.6)",
        },
        {
          transform: "translate(-50%,-115%) scale(1.05)",
          offset: 0.37,
        },
        {
          opacity: 1,
          offset: 0.75,
        },
        {
          transform: "translate(calc(-50% + " + l + "px),calc(-50% + " + f + "px)) scale(.35)",
          opacity: 0,
        },
      ],
      {
        duration: 940,
        easing: "ease-in-out",
        fill: "forwards",
      },
    ).onfinish = () => c.remove();
  }
  function yt(t) {
    var g, u;
    const e = x(),
      n = Z(),
      r = n.opts[t];
    if (r === undefined || e.right || e.wrong.includes(r)) return;
    if (r !== n.ans) {
      !w &&
        !e.wrong.length &&
        ((a.errors = a.errors.filter((p) => G(p.q) !== G(n))),
        a.errors.unshift({
          k: a.index,
          q: n,
        }));
      e.wrong.push(r);
      N("oops");
      gt();
      $t();
      it();
      V();
      st() ||
        (u = (g = select(".item" + t + " .piece")).animate) == null ||
        u.call(
          g,
          [0, -6, 6, -3, 3, 0].map((p) => ({
            transform: "translateX(" + p + "px)",
          })),
          {
            duration: 300,
          },
        );
      return;
    }
    const c = !e.wrong.length,
      l = Q(T());
    e.right = true;
    e.earned.push(c);
    w
      ? c && (a.errors = a.errors.filter((p) => G(p.q) !== G(n)))
      : ((a.tickets += c ? 2 : 1), E(e) && (a.best[a.index] = Math.max(a.best[a.index] || 0, ft(e))));
    N(l === 0 ? "pop" : "ding");
    V();
    Y();
    const f = select(".hit");
    ot(f, 20);
    w || Ot(c ? 2 : 1, f);
    f.classList.add("cheer");
  }
  function wt() {
    const t = x();
    !t.right || E(t) || (t.i++, (t.wrong = []), (t.right = false), V(), Y());
  }
  function Qt() {
    q(
      ".lamps",
      [0, 1, 2, 3]
        .map(
          (t) =>
            '<div class="edge e' +
            t +
            '">' +
            U(t % 2 ? 3 : 11)
              .map(() => "<i></i>")
              .join("") +
            "</div>",
        )
        .join(""),
    );
    q(
      "#glints",
      U(10)
        .map(
          (t) =>
            '<i style="left:' +
            ((7 + t * 19) % 100) +
            "%;top:" +
            ((12 + t * 17) % 70) +
            "%;animation-delay:-" +
            t * 0.46 +
            's"></i>',
        )
        .join(""),
    );
  }
  function Tt() {
    R(
      "怎么玩？",
      '<div class="welcome">' +
        v("pup") +
        "<strong>欢迎来到乘除法游乐园！</strong></div><h3>选一个答案</h3><p>看题目，点气球、木马、赛车或座舱上的数字。用电脑时，还能按数字键 1 到 4 选择。</p><h3>赚奖券，领玩偶</h3><p>第一次答对得 2 张奖券，改对得 1 张。点左上角的奖券或下方的“兑奖屋”，就能选玩偶。领奖后会扣掉相应的奖券。</p><h3>卡住了怎么办？</h3><p>可以看提示。答错的题会自动收入错题本。重练时一次答对就能移出，重练不发奖券。</p><h3>自由闯关</h3><p>每关 5 题。地图记录每关一次答对的最高题数，重玩会换题。进度和奖品保存在当前浏览器。</p>",
      m("close", "我知道了", "primary"),
    );
  }
  function Rt() {
    const t = Z(),
      e = T();
    let n = "";
    if (e < 12) {
      const [r, c] = t.eq.match(/\d+/g).map(Number),
        l = e < 6 ? r : r / c;
      n =
        '<div id="groups" class="' +
        (c > 5 ? "many" : "") +
        '" aria-label="' +
        c +
        ' 组圆点">' +
        U(c)
          .map((f) =>
            m(
              "reveal",
              U(l)
                .map(() => "<i></i>")
                .join(""),
              "group",
              "",
              H("第 " + (f + 1) + " 组") + ' aria-pressed="false"',
            ),
          )
          .join("") +
        '</div><small id="subtotal">点一组圆点，数数有几个。</small>';
    }
    R(
      "想一想",
      '<div class="coach">' +
        v("bulb") +
        "<p>" +
        L(t.hint) +
        '</p></div><div class="example">' +
        L(t.eq) +
        "</div>" +
        n,
      m("close", "我来试试", "primary"),
    );
  }
  function zt(t) {
    const e = t.classList.toggle("lit");
    t.setAttribute("aria-pressed", e);
    const n = _(".group.lit").length,
      r = _(".group.lit i").length;
    select("#subtotal").textContent = n
      ? "点亮了 " + n + " 组，共 " + r + " 个圆点。"
      : "点一组圆点，数数有几个。";
  }
  function at(t = Q(T())) {
    Mt = t;
    const [e, n, r] = P[t],
      c = P.map(([f, g], u) =>
        m(
          "tab",
          v("zone" + u) + "<span>" + f + "</span><small>" + g + "</small>",
          "tab",
          u,
          'aria-pressed="' + (u === t) + '"',
        ),
      ).join(""),
      l = r
        .map((f, g) => {
          const u = t * 6 + g,
            p = a.best[u],
            M = a.sessions[u],
            z = u === a.index && !w,
            B = M && !E(M) ? "第 " + (M.i + 1) + " 题" : p !== undefined ? "最佳 " + p + " / 5" : "开始挑战";
          return m(
            "level",
            "<i>" +
              (u + 1) +
              "</i><div><strong>" +
              f +
              "</strong><small>" +
              B +
              "</small></div>" +
              (p === 5 ? k("star", 19) : k("next", 18)),
            "node" + (z ? " current" : "") + (p !== undefined ? " passed" : ""),
            u,
          );
        })
        .join("");
    R(
      "关卡地图",
      '<div class="tabs">' +
        c +
        '</div><div class="chapter"><b>' +
        e +
        "</b><span>完成 " +
        At(t) +
        ' / 6 关</span></div><div class="nodes">' +
        l +
        '</div><p class="progress">已完成 ' +
        ut() +
        " / 24 关，选任意一关就能玩。</p>",
      m("close", "继续游戏", "primary"),
      "atlas",
    );
  }
  function Bt() {
    const t = et
      .map((e, n) => {
        const r = a.owned.includes(n),
          c = F[n] - a.tickets;
        return (
          '<div class="prize ' +
          (r ? "got" : "") +
          '">' +
          v("toy" + n) +
          "<strong>" +
          e +
          "</strong>" +
          m(
            "redeem",
            r ? k("ok", 16) + " 已收藏" : c > 0 ? "还差 " + c + " 张" : v("ticket") + F[n] + " 张兑换",
            r ? "claimed" : c > 0 ? "locked" : "exchange",
            n,
            r || c > 0 ? "disabled" : "",
          ) +
          "</div>"
        );
      })
      .join("");
    R(
      "兑奖屋",
      '<div class="balance">' +
        v("ticket") +
        "<b>" +
        a.tickets +
        " 张奖券</b><span>已收藏 " +
        a.owned.length +
        ' / 4</span></div><div class="toys">' +
        t +
        '</div><p class="progress">' +
        (a.owned.length === 4 ? "全套玩偶都集齐啦！" : "首次答对得 2 张奖券，改对得 1 张。") +
        "</p>",
      m("close", "继续游戏", "primary"),
      "store",
    );
  }
  function Dt(t) {
    !et[t] ||
      a.owned.includes(t) ||
      F[t] > a.tickets ||
      ((a.tickets -= F[t]),
      a.owned.push(t),
      V(),
      nt(),
      it(),
      N("prize"),
      R(
        "兑换成功",
        '<div class="celebrate">' +
          v("toy" + t) +
          "<h3>你获得了" +
          et[t] +
          "！</h3><p>用了 " +
          F[t] +
          " 张奖券，还剩 " +
          a.tickets +
          " 张。</p></div>",
        m("shop", "看收藏", "secondary") + m("close", "继续游戏", "primary"),
      ),
      ot(select(".celebrate img"), 28, true));
  }
  function Ht() {
    const t = J(),
      e = a.errors
        .map(({ k: r, q: c }, l) =>
          m(
            "single",
            "<div><small>第 " +
              (r + 1) +
              " 关 · " +
              jt(r) +
              "</small><strong>" +
              L(c.eq) +
              "</strong>" +
              (c.ask ? "<span>" + L(c.ask) + "</span>" : "") +
              "</div><b>重练 " +
              k("next", 16) +
              "</b>",
            "entry",
            l,
          ),
        )
        .join(""),
      n = t
        ? "<p>重练时一次答对，这道题就会移出错题本。</p>" + e
        : '<div class="celebrate">' +
          v("journal") +
          "<h3>错题本里还没有题目</h3><p>闯关时选错的题会自动记在这里。</p></div>";
    R(
      "错题本" + (t ? "（" + t + "）" : ""),
      n,
      t ? m("practice", "重练 " + Math.min(t, 5) + " 题", "primary") : m("close", "继续游戏", "primary"),
    );
  }
  function ct(t) {
    const e = t === undefined ? a.errors.slice(0, 5) : [a.errors[t]];
    w = ht(
      e.map(({ q: n }) => {
        const r = n.opts.slice(),
          c = Math.floor(Math.random() * 4);
        return {
          ...n,
          opts: r.slice(c).concat(r.slice(0, c)),
        };
      }),
    );
    w.levels = e.map(({ k: n }) => n);
    I();
    Y();
  }
  function bt() {
    const t = x(),
      e = ft(t),
      n = a.index;
    if (!E(t)) return;
    const r = ut() === 24,
      c = w
        ? "这次移出了 " + e + " 道错题。"
        : "本轮获得 " + (5 + e) + " 张奖券，现有 " + a.tickets + " 张。",
      l =
        '<div class="celebrate">' +
        v(e === 5 || r ? "cup" : "yip") +
        "<h3>一次答对 " +
        e +
        " / " +
        t.qs.length +
        " 题</h3><p>" +
        c +
        "</p></div>",
      f = m("retry", k("redo", 18) + " 再玩一次", "secondary"),
      g = w
        ? (J() ? m("book", "查看错题", "secondary") : "") + m("leave", "返回乐园", "primary")
        : f +
          m(
            n === 23 || r ? "map" : "forward",
            n === 23 || r ? "关卡地图" : "下一关 " + k("next", 17),
            "primary",
          );
    R(
      w ? "重练完成" : r ? "24 关全部完成！" : "第 " + (n + 1) + " 关完成！",
      l + (!w && pt() ? m("shop", v("gift") + "去兑奖屋领玩偶 " + k("next", 16), "claim") : ""),
      g,
    );
    N("win");
    ot(select(".celebrate img"), 30, true);
  }
  function Ft(t, e, n) {
    switch (
      (["answer", "sound", "hint", "result", "close", "redeem", "level", "retry", "forward"].includes(t) ||
        N("tap"),
      t)
    ) {
      case "answer":
        yt(e);
        break;
      case "next":
        wt();
        break;
      case "level":
        N("start");
        X(e, a.sessions[e] && E(a.sessions[e]));
        break;
      case "forward": {
        const r = (a.index + 1) % 24;
        N("start");
        X(r, a.sessions[r] && E(a.sessions[r]));
        break;
      }
      case "retry":
        N("start");
        X(a.index, true);
        break;
      case "leave":
        X(a.index);
        break;
      case "shop":
        Bt();
        break;
      case "redeem":
        Dt(e);
        break;
      case "map":
        at();
        break;
      case "tab":
        at(e);
        break;
      case "book":
        Ht();
        break;
      case "hint":
        N("hint");
        Rt();
        break;
      case "reveal":
        zt(n);
        break;
      case "help":
        Tt();
        break;
      case "practice":
        ct();
        break;
      case "single":
        ct(e);
        break;
      case "result":
        bt();
        break;
      case "close":
        I();
        break;
      case "sound":
        a.sound = !a.sound;
        V();
        S.pause();
        nt();
        N("tap");
        break;
    }
  }
  document.addEventListener("click", (t) => {
    if (t.target === K) {
      I();
      return;
    }
    const e = t.target.closest("button[data-act]");
    !e || e.disabled || (!K.hidden && !K.contains(e)) || Ft(e.dataset.act, +e.dataset.v, e);
  });
  document.addEventListener("keydown", (t) => {
    if (K.hidden)
      !t.repeat &&
        !t.ctrlKey &&
        !t.metaKey &&
        !t.altKey &&
        (["1", "2", "3", "4"].includes(t.key) && yt(+t.key - 1),
        t.key === "ArrowRight" && x().right && (E(x()) ? bt() : wt()));
    else if ((t.key === "Escape" && I(), t.key === "Tab")) {
      const e = _("#dialog button:enabled"),
        n = e[0],
        r = e[e.length - 1];
      document.activeElement === (t.shiftKey ? n : r) && (t.preventDefault(), (t.shiftKey ? r : n).focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && S.pause();
  });
  Qt();
  X(a.index);
})();
