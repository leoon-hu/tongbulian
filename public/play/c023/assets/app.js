"use strict";

(() => {
  const [H, pt] = [
      [
        ["明", "míng", "明天", "日月", "h", "1a81e68149"],
        ["星", "xīng", "星空", "日生", "v", "3d13ee66f9"],
        ["林", "lín", "树林", "木木", "h", "66363890fb"],
        ["字", "zì", "汉字", "宀子", "v", "e5c5c7341a"],
        ["红", "hóng", "红旗", "纟工", "h", "fdccf74abd"],
        ["尘", "chén", "灰尘", "小土", "v", "691de20222"],
        ["灯", "dēng", "灯光", "火丁", "h", "176d247973"],
        ["男", "nán", "男生", "田力", "v", "7f1b0ee25f"],
        ["花", "huā", "鲜花", "艹化", "v", "d91bea041d"],
        ["晴", "qíng", "晴天", "日青", "h", "5ad5d85664"],
        ["河", "hé", "江河", "氵可", "h", "c2b5f06ee0"],
        ["雪", "xuě", "雪花", "雨彐", "v", "bae88bfcc8"],
        ["池", "chí", "水池", "氵也", "h", "15cd3e02f5"],
        ["采", "cǎi", "采花", "爫木", "v", "7ed33c2333"],
        ["松", "sōng", "松鼠", "木公", "h", "18eaca4d3c"],
        ["吹", "chuī", "吹风", "口欠", "h", "156ef0a2f1"],
        ["苗", "miáo", "禾苗", "艹田", "v", "0258a8017d"],
        ["肚", "dù", "肚皮", "月土", "h", "b8bc7ac43e"],
        ["条", "tiáo", "两条", "夂木", "v", "4131b2391e"],
        ["雷", "léi", "雷雨", "雨田", "v", "97e0c10d1e"],
        ["汗", "hàn", "汗水", "氵干", "h", "19df7a8c4c"],
        ["队", "duì", "排队", "阝人", "h", "7e7d08d807"],
        ["姐", "jiě", "姐妹", "女且", "h", "78cb48e63a"],
        ["甜", "tián", "甜菜", "舌甘", "h", "f24fca2f84"],
        ["沙", "shā", "沙滩", "氵少", "h", "f7cde50450"],
        ["芽", "yá", "发芽", "艹牙", "v", "85057251b2"],
        ["纹", "wén", "波纹", "纟文", "h", "25d401d56c"],
        ["泉", "quán", "泉水", "白水", "v", "c77a61e90d"],
        ["冰", "bīng", "冰雪", "冫水", "h", "f0cdefa615"],
        ["法", "fǎ", "办法", "氵去", "h", "7e0a8be16b"],
        ["忘", "wàng", "忘记", "亡心", "v", "03a47ed892"],
        ["鸭", "yā", "烤鸭", "甲鸟", "h", "0beaa6c2ed"],
        ["秋", "qiū", "秋天", "禾火", "h", "5cc6227b69"],
        ["坡", "pō", "山坡", "土皮", "h", "b6b7ad398e"],
        ["岩", "yán", "岩石", "山石", "v", "337830c932"],
        ["细", "xì", "细雨", "纟田", "h", "913299662e"],
        ["招", "zhāo", "招手", "扌召", "h", "1d512a5fc1"],
        ["守", "shǒu", "守护", "宀寸", "v", "f4ed796e30"],
        ["香", "xiāng", "香味", "禾日", "v", "58a2d4f50e"],
        ["伴", "bàn", "伙伴", "亻半", "h", "4a9388de6f"],
        ["洋", "yáng", "海洋", "氵羊", "h", "2c6e53f0b2"],
        ["球", "qiú", "足球", "王求", "h", "3d187f2bfe"],
        ["饼", "bǐng", "饼干", "饣并", "h", "31b24b9242"],
        ["泥", "ní", "泥土", "氵尼", "h", "e4867736b7"],
        ["胆", "dǎn", "胆子", "月旦", "h", "e072a5bca0"],
        ["板", "bǎn", "木板", "木反", "h", "f1cb0bac89"],
        ["枫", "fēng", "枫叶", "木风", "h", "2b50b27477"],
        ["柳", "liǔ", "柳树", "木卯", "h", "67842bf34b"],
        ["优", "yōu", "优秀", "亻尤", "h", "a48e918e4c"],
        ["粒", "lì", "颗粒", "米立", "h", "f740e09ebb"],
        ["蚊", "wén", "蚊子", "虫文", "h", "af9562bd46"],
        ["浪", "làng", "浪花", "氵良", "h", "735ff7065b"],
        ["珠", "zhū", "珍珠", "王朱", "h", "b0f7d8131b"],
        ["伟", "wěi", "伟大", "亻韦", "h", "43b1124ead"],
        ["晨", "chén", "早晨", "日辰", "v", "f61a99fe49"],
        ["笛", "dí", "笛子", "竹由", "v", "6eebfa6e98"],
        ["等", "děng", "等待", "竹寺", "v", "0548826c1a"],
        ["茂", "mào", "茂盛", "艹戊", "v", "d9aed6b090"],
        ["梅", "méi", "梅花", "木每", "h", "a821a3f7fa"],
        ["鸥", "ōu", "海鸥", "区鸟", "h", "b5622b03e0"],
        ["牧", "mù", "牧场", "牛攵", "h", "ffcc8f1049"],
        ["耕", "gēng", "耕地", "耒井", "h", "198160f1e3"],
        ["鸣", "míng", "鸣叫", "口鸟", "h", "4021063b9d"],
        ["景", "jǐng", "风景", "日京", "v", "c43ca42b47"],
        ["悦", "yuè", "喜悦", "忄兑", "h", "503c9b6023"],
        ["壮", "zhuàng", "强壮", "丬士", "h", "49b52c49d8"],
        ["镜", "jìng", "镜子", "钅竟", "h", "d2de6ac0ce"],
        ["浇", "jiāo", "浇水", "氵尧", "h", "0cb40516b9"],
        ["拥", "yōng", "拥抱", "扌用", "h", "1a2e904b35"],
        ["检", "jiǎn", "检查", "木佥", "h", "deb984e449"],
        ["诗", "shī", "古诗", "讠寺", "h", "6197199203"],
        ["笋", "sǔn", "竹笋", "竹尹", "v", "0bf0190715"],
        ["证", "zhèng", "证明", "讠正", "h", "f94f6a0661"],
        ["桥", "qiáo", "石桥", "木乔", "h", "7459bb9414"],
        ["惊", "jīng", "惊喜", "忄京", "h", "e18c102b5d"],
        ["躲", "duǒ", "躲藏", "身朵", "h", "3ef8b88977"],
        ["棋", "qí", "棋盘", "木其", "h", "bcfa7af7ce"],
        ["晒", "shài", "晒干", "日西", "h", "6fc2eeea10"],
        ["蚁", "yǐ", "蚂蚁", "虫义", "h", "4ca1a928a3"],
        ["态", "tài", "形态", "太心", "v", "6989f9054f"],
        ["挪", "nuó", "挪动", "扌那", "h", "ce190c63c4"],
        ["阶", "jiē", "台阶", "阝介", "h", "9f429224b9"],
        ["议", "yì", "商议", "讠义", "h", "af745e6462"],
        ["投", "tóu", "投球", "扌殳", "h", "c23ecb8626"],
        ["岗", "gǎng", "岗位", "山冈", "v", "965d492afb"],
        ["炊", "chuī", "炊烟", "火欠", "h", "49c2c6c083"],
        ["眨", "zhǎ", "眨眼", "目乏", "h", "e818430f9a"],
        ["城", "chéng", "城市", "土成", "h", "9d4ba6e741"],
        ["栖", "qī", "栖息", "木西", "h", "d4588ca533"],
        ["眼", "yǎn", "眼睛", "目艮", "h", "f14e0d4503"],
        ["护", "hù", "保护", "扌户", "h", "7b62962728"],
        ["季", "jì", "四季", "禾子", "v", "04fb187e45"],
        ["顶", "dǐng", "山顶", "丁页", "h", "571f07c75d"],
        ["张", "zhāng", "纸张", "弓长", "h", "4df8f027e8"],
        ["跳", "tiào", "跳绳", "足兆", "h", "40bb10a046"],
        ["桃", "táo", "桃花", "木兆", "h", "b84b8bca88"],
        ["鲜", "xiān", "新鲜", "鱼羊", "h", "a00663a38c"],
        ["勇", "yǒng", "勇敢", "甬力", "v", "167bc86eba"],
        ["岭", "lǐng", "山岭", "山令", "h", "7998eb6006"],
        ["针", "zhēn", "针线", "钅十", "h", "1c59ed0b03"],
        ["宙", "zhòu", "宇宙", "宀由", "v", "4c94819dcf"],
        ["泳", "yǒng", "游泳", "氵永", "h", "1558553cd6"],
        ["炎", "yán", "炎热", "火火", "h", "8299cf3bce"],
        ["洪", "hóng", "洪水", "氵共", "h", "4d77b537e4"],
        ["洁", "jié", "洁白", "氵吉", "h", "9bc768819f"],
        ["湿", "shī", "湿润", "氵显", "h", "5d2c903f50"],
        ["祖", "zǔ", "祖国", "礻且", "h", "734ade1bd6"],
        ["静", "jìng", "安静", "青争", "h", "b7162e7624"],
        ["帆", "fān", "帆船", "巾凡", "h", "9e52e752a5"],
        ["秘", "mì", "奥秘", "禾必", "h", "d868748ce3"],
        ["集", "jí", "集合", "隹木", "v", "0357a8cfc1"],
        ["震", "zhèn", "地震", "雨辰", "v", "be94fb6f3f"],
        ["待", "dài", "等待", "彳寺", "h", "6d85bfb3a4"],
        ["灾", "zāi", "灾害", "宀火", "v", "6a7659f8e1"],
        ["沟", "gōu", "水沟", "氵勾", "h", "4f78560bc3"],
        ["帘", "lián", "窗帘", "穴巾", "v", "477b4663a6"],
        ["评", "píng", "评价", "讠平", "h", "b0f7b650f3"],
        ["址", "zhǐ", "地址", "土止", "h", "c069b79933"],
        ["描", "miáo", "描写", "扌苗", "h", "6914baf557"],
        ["忠", "zhōng", "忠心", "中心", "v", "2b907bf858"],
        ["晶", "jīng", "水晶", "日日日", "t", "d471937421"],
        ["森", "sēn", "森林", "木木木", "t", "446fcef1ba"],
        ["树", "shù", "树叶", "木又寸", "l", "a7bb2150ca"],
        ["桂", "guì", "桂花", "木土土", "r", "9ef659a116"],
        ["蛙", "wā", "青蛙", "虫土土", "r", "0dd04de923"],
        ["湖", "hú", "湖水", "氵古月", "l", "bc6d876393"],
        ["谈", "tán", "交谈", "讠火火", "r", "c4b4dfb338"],
        ["路", "lù", "道路", "足夂口", "r", "106e181e71"],
        ["船", "chuán", "帆船", "舟几口", "r", "a13bd79161"],
        ["峰", "fēng", "山峰", "山夂丰", "r", "c02dfa4526"],
        ["熄", "xī", "熄灭", "火自心", "r", "f24ee4bd5a"],
        ["谐", "xié", "和谐", "讠比白", "r", "49828d7d38"],
        ["粥", "zhōu", "稀粥", "弓米弓", "l", "6038f0edf2"],
        ["捏", "niē", "捏住", "扌日土", "r", "82dc596b2c"],
        ["嫩", "nèn", "嫩绿", "女束攵", "l", "53aea106b9"],
        ["操", "cāo", "操场", "扌品木", "r", "99bd0a14ad"],
        ["燥", "zào", "干燥", "火品木", "r", "84e317e363"],
        ["斑", "bān", "斑点", "王文王", "l", "8664168c3c"],
        ["腮", "sāi", "腮红", "月田心", "r", "98a5ab6a78"],
        ["嘴", "zuǐ", "嘴巴", "口此角", "r", "71639499a1"],
        ["霜", "shuāng", "秋霜", "雨木目", "t", "c8e0012a7a"],
        ["荷", "hé", "荷花", "艹亻可", "t", "9a8dcd44b9"],
        ["茶", "chá", "茶叶", "艹人木", "s", "8349e95893"],
        ["碧", "bì", "碧绿", "王白石", "u", "a6e2dc0702"],
        ["染", "rǎn", "染色", "氵九木", "u", "0327ee4729"],
        ["宴", "yàn", "宴会", "宀日女", "s", "a40c5c53ac"],
        ["莺", "yīng", "黄莺", "艹冖鸟", "s", "f9e64f5fa9"],
        ["智", "zhì", "智慧", "矢口日", "u", "d1b1787fa9"],
        ["驾", "jià", "驾驶", "力口马", "u", "6728b0b8bd"],
        ["梦", "mèng", "梦想", "木木夕", "u", "438f0e4a5f"],
        ["箱", "xiāng", "箱子", "竹木目", "t", "03131b04e1"],
        ["符", "fú", "符号", "竹亻寸", "t", "cd4c83ec0b"],
        ["蝶", "dié", "蝴蝶", "虫世木", "r", "6b13399052"],
        ["宵", "xiāo", "元宵", "宀⺌月", "s", "63879f3fcc"],
        ["盐", "yán", "食盐", "土卜皿", "u", "2aa9c0bba3"],
        ["盆", "pén", "花盆", "八刀皿", "u", "e44d14753c"],
        ["蒜", "suàn", "大蒜", "艹示示", "t", "5ff0d01d79"],
        ["崭", "zhǎn", "崭新", "山车斤", "t", "50621a577d"],
        ["棉", "mián", "棉花", "木白巾", "r", "4b811c8c9a"],
        ["贺", "hè", "祝贺", "力口贝", "u", "309cb4166c"],
      ],
      [
        "55d6abb255",
        "c22b1e2788",
        "453332dcef",
        "a54c8f0064",
        "fa4354ab6b",
        "325fda0984",
        "caa277510f",
        "d56f3a08f8",
        "7fb3208007",
        "239d62509a",
        "7392a86cf3",
        "a835f98cdf",
        "9dcd38f4e9",
        "54f8257c69",
        "be17696a19",
        "48c4037f67",
        "cd092037fb",
        "2898b22201",
        "389215a8e8",
        "5c973a0c6a",
        "7f89d0fcdd",
        "82575a71e3",
        "1244ac2a01",
        "9512904e5d",
        "6045cf7019",
        "bddf161711",
        "a7df14fc97",
        "c4e0ec6af1",
        "5c16962b39",
        "b88815d78e",
        "8eb52c635a",
        "c986c32539",
      ],
    ],
    o = (t) => document.querySelector(t),
    O = (t) => Array.from(document.querySelectorAll(t)),
    ft = {
      down: '<path d="m6 9 6 6 6-6"/>',
      right: '<path d="m9 5 7 7-7 7"/>',
      sound: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
      mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2.25Q12 12.5 12 14m0 3v.1"/>',
      star: '<path d="M10.3 3q1.7-2.7 3.4 0l2.1 4.2 4.8.8q3.3.4 1.2 3l-3.6 3.6.7 4.7q.6 3.1-2.2 1.8L12 18.9l-4.7 2.2Q4.6 22.4 5 19.3l.8-4.7L2.3 11Q0 8.5 3.5 8l4.7-.8z" stroke="#eda11d" stroke-width="1.3" fill="#ffce39"/><path d="M10.6 8.2 12 5.5" stroke="#fff8c6" stroke-width="1.7"/>',
      book: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z" fill="#d4e9ff"/><path d="M12 6v14M6 9h2m8 0h2"/>',
      hint: '<path d="M9 16c0-3-4-3.5-4-8a7 7 0 1 1 14 0c0 4.5-4 5-4 8z" fill="#ffdc59" stroke="#dd8c12" stroke-width="1.7"/><path d="M9.5 19h5M11 22h2" stroke="#bb7a18"/><path d="M8 8q0-3 3-4" stroke="#fff"/>',
      tray: '<rect x="3" y="3" width="7" height="7" rx="2" fill="#78adff" stroke="#5393f8"/><rect x="14" y="3" width="7" height="7" rx="2" fill="#ffce55" stroke="#ffb431"/><rect x="3" y="14" width="7" height="7" rx="2" fill="#6dd9b8" stroke="#4cbfa0"/><rect x="14" y="14" width="7" height="7" rx="2" fill="#a698ff" stroke="#9582fc"/>',
      again: '<path d="M4 10a8.5 8.5 0 1 1 1.1 7M4 4v6h6"/>',
      undo: '<path d="m9 5-6 5 6 5M4 10h10c5 0 7 3.5 7 8v1"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      plus: '<path d="M5 12h14m-7-7v14" stroke-width="2.4"/>',
      tick: '<path d="m4 12 5 5L20 6" stroke-width="2.8"/>',
      touch:
        '<path d="M9 11V5a2 2 0 0 1 4 0v5c1.3-2 3.5-1.3 3.5.7 1.6-1.5 3.7-.3 3.7 1.7 2-1 2.7 1.3 2 3.4L20 21H9L3 14c-1.8-2.6 1-4 3-2.4L9 14z"/><path d="M4 7H2m4-4L4 1"/>',
      flag: '<path d="M5 21V3m0 1c6-4 9 4 15-1v10c-6 5-9-3-15 1z"/>',
    },
    h = (t, e = 20) =>
      `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ft[t]}</svg>`,
    R = {
      h: ["左右结构", "左边", "右边"],
      v: ["上下结构", "上面", "下面"],
      t: ["上下结构", "上面", "左下", "右下"],
      u: ["上下结构", "左上", "右上", "下面"],
      r: ["左右结构", "左边", "右上", "右下"],
      l: ["左中右结构", "左边", "中间", "右边"],
      s: ["上中下结构", "上面", "中间", "下面"],
    },
    v = [
      ["基础汉字", 0, 40, "常用字，两个部件"],
      ["进阶汉字", 40, 80, "辨偏旁，分清形近部件"],
      ["拼字挑战", 120, 40, "三个部件，组合更丰富"],
    ],
    ot = "tbl.puzzle.v1",
    w = o("#pop"),
    I = o("#voice"),
    q = o("#fx"),
    st = (t) => ({
      q: Array.from(
        {
          length: v[t][2],
        },
        (e, n) => v[t][1] + n,
      ),
      done: [],
      score: 0,
      used: [],
      deck: null,
      win: 0,
      hints: [],
    });
  let f = {
    group: 0,
    vol: true,
    sets: v.map((t, e) => st(e)),
  };
  var nt;
  try {
    const t = JSON.parse(localStorage.getItem(ot));
    t &&
      ((nt = t.sets) == null ? undefined : nt.length) === 3 &&
      t.sets.every((e, n) => e.q.length + e.done.length === v[n][2]) &&
      (f = t);
  } catch {}
  const d = () => f.sets[f.group],
    y = () => d().q[0],
    X = () => H[y()];
  let tt = true,
    g = -1,
    m = -1,
    p = null,
    x = false,
    j = 0,
    A = false,
    U,
    K = false;
  function C(t) {
    clearTimeout(U);
    o("#toast").textContent = t;
    o("#toast").classList.add("show");
    U = setTimeout(() => o("#toast").classList.remove("show"), 1650);
  }
  function M() {
    try {
      localStorage.setItem(ot, JSON.stringify(f));
    } catch {
      tt && ((tt = false), C("本次进度只在页面打开时保留"));
    }
  }
  function rt(t, e) {
    var n;
    if (!(!f.vol && t === q))
      try {
        t.pause();
        t.getAttribute("src") === e && !t.error && t.readyState >= 1 ? (t.currentTime = 0) : (t.src = e);
        (n = t.play()) == null ||
          n.catch((s) => {
            s.name !== "AbortError" && t === I && C("朗读未能播放，请检查音频文件");
          });
      } catch {
        t === I && C("请重新点读");
      }
  }
  function B(t) {
    rt(q, "./audio/fx/" + t + ".mp3");
  }
  function $(t) {
    H[t] && rt(I, "./audio/" + H[t][5] + ".mp3");
  }
  const G = () => {
    I.pause();
    q.pause();
    o("#speak").classList.remove("playing");
  };
  I.onplaying = () => {
    w.open || o("#speak").classList.add("playing");
  };
  I.onpause = I.onended = () => o("#speak").classList.remove("playing");
  function it() {
    const t = o("#volume");
    t.innerHTML = h(f.vol ? "sound" : "mute", 22);
    t.setAttribute("aria-pressed", f.vol);
    t.title = f.vol ? "关闭音效" : "开启音效";
    t.setAttribute("aria-label", t.title);
  }
  o("#volume").onclick = () => {
    f.vol = !f.vol;
    G();
    it();
    M();
    B("tap");
    C(f.vol ? "游戏音效已开启" : "音效已关闭，仍可点读");
  };
  o("#help").innerHTML = h("help", 23);
  o("#piecesTitle").innerHTML = h("tray", 22) + "部件盒";
  o("#undo").innerHTML = h("undo", 17) + "撤回";
  o("#restart").innerHTML = h("again", 18) + "重新开始";
  o("#hint").innerHTML = h("hint", 20) + "提示";
  const L = {},
    Q = {},
    S = {};
  window.puzzleGlyph = (t, e, n) => {
    L[t] = e;
    Q[t] = n;
  };
  function ht(t) {
    const e = Math.floor(t / 5);
    return L[e]
      ? Promise.resolve(L[e][t % 5])
      : (S[e] ||
          (S[e] = new Promise((n, s) => {
            const i = document.createElement("script");
            i.src = "./glyphs/" + pt[e] + ".js";
            i.onload = () => {
              L[e] ? n(L[e]) : s(Error("缺少字形"));
            };
            i.onerror = () => s(Error("加载失败"));
            document.head.appendChild(i);
          }).catch((n) => {
            throw (delete S[e], n);
          })),
        S[e].then((n) => n[t % 5]));
  }
  function et(t) {
    let e = t.slice();
    for (let n = e.length - 1; n > 0; n--) {
      const s = Math.floor(Math.random() * (n + 1));
      [e[n], e[s]] = [e[s], e[n]];
    }
    return e;
  }
  function F() {
    const t = d(),
      [e, , , n] = X();
    if (!t.deck) {
      const s = et(Object.keys(Q[Math.floor(y() / 5)]).filter((a) => !n.includes(a) && e !== a)).slice(
          0,
          4 - n.length,
        ),
        i = [...n].map((a, r) => r);
      t.deck = y() === 0 ? [1, "木", 0, "口"] : et(i.concat(s));
      M();
    }
    return t.deck;
  }
  const V = (t) => (typeof F()[t] == "number" ? X()[3][F()[t]] : F()[t]),
    P = (t) => {
      var e;
      return ((e = d().used.find(([n, s]) => s === t)) == null ? undefined : e[0]) ?? -1;
    },
    W = (t) => d().used.some((e) => e[0] === t);
  let at = [];
  const J = (t, e = false) =>
      `<svg class="ink" aria-hidden="true" viewBox="0 0 1024 1024"><g transform="translate(0 900) scale(1 -1)">${t.map((n) => `<path d="${at[n]}" fill="${e ? ["#2865be", "#c96819", "#0c9172"][n] : "currentColor"}"/>`).join("")}</g></svg>`,
    gt = (t) =>
      typeof t == "number"
        ? J([t])
        : `<svg class="ink" aria-hidden="true" viewBox="0 0 1024 1024"><g transform="translate(0 900) scale(1 -1)"><path d="${Q[Math.floor(y() / 5)][t]}" fill="currentColor"/></g></svg>`;
  function bt() {
    O(".ink").forEach((t) => {
      const { x: e, y: n, width: s, height: i } = t.getBBox();
      if (s && i) {
        const a = t.closest(".tile") ? 0.08 : 0.055,
          r = Math.max(s, i) * a;
        t.setAttribute("viewBox", [e - r, n - r, s + 2 * r, i + 2 * r].join(" "));
      }
    });
  }
  function mt(t) {
    return `<svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="${
      {
        h: "M12 3v18",
        v: "M3 12h18",
        l: "M9 3v18m6-18v18",
        s: "M3 9h18M3 15h18",
        t: "M3 12h18m-9 0v9",
        u: "M3 12h18m-9 0V3",
        r: "M11 3v18m0-9h10",
      }[t]
    }"/></svg>`;
  }
  function ct() {
    const t = d(),
      e = t.done.length + +!!t.win,
      n = v[f.group][2];
    o("#pick").innerHTML = h("book", 21) + v[f.group][0] + h("down", 16);
    o("#score").innerHTML = h("star", 27) + "<span>得分</span><b>" + t.score + "</b>";
    o("#fraction").innerHTML = `<b>${e}</b> / ${n} 字`;
    o("#bar").style.width = (100 * e) / n + "%";
    o("#status").textContent = e === n ? "全部完成" : "已拼对";
    o("#next").innerHTML = (e === n ? "查看成绩" : "下一个字") + h("right", 19);
    o("#next").title = t.win ? "下一个字" : "先跳过，稍后再拼";
  }
  function Z(t = "", e = "") {
    const n = d(),
      s = o("#message");
    if (((s.className = e), t)) {
      s.textContent = t;
      return;
    }
    if (n.win) {
      s.className = "good";
      s.innerHTML = h("tick", 20) + "拼对啦！<b>+" + n.win + " 分</b>";
      return;
    }
    if (g !== -1) {
      s.textContent = "把“" + V(g) + "”放到哪个位置？";
      return;
    }
    if (m !== -1) {
      s.textContent = "选一个部件放到" + R[X()[4]][m + 1];
      return;
    }
    if (A) {
      s.textContent = "照着浅色字形，把部件放进格子";
      return;
    }
    if (n.used.length) {
      s.className = "good";
      s.textContent = "放对啦！再找找剩下的部件";
      return;
    }
    s.innerHTML = h("touch", 17) + "拖动部件，或先点部件再点方框";
  }
  function k() {
    if (!x) return;
    const t = d(),
      [e, n, s, i, a] = X(),
      r = o("#board"),
      u = !!t.win;
    r.className = "layout-" + a + (u ? " solved" : "");
    r.innerHTML = u
      ? J(
          [...i].map((l, c) => c),
          true,
        )
      : [...i]
          .map((l, c) => {
            let b = P(c);
            return `<button data-slot="${c}" aria-label="${R[a][c + 1]}${b < 0 ? "空位" : l + "，点击取回"}" class="slot slot${c} ${b >= 0 ? "placed col" + b : m === c ? "active" : A ? "ghost" : ""}">${b >= 0 || A ? J([c]) : h("plus", 29)}</button>`;
          })
          .join("");
    o("#pieces").innerHTML = F()
      .map(
        (l, c) =>
          `<button data-piece="${c}" class="tile col${c} ${W(c) ? "spent" : ""} ${g === c ? "selected" : ""}" aria-label="部件${V(c)}" aria-pressed="${c === g}" ${W(c) || u ? "disabled" : ""}>${W(c) ? h("tick", 26) : gt(l)}</button>`,
      )
      .join("");
    o("#word").className = u ? "answered" : "";
    o("#word").innerHTML = u ? `<span>${s}</span>` : [...s].map((l) => (l === e ? "<i></i>" : l)).join("");
    o("#hint").disabled = u;
    o("#hint").setAttribute("aria-pressed", A && !u);
    o("#hint").innerHTML = h("hint", 19) + (A && !u ? "收起" : "提示");
    o("#undo").disabled = u || (!t.used.length && g < 0 && m < 0);
    o("#next").disabled = false;
    bt();
    ct();
    Z();
  }
  async function Y() {
    T();
    G();
    clearTimeout(U);
    o("#toast").classList.remove("show");
    g = m = -1;
    A = false;
    const t = ++j;
    if (y() == null) {
      x = false;
      dt();
      return;
    }
    const [e, n, s, i, a] = X();
    x = false;
    ct();
    o("#layout").innerHTML = mt(a) + R[a][0];
    o("#speak").innerHTML = "<b>" + n + "</b><span>" + h("sound", 20) + "</span>";
    o("#word").innerHTML = "";
    o("#board").className = "loading";
    o("#board").innerHTML = '<i class="spinner"></i>';
    o("#pieces").innerHTML = "";
    o("#message").textContent = "";
    o("#hint").disabled = o("#undo").disabled = o("#next").disabled = true;
    try {
      const r = await ht(y());
      if (t !== j) return;
      at = r;
      x = true;
      k();
      K && ((K = false), C("已移到本组最后，稍后再拼"));
    } catch {
      t === j &&
        ((o("#board").innerHTML = '<button id="retry">重新加载字形</button>'),
        (o("#retry").onclick = Y),
        Z("字形加载失败，请检查 glyphs 目录", "oops"),
        (o("#next").disabled = false));
    }
  }
  function _(t, e) {
    if (!x || d().win || t < 0 || e < 0 || W(t)) return;
    const n = d(),
      [s, i, a, r, u] = X();
    if (P(e) >= 0) {
      Z("这个位置已经放好了，试试空格", "oops");
      return;
    }
    if (((g = m = -1), V(t) !== r[e])) {
      B("retry");
      k();
      const l = o('[data-slot="' + e + '"]');
      l.classList.add("miss");
      setTimeout(() => l.classList.remove("miss"), 450);
      Z(r.includes(V(t)) ? "这个部件位置不对，换个格子试试" : "换一个部件试试", "oops");
      return;
    }
    if (
      (n.used.push([t, e]),
      n.used.length === r.length
        ? ((n.win = n.hints.includes(y()) ? 5 : 10), (n.score += n.win), B("star"))
        : B("tap"),
      M(),
      k(),
      n.win)
    ) {
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const l = o("#board");
        for (let c = 0; c < 12; c++) {
          const b = document.createElement("i");
          b.className = "confetti";
          const D = (2 * Math.PI * c) / 12;
          b.style.cssText =
            "--dx:" +
            Math.round(148 * Math.cos(D)) +
            "px;--dy:" +
            Math.round(143 * Math.sin(D)) +
            "px;--tone:" +
            ["#ffbc20", "#3989ff", "#21c49a", "#b690fa"][c % 4];
          l.appendChild(b);
          b.addEventListener("animationend", () => b.remove(), {
            once: true,
          });
        }
      }
      o("#next").focus({
        preventScroll: true,
      });
    }
  }
  function Bt(t) {
    if (!(!x || d().win || W(t))) {
      if (m >= 0) return _(t, m);
      g = g === t ? -1 : t;
      B("tap");
      k();
      g >= 0 &&
        o('[data-piece="' + t + '"]').focus({
          preventScroll: true,
        });
    }
  }
  function wt(t) {
    if (!(!x || d().win)) {
      if (P(t) >= 0) {
        d().used = d().used.filter((e) => e[1] !== t);
        g = m = -1;
        M();
        B("tap");
        k();
        return;
      }
      if (g >= 0) return _(g, t);
      m = m === t ? -1 : t;
      B("tap");
      k();
      m >= 0 &&
        o('[data-slot="' + t + '"]').focus({
          preventScroll: true,
        });
    }
  }
  o("#pieces").addEventListener("click", (t) => {
    const e = t.target.closest("[data-piece]");
    !e || e.disabled || performance.now() < N || Bt(+e.dataset.piece);
  });
  o("#board").addEventListener("click", (t) => {
    const e = t.target.closest("[data-slot]");
    e && performance.now() >= N ? wt(+e.dataset.slot) : d().win && x && performance.now() >= N && $(y());
  });
  let N = 0;
  function z(t, e) {
    const n = O(".slot:not(.placed)"),
      s = n.find((r) => {
        const u = r.getBoundingClientRect();
        return t >= u.left && t <= u.right && e >= u.top && e <= u.bottom;
      });
    if (s) return s;
    let i = null,
      a = 16;
    for (const r of n) {
      const u = r.getBoundingClientRect(),
        l = Math.max(0, u.left - t, t - u.right),
        c = Math.max(0, u.top - e, e - u.bottom),
        b = Math.hypot(l, c);
      b < a && ((a = b), (i = r));
    }
    return i;
  }
  function T() {
    var e, n, s;
    if (!p) return;
    const t = p;
    p = null;
    (e = t.ghost) == null || e.remove();
    t.button.classList.remove("dragging");
    O(".target").forEach((i) => i.classList.remove("target"));
    (s = (n = t.button).hasPointerCapture) != null &&
      s.call(n, t.pid) &&
      t.button.releasePointerCapture(t.pid);
  }
  o("#pieces").addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-piece]");
    if (!(!e || e.disabled || !t.isPrimary || t.button !== 0 || p || d().win || !x)) {
      N = 0;
      p = {
        button: e,
        pid: t.pointerId,
        piece: +e.dataset.piece,
        sx: t.clientX,
        sy: t.clientY,
        off: t.pointerType === "touch" ? 33 : 8,
      };
      try {
        e.setPointerCapture(t.pointerId);
      } catch {}
    }
  });
  document.addEventListener(
    "pointermove",
    (t) => {
      if (!p || p.pid !== t.pointerId) return;
      const { button: e, sx: n, sy: s, off: i } = p;
      if (!p.ghost && Math.hypot(t.clientX - n, t.clientY - s) < 7) return;
      if ((t.preventDefault(), !p.ghost)) {
        const r = e.cloneNode(true);
        r.removeAttribute("data-piece");
        r.setAttribute("aria-hidden", "true");
        r.tabIndex = -1;
        r.classList.add("floating");
        r.classList.remove("selected");
        document.body.append(r);
        p.ghost = r;
        e.classList.add("dragging");
      }
      p.ghost.style.left = t.clientX + "px";
      p.ghost.style.top = t.clientY - i + "px";
      const a = z(t.clientX, t.clientY) || z(t.clientX, t.clientY - i);
      O(".target").forEach((r) => r.classList.remove("target"));
      a == null || a.classList.add("target");
    },
    {
      passive: false,
    },
  );
  document.addEventListener("pointerup", (t) => {
    if (!p || p.pid !== t.pointerId) return;
    const { piece: e, ghost: n, off: s, sx: i, sy: a } = p;
    if (!n && Math.hypot(t.clientX - i, t.clientY - a) < 7) {
      T();
      return;
    }
    const r = z(t.clientX, t.clientY) || z(t.clientX, t.clientY - s);
    t.preventDefault();
    N = performance.now() + 85;
    T();
    r ? _(e, +r.dataset.slot) : Z("拖到方框里再松手");
  });
  document.addEventListener("pointercancel", (t) => {
    (p == null ? undefined : p.pid) === t.pointerId && T();
  });
  document.addEventListener("lostpointercapture", (t) => {
    (p == null ? undefined : p.pid) === t.pointerId && T();
  });
  window.addEventListener("blur", T);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (T(), G());
  });
  o("#undo").onclick = () => {
    !x || d().win || (g === -1 && m === -1 && d().used.pop(), (g = m = -1), M(), B("tap"), k());
  };
  o("#speak").onclick = () => $(y());
  o("#hint").onclick = () => {
    if (!x || d().win) return;
    A = !A;
    g = m = -1;
    const t = d().hints;
    A && !t.includes(y()) && (t.push(y()), M());
    B("tap");
    k();
    A && Z("按浅色字形拼一拼，这题可得 5 分");
  };
  o("#next").onclick = () => {
    const t = d();
    if (t.win && t.q.length === 1) {
      dt();
      return;
    }
    if (!t.win && t.q.length === 1) {
      C("只剩这一个字啦，可以点“提示”");
      return;
    }
    const e = t.q.shift();
    t.win ? t.done.push(e) : (t.q.push(e), (K = true));
    t.used = [];
    t.win = 0;
    t.deck = null;
    M();
    Y();
    B("sail");
  };
  function E(t, e) {
    T();
    G();
    clearTimeout(U);
    o("#toast").classList.remove("show");
    w.innerHTML = `<section><div class="between"><h2 id="popTitle">${t}</h2><button class="exit" data-act="close" aria-label="关闭">${h("close")}</button></div>${e}</section>`;
    w.open || w.showModal();
    w.scrollTop = 0;
  }
  function lt() {
    E(
      "选择汉字库",
      `<p>每个字库单独记录进度，随时可以换回来。</p><div class="groups">${v
        .map(([t, e, n, s], i) => {
          const a = f.sets[i],
            r = a.done.length + +!!a.win;
          return `<button data-set="${i}" aria-pressed="${i === f.group}"><span class="example">${H[e][0]}</span><span><b>${t} · ${n} 字</b><small>${s}</small><small>已拼 ${r} / ${n}　得分 ${a.score}</small></span>${h(f.group === i ? "tick" : "right", 18)}</button>`;
        })
        .join("")}</div>`,
    );
    B("tap");
  }
  function xt() {
    E(
      "怎么玩？",
      `<div class="demo"><i>亻</i>＋<i>五</i>＝<i>伍</i></div>
 <ol><li>看拼音和缺字的词语，点拼音旁的小喇叭听读音。</li><li>把部件拖到对应的方框，或先点部件再点方框。部件盒里有些部件用不上。</li><li>每拼对一个字得 10 分。看提示后得 5 分，放错不扣分。点已放好的部件可以取回。</li><li>还没拼好就点“下一个字”，这题会排到最后。</li></ol>
 <button class="primary full" data-act="close">知道啦</button>
 <details><summary>字形来源</summary><p>字形选自 Hanzi Writer Data 2.0.1 与 Make Me a Hanzi，按部件分组，© 1999 Arphic Technology Co., Ltd. 字形数据可按<a href="./glyphs/ARPHICPL.TXT" target="_blank" rel="noopener">文鼎公众授权书</a>再分发，不附担保。</p></details>`,
    );
    B("tap");
  }
  function yt() {
    E(
      "重新开始这一组？",
      `<p>“${v[f.group][0]}”的得分和进度将清零，其他字库的记录会保留。</p><div class="actions"><button data-act="close">取消</button><button class="primary" data-act="reset">重新开始</button></div>`,
    );
  }
  function dt() {
    const t = d();
    E(
      "全部拼好啦！",
      `<div class="result">${h("star", 52)} <b>${t.score}</b> 分</div><p>你拼出了 ${v[f.group][2]} 个汉字。点下面的字，听听读音和组词。</p>${ut()}<div class="actions"><button data-act="reset">再来一轮</button><button class="primary" data-act="books">换字库 ${h("right")}</button></div>`,
    );
    B(t.hints.length ? "shore" : "crown");
  }
  function ut() {
    const t = d();
    return `<div class="collection">${t.done
      .concat(t.win ? [y()] : [])
      .map((n) => `<button data-read="${n}" aria-label="听读${H[n][0]}">${H[n][0]}</button>`)
      .join("")}</div>`;
  }
  o("#score").onclick = () =>
    E(
      "我的得分",
      `<div class="result">${h("star", 45)}<b>${d().score}</b> 分</div><p>独立拼出一个字得 10 分，看过提示得 5 分。试错和跳过都不扣分。</p><h3>本组拼好的字</h3>${d().score ? ut() : "<p>拼好第一个字，就可以来这里点读了。</p>"}<button data-act="close" class="primary full">继续拼字</button>`,
    );
  o("#pick").onclick = lt;
  o("#restart").onclick = yt;
  o("#help").onclick = xt;
  w.addEventListener("click", (t) => {
    if (t.target === w) {
      const a = w.getBoundingClientRect();
      (t.clientY < a.top || t.clientY > a.bottom || t.clientX < a.left || t.clientX > a.right) &&
        (G(), w.close());
      return;
    }
    const e = t.target.closest("button");
    if (!e) return;
    const { act: n, set: s, read: i } = e.dataset;
    if (i != null) {
      $(+i);
      O("[data-read]").forEach((a) => a.classList.toggle("playing", a === e));
      return;
    }
    if (n === "books") return lt();
    G();
    w.close();
    s != null && ((f.group = +s), M(), Y(), B("tap"));
    n === "reset" && ((f.sets[f.group] = st(f.group)), M(), Y(), B("sail"));
  });
  w.addEventListener("cancel", G);
  document.addEventListener("keydown", (t) => {
    t.key === "Escape" && !w.open && x && (T(), (g = m = -1), k());
  });
  it();
  Y();
})();
