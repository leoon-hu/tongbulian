(() => {
  const C = [
      [
        "明",
        "míng",
        "明亮",
        "日月肩并肩，照得天地亮。",
        "左边是太阳，右边是月亮。",
        "“日”和“月”左右相依，合起来表示光亮。",
        "朋晴阳",
        [0, 1],
        "横",
      ],
      [
        "林",
        "lín",
        "树林",
        "两棵树，排排站。",
        "一棵树可以用“木”来表示。",
        "两个“木”左右并排，树多的地方就是树林。",
        "树村森",
        [2, 2],
        "横",
      ],
      [
        "炎",
        "yán",
        "炎热",
        "火上加火，热得冒汗。",
        "想想夏天特别热时用的词。",
        "两个“火”上下叠在一起，形容天气很热。",
        "灯灿秋",
        [3, 3],
        "竖",
      ],
      [
        "鸣",
        "míng",
        "鸟鸣",
        "小鸟张口唱起歌。",
        "左边是“口”，右边是小鸟。",
        "“口”和“鸟”左右相拼，表示鸟叫。",
        "鸡听唱",
        [4, 5],
        "横",
      ],
      [
        "众",
        "zhòng",
        "观众",
        "一人带两人，大家聚一堂。",
        "一共三个人，上面一个，下面两个。",
        "三个“人”搭成三角形，有许多人在一起的意思。",
        "从坐队",
        [10, 10, 10],
        "品",
      ],
      [
        "休",
        "xiū",
        "休息",
        "人靠树旁歇一歇。",
        "人站在左边，要变成单人旁。",
        "“人”写成“亻”，靠在“木”旁，表示歇一歇。",
        "体村闲",
        [10, 2],
        "横",
      ],
      [
        "泪",
        "lèi",
        "眼泪",
        "眼睛旁边三滴水。",
        "眼睛可以用哪个字来表示？",
        "三点水“氵”在左，“目”在右，指从眼睛里流出的水。",
        "河睛相",
        [7, 6],
        "横",
      ],
      [
        "鲜",
        "xiān",
        "鲜美",
        "鱼羊相伴味道美。",
        "“鱼”在左边，“羊”在右边。",
        "“鱼”和“羊”左右组成一个字，可以形容食物味道好。",
        "群详洋",
        [8, 9],
        "横",
      ],
      [
        "秋",
        "qiū",
        "秋天",
        "禾苗旁边一团火。",
        "庄稼成熟时，正是什么季节？",
        "左边“禾”，右边“火”，合起来是收获的季节。",
        "秒种和",
        [12, 3],
        "横",
      ],
      [
        "思",
        "sī",
        "思念",
        "心上有块田，常把家乡念。",
        "田在上面，心在下面。",
        "“田”下有“心”，可以表示想念。",
        "想念恩",
        [13, 14],
        "竖",
      ],
      [
        "男",
        "nán",
        "男孩",
        "上面一块田，下面出了力。",
        "上面是农田，下面代表力气。",
        "“田”在上，“力”在下，合起来是男孩的“男”。",
        "田界奋",
        [13, 15],
        "竖",
      ],
      [
        "森",
        "sēn",
        "森林",
        "三棵大树品字排。",
        "一棵在上，两棵在下。",
        "三个“木”像“品”一样排列，能让人想到茂密的树林。",
        "林树木",
        [2, 2, 2],
        "品",
      ],
      [
        "尖",
        "jiān",
        "笔尖",
        "上面小，下面大。",
        "看看铅笔最细的那一头。",
        "上面的“小”去掉钩，下面是“大”，形状上细下粗。",
        "尘光夹",
      ],
      [
        "尘",
        "chén",
        "灰尘",
        "小土一粒，随风飞起。",
        "小小的土粒，落在桌子上要擦掉。",
        "上面是没有钩的“小”，下面是“土”，合起来指细小的土粒。",
        "沙尖地",
      ],
      [
        "坐",
        "zuò",
        "坐下",
        "两个人，土上蹲。",
        "中间的一竖把两个人隔开。",
        "两个“人”分坐在“土”的竖画两边。",
        "座众从",
      ],
      [
        "全",
        "quán",
        "全部",
        "一人头下藏个王。",
        "下半部分有三横一竖。",
        "人字头下写个“王”，表示完整，没有缺少。",
        "金会今",
      ],
      [
        "雷",
        "léi",
        "雷声",
        "雨落田头，轰隆隆。",
        "上面是雨字头，下面藏着一块田。",
        "“雨”盖在“田”上，打雷时会听到轰隆隆的声音。",
        "雪电霜",
      ],
      [
        "碧",
        "bì",
        "碧绿",
        "王和白，并肩坐石头。",
        "上面两个部件，下面一个“石”。",
        "上面“王”和“白”左右并排，下面写“石”，可以形容青绿色。",
        "岩白翠",
      ],
      [
        "闷",
        "mèn",
        "烦闷",
        "一颗心，关门里。",
        "心情不舒畅时，会觉得烦什么？",
        "“门”里放一颗“心”，在“烦闷”里读 mèn。",
        "问闪闻",
      ],
      [
        "胖",
        "pàng",
        "胖乎乎",
        "月在左，半在右，合起来和瘦相反。",
        "“月”在左，“半”在右。",
        "把“月”和“半”左右摆好，合成形容身体丰满的字。",
        "伴朋胜",
      ],
      [
        "告",
        "gào",
        "告诉",
        "一口咬掉牛尾巴。",
        "把“牛”最后一竖露在下面的部分藏起来。",
        "“牛”下方伸出的竖尾去掉，再在下边加上“口”。",
        "先靠牛",
      ],
      [
        "拿",
        "ná",
        "拿起",
        "合起手，抓东西。",
        "上面是“合”，下面是“手”。",
        "把“合”放在“手”上面，意思是用手取东西。",
        "拾握拍",
      ],
      [
        "闯",
        "chuǎng",
        "闯关",
        "一匹马，进门来。",
        "把马放进门字框里。",
        "门字框里是一匹“马”，游戏里常说一关一关往前闯。",
        "问闻闪",
      ],
      [
        "器",
        "qì",
        "乐器",
        "四张口，围小狗。",
        "小狗也叫犬。上下各放两个“口”。",
        "中间是“犬”，上下各有两个“口”，合成乐器的“器”。",
        "哭品回",
      ],
      [
        "本",
        "běn",
        "课本",
        "木字下边加短横。",
        "小横写在树根的位置。",
        "“木”的下部加一短横，标出根在树的下方。",
        "未末术",
      ],
      [
        "玉",
        "yù",
        "玉石",
        "王字添一点，藏在右下边。",
        "是一种漂亮的石头。",
        "在“王”的右下部加一点，就是玉石的“玉”。",
        "主五生",
      ],
      [
        "白",
        "bái",
        "白云",
        "日字头上添一撇。",
        "云朵、棉花常常是什么颜色？",
        "把短撇加在“日”的上面，变成表示颜色的字。",
        "百自目",
      ],
      [
        "灭",
        "miè",
        "消灭",
        "火字头上压一横。",
        "火苗被盖住，不再燃烧。",
        "“火”上加一横，表示火熄了。",
        "灰灾炎",
      ],
      [
        "晶",
        "jīng",
        "水晶",
        "三个日，叠成品。",
        "像三颗亮晶晶的小太阳。",
        "上面一个“日”，下面两个“日”，合成“晶”。",
        "品昌星",
      ],
      [
        "天",
        "tiān",
        "天空",
        "大字顶上添一横。",
        "抬起头，就能看见它。",
        "在“大”的上方添一横，合成天空的“天”。",
        "夫太犬",
      ],
      [
        "日",
        "rì",
        "日出",
        "目字里面少一横。",
        "想一想表示太阳的字。",
        "“目”里面有两横，拿走一横，剩下“日”。",
        "口白月",
      ],
      [
        "人",
        "rén",
        "人民",
        "大字去掉一横。",
        "一撇一捺，像两条腿。",
        "“大”去掉上面的一横，只剩撇和捺。",
        "八入个",
      ],
      [
        "口",
        "kǒu",
        "门口",
        "田字里面搬走十。",
        "田地四周的围栏还留着。",
        "“田”去掉里面的“十”，留下方方的“口”。",
        "日中山",
      ],
      [
        "禾",
        "hé",
        "禾苗",
        "香字下面的日走了。",
        "田地里种着绿油油的庄稼。",
        "“香”上面是“禾”，下面是“日”，去掉下半部分便找到了。",
        "木米草",
      ],
      [
        "云",
        "yún",
        "白云",
        "运字丢掉走之底。",
        "它轻轻飘在天上。",
        "去掉“运”的走之“辶”，剩下的部件就是“云”。",
        "元去会",
      ],
      [
        "才",
        "cái",
        "才华",
        "材字左边的木搬家了。",
        "剩下的三笔是横、竖钩、撇。",
        "“材”去掉木字旁，留下“才”。",
        "寸木牙",
      ],
      [
        "好",
        "hǎo",
        "美好",
        "女和子，左右坐，人人都夸真不错。",
        "先选“女”，再找一个表示孩子的字。",
        "左边女字旁，右边一个“子”，合起来就是“好”。",
        "女子马也",
        "横",
      ],
      [
        "苗",
        "miáo",
        "幼苗",
        "田里冒出小草头。",
        "上面是草字头，下面是一块农田。",
        "“艹”在“田”上，能让人想到刚长出来的小植物。",
        "艹田日木",
        "竖",
      ],
      [
        "问",
        "wèn",
        "问路",
        "门里一张口，有事说出口。",
        "先放门字框，再放嘴巴。",
        "门字框里加一个“口”，组成问路的“问”。",
        "门口日人",
        "围",
      ],
      [
        "灯",
        "dēng",
        "灯光",
        "火苗旁边站个丁。",
        "左边是火字旁，右边像钉子。",
        "把“火”和“丁”左右摆好，就能点亮一盏灯。",
        "火丁可十",
        "横",
      ],
      [
        "安",
        "ān",
        "平安",
        "女子住在宝盖下。",
        "先找屋顶，再找屋里的人。",
        "宝盖头“宀”下面写个“女”，合成平安的“安”。",
        "宀女儿子",
        "竖",
      ],
      [
        "园",
        "yuán",
        "公园",
        "元字走进大方框。",
        "先选外面的国字框，再选“元”。",
        "国字框“囗”里有个“元”，合起来是花园的“园”。",
        "囗元玉儿",
        "围",
      ],
      [
        "清",
        "qīng",
        "清水",
        "青字遇水，河底看得见。",
        "先选三点水，再找表示颜色的“青”。",
        "三点水加“青”，表示水纯净透明。",
        "氵青忄日",
        "横",
      ],
      [
        "情",
        "qíng",
        "心情",
        "青字有颗竖着的心。",
        "左边要找竖心旁。",
        "竖心旁“忄”加“青”，合起来是感情的“情”。",
        "忄青氵目",
        "横",
      ],
      [
        "晴",
        "qíng",
        "晴天",
        "太阳出来，青天无云。",
        "太阳用“日”表示，右边是“青”。",
        "日字旁加“青”，表示天空少云或无云。",
        "日青月目",
        "横",
      ],
      [
        "请",
        "qǐng",
        "请坐",
        "青字开口讲礼貌。",
        "说话要用言字旁。",
        "言字旁“讠”加“青”，请人帮忙时可以用这个礼貌用语。",
        "讠青氵忄",
        "横",
      ],
      [
        "睛",
        "jīng",
        "眼睛",
        "青字旁边有只眼。",
        "表示眼睛的部件是目字旁。",
        "目字旁加“青”，合起来是眼睛的“睛”。",
        "目青日月",
        "横",
      ],
      [
        "铃",
        "líng",
        "铃铛",
        "金字旁边下命令。",
        "先找金字旁，再找“令”。",
        "金字旁“钅”加“令”，合起来就是铃铛的“铃”。",
        "钅令今讠",
        "横",
      ],
    ],
    y = [
      "./art/d10bcde47f.webp",
      "./art/abb9729bb2.webp",
      "./art/f956bef2cb.webp",
      "./art/120c9e13bb.webp",
      "./art/cf31d39caf.webp",
      "./art/895a172582.webp",
      "./art/d13976aebb.webp",
      "./art/e96e524668.webp",
      "./art/709ed8d14e.webp",
      "./art/9bcf270a0a.webp",
      "./art/3971d540cf.webp",
      "./art/3a6c10579e.webp",
      "./art/62504a755c.webp",
      "./art/9a8b2c83cb.webp",
      "./art/313ccd6ff7.webp",
      null,
      "./art/7524429d77.webp",
      "./art/e9c89db2f9.webp",
      "./art/0ffb5d8d71.webp",
      "./art/9068861779.webp",
    ],
    ii = [
      "./audio/r01.mp3",
      "./audio/r02.mp3",
      "./audio/r03.mp3",
      "./audio/r04.mp3",
      "./audio/r05.mp3",
      "./audio/r06.mp3",
      "./audio/r07.mp3",
      "./audio/r08.mp3",
      "./audio/r09.mp3",
      "./audio/r10.mp3",
      "./audio/r11.mp3",
      "./audio/r12.mp3",
      "./audio/r13.mp3",
      "./audio/r14.mp3",
      "./audio/r15.mp3",
      "./audio/r16.mp3",
      "./audio/r17.mp3",
      "./audio/r18.mp3",
      "./audio/r19.mp3",
      "./audio/r20.mp3",
      "./audio/r21.mp3",
      "./audio/r22.mp3",
      "./audio/r23.mp3",
      "./audio/r24.mp3",
      "./audio/r25.mp3",
      "./audio/r26.mp3",
      "./audio/r27.mp3",
      "./audio/r28.mp3",
      "./audio/r29.mp3",
      "./audio/r30.mp3",
      "./audio/r31.mp3",
      "./audio/r32.mp3",
      "./audio/r33.mp3",
      "./audio/r34.mp3",
      "./audio/r35.mp3",
      "./audio/r36.mp3",
      "./audio/r37.mp3",
      "./audio/r38.mp3",
      "./audio/r39.mp3",
      "./audio/r40.mp3",
      "./audio/r41.mp3",
      "./audio/r42.mp3",
      "./audio/r43.mp3",
      "./audio/r44.mp3",
      "./audio/r45.mp3",
      "./audio/r46.mp3",
      "./audio/r47.mp3",
      "./audio/r48.mp3",
    ],
    ni = {
      tap: "./audio/fx/tap.mp3",
      star: "./audio/fx/star.mp3",
      sail: "./audio/fx/sail.mp3",
      retry: "./audio/fx/retry.mp3",
      crown: "./audio/fx/crown.mp3",
      shore: "./audio/fx/shore.mp3",
    },
    select = (i) => document.querySelector(i),
    W = select("main"),
    ei = select("header"),
    L = select("dialog"),
    D = select("#note"),
    F = {
      star: '<path fill="#ffcb25" stroke="#ee8c14" d="M10.6 3a1.55 1.55 0 0 1 2.8 0l2.1 4.55 5.1.65a1.55 1.55 0 0 1 .9 2.65l-3.8 3.6.95 5.1a1.55 1.55 0 0 1-2.3 1.58L12 18.65l-4.35 2.48a1.55 1.55 0 0 1-2.3-1.58l.95-5.1-3.8-3.6a1.55 1.55 0 0 1 .9-2.65l5.1-.65Z"/><path stroke="white" d="m11 8 1-2"/>',
      volume:
        '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
      silent: '<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
      fs: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
      shrink: '<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4.2 2.5Q12 12.6 12 14m0 3v.1"/>',
      back: '<path d="m14 5-7 7 7 7"/>',
      next: '<path d="m10 5 7 7-7 7"/>',
      close: '<path d="m6 6 12 12m0-12L6 18"/>',
      ok: '<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',
      book: '<g transform="rotate(-10 12 12)" stroke="#9450d5"><rect x="4" y="2" width="16" height="20" rx="3" fill="#bb83ff"/><path d="M20 18H7a2 2 0 0 0 0 4h13Z" fill="#fff"/><path fill="#ffeb85" stroke="#fff4bd" d="m12 5 1.1 2.7 3 .2-2.2 2 .6 3L12 11.3l-2.5 1.6.6-3-2.2-2 3-.2Z"/></g>',
      pencil:
        '<g transform="rotate(9 12 12)" stroke="#dc782a"><rect width="15" height="19" x="4" y="3" rx="3" fill="#ffbb3c"/><path stroke="#fff" d="M8 8h6m-6 4h4"/><path d="m11 20 1-5 7-8 4 3-8 9Z" fill="#ff796a" stroke="#b65139"/></g>',
      trophy:
        '<path d="M6 6H2q1 8 6 7m10-7h4q-1 8-6 7M12 15v5m-4 1h8" stroke="#df8622"/><path fill="#ffce29" stroke="#df8622" d="M5 3h14q0 13-7 13T5 3Z"/><path d="M8 6q0 3 1 4" stroke="white"/>',
      loop: '<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
      flag: '<path d="M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0"/>',
    };
  function m(i) {
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${F[i]}</svg>`;
  }
  function k(i, n = "") {
    return `<img class="${n}" alt="" src="${y[i]}" draggable="false">`;
  }
  function t(i, n, e = "", o = "", l = "") {
    return `<button type="button" class="${e}" data-do="${i}" ${o ? `aria-label="${o}" title="${o}"` : ""} ${l}>${n}</button>`;
  }
  function j(i, n, e) {
    return t(i, m(n), "circle", e);
  }
  Object.assign(F, {
    lamp: '<g stroke="#f09824" stroke-width="1.2"><path d="M12 1v21m-2-1v2m4-2v2M9 4h6" stroke-width="2.1"/><ellipse cx="12" cy="11" rx="10" ry="7.7" fill="#fc4b36"/><ellipse cx="12" cy="11" rx="5" ry="7.7" fill="#ff7728"/><path d="M12 5v12M8 3h8M8 19h8" stroke="#ffdd72" stroke-width="2.2"/></g>',
    map: '<path d="m2 6 7-3 7 3 6-3v15l-6 3-7-3-7 3Z" fill="#fcdf9e" stroke="#d47e22" stroke-width="1.5"/><path stroke-width="1.4" stroke="#d89648" d="M9 3v15M16 6v15"/><path d="M13 16q-8-7-5-11c2-4 8-4 10 0q3 4-5 11" stroke="#c64b2d" stroke-width="1.2" fill="#ff6c3d"/><circle cx="13" cy="7" r="2.3" fill="white" stroke="none"/>',
    duel: '<path fill="#5bc1eb" stroke="#3382bc" stroke-width="1.2" d="M2 4h5l14 15-3 3L3 8Z"/><path d="m21 14-8 8" stroke="#e48b32" stroke-width="2.4"/><path fill="#ff7451" stroke="#e95839" stroke-width="1.2" d="M22 4h-5L3 19l3 3L21 8Z"/><path d="m3 14 8 8" stroke="#ffb833" stroke-width="2.4"/>',
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    skip: '<path d="M3 6v12l9-6Zm12 0v12l7-6Z" fill="currentColor" stroke-width="1.5"/>',
  });
  const G = "tbl.lantern.v1",
    v = (i) =>
      Array.from(
        {
          length: i,
        },
        (n, e) => e,
      ),
    $ = (i) => {
      const n = [...i];
      for (let e = n.length - 1; e; e--) {
        const o = Math.floor(Math.random() * (e + 1));
        [n[e], n[o]] = [n[o], n[e]];
      }
      return n;
    },
    B = ["月下初遇", "画中藏字", "灯下寻字", "巧猜谜语", "添笔变字", "减笔寻字", "部件拼拼", "偏旁魔法"],
    Q = ["看图猜字", "巧猜字谜", "汉字变身", "拼字挑战"],
    N = (i) => Math.floor(i / 12),
    Z = (i) => v(6).filter((n) => a.got.includes(i * 6 + n)).length,
    R = () => ({
      got: [],
      miss: [],
      sound: true,
      cur: 0,
      first: [],
    });
  let a = R(),
    H = false,
    E;
  try {
    const i = JSON.parse(localStorage.getItem(G));
    i && Array.isArray(i.got) && Array.isArray(i.miss) && Array.isArray(i.first) && C[i.cur] && (a = i);
  } catch {}
  function S(i) {
    clearTimeout(E);
    D.textContent = i;
    D.classList.add("show");
    E = setTimeout(() => D.classList.remove("show"), 2e3);
  }
  function q() {
    try {
      localStorage.setItem(G, JSON.stringify(a));
    } catch {
      H || ((H = true), S("本机限制了存储，进度仅在本页打开时保留"));
    }
  }
  const h = new Audio(),
    w = new Audio();
  function d(i) {
    a.sound && ((w.src = ni[i]), (w.volume = 0.42), w.play().catch(() => {}));
  }
  function b() {
    var i;
    h.pause();
    (i = select(".speaking")) == null || i.classList.remove("speaking");
  }
  function oi() {
    const i = select('[data-do="say"]');
    if (!h.paused) {
      b();
      return;
    }
    h.src = ii[s.id];
    i.classList.add("speaking");
    h.onended = () => i.classList.remove("speaking");
    h.play().catch((n) => {
      i.classList.remove("speaking");
      n.name !== "AbortError" && S("点读暂时不可用，请看谜面文字");
    });
  }
  function O() {
    const i = document.fullscreenEnabled;
    ei.innerHTML =
      t("album", m("lamp") + `<b>${a.got.length}</b><span>/ 48</span>`, "total", "点亮的灯笼与奖状") +
      `<div class="tool">${j("sound", a.sound ? "volume" : "silent", a.sound ? "关闭游戏音效" : "开启游戏音效")}${j("how", "help", "玩法说明")}${i ? j("fs", document.fullscreenElement ? "shrink" : "fs", document.fullscreenElement ? "退出全屏" : "全屏游戏") : ""}</div>`;
    select("nav").innerHTML =
      t("levels", m("map") + "选关") +
      t("pk", m("duel") + "双人赛") +
      t("mistakes", m("book") + "错题本" + (a.miss.length ? `<small>${a.miss.length}</small>` : ""));
  }
  function c(i, n) {
    b();
    L.innerHTML = `<div class="cap"><h2 id="ttl">${i}</h2>${j("close", "close", "关闭")}</div><div class="inner">${n}</div>`;
    L.open || L.showModal();
    L.scrollTop = 0;
  }
  function X() {
    L.open && L.close();
  }
  function U() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const i = select("#burst");
    i.innerHTML = v(24)
      .map(
        (n) =>
          `<i style="--a:${n * 15}deg;--d:${12 + Math.random() * 32}vmin;--t:${Math.random() * 0.36}s">✦</i>`,
      )
      .join("");
  }
  function li() {
    c(
      "小狐教你猜",
      `<div class="welcome">${k(3)}<p>灯市里藏着 48 个字，猜对一个就点亮一盏灯。点左上角的灯笼可以看收藏。</p></div>
 <ul class="rules"><li><b>看图猜字</b>　把图画变成汉字部件，看看怎样摆放。</li><li><b>巧猜字谜</b>　听听谜面，抓住表示位置和意思的词。</li><li><b>汉字变身</b>　按谜面添一笔、减一笔，或拿走一个部件。</li><li><b>拼字挑战</b>　先后点两个部件组字。按左到右、上到下或外到内的顺序选。点已放的部件可以撤回。</li></ul><p class="subtle">音效开关不影响主动点读。单人进度保存在本机浏览器。</p>${t("close", "我会啦", "primary full")}`,
    );
  }
  function si() {
    c(
      "选择关卡",
      `<p class="subtle">共 8 关，每关 6 题。可以自由选关。</p><div class="chapters">${B.map((i, n) => t("level:" + n, `<span class="number">${n + 1}</span><span><b>${i}</b><small>${Q[N(n * 6)]} · ${Z(n)}/6</small></span>${Z(n) === 6 ? m("lamp") : m("next")}`, Math.floor(a.cur / 6) === n ? "current" : "")).join("")}</div>${t("album", m("lamp") + "查看我的灯笼", "link full")}`,
    );
  }
  function ai() {
    c(
      "错题本",
      a.miss.length
        ? `<p>还有 <b>${a.miss.length}</b> 个谜面等你再试一次。</p><p class="subtle">每次复习最多 6 题。第一次就答对，就能从错题本移出。用过提示的题留到下次再练。</p><ol class="wrongList">${a.miss.map((i) => `<li>${C[i][3]}</li>`).join("")}</ol>${t("review", "开始复习", "primary full")}`
        : `<div class="empty">${k(3)}<h3>错题本是空的</h3><p class="subtle">单人闯关时答错的题会自动收在这里。</p>${t("close", "知道了", "primary full")}</div>`,
    );
  }
  function ti() {
    const i = a.got.length;
    c(
      "我的灯笼",
      `<div class="status">${m("lamp")} 已点亮 ${i} / 48 盏 <span>独立猜对 ${a.first.length} 题</span></div>
 <p class="subtle">点亮的灯笼可以查看拼音、组词和谜底解析。</p><div class="collection">${C.map((n, e) => (a.got.includes(e) ? t("detail:" + e, n[0], "lit", n[0] + "，" + n[2]) : `<span>${e + 1}</span>`)).join("")}</div>
 ${i === 48 ? t("cert", m("trophy") + "领取灯谜小状元奖状", "primary full") : '<p class="subtle">点亮全部灯笼，领取灯谜小状元奖状。</p>'}${t("clear", "重置本机进度", "link full minor")}`,
    );
  }
  function ri(i) {
    const [n, e, o, l, , u] = C[i];
    c(
      "字谜小课堂",
      `<div class="detail"><span>${e}</span><b>${n}</b><h3>${o}</h3><p>${l}</p><p>${u}</p></div>${t("album", "返回我的灯笼", "primary full")}`,
    );
  }
  function ui() {
    c(
      "双人灯谜赛",
      `<div class="versus"><b>红队</b>对战<b>蓝队</b></div>
 <p>两人或两队共用一块屏幕，轮流猜 8 道题。每队各猜 4 道，每种玩法各一道。</p><p class="subtle">每题只有一次机会，答对得 1 分。比赛中可以听谜面，没有提示，也不会改变单人进度。</p>
 ${t("duel", (r == null ? undefined : r.mode) === "pk" ? "重新开赛" : "开始比赛", "primary full")}${(r == null ? undefined : r.mode) !== "solo" ? t("back", "返回单人闯关", "link full") : ""}`,
    );
  }
  let r, s;
  const Ii = [
    "太阳",
    "月亮",
    "树",
    "火",
    "嘴巴",
    "鸟",
    "眼睛",
    "水滴",
    "鱼",
    "羊",
    "人",
    "竹子",
    "禾苗",
    "田地",
    "心",
    "力气",
  ];
  function M(i, n, e = -1) {
    X();
    r = {
      mode: i,
      ids: n,
      l: e,
      score: [0, 0],
      right: 0,
      newLamps: 0,
      n: 0,
      total: n.length,
    };
    P();
  }
  function T(i, n = false) {
    const e = v(6).map((l) => 6 * i + l),
      o = e.filter((l) => !a.got.includes(l));
    M("solo", n || !o.length ? e : o, i);
  }
  function K() {
    const i = Math.floor(a.cur / 6),
      n = v(6).map((u) => u + i * 6),
      e = n.filter((u) => !a.got.includes(u)),
      o = e.length ? e : n,
      l = Math.max(0, o.indexOf(a.cur));
    M("solo", o.slice(l).concat(o.slice(0, l)), i);
  }
  function mi() {
    M(
      "pk",
      $(v(4)).flatMap((i) => $(v(12).map((n) => i * 12 + n)).slice(0, 2)),
    );
  }
  function pi() {
    const i = s.r[7],
      n = s.r[8],
      e = i.map((o) => k(4 + o, "pic"));
    return `<div class="equation ${i.length === 3 ? "more" : ""}" role="img" aria-label="${i.map((o) => Ii[o]).join("加")}">${e.join("<span>+</span>")}<span>=</span><div class="unknown">?</div></div>`;
  }
  function V() {
    const { mode: i, l: n, n: e, total: o, score: l } = r;
    if (i === "pk")
      return `<div class="match"><b class="${e % 2 ? "" : "turn"}">红队 ${l[0]}</b>${e + 1} / 8<b class="${e % 2 ? "turn" : ""}">蓝队 ${l[1]}</b></div>`;
    const u = i === "solo" ? s.id % 6 : e,
      p = i === "solo" ? 6 : o;
    return `<div class="position"><i></i>${i === "solo" ? B[n] : "再试一次"}<span>${u + 1} / ${p}</span><i></i></div>`;
  }
  function Li() {
    const { mode: i, l: n, n: e } = r;
    let o =
      i === "solo" ? "第 " + (n + 1) + " 关" : i === "pk" ? (e % 2 ? "蓝队" : "红队") + "答题" : "错题复习";
    return t(
      i === "solo" ? "levels" : "leave",
      `${o}<em>·</em>${Q[s.kind]}${m(i === "solo" ? "down" : "close")}`,
      "plaque",
    );
  }
  function ci() {
    const i = s.kind,
      n = s.r,
      e = `<p class="riddle">${n[3]}</p>`;
    if (!i) return pi() + e;
    if (i === 3) return e + '<div class="slots"></div>';
    let o = n[3].replace(/[，。]/g, (l) => (l === "，" ? "，<wbr>" : l));
    if (i === 1) {
      const l = n[3].split("，");
      l.length > 1 && n[3].length > 9 && (o = l.slice(0, -1).join("，") + "，<br>" + l.at(-1));
    }
    return `<div class="poem"><span>${i === 1 ? "猜一个字" : s.id < 30 ? "添一添" : "减一减"}</span><p class="riddle">${o}</p></div>`;
  }
  function P() {
    b();
    O();
    const i = r.ids[0],
      n = C[i];
    s = {
      id: i,
      r: n,
      kind: N(i),
      done: false,
      miss: false,
      hint: false,
      parts: [],
      wrong: [],
    };
    const e = [...(s.kind === 3 ? n[6] : n[0] + n[6])];
    s.choices = $(e);
    i === 0 && r.mode === "solo" && (s.choices = ["晴", "明", "阳", "朋"]);
    r.mode === "solo" && ((a.cur = i), q());
    const o = r.mode === "pk";
    W.className = "game k" + s.kind;
    W.innerHTML =
      Li() +
      `<div class="board">${V()}<div class="puzzle">${ci()}</div>
 <div class="actions">${t("say", m("volume") + "听谜面", "speak")}${o ? "" : t("hint", m("bulb") + "小提示", "hint")}</div>
 <div class="message" role="status"></div>
 <div class="answers">${s.choices.map((l, u) => t("pick:" + u, `<span>${l}</span>`, "tile", "选择" + l)).join("")}</div>
 <div class="under">${o ? t("leave", "退出比赛", "skip") : r.ids.length > 1 ? t("skip", m("skip") + "先换一题", "skip") : t("reveal", "看解析", "skip")}</div></div>`;
    s.kind === 3 && z();
    window.scrollTo(0, 0);
  }
  function z() {
    const i = s.r[7],
      n = i === "横" ? ["左", "右"] : i === "竖" ? ["上", "下"] : ["外", "内"];
    select(".slots").innerHTML =
      n
        .map((e, o) => {
          const l = s.parts[o];
          return l ? t("undo", l, "filled", "撤回已选部件") : "<span>" + e + "</span>";
        })
        .join("<b>+</b>") + "<b>=</b><span>?</span>";
    document.querySelectorAll(".tile").forEach((e, o) => {
      e.disabled = s.parts.includes(s.choices[o]);
      e.classList.toggle("picked", e.disabled);
    });
  }
  function x(i, n = false) {
    const e = select(".message");
    e.classList.toggle("bad", n);
    e.textContent = i;
    e.setAttribute("role", "status");
  }
  function di() {
    s.done ||
      ((s.hint = true),
      x(s.r[4]),
      (select(".hint").innerHTML = m("bulb") + "看解析"),
      (select(".hint").dataset.do = "reveal"));
  }
  function gi() {
    s.done || r.ids.length < 2 || (r.ids.push(r.ids.shift()), P());
  }
  function vi(i, n) {
    if (s.done) return;
    const e = s.choices[i],
      o = s.kind === 3;
    if (o && (s.parts.push(e), z(), s.parts.length === 1)) {
      d("sail");
      return;
    }
    const l = o ? s.parts.join("") === s.r[6].slice(0, 2) : s.r[0] === e;
    if (l || r.mode === "pk") return _(l);
    if (((s.miss = true), a.miss.includes(s.id) || a.miss.push(s.id), q(), O(), d("retry"), o)) {
      const u = s.parts.join("、");
      s.parts = [];
      z();
      x("“" + u + "”还不合适。" + s.r[4], true);
    } else
      (n.classList.add("incorrect"),
        (n.disabled = true),
        s.wrong.push(i),
        x(s.wrong.length === 1 ? "再想想，看看谜面里的线索。" : s.r[4], true));
    select(".under").getBoundingClientRect().bottom > innerHeight &&
      select(".under").scrollIntoView({
        block: "nearest",
      });
  }
  function _(i, n = false) {
    if (s.done) return;
    s.done = true;
    const { id: e, r: o } = s,
      l = i && !s.miss && !s.hint,
      u = r.mode === "pk";
    l && r.right++;
    const p = i && !u && !a.got.includes(e);
    u
      ? i && r.score[r.n % 2]++
      : (p && (a.got.push(e), r.newLamps++),
        !i && !a.miss.includes(e) && a.miss.push(e),
        l && !a.first.includes(e) && a.first.push(e),
        r.mode === "review" && l && (a.miss = a.miss.filter((J) => J !== e)),
        r.mode === "solo" && (a.cur = r.ids[1] ?? C.findIndex((J, A) => !a.got.includes(A))),
        a.cur < 0 && (a.cur = 0),
        q());
    b();
    O();
    i ? (d("star"), U()) : d(n ? "tap" : "retry");
    const g = u
        ? i
          ? (r.n % 2 ? "蓝队" : "红队") + "得 1 分"
          : "这次没猜中"
        : n
          ? "谜底揭晓"
          : p
            ? "点亮一盏灯！"
            : "猜对啦！",
      f = r.ids.length === 1 ? "查看成绩" : u ? "交给" + (r.n % 2 ? "红队" : "蓝队") : "下一题";
    select(".board").innerHTML =
      V() +
      `<section class="reveal">
 <h2>${i ? m("lamp") : ""}${g}</h2>
 <div class="word"><strong>${o[0]}</strong><div><span>${o[1]}</span><b>${o[2]}</b></div></div>
 <p class="repeat">${o[3]}</p>
 <p class="why">${o[5]}</p>
 ${n ? "<small>已收进错题本，复习时再来点灯吧。</small>" : ""}
 <div class="go">${j("say", "volume", "重听谜面")}${t("next", f + m("next"), "primary")}</div>
 </section>`;
    window.scrollTo(0, 0);
  }
  function Ci() {
    s.done && (r.ids.shift(), r.n++, r.ids.length ? P() : ki());
  }
  function ki() {
    const { mode: i, l: n, right: e, newLamps: o, total: l, score: u } = r,
      p = i === "pk",
      g = u[0],
      f = u[1];
    let J = p
        ? g === f
          ? "平分秋色！"
          : g > f
            ? "红队获胜！"
            : "蓝队获胜！"
        : i === "review"
          ? "复习完成！"
          : Z(n) === 6
            ? "本关灯笼全亮啦！"
            : "这一轮完成啦！",
      A = p ? "红队 " + g + "　比　蓝队 " + f : `独立猜对 ${e} / ${l} 题，点亮 ${o} 盏新灯`,
      Y = p
        ? t("duel", "再赛一轮", "primary")
        : i === "review"
          ? a.miss.length
            ? t("review", "继续复习", "primary")
            : t("back", "返回闯关", "primary")
          : Z(n) < 6
            ? t("level:" + n, "补亮本关", "primary")
            : a.got.length === 48
              ? t("cert", "领取奖状", "primary")
              : n === 7
                ? t("levels", "去选关", "primary")
                : t("level:" + (n + 1), "下一关" + m("next"), "primary");
    !p && i !== "review"
      ? (Y += t("again", "再玩一次", "link"))
      : (p || a.miss.length) && (Y += t("back", "返回闯关", "link"));
    b();
    d("crown");
    U();
    W.className = "summary";
    W.innerHTML = `<div class="plaque">${p ? "双人赛成绩" : i === "review" ? "错题回顾" : "第 " + (n + 1) + " 关"}</div><div class="board final">${k(3)}<h2>${J}</h2><p>${A}</p><div>${Y}</div></div>`;
    window.scrollTo(0, 0);
  }
  function bi() {
    if (a.got.length < 48) return;
    c(
      "灯谜小状元",
      `<label>获奖人 <input maxlength="10" placeholder="填写姓名（可选）" autocomplete="off"></label><img alt="灯谜小状元奖状" id="proof"><p class="subtle">姓名只用于本机制作奖状。也可以长按图片保存。</p>${t("download", "保存奖状", "primary full")}`,
    );
    const i = document.createElement("canvas"),
      n = i.getContext("2d");
    i.width = 1280;
    i.height = 932;
    function e(l, u, p, g = "#66371e") {
      n.textAlign = "center";
      n.font = `bold ${p}px "KaiTi","STKaiti","Microsoft YaHei",sans-serif`;
      n.fillStyle = g;
      n.fillText(l, 640, u, 1080);
    }
    function o() {
      n.fillStyle = "#fff1cf";
      n.fillRect(0, 0, 1280, 932);
      for (let l of [24, 40, 52])
        ((n.lineWidth = l === 24 ? 12 : 3),
          (n.strokeStyle = l === 40 ? "#ca552e" : "#dc9a2b"),
          n.strokeRect(l, l, 1280 - 2 * l, 932 - 2 * l));
      for (let l of [145, 1135]) {
        n.strokeStyle = "#d19529";
        n.lineWidth = 6;
        n.beginPath();
        n.moveTo(l, 52);
        n.lineTo(l, 301);
        n.stroke();
        n.fillStyle = "#c34023";
        n.fillRect(l - 5, 295, 10, 52);
        for (const u of [76, 47, 22])
          ((n.fillStyle = u === 76 ? "#b22e16" : "#eb5023"),
            n.beginPath(),
            n.ellipse(l, 182, u, 78, 0, 0, 2 * Math.PI),
            n.fill(),
            n.stroke());
      }
      e("字 谜 灯 会", 158, 49);
      e("灯谜小状元", 321, 114, "#b73313");
      e((select("input").value.trim() || "小小猜谜家") + " 同学", 458, 67);
      e("猜出四十八个字谜，点亮八关花灯。", 566, 47);
      e("善观察，勤思考，特颁此状！", 646, 47);
      e("◆　　◆　　◆", 736, 25, "#d19732");
      e(new Date().toLocaleDateString("zh-CN"), 820, 34);
      select("#proof").src = i.toDataURL("image/png");
    }
    select("input").oninput = o;
    o();
  }
  const fi = {
    album: ti,
    levels: si,
    how: li,
    pk: ui,
    duel: mi,
    level: T,
    detail: ri,
    mistakes: ai,
    close: X,
    say: oi,
    hint: di,
    skip: gi,
    pick: vi,
    next: Ci,
    cert: bi,
    undo: () => {
      s.parts.pop();
      z();
    },
    review: () => (a.miss.length ? M("review", a.miss.slice(0, 6)) : K()),
    again: () => T(r.l, true),
    leave: () =>
      c(
        r.mode === "pk" ? "退出比赛？" : "结束复习？",
        `<p>${r.mode === "pk" ? "当前比分不会保存。" : "本次已完成的复习进度会保留。"}</p><div class="row">${t("close", "继续游戏", "primary")}${t("back", "返回闯关", "link")}</div>`,
      ),
    back: K,
    reveal: () =>
      c(
        "现在看解析吗？",
        `<p>看解析后，这道题会收入错题本。下次自己答对，就可以点亮灯笼。</p><div class="row">${t("close", "再想一想", "primary")}${t("give", "看解析", "link")}</div>`,
      ),
    give: () => {
      X();
      _(false, true);
    },
    sound: () => {
      a.sound = !a.sound;
      q();
      O();
      w.pause();
      S(a.sound ? "游戏音效已开启" : "游戏音效已关闭，仍可主动点读");
      d("tap");
    },
    fs: async () => {
      try {
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        S("当前浏览器不支持全屏");
      }
    },
    clear: () =>
      c(
        "重置进度",
        `<p>要清空本机的全部灯笼和错题记录吗？清空后无法恢复。</p><div class="row">${t("album", "保留进度", "primary")}${t("reset", "确认清空", "link")}</div>`,
      ),
    reset: () => {
      const i = a.sound;
      a = R();
      a.sound = i;
      q();
      K();
    },
    download: () => {
      const i = document.createElement("a");
      i.download = "灯谜小状元.png";
      i.href = select("#proof").src;
      i.click();
    },
  };
  document.addEventListener("click", (i) => {
    const n = i.target.closest("[data-do]");
    if (!n || n.disabled) return;
    const [e, o] = n.dataset.do.split(":");
    ["level", "duel", "review", "again"].includes(e)
      ? d("shore")
      : ["sound", "say", "pick", "give", "next"].includes(e) || d("tap");
    e === "level" ? T(+o) : fi[e](o == null ? undefined : +o, n);
  });
  document.addEventListener("fullscreenchange", O);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (b(), w.pause());
  });
  L.addEventListener("click", (i) => {
    if (i.target !== L) return;
    const n = L.getBoundingClientRect();
    (i.clientX < n.left || i.clientX > n.right || i.clientY < n.top || i.clientY > n.bottom) && L.close();
  });
  select("#night").innerHTML =
    `<picture><source media="(max-aspect-ratio: 4/5)" srcset="${y[1]}"><img src="${y[0]}" fetchpriority="high" alt=""></picture>${v(
      21,
    )
      .map(
        (i) =>
          `<i style="left:${Math.random() * 100}%;top:${Math.random() * 80}%;animation-delay:-${i * 0.27}s"></i>`,
      )
      .join("")}`;
  select("h1").innerHTML = `<img src="${y[2]}" alt="字谜灯会" fetchpriority="high">`;
  select("aside").innerHTML = t("how", k(3), "fox", "小狐教你猜");
  select("#peek").innerHTML = t("how", k(3), "fox", "小狐教你猜");
  K();
})();
