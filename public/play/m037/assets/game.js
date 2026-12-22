(() => {
  const getById = (e) => document.getElementById(e),
    E = (e) => [...document.querySelectorAll(e)],
    X = [
      {
        title: "王子的苹果",
        order: [0, 1, 2],
        ops: [2, -1],
        need: [0],
        total: 3,
        text: "王子有3个苹果。",
        answer: [3, 5, 4],
        steps: ["密信说，王子有3个苹果。", "公主有 3＋2＝5个苹果。", "法师有 5－1＝4个苹果。"],
        hint: "h0",
      },
      {
        title: "苹果树下",
        order: [1, 2, 0],
        ops: [1, 2],
        need: [1],
        total: 4,
        text: "公主有4个苹果。",
        answer: [7, 4, 5],
        steps: ["密信说，公主有4个苹果。", "法师有 4＋1＝5个苹果。", "王子有 5＋2＝7个苹果。"],
        hint: "h0",
      },
      {
        title: "花园来信",
        order: [2, 0, 1],
        ops: [-2, 3],
        need: [0],
        total: 5,
        text: "王子有5个苹果。",
        answer: [5, 8, 7],
        steps: ["密信说，王子有5个苹果。", "法师有 5＋2＝7个苹果。", "公主有 5＋3＝8个苹果。"],
        hint: "h1",
      },
      {
        title: "丰收晚宴",
        order: [0, 2, 1],
        ops: [3, -2],
        need: [2],
        total: 7,
        text: "法师有7个苹果。",
        answer: [4, 5, 7],
        steps: ["密信说，法师有7个苹果。", "王子有 7－3＝4个苹果。", "公主有 7－2＝5个苹果。"],
        hint: "h1",
      },
      {
        title: "消失的苹果",
        order: [2, 1, 0],
        ops: [-1, -3],
        need: [0],
        total: 6,
        text: "王子有6个苹果。",
        answer: [6, 9, 10],
        steps: ["密信说，王子有6个苹果。", "公主有 6＋3＝9个苹果。", "法师有 9＋1＝10个苹果。"],
        hint: "h2",
      },
      {
        title: "野餐篮子",
        order: [1, 0, 2],
        ops: [-3, 2],
        need: [2],
        total: 4,
        text: "法师有4个苹果。",
        answer: [2, 5, 4],
        steps: ["密信说，法师有4个苹果。", "王子有 4－2＝2个苹果。", "公主有 2＋3＝5个苹果。"],
        hint: "h2",
      },
      {
        title: "果园访客",
        order: [0, 1, 2],
        ops: [3, 1],
        need: [2],
        total: 10,
        text: "法师有10个苹果。",
        answer: [6, 9, 10],
        steps: ["密信说，法师有10个苹果。", "公主有 10－1＝9个苹果。", "王子有 9－3＝6个苹果。"],
        hint: "h2",
      },
      {
        title: "苹果派对",
        order: [2, 0, 1],
        ops: [-3, 4],
        need: [2],
        total: 8,
        text: "法师有8个苹果。",
        answer: [5, 9, 8],
        steps: ["密信说，法师有8个苹果。", "王子有 8－3＝5个苹果。", "公主有 5＋4＝9个苹果。"],
        hint: "h0",
      },
      {
        title: "金币宝箱",
        order: [1, 0, 2],
        ops: [2, 1],
        need: [1, 0],
        total: 10,
        text: "公主和王子一共有10枚金币。",
        answer: [6, 4, 7],
        steps: [
          "公主比王子少2枚金币。",
          "去掉多出来的部分，公主有 （10－2）÷2＝4枚金币。",
          "王子有 4＋2＝6枚金币。",
          "法师有 6＋1＝7枚金币。",
        ],
        hint: "h3",
      },
      {
        title: "集市奇遇",
        order: [2, 1, 0],
        ops: [-1, 3],
        need: [2, 1],
        total: 11,
        text: "法师和公主一共有11枚金币。",
        answer: [8, 5, 6],
        steps: [
          "公主比法师少1枚金币。",
          "去掉多出来的部分，公主有 （11－1）÷2＝5枚金币。",
          "法师有 5＋1＝6枚金币。",
          "王子有 5＋3＝8枚金币。",
        ],
        hint: "h3",
      },
      {
        title: "许愿喷泉",
        order: [0, 2, 1],
        ops: [3, -2],
        need: [2, 1],
        total: 10,
        text: "法师和公主一共有10枚金币。",
        answer: [3, 4, 6],
        steps: [
          "公主比法师少2枚金币。",
          "去掉多出来的部分，公主有 （10－2）÷2＝4枚金币。",
          "法师有 4＋2＝6枚金币。",
          "王子有 6－3＝3枚金币。",
        ],
        hint: "h3",
      },
      {
        title: "国王的奖赏",
        order: [1, 2, 0],
        ops: [-2, -1],
        need: [2, 0],
        total: 11,
        text: "法师和王子一共有11枚金币。",
        answer: [5, 8, 6],
        steps: [
          "王子比法师少1枚金币。",
          "去掉多出来的部分，王子有 （11－1）÷2＝5枚金币。",
          "法师有 5＋1＝6枚金币。",
          "公主有 6＋2＝8枚金币。",
        ],
        hint: "h3",
      },
      {
        title: "钟楼探秘",
        order: [2, 0, 1],
        ops: [1, 2],
        need: [2, 1],
        total: 13,
        text: "法师和公主一共有13枚金币。",
        answer: [6, 8, 5],
        steps: [
          "法师到公主，先加1再加2。法师比公主少3枚金币。",
          "去掉多出来的部分，法师有 （13－3）÷2＝5枚金币。",
          "王子有 5＋1＝6枚金币。",
          "公主有 6＋2＝8枚金币。",
        ],
        hint: "h3",
      },
      {
        title: "商队归来",
        order: [0, 1, 2],
        ops: [-3, 1],
        need: [0, 2],
        total: 16,
        text: "王子和法师一共有16枚金币。",
        answer: [9, 6, 7],
        steps: [
          "王子到法师，先减3再加1。法师比王子少2枚金币。",
          "去掉多出来的部分，法师有 （16－2）÷2＝7枚金币。",
          "公主有 7－1＝6枚金币。",
          "王子有 6＋3＝9枚金币。",
        ],
        hint: "h3",
      },
      {
        title: "舞会门票",
        order: [2, 1, 0],
        ops: [2, -2],
        need: [2, 0],
        total: 12,
        text: "法师和王子一共有12枚金币。",
        answer: [6, 8, 6],
        steps: [
          "法师到王子，先加2再减2。两人一样多。",
          "法师有 12÷2＝6枚金币。",
          "公主有 6＋2＝8枚金币。",
          "王子有 8－2＝6枚金币。",
        ],
        hint: "h7",
      },
      {
        title: "金库之谜",
        order: [1, 0, 2],
        ops: [-2, 3],
        need: [1, 2],
        total: 21,
        text: "公主和法师一共有21枚金币。",
        answer: [8, 10, 11],
        steps: [
          "公主到法师，先减2再加3。公主比法师少1枚金币。",
          "去掉多出来的部分，公主有 （21－1）÷2＝10枚金币。",
          "王子有 10－2＝8枚金币。",
          "法师有 8＋3＝11枚金币。",
        ],
        hint: "h3",
      },
      {
        title: "蓝宝石之光",
        order: [0, 1, 2],
        ops: [1, 2],
        need: [0, 1, 2],
        total: 16,
        text: "三个人一共有16颗宝石。",
        answer: [4, 5, 7],
        steps: [
          "以王子为准，公主多1颗宝石，法师多3颗宝石。",
          "去掉多出来的部分，王子有 （16－4）÷3＝4颗宝石。",
          "公主有 4＋1＝5颗宝石。",
          "法师有 5＋2＝7颗宝石。",
        ],
        hint: "h4",
      },
      {
        title: "星夜城堡",
        order: [2, 1, 0],
        ops: [-2, 1],
        need: [2, 1, 0],
        total: 18,
        text: "三个人一共有18颗宝石。",
        answer: [6, 5, 7],
        steps: [
          "以公主为准，法师多2颗宝石，王子多1颗宝石。",
          "去掉多出来的部分，公主有 （18－3）÷3＝5颗宝石。",
          "法师有 5＋2＝7颗宝石。",
          "王子有 5＋1＝6颗宝石。",
        ],
        hint: "h4",
      },
      {
        title: "魔法镜子",
        order: [1, 2, 0],
        ops: [0, -2],
        need: [1, 2],
        total: 12,
        text: "公主和法师一共有12颗宝石。",
        answer: [6, 4, 8],
        steps: [
          "把公主的数量看成一份，法师有2份，王子有2份－2。",
          "公主和法师合计 3份。每份是 12÷3＝4。",
          "法师有 4×2＝8颗宝石。",
          "王子有 8－2＝6颗宝石。",
        ],
        hint: "h5",
      },
      {
        title: "双子星塔",
        order: [2, 0, 1],
        ops: [0, 1],
        need: [0, 1],
        total: 21,
        text: "王子和公主一共有21颗宝石。",
        answer: [10, 11, 5],
        steps: [
          "把法师的数量看成一份，王子有2份，公主有2份＋1。",
          "王子和公主合计 4份＋1。每份是 （21－1）÷4＝5。",
          "王子有 5×2＝10颗宝石。",
          "公主有 10＋1＝11颗宝石。",
        ],
        hint: "h5",
      },
      {
        title: "月光密室",
        order: [1, 0, 2],
        ops: [1, 0],
        need: [1, 2],
        total: 11,
        text: "公主和法师一共有11颗宝石。",
        answer: [4, 3, 8],
        steps: [
          "把公主的数量看成一份，王子有1份＋1，法师有2份＋2。",
          "公主和法师合计 3份＋2。每份是 （11－2）÷3＝3。",
          "王子有 3＋1＝4颗宝石。",
          "法师有 4×2＝8颗宝石。",
        ],
        hint: "h5",
      },
      {
        title: "魔法阵",
        order: [0, 2, 1],
        ops: [-2, 0],
        need: [0, 2, 1],
        total: 26,
        text: "三个人一共有26颗宝石。",
        answer: [8, 12, 6],
        steps: [
          "把王子的数量看成一份，法师有1份－2，公主有2份－4。",
          "三个人合计 4份－6。每份是 （26＋6）÷4＝8。",
          "法师有 8－2＝6颗宝石。",
          "公主有 6×2＝12颗宝石。",
        ],
        hint: "h5",
      },
      {
        title: "王冠的秘密",
        order: [2, 1, 0],
        ops: [0, -3],
        need: [2, 1, 0],
        total: 22,
        text: "三个人一共有22颗宝石。",
        answer: [7, 10, 5],
        steps: [
          "把法师的数量看成一份，公主有2份，王子有2份－3。",
          "三个人合计 5份－3。每份是 （22＋3）÷5＝5。",
          "公主有 5×2＝10颗宝石。",
          "王子有 10－3＝7颗宝石。",
        ],
        hint: "h5",
      },
      {
        title: "国王的考验",
        order: [0, 1, 2],
        ops: [0, 0],
        need: [0, 1, 2],
        total: 21,
        text: "三个人一共有21颗宝石。",
        answer: [3, 6, 12],
        steps: [
          "把王子的数量看成一份，公主有2份，法师有4份。",
          "三个人合计 7份。每份是 21÷7＝3。",
          "公主有 3×2＝6颗宝石。",
          "法师有 6×2＝12颗宝石。",
        ],
        hint: "h5",
      },
    ],
    _ = (e) => e,
    b = ["王子", "公主", "法师"],
    j = ["个苹果", "枚金币", "颗宝石"],
    ee = ["苹果花园", "金币集市", "宝石城堡"],
    ge = {
      star: "M10.6 3.4q1.4-2.7 2.8 0l2.45 4.9 5 .74q2.3.32.75 2L18 14.8l.83 5.1q.4 2.4-1.9 1.21L12 18.6 7.1 21.1q-2.35 1.1-1.95-1.2l.9-5.1-3.7-3.8Q.7 9.4 3 9l5.1-.7Z",
      talk: "M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12",
      off: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      reset: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
      yes: "M4 12l5 5L20 6",
      next: "M5 12h14m-7-7 7 7-7 7",
      close: "M5 5l14 14M19 5 5 19",
      minus: "M5 12h14",
      plus: "M5 12h14M12 5v14",
    },
    d = (e, t = "") =>
      `<svg class="s ${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ge[e]}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${e === "star" ? 1.5 : e === "yes" ? 3.6 : 2.6}" fill="${e === "star" ? "currentColor" : "none"}"/></svg>`,
    m = (e, t = "", n = "") =>
      `<img draggable="false" class="${t}" src="${_("./art/" + e + ".webp")}" alt="${n}">`,
    B = (e, t = "") => m("p" + e, t, b[e]),
    te = (e = "fruit") => m("i" + g, e, j[g].slice(1)),
    ne = "silent_royal_24_v1";
  let w = {};
  try {
    w = JSON.parse(localStorage.getItem(ne)) || {};
  } catch {}
  const ae = (e) => Number.isInteger(e) && e >= 0 && e < X.length;
  let c = ae(w.idx) ? w.idx : 0,
    f = w.muted === true,
    h = X.map((e, t) => {
      var n;
      return [1, 2, 3].includes((n = w.stars) == null ? undefined : n[t]) ? w.stars[t] : 0;
    }),
    D = X.map((e, t) => {
      var s;
      let n = (s = w.drafts) == null ? undefined : s[t];
      return !n ||
        !Array.isArray(n.v) ||
        n.v.length !== 3 ||
        !n.v.every((r) => r === null || (Number.isInteger(r) && r >= 0 && r <= 30)) ||
        !Number.isInteger(n.h) ||
        n.h < 0 ||
        n.h > 5
        ? null
        : {
            v: n.v,
            read: !!n.read,
            h: n.h,
          };
    }),
    i,
    g,
    o,
    C,
    A,
    P,
    R = 0,
    W = null;
  const N = new Audio(),
    x = new Audio();
  N.preload = x.preload = "none";
  function L() {
    x.pause();
    W = null;
    E(".speaking").forEach((e) => e.classList.remove("speaking"));
  }
  x.onended = L;
  function se(e, t, n) {
    if (f) return;
    e === x && (L(), n && ((W = n), n.classList.add("speaking")));
    e.volume = e === N ? 0.43 : 1;
    e.src = _("./audio/" + t + ".mp3");
    let s = e.play();
    s &&
      s.catch((r) => {
        r.name !== "AbortError" && e === x && !f && (L(), T("声音未能播放，请检查音频文件。"));
      });
  }
  function l(e) {
    se(N, e);
  }
  function M(e, t) {
    se(x, e, t);
  }
  function k() {
    try {
      localStorage.setItem(
        ne,
        JSON.stringify({
          idx: c,
          muted: f,
          stars: h,
          drafts: D,
        }),
      );
    } catch {}
  }
  function T(e) {
    clearTimeout(C);
    getById("toast").textContent = e;
    getById("toast").hidden = false;
    C = setTimeout(() => (getById("toast").hidden = true), 2250);
  }
  const V = (e) => e.reduce((t, n) => t + n, 0),
    Q = () => V(h),
    O = () => h.filter(Boolean).length;
  function H() {
    getById("mute").innerHTML = d(f ? "off" : "talk");
    getById("mute").setAttribute("aria-label", f ? "打开声音" : "关闭声音");
    getById("mute").setAttribute("aria-pressed", String(!f));
  }
  function I(e, t) {
    f && ((f = false), H(), k());
    W === t && !x.paused ? L() : M(e, t);
  }
  function re() {
    getById("score").innerHTML = d("star") + `<b>${Q()}</b><small>/72</small>`;
  }
  function ye() {
    getById("mapIcon").innerHTML = m("map");
    getById("cap").innerHTML = m("crown");
    getById("hint").innerHTML = m("light") + "提示";
    getById("submit").innerHTML = d("yes") + "提交答案";
    E('[data-do="intro"]')[0].innerHTML = d("talk");
    E('[data-do="reset"]')[0].innerHTML = d("reset");
    H();
    re();
  }
  function z(e) {
    return `<button data-do="trial" data-i="${e}" aria-label="试算${b[e]}的数量" class="person p${e}">${B(e)}<b>${b[e]}</b><span data-value="${e}"></span></button>`;
  }
  function Y(e) {
    const [t, n] = i.order.slice(e, e + 2),
      s = i.ops[e];
    return `<div class="eq" id="eq${e}">${z(t)}<strong>${s < 0 ? "−" : "+"}</strong><div class="many">${s ? te().repeat(Math.abs(s)) : z(t)}</div><div class="scale">${m("scale", "", "天平两边相等")}<small></small></div>${z(n)}</div>`;
  }
  function we(e) {
    return `<div class="answer p${e}" id="a${e}"><button data-do="trial" data-i="${e}" class="who" aria-label="试算${b[e]}的数量">${B(e)}<b>${b[e]}</b></button><div class="stepper"><button aria-label="${b[e]}减少" data-do="dec" data-i="${e}">${d("minus")}</button><input id="n${e}" aria-label="${b[e]}的${j[g].slice(1)}数量" type="text" maxlength="2" inputmode="numeric" autocomplete="off" placeholder="?" enterkeyhint="${e === 2 ? "done" : "next"}" value="${o.v[e] ?? ""}"><button aria-label="${b[e]}增加" data-do="inc" data-i="${e}">${d("plus")}</button></div>${te()}</div>`;
  }
  function oe() {
    const e = getById("letter");
    e.classList.toggle("opened", o.read);
    e.innerHTML =
      m("envelope") +
      (o.read
        ? `<span>${i.text.replace(/\d+/, (t) => "<em>" + t + "</em>")}</span>${d("talk")}`
        : "<span>拆开国王密信</span>");
    e.setAttribute("aria-label", o.read ? "重听密信，" + i.text : "拆开国王密信");
  }
  function S(e) {
    let [t, n] = i.order.slice(e, e + 2),
      s = i.ops[e],
      r = o.v[t],
      p = o.v[n],
      F = r === null || p === null ? null : (s ? r + s : r * 2) - p;
    return {
      x: r,
      y: p,
      n: s,
      result: F,
    };
  }
  function ie() {
    return i.need.some((e) => o.v[e] === null) ? null : V(i.need.map((e) => o.v[e]));
  }
  function le() {
    E("[data-value]").forEach((e) => {
      e.textContent = o.v[+e.dataset.value] ?? "";
    });
    for (let e = 0; e < 2; e++) {
      const { x: t, y: n, n: s, result: r } = S(e),
        p = getById("eq" + e).querySelector(".scale");
      p.className = "scale " + (r === null ? "" : r === 0 ? "ok" : r < 0 ? "low" : "high");
      p.querySelector("small").textContent =
        r === null ? "" : (s ? t + s : t + t) + (r === 0 ? "＝" : r < 0 ? "＜" : "＞") + n;
    }
  }
  function J(e, t = false) {
    ae(e) &&
      (U(false),
      (c = e),
      (g = Math.floor(e / 8)),
      (i = X[e]),
      (R = 0),
      (!D[e] || t) &&
        (D[e] = {
          v: [null, null, null],
          read: false,
          h: 0,
        }),
      (o = D[e]),
      (getById("level").innerHTML = `第 ${c + 1} 关 <span>·</span> ${i.title}`),
      (getById("ask").innerHTML = `天平两边一样多，大家各有几${j[g]}？`),
      (getById("equations").innerHTML = Y(0) + Y(1)),
      (getById("answers").innerHTML = [0, 1, 2].map(we).join("")),
      oe(),
      le(),
      k(),
      window.scrollTo(0, 0));
  }
  function ce(e, t) {
    t > 30 && ((t = 30), T("每人最多填 30 哦"));
    t < 0 && (t = 0);
    o.v[e] = t;
    getById("n" + e).value = t ?? "";
    getById("a" + e).classList.remove("missing");
    le();
    k();
  }
  function Z(e) {
    e.classList.remove("pulse");
    e.offsetWidth;
    e.classList.add("pulse");
  }
  function q(e, t) {
    const n = o.v[e] ?? 0;
    if (t > 0 && n === 30) return T("每人最多填 30 哦");
    ce(e, n + t);
    l(t < 0 ? "down" : "bump");
  }
  function xe(e) {
    const t = getById("n" + e);
    t.focus();
    t.select();
    Z(getById("a" + e));
    l("pop");
  }
  function Le() {
    if (o.read) {
      I("l" + (c + 1), getById("letter"));
      return;
    }
    o.read = true;
    oe();
    k();
    Z(getById("letter"));
    l("magic");
    M("l" + (c + 1), getById("letter"));
  }
  function de() {
    return o.read
      ? false
      : (T("先拆开国王密信，找出关键线索！"),
        M("need"),
        Z(getById("letter")),
        getById("letter").scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        }),
        true);
  }
  function ue() {
    if (de()) return;
    if (o.v.includes(null)) {
      o.v.forEach((r, p) => {
        r === null && getById("a" + p).classList.add("missing");
      });
      T("还有问号没填，试着算一算吧！");
      l("soft");
      getById("n" + o.v.indexOf(null)).focus();
      return;
    }
    const e = S(0).result === 0 && S(1).result === 0,
      t = ie() === i.total;
    if (!e || !t) {
      l("soft");
      Me(e);
      M(e ? "letter" : "again");
      return;
    }
    const n = O() < 24;
    R = o.h === 0 ? 3 : o.h <= 3 ? 2 : 1;
    h[c] = Math.max(h[c], R);
    D[c] = null;
    k();
    re();
    const s = n && O() === 24;
    ve(s);
    ke();
    l("chime");
    M(s ? "end" : c % 2 ? "great" : "good");
  }
  function Oe(e, t, n) {
    switch (
      (e !== "letter" && e !== "intro" && e !== "read" && e !== "inc" && e !== "dec" && e !== "trial" && L(),
      e !== "mute" && (getById("toast").hidden = true),
      e)
    ) {
      case "mute":
        f = !f;
        H();
        k();
        f ? N.pause() : l("pop");
        T(f ? "声音已关闭" : "声音已开启");
        break;
      case "intro":
        I("intro", n);
        break;
      case "map":
        l("pop");
        G(g);
        break;
      case "stars":
        l("pop");
        Fe();
        break;
      case "tab":
        l("pop");
        G(t);
        break;
      case "select":
        l("magic");
        J(t);
        break;
      case "help":
        l("pop");
        Ae();
        break;
      case "letter":
        Le();
        break;
      case "inc":
        q(t, 1);
        break;
      case "dec":
        q(t, -1);
        break;
      case "trial":
        xe(t);
        break;
      case "hint":
        de() || (l("pop"), $(Math.max(1, o.h)));
        break;
      case "more":
        $(t);
        l("pop");
        break;
      case "read":
        I(n.dataset.voice, n);
        break;
      case "submit":
        ue();
        break;
      case "close":
        l("back");
        U();
        break;
      case "reset":
        l("back");
        v(
          "重玩本关？",
          "<p>清空本关的填写内容和提示记录，获得的星星会保留。</p>" +
            y(u("close", "继续玩", "purple"), u("restart", "重新开始")),
        );
        break;
      case "restart":
        l("magic");
        J(c, true);
        break;
      case "next":
        l("magic");
        J(t);
        break;
      case "proof":
        Se();
        break;
      case "return":
        ve(false);
        break;
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-do]");
    t ? Oe(t.dataset.do, Number(t.dataset.i), t) : e.target === getById("backdrop") && U();
  });
  getById("answers").addEventListener("input", (e) => {
    let t = e.target;
    if (!t.matches("input")) return;
    let n = t.value
      .replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 65248))
      .replace(/\D/g, "")
      .slice(0, 2);
    ce(+t.id[1], n === "" ? null : Number(n));
  });
  getById("answers").addEventListener("focusin", (e) => {
    e.target.matches("input") && e.target.select();
  });
  document.addEventListener("keydown", (e) => {
    if (!getById("backdrop").hidden) {
      if ((e.key === "Escape" && (e.preventDefault(), U()), e.key === "Tab")) {
        const n = E("#window button"),
          s = n[0],
          r = n[n.length - 1];
        e.shiftKey && (document.activeElement === s || document.activeElement === getById("window"))
          ? (e.preventDefault(), r.focus())
          : !e.shiftKey && document.activeElement === r && (e.preventDefault(), s.focus());
      }
      return;
    }
    if (!e.target.matches("input")) return;
    const t = +e.target.id[1];
    e.key === "Enter" &&
      (e.preventDefault(), t < 2 ? getById("n" + (t + 1)).focus() : (e.target.blur(), ue()));
    ["ArrowUp", "ArrowDown"].includes(e.key) && (e.preventDefault(), q(t, e.key === "ArrowUp" ? 1 : -1));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (L(), N.pause());
  });
  function ke() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let e = getById("particles");
    e.innerHTML = Array.from(
      {
        length: 45,
      },
      (t, n) =>
        `<i style="left:${Math.random() * 100}%;background:${["#ffa523", "#f95585", "#5cf3d3", "#9376f3", "#fdeb49"][n % 5]};animation-delay:${Math.random() * 0.69}s;--dx:${Math.random() * 150 - 75}px"></i>`,
    ).join("");
    setTimeout(() => e.replaceChildren(), 2700);
  }
  function u(e, t, n = "green", s = -1) {
    return `<button class="big ${n}" data-do="${e}" data-i="${s}">${t}</button>`;
  }
  const y = (...e) => '<div class="actions">' + e.join("") + "</div>",
    K = (e, t = "听一听") =>
      `<button class="speak" data-do="read" data-voice="${e}">${d("talk")}${t}</button>`,
    pe = (e) => [1, 2, 3].map((t) => d("star", t > e ? "empty" : "lit")).join("");
  function v(e, t, n = "") {
    getById("backdrop").hidden && (A = document.activeElement);
    getById("backdrop").hidden = false;
    getById("game").setAttribute("inert", "");
    document.body.classList.add("lock");
    const s = getById("window");
    s.className = n;
    s.innerHTML = `<button class="mini close" data-do="close" aria-label="关闭">${d("close")}</button><h2 id="subject">${e}</h2>${t}`;
    s.focus({
      preventScroll: true,
    });
    s.scrollTop = 0;
  }
  function U(e = true) {
    L();
    getById("toast").hidden = true;
    getById("backdrop").hidden = true;
    getById("game").removeAttribute("inert");
    document.body.classList.remove("lock");
    e &&
      A != null &&
      A.isConnected &&
      !A.matches("input") &&
      A.focus({
        preventScroll: true,
      });
    getById("window").replaceChildren();
  }
  function G(e) {
    P = e;
    let t = ee
        .map(
          (s, r) =>
            `<button class="${r === e ? "selected" : ""}" data-do="tab" data-i="${r}">${m("i" + r)}${s}</button>`,
        )
        .join(""),
      n = X.map((s, r) =>
        Math.floor(r / 8) === e
          ? `<button class="tile ${r === c ? "here" : ""}" data-do="select" data-i="${r}"><b>${r + 1}</b><span>${s.title}</span><div>${pe(h[r])}</div></button>`
          : "",
      ).join("");
    v(
      "王国地图",
      `<div class="mapinfo">已通关 ${O()} / 24 <span>${d("star", "lit")} ${Q()} / 72</span></div><nav>${t}</nav><div class="grid">${n}</div><p class="note">${["入门 · 顺着算，也可以倒着推", "进阶 · 用总数和差来推理", "挑战 · 试试平均分和倍数"][P]}</p>`,
      "mapbox",
    );
  }
  function Fe() {
    const e = O() === 24;
    v(
      e ? "王国智慧勋章" : "我的星星",
      `<div class="award">${m("crown")}<div>${d("star", "lit")}${Q()} / 72</div></div><p>${e ? "你已经破解了王国的全部密信！" : "再解开 " + (24 - O()) + " 封密信，赢取王国智慧勋章。"}</p><div class="badges">${ee.map((t, n) => `<div>${m("i" + n)}${t}<b>${V(h.slice(8 * n, 8 * n + 8))} / 24</b></div>`).join("")}</div><p class="note">独立解出得三星，查看思路或第一步得两星，查看完整解法得一星。每关保留最好成绩。</p>` +
        y(u("map", "去选关", "purple"), u("close", "继续解谜")),
    );
  }
  function Ae() {
    v(
      "王国布告",
      `<div class="prose"><p>国王禁止说出数字，大家只好用天平传递消息。你能破解密信吗？</p>${K("intro", "听布告")}<h3>看天平</h3><p>头像代表这个人手里的数量，天平两边一样多。遇到两个相同的头像，就把数量加两遍。</p>${K("t" + (g + 1), "本章小窍门")}<h3>拆密信，填答案</h3><p>点密信获得线索。点头像或问号输入数量，也可以按加减按钮。天平较低的一侧数量更多。</p><p>两架天平都平衡，并且符合密信，就能通关。点左上角选关，随时可以重玩。</p>${K("guide", "听玩法")}</div>` +
        y(u("close", "我知道了")),
    );
  }
  function $(e) {
    const t = [
      "把密信告诉你的数量先填上，再沿着天平往下算。",
      "密信给了中间那个人的数量。第一架天平倒着算，第二架顺着算。",
      "从第二架天平倒推。原来加的要减，原来减的要加。",
      "先比一比密信里的两个人相差多少，把多出的部分拿走，再平分。",
      "先让三个人的数量变得一样多，再平均分。",
      "看到两个相同的头像了吗？把同一个人的数量加两遍，也就是乘以二。",
      "",
      "先比较两个人的数量。如果一样多，就能直接平分总数。",
    ];
    if (!o.h && e === 1) {
      v(
        "需要一点提示吗？",
        '<p>可以从一个小提示开始，自己继续推理。</p><p class="note">独立解出得三星，看思路或第一步得两星，看完整解法得一星。可重玩挑战三星。</p>' +
          y(u("close", "再想想", "purple"), u("more", "看提示", "green", 2)),
      );
      return;
    }
    e = Math.max(2, e);
    o.h = e;
    k();
    let n = `<p class="idea">${t[+i.hint[1]]}</p>${K(i.hint, "听提示")}`;
    e >= 3 && (n += fe(e === 3 ? 1 : i.steps.length));
    v(
      ["", "", "想一想", "先算这一步", "解题过程"][e],
      n +
        y(u("close", "去试试"), e < 4 ? u("more", e === 2 ? "看第一步" : "看完整解法", "purple", e + 1) : ""),
    );
    e === 2 && M(i.hint, document.querySelector("#window .speak"));
  }
  function fe(e) {
    return (
      "<ol>" +
      i.steps
        .slice(0, e)
        .map((t) => "<li>" + t + "</li>")
        .join("") +
      "</ol>"
    );
  }
  function me() {
    const e = [0, 1].map((n) => {
        const { x: s, y: r, n: p, result: F } = S(n),
          he =
            s +
            (p < 0 ? " − " : " + ") +
            (p ? Math.abs(p) : s) +
            (F < 0 ? " ＜ " : F > 0 ? " ＞ " : " ＝ ") +
            r;
        return `<div class="check ${F ? "bad" : ""}"><b>天平${n ? "二" : "一"}</b><span>${he}</span>${d(F ? "close" : "yes")}</div>`;
      }),
      t = ie() === i.total;
    return (
      '<div class="verify">' +
      e.join("") +
      `<div class="check ${t ? "" : "bad"}"><b>密信</b><span>${i.need.map((n) => o.v[n]).join(" + ")} ${t ? "＝" : "≠"} ${i.total}</span>${d(t ? "yes" : "close")}</div></div>`
    );
  }
  function Me(e) {
    const t = S(0).result === 0 ? 1 : 0,
      n = S(t).result,
      s = e
        ? "两架天平都平了！再看看密信，" + i.text
        : "第" +
          (t ? "二" : "一") +
          "架天平" +
          (n > 0 ? "左" : "右") +
          "边多了 " +
          Math.abs(n) +
          j[g] +
          "。试着让两边一样多。";
    v("再检查一下", `<p>${s}</p>${me()}` + y(u("hint", "看提示", "purple"), u("close", "再试试")));
  }
  function be() {
    return (
      '<div class="trio">' +
      b.map((e, t) => `<div>${B(t)}<b>${e} ${i.answer[t]}</b></div>`).join("") +
      "</div>"
    );
  }
  function ve(e) {
    let t = (c + 1) % X.length;
    c === 23 && O() < 24 && (t = h.indexOf(0));
    v(
      e ? "王国智慧勋章" : "解密成功！",
      `<div class="winstars">${e ? m("crown") : pe(R)}</div><p>${e ? "全部 24 封密信都破解了！" : "两架天平都平衡，密信也对上了！"}</p>${be()}${me()}` +
        y(
          u("proof", "看解法", "purple"),
          (O() === 24 && c === 23) || e
            ? u("stars", "查看奖励")
            : u("next", (t === c + 1 ? "下一关" : "去第 " + (t + 1) + " 关") + d("next"), "green", t),
        ),
      "win",
    );
  }
  function Se() {
    v("解题过程", "<p>" + i.text + "</p>" + fe(i.steps.length) + be() + y(u("return", "返回通关页")));
  }
  ye();
  J(c);
})();
