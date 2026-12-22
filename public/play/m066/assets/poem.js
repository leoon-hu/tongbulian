(() => {
  const y = [
      [
        "零",
        "0",
        "湖上有扇圆圆的门，/门上没有一把锁。/我把小船划进去，/身后多了一条河。",
        "0 可以表示一个也没有。它既不是正数，也不是负数。",
        "船上原来有 3 只小鸟，全飞走了，还剩几只？",
        "0 只/1 只/3 只",
        "3 减 3 等于 0。小鸟全飞走了，船上就没有小鸟了。",
        "零也可以是一个故事的起点。想想空空的口袋能装进什么。",
        "一扇圆圆的金色光门立在湖上，小朋友坐着纸船向它驶去。",
      ],
      [
        "一",
        "1",
        "泥土悄悄伸出一根手指，/嘘，春天还在睡觉。/一滴露珠爬上去，/把整个早晨举得高高。",
        "数物体时，先数到的一个用 1 表示。一个整体也可以看作一份。",
        "把一束花看作一个整体。桌上有一束花，记作几束？",
        "1 束/2 束/3 束",
        "不管里面有多少朵花，合在这一束里，数花束时就数 1 束。",
        "一颗小种子、一滴雨、一点灯光，选一个小东西来写它的大本领。",
        "孩子俯身看着新芽上亮晶晶的露珠。",
      ],
      [
        "奇数和偶数",
        "奇偶",
        "小鸭排队去河边，/两只两只，肩并肩。/最后一只正发愁，/水里游来一个我。",
        "整数里，能被 2 整除的是偶数，不能被 2 整除的是奇数。",
        "7 只小鸭两只一组，最后有几只没找到伙伴？",
        "1 只/0 只/2 只",
        "7 可以分成 3 对，还剩 1 只。所以 7 是奇数。水里的倒影不能算另一只小鸭。",
        "找一找成双成对的东西。多出来的那一个，会做什么呢？",
        "小鸭在河岸上排队，一只小鸭赶来找伙伴。",
      ],
      [
        "二分之一",
        "½",
        "西瓜从中间笑开了，/一半给你，一半给我。/咬着咬着，/两弯月牙都瘦了。",
        "把一个整体平均分成两份，其中的一份就是这个整体的二分之一。",
        "一张圆饼平均分成两份，吃掉一份，吃了整张饼的多少？",
        "二分之一/三分之一/全部",
        "分成同样大的两份才是平均分。吃一份，另一份就还在盘子里。",
        "把月亮、面包或者一段好时光分给朋友，写一写各自的那一半。",
        "两个孩子在草地上分享红瓤西瓜。",
      ],
      [
        "加法",
        "＋",
        "我提着一盏灯，/你提着一盏灯。/萤火虫也赶来了，/小桥变成了星空。",
        "把两个或几个数量合在一起，求一共是多少，可以用加法。",
        "桥上有 2 盏灯，又点亮了 3 盏，一共亮了几盏？",
        "5 盏/6 盏/1 盏",
        "把原来的 2 盏和新亮的 3 盏合在一起，2 加 3 等于 5。",
        "谁和谁相遇，让原本安静的地方热闹了起来？",
        "提灯的孩子站在小桥上，身边飞来金色的萤火虫。",
      ],
      [
        "减法",
        "−",
        "秋风从树上减去一片红，/又减去一片红。/小河却说，真奇怪，/我多了两条小红鱼。",
        "从一个数量里去掉一部分，求还剩多少，可以用减法。",
        "枝头有 6 片红叶，飘走 2 片，还剩几片？",
        "4 片/8 片/3 片",
        "从 6 片里去掉 2 片，6 减 2 等于 4。落到水里的叶子不在树上了。",
        "一个地方少了什么，另一个地方又多了什么？试着把它们连起来。",
        "枝头飘落红叶，碰到河面变成小红鱼。",
      ],
      [
        "乘法",
        "×",
        "一排灯笼一串糖，/三排灯笼三串糖。/夜风轻轻舔一下，/整条巷子都甜了。",
        "求几个相同加数的和，可以用乘法计算。每一组的数量要相同。",
        "3 排灯笼，每排 4 盏，一共有几盏？",
        "12 盏/7 盏/9 盏",
        "4 加 4 再加 4，和是 12。也可以写成 3 × 4 ＝ 12。",
        "把窗户、树苗或星星排成行。你想把这一排排东西比作什么？",
        "小巷的屋檐下悬着一排排红灯笼。",
      ],
      [
        "除法",
        "÷",
        "一只小橘子滚向你，/一只小橘子滚向我。/盘子空了，手心里，/各有一小堆日落。",
        "把一个数量平均分成几份，求每份是多少，可以用除法。",
        "8 个橘子平均分给两个人，每个人分到几个？",
        "4 个/6 个/2 个",
        "两边分得一样多。8 除以 2 等于 4，每人拿到 4 个。",
        "选几样同样的东西，轮流分给朋友。分完以后，手里像捧着什么？",
        "两个孩子在橘子树下把橘子分到小篮里。",
      ],
      [
        "圆",
        "○",
        "雨点在池塘里按了一下，/水面开出一朵圆花。/花瓣藏在哪里呢？/小鱼绕了一圈也没找到。",
        "在同一个平面内，到一个固定点的距离相等的所有点围成圆。这个固定点叫圆心。",
        "从圆心到圆上任意两点的两条线段，长度怎样？",
        "一样长/第一条长/第二条长",
        "这两条线段都是同一个圆的半径，所以它们的长度相等。",
        "观察车轮、涟漪或纽扣，写一段没有拐角的旅行。",
        "水滴落进荷塘，金鱼在一圈圈涟漪中游动。",
      ],
      [
        "三角形",
        "△",
        "三根小棒手拉手，/兜住一口大风。/小船把它高高举起，/就有了远方。",
        "由三条线段首尾顺次相接围成的图形叫三角形。它有三条边、三个角。",
        "沿着三角形的帆走一圈，要经过几个顶点？",
        "3 个/2 个/4 个",
        "三条边两两相接，形成三个顶点。回到起点时，同一个顶点只数一次。",
        "三条边能搭出什么？想象屋顶、帐篷或船帆在对谁说话。",
        "一叶小船扬起明亮的三角帆，驶过青山。",
      ],
      [
        "长方形",
        "▭",
        "窗子只用四条边，/就把远山装进屋。/风儿翻过窗台时，/还带来几片落花。",
        "四个角都是直角的四边形是长方形。长方形相对的两条边长度相等。",
        "长方形窗框的上边长 8 分米，下边有多长？",
        "8 分米/4 分米/16 分米",
        "上边和下边是相对的两条边，它们一样长，都是 8 分米。",
        "选一扇窗、一本书或一个信封，看看四条边能收下多大的世界。",
        "木窗框住了远处的河山，桃花飞进屋里。",
      ],
      [
        "正方形",
        "□",
        "方手帕，系根线，/踮起一只小小的脚。/四条边还是一样长，/它却飞得比屋顶高。",
        "四条边都相等、四个角都是直角的四边形叫正方形。转动它，形状不会变。",
        "把正方形斜着放，四条边的长度有什么变化？",
        "都不变/都变长/都变短",
        "只改变摆放方向，边的长度和角的大小都不变，它还是正方形。",
        "想象方方的物品翻个跟头，或长出翅膀，它会去哪里？",
        "孩子牵着一只带飘带的方风筝。",
      ],
      [
        "一分钟",
        "60 秒",
        "秒针绕着钟面跑，/跑完一圈，气喘吁吁。/分针才迈了一小步，/枝头的鸟儿唱完一支曲。",
        "一分钟等于六十秒。秒针走一圈，分针正好走一小格。",
        "秒针走了整整两圈，经过了多少秒？",
        "120 秒/60 秒/90 秒",
        "一圈是 60 秒，两圈就是 60 加 60，一共 120 秒，也就是 2 分钟。",
        "闭上眼睛听一分钟，记录这段时间里身边悄悄发生的变化。",
        "一座黄铜钟藏在大树里，两只小鸟来报时。",
      ],
      [
        "长度",
        "cm",
        "我拿尺子量青竹，/昨天量到我的眉毛。/今天尺子不够长，/竹尖挠着白云笑。",
        "长度表示物体有多长。量长度时，可以把一端对准直尺的零刻度，读出另一端的刻度。",
        "铅笔的一端对着 2 厘米，另一端对着 9 厘米，它有多长？",
        "7 厘米/9 厘米/11 厘米",
        "起点不在零刻度，末端刻度减去起点刻度，9 减 2 等于 7。",
        "试着量一量一个正在长高的东西，想象明天它会有多高。",
        "孩子正用长长的卷尺量一竿青竹。",
      ],
      [
        "面积",
        "cm²",
        "一方稻田一块布，/青一块，黄一块。/秋天飞来一只白鹭，/给大地的被子绣上花。",
        "物体表面或平面图形的大小，叫作它们的面积。可以用同样大的单位正方形去量。",
        "每格是 1 平方米，长方形菜地有 3 行，每行 4 格，面积是多少？",
        "12 平方米/7 平方米/14 平方米",
        "不重叠、不留空隙地铺满，一共铺了 12 个 1 平方米的方格。",
        "把地面想成一块大布。你会用什么小图案把它铺满？",
        "方格状的稻田像拼起的被子，白鹭掠过田野。",
      ],
      [
        "体积",
        "cm³",
        "小方块，一层层，/在桌上盖起小城。/窗边的阳光退了退，/给新房子腾出地方。",
        "物体所占空间的大小叫作它的体积。可以用同样大的小正方体来量。",
        "用小正方体搭两层，每层放 4 个，一共用了几个？",
        "8 个/6 个/4 个",
        "每层有 4 个，叠两层就是 4 加 4。看不见的后排也要算进去。",
        "想象桌子上多了一座积木城，有谁要挪挪位置给它让路？",
        "阳光斜照在孩子搭起的彩色积木城上。",
      ],
      [
        "轴对称",
        "对折",
        "蝴蝶合上翅膀，/把两幅画叠成一幅。/等它轻轻翻开，/春天就多了一倍。",
        "一个图形沿着一条直线对折，两边能完全重合，它就是轴对称图形。这条直线叫对称轴。",
        "沿对称轴把纸蝴蝶对折，两边的翅膀会怎样？",
        "完全重合/只碰到尖/错开一半",
        "轴对称图形对折后，两边每一对相应的点都能落在一起。",
        "找一片叶子或一张剪纸，想象它折起来时在藏什么秘密。",
        "一只橙蓝相间的蝴蝶在花间张开双翅。",
      ],
      [
        "平行线",
        "∥",
        "两条铁轨去旅行，/一同穿过油菜花。/山那头还没走到，/谁也没挤着谁。",
        "在同一平面内，不相交的两条直线叫作平行线。无论向两头延伸多远，它们都不会相交。",
        "在同一平面内，把两条平行直线向两端不断延长，会在哪里相交？",
        "不会相交/在远处/在中间",
        "直铁轨看上去越远越近，是因为近大远小。平行直线之间的距离处处相等。",
        "找两个始终并肩走的伙伴，想一想它们会一起去哪里。",
        "两条铁轨穿过开满小花的田野，伸向远处的群山。",
      ],
      [
        "角",
        "∠",
        "扇子藏着一个角，/夏天一来就张开。/越张越大，越张越大，/一阵凉风跑出来。",
        "从同一点引出的两条射线组成一个角。角的大小看两边张开的程度，和画出的边长无关。",
        "扇骨不变，把折扇再打开一点，两边形成的角会怎样？",
        "变大/变小/不变",
        "在小于平角的范围里，扇子张得越开，最外面两根扇骨形成的角就越大。",
        "从剪刀、门缝或钟表里找一个会变的角，写下它张开时的样子。",
        "小姑娘打开一把金色折扇，扇骨从同一点展开。",
      ],
      [
        "找规律",
        "AB",
        "一盏红，一盏黄，/一盏红，一盏黄。/小河偷偷学会了，/一路背到月亮旁。",
        "一组事物按相同的顺序反复出现，就形成了重复的规律。找出重复的那一组，可以推想下一个。",
        "灯笼按红、黄、红、黄的顺序一直排下去，第 7 盏是什么颜色？",
        "红色/黄色/蓝色",
        "每两盏是一组。前 6 盏刚好排了 3 组，第 7 盏是新一组的第一盏，所以是红色。",
        "用两种声音、颜色或动作编一段有规律的诗，邀请朋友接下一句。",
        "夜色里，红黄灯笼在河岸排开，水中映出一串倒影。",
      ],
    ],
    M5 = [
      [0.76, 3.34, 5.12, 7.37],
      [0.88, 3.46, 6.78, 8.43],
      [1.66, 3.51, 6.01, 8.09],
      [1.27, 3.54, 5.84, 7.1],
      [1.3, 3.01, 4.69, 7.05],
      [1.21, 4.09, 6.01, 8.64],
      [1.05, 3.52, 5.87, 8],
      [0.81, 3.35, 5.56, 7.9],
      [1.11, 3.51, 5.8, 7.46],
      [1.89, 4.27, 6.11, 8.4],
      [1.27, 4.41, 6.77, 8.88],
      [1.51, 4.1, 6.45, 8.96],
      [1.3, 3.04, 6.12, 8.44],
      [0.96, 2.96, 5.09, 6.99],
      [1.2, 3.49, 5.64, 8.04],
      [1.23, 2.37, 5.42, 8],
      [1.24, 3.35, 5.71, 7.73],
      [1.28, 4.15, 6.25, 8.86],
      [1.1, 3.25, 5.7, 8.32],
      [1.25, 3.48, 5.57, 7.88],
    ],
    V = (i) => "./assets/i" + i + ".webp",
    c5 = (i) => "./audio/" + i + ".mp3",
    getById = (i) => document.getElementById(i),
    v = getById("box"),
    H = getById("pages"),
    Y5 = {
      books: "M3 4h4v16H3zM7 4h4v16H7zM13 5l4-1 4 15-4 1zM3 8h4m0 8h4",
      pen: "M12 19h9M4 16l-1 5 5-1L21 7a2 2 0 0 0 0-3L20 3q-1.5-1.5-3 0ZM14 6l4 4",
      sound: "M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14",
      quiet: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      bulb: "M9 17q0-1-2-3a7 7 0 1 1 10 0q-2 2-2 3ZM10 20h4m-3 2h2M10 10l2 2 2-2m-2 2v4",
      next: "m9 5 7 7-7 7",
      prev: "m15 5-7 7 7 7",
      heart: "M12 21 3.6 12.4C-2 6.3 6.3-1 12 5.7 17.7-1 26 6.3 20.4 12.4Z",
      list: "M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",
      random: "M3 6h2q3 0 5 3m4 6q2 3 4 3h3m-3-3 3 3-3 3M3 18h2q3 0 7-6t6-6h3m-3-3 3 3-3 3",
      close: "M5 5l14 14M19 5 5 19",
      check: "M4 12l5 5L20 6",
      pause: "M9 6v12m6-12v12",
      save: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
      back: "M20 12H4m6-7-7 7 7 7",
      arrow: "M4 12h16m-6-7 7 7-7 7",
    },
    d = (i) => `<svg viewBox="0 0 24 24" class="i" aria-hidden="true"><path d="${Y5[i]}"/></svg>`,
    O = (i, e, n = "", t = "") => `<button class="${n}" data-act="${i}" ${t}>${e}</button>`,
    s = (i, e) =>
      Array.from(
        {
          length: i,
        },
        (n, t) => e(t),
      ).join(""),
    q = (i) =>
      String(i)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    D5 = (i) => String(i + 1).padStart(2, "0"),
    b5 = ["数的故事", "运算之美", "图形天地", "度量时光", "规律探秘"],
    o5 =
      '<svg aria-hidden="true" viewBox="0 0 60 14"><path d="M0 7 46 6.5v1ZM50 7l4-4 4 4-4 4zM38 7Q35 1 27 2q4 5 11 5m5 0q-5 6-13 5 4-5 13-5"/></svg>',
    A5 = '<b aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></b>',
    d5 = "poem-garden-v1",
    r5 = (i) => Number.isInteger(i) && i >= 0 && i < 20;
  let l = {
      idx: 0,
      stars: [],
      correct: [],
      seen: [],
      sound: true,
      big: false,
      works: [],
      draft: null,
    },
    A = true;
  try {
    let i = JSON.parse(localStorage.getItem(d5));
    i &&
      r5(i.idx) &&
      ["stars", "correct", "seen"].every((e) => Array.isArray(i[e]) && i[e].every(r5)) &&
      Array.isArray(i.works) &&
      (l = i);
  } catch {
    A = false;
  }
  let r = l.idx,
    w = "",
    w5 = 0,
    i5,
    G = 0;
  const R = () => y[r];
  function h() {
    try {
      localStorage.setItem(d5, JSON.stringify(l));
      A = true;
      return true;
    } catch {
      A = false;
      return false;
    }
  }
  function E(i) {
    const e = getById("tip");
    clearTimeout(i5);
    e.parentElement !== (w ? v : document.body) && (w ? v : document.body).append(e);
    e.textContent = i;
    e.classList.add("show");
    i5 = setTimeout(() => e.classList.remove("show"), 2100);
  }
  const W = new Audio(),
    z = new Audio();
  let D = "",
    Q = 0;
  function C(i = "note") {
    l.sound && ((z.src = c5(i)), (z.volume = 0.51), z.play().catch(() => {}));
  }
  function t5() {
    getById("sound").innerHTML = d(l.sound ? "sound" : "quiet");
    getById("sound").setAttribute("aria-label", (getById("sound").title = l.sound ? "关闭声音" : "打开声音"));
    getById("sound").setAttribute("aria-pressed", l.sound);
  }
  function g5() {
    document.body.classList.toggle("large", l.big);
    getById("size").setAttribute("aria-pressed", l.big);
    getById("size").setAttribute("aria-label", (getById("size").title = l.big ? "恢复字号" : "放大字号"));
    getById("size").querySelector("sup").textContent = l.big ? "−" : "+";
  }
  function k5() {
    let i = -2;
    D === "p" && (i = M5[r].filter((e) => e <= W.currentTime).length - 1);
    getById("title").classList.toggle("lit", i === -1);
    document.querySelectorAll("#stanza span").forEach((e, n) => e.classList.toggle("lit", i === n));
  }
  function B() {
    for (let [i, e] of [
      ["play", "p"],
      ["talk", "m"],
    ]) {
      const n = D === e && !W.paused;
      let t = getById(i);
      const a =
        (n ? "暂停" : D === e ? "继续" : e === "p" ? "朗读" : "听") + (e === "p" ? "诗歌" : "数学讲解");
      t.innerHTML = e === "p" ? (n ? d("pause") : A5) + a : d(n ? "pause" : "sound");
      t.classList.toggle("on", n);
      t.setAttribute("aria-label", a);
      t.title = a;
    }
    k5();
  }
  function J() {
    Q++;
    W.onended = W.onerror = null;
    W.pause();
    D = "";
    B();
  }
  function s5(i) {
    if ((l.sound || ((l.sound = true), t5(), h()), z.pause(), D === i && !W.paused)) {
      W.pause();
      B();
      return;
    }
    i !== D && (J(), (D = i), (W.src = c5(i + r)));
    let e = ++Q;
    W.onended = () => {
      e === Q && J();
    };
    const n = () => {
      e === Q && (J(), E("没有播放成功，请再点一次。"));
    };
    W.onerror = n;
    W.play().catch(n);
    B();
  }
  W.ontimeupdate = k5;
  document.addEventListener("visibilitychange", () => {
    document.hidden && (z.pause(), W.pause(), B());
  });
  function W5() {
    let i = l.stars.includes(r);
    getById("ribbon").setAttribute("aria-pressed", i);
    getById("ribbon").setAttribute("aria-label", (getById("ribbon").title = i ? "取消收藏" : "收藏这首诗"));
  }
  function C5() {
    getById("test").innerHTML = (l.correct.includes(r) ? d("check") + "再练练" : "想一想") + d("next");
  }
  function h5(i, e = 0) {
    J();
    r = l.idx = (i + 20) % 20;
    l.seen.includes(r) || l.seen.push(r);
    const [n, t, a, u, , , , , g] = R();
    getById("painting").src = V(r);
    getById("painting").alt = g;
    getById("title").textContent = n;
    getById("math").textContent = u;
    r === 0 && (getById("math").innerHTML = u.replace("。", "。<br>"));
    getById("category").innerHTML = o5 + b5[r >> 2] + o5;
    getById("stanza").innerHTML = a
      .split("/")
      .map((j) => "<span>" + j + "</span>")
      .join("");
    getById("num").textContent = D5(r);
    getById("status").textContent = "第" + (r + 1) + "首，" + n;
    W5();
    C5();
    h();
    e &&
      (H.style.setProperty("--turn", e * 4 + "deg"),
      H.style.setProperty("--move", e * 9 + "px"),
      H.classList.remove("in"),
      H.offsetWidth,
      H.classList.add("in"),
      C("turn"));
  }
  function q5() {
    clearTimeout(i5);
    getById("tip").classList.remove("show");
    document.body.append(getById("tip"));
  }
  function X() {
    G++;
    q5();
    w = "";
    v.open && v.close ? v.close() : v.removeAttribute("open");
    v.innerHTML = "";
    document.body.classList.remove("lock", "old");
  }
  function K(i, e, n) {
    G++;
    J();
    q5();
    w = i;
    v.className = "dialog-" + i;
    v.innerHTML = `<div class="modal"><div class="bar"><h2 id="heading">${e}</h2>${O("close", d("close"), "round close", 'aria-label="关闭"')}</div>${n}</div>`;
    v.hasAttribute("open") ||
      (document.body.classList.add("lock"),
      v.showModal ? v.showModal() : (document.body.classList.add("old"), v.setAttribute("open", "")));
    v.scrollTop = 0;
  }
  function e5(i, e = null) {
    return O(
      e ? "show:" + e.id : "go:" + i,
      `<img loading="lazy" src="${V(i)}" alt=""><span><b>${q(e ? e.title : y[i][0])}</b><small>${q(
        e
          ? e.body.split(`
`)[0]
          : y[i][2].split("/")[0],
      )}</small></span>${e ? "" : i === r ? "<em>正在读</em>" : l.correct.includes(i) ? d("check") : l.stars.includes(i) ? d("heart") : ""}${d("next")}`,
      "item",
    );
  }
  const f5 = (i, e, n) =>
    '<div class="tabs">' +
    i.map((t, a) => O(n + ":" + a, t, "", 'aria-pressed="' + (a === e) + '"')).join("") +
    "</div>";
  function m5(i = 0) {
    w5 = i;
    const e = i ? (i - 1) * 4 : 0;
    K(
      "menu",
      "诗集目录",
      f5(["全部", ...b5], i, "group") +
        `<div class="info muted">翻阅 ${l.seen.length} / 20 首<span>答对 ${l.correct.length} / 20 题</span></div><div class="line"><i style="width:${l.seen.length * 5}%"></i></div>` +
        s(i ? 4 : 20, (n) => e5(e + n)),
    );
  }
  function U(i = 0) {
    let e = i ? l.works.map((n) => e5(n.art, n)).join("") : l.stars.map((n) => e5(n)).join("");
    i && l.draft && (e = O("resume", d("pen") + "继续写草稿", "plain") + e);
    e ||
      (e = `<div class="empty">${d(i ? "pen" : "heart")}<p>${i ? "你的第一首小诗，会写些什么呢？" : "点书页上的红色书签，收藏喜欢的诗。"}</p>${O(i ? "write" : "menu", i ? "开始写诗" : "去读诗", "solid")}</div>`);
    K(
      "mine",
      "我的诗集",
      f5(["收藏的诗 · " + l.stars.length, "我的作品 · " + l.works.length], i, "shelf") +
        e +
        '<p class="muted" style="margin-top:14px">' +
        (A ? "收藏和作品只保存在当前浏览器里。" : "当前无法存到浏览器，关闭页面前请保存诗笺图片。") +
        "</p>",
    );
  }
  let b = null,
    M = null,
    $ = "";
  const I5 = (i) => l.works.find((e) => e.id === i);
  function L5(i = null) {
    l.draft && (l.draft.id !== ((i == null ? undefined : i.id) || 0) || (!i && l.draft.topic !== r))
      ? K(
          "choice",
          "还有一首诗没写完",
          `<p class="confirm">草稿《${q(l.draft.title || "还没有题目")}》还在。换一首会替换当前草稿。</p><div class="row">${O("new:" + ((i == null ? undefined : i.id) || 0), "换一首", "plain")}${O("resume", "继续写草稿", "solid")}</div>`,
        )
      : N(l.draft || i);
  }
  function N(i) {
    b = {
      id: 0,
      title: "",
      author: "",
      body: "",
      art: r,
      topic: r,
      ...i,
    };
    const e = b,
      n = s(20, (t) =>
        O(
          "image:" + t,
          `<img loading="lazy" src="${V(t)}" alt="${y[t][0]}">`,
          "",
          'aria-pressed="' + (t === e.art) + '"',
        ),
      );
    K(
      "writepoem",
      e.id ? "修改小诗" : "我也来写一首",
      `<div class="topic"><b>《${y[e.topic][0]}》</b>${y[e.topic][7]}</div>
 <div class="inset"><label>诗题<input id="wt" maxlength="14" value="${q(e.title)}" placeholder="给小诗起个名"></label><label>笔名<input maxlength="10" id="wa" value="${q(e.author)}" placeholder="可以不填"></label></div>
 <label>诗句<textarea id="wb" rows="4" maxlength="144" placeholder="把你的发现写下来，回车换行。">${q(e.body)}</textarea></label>
 <div class="info muted"><span id="saved"></span><span id="wc"></span></div>
 <div class="row writebar">${O("preview", "预览诗笺", "plain")}${O("store", "存入诗集", "solid")}</div>
 <details><summary>更换插画 · <strong id="photoName">${y[e.art][0]}</strong></summary><div class="sheets">${n}</div></details>`,
    );
    for (let t of ["wt", "wa", "wb"]) getById(t).addEventListener("input", u5);
    getById("saved").textContent = A ? "本机自动保存草稿" : "本次打开期间保留草稿";
    getById("wc").textContent = e.body.length + " / 144";
  }
  function u5() {
    b.title = getById("wt").value;
    b.author = getById("wa").value;
    b.body = getById("wb").value;
    l.draft =
      b.title.trim() || b.author.trim() || b.body.trim()
        ? {
            ...b,
          }
        : null;
    getById("wc").textContent = b.body.length + " / 144";
    getById("saved").textContent = h()
      ? l.draft
        ? "草稿已保存"
        : "本机自动保存草稿"
      : "无法写入本机，请保存图片";
  }
  function v5(i) {
    if ((u5(), !b.body.trim())) {
      getById("wb").focus();
      E("先写一行诗吧。");
      return;
    }
    let e = {
      ...b,
      body: b.body.trim(),
      author: b.author.trim(),
      title: b.title.trim() || "无题",
    };
    i &&
      (e.id || (e.id = Date.now()),
      (l.works = [e, ...l.works.filter((n) => n.id !== e.id)]),
      (l.draft = null),
      h(),
      C("keep"));
    y5(e, !i);
  }
  function K5(i, e, n) {
    let t = [],
      a = "";
    for (let u of e) (a && i.measureText(a + u).width > n && (t.push(a), (a = "")), (a += u));
    t.push(a);
    return t;
  }
  async function y5(i, e) {
    M = i;
    $ = "";
    K(
      "card",
      e ? "诗笺预览" : "我的作品",
      `<p id="waiting" class="muted">正在装裱诗笺…</p><img id="cardout" alt="${q(i.title)} 诗笺" hidden>
 <div class="row">${O(e ? "resume" : "edit", d("pen") + (e ? "接着写" : "修改"), "plain")}${O("download", d("save") + "保存图片", "solid", 'id="dl" disabled')}${e ? O("publish", "存入诗集", "solid") : O("remove", "删除", "danger")}</div><p class="muted confirm" style="margin-bottom:0">${A ? (e ? "草稿已保存在本机。" : "已存入我的作品。") : "关闭前请保存图片。"}支持长按图片保存。</p>`,
    );
    const n = G,
      t = new Image();
    t.src = V(i.art);
    try {
      if ((await t.decode(), n !== G)) return;
      const a = document.createElement("canvas"),
        u = a.getContext("2d");
      a.width = 1080;
      const g = 'STKaiti, KaiTi, "Kaiti SC", "Songti SC", serif';
      u.font = "49px " + g;
      const j = i.body
        .split(
          `
`,
        )
        .map((T) => T.trim())
        .filter(Boolean)
        .flatMap((T) => K5(u, T, 875));
      a.height = Math.max(1410, 985 + j.length * 85);
      const P = a.height;
      u.fillStyle = "#fff9e9";
      u.fillRect(0, 0, 1080, P);
      u.drawImage(t, 0, 0, 1080, 612);
      const F = u.createLinearGradient(0, 481, 0, 615);
      F.addColorStop(0, "#fff9e900");
      F.addColorStop(1, "#fff9e9");
      u.fillStyle = F;
      u.fillRect(0, 470, 1080, 148);
      u.strokeStyle = "#bd995d";
      u.lineWidth = 3;
      u.strokeRect(32, 32, 1016, P - 64);
      u.fillStyle = "#174f44";
      u.textAlign = "center";
      u.font = "bold 68px " + g;
      u.fillText(i.title, 540, 714, 905);
      u.fillStyle = "#996331";
      u.font = "36px " + g;
      i.author && u.fillText(i.author, 540, 786, 860);
      u.font = "49px " + g;
      u.fillStyle = "#203d3e";
      j.forEach((T, S5) => u.fillText(T, 540, (i.author ? 908 : 856) + S5 * 85, 912));
      u.fillStyle = "#b98b48";
      u.fillRect(456, P - 115, 64, 2);
      u.fillRect(560, P - 115, 64, 2);
      u.translate(540, P - 114);
      u.rotate(Math.PI / 4);
      u.fillRect(-7, -7, 14, 14);
      $ = a.toDataURL("image/jpeg", 0.88);
      getById("cardout").src = $;
      getById("cardout").hidden = false;
      getById("waiting").hidden = true;
      getById("dl").disabled = false;
    } catch {
      if (n !== G) return;
      getById("waiting").innerHTML =
        "<strong>" +
        q(i.title) +
        "</strong><br>" +
        q(i.body).replaceAll(
          `
`,
          "<br>",
        ) +
        "<br><br>这个浏览器不能直接存图，可以截图保存。";
    }
  }
  function Z5() {
    if (!$) return;
    const i = document.createElement("a");
    i.download = M.title.replace(/[\\/:*?"<>|]/g, "") + ".jpg";
    i.href = $;
    v.append(i);
    i.click();
    i.remove();
  }
  let S = [],
    a5 = [],
    n5 = false,
    f = 0;
  const z5 = [
      "让小鸟飞走",
      "把花扎成一束",
      "两只一组",
      "切成两半",
      "再点亮三盏",
      "让两片叶子飘走",
      "逐排数灯笼",
      "轮流分橘子",
      "画两条半径",
      "标出顶点",
      "对比上下边",
      "转动正方形",
      "秒针走两圈",
      "把起点移到零",
      "铺上方格",
      "再叠一层",
      "沿虚线对折",
      "延长直线",
      "再打开一点",
      "两盏一组",
    ],
    c = "#19745f",
    I = "#cd5a38",
    x = "#eca939",
    p5 = "#c7d5c7",
    p = (i, e, n, t = x) => `<circle cx="${i}" cy="${e}" r="${n}" fill="${t}"/>`,
    m = (i, e = c, n = 3, t = "none") =>
      `<path d="${i}" stroke="${e}" stroke-width="${n}" fill="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,
    L = (i, e, n, t, a = c, u = 3) => m(`M${i} ${e}L${n} ${t}`, a, u),
    Z = (i, e, n, t = c) =>
      `<text x="${i}" y="${e}" text-anchor="middle" fill="${t}" font-size="14" font-weight="bold">${n}</text>`,
    k = (i, e, n, t = 0) => `<g transform="translate(${i} ${e}) rotate(${t})">${n}</g>`,
    O5 =
      m("M-15 -6Q-7 0 4 -4C2-16 20-16 17-5Q13 12 -1 10Q-14 8 -15 -6Z", "#b87822", 1.2, "#ffc744") +
      p(12, -8, 1.6, "#4d3d32") +
      m("M17-5l6 1-6 2Z", I, 1, I);
  function _(i) {
    return L(0, -13, 0, 14, "#996335", 3) + p(0, 0, 11, i) + L(-2, 12, -2, 17, i, 2) + L(2, 12, 2, 17, i, 2);
  }
  const J5 = p(0, 0, 10, "#f2a52d") + m("M0-9Q-6-17-10-10Z", c, 2, c);
  function P5(i, e) {
    let n = "",
      t = e > 0;
    switch (i) {
      case 0:
        n =
          m("M72 66H268L249 93H95Z", "#ab6f3b", 2, "#eab370") +
          m("M55 98q12-5 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0", "#669aa3", 2) +
          s(3, (a) =>
            k(119 + a * 50 + (t ? 40 : 0), t ? 14 + 7 * a : 53, t ? m("M-14-5Q-6-6 0 3Q7-6 16-5", I) : O5),
          );
        break;
      case 1:
        n =
          s(5, (a) => {
            let u = 60 + a * 55 + (t ? (2 - a) * 28 : 0),
              g = 30 + (t ? Math.abs(2 - a) * 9 : 0);
            return (
              L(u, g, t ? 170 : u, 97) +
              s(6, (j) => p(u + 9 * Math.cos(j * 1.047), g + 9 * Math.sin(j * 1.047), 7, I)) +
              p(u, g, 7)
            );
          }) + (t ? L(155, 79, 185, 79, x, 7) : "");
        break;
      case 2:
        n =
          s(7, (a) => k(33 + a * 45 + (t ? Math.floor(a / 2) * 9 - 14 : 0), 51, O5)) +
          (t ? s(3, (a) => m("M" + (4 + 99 * a) + " 75v7h80v-7")) : "");
        break;
      case 3:
        n =
          p(170, 55, 46, "#ecb860") +
          s(8, (a) =>
            p(170 + 29 * Math.cos((a * Math.PI) / 4), 55 + 29 * Math.sin((a * Math.PI) / 4), 3, "#ca762f"),
          ) +
          (t ? m("M170 9A46 46 0 0 0 170 101Z", c, 2, "#7cae77") + L(170, 8, 170, 102, "#fff", 3) : "");
        break;
      case 4:
        n = L(44, 32, 296, 32, "#925828", 2) + s(5, (a) => k(70 + 50 * a, 49, _(a < 2 || t ? I : p5)));
        break;
      case 5:
        n =
          m("M30 60Q170 20 300 41", "#976341", 5) +
          s(6, (a) =>
            k(
              58 + 44 * a,
              t && a > 3 ? 90 : 42 - a * 3,
              m("M-12-16Q12-13 1 10Q-22 7-12-16Z", I, 1, "#df7145"),
              t && a > 3 ? 82 : -13,
            ),
          );
        break;
      case 6:
        n =
          s(3, (a) => s(4, (u) => k(97 + 48 * u, 19 + a * 34, _(t && a >= e ? p5 : I)))) +
          (t ? Z(266, 62, e + " 排") : "");
        break;
      case 7:
        n =
          m("M40 64l10 33h84l10-33M194 64l10 33h84l10-33", "#966638") +
          s(8, (a) =>
            k(a < e * 2 ? 54 + 154 * (a % 2) + Math.floor(a / 2) * 25 : 50 + a * 34, a < e * 2 ? 79 : 27, J5),
          );
        break;
      case 8:
        n =
          p(170, 55, 48, c) +
          p(170, 55, 45, "#fffbed") +
          p(170, 55, 4, I) +
          (t ? L(170, 55, 170, 8, I) + L(170, 55, 217, 55, x) : "");
        break;
      case 9:
        n =
          m("M94 93L167 13L245 93Z", c, 3, "#ffe9ad") +
          (t ? p(94, 93, 6, I) + p(167, 13, 6, I) + p(245, 93, 6, I) : "");
        break;
      case 10:
        n =
          m("M71 30H269V89H71Z") +
          Z(170, 20, "8 分米") +
          Z(170, 105, "？") +
          (t ? L(71, 30, 269, 30, I, 5) + L(71, 89, 269, 89, I, 5) : "");
        break;
      case 11:
        n = k(170, 55, m("M-34 -34H34V34H-34Z", c, 3, "#c7dfb2") + p(34, 34, 4, I), t ? 45 : 0);
        break;
      case 12:
        n =
          p(137, 55, 48, c) +
          p(137, 55, 45, "#fffbed") +
          s(12, (a) => k(137, 55, L(0, -39, 0, -42, c, 2), 30 * a)) +
          L(137, 54, 137, 18, I) +
          p(137, 55, 4, I) +
          Z(243, 60, "走了 " + e + " 圈");
        break;
      case 13:
        n =
          L(22, 62, 318, 62) +
          s(11, (a) => L(30 + a * 28, 62, 30 + a * 28, 74) + Z(30 + a * 28, 93, a)) +
          k(
            30 + (t ? 0 : 56),
            38,
            m("M0-9H179L196 0L179 9H0Z", "#a4612a", 2, "#f8c25d") + m("M177-8V9", "#99642d"),
          );
        break;
      case 14:
        n =
          m("M106 7h128v96H106Z", c, 2, "#9fcc9d") +
          (t
            ? s(3, (a) => L(138 + 32 * a, 7, 138 + 32 * a, 103, "#fff", 2)) +
              s(2, (a) => L(106, 39 + 32 * a, 234, 39 + 32 * a, "#fff", 2))
            : "");
        break;
      case 15:
        n = s(t ? 2 : 1, (a) =>
          s(4, (u) =>
            k(
              170 + ((u % 2) - Math.floor(u / 2)) * 26,
              30 + Math.floor(u / 2) * 13 + (u % 2) * 13 - a * 22,
              m("M0 26L26 13V35L0 48Z", "#fff", 1.2, "#397b73") +
                m("M0 26L-26 13V35L0 48Z", "#fff", 1.2, "#7fac94") +
                m("M0 0l26 13L0 26l-26-13Z", "#fff", 1.2, "#b9d6a6"),
            ),
          ),
        );
        break;
      case 16: {
        const a =
          m("M0 0C-102-102-92 17-41 0C-82 42-14 63 0 0Z", c, 2, "#eda64c") +
          p(-39, -17, 8, c) +
          p(-28, 17, 6, I);
        n =
          k(170, 54, a + (t ? "" : '<g transform="scale(-1 1)">' + a + "</g>")) +
          s(12, (u) => L(170, 2 + 9 * u, 170, 6 + 9 * u));
        break;
      }
      case 17:
        n =
          s(2, (a) => L(t ? 12 : 88, 33 + a * 46, t ? 328 : 252, 33 + a * 46, c, 4)) +
          L(170, 33, 170, 79, I, 2);
        break;
      case 18:
        n =
          s(10, (a) => k(170, 95, L(0, 0, 0, -83, a === 0 || a === 9 ? I : x, 4), (a - 4.5) * (t ? 16 : 5))) +
          p(170, 95, 5, c);
        break;
      case 19:
        n =
          s(6, (a) => k(34 + 45 * a, 47, _(a % 2 ? x : I))) +
          Z(309, 53, "？") +
          (t ? s(3, (a) => m("M" + (14 + 90 * a) + " 76v6h82v-6")) : "");
    }
    return '<svg aria-hidden="true" viewBox="0 0 340 110">' + n + "</svg>";
  }
  function j5() {
    let i =
      {
        6: 3,
        7: 4,
        12: 2,
      }[r] || 1;
    if (
      ((getById("demo").innerHTML =
        P5(r, f) +
        '<div class="row">' +
        O("demo", (f === i ? "重新演示" : z5[r]) + (i > 1 && f < i ? " · " + f + "/" + i : ""), "chip") +
        "</div>"),
      r === 12 && f > 0)
    ) {
      const e = getById("demo").querySelector("svg>path:last-of-type");
      e.animate &&
        !matchMedia("(prefers-reduced-motion:reduce)").matches &&
        ((e.style.transformOrigin = "137px 55px"),
        e.animate(
          [
            {
              transform: "rotate(0deg)",
            },
            {
              transform: "rotate(360deg)",
            },
          ],
          {
            duration: 800,
          },
        ));
    }
  }
  function T5() {
    const i = R();
    S = i[5].split("/").map((e, n) => ({
      s: e,
      j: n,
    }));
    for (let e = 2; e; e--) {
      let n = Math.floor(Math.random() * (e + 1));
      [S[e], S[n]] = [S[n], S[e]];
    }
    n5 = false;
    f = 0;
    a5 = [];
    K(
      "quiz",
      "想一想 · " + i[0],
      `<h3 class="quizq">${i[4]}</h3><div class="demo" id="demo"></div><div class="answer">${S.map(
        ({ s: e }, n) => O("answer:" + n, e),
      ).join(
        "",
      )}</div><p id="feed" role="status" class="feedback">可以先试试图中的演示，再选答案。</p><div class="row" id="done" hidden>${O("close", "回到诗页", "plain")}${O("next", "读下一首" + d("next"), "solid")}</div>`,
    );
    j5();
  }
  function H5(i) {
    if (n5 || a5.includes(i)) return;
    const e = v.querySelectorAll(".answer button");
    if (((e[i].disabled = true), S[i].j !== 0)) {
      a5.push(i);
      e[i].classList.add("bad");
      getById("feed").textContent = "再想想。" + R()[3];
      C("again");
      return;
    }
    n5 = true;
    l.correct.includes(r) || (l.correct.push(r), h(), C5());
    e.forEach((n) => (n.disabled = true));
    e[i].classList.add("good");
    getById("feed").textContent = "答对了！" + R()[6];
    getById("feed").classList.add("ok");
    getById("done").hidden = false;
    C("win");
  }
  function l5(i) {
    var a;
    const [e, n] = i.split(":"),
      t = Number(n);
    switch (e) {
      case "prev":
      case "next":
      case "random":
      case "go": {
        w && X();
        let u =
          e === "go"
            ? t
            : e === "prev"
              ? r - 1
              : e === "next"
                ? r + 1
                : r + 1 + Math.floor(Math.random() * 19);
        h5(u, e === "prev" ? -1 : 1);
        break;
      }
      case "size":
        l.big = !l.big;
        g5();
        h();
        C();
        break;
      case "sound":
        l.sound = !l.sound;
        h();
        t5();
        z.pause();
        J();
        C();
        E(l.sound ? "声音已开启" : "声音已关闭");
        break;
      case "read":
        s5("p");
        break;
      case "talk":
        s5("m");
        break;
      case "star": {
        const u = l.stars.includes(r);
        u ? (l.stars = l.stars.filter((g) => g !== r)) : l.stars.unshift(r);
        h();
        W5();
        C(u ? "note" : "keep");
        E(u ? "已取消收藏" : A ? "已收藏到「我的诗集」" : "已收藏，关闭网页后可能丢失");
        break;
      }
      case "menu":
        m5();
        C();
        break;
      case "group":
        m5(t);
        break;
      case "mine":
        U();
        C();
        break;
      case "shelf":
        U(t);
        break;
      case "close":
        X();
        break;
      case "quiz":
        T5();
        C();
        break;
      case "demo":
        f =
          (f + 1) %
          (({
            6: 3,
            7: 4,
            12: 2,
          }[r] || 1) +
            1);
        j5();
        C();
        break;
      case "answer":
        H5(t);
        break;
      case "write":
        L5();
        C();
        break;
      case "new":
        l.draft = null;
        h();
        N(I5(t) || null);
        break;
      case "resume":
        N(l.draft);
        break;
      case "edit":
        L5(M);
        break;
      case "image": {
        b.art = t;
        v.querySelectorAll(".sheets button").forEach((u, g) => u.setAttribute("aria-pressed", g === t));
        getById("photoName").textContent = y[t][0];
        u5();
        break;
      }
      case "store":
      case "preview":
        v5(e === "store");
        break;
      case "publish":
        N(l.draft);
        v5(true);
        break;
      case "show":
        y5(I5(t), false);
        break;
      case "download":
        Z5();
        break;
      case "remove":
        K(
          "confirming",
          "删除作品",
          `<p class="confirm">确认删除《${q(M.title)}》吗？删除后无法恢复。</p><div class="row">${O("show:" + M.id, "保留", "plain")}${O("delete", "确认删除", "danger")}</div>`,
        );
        break;
      case "delete":
        l.works = l.works.filter((u) => u.id !== M.id);
        ((a = l.draft) == null ? undefined : a.id) === M.id && (l.draft = null);
        h();
        U(1);
        E("已删除");
        break;
    }
  }
  document.querySelectorAll("[data-icon]").forEach((i) => (i.outerHTML = d(i.dataset.icon)));
  document.addEventListener("click", (i) => {
    const e = i.target.closest("button[data-act]");
    e && !e.disabled && l5(e.dataset.act);
  });
  v.addEventListener("cancel", (i) => {
    i.preventDefault();
    X();
  });
  v.addEventListener("click", (i) => {
    if (i.target === v) {
      let e = v.getBoundingClientRect();
      (i.clientX < e.left || i.clientX > e.right || i.clientY < e.top || i.clientY > e.bottom) && X();
    }
  });
  document.addEventListener("keydown", (i) => {
    if (w) {
      i.key === "Escape" && (i.preventDefault(), X());
      return;
    }
    (i.key === "ArrowRight" || i.key === "ArrowLeft") &&
      (i.preventDefault(), l5(i.key === "ArrowRight" ? "next" : "prev"));
  });
  let Y = null;
  getById("book").addEventListener("pointerdown", (i) => {
    i.isPrimary && i.button === 0 && !i.target.closest("button") && (Y = [i.pointerId, i.clientX, i.clientY]);
  });
  document.addEventListener("pointerup", (i) => {
    if (!Y || Y[0] !== i.pointerId) return;
    let e = i.clientX - Y[1],
      n = i.clientY - Y[2];
    Y = null;
    !w && Math.abs(e) > 55 && Math.abs(e) > 1.5 * Math.abs(n) && l5(e < 0 ? "next" : "prev");
  });
  document.addEventListener("pointercancel", () => (Y = null));
  t5();
  g5();
  h5(r);
})();
