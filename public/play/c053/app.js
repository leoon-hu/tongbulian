"use strict";

(() => {
  const [O, di, Li] = [
      [
        ["只小兔", "zhī", "xiǎo tù", "小兔、小猫这样的小动物，常用“只”。", "1a81d0afd7"],
        ["颗星星", "kē", "xīng xing", "星星看起来像小小的亮点，数星星用“颗”。", "d4fbe589f2"],
        ["朵红花", "duǒ", "hóng huā", "单个花朵舒展开来，常用“朵”。", "2954ce8461"],
        ["本图书", "běn", "tú shū", "纸页装订成册，数书可以用“本”。", "c88971385d"],
        ["把雨伞", "bǎ", "yǔ sǎn", "雨伞有手柄，手能握住，用“把”。", "79a10b493d"],
        ["匹白马", "pǐ", "bái mǎ", "数马常用“匹”，两匹马也这样说。", "7f62a788f0"],
        ["头黄牛", "tóu", "huáng niú", "数牛、猪等家畜，常用“头”。", "783d7a51b6"],
        ["条金鱼", "tiáo", "jīn yú", "金鱼的身体从头到尾细长，数鱼常用“条”。", "20a6bd8bf0"],
        ["辆汽车", "liàng", "qì chē", "汽车、自行车等车辆常用“辆”。", "5cc30b3717"],
        ["双鞋子", "shuāng", "xié zi", "左右两只鞋，合起来就是一双鞋。", "761565fea7"],
        ["支铅笔", "zhī", "qiān bǐ", "铅笔是细长的笔，数笔常用“支”。", "a4ff08fb2f"],
        ["座青山", "zuò", "qīng shān", "山高大又固定在一处，常用“座”。", "a9e83e6bf1"],
        ["艘帆船", "sōu", "fān chuán", "“艘”常用来数船，帆船、轮船都可以。", "67d385e59e"],
        ["只小猫", "zhī", "xiǎo māo", "小猫是小动物，可以说“一只小猫”。", "fad2c11a0d"],
        ["棵大树", "kē", "dà shù", "数一株一株的树，用木字旁的“棵”。", "bf18f26ee7"],
        ["朵白云", "duǒ", "bái yún", "云团像盛开的花，常说“一朵白云”。", "d4aa39e37b"],
        ["只蝴蝶", "zhī", "hú dié", "蝴蝶是昆虫，数昆虫常用“只”。", "eb3766173f"],
        ["道彩虹", "dào", "cǎi hóng", "彩虹像横过天空的彩色弧线，可以用“道”。", "6e89a132cf"],
        ["本字典", "běn", "zì diǎn", "字典装订成册，和书一样用“本”。", "cbd1742f50"],
        ["架飞机", "jià", "fēi jī", "数飞机常用“架”，比如“两架飞机”。", "9486209617"],
        ["把剪刀", "bǎ", "jiǎn dāo", "剪刀有把手，可以握在手里，用“把”。", "711f6055ad"],
        ["张课桌", "zhāng", "kè zhuō", "课桌有宽宽的桌面，数课桌常用“张”。", "070e4d9d5a"],
        ["片树叶", "piàn", "shù yè", "树叶薄而扁平，常用“片”。", "10d4feb15d"],
        ["列火车", "liè", "huǒ chē", "许多节车厢连成一列，我们说“一列火车”。", "00ac5fc8b2"],
        ["顶帽子", "dǐng", "mào zi", "帽子戴在头顶，数帽子用“顶”。", "3e4809c3f7"],
        ["碗米饭", "wǎn", "mǐ fàn", "米饭盛在碗里，用容器“碗”来计量。", "813e237c34"],
        ["杯果汁", "bēi", "guǒ zhī", "果汁倒进杯子里，这样一份就是一杯。", "e70197e3d2"],
        ["串葡萄", "chuàn", "pú tao", "一颗颗葡萄连在一起，就是一串葡萄。", "26d320d6ab"],
        ["片面包", "piàn", "miàn bāo", "面包切得薄薄的，这样的一份用“片”。", "e3b50b85a5"],
        ["双筷子", "shuāng", "kuài zi", "两根筷子配在一起，叫作一双筷子。", "bf30d8768b"],
        ["根蜡烛", "gēn", "là zhú", "蜡烛又细又长，数这样的蜡烛可以用“根”。", "6dfab8d90b"],
        ["把钥匙", "bǎ", "yào shi", "钥匙拿在手里转一转，我们常说“一把钥匙”。", "22a7e34116"],
        ["件上衣", "jiàn", "shàng yī", "上衣、外套等衣物常用“件”。", "92adc55be6"],
        ["盏台灯", "zhǎn", "tái dēng", "台灯、油灯都可以用“盏”来数。", "aeb1de9698"],
        ["副眼镜", "fù", "yǎn jìng", "两片镜片和镜架组成一整副眼镜。", "69abef5619"],
        ["匹野狼", "pǐ", "yě láng", "“匹”除了数马，也可以用来数狼。", "c8ca0d4c2f"],
        ["条长蛇", "tiáo", "cháng shé", "蛇的身体长长的，常用“条”。", "12ba906d49"],
        ["棵椰树", "kē", "yē shù", "椰树也是树，数树常用“棵”。", "2907eeaaaa"],
        ["峰骆驼", "fēng", "luò tuo", "数骆驼可以用“峰”，别和驼峰的个数混淆哦。", "4102e30fc0"],
        ["根羽毛", "gēn", "yǔ máo", "羽毛中间有细长的羽轴，可以用“根”。", "facd441c30"],
        ["滴水", "dī", "shuǐ", "小小的水珠落下来，我们说“一滴水”。", "63b3d7ee54"],
        ["座山丘", "zuò", "shān qiū", "山丘像一座小山，常用“座”。", "debf81be71"],
        ["轮红日", "lún", "hóng rì", "太阳看上去像圆轮，可以说“一轮红日”。", "5c2feacbc2"],
        ["道闪电", "dào", "shǎn diàn", "闪电在天空划出亮线，常说“一道闪电”。", "d9f2cfba9a"],
        ["朵荷花", "duǒ", "hé huā", "数盛开的荷花，可以用“朵”。", "c9d8ee919b"],
        ["支笛子", "zhī", "dí zi", "笛子是细长的管乐器，可以用“支”。", "1d63550d86"],
        ["面鼓", "miàn", "gǔ", "鼓有可以敲响的鼓面，我们说“一面鼓”。", "fd15ef407e"],
        ["座灯塔", "zuò", "dēng tǎ", "灯塔是高大的建筑物，常用“座”。", "7ae9384f7d"],
        ["封信", "fēng", "xìn", "信纸装进信封，寄出去的就是一封信。", "62808055cf"],
        ["架钢琴", "jià", "gāng qín", "钢琴有支架，数钢琴常用“架”。", "84d0ca5303"],
        ["束鲜花", "shù", "xiān huā", "把许多花扎在一起，就是一束鲜花。", "3df0b3ec25"],
        ["瓶水", "píng", "shuǐ", "水装在瓶子里，可以用“瓶”来计量。", "d5a11d0efe"],
        ["盘饺子", "pán", "jiǎo zi", "饺子盛在盘子里，这一份就是一盘。", "99e1185794"],
        ["瓣橘子", "bàn", "jú zi", "橘子剥开后，一小块果肉就叫一瓣。", "78809c6fc7"],
        ["颗糖果", "kē", "táng guǒ", "一小粒糖果圆圆的，可以用“颗”。", "7f805fae0a"],
        ["位老师", "wèi", "lǎo shī", "“位”是表示尊敬的量词，可以用来称呼老师。", "a33754ad62"],
        ["辆单车", "liàng", "dān chē", "单车就是自行车，和汽车一样可以用“辆”。", "fd98270907"],
        ["扇门", "shàn", "mén", "可以开合的门或窗，常用“扇”来数。", "7db218c38f"],
        ["列动车", "liè", "dòng chē", "多节车厢连在一起，可以说“一列动车”。", "23beaf00a9"],
        ["座石桥", "zuò", "shí qiáo", "石桥是固定的建筑物，常用“座”。", "0b7bca79bb"],
        ["台相机", "tái", "xiàng jī", "相机、电脑等设备，常用“台”。", "a78b7c3783"],
        ["条围巾", "tiáo", "wéi jīn", "围巾又长又软，数围巾常用“条”。", "2b4d753e67"],
        ["双手套", "shuāng", "shǒu tào", "左右两只手套，合起来就是一双手套。", "a225cfdff7"],
        ["面红旗", "miàn", "hóng qí", "红旗有展开的旗面，我们说“一面红旗”。", "3a3b6f90ca"],
        ["把折扇", "bǎ", "zhé shàn", "折扇拿在手里摇，数折扇常用“把”。", "7f5889b305"],
        ["条小溪", "tiáo", "xiǎo xī", "小溪在山间弯弯曲曲，像长带一样，用“条”。", "36d2384c4b"],
        ["片枫叶", "piàn", "fēng yè", "枫叶薄而扁平，数叶子用“片”。", "3cdbde00a4"],
        ["群小鸟", "qún", "xiǎo niǎo", "许多小鸟聚在一起，可以说“一群小鸟”。", "5af72361c9"],
        ["轮圆月", "lún", "yuán yuè", "满月像圆轮，可以说“一轮圆月”。", "4d0c35d86b"],
        ["座山峰", "zuò", "shān fēng", "山峰高高地耸立着，常用“座”。", "f7aef730bf"],
        ["支毛笔", "zhī", "máo bǐ", "毛笔有细长的笔杆，数毛笔常用“支”。", "d20faa33f2"],
        ["幅画", "fú", "huà", "书画作品通常用“幅”，一幅画、两幅画。", "06021d2c00"],
        ["朵蘑菇", "duǒ", "mó gu", "蘑菇的伞盖像花一样张开，可以用“朵”。", "ff78216dfb"],
        ["枚奖牌", "méi", "jiǎng pái", "奖牌小而扁平，一块奖牌可以说成“一枚奖牌”。", "b76d8faec0"],
        ["串珍珠", "chuàn", "zhēn zhū", "把一颗颗珍珠穿在一起，就是一串珍珠。", "74525f7de7"],
        ["艘木船", "sōu", "mù chuán", "木船也是船，数船可以用“艘”。", "defc5ef680"],
        ["朵玫瑰", "duǒ", "méi gui", "玫瑰花开了，数花朵可以用“朵”。", "e6deedbbcf"],
        ["只青蛙", "zhī", "qīng wā", "数青蛙这样的小动物，可以用“只”。", "39631f939b"],
        ["穗稻谷", "suì", "dào gǔ", "稻粒聚在一根穗轴上，合起来叫一穗稻谷。", "e319114990"],
        ["捆绳子", "kǔn", "shéng zi", "把绳子盘起来绑好，就是一捆绳子。", "8f3efa594d"],
        ["间木屋", "jiān", "mù wū", "数房间、小屋时，常常用“间”。", "d8d100ed94"],
        ["颗黑豆", "kē", "hēi dòu", "黑豆小小的、圆圆的，可以用“颗”。", "dcfa24af9b"],
        ["笼包子", "lóng", "bāo zi", "一蒸笼里装着的包子，可以说成“一笼包子”。", "281701e2ed"],
        ["口铜钟", "kǒu", "tóng zhōng", "铜钟下方有一个大开口，常说“一口铜钟”。", "4c2963df59"],
        ["块手表", "kuài", "shǒu biǎo", "数戴在手腕上的表，常用“块”。", "561edb6592"],
        ["缕轻烟", "lǚ", "qīng yān", "烟细细地飘上来，可以说“一缕轻烟”。", "1e6dd31271"],
        ["道瀑布", "dào", "pù bù", "一条水流从高处落下，可以说“一道瀑布”。", "8ca5f00cb7"],
        ["枝梅花", "zhī", "méi huā", "图上是一段开着好几朵梅花的树枝，用“枝”。", "d98c7c668e"],
        ["场大雨", "cháng", "dà yǔ", "雨从开始到结束算一场，这里的“场”读作“cháng”。", "2017e92223"],
        ["棵柳树", "kē", "liǔ shù", "柳树是树木，数树木用“棵”。", "18a387666f"],
        ["架风车", "jià", "fēng chē", "风车有支架托着，可以说“一架风车”。", "29b5f21b0d"],
        ["盏灯笼", "zhǎn", "dēng long", "灯笼也是灯，可以说“一盏灯笼”。", "ff17e85430"],
        ["颗钻石", "kē", "zuàn shí", "钻石像一颗小小的晶粒，常用“颗”。", "fa0eddc1ec"],
        ["口水井", "kǒu", "shuǐ jǐng", "水井有井口，数水井可以用“口”。", "8b0764f5de"],
        ["双翅膀", "shuāng", "chì bǎng", "左右两只翅膀合在一起，就是一双翅膀。", "ae46d9cfec"],
        ["条丝带", "tiáo", "sī dài", "丝带又细又长，常用“条”。", "c6ed69a48c"],
        ["只熊猫", "zhī", "xióng māo", "熊猫是动物，数熊猫可以用“只”。", "06b6b1c59a"],
        ["把提琴", "bǎ", "tí qín", "演奏时用手拿着提琴，我们常说“一把提琴”。", "78c04c1458"],
        ["颗樱桃", "kē", "yīng táo", "一粒小小的樱桃，可以用“颗”。", "44ad1dca05"],
        ["摞图书", "luò", "tú shū", "把几本书整整齐齐叠起来，就成了一摞图书。", "251aa47b94"],
      ],
      {
        crown: "d3e21e3c2a",
        retry: "497d731c86",
        sail: "093ad02811",
        shore: "e5da077e5f",
        star: "80d27afd0a",
        tap: "39b47d0d69",
      },
      [
        "img/g0.webp?v=7e7840edb8",
        "img/g1.webp?v=2db2a9dbc2",
        "img/g2.webp?v=071aff7308",
        "img/g3.webp?v=a5c814f1de",
        "img/g4.webp?v=628b3293fb",
        "img/g5.webp?v=1ade369325",
        "img/g6.webp?v=448101b095",
        "img/g7.webp?v=3169116e63",
        "img/g8.webp?v=c203b6f2ee",
        "img/g9.webp?v=fe83c23669",
        "img/g10.webp?v=e7978cdc55",
        "img/g11.webp?v=2c020ea585",
        "img/g12.webp?v=e6ec6df3c7",
        "img/g13.webp?v=d298c0670d",
        "img/g14.webp?v=3e81ee9a80",
        "img/g15.webp?v=c9e9783c0b",
        "img/g16.webp?v=47794b9cce",
        "img/g17.webp?v=22eba644fa",
        "img/g18.webp?v=22dbe27192",
        "img/g19.webp?v=7d58147e54",
      ],
    ],
    getById = (i) => document.getElementById(i),
    Oi = {
      audio:
        '<path d="M11 4 5.8 8H3v8h2.8l5.2 4z" fill="currentColor"/><path d="M15 8q3 4 0 8m3-11q6 7 0 14"/>',
      mute: '<path d="M11 4 5.8 8H3v8h2.8l5.2 4z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
      help: '<path d="M6.9 7a5 5 0 1 1 7.2 4.3c-1.7.8-2.1 1.8-2.1 3.2" stroke-width="3.1"/><circle cx="12" cy="19.4" r="1.9" fill="currentColor" stroke="none"/>',
      down: '<path d="m5.5 9 6.5 6.5L18.5 9" stroke-width="2.7"/>',
      grid: '<g fill="currentColor" stroke="none"><rect x="1" y="1" width="9.7" height="9.7" rx="2.6"/><rect x="13.3" y="1" width="9.7" height="9.7" rx="2.6"/><rect x="1" y="13.3" width="9.7" height="9.7" rx="2.6"/><rect x="13.3" y="13.3" width="9.7" height="9.7" rx="2.6"/></g>',
      star: '<path d="M10.6 2.7Q12 .3 13.4 2.7L16.1 8l5.1.7q2.4.6.7 2.5l-3.8 4 .8 5.6q0 2-2 .9L12 19.3l-4.9 2.4q-2 1-2-.9l.8-5.6-3.8-4Q.4 9.3 2.8 8.7L7.9 8Z" fill="#ffca24" stroke="#e98a09" stroke-width="1.4"/><path d="m9.8 9.2 2.1-4" stroke="#fff4ad" stroke-width="1.7"/>',
      book: '<path d="M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14" fill="#fff"/><path d="M6 9h2m8 0h2m-12 4h2m8 0h2"/>',
      tip: '<path d="M8.5 17q0-2-1.6-3.6A7 7 0 1 1 17 13q-1.6 1.5-1.6 4z" fill="#fff5ad"/><path d="M10 20.5h4M12 17v-6M9.7 9l2.3 2.5L14.3 9"/>',
      errors:
        '<path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="#d3efff"/><path d="M2 8h4m-4 8h4m5-6 5 5m0-5-5 5"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      touch:
        '<path d="M7 10a5 5 0 1 1 10 0M9.9 14V8a2 2 0 0 1 4 0v3l4.7 1.2q2 .6 1.4 3L19 21H9l-5-6q-1-3 2-3z"/>',
      tick: '<circle cx="12" cy="12" r="10" fill="#c6f6df"/><path d="m7.5 12 3 3 6-6"/>',
      replay: '<path d="M4 9a8.5 8.5 0 1 1 0 6M4 4v5h5"/>',
    },
    l = (i) =>
      `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">${Oi[i]}</svg>`,
    L = getById("board"),
    pi = getById("links"),
    p = getById("modal"),
    h = getById("overlay"),
    $ = ["#0fba97", "#498cef", "#ff8e35", "#925cde", "#e05e96"],
    K = (i) => [0, 1, 2, 3, 4].map((e) => i * 5 + e),
    D = (i) => Math.floor(i / 5),
    f = (i) => {
      i = i.slice();
      for (let e = i.length - 1; e > 0; e--) {
        let n = Math.floor(Math.random() * (e + 1));
        [i[e], i[n]] = [i[n], i[e]];
      }
      return i;
    },
    W = (i, e) => {
      i.includes(e) || i.push(e);
    },
    ti = (i, e) => {
      let n = i.indexOf(e);
      n >= 0 && i.splice(n, 1);
    };
  function si(i, e = false) {
    const n = K(i),
      t = e ? n : f(n);
    let I = e ? [3, 0, 4, 2, 1] : f(n);
    for (let m = 0; m < 8 && t.some((S, mi) => S === I[mi]); m++) I = f(n);
    t.some((m, S) => m === I[S]) && (I = t.slice(2).concat(t.slice(0, 2)));
    return {
      n: i,
      left: t,
      right: I,
      done: [],
      miss: [],
      hints: [],
    };
  }
  const oi = "play.measure.ocean.v1";
  let s = {
      round: si(0, true),
      stars: [],
      wrong: [],
      won: [],
      sound: true,
      py: false,
    },
    R = true;
  function k(i, e = 100) {
    return (
      Array.isArray(i) &&
      i.every((n) => Number.isInteger(n) && n >= 0 && n < e) &&
      new Set(i).size === i.length
    );
  }
  try {
    const i = JSON.parse(
        localStorage.getItem(oi) ??
          localStorage.getItem(
            Object.keys(localStorage).find((key) => key.endsWith(".measure.ocean.v1")) || oi,
          ),
      ),
      e = i == null ? undefined : i.round;
    e &&
      k([e.n], 20) &&
      k(i.stars) &&
      k(i.wrong) &&
      k(i.won, 20) &&
      typeof i.sound == "boolean" &&
      typeof i.py == "boolean" &&
      e.left.length === 5 &&
      e.right.length === 5 &&
      [e.left, e.right, e.done, e.miss, e.hints].every((n) => k(n) && n.every((t) => D(t) === e.n)) &&
      (s = i);
  } catch {}
  let a = s.round,
    _;
  function E(i) {
    const e = getById("toast");
    e.textContent = i;
    e.style.opacity = 1;
    clearTimeout(_);
    _ = setTimeout(() => (e.style.opacity = 0), 2050);
  }
  function y() {
    try {
      localStorage.setItem(oi, JSON.stringify(s));
    } catch {
      R && ((R = false), E("当前浏览器无法保存进度"));
    }
  }
  const w = new Audio(),
    z = new Audio();
  w.preload = z.preload = "none";
  function ai(i, e, n) {
    var t;
    i.pause();
    i.src = e;
    i.volume = n;
    try {
      (t = i.play()) == null ||
        t.catch((I) => {
          I.name !== "AbortError" && i === w && E("播放失败，请再点一次");
        });
    } catch {}
  }
  function g(i) {
    s.sound && ai(z, "audio/" + i + ".mp3?v=" + di[i], i === "star" ? 0.28 : 0.5);
  }
  function Y(i, e = false) {
    (!e && !s.sound) || ai(w, "audio/" + O[i][4] + ".mp3", 0.94);
  }
  const Ii = (i) => "一" + O[i][0][0],
    T = (i) => O[i][0].slice(1),
    b = (i) => "一" + O[i][0];
  function li(i) {
    const e = O[i][1];
    return (/[àòèìùǜ]/.test(e) ? "yí " : "yì ") + e;
  }
  const B = (i) =>
    `<i class="sprite" aria-hidden="true" style="--sheet:url('${Li[D(i)]}');--x:${(i % 5) * 25}%"></i>`;
  function ii(i, e) {
    const n = i === "l",
      t = n ? Ii(e) : T(e),
      I = n ? li(e) : O[e][2];
    return `<button type="button" class="card ${i}" data-side="${i}" data-id="${e}" aria-label="${t}" id="${i}${e}">${n ? "" : B(e)}<span class="word">${s.py ? "<small>" + I + "</small>" : ""}<b>${t}</b></span><i class="nub"></i></button>`;
  }
  let r = null,
    C = -1,
    F,
    P,
    c = null,
    U = 0,
    q,
    ri = "",
    u;
  function v(i, e = "") {
    getById("message").className = e;
    getById("message").innerHTML = i;
  }
  function M() {
    if (a.done.length === 5)
      v(`<button data-a="win">${l("tick")} 本关完成，查看成绩 ${l("arrow")}</button>`, "good");
    else if (r) {
      const { side: i, id: e } = r;
      v(
        i === "l" ? `哪张图能配上 <b>“${Ii(e)}”</b>？` : `给 <strong>“${T(e)}”</strong> 找一个合适的量词吧！`,
      );
    } else v(`${l("touch")}点选或拖动，把<b>量词</b>和<strong>图片</strong>连起来`);
  }
  function A() {
    const i = a;
    getById("level").innerHTML = l("grid") + "第 " + (i.n + 1) + " 关" + l("down");
    getById("level").setAttribute("aria-label", "第 " + (i.n + 1) + " 关，选择关卡");
    getById("points").innerHTML = l("star") + s.stars.length;
    getById("points").setAttribute("aria-label", "我的星星 " + s.stars.length + " 颗");
    getById("count").textContent = i.done.length + " / 5";
    getById("track").innerHTML = i.left
      .map((e, n) => `<i class="${n < i.done.length ? "on" : ""}"></i>`)
      .join("");
    getById("py").setAttribute("aria-pressed", s.py);
    getById("sound").setAttribute("aria-pressed", s.sound);
    getById("sound").setAttribute("aria-label", s.sound ? "关闭音效和自动朗读" : "开启音效和自动朗读");
    getById("sound").innerHTML = l(s.sound ? "audio" : "mute");
    getById("help").innerHTML = l("help");
    getById("book").innerHTML = l("book") + "图鉴";
    getById("hint").innerHTML = i.done.length === 5 ? l("star") + "成绩" : l("tip") + "提示";
    getById("errors").innerHTML = l("errors") + "错题本" + (s.wrong.length ? `<i>${s.wrong.length}</i>` : "");
  }
  function Q() {
    clearTimeout(P);
    getById("left").innerHTML = a.left.map((i) => ii("l", i)).join("");
    getById("right").innerHTML = a.right.map((i) => ii("r", i)).join("");
    A();
    J();
    M();
  }
  function J() {
    for (const i of L.querySelectorAll(".card")) {
      const e = +i.dataset.id,
        n = i.dataset.side,
        t = a.done.indexOf(e);
      i.classList.toggle("done", t !== -1);
      i.classList.toggle("tip", C === e);
      const I = (r == null ? undefined : r.side) === n && r.id === e;
      i.classList.toggle("pick", I);
      i.setAttribute("aria-pressed", I);
      t !== -1 && (i.style.setProperty("--path", $[t]), i.setAttribute("aria-label", b(e) + "，点击重听"));
    }
    x();
  }
  function H(i) {
    const e = i.querySelector(".nub");
    return [
      i.offsetLeft + e.offsetLeft + i.clientLeft + e.offsetWidth / 2,
      i.offsetTop + e.offsetTop + i.clientTop,
    ];
  }
  function ei(i, e, n, t = false) {
    let I = (i[0] + e[0]) / 2;
    const m = `M${i[0]} ${i[1]} C${I} ${i[1]},${I} ${e[1]},${e[0]} ${e[1]}`;
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${m}" stroke="#fff" stroke-width="9"/><path d="${m}" stroke="${n}" stroke-width="5" ${t ? 'stroke-dasharray="5 7"' : ""}/></g>`;
  }
  function x() {
    let i = a.done.map((e, n) => ei(H(getById("l" + e)), H(getById("r" + e)), $[n])).join("");
    if (c != null && c.drag) {
      let e = L.getBoundingClientRect();
      i += ei(H(c.src), [c.x - e.left, c.y - e.top], "#158aca", true);
    }
    pi.innerHTML = i;
  }
  function gi() {
    const i = a.done[4];
    F = setTimeout(() => {
      h.hidden && a.done[4] === i && V(true);
    }, 1550);
  }
  function ji(i, e) {
    const n = i.side === "l" ? i.id : e.id,
      t = i.side === "r" ? i.id : e.id;
    if (((r = null), (C = -1), w.pause(), t !== n)) {
      W(a.miss, t);
      W(s.wrong, t);
      const I = [getById("l" + n), getById("r" + t)];
      for (let m of I) m.classList.add("wrong");
      v(`“${T(t)}”还有更合适的量词，再试试！`, "oops");
      P = setTimeout(() => I.forEach((m) => m.classList.remove("wrong")), 460);
      g("retry");
    } else
      (W(a.done, t),
        !a.miss.includes(t) && !a.hints.includes(t) && (W(s.stars, t), ti(s.wrong, t)),
        a.done.length === 5 && (W(s.won, a.n), gi()),
        v(
          `${l("tick")}<button data-a="explain" data-id="${t}">${b(t)}，答对啦！ 查看讲解 ${l("arrow")}</button>`,
          "good",
        ),
        g("star"),
        Y(t));
    J();
    A();
    y();
  }
  function ui(i) {
    if (!i) return;
    clearTimeout(P);
    for (let n of L.querySelectorAll(".wrong")) n.classList.remove("wrong");
    const e = {
      id: +i.dataset.id,
      side: i.dataset.side,
    };
    if (a.done.includes(e.id)) {
      Y(e.id, true);
      a.done.length !== 5
        ? v(
            `<button data-a="explain" data-id="${e.id}">${l("audio")} ${b(e.id)} · 查看讲解 ${l("arrow")}</button>`,
            "good",
          )
        : M();
      return;
    }
    !r || r.side === e.side
      ? ((r = (r == null ? undefined : r.id) === e.id ? null : e),
        (r == null ? undefined : r.id) !== C && (C = -1),
        g("tap"),
        J(),
        M())
      : ji(r, e);
  }
  function bi() {
    if (a.done.length === 5) {
      V();
      return;
    }
    const i = (r == null ? undefined : r.id) ?? a.left.find((e) => !a.done.includes(e));
    C = i;
    W(a.hints, i);
    s.stars.includes(i) || W(s.wrong, i);
    r = {
      side: "l",
      id: i,
    };
    v(`试试连起亮着的两张卡 · ${b(i)}`);
    J();
    A();
    y();
    Y(i, true);
  }
  function ci(i, e) {
    var t;
    const n = (t = document.elementFromPoint(i, e)) == null ? undefined : t.closest(".card:not(.done)");
    return n && L.contains(n) ? n : null;
  }
  L.addEventListener("pointerdown", (i) => {
    U = 0;
    const e = i.target.closest(".card:not(.done)");
    !e ||
      i.button !== 0 ||
      !i.isPrimary ||
      ((c = {
        src: e,
        x0: i.clientX,
        y0: i.clientY,
        id: i.pointerId,
        drag: false,
      }),
      e.setPointerCapture(i.pointerId));
  });
  L.addEventListener("pointermove", (i) => {
    const e = c;
    if (!e || e.id !== i.pointerId || (!e.drag && Math.hypot(i.clientX - e.x0, i.clientY - e.y0) < 8)) return;
    e.drag = true;
    e.x = i.clientX;
    e.y = i.clientY;
    const n = ci(e.x, e.y);
    for (const t of L.querySelectorAll(".card"))
      t.classList.toggle("over", t === n && t.dataset.side !== e.src.dataset.side);
    x();
  });
  function N() {
    c = null;
    for (const i of L.querySelectorAll(".over")) i.classList.remove("over");
    x();
  }
  L.addEventListener("pointerup", (i) => {
    if ((c == null ? undefined : c.id) !== i.pointerId) return;
    const e = c;
    if ((N(), !e.drag)) return;
    U = performance.now() + 230;
    const n = ci(i.clientX, i.clientY);
    r = {
      id: +e.src.dataset.id,
      side: e.src.dataset.side,
    };
    C = -1;
    n && n.dataset.side !== r.side ? ui(n) : (J(), M());
  });
  L.addEventListener("pointercancel", N);
  L.addEventListener("lostpointercapture", (i) => {
    (c == null ? undefined : c.id) === i.pointerId && N();
  });
  L.addEventListener("click", (i) => {
    (i.detail > 0 && performance.now() < U) || ui(i.target.closest(".card"));
  });
  function X(i) {
    clearTimeout(F);
    Z();
    w.pause();
    r = null;
    C = -1;
    c = null;
    s.round = a = si(i);
    Q();
    y();
    g("sail");
  }
  function d(i, e, n = false) {
    return `<button class="btn ${n ? "primary" : ""}" data-a="${i}">${e}</button>`;
  }
  function j(i, e, n, t = "") {
    h.hidden && (q = document.activeElement);
    ri = i;
    c && N();
    h.hidden = false;
    document.body.classList.add("lock");
    document.querySelector("main").setAttribute("inert", "");
    p.innerHTML = `<div class="bar"><h2 id="dlgtitle">${e}</h2><button class="close" aria-label="关闭" data-a="close">${l("close")}</button></div><div class="body">${n}</div>${t ? '<div class="bar2">' + t + "</div>" : ""}`;
    p.focus({
      preventScroll: true,
    });
  }
  function Z() {
    h.hidden ||
      (document.body.classList.remove("lock"),
      document.querySelector("main").removeAttribute("inert"),
      (ri = ""),
      (p.innerHTML = ""),
      (h.hidden = true),
      a.done.length === 5 && M(),
      q &&
        q.isConnected &&
        q.focus({
          preventScroll: true,
        }));
  }
  function Ci() {
    const i = Array.from(
      {
        length: 20,
      },
      (e, n) => {
        const t = K(n).filter((I) => s.stars.includes(I)).length;
        return `<button class="mini ${a.n === n ? "active" : ""} ${s.won.includes(n) ? "won" : ""}" data-a="goto" data-id="${n}" aria-label="第${n + 1}关，${t}颗星${s.won.includes(n) ? "，已完成" : ""}">${n + 1}<small>${l("star")}${t}/5</small></button>`;
      },
    ).join("");
    j(
      "levels",
      "选择关卡",
      `<div class="center muted">已完成 ${s.won.length} / 20 关 · 每关 5 组<br>切换关卡会重新出题，星星和错题都会保留。</div><div class="levels">${i}</div>`,
      d("again", l("replay") + "重玩本关") + d("close", "继续游戏", true),
    );
  }
  function wi() {
    j(
      "stats",
      "我的星星",
      `<div class="center"><span class="heroicon">${l("star")}</span><b class="tally">${s.stars.length} / 100</b><p>通过 ${s.won.length} 关 · 还有 ${s.wrong.length} 组待复习</p><p class="muted">每张图在一轮里首次配对正确且没用提示，就能点亮一颗星。重玩可补星，同一张图只计一次。</p></div>`,
      d("errors", "复习错题") + d("levels", "选择关卡", true),
    );
  }
  function Wi() {
    j(
      "help",
      "怎么玩",
      '<div class="info"><p><b>① 找朋友</b><br>左右各点一张卡，或者从一张卡拖到另一张卡。从哪边开始都可以。再点一次可以取消选择。</p><p><b>② 听一听</b><br>配对成功就会读出短语，点已连好的卡片可以重听。关闭声音后，仍可手动点读。点“拼音”能显示读音。</p><p><b>③ 集星星</b><br>每张图第一次就独立答对，能得一颗星。答错或使用提示后，重玩本关可以补星。</p><p><b>④ 练一练</b><br>点“错题本”专练易错搭配。在“图鉴”里可以看讲解、听读音。有些事物能用不同量词，请按图意选本关最合适的搭配。</p><p class="muted">进度只保存在当前浏览器。点左上角的关卡按钮，可换关或重玩。</p></div>',
      d("close", "我知道了", true),
    );
  }
  function G(i) {
    return `<button class="row" data-a="read" data-id="${i}" aria-label="听读${b(i)}">${B(i)}<div><small>${li(i)} ${O[i][2]}</small><b>${b(i)}</b><small>${O[i][3]}</small></div>${l("audio")}</button>`;
  }
  function vi() {
    const i = Array.from(
      {
        length: 20,
      },
      (n, t) => `<option value="${t}" ${a.n === t ? "selected" : ""}>第 ${t + 1} 关</option>`,
    ).join("");
    j(
      "book",
      "量词图鉴",
      `<div class="tools"><select id="range" aria-label="图鉴范围"><option value="-1">全部 100 组</option>${i}</select><input type="search" aria-label="搜索量词或事物" id="find" placeholder="搜量词或事物" maxlength="20"></div><div id="rows"></div>`,
      d("close", "返回游戏", true),
    );
    const e = () => {
      let n = +getById("range").value,
        t = getById("find").value.trim();
      t && ((n = -1), (getById("range").value = "-1"));
      const I = O.map((m, S) => S).filter((m) => (n < 0 || n === D(m)) && b(m).includes(t));
      getById("rows").innerHTML = I.length
        ? `<div class="center muted">共 ${I.length} 组 · 点击卡片听读</div>` + I.map(G).join("")
        : '<p class="center muted">没有找到，试试别的字吧。</p>';
    };
    getById("range").onchange = () => {
      getById("find").value = "";
      e();
    };
    getById("find").oninput = e;
    e();
  }
  function hi() {
    const i = s.wrong.length;
    j(
      "errors",
      "错题本",
      i
        ? `<div class="muted center">还要练习 ${i} 组 · 点击卡片听读</div>` +
            s.wrong.slice().reverse().map(G).join("")
        : `<div class="center"><span class="heroicon">${l("tick")}</span><h3>暂时没有错题</h3><p class="muted">配对时出错的图片会收在这里。</p></div>`,
      i ? d("close", "返回") + d("review", "开始复习", true) : d("close", "继续游戏", true),
    );
  }
  function ni() {
    if (u.index >= u.items.length) {
      const n = u.items.length;
      j(
        "summary",
        "复习完成",
        `<div class="center"><span class="heroicon">${l("tick")}</span><h3>本轮独立答对 ${u.got} / ${n} 组</h3><p class="muted">${s.wrong.length ? "易错的搭配还在错题本里，再来一次吧。" : "错题已全部掌握，继续去闯关吧！"}</p></div>`,
        (s.wrong.length ? d("review", "再练一次") : "") + d("close", "回到游戏", true),
      );
      return;
    }
    const i = u.items[u.index],
      e = f([i, ...f(K(D(i)).filter((n) => i !== n)).slice(0, 2)]);
    u.tried = false;
    u.solved = false;
    j(
      "quiz",
      "错题复习",
      `<p class="center muted">第 ${u.index + 1} / ${u.items.length} 题 · 选出最合适的量词</p><div class="answer">${B(i)}一（ ）${T(i)}</div><div class="options">${e.map((n) => `<button data-a="option" data-id="${n}">${O[n][0][0]}</button>`).join("")}</div><div class="center" id="result" role="status"></div>`,
    );
  }
  function fi(i, e) {
    if (u.solved || i.disabled) return;
    const n = u.items[u.index];
    if (n !== e) {
      i.disabled = true;
      i.classList.add("no");
      u.tried = true;
      getById("result").textContent = "再看看图片，换个量词试试。";
      g("retry");
      return;
    }
    u.solved = true;
    i.classList.add("yes");
    for (const t of p.querySelectorAll(".options button")) t.disabled = true;
    u.tried || (u.got++, ti(s.wrong, n), y(), A());
    g("star");
    Y(n);
    getById("result").innerHTML =
      `<b>${b(n)}，答对啦！</b><p class="muted">${O[n][3]}</p><p class="muted">${u.tried ? "这组先保留，下次独立答对就能移出。" : "已从错题本移出。"}</p>`;
    p.insertAdjacentHTML(
      "beforeend",
      `<div class="bar2">${d("quizNext", u.index + 1 === u.items.length ? "查看复习结果" : "下一题", true)}</div>`,
    );
  }
  function yi() {
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
      for (let i = 0; i < 32; i++) {
        const e = document.createElement("i");
        e.className = "conf";
        e.style.cssText = `left:${Math.random() * 97}%;--color:${[...$, "#ffdd45"][i % 6]};animation-delay:${Math.random() * 0.42}s`;
        document.body.append(e);
        setTimeout(() => e.remove(), 2350);
      }
  }
  function V(i = false) {
    clearTimeout(F);
    const e = a.done.filter((t) => !a.hints.includes(t) && !a.miss.includes(t)).length,
      n = s.won.length === 20;
    i && (g(e === 5 ? "crown" : "shore"), yi());
    j(
      "win",
      n ? "20 关全部通过！" : `第 ${a.n + 1} 关挑战成功`,
      `<div class="center"><div class="heroicon">${l("star")}</div><h3>${e === 5 ? "五组全对，太棒了！" : "本轮独立答对 " + e + " / 5 组"}</h3><p class="muted">累计点亮 ${s.stars.length} 颗星 · 点击下面的卡片听读</p></div>${K(a.n).map(G).join("")}`,
      d("again", l("replay") + "再玩一次") +
        d(n ? "levels" : "next", n ? "选择关卡" : (a.n === 19 ? "继续闯关" : "下一关") + l("arrow"), true),
    );
  }
  function Mi(i) {
    const e = i.dataset.a,
      n = +i.dataset.id;
    switch (e) {
      case "sound":
        s.sound = !s.sound;
        w.pause();
        z.pause();
        g("tap");
        A();
        y();
        E(s.sound ? "已开启音效和自动朗读" : "已关闭音效和自动朗读");
        break;
      case "py":
        s.py = !s.py;
        Q();
        y();
        g("tap");
        break;
      case "help":
        Wi();
        break;
      case "levels":
        Ci();
        break;
      case "stats":
        wi();
        break;
      case "close":
        Z();
        break;
      case "goto":
        n === a.n && a.done.length !== 5 ? Z() : X(n);
        break;
      case "again":
        X(a.n);
        break;
      case "next":
        X(
          a.n === 19
            ? Array.from(
                {
                  length: 20,
                },
                (t, I) => I,
              ).find((t) => !s.won.includes(t))
            : a.n + 1,
        );
        break;
      case "win":
        V();
        break;
      case "book":
        vi();
        break;
      case "errors":
        hi();
        break;
      case "hint":
        bi();
        break;
      case "review":
        u = {
          index: 0,
          items: f(s.wrong),
          got: 0,
        };
        ni();
        break;
      case "option":
        fi(i, n);
        break;
      case "quizNext":
        u.index++;
        ni();
        break;
      case "explain":
        j("explain", "为什么这样搭配", G(n), d("close", "返回游戏", true));
        break;
      case "read":
        p.querySelectorAll(".reading").forEach((t) => t.classList.remove("reading"));
        i.classList.add("reading");
        Y(n, true);
        break;
    }
  }
  document.addEventListener("click", (i) => {
    const e = i.target.closest("[data-a]");
    if (e && !e.disabled) {
      Mi(e);
      return;
    }
    i.target === h && Z();
  });
  w.onended = () => p.querySelectorAll(".reading").forEach((i) => i.classList.remove("reading"));
  document.addEventListener("keydown", (i) => {
    if (h.hidden) {
      i.key === "Escape" && ((r = null), (C = -1), J(), M());
      return;
    }
    if (i.key === "Escape") {
      Z();
      return;
    }
    if (i.key === "Tab") {
      const e = Array.from(p.querySelectorAll("button:not(:disabled),select,input"));
      i.shiftKey && (document.activeElement === e[0] || document.activeElement === p)
        ? (i.preventDefault(), e[e.length - 1].focus())
        : !i.shiftKey && document.activeElement === e[e.length - 1] && (i.preventDefault(), e[0].focus());
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden && (w.pause(), z.pause());
  });
  window.addEventListener("resize", x);
  "ResizeObserver" in window && new ResizeObserver(x).observe(L);
  for (let i = 0; i < 24; i++) {
    const e = document.createElement("i");
    e.style.cssText = `--size:${8 + ((i * 17) % 31)}px;--d:${15 + (i % 14)}s;--x:${(i * 39) % 100}%;--delay:-${(i * 11) % 23}s`;
    document.querySelector(".ocean").append(e);
  }
  Q();
})();
