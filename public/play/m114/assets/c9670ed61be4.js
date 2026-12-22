(() => {
  const le = {
      pics: {
        a0: "./images/472039d3fb6d.webp",
        a1: "./images/9785e78726c2.webp",
        a2: "./images/05d7c6593e42.webp",
        s0: "./images/9e711f8a2138.webp",
        s1: "./images/b1b8a4300955.webp",
        s2: "./images/3bf06b65dafe.webp",
      },
      sounds: {
        clear: "./audio/35f755cf7efe.mp3",
        correct: "./audio/504c6e9ef72e.mp3",
        move: "./audio/361be564f9e9.mp3",
        start: "./audio/8b4aca3a5469.mp3",
        tap: "./audio/d5c02070a46e.mp3",
        win: "./audio/92bbde32c2ac.mp3",
        wrong: "./audio/dd90b50f4633.mp3",
      },
    },
    D = [
      {
        scene: 0,
        scale: 1,
        counts: [4, 6, 2, 3],
        questions: [
          {
            text: "农场里有几只小兔？",
            choices: ["3只", "4只", "6只"],
            key: 1,
            explain: "小兔的条形顶端对着刻度4，有4只小兔。",
          },
          {
            text: "哪种动物最多？",
            choices: ["小鸡", "小羊", "小兔"],
            key: 0,
            explain: "小鸡的条形最高，有6只。",
          },
          {
            text: "小羊比小猪多几只？",
            choices: ["5只", "2只", "1只"],
            key: 2,
            explain: "小羊有3只，小猪有2只。3－2＝1（只）。",
          },
          {
            text: "小兔和小鸡一共有几只？",
            choices: ["9只", "10只", "12只"],
            key: 1,
            explain: "把两种动物的数量相加，4＋6＝10（只）。",
          },
        ],
      },
      {
        scene: 1,
        scale: 1,
        counts: [3, 2, 5, 5],
        questions: [
          {
            text: "梨得了几票？",
            choices: ["5票", "3票", "2票"],
            key: 2,
            explain: "找到梨的条形，它的顶端对着刻度2。",
          },
          {
            text: "哪两种水果的票数一样多？",
            choices: ["葡萄和橙子", "苹果和梨", "梨和橙子"],
            key: 0,
            explain: "葡萄和橙子的条形一样高，各得了5票。",
          },
          {
            text: "梨比葡萄少几票？",
            choices: ["2票", "3票", "7票"],
            key: 1,
            explain: "葡萄得了5票，梨得了2票。5－2＝3（票）。",
          },
          {
            text: "苹果和梨一共得了几票？",
            choices: ["3票", "6票", "5票"],
            key: 2,
            explain: "把苹果的3票和梨的2票合起来，3＋2＝5（票）。",
          },
        ],
      },
      {
        scene: 2,
        scale: 1,
        counts: [5, 4, 2, 4],
        questions: [
          {
            text: "哪种海洋生物的数量最少？",
            choices: ["水母", "小丑鱼", "海龟"],
            key: 0,
            explain: "水母的条形最低，只有2只。",
          },
          {
            text: "图中记录了几只海龟？",
            choices: ["2只", "5只", "4只"],
            key: 2,
            explain: "海龟的条形顶端对着刻度4。",
          },
          {
            text: "再来几只水母，数量就和小丑鱼一样多？",
            choices: ["3只", "2只", "7只"],
            key: 0,
            explain: "有5条小丑鱼、2只水母。5－2＝3，还差3只水母。",
          },
          {
            text: "四种海洋生物一共有多少个？",
            choices: ["13个", "15个", "17个"],
            key: 1,
            explain: "把四个条形表示的数量相加，5＋4＋2＋4＝15（个）。",
          },
        ],
      },
      {
        scene: 0,
        scale: 2,
        counts: [6, 2, 4, 3],
        questions: [
          {
            text: "这一回有几只小兔？",
            choices: ["6只", "8只", "12只"],
            key: 2,
            explain: "每格表示2只，小兔的条形高6格。6×2＝12（只）。",
          },
          {
            text: "小猪的数量是小鸡的几倍？",
            choices: ["2倍", "4倍", "8倍"],
            key: 0,
            explain: "小猪有8只，小鸡有4只。8÷4＝2，是2倍。",
          },
          {
            text: "小兔比小羊多几只？",
            choices: ["3只", "6只", "18只"],
            key: 1,
            explain: "两根条形相差3格，每格表示2只。3×2＝6（只）。",
          },
          {
            text: "小兔走了4只，剩下的和哪种动物一样多？",
            choices: ["小猪", "小羊", "小鸡"],
            key: 0,
            explain: "12－4＝8（只），正好和8只小猪一样多。",
          },
        ],
      },
      {
        scene: 1,
        scale: 2,
        counts: [5, 3, 6, 1],
        questions: [
          {
            text: "葡萄得了几票？",
            choices: ["6票", "12票", "10票"],
            key: 1,
            explain: "每格表示2票，葡萄的条形高6格。6×2＝12（票）。",
          },
          {
            text: "苹果和橙子的总票数，等于哪种水果的票数？",
            choices: ["梨", "苹果", "葡萄"],
            key: 2,
            explain: "10＋2＝12（票），葡萄刚好得了12票。",
          },
          {
            text: "梨的票数是橙子的几倍？",
            choices: ["3倍", "2倍", "4倍"],
            key: 0,
            explain: "梨得了6票，橙子得了2票。6÷2＝3，是3倍。",
          },
          {
            text: "把几票从苹果改投给梨，两者的票数就相等？",
            choices: ["4票", "1票", "2票"],
            key: 2,
            explain: "每改投1票，差就减少2票。（10－6）÷2＝2（票）。",
          },
        ],
      },
      {
        scene: 2,
        scale: 2,
        counts: [3, 5, 2, 5],
        questions: [
          {
            text: "哪两种海洋生物的数量都是10？",
            choices: ["海龟和水母", "海龟和海星", "水母和海星"],
            key: 1,
            explain: "海龟和海星的条形都高5格，各有5×2＝10（只）。",
          },
          {
            text: "小丑鱼和水母一共有多少个？",
            choices: ["10个", "5个", "12个"],
            key: 0,
            explain: "有6条小丑鱼、4只水母。6＋4＝10（个）。",
          },
          {
            text: "海龟游走3只，还剩几只？",
            choices: ["2只", "7只", "13只"],
            key: 1,
            explain: "海龟原有10只，游走3只。10－3＝7（只）。",
          },
          {
            text: "把海星平均分到2个观察区，每区有几只？",
            choices: ["8只", "4只", "5只"],
            key: 2,
            explain: "共有10只海星，平均分成2份。10÷2＝5（只）。",
          },
        ],
      },
      {
        scene: 0,
        scale: 5,
        counts: [3, 6, 5, 1],
        questions: [
          {
            text: "小猪和小羊合起来有几只？",
            choices: ["30只", "6只", "20只"],
            key: 0,
            explain: "小猪有25只，小羊有5只。25＋5＝30（只）。",
          },
          {
            text: "小鸡和小猪的数量相差几只？",
            choices: ["1只", "5只", "10只"],
            key: 1,
            explain: "相差1格，每格表示5只。30－25＝5（只）。",
          },
          {
            text: "小兔和小猪平均每种有几只？",
            choices: ["10只", "25只", "20只"],
            key: 2,
            explain: "先求两种动物的总数，再除以2。（15＋25）÷2＝20（只）。",
          },
          {
            text: "小鸡的数量占四种动物总数的几分之几？",
            choices: ["2/5", "1/5", "1/2"],
            key: 0,
            explain: "四种动物共75只，小鸡有30只。30/75约分后是2/5。",
          },
        ],
      },
      {
        scene: 1,
        scale: 5,
        counts: [4, 2, 3, 6],
        questions: [
          {
            text: "得票超过15票的水果有几种？",
            choices: ["3种", "1种", "2种"],
            key: 2,
            explain: "苹果20票、橙子30票。葡萄刚好15票，不算超过。",
          },
          {
            text: "每人投1票，共有多少人参加了投票？",
            choices: ["15人", "75人", "65人"],
            key: 1,
            explain: "总票数就是总人数。20＋10＋15＋30＝75（人）。",
          },
          {
            text: "把几票从橙子改投给梨，两者的票数就相等？",
            choices: ["10票", "20票", "15票"],
            key: 0,
            explain: "每改投1票，差就减少2票。（30－10）÷2＝10（票）。",
          },
          {
            text: "葡萄的票数占总票数的百分之几？",
            choices: ["15%", "25%", "20%"],
            key: 2,
            explain: "一共75票，葡萄得了15票。15÷75＝20%。",
          },
        ],
      },
      {
        scene: 2,
        scale: 5,
        counts: [7, 1, 4, 3],
        questions: [
          {
            text: "小丑鱼的数量是海龟的几倍？",
            choices: ["5倍", "7倍", "6倍"],
            key: 1,
            explain: "有35条小丑鱼、5只海龟。35÷5＝7，是7倍。",
          },
          {
            text: "水母和海星的总数等于哪种生物的数量？",
            choices: ["海龟", "海星", "小丑鱼"],
            key: 2,
            explain: "20＋15＝35（个），小丑鱼正好有35条。",
          },
          {
            text: "小丑鱼、海龟和水母平均每种有多少个？",
            choices: ["20个", "25个", "15个"],
            key: 0,
            explain: "只算这三种。（35＋5＋20）÷3＝20（个）。",
          },
          {
            text: "海龟和水母合起来占四种生物总数的几分之几？",
            choices: ["2/5", "1/3", "1/5"],
            key: 1,
            explain: "海龟和水母共有25个，总数为75个。25/75约分后是1/3。",
          },
        ],
      },
    ],
    w = (e) => document.querySelector(e),
    H = (e) => Array.from(document.querySelectorAll(e)),
    R = w("#main"),
    $ = w("#dialog"),
    he = w("#popup"),
    Y = ["#348bff", "#ffab25", "#ff6d80", "#1cc294", "#9668ed", "#19b6cf"],
    Te = [
      {
        title: "农场动物大调查",
        kind: "动物",
        labels: ["小兔", "小鸡", "小猪", "小羊"],
        unit: "只",
        noun: "动物",
        chart: "农场动物数量统计图",
      },
      {
        title: "最喜欢的水果",
        kind: "水果",
        labels: ["苹果", "梨", "葡萄", "橙子"],
        unit: "票",
        noun: "水果",
        chart: "最喜欢的水果票数统计图",
      },
      {
        title: "海洋生物大调查",
        kind: "生物",
        labels: ["小丑鱼", "海龟", "水母", "海星"],
        unit: "个",
        noun: "生物",
        chart: "海洋生物数量统计图",
      },
    ],
    be = [
      {
        title: "最喜欢的课间活动",
        unit: "人",
        names: ["跳绳", "踢球", "看书", "跳房子"],
        values: [8, 6, 10, 4],
      },
      {
        title: "上学的交通方式",
        unit: "人",
        names: ["步行", "骑车", "公交车", "小汽车"],
        values: [0, 0, 0, 0],
      },
      {
        title: "我的班级小调查",
        unit: "票",
        names: ["项目一", "项目二", "项目三"],
        values: [0, 0, 0],
      },
    ],
    p = (e) => `<svg class="ic" aria-hidden="true"><use href="#${e}"/></svg>`,
    m = (e, t, s = "", a = "", o = "") =>
      `<button type="button" class="${s}" data-act="${e}" data-n="${a}" ${o ? 'aria-label="' + o + '"' : ""}>${t}</button>`,
    S = (e) =>
      String(e).replace(
        /[&<>"']/g,
        (t) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[t],
      ),
    Ke = (e) => JSON.parse(JSON.stringify(e)),
    ge = (e) => e.reduce((t, s) => t + s, 0),
    Ee = (e, t) => Math.min(t, Math.max(0, e)),
    ke = () => [0, 0, 0, 0],
    Oe = () => ({
      step: 0,
      marks: [],
      input: ke(),
      bars: ke(),
      pos: 0,
      choice: null,
      miss: [],
      right: 0,
      finished: false,
    }),
    We = "little-surveyor-v1";
  let r = {
    level: 0,
    sound: true,
    attempts: D.map(Oe),
    stars: D.map(() => 0),
    best: D.map(() => -1),
    mistakes: [],
    form: Ke(be[0]),
  };
  var qe, Ie, Je;
  try {
    const e = JSON.parse(localStorage.getItem(We));
    e &&
      ((qe = e.attempts) == null ? undefined : qe.length) === 9 &&
      D[e.level] &&
      (Je = (Ie = e.form) == null ? undefined : Ie.names) != null &&
      Je.length &&
      (r = e);
  } catch {}
  let T = 0,
    h,
    d,
    x,
    g = null,
    st = "",
    at = [],
    we = "",
    B = null,
    _ = false,
    ee = false,
    xe = true;
  function O() {
    try {
      localStorage.setItem(We, JSON.stringify(r));
      xe = true;
    } catch {
      xe = false;
    }
  }
  function nt() {
    h = D[r.level];
    d = r.attempts[r.level];
    x = Te[h.scene];
  }
  const ye = new Map();
  function E(e = "tap") {
    if (r.sound)
      try {
        let t = ye.get(e);
        t || ((t = new Audio(le.sounds[e])), ye.set(e, t), (t.volume = 0.64));
        t.paused || (t.currentTime = 0);
        t.play().catch(() => {});
      } catch {}
  }
  function De() {
    w("#soundicon").setAttribute("href", r.sound ? "#speaker" : "#mute");
    w('[data-act="sound"]').setAttribute("aria-label", r.sound ? "关闭音效" : "打开音效");
  }
  let Re;
  function j(e) {
    const t = w("#notice");
    clearTimeout(Re);
    t.hidden = !e;
    t.textContent = e;
    e && (Re = setTimeout(() => (t.hidden = true), 2200));
  }
  const te = (e, t) =>
      `<i class="pic" aria-hidden="true" style="background-image:url('${le.pics["a" + e]}');background-position:${(t * 100) / 3}% 50%"></i>`,
    Se = (e) =>
      `<span class="stars" aria-label="获得${e}颗星">${[1, 2, 3].map((t) => `<i class="${e >= t ? "earned" : ""}">${p("star")}</i>`).join("")}</span>`;
  function J(e, t, s, a = false) {
    we = e;
    he.className = e;
    $.className = a ? "wide" : "";
    he.innerHTML = `${m("close", p("close"), "close", "", "关闭")}<h2 id="dialog-title">${t}</h2>${s}`;
    $.hasAttribute("open") ||
      ($.showModal ? $.showModal() : ($.setAttribute("open", ""), $.classList.add("fallback")));
    he.scrollTop = 0;
  }
  function K() {
    $.hasAttribute("open") &&
      ($.close ? $.close() : $.removeAttribute("open"), we === "export" && Ze(), (we = ""));
  }
  function Xe() {
    return [1, 2, 5]
      .map(
        (e, t) =>
          `<section class="band"><h3>${["基础", "提高", "挑战"][t]}<small>1 个图案代表 ${e} 个单位</small></h3><div class="tiles">${Te.map(
            (s, a) => {
              const o = t * 3 + a;
              return m(
                "level",
                `<span class="thumb" style="background-image:url('${le.pics["s" + a]}')">${te(a, [0, 0, 1][a])}<b>${o + 1}</b></span><span class="tilename">${["动物农场", "水果投票", "海底世界"][a]}</span>${Se(r.stars[o])}`,
                "tile " + (r.level === o ? "current" : ""),
                o,
              );
            },
          ).join("")}</div></section>`,
      )
      .join("");
  }
  function it() {
    J(
      "help",
      "怎样当小小统计员？",
      T === 1
        ? '<div class="guide"><p>修改调查主题、单位和各项名称，直接输入数量，或用加减按钮逐票记录。点清零可以保留类别，重新计数。</p><p>每次调查可设 2 至 6 类，每类可记录 0 至 99。一个人只选一项时，数量之和就是参与人数。</p><p>可以切换条形图和扇形图，生成带统计表和条形图的报告图片。</p></div>'
        : [
            [
              "数一数",
              "每点一个图案，统计表里就记一笔，五笔写成一个“正”。再点一次可以取消标记。",
              "输入实际数量。一个图案可能代表 1、2 或 5 个单位，先看图例，再计算。",
            ],
            [
              "画一画",
              "按住条形的滑块上下拖动，或直接点格子。也能用加减按钮改变格数。",
              "从 0 开始，数量除以每格表示的数，就是要画的格数。",
            ],
            [
              "答一答",
              "读统计图，完成每关的 4 道题。选错可以看提示再试。到学习记录里，可以单独重练错题。",
              "每完成一个步骤点亮一颗星。每关的进度和星星会保存在当前浏览器。",
            ],
          ]
            .map(([t, s, a], o) => `<div class="guide"><h3>${o + 1}　${t}</h3><p>${s}${a}</p></div>`)
            .join(""),
    );
  }
  function L(e = false) {
    nt();
    B = null;
    at = [];
    st = "";
    j("");
    _ = false;
    H("nav button").forEach((t, s) => {
      s === T ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current");
    });
    R.className = ["missions", "survey", "records"][T];
    R.innerHTML = T === 1 ? yt() : T === 2 ? lt() : ut();
    T === 1 && oe();
    e && window.scrollTo(0, 0);
    O();
  }
  function Be(e) {
    r.level = e;
    g = null;
    T = 0;
    K();
    L(true);
  }
  function lt() {
    const e = r.mistakes.length;
    return `<div class="sectionhead"><h2>${p("book")}学习记录</h2>${m("review", "错题重练（" + e + "）", "thin")}</div>
 <div class="summary">${[
   ["完成关卡", r.best.filter((t) => t >= 0).length, " / 9"],
   ["获得星星", ge(r.stars), " / 27"],
   ["各关最佳首次答对", ge(r.best.map((t) => Math.max(0, t))), " / 36"],
 ]
   .map(([t, s, a]) => `<div><b>${s}<small>${a}</small></b>${t}</div>`)
   .join("")}</div>
 ${Xe()}<p class="footnote">${xe ? "进度保存在当前浏览器，点关卡即可继续练习。" : "浏览器未允许本地存储，关闭网页后本次进度可能丢失。"}</p>`;
  }
  const Me = D.map((e, t) => {
      if (!t) return [0, 1, 3, 1, 2, 1, 2, 0, 3, 1, 3, 1, 0, 1, 0];
      let s = e.counts.flatMap((o, u) => Array(o).fill(u)),
        a = t * 987671;
      for (let o = s.length - 1; o > 0; o--) {
        a = (16807 * a) % 2147483647;
        let u = a % (o + 1);
        [s[o], s[u]] = [s[u], s[o]];
      }
      return s;
    }),
    re = () => (g ? D[g.level] : h),
    rt = () => Te[re().scene];
  function Fe() {
    if (g)
      return `<div class="sectionhead"><h2>${p("book")}错题重练</h2>${m("quit", "返回记录", "thin")}</div>`;
    const e = ["数一数", "画一画", "答一答"];
    return `<div class="sectionhead"><div class="heading">${m("levels", "第 " + (r.level + 1) + " 关 " + p("down"), "choose")}<h2>${x.title}</h2></div>
 <div class="steps">${e.map((t, s) => `<button data-act="step" data-n="${s}" class="${s === d.step ? "active" : s < d.step ? "done" : ""}" ${s > d.step ? "disabled" : ""}><b>${s < d.step ? p("check") : s + 1}</b>${t}</button>`).join("")}</div></div>`;
  }
  function ct() {
    return `<div class="scene scene${h.scene}" style="background-image:url('${le.pics["s" + h.scene]}')">
 <div class="critters">${Me[r.level].map((e, t) => `<button data-act="mark" data-n="${t}" aria-label="${x.labels[e]}，第${t + 1}个图案" aria-pressed="${d.marks.includes(t)}" class="obj obj${e}" style="--dx:${[-2, 0, 1, -3, -4, 3, 6, 4, 2, 3, -3, -3, -5, 0, -2][t]}%;--dy:${[2, -3, 5, -4, 2, -2, 3, 0, -2, 4, -3, 4, -2, 2, -4][t]}%">${te(h.scene, e)}<b>${p("check")}</b></button>`).join("")}</div></div>
 <div class="tip"><span>${p("hand")}点${x.noun}做标记，<strong>每个图案代表 ${h.scale} ${x.unit}</strong></span>${m("clearMarks", p("reset") + "重数", "textbtn")}</div>`;
  }
  const ze = (e) => d.marks.filter((t) => Me[r.level][t] === e).length;
  function ce(e) {
    return `<span class="marks" aria-label="已记${e}笔">${
      e === 0
        ? "<i></i>"
        : Array.from(
            {
              length: Math.ceil(e / 5),
            },
            (t, s) =>
              `<svg viewBox="0 0 32 32" aria-hidden="true">${[
                "M5 5H27",
                "M16 5V27",
                "M16 15H26",
                "M7 13V27",
                "M3 27H29",
              ]
                .slice(0, e - 5 * s)
                .map((a) => `<path d="${a}"/>`)
                .join("")}</svg>`,
          ).join("")
    }</span>`;
  }
  function He(e, t, s, a) {
    return `<div class="counter">${m("minus", p("minus"), "sub", e, "减少" + a)}<input type="text" inputmode="numeric" maxlength="3" data-value="${e}" autocomplete="off" aria-label="${a}" value="${t}" data-max="${s}">${m("plus", p("plus"), "add", e, "增加" + a)}</div>`;
  }
  function ot() {
    const e = d.step === 1;
    return `<section class="action"><div class="subhead"><h3>${p(e ? "graph" : "clipboard")}${e ? "绘制条形统计图" : "填写统计表"}</h3>${m("hint", p("bulb") + "提示", "hint")}</div>
 <div class="matrix">
 <div class="tr th"><span>${x.kind}</span><span>${e ? "数量（" + x.unit + "）" : "正字记录"}</span><span>${e ? "条形高度（格）" : "数量（" + x.unit + "）"}</span></div>
 ${x.labels
   .map(
     (t, s) => `<div class="tr" data-row="${s}"><span class="name">${te(h.scene, s)}${t}</span>
 <div class="tally">${e ? d.input[s] : ce(ze(s))}</div>${He(s, e ? d.bars[s] : d.input[s], e ? 8 : 99, t + (e ? "格数" : "数量"))}</div>`,
   )
   .join("")}</div>
 <div id="message" class="msg" role="status"></div>
 ${m("check", (e ? "检查统计图" : "检查统计表") + p("next"), "primary")}</section>`;
  }
  function dt(e) {
    const t = re(),
      s = rt(),
      a = t.scale;
    return `<div class="graph">
 <div class="graphhead"><h3>${s.chart}</h3><span>每格 ${a} ${s.unit}</span></div>
 <div class="plot"><b class="axis">${t.scene === 1 ? "票数" : "数量"}（${s.unit}）</b>
 <div class="gridlines">${Array.from(
   {
     length: 9,
   },
   (o, u) => `<i style="bottom:${u * 12.5}%"><em>${u * a}</em></i>`,
 ).join("")}</div>
 <div class="lanes">${s.labels
   .map((o, u) => {
     let n = e ? d.bars[u] : t.counts[u];
     return `<div class="lane" style="--bar:${Y[u]};--h:${n * 12.5}%" ${e ? 'data-lane="' + u + '" role="slider" aria-valuemin="0" aria-valuemax="8" aria-label="' + o + '的格数" aria-valuenow="' + n + '" tabindex="0"' : ""}>
  <div class="column">${e ? '<span class="grip"><i></i></span>' : `<b class="label" hidden>${n * a}</b>`}</div>
  <div class="cat">${te(t.scene, u)}${o}</div></div>`;
   })
   .join("")}</div></div></div>
 <div class="tip"><span>${p(e ? "hand" : "graph")}${e ? "点格子或拖动滑块，画出条形。" : "从 0 开始读，注意每格表示的数量。"}</span>${e ? m("resetBars", p("reset") + "重画", "textbtn") : m("numbers", "显示数值", "textbtn")}</div>`;
  }
  function ut() {
    if (d.finished && !g) return Fe() + kt();
    const e = g ? 2 : d.step;
    return (
      Fe() +
      `<div class="split step${e}"><div class="work">${e === 0 ? ct() : dt(e === 1)}</div>${e < 2 ? ot() : Ue()}</div>`
    );
  }
  function pt(e) {
    let t = d.marks.indexOf(e);
    t < 0 ? (d.marks.push(e), E("move")) : (d.marks.splice(t, 1), E());
    w('[data-act="mark"][data-n="' + e + '"]').setAttribute("aria-pressed", t < 0);
    const s = Me[r.level][e];
    w('[data-row="' + s + '"] .tally').innerHTML = ce(ze(s));
    O();
  }
  function Ye(e, t = "") {
    const s = w("#message");
    s && ((s.className = "msg " + t), (s.textContent = e));
  }
  function Ve(e, t) {
    var s;
    (s = w('[data-row="' + e + '"]')) == null || s.classList.toggle("bad", t);
  }
  function se(e, t, s = true) {
    const a = T === 1 ? r.form.values : d.step === 0 ? d.input : d.bars,
      o = w('input[data-value="' + e + '"]'),
      u = Ee(t, +o.dataset.max);
    if (((a[e] = u), s && (o.value = u), T === 1)) oe();
    else if ((Ve(e, false), Ye(""), d.step === 1)) {
      let n = w('[data-lane="' + e + '"]');
      n.style.setProperty("--h", u * 12.5 + "%");
      n.setAttribute("aria-valuenow", u);
    }
    O();
  }
  function ft(e, t) {
    const s = w('input[data-value="' + e + '"]'),
      a = Number(s.value) + t;
    if (a < 0 || a > Number(s.dataset.max)) {
      j(a < 0 ? "不能小于 0" : "最多填 " + s.dataset.max);
      return;
    }
    se(e, a);
    E("move");
  }
  function mt() {
    const e = d.step === 1,
      t = [];
    if (
      (h.counts.forEach((s, a) => {
        let o = e ? d.bars[a] !== s : d.input[a] !== s * h.scale;
        Ve(a, o);
        o && t.push(a);
      }),
      t.length)
    ) {
      const s = t[0],
        a = x.labels[s],
        o = e
          ? "数量除以 " + h.scale + " 就是格数。"
          : h.scale > 1
            ? "图案个数要乘 " + h.scale + "。"
            : "可以点图案记一笔。";
      Ye("再看看" + a + "，" + o, "warn");
      E("wrong");
      return;
    }
    E("correct");
    r.stars[r.level] = Math.max(d.step + 1, r.stars[r.level]);
    d.step++;
    L(true);
    j(e ? "统计图画对了！来看看数据告诉我们什么。" : "统计表填对了！现在来画条形图。");
  }
  function vt() {
    const e = d.step === 1;
    let t = e
      ? `<p>竖轴从 0 开始，每一格表示 ${h.scale} ${x.unit}。把统计表中的数量除以 ${h.scale}，就是要画的格数。</p><div class="example">以${x.labels[0]}为例，${d.input[0]} ÷ ${h.scale} ＝ ${h.counts[0]}（格）</div><p>可以直接点图上横线，也可以用加减按钮改变格数。</p>`
      : `<p>${h.scene === 1 ? "同学们为最喜欢的水果投票，每人只投一票。" : ""}点一个图案，表里自动记一笔，再点同一个图案可取消。</p><div class="pens">${[1, 2, 3, 4, 5].map((s) => `<span>${ce(s)}${s} 笔</span>`).join("")}</div><p>“正”字写满是 5 笔。数完图案，再用加减按钮填写实际数量，也可以点数字直接输入。</p><div class="example">每个图案代表 ${h.scale} ${x.unit}，如果有 3 个图案，<br>就表示 3 × ${h.scale} ＝ ${3 * h.scale}（${x.unit}）。</div>`;
    J("hints", e ? "怎么画条形图？" : "怎么用“正”字计数？", t + m("close", "我来试试", "primary"));
  }
  function ht(e) {
    if (!(e > d.step || (e === d.step && !d.finished))) {
      if (d.finished) {
        J(
          "repeat",
          "再练一次？",
          "<p>这一关会从头开始，已获得的星星、最佳成绩和错题都会保留。</p>" +
            m("redo", "重新练习", "primary"),
        );
        return;
      }
      d.step = e;
      L(true);
    }
  }
  function Ue() {
    const e = g || d,
      t = re(),
      s = t.questions[e.pos],
      a = e.choice === s.key;
    let o = g ? (r.mistakes.length ? "下一道错题" : "返回学习记录") : e.pos === 3 ? "查看闯关结果" : "下一题";
    return `<section class="action qa">
 <div class="subhead"><h3>${p("bulb")}${g ? "读图订正" : "看图答一答"}</h3><strong>${g ? "剩余 " + r.mistakes.length + " 题" : "第 " + (e.pos + 1) + " / 4 题"}</strong></div>
 <p class="ask">${s.text}</p>
 <div class="picks">${s.choices
   .map((u, n) => {
     const y = e.miss.includes(n),
       F = a && n === s.key;
     return `<button class="pick ${F ? "yes" : y ? "no" : ""}" data-act="pick" data-n="${n}" ${a || y ? "disabled" : ""}><i>${"ABC"[n]}</i>${u}${F ? p("check") : y ? p("close") : ""}</button>`;
   })
   .join("")}</div>
 <p class="explain ${a ? "good" : e.miss.length ? "warn" : ""}" role="status">${a ? s.explain + (g && e.miss.length ? " 稍后再独立试一次。" : "") : e.miss.length ? "再试试。先找到对应的条形，读出数量。" : ""}</p>
 ${a ? m("nextQ", o + p("next"), "primary") : ""}</section>`;
  }
  function bt(e) {
    let t = g || d,
      s = re(),
      a = s.questions[t.pos];
    if (t.choice === a.key || t.miss.includes(e)) return;
    let o = (g ? g.level : r.level) * 4 + t.pos;
    t.choice = e;
    e === a.key
      ? (E("correct"),
        g
          ? ((r.mistakes = r.mistakes.filter((u) => u !== o)), t.miss.length && r.mistakes.push(o))
          : t.miss.length || d.right++)
      : (t.miss.push(e), E("wrong"), !g && !r.mistakes.includes(o) && r.mistakes.push(o));
    O();
    w(".qa").outerHTML = Ue();
  }
  function gt() {
    if (g) {
      r.mistakes.length ? Qe() : ((g = null), (T = 2), L(true), j("全部订正啦！"));
      return;
    }
    if (d.pos < 3) {
      d.pos++;
      d.miss = [];
      d.choice = null;
      w(".qa").outerHTML = Ue();
      O();
      E();
      return;
    }
    d.finished = true;
    r.stars[r.level] = 3;
    r.best[r.level] = Math.max(r.best[r.level], d.right);
    L(true);
    E("win");
  }
  function Qe() {
    if (!r.mistakes.length) {
      j("目前没有需要重练的错题");
      return;
    }
    let e = r.mistakes[0];
    g = {
      level: Math.floor(e / 4),
      pos: e % 4,
      miss: [],
      choice: null,
    };
    T = 0;
    L(true);
  }
  function kt() {
    const e = r.best.every((s) => s >= 0),
      t = wt();
    return `<div class="complete">
 <div class="award">${p("trophy")}${Se(3)}</div>
 <h2>${e ? "九关全部完成！" : "第 " + (r.level + 1) + " 关完成！"}</h2>
 <p>本关 4 道读图题，首次答对 <b>${d.right}</b> 道。</p>
 <div class="finishrow">${h.counts.map((s, a) => `<span>${te(h.scene, a)}${x.labels[a]}<b>${s * h.scale}${x.unit}</b></span>`).join("")}</div>
 <div class="endactions">${m("redo", p("reset") + "再练一次", "thin")}${e ? m("page", "查看学习记录", "primary", 2) : m("level", "前往第 " + (t + 1) + " 关 " + p("next"), "primary", t)}</div>
 </div>`;
  }
  function wt() {
    for (let e = 1; e < 9; e++) {
      let t = (r.level + e) % 9;
      if (r.best[t] === -1) return t;
    }
    return 0;
  }
  function xt({ title: e, unit: t, names: s, values: a, colors: o }) {
    const u = document.createElement("canvas");
    u.width = 1080;
    u.height = 1500;
    const n = u.getContext("2d"),
      y = "#193e69",
      F = "#287df0",
      b = "#506e91",
      M = "#cde4f8",
      U = s.length,
      A = a.reduce((i, l) => i + l, 0),
      N = Math.max(...a),
      X = Math.min(...a),
      ae = (i) => a.filter((l) => l === i).length,
      Le = (i) => s[a.indexOf(i)],
      Q = [1, 2, 5, 10, 20].find((i) => N <= 8 * i),
      je = Math.max(4, Math.ceil(N / Q)),
      de = 'Arial,"PingFang SC","Microsoft YaHei",sans-serif';
    n.textBaseline = "middle";
    function C(i, l, c, f, v, P, ie) {
      v = Math.min(v, c / 2, f / 2);
      n.beginPath();
      n.moveTo(i + v, l);
      n.arcTo(i + c, l, i + c, l + f, v);
      n.arcTo(i + c, l + f, i, l + f, v);
      n.arcTo(i, l + f, i, l, v);
      n.arcTo(i, l, i + c, l, v);
      n.closePath();
      n.fillStyle = P;
      n.fill();
      ie && ((n.strokeStyle = ie), (n.lineWidth = 2), n.stroke());
    }
    function W(i, l, c, f, v, P = 2) {
      n.beginPath();
      n.moveTo(i, l);
      n.lineTo(c, f);
      n.strokeStyle = v;
      n.lineWidth = P;
      n.stroke();
    }
    function k(i, l, c, f, v = y, P = "center", ie = 920, tt = 700) {
      n.font = tt + " " + f + "px " + de;
      n.fillStyle = v;
      n.textAlign = P;
      n.fillText(String(i), l, c, ie);
    }
    function Ne(i, l, c, f) {
      if (((n.font = "700 30px " + de), n.measureText(i).width <= f)) return k(i, l, c, 30, y, "center", f);
      const v = Array.from(i),
        P = Math.ceil(v.length / 2);
      k(v.slice(0, P).join(""), l, c - 17, 28, y, "center", f);
      k(v.slice(P).join(""), l, c + 17, 28, y, "center", f);
    }
    function ue(i, l, c, f) {
      n.beginPath();
      n.moveTo(i, l - c);
      n.quadraticCurveTo(i + c * 0.18, l - c * 0.18, i + c, l);
      n.quadraticCurveTo(i + c * 0.18, l + c * 0.18, i, l + c);
      n.quadraticCurveTo(i - c * 0.18, l + c * 0.18, i - c, l);
      n.quadraticCurveTo(i - c * 0.18, l - c * 0.18, i, l - c);
      n.fillStyle = f;
      n.fill();
    }
    function pe(i, l, c) {
      C(79, c - 22, 46, 46, 15, F);
      k(i, 102, c + 2, 29, "white");
      k(l, 141, c + 1, 36, y, "left");
    }
    const fe = n.createLinearGradient(0, 0, 1080, 1500);
    fe.addColorStop(0, "#bce8ff");
    fe.addColorStop(1, "#e2f7ff");
    n.fillStyle = fe;
    n.fillRect(0, 0, 1080, 1500);
    C(28, 38, 1024, 1440, 48, "#acd9f5");
    C(28, 28, 1024, 1440, 48, "white");
    C(415, 60, 250, 56, 28, "#eaf6ff");
    [19, 33, 25].forEach((i, l) => C(447 + 15 * l, 104 - i, 11, i, 4, ["#ffb12b", "#338dff", "#25c39d"][l]));
    k("调查报告", 565, 89, 30, F);
    W(261, 89, 391, 89, M, 3);
    W(689, 89, 819, 89, M, 3);
    for (const i of [(l) => l, (l) => 1080 - l])
      (ue(i(138), 88, 24, "#ffbf32"), ue(i(178), 72, 12, "#58bcff"), ue(i(189), 108, 9, "#ffdc7e"));
    k(e, 540, 171, 55, y, "center", 900, 800);
    pe(1, "统计表", 254);
    k("共 " + U + " 个项目", 998, 254, 28, b, "right", 400, 600);
    const q = 80,
      Z = 920,
      G = 180,
      me = (Z - G) / U;
    C(q, 300, Z, 171, 23, "#f0f8ff", M);
    C(q + 1, 390, Z - 2, 80, 22, "white");
    n.fillStyle = "white";
    n.fillRect(q + 1, 389, Z - 2, 27);
    W(q, 389, q + Z, 389, M);
    k("项目", q + G / 2, 344, 30, b);
    k("数量（" + t + "）", q + G / 2, 430, 29, b, "center", G - 16);
    s.forEach((i, l) => {
      const c = q + G + me * l,
        f = c + me / 2;
      W(c, 300, c, 471, M);
      C(f - 27, 297, 54, 8, 4, o[l]);
      Ne(i, f, 346, me - 12);
      k(a[l], f, 431, 37);
    });
    pe(2, "条形统计图", 536);
    k("每格表示 " + Q + " " + t, 998, 536, 28, b, "right", 500, 600);
    const z = 163,
      Pe = 982,
      et = 650,
      I = 1050,
      ve = (Pe - z) / U;
    k("数量（" + t + "）", 82, 590, 27, b, "left", 360, 600);
    const Ce = (i) => I - ((I - et) * i) / (je * Q);
    for (let i = 0; i <= je; i++) {
      const l = Ce(i * Q);
      W(z - 9, l, Pe, l, i ? "#d9e9f6" : "#6589ad", i ? 2 : 3);
      k(i * Q, z - 23, l + 1, 27, b, "right");
    }
    W(z, I, z, 622, "#6589ad", 3);
    a.forEach((i, l) => {
      const c = z + ve * (l + 0.5),
        f = Math.min(125, ve * 0.54),
        v = Ce(i);
      if (i) {
        const P = Math.min(14, (I - v) / 2);
        n.fillStyle = o[l];
        n.beginPath();
        n.moveTo(c - f / 2, I);
        n.arcTo(c - f / 2, v, c, v, P);
        n.arcTo(c + f / 2, v, c + f / 2, I, P);
        n.lineTo(c + f / 2, I);
        n.closePath();
        n.fill();
        I - v > 31 && C(c - f / 2 + 9, v + 8, f - 18, 7, 3.5, "#ffffff52");
      }
      n.font = "700 32px " + de;
      n.textAlign = "center";
      n.lineWidth = 8;
      n.strokeStyle = "#fff";
      n.strokeText(String(i), c, v - 23);
      k(i, c, v - 23, 32);
      Ne(s[l], c, 1098, ve - 12);
    });
    pe(3, "我的发现", 1191);
    C(80, 1233, 920, 180, 26, "#eff8ff");
    ["合计", "最多", "最少"].forEach((i, l) => {
      const c = 80 + ((l + 0.5) * 920) / 3;
      l && W(c - 920 / 6, 1255, c - 920 / 6, 1334, "#cce6fa");
      k(i, c, 1269, 27, b);
      k([A, N, X][l] + " " + t, c, 1317, 39, F, "center", 275, 800);
    });
    let ne;
    if (!A) ne = "所有项目的数量都是 0，合计也是 0。";
    else if (N === X) ne = "每个项目都是 " + N + " " + t + "，数量相同。";
    else {
      const i = ae(N) > 1 ? ae(N) + " 项并列最多" : Le(N) + "最多",
        l = ae(X) > 1 ? ae(X) + " 项并列最少" : Le(X) + "最少";
      ne = i + "，" + l + "，两者相差 " + (N - X) + " " + t + "。";
    }
    k(ne, 540, 1375, 28, y, "center", 878, 600);
    return u;
  }
  let V = "",
    $e = 0;
  function Ze() {
    $e++;
    V && URL.revokeObjectURL(V);
    V = "";
  }
  function yt() {
    const e = r.form;
    return `<div class="sectionhead"><h2>${p("edit")}自由调查</h2>${m("templates", "换个主题" + p("down"), "thin")}</div>
 <div class="split free"><section class="edit">
 <div class="fields">
 <label>调查主题<input data-text="title" type="text" maxlength="18" placeholder="填写调查主题" value="${S(e.title)}"></label>
 <label>单位<input data-text="unit" type="text" maxlength="3" placeholder="票" value="${S(e.unit)}"></label></div>
 <div class="formtitle"><span>调查项目</span><span>数量</span></div>
 <div class="entries">${e.names
   .map(
     (t, s) => `<div class="entry">
 <b style="background:${Y[s]}"></b>
 <input type="text" aria-label="项目${s + 1}" maxlength="6" placeholder="填写名称" data-text="name" data-n="${s}" value="${S(t)}">
 ${He(s, e.values[s], 99, "第" + (s + 1) + "项数量")}
 ${m("remove", p("close"), "remove", s, "删除第" + (s + 1) + "项")}</div>`,
   )
   .join("")}</div>
 <div class="edittools">${m("append", p("plus") + "添加项目", "textbtn")}${m("zero", p("reset") + "数量清零", "textbtn")}</div>
 </section>
 <div class="work result">
 <div class="switch"><button data-act="chart" data-n="0" aria-pressed="${!ee}">条形图</button><button data-act="chart" data-n="1" aria-pressed="${ee}">扇形图</button></div>
 <div id="report"></div>
 ${m("export", p("download") + "生成调查报告", "primary")}
 </div>
 </div>`;
  }
  function Ge() {
    const e = r.form;
    return {
      title: e.title.trim(),
      unit: e.unit.trim(),
      names: e.names.map((t) => t.trim()),
      values: e.values.slice(),
      colors: Y.slice(0, e.values.length),
    };
  }
  function oe() {
    let e = Ge(),
      t = e.values,
      s = ge(t),
      a = Math.max(...t),
      o = Math.min(...t),
      u = e.names.map((b, M) => S(b || "项目" + (M + 1))),
      n = S(e.unit),
      y = "";
    if (ee) {
      let b = 0,
        M = t.map((U, A) => {
          const N = b;
          b += s ? (360 * U) / s : 0;
          return Y[A] + " " + N + "deg " + b + "deg";
        });
      y = s
        ? `<div class="piebox">
    <div class="pie" role="img" aria-label="各项所占比例" style="background:conic-gradient(${M.join(",")})"></div>
    <div class="key">${u.map((U, A) => `<span><i style="background:${Y[A]}"></i>${U}<b>${Math.round((t[A] * 1e3) / s) / 10}%</b></span>`).join("")}</div>
   </div>`
        : '<p class="empty">先记录一笔数据，才能比较各项占比。</p>';
    } else {
      let b = [1, 2, 5, 10, 20].find((U) => a <= U * 8),
        M = Math.max(4, Math.ceil(a / b));
      y = `<div class="plot auto"><span class="axis">数量${n ? "（" + n + "）" : ""}</span>
   <div class="gridlines">${Array.from(
     {
       length: M + 1,
     },
     (U, A) => `<i style="bottom:${(A * 100) / M}%"><em>${A * b}</em></i>`,
   ).join("")}</div>
   <div class="lanes">${t.map((U, A) => `<div class="lane" style="--bar:${Y[A]};--h:${(U * 100) / (M * b)}%"><div class="column"><b class="label">${U}</b></div><div class="cat">${u[A]}</div></div>`).join("")}</div></div>`;
    }
    const F = s
      ? a === o
        ? "所有项目的数量相同。"
        : `${t.filter((b) => b === a).length === 1 ? u[t.indexOf(a)] + "最多" : "有 " + t.filter((b) => b === a).length + " 项并列最多"}，最大值与最小值相差 ${a - o} ${n}。`
      : "还没有记录数据。";
    w("#report").innerHTML =
      `<h3>${S(e.title || "我的调查")}</h3>${y}<div class="findings"><b>合计 ${s} ${n}</b>　${F}</div>`;
  }
  function $t() {
    const e = Ge();
    if (!e.title || !e.unit || e.names.some((a) => !a)) {
      j("请填好调查主题、单位和项目名称");
      return;
    }
    if (new Set(e.names).size < e.names.length) {
      j("项目名称不能重复");
      return;
    }
    const t = xt(e);
    Ze();
    let s = $e;
    t.toBlob(
      (a) => {
        if (s === $e) {
          if (!a) {
            j("图片生成失败，请重试");
            return;
          }
          V = URL.createObjectURL(a);
          J(
            "export",
            "调查报告",
            `<img alt="生成的调查报告" src="${V}" class="reportpic"><p class="small">可长按图片保存，也可点击下方按钮下载。</p><a href="${V}" download="数学调查报告.${a.type === "image/webp" ? "webp" : "png"}" class="primary">${p("download")}保存图片</a>`,
          );
        }
      },
      "image/webp",
      0.94,
    );
  }
  function _e(e, t) {
    const s = r.form;
    switch (e) {
      case "templates":
        J(
          "templates",
          "选择调查主题",
          "<p>选择新主题会替换当前调查内容。可以先保存报告。</p>" +
            be.map((a, o) => m("template", o === 2 ? "新建空白调查" : a.title, "thin", o)).join(""),
        );
        break;
      case "template":
        r.form = Ke(be[t]);
        K();
        ee = false;
        L();
        break;
      case "zero":
        J("confirm", "清空所有数量？", "<p>主题和项目名称会保留。</p>" + m("zeroNow", "确定清零", "primary"));
        break;
      case "zeroNow":
        s.values.fill(0);
        K();
        L();
        break;
      case "append":
        if (s.names.length >= 6) {
          j("最多可以调查 6 个项目");
          return;
        }
        s.names.push("");
        s.values.push(0);
        L();
        H('[data-text="name"]')[s.names.length - 1].focus();
        break;
      case "remove":
        if (s.names.length <= 2) {
          j("至少保留 2 个项目");
          return;
        }
        s.values[t]
          ? J(
              "confirm",
              "删除这一项？",
              "<p>将同时删除“" + S(s.names[t]) + "”的数量。</p>" + m("removeNow", "确定删除", "primary", t),
            )
          : _e("removeNow", t);
        break;
      case "removeNow":
        s.names.splice(t, 1);
        s.values.splice(t, 1);
        K();
        L();
        break;
      case "chart":
        ee = !!t;
        H(".switch button").forEach((a, o) => a.setAttribute("aria-pressed", o === t));
        oe();
        break;
      case "export":
        $t();
        break;
    }
  }
  function Tt(e, t) {
    switch (
      (["sound", "check", "mark", "plus", "minus", "pick", "nextQ", "redo", "level"].includes(e) || E(), e)
    ) {
      case "page":
        T = t;
        g = null;
        K();
        L(true);
        break;
      case "sound":
        r.sound = !r.sound;
        De();
        O();
        r.sound ? E() : ye.forEach((s) => s.pause());
        break;
      case "help":
        it();
        break;
      case "levels":
        J("map", "选择关卡", Xe(), true);
        break;
      case "level":
        E("start");
        Be(t);
        break;
      case "step":
        ht(t);
        break;
      case "mark":
        pt(t);
        break;
      case "clearMarks":
        d.marks = [];
        H(".obj").forEach((s) => s.setAttribute("aria-pressed", false));
        H(".tally").forEach((s) => (s.innerHTML = ce(0)));
        O();
        break;
      case "resetBars":
        ke().forEach((s, a) => se(a, 0));
        break;
      case "numbers":
        _ = !_;
        H(".column .label").forEach((s) => (s.hidden = !_));
        w('[data-act="numbers"]').textContent = _ ? "隐藏数值" : "显示数值";
        break;
      case "plus":
      case "minus":
        ft(t, e === "plus" ? 1 : -1);
        break;
      case "check":
        mt();
        break;
      case "hint":
        vt();
        break;
      case "close":
        K();
        break;
      case "pick":
        bt(t);
        break;
      case "nextQ":
        gt();
        break;
      case "redo":
        E("start");
        r.attempts[r.level] = Oe();
        Be(r.level);
        break;
      case "review":
        Qe();
        break;
      case "quit":
        T = 2;
        g = null;
        L(true);
        break;
      default:
        T === 1 && _e(e, t);
    }
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("button[data-act]");
    !t || t.disabled || ($.hasAttribute("open") && !$.contains(t)) || Tt(t.dataset.act, Number(t.dataset.n));
  });
  $.addEventListener("cancel", (e) => {
    e.preventDefault();
    K();
  });
  $.addEventListener("click", (e) => {
    e.target === $ && K();
  });
  R.addEventListener("focusin", (e) => {
    e.target.matches("[data-value]") && e.target.select();
  });
  R.addEventListener("input", (e) => {
    const t = e.target;
    if (!e.isComposing) {
      if (t.matches("[data-value]")) {
        const s = t.value.replace(/[０-９]/g, (o) => String.fromCharCode(o.charCodeAt(0) - 65248)).trim();
        if (!/^\d*$/.test(s)) {
          t.value = (T === 1 ? r.form.values : d.step === 0 ? d.input : d.bars)[+t.dataset.value];
          j("请填 0 或正整数");
          return;
        }
        const a = Ee(Number(s), +t.dataset.max);
        Number(s) > a && j("最大可填 " + a);
        t.value = s ? String(a) : "";
        se(+t.dataset.value, a, false);
      } else if (t.matches("[data-text]")) {
        const s = t.dataset.text;
        s === "name" ? (r.form.names[+t.dataset.n] = t.value) : (r.form[s] = t.value);
        oe();
        O();
      }
    }
  });
  R.addEventListener("compositionend", (e) => {
    e.target.tagName === "INPUT" &&
      e.target.dispatchEvent(
        new Event("input", {
          bubbles: true,
        }),
      );
  });
  R.addEventListener("focusout", (e) => {
    e.target.matches("[data-value]") && e.target.value === "" && (e.target.value = "0");
  });
  R.addEventListener("keydown", (e) => {
    const t = e.target;
    if (
      (t.tagName === "INPUT" && e.key === "Enter" && (t.blur(), e.preventDefault()),
      !t.matches("[data-lane]"))
    )
      return;
    const s = +t.dataset.lane;
    ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "Home", "End"].includes(e.key) &&
      (e.preventDefault(),
      se(
        s,
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? 8
            : d.bars[s] + (["ArrowUp", "ArrowRight"].includes(e.key) ? 1 : -1),
      ),
      E("move"));
  });
  function Ae(e) {
    if (!B || e.pointerId !== B.id) return;
    const { rect: t, i: s } = B;
    let a = Ee(Math.round(((t.bottom - e.clientY) / t.height) * 8), 8);
    a !== d.bars[s] && (se(s, a), E("move"));
  }
  R.addEventListener("pointerdown", (e) => {
    const t = e.target.closest("[data-lane]");
    !t ||
      e.button !== 0 ||
      !e.isPrimary ||
      e.target.closest(".cat") ||
      (t.setPointerCapture(e.pointerId),
      t.classList.add("dragging"),
      (B = {
        rect: t.getBoundingClientRect(),
        i: +t.dataset.lane,
        id: e.pointerId,
      }),
      Ae(e));
  });
  R.addEventListener("pointermove", Ae);
  for (let e of ["pointerup", "pointercancel", "lostpointercapture"])
    R.addEventListener(e, (t) => {
      var s;
      (B == null ? undefined : B.id) === t.pointerId &&
        (e === "pointerup" && Ae(t),
        (s = w(".dragging")) == null || s.classList.remove("dragging"),
        (B = null));
    });
  De();
  L();
})();
