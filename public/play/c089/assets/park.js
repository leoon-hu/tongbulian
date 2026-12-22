(() => {
  const getById = (e) => document.getElementById(e),
    Y = (e) => [...document.querySelectorAll(e)],
    ne = (e) => e,
    K = (e) => ne("./art/p" + e + ".webp"),
    [fe, b] = [
      ["小动物", "大自然", "数一数", "小身体", "我的家", "比一比", "动起来", "身边物", "去郊游", "说一说"],
      [
        ["猫", "māo", "小猫", "小猫玩毛线球。", "ddd3ab5ccf08", "006e9fe2bb72"],
        ["狗", "gǒu", "小狗", "小狗朝我摇尾巴。", "071c6cac6e4f", "2fc0c43a2b43"],
        ["兔", "tù", "白兔", "白兔爱吃胡萝卜。", "009b7b7643e7", "a5696d0e4f53"],
        ["鸟", "niǎo", "小鸟", "小鸟在树上唱歌。", "7d33474967f1", "b473ff4a2d11"],
        ["鱼", "yú", "金鱼", "金鱼吐出小泡泡。", "5b6b8d94057b", "e4d142cdc524"],
        ["羊", "yáng", "绵羊", "绵羊穿着白棉袄。", "3d52810444ac", "ae3f1f70babe"],
        ["牛", "niú", "奶牛", "奶牛低头吃青草。", "28f5ad4f8d28", "4e2406a92155"],
        ["马", "mǎ", "小马", "小马跑得快。", "b11fbc4664be", "f7cd972600e9"],
        ["鸡", "jī", "小鸡", "小鸡跟着妈妈走。", "e771a0475f66", "3ef6ac4ed771"],
        ["鸭", "yā", "鸭子", "鸭子排队下水啦。", "71f0b05d17f8", "0aeb52f4bb4f"],
        ["熊", "xióng", "小熊", "小熊抱着蜂蜜罐。", "e7d677acd097", "480f44f8aebf"],
        ["象", "xiàng", "大象", "大象的鼻子真长。", "0993d233a7b6", "d303a798136a"],
        ["日", "rì", "红日", "一轮红日升起来。", "b44ebf3277c0", "da96b77babab"],
        ["月", "yuè", "月亮", "月亮弯弯像小船。", "e8b2b092876d", "c18ea975ee3c"],
        ["星", "xīng", "星星", "星星眨眨眼。", "4fbe0ee9afc9", "4e056d1af378"],
        ["云", "yún", "白云", "白云像团棉花。", "363c6d3ad13b", "2f6bd9f6315b"],
        ["雨", "yǔ", "下雨", "下雨了，快打伞。", "e7b9421df361", "bef75d7ae699"],
        ["雪", "xuě", "雪花", "雪花落在手心里。", "2862a76181d2", "ae075850a96b"],
        ["山", "shān", "高山", "高山顶上有白雪。", "b03377e8e7d6", "f89db0054226"],
        ["水", "shuǐ", "水滴", "小水滴跳进池塘。", "88d6003dcd18", "6c627f23f652"],
        ["火", "huǒ", "火苗", "火苗像在跳舞。", "3b83c424d419", "7e08276f3442"],
        ["花", "huā", "花朵", "花朵引来了蝴蝶。", "9daec5ac1f76", "48ad9176c380"],
        ["草", "cǎo", "小草", "小草从土里探出头。", "d86868fcb78d", "8551b6c9110c"],
        ["树", "shù", "大树", "大树撑开绿伞。", "8efc5d2cb558", "be1054385ac7"],
        ["一", "yī", "一个", "我有一个红苹果。", "b88b46e7e7f4", "1af9a08b29b6"],
        ["二", "èr", "第二", "小兔排在第二名。", "3e16a6c21884", "a8e855039d22"],
        ["三", "sān", "三朵", "三朵小花开了。", "ba0447ed36e0", "7a0cb8d8769d"],
        ["四", "sì", "四只", "四只小鸭排成队。", "579929906364", "70199a651c37"],
        ["五", "wǔ", "五颗", "五颗星星亮晶晶。", "445a053b4a24", "e349b00abcfa"],
        ["六", "liù", "六个", "盘子里有六个桃子。", "b72bd0cbaf89", "4e500f5a32cc"],
        ["七", "qī", "七片", "七片树叶落下来。", "cbfdabe9314b", "4fb7af5b3795"],
        ["八", "bā", "八个", "我吹了八个气球。", "9898f0787779", "2a77c850d722"],
        ["九", "jiǔ", "九条", "九条小鱼游过来。", "79c84678131c", "1aa41bd3ba2b"],
        ["十", "shí", "十根", "我有十根手指。", "a681ce29d493", "7bd1bd684db1"],
        ["零", "líng", "零个", "糖果吃完了，还剩零个。", "d0bd8f29fd94", "4d816f709d84"],
        ["两", "liǎng", "两只", "两只蝴蝶一起飞。", "91f32e01c7d9", "b6aad632aa61"],
        ["口", "kǒu", "开口", "我开口唱首歌。", "80cf2790d9aa", "da87f6fd18ed"],
        ["耳", "ěr", "耳朵", "耳朵能听见鸟叫。", "834422912e9e", "473775b9be37"],
        ["目", "mù", "目光", "我的目光跟着蝴蝶走。", "8070902a6c1b", "23715b71e4ed"],
        ["手", "shǒu", "小手", "小手洗得干干净净。", "0f2f6cc0d989", "47ce97b4127d"],
        ["足", "zú", "手足", "手足就是手和脚。", "098ba0aec629", "de6530852593"],
        ["头", "tóu", "点头", "弟弟笑着点头。", "a2441ad17661", "a9a406cc006e"],
        ["牙", "yá", "牙齿", "早晚刷牙，保护牙齿。", "cc7c74eb9910", "90d16c14d258"],
        ["心", "xīn", "爱心", "我画了一颗爱心。", "df2a44a6055a", "0efafaafcf79"],
        ["脸", "liǎn", "小脸", "妹妹的小脸红扑扑。", "70ab2fc1ffec", "4c934e02328b"],
        ["鼻", "bí", "鼻子", "鼻子闻到了花香。", "58aa32e48d73", "cc3587636370"],
        ["舌", "shé", "舌头", "小狗热得吐舌头。", "a4a641663ed9", "3e6f0e1c7a15"],
        ["人", "rén", "小人", "我用积木搭了个小人。", "dd0677d1d3e1", "b3cd223aa970"],
        ["爸", "bà", "爸爸", "爸爸陪我放风筝。", "1a04266adc1e", "ad9d7bbbfe33"],
        ["妈", "mā", "妈妈", "妈妈给我讲故事。", "77b9bde9fe6c", "e165589cdb10"],
        ["哥", "gē", "哥哥", "哥哥喜欢踢足球。", "299aefd3a3db", "f6759fbe523f"],
        ["姐", "jiě", "姐姐", "姐姐教我画小花。", "4f50f663bc5e", "f9b4c38d5215"],
        ["弟", "dì", "弟弟", "弟弟在搭积木。", "2c2660cc4205", "24335033276f"],
        ["妹", "mèi", "妹妹", "妹妹抱着布娃娃。", "f11b4d9ebbf4", "8339fd07408d"],
        ["爷", "yé", "爷爷", "爷爷给花浇水。", "c34620ab983b", "3bc2298eff8a"],
        ["奶", "nǎi", "奶奶", "奶奶包的饺子真香。", "fb42192c06af", "9d86b8bbe78b"],
        ["家", "jiā", "回家", "放学了，我们回家。", "475c6202dec0", "6aa803692966"],
        ["我", "wǒ", "我们", "我们都是好朋友。", "1db76a16b3c9", "d7638ef49841"],
        ["你", "nǐ", "你好", "见到老师说你好。", "d94f71dae35a", "36b81d684fa6"],
        ["他", "tā", "他们", "他们一起踢球。", "6fc09c0a1c1c", "fb0acf281239"],
        ["上", "shàng", "上面", "小鸟飞到树的上面。", "0f0e7fe87f7c", "15e07a76125e"],
        ["下", "xià", "下面", "皮球在桌子下面。", "54527fb1ef7e", "e6028bd2bc94"],
        ["左", "zuǒ", "左边", "小猫在盒子左边。", "31ea74efe666", "2a3dee0e6af6"],
        ["右", "yòu", "右边", "小狗在盒子右边。", "3ac168897978", "5a7833a1506b"],
        ["大", "dà", "大象", "大象的耳朵像扇子。", "4ba166770785", "0d1264ecadba"],
        ["小", "xiǎo", "小鼠", "小鼠躲在蘑菇下。", "4a02a616c660", "0694df7091f3"],
        ["高", "gāo", "高楼", "高楼快碰到云了。", "60cde9030735", "fd2babc69f00"],
        ["低", "dī", "低头", "小鸭低头找虫子。", "8fe05f2696ee", "a73623f1b37c"],
        ["多", "duō", "许多", "篮子里有许多苹果。", "f86bdb9dcc2f", "361a9b474058"],
        ["少", "shǎo", "很少", "盘子里的苹果很少。", "14e365c94159", "fe7e30e21c4a"],
        ["快", "kuài", "飞快", "小兔跑得飞快。", "90cbbc2ac658", "34dbbc55b191"],
        ["慢", "màn", "慢慢", "蜗牛慢慢往前爬。", "62a9f5bb186a", "1a3b5cf1c5fb"],
        ["走", "zǒu", "走路", "走路时要看前方。", "ea06e1a2d92c", "6fa4cc67838e"],
        ["跑", "pǎo", "跑步", "早上我和爸爸去跑步。", "3cf4431445b3", "294e6feec4bd"],
        ["跳", "tiào", "跳绳", "姐姐在院子里跳绳。", "17d6666695ac", "0d628906d7c4"],
        ["飞", "fēi", "飞机", "飞机穿过白云。", "fd5ac7f59cbf", "91426b058436"],
        ["吃", "chī", "吃饭", "吃饭前要洗手。", "2dea29aa1456", "f20cad608cf7"],
        ["喝", "hē", "喝水", "口渴了，喝水吧。", "5ba8e1ced068", "3862094b354e"],
        ["看", "kàn", "看书", "我坐在窗边看书。", "f82247a9db7b", "0dd7732aa2e8"],
        ["听", "tīng", "听歌", "戴上耳机听歌。", "f5701acf2737", "d6a52ad4a58f"],
        ["笑", "xiào", "微笑", "早晨，给自己一个微笑。", "533f0a0d0188", "5f3a4d0cd7c7"],
        ["哭", "kū", "哭泣", "小熊哭泣时，我抱了抱它。", "5f560b9077ef", "ba1e902b769e"],
        ["坐", "zuò", "坐下", "我拉开椅子坐下。", "34e9497db974", "df973920bfb2"],
        ["站", "zhàn", "站好", "小朋友排队站好。", "8a37703d2419", "17a7c9d2c1b4"],
        ["书", "shū", "图书", "图书里有好多故事。", "694cae8b4f6c", "5e96c6cdc26e"],
        ["笔", "bǐ", "铅笔", "铅笔画出一条小鱼。", "2785039feb75", "2be7e2ad527a"],
        ["门", "mén", "开门", "我帮妈妈开门。", "964f570ceec2", "616787b1c0f8"],
        ["床", "chuáng", "小床", "小床上有个软枕头。", "397e2c7587bc", "ccfcaa1a32d1"],
        ["灯", "dēng", "台灯", "台灯照亮了书本。", "3cf4e39ed900", "0a6783fdb314"],
        ["车", "chē", "汽车", "汽车在路上跑。", "75ec6e136cb3", "ca4476570649"],
        ["船", "chuán", "帆船", "帆船顺着风向前走。", "0108347c01d5", "4e7d311d70f8"],
        ["球", "qiú", "皮球", "皮球一拍就跳。", "49742e8b1c73", "c181374b68fb"],
        ["衣", "yī", "上衣", "我穿上蓝色的上衣。", "b88b46e7e7f4", "a16b7e0b0f2d"],
        ["伞", "sǎn", "雨伞", "雨伞挡住了雨滴。", "f2e7b58acf40", "4df860daa693"],
        ["钟", "zhōng", "闹钟", "闹钟叫我起床。", "7787c86aa6ef", "587921d65fa4"],
        ["包", "bāo", "书包", "书包里装着图画书。", "05584e58378b", "8950a4a43719"],
        ["天", "tiān", "蓝天", "蓝天上飘着白云。", "b5fc7000bd04", "c48b3eba8b3e"],
        ["地", "dì", "大地", "春天，大地变绿了。", "2c2660cc4205", "07f559579af3"],
        ["阳", "yáng", "太阳", "太阳晒得我暖洋洋。", "3d52810444ac", "2650983bab43"],
        ["亮", "liàng", "明亮", "夜里的灯光真明亮。", "3317a2911df5", "50dab7f1c789"],
        ["风", "fēng", "大风", "大风吹得风车转呀转。", "8bba90dfc071", "ad3d020098ba"],
        ["木", "mù", "木头", "木头可以做小椅子。", "8070902a6c1b", "36da92148cb3"],
        ["石", "shí", "石头", "河边的石头圆溜溜。", "a681ce29d493", "16ad8ed33281"],
        ["土", "tǔ", "泥土", "种子睡在泥土里。", "3431cc87803a", "16fa3d2f4eb2"],
        ["田", "tián", "稻田", "稻田像金色的海洋。", "5525d02b0e12", "a8b395f5f80b"],
        ["竹", "zhú", "竹子", "熊猫喜欢吃竹子。", "cf997c27581f", "08a45557f54c"],
        ["叶", "yè", "树叶", "树叶像一把小扇子。", "bd300cb0b759", "d426fe6596df"],
        ["太", "tài", "太空", "火箭飞向太空。", "012ddd949f1c", "20396a2f5794"],
        ["可", "kě", "可爱", "小兔子真可爱。", "09f70a06c85b", "4df90239b512"],
        ["的", "de", "我的", "这是我的小汽车。", "926e952f2b71", "9939b7978c50"],
        ["请", "qǐng", "请坐", "客人来了，我说请坐。", "43d9b2174331", "5c5e73d0d9b2"],
        ["只", "zhī", "一只", "一只小猫在睡觉。", "559cc2336ec6", "e4a905821057"],
        ["又", "yòu", "又来", "小鸟昨天来了，今天又来啦。", "3ac168897978", "c5bffc56e0cf"],
        ["好", "hǎo", "好友", "我和小熊是好友。", "5bc57021c788", "5215f4cb400b"],
        ["兴", "xìng", "高兴", "收到礼物，我真高兴。", "d6e27b603899", "914fd4c72996"],
        ["爱", "ài", "喜爱", "我喜爱毛茸茸的小狗。", "a439c3c7d694", "a06e01846d6b"],
        ["有", "yǒu", "拥有", "我拥有一盒彩笔。", "693494cdec48", "4b0682dc58e4"],
        ["在", "zài", "正在", "妹妹正在画画。", "226180098c59", "fb20cb8e140a"],
        ["来", "lái", "过来", "小鸭朝我游过来。", "40acd781e59c", "199878388d28"],
        ["去", "qù", "出去", "天晴了，我们出去玩。", "c0e07cbf4c59", "e542361b5d70"],
      ],
    ],
    pe = b.map((e, t) => t),
    he = (e) => pe.slice(e * 12, e * 12 + 12),
    L = (e) => b[e][0],
    B = (e) => Math.floor(e / 12),
    we = {
      sound: "M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12",
      mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
      next: "M9 5l7 7-7 7",
      prev: "M15 5l-7 7 7 7",
      down: "M6 9l6 6 6-6",
      close: "M6 6l12 12M6 18 18 6",
      ok: "M4 12.5l5 5 11-11",
      more: "M5 7h14M5 12h14M5 17h14",
      play: "M6 4v16l13-8z",
      pause: "M8 5v14M16 5v14",
      redo: "M3 12a9 9 0 1 0 3-6L3 9m0-6v6h6",
      shuffle: "M3 6h2c6 0 7 12 12 12h4l-3-3m0 6 3-3M3 18h2q2 0 4-3m6-8q1-1 3-1h3l-3-3m0 6 3-3",
      pen: "M4 16 16 4a3 3 0 0 1 4 4L8 20l-5 1zM14 6l4 4M5 16l3 3",
      image: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M3 17l6-6 5 5 3-3 4 4M16 8h.01",
      help: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01",
      star: "M10.7 3.4q1.3-2.4 2.6 0l2.35 4.75 5.1.72q2.35.4.7 2.15l-3.8 3.8.9 5.2q.38 2.2-1.75 1.13L12 18.6l-4.8 2.55Q5 22.2 5.47 20l.9-5.2-3.8-3.8Q.9 9.2 3.3 8.87l5.1-.72Z",
      list: "M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",
      ear: "M4 16v-4a8 8 0 0 1 16 0v4M4 12h4v8H6q-2 0-2-2Zm16 0h-4v8h2q2 0 2-2Z",
      find: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
    },
    l = (e) =>
      `<svg aria-hidden="true" class="i-${e}" viewBox="0 0 24 24" fill="${["star", "play"].includes(e) ? "currentColor" : "none"}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${e === "star" ? 1.5 : 2.2}"><path d="${we[e]}"/></svg>`,
    Qe = [
      '<rect x="2" y="2" width="11" height="11" rx="3.2" fill="#6994fc"/><rect x="15" y="2" width="11" height="11" rx="3.2" fill="#53c9f1"/><rect x="2" y="15" width="11" height="11" rx="3.2" fill="#53c9f1"/><rect x="15" y="15" width="11" height="11" rx="3.2" fill="#6994fc"/>',
      '<rect x="3" y="4" width="17" height="20" rx="3.8" fill="#65b3ed" transform="rotate(-14 12 14)"/><rect x="8" y="4" width="17" height="21" rx="3.5" fill="#32c5a6" stroke="#fff" stroke-width="1.5" transform="rotate(10 15 15)"/><path d="m13 11 7 1m-8 3 5 1" stroke="white" stroke-width="2.4" stroke-linecap="round"/>',
      '<path d="M5 7Q7 5 10 6l4 1 5-1q5-1 6 6l2 8q0 6-6 3l-4-4h-6l-4 4q-6 3-6-3l2-8q.5-3 2-5" fill="#9772f4"/><path d="M6 13h6m-3-3v6" stroke="white" stroke-width="2.2" stroke-linecap="round"/><circle fill="#ffeb5d" cx="18" cy="14" r="1.7"/><circle fill="#fff" cx="21" cy="11" r="1.7"/>',
      '<path d="' +
        we.star +
        '" transform="scale(1.17)" fill="#ffca38" stroke="#f5ac27" stroke-width="1.4"/><path d="m13 9-1.6 3-3 .3" stroke="#fff5bb" fill="none" stroke-width="2.3" stroke-linecap="round"/>',
      '<rect x="5" y="3" width="20" height="23" rx="4" fill="#ff7f7e"/><path d="M3 9h5m-5 5h5m-5 5h5" stroke="#c24c5d" stroke-width="2.5" stroke-linecap="round"/><path d="m14 11 6 6m0-6-6 6" stroke="white" stroke-width="2.5" stroke-linecap="round"/>',
    ],
    Fe = (e) => `<svg viewBox="0 0 28 28" aria-hidden="true">${Qe[e]}</svg>`,
    me = ["识字墙", "大字卡", "玩游戏", "收藏夹", "错题本"],
    Le = ["听音选字", "看图找字", "翻牌配对"],
    We = Array.from(
      "一二三四五六七八九十上下天小羊可的家两兔飞高请亮太月我只头又好少山阳草快走地吃牛鸟跑兴",
      (e) => b.findIndex((t) => t[0] === e),
    ),
    He = (e) => fe[e] || (e === 11 ? "一级识字" : "全部汉字"),
    Te = "play.bunny.v1",
    s = {
      fx: true,
      py: true,
      pics: true,
      g: 0,
      seen: [],
      fav: [],
      bad: [],
      trace: [],
      where: {},
      best: {},
      shuffle: false,
    };
  try {
    Object.assign(
      s,
      JSON.parse(
        localStorage.getItem(Te) ??
          localStorage.getItem(Object.keys(localStorage).find((key) => key.endsWith("_bunny_v1")) || Te),
      ) || {},
    );
  } catch {}
  let f = 0,
    y = s.g,
    w = [],
    x = [],
    H = 0,
    be = false,
    A = "",
    U,
    Q = "",
    m = null,
    q = null,
    Ae = true,
    ye,
    te;
  const g = new Audio(),
    j = new Audio();
  g.preload = j.preload = "none";
  function F() {
    try {
      localStorage.setItem(Te, JSON.stringify(s));
    } catch {
      Ae = false;
    }
  }
  function W(e) {
    clearTimeout(ye);
    getById("msg").textContent = e;
    getById("msg").hidden = false;
    ye = setTimeout(() => (getById("msg").hidden = true), 1750);
  }
  function X(e) {
    let t = [...e];
    for (let a = t.length - 1; a > 0; a--) {
      let n = Math.floor(Math.random() * (a + 1));
      [t[a], t[n]] = [t[n], t[a]];
    }
    return t;
  }
  function C(e = "tap") {
    s.fx &&
      (j.pause(),
      (j.src = ne("./audio/" + e + ".mp3")),
      (j.volume = e === "tap" ? 0.27 : 0.44),
      j.play().catch(() => {}));
  }
  function E() {
    clearTimeout(te);
    g.onended = null;
    g.pause();
    g.removeAttribute("src");
    g.load();
    g.removeAttribute("data-id");
    ge();
  }
  function ge() {
    Y("[data-file]").forEach((e) =>
      e.classList.toggle("talking", !g.paused && e.dataset.file === g.dataset.id),
    );
  }
  g.onplay = g.onpause = ge;
  g.onerror = () => {
    g.dataset.id && (W("暂时无法朗读，请再点一次"), I());
  };
  function O(e, t = false, a = null) {
    E();
    j.pause();
    let n = b[e][t ? 5 : 4];
    g.dataset.id = n;
    g.src = ne("./audio/" + n + ".mp3");
    g.onended = () => {
      ge();
      a == null || a();
    };
    g.play().catch((r) => {
      r.name !== "AbortError" && (I(), W("请点喇叭播放"));
    });
  }
  function R(e, t, a = true) {
    const n = e.indexOf(t);
    a && n < 0 ? e.push(t) : !a && n >= 0 && e.splice(n, 1);
    F();
  }
  function ze() {
    const e = s.seen.length;
    getById("progress").innerHTML =
      `${l("star")}<span>已学 <b>${e}</b> / 120 字</span><i><u style="width:${e / 1.2}%"></u></i>${l("next")}`;
  }
  function ve() {
    getById("tabs").innerHTML = me
      .map(
        (e, t) =>
          `<button data-act="mode" data-id="${t}" aria-pressed="${t === f}">${Fe(t)}<span>${e}</span>${t > 2 && (t === 3 ? s.fav : s.bad).length ? "<em>" + (t === 3 ? s.fav : s.bad).length + "</em>" : ""}</button>`,
      )
      .join("");
    ze();
  }
  function Ue() {
    const e = [0, 11, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    getById("strip").innerHTML = e
      .map(
        (t) =>
          `<button class="chip" data-act="group" data-id="${t}" aria-pressed="${t === y}">${t === 11 ? '<b class="one">1</b>' : t === 10 ? l("find") : `<i style="background-position:${(t * 100) / 9}% 50%"></i>`}${t === 10 ? "全部" : He(t)}</button>`,
      )
      .join("");
    getById("expand").innerHTML = l("down");
    getById("topics").hidden = f >= 3;
  }
  function Ce() {
    const e = getById("strip").querySelector("[aria-pressed=true]");
    !e ||
      getById("topics").hidden ||
      (getById("strip").scrollLeft = e.offsetLeft - (getById("strip").clientWidth - e.clientWidth) / 2);
  }
  const Ze = () => (y === 10 ? pe : y === 11 ? We : he(y)),
    ie = () => (f === 3 ? [...s.fav].reverse() : f === 4 ? [...s.bad].reverse() : Ze()),
    ke = (e) =>
      e
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
  function Me() {
    let e = q || ie();
    return Q
      ? e.filter((t) => {
          let a = ke(Q.trim());
          return b[t][0] === a || b[t][2].includes(a) || ke(b[t][1]) === a;
        })
      : e;
  }
  function N() {
    let e = f >= 3 ? me[f] : He(y),
      t = ie(),
      a = t.filter((n) => s.seen.includes(n)).length;
    getById("tools").innerHTML =
      `<div class="groupName"><b>${e}</b><small>${f >= 3 ? t.length + " 字" : a + " / " + t.length}</small></div>
 <div class="switches">
 ${f !== 2 ? `<button data-act="py" aria-pressed="${s.py}">拼音<i></i></button><button data-act="pics" aria-pressed="${s.pics}">图片<i></i></button>` : ""}
 ${f === 2 ? "" : `<button data-act="shuffle" aria-label="打乱顺序" title="打乱顺序" aria-pressed="${!!q}">${l("shuffle")}</button>`}
 <button data-act="sound" aria-label="游戏音效" title="游戏音效" aria-pressed="${s.fx}">${l(s.fx ? "sound" : "mute")}</button>
 <button data-act="help" aria-label="怎么玩" title="怎么玩">${l("help")}</button></div>`;
  }
  function Ie(e) {
    return `<button class="fav" data-act="fav" data-id="${e}" aria-pressed="${s.fav.includes(e)}" aria-label="收藏${L(e)}">${l("star")}</button>`;
  }
  function Be(e) {
    const [t, a, n, r, p] = b[e];
    return `<article class="tile" data-card="${e}">${Ie(e)}<button class="tilemain" data-act="read" data-id="${e}" aria-label="打开${t}的字卡">${s.pics ? `<img alt="" width="96" height="96" src="${K(e)}" loading="${w.indexOf(e) < 12 ? "eager" : "lazy"}">` : ""}<strong>${t}</strong>${s.py ? `<span>${a}</span>` : ""}</button>
 <button class="voice" data-act="single" data-file="${p}" data-id="${e}" aria-label="听${t}的读音">${l("sound")}</button>${s.seen.includes(e) ? '<i class="studied">' + l("ok") + "</i>" : ""}</article>`;
  }
  function ee() {
    w = Me();
    const e =
        f === 3
          ? "点字卡上的星星，就能收藏喜欢的字。"
          : f === 4
            ? "暂时没有错题，来玩一局吧！"
            : "没有找到，换个字或拼音试试。",
      t =
        f === 0 && y === 10
          ? `<div class="search">${l("find")}<input id="query" placeholder="输入汉字、拼音或词语" aria-label="搜索字卡" autocomplete="off"><button data-act="clear">清空</button></div>`
          : "",
      a =
        f >= 3 && w.length
          ? `<div class="actions"><button class="blue" data-act="read" data-id="${w[0]}">${l("play")}逐张学习</button><button class="orange" data-act="game" data-id="0">${l("ear")}${f === 3 ? "听音练习" : "重练错题"}</button></div>`
          : "";
    getById("view").innerHTML = t + a + '<div id="cards"></div>';
    getById("query") && (getById("query").value = Q);
    function n() {
      w = Me();
      getById("cards").className = w.length
        ? "wall" + (s.pics ? "" : " nopic") + (s.py ? "" : " nopy")
        : "empty";
      getById("cards").innerHTML = w.length
        ? w.map(Be).join("")
        : `<img src="${K(f === 3 ? 2 : f === 4 ? 10 : 0)}" alt=""><p>${e}</p>${t ? "" : `<button class="blue" data-act="mode" data-id="${f === 4 ? 2 : 0}">${f === 4 ? "玩游戏" : "去识字墙"}</button>`}`;
    }
    n();
    getById("query") &&
      (getById("query").oninput = (r) => {
        Q = r.target.value;
        n();
      });
  }
  function se() {
    ve();
    Ue();
    N();
    f === 2 ? Ge() : ee();
    requestAnimationFrame(Ce);
  }
  function de(e, t = y, a = true) {
    A && re();
    f = e;
    y = t;
    s.g = t;
    F();
    E();
    a && ((q = null), (Q = ""));
    getById("topics").classList.remove("opened");
    se();
    e === 1 && w.length && Ee(w.find((n) => n === s.where[y]) ?? w[0]);
  }
  function oe(e) {
    if (!s.seen.includes(e)) {
      R(s.seen, e);
      ze();
      N();
      const t = document.querySelector('[data-card="' + e + '"]');
      t &&
        !t.querySelector(".studied") &&
        t.insertAdjacentHTML("beforeend", '<i class="studied">' + l("ok") + "</i>");
    }
  }
  getById("back").innerHTML = l("prev");
  getById("close").innerHTML = l("close");
  function S(e, t, a, n = false) {
    A || (U = document.activeElement);
    E();
    I();
    qe();
    A = e;
    getById("app").inert = true;
    document.body.classList.add("open");
    getById("veil").hidden = false;
    getById("modal").className = "box-" + e;
    getById("caption").textContent = t;
    getById("back").hidden = !n;
    getById("inside").innerHTML = a;
    getById("inside").scrollTop = 0;
    getById("close").focus({
      preventScroll: true,
    });
  }
  function re() {
    I();
    E();
    qe();
    Se();
    A = "";
    getById("veil").hidden = true;
    getById("inside").innerHTML = "";
    document.body.classList.remove("open");
    getById("app").inert = false;
    f === 1 && (f = 0);
    f >= 3 && (q = null);
    se();
    U != null &&
      U.isConnected &&
      U.focus({
        preventScroll: true,
      });
  }
  function Ne(e) {
    if (e === "progress") {
      const t = s.seen.length;
      S(
        e,
        "我的学习进度",
        `<div class="intro"><img src="${K(t === 120 ? 114 : 70)}" alt=""><b>已学 ${t} 字　描过 ${s.trace.length} 字</b></div><div class="meters">${fe
          .map((a, n) => {
            const r = he(n).filter((p) => s.seen.includes(p)).length;
            return `<button data-act="jump" data-id="${n}"><i style="background-position:${(n * 100) / 9}% 50%"></i>${a}<u><span style="width:${(100 * r) / 12}%"></span></u>${r}/12 ${l(r === 12 ? "ok" : "next")}</button>`;
          })
          .join(
            "",
          )}</div><p class="note">${Ae ? "进度保存在当前浏览器。" : "当前浏览器无法保存记录，关闭后将丢失进度。"}</p>`,
      );
    } else
      e === "rights"
        ? S(
            e,
            "笔顺资料",
            `<article class="text"><h3>笔画和笔顺</h3><p>字形轮廓与笔顺轨迹来自 hanzi-writer-data 2.0.1（Make Me a Hanzi），采用 ARPHIC PUBLIC LICENSE。2026 年 12 月 14 日选取 120 个字的轮廓和中线，按主题整理为脚本文件。</p><p>Copyright (C) 1999 Arphic Technology Co., Ltd.</p><a href="${ne("./ink/ARPHICPL.TXT")}" download="ARPHICPL.TXT">查看完整许可文本</a></article>`,
          )
        : S(
            e,
            "一起学认字",
            '<article class="text"><h3>点一点，听一听</h3><p>点主题右边的箭头，可以展开全部主题。「一级识字」有 43 个常用字，也可以按 10 个生活主题学习。点喇叭听单字，点图片或汉字就能打开大字卡。点星星收藏，关掉图片或拼音可以自己认一认。到主题末尾的「全部」还能搜索汉字、组词和拼音。</p><h3>大字卡怎么用？</h3><p>左右滑动换字。点「听词句」听组词和短句，点「连读」依次听完本组。点「写一写」看笔顺，跟着橙色的圆点描红。描红只供体验，系统会给方向提示。</p><h3>游戏和错题</h3><p>听音选字、看图找字每轮最多 6 题。答错的字会进入错题本，再答对就能移出。翻牌配对要找出相同的两个字。喇叭开关只控制游戏音效。</p><h3>给家长</h3><p>这 120 个启蒙字按生活主题编排。每字展示一种常用读音，多音字请结合例词学习。组词和例句为预先合成的语音。打开字卡、点读或答对会计入已学，记录仅保存在本机浏览器。清理浏览器数据可能丢失记录。</p></article>',
          );
  }
  function Ee(e) {
    x = [...w];
    H = x.indexOf(e);
    H < 0 && ((x = [e]), (H = 0));
    S("card", "", "");
    G();
  }
  function I() {
    clearTimeout(te);
    be = false;
    const e = getById("auto");
    e && ((e.innerHTML = l("play") + "连读"), e.setAttribute("aria-pressed", "false"));
  }
  function Ve() {
    be = true;
    const e = getById("auto");
    e.innerHTML = l("pause") + "暂停";
    e.setAttribute("aria-pressed", "true");
    const t = x[H];
    O(t, false, () => {
      te = setTimeout(
        () =>
          O(t, true, () => {
            if (H === x.length - 1) {
              I();
              W("这组读完啦！");
              return;
            }
            te = setTimeout(() => {
              H++;
              G(true);
            }, 700);
          }),
        250,
      );
    });
  }
  function G(e = false, t = true) {
    E();
    I();
    const a = x[H],
      [n, r, p, v, h, k] = b[a];
    s.where[y] = a;
    oe(a);
    F();
    getById("caption").textContent = fe[B(a)] + "　" + (H + 1) + " / " + x.length;
    const c = (o) => o.replaceAll(n, "<em>" + n + "</em>");
    getById("inside").innerHTML = `<section class="bigCard" id="swipe">
 ${Ie(a)}
 <div class="visual ${s.pics ? "" : "solo"}">${s.pics ? `<button data-act="phrase" aria-label="听词句"><img src="${K(a)}" alt="${p}"></button>` : ""}
 <button class="letter" data-act="single" data-id="${a}" data-file="${h}">${s.py ? `<span>${r}</span>` : ""}<b>${n}</b><small>${l("sound")}听读音</small></button></div>
 <button class="phrase" data-act="phrase" data-file="${k}"><strong>${c(p)}</strong><p>${c(v)}</p><small>${l("sound")}听词句</small></button>
 <div class="cardActions"><button data-act="ink" class="mint">${l("pen")}写一写</button><button data-act="py" aria-pressed="${s.py}">${s.py ? "隐藏" : "显示"}拼音</button></div>
 <div class="cardNav"><button class="blue" data-act="prev" ${x.length < 2 ? "disabled" : ""}>${l("prev")}上一个</button><button class="soft" data-act="auto" id="auto">${l("play")}连读</button><button class="blue" data-act="next" ${x.length < 2 ? "disabled" : ""}>下一个${l("next")}</button></div></section>`;
    getById("inside").scrollTop = 0;
    let M, d;
    getById("swipe").ontouchstart = (o) => {
      M = o.touches[0].clientX;
      d = o.touches[0].clientY;
    };
    getById("swipe").ontouchend = (o) => {
      let u = o.changedTouches[0].clientX - M,
        z = o.changedTouches[0].clientY - d;
      Math.abs(u) > 65 &&
        Math.abs(u) > Math.abs(z) * 1.5 &&
        x.length > 1 &&
        (o.cancelable && o.preventDefault(), xe(u < 0 ? 1 : -1));
    };
    e ? Ve() : t && O(a);
  }
  function xe(e) {
    H = (H + e + x.length) % x.length;
    G();
  }
  function je() {
    S("card", "", "");
    G(false, false);
  }
  function De(e) {
    const t = !s.fav.includes(e);
    R(s.fav, e, t);
    C();
    Y('[data-act=fav][data-id="' + e + '"]').forEach((a) => a.setAttribute("aria-pressed", t));
    !A && f === 3 ? ((q = null), se()) : ve();
    W(t ? "已收藏「" + L(e) + "」" : "已取消收藏");
  }
  const Z = {},
    _ = {};
  window.readInk = (e, t) => (Z[e] = t);
  function Re(e) {
    return Z[e]
      ? Promise.resolve(Z[e])
      : _[e]
        ? _[e]
        : (_[e] = new Promise((t, a) => {
            const n = document.createElement("script");
            n.src = "./ink/" + e + ".js?v=1";
            n.onload = n.onerror = () => {
              delete _[e];
              n.remove();
              Z[e] ? t(Z[e]) : a();
            };
            document.head.append(n);
          }));
  }
  let T, D;
  function qe() {
    cancelAnimationFrame(D);
    T = null;
  }
  async function Ye() {
    const e = x[H],
      t = L(e);
    S(
      "ink",
      "写一写 · " + t,
      `<div class="inkPage"><p id="guide" role="status">正在准备笔顺…</p><canvas id="pad" width="768" height="768" aria-label="${t}字描红区"></canvas>
 <div id="pips"></div><div class="cardNav"><button data-act="demo" class="blue">${l("play")}看笔顺</button><button data-act="practice" class="mint">${l("pen")}描一描</button><button data-act="erase" class="soft">${l("redo")}重写</button></div></div>`,
      true,
    );
    const a = getById("pad");
    try {
      let M = function (d) {
        const o = a.getBoundingClientRect();
        return [((d.clientX - o.left) * 1024) / o.width, 900 - ((d.clientY - o.top) * 1024) / o.height];
      };
      var n = M;
      const r = await Re(B(e));
      if (!a.isConnected) return;
      const [p, v] = r[e % 12],
        h = ([d, o], [u, z]) => Math.hypot(d - u, o - z),
        k = v.map((d) => {
          const o = [];
          for (let u = 1; u < d.length; u++) {
            let [z, V] = d[u - 1],
              [P, le] = d[u],
              ce = Math.ceil(h(d[u], d[u - 1]) / 26);
            for (let $ = 0; $ < ce; $++) o.push([z + ((P - z) * $) / ce, V + ((le - V) * $) / ce]);
          }
          return [...o, d[d.length - 1]];
        }),
        c = (T = {
          canvas: a,
          id: e,
          paths: p.map((d) => new Path2D(d)),
          routes: k,
          index: 0,
          active: false,
          len: p.length,
          ctx: a.getContext("2d"),
        });
      a.onpointerdown = (d) => {
        if ((!c.active && c.demo && Oe(), !c.active || c.line || c.index === c.len)) return;
        d.preventDefault();
        const o = M(d);
        if (h(o, c.routes[c.index][0]) > 149) {
          getById("guide").textContent = "从橙色圆点开始吧";
          return;
        }
        a.setPointerCapture(d.pointerId);
        c.pid = d.pointerId;
        c.line = [o];
        J();
      };
      a.onpointermove = (d) => {
        c.pid === d.pointerId && c.line && (c.line.push(M(d)), J());
      };
      a.onpointercancel = () => {
        c.line = null;
        J();
      };
      a.onpointerup = (d) => {
        if (d.pointerId !== c.pid || !c.line) return;
        const o = c.line.concat([M(d)]),
          u = c.routes[c.index];
        c.line = null;
        c.pid = null;
        const z = h(o[o.length - 1], u[u.length - 1]);
        let V = 0;
        for (let P of o)
          if (!(h(P, u[Math.min(u.length - 1, V)]) > 200)) for (; V < u.length && h(P, u[V]) < 135;) V++;
        z < 147 &&
        V >= u.length * 0.8 &&
        o.every((P) => u.some((le) => h(le, P) < 172)) &&
        (u.length < 5 || h(o[0], o[o.length - 1]) > Math.min(50, h(u[0], u[u.length - 1]) * 0.39))
          ? (c.index++,
            C(c.index === c.len ? "win" : "yes"),
            c.index === c.len && (R(s.trace, e), (c.active = false)),
            ae())
          : (getById("guide").textContent = "再试一次，沿着蓝线慢慢写");
        J();
      };
      Ke();
    } catch {
      a.isConnected && (getById("guide").textContent = "笔顺加载失败，请返回后重试");
    }
  }
  function ae() {
    const { len: e, index: t, active: a } = T;
    getById("pips").innerHTML = Array.from(
      {
        length: e,
      },
      (n, r) => `<i class="${r < t ? "done" : r === t ? "focus" : ""}"></i>`,
    ).join("");
    getById("guide").textContent =
      t === e
        ? a
          ? "写得好！"
          : T.demo
            ? "看完了，试试描一描吧"
            : "真棒！你写完了「" + L(T.id) + "」"
        : "第 " + (t + 1) + " / " + e + " 笔　" + (a ? "从橙点沿蓝线写" : "看一看怎么写");
  }
  function J(e = 0) {
    if (!T) return;
    const { ctx: t, paths: a, routes: n, index: r, line: p, active: v, len: h } = T;
    if (
      (t.setTransform(0.75, 0, 0, -0.75, 0, 675),
      t.clearRect(0, -124, 1024, 1024),
      (t.lineCap = t.lineJoin = "round"),
      (t.lineWidth = 4),
      (t.strokeStyle = "#f6b9ad"),
      t.setLineDash([16, 15]),
      t.beginPath(),
      t.moveTo(512, -124),
      t.lineTo(512, 900),
      t.moveTo(0, 388),
      t.lineTo(1024, 388),
      t.stroke(),
      t.setLineDash([]),
      a.forEach((d, o) => {
        t.fillStyle = o < r ? "#26548d" : o === r && v ? "#b5e1fa" : "#e5ecf4";
        t.fill(d);
      }),
      r === h)
    )
      return;
    const k = n[r];
    function c(d, o, u) {
      t.lineWidth = o;
      t.strokeStyle = u;
      t.beginPath();
      t.moveTo(...d[0]);
      d.slice(1).forEach((z) => t.lineTo(...z));
      t.stroke();
    }
    v
      ? (c(k, 10, "#5baef9"), p && c(p, 66, "#f57855"))
      : (t.save(),
        t.clip(a[r]),
        c(k.slice(0, Math.max(2, Math.ceil(e * k.length))), 210, "#ee6846"),
        t.restore());
    const M = k[Math.floor(e * (k.length - 1))];
    t.fillStyle = "#ff863d";
    t.beginPath();
    t.arc(...M, 26, 0, 2 * Math.PI);
    t.fill();
    t.strokeStyle = "white";
    t.lineWidth = 6;
    t.stroke();
  }
  function Oe() {
    T &&
      (cancelAnimationFrame(D),
      Object.assign(T, {
        index: 0,
        active: true,
        line: null,
        demo: false,
      }),
      ae(),
      J());
  }
  function Ke() {
    if (!T) return;
    cancelAnimationFrame(D);
    const e = T;
    Object.assign(e, {
      index: 0,
      demo: true,
      active: false,
      line: null,
    });
    let t = performance.now();
    ae();
    function a(n) {
      if (e !== T) return;
      const r = 350 + Math.min(820, e.routes[e.index].length * 19);
      let p = Math.min(1, Math.max(0, n - t) / r);
      if ((J(p), n - t >= r + 160 && (e.index++, ae(), (t = n), e.index === e.len))) {
        J();
        return;
      }
      D = requestAnimationFrame(a);
    }
    D = requestAnimationFrame(a);
  }
  let Je;
  function Se() {
    clearTimeout(Je);
    m = null;
  }
  function Ge() {
    const e = ["听一听，选出听到的字。", "看图片和词语，补上缺的字。", "翻开卡片，找出相同的字。"];
    getById("view").innerHTML =
      `<div class="games">${Le.map((t, a) => `<button class="type" data-act="game" data-id="${a}"><img src="${K([79, 74, 113][a])}" alt=""><div><h3>${t}</h3><p>${e[a]}</p><strong>${s.best[y + "-" + a] ? (a < 2 ? "最好成绩 " + s.best[y + "-" + a] + " / 6" : "最少 " + s.best[y + "-" + a] + " 次配对") : "开始挑战"} ${l("next")}</strong></div></button>`).join("")}</div>`;
  }
  function ue(e, t = ie()) {
    if (!t.length) return;
    Se();
    m = {
      ids: X(t).slice(0, e === 2 ? 4 : 6),
      type: e,
      base: [...t],
      at: 0,
      right: 0,
      miss: [],
      tries: 0,
      matched: [],
      lock: false,
    };
    C("start");
    S("game", Le[e], "");
    e === 2 ? _e() : Pe();
  }
  function Pe() {
    E();
    const e = m,
      t = e.ids[e.at],
      [a, n, r, p, v, h] = b[t];
    e.done = false;
    let k = [t],
      c = new Set([n]);
    const M = r.replaceAll(a, "□");
    for (const o of [...X(he(B(t))), ...X(pe)])
      if (
        !(c.has(b[o][1]) || (e.type === 1 && b[o][2].replaceAll(L(o), "□") === M && B(o) !== B(t))) &&
        !(e.type === 1 && ((a === "两" && L(o) === "二") || (a === "二" && L(o) === "两"))) &&
        (k.push(o), c.add(b[o][1]), k.length === 3)
      )
        break;
    e.choices = X(k);
    const d =
      e.type === 0
        ? `<button data-act="clue" data-file="${v}" class="hear">${l("sound")}<span>再听一遍</span></button>`
        : `<div class="hint"><img src="${K(t)}" alt=""><strong>${M}</strong><button class="circle" data-act="clue" aria-label="听词句提示" data-file="${h}">${l("sound")}</button></div>`;
    getById("inside").innerHTML =
      `<div class="quiz"><div class="steps">第 ${e.at + 1} / ${e.ids.length} 题 <span>${l("star")}答对 ${e.right} 题</span></div>
 <h3>${e.type ? "图里藏着哪个字？" : "你听到了哪个字？"}</h3>${d}
 <div class="answers">${e.choices.map((o, u) => `<button data-act="pick" data-id="${u}">${L(o)}</button>`).join("")}</div>
 <div id="feed" aria-live="polite"></div></div>`;
    getById("inside").scrollTop = 0;
    e.type || O(t);
  }
  function $e(e) {
    const t = m;
    if (!t || t.done) return;
    t.done = true;
    E();
    const a = t.ids[t.at],
      n = t.choices[e] === a;
    n ? (t.right++, oe(a), R(s.bad, a, false), C("yes")) : (t.miss.push(a), R(s.bad, a), C("no"));
    ve();
    Y(".answers button").forEach((r, p) => {
      if (((r.disabled = true), t.choices[p] === a || p === e)) {
        const v = t.choices[p] === a;
        r.classList.add(v ? "hit" : "miss");
        r.innerHTML += l(v ? "ok" : "close");
      }
    });
    document.querySelector(".steps span").innerHTML = l("star") + "答对 " + t.right + " 题";
    getById("feed").innerHTML =
      `<div class="verdict"><img src="${K(a)}" alt=""><div><b>${n ? "答对啦！" : "记在错题本里啦"}</b><p>${L(a)}　${b[a][1]}　${b[a][2]}</p></div><button class="circle" data-act="explain" data-file="${b[a][5]}" aria-label="听词句">${l("sound")}</button></div><button class="blue" data-act="advance">${t.at === t.ids.length - 1 ? "看成绩" : "下一题"} ${l("next")}</button>`;
    getById("inside").scrollTop = getById("inside").scrollHeight;
  }
  function _e() {
    const e = m;
    e.pairs = X([...e.ids, ...e.ids]);
    e.open = -1;
    getById("inside").innerHTML =
      `<div class="quiz"><p id="tracker">翻出两个一样的字吧</p><div class="pairs">${e.pairs.map((t, a) => `<button data-act="flip" data-id="${a}" aria-label="第${a + 1}张卡片">${l("star")}</button>`).join("")}</div><p class="note">每两个相同的字是一对</p></div>`;
  }
  function et(e) {
    const t = m;
    if (!t || t.lock || t.open === e) return;
    const a = Y(".pairs button"),
      n = a[e],
      r = t.pairs[e];
    if (n.disabled) return;
    if (
      (O(r),
      (n.textContent = L(r)),
      (n.className = "openCard"),
      n.setAttribute("aria-label", L(r)),
      t.open === -1)
    ) {
      t.open = e;
      return;
    }
    t.lock = true;
    t.tries++;
    const p = a[t.open],
      v = t.pairs[t.open] === r;
    if (v) {
      t.matched.push(r);
      oe(r);
      for (let h of [p, n]) (h.classList.add("hit"), (h.disabled = true));
    }
    getById("tracker").textContent =
      "已找到 " + t.matched.length + " / " + t.ids.length + " 对　尝试 " + t.tries + " 次";
    Je = setTimeout(
      () => {
        if (!(!m || m !== t)) {
          if (v) C("combo");
          else
            for (let h of [p, n])
              ((h.className = ""),
                (h.innerHTML = l("star")),
                h.setAttribute("aria-label", "第" + (+h.dataset.id + 1) + "张卡片"));
          t.lock = false;
          t.open = -1;
          t.matched.length === t.ids.length && Xe();
        }
      },
      v ? 450 : 900,
    );
  }
  function Xe() {
    E();
    const e = m,
      t = e.type === 2,
      a = !e.miss.length,
      n = y + "-" + e.type;
    f === 2 &&
      e.ids.length === (t ? 4 : 6) &&
      ((s.best[n] = t ? Math.min(e.tries, s.best[n] || 999) : Math.max(s.best[n] || 0, e.right)), F());
    C(a ? "win" : "end");
    getById("inside").innerHTML =
      `<div class="result"><img src="${K(a ? 114 : 2)}" alt=""><h3>${t ? "全部配对成功！" : a ? "全答对啦！" : "继续加油！"}</h3>
 <p>${t ? "找到了 " + e.ids.length + " 对字，共试了 " + e.tries + " 次" : "答对 " + e.right + " / " + e.ids.length + " 题"}</p>
 <div class="review">${e.ids.map((r) => `<button data-act="single" data-id="${r}" data-file="${b[r][4]}" class="${e.miss.includes(r) ? "miss" : "hit"}">${L(r)}</button>`).join("")}</div>
 ${a ? "" : `<button data-act="retry" class="orange">重练错题（${e.miss.length}）</button>`}
 ${f !== 4 || s.bad.length ? '<button data-act="again" class="blue">' + l("redo") + (f === 4 ? "再练一组" : "再玩一次") + "</button>" : ""}
 <button class="soft" data-act="close">返回${me[f]}</button></div>`;
    getById("inside").scrollTop = 0;
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button[data-act]");
    if (!t || t.disabled || (A && !getById("modal").contains(t))) return;
    const a = t.dataset.act,
      n = +t.dataset.id;
    switch (a) {
      case "mode":
        C();
        de(n);
        break;
      case "group":
        C();
        de(f, n);
        break;
      case "jump":
        de(0, n);
        break;
      case "expand": {
        const r = getById("topics").classList.toggle("opened");
        t.setAttribute("aria-label", r ? "收起主题" : "展开全部主题");
        r || Ce();
        break;
      }
      case "sound":
        s.fx = !s.fx;
        F();
        s.fx ? C() : j.pause();
        N();
        W(s.fx ? "游戏音效已开启" : "游戏音效已关，仍可点读");
        break;
      case "shuffle":
        q = q ? null : X(ie());
        N();
        ee();
        W(q ? "字卡已打乱" : "已恢复原顺序");
        break;
      case "py":
      case "pics":
        s[a] = !s[a];
        F();
        N();
        A === "card" ? G(false, false) : ee();
        break;
      case "clear":
        Q = "";
        ee();
        getById("query").focus();
        break;
      case "read":
        Ee(n);
        break;
      case "fav":
        De(n);
        break;
      case "single":
        I();
        oe(n);
        O(n);
        break;
      case "phrase":
        I();
        O(x[H], true);
        break;
      case "next":
      case "prev":
        xe(a === "next" ? 1 : -1);
        break;
      case "auto":
        be ? (I(), E()) : Ve();
        break;
      case "help":
      case "progress":
      case "rights":
        Ne(a);
        break;
      case "back":
        je();
        break;
      case "close":
        re();
        break;
      case "ink":
        Ye();
        break;
      case "demo":
        Ke();
        break;
      case "practice":
      case "erase":
        Oe();
        break;
      case "game":
        ue(n);
        break;
      case "clue":
      case "explain":
        O(m.ids[m.at], a === "explain" || m.type === 1);
        break;
      case "pick":
        $e(n);
        break;
      case "advance":
        m.done && (++m.at === m.ids.length ? Xe() : Pe());
        break;
      case "flip":
        et(n);
        break;
      case "retry":
        ue(m.type, m.miss);
        break;
      case "again":
        ue(m.type);
        break;
    }
  });
  getById("veil").addEventListener("click", (e) => {
    e.target === getById("veil") && re();
  });
  document.addEventListener("keydown", (e) => {
    var t;
    !A ||
      e.repeat ||
      (e.key === "Escape"
        ? A === "ink"
          ? je()
          : re()
        : A === "card" && ["ArrowLeft", "ArrowRight"].includes(e.key)
          ? xe(e.key === "ArrowLeft" ? -1 : 1)
          : A === "game" &&
            /^[123]$/.test(e.key) &&
            ((t = Y(".answers button")[+e.key - 1]) == null || t.click()));
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (I(), E(), j.pause());
  });
  se();
})();
