(() => {
  const [C, m, _, W, G, Y] = [
      [
        "可爱的小兔飞快地跑，跑得像一阵风。",
        "妹妹笑得很甜，开心地抱住了她的玩偶。",
        "小明认真地画了一只小猫，画得真像！",
        "清晨的阳光照得湖面金光闪闪。",
        "春风轻轻地吹，吹得花儿点头。",
        "他写的字很工整，老师满意地点点头。",
        "红红的苹果",
        "我的书包",
        "弯弯的月亮",
        "温暖的阳光",
        "轻轻地敲门",
        "认真地听讲",
        "慢慢地走",
        "大声地朗读",
        "跳得很高",
        "唱得真好",
        "累得直喘气",
        "笑得合不拢嘴",
        "这是妹妹的铅笔。",
        "树上的果子熟了。",
        "我送你一朵美丽的花。",
        "他做的风筝飞上了天。",
        "小鱼快活地游来游去。",
        "弟弟悄悄地走进屋。",
        "老师亲切地问我。",
        "我们整齐地排好队。",
        "小鸟飞得很远。",
        "教室打扫得很干净。",
        "小狗急得团团转。",
        "雨下得真大！",
        "什么样的小兔？可爱的小兔。",
        "怎样做？飞快地跑。",
        "跑得怎么样？跑得很快。",
        "这里的三个字都读轻声。",
      ],
      ["的", "地", "得"],
      [
        [
          "修饰人或事物",
          "谁的？什么样的？",
          "可爱",
          "小兔",
          "“可爱”说明小兔是什么样的。",
          "我的书包",
          "这里的“我”说明书包属于谁。",
        ],
        [
          "说明动作怎样做",
          "怎样做？",
          "飞快",
          "跑",
          "“飞快”说明小兔是怎样跑的。",
          "轻轻地敲门",
          "“轻轻”放在动作“敲门”前，说明动作的方式。",
        ],
        [
          "补充程度或结果",
          "做得怎么样？",
          "跑",
          "很快",
          "“很快”放在“跑”后面，补充说明跑的速度。",
          "累得直喘气",
          "“直喘气”放在“累”后面，说明累的程度。",
        ],
      ],
      [
        [
          "“可爱”写的是小兔的样子。什么样的小兔？可爱的小兔。",
          "“飞快”放在“跑”前，说明小兔怎样跑。",
          "“像一阵风”放在“跑”后，比喻小兔跑得很快。",
        ],
        [
          "“很甜”放在“笑”后，补充说明妹妹笑得怎么样。",
          "“开心”写妹妹抱住玩偶时的心情，放在“抱住”前。",
          "谁的玩偶？她的玩偶。这里表示所属。",
        ],
        ["“认真”写小明画画时的态度，放在“画”前。", "“真像”是对画画效果的评价，放在“画”后。"],
        ["什么时候的阳光？清晨的阳光。“清晨”修饰“阳光”。", "“湖面金光闪闪”说明阳光照射产生的效果。"],
        ["“轻轻”说明春风怎样吹，放在“吹”前。", "“花儿点头”写出了春风吹过后出现的情景。"],
        ["“他写”说明是哪一些字，后面接的是“字”。", "“满意”说明老师点头时的神态，放在“点点头”前。"],
        ["什么样的苹果？“红红”说明苹果的颜色，修饰“苹果”。"],
        ["谁的书包？“我”表示书包的主人。"],
        ["“弯弯”说明月亮的形状，后面接“月亮”。"],
        ["“温暖”说的是阳光带给人的感觉，后面接“阳光”。"],
        ["怎样敲门？“轻轻”放在“敲门”前，写敲门的方式。"],
        ["“认真”写听讲时的态度，放在动作“听讲”前。"],
        ["“慢慢”说明怎样走，放在动作“走”前。"],
        ["“大声”说明朗读的方式，放在“朗读”前。"],
        ["跳得怎么样？“很高”补充说明跳的高度。"],
        ["“真好”放在“唱”后，评价唱歌的效果。"],
        ["有多累？“直喘气”写出了累的程度。"],
        ["“合不拢嘴”放在“笑”后，写出了笑的样子。"],
        ["铅笔是谁的？“妹妹”说明铅笔属于谁。"],
        ["哪里的果子？“树上”限定了“果子”的位置。"],
        ["“美丽”修饰后面的“花”，说明花的样子。"],
        ["“他做”修饰后面的“风筝”，说明是哪只风筝。"],
        ["“快活”写小鱼游动时的状态，放在“游来游去”前。"],
        ["怎样走进屋？“悄悄”放在“走进屋”前，说明动作轻。"],
        ["“亲切”说明老师怎样问，放在“问”前。"],
        ["“整齐”写排队时的样子，放在动作“排好队”前。"],
        ["“很远”放在“飞”后，说明小鸟飞出去的距离。"],
        ["“很干净”放在“打扫”后，写出打扫的结果。"],
        ["“团团转”放在“急”后，补充说明小狗着急的程度。"],
        ["“真大”放在“下”后，说明雨势有多大。"],
      ],
      [
        ["可爱的|小兔", "飞快地|跑", "跑|得像一阵风"],
        ["笑|得很甜", "开心地|抱住", "她的|玩偶"],
        ["认真地|画", "画|得真像"],
        ["清晨的|阳光", "照|得湖面金光闪闪"],
        ["轻轻地|吹", "吹|得花儿点头"],
        ["他写的|字", "满意地|点点头"],
      ],
      [
        {
          title: "词组填空",
          sub: "先找人或事物，再看动作",
          ids: [6, 10, 14, 11, 7, 16, 15, 8, 12, 17, 13, 9],
        },
        {
          title: "句子填空",
          sub: "联系前后的词语来判断",
          ids: [22, 19, 27, 24, 18, 26, 21, 29, 25, 20, 28, 23],
        },
        {
          title: "小小纠错员",
          sub: "给标出的字换个正确的写法",
          ids: [21, 11, 28, 12, 18, 15, 24, 8, 16, 9, 23, 27],
        },
      ],
    ],
    ti = [
      "./audio/s00.mp3",
      "./audio/s01.mp3",
      "./audio/s02.mp3",
      "./audio/s03.mp3",
      "./audio/s04.mp3",
      "./audio/s05.mp3",
      "./audio/s06.mp3",
      "./audio/s07.mp3",
      "./audio/s08.mp3",
      "./audio/s09.mp3",
      "./audio/s10.mp3",
      "./audio/s11.mp3",
      "./audio/s12.mp3",
      "./audio/s13.mp3",
      "./audio/s14.mp3",
      "./audio/s15.mp3",
      "./audio/s16.mp3",
      "./audio/s17.mp3",
      "./audio/s18.mp3",
      "./audio/s19.mp3",
      "./audio/s20.mp3",
      "./audio/s21.mp3",
      "./audio/s22.mp3",
      "./audio/s23.mp3",
      "./audio/s24.mp3",
      "./audio/s25.mp3",
      "./audio/s26.mp3",
      "./audio/s27.mp3",
      "./audio/s28.mp3",
      "./audio/s29.mp3",
      "./audio/s30.mp3",
      "./audio/s31.mp3",
      "./audio/s32.mp3",
      "./audio/s33.mp3",
    ],
    ni = {
      crown: "./audio/fx/crown.mp3",
      retry: "./audio/fx/retry.mp3",
      sail: "./audio/fx/sail.mp3",
      shore: "./audio/fx/shore.mp3",
      star: "./audio/fx/star.mp3",
      tap: "./audio/fx/tap.mp3",
    },
    select = (i) => document.querySelector(i),
    $ = (i) => Array.from(document.querySelectorAll(i)),
    X = select("#app"),
    h = select("#modal"),
    J = select("#voice"),
    A = select("#sound"),
    si = {
      learn: '<path d="M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14"/>',
      practice: '<path d="M9 5H5a2 2 0 0 0-2 2v12q0 2 2 2h12q2 0 2-2v-6M9 16l1-5 9-9 3 3-9 9z"/>',
      test: '<path d="M6 3h12v5a6 7 0 1 1-12 0zM6 5H2q0 8 5 7m11-7h4q0 8-5 7M12 15v5m-5 1h10"/>',
      review: '<path d="M6 3h14v18H6q-3 0-3-3V6q0-3 3-3ZM7 3v18m4-13 5 5m0-5-5 5"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      full: '<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>',
      collapse: '<path d="M8 4v5H3m18 0h-5V4m0 16v-5h5M3 15h5v5"/>',
      print: '<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/>',
      arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      next: '<path d="m9 5 7 7-7 7"/>',
      prev: '<path d="m15 5-7 7 7 7"/>',
      more: '<path d="m5 9 7 7 7-7"/>',
      bulb: '<path d="M9 16c0-3-4-3-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8z" fill="#ffdc59" stroke="#d98c12" stroke-width="1.6"/><path d="M9.5 19h5M11 22h2" stroke="#bb7a18"/><path d="M8 8q0-3 3-4" stroke="#fff"/>',
      swap: '<path d="M3 8h17l-4-4m5 12H4l4 4"/>',
      check: '<path d="m4 12 5 5L20 6" stroke-width="2.7"/>',
      x: '<path d="m6 6 12 12M6 18 18 6"/>',
      flag: '<path d="M5 21V3m0 1c6-4 9 4 15-1v10c-6 5-9-3-15 1z"/>',
      repeat: '<path d="M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6"/>',
      star: '<path d="M10.4 3q1.6-2.7 3.2 0l2.1 4.2 4.9.8q3.3.4 1.1 3l-3.6 3.6.7 4.7q.6 3.1-2.2 1.8L12 19l-4.7 2.1Q4.6 22.4 5 19.3l.7-4.7L2.3 11Q0 8.5 3.5 8l4.7-.8z" stroke="#e89b1c" stroke-width="1.5" fill="#ffcf48"/><path d="M10.6 8.2 12 5.5" stroke="#fff" stroke-width="1.8"/>',
      pin: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 2v5m8-5v5M8 12h8m-8 4h5"/>',
      pen: '<path d="m4 15-1 6 6-1L21 8l-5-5zm9-9 5 5M4 15l5 5"/>',
    },
    n = (i, e = 20) =>
      `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${si[i]}</svg>`,
    w = (i, e = "听一听", t = "voice") =>
      `<button class="${t}" data-audio="${i}" aria-label="${e || "播放朗读"}">${n("sound", 18)}${e}</button>`,
    Z = (i) => [...C[i]].filter((e) => m.includes(e)),
    P = "tbl.three-de.v1";
  let o = {
      sound: true,
      miss: [],
      best: [null, null, null],
      exam: null,
      seen: [],
      lesson: 0,
    },
    f = "learn",
    v = -1,
    a = null,
    H,
    K = 0;
  try {
    let i = JSON.parse(localStorage.getItem(P));
    i &&
      Array.isArray(i.miss) &&
      Array.isArray(i.best) &&
      Array.isArray(i.seen) &&
      ((o = {
        ...o,
        ...i,
      }),
      (o.miss = o.miss.filter((e) => Number.isInteger(e) && e >= 0 && e < 30)),
      (!W[o.lesson] || o.lesson > 5) && (o.lesson = 0));
  } catch {}
  let F = false;
  function q(i) {
    clearTimeout(H);
    select("#toast").textContent = i;
    select("#toast").classList.add("show");
    H = setTimeout(() => select("#toast").classList.remove("show"), 1750);
  }
  function S() {
    try {
      localStorage.setItem(P, JSON.stringify(o));
    } catch {
      F || ((F = true), q("浏览器未开启存储，进度仅本次有效"));
    }
    N();
  }
  function M() {
    $(".playing").forEach((i) => i.classList.remove("playing"));
  }
  function L() {
    K++;
    J.pause();
    A.pause();
    M();
  }
  J.onended = M;
  function R(i, e) {
    var u;
    const t = !!e;
    if (!t && !o.sound) return;
    let r = t ? J : A;
    t ? L() : A.pause();
    const d = K;
    t && e.classList.add("playing");
    function c(s) {
      t && d === K && s.name !== "AbortError" && (M(), q("无法播放，请检查音频文件"));
    }
    try {
      r.getAttribute("src") === i && r.readyState >= 1 && !r.error ? (r.currentTime = 0) : (r.src = i);
      (u = r.play()) == null || u.catch(c);
    } catch (s) {
      c(s);
    }
  }
  function O(i) {
    R(ni[i]);
  }
  function N() {
    $("nav button").forEach((i) => i.setAttribute("aria-pressed", f === i.dataset.nav));
    select("nav i").textContent = o.miss.length || "";
    select("#volume").innerHTML = n(o.sound ? "sound" : "mute", 21);
    select("#volume").setAttribute("aria-label", o.sound ? "关闭答题音效" : "开启答题音效");
    select("#volume").title = select("#volume").getAttribute("aria-label");
  }
  $("nav button").forEach((i) => i.insertAdjacentHTML("afterbegin", n(i.dataset.nav)));
  select("#printBtn").innerHTML = n("print");
  select("#full").innerHTML = n("full");
  select("#volume").onclick = () => {
    L();
    o.sound = !o.sound;
    S();
    O("tap");
    q(o.sound ? "已开启答题音效" : "已关闭答题音效，仍可点读");
  };
  function D() {
    const i = !!document.fullscreenElement || document.body.classList.contains("wide");
    select("#full").innerHTML = n(i ? "collapse" : "full");
    select("#full").title = i ? "退出全屏" : "全屏上课";
    select("#full").setAttribute("aria-label", select("#full").title);
  }
  document.onfullscreenchange = D;
  select("#full").onclick = async () => {
    try {
      document.fullscreenElement
        ? await document.exitFullscreen()
        : document.body.classList.contains("wide")
          ? document.body.classList.remove("wide")
          : await document.documentElement.requestFullscreen();
    } catch {
      document.body.classList.toggle("wide");
      q("已切换课堂视图");
    }
    D();
  };
  function y(i, e) {
    L();
    N();
    X.className = e;
    X.innerHTML = i;
    window.scrollTo(0, 0);
  }
  function U() {
    const i = o.lesson;
    y(
      select("#hero").innerHTML +
        `
 <section class="read">
 <div class="between">
  <h2><span class="stamp">${n("learn", 20)}</span>读句子，找不同</h2>
  <div class="pager"><button data-shift="-1" aria-label="上一句">${n("prev", 17)}</button><b>${i + 1} / 6</b><button data-shift="1" aria-label="下一句">${n("next", 17)}</button></div>
 </div>
 <div class="reading"><div id="example"></div>${w(i, "读句子")}</div>
 <div id="explain" aria-live="polite"></div>
 </section>
 <div class="rules">
 ${_.map(
   ([e, t, r, d], c) => `<article class="rule tone${c}">
  <div class="between"><button class="ruleTop" data-rule="${c}"><strong class="han">${m[c]}</strong><span><b>${e}</b><small>${t}</small></span></button>${w(30 + c, "", "tiny")}</div>
  <button class="demo" data-rule="${c}">${r}<em>${m[c]}</em>${d}${n("next", 16)}</button>
 </article>`,
 ).join("")}
 </div>
 <div class="bottomAction"><button class="trick" data-act="tips">${n("bulb", 23)}辨字小窍门 ${n("more", 16)}</button><button class="primary" data-nav="practice">去练一练 ${n("arrow", 21)}</button></div>`,
      "lesson",
    );
    select(".subtitle span").innerHTML = n("sound", 18);
    Q();
  }
  function Q() {
    const i = o.lesson,
      e = Z(i),
      t = v < 0 ? -1 : m.indexOf(e[v]);
    let r = -1,
      d = -1,
      c = -1,
      u = 0;
    if (v >= 0) {
      const s = G[i][v].replace("|", "");
      d = C[i].indexOf(s);
      c = d + s.length;
    }
    select("#example").innerHTML = [...C[i]]
      .map((s, p) => {
        const b = m.indexOf(s);
        return b === -1
          ? (p >= d && p < c ? `<span class="near tone${t}">${s}</span>` : s) +
              (s === "，" || (i === 3 && p === 4) ? '<br class="cut">' : "")
          : (r++, `<button data-focus="${r}" class="hot tone${b}" aria-pressed="${r === v}">${s}</button>`);
      })
      .join("");
    select("#explain").innerHTML =
      v < 0
        ? "点一点句中彩色的字，看看为什么这样用。"
        : `<span class="tone${t}"><b>${m[t]}</b>${W[i][v]}</span>`;
    $(".rule").forEach((s, p) => s.classList.toggle("chosen", t === p));
  }
  function x(i, e) {
    L();
    h.innerHTML = `<section><div class="between"><h2 id="popTitle">${i}</h2><button class="close" data-act="close" aria-label="关闭">${n("x")}</button></div>${e}</section>`;
    h.open || h.showModal();
    h.scrollTop = 0;
  }
  function oi(i) {
    const [e, t, r, d, c, u, s] = _[i];
    x(
      "“" + m[i] + "”的用法",
      `<div class="ruleSheet tone${i}"><h3>${t}${w(i + 30, "听一听")}</h3>
 <p class="bigText">${r}<em>${m[i]}</em>${d}</p><p>${c}</p>
 <h4>再看一个</h4><p class="bigText">${u.replace(m[i], "<em>" + m[i] + "</em>")}${w([7, 10, 16][i], "", "tiny")}</p><p>${s}</p></div><button class="primary full" data-act="close">我明白了</button>`,
    );
  }
  function li() {
    x(
      "辨字小窍门",
      `<div class="guide">
 <p>先找出句子说的是谁、什么东西，再找动作。把三种问法放回句子里试一试。</p>
 <p><b class="tone0">谁的？什么样的？</b> 我<b>的</b>书包、红红<b>的</b>苹果。后面通常是人或事物。</p>
 <p><b class="tone1">怎样做？</b> 认真<b>地</b>听讲。“认真”说明听讲时的态度。</p>
 <p><b class="tone2">做得怎样？程度如何？</b> 跳<b>得</b>高、累<b>得</b>直喘气。后面补充程度或结果。</p>
 <h3>不能只看前面一个字</h3><p>“他<b>写的字</b>很工整”说的是“字”，“他<b>写得</b>很工整”说的是写得怎么样。</p>
 <small>本课学习三个字作结构助词、读轻声 de 时的常见用法。“土地”的地读 dì，“得到”的得读 dé，“我得走了”的得读 děi。</small></div>
 <button class="primary full" data-act="close">知道了</button>`,
    );
  }
  function ri() {
    y(
      `<div class="intro"><span class="stamp">${n("practice", 25)}</span><h1>选一组，练一练</h1><p>每组 12 题。答完看讲解，再听老师读一遍。</p></div>
 <div class="groupList">${Y.map((i, e) => `<button data-group="${e}" class="tone${e}"><span class="groupNo">0${e + 1}</span><span><b>${i.title}</b><small>${i.sub}</small></span><span class="best">${o.best[e] == null ? "开始练习" : "最好 " + o.best[e] + " / 12"} ${n("next", 18)}</span></button>`).join("")}</div>
 <div class="bottomAction"><button class="trick" data-nav="learn">${n("prev", 16)}回顾课堂</button><button class="primary" data-nav="test">闯关测验 ${n("arrow")}</button></div>`,
      "inner",
    );
  }
  function ui() {
    y(
      `<div class="intro"><span class="stamp">${n("test", 27)}</span><h1>一句多空，试试身手</h1><p>把课堂上的 6 句话补完整。同一句话可能用到不同的 de。</p></div>
 <section class="testInfo"><div>${n("flag", 24)}<b>6</b> 句</div><div>${n("pen", 24)}<b>14</b> 空</div><div>${n("star", 27)}<b>${o.exam ?? "—"}</b> 最高答对</div></section>
 <div class="starter"><p>点方框选择位置，再点“的、地、得”。填完一句，检查一次。</p><button class="primary full" data-act="goTest">开始测验 ${n("arrow")}</button></div>`,
      "inner",
    );
  }
  function ci() {
    const i = o.miss;
    y(
      `<div class="intro"><span class="stamp">${n("review", 24)}</span><h1>我的错题本</h1><p>${i.length ? "还有 " + i.length + " 题待复习。整题答对，就会自动移出。" : "还没有待复习的题。试试新的练习吧！"}</p></div>
 ${i.length ? `<div class="reviewActions"><button class="link" data-act="printMiss">${n("print", 18)}打印错题</button><button class="primary" data-act="goReview">开始复习 ${n("arrow")}</button></div><div class="missList">${i.map((e) => `<button data-miss="${e}"><span>${C[e].replace(/[的地得]/g, " □ ")}</span> ${n("next", 17)}</button>`).join("")}</div>` : `<div class="empty">${n("star", 80)}<button class="primary" data-nav="practice">去练一练 ${n("arrow")}</button></div>`}`,
      "inner",
    );
  }
  function k(i) {
    a = null;
    f = i;
    v = -1;
    ({
      learn: U,
      practice: ri,
      test: ui,
      review: ci,
    })[f]();
  }
  function B(i = false) {
    const e = i
        ? [["把合适的字填进方框，读一读完整的句子。", o.miss, ""]]
        : [
            ["一、选字填词", [6, 11, 15, 7, 16, 12], "thirds"],
            ["二、补全句子", [22, 19, 27, 24, 21, 29], "halves"],
            ["三、一句多空", [0, 1, 4], ""],
          ],
      t = (u) => `<div class="paperHead"><h1>的、地、得 <span>·</span> ${u}</h1><b>小学语文</b></div>`,
      r = '<div class="paperFoot">© 同步练</div>',
      d =
        `${t(i ? "错题重练" : "课堂练习")}<p class="student">班级 ______________　姓名 ______________　日期 ______________</p>
 <p class="dir">读一读，在方框里填上合适的“的、地、得”。</p>` +
        e
          .map(
            ([u, s, p]) =>
              `<div class="paperGroup"><h2>${u}</h2><ol class="${p}">${s.map((b) => `<li>${C[b].replace(/[的地得]/g, '<span class="box"></span>')}</li>`).join("")}</ol></div>`,
          )
          .join("") +
        (i
          ? ""
          : "<h2>四、用“的、地、得”各写一句话</h2>" +
            m.map((u) => `<div class="writeLine">${u}</div>`).join("")) +
        r,
      c =
        `<div class="solutions">${t(i ? "错题答案" : "参考答案")}<p class="dir">先找出要说明的人、事物或动作，再看前后的词语是怎样连起来的。</p>` +
        e
          .map(
            ([u, s]) =>
              `<div class="paperGroup"><h2>${i ? "核对答案" : u}</h2><ol>${s.map((p) => `<li>${C[p].replace(/[的地得]/g, (b) => `<em>${b}</em>`)}<span>${p < 6 ? G[p].map((b) => b.replace("|", "")).join("　／　") : W[p][0]}</span></li>`).join("")}</ol></div>`,
          )
          .join("") +
        (i
          ? ""
          : "<h2>四、造句示例</h2><p>山坡上开满了金黄<em>的</em>小花。　小鸟欢快<em>地</em>唱歌。　小树长<em>得</em>真高！</p>") +
        r +
        "</div>";
    select("#print").innerHTML = d + c;
  }
  let T = false;
  function V(i) {
    L();
    B(i);
    T = true;
    try {
      window.print();
    } catch {
      q("请使用浏览器的打印功能");
    }
  }
  window.addEventListener("beforeprint", () => {
    T || B();
  });
  window.addEventListener("afterprint", () => {
    T = false;
  });
  const di = (i) => {
    const e = i.slice();
    for (let t = e.length - 1; t > 0; t--) {
      const r = Math.floor(Math.random() * (t + 1));
      [e[t], e[r]] = [e[r], e[t]];
    }
    return e;
  };
  function g(i, e) {
    var t;
    if (!e.length) return k("review");
    a = {
      mode: i,
      ids: di(e),
      i: 0,
      hits: 0,
      whole: 0,
      total: e.reduce((r, d) => r + Z(d).length, 0),
      name: ((t = Y[i]) == null ? undefined : t.title) || ["闯关测验", "错题复习"][i - 3],
    };
    ii();
  }
  function ii() {
    a.id = a.ids[a.i];
    a.key = Z(a.id);
    a.picks = a.key.map(() => "");
    a.cursor = 0;
    a.locked = false;
    y(
      `<div class="quizHead"><button class="link" data-nav="${f}">${n("prev", 16)}${a.name}</button><span>第 <b>${a.i + 1}</b> / ${a.ids.length} 题</span><div>${n("star", 21)}答对 ${a.hits} 空</div></div>
 <div class="track"><div style="width:${(a.i / a.ids.length) * 100}%"></div></div>
 <section class="question"><h2>${a.mode === 2 ? "把标出的错字改正确" : a.key.length > 1 ? "选字填空，补全句子" : "选一选，应该填哪个字？"}</h2>
 <div id="line"></div><div id="board" aria-live="polite"></div></section>`,
      "quiz",
    );
    j();
  }
  function j() {
    const { key: i, picks: e, id: t, locked: r, cursor: d, mode: c } = a;
    let u = -1;
    select("#line").innerHTML = C[t]
      .replace("，", '，<br class="cut">')
      .replace("阳光照", '阳光<br class="cut">照')
      .replace(
        /[的地得]/g,
        (s) => (
          u++,
          r
            ? `<span class="filled tone${m.indexOf(s)}">${s}</span>`
            : c === 2
              ? `<del>${m[(m.indexOf(s) + 1 + (t % 2)) % 3]}</del>`
              : i.length === 1
                ? '<span class="gap active">?</span>'
                : `<button class="gap ${d === u ? "active" : ""}" data-pos="${u}" aria-label="第${u + 1}空 ${e[u] || "未填"}" aria-pressed="${d === u}">${e[u] || `<small>${u + 1}</small>`}</button>`
        ),
      );
    !r &&
      (select("#board").innerHTML =
        `<div class="options">${m.map((s, p) => `<button class="tone${p}" data-choice="${p}" aria-pressed="${e[d] === s}">${s}</button>`).join("")}</div>
 ${i.length > 1 ? `<p class="hint">点方框可以改答案</p><button class="primary" data-act="submit" ${e.includes("") ? "disabled" : ""}>检查答案 ${n("check")}</button>` : ""}`);
  }
  function ei(i) {
    if (!a || a.locked) return;
    if (((a.picks[a.cursor] = m[i]), a.key.length === 1)) return z();
    const e = a.picks.indexOf("");
    e !== -1 && (a.cursor = e);
    j();
    O("tap");
  }
  function z() {
    if (!a || a.locked || a.picks.includes("")) return;
    a.locked = true;
    const { key: i, id: e, picks: t, ids: r, i: d, mode: c } = a,
      u = i.filter((b, I) => t[I] === b).length,
      s = u === i.length,
      p = d === r.length - 1;
    a.hits += u;
    a.whole += Number(s);
    !s && !o.miss.includes(e) && o.miss.unshift(e);
    s && (o.miss = o.miss.filter((b) => b !== e));
    p && c < 3 && (o.best[c] = Math.max(o.best[c] || 0, a.hits));
    p && c === 3 && (o.exam = Math.max(o.exam || 0, a.hits));
    S();
    j();
    select(".quizHead div").innerHTML = n("star", 21) + "答对 " + a.hits + " 空";
    select(".track div").style.width = ((d + 1) / r.length) * 100 + "%";
    select(".question h2").textContent = s ? "答对啦！" : "读一读正确的说法";
    select("#board").innerHTML =
      `<div class="answer ${s ? "yes" : "no"}"><div class="between"><b>${s ? n("check") + (c === 4 ? "已从错题本移出" : i.length > 1 ? "全填对了！" : "真棒，继续加油！") : n("review") + "已记入错题本"}</b>${w(e, e >= 6 && e < 18 ? "读词组" : "读句子")}</div>
 ${W[e].map((b, I) => `<p><strong class="tone${m.indexOf(i[I])}">${i.length > 1 ? "第" + (I + 1) + "空 " : ""}${i[I]}</strong>${i[I] !== t[I] ? `<small>你选了“${t[I]}”</small>` : ""}${b}</p>`).join("")}</div>
 <button class="primary" data-act="next">${p ? "查看成绩" : "下一题"} ${n("arrow")}</button>`;
    O(s ? "star" : "retry");
    document.activeElement === document.body &&
      select("#board [data-act]").focus({
        preventScroll: true,
      });
  }
  function pi() {
    a.done = true;
    const i = a.hits === a.total,
      e = a.ids.filter((t) => o.miss.includes(t)).length;
    y(
      `<section class="result">${n(i ? "star" : "test", 70)}<h1>${i ? "全部答对，真棒！" : a.name + "完成啦！"}</h1>
 <p>答对 <b>${a.hits}</b> / ${a.total} 空</p>
 <p>${a.ids.length} 题中有 ${a.whole} 题全对。${e ? "还有 " + e + " 题可以再练一次。" : "试着用“的、地、得”各说一句话吧！"}</p>
 <div class="stack">${e ? `<button class="primary" data-act="redoWrong">再练这 ${e} 题 ${n("arrow")}</button>` : ""}<button class="${e ? "link" : "primary"}" data-act="again">${n("repeat")} 再来一轮</button><button class="link" data-nav="${f}">${n("prev", 15)}返回${f === "review" ? "错题本" : f === "practice" ? "练习列表" : "测验首页"}</button></div></section>`,
      "inner",
    );
    O(i ? "crown" : "shore");
  }
  function mi(i) {
    if (
      !a ||
      a.done ||
      (!a.i && !a.locked && !a.picks.some(Boolean)) ||
      (a.locked && a.i === a.ids.length - 1)
    )
      return k(i);
    x(
      "要退出这轮练习吗？",
      `<p>已答错的题会保存在错题本里，本轮进度会结束。</p><div class="stack"><button class="primary" data-act="close">继续答题</button><button class="link" data-exit="${i}">退出本轮</button></div>`,
    );
  }
  function E() {
    L();
    h.open && h.close();
  }
  const ai = {
    tips: li,
    close: E,
    submit: z,
    goTest: () => g(3, [0, 1, 2, 3, 4, 5]),
    goReview: () => g(4, o.miss),
    printMiss: () => V(true),
    again: () => g(a.mode, a.ids),
    redoWrong: () => {
      f = "review";
      g(
        4,
        a.ids.filter((i) => o.miss.includes(i)),
      );
    },
    next: () => {
      !a || !a.locked || a.done || (++a.i === a.ids.length ? pi() : ii());
    },
  };
  document.addEventListener("click", (i) => {
    const e = i.target.closest("button");
    if (!e || e.disabled) return;
    const t = e.dataset;
    if (t.audio != null) return e.classList.contains("playing") ? L() : R(ti[+t.audio], e);
    if (t.exit) return (E(), k(t.exit));
    if (t.nav) return mi(t.nav);
    if (t.act) return ai[t.act]();
    if (t.group != null) return (g(+t.group, Y[+t.group].ids), O("sail"));
    if (t.miss != null) return g(4, [+t.miss]);
    if (t.rule != null) return oi(+t.rule);
    if (t.shift) return ((o.lesson = (o.lesson + 6 + Number(t.shift)) % 6), (v = -1), S(), U(), O("tap"));
    if (t.focus != null) {
      v = v === +t.focus ? -1 : +t.focus;
      Q();
      const r = select('[data-focus="' + t.focus + '"]');
      i.detail === 0 &&
        r.focus({
          preventScroll: true,
        });
      return O("tap");
    }
    if (t.pos != null && a && !a.locked) {
      a.cursor = +t.pos;
      j();
      return;
    }
    if (t.choice != null) return ei(+t.choice);
  });
  document.addEventListener("keydown", (i) => {
    i.ctrlKey ||
      i.altKey ||
      i.metaKey ||
      i.repeat ||
      h.open ||
      (a && !a.done
        ? !a.locked && /^[123]$/.test(i.key)
          ? (i.preventDefault(), ei(+i.key - 1))
          : i.key === "Enter" &&
            document.activeElement === document.body &&
            (i.preventDefault(), a.locked ? ai.next() : z())
        : f === "learn" &&
          ["ArrowLeft", "ArrowRight"].includes(i.key) &&
          (i.preventDefault(), $("[data-shift]")[+(i.key === "ArrowRight")].click()));
  });
  h.addEventListener("cancel", L);
  h.addEventListener("click", (i) => {
    i.target === h && E();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && L();
  });
  window.addEventListener("pagehide", L);
  select("#printBtn").onclick = () => V(false);
  k("learn");
})();
