(() => {
  const We = {},
    c = (e) => document.querySelector(e),
    ke = (e) => Array.from(document.querySelectorAll(e)),
    H = c("#panel"),
    ee = c("#voice"),
    ce = c("#fx"),
    Ke = {
      hat: "M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5m4-3v7",
      down: "m6 9 6 6 6-6",
      arrow: "m9 5 7 7-7 7",
      back: "M21 12H3m7-7-7 7 7 7",
      close: "M6 6l12 12M6 18 18 6",
      search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      chart: "M4 4v16h17M9 15v-4m5 4V5m5 10V9",
      cup: "M6 3h12v5q0 7-6 7T6 8ZM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 4v4m-4 2h8",
      grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
      math: "M3 7h7m-3.5-3.5v7M14 7h7M4 15l5 5m-5 0 5-5m5-1h7m-7 5h7",
      geo: "m12 2 5 8H7zM3 14h7v7H3zM21.5 17.5a4 4 0 1 1-.01-.1",
      life: "M3 9l9-7 9 7v11H3zM9 20v-7h6v7",
      fun: "M8 17c0-4-4-4-4-8a8 8 0 0 1 16 0c0 4-4 4-4 8zM10 21h4M10 9l2 2 2-2m-2 2v6",
      star: "M12 2l3.2 6.3 6.8 1-5 5 1.1 7L12 18l-6.1 3.3L7 14.3l-5-5 6.8-1z",
      redo: "M3 10a9 9 0 1 1 2 8M3 4v6h6",
      check: "M4 13l5 5L20 6",
      swap: "M3 8h17l-4-4M21 16H4l4 4",
      note: "M7 5h12v16H5V5h2m2-3h6v5H9zM9 12h6m-6 4h4",
      play: "M7 4l12 8-12 8z",
      stop: "M6 6h12v12H6z",
    };
  function T(e) {
    return `<svg class="ic ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Ke[e]}"/></svg>`;
  }
  ke("i").forEach((e) => (e.outerHTML = T(e.textContent)));
  const L = (e) =>
      Array.from(
        {
          length: e,
        },
        (i, l) => l,
      ),
    k = (e, i) => Math.floor(Math.random() * (i - e + 1)) + e;
  const Te = (e, i, l) => Math.max(i, Math.min(l, e)),
    O = (e) => Number(e.toPrecision(11)),
    ge = (e) => String(e).padStart(2, "0"),
    et = (e) => {
      e = e.slice();
      for (let i = e.length - 1; i > 0; i--) {
        let l = k(0, i);
        [e[i], e[l]] = [e[l], e[i]];
      }
      return e;
    },
    de = (e) =>
      String(e)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    p = (e, i, l = "", n = "", a = "") =>
      `<button type="button" class="${l}" data-do="${e}" data-v="${n}" ${a}>${i}</button>`,
    le = (e, i, l, n = "") =>
      `<svg viewBox="0 0 ${e} ${i}" class="fig ${n}" xmlns="http://www.w3.org/2000/svg">${l}</svg>`,
    E = (e, i, l = "type") =>
      `<div class="seg">${e.map((n, a) => p(l, n, "", a, `aria-pressed="${i === a}"`)).join("")}</div>`,
    Pe = (e, i) =>
      e.map((l, n) => `<option value="${n}" ${i === n ? "selected" : ""}>${l}</option>`).join(""),
    ne = (e, i, l, n, a, t = 1, s = "") =>
      `<label class="slider">${i}<input type="range" data-k="${e}" aria-label="${i}" min="${n}" max="${a}" step="${t}" value="${l}"><b id="val-${e}">${l}${s}</b></label>`,
    _ = (e, i, l, n = 0, a = 9999, t = 1) =>
      `<label class="field">${i}<input aria-label="${i}" type="number" inputmode="${t === 1 ? "numeric" : "decimal"}" id="${e}" value="${l}" step="${t}" min="${n}" max="${a}"></label>`;
  function ae(e) {
    let i = c("#" + e);
    return i.value === "" || !i.checkValidity()
      ? (A("请输入 " + i.min + " 到 " + i.max + (i.step === "1" ? " 之间的整数" : " 之间的有效数字")),
        i.focus(),
        null)
      : Number(i.value);
  }
  const S = (e) => `<div class="result">${e}</div>`,
    M = (e) => `<p class="note">${e}</p>`,
    tt = ["全部工具", "数与运算", "图形几何", "生活应用", "趣味思维", "我的收藏"],
    nt = ["grid", "math", "geo", "life", "fun", "star"],
    te = [
      ["口算闯关", "加减乘除，题量自选", 1, 1, "速算 四则 练习 计算"],
      ["竖式计算", "一步步看懂进位退位", 1, 2, "算式 加减乘除 笔算 余数"],
      ["乘法口诀", "点读九九乘法表", 1, 2, "九九 乘法表 背诵"],
      ["分数实验室", "涂一涂，比较大小", 1, 5, "分子 分母 等值 圆 分数 加法"],
      ["认识钟表", "拨动指针学时间", 3, 2, "时钟 时分 秒 小时 时间"],
      ["单位换算", "长度、质量、面积等", 3, 3, "米 分米 厘米 千米 毫米 时间 容积 升 体积 质量 重量 千克 吨"],
      ["立体图形", "转动模型，探索体积", 2, 5, "正方体 长方体 球 圆柱 圆锥 表面积 棱"],
      ["互动量角器", "拖一拖，认识角度", 2, 4, "角 直角 平角 锐角 钝角"],
      ["数位计数器", "拨珠子，读写大数", 1, 1, "算盘 个十百千万 数字 数位"],
      ["认识人民币", "模拟购物，练习找零", 3, 1, "元角分 付钱 钱币"],
      ["周长与面积", "看图理解计算公式", 2, 3, "平面图形 三角形 正方形 长方形 圆形 平行四边形 梯形"],
      ["统计图表", "动手绘制数据图", 3, 4, "折线 条形 扇形 柱状 平均数 数据"],
      ["因数与倍数", "分解质因数，找公倍数", 1, 5, "最小公倍数 最大公因数 公约数 质数 合数"],
      ["比和百分数", "分数、小数、百分数互转", 1, 6, "分数 比例 比值 百分比 化简"],
      ["找规律", "观察数列，猜下一个", 4, 1, "推理 规律 数列 思维"],
      ["巧算24点", "四张数字牌算出24", 4, 2, "二十四点 24 点 四则 运算 魔法"],
    ],
    De = "math-grove.v1",
    Fe = () => {
      let e = new Date();
      return e.getFullYear() + "-" + ge(e.getMonth() + 1) + "-" + ge(e.getDate());
    };
  let h = {
    sound: true,
    grade: 0,
    fav: [],
    used: [],
    correct: 0,
    answered: 0,
    errors: [],
    day: "",
    best: 0,
  };
  try {
    Object.assign(h, JSON.parse(localStorage.getItem(De)) || {});
  } catch {}
  let P = 0,
    U = -1,
    b = {},
    B = false,
    Y = null,
    Ce = 0,
    Ae,
    R = [],
    Z = "home",
    oe;
  function J() {
    try {
      localStorage.setItem(De, JSON.stringify(h));
    } catch {}
  }
  const fe = (e, i = "art") => We[e] || "./" + i + "/" + e + (i === "art" ? ".webp" : ".mp3");
  function V(e = "tap") {
    h.sound && ((ce.volume = 0.32), (ce.src = fe(e, "audio")), ce.play().catch(() => {}));
  }
  function A(e) {
    let i = H.open ? c("#toast") : c("#msg");
    clearTimeout(Ae);
    i.textContent = e;
    i.classList.add("active");
    Ae = setTimeout(() => i.classList.remove("active"), 2100);
  }
  function ye() {
    const e = c("[data-do=sound]");
    e.innerHTML = T(h.sound ? "sound" : "mute");
    e.setAttribute("aria-label", h.sound ? "关闭音效" : "开启音效");
    c("#grade").value = h.grade;
    c("#gradeText").textContent = c("#grade").selectedOptions[0].text;
    c("#cats").innerHTML = tt
      .map((i, l) => p("cat", T(nt[l]) + i, "", l, `aria-pressed="${P === l}"`))
      .join("");
    c(".daily span").textContent = h.day === Fe() ? "再练一组" : "每日挑战";
  }
  function be() {
    const e = c("#keywords").value.trim();
    let i = L(16).filter(
      (l) =>
        (P === 0 || (P === 5 ? h.fav.includes(l) : te[l][2] === P)) &&
        (!h.grade || te[l][3] <= h.grade) &&
        te[l].join(" ").includes(e),
    );
    P === 5 && i.reverse().sort((l, n) => h.fav.indexOf(n) - h.fav.indexOf(l));
    c("#cards").innerHTML =
      i
        .map((l) => {
          const n = te[l],
            a = h.fav.includes(l);
          return `<article class="tile color${l}">${p("open", `<img src="${fe(l)}" alt="" draggable="false" width="112" height="112"><b>${n[0]}</b><small>${n[1]}</small>`, "launch", l)}${p("fav", T("star"), "fav", l, `aria-label="${a ? "取消收藏" : "收藏"}${n[0]}" aria-pressed="${a}"`)}</article>`;
        })
        .join("") ||
      `<div class="empty">${T(P === 5 ? "star" : "search")}<h3>${P === 5 && !h.fav.length ? "点工具右上角的星星就能收藏" : "没有符合条件的工具"}</h3>${p("all", "查看全部工具", "primary")}</div>`;
  }
  function Me() {
    ye();
    be();
  }
  function we() {
    clearInterval(Ce);
    ee.pause();
    R = [];
    B = false;
    Y = null;
    Se();
  }
  function ze() {
    we();
    H.close();
    document.body.classList.remove("fixed");
    Z = "home";
    U = -1;
    oe != null &&
      oe.isConnected &&
      oe.focus({
        preventScroll: true,
      });
  }
  function Ie(e, i, l = T("book"), n = false) {
    H.className = n ? "wide" : "";
    H.innerHTML = `<div class="top"><h2 id="caption">${l}${e}</h2>${p("close", T("close"), "x", "", 'aria-label="关闭"')}</div><div id="body">${i}</div><div role="status" id="toast"></div>`;
    H.open || ((oe = document.activeElement), document.body.classList.add("fixed"), H.showModal());
    c("#body").scrollTop = 0;
  }
  function Qe(e) {
    we();
    U = e;
    Z = "tool";
    b = {
      type: 0,
    };
    h.used = [e, ...h.used.filter((i) => i !== e)];
    J();
    Ie(te[e][0], '<div id="content"></div>', `<img src="${fe(e)}" alt="">`, [1, 2, 6, 11].includes(e));
    kt[e]();
    V("open");
  }
  function j(e) {
    c("#content").innerHTML = e;
  }
  function at() {
    we();
    U = -1;
    Z = "records";
    const { correct: e, answered: i, used: l, errors: n } = h;
    Ie(
      "学习记录",
      `<div class="metrics"><div><b>${l.length}</b>用过的工具</div><div><b>${i}</b>已答题目</div><div><b>${i ? Math.round((e * 100) / i) + "%" : "—"}</b>答对率</div></div>
 <h3>我的错题本</h3>${
   n.length
     ? `<div class="errorlist">${n
         .slice(0, 5)
         .map((a) => `<div>${de(a.q)} <b>${de(a.a)}</b></div>`)
         .join("")}</div>${p("retry", "重练错题 · " + n.length + " 题", "primary full")}`
     : M("口算、找规律和每日挑战的错题会保存在这里。")
 }
 <h3>最近使用</h3><div class="recent">${
   l
     .slice(0, 6)
     .map((a) => p("open", `<img src="${fe(a)}" alt="">${te[a][0]}`, "", a))
     .join("") || "还没有使用记录"
 }</div>${M("只在当前浏览器保存学习记录和最近 50 道错题。")}`,
      T("chart"),
    );
  }
  const G = ["+", "−", "×", "÷"];
  function Be(e, i) {
    let l = i < 4 ? i : k(0, i === 4 ? 1 : 3),
      n = k(1, e - 1),
      a,
      t;
    if ((l === 0 && ((a = k(1, e - n)), (t = n + a)), l === 1 && (n++, (a = k(1, n)), (t = n - a)), l >= 2)) {
      let s = e < 100 ? Math.min(9, Math.floor(e / 2)) : e === 100 || [1, 2].includes(h.grade) ? 9 : 30;
      n = k(2, s);
      a = k(2, Math.min(h.grade && h.grade < 4 ? 9 : 30, s, Math.floor(e / n)));
      t = n * a;
      l === 3 && ([n, t] = [t, n]);
    }
    return {
      q: `${n} ${G[l]} ${a} = ?`,
      a: t,
      exp: `${n} ${G[l]} ${a} = ${t}，可以用 ${[t + " − " + a + " = " + n, t + " + " + a + " = " + n, t + " ÷ " + a + " = " + n, t + " × " + a + " = " + n][l]} 验算。`,
    };
  }
  function Xe(e) {
    const i = e === 3 ? k(0, 2) : e;
    let l = k(1, 9),
      n = k(2, 9),
      a = L(6).map((t) => [l + n * t, l * 2 ** t, l + (t * (t + 1)) / 2][i]);
    i === 0 && k(0, 1) && (a.reverse(), (n = -n));
    return {
      q: a.slice(0, 5).join("，") + "，？",
      a: a[5],
      exp:
        [
          `每次${n > 0 ? "加" : "减"} ${Math.abs(n)}。`,
          "后一个数是前一个数的 2 倍。",
          "依次加 1、2、3、4、5。",
        ][i] +
        "所以下一个数是 " +
        a[5] +
        "。",
    };
  }
  function it(e, i) {
    let l = k(2, 9),
      n = k(1, 8);
    return i === 2
      ? Xe(e < 3 ? 0 : 3)
      : i === 3
        ? e === 1
          ? {
              q: `${l} 元等于多少角？`,
              a: l * 10,
              exp: "1 元是 10 角。",
            }
          : e === 2
            ? {
                q: `${l} 米等于多少厘米？`,
                a: l * 100,
                exp: "1 米是 100 厘米。",
              }
            : e === 3
              ? {
                  q: `边长 ${l} 厘米的正方形，周长是多少厘米？`,
                  a: l * 4,
                  exp: "正方形的周长是边长的 4 倍。",
                }
              : e === 4
                ? {
                    q: `从 ${l} 时整开始，再过 ${n * 5} 分，分针转过几度？`,
                    a: n * 30,
                    exp: "分针每分钟转 6°。",
                  }
                : e === 5
                  ? {
                      q: `三角形的底为 ${2 * l} 厘米，高为 ${n} 厘米，面积是多少平方厘米？`,
                      a: l * n,
                      exp: "三角形面积 = 底 × 高 ÷ 2。",
                    }
                  : {
                      q: `${l * 100} 的 ${n * 10}% 是多少？`,
                      a: l * n * 10,
                      exp: `${l * 100} × ${n * 10}% = ${l * n * 10}。`,
                    }
        : e >= 5 && i === 4
          ? {
              q: `${l * n} 与 ${l * (n + 1)} 的最大公因数是几？`,
              a: l,
              exp: `这两个数都能被 ${l} 整除，且相差 ${l}。`,
            }
          : Be([0, 20, 100, 100, 1e3, 1e3, 1e3][e], e === 1 ? 4 : 5);
  }
  function Ye(e, i) {
    let l = [];
    for (let n = 0; n < e; n++) {
      let a,
        t = 0;
      do a = i(n);
      while (l.some((s) => s.q === a.q) && ++t < 60);
      l.push(a);
    }
    return l;
  }
  function Ee() {
    let e = b,
      i = U === 14;
    Object.assign(e, {
      op: h.grade === 1 ? 4 : 5,
      range: h.grade === 1 ? 1 : 2,
      size: 1,
      type: h.grade <= 2 && h.grade ? 0 : 3,
    });
    const l = (a, t, s) => "<h3>" + a + "</h3>" + E(t, e[s], s);
    function n() {
      j(
        (i
          ? l("数列规律", ["等差", "翻倍", "递增加数", "混合"], "type")
          : l("运算类型", ["加法", "减法", "乘法", "除法", "加减", "四则"], "op") +
            l("运算范围", ["10 以内", "20 以内", "100 以内", "1000 以内"], "range")) +
          l("每组题量", ["5 题", "10 题", "20 题"], "size") +
          p("goQ", T("play") + "开始练习", "primary full"),
      );
    }
    e.act = (a, t) => {
      if (a === "goQ") {
        let s = [5, 10, 20][e.size];
        ue(
          Ye(s, () => (i ? Xe(e.type) : Be([10, 20, 100, 1e3][e.range], e.op))),
          i ? "找规律" : "口算闯关",
          0,
          i ? "pattern" : "math",
        );
        return;
      }
      e[a] = t;
      n();
    };
    n();
  }
  function Ze() {
    let e = h.grade || 3;
    ue(
      Ye(5, (i) => it(e, i)),
      "每日挑战 · " + "一二三四五六"[e - 1] + "年级",
      0,
      "daily",
    );
  }
  function ue(e, i, l = 0, n = "retry") {
    e.length &&
      (we(),
      (Z = "quiz"),
      (Y = {
        list: e,
        title: i,
        seconds: l,
        kind: n,
        pos: 0,
        answers: [],
        done: false,
      }),
      Ie(i, '<div id="content"></div>', T(n === "daily" ? "cup" : "math")),
      V("open"),
      Ge());
  }
  function Ge() {
    let e = Y,
      i = e.list[e.pos];
    e.done = false;
    let l = L(9)
      .map((n) => p("key", n + 1, "", n + 1))
      .join("");
    if (
      (j(
        `<div class="between"><b>第 ${e.pos + 1} / ${e.list.length} 题</b><b id="clockText">${e.seconds ? e.seconds + " 秒" : "已答对 " + e.answers.filter((n) => n.ok).length + " 题"}</b></div><div class="track"><span style="width:${(e.pos / e.list.length) * 100}%"></span></div><div class="ask ${i.q.length > 16 ? "long" : ""}">${de(i.q)}</div><output id="reply"></output><div id="solve"><div class="keys">${l}${p("erase", "清空")}${p("key", "0", "", "0")}${p("del", "退格")}</div>${p("submit", "确认答案", "primary full")}</div>`,
      ),
      (c("#body").scrollTop = 0),
      e.seconds)
    ) {
      let n = Date.now() + e.seconds * 1e3;
      Ce = setInterval(() => {
        let a = Math.max(0, Math.ceil((n - Date.now()) / 1e3));
        c("#clockText").textContent = a + " 秒";
        a || _e(true);
      }, 130);
    }
  }
  function _e(e = false) {
    let i = Y;
    if (i.done) return;
    let l = c("#reply").textContent;
    if (!e && !l) return A("先输入答案吧");
    clearInterval(Ce);
    i.done = true;
    const n = i.list[i.pos],
      a = !e && Number(l) === n.a;
    i.answers.push({
      ok: a,
      r: n,
    });
    h.answered++;
    h.errors = h.errors.filter((t) => t.q !== n.q);
    a ? (h.correct++, V("yes")) : ((h.errors = [n, ...h.errors].slice(0, 50)), V("try"));
    J();
    c(".track span").style.width = ((i.pos + 1) / i.list.length) * 100 + "%";
    c("#solve").innerHTML =
      `<div class="feedback ${a ? "right" : "wrong"}"><b>${a ? "答对啦！" : (e ? "时间到，" : "再想一想，") + "正确答案是 " + n.a}</b><p>${n.exp}</p></div>${p("nextQ", i.pos + 1 === i.list.length ? "查看成绩" : "下一题" + T("arrow"), "primary full")}`;
  }
  function lt() {
    let e = Y,
      i = e.answers.filter((l) => !l.ok);
    e.finished = true;
    e.kind === "daily" && ((h.day = Fe()), J(), ye());
    V("win");
    j(
      `<div class="success">${T("cup")}<h2>${i.length ? "本轮完成" : "全答对了！"}</h2><p>答对 <b>${e.list.length - i.length}</b> / ${e.list.length} 题</p></div>${i.length ? p("redoMiss", "重练本轮错题", "primary full") : ""}${p("repeat", "再来一组", "soft full")}${p("close", "回到工具箱", "plain full")}`,
    );
  }
  function he(e, i) {
    const l = Y,
      n = c("#reply");
    if (e === "redoMiss")
      return ue(
        l.answers.filter((a) => !a.ok).map((a) => a.r),
        "错题重练",
      );
    if (e === "repeat")
      return l.kind === "daily"
        ? Ze()
        : l.kind === "pattern" || l.kind === "math"
          ? Qe(l.kind === "pattern" ? 14 : 0)
          : ue(et(l.list), l.title);
    if (!l.finished) {
      if (e === "nextQ" && l.done) {
        ++l.pos === l.list.length ? lt() : Ge();
        return;
      }
      if (!l.done) {
        if (e === "submit") return _e();
        e === "erase" && (n.textContent = "");
        e === "del" && (n.textContent = n.textContent.slice(0, -1));
        e === "key" && n.textContent.length < 8 && (n.textContent = String(Number(n.textContent + i)));
      }
    }
  }
  document.addEventListener("keydown", (e) => {
    !H.open ||
      Z !== "quiz" ||
      Y.finished ||
      (/^\d$/.test(e.key) && (e.preventDefault(), he("key", e.key)),
      e.key === "Enter" && (e.preventDefault(), e.repeat || he(Y.done ? "nextQ" : "submit")),
      e.key === "Backspace" && (e.preventDefault(), he("del")));
  });
  const W = "零一二三四五六七八九",
    xe = ["个", "十", "百", "千", "万", "十万", "百万", "千万", "亿"];
  function ie(e, i) {
    return i ? ie(i, e % i) : e;
  }
  function Oe(e, i) {
    let l = ie(e, i);
    return i === l ? "" + e / l : e / l + "/" + i / l;
  }
  function st(e, i, l) {
    let n = [],
      a = String(e),
      t = String(i),
      s = [e + i, e - i, e * i, Math.floor(e / i)][l],
      o = [];
    if (l < 2) {
      let r = 0;
      for (let u = 0; u < Math.max(a.length, t.length); u++) {
        let d = +a[a.length - 1 - u] || 0,
          f = +t[t.length - 1 - u] || 0,
          $ = l ? d - f - r : d + f + r,
          y = xe[u] + "位，" + d + (r ? (l ? " − 1" : " + 1") : "") + G[l] + f;
        $ < 0
          ? ((y += " 不够减，向前一位借 1 当 10，得 " + (10 + $) + "。"), (r = 1))
          : $ >= 10
            ? ((y += " = " + $ + "，写 " + ($ % 10) + "，向前一位进 1。"), (r = 1))
            : ((y += " = " + $ + "。"), (r = 0));
        n.push(y);
      }
      r && n.push("最高位还有进位，在前面写 1。");
    } else if (l === 2)
      (Array.from(t)
        .reverse()
        .forEach((r, u) => {
          let d = e * Number(r);
          t.length > 1 && o.push(`<div>${d}<span style="visibility:hidden">${"0".repeat(u)}</span></div>`);
          n.push(`用${xe[u]}位的 ${r} 乘 ${e}，得到 ${d}${u ? "，这一行向左移 " + u + " 位" : ""}。`);
        }),
        t.length > 1 && n.push("把各行的结果按数位相加，得到 " + s + "。"));
    else {
      let r = 0,
        u = false,
        d = 2,
        f = [],
        $ = [];
      const y = (w, v, g, m = "") =>
          Array.from(String(w))
            .reverse()
            .map(
              (x, I) =>
                `<text x="${(v - I) * 24 + 4}" y="${g * 33 + 27}" class="${m}" text-anchor="middle">${x}</text>`,
            )
            .join(""),
        C = t.length + a.length + 1;
      for (let w = 0; w < a.length; w++) {
        let v = r * 10 + Number(a[w]),
          g = Math.floor(v / i),
          m = t.length + 1 + w;
        if (((r = v % i), !u && g === 0 && w < a.length - 1)) continue;
        u = true;
        f.push(y(g, m, 0, "q"));
        d > 2 && $.push(y(v, m, d - 1));
        $.push(y(g * i, m, d));
        let x = m * 24 + 16;
        $.push(
          `<path d="M${x - 24 * Math.max(String(v).length, String(g * i).length)} ${d * 33 + 32}H${x}" stroke="#6b84a8" stroke-width="1.7"/>`,
        );
        n.push(
          `${v} ÷ ${i}，商 ${g}，减去 ${g * i}，余 ${r}${w < a.length - 1 ? "，落下下一位 " + a[w + 1] : ""}。`,
        );
        d += 2;
        w === a.length - 1 && $.push(y(r, m, d - 1, "q"));
      }
      let z = t.length * 24 + 20;
      return [
        `<div class="longdiv">${le(24 * C + 5, d * 33, `<g fill="#193a62" font-family="Consolas, monospace" font-weight="bold" font-size="29">${y(i, t.length - 1, 1)}${y(e, C - 1, 1)}${f.join("")}${$.join("")}<path d="M${z - 9} 65Q${z} 54 ${z} 34H${C * 24}" fill="none" stroke="#193a62" stroke-width="2"/></g>`)}</div>`,
        n,
        s + (r ? " 余 " + r : ""),
      ];
    }
    return [
      `<div class="vertical"><div>${e}</div><div class="line"><span>${G[l]}</span>${i}</div>${o.length ? '<div class="line parts">' + o.join("") + "</div>" : ""}<strong>${s}</strong></div>`,
      n,
      s,
    ];
  }
  function rt() {
    let e = b;
    function i() {
      let n = e.type,
        [a, t] = [
          [358, 267],
          [702, 458],
          [124, 32],
          [825, 6],
        ][n];
      j(
        E(["加法", "减法", "乘法", "除法"], n) +
          `<div class="row operands">${_("n1", "第一个数", a)}<b>${G[n]}</b>${_("n2", "第二个数", t, n === 3 ? 1 : 0, n >= 2 ? 99 : 9999)}${p("solve", "计算", "primary")}</div>` +
          M("输入整数。第一个数最多四位，乘数和除数最多两位。") +
          '<div id="paper"></div>',
      );
      l();
    }
    function l() {
      const n = ae("n1"),
        a = ae("n2"),
        t = e.type;
      if (n === null || a === null) return;
      if (t === 1 && a > n) return A("被减数要大于或等于减数");
      let [s, o, r] = st(n, a, t);
      c("#paper").innerHTML =
        `<div class="workgrid"><div class="sums">${s}</div><ol>${o.map((u) => "<li>" + u + "</li>").join("")}</ol></div>` +
        S(`${n} ${G[t]} ${a} = ${r}`);
    }
    e.act = (n, a) => {
      n === "type" ? ((e.type = a), i()) : l();
    };
    e.input = () => {
      c("#paper").innerHTML = "";
    };
    i();
  }
  function ot(e, i) {
    let l = e * i,
      n =
        l < 10
          ? "得" + W[l]
          : (l === 10 ? "一" : l >= 20 ? W[Math.floor(l / 10)] : "") + "十" + (l % 10 ? W[l % 10] : "");
    return W[e] + W[i] + n;
  }
  function ct() {
    let e = b;
    Object.assign(e, {
      x: 3,
      y: 7,
      hidden: false,
    });
    let i = [];
    for (let t = 1; t <= 9; t++) for (let s = 1; s <= t; s++) i.push("" + s + t);
    function l() {
      let t = e.x,
        s = e.y,
        o = t * s;
      j(
        `<div class="expression"><b>${t} × ${s} = ${o}</b><span>${ot(t, s)}</span>${p("read", T("sound"), "soft", "", 'aria-label="听这一句"')}</div><div class="times">${i.map((r) => p("cell", e.hidden && r !== "" + t + s ? "?" : r[0] * r[1], r === "" + t + s ? "selected" : "", r, `style="grid-row:${r[1]};grid-column:${r[0]}" aria-label="${r[0]}乘${r[1]}"`)).join("")}</div>` +
          M("第几列乘第几行。点击任一格，听这句口诀。") +
          `<div class="row">${p("hide", e.hidden ? "显示得数" : "遮住得数", "soft")}${p("allVoices", T(B ? "stop" : "play") + (B ? "停止连读" : "整表连读"), "primary")}</div>`,
      );
    }
    function n() {
      R = [];
      B = false;
      ee.pause();
    }
    function a(t) {
      e.x = +t[0];
      e.y = +t[1];
      l();
      ee.src = fe("m" + t, "audio");
      ee.play().catch((s) => {
        s.name !== "AbortError" && U === 2 && (n(), l(), A("请重新点击播放"));
      });
    }
    ee.onended = () => {
      U === 2 && (R.length ? a(R.shift()) : ((B = false), l()));
    };
    e.act = (t, s, o) => {
      if (t === "hide") {
        e.hidden = !e.hidden;
        l();
        return;
      }
      if (t === "allVoices") {
        B ? (n(), l()) : ((R = i.slice()), (B = true), a(R.shift()));
        return;
      }
      n();
      a(t === "read" ? "" + e.x + e.y : o);
    };
    l();
  }
  function dt() {
    let e = b;
    Object.assign(e, {
      a: 2,
      b: 3,
      c: 3,
      d: 4,
    });
    function i(n, a, t) {
      let s = e[n],
        o = e[a];
      return `<div class="pieces"><div class="circlePie" style="background:conic-gradient(${t} 0 ${(s / o) * 360}deg,#e2ebfa 0)">${L(
        o,
      )
        .map((r) => `<span style="transform:rotate(${(360 * r) / o}deg)"></span>`)
        .join("")}</div><strong style="color:${t}">${s}/${o}</strong><div class="bars">${L(o)
        .map((r) =>
          p(
            "shade",
            "",
            "",
            n + r,
            `aria-label="分数${n === "a" ? "一" : "二"}涂到第${r + 1}份" style="background:${r < s ? t : "#dce8f7"}"`,
          ),
        )
        .join("")}</div>${ne(n, "分子", s, 0, o)}${ne(a, "分母", o, 1, 12)}</div>`;
    }
    function l() {
      const { a: n, b: a, c: t, d: s } = e,
        o = (a * s) / ie(a, s),
        r = (n * o) / a,
        u = (t * o) / s;
      j(
        E(["比大小", "分数加法"], e.type) +
          M("拨动滑块，或点击长条给分数涂色。") +
          `<div class="split">${i("a", "b", "#2179ee")}${i("c", "d", "#f17527")}</div>` +
          S(
            e.type
              ? `${n}/${a} + ${t}/${s} = ${Oe(r + u, o)}`
              : `${n}/${a} ${r === u ? "=" : r > u ? "＞" : "＜"} ${t}/${s}`,
          ) +
          M(
            `通分后分别为 ${r}/${o} 和 ${u}/${o}。${e.type ? "分母不变，分子相加，再约分。" : "分母相同，分子大的分数就大。"}`,
          ),
      );
    }
    e.input = (n) => {
      let a = n.dataset.k;
      e[a] = +n.value;
      e.a = Math.min(e.a, e.b);
      e.c = Math.min(e.c, e.d);
      let t = c(".split"),
        s = a === "a" || a === "b" ? 0 : 1,
        o = t.children[s],
        r = s ? "c" : "a",
        u = s ? "d" : "b",
        d = document.createElement("div");
      d.innerHTML = i(r, u, s ? "#f17527" : "#2179ee");
      for (let z of ["strong", ".circlePie", ".bars"]) o.querySelector(z).replaceWith(d.querySelector(z));
      let f = c("[data-k=" + r + "]");
      f.max = e[u];
      f.value = e[r];
      c("#val-" + r).textContent = e[r];
      c("#val-" + u).textContent = e[u];
      const $ = (e.b * e.d) / ie(e.b, e.d),
        y = (e.a * $) / e.b,
        C = (e.c * $) / e.d;
      c(".result").textContent = e.type
        ? `${e.a}/${e.b} + ${e.c}/${e.d} = ${Oe(y + C, $)}`
        : `${e.a}/${e.b} ${y === C ? "=" : y > C ? "＞" : "＜"} ${e.c}/${e.d}`;
      ke(".note").at(-1).textContent =
        `通分后分别为 ${y}/${$} 和 ${C}/${$}。${e.type ? "分母不变，分子相加，再约分。" : "分母相同，分子大的分数就大。"}`;
    };
    e.act = (n, a, t) => {
      if (n === "type") e.type = a;
      else {
        let s = t[0],
          o = +t.slice(1) + 1;
        e[s] = e[s] === o ? o - 1 : o;
      }
      l();
    };
    l();
  }
  function ut(e) {
    if (e === 0) return "零";
    function i(a) {
      let t = "",
        s = false;
      for (let o = 3; o >= 0; o--) {
        const r = Math.floor(a / 10 ** o) % 10;
        r ? ((t += (s ? "零" : "") + W[r] + ["", "十", "百", "千"][o]), (s = false)) : t && (s = true);
      }
      return t;
    }
    let l = Math.floor(e / 1e4),
      n = e % 1e4;
    return ((l ? i(l) + "万" : "") + (l && n && n < 1e3 ? "零" : "") + i(n)).replace(/^一十/, "十");
  }
  function ft() {
    let e = b;
    e.value = h.grade === 1 ? 52 : 3052;
    e.type = h.grade === 1 ? 0 : 1;
    let i = () => [3, 5, 8][e.type];
    function l() {
      const n = e.value,
        a = i();
      j(
        E(["到百位", "到万位", "到千万位"], e.type) +
          `<div class="abacus" style="--d:${a}">${L(a)
            .reverse()
            .map((t) => {
              const s = Math.floor(n / 10 ** t) % 10;
              return `<div><b>${xe[t]}</b>${p("plus", "+", "", t)}<div class="rail">${L(9)
                .map((o) =>
                  p("bead", "", o < s ? "on" : "", t * 10 + o, `aria-label="${xe[t]}位拨到${o + 1}"`),
                )
                .join("")}</div>${p("minus", "−", "", t)}<b>${s}</b></div>`;
            })
            .join("")}</div>` +
          S(n + "<small>读作 " + ut(n) + "</small>") +
          M("点珠子改变这一位。点加减号，看满十进一和退一当十。") +
          `<div class="row">${p("clear", "清零", "soft")}${p("rand", "随机出数", "primary")}</div>`,
      );
    }
    e.act = (n, a) => {
      if (
        (n === "type" && ((e.type = a), (e.value %= 10 ** i())),
        n === "clear" && (e.value = 0),
        n === "rand" && (e.value = k(1, Math.min(10 ** i() - 1, [Infinity, 100, 1e4, 1e4][h.grade] || Infinity))),
        n === "bead")
      ) {
        let t = 10 ** Math.floor(a / 10),
          s = Math.floor(e.value / t) % 10,
          o = (a % 10) + 1;
        e.value += ((o === s ? s - 1 : o) - s) * t;
      }
      if (n === "plus" || n === "minus") {
        let t = e.value + (n === "plus" ? 1 : -1) * 10 ** a;
        if (t < 0 || t >= 10 ** i()) return A("已超出当前数位范围");
        e.value = t;
      }
      l();
    };
    l();
  }
  let q = null;
  function Se() {
    q = null;
  }
  function Je(e, i) {
    const l = e.createSVGPoint();
    l.x = i.clientX;
    l.y = i.clientY;
    return l.matrixTransform(e.getScreenCTM().inverse());
  }
  H.addEventListener("pointerdown", (e) => {
    var l;
    let i = e.target.closest(".drag");
    !i ||
      !b.drag ||
      q ||
      e.button !== 0 ||
      (e.preventDefault(),
      i.setPointerCapture(e.pointerId),
      (q = {
        el: i,
        id: e.pointerId,
        hand: (l = e.target.closest("[data-hand]")) == null ? undefined : l.dataset.hand,
      }),
      b.drag(Je(i, e), true));
  });
  H.addEventListener("pointermove", (e) => {
    (q == null ? undefined : q.id) === e.pointerId && b.drag(Je(q.el, e), false);
  });
  for (let e of ["lostpointercapture", "pointerup", "pointercancel"])
    H.addEventListener(e, (i) => {
      i.pointerId === (q == null ? undefined : q.id) && Se();
    });
  const X = (e, i, l, n, a, t) =>
      `<line x1="${e}" y1="${i}" x2="${l}" y2="${n}" stroke="${t}" stroke-width="${a}" stroke-linecap="round"/>`,
    Q = (e, i, l, n = 16, a = "#234163") =>
      `<text x="${e}" y="${i}" font-size="${n}" fill="${a}" font-weight="700" text-anchor="middle" dominant-baseline="central">${l}</text>`;
  function pt() {
    let e = b;
    e.value = 490;
    e.hand = 0;
    e.mask = false;
    const i = (a, t) => [140 + t * Math.sin((Math.PI * a) / 30), 140 - t * Math.cos((Math.PI * a) / 30)];
    function l() {
      const a =
        L(60)
          .map((t) =>
            X(...i(t, 121), ...i(t, t % 5 ? 116 : 110), t % 5 ? 1.5 : 3, t % 5 ? "#98b4d6" : "#1d6cce"),
          )
          .join("") +
        L(12)
          .map((t) => Q(...i(t * 5, 94), t || 12, 17))
          .join("");
      j(
        E(["拨分针", "拨时针"], e.hand, "hand") +
          le(
            280,
            280,
            `<circle cx="140" cy="140" r="133" fill="#fff" stroke="#529aff" stroke-width="8"/>${a}<g id="hands"></g>`,
            "dial drag",
          ) +
          '<div id="reading"></div>' +
          M("拖动所选指针，或点钟面调整。蓝色是时针，橙色是分针。") +
          `<div class="row tight">${[-60, -5, -1, 1, 5, 60].map((t) => p("time", (t > 0 ? "+" : "−") + (Math.abs(t) === 60 ? "1时" : Math.abs(t) + "分"), "soft", t)).join("")}</div><div class="row">${p("mask", e.mask ? "看答案" : "遮住时间", "soft")}${p("random", "考考我", "primary")}</div>`,
      );
      n();
    }
    function n() {
      let a = e.value % 60,
        t = Math.floor(e.value / 60) || 12;
      c("#hands").innerHTML =
        [
          [e.value / 12, 57, 9, "#226ddc"],
          [a, 78, 6, "#ff7625"],
        ]
          .map(
            ([s, o, r, u], d) =>
              `<g data-hand="${1 - d}">${X(140, 140, ...i(s, o), r, u)}${X(140, 140, ...i(s, o), 23, "transparent")}</g>`,
          )
          .join("") + '<circle cx="140" cy="140" r="7" fill="#164c90" stroke="white" stroke-width="2"/>';
      c("#reading").innerHTML = S(
        e.mask ? "现在是几时几分？" : ge(t) + ":" + ge(a) + "　" + t + "时" + (a ? a + "分" : "整"),
      );
    }
    e.drag = (a, t) => {
      const s = (Math.atan2(a.x - 140, 140 - a.y) * 30) / Math.PI;
      t &&
        q.hand !== undefined &&
        ((e.hand = Number(q.hand)),
        ke("[data-do=hand]").forEach((o) => o.setAttribute("aria-pressed", +o.dataset.v === e.hand)));
      !(Math.hypot(a.x - 140, a.y - 140) < 15) &&
        (e.hand
          ? (e.value = (Math.round(s / 5 - (e.value % 60) / 60) * 60 + (e.value % 60) + 1440) % 720)
          : (e.value = (e.value + (((Math.round(s) - (e.value % 60) + 150) % 60) - 30) + 720) % 720),
        n());
    };
    e.act = (a, t) => {
      a === "hand" && (e.hand = t);
      a === "time" && (e.value = (e.value + 720 + t) % 720);
      a === "mask" && (e.mask = !e.mask);
      a === "random" && ((e.mask = true), (e.value = k(0, 143) * 5));
      l();
    };
    l();
  }
  const qe = [
    [
      "长度",
      {
        毫米: 1,
        厘米: 10,
        分米: 100,
        米: 1e3,
        千米: 1e6,
      },
      3,
      1,
    ],
    [
      "质量",
      {
        毫克: 1,
        克: 1e3,
        千克: 1e6,
        吨: 1e9,
      },
      2,
      1,
    ],
    [
      "面积",
      {
        平方毫米: 1,
        平方厘米: 100,
        平方分米: 1e4,
        平方米: 1e6,
        公顷: 1e10,
        平方千米: 1e12,
      },
      3,
      1,
    ],
    [
      "体积",
      {
        立方厘米: 1,
        立方分米: 1e3,
        立方米: 1e6,
        毫升: 1,
        升: 1e3,
      },
      2,
      4,
    ],
    [
      "时间",
      {
        秒: 1,
        分: 60,
        小时: 3600,
        天: 86400,
        周: 604800,
      },
      2,
      1,
    ],
    [
      "人民币",
      {
        分: 1,
        角: 10,
        元: 100,
      },
      2,
      1,
    ],
  ];
  function $t() {
    let e = b;
    function i() {
      let [n, a, t, s] = qe[e.type],
        o = Object.keys(a);
      j(
        E(
          qe.map((r) => r[0]),
          e.type,
        ) +
          `<div class="converter"><div><input id="amount" type="number" inputmode="decimal" min="0" max="999999999" step="any" value="1" aria-label="换算数值"><select id="from" aria-label="原单位">${Pe(o, t)}</select></div>${p("swap", T("swap"), "soft", "", 'aria-label="交换单位"')}<div><output id="out"></output><select id="to" aria-label="目标单位">${Pe(o, s)}</select></div></div><div id="equ"></div>` +
          M("修改数值或单位会自动换算。中间的箭头可交换单位。"),
      );
      l();
    }
    function l() {
      const n = qe[e.type][1],
        a = Object.keys(n),
        t = a[c("#from").value],
        s = a[c("#to").value],
        o = c("#amount").valueAsNumber,
        r = n[t] / n[s];
      if (!Number.isFinite(o) || o < 0 || o > 999999999) {
        c("#out").textContent = "—";
        c("#equ").innerHTML = M("请输入 0 到 999999999 之间的数。");
        return;
      }
      let u = o * r,
        d = O(u),
        f = Math.abs(u - d) > Math.abs(u) * 1e-14 ? " ≈ " : " = ";
      c("#out").textContent = d;
      let $ = r >= 1 ? `1 ${t} = ${O(r)} ${s}` : `1 ${s} = ${O(1 / r)} ${t}`;
      c("#equ").innerHTML = S(`${o} ${t}${f}${d} ${s}<small>${$}</small>`);
    }
    e.act = (n, a) => {
      if (n === "type") ((e.type = a), i());
      else {
        let t = c("#from"),
          s = c("#to");
        [t.value, s.value] = [s.value, t.value];
        l();
      }
    };
    e.input = l;
    i();
  }
  const Le = (e) => Math.floor(e / 100) + " 元 " + (Math.floor(e / 10) % 10) + " 角 " + (e % 10) + " 分";
  function ht() {
    let e = b;
    Object.assign(e, {
      total: 0,
      price: 650,
      items: [],
    });
    function i() {
      e.price = k(3, 56) * 100 + k(0, 9) * 10 + (h.grade === 1 ? 0 : k(0, 9));
      e.total = 0;
      e.items = [];
      l();
    }
    function l() {
      j(
        E(["购物找零", "自由凑钱"], e.type) +
          `<div class="price">${e.type ? "试着用不同的面额凑出同一笔钱" : "商品价格　<b>¥ " + (e.price / 100).toFixed(2) + "</b>"}</div><div class="wallet">${[1e4, 5e3, 2e3, 1e3, 500, 100, 50, 10, 5, 2, 1].map((n, a) => p("pay", n >= 100 ? n / 100 + "元" : n >= 10 ? n / 10 + "角" : n + "分", "coin c" + (a % 5), n)).join("")}</div>` +
          M("点击面额加钱，图示面额仅用于数学练习。") +
          S("已付 ¥ " + (e.total / 100).toFixed(2) + "<small>" + Le(e.total) + "</small>") +
          `<div class="bill">${e.items.length ? e.items.map((n) => (n / 100).toFixed(2)).join(" + ") : "还没放入钱币"}</div>` +
          (e.type
            ? ""
            : `<div class="feedback ${e.price <= e.total ? "right" : ""}">${e.price === e.total ? "正好付清！" : e.price > e.total ? "还差 " + Le(e.price - e.total) : "应找回 " + Le(e.total - e.price)}</div>`) +
          `<div class="row">${p("undo", "撤销", "soft")}${p("clear", "清空", "soft")}${e.type ? "" : p("again", "换个价格", "primary")}</div>`,
      );
    }
    e.act = (n, a) => {
      if ((n === "type" && (e.type = a), n === "pay")) {
        if (e.items.length === 40) return A("已放入 40 张，请先清空");
        e.total += a;
        e.items.push(a);
        V();
      }
      if (
        (n === "undo" && (e.total -= e.items.pop() || 0),
        n === "clear" && ((e.total = 0), (e.items = [])),
        n === "again")
      )
        return i();
      l();
    };
    l();
  }
  function vt() {
    const e = b;
    e.nums = [4, 7, 3, 5, 6];
    e.labels = ["苹果", "香蕉", "梨子", "桃子", "橙子"];
    const i = ["#2577eb", "#ff9820", "#17b588", "#ed597e", "#9268e6", "#51b6de"];
    function l() {
      j(
        E(["条形图", "折线图", "扇形图"], e.type) +
          `<div id="plot"></div><div id="legend"></div><div id="analysis"></div><div class="entries">${e.nums.map((t, s) => `<label><span style="background:${i[s]}"></span><input data-name="${s}" maxlength="5" value="${de(e.labels[s])}" aria-label="项目${s + 1}"><input type="number" step="1" min="0" max="999" inputmode="numeric" value="${t}" data-number="${s}" aria-label="数据${s + 1}"></label>`).join("")}</div><div class="row">${p("remove", "减少一项", "soft")}${p("more", "增加一项", "primary")}</div>` +
          M("项目名称可以修改，数据可填 0 到 999 的整数。"),
      );
      n();
    }
    function n() {
      let t = e.nums,
        s = t.reduce((d, f) => d + f, 0),
        o = Math.max(...t),
        r = Math.ceil((o || 1) / 4) * 4,
        u = t.map((d, f) => [38 + ((f + 0.5) * 304) / t.length, 166 - (138 * d) / r]);
      c("#plot").innerHTML = le(
        356,
        184,
        e.type === 2
          ? s
            ? a(t, s)
            : Q(178, 92, "合计为 0，暂时没有扇形")
          : L(5)
              .map(
                (d) =>
                  X(35, 166 - d * 34.5, 348, 166 - d * 34.5, 1, "#cfddf1") +
                  Q(15, 166 - d * 34.5, (r * d) / 4, 12),
              )
              .join("") +
              (e.type === 1
                ? `<polyline points="${u.map((d) => d.join(",")).join(" ")}" fill="none" stroke="#277ae6" stroke-width="3"/>`
                : "") +
              u
                .map(
                  ([d, f], $) =>
                    (e.type === 1
                      ? `<circle cx="${d}" cy="${f}" r="6" fill="${i[$]}"/>`
                      : `<rect x="${d - 14}" y="${f}" width="28" height="${166 - f}" rx="5" fill="${i[$]}"/>`) +
                    Q(d, f - 14, t[$], 14),
                )
                .join(""),
      );
      c("#legend").innerHTML = t
        .map(
          (d, f) =>
            `<span><i style="background:${i[f]}"></i>${de(e.labels[f] || "项目" + (f + 1))} ${e.type === 2 && s ? Number(((d * 100) / s).toFixed(1)) + "%" : d}</span>`,
        )
        .join("");
      c("#analysis").innerHTML =
        "合计 " +
        s +
        "　平均数 " +
        (s % t.length ? "≈ " : "") +
        Number((s / t.length).toFixed(2)) +
        "　最大值 " +
        o;
    }
    function a(t, s) {
      let o = 0;
      return t
        .map((r, u) => {
          if (!r) return "";
          if (r === s) return `<circle cx="178" cy="92" r="83" fill="${i[u]}"/>`;
          let d = ($) => [178 + 83 * Math.sin($), 92 - 83 * Math.cos($)].join(" "),
            f = o;
          o += (Math.PI * 2 * r) / s;
          return `<path d="M178 92 L${d(f)} A83 83 0 ${r > s / 2 ? 1 : 0} 1 ${d(o)}Z" fill="${i[u]}" stroke="white"/>`;
        })
        .join("");
    }
    e.act = (t, s) => {
      if ((t === "type" && (e.type = s), t === "more")) {
        if (e.nums.length >= 6) return A("最多 6 项");
        e.nums.push(1);
        e.labels.push("项目" + e.nums.length);
      }
      if (t === "remove") {
        if (e.nums.length <= 2) return A("至少保留 2 项");
        e.nums.pop();
        e.labels.pop();
      }
      l();
    };
    e.input = (t) => {
      if (t.dataset.name != null) e.labels[+t.dataset.name] = t.value;
      else {
        if (!t.checkValidity() || !t.value) {
          c("#plot").innerHTML = M("请输入 0 到 999 的整数");
          c("#analysis").textContent = c("#legend").textContent = "";
          return;
        }
        e.nums[+t.dataset.number] = +t.value;
      }
      ke("[data-number]").every((s) => s.value !== "" && s.checkValidity()) && n();
    };
    l();
  }
  function mt() {
    let e = b;
    e.a = 60;
    const i = (n, a) => [180 + a * Math.cos((n * Math.PI) / 180), 180 - a * Math.sin((n * Math.PI) / 180)];
    function l() {
      let n = e.a,
        [a, t] = i(n, 72);
      c("#sector").innerHTML =
        `<path d="M180 180H252A72 72 0 0 0 ${a} ${t}Z" fill="#ffda79" opacity=".78"/>` +
        X(180, 180, 343, 180, 5, "#1973df") +
        X(180, 180, ...i(n, 154), 5, "#ed6418") +
        `<circle cx="${i(n, 154)[0]}" cy="${i(n, 154)[1]}" r="7.5" fill="#ff7620" stroke="white" stroke-width="2"/><circle cx="180" cy="180" r="5" fill="#134373"/>`;
      c("#val-a").textContent = n + "°";
      c("[data-k=a]").value = n;
      c(".result").textContent =
        n + "°　" + (n ? (n < 90 ? "锐角" : n === 90 ? "直角" : n < 180 ? "钝角" : "平角") : "零角");
    }
    j(
      le(
        360,
        205,
        '<path d="M14 180A166 166 0 0 1 346 180Z" fill="#eff8ff" stroke="#94cdec" stroke-width="2"/>' +
          L(181)
            .map(
              (n) =>
                X(...i(n, 164), ...i(n, n % 10 ? (n % 5 ? 158 : 153) : 146), n % 10 ? 0.95 : 2, "#3f719b") +
                (n % 10 ? "" : Q(...i(n, 130), n, 12)),
            )
            .join("") +
          '<g id="sector"></g>',
        "drag",
      ) +
        S("") +
        ne("a", "角度", 60, 0, 180, 1, "°") +
        `<div class="row tight">${[30, 45, 60, 90, 120, 180].map((n) => p("pick", n + "°", "soft", n)).join("")}</div>` +
        M("拖动橙色射线，或点量角器任意刻度。从右侧的 0° 开始读数。"),
    );
    e.drag = (n) => {
      e.a = Te(Math.round((Math.atan2(Math.max(0, 180 - n.y), n.x - 180) * 180) / Math.PI), 0, 180);
      l();
    };
    e.act = (n, a) => {
      e.a = a;
      l();
    };
    e.input = (n) => {
      e.a = +n.value;
      l();
    };
    l();
  }
  const K = (e, i, l = "#2772d7") =>
    `<polygon points="${e.map((n) => n.slice(0, 2).join(",")).join(" ")}" fill="${i}" stroke="${l}" stroke-width="1.6" stroke-linejoin="round"/>`;
  function gt() {
    const e = b,
      i = ["长方形", "正方形", "三角形", "圆", "平行四边形", "梯形"],
      l = [["长", "宽"], ["边长"], ["底", "高"], ["半径"], ["底", "高"], ["上底", "下底", "高"]];
    e.a = 8;
    e.b = 5;
    e.c = 4;
    function n() {
      j(
        E(i, e.type) +
          '<div id="plane"></div><div id="calc"></div>' +
          l[e.type].map((t, s) => ne("abc"[s], t, e["abc"[s]], 1, 15, 1, " cm")).join("") +
          M("拖动滑块，图形和公式会一起变化。圆周率按 3.14 计算。"),
      );
      a();
    }
    function a() {
      let { a: t, b: s, c: o, type: r } = e,
        u = [t, t, t, 2 * t, t + 2, Math.max(t, s)][r],
        d = [s, t, s, 2 * t, s, o][r],
        f = Math.min(260 / u, 138 / d),
        $ = (340 - u * f) / 2,
        y = 93 + (d * f) / 2,
        C = u * f,
        z = d * f,
        w = y - z,
        v = "";
      if (r === 3)
        v =
          `<circle cx="170" cy="93" r="${t * f}" fill="#b5defe" stroke="#317ee7" stroke-width="2"/>` +
          X(170, 93, 170 + t * f, 93, 2, "#f67822") +
          Q(170 + t * f * 0.5, 80, t);
      else {
        const x = [
          [
            [0, d],
            [t, d],
            [t, 0],
            [0, 0],
          ],
          [
            [0, d],
            [t, d],
            [t, 0],
            [0, 0],
          ],
          [
            [0, d],
            [t, d],
            [t * 0.35, 0],
          ],
          [],
          [
            [0, d],
            [t, d],
            [t + 2, 0],
            [2, 0],
          ],
          [
            [(u - s) / 2, d],
            [(u + s) / 2, d],
            [(u + t) / 2, 0],
            [(u - t) / 2, 0],
          ],
        ][r];
        if (
          ((v = K(
            x.map(([I, se]) => [$ + f * I, w + f * se]),
            "#bfe6ff",
          )),
          (v += Q($ + ((r === 5 ? u : t) * f) / 2, y + 15, r === 5 ? s : t) + Q($ - 15, 93, d)),
          r === 5 && (v += Q(170, w - 11, t)),
          r === 2 || r >= 4)
        ) {
          let I = $ + [0, 0, 0.35 * t, 0, Math.min(2, t * 0.5), u / 2][r] * f;
          v += `<path d="M${I} ${w}V${y}" stroke="#ff6c17" stroke-width="2.3" stroke-dasharray="5 3"/>`;
        }
      }
      c("#plane").innerHTML = le(340, 190, v);
      const g = 3.14;
      let m = [
        [`面积 = ${t} × ${s} = ${t * s} cm²`, `周长 = (${t} + ${s}) × 2 = ${2 * (t + s)} cm`],
        [`面积 = ${t} × ${t} = ${t * t} cm²`, `周长 = ${t} × 4 = ${t * 4} cm`],
        [`面积 = ${t} × ${s} ÷ 2 = ${(t * s) / 2} cm²`, "三角形面积是同底等高平行四边形面积的一半。"],
        [`面积 ≈ 3.14 × ${t}² = ${O(g * t * t)} cm²`, `周长 ≈ 2 × 3.14 × ${t} = ${O(2 * g * t)} cm`],
        [`面积 = ${t} × ${s} = ${t * s} cm²`, "底乘对应的高。橙色虚线表示高。"],
        [`面积 = (${t} + ${s}) × ${o} ÷ 2 = ${((t + s) * o) / 2} cm²`, "上底与下底的和乘高，再除以 2。"],
      ][r];
      c("#calc").innerHTML = S(m[0] + "<small>" + m[1] + "</small>");
    }
    e.act = (t, s) => {
      e.type = s;
      n();
    };
    e.input = (t) => {
      e[t.dataset.k] = +t.value;
      c("#val-" + t.dataset.k).textContent = t.value + " cm";
      a();
    };
    n();
  }
  function yt() {
    const e = b;
    Object.assign(e, {
      a: 5,
      b: 3,
      c: 4,
      rot: 32,
      elev: 24,
    });
    const i = ["长方体", "正方体", "圆柱", "圆锥", "球"];
    function l() {
      let a = e.type;
      j(
        E(i, a) +
          le(340, 206, '<g id="model"></g>', "drag") +
          M("在图形上拖动，可以转动模型。") +
          '<div id="calc"></div>' +
          [
            [
              ["a", "长"],
              ["b", "宽"],
              ["c", "高"],
            ],
            [["a", "棱长"]],
            [
              ["a", "半径"],
              ["c", "高"],
            ],
            [
              ["a", "半径"],
              ["c", "高"],
            ],
            [["a", "半径"]],
          ][a]
            .map(([t, s]) => ne(t, s, e[t], 1, 10, 1, " cm"))
            .join("") +
          ne("rot", "转动", e.rot, 0, 360, 1, "°") +
          M("长度单位为厘米。圆周率按 3.14 计算，结果最多保留两位小数。"),
      );
      n();
    }
    function n() {
      let { a, b: t, c: s, type: o } = e;
      o === 1 && (t = s = a);
      let r = (e.rot * Math.PI) / 180,
        u = (e.elev * Math.PI) / 180,
        d = o < 2 ? 182 / Math.hypot(a, t, s) : 185 / Math.hypot(a * 2, s);
      function f([v, g, m]) {
        let x = v * Math.cos(r) - g * Math.sin(r),
          I = v * Math.sin(r) + g * Math.cos(r);
        return [
          170 + d * x,
          103 + d * (Math.sin(u) * I - Math.cos(u) * m),
          Math.cos(u) * I + Math.sin(u) * m,
        ];
      }
      let $ = [];
      function y(v, g, m) {
        let x = v.map(f);
        $.push([x.reduce((I, se) => I + se[2], 0) / x.length, K(x, g, m)]);
      }
      if (o < 2)
        for (let v of [-1, 1]) {
          const g = [
            [-1, -1],
            [-1, 1],
            [1, 1],
            [1, -1],
          ];
          y(
            g.map(([m, x]) => [(m * a) / 2, (x * t) / 2, (v * s) / 2]),
            "#9fdcff",
          );
          y(
            g.map(([m, x]) => [(v * a) / 2, (m * t) / 2, (x * s) / 2]),
            "#418aec",
          );
          y(
            g.map(([m, x]) => [(m * a) / 2, (v * t) / 2, (x * s) / 2]),
            "#64bfff",
          );
        }
      else if (o !== 4) {
        let v = (N) =>
          L(64).map((D) => [a * Math.cos((Math.PI * D) / 32), a * Math.sin((Math.PI * D) / 32), (N * s) / 2]);
        const g = v(1),
          m = v(-1);
        o === 3 && $.push([-99, K(m.map(f), "#ffab44", "#da7709")]);
        for (let N = 0; N < 64; N++) {
          let D = (N + 1) % 64,
            re = `hsl(${o === 2 ? 186 : 31},88%,${55 + 14 * Math.cos(r + (N * Math.PI) / 32 - 0.95)}%)`;
          y(o === 2 ? [m[N], m[D], g[D], g[N]] : [m[N], m[D], [0, 0, s / 2]], re, re);
        }
        const I = [...(o === 2 ? g : [[0, 0, s / 2]]), ...m].map(f),
          se = (N) => {
            let D = N.slice().sort((pe, F) => pe[0] - F[0] || pe[1] - F[1]);
            function re(pe) {
              let F = [];
              for (const je of pe) {
                for (; F.length > 1;) {
                  let $e = F.at(-2),
                    Ne = F.at(-1);
                  if ((Ne[0] - $e[0]) * (je[1] - $e[1]) - (Ne[1] - $e[1]) * (je[0] - $e[0]) > 0) break;
                  F.pop();
                }
                F.push(je);
              }
              return F.slice(0, -1);
            }
            return re(D).concat(re(D.reverse()));
          };
        $.push([99, K(se(I), "none", o === 2 ? "#138fa5" : "#df8516")]);
        o === 3 && e.elev < 0 && $.push([98, K(m.map(f), "#ffda86", "#d6700c")]);
        o === 2 && $.push([98, K((e.elev > 0 ? g : m).map(f), "#aff0f2", "#1094a0")]);
      } else {
        let v = 170 + 54 * Math.sin(r);
        $.push([
          0,
          `<defs><radialGradient id="sphere" cx="30%" cy="25%" r="76%"><stop stop-color="#ffc39e"/><stop offset=".55" stop-color="#ff674e"/><stop offset="1" stop-color="#ce2b47"/></radialGradient></defs><circle cx="170" cy="103" r="89" fill="url(#sphere)"/><path d="M170 14 A${Math.max(0.1, Math.abs(v - 170))} 89 0 0 ${v > 170 ? 1 : 0} 170 192" fill="none" stroke="#fff7" stroke-width="2"/>`,
        ]);
      }
      c("#model").innerHTML = $.sort((v, g) => v[0] - g[0])
        .map((v) => v[1])
        .join("");
      let C = 3.14 * a * a,
        z = (v) => +v.toFixed(2),
        w = [
          [
            `体积 = 长 × 宽 × 高 = ${a * t * s} cm³`,
            `表面积 ${2 * (a * t + t * s + s * a)} cm²，6 个面、12 条棱、8 个顶点`,
          ],
          [`体积 = ${a}³ = ${a ** 3} cm³`, `表面积 ${6 * a * a} cm²，6 个面都是相同的正方形`],
          [`体积 = πr²h ≈ ${z(C * s)} cm³`, `表面积 ≈ ${z(2 * C + 6.28 * a * s)} cm²，两个底面都是圆`],
          [`体积 = πr²h ÷ 3 ≈ ${z((C * s) / 3)} cm³`, "是和它等底等高的圆柱体积的三分之一"],
          [`直径 = ${a} × 2 = ${a * 2} cm`, "球面上所有的点到球心的距离都相等"],
        ][o];
      c("#calc").innerHTML = S(w[0] + "<small>" + w[1] + "</small>");
      c("[data-k=rot]").value = e.rot;
      c("#val-rot").textContent = e.rot + "°";
    }
    e.act = (a, t) => {
      e.type = t;
      l();
    };
    e.input = (a) => {
      e[a.dataset.k] = +a.value;
      c("#val-" + a.dataset.k).textContent = a.value + " cm";
      n();
    };
    e.drag = (a, t) => {
      if (t) {
        q.last = a;
        return;
      }
      e.rot = Math.round((e.rot + a.x - q.last.x + 720) % 360);
      e.elev = Te(e.elev + a.y - q.last.y, -75, 75);
      q.last = a;
      n();
    };
    l();
  }
  function bt() {
    const e = b,
      i = (a) =>
        L(a)
          .map((t) => t + 1)
          .filter((t) => a % t === 0);
    function l(a, t) {
      let s = a,
        o = [];
      for (let r = 2; r <= s; r++) for (; s % r === 0;) (o.push(r), (s /= r));
      return `<div class="factor"><strong>${a}　${a === 1 ? "既不是质数，也不是合数" : t.length === 2 ? "质数" : "合数"}</strong><p>因数　${t.join("、")}</p><p>前 5 个正倍数　${L(
        5,
      )
        .map((r) => (r + 1) * a)
        .join("、")}</p>${o.length > 1 ? "<p>分解质因数　" + a + " = " + o.join(" × ") + "</p>" : ""}</div>`;
    }
    function n() {
      let a = ae("f1"),
        t = ae("f2");
      if (a === null || t === null) return;
      const s = i(a),
        o = i(t),
        r = ie(a, t);
      c("#facts").innerHTML =
        S(
          `最大公因数 ${r}　最小公倍数 ${(a * t) / r}<small>公因数有 ${s.filter((u) => o.includes(u)).join("、")}</small>`,
        ) +
        l(a, s) +
        l(t, o);
    }
    j(
      M("输入两个 1 到 9999 的整数。") +
        `<div class="row">${_("f1", "第一个数", 18, 1)}${_("f2", "第二个数", 24, 1)}${p("calc", "查一查", "primary")}</div><div id="facts"></div>`,
    );
    e.act = n;
    e.input = () => (c("#facts").innerHTML = "");
    n();
  }
  function Mt() {
    let e = b;
    function i() {
      j(
        E(["分数或比", "输入小数", "输入百分数"], e.type) +
          `<div class="row">${e.type ? _("part", e.type === 1 ? "小数" : "百分数（%）", e.type === 1 ? 0.75 : 75, 0, 9999, 1e-4) : _("part", "前项（分子）", 3, 0, 99999) + "<b>∶</b>" + _("base", "后项（分母）", 4, 1, 99999)}${p("calc", "换算", "primary")}</div><div id="percent"></div>` +
          M(e.type ? "可输入非负数，最多 4 位小数。" : "输入 0 到 99999 的整数，分母不能为 0。"),
      );
      l();
    }
    function l() {
      let n = ae("part"),
        a = e.type ? 1 : ae("base");
      if (n === null || a === null) return;
      e.type && ((n = Math.round(n * 1e4)), (a = e.type === 1 ? 1e4 : 1e6));
      let t = ie(n, a),
        s = n / t,
        o = a / t,
        r = n / a,
        u = O(100 * r),
        d = (f) => (f === O(f) ? "" : "≈ ");
      c("#percent").innerHTML =
        `<div class="metrics"><div>最简比<b>${s} ∶ ${o}</b></div><div>最简分数<b>${s}/${o}</b></div></div>${S(`小数 ${d(r)}${O(r)}<small>百分数 ${d(100 * r)}${u}%</small>`)}<div class="hundred">${L(
          100,
        )
          .map((f, $) => `<span style="--fill:${Te(u - $, 0, 1) * 100}%"></span>`)
          .join("")}</div>` +
        M(
          u > 100
            ? "方格只显示前 100%，超出的部分是 " + O(u - 100) + "%。"
            : "每个小方格代表 1%，整个大方格代表 100%。",
        );
    }
    e.act = (n, a) => {
      n === "type" ? ((e.type = a), i()) : l();
    };
    e.input = () => (c("#percent").innerHTML = "");
    i();
  }
  const Ue = (e, i, l) => [e + i, e - i, e * i, i === 0 ? NaN : e / i][l],
    He = (e) => Math.abs(e - 24) < 1e-7;
  function Re(e) {
    if (e.length === 1) return He(e[0].v) ? [] : null;
    for (let i = 0; i < e.length; i++)
      for (let l = 0; l < e.length; l++)
        if (i !== l) {
          let n = e.filter((a, t) => t !== i && t !== l);
          for (let a = 0; a < 4; a++) {
            if (l < i && (a === 0 || a === 2)) continue;
            let t = e[i],
              s = e[l],
              o = Ue(t.v, s.v, a);
            if (!Number.isFinite(o) || Math.abs(o) > 1e7) continue;
            Math.abs(o) < 1e-9 && (o = 0);
            let r = Re(
              n.concat({
                v: o,
              }),
            );
            if (r) return [[t.v, a, s.v, o], ...r];
          }
        }
    return null;
  }
  function ve(e) {
    if (Math.abs(e - Math.round(e)) < 1e-8) return String(Math.round(e));
    for (let i = 2; i <= 1e3; i++)
      if (Math.abs(e * i - Math.round(e * i)) < 1e-7) return "(" + Math.round(e * i) + "/" + i + ")";
    return O(e);
  }
  const Ve = ([e, i, l, n]) => `<p>${ve(e)} ${G[i]} ${ve(l)} = ${ve(n)}</p>`;
  function xt() {
    let e = b;
    function i() {
      do
        ((e.init = L(4).map(() => ({
          v: k(1, 9),
        }))),
          (e.sol = Re(e.init)));
      while (!e.sol);
      l();
    }
    function l() {
      e.a = e.init.slice();
      e.hist = [];
      e.hint = false;
      e.first = -1;
      e.op = -1;
      n();
    }
    function n() {
      let a = e.a.length === 1,
        t = a && He(e.a[0].v);
      j(
        M("每张牌只用一次。依次选数字、运算符、另一个数字，把它们合成一张牌，最后得到 24。") +
          `<div class="playing">${e.a.map((s, o) => p("card", ve(s.v), e.first === o ? "sel" : "", o)).join("")}</div><div class="row ops">${G.map((s, o) => p("op", s, e.op === o ? "primary" : "soft", o)).join("")}</div><div class="log24">${e.hist.map((s) => Ve(s.row)).join("") || "先选一张数字牌"}</div>${a ? S(t ? "正好 24，挑战成功！" : "还没到 24，试试撤销重算。") : ""}<div class="row tight">${p("undo", "撤销", "soft")}${p("reset", "重来", "soft")}${p("hint", e.hint ? "收起解法" : "看解法", "soft")}${p("deal", "换一组", "primary")}</div>${e.hint ? '<div class="feedback"><b>原来四张牌的一种解法</b>' + e.sol.map(Ve).join("") + "</div>" : ""}`,
      );
    }
    e.act = (a, t) => {
      if (a === "deal") return i();
      if (a === "reset") return l();
      if (
        (a === "hint" && (e.hint = !e.hint),
        a === "undo" && (e.hist.length && (e.a = e.hist.pop().a), (e.op = e.first = -1)),
        a === "op")
      ) {
        if (e.first < 0) return A("先选一张数字牌");
        e.op = t;
      }
      if (a === "card" && e.a.length > 1)
        if (t === e.first) e.first = e.op = -1;
        else if (e.first === -1 || e.op === -1) e.first = t;
        else {
          let s = e.a[e.first].v,
            o = e.a[t].v,
            r = Ue(s, o, e.op);
          if (!Number.isFinite(r)) return A("0 不能作除数");
          Math.abs(r) < 1e-9 && (r = 0);
          e.hist.push({
            a: e.a,
            row: [s, e.op, o, r],
          });
          e.a = e.a
            .filter((u, d) => d !== e.first && d !== t)
            .concat({
              v: r,
            });
          e.op = e.first = -1;
          V(e.a.length === 1 && He(r) ? "win" : "tap");
        }
      n();
    };
    i();
  }
  const kt = [Ee, rt, ct, dt, pt, $t, yt, mt, ft, ht, gt, vt, bt, Mt, Ee, xt];
  function me() {
    c("#keywords").value = "";
    c("#find").hidden = true;
  }
  document.addEventListener("click", (e) => {
    let i = e.target.closest("button[data-do]");
    if (!i || i.disabled) return;
    let l = i.dataset.do,
      n = i.dataset.v,
      a = Number(n);
    switch (l) {
      case "cat":
        P = a;
        me();
        Me();
        V();
        break;
      case "grade":
        break;
      case "open":
        Qe(a);
        break;
      case "records":
        at();
        break;
      case "daily":
        Ze();
        break;
      case "retry":
        ue(h.errors.slice(), "错题重练");
        break;
      case "all":
        P = h.grade = 0;
        me();
        J();
        Me();
        break;
      case "close":
        ze();
        break;
      case "fav":
        h.fav.includes(a) ? (h.fav = h.fav.filter((t) => t !== a)) : (h.fav.push(a), V("yes"));
        J();
        be();
        break;
      case "sound":
        h.sound = !h.sound;
        J();
        ye();
        h.sound ? V() : ce.pause();
        A(h.sound ? "已开启音效" : "音效已关闭，口诀仍可点读");
        break;
      case "search":
        c("#find").hidden ? ((P = 0), ye(), (c("#find").hidden = false), c("#keywords").focus()) : me();
        be();
        break;
      default:
        Z === "quiz" ? he(l, n) : Z === "tool" && b.act(l, a, n, i);
    }
  });
  c("#grade").addEventListener("change", (e) => {
    h.grade = +e.target.value;
    P = 0;
    me();
    J();
    Me();
  });
  c("#keywords").addEventListener("input", be);
  H.addEventListener("input", (e) => {
    var i;
    Z === "tool" && ((i = b.input) == null || i.call(b, e.target));
  });
  H.addEventListener("click", (e) => {
    if (e.target !== H) return;
    const i = H.getBoundingClientRect();
    (e.clientX < i.left || e.clientX > i.right || e.clientY < i.top || e.clientY > i.bottom) && ze();
  });
  H.addEventListener("cancel", (e) => {
    e.preventDefault();
    ze();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (ee.pause(), ce.pause(), B && U === 2 && b.act("allVoices"), Se());
  });
  Me();
})();
