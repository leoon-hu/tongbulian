"use strict";

(() => {
  const F = [
      {
        title: "四和十",
        a: "四",
        b: "十是",
        opts: ["四", "十"],
        key: "s / sh",
        tip: "先慢读“四、十”，再把“是”放回句子。读“四”时舌尖靠前，读“十”时舌尖稍稍翘起。",
        lines: [
          ["四是四，", ["sì", "shì", "sì"], "df1308f96287"],
          ["十是十。", ["shí", "shì", "shí"], "83e36e2bd098"],
          ["十四是十四，", ["shí", "sì", "shì", "shí", "sì"], "0ea5bb977f52"],
          ["四十是四十。", ["sì", "shí", "shì", "sì", "shí"], "1718a40f1ed7"],
        ],
      },
      {
        title: "小刘遛牛",
        a: "刘遛柳",
        b: "牛",
        opts: ["牛", "刘"],
        key: "n / l",
        tip: "读“牛”让气流从鼻腔出来，读“刘”让气流从舌头两边出来。先把两个音读清，再连起来。",
        lines: [
          ["小刘牵小牛，", ["xiǎo", "liú", "qiān", "xiǎo", "niú"], "cda0db11030c"],
          ["小牛跟小刘。", ["xiǎo", "niú", "gēn", "xiǎo", "liú"], "ef7f07621e6e"],
          ["柳树底下走，", ["liǔ", "shù", "dǐ", "xià", "zǒu"], "2d430cfe46e0"],
          ["小刘遛小牛。", ["xiǎo", "liú", "liú", "xiǎo", "niú"], "c64816ba2cf2"],
        ],
      },
      {
        title: "花猫戴花帽",
        a: "猫毛",
        b: "帽",
        opts: ["猫", "帽"],
        key: "māo / mào",
        tip: "“猫”平平地读，“帽”从高处落下来。先把“花猫”和“花帽”交替说两遍。",
        lines: [
          ["大花猫，", ["dà", "huā", "māo"], "8956c3699d8f"],
          ["戴花帽。", ["dài", "huā", "mào"], "13123b523bd6"],
          ["花帽沾猫毛，", ["huā", "mào", "zhān", "māo", "máo"], "2ef9783083a9"],
          ["猫毛沾花帽。", ["māo", "máo", "zhān", "huā", "mào"], "410634ae9783"],
        ],
      },
      {
        title: "瓜和花",
        a: "瓜",
        b: "花",
        opts: ["瓜", "花"],
        key: "g / h",
        tip: "先说“瓜、花”，再说“瓜花、花瓜”。两个字都要把后面的“ua”读圆。",
        lines: [
          ["瓜藤开花，", ["guā", "téng", "kāi", "huā"], "68a1fba24278"],
          ["花下结瓜。", ["huā", "xià", "jiē", "guā"], "28032614ea3b"],
          ["小花爱画瓜，", ["xiǎo", "huā", "ài", "huà", "guā"], "5f52028c9cf7"],
          ["小瓜爱画花。", ["xiǎo", "guā", "ài", "huà", "huā"], "28db4b95c50e"],
        ],
      },
      {
        title: "小鹿走小路",
        a: "鹿路",
        b: "兔",
        opts: ["路", "兔"],
        key: "l / t",
        tip: "“鹿”和“路”同音。读到“兔”时，舌尖轻轻弹开，别把小兔也念成小鹿。",
        lines: [
          ["小鹿走小路，", ["xiǎo", "lù", "zǒu", "xiǎo", "lù"], "8816e00a565f"],
          ["小兔让小鹿。", ["xiǎo", "tù", "ràng", "xiǎo", "lù"], "da6db679e030"],
          ["小鹿让小兔，", ["xiǎo", "lù", "ràng", "xiǎo", "tù"], "e72fd39ee908"],
          ["一起走小路。", ["yì", "qǐ", "zǒu", "xiǎo", "lù"], "a3260a2f38e8"],
        ],
      },
      {
        title: "蓝篮子",
        a: "蓝篮兰",
        b: "南拿",
        opts: ["蓝", "南"],
        key: "lán / nán",
        tip: "试着交替读“蓝、南”。“蓝”从舌头两边出气，“南”让声音经过鼻腔。",
        lines: [
          ["兰兰提蓝篮，", ["lán", "lán", "tí", "lán", "lán"], "1e7dcd1d2c3d"],
          ["南南拿蓝伞。", ["nán", "nán", "ná", "lán", "sǎn"], "d29d02b77031"],
          ["蓝篮兰兰提，", ["lán", "lán", "lán", "lán", "tí"], "7ae7453cfe78"],
          ["蓝伞南南拿。", ["lán", "sǎn", "nán", "nán", "ná"], "eaec91ace82d"],
        ],
      },
      {
        title: "兜里有豆",
        a: "豆",
        b: "兜",
        opts: ["豆", "兜"],
        key: "dòu / dōu",
        tip: "“兜”读第一声，“豆”读第四声。把“兜里有豆”连起来，再换顺序。",
        lines: [
          ["兜里有豆，", ["dōu", "lǐ", "yǒu", "dòu"], "017d19421195"],
          ["豆在兜里。", ["dòu", "zài", "dōu", "lǐ"], "1c240607898e"],
          ["豆豆提着兜，", ["dòu", "dòu", "tí", "zhe", "dōu"], "e103c86a98a7"],
          ["兜里装着豆。", ["dōu", "lǐ", "zhuāng", "zhe", "dòu"], "701a6fa71040"],
        ],
      },
      {
        title: "吃葡萄",
        a: "葡皮",
        b: "吐萄",
        opts: ["葡", "吐"],
        key: "p / t",
        tip: "先分开练“葡萄”和“吐皮”，再连起来。读“葡”要先合住双唇，读“吐”改用舌尖发力。",
        lines: [
          ["吃葡萄，", ["chī", "pú", "tao"], "41e601084ddd"],
          ["不吐葡萄皮。", ["bù", "tǔ", "pú", "tao", "pí"], "d851b23dbb8f"],
          ["不吃葡萄，", ["bù", "chī", "pú", "tao"], "e86b2035770c"],
          ["倒吐葡萄皮。", ["dào", "tǔ", "pú", "tao", "pí"], "9dd6f719b578"],
        ],
      },
      {
        title: "红凤凰",
        a: "红黄花画",
        b: "凤粉",
        opts: ["黄", "凤"],
        key: "h / f",
        tip: "“凤”用上齿轻触下唇，“黄”让双唇离开。先读准颜色，再接上“凤凰”。",
        lines: [
          ["红凤凰，", ["hóng", "fèng", "huang"], "8c1b632ef460"],
          ["黄凤凰。", ["huáng", "fèng", "huang"], "e902d7c22258"],
          ["粉红凤凰花凤凰，", ["fěn", "hóng", "fèng", "huang", "huā", "fèng", "huang"], "87dcdc0e6c41"],
          ["红黄凤凰画满墙。", ["hóng", "huáng", "fèng", "huang", "huà", "mǎn", "qiáng"], "c8923d92cc43"],
        ],
      },
      {
        title: "白石塔",
        a: "白搬",
        b: "搭塔",
        opts: ["白", "塔"],
        key: "b / t",
        tip: "先说“白石、白塔”，再加上“搭”。分清哪个“塔”是建筑，哪个“搭”是动作。",
        lines: [
          ["白石白又滑，", ["bái", "shí", "bái", "yòu", "huá"], "f0914b767e54"],
          ["搬来白石搭白塔。", ["bān", "lái", "bái", "shí", "dā", "bái", "tǎ"], "379822fb609d"],
          ["白塔白石搭，", ["bái", "tǎ", "bái", "shí", "dā"], "4b4f1058dbb1"],
          ["搭好白塔白又滑。", ["dā", "hǎo", "bái", "tǎ", "bái", "yòu", "huá"], "fb317bb75189"],
        ],
      },
      {
        title: "小鼓和老虎",
        a: "鼓",
        b: "虎",
        opts: ["鼓", "虎"],
        key: "g / h",
        tip: "先读“打鼓”和“老虎”，再读“鼓声”和“虎声”。留心末尾的“鼓、虎”别互换。",
        lines: [
          ["山下敲小鼓，", ["shān", "xià", "qiāo", "xiǎo", "gǔ"], "164437978d4b"],
          ["山上有老虎。", ["shān", "shàng", "yǒu", "lǎo", "hǔ"], "2b6ff61778bd"],
          ["小鼓咚咚响，", ["xiǎo", "gǔ", "dōng", "dōng", "xiǎng"], "fbe874d27c66"],
          ["老虎学敲鼓。", ["lǎo", "hǔ", "xué", "qiāo", "gǔ"], "32b782f66a84"],
        ],
      },
      {
        title: "过桥瞧小鸟",
        a: "桥瞧巧",
        b: "鸟小",
        opts: ["桥", "鸟"],
        key: "qiáo / niǎo",
        tip: "把“小桥、小鸟”配成一组慢读。“桥”向上扬，“鸟”先往低处走。",
        lines: [
          ["桥上有小巧，", ["qiáo", "shàng", "yǒu", "xiǎo", "qiǎo"], "ec4a1cef3892"],
          ["桥下有小鸟。", ["qiáo", "xià", "yǒu", "xiǎo", "niǎo"], "bfdf490cc4bf"],
          ["小巧过桥瞧小鸟，", ["xiǎo", "qiǎo", "guò", "qiáo", "qiáo", "xiǎo", "niǎo"], "36bf7813f570"],
          ["小鸟抬头瞧小巧。", ["xiǎo", "niǎo", "tái", "tóu", "qiáo", "xiǎo", "qiǎo"], "8ba5e2b84feb"],
        ],
      },
      {
        title: "盆和瓶",
        a: "盆",
        b: "瓶平",
        opts: ["盆", "瓶"],
        key: "en / ing",
        tip: "“盆”的末尾舌尖往上靠，“瓶”的末尾让舌根抬起。先读“盆碰瓶”，再倒过来。",
        lines: [
          ["桌上摆个盆，", ["zhuō", "shàng", "bǎi", "ge", "pén"], "5518699926aa"],
          ["盆旁放个瓶。", ["pén", "páng", "fàng", "ge", "píng"], "10b88a9ab23e"],
          ["盆碰瓶、瓶碰盆，", ["pén", "pèng", "píng", "píng", "pèng", "pén"], "b3b86f3bf017"],
          ["扶稳了瓶再端盆。", ["fú", "wěn", "le", "píng", "zài", "duān", "pén"], "c8b2494bb101"],
        ],
      },
      {
        title: "山前和山后",
        a: "山石上",
        b: "三伞",
        opts: ["山", "三"],
        key: "sh / s",
        tip: "“山上”和“三把伞”分开练。听见“山”让舌尖稍翘，换成“三”时放平。",
        lines: [
          ["山前有三把伞，", ["shān", "qián", "yǒu", "sān", "bǎ", "sǎn"], "0d67dd8c3ede"],
          ["山后有三块石。", ["shān", "hòu", "yǒu", "sān", "kuài", "shí"], "d504198b6547"],
          ["山前小伞遮石头，", ["shān", "qián", "xiǎo", "sǎn", "zhē", "shí", "tou"], "b5be9c496216"],
          ["山后石头压小伞。", ["shān", "hòu", "shí", "tou", "yā", "xiǎo", "sǎn"], "ac3930203742"],
        ],
      },
      {
        title: "清风吹青松",
        a: "青清轻",
        b: "松风",
        opts: ["青", "松"],
        key: "q / s",
        tip: "把“清风”和“青松”各念一遍。读“青”时嘴角展开，读“松”时双唇收圆。",
        lines: [
          ["清风轻轻吹，", ["qīng", "fēng", "qīng", "qīng", "chuī"], "b16f296a813a"],
          ["青松轻轻动。", ["qīng", "sōng", "qīng", "qīng", "dòng"], "8f12abe60f5e"],
          ["清风吹动青松树，", ["qīng", "fēng", "chuī", "dòng", "qīng", "sōng", "shù"], "6c4d7a2bfc92"],
          ["青松迎着清风舞。", ["qīng", "sōng", "yíng", "zhe", "qīng", "fēng", "wǔ"], "c5c875441e1d"],
        ],
      },
      {
        title: "小船和木床",
        a: "船穿",
        b: "床窗",
        opts: ["船", "床"],
        key: "an / ang",
        tip: "先练“船、床”。“船”结尾舌尖上靠，“床”结尾舌根抬起。别把前鼻音和后鼻音混在一起。",
        lines: [
          ["窗前一张床，", ["chuāng", "qián", "yì", "zhāng", "chuáng"], "02a625f7b709"],
          ["窗外一条船。", ["chuāng", "wài", "yì", "tiáo", "chuán"], "535078504c74"],
          ["坐在床上看小船，", ["zuò", "zài", "chuáng", "shàng", "kàn", "xiǎo", "chuán"], "581e7f611144"],
          ["坐在船上望小床。", ["zuò", "zài", "chuán", "shàng", "wàng", "xiǎo", "chuáng"], "c864f428c31f"],
        ],
      },
      {
        title: "扁担和板凳",
        a: "扁板",
        b: "担凳",
        opts: ["板", "担"],
        key: "b / d",
        tip: "“扁担、板凳”先各读两遍。后两句在“扁担、板凳”之间稍停一下，先看清谁碰谁。",
        lines: [
          ["扁担长，", ["biǎn", "dan", "cháng"], "20333bf45998"],
          ["板凳宽。", ["bǎn", "dèng", "kuān"], "1d64129c2f5e"],
          ["扁担靠在板凳旁，", ["biǎn", "dan", "kào", "zài", "bǎn", "dèng", "páng"], "ee0ddf06b400"],
          ["板凳一晃碰扁担。", ["bǎn", "dèng", "yì", "huǎng", "pèng", "biǎn", "dan"], "cc6b4dbc4ce7"],
        ],
      },
      {
        title: "黑化肥和灰化肥",
        a: "黑",
        b: "灰回",
        opts: ["黑", "灰"],
        key: "hēi / huī",
        tip: "把“黑”和“灰”放慢对比。读“灰”先拢圆双唇再展开，不要省掉开头的圆唇动作。",
        lines: [
          ["黑化肥，", ["hēi", "huà", "féi"], "158e73bc179b"],
          ["灰化肥。", ["huī", "huà", "féi"], "cdfa5669c3cf"],
          ["黑化肥发灰，", ["hēi", "huà", "féi", "fā", "huī"], "0b0e4a707199"],
          ["灰化肥发黑。", ["huī", "huà", "féi", "fā", "hēi"], "82148bbb198a"],
        ],
      },
      {
        title: "哥哥过河",
        a: "哥鸽过",
        b: "河喝荷",
        opts: ["哥", "河"],
        key: "g / h",
        tip: "先读“哥哥、鸽子”，再读“过河、喝水”。“哥”的开头短促，“喝”的开头可以稍拉长。",
        lines: [
          ["哥哥抱鸽过河，", ["gē", "ge", "bào", "gē", "guò", "hé"], "5813caa73793"],
          ["鸽子过河要喝水。", ["gē", "zi", "guò", "hé", "yào", "hē", "shuǐ"], "ebf0f13bf036"],
          ["哥哥弯腰把水舀，", ["gē", "ge", "wān", "yāo", "bǎ", "shuǐ", "yǎo"], "0d07337e96be"],
          ["鸽子喝水哥哥笑。", ["gē", "zi", "hē", "shuǐ", "gē", "ge", "xiào"], "232724261db6"],
        ],
      },
      {
        title: "七只气球",
        a: "七气球",
        b: "只纸",
        opts: ["七", "只"],
        key: "q / zh",
        tip: "“七”用舌面发音，“只”要稍稍翘起舌尖。“七只、七只”慢念几遍再一口气读。",
        lines: [
          ["七只气球挂纸条，", ["qī", "zhī", "qì", "qiú", "guà", "zhǐ", "tiáo"], "5a1ee9be588b"],
          ["七张纸条随风飘。", ["qī", "zhāng", "zhǐ", "tiáo", "suí", "fēng", "piāo"], "da4a3d3ac0f4"],
          ["纸条飘着追气球，", ["zhǐ", "tiáo", "piāo", "zhe", "zhuī", "qì", "qiú"], "8183f5508611"],
          ["气球带着纸条跑。", ["qì", "qiú", "dài", "zhe", "zhǐ", "tiáo", "pǎo"], "9e564bb5c2af"],
        ],
      },
      {
        title: "哥哥和弟弟",
        a: "哥给",
        b: "弟递",
        opts: ["哥", "弟"],
        key: "g / d",
        tip: "先把“哥哥给弟弟、弟弟给哥哥”读清。每句抓住第一个人名，别让送礼的人换了位置。",
        lines: [
          ["哥哥给弟弟递个梨，", ["gē", "ge", "gěi", "dì", "di", "dì", "ge", "lí"], "3f9d87e9f600"],
          ["弟弟给哥哥递支笔。", ["dì", "di", "gěi", "gē", "ge", "dì", "zhī", "bǐ"], "38c9ee057dbb"],
          ["哥哥拿笔画个梨，", ["gē", "ge", "ná", "bǐ", "huà", "ge", "lí"], "bc93fc232ef8"],
          ["弟弟拿梨看画笔。", ["dì", "di", "ná", "lí", "kàn", "huà", "bǐ"], "c466976c2fa7"],
        ],
      },
      {
        title: "小珍和小郑",
        a: "珍真针",
        b: "郑蒸",
        opts: ["针", "蒸"],
        key: "en / eng",
        tip: "“真”和“珍”同音，收音时舌尖往上靠。“郑”和“蒸”收音时让舌根抬起来。",
        lines: [
          ["小珍认真穿银针，", ["xiǎo", "zhēn", "rèn", "zhēn", "chuān", "yín", "zhēn"], "430a75c1c7a7"],
          ["小郑认真蒸花卷。", ["xiǎo", "zhèng", "rèn", "zhēn", "zhēng", "huā", "juǎn"], "b6391e7e8013"],
          ["小珍穿针又引线，", ["xiǎo", "zhēn", "chuān", "zhēn", "yòu", "yǐn", "xiàn"], "a876a624125a"],
          ["小郑蒸好大花卷。", ["xiǎo", "zhèng", "zhēng", "hǎo", "dà", "huā", "juǎn"], "f016777820d1"],
        ],
      },
      {
        title: "过枣桥",
        a: "早枣走",
        b: "找摘",
        opts: ["枣", "找"],
        key: "z / zh",
        tip: "读“枣”时舌尖靠前，读“找”时稍稍翘起。按“早起、找枣、摘枣”三组练。",
        lines: [
          ["早起走过小枣桥，", ["zǎo", "qǐ", "zǒu", "guò", "xiǎo", "zǎo", "qiáo"], "36ed68373c74"],
          ["枣桥旁边找红枣。", ["zǎo", "qiáo", "páng", "bian", "zhǎo", "hóng", "zǎo"], "22baef5ac558"],
          ["找到枣树摘红枣，", ["zhǎo", "dào", "zǎo", "shù", "zhāi", "hóng", "zǎo"], "c7fe2f995f5d"],
          ["摘好红枣过枣桥。", ["zhāi", "hǎo", "hóng", "zǎo", "guò", "zǎo", "qiáo"], "20b9c195e763"],
        ],
      },
      {
        title: "狮子和柿子",
        a: "狮石十",
        b: "柿四树",
        opts: ["狮", "柿"],
        key: "shī / shì",
        tip: "“狮”和“柿”一个平一个降，别忘了还有平舌音“四”。先说清数量，再接上物品。",
        lines: [
          ["石桥上有四只狮子，", ["shí", "qiáo", "shàng", "yǒu", "sì", "zhī", "shī", "zi"], "950e3c7a1555"],
          ["石桥下有十棵柿树。", ["shí", "qiáo", "xià", "yǒu", "shí", "kē", "shì", "shù"], "51156534ef92"],
          ["四只狮子瞧柿树，", ["sì", "zhī", "shī", "zi", "qiáo", "shì", "shù"], "423ffa03a148"],
          ["十棵柿树挂柿子。", ["shí", "kē", "shì", "shù", "guà", "shì", "zi"], "afe552313617"],
        ],
      },
    ],
    select = (e) => document.querySelector(e),
    A = (e) => [...document.querySelectorAll(e)],
    se = select("#app"),
    X = select("#shade"),
    h = select("#voice"),
    B = select("#fx"),
    Se = {
      user: '<circle cx="12" cy="7.4" r="4.1"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
      cup: '<path d="M6 3h12v7a6 6 0 1 1-12 0zM6 5H2v2q0 5 4.3 5m11.4 0Q22 12 22 7V5h-4m-6 11v5m-4 0h8"/>',
      duel: '<circle cx="9" cy="7.5" r="3.9"/><path d="M2 20v-1.4A4.6 4.6 0 0 1 6.6 14h4.8a4.6 4.6 0 0 1 4.6 4.6V20m.5-16a3.8 3.8 0 0 1 0 7.2M19 14.3q3 1.4 3 5.7"/>',
      ears: '<path d="M3 14v-2a9 9 0 1 1 18 0v2"/><rect x="3" y="12" width="5" height="8.5" rx="2"/><rect x="16" y="12" width="5" height="8.5" rx="2"/>',
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
      sound:
        '<path fill="currentColor" stroke="none" d="M2 8h4l5-4q2-1.4 2 1v14q0 2.4-2 1l-5-4H2Q1 16 1 15V9q0-1 1-1Z"/><path d="M16 8q3 4 0 8m3-11q5.8 7 0 14"/>',
      mute: '<path d="M3 8h4l5-4v16l-5-4H3zM16 9l6 6m-6 0 6-6"/>',
      help: '<circle cx="12" cy="12" r="9.6"/><path d="M9 9a3 3 0 1 1 4.6 2.5Q12 12.4 12 14m0 3v.16"/>',
      mic: '<rect x="8.2" y="2" width="7.6" height="13" rx="3.8"/><path d="M4.5 11.4a7.5 7.5 0 0 0 15 0M12 19v3m-3.5 0h7"/>',
      star: '<path stroke-width="1.6" fill="currentColor" d="M12 2l3.3 6.4 7 1.1-5.1 5 1.2 7-6.4-3.3-6.4 3.3 1.2-7-5.1-5 7-1.1Z"/>',
      prev: '<path stroke-width="3.2" d="M15 5 8 12l7 7"/>',
      next: '<path stroke-width="3.2" d="m9 5 7 7-7 7"/>',
      down: '<path d="m6 9 6 6 6-6"/>',
      play: '<path d="M6 4q0-2 2-1l13 8q1.6 1 0 2L8 21q-2 1-2-1z" fill="currentColor" stroke="none"/>',
      stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
      close: '<path d="m5 5 14 14m0-14L5 19"/>',
      check: '<path stroke-width="3" d="m4 12 5 5 11-11"/>',
      bulb: '<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4m-2-4v-6l-2-2m2 2 2-2"/>',
      timer: '<circle cx="12" cy="13.5" r="8.5"/><path d="M10 2h4m-2 3V2m7 6 2-2m-9 4v4l3 1"/>',
      refresh: '<path d="M20 11a8 8 0 1 0-1.6 6M20 5v6h-6"/>',
      wave: '<path stroke-width="2.6" d="M2 11v2m5-6v10M12 3v18m5-14v10m5-6v2"/>',
    },
    n = (e, t = 20) =>
      `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${Se[e]}</svg>`,
    r = (e, t, s = "", a = "", i = "") =>
      `<button type="button" data-a="${e}" class="${s}" ${a ? 'aria-label="' + a + '" title="' + a + '"' : ""} ${i}>${t}</button>`,
    be = "xl.tongue.24.v1",
    Ee = ["单人闯关", "双人擂台", "听音辨字"],
    ke = ["热身场", "进阶场", "擂主场"],
    ye = [0.75, 1, 1.25],
    ne = ["熊猫队", "小兔队"];
  let c = {
    level: 0,
    pinyin: true,
    fx: true,
    speed: 1,
    best: [],
    high: 0,
  };
  try {
    Object.assign(c, JSON.parse(localStorage.getItem(be)));
  } catch {}
  const j = () => {
    try {
      localStorage.setItem(be, JSON.stringify(c));
    } catch {}
  };
  let g = c.level,
    f = 0,
    d = "main",
    x = 0,
    y = [],
    T = false,
    p,
    Y,
    he,
    R = 0,
    K = 0,
    I,
    z = 0,
    w = "",
    G = -1;
  const L = () => F[g],
    H = (e) => String(e).padStart(2, "0"),
    Ce = () => c.best.reduce((e, t) => e + ((t == null ? undefined : t.stars) || 0), 0),
    Te = () => {
      var e;
      return !!(
        window.isSecureContext &&
        (e = navigator.mediaDevices) != null &&
        e.getUserMedia &&
        window.MediaRecorder &&
        URL.createObjectURL
      );
    },
    W = (e) => {
      var t;
      return ((t = window.__sound) == null ? undefined : t[e]) || "./audio/" + e + ".mp3";
    },
    oe = (e) =>
      `<span class="stars" aria-label="${e} 颗星">${[1, 2, 3].map((t) => `<i class="${e >= t ? "lit" : ""}">${n("star", 16)}</i>`).join("")}</span>`;
  function V(e, t = 2300) {
    const s = select("#toast");
    clearTimeout(he);
    s.textContent = e;
    s.hidden = false;
    he = setTimeout(() => (s.hidden = true), t);
  }
  function k(e) {
    c.fx && ((B.src = W(e)), B.play().catch(() => {}));
  }
  function we() {
    A(".sentence").forEach((s, a) => {
      s.classList.toggle("on", a === G);
      s.setAttribute("aria-pressed", String(a === G));
    });
    const e = select('[data-a="demo"]'),
      t = select('[data-a="listen"]');
    e && (e.innerHTML = n(w === "demo" ? "stop" : "play", 19) + (w === "demo" ? "停止示范" : "听示范"));
    t && (t.innerHTML = n(w === "quiz" ? "stop" : "sound", 26) + (w === "quiz" ? "停止播放" : "再听一遍"));
    A("[data-replay]").forEach((s) => {
      let a = w === "hear:" + s.dataset.replay;
      s.innerHTML = n(a ? "stop" : "play", 17) + (a ? "停止回放" : "回听录音");
    });
  }
  function u() {
    ++R;
    h.onended = h.onerror = null;
    h.pause();
    G = -1;
    w = "";
    we();
  }
  function C(e, t = 0) {
    let s = e === w && (e !== "line" || G === t);
    if ((u(), s)) return;
    w = e;
    const a = R;
    function i(o) {
      a === R &&
        (u(),
        V(
          (o == null ? undefined : o.name) === "NotAllowedError"
            ? "请再点一次播放"
            : "播放失败，请检查音频文件或网络",
        ));
    }
    function l(o) {
      var U;
      const E = e === "demo" || e === "line";
      G = E ? o : -1;
      let N = E
        ? W(L().lines[o][2])
        : e === "quiz"
          ? W(p.list[p.i].file)
          : (U = y[t]) == null
            ? undefined
            : U.url;
      if (!N) return i();
      h.onerror = i;
      h.onended = () => {
        a === R && (e === "demo" && o < 3 ? l(o + 1) : u());
      };
      h.src = N;
      h.playbackRate = E ? ye[c.speed] : 1;
      h.preservesPitch = true;
      we();
      h.play().catch(i);
    }
    l(t);
  }
  function le() {
    return `<div class="tools">${r("fx", n(c.fx ? "sound" : "mute", 19), "mini", c.fx ? "关闭音效" : "打开音效")}${r("help", n("help", 21), "mini", "玩法说明")}</div>`;
  }
  function ze() {
    return `<nav aria-label="选择玩法">${Ee.map((e, t) => r("mode:" + t, n(["cup", "duel", "ears"][t]) + e, t === f ? "active" : "", "", `aria-pressed="${t === f}"`)).join("")}</nav>`;
  }
  function Ke() {
    return `<div class="top">${r("levels", n("grid", 16) + "第 " + H(g + 1) + " 关" + n("down", 14), "lv", "选择关卡，第 " + (g + 1) + " 关")}<span class="tier">${ke[g >> 3]}</span><span class="grow"></span><span class="score">${n("star", 20)}${Ce()}<small>/ 72</small></span>${le()}</div>`;
  }
  function xe([e, t], s = L(), a = -1) {
    let i = 0;
    return [...e]
      .map((l) => {
        if (!/[一-龥]/.test(l)) return `<span class="pun">${l}</span>`;
        const o = i++;
        return o === a
          ? '<span class="hole">?</span>'
          : `<span class="word ${s.a.includes(l) ? "coral" : s.b.includes(l) ? "jade" : ""}"><small>${t[o]}</small>${l}</span>`;
      })
      .join("");
  }
  function Le(e = false) {
    const t = Math.max(...L().lines.map((s) => s[0].length));
    return `<div class="verses ${c.pinyin ? "" : "plain"} ${e ? "showtime" : ""} len${t}">${L()
      .lines.map((s, a) => {
        let i = `<span class="phrase">${xe(s)}</span>`;
        return e
          ? `<div class="sentence">${i}</div>`
          : r(
              "line:" + a,
              i + '<i class="speaker">' + n("sound", 16) + "</i>",
              "sentence",
              "点读第" + (a + 1) + "句，" + s[0],
            );
      })
      .join("")}</div>`;
  }
  const $ = (e, t, s) =>
      r(
        e,
        s + `<i class="switch ${t ? "checked" : ""}"></i>`,
        "toggle",
        "",
        'role="switch" aria-checked="' + t + '"',
      ),
    _ = (e) => `<h2><i></i>${e}<i></i></h2>`;
  function Ne() {
    const e = L(),
      t = c.best[g],
      s = f === 1;
    return `${Ke()}<div class="columns">
 <article class="paper">
 <div class="pageHead">${r("prev", n("prev", 17), "arrow", "上一关")}${_(e.title)}${r("next", n("next", 17), "arrow", "下一关")}</div>
 ${Le()}
 <div class="under">${r("tip", n("bulb", 17) + "发音窍门", "hint")}<span class="keys">${e.key}</span>${$("py", c.pinyin, "拼音")}</div>
 </article>
 <aside>
 <div class="practice"><div class="listenTitle">${n("wave", 18)}跟读练习</div>
 <div class="listenRow">${r("demo", n("play", 19) + "听示范", "gold")}<div class="speeds" role="group" aria-label="示范语速">${["慢速", "原速", "快速"].map((a, i) => r("speed:" + i, a, i === c.speed ? "picked" : "", "", `aria-pressed="${i === c.speed}"`)).join("")}</div></div>
 <div class="tipbox"><strong>${n("bulb", 17)}发音窍门</strong>${e.tip}</div>
 </div>
 <div class="battle">${s ? '<div class="duo"><b>熊猫队</b><em>VS</em><b>小兔队</b></div>' : ""}
 <div class="settings"><span>${n("cup", 17)}${s ? "同题轮流读" : "读准最重要"} </span>${$("rec", T, "录音回听")}</div>
 ${r("start", n("mic", 25) + (s ? "开始双人赛" : "上台挑战"), "primary")}
 <div class="best">${s ? "每人一次，读准的句数多就赢" : t ? oe(t.stars) + (t.stars > 2 ? " 四句都读准了" : " 再试一次，争取全对") : "点句子听单句，练熟了再上台"}</div>
 </div></aside></div>`;
  }
  function b(e = false) {
    se.innerHTML = `${d === "main" ? ze() : ""}<div class="box">${d !== "main" ? Ze() : f === 2 ? Fe() : Ne()}</div>`;
    document.body.classList.toggle("inPlay", d !== "main");
    e && window.scrollTo(0, 0);
  }
  function Z(e = true) {
    X.hidden = true;
    X.innerHTML = "";
    se.removeAttribute("inert");
    document.body.classList.remove("locked");
    e &&
      (Y == null ||
        Y.focus({
          preventScroll: true,
        }));
  }
  function ee(e, t) {
    Y = document.activeElement;
    X.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle"><div class="mHead"><h2 id="mTitle">${e}</h2>${r("close", n("close"), "mini", "关闭")}</div><div class="mBody">${t}</div></section>`;
    X.hidden = false;
    document.body.classList.add("locked");
    se.setAttribute("inert", "");
    X.querySelector("button").focus({
      preventScroll: true,
    });
  }
  function fe() {
    ee(
      "选择关卡",
      ke
        .map(
          (e, t) =>
            `<div class="tierName">${e}<small>${H(t * 8 + 1)} – ${H(t * 8 + 8)}</small></div><div class="grid">${F.slice(
              8 * t,
              8 * t + 8,
            )
              .map((s, a) => {
                var l;
                let i = t * 8 + a;
                return r(
                  "pick:" + i,
                  `<b>${H(i + 1)}</b><span>${s.title}${oe(((l = c.best[i]) == null ? undefined : l.stars) || 0)}</span>`,
                  i === g ? "chosen" : "",
                );
              })
              .join("")}</div>`,
        )
        .join(""),
    );
    X.querySelector(".chosen").scrollIntoView({
      block: "nearest",
    });
  }
  function je() {
    ee(
      "擂台怎么玩",
      `<h3>${n("sound")}先听，再读</h3><p>点一句听一句，或点「听示范」连听四句。慢速为 0.75 倍，快速为 1.25 倍。颜色标出易混的字，点「发音窍门」看练习方法。</p><h3>${n("cup")}单人闯关</h3><p>数完 3、2、1 就开始读，读完点「读完了」。自己或同伴核对读对的句数，系统不会自动判断发音。</p><p>读对 1～2 句得 1 星，读对 3 句得 2 星，4 句全对得 3 星。每关保留最高星数。不用读得快，读准最重要。</p><h3>${n("duel")}双人擂台</h3><p>同一台设备，熊猫队先读，小兔队接着读。双方互评，读对句数多的赢，句数相同算平局。</p><h3>${n("ears")}听音辨字</h3><p>每轮 6 题。听一听，选出问号处的字。答完还能重听和看拼音。</p><h3>${n("mic")}录音回听</h3><p>开启后，上台时才请求麦克风权限。录音只保留在当前页面，离开本局即清除。请用支持录音的浏览器和 HTTPS。无法录音时可以照常练习。</p><p>右上角喇叭控制游戏音效。星星和最好成绩保存在当前浏览器。</p>`,
    );
  }
  let q = null,
    m = null,
    D = 3,
    ve = 0;
  function ae(e) {
    e == null || e.getTracks().forEach((t) => t.stop());
  }
  function de() {
    K++;
    clearInterval(I);
    u();
    B.pause();
    h.src.startsWith("blob:") && (h.removeAttribute("src"), h.load());
    (m == null ? undefined : m.state) === "recording" && ((m.onstop = null), m.stop());
    m = null;
    ae(q);
    q = null;
    for (let e of y) e.url && URL.revokeObjectURL(e.url);
    y = [];
    z = 0;
    x = 0;
  }
  function te() {
    de();
    d = "main";
    b(true);
  }
  function re(e) {
    de();
    g = c.level = (e + F.length) % F.length;
    j();
    d = "main";
    b(true);
  }
  function me(e = false) {
    e ? u() : de();
    const t = ++K;
    if (((z = 0), !T || !Te())) return J();
    d = "permission";
    b(true);
    navigator.mediaDevices
      .getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
        },
        video: false,
      })
      .then((s) => {
        if (t !== K) {
          ae(s);
          return;
        }
        q = s;
        J();
      })
      .catch(() => {
        t === K && ((T = false), V("未能使用麦克风，本局不录音", 2900), J());
      });
  }
  function J() {
    d = "count";
    D = 3;
    ve = performance.now() + 3e3;
    b(true);
    k("drum");
    I = setInterval(() => {
      let e = Math.ceil((ve - performance.now()) / 1e3);
      if (e <= 0) {
        clearInterval(I);
        Be();
        return;
      }
      e !== D && ((D = e), (select("#count").textContent = e), k("drum"));
    }, 40);
  }
  function Be() {
    const e = K;
    if ((B.pause(), q))
      try {
        const t = [],
          s = new MediaRecorder(q);
        m = s;
        s.ondataavailable = (a) => {
          a.data.size && t.push(a.data);
        };
        s.onstop = () => {
          if (K !== e || d !== "review") return;
          const a = y[x];
          t.length
            ? ((a.url = URL.createObjectURL(
                new Blob(t, {
                  type: s.mimeType || t[0].type,
                }),
              )),
              select("#take") && (select("#take").innerHTML = P(x)))
            : V("没有录到声音，请直接核对句子");
        };
        s.start();
      } catch {
        T = false;
        m = null;
        ae(q);
        q = null;
        V("当前设备录音不可用，本局不录音");
      }
    d = "reading";
    b(true);
  }
  function qe() {
    d === "reading" &&
      ((y[x] = {}),
      (d = "review"),
      (m == null ? undefined : m.state) === "recording" && m.stop(),
      ae(q),
      (q = null),
      (m = null),
      b(true));
  }
  function Ue(e) {
    z = e;
    A(".marks button").forEach((t, s) => {
      t.classList.toggle("picked", s === e);
      t.setAttribute("aria-pressed", String(s === e));
    });
    select('[data-a="submit"]').disabled = false;
  }
  function He() {
    u();
    let e = y[x];
    if (((e.right = z), f === 1)) {
      if (x === 0) {
        x = 1;
        d = "swap";
        k("tap");
        b(true);
        return;
      }
    } else {
      e.stars = z > 1 ? z - 1 : z;
      let t = c.best[g] || {
        stars: 0,
      };
      t.stars = Math.max(t.stars, e.stars);
      c.best[g] = t;
      j();
    }
    d = "end";
    b(true);
    f || e.stars > 2 ? (k("crown"), Xe()) : k(e.stars ? "yes" : "oops");
  }
  function Xe() {
    const e = document.createElement("div");
    e.className = "confetti";
    e.setAttribute("aria-hidden", "true");
    for (let t = 0; t < 36; t++)
      e.innerHTML += `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * 0.44}s;animation-duration:${1.1 + Math.random()}s"></i>`;
    se.append(e);
    setTimeout(() => e.remove(), 2800);
  }
  const P = (e) => {
    var t;
    return (t = y[e]) != null && t.url
      ? r("hear:" + e, n("play", 17) + "回听录音", "replay", "", 'data-replay="' + e + '"')
      : "";
  };
  function Ze() {
    const e = L(),
      t = f === 1 ? ne[x] : "第 " + H(g + 1) + " 关",
      s = `<div class="matchhead"><b>${n(f ? "duel" : "cup")}${t}</b>${r("back", n("close", 16) + "退出", "quit")}</div>`,
      a = `<div class="timebox"><strong style="font-size:22px;color:#007969">开始读吧！</strong><span>${m ? "● 录音中 · " : ""}不着急，读准最重要</span></div>`,
      i = `<div class="poem">${_(e.title)}${Le(true)}</div>`;
    let l = "";
    if (
      (d === "permission" &&
        (l = `<h2>请允许使用麦克风</h2><p>录音仅供本局回听，不上传。</p>${r("skipmic", "不录音，直接开始", "primary")}`),
      (d === "count" || d === "reading") &&
        (l = `${d === "count" ? '<div class="countdown">准备好，倒计时 <b id="count">' + D + "</b></div>" : a}${i}${d === "count" ? '<p class="wait">数字消失后开始读</p>' : r("finish", n("check", 24) + "读完了", "primary")}`),
      d === "review" &&
        (l = `<div class="reviewTime"><b>读完啦！</b><span id="take">${P(x)}</span></div>${i}<h3>${f ? "请对手评一评" : "对照原文评一评"}，读对了几句？</h3><div class="marks">${[0, 1, 2, 3, 4].map((o) => r("mark:" + o, o + " 句", "", "", 'aria-pressed="false"')).join("")}</div>${r("submit", f && x === 0 ? "交给小兔队" : "查看成绩", "primary", "", "disabled")}`),
      d === "swap" &&
        (l = `<div class="podium">${n("duel", 50)}<h2>轮到小兔队啦！</h2><p>熊猫队读对了 ${y[0].right} 句</p>${_(e.title)}<p>请把设备交给下一位选手</p>${r("second", n("mic", 22) + "小兔队上台", "primary")}</div>`),
      d === "end")
    ) {
      const [o, E] = y;
      let N;
      if (f) {
        const ie = o.right - E.right;
        N = `${n("cup", 56)}<h2>${ie ? ne[ie > 0 ? 0 : 1] + "获胜！" : "打成平手！"}</h2><div class="ranks">${y.map((pe, ue) => `<section><b>${ne[ue]}</b><strong>读对 ${pe.right} 句</strong>${P(ue)}</section>`).join("")}</div><p>${ie === 0 ? "读对的句数一样多，再来一局吧！" : "读对句数多的队伍获胜。"}</p>`;
      } else
        N = `${oe(o.stars)}<h2>${["慢慢来，再试试", "继续加油！", "就差一句啦！", "三星小擂主！"][o.stars]}</h2><p>《${e.title}》 · 读对 ${o.right} 句</p>${P(0)}<p class="nextHint">${o.right === 4 ? "四句都读准了，真棒！" : e.tip}</p>`;
      const U = g === 23;
      l = `<div class="podium">${N}${r(U ? "catalog" : "advance", U ? "看看全部关卡" : "挑战下一关" + n("next", 19), "primary")}<div class="two">${r("retry", n("refresh", 18) + "再比一次", "secondary")}${r("home", "回去练习", "secondary")}</div></div>`;
    }
    return `<div class="arena">${s}${l}</div>`;
  }
  function Q(e) {
    const t = [...e];
    for (let s = t.length - 1; s > 0; s--) {
      let a = Math.floor(Math.random() * (s + 1));
      [t[s], t[a]] = [t[a], t[s]];
    }
    return t;
  }
  function ge() {
    p = {
      list: Q(F)
        .slice(0, 6)
        .map((t) => {
          let s = Q(t.opts)[0],
            a = Q(t.lines.filter((l) => l[0].includes(s)))[0],
            i = [...a[0].replace(/[，。、]/g, "")].indexOf(s);
          return {
            answer: s,
            line: a,
            card: t,
            file: a[2],
            at: i,
            opts: Q(t.opts),
          };
        }),
      i: 0,
      right: 0,
      over: false,
    };
    b(true);
    C("quiz");
  }
  function Fe() {
    const e = p.list[p.i],
      t = `<div class="top quizTop"><b>${n("ears")}听音辨字</b><span class="grow"></span>最佳 ${c.high} / 6 ${le()}</div>`;
    if (p.over)
      return (
        t +
        `<div class="podium quiz">${n("cup", 55)}<h2>${p.right === 6 ? "六题全对！" : "本轮答对 " + p.right + " 题"}</h2><p>${p.right === 6 ? "小耳朵真灵，去擂台试试吧！" : "点下面的题目，听听哪里容易混。"}</p><div class="reviewList">${p.list.map((a, i) => r("review:" + i, n(a.answer === a.choice ? "check" : "close", 18) + a.line[0] + n("sound", 18), a.answer === a.choice ? "good" : "bad")).join("")}</div>${r("again", "再来一轮", "primary")}${r("mode:0", "回到单人闯关", "hint")}</div>`
      );
    let s = e.choice != null;
    return (
      t +
      `<div class="paper quiz"><div class="dots">${p.list.map((a, i) => `<span class="${i === p.i && !s ? "now" : a.choice ? (a.answer === a.choice ? "good" : "bad") : ""}">${i + 1}</span>`).join("")}</div>${_("听一听，缺哪个字？")}
 ${r("listen", n("sound", 26) + "再听一遍", "gold")}<div class="mystery ${s ? "" : "plain"} len${e.line[0].length}"><div class="phrase">${xe(e.line, e.card, s ? -1 : e.at)}</div></div>
 <div class="choices">${e.opts.map((a, i) => r("answer:" + i, a, s ? (a === e.answer ? "correct" : "wrong") : "", "", s ? "disabled" : "")).join("")}</div>
 ${s ? `<div class="feedback"><b>${e.answer === e.choice ? "答对啦！" : "听清楚，是“" + e.answer + "”哦。"}</b>${e.card.tip}</div>${r("continue", p.i === 5 ? "查看成绩" : "下一题" + n("next", 18), "primary")}` : "<p>点一个字填进问号处</p>"}</div>`
    );
  }
  function Ae(e) {
    let t = p.list[p.i];
    t.choice || (u(), (t.choice = t.opts[e]), t.choice === t.answer ? (p.right++, k("yes")) : k("oops"), b());
  }
  function Ie() {
    u();
    p.i === 5
      ? ((p.over = true),
        (c.high = Math.max(p.right, c.high)),
        j(),
        b(true),
        p.right === 6 ? (k("crown"), Xe()) : k("yes"))
      : (p.i++, b(true), C("quiz"));
  }
  function Ve(e, t) {
    const [s, a] = e.split(":"),
      i = Number(a);
    switch (s) {
      case "mode":
        if (f === i) return;
        u();
        f = i;
        f === 2 ? ge() : (k("tap"), b(true));
        break;
      case "levels":
        u();
        fe();
        break;
      case "close":
        Z();
        break;
      case "help":
        u();
        je();
        break;
      case "fx":
        c.fx = !c.fx;
        j();
        c.fx ? k("tap") : B.pause();
        t.parentElement.outerHTML = le();
        V(c.fx ? "游戏音效已打开" : "游戏音效已关闭，仍可听示范");
        break;
      case "pick":
        Z(false);
        k("tap");
        re(i);
        break;
      case "prev":
      case "next":
        re(g + (s === "next" ? 1 : -1));
        k("tap");
        break;
      case "line":
        C("line", i);
        break;
      case "demo":
        C("demo");
        break;
      case "speed":
        c.speed = i;
        j();
        h.playbackRate = ye[i];
        A(".speeds button").forEach((l, o) => {
          l.classList.toggle("picked", o === i);
          l.setAttribute("aria-pressed", String(i === o));
        });
        break;
      case "py":
        c.pinyin = !c.pinyin;
        j();
        select(".verses").classList.toggle("plain", !c.pinyin);
        t.outerHTML = $("py", c.pinyin, "拼音");
        break;
      case "rec":
        if (!Te() && !T) {
          ee(
            "录音回听",
            "<p>当前环境无法开启麦克风。请在支持录音的浏览器中使用 HTTPS 打开网页，或关闭录音直接挑战。</p>" +
              r("close", "知道了", "primary"),
          );
          break;
        }
        T = !T;
        t.outerHTML = $("rec", T, "录音回听");
        T && V("上台时再请求麦克风，录音只供本局回听", 3e3);
        break;
      case "tip":
        ee(
          L().title + " · 发音窍门",
          `<h3>${L().key}</h3><p>${L().tip}</p>${r("slow", n("sound") + "慢听一遍", "primary")}`,
        );
        break;
      case "slow":
        Z(false);
        Ve("speed:0");
        u();
        C("demo");
        break;
      case "start":
      case "retry":
        select("#toast").hidden = true;
        me();
        break;
      case "second":
        me(true);
        break;
      case "skipmic":
        K++;
        T = false;
        J();
        break;
      case "finish":
        qe();
        break;
      case "mark":
        Ue(i);
        break;
      case "hear":
        C("hear:" + i, i);
        break;
      case "submit":
        He();
        break;
      case "back":
      case "home":
        te();
        break;
      case "advance":
        re(g + 1);
        break;
      case "catalog":
        te();
        fe();
        break;
      case "listen":
        C("quiz");
        break;
      case "answer":
        Ae(i);
        break;
      case "continue":
        Ie();
        break;
      case "again":
        u();
        ge();
        break;
      case "review":
        if (w === "review:" + i) {
          u();
          return;
        }
        u();
        w = "review:" + i;
        h.src = W(p.list[i].file);
        h.playbackRate = 1;
        h.onerror = () => {
          u();
          V("播放失败，请检查音频");
        };
        h.onended = u;
        h.play().catch(() => {});
        break;
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target === X) {
      Z();
      return;
    }
    const t = e.target.closest("[data-a]");
    t && !t.disabled && t.isConnected && Ve(t.dataset.a, t);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !X.hidden) {
      Z();
      return;
    }
    if (e.key === "Tab" && !X.hidden) {
      let t = A("#shade button");
      e.shiftKey && document.activeElement === t[0] && (e.preventDefault(), t[t.length - 1].focus());
      !e.shiftKey && document.activeElement === t[t.length - 1] && (e.preventDefault(), t[0].focus());
    }
  });
  function Ge() {
    u();
    B.pause();
    ["count", "permission", "reading"].includes(d) && (te(), V("本轮已停止，请重新上台"));
  }
  document.addEventListener("visibilitychange", () => {
    document.hidden && Ge();
  });
  window.addEventListener("pagehide", () => {
    d !== "main" ? te() : u();
  });
  b();
})();
