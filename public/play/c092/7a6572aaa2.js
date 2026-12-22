(() => {
  const A = [
      ["海星", "hǎi xīng", "0", "星星 海马 贝壳", "五条腕像五角星，住在大海里。"],
      ["贝壳", "bèi ké", "1", "石头 叶子 海星", "扇形的硬壳上有一道道花纹。"],
      ["小鱼", "xiǎo yú", "2", "小鸟 水母 小虾", "身上有鳍，在水里游来游去。"],
      ["水母", "shuǐ mǔ", "3", "章鱼 海马 水草", "身体像透明的小伞，伞下垂着触手。"],
      ["海马", "hǎi mǎ", "4", "海星 木马 小鱼", "头形像马，尾巴卷卷的，能在海里游。"],
      [
        "山川",
        "shān chuān",
        "",
        "sān chuān|shān cuān|shǎn chuān",
        "“山”和“川”的声母都是翘舌音，两个字都读第一声。",
      ],
      [
        "耳朵",
        "ěr duo",
        "",
        "ér duo|ěr duō|ěr dōu",
        "“耳”读第三声，“朵”在这个词里读轻声。",
        "兔子的耳朵很长。",
      ],
      ["花朵", "huā duǒ", "", "huá duǒ|huā dǒu|huā duō", "“花”读第一声，“朵”在“花朵”里读第三声。"],
      ["白云", "bái yún", "", "bǎi yún|bái yùn|bái yín", "两个字都读第二声。注意“云”和“银”的读音不同。"],
      ["快乐", "kuài lè", "", "kuài yuè|kuāi lè|kài lè", "“乐”在“快乐”里读 lè，在“音乐”里读 yuè。"],
      ["晴天", "qíng tiān", "□天", "晴清情睛", "天气晴朗，能看见太阳，所以用日字旁的“晴”。"],
      ["河水", "hé shuǐ", "□水", "河何可呵", "河里流着水，要选三点水的“河”。"],
      ["上课", "shàng kè", "上□", "课棵颗果", "老师讲课要说话，所以“课”有言字旁。"],
      ["自己", "zì jǐ", "自□", "己已巳记", "“己”的左上方有开口。“已”用在“已经”里。"],
      ["公园", "gōng yuán", "公□", "园圆元员", "有花草、能散步的地方是“公园”。“圆”表示形状。"],
      ["太阳", "tài yáng", "白天给我们光和热。", "太阳星雪", "“太”在前，“阳”在后。太和大只差一点。"],
      ["冬天", "dōng tiān", "一年中最冷的季节。", "冬天春风", "冰雪覆盖大地，冬天到了。"],
      ["月亮", "yuè liang", "夜空中有时圆，有时弯。", "月亮白日", "“月”在前，“亮”在这个词里读轻声。"],
      ["树林", "shù lín", "许多树连成一片。", "树林花草", "树木聚在一起，就成了树林。"],
      ["眼泪", "yǎn lèi", "哭的时候，从眼睛里流出来。", "眼泪头口", "“眼”有目字旁，“泪”有三点水。"],
      ["短", "duǎn", "反长", "高 远 多", "说绳子的长度时，“长”和“短”意思相反。"],
      ["开心", "kāi xīn", "近快乐", "难过 生气 害怕", "这两个词都可以形容心情很好。"],
      ["下", "xià", "反上", "高 前 左", "一上一下，是两个相反的方向。"],
      ["美丽", "měi lì", "近漂亮", "安静 快乐 可爱", "两个词都可以说花朵很好看。"],
      ["晚", "wǎn", "反早", "晨 快 高", "“早”和“晚”都可以说时间，两者的意思相反。"],
      ["雪白", "xuě bái", "小兔的毛像雪一样□。", "火红 金黄 碧绿", "像雪那样白，可以说“雪白”。"],
      ["条", "tiáo", "鱼缸里有三□小鱼。", "朵 本 只", "数鱼常用量词“条”。"],
      ["打开", "dǎ kāi", "教室里太暗了，请□电灯。", "关上 画出 藏起", "光线太暗，需要开灯照明。"],
      ["轻轻", "qīng qīng", "弟弟睡着了，我□地关上门。", "用力 重重 猛烈", "怕吵醒弟弟，就要把动作放轻。"],
      ["飘", "piāo", "几朵白云在蓝天上慢慢地□。", "跑 跳 爬", "云随风移动，可以说白云在天空中飘。"],
      ["海龟", "hǎi guī", "5", "乌贼 海豹 海狮", "它背着硬壳，用像船桨一样的四肢游泳。"],
      ["珊瑚", "shān hú", "6", "海带 海绵 松树", "图里的海底景物像一丛红色的小树枝。"],
      ["帆船", "fān chuán", "7", "轮船 竹筏 潜艇", "桅杆上挂着帆，风鼓起帆，船就能前进。"],
      ["灯塔", "dēng tǎ", "8", "路灯 城堡 风车", "建在海边等地方，用灯光指引船只。"],
      ["海豚", "hǎi tún", "9", "海马 鲨鱼 海狮", "吻部向前伸出，身子弯成弧形跃出水面。"],
      ["兴奋", "xīng fèn", "", "xìng fèn|xīn fèn|xīng fēn", "“兴”在“兴奋”里读第一声，在“兴趣”里读第四声。"],
      ["逐渐", "zhú jiàn", "", "zú jiàn|zhú jiān|zhū jiàn", "“逐”读翘舌音 zhú，“渐”在这里读 jiàn。"],
      [
        "模糊",
        "mó hu",
        "",
        "mú hu|mò hu|mó hù",
        "“模”在“模糊”中读 mó，在“模样”中读 mú。这里“糊”读轻声。",
        "远处的山有些模糊。",
      ],
      ["角色", "jué sè", "", "jiǎo sè|jué shè|jiào sè", "“角”在表示戏里的人物时读 jué。"],
      ["莲藕", "lián ǒu", "", "liǎn ǒu|lián ōu|nián ǒu", "“莲”的声母是 l，“藕”读第三声。"],
      ["花瓣", "huā bàn", "花□", "瓣辫辨辩", "花瓣像瓜子片，记住“瓣”的中间是“瓜”。"],
      ["蜜蜂", "mì fēng", "蜜□", "蜂峰锋逢", "蜜蜂是昆虫，用虫字旁的“蜂”。山顶用“峰”。"],
      ["山峰", "shān fēng", "山□", "峰蜂锋烽", "山的尖顶叫山峰，所以“峰”是山字旁。"],
      ["安静", "ān jìng", "安□", "静净镜境", "“静”指没有喧闹声，“净”表示干净。"],
      ["飘扬", "piāo yáng", "旗帜迎风□扬", "飘漂票瓢", "旗帜随风摆动，用带“风”的“飘”。"],
      [
        "人山人海",
        "rén shān rén hǎi",
        "形容聚集的人特别多。",
        "人山人海风水",
        "人多得像山和海一样，一眼望不到边。",
        "广场上人山人海。",
      ],
      [
        "风平浪静",
        "fēng píng làng jìng",
        "没有风浪，水面很平静。",
        "风平浪静波涛",
        "风平了，浪静了，海面平稳下来。",
      ],
      [
        "齐头并进",
        "qí tóu bìng jìn",
        "并排向前，不分先后。",
        "齐头并进走高",
        "“齐头”表示不分先后，“并进”表示一起前进。",
      ],
      [
        "大吃一惊",
        "dà chī yī jīng",
        "遇到意外，感到十分惊讶。",
        "大吃一惊小高",
        "“大吃一惊”表示非常吃惊。这个词里的“一”标本调 yī，连读时读 yì。",
      ],
      [
        "争分夺秒",
        "zhēng fēn duó miǎo",
        "一分一秒也要争取。",
        "争分夺秒时光",
        "用“争”和“夺”突出时间宝贵，要抓紧每一秒。",
      ],
      ["迅速", "xùn sù", "近快速", "缓慢 仔细 陆续", "“迅速”和“快速”都表示速度快。"],
      ["清晰", "qīng xī", "反模糊", "朦胧 隐约 含糊", "模糊是看不清，清晰是看得很清楚。"],
      ["柔和", "róu hé", "近温和", "耀眼 严厉 急促", "形容光线时，“温和”和“柔和”都可以表示不刺眼。"],
      ["落后", "luò hòu", "反领先", "进步 出发 先进", "比赛中跑在前面叫领先，跟不上叫落后。"],
      ["潮湿", "cháo shī", "反干燥", "干旱 温暖 凉爽", "潮湿表示水分多，干燥表示水分少。"],
      [
        "陆续",
        "lù xù",
        "下课了，同学们□走出教室。",
        "继续 连续 重新",
        "同学们一个接一个地出来，强调有先有后。",
      ],
      [
        "欣赏",
        "xīn shǎng",
        "我们坐在台下，□精彩的演出。",
        "观察 参观 考察",
        "观看演出并感受它的美，用“欣赏”。",
      ],
      ["座", "zuò", "山脚下有一□古老的石桥。", "副 幅 枚", "数桥、山等常用“座”。"],
      ["因为", "yīn wèi", "□下雨，所以比赛推迟了。", "虽然 不但 如果", "“因为”引出原因，“所以”说明结果。"],
      [
        "渐渐",
        "jiàn jiàn",
        "雾慢慢散去，远山□清晰起来。",
        "突然 立即 瞬间",
        "“慢慢”说明变化有一个过程，用“渐渐”最合适。",
      ],
      [
        "井底之蛙",
        "jǐng dǐ zhī wā",
        "10",
        "水落石出 鱼跃龙门 守株待兔",
        "井里的青蛙只看见一小块天空，比喻见识短浅的人。",
      ],
      [
        "守株待兔",
        "shǒu zhū dài tù",
        "11",
        "画蛇添足 亡羊补牢 揠苗助长",
        "守着树桩等兔子撞上来，比喻心存侥幸，想不劳而获。",
      ],
      [
        "画蛇添足",
        "huà shé tiān zú",
        "12",
        "杯弓蛇影 画龙点睛 掩耳盗铃",
        "给画好的蛇加上脚，比喻做了多余的事，反而坏了事。",
      ],
      [
        "掩耳盗铃",
        "yǎn ěr dào líng",
        "13",
        "刻苦钻研 滥竽充数 对牛弹琴",
        "捂住自己的耳朵去偷铃铛，比喻自己欺骗自己。",
      ],
      [
        "狐假虎威",
        "hú jiǎ hǔ wēi",
        "14",
        "狼吞虎咽 画龙点睛 马到成功",
        "狐狸借老虎的威风吓唬别人。“假”在这里是借用的意思。",
      ],
      ["勾勒", "gōu lè", "", "gòu lè|gōu lēi|gōu liè", "用线条画出轮廓时，“勒”读 lè。"],
      ["笨拙", "bèn zhuō", "", "bèn zhuó|bèn zuō|bēn zhuō", "“拙”读第一声 zhuō。“笨拙”表示不灵巧。"],
      ["参差", "cēn cī", "", "cān chā|shēn cī|cēn chà", "形容长短、高低不齐时，“参差”读 cēn cī。"],
      ["瘦削", "shòu xuē", "", "shòu xiāo|sòu xuē|shòu xuè", "形容人很瘦时，“削”读 xuē。"],
      ["拘束", "jū shù", "", "jū sù|jú shù|jū shū", "“拘”读第一声，“束”是翘舌音，读第四声。"],
      ["急躁", "jí zào", "急□", "躁燥操噪", "“急躁”指性急，心里不安时像要跺脚，用足字旁。"],
      ["辨别", "biàn bié", "□别", "辨辩辫瓣", "“辨”表示分清，“辩”与说话、争论有关。"],
      ["勉励", "miǎn lì", "互相勉□", "励厉历利", "“勉励”指劝人努力，用带“力”的“励”。"],
      ["严峻", "yán jùn", "形势严□", "峻俊竣骏", "“峻”可以表示严厉、严酷。“骏”用在骏马里。"],
      ["恍然大悟", "huǎng rán dà wù", "恍然大□", "悟误晤捂", "“悟”是心里明白了，所以用竖心旁。"],
      [
        "津津有味",
        "jīn jīn yǒu wèi",
        "读书或吃东西时很有兴味。",
        "津津有味井条",
        "“津津”形容很有兴味的样子，两个“津”都要选。",
      ],
      [
        "全神贯注",
        "quán shén guàn zhù",
        "全部精神都集中在一件事上。",
        "全神贯注关住",
        "“贯注”在这里表示集中，注意第三个字是“贯”。",
      ],
      ["一望无际", "yī wàng wú jì", "一眼望去，看不到边。", "一望无际忘计", "“望”是向远处看，“际”是边际。"],
      ["不计其数", "bù jì qí shù", "多得无法计算数目。", "不计其数记奇", "“计”是计算，“其数”指它的数量。"],
      [
        "无价之宝",
        "wú jià zhī bǎo",
        "珍贵到无法用价钱衡量。",
        "无价之宝架只",
        "“无价”强调极其珍贵，“之”在这里相当于“的”。",
      ],
      [
        "静寂",
        "jìng jì",
        "近寂静",
        "喧哗 热闹 静止",
        "两个词都形容环境非常安静，没有声响。",
        "深夜的森林一片静寂。",
      ],
      ["浑浊", "hún zhuó", "反清澈", "透明 清凉 纯净", "水里杂质多，看不清水底，就叫浑浊。"],
      ["阻碍", "zǔ ài", "近妨碍", "协助 鼓励 推动", "两者都有让一件事难以顺利进行的意思。"],
      ["退缩", "tuì suō", "反奋进", "前行 奋斗 坚持", "奋进是努力往前，退缩是遇到困难向后退。"],
      ["郑重", "zhèng zhòng", "近慎重", "轻率 仓促 随意", "两者都表示认真谨慎地对待一件事。"],
      [
        "平静",
        "píng jìng",
        "听完故事，我的心情久久不能□。",
        "寂静 僻静 幽静",
        "“平静”可以形容心情，其他三个词常用来形容环境。",
      ],
      [
        "虽然",
        "suī rán",
        "□山路崎岖，但是大家没有退缩。",
        "因为 即使 只要",
        "这里承认山路崎岖，再转到大家没有退缩，用“虽然……但是……”。",
      ],
      [
        "断然",
        "duàn rán",
        "他毫不犹豫，□拒绝了无理要求。",
        "偶然 依然 竟然",
        "“毫不犹豫”突出了拒绝得坚决、果断，所以选“断然”。",
      ],
      [
        "连续",
        "lián xù",
        "这场雨没有停，□下了三天。",
        "陆续 分别 轮流",
        "“没有停”说明这三天没有间断，用“连续”。",
      ],
      [
        "骤然",
        "zhòu rán",
        "一声雷响，天空□暗了下来。",
        "始终 依旧 一直",
        "“骤然”表示突然，写出天空在很短的时间内变暗。",
      ],
    ],
    Y = [
      "./art/e762e3c50c.webp",
      "./art/8413c16610.webp",
      "./art/257312af67.webp",
      "./art/52fbead9b1.webp",
      "./art/2a54dd2ba7.webp",
      "./art/9048a98ca6.webp",
      "./art/3d87a64d9a.webp",
      "./art/05d84441d8.webp",
      "./art/ef91b8d246.webp",
      "./art/ae4eadcd6d.webp",
      "./art/9617181af6.webp",
      "./art/a11a31d544.webp",
      "./art/feafb75a17.webp",
      "./art/54b0288d20.webp",
      "./art/5486b6df93.webp",
      "./art/416627f266.webp",
      "./art/32a9ed07ba.webp",
      "./art/36614e05ab.webp",
      "./art/e382ce0010.webp",
      "./art/5f2c216129.webp",
      "./art/d8dcbe5e89.webp",
      "./art/6481762ae6.webp",
      "./art/fa35ae5598.webp",
      "./art/c8dbd6b407.webp",
    ],
    Oi = [
      "./audio/w01.mp3",
      "./audio/w02.mp3",
      "./audio/w03.mp3",
      "./audio/w04.mp3",
      "./audio/w05.mp3",
      "./audio/w06.mp3",
      "./audio/e07.mp3",
      "./audio/w08.mp3",
      "./audio/w09.mp3",
      "./audio/w10.mp3",
      "./audio/w11.mp3",
      "./audio/w12.mp3",
      "./audio/w13.mp3",
      "./audio/w14.mp3",
      "./audio/w15.mp3",
      "./audio/w16.mp3",
      "./audio/w17.mp3",
      "./audio/w18.mp3",
      "./audio/w19.mp3",
      "./audio/w20.mp3",
      "./audio/w21.mp3",
      "./audio/w22.mp3",
      "./audio/w23.mp3",
      "./audio/w24.mp3",
      "./audio/w25.mp3",
      "./audio/w26.mp3",
      "./audio/w27.mp3",
      "./audio/w28.mp3",
      "./audio/w29.mp3",
      "./audio/w30.mp3",
      "./audio/w31.mp3",
      "./audio/w32.mp3",
      "./audio/w33.mp3",
      "./audio/w34.mp3",
      "./audio/w35.mp3",
      "./audio/w36.mp3",
      "./audio/w37.mp3",
      "./audio/e38.mp3",
      "./audio/w39.mp3",
      "./audio/w40.mp3",
      "./audio/w41.mp3",
      "./audio/w42.mp3",
      "./audio/w43.mp3",
      "./audio/w44.mp3",
      "./audio/w45.mp3",
      "./audio/e46.mp3",
      "./audio/w47.mp3",
      "./audio/w48.mp3",
      "./audio/w49.mp3",
      "./audio/w50.mp3",
      "./audio/w51.mp3",
      "./audio/w52.mp3",
      "./audio/w53.mp3",
      "./audio/w54.mp3",
      "./audio/w55.mp3",
      "./audio/w56.mp3",
      "./audio/w57.mp3",
      "./audio/w58.mp3",
      "./audio/w59.mp3",
      "./audio/w60.mp3",
      "./audio/w61.mp3",
      "./audio/w62.mp3",
      "./audio/w63.mp3",
      "./audio/w64.mp3",
      "./audio/w65.mp3",
      "./audio/w66.mp3",
      "./audio/w67.mp3",
      "./audio/w68.mp3",
      "./audio/w69.mp3",
      "./audio/w70.mp3",
      "./audio/w71.mp3",
      "./audio/w72.mp3",
      "./audio/w73.mp3",
      "./audio/w74.mp3",
      "./audio/w75.mp3",
      "./audio/w76.mp3",
      "./audio/w77.mp3",
      "./audio/w78.mp3",
      "./audio/w79.mp3",
      "./audio/w80.mp3",
      "./audio/e81.mp3",
      "./audio/w82.mp3",
      "./audio/w83.mp3",
      "./audio/w84.mp3",
      "./audio/w85.mp3",
      "./audio/w86.mp3",
      "./audio/w87.mp3",
      "./audio/w88.mp3",
      "./audio/w89.mp3",
      "./audio/w90.mp3",
    ],
    wi = {
      tap: "./audio/fx/tap.mp3",
      star: "./audio/fx/star.mp3",
      sail: "./audio/fx/sail.mp3",
      retry: "./audio/fx/retry.mp3",
      crown: "./audio/fx/crown.mp3",
      shore: "./audio/fx/shore.mp3",
    },
    select = (i) => document.querySelector(i),
    X = select("main"),
    vi = select("header"),
    O = select("dialog"),
    Q = select("#note"),
    ni = {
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
    return `<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${ni[i]}</svg>`;
  }
  function L(i, e = "") {
    return `<img class="${e}" alt="" src="${Y[i]}" draggable="false">`;
  }
  function l(i, e, a = "", s = "", t = "") {
    return `<button type="button" class="${a}" data-do="${i}" ${s ? `aria-label="${s}" title="${s}"` : ""} ${t}>${e}</button>`;
  }
  function H(i, e, a) {
    return l(i, m(e), "circle", a);
  }
  Object.assign(ni, {
    lamp: '<g stroke="#f09824" stroke-width="1.2"><path d="M12 1v21m-2-1v2m4-2v2M9 4h6" stroke-width="2.1"/><ellipse cx="12" cy="11" rx="10" ry="7.7" fill="#fc4b36"/><ellipse cx="12" cy="11" rx="5" ry="7.7" fill="#ff7728"/><path d="M12 5v12M8 3h8M8 19h8" stroke="#ffdd72" stroke-width="2.2"/></g>',
    map: '<path d="m2 6 7-3 7 3 6-3v15l-6 3-7-3-7 3Z" fill="#fcdf9e" stroke="#d47e22" stroke-width="1.5"/><path stroke-width="1.4" stroke="#d89648" d="M9 3v15M16 6v15"/><path d="M13 16q-8-7-5-11c2-4 8-4 10 0q3 4-5 11" stroke="#c64b2d" stroke-width="1.2" fill="#ff6c3d"/><circle cx="13" cy="7" r="2.3" fill="white" stroke="none"/>',
    duel: '<path fill="#5bc1eb" stroke="#3382bc" stroke-width="1.2" d="M2 4h5l14 15-3 3L3 8Z"/><path d="m21 14-8 8" stroke="#e48b32" stroke-width="2.4"/><path fill="#ff7451" stroke="#e95839" stroke-width="1.2" d="M22 4h-5L3 19l3 3L21 8Z"/><path d="m3 14 8 8" stroke="#ffb833" stroke-width="2.4"/>',
    bulb: '<path fill="#ffcf56" stroke="#da8922" d="M9 17Q0 5 12 3q12 2 3 14Z"/><path d="m11 16-1-5 4 0-1 5" stroke="#fffad3"/><path d="M10 20h4m-3 2h2M2 4l1 1m18 0 1-1" stroke="#ba7611"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    skip: '<path d="M3 6v12l9-6Zm12 0v12l7-6Z" fill="currentColor" stroke-width="1.5"/>',
  });
  const li = "tbl.deep.words.1",
    h = ["一二年级", "三四年级", "五六年级"],
    U = ["看图识词", "读音挑战", "选字补词", "拼词能手", "近反义词", "选词填空"],
    bi = [
      "看看图片，选一选",
      "选出正确的读音",
      "哪个字能填进方框？",
      "按顺序点字，拼出词语",
      "找一找好朋友",
      "把词语送回句子里",
    ],
    ti = ["#ff703e", "#168beb", "#a25bdd", "#24a369", "#f35c99", "#e39210"],
    f = (i) =>
      Array.from(
        {
          length: i,
        },
        (e, a) => a,
      );
  function G(i) {
    const e = [...i];
    for (let a = e.length - 1; a > 0; a--) {
      const s = Math.floor(Math.random() * (a + 1));
      [e[a], e[s]] = [e[s], e[a]];
    }
    return e;
  }
  function Ci() {
    return {
      g: 0,
      lit: [],
      first: [],
      miss: [],
      sound: true,
    };
  }
  let n = Ci(),
    ei = false,
    d = null,
    o = null,
    ai;
  try {
    const i = JSON.parse(localStorage.getItem(li));
    i && h[i.g] && [i.lit, i.first, i.miss].every(Array.isArray) && (n = i);
  } catch {}
  const P = (i) => Math.floor(i / 30),
    S = (i) => Math.floor((i % 30) / 5),
    x = (i, e = n.g) => (i === 0 && e === 2 ? "看图猜成语" : U[i]),
    R = (i, e = n.g) => f(5).map((a) => e * 30 + i * 5 + a),
    V = (i) => n.lit.includes(i),
    C = (i, e = n.g) => R(i, e).filter(V).length,
    j = (i, e = n.g) => i.filter((a) => P(a) === e),
    E = (i = n.g) => j(n.lit, i).length,
    hi = (i = n.g) => f(6).filter((e) => C(e, i) === 5).length;
  function B(i) {
    Q.textContent = i;
    clearTimeout(ai);
    Q.classList.add("show");
    ai = setTimeout(() => Q.classList.remove("show"), 1900);
  }
  function y() {
    try {
      localStorage.setItem(li, JSON.stringify(n));
    } catch {
      ei || ((ei = true), B("本机浏览器限制了存储，进度仅在本页面内保留"));
    }
  }
  const z = new Audio(),
    J = new Audio();
  function W(i) {
    n.sound && ((J.src = wi[i]), (J.volume = 0.46), J.play().catch(() => {}));
  }
  function b() {
    var i;
    z.pause();
    (i = select(".reading")) == null || i.classList.remove("reading");
  }
  function ui(i, e) {
    const a = e.classList.contains("reading");
    if ((b(), a)) return;
    z.src = Oi[i];
    e.classList.add("reading");
    const s = () => e.classList.remove("reading");
    z.onended = s;
    z.play().catch((t) => {
      s();
      t.name !== "AbortError" && B("录音暂时无法播放，可以直接看文字");
    });
  }
  function ri() {
    matchMedia("(prefers-reduced-motion:reduce)").matches ||
      (select("#burst").innerHTML = f(27)
        .map(
          (i) =>
            `<i style="left:${Math.random() * 100}%;--t:${Math.random() * 0.48}s;--x:${Math.random() * 220 - 110}px">${m("star")}</i>`,
        )
        .join(""));
  }
  function D() {
    O.open && O.close();
    b();
  }
  function w(i, e) {
    b();
    O.innerHTML = `<div class="cap"><h2 id="ttl">${i}</h2>${H("close", "close", "关闭")}</div><div class="inner">${e}</div>`;
    O.open || O.showModal();
    O.scrollTop = 0;
  }
  function M() {
    const i = !!d;
    vi.innerHTML =
      (i ? l("home", m("back") + "地图", "pill back", "返回闯关地图") : "") +
      l(
        "album",
        m("star") + "<b>" + E() + "</b><small>/ 30</small>",
        "pill total",
        "本年级收集的海星与探险手册",
      ) +
      `<div class="tools">${H("sound", n.sound ? "volume" : "silent", n.sound ? "关闭游戏音效" : "开启游戏音效")}${H("how", "help", "怎么玩")}${document.fullscreenEnabled ? H("fs", document.fullscreenElement ? "shrink" : "fs", document.fullscreenElement ? "退出全屏" : "全屏展示") : ""}</div>`;
  }
  function oi(i) {
    return `<svg class="route ${i ? "narrow" : "wide"}" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="${i ? "M24 15H76C106 15 106 48 76 48H24C-6 48 -6 81 24 81H77" : "M17 26Q31 9 50 20Q70 30 82 25C100 25 100 76 81 76Q65 86 50 75T17 76"}" stroke="white" vector-effect="non-scaling-stroke" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/></svg>`;
  }
  function $() {
    D();
    d = null;
    o = null;
    M();
    select("#ocean").className = "home";
    const i = j(n.miss).length;
    X.innerHTML = `<h1><img src="${Y[2]}" alt="字词大闯关" fetchpriority="high"></h1>
 <div class="grades" role="group" aria-label="选择年级">${h.map((e, a) => l("grade:" + a, e, a === n.g ? "on" : "", "", `aria-pressed="${a === n.g}"`)).join("")}</div>
 <div class="map">${oi(false) + oi(true)}
 ${f(6)
   .map((e) =>
     l(
       "level:" + e,
       L(e + 3, "scene") +
         `<span class="banner"><i>${e + 1}</i>${x(e)}</span><span class="meter">${
           C(e) === 5
             ? m("ok") + "完成"
             : f(5)
                 .map((a, s) => `<span class="${s < C(e) ? "earned" : ""}">${m("star")}</span>`)
                 .join("")
         }</span>`,
       "isle i" + e,
       "第" + (e + 1) + "关 " + x(e) + "，已获得" + C(e) + "颗海星",
       `style="--tone:${ti[e]}"`,
     ),
   )
   .join("")}
 </div><nav aria-label="游戏工具">${l("album", m("trophy") + "探险手册", "pill")}${l("duelInfo", m("duel") + "双人赛", "pill vs")}${l("book", m("book") + "错题本" + (i ? `<sup>${i}</sup>` : ""), "pill")}</nav>`;
    window.scrollTo(0, 0);
  }
  function fi() {
    w(
      "海底探险指南",
      `<div class="intro">${L(4)}<p>先选年级，再点海底伙伴进入关卡。每关 5 题，答对一道新题就能收集一颗海星。</p></div>
 <ul class="guide"><li>看图认词或猜成语，读音关可以听录音辨音。</li><li>拼词时依次点字，点已放好的字可以撤回。相同的字需要分别选。</li><li>猜不出可以用提示。答错或查看答案后，题目会记入本年级的错题本。</li><li>集齐 30 颗海星，到探险手册里领取奖状。</li></ul>
 <p class="small">主动点读不受音效开关影响。进度保存在当前浏览器。</p>${l("close", "我知道了", "primary fill")}`,
    );
  }
  function Wi() {
    const i = E();
    w(
      "探险手册 · " + h[n.g],
      `<div class="stats">${m("star")} ${i}/30 &nbsp; ${m("trophy")} ${hi()}/6 关<span>首次独立答对 ${j(n.first).length} 题</span></div>
 <div class="list">${U.map((e, a) => l("level:" + a, L(a + 3) + `<b>${x(a)}</b><span>${C(a)} / 5</span>` + m(C(a) === 5 ? "ok" : "next"))).join("")}</div>
 ${i === 30 ? l("cert", m("trophy") + "领取闯关奖状", "primary fill") : '<p class="small">再收集 ' + (30 - i) + " 颗海星，就能领取本年级奖状。</p>"}
 <div class="row">${l("words", "已学字词（" + i + "）", "link")}${l("clear", "重置本年级", "link dim")}</div>`,
    );
  }
  function _(i, e = "听一听") {
    A[i][5] && (e = "听例句");
    return l("say:" + i, m("volume") + e, "say", e);
  }
  function ji() {
    const i = j(n.lit).sort((e, a) => e - a);
    w(
      "已学字词",
      i.length
        ? `<p class="small">点字词看解析，也可以听正确读音或完整例句。</p><div class="lex">${i.map((e) => l("detail:" + e, A[e][0])).join("")}</div>${l("album", "返回手册", "link fill")}`
        : `<div class="empty">${L(3)}<p>答对后，学过的字词会出现在这里。</p>${l("home", "去闯关", "primary")}</div>`,
    );
  }
  function Si(i) {
    const [e, a, s, , t] = A[i],
      u = A[i][5] || (S(i) === 5 ? s.replace("□", e) : "");
    w(
      "字词小课堂",
      `<div class="wordCard">${S(i) === 0 ? L(9 + P(i) * 5 + (i % 5)) : ""}<span>${a}</span><h2>${e}</h2><p>${u}</p><p class="explain">${t}</p>${_(i, S(i) === 5 ? "听例句" : "读一读")}</div>${l("words", "返回已学字词", "link fill")}`,
    );
  }
  function Ii() {
    const i = j(n.miss).length;
    w(
      "错题本 · " + h[n.g],
      i
        ? `<p>有 ${i} 题等你再来挑战。</p><p class="small">每次复习最多 5 题。不看提示、第一次就答对的题会移出错题本。</p>
 <div class="list">${U.map((e, a) => {
   const s = j(n.miss).filter((t) => S(t) === a).length;
   return s ? l("review:" + a, L(a + 3) + `<b>${x(a)}</b><span>${s} 题</span>` + m("next")) : "";
 }).join("")}</div>${l("review", "开始复习", "primary fill")}`
        : `<div class="empty">${L(6)}<h3>暂时没有错题</h3><p>单人闯关时，错题会自动收在这里。</p>${l("close", "知道了", "primary")}</div>`,
    );
  }
  function ki() {
    w(
      "双人赛 · " + h[n.g],
      `<div class="intro">${L(7)}<p>两位同学或两个小组共用一块屏幕，轮流作答。</p></div>
 <p class="small">共 12 题，红蓝两队每关各答 1 题。答对得 1 分，答错直接看解析，得分高的一方获胜。</p>
 <p class="small">比赛可以听读音，没有提示，成绩不影响单人进度。</p>${l("duel", "开始比赛", "primary fill")}`,
    );
  }
  function si(i, e = false) {
    const a = R(i),
      s = a.filter((t) => !V(t));
    ii("solo", e || !s.length ? a : s, i);
  }
  function qi(i) {
    const e = j(n.miss)
      .filter((a) => i === undefined || S(a) === i)
      .slice(0, 5);
    e.length ? ii("review", e) : Ii();
  }
  function Ki() {
    ii(
      "duel",
      G(f(6)).flatMap((i) => G(R(i)).slice(0, 2)),
    );
  }
  function ii(i, e, a = 0) {
    D();
    d = {
      mode: i,
      ids: e,
      l: a,
      n: 0,
      score: [0, 0],
      right: 0,
      newStars: 0,
    };
    select("#ocean").className = "inside";
    di();
  }
  function mi() {
    const { mode: i, n: e, ids: a, score: s } = d;
    return i === "duel"
      ? `<div class="teams"><b class="${e % 2 ? "" : "turn"}">红队 ${s[0]}</b><span>${e % 2 ? "蓝队" : "红队"}作答</span><b class="${e % 2 ? "turn" : ""}">蓝队 ${s[1]}</b></div>`
      : `<div class="trail"><div>${a.map((t, u) => `<i class="${u < e ? "passed" : u === e ? "here" : ""}"></i>`).join("")}</div><span>${e + 1} / ${a.length}</span></div>`;
  }
  function yi() {
    const { mode: i, n: e, ids: a } = d,
      s =
        i === "solo"
          ? "第 " + (o.t + 1) + " 关"
          : i === "duel"
            ? "双人赛 " + (e + 1) + " / " + a.length
            : "错题复习";
    return `<div class="name">${L(o.t + 3)}<h1><small>${s}</small>${x(o.t)}</h1></div>`;
  }
  function pi(i = false) {
    const [e, , a, s] = o.row;
    return o.t === 4
      ? `“${a.slice(1)}”的${a[0]}义词是<b>${e}</b>。`
      : a.replace("□", i ? `<mark>${o.t === 2 ? s[0] : e}</mark>` : '<span class="gap">?</span>');
  }
  function Ji() {
    const [i, , e] = o.row;
    return o.t === 0
      ? L((o.id % 5) + P(o.id) * 5 + 9, "rebus")
      : o.t === 1
        ? `<div class="listen"><strong>${i}</strong>${_(o.id)}</div>`
        : o.t === 2 || o.t === 5
          ? `<div class="sentence">${pi()}</div>`
          : o.t === 3
            ? `<div class="clue">${e}</div><div class="slots"></div>`
            : `<div class="relation"><span class="${e[0] === "反" ? "opposite" : ""}">${e[0]}义词</span><strong>${e.slice(1)}</strong></div>`;
  }
  function di() {
    b();
    M();
    const { mode: i, ids: e, n: a } = d,
      s = e[a],
      t = A[s],
      u = S(s),
      [r, I, c, g] = t,
      k = u === 1 ? I : u === 2 ? g[0] : r,
      q = u === 1 ? [I, ...g.split("|")] : u === 2 || u === 3 ? [...g] : [r, ...g.split(" ")];
    let v = G(q);
    u === 3 && v.join("").startsWith(k) && v.reverse();
    o = {
      id: s,
      t: u,
      row: t,
      ans: k,
      options: v,
      parts: [],
      done: false,
      hint: false,
      miss: false,
      wrong: 0,
    };
    let K = bi[u];
    !u && n.g === 2 && (K = "画里藏着哪个成语？");
    u === 4 && (K = "找出下面这个词的" + c[0] + "义词");
    X.style.setProperty("--accent", ti[u]);
    X.innerHTML =
      yi() +
      `<section class="paper k${u}">${mi()}<h2>${K}</h2>
 <div class="task">${Ji()}</div>
 <div class="tips" role="status"></div>
 <div class="options ${u === 3 ? "blocks" : u === 2 ? "single" : ""}">${v.map((Z, N) => l("choose:" + N, Z, "tile", "选择 " + Z)).join("")}</div>
 <div class="actions">${i === "duel" ? l("leave", "结束比赛", "link dim") : l("hint", m("bulb") + "提示", "soft") + l("reveal", "看解析", "link")}</div>
 </section>`;
    u === 3 && F();
    window.scrollTo(0, 0);
  }
  function F() {
    select(".slots").innerHTML = f(o.ans.length)
      .map((i) =>
        i < o.parts.length
          ? l("undo:" + i, o.options[o.parts[i]], "held", "取回" + o.options[o.parts[i]])
          : "<span></span>",
      )
      .join("");
    document.querySelectorAll(".tile").forEach((i, e) => {
      i.disabled = o.parts.includes(e);
      i.classList.toggle("picked", i.disabled);
    });
  }
  function Ai(i) {
    o.parts.splice(i, 1);
    F();
  }
  function T(i, e = false) {
    const a = select(".tips");
    a.textContent = i;
    a.classList.toggle("bad", e);
  }
  function Yi() {
    if (o.done) return;
    const [i, e, a, , s] = o.row;
    o.hint = true;
    const t = [
      s,
      "听清声母、韵母和声调。可以再点一次“听一听”。",
      "完整词语读作 " + e + "。",
      "第一个字是“" + i[0] + "”，一共有 " + i.length + " 个字。",
      s,
      s,
    ];
    if (o.t === 4 || o.t === 5) {
      const u = Array.from(document.querySelectorAll(".tile")).filter(
          (I, c) => !I.disabled && o.options[c] !== o.ans,
        ),
        r = G(u).slice(1);
      r.forEach((I) => {
        I.classList.add("faded");
        I.disabled = true;
      });
      T(r.length ? "排除了 " + r.length + " 个选项，再读一遍题目吧。" : "看看剩下的选项，哪个最合适？");
    } else T(t[o.t]);
    select(".soft").disabled = true;
    b();
    o.t === 1 && ui(o.id, select(".say"));
  }
  function ci(i) {
    n.miss = n.miss.filter((e) => e !== i);
    n.miss.push(i);
  }
  function xi(i, e) {
    if (o.done || e.disabled) return;
    let a = o.options[i];
    if (o.t === 3) {
      if ((o.parts.push(i), F(), o.parts.length < o.ans.length)) {
        W("sail");
        return;
      }
      a = o.parts.map((t) => o.options[t]).join("");
    }
    const s = a === o.ans;
    if (s || d.mode === "duel") return Li(s, false, a);
    o.miss = true;
    o.wrong++;
    ci(o.id);
    y();
    W("retry");
    o.t === 3
      ? ((o.parts = []), F(), T("“" + a + "”不合适，再拼一次吧。", true))
      : ((e.disabled = true),
        e.classList.add("wrong"),
        T(
          o.wrong > 1 ? "再试试，也可以点提示。" : o.t === 1 ? "再听一遍，留意声调。" : "再想想，还有机会！",
          true,
        ));
  }
  function Li(i, e = false, a = "") {
    if (o.done) return;
    b();
    o.done = true;
    const { mode: s, n: t, ids: u } = d,
      r = s === "duel",
      I = i && !o.miss && !o.hint,
      [c, g, k, , q] = o.row,
      v = i && !r && !V(o.id);
    r
      ? i && d.score[t % 2]++
      : (I && (d.right++, n.first.includes(o.id) || n.first.push(o.id)),
        v && (d.newStars++, n.lit.push(o.id)),
        e && ci(o.id),
        I && s === "review" && (n.miss = n.miss.filter((gi) => gi !== o.id)),
        y(),
        M());
    i ? (W("star"), ri()) : W(e ? "tap" : "retry");
    const K = r
        ? i
          ? (t % 2 ? "蓝队" : "红队") + "得 1 分"
          : "再接再厉！"
        : e
          ? "看看正确答案"
          : v
            ? "答对啦！海星 +1"
            : "答对啦！",
      Z = t === u.length - 1 ? "查看成绩" : r ? "交给" + (t % 2 ? "红队" : "蓝队") : "下一题",
      N =
        (o.t === 2 || o.t === 4 || o.t === 5 ? '<p class="example">' + pi(true) + "</p>" : "") +
        (o.row[5] ? '<p class="example">' + o.row[5] + "</p>" : "");
    select(".paper").innerHTML =
      mi() +
      `<div class="result">
 <h2>${i ? m("star") : ""}${K}</h2><div class="learning">${o.t === 0 ? L((o.id % 5) + n.g * 5 + 9) : ""}<div><span>${g}</span><strong>${c}</strong></div></div>
 ${!i && !e ? "<small>你的选择　" + a + "</small>" : ""}${N}<p class="explain">${q}</p>
 ${e ? '<p class="small">已加入错题本，下次试着独立答对吧。</p>' : ""}
 <div class="row">${_(o.id, o.t === 5 ? "听例句" : "读一读")}${l("next", Z + m("next"), "primary")}</div></div>`;
    window.scrollTo(0, 0);
  }
  function Di() {
    o.done && (d.n++, d.n < d.ids.length ? di() : Mi());
  }
  function Mi() {
    b();
    W("crown");
    ri();
    const {
        mode: i,
        l: e,
        score: [a, s],
        ids: t,
        right: u,
        newStars: r,
      } = d,
      I = i === "duel",
      c = i === "review",
      g = E() === 30;
    let k = I
        ? a === s
          ? "两队打成平手！"
          : a > s
            ? "红队获胜！"
            : "蓝队获胜！"
        : c
          ? "复习完成！"
          : C(e) === 5
            ? "第 " + (e + 1) + " 关通过！"
            : "本轮完成！",
      q = I ? "红队 " + a + " 分　蓝队 " + s + " 分" : "首次独立答对 " + u + " / " + t.length + " 题",
      v = I
        ? l("duel", "再赛一轮", "primary")
        : g
          ? l("cert", "领取奖状", "primary")
          : c
            ? l("book", "查看错题本", "primary")
            : C(e) < 5
              ? l("level:" + e, "补齐本关", "primary")
              : e < 5
                ? l("level:" + (e + 1), "下一关" + m("next"), "primary")
                : l("album", "探险手册", "primary");
    X.innerHTML = `<section class="paper final">${L(I ? 7 : 8)}<h1>${k}</h1><p>${q}</p>
 ${I ? "" : `<p class="new">${m("star")} 本轮新收集 ${r} 颗海星</p>`}
 <div class="row">${!c && !I ? l("again", "再玩一次", "soft") : ""}${v}</div>
 ${l("home", "返回闯关地图", "link")}</section>`;
    window.scrollTo(0, 0);
  }
  function Zi() {
    if (E() < 30) return;
    w(
      "字词小达人",
      `<label>获奖人 <input maxlength="10" placeholder="填写姓名（可选）" autocomplete="off"></label><img alt="字词小达人奖状" id="proof"><p class="subtle">姓名只用于本机制作奖状。也可以长按图片保存。</p>${l("download", "保存奖状", "primary full")}`,
    );
    const i = [4, 3].map((r) => {
        const I = new Image();
        I.src = Y[r];
        return I;
      }),
      e = document.createElement("canvas"),
      a = e.getContext("2d");
    e.width = 1280;
    e.height = 932;
    function s(r, I, c, g = "#164771") {
      a.textAlign = "center";
      a.font = `bold ${c}px "KaiTi","STKaiti","Microsoft YaHei",sans-serif`;
      a.fillStyle = g;
      a.fillText(r, 640, I, 1080);
    }
    function t() {
      a.fillStyle = "#eafbff";
      a.fillRect(0, 0, 1280, 932);
      for (let r of [24, 40, 52])
        ((a.lineWidth = r === 24 ? 12 : 3),
          (a.strokeStyle = r === 40 ? "#1babdc" : "#1a89cf"),
          a.strokeRect(r, r, 1280 - 2 * r, 932 - 2 * r));
      for (const [r, I] of [
        [75, 4],
        [983, 3],
      ]) {
        const c = i[I === 4 ? 0 : 1];
        c.complete && c.naturalWidth && a.drawImage(c, r, 83, 220, 210);
      }
      s("字 词 大 闯 关", 158, 49);
      s("字词小达人", 321, 114, "#167ec9");
      s((select("input").value.trim() || "小小探险家") + " 同学", 458, 67);
      s("完成" + h[n.g] + "六关挑战，集齐三十颗海星。", 566, 47);
      s("善观察，勤思考，特颁此状！", 646, 47);
      s("◆　　◆　　◆", 736, 25, "#d19732");
      s(new Date().toLocaleDateString("zh-CN"), 820, 34);
      select("#proof").src = e.toDataURL("image/png");
    }
    select("input").oninput = t;
    t();
    const u = select("#proof");
    Promise.all(i.map((r) => r.decode()))
      .then(() => {
        u.isConnected && t();
      })
      .catch(() => {});
  }
  const Hi = {
    home: $,
    album: Wi,
    how: fi,
    detail: Si,
    book: Ii,
    duelInfo: ki,
    duel: Ki,
    review: qi,
    cert: Zi,
    words: ji,
    close: D,
    grade: (i) => {
      n.g = i;
      y();
      $();
    },
    level: (i) => si(i),
    again: () => si(d.l, true),
    choose: xi,
    next: Di,
    undo: Ai,
    hint: Yi,
    say: ui,
    leave: () =>
      w(
        "结束比赛？",
        `<p>退出后，本场比分不会保留。</p><div class="row">${l("close", "继续比赛", "primary")}${l("home", "返回地图", "link")}</div>`,
      ),
    reveal: () =>
      w(
        "现在看解析吗？",
        `<p>这道题会加入错题本。下次答对，就能补上这颗海星。</p><div class="row">${l("close", "再想一想", "primary")}${l("give", "看解析", "link")}</div>`,
      ),
    give: () => {
      D();
      Li(false, true);
    },
    clear: () =>
      w(
        "重置" + h[n.g] + "进度",
        `<p>要清空这个年级的海星和错题记录吗？清空后不能恢复，其他年级的记录会保留。</p><div class="row">${l("album", "保留记录", "primary")}${l("reset", "确认清空", "link")}</div>`,
      ),
    reset: () => {
      for (const i of ["miss", "lit", "first"]) n[i] = n[i].filter((e) => P(e) !== n.g);
      y();
      $();
    },
    download: () => {
      const i = document.createElement("a");
      i.download = "字词小达人-" + h[n.g] + ".png";
      i.href = select("#proof").src;
      i.click();
    },
    sound: () => {
      n.sound = !n.sound;
      y();
      M();
      J.pause();
      B(n.sound ? "游戏音效已开启" : "游戏音效已关闭，仍可主动点读");
      W("tap");
    },
    fs: async () => {
      try {
        await (document.fullscreenElement
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen());
      } catch {
        B("当前浏览器暂不支持全屏");
      }
    },
  };
  document.addEventListener("click", (i) => {
    const e = i.target.closest("[data-do]");
    if (!e || e.disabled) return;
    const [a, s] = e.dataset.do.split(":");
    ["level", "duel", "review", "again"].includes(a)
      ? W("shore")
      : ["sound", "say", "choose", "give", "next", "hint"].includes(a) || W("tap");
    Hi[a](s === undefined ? undefined : +s, e);
  });
  document.addEventListener("fullscreenchange", M);
  document.addEventListener("visibilitychange", () => {
    document.hidden && (b(), J.pause());
  });
  O.addEventListener("click", (i) => {
    if (i.target !== O) return;
    const e = O.getBoundingClientRect();
    (i.clientX < e.left || i.clientX > e.right || i.clientY < e.top || i.clientY > e.bottom) && D();
  });
  O.addEventListener("close", b);
  select("#sea").innerHTML =
    `<picture><source media="(max-aspect-ratio:9/10)" srcset="${Y[1]}"><img alt="" src="${Y[0]}" fetchpriority="high"></picture>${f(
      20,
    )
      .map(
        (i) =>
          `<i style="left:${4 + Math.random() * 92}%;--d:${9 + Math.random() * 12}s;--delay:-${i * 2.31}s;--size:${5 + Math.random() * 13}px"></i>`,
      )
      .join("")}`;
  $();
})();
