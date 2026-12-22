(() => {
  const pi = [
      [
        ["A", "可爱的", "机灵的"],
        "小松鼠",
        ["B", "津津有味地", "开心地"],
        "啃着",
        ["A", "香甜的", "松脆的"],
        "松果",
      ],
      [["A", "美丽的", "鲜艳的"], "蝴蝶", "飞进了", ["A", "五彩缤纷的", "芬芳的"], "花园"],
      [["A", "调皮的", "可爱的"], "小猫", ["B", "轻轻地", "好奇地"], "拨弄着", "毛线球"],
      [["A", "高大的", "茂盛的"], "柳树", "长出了", ["A", "嫩绿的", "细长的"], "新叶"],
      ["妹妹", ["B", "高兴地", "小心地"], "捧着", ["A", "漂亮的", "红彤彤的"], "苹果"],
      [["A", "勤劳的", "忙碌的"], "蜜蜂", "采集", ["A", "香甜的", "清香的"], "花蜜"],
      [["A", "弯弯的", "皎洁的"], "月亮", "挂在", ["A", "深蓝的", "宁静的"], "夜空中"],
      [["A", "温暖的", "金色的"], "阳光", "洒满了", ["A", "安静的", "宽阔的"], "操场"],
      [["A", "活泼的", "快乐的"], "孩子们", ["B", "兴高采烈地", "欢快地"], "唱着", "歌"],
      ["爷爷", ["B", "慢悠悠地", "仔细地"], "翻看着", ["A", "厚厚的", "崭新的"], "报纸"],
      [["A", "清澈的", "弯弯曲曲的"], "小河", "穿过", ["A", "美丽的", "宁静的"], "村庄"],
      [["A", "可爱的", "雪白的"], "小兔", "吃着", ["A", "新鲜的", "脆嫩的"], "萝卜"],
      ["爸爸", ["B", "认真地", "熟练地"], "修好了", ["A", "坏掉的", "老旧的"], "单车"],
      [["A", "金黄的", "沉甸甸的"], "稻穗", ["B", "轻轻地", "慢慢地"], "弯下了", "腰"],
      [["A", "碧绿的", "宽大的"], "荷叶", "托着", ["A", "晶莹的", "圆滚滚的"], "水珠"],
      ["姐姐", ["B", "熟练地", "开心地"], "弹着", ["A", "动听的", "欢快的"], "乐曲"],
      [["A", "勇敢的", "健壮的"], "小马", "跑过了", ["A", "宽阔的", "碧绿的"], "草地"],
      ["妈妈", ["B", "细心地", "轻轻地"], "擦着", ["A", "明亮的", "透明的"], "玻璃"],
      [["A", "红艳艳的", "美丽的"], "玫瑰", "散发着", ["A", "淡淡的", "浓郁的"], "香气"],
      [["A", "调皮的", "好奇的"], "弟弟", ["B", "悄悄地", "飞快地"], "推开了", "门"],
      [["D", "清晨", "傍晚"], ["A", "勤奋的", "认真的"], "姐姐", ["C", "在书房里", "在阳台上"], "练字"],
      [
        ["A", "活泼的", "顽皮的"],
        "小鱼",
        ["C", "在池塘里", "在水草间"],
        ["B", "欢快地", "自由自在地"],
        "游动",
      ],
      [
        ["D", "午后", "早上"],
        "同学们",
        ["C", "在操场上", "在体育馆里"],
        ["B", "起劲地", "开心地"],
        "打",
        "篮球",
      ],
      [
        ["A", "细密的", "绵绵的"],
        "春雨",
        ["B", "悄悄地", "无声地"],
        "滋润着",
        ["A", "干渴的", "广阔的"],
        "田野",
      ],
      [
        ["D", "星期天", "昨天"],
        "我和妈妈",
        ["C", "在集市上", "在超市里"],
        "买了",
        ["A", "新鲜的", "红彤彤的"],
        "草莓",
      ],
      [["A", "可爱的", "聪明的"], "海豚", ["C", "在海面上", "在水池里"], ["B", "欢快地", "灵巧地"], "跳跃"],
      [
        ["D", "放学后", "周末"],
        "小明",
        ["C", "在家里", "在教室里"],
        ["B", "认真地", "仔细地"],
        "整理",
        "书包",
      ],
      [
        ["A", "和蔼的", "亲切的"],
        "老师",
        ["B", "耐心地", "细致地"],
        "讲解着",
        ["A", "有趣的", "复杂的"],
        "例题",
      ],
      [["D", "秋天", "深秋时节"], ["A", "金黄的", "枯黄的"], "树叶", ["B", "缓缓地", "轻轻地"], "飘落"],
      [
        ["A", "淘气的", "活泼的"],
        "小狗",
        ["C", "在院子里", "在草坪上"],
        "追着",
        ["A", "彩色的", "滚动的"],
        "皮球",
      ],
      [["D", "夏夜", "晚上"], "奶奶", ["C", "在院子里", "在树下"], "讲着", ["A", "有趣的", "动人的"], "故事"],
      [
        ["A", "灿烂的", "耀眼的"],
        "阳光",
        ["B", "静静地", "柔柔地"],
        "照着",
        ["A", "平静的", "波光粼粼的"],
        "湖面",
      ],
      [
        ["D", "寒假里", "上周"],
        "我",
        ["C", "在博物馆里", "在展厅里"],
        "看到了",
        ["A", "巨大的", "珍贵的"],
        "恐龙化石",
      ],
      [["A", "白色的", "轻盈的"], "海鸥", ["C", "在海面上", "在渔船旁"], ["B", "自在地", "轻快地"], "飞翔"],
      [["D", "春天", "三月"], ["A", "勤劳的", "快乐的"], "农民", ["C", "在田里", "在山坡上"], "播种"],
      [
        ["A", "小小的", "嫩绿的"],
        "种子",
        ["B", "悄悄地", "慢慢地"],
        "钻出了",
        ["A", "松软的", "湿润的"],
        "泥土",
      ],
      [["D", "课间", "下课后"], "同学们", ["C", "在树荫下", "在走廊里"], ["B", "愉快地", "小声地"], "交谈"],
      [
        ["A", "勇敢的", "机智的"],
        "小猴",
        ["B", "敏捷地", "迅速地"],
        "爬上了",
        ["A", "高大的", "枝叶茂盛的"],
        "大树",
      ],
      [["D", "清晨", "早上"], ["A", "慈祥的", "可亲的"], "爷爷", ["C", "在公园里", "在湖边"], "打", "太极拳"],
      [
        ["A", "小巧的", "精致的"],
        "风铃",
        ["C", "在窗边", "在屋檐下"],
        "发出了",
        ["A", "清脆的", "悦耳的"],
        "响声",
      ],
      [
        ["A", "细心的", "认真的"],
        "小华",
        ["B", "仔细地", "轻轻地"],
        "把",
        ["A", "散落的", "五颜六色的"],
        "积木",
        "收好了",
      ],
      [
        ["A", "鲜艳的", "美丽的"],
        "花朵",
        "被",
        ["A", "晶莹的", "细小的"],
        "露珠",
        ["B", "轻轻地", "悄悄地"],
        "打湿了",
      ],
      [["D", "昨天", "上周"], "弟弟", "没有", "参加", ["A", "精彩的", "激烈的"], "足球比赛"],
      [
        ["A", "善良的", "懂事的"],
        "小丽",
        "从不",
        ["B", "随意地", "胡乱地"],
        "采摘",
        ["A", "美丽的", "盛开的"],
        "鲜花",
      ],
      [
        ["D", "午后", "傍晚"],
        "妈妈",
        ["B", "小心地", "轻轻地"],
        "把",
        ["A", "雪白的", "干净的"],
        "床单",
        "叠好了",
      ],
      [
        ["A", "金黄色的", "干枯的"],
        "落叶",
        "被",
        ["A", "调皮的", "猛烈的"],
        "秋风",
        ["B", "猛地", "呼呼地"],
        "卷走了",
      ],
      [
        ["D", "昨天", "今天"],
        ["A", "勇敢的", "坚强的"],
        "妹妹",
        "没有",
        "掉",
        ["A", "晶莹的", "滚烫的"],
        "眼泪",
      ],
      [
        ["A", "认真的", "勤奋的"],
        "学生们",
        ["C", "在教室里", "在图书馆里"],
        ["B", "安静地", "专心地"],
        "阅读着",
        ["A", "有趣的", "精美的"],
        "图书",
      ],
      [
        ["D", "晚饭后", "晚上"],
        "爸爸",
        ["B", "轻轻地", "小心地"],
        "把",
        ["A", "睡着的", "熟睡的"],
        "弟弟",
        "抱进了",
        "卧室",
      ],
      [["A", "高大的", "茂密的"], "松树", "不", "害怕", ["A", "刺骨的", "凛冽的"], "寒风"],
      [
        ["D", "比赛时", "决赛时"],
        ["A", "勇敢的", "顽强的"],
        "队员们",
        "没有",
        "放弃",
        ["A", "最后的", "宝贵的"],
        "机会",
      ],
      [
        ["A", "温暖的", "金色的"],
        "阳光",
        ["B", "渐渐地", "慢慢地"],
        "把",
        ["A", "厚厚的", "洁白的"],
        "积雪",
        "融化了",
      ],
      [
        ["A", "金灿灿的", "沉甸甸的"],
        "麦穗",
        "被",
        ["A", "勤劳的", "忙碌的"],
        "农民",
        ["B", "仔细地", "小心地"],
        "收进了",
        "粮仓",
      ],
      [
        ["D", "昨天", "上个星期"],
        "我",
        ["C", "在图书馆里", "在书店里"],
        "没有",
        "找到",
        ["A", "心爱的", "想要的"],
        "画册",
      ],
      [
        ["A", "细心的", "聪明的"],
        "弟弟",
        ["B", "小心翼翼地", "轻轻地"],
        "把",
        ["A", "受伤的", "虚弱的"],
        "小鸟",
        "放回了",
        "鸟巢",
      ],
      [
        ["D", "夏天", "盛夏"],
        ["A", "茂密的", "宽大的"],
        "枝叶",
        ["B", "严严实实地", "牢牢地"],
        "挡住了",
        ["A", "刺眼的", "灼热的"],
        "阳光",
      ],
      [["A", "顽皮的", "调皮的"], "弟弟", "从不", "欺负", ["A", "弱小的", "温顺的"], "小动物"],
      [
        ["D", "早晨", "天亮时"],
        ["A", "沉睡的", "熟睡的"],
        "我",
        "被",
        ["A", "清脆的", "响亮的"],
        "鸟鸣声",
        "唤醒了",
      ],
      [
        ["D", "放学后", "下午"],
        ["A", "细心的", "热心的"],
        "班长",
        ["B", "认真地", "仔细地"],
        "把",
        "黑板",
        "擦干净了",
      ],
      [["A", "坚定的", "勇敢的"], "登山队员", "没有", "被", ["A", "突如其来的", "猛烈的"], "暴风雪", "吓倒"],
    ],
    s = (i) => document.querySelector(i),
    H = (i) => Array.from(document.querySelectorAll(i)),
    hi = {
      sound: "M11 4 6 8H3v8h3l5 4zM15 8q4 4 0 8M18 5q7 7 0 14",
      mute: "M11 4 6 8H3v8h3l5 4zM16 10l5 5m0-5-5 5",
      scissors:
        "M9 6.5A3.5 3.5 0 1 1 2 6.5a3.5 3.5 0 1 1 7 0M9 17.5A3.5 3.5 0 1 1 2 17.5a3.5 3.5 0 1 1 7 0M8.5 8.5 21 19M8.5 15.5 21 5",
      wand: "m3 18 12-12 3 3L6 21zM12 9l3 3M5 3v5M2.5 5.5h5M20 14v6M17 17h6M20 2v3m-1.5-1.5h3",
      trophy: "M6 3h12v5q0 8-6 8T6 8zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 16v5M7 21h10",
      hint: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4M12 17v-6M10 10l2 2 2-2",
      check: "m4 12 5 5L20 6",
      next: "M4 12h16m-6-6 6 6-6 6",
      undo: "M3 11a9 9 0 1 1 2 7M3 5v6h6",
      book: "M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
      note: "M6 4h13q2 0 2 2v14H6q-3 0-3-3V7q0-3 3-3M4 17h17M8 4v13M12 9h5M12 12h3",
      pen: "m3 21 1-5L17 3q1-1 3 1t1 3L8 20zM14 6l4 4M4 16l4 4",
      close: "m6 6 12 12M6 18 18 6",
      down: "m6 9 6 6 6-6",
      shuffle: "M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3M15 7q1-1 3-1h3m-3-3 3 3-3 3",
      flag: "M5 21V4q4-2 8 0t8 0v10q-4 2-8 0t-8 0",
      eye: "M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
      play: "M7 4v16l13-8z",
      stop: "M5 5h14v14H5z",
      skip: "M4 5v14l11-7zM19 5v14",
      star: "m12 2 3.2 6.4 7 1-5.1 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5.1-5 7-1z",
      drop: "M3 6h18M3 12h13M3 18h8",
      heart: "M12 21S2 15 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z",
      search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6",
      mountains: "M2 19 11 4l9 15zM8 10l3 2 3-2M16 12l2-4 5 11h-4",
      lines: "M4 5h16M4 12h11M4 19h16",
      more: "M12 5v14M5 12h14",
    },
    y = (i) =>
      '<svg class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="' +
      hi[i] +
      '"/></svg>';
  H("[data-i]").forEach((i) => i.insertAdjacentHTML("afterbegin", y(i.dataset.i)));
  const g = (i) => {
      let e = [...i];
      for (let I = e.length - 1; I > 0; I--) {
        let n = Math.floor(Math.random() * (I + 1));
        [e[I], e[n]] = [e[n], e[I]];
      }
      return e;
    },
    ti = "tbl." + document.body.id + ".v1";
  function Wi() {
    try {
      return JSON.parse(localStorage.getItem(ti)) || {};
    } catch {
      return {};
    }
  }
  let t = Wi(),
    ei = false;
  function li() {
    try {
      localStorage.setItem(ti, JSON.stringify(t));
    } catch {
      ei || bi("浏览器限制了存储，记录仅在本次练习中有效");
      ei = true;
    }
  }
  let Ii;
  function bi(i) {
    let e = s("#toast");
    e.textContent = i;
    e.hidden = false;
    clearTimeout(Ii);
    Ii = setTimeout(() => (e.hidden = true), 2600);
  }
  const si = {};
  function c(i = "tap") {
    if (!t.mute)
      try {
        let e = si[i] || (si[i] = new Audio("audio/" + i + ".mp3"));
        e.volume = i === "tap" ? 0.36 : 0.66;
        e.currentTime = 0;
        e.play().catch(() => {});
      } catch {}
  }
  function Li() {
    let i = s("#sound");
    i.innerHTML = y(t.mute ? "mute" : "sound");
    i.setAttribute("aria-label", t.mute ? "开启音效" : "关闭音效");
    i.title = i.getAttribute("aria-label");
  }
  s("#sound").onclick = () => {
    t.mute = !t.mute;
    Li();
    c();
    li();
  };
  Li();
  let Y;
  function G(i, e) {
    Y = document.activeElement;
    s("#panelTitle").textContent = i;
    s("#inside").innerHTML = e;
    s("#shade").hidden = false;
    document.body.classList.add("locked");
    s("#close").focus({
      preventScroll: true,
    });
    s("#inside").scrollTop = 0;
  }
  function M() {
    s("#shade").hidden = true;
    document.body.classList.remove("locked");
    Y == null ||
      Y.focus({
        preventScroll: true,
      });
  }
  s("#close").onclick = M;
  s("#shade").onclick = (i) => {
    i.target === s("#shade") && M();
  };
  document.addEventListener("keydown", (i) => {
    if (!s("#shade").hidden && (i.key === "Escape" && M(), i.key === "Tab")) {
      let e = H("#shade button:not([disabled]),#shade input,#shade select,#shade textarea"),
        I = e[0],
        n = e[e.length - 1];
      i.shiftKey && document.activeElement === I
        ? (i.preventDefault(), n.focus())
        : !i.shiftKey && document.activeElement === n && (i.preventDefault(), I.focus());
    }
  });
  function S(i, e, I, n) {
    i.innerHTML = (I ? y(I) : "") + e;
    i.onclick = n;
  }
  function wi(i) {
    requestAnimationFrame(() => {
      i.getBoundingClientRect().bottom > innerHeight - 8 &&
        i.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
    });
  }
  const oi = H("nav button"),
    ni = s("#desk"),
    X = s("#level"),
    U = s("#primary"),
    N = s("#hint"),
    Q = s("#feed"),
    A = s("#field"),
    D = s("#undo"),
    O = s("#explain"),
    Z = {
      A: "怎样的",
      B: "怎样地",
      C: "在哪里",
      D: "什么时候",
    },
    ai = {
      A: "这里要修饰后面的事物或人，通常用“的”。",
      B: "这里要说明动作是怎么做的，通常用“地”。",
      C: "这里要交代事情发生的地点。",
      D: "这里要交代事情发生的时间。",
    },
    ki = {
      C: ["星期六", "傍晚"],
      D: ["在树下", "在教室里"],
    };
  let b = t.mode ?? 0,
    v = t.level ?? 0;
  t.miss ??= {};
  t.runs ??= {};
  t.rest ??= {};
  let l,
    p = false,
    k,
    d,
    u,
    o,
    a,
    C,
    ri,
    h,
    P,
    R,
    r,
    F,
    E,
    yi;
  const B = (i, e = 1) =>
      i.map((I) => (typeof I == "string" ? I : I[e] + (I[0] === "D" ? "，" : ""))).join("") + "。",
    j = (i) => i.filter((e) => typeof e == "string").join("") + "。",
    T = (i) => pi[Math.floor(i / 2)];
  function x() {
    t.mode = b;
    t.level = v;
    li();
    s("#errors span").textContent = Object.keys(t.miss).length || "";
  }
  const W = () => b + "_" + v;
  function fi() {
    let i = W(),
      e = t.rest[i];
    if (!e || e.length < 10) {
      let n = Array.from(
        {
          length: 20,
        },
        (m, L) => v * 20 + L,
      );
      e = !e && b === 0 ? [n[0], ...g(n.slice(1))] : g(n);
    }
    let I = e.splice(0, 10).map((n, m) => n * 2 + (b === 2 ? m % 2 : b));
    t.rest[i] = e;
    return {
      items: I,
      pos: 0,
      wins: 0,
    };
  }
  function f(i = false, e = null) {
    p = !!e;
    p
      ? (l = {
          items: e,
          pos: 0,
          wins: 0,
        })
      : ((i || !t.runs[W()] || t.runs[W()].pos >= t.runs[W()].items.length) && (t.runs[W()] = fi()),
        (l = t.runs[W()]));
    X.value = v;
    X.parentElement.hidden = p;
    s("#back").hidden = !p;
    oi.forEach((I, n) => I.setAttribute("aria-pressed", String(!p && n === b)));
    x();
    V();
  }
  function V() {
    let i = l.items.length,
      e = l.pos >= i;
    if (
      ((s("#position").innerHTML =
        (p ? "错题 " : "第 ") + "<b>" + Math.min(i, l.pos + 1) + "</b> / " + i + " 题"),
      (s("#track div").style.width = (Math.min(i, l.pos + 1) / i) * 100 + "%"),
      (s("#skip").disabled = e || p),
      (s("#play").hidden = e),
      (s("#finish").hidden = !e),
      e)
    ) {
      c("crown");
      s("#finish").innerHTML =
        y("trophy") +
        "<h2>本轮完成！</h2><p>共练习 " +
        i +
        " 题，首次答对或自评通过 " +
        l.wins +
        ' 题。</p><div class="controls"><button class="secondary" id="recap">错题本</button><button class="solid" id="again">' +
        (p ? "回到训练营" : "再练一轮") +
        y("next") +
        "</button></div>";
      s("#again").onclick = () => f(!p);
      s("#recap").onclick = ci;
      return;
    }
    k = l.items[l.pos];
    u = T(k);
    d = k % 2;
    r = u.map((I, n) => (Array.isArray(I) ? n : -1)).filter((I) => I >= 0);
    F = {};
    for (let I of r) {
      let [n, m, L] = u[I],
        J = ki[n] || [m.slice(0, -1) + (n === "A" ? "地" : "的"), n === "A" ? "悄悄地" : "美丽的"];
      F[I] = g([...new Set([m, L, ...J])]);
    }
    if (((C = false), (E = !!l.failed), (h = !!l.locked), (yi = false), h)) {
      ii();
      return;
    }
    _();
  }
  function _() {
    o = {};
    P = "";
    a = r[0];
    ri = false;
    R = false;
    Q.hidden = true;
    D.hidden = false;
    O.hidden = true;
    s("#prompt h2").textContent = d ? "给句子添上合适的词语" : "点词块，划掉多余的词语";
    S(N, "提示", "hint", Si);
    S(U, C ? "对照例句" : "检查答案", "check", qi);
    A.innerHTML = d
      ? '<div class="base"><div><span class="label">原句</span>' +
        j(u) +
        '</div><button id="style">' +
        y(C ? "lines" : "pen") +
        (C ? "选词填空" : "自己写") +
        '</button></div><div id="edit"></div>'
      : '<div class="chips">' +
        u
          .map(
            (i, e) =>
              '<button class="chip" data-cut="' +
              e +
              '" aria-pressed="false">' +
              (Array.isArray(i) ? i[1] : i) +
              "</button>",
          )
          .join("") +
        '<span class="dot">。</span></div><div class="preview" aria-live="polite"><span class="label">缩句后</span><span id="out"></span></div>';
    d
      ? ((s("#style").onclick = () => {
          C = !C;
          _();
          c();
        }),
        C
          ? ((s("#edit").innerHTML =
              '<textarea rows="3" maxlength="180" placeholder="保留原意，试着写得更具体……" aria-label="自己写扩句"></textarea><div id="poolhead">自由扩句由自己对照例句评价，不限制写法。</div>'),
            (s("textarea").oninput = (i) => {
              P = i.target.value;
              Ci();
            }))
          : q())
      : mi();
  }
  function ui() {
    return u.map((i, e) => (o[e] ? "" : Array.isArray(i) ? i[1] + (i[0] === "D" ? "，" : "") : i)).join("");
  }
  function mi() {
    s("#out").textContent = ui() ? ui() + "。" : "句子空了，点词块恢复";
  }
  function q() {
    let i = r.indexOf(a) + 1;
    s("#edit").innerHTML =
      '<div class="slots">' +
      u
        .map((e, I) =>
          typeof e == "string"
            ? "<span>" + e + "</span>"
            : '<button data-slot="' +
              I +
              '" aria-label="第' +
              (r.indexOf(I) + 1) +
              "空，" +
              Z[e[0]] +
              (o[I] ? "，" + o[I] : "") +
              '" class="slot ' +
              (I === a && !h ? "current " : "") +
              (o[I] ? "filled" : "") +
              '">' +
              (o[I] || Z[e[0]]) +
              "</button>" +
              (e[0] === "D" ? "，" : ""),
        )
        .join("") +
      "<span>。</span></div>" +
      (h
        ? ""
        : '<div id="poolhead">第 ' +
          i +
          " 空 · " +
          Z[u[a][0]] +
          '？点词填入，也可以点选其他空格。</div><div class="pool">' +
          F[a]
            .map(
              (e, I) =>
                '<button class="option ' +
                (e === o[a] ? "selected" : "") +
                '" data-add="' +
                I +
                '">' +
                e +
                "</button>",
            )
            .join("") +
          "</div>");
  }
  function Ci() {
    Q.hidden = true;
    O.hidden = true;
    ri = false;
  }
  A.onclick = (i) => {
    if (h || R) return;
    const e = i.target.closest("[data-cut],[data-slot],[data-add]");
    if (!e) return;
    c();
    Ci();
    const { cut: I, slot: n, add: m } = e.dataset;
    I != null
      ? ((o[I] = !o[I]), e.classList.toggle("gone", o[I]), e.setAttribute("aria-pressed", o[I]), mi())
      : n != null
        ? ((a = Number(n)),
          q(),
          A.querySelector('[data-slot="' + n + '"]').focus({
            preventScroll: true,
          }))
        : ((o[a] = F[a][m]), (a = r.find((L) => !o[L]) ?? a), q());
  };
  function w(i, e = "") {
    Q.hidden = false;
    Q.className = e;
    Q.innerHTML = i;
    wi(s(".controls"));
  }
  function Si() {
    if ((c(), d))
      w(
        C
          ? "想想" +
              r.map((i) => "“" + Z[u[i][0]] + "”").join("、") +
              "，任选一两处补充细节。别改变原来的意思。"
          : "<b>第 " + (r.indexOf(a) + 1) + " 空</b>" + ai[u[a][0]] + "这里有两种合适的选法。",
      );
    else {
      let i = u.find((e) => typeof e == "string" && ["没有", "从不", "不", "把", "被"].includes(e));
      w(
        "<b>先找出谁在做什么。</b>" +
          (i ? "“" + i + "”是关键，不能随便删。" : "把说明时间、地点、样子或动作方式的词语暂时遮住。") +
          "再读一读，意思还完整吗？点已划掉的词可以恢复。",
      );
    }
  }
  function $() {
    E = true;
    l.failed = true;
    t.miss[k] = true;
    x();
  }
  function z(i) {
    $();
    c("retry");
    w("<b>再想一想</b>" + i, "bad");
    O.hidden = false;
  }
  function di(i) {
    return ["不", "没有", "从不"].includes(i)
      ? "“" + i + "”表示否定，去掉就改变了原意。"
      : i === "把" || i === "被"
        ? "要保留“" + i + "”字句的结构，说明谁做了什么、谁受到了影响。"
        : i === "我和妈妈"
          ? "原句里有两个人一起做这件事，不能少了其中一个。"
          : "“" + i + "”属于句子主干，去掉后就说不清谁做了什么。";
  }
  function qi() {
    if (!h) {
      if (d) {
        if (C) {
          let i = P.trim();
          if (!i || i.replace(/[。！？，、\s]/g, "").length < j(u).length)
            return w("再添些内容，让句子比原句更具体吧。");
          R = true;
          s("textarea").readOnly = true;
          s("#style").hidden = true;
          D.hidden = false;
          w(
            "<b>参考例句</b>" +
              B(u) +
              "<small>读读自己的句子。原意保留了吗？细节合理吗？语句通顺吗？你的写法可以和例句不同。</small>",
          );
          S(N, "再练习", "undo", () => {
            $();
            K(false, true);
          });
          S(U, "自评通过", "check", () => K(true, true));
          return;
        } else {
          let i = r.find((e) => !o[e]);
          if (i != null) return ((a = i), q(), w("还有空格没填，请为第 " + (r.indexOf(i) + 1) + " 空选词。"));
          if (((i = r.find((e) => !u[e].slice(1).includes(o[e]))), i != null))
            return (
              (a = i),
              q(),
              z("第 " + (r.indexOf(i) + 1) + " 空的“" + o[i] + "”不合适。" + ai[u[i][0]])
            );
        }
      } else {
        let i = u.findIndex((I, n) => !Array.isArray(I) && o[n]);
        if (i >= 0) return z(di(u[i]) + "点一下它就能恢复。");
        let e = r.find((I) => !o[I]);
        if (e != null)
          return z(
            "“" +
              u[e][1] +
              "”补充说明了" +
              {
                A: "事物或人的特点",
                B: "动作的方式",
                C: "地点",
                D: "时间",
              }[u[e][0]] +
              "，可以划掉。",
          );
      }
      K(true);
    }
  }
  function K(i, e = false) {
    if (h) return;
    h = true;
    l.locked = true;
    i && !E && (l.wins++, delete t.miss[k]);
    i || $();
    x();
    c(i ? "star" : "retry");
    d && !C && i && q();
    A.querySelectorAll("button").forEach((L) => (L.disabled = true));
    d && (s("#style").hidden = true);
    D.hidden = O.hidden = true;
    let I = u.find((L) => typeof L == "string" && ["没有", "不", "从不", "被", "把"].includes(L)),
      n = I
        ? di(I)
        : d
          ? "在原句的基础上补充细节，原来的意思要保留。"
          : "去掉修饰和限制的词语，保留句子的主干。",
      m = d
        ? i && !C
          ? u.map((L, J) => (typeof L == "string" ? L : o[J] + (L[0] === "D" ? "，" : ""))).join("") + "。"
          : B(u)
        : j(u);
    w(
      "<b>" +
        (i ? (e ? "自评通过！" : E ? "改对了！" : "答对了！") : "已加入错题本") +
        "</b>" +
        (d ? (C || !i ? "参考例句：" : "扩句后：") : "缩句后：") +
        m +
        "<small>" +
        n +
        (E && i ? " 稍后到错题本再独立练一次。" : "") +
        "</small>",
      i ? "good" : "",
    );
    S(N, "讲解", "book", vi);
    S(U, l.pos + 1 === l.items.length ? "本轮小结" : "下一题", "next", ii);
  }
  function vi() {
    const i = {
      A: "说明人或事物的特点",
      B: "说明动作是怎样进行的",
      C: "交代地点",
      D: "交代时间",
    };
    G(
      "句子拆解",
      "<p><strong>主干</strong>　" +
        j(u) +
        "</p><p><strong>完整例句</strong>　" +
        B(u) +
        "</p>" +
        r.map((e) => "<p>“" + u[e][1] + "”" + i[u[e][0]] + "，也能换成“" + u[e][2] + "”。</p>").join("") +
        "<p>缩句时，读一读剩下的词能不能说清原来的意思。扩句时，注意词语之间的搭配。</p>",
    );
  }
  function ii() {
    l.pos++;
    l.locked = l.failed = false;
    x();
    V();
    ni.getBoundingClientRect().top < 0 &&
      ni.scrollIntoView({
        block: "start",
      });
  }
  function ci() {
    let i = Object.keys(t.miss).map(Number);
    G(
      "错题本 · " + i.length + " 题",
      i.length
        ? '<button class="solid" id="reviewAll">重新练习全部错题</button><p>答错和查看答案的题会保存在这里。再次独立答对后自动移出。</p>' +
            i
              .map(
                (e) =>
                  '<button class="reviewItem" data-id="' +
                  e +
                  '"><span class="label">' +
                  (e % 2 ? "扩句" : "缩句") +
                  "</span>" +
                  (e % 2 ? j(T(e)) : B(T(e))) +
                  y("next") +
                  "</button>",
              )
              .join("")
        : "<p>这里还没有错题。做错的题和直接查看答案的题会自动收进来，独立答对后移出。</p>",
    );
    i.length &&
      ((s("#reviewAll").onclick = () => {
        M();
        f(false, g(i));
      }),
      H(".reviewItem").forEach(
        (e) =>
          (e.onclick = () => {
            M();
            f(false, [+e.dataset.id]);
          }),
      ));
  }
  oi.forEach(
    (i, e) =>
      (i.onclick = () => {
        (b === e && !p) || (c("sail"), (b = e), f());
      }),
  );
  X.onchange = () => {
    v = +X.value;
    c();
    f();
  };
  D.onclick = () => {
    c();
    _();
  };
  s("#errors").onclick = ci;
  s("#back").onclick = () => f();
  O.onclick = () => K(false);
  s("#help").onclick = () =>
    G(
      "学习锦囊",
      "<p><strong>缩句 · 先找主干</strong></p><p>“美丽的蝴蝶飞进了芬芳的花园。”先找谁、做了什么，再划掉“美丽的”和“芬芳的”，就得到“蝴蝶飞进了花园。”点错了可以再点一次。</p><p><strong>扩句 · 添上细节</strong></p><p>“小鸟唱歌。”可以写成“快乐的小鸟在枝头欢快地唱歌。”注意“的”常修饰人或事物，“地”常修饰动作。每个空都有两种合适的选法，也能点“自己写”对照例句自评。</p><p><strong>综合挑战</strong></p><p>每轮交替练习 5 道缩句和 5 道扩句。三档难度各有 20 组例句，挑战篇还要留意否定词和把字句、被字句。</p><p>每种模式分别记录进度，错题保存在当前浏览器中。</p>",
    );
  s("#skip").onclick = () => {
    if (h) return ii();
    const i = k % 2,
      e = l.items.map((L) => Math.floor(L / 2));
    let I = t.rest[W()] || [],
      n = Array.from(
        {
          length: 20,
        },
        (L, J) => v * 20 + J,
      ).filter((L) => !e.includes(L)),
      m = I.length ? I.shift() : g(n)[0];
    m != null &&
      (I.push(Math.floor(k / 2)),
      (t.rest[W()] = I),
      (l.items[l.pos] = m * 2 + i),
      (l.failed = false),
      x(),
      c("sail"),
      V());
  };
  f();
})();
