"use strict";

(() => {
  const g = [
    ["小鸟在树上_歌。", "唱歌", "昌唱倡尝", "用嘴唱歌，“唱”有口字旁。", "411a305a2e"],
    ["白云飘在蓝_上。", "蓝天", "添天田夭", "天空的“天”没有三点水。", "e094d8b06e"],
    ["我想_看一遍。", "再看", "在再载菜", "表示又一次，用“再”。", "ef9cfab06c"],
    ["小猫爱吃小_。", "小鱼", "于鱼余渔", "鱼是动物，“渔”指捕鱼等活动。", "c4a54e734e"],
    ["妈妈给我讲故_。", "故事", "是事市世", "“故事”说的是发生的事情。", "ff699dd437"],
    ["弟弟_上了新鞋。", "穿上", "川穿窗传", "衣服、鞋袜放到身上，用“穿”。", "57c4d4e2d4"],
    ["窗外下起了大_。", "大雨", "语雨羽与", "从云中落下的水滴是雨。", "d9285141bf"],
    ["我_天都读书。", "每天", "美每没梅", "一天又一天，用“每天”。", "660e8f7a87"],
    ["教室里有许多_位。", "座位", "坐座做作", "“座位”指供人坐的地方，写“座”。", "3f006f5fe0"],
    ["请把门_上。", "关上", "官关观光", "“关”与“开”意思相反。", "240635b47b"],
    ["爸爸正在_报纸。", "读报", "独读毒犊", "读书、读报的“读”有言字旁。", "c01d831257"],
    ["公_里开满了花。", "公园", "圆园元原", "公园是供人游玩的场所，写“园”。", "1e9dc03d8f"],
    ["小狗摇着尾_。", "尾巴", "八巴爸把", "“尾巴”是固定的词，“巴”在这里读轻声。", "a7810e205b"],
    ["他_下了自己的名字。", "写下", "雪写血泻", "用笔记录文字，要用“写”。", "bfc8319dba"],
    ["我有一个好朋_。", "朋友", "有友右又", "“朋友”的“友”也用在“友好”里。", "a152345fd2"],
    ["请把课本_开。", "翻开", "番翻帆凡", "翻动书页，用有羽字旁的“翻”。", "1f2abf2e32"],
    ["奶奶喜欢喝_。", "喝茶", "查茶察茬", "茶叶来自植物，“茶”有草字头。", "88c56de2d4"],
    ["我在草地上放风_。", "风筝", "争筝征针", "“风筝”的“筝”上面是竹字头。", "812c8f10d1"],
    ["我_欢读童话。", "喜欢", "洗喜细戏", "表示喜爱，写作“喜欢”。", "1d664040b4"],
    ["大家都很高_。", "高兴", "星兴醒形", "表示开心的词是“高兴”。", "cc232156ac"],
    ["太阳从东_升起。", "东方", "万方放防", "“方”比“万”多一点，这里指方向。", "cc3b469535"],
    ["白_在水里游。", "白鹅", "饿鹅蛾俄", "这里指会游水的鸟，右边是“鸟”。", "4ad2e4b628"],
    ["我和同学一起跑_。", "跑步", "少步止涉", "“步”下面没有“少”右下的那一点。", "3afecfbdf4"],
    ["花园里有一棵大_。", "大树", "对树村权", "树木的“树”有木字旁。", "2a41363c2e"],
    ["天上飘着几_云。", "几朵", "杂朵条几", "数云团常用“朵”，上面像“几”。", "8a4c2fa1cb"],
    ["弟弟给小花浇_。", "浇水", "永水冰泉", "水字的中间是竖钩，“永”上方有一点。", "ab04237026"],
    ["小_在天上飞。", "小鸟", "乌鸟马岛", "“鸟”里面有一点，像鸟的眼睛。", "79c5050ea5"],
    ["他举起右_回答问题。", "右手", "毛手爪首", "“手”的最后一笔是弯钩。", "c5bd46efa9"],
    ["爷爷爱看_纸。", "报纸", "服报坡波", "“报纸”的“报”左边是提手旁。", "8baba65d08"],
    ["我把作业写_了。", "写完", "玩完园元", "“完”表示结束，上面是宝盖头。", "7dd490a57d"],
    ["小马飞快地_过草地。", "跑过", "抱跑泡炮", "用脚跑步，所以“跑”有足字旁。", "22ca6be486"],
    ["_晨的空气很清新。", "清晨", "睛清晴情", "“清晨”表示早晨，清字左边是三点水。", "a99a35cae8"],
    ["青蛙有一双大眼_。", "眼睛", "晴睛精情", "眼睛用来看东西，“睛”有目字旁。", "eab258e7a5"],
    ["妹妹戴着一顶草_。", "草帽", "冒帽瑁慢", "帽子是戴的物品，“帽”左边是巾字旁。", "a11c930dd3"],
    ["小兔拔了一个萝_。", "萝卜", "扑卜仆下", "“萝卜”的“卜”只有两笔。", "787fa882e4"],
    ["老师在黑_上写字。", "黑板", "版板饭返", "黑板的“板”有木字旁。", "b49e8eed72"],
    ["同学们排好_伍。", "队伍", "认队从阶", "“队”左边是双耳旁，右边是“人”。", "a15395a16d"],
    ["这件衣服很干_。", "干净", "静净争清", "“净”表示清洁，左边是两点水。", "f83d2dd298"],
    ["树上的桃子成_了。", "成熟", "热熟塾煮", "果实长好了，写作“成熟”。", "9ce3806ef9"],
    ["一_小船划过湖面。", "小船", "航船般舱", "“船”有舟字旁，右下是“口”。", "19352e656d"],
    ["我们要_护环境。", "保护", "宝保堡饱", "“保护”的“保”左边是单人旁。", "5625fed73a"],
    ["操场上响起了掌_。", "掌声", "生声升身", "拍手发出的是声音，所以用“声”。", "fef756707f"],
    ["大家要遵守纪_。", "纪律", "率律绿虑", "“纪律”的“律”左边是双人旁。", "eea4bf2d89"],
    ["我会认真检_作业。", "检查", "察查茶叉", "看看作业有没有错漏，写“检查”。", "7f4b57396a"],
    ["我们要珍_时间。", "珍惜", "西惜吸希", "珍爱、爱惜都和内心有关，“惜”有竖心旁。", "b5f2ac3a7a"],
    ["我_经写完了作业。", "已经", "以已己巳", "“已经”表示事情完成或情况出现。", "37c9f17fff"],
    ["老师_励我继续努力。", "鼓励", "古鼓故股", "给人信心和勇气，用“鼓励”。", "1b9784a157"],
    ["他_细观察小蜗牛。", "仔细", "子仔籽紫", "“仔细”指认真细心，左边是单人旁。", "d40abf71be"],
    ["他终于_服了困难。", "克服", "刻克客课", "战胜、解决困难，写作“克服”。", "983e073071"],
    ["妈妈的微笑很温_。", "温暖", "缓暖援爱", "“暖”和温度有关，左边是日字旁。", "a7bccaadd1"],
    ["这里的风_十分优美。", "风景", "影景竟境", "眼前的自然景色，写作“风景”。", "7589ba454b"],
    ["他为班级争得了荣_。", "荣誉", "玉誉育愈", "“荣誉”是好名声，“誉”下边是“言”。", "02c074bedb"],
    ["我们要养成好习_。", "习惯", "贯惯管关", "常常这样做而形成的行为，叫“习惯”。", "e49a9a8895"],
    ["运动员正在锻_身体。", "锻炼", "练炼链恋", "“锻炼”的“炼”有火字旁，“练习”的“练”有绞丝旁。", "a8196f6982"],
    ["老师的教_让我难忘。", "教诲", "悔诲海晦", "教导别人的话，用言字旁的“诲”。", "6710aa75f1"],
    ["我们在认真讨_问题。", "讨论", "轮论伦沦", "“讨论”需要说话，“论”左边是言字旁。", "6dab35f143"],
    ["春风吹_了花朵。", "吹开", "升开户关", "表示花朵展开，用“开”。", "2f8a3552e7"],
    ["他收到了生日礼_。", "礼物", "勿物务误", "礼物是送人的东西，“物”有牛字旁。", "abe8e64674"],
    ["妹妹的歌声很动_。", "动听", "厅听订盯", "好听的声音让人喜爱，写作“动听”。", "c8ecd6096f"],
    ["我们齐心_力完成任务。", "协力", "胁协斜鞋", "“齐心协力”表示大家一条心，共同出力。", "f2d69b3846"],
  ];
  const x = {
      "02c074bedb": "audio/02c074bedb.mp3?v=02c074bedb",
      "19352e656d": "audio/19352e656d.mp3?v=19352e656d",
      "1b9784a157": "audio/1b9784a157.mp3?v=1b9784a157",
      "1d664040b4": "audio/1d664040b4.mp3?v=1d664040b4",
      "1e9dc03d8f": "audio/1e9dc03d8f.mp3?v=1e9dc03d8f",
      "1f2abf2e32": "audio/1f2abf2e32.mp3?v=1f2abf2e32",
      "22ca6be486": "audio/22ca6be486.mp3?v=22ca6be486",
      "240635b47b": "audio/240635b47b.mp3?v=240635b47b",
      "2a41363c2e": "audio/2a41363c2e.mp3?v=2a41363c2e",
      "2f8a3552e7": "audio/2f8a3552e7.mp3?v=2f8a3552e7",
      "37c9f17fff": "audio/37c9f17fff.mp3?v=37c9f17fff",
      "3afecfbdf4": "audio/3afecfbdf4.mp3?v=3afecfbdf4",
      "3f006f5fe0": "audio/3f006f5fe0.mp3?v=3f006f5fe0",
      "411a305a2e": "audio/411a305a2e.mp3?v=411a305a2e",
      "4ad2e4b628": "audio/4ad2e4b628.mp3?v=4ad2e4b628",
      "5625fed73a": "audio/5625fed73a.mp3?v=5625fed73a",
      "57c4d4e2d4": "audio/57c4d4e2d4.mp3?v=57c4d4e2d4",
      "660e8f7a87": "audio/660e8f7a87.mp3?v=660e8f7a87",
      "6710aa75f1": "audio/6710aa75f1.mp3?v=6710aa75f1",
      "6dab35f143": "audio/6dab35f143.mp3?v=6dab35f143",
      "7589ba454b": "audio/7589ba454b.mp3?v=7589ba454b",
      "787fa882e4": "audio/787fa882e4.mp3?v=787fa882e4",
      "79c5050ea5": "audio/79c5050ea5.mp3?v=79c5050ea5",
      "7dd490a57d": "audio/7dd490a57d.mp3?v=7dd490a57d",
      "7f4b57396a": "audio/7f4b57396a.mp3?v=7f4b57396a",
      "812c8f10d1": "audio/812c8f10d1.mp3?v=812c8f10d1",
      "88c56de2d4": "audio/88c56de2d4.mp3?v=88c56de2d4",
      "8a4c2fa1cb": "audio/8a4c2fa1cb.mp3?v=8a4c2fa1cb",
      "8baba65d08": "audio/8baba65d08.mp3?v=8baba65d08",
      "983e073071": "audio/983e073071.mp3?v=983e073071",
      "9ce3806ef9": "audio/9ce3806ef9.mp3?v=9ce3806ef9",
      a11c930dd3: "audio/a11c930dd3.mp3?v=a11c930dd3",
      a152345fd2: "audio/a152345fd2.mp3?v=a152345fd2",
      a15395a16d: "audio/a15395a16d.mp3?v=a15395a16d",
      a7810e205b: "audio/a7810e205b.mp3?v=a7810e205b",
      a7bccaadd1: "audio/a7bccaadd1.mp3?v=a7bccaadd1",
      a8196f6982: "audio/a8196f6982.mp3?v=a8196f6982",
      a99a35cae8: "audio/a99a35cae8.mp3?v=a99a35cae8",
      ab04237026: "audio/ab04237026.mp3?v=ab04237026",
      abe8e64674: "audio/abe8e64674.mp3?v=abe8e64674",
      b49e8eed72: "audio/b49e8eed72.mp3?v=b49e8eed72",
      b5f2ac3a7a: "audio/b5f2ac3a7a.mp3?v=b5f2ac3a7a",
      bfc8319dba: "audio/bfc8319dba.mp3?v=bfc8319dba",
      c01d831257: "audio/c01d831257.mp3?v=c01d831257",
      c4a54e734e: "audio/c4a54e734e.mp3?v=c4a54e734e",
      c5bd46efa9: "audio/c5bd46efa9.mp3?v=c5bd46efa9",
      c8ecd6096f: "audio/c8ecd6096f.mp3?v=c8ecd6096f",
      cc232156ac: "audio/cc232156ac.mp3?v=cc232156ac",
      cc3b469535: "audio/cc3b469535.mp3?v=cc3b469535",
      crown: "audio/crown.mp3?v=d3e21e3c2a",
      d40abf71be: "audio/d40abf71be.mp3?v=d40abf71be",
      d9285141bf: "audio/d9285141bf.mp3?v=d9285141bf",
      e094d8b06e: "audio/e094d8b06e.mp3?v=e094d8b06e",
      e49a9a8895: "audio/e49a9a8895.mp3?v=e49a9a8895",
      eab258e7a5: "audio/eab258e7a5.mp3?v=eab258e7a5",
      eea4bf2d89: "audio/eea4bf2d89.mp3?v=eea4bf2d89",
      ef9cfab06c: "audio/ef9cfab06c.mp3?v=ef9cfab06c",
      f2d69b3846: "audio/f2d69b3846.mp3?v=f2d69b3846",
      f83d2dd298: "audio/f83d2dd298.mp3?v=f83d2dd298",
      fef756707f: "audio/fef756707f.mp3?v=fef756707f",
      ff699dd437: "audio/ff699dd437.mp3?v=ff699dd437",
      retry: "audio/retry.mp3?v=497d731c86",
      star: "audio/star.mp3?v=80d27afd0a",
      tap: "audio/tap.mp3?v=39b47d0d69",
    },
    getById = (i) => document.getElementById(i),
    P = "tbl-" + document.title + "-2",
    ui = matchMedia("(prefers-reduced-motion:reduce)"),
    li = {
      sound: '<path d="M11 3 5 8H2v8h3l6 5z" fill="currentColor"/><path d="M15 8q3 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M11 3 5 8H2v8h3l6 5z" fill="currentColor"/><path d="m15 9 6 6m0-6-6 6"/>',
      help: '<path d="M7 7a5 5 0 1 1 7.2 4.2c-1.6.7-2.2 1.5-2.2 3.1" stroke-width="3.2"/><circle cx="12" cy="19.6" r="1.9" fill="currentColor" stroke="none"/>',
      album:
        '<path d="M4 3h15q2 0 2 2v14H6a2 2 0 1 0 0 4h15M4 4v17" transform="translate(0 -1)"/><path d="m9 9 2.4-.4L13 6l1.3 2.5L17 9l-2 2 .4 2.7L13 12.4l-2.5 1.3L11 11Z" fill="currentColor" stroke-width="1.3"/>',
      book: '<path d="M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14"/><path d="M6 9h2m8 0h2m-12 4h2m8 0h2"/>',
      trophy: '<path d="M6 3h12v6q0 6-6 6T6 9zM6 5H2q0 7 4 7m12-7h4q0 7-4 7m-6 4v4m-5 1h10"/>',
      switch: '<path d="M20 9A8 8 0 0 0 5 8m15-4v5h-5M4 15a8 8 0 0 0 15 1M4 20v-5h5"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      star: '<path fill="#ffcc28" stroke="#f18e09" stroke-linejoin="round" stroke-width="1.5" d="m12 1.5 3.3 6.6 7.2 1.2-5.2 5.1 1.2 7.3-6.5-3.5-6.5 3.5 1.2-7.3-5.2-5.1 7.2-1.2Z"/>',
      list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
      pen: '<path d="m15 5 4 4m-16 12 1-5L17 3q1.5-1.5 3.5.5T21 7L8 20z"/>',
      heart: '<path d="M12 21Q2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8Q22 14 12 21Z"/>',
      cross: '<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z" fill="currentColor"/>',
    },
    u = (i) =>
      `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke-width="2.1" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${li[i]}</svg>`,
    V = (i) => {
      let e = i.slice();
      for (let o = e.length - 1; o > 0; o--) {
        let l = Math.floor(Math.random() * (o + 1));
        [e[o], e[l]] = [e[l], e[o]];
      }
      return e;
    };
  let m = true,
    s,
    $,
    k,
    G = true;
  try {
    s = JSON.parse(localStorage.getItem(P));
    m = (s == null ? undefined : s.sound) !== false;
  } catch {}
  function Ii(i) {
    try {
      localStorage.setItem(
        P,
        JSON.stringify({
          ...i,
          sound: m,
        }),
      );
    } catch {
      G && ((G = false), Y("当前浏览器无法保存进度"));
    }
  }
  const A = new Audio(),
    N = new Audio();
  A.preload = N.preload = "none";
  function Y(i) {
    clearTimeout($);
    getById("notice").textContent = i;
    getById("notice").style.opacity = 1;
    $ = setTimeout(() => (getById("notice").style.opacity = 0), 1800);
  }
  function v() {
    A.pause();
    N.pause();
    document.querySelectorAll(".listening").forEach((i) => i.classList.remove("listening"));
  }
  function B(i, e, o) {
    var l;
    if (x[e]) {
      i.pause();
      i.src = x[e];
      i.volume = o;
      try {
        (l = i.play()) == null ||
          l.catch((n) => {
            n.name !== "AbortError" && i === A && (Y("请再点一次发音按钮"), v());
          });
      } catch {
        Y("音频暂时无法播放");
      }
    }
  }
  function b(i) {
    m && B(N, i, 0.56);
  }
  function F(i, e) {
    v();
    e && e.classList.add("listening");
    B(A, i, 1);
  }
  function R() {
    const i = getById("sound");
    i.innerHTML = u(m ? "sound" : "mute");
    i.setAttribute("aria-pressed", m);
    i.setAttribute("aria-label", m ? "关闭游戏音效" : "开启游戏音效");
  }
  function di() {
    m = !m;
    v();
    R();
    C();
    b("tap");
    Y(m ? "已开启游戏音效" : "已关闭音效，仍可手动点读");
  }
  A.onended = () => document.querySelectorAll(".listening").forEach((i) => i.classList.remove("listening"));
  const q = getById("dialog"),
    c = getById("veil");
  function K(i, e) {
    c.hidden && (k = document.activeElement);
    c.hidden = false;
    document.body.style.overflow = "hidden";
    document.querySelector(".wrap").setAttribute("inert", "");
    q.innerHTML = `<div class="bar"><h2 id="dlgtitle">${i}</h2><button class="close" data-a="close" aria-label="关闭">${u("close")}</button></div><div class="body">${e}</div>`;
    q.focus({
      preventScroll: true,
    });
  }
  function w() {
    c.hidden ||
      (document.querySelector(".wrap").removeAttribute("inert"),
      (document.body.style.overflow = ""),
      (q.innerHTML = ""),
      (c.hidden = true),
      k != null &&
        k.isConnected &&
        k.focus({
          preventScroll: true,
        }));
  }
  function mi() {
    if (ui.matches) return;
    const i = ["#ffbf12", "#ed6efd", "#13f6dd", "#ff6559", "#f7f9ff"];
    for (let e = 0; e < 32; e++) {
      const o = document.createElement("i");
      o.className = "paper";
      o.style.cssText = `--l:${2 + Math.random() * 94}%;--col:${i[e % 5]};animation-delay:${Math.random() * 0.25}s;`;
      document.body.append(o);
      setTimeout(() => o.remove(), 2e3);
    }
  }
  function ri() {
    R();
    getById("help").innerHTML = u("help");
    document.addEventListener("click", (i) => {
      if (i.target === c) {
        w();
        return;
      }
      const e = i.target.closest("[data-a]");
      !e ||
        e.disabled ||
        (!c.hidden && !c.contains(e)) ||
        (e.dataset.a === "close"
          ? w()
          : e.dataset.a === "sound"
            ? di()
            : Oi(e.dataset.a, Number(e.dataset.n), e));
    });
    document.addEventListener("keydown", (i) => {
      if (!c.hidden && (i.key === "Escape" && w(), i.key === "Tab")) {
        let e = q.querySelectorAll("button:not(:disabled),select,input"),
          o = e[e.length - 1];
        i.shiftKey &&
          [e[0], q].includes(document.activeElement) &&
          (i.preventDefault(), o == null || o.focus());
        !i.shiftKey && document.activeElement === o && (i.preventDefault(), e[0].focus());
      }
    });
    document.addEventListener("visibilitychange", () => {
      document.hidden && v();
    });
  }
  const _ = (i) =>
      Array.from(
        {
          length: i,
        },
        (e, o) => o,
      ),
    ii = ["日常用字", "辨清字形", "常用词语"];
  const ei = (i) => _(5).map((e) => i * 5 + e),
    X = (i) => ({
      level: i,
      list: ei(i),
      step: 0,
      score: 0,
      found: false,
      used: false,
      solved: false,
      miss: [],
      failed: [],
    }),
    ai = (i) => Number.isInteger(i) && i >= 0 && i < g.length,
    M = (i) => Array.isArray(i) && i.every(ai),
    j = new Set(M(s == null ? undefined : s.stars) ? s.stars : []),
    I = new Set(M(s == null ? undefined : s.wrong) ? s.wrong : []),
    h =
      Array.isArray(s == null ? undefined : s.best) &&
      s.best.length === 12 &&
      s.best.every((i) => Number.isInteger(i) && i >= -1 && i <= 5)
        ? s.best
        : Array(12).fill(-1);
  function ci(i) {
    return (
      i &&
      M(i.list) &&
      ai(i.step) &&
      i.step < i.list.length &&
      M(i.miss) &&
      M(i.failed) &&
      Number.isInteger(i.score) &&
      Number.isInteger(i.level) &&
      i.level >= -1 &&
      i.level < 12
    );
  }
  let y = ci(s == null ? undefined : s.normal) ? s.normal : X(0),
    a = y,
    f;
  const W = () => a.list[a.step],
    D = () => g[W()],
    H = () => D()[0].indexOf("_"),
    oi = (i, e = false) => g[i][0].replace("_", g[i][2][e ? 0 : 1]),
    O = (i, e, o = "") => `<button data-a="${i}" class="btn ${o}">${e}</button>`,
    C = () =>
      Ii({
        normal: y,
        stars: [...j],
        wrong: [...I],
        best: h,
      });
  function ni() {
    getById("level").innerHTML = u("list") + (a.level < 0 ? "退出复诊" : "第 " + (a.level + 1) + " 关");
    getById("points").innerHTML = u("star") + j.size;
    getById("points").setAttribute("aria-label", "已收集 " + j.size + " 颗星");
    getById("errors").innerHTML = u("book") + "复诊本" + (I.size ? " " + I.size : "");
  }
  function J(i, e = "") {
    getById("status").textContent = i;
    getById("status").className = e;
  }
  function p() {
    const [i, e, o, l] = D(),
      n = a,
      L = n.solved,
      si = H();
    ni();
    getById("unit").innerHTML = u("heart") + (n.level < 0 ? "复诊练习" : ii[Math.floor(n.level / 4)]);
    getById("steps").innerHTML =
      n.list
        .map(
          (d, r) => `<i class="${r < n.step || (r === n.step && L) ? "ok" : r === n.step ? "now" : ""}"></i>`,
        )
        .join("") + `　${n.step + 1}/${n.list.length}`;
    getById("task").innerHTML = L
      ? "找对了，句子康复啦！"
      : n.found
        ? "给错字换上<em>正确的字</em>"
        : "找出句子里的<em>一个错字</em>";
    const Z = {
        8: 4,
        13: 4,
        17: 5,
        22: 4,
        23: 4,
        27: 5,
        30: 5,
        31: 5,
        32: 3,
        33: 4,
        34: 4,
        35: 6,
        38: 5,
        39: 4,
        41: 3,
        43: 4,
        45: 3,
        46: 5,
        47: 5,
        48: 3,
        49: 5,
        50: 5,
        51: 4,
        52: 5,
        53: 5,
        54: 5,
        55: 5,
        57: 4,
        58: 5,
        59: 6,
      }[W()],
      z = Array.from(oi(W(), !L)).map((d, r) =>
        /[。，！？]/.test(d)
          ? "<span>" + d + "</span>"
          : `<button class="${r === si && n.found ? (L ? "fixed" : "target") : n.miss.includes(r) && !n.found ? "miss" : ""}" data-a="find" data-n="${r}" ${n.found ? "disabled" : ""} aria-label="第${r + 1}个字，${d}">${d}</button>`,
      );
    getById("sentence").innerHTML = (Z ? [z.slice(0, Z), z.slice(Z)] : [z])
      .map((d) => "<div>" + d.join("") + "</div>")
      .join("");
    L
      ? ((getById("box").innerHTML =
          `<div class="slip got"><h3>${u("check")} 正确写法　${e}</h3><p>${l}</p></div>`),
        J(
          n.used
            ? "已经改对啦！下次试试独立完成。"
            : n.level < 0
              ? "独立答对，已从复诊本移出。"
              : "一次答对，点亮一颗星！",
          "good",
        ),
        (getById("tools").innerHTML =
          O("read", u("sound") + "听句子") +
          O("next", (n.step === n.list.length - 1 ? "查看成绩" : "下一题") + u("arrow"), "primary")))
      : n.found
        ? (f || (f = V([1, 2, 3])),
          (getById("box").innerHTML =
            '<div class="pick">' +
            f
              .map(
                (d) =>
                  `<button data-a="correct" data-n="${d}" class="${n.failed.includes(d) ? "miss" : ""}" ${n.failed.includes(d) ? "disabled" : ""}>${o[d]}</button>`,
              )
              .join("") +
            "</div>"),
          J(
            n.failed.length ? "这个字放进去不合适，换一个吧。" : "点选正确的字，替换黄色卡片。",
            n.failed.length ? "negative" : "",
          ),
          (getById("tools").innerHTML =
            O("show", u("book") + "看讲解") + O("hint", u("star") + "提示", "yellow")))
        : ((getById("box").innerHTML =
            `<div class="slip"><h3>${u("pen")} 小医生，开始检查吧</h3><p>先读一读，再点出写错的那个字。</p></div>`),
          J(
            n.miss.length ? "这个字用得对，再看看其他字。" : "找到错字后，就可以选字改正了。",
            n.miss.length ? "negative" : "",
          ),
          (getById("tools").innerHTML =
            O("show", u("book") + "看讲解") + O("hint", u("star") + "提示", "yellow")));
  }
  function S() {
    a.used = true;
    I.add(W());
    C();
    ni();
  }
  function pi(i) {
    a.found ||
      (i !== H() ? (a.miss.includes(i) || a.miss.push(i), S(), b("retry")) : ((a.found = true), b("tap")),
      C(),
      p());
  }
  function E(i) {
    if (!(a.solved || !a.found)) {
      if (i !== 1) {
        a.failed.push(i);
        S();
        p();
        b("retry");
        return;
      }
      a.solved = true;
      a.used || (a.score++, j.add(W()), I.delete(W()));
      a.step === a.list.length - 1 && a.level !== -1 && (h[a.level] = Math.max(h[a.level], a.score));
      C();
      p();
      b("star");
    }
  }
  function Li() {
    if (!a.solved) {
      if ((S(), a.found)) {
        const i = f.find((e) => e !== 1 && !a.failed.includes(e));
        i !== undefined && a.failed.push(i);
        p();
        J("想想这句话的意思，从剩下的字里选。");
      } else {
        const i = getById("sentence").querySelectorAll("button"),
          e = H(),
          o = Math.min(i.length - 2, Math.max(0, e - (e % 2 === 0 ? 1 : 0)));
        for (let l = o; l < o + 2; l++) i[l].classList.add("target");
        J("错字就在两张黄色卡片里，仔细看看。");
      }
      C();
    }
  }
  function Q(i, e) {
    v();
    w();
    f = null;
    e
      ? (a = {
          ...X(0),
          level: -1,
          list: e,
        })
      : (a = y = X(i));
    C();
    p();
    b("tap");
  }
  function T() {
    w();
    v();
    a = y;
    f = null;
    p();
  }
  function U() {
    const i = ii
      .map(
        (e, o) =>
          `<h3 class="levelname">${e}</h3><div class="cards">${_(4)
            .map((l) => {
              let n = o * 4 + l;
              return `<button data-a="start" data-n="${n}" class="${n === a.level ? "current" : ""} ${h[n] >= 0 ? "passed" : ""}">${n + 1}<small>${u("star")}${ei(n).filter((L) => j.has(L)).length}/5</small></button>`;
            })
            .join("")}</div>`,
      )
      .join("");
    K(
      "选择关卡",
      `<p class="center">完成 ${h.filter((e) => e >= 0).length} / 12 关 · 选关将从该关第一题开始</p>${i}<button data-a="close" class="cta">继续当前练习</button>`,
    );
  }
  function ti(i) {
    const [e, o, l, n] = g[i];
    return `<button class="row" data-a="listen" data-n="${i}"><span>${o}<small>${oi(i)}<br>${n}</small></span>${u("sound")}</button>`;
  }
  function fi() {
    const i = Array.from(I);
    K(
      "复诊本",
      i.length
        ? `<p class="center">共 ${I.size} 题 · 点词条能听正确句子</p><button class="cta" data-a="practice">开始复诊（${Math.min(5, I.size)} 题）</button><p></p>${i.map(ti).join("")}`
        : '<p class="center">暂时没有需要复诊的字。</p><button data-a="close" class="cta">继续游戏</button>',
    );
  }
  function bi() {
    K(
      "我的成绩",
      `<div class="center"><div class="big">${u("star")} ${j.size} / 60</div><p>完成 ${h.filter((i) => i >= 0).length} 关，还有 ${I.size} 题待复诊。</p><p>每道题第一次就独立找出并改对，能得到一颗星。重复做同一题不会重复计分。</p></div><button class="cta" data-a="levels">选择关卡</button><button class="review" data-a="errors">打开复诊本</button>`,
    );
  }
  function vi() {
    if (a.solved) {
      if ((v(), a.step === a.list.length - 1)) {
        const i = a.level === -1,
          e = i ? "复诊完成" : a.level === 11 ? "最后一关完成" : "第 " + (a.level + 1) + " 关完成",
          o = i
            ? '<button class="cta" data-a="resume">回到门诊</button>'
            : a.level < 11
              ? `<button class="cta" data-a="start" data-n="${a.level + 1}">下一关</button>`
              : '<button class="cta" data-a="levels">选择关卡</button>';
        K(
          e,
          `<div class="center"><div class="big">${u("star")} ${a.score} / ${a.list.length}</div><p>本轮独立答对 ${a.score} 题 · 待复诊 ${I.size} 题</p></div>${o}${I.size ? '<button class="review" data-a="practice">练习复诊本</button>' : ""}${i ? "" : `<button class="review" data-a="start" data-n="${a.level}">重玩本关</button>`}<p></p>${a.list.map(ti).join("")}`,
        );
        b("crown");
        mi();
        return;
      }
      a.step++;
      Object.assign(a, {
        miss: [],
        failed: [],
        used: false,
        found: false,
        solved: false,
      });
      f = null;
      C();
      p();
    }
  }
  function Ci() {
    K(
      "小医生手册",
      '<p><b>第一步　找一找</b><br>每个句子有一个错别字。读完句子，点出写错的那个字。</p><p><b>第二步　改一改</b><br>在三个候选字中选一个换上。改好后看看讲解，点“听句子”跟着读。</p><p><b>第三步　再练习</b><br>答错、使用提示或直接看讲解的题都会记在复诊本中。独立完成就能移出，并点亮一颗星。每次最多练 5 题。</p><p>点左上角可以切换关卡。答题进度保存在当前浏览器，音效关闭后仍可手动听句子。</p><button class="cta" data-a="close">我知道了</button>',
    );
  }
  function Oi(i, e, o) {
    switch (i) {
      case "find":
        pi(e);
        break;
      case "correct":
        E(e);
        break;
      case "hint":
        Li();
        break;
      case "show":
        S();
        a.found = true;
        E(1);
        break;
      case "read":
        F(D()[4], o);
        break;
      case "listen":
        F(g[e][4], o);
        break;
      case "level":
        a.level === -1 ? T() : U();
        break;
      case "levels":
        U();
        break;
      case "stats":
        bi();
        break;
      case "start":
        Q(e);
        break;
      case "practice":
        I.size ? Q(-1, V([...I]).slice(0, 5)) : T();
        break;
      case "resume":
        T();
        break;
      case "next":
        vi();
        break;
      case "errors":
        fi();
        break;
      case "help":
        Ci();
        break;
    }
  }
  ri();
  p();
})();
