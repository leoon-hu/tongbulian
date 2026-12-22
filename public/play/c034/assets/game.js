(() => {
  const wi = {},
    o = [
      {
        t: "画",
        a: "佚名",
        g: "一年级",
        n: 5,
        l: ["远看山有色，", "近听水无声。", "春去花还在，", "人来鸟不惊。"],
        s: [1.27, 3.55, 6.92, 9.68],
        k: "810db1fd0a",
      },
      {
        t: "悯农（其二）",
        a: "唐·李绅",
        g: "一年级",
        n: 5,
        l: ["锄禾日当午，", "汗滴禾下土。", "谁知盘中餐，", "粒粒皆辛苦。"],
        s: [4.92, 7.68, 9.94, 12.88],
        k: "e786d898fd",
      },
      {
        t: "江南",
        a: "汉乐府",
        g: "一年级",
        n: 5,
        l: [
          "江南可采莲，",
          "莲叶何田田。",
          "鱼戏莲叶间。",
          "鱼戏莲叶东，",
          "鱼戏莲叶西，",
          "鱼戏莲叶南，",
          "鱼戏莲叶北。",
        ],
        s: [3.47, 6.33, 9.39, 13.14, 16.25, 19.58, 22.91],
        k: "7935664df2",
      },
      {
        t: "古朗月行（节选）",
        a: "唐·李白",
        g: "一年级",
        n: 5,
        l: ["小时不识月，", "呼作白玉盘。", "又疑瑶台镜，", "飞在青云端。"],
        s: [5.39, 8.92, 12.62, 15.38],
        k: "029424f6df",
      },
      {
        t: "风",
        a: "唐·李峤",
        g: "一年级",
        n: 5,
        l: ["解落三秋叶，", "能开二月花。", "过江千尺浪，", "入竹万竿斜。"],
        s: [3.94, 6.81, 8.77, 11.31],
        k: "761b0bd12b",
      },
      {
        t: "春晓",
        a: "唐·孟浩然",
        g: "一年级",
        n: 5,
        l: ["春眠不觉晓，", "处处闻啼鸟。", "夜来风雨声，", "花落知多少。"],
        s: [4.2, 7.44, 10.9, 13.18],
        k: "67762dd3ca",
      },
      {
        t: "寻隐者不遇",
        a: "唐·贾岛",
        g: "一年级",
        n: 5,
        l: ["松下问童子，", "言师采药去。", "只在此山中，", "云深不知处。"],
        s: [4.38, 7.41, 10.6, 13.86],
        k: "86a8ae9c46",
      },
      {
        t: "赠汪伦",
        a: "唐·李白",
        g: "一年级",
        n: 7,
        l: ["李白乘舟将欲行，", "忽闻岸上踏歌声。", "桃花潭水深千尺，", "不及汪伦送我情。"],
        s: [4.44, 7.93, 11.2, 13.96],
        k: "d99bdeed60",
      },
      {
        t: "静夜思",
        a: "唐·李白",
        g: "一年级",
        n: 5,
        l: ["床前明月光，", "疑是地上霜。", "举头望明月，", "低头思故乡。"],
        s: [4.2, 7.47, 10.86, 13.4],
        k: "a45c910c05",
      },
      {
        t: "池上",
        a: "唐·白居易",
        g: "一年级",
        n: 5,
        l: ["小娃撑小艇，", "偷采白莲回。", "不解藏踪迹，", "浮萍一道开。"],
        s: [3.91, 6.46, 9.22, 11.5],
        k: "7d3e03c6fb",
      },
      {
        t: "小池",
        a: "宋·杨万里",
        g: "一年级",
        n: 7,
        l: ["泉眼无声惜细流，", "树阴照水爱晴柔。", "小荷才露尖尖角，", "早有蜻蜓立上头。"],
        s: [3.91, 7.2, 11.37, 14.13],
        k: "7b69a788ed",
      },
      {
        t: "画鸡",
        a: "明·唐寅",
        g: "一年级",
        n: 7,
        l: ["头上红冠不用裁，", "满身雪白走将来。", "平生不敢轻言语，", "一叫千门万户开。"],
        s: [3.94, 7.47, 10.66, 14.02],
        k: "a55a6b0f00",
      },
      {
        t: "梅花",
        a: "宋·王安石",
        g: "二年级",
        n: 5,
        l: ["墙角数枝梅，", "凌寒独自开。", "遥知不是雪，", "为有暗香来。"],
        s: [4.16, 7.15, 9.4, 12.13],
        k: "f6fca9f3ba",
      },
      {
        t: "小儿垂钓",
        a: "唐·胡令能",
        g: "二年级",
        n: 7,
        l: ["蓬头稚子学垂纶，", "侧坐莓苔草映身。", "路人借问遥招手，", "怕得鱼惊不应人。"],
        s: [4.41, 8.42, 11.84, 14.41],
        k: "824c703334",
      },
      {
        t: "登鹳雀楼",
        a: "唐·王之涣",
        g: "二年级",
        n: 5,
        l: ["白日依山尽，", "黄河入海流。", "欲穷千里目，", "更上一层楼。"],
        s: [4.68, 8.42, 10.65, 13.31],
        k: "a6c31e06ac",
      },
      {
        t: "望庐山瀑布",
        a: "唐·李白",
        g: "二年级",
        n: 7,
        l: ["日照香炉生紫烟，", "遥看瀑布挂前川。", "飞流直下三千尺，", "疑是银河落九天。"],
        s: [5.18, 8.23, 11.47, 14.02],
        k: "55e96e69d9",
      },
      {
        t: "江雪",
        a: "唐·柳宗元",
        g: "二年级",
        n: 5,
        l: ["千山鸟飞绝，", "万径人踪灭。", "孤舟蓑笠翁，", "独钓寒江雪。"],
        s: [4.42, 7.13, 10.35, 12.61],
        k: "2314c5093e",
      },
      {
        t: "夜宿山寺",
        a: "唐·李白",
        g: "二年级",
        n: 5,
        l: ["危楼高百尺，", "手可摘星辰。", "不敢高声语，", "恐惊天上人。"],
        s: [4.16, 7.18, 9.65, 11.43],
        k: "7131cea132",
      },
      {
        t: "咏柳",
        a: "唐·贺知章",
        g: "二年级",
        n: 7,
        l: ["碧玉妆成一树高，", "万条垂下绿丝绦。", "不知细叶谁裁出，", "二月春风似剪刀。"],
        s: [4.15, 7.95, 11.38, 15.12],
        k: "89effd2f35",
      },
      {
        t: "村居",
        a: "清·高鼎",
        g: "二年级",
        n: 7,
        l: ["草长莺飞二月天，", "拂堤杨柳醉春烟。", "儿童散学归来早，", "忙趁东风放纸鸢。"],
        s: [3.91, 6.67, 10.61, 13.35],
        k: "413861f48e",
      },
      {
        t: "赋得古原草送别（节选）",
        a: "唐·白居易",
        g: "二年级",
        n: 5,
        l: ["离离原上草，", "一岁一枯荣。", "野火烧不尽，", "春风吹又生。"],
        s: [6.67, 10.41, 12.66, 15.43],
        k: "585c2954f1",
      },
      {
        t: "绝句",
        a: "唐·杜甫",
        g: "二年级",
        n: 7,
        l: ["两个黄鹂鸣翠柳，", "一行白鹭上青天。", "窗含西岭千秋雪，", "门泊东吴万里船。"],
        s: [3.91, 6.67, 9.61, 12.63],
        k: "1fc4260207",
      },
      {
        t: "晓出净慈寺送林子方",
        a: "宋·杨万里",
        g: "二年级",
        n: 7,
        l: ["毕竟西湖六月中，", "风光不与四时同。", "接天莲叶无穷碧，", "映日荷花别样红。"],
        s: [7.13, 10.25, 12.98, 16.01],
        k: "cd6f7215ab",
      },
      {
        t: "悯农（其一）",
        a: "唐·李绅",
        g: "二年级",
        n: 5,
        l: ["春种一粒粟，", "秋收万颗子。", "四海无闲田，", "农夫犹饿死。"],
        s: [5.18, 7.47, 9.91, 13.18],
        k: "83bcc83594",
      },
      {
        t: "江上渔者",
        a: "宋·范仲淹",
        g: "二年级",
        n: 5,
        l: ["江上往来人，", "但爱鲈鱼美。", "君看一叶舟，", "出没风波里。"],
        s: [4.92, 7.97, 9.91, 12.45],
        k: "1b2dd65bac",
      },
      {
        t: "所见",
        a: "清·袁枚",
        g: "三年级",
        n: 5,
        l: ["牧童骑黄牛，", "歌声振林樾。", "意欲捕鸣蝉，", "忽然闭口立。"],
        s: [3.94, 6.47, 9.82, 12.84],
        k: "954d157367",
      },
      {
        t: "望洞庭",
        a: "唐·刘禹锡",
        g: "三年级",
        n: 7,
        l: ["湖光秋月两相和，", "潭面无风镜未磨。", "遥望洞庭山水翠，", "白银盘里一青螺。"],
        s: [4.4, 8.41, 11.36, 14.86],
        k: "4ec4ac1fcf",
      },
      {
        t: "山行",
        a: "唐·杜牧",
        g: "三年级",
        n: 7,
        l: ["远上寒山石径斜，", "白云生处有人家。", "停车坐爱枫林晚，", "霜叶红于二月花。"],
        s: [3.91, 7.65, 10.56, 14.31],
        k: "0f979a07a8",
      },
      {
        t: "夜书所见",
        a: "宋·叶绍翁",
        g: "三年级",
        n: 7,
        l: ["萧萧梧叶送寒声，", "江上秋风动客情。", "知有儿童挑促织，", "夜深篱落一灯明。"],
        s: [4.68, 8.71, 12.91, 16.55],
        k: "fec109a9c7",
      },
      {
        t: "舟夜书所见",
        a: "清·查慎行",
        g: "三年级",
        n: 5,
        l: ["月黑见渔灯，", "孤光一点萤。", "微微风簇浪，", "散作满河星。"],
        s: [4.87, 7.63, 10.36, 12.86],
        k: "3abf7d116f",
      },
      {
        t: "早发白帝城",
        a: "唐·李白",
        g: "三年级",
        n: 7,
        l: ["朝辞白帝彩云间，", "千里江陵一日还。", "两岸猿声啼不住，", "轻舟已过万重山。"],
        s: [4.68, 7.69, 11.89, 15.09],
        k: "ea53b62f37",
      },
      {
        t: "鹿柴",
        a: "唐·王维",
        g: "三年级",
        n: 5,
        l: ["空山不见人，", "但闻人语响。", "返景入深林，", "复照青苔上。"],
        s: [3.94, 6.72, 10.15, 11.93],
        k: "5d42e01dce",
      },
      {
        t: "望天门山",
        a: "唐·李白",
        g: "三年级",
        n: 7,
        l: ["天门中断楚江开，", "碧水东流至此回。", "两岸青山相对出，", "孤帆一片日边来。"],
        s: [4.36, 7.33, 11.05, 13.75],
        k: "0ae05427d8",
      },
      {
        t: "饮湖上初晴后雨",
        a: "宋·苏轼",
        g: "三年级",
        n: 7,
        l: ["水光潋滟晴方好，", "山色空蒙雨亦奇。", "欲把西湖比西子，", "淡妆浓抹总相宜。"],
        s: [4.81, 7.7, 11.13, 14.87],
        k: "8061f38c4c",
      },
      {
        t: "采莲曲",
        a: "唐·王昌龄",
        g: "三年级",
        n: 7,
        l: ["荷叶罗裙一色裁，", "芙蓉向脸两边开。", "乱入池中看不见，", "闻歌始觉有人来。"],
        s: [4.7, 8.23, 10.99, 15.58],
        k: "dd4d891498",
      },
      {
        t: "绝句",
        a: "唐·杜甫",
        g: "三年级",
        n: 5,
        l: ["迟日江山丽，", "春风花草香。", "泥融飞燕子，", "沙暖睡鸳鸯。"],
        s: [3.91, 7.07, 10.5, 13.75],
        k: "c45b2299a7",
      },
      {
        t: "惠崇春江晚景",
        a: "宋·苏轼",
        g: "三年级",
        n: 7,
        l: ["竹外桃花三两枝，", "春江水暖鸭先知。", "蒌蒿满地芦芽短，", "正是河豚欲上时。"],
        s: [5.18, 8.74, 11.98, 14.71],
        k: "23a1c6659b",
      },
      {
        t: "三衢道中",
        a: "宋·曾几",
        g: "三年级",
        n: 7,
        l: ["梅子黄时日日晴，", "小溪泛尽却山行。", "绿阴不减来时路，", "添得黄鹂四五声。"],
        s: [4.49, 8.02, 11.72, 14.74],
        k: "42661c9b41",
      },
      {
        t: "滁州西涧",
        a: "唐·韦应物",
        g: "三年级",
        n: 7,
        l: ["独怜幽草涧边生，", "上有黄鹂深树鸣。", "春潮带雨晚来急，", "野渡无人舟自横。"],
        s: [4.42, 7.43, 11.15, 14.4],
        k: "2862ea603e",
      },
      {
        t: "元日",
        a: "宋·王安石",
        g: "三年级",
        n: 7,
        l: ["爆竹声中一岁除，", "春风送暖入屠苏。", "千门万户曈曈日，", "总把新桃换旧符。"],
        s: [3.9, 7.17, 10.39, 12.93],
        k: "43365b0556",
      },
      {
        t: "清明",
        a: "唐·杜牧",
        g: "三年级",
        n: 7,
        l: ["清明时节雨纷纷，", "路上行人欲断魂。", "借问酒家何处有？", "牧童遥指杏花村。"],
        s: [3.94, 6.99, 10.44, 13.68],
        k: "836161bd27",
      },
      {
        t: "九月九日忆山东兄弟",
        a: "唐·王维",
        g: "三年级",
        n: 7,
        l: ["独在异乡为异客，", "每逢佳节倍思亲。", "遥知兄弟登高处，", "遍插茱萸少一人。"],
        s: [5.66, 8.42, 11.35, 14.37],
        k: "1bc7b73055",
      },
      {
        t: "大林寺桃花",
        a: "唐·白居易",
        g: "三年级",
        n: 7,
        l: ["人间四月芳菲尽，", "山寺桃花始盛开。", "长恨春归无觅处，", "不知转入此中来。"],
        s: [4.41, 7.17, 10.89, 14.13],
        k: "92cfbed1ed",
      },
      {
        t: "赠刘景文",
        a: "宋·苏轼",
        g: "四年级",
        n: 7,
        l: ["荷尽已无擎雨盖，", "菊残犹有傲霜枝。", "一年好景君须记，", "最是橙黄橘绿时。"],
        s: [4.42, 7.66, 11.38, 13.74],
        k: "760033d3a5",
      },
      {
        t: "暮江吟",
        a: "唐·白居易",
        g: "四年级",
        n: 7,
        l: ["一道残阳铺水中，", "半江瑟瑟半江红。", "可怜九月初三夜，", "露似真珠月似弓。"],
        s: [4.4, 7.15, 10.38, 14.12],
        k: "18f6849531",
      },
      {
        t: "题西林壁",
        a: "宋·苏轼",
        g: "四年级",
        n: 7,
        l: ["横看成岭侧成峰，", "远近高低各不同。", "不识庐山真面目，", "只缘身在此山中。"],
        s: [4.39, 7.6, 11.27, 13.82],
        k: "bcebdf3be3",
      },
      {
        t: "雪梅",
        a: "宋·卢钺",
        g: "四年级",
        n: 7,
        l: ["梅雪争春未肯降，", "骚人阁笔费评章。", "梅须逊雪三分白，", "雪却输梅一段香。"],
        s: [3.89, 6.6, 9.81, 13.33],
        k: "62fe9b2cd7",
      },
      {
        t: "嫦娥",
        a: "唐·李商隐",
        g: "四年级",
        n: 7,
        l: ["云母屏风烛影深，", "长河渐落晓星沉。", "嫦娥应悔偷灵药，", "碧海青天夜夜心。"],
        s: [4.19, 7.24, 10.66, 13.71],
        k: "65c2a2e56d",
      },
      {
        t: "黄鹤楼送孟浩然之广陵",
        a: "唐·李白",
        g: "四年级",
        n: 7,
        l: ["故人西辞黄鹤楼，", "烟花三月下扬州。", "孤帆远影碧空尽，", "唯见长江天际流。"],
        s: [6.17, 9.41, 11.71, 14.91],
        k: "8e199319dc",
      },
      {
        t: "凉州词",
        a: "唐·王翰",
        g: "四年级",
        n: 7,
        l: ["葡萄美酒夜光杯，", "欲饮琵琶马上催。", "醉卧沙场君莫笑，", "古来征战几人回？"],
        s: [3.85, 7.09, 11.02, 13.65],
        k: "5b082f0c43",
      },
      {
        t: "出塞",
        a: "唐·王昌龄",
        g: "四年级",
        n: 7,
        l: ["秦时明月汉时关，", "万里长征人未还。", "但使龙城飞将在，", "不教胡马度阴山。"],
        s: [3.91, 6.94, 9.91, 12.44],
        k: "68b648d3bd",
      },
      {
        t: "夏日绝句",
        a: "宋·李清照",
        g: "四年级",
        n: 5,
        l: ["生当作人杰，", "死亦为鬼雄。", "至今思项羽，", "不肯过江东。"],
        s: [4.35, 6.83, 9.56, 11.82],
        k: "5d0c3bc5ee",
      },
      {
        t: "别董大",
        a: "唐·高适",
        g: "四年级",
        n: 7,
        l: ["千里黄云白日曛，", "北风吹雁雪纷纷。", "莫愁前路无知己，", "天下谁人不识君？"],
        s: [3.64, 7.65, 10.56, 13.59],
        k: "0cd7302e89",
      },
      {
        t: "四时田园杂兴（其二十五）",
        a: "宋·范成大",
        g: "四年级",
        n: 7,
        l: ["梅子金黄杏子肥，", "麦花雪白菜花稀。", "日长篱落无人过，", "惟有蜻蜓蛱蝶飞。"],
        s: [6.7, 9.95, 13.65, 16.19],
        k: "e60a7070b0",
      },
      {
        t: "宿新市徐公店",
        a: "宋·杨万里",
        g: "四年级",
        n: 7,
        l: ["篱落疏疏一径深，", "树头新绿未成阴。", "儿童急走追黄蝶，", "飞入菜花无处寻。"],
        s: [5.66, 8.93, 12.36, 14.91],
        k: "f0a1e90e75",
      },
      {
        t: "江畔独步寻花",
        a: "唐·杜甫",
        g: "四年级",
        n: 7,
        l: ["黄师塔前江水东，", "春光懒困倚微风。", "桃花一簇开无主，", "可爱深红爱浅红？"],
        s: [5.18, 8.21, 11.93, 15.2],
        k: "ac899e9dac",
      },
      {
        t: "蜂",
        a: "唐·罗隐",
        g: "四年级",
        n: 7,
        l: ["不论平地与山尖，", "无限风光尽被占。", "采得百花成蜜后，", "为谁辛苦为谁甜？"],
        s: [3.91, 8.14, 11.82, 14.82],
        k: "c4eb7f3fd0",
      },
      {
        t: "独坐敬亭山",
        a: "唐·李白",
        g: "四年级",
        n: 5,
        l: ["众鸟高飞尽，", "孤云独去闲。", "相看两不厌，", "只有敬亭山。"],
        s: [5.18, 7.24, 10.48, 12.74],
        k: "915f31a2bb",
      },
      {
        t: "芙蓉楼送辛渐",
        a: "唐·王昌龄",
        g: "四年级",
        n: 7,
        l: ["寒雨连江夜入吴，", "平明送客楚山孤。", "洛阳亲友如相问，", "一片冰心在玉壶。"],
        s: [5.18, 8.21, 11.86, 14.62],
        k: "329c42f69d",
      },
      {
        t: "塞下曲",
        a: "唐·卢纶",
        g: "四年级",
        n: 5,
        l: ["月黑雁飞高，", "单于夜遁逃。", "欲将轻骑逐，", "大雪满弓刀。"],
        s: [4.39, 6.46, 9.89, 11.92],
        k: "e4ebfcaba4",
      },
      {
        t: "墨梅",
        a: "元·王冕",
        g: "四年级",
        n: 7,
        l: ["我家洗砚池头树，", "朵朵花开淡墨痕。", "不要人夸好颜色，", "只留清气满乾坤。"],
        s: [3.7, 5.93, 8.89, 11.07],
        k: "a43b372da2",
      },
      {
        t: "乞巧",
        a: "唐·林杰",
        g: "五年级",
        n: 7,
        l: ["七夕今宵看碧霄，", "牵牛织女渡河桥。", "家家乞巧望秋月，", "穿尽红丝几万条。"],
        s: [3.91, 6.67, 9.41, 12.43],
        k: "c3a8ebd5fd",
      },
      {
        t: "示儿",
        a: "宋·陆游",
        g: "五年级",
        n: 7,
        l: ["死去元知万事空，", "但悲不见九州同。", "王师北定中原日，", "家祭无忘告乃翁。"],
        s: [4.2, 7.95, 11.12, 13.85],
        k: "c4006b127b",
      },
      {
        t: "题临安邸",
        a: "宋·林升",
        g: "五年级",
        n: 7,
        l: ["山外青山楼外楼，", "西湖歌舞几时休？", "暖风熏得游人醉，", "直把杭州作汴州。"],
        s: [4.2, 7.25, 10.71, 13.97],
        k: "217a2dbcf6",
      },
      {
        t: "己亥杂诗",
        a: "清·龚自珍",
        g: "五年级",
        n: 7,
        l: ["九州生气恃风雷，", "万马齐喑究可哀。", "我劝天公重抖擞，", "不拘一格降人材。"],
        s: [4.7, 8.23, 10.96, 14],
        k: "df3dd41da0",
      },
      {
        t: "游子吟",
        a: "唐·孟郊",
        g: "五年级",
        n: 5,
        l: ["慈母手中线，", "游子身上衣。", "临行密密缝，", "意恐迟迟归。", "谁言寸草心，", "报得三春晖。"],
        s: [4.43, 7.2, 10.33, 13.1, 16.31, 18.86],
        k: "ae9cde5fc0",
      },
      {
        t: "山居秋暝",
        a: "唐·王维",
        g: "五年级",
        n: 5,
        l: [
          "空山新雨后，",
          "天气晚来秋。",
          "明月松间照，",
          "清泉石上流。",
          "竹喧归浣女，",
          "莲动下渔舟。",
          "随意春芳歇，",
          "王孙自可留。",
        ],
        s: [4.2, 6.96, 8.93, 12.68, 15.89, 17.96, 20.85, 23.61],
        k: "019df20015",
      },
      {
        t: "枫桥夜泊",
        a: "唐·张继",
        g: "五年级",
        n: 7,
        l: ["月落乌啼霜满天，", "江枫渔火对愁眠。", "姑苏城外寒山寺，", "夜半钟声到客船。"],
        s: [4.2, 7.23, 10.16, 12.71],
        k: "321fd43e7c",
      },
      {
        t: "早春呈水部张十八员外",
        a: "唐·韩愈",
        g: "五年级",
        n: 7,
        l: ["天街小雨润如酥，", "草色遥看近却无。", "最是一年春好处，", "绝胜烟柳满皇都。"],
        s: [5.9, 9.15, 12.36, 15.39],
        k: "eb4dffe8d4",
      },
      {
        t: "观书有感（其一）",
        a: "宋·朱熹",
        g: "五年级",
        n: 7,
        l: ["半亩方塘一鉴开，", "天光云影共徘徊。", "问渠那得清如许？", "为有源头活水来。"],
        s: [5.38, 7.64, 10.6, 13.31],
        k: "27de4aab99",
      },
      {
        t: "四时田园杂兴（其三十一）",
        a: "宋·范成大",
        g: "五年级",
        n: 7,
        l: ["昼出耘田夜绩麻，", "村庄儿女各当家。", "童孙未解供耕织，", "也傍桑阴学种瓜。"],
        s: [7.09, 10.14, 13.36, 16.62],
        k: "ae137e51d5",
      },
      {
        t: "稚子弄冰",
        a: "宋·杨万里",
        g: "五年级",
        n: 7,
        l: ["稚子金盆脱晓冰，", "彩丝穿取当银钲。", "敲成玉磬穿林响，", "忽作玻璃碎地声。"],
        s: [4.22, 7.27, 10.54, 13.79],
        k: "3bbb5bbb84",
      },
      {
        t: "村晚",
        a: "宋·雷震",
        g: "五年级",
        n: 7,
        l: ["草满池塘水满陂，", "山衔落日浸寒漪。", "牧童归去横牛背，", "短笛无腔信口吹。"],
        s: [3.44, 6.97, 10.4, 13.64],
        k: "691b557a0a",
      },
      {
        t: "鸟鸣涧",
        a: "唐·王维",
        g: "五年级",
        n: 5,
        l: ["人闲桂花落，", "夜静春山空。", "月出惊山鸟，", "时鸣春涧中。"],
        s: [4.19, 6.95, 9.9, 12.95],
        k: "488986c1a0",
      },
      {
        t: "从军行",
        a: "唐·王昌龄",
        g: "五年级",
        n: 7,
        l: ["青海长云暗雪山，", "孤城遥望玉门关。", "黄沙百战穿金甲，", "不破楼兰终不还。"],
        s: [4.39, 7.1, 10.82, 13.85],
        k: "badc8e0aef",
      },
      {
        t: "秋夜将晓出篱门迎凉有感",
        a: "宋·陆游",
        g: "五年级",
        n: 7,
        l: ["三万里河东入海，", "五千仞岳上摩天。", "遗民泪尽胡尘里，", "南望王师又一年。"],
        s: [7.13, 10.15, 13.11, 16.37],
        k: "842ff69979",
      },
      {
        t: "闻官军收河南河北",
        a: "唐·杜甫",
        g: "五年级",
        n: 7,
        l: [
          "剑外忽传收蓟北，",
          "初闻涕泪满衣裳。",
          "却看妻子愁何在，",
          "漫卷诗书喜欲狂。",
          "白日放歌须纵酒，",
          "青春作伴好还乡。",
          "即从巴峡穿巫峡，",
          "便下襄阳向洛阳。",
        ],
        s: [5.37, 8.9, 12.14, 14.88, 18.09, 21.08, 28.18, 31.17],
        k: "7d3209812b",
      },
      {
        t: "凉州词",
        a: "唐·王之涣",
        g: "五年级",
        n: 7,
        l: ["黄河远上白云间，", "一片孤城万仞山。", "羌笛何须怨杨柳，", "春风不度玉门关。"],
        s: [4.2, 6.96, 11.88, 15.12],
        k: "def6df723a",
      },
      {
        t: "乡村四月",
        a: "宋·翁卷",
        g: "五年级",
        n: 7,
        l: ["绿遍山原白满川，", "子规声里雨如烟。", "乡村四月闲人少，", "才了蚕桑又插田。"],
        s: [4.13, 7.4, 11.12, 13.81],
        k: "d031fd866c",
      },
      {
        t: "宿建德江",
        a: "唐·孟浩然",
        g: "六年级",
        n: 5,
        l: ["移舟泊烟渚，", "日暮客愁新。", "野旷天低树，", "江清月近人。"],
        s: [4.92, 7.97, 10.42, 12.93],
        k: "4e37cca8cd",
      },
      {
        t: "六月二十七日望湖楼醉书",
        a: "宋·苏轼",
        g: "六年级",
        n: 7,
        l: ["黑云翻墨未遮山，", "白雨跳珠乱入船。", "卷地风来忽吹散，", "望湖楼下水如天。"],
        s: [5.38, 8.16, 10.87, 13.51],
        k: "9e661ac92b",
      },
      {
        t: "观书有感（其二）",
        a: "宋·朱熹",
        g: "六年级",
        n: 7,
        l: ["昨夜江边春水生，", "蒙冲巨舰一毛轻。", "向来枉费推移力，", "此日中流自在行。"],
        s: [5.16, 8.21, 11.24, 13.78],
        k: "f04c724687",
      },
      {
        t: "送元二使安西",
        a: "唐·王维",
        g: "六年级",
        n: 7,
        l: ["渭城朝雨浥轻尘，", "客舍青青柳色新。", "劝君更尽一杯酒，", "西出阳关无故人。"],
        s: [4.9, 9.12, 12.31, 15.32],
        k: "7cf5b2a7c6",
      },
      {
        t: "浪淘沙（其一）",
        a: "唐·刘禹锡",
        g: "六年级",
        n: 7,
        l: ["九曲黄河万里沙，", "浪淘风簸自天涯。", "如今直上银河去，", "同到牵牛织女家。"],
        s: [5.66, 8.6, 12.43, 20.56],
        k: "de80f73c22",
      },
      {
        t: "江南春",
        a: "唐·杜牧",
        g: "六年级",
        n: 7,
        l: ["千里莺啼绿映红，", "水村山郭酒旗风。", "南朝四百八十寺，", "多少楼台烟雨中。"],
        s: [3.74, 7.78, 11.23, 14.5],
        k: "3547d11f59",
      },
      {
        t: "书湖阴先生壁",
        a: "宋·王安石",
        g: "六年级",
        n: 7,
        l: ["茅檐长扫净无苔，", "花木成畦手自栽。", "一水护田将绿绕，", "两山排闼送青来。"],
        s: [5.18, 8.93, 11.91, 14.44],
        k: "670a8b6920",
      },
      {
        t: "过故人庄",
        a: "唐·孟浩然",
        g: "六年级",
        n: 5,
        l: [
          "故人具鸡黍，",
          "邀我至田家。",
          "绿树村边合，",
          "青山郭外斜。",
          "开轩面场圃，",
          "把酒话桑麻。",
          "待到重阳日，",
          "还来就菊花。",
        ],
        s: [4.65, 6.72, 8.69, 11.45, 14.91, 17.96, 20.2, 21.97],
        k: "d34d8940dc",
      },
      {
        t: "寒食",
        a: "唐·韩翃",
        g: "六年级",
        n: 7,
        l: ["春城无处不飞花，", "寒食东风御柳斜。", "日暮汉宫传蜡烛，", "轻烟散入五侯家。"],
        s: [4.22, 7.25, 11.67, 14.8],
        k: "360a16d393",
      },
      {
        t: "迢迢牵牛星",
        a: "《古诗十九首》",
        g: "六年级",
        n: 5,
        l: [
          "迢迢牵牛星，",
          "皎皎河汉女。",
          "纤纤擢素手，",
          "札札弄机杼。",
          "终日不成章，",
          "泣涕零如雨。",
          "河汉清且浅，",
          "相去复几许。",
          "盈盈一水间，",
          "脉脉不得语。",
        ],
        s: [5.42, 8.44, 10.41, 12.69, 14.85, 16.92, 20.16, 23.4, 27.12, 29.66],
        k: "f9f3c50012",
      },
      {
        t: "十五夜望月",
        a: "唐·王建",
        g: "六年级",
        n: 7,
        l: ["中庭地白树栖鸦，", "冷露无声湿桂花。", "今夜月明人尽望，", "不知秋思落谁家。"],
        s: [4.35, 7.78, 11.05, 14.31],
        k: "99e414e7e4",
      },
      {
        t: "长歌行",
        a: "汉乐府",
        g: "六年级",
        n: 5,
        l: [
          "青青园中葵，",
          "朝露待日晞。",
          "阳春布德泽，",
          "万物生光辉。",
          "常恐秋节至，",
          "焜黄华叶衰。",
          "百川东到海，",
          "何时复西归？",
          "少壮不努力，",
          "老大徒伤悲！",
        ],
        s: [3.3, 6.54, 8.49, 11.51, 13.75, 16.73, 18.69, 21.95, 24.69, 27.23],
        k: "b8c63b6736",
      },
      {
        t: "马诗",
        a: "唐·李贺",
        g: "六年级",
        n: 5,
        l: ["大漠沙如雪，", "燕山月似钩。", "何当金络脑，", "快走踏清秋。"],
        s: [3.72, 6.76, 8.77, 11.53],
        k: "a094bc1090",
      },
      {
        t: "石灰吟",
        a: "明·于谦",
        g: "六年级",
        n: 7,
        l: ["千锤万凿出深山，", "烈火焚烧若等闲。", "粉骨碎身浑不怕，", "要留清白在人间。"],
        s: [3.94, 6.84, 9.79, 12.4],
        k: "9e710f07f7",
      },
      {
        t: "竹石",
        a: "清·郑燮",
        g: "六年级",
        n: 7,
        l: ["咬定青山不放松，", "立根原在破岩中。", "千磨万击还坚劲，", "任尔东西南北风。"],
        s: [4.18, 7.39, 10.34, 13.1],
        k: "fd424c324a",
      },
      {
        t: "春夜喜雨",
        a: "唐·杜甫",
        g: "六年级",
        n: 5,
        l: [
          "好雨知时节，",
          "当春乃发生。",
          "随风潜入夜，",
          "润物细无声。",
          "野径云俱黑，",
          "江船火独明。",
          "晓看红湿处，",
          "花重锦官城。",
        ],
        s: [4.42, 7.18, 9.91, 13.18, 15.44, 18.46, 21.89, 25.14],
        k: "e6d59e3bc7",
      },
      {
        t: "泊船瓜洲",
        a: "宋·王安石",
        g: "六年级",
        n: 7,
        l: ["京口瓜洲一水间，", "钟山只隔数重山。", "春风又绿江南岸，", "明月何时照我还。"],
        s: [4.2, 7.47, 10.44, 13.68],
        k: "d78baf9877",
      },
      {
        t: "游园不值",
        a: "宋·叶绍翁",
        g: "六年级",
        n: 7,
        l: ["应怜屐齿印苍苔，", "小扣柴扉久不开。", "春色满园关不住，", "一枝红杏出墙来。"],
        s: [4.4, 7.4, 10.92, 13.66],
        k: "cb1432bc5d",
      },
    ],
    a = (i, I = document) => I.querySelector(i),
    d = (i, I = document) => [...I.querySelectorAll(i)],
    x = a("#paper"),
    U = a("#dialog"),
    N = a("#cover"),
    O = (i) => `<svg class="ic" aria-hidden="true"><use href="#${i}"/></svg>`,
    C = (i, I, e = "", u = "", s = "") =>
      `<button class="${u}" data-act="${i}" data-n="${e}" ${s ? 'aria-label="' + s + '" title="' + s + '"' : ""}>${I}</button>`,
    y = (i) => {
      i = [...i];
      for (let I = i.length - 1; I > 0; I--) {
        const e = Math.floor(Math.random() * (I + 1));
        [i[e], i[I]] = [i[I], i[e]];
      }
      return i;
    },
    p = (i) => (i.match(new RegExp("\\p{Script=Han}", "gu")) || []).join(""),
    ci = [5, 7],
    P = (i) => (i === 7 ? "七言" : "五言"),
    R = o.map((i, I) => I),
    h = o.flatMap((i, I) =>
      i.l.map((e, u) => ({
        i: I,
        j: u,
        s: p(e),
        n: i.n,
      })),
    ),
    K = h.filter((i) => i.n === 7),
    Mi = (i, I) => h.find((e) => e.i === i && e.j === I),
    ni = "tbl-seven-v1";
  let j = {
    audio: true,
    level: 12,
    stars: [],
    miss: [],
    seen: [],
    played: false,
  };
  try {
    Object.assign(j, JSON.parse(localStorage.getItem(ni) || "{}"));
  } catch {}
  function V() {
    try {
      localStorage.setItem(ni, JSON.stringify(j));
    } catch {}
  }
  function li(i, I, e) {
    j[i] = j[i].filter((u) => u !== I);
    e && j[i].unshift(I);
    V();
  }
  const T = new Audio(),
    t = new Audio(),
    mi = (i) => wi[i] || "./audio/" + i + ".mp3";
  T.preload = t.preload = "none";
  T.volume = 0.44;
  function X(i = "tap") {
    j.audio && ((T.src = mi(i)), T.play().catch(() => {}));
  }
  function ai() {
    let i = a("#audioBtn");
    i.innerHTML = O(j.audio ? "volume" : "mute");
    i.title = (j.audio ? "关闭" : "开启") + "操作音效";
    i.setAttribute("aria-label", i.title);
  }
  let q = -1,
    M = null,
    g = -1;
  function ji() {
    const i = !t.paused && (M == null ? undefined : M.isConnected);
    d("[data-act=listen]").forEach((I) => {
      I.innerHTML =
        I.closest(".reader") === M && i
          ? O("pause") + "暂停"
          : O("volume") + (M === I.closest(".reader") && t.currentTime > 0 && !t.ended ? "继续听" : "听全诗");
    });
    i || d(".speaking").forEach((I) => I.classList.remove("speaking"));
  }
  function bi() {
    if (!(M != null && M.isConnected) || t.paused || q < 0) return;
    const i = o[q].s;
    let I = -1;
    i.forEach((e, u) => {
      t.currentTime >= e + 0.02 && (I = u);
    });
    d(".verse", M).forEach((e, u) => e.classList.toggle("speaking", u === I));
  }
  function S() {
    t.pause();
    M = null;
    q = -1;
    g = -1;
    ji();
  }
  function ei(i, I = -1) {
    const e = i.closest(".reader"),
      u = +e.dataset.poem;
    if (e === M && I === -1 && !t.paused) {
      t.pause();
      return;
    }
    T.pause();
    (e !== M || q !== u) && (S(), (q = u), (M = e), (t.src = mi(o[u].k)));
    I >= 0 && ((g = o[u].s[I]), t.readyState >= 1 && ((t.currentTime = g), (g = -1)));
    t.play().catch((s) => {
      s.name !== "AbortError" && (S(), f("音频暂时无法播放，请重试"));
    });
  }
  t.onloadedmetadata = () => {
    g >= 0 && ((t.currentTime = g), (g = -1));
  };
  t.ontimeupdate = bi;
  t.onplay = t.onpause = ji;
  t.onended = S;
  let ui;
  function f(i) {
    clearTimeout(ui);
    a("#notice").textContent = i;
    a("#notice").className = "show";
    ui = setTimeout(() => (a("#notice").className = ""), 1900);
  }
  function Oi(i) {
    let I = j.stars.includes(i);
    return C("star", O("star"), i, "fav" + (I ? " selected" : ""), I ? "取消收藏" : "收藏这首诗");
  }
  function oi(i, I = -1) {
    const e = o[i];
    return `<section class="reader" data-poem="${i}"><div class="poemtitle"><h3>${e.t}</h3><p>${e.a}<em>·</em>${P(e.n)}</p></div><div class="poemlines">${e.l.map((u, s) => C("line", u, s, "verse" + (I === s ? " answerline" : ""), "从“" + p(u) + "”开始听")).join("")}</div><div class="listenbar">${C("listen", O("volume") + "听全诗", i, "soft")}${Oi(i)}</div></section>`;
  }
  let r = 0,
    Ci = [null, null],
    b = [[], []],
    J = "",
    v = "",
    E = [],
    Z = null;
  const w = () => Ci[r],
    H = () => w().set[w().at],
    $ = (i) => `<h2>${O("cloud")}<span>${i}</span>${O("cloud")}</h2>`;
  function Wi(i) {
    let I = [];
    if (i) {
      let e = y([5, 5, 7, 7, Math.random() < 0.5 ? 5 : 7]);
      for (let u of e) {
        const s = h.filter((l) => l.n === u && !I.some((n) => l.i === n.i) && !b[1].includes(l.i));
        let L = y(s)[0];
        L || ((b[1] = []), (L = y(h.filter((l) => l.n === u && !I.some((n) => l.i === n.i)))[0]));
        I.push(L);
        b[1].push(L.i);
      }
    } else {
      if ((b[0].length || (b[0] = y(K)), !j.played)) {
        const e = K.find((u) => u.s === "两个黄鹂鸣翠柳");
        b[0] = [e, ...b[0].filter((u) => u !== e)];
      }
      for (; I.length < 5;) {
        b[0].length || (b[0] = y(K.filter((u) => !I.includes(u))));
        let e = b[0].findIndex((u) => !I.some((s) => u.i === s.i));
        e < 0 && (e = 0);
        I.push(b[0].splice(e, 1)[0]);
      }
    }
    return I;
  }
  function D(i, I) {
    r = i;
    Ci[i] = {
      set: I || Wi(i),
      at: 0,
      done: [],
      review: !!I,
    };
    _();
    G();
  }
  function _() {
    const i = w();
    if (
      (Object.assign(i, {
        hint: 0,
        picks: [],
        phase: 0,
      }),
      r === 1)
    )
      return;
    const I = H().s;
    if (!j.played && I === "两个黄鹂鸣翠柳" && j.level === 12) {
      i.tiles = [..."柳云个鸣春黄风两翠山鹂白"];
      return;
    }
    let e = [
      ...new Set(
        "山水春风花云月叶鸟白雨光天绿青人日飞江城河夜桃红家树长海雪秋星竹千万舟柳明东西南北远落日孤小",
      ),
    ].filter((u) => !I.includes(u));
    for (let u = 0; u < 80; u++) {
      const s = y([...I, ...y(e).slice(0, j.level - 7)]);
      if (!K.some((L) => L.s !== I && yi(s, L.s)) && s.slice(0, 7).join("") !== I) {
        i.tiles = s;
        return;
      }
    }
    i.tiles = y([...I, ...e.slice(0, j.level - 7)]);
  }
  function yi(i, I) {
    let e = [...i];
    return [...I].every((u) => {
      let s = e.indexOf(u);
      return s < 0 ? false : (e.splice(s, 1), true);
    });
  }
  function ii() {
    let i = w(),
      I = i.set.length,
      e = i.done.reduce((u, s) => u + s.pts, 0);
    return `<div class="status"><div class="steps"><span>第 <b>${i.at + 1}</b> / ${I} 题</span><div class="stepsbar">${i.set.map((u, s) => '<i class="' + (i.done[s] ? (i.done[s].ok ? "good" : "bad") : s === i.at ? "live" : "") + '"></i>').join("")}</div></div><div class="points">${O("cup")}<b>${e}</b> 分</div>${r === 0 && !i.phase ? `<label class="level"><select aria-label="候选字数量" id="level">${[9, 12, 15].map((u, s) => `<option value="${u}" ${j.level === u ? "selected" : ""}>${["简单", "标准", "挑战"][s]} · ${u} 字</option>`).join("")}</select>${O("arrow")}</label>` : '<span class="tag">' + (i.review ? "错题重练" : r ? "五七言辨识" : "诗句拼字") + "</span>"}</div>`;
  }
  function ti() {
    const i = w();
    x.innerHTML =
      ii() +
      $("从 <b>" + i.tiles.length + "</b> 个字中拼出一句七言诗") +
      `<div id="slots" aria-label="作答区"></div><div class="hintline" id="hintline" aria-live="polite"></div><div id="choices" class="n${i.tiles.length}">${i.tiles.map((I, e) => C("pick", I, e, "tile")).join("")}</div><div class="actions">${C("hint", O("light") + "提示", "", "soft")}${C("clear", O("undo") + "重置", "", "soft")}${C("check", O("right") + "确认答案", "", "primary")}</div>`;
    a("#level").onchange = (I) => {
      j.level = +I.target.value;
      V();
      let e = i.hint;
      _();
      i.hint = e;
      ti();
    };
    Y();
  }
  function Y() {
    const i = w(),
      { picks: I, tiles: e, hint: u } = i,
      s = H(),
      L = o[s.i];
    a("#slots").innerHTML = Array.from(
      {
        length: 7,
      },
      (l, n) =>
        I[n] === undefined
          ? '<span class="slot' + (n === I.length ? " cursor" : "") + '"></span>'
          : C("pop", e[I[n]], n, "slot chosen", "移除第" + (n + 1) + "字"),
    ).join("");
    d(".tile").forEach((l, n) => {
      let c = I.indexOf(n);
      l.disabled = c >= 0;
      l.dataset.index = c + 1;
      l.setAttribute("aria-pressed", c >= 0 ? "true" : "false");
    });
    a("#hintline").textContent =
      u === 0
        ? I.length === 7
          ? "选好了，确认答案吧"
          : "按顺序点字，点上方的字可撤回"
        : u === 1
          ? L.a + "《" + L.t + "》"
          : s.s.slice(0, 2) + " · · · · ·　" + L.a;
    a("[data-act=hint]").innerHTML = O("light") + (u === 2 ? "看答案" : "提示");
  }
  function vi() {
    const i = w(),
      I = H(),
      e = o[I.i],
      u = I.j - (I.j % 2);
    x.innerHTML =
      ii() +
      $("这两句是五言还是七言？") +
      `<div class="couplet">${e.l
        .slice(u, u + 2)
        .map((s) => "<p>" + s + "</p>")
        .join(
          "",
        )}</div><p class="micro">数一数每句有几个字，标点不算哦</p><div class="actions pairs">${C("guess", "五言诗", 5, "soft")}${C("guess", "七言诗", 7, "primary")}</div>`;
  }
  function F(i) {
    let I = w();
    if (I.phase) return;
    const e = H(),
      u = r === 0 ? i === e.s : i === e.n,
      s = u ? [20, 10, 5][I.hint] : 0;
    I.done.push({
      ok: u,
      pts: s,
      answer: i,
    });
    I.phase = 1;
    j.played = true;
    li("miss", [r, e.i, e.j].join("-"), !u);
    X(u ? "star" : "retry");
    G();
  }
  function Ji() {
    const i = H(),
      I = w(),
      e = I.done[I.at],
      u = I.at + 1 === I.set.length;
    x.innerHTML =
      ii() +
      `<div class="feedback ${e.ok ? "yes" : "no"}">${e.ok ? O("right") + "答对了，得 " + e.pts + " 分" : e.answer ? "再看一看" : "原句揭晓"}</div><div class="explain">${r ? "每句 " + i.n + " 个字，属于" + P(i.n) + "诗。" : !e.ok && e.answer ? "你拼的是“" + e.answer + "”，原句已标出。" : "这句诗在第 " + (i.j + 1) + " 句，点诗句可以跟读。"}</div>` +
      oi(i.i, r ? -1 : i.j) +
      C("next", (u ? "查看成绩" : "下一题") + O("next"), "", "primary onward");
  }
  function Si() {
    let i = w(),
      I = i.done.reduce((u, s) => u + s.pts, 0),
      e = i.done.filter((u) => !u.ok).length;
    x.innerHTML =
      $("本轮成绩") +
      `<div class="score">${O("cup")}${I}<small> / ${20 * i.set.length} 分</small></div><p class="micro">本轮答对 ${i.set.length - e} 题，点下面的诗句可以复习。</p><div class="recap">${i.set.map((u, s) => C("read", O(i.done[s].ok ? "right" : "close") + "<b>" + u.s + "</b><span>《" + o[u.i].t + "》</span>", u.i, i.done[s].ok ? "" : "missed")).join("")}</div><div class="actions">${e ? C("retry", "重练错题", "", "soft") : ""}${C("again", "再来一轮", "", "primary")}</div>`;
  }
  function G() {
    if ((S(), d("nav button").forEach((i, I) => i.setAttribute("aria-pressed", I === r)), r === 2)) ki();
    else if (w()) w().phase === 2 ? Si() : w().phase ? Ji() : r === 1 ? vi() : ti();
    else return D(r);
    scrollY > 10 && scrollTo(0, 0);
  }
  function ki() {
    x.innerHTML =
      $("输入诗句，识别五言和七言") +
      `<div class="form"><p>输入单句或整首诗，用标点或换行分句。</p><textarea maxlength="1600" rows="4" id="text" aria-label="粘贴诗句" placeholder="例如：飞流直下三千尺，&#10;疑是银河落九天。"></textarea><div class="formrow">${C("sample", "填入示例")}${C("erase", O("clear") + "清空")}${C("identify", O("scan") + "开始识别", "", "primary")}</div><div id="report" aria-live="polite">${v}</div><p class="privacy">仅按每句汉字数判断，不校验平仄和押韵。输入内容只在本机处理。</p></div>`;
    a("#text").value = J;
    a("#text").oninput = (i) => {
      J = i.target.value;
      v = "";
      a("#report").innerHTML = "";
      S();
    };
  }
  const gi = new Set(o.map((i) => p(i.t))),
    di = new Set(o.flatMap((i) => [p(i.a), p(i.a.split("·").pop())]));
  function hi(i) {
    let I = i
        .trim()
        .replace(
          /《[^《》\n]{1,45}》/g,
          `
`,
        )
        .split(/[，,。\.！？!?；;、：:\r\n]+/u)
        .map((u) => u.trim())
        .filter(Boolean),
      e = [];
    for (let [u, s] of I.entries()) {
      const L = p(s);
      if (
        !L ||
        ((I.length > 1 || e.length) &&
          ((gi.has(L) && (!h.some((n) => n.s === L) || (u === 0 && I.slice(1).some((n) => p(n) === L)))) ||
            di.has(L) ||
            /^(?:唐|宋|元|明|清|汉|晋|南宋|北宋|唐代|宋代|明代|清代)$/.test(L) ||
            o.some((n) => p(n.t + n.a) === L || p(n.t + n.a.split("·").pop()) === L))) ||
        /^(?:作者|朝代|诗名|题目)$/.test(L) ||
        /^[【\[（(]?(?:唐|宋|明|清|元|汉|晋|南宋|北宋)(?:代)?[】\]）)\s·•.]+[\p{Script=Han}]{2,4}$/u.test(s)
      )
        continue;
      let l = null;
      if (L.length >= 10)
        for (const n of o) {
          if (L.length % n.n) continue;
          let c = p(n.l.join("")).indexOf(L);
          if (c >= 0 && c % n.n === 0) {
            l = n.l.slice(c / n.n, (c + L.length) / n.n).map(p);
            break;
          }
        }
      e.push(...(l || [L]));
    }
    return e;
  }
  function si() {
    S();
    const i = hi(J),
      I = a("#report"),
      e = p(J),
      u = R.filter((m) => p(o[m].t) === e);
    if (u.length && (!h.some((m) => m.s === e) || J.includes("《"))) {
      v =
        '<section class="analysis"><h3>按诗题查到 ' +
        u.length +
        " 篇作品</h3><p>点开查看原文和朗读</p>" +
        u.map((m) => B(m)).join("") +
        "</section>";
      I.innerHTML = v;
      return;
    }
    if (!i.length) {
      I.innerHTML = v = '<p class="warn">请输入含有汉字的诗句。</p>';
      a("#text").focus();
      return;
    }
    const s = i.map((m) => [...m].length),
      L = s.every((m) => m === 7) ? 7 : s.every((m) => m === 5) ? 5 : 0;
    let l = L
      ? "符合" + P(L) + "句式"
      : s.every((m) => m === s[0])
        ? "每句 " + s[0] + " 字，不属于五言或七言"
        : "句子字数不一致";
    const n = R.filter(
      (m) =>
        p(o[m].l.join("")) === i.join("") &&
        o[m].l.length === i.length &&
        o[m].l.every((k, ri) => p(k) === i[ri]),
    );
    let c = [...new Set(h.filter((m) => i.includes(m.s)).map((m) => m.i))];
    n.length && (c = n);
    const pi = n.length ? "匹配到全诗" : "匹配到诗句";
    v = `<section class="analysis"><h3>${l}</h3><p>共 ${i.length} 句 · 去掉标点后共 ${s.reduce((m, k) => m + k, 0)} 字</p><div class="records">${i.map((m, k) => `<div><small>${k + 1}</small><span>${m}</span><b class="${ci.includes(s[k]) ? "" : "odd"}">${s[k]} 字</b></div>`).join("")}</div>${c.length ? `<h4>${pi} · 点开可听朗读</h4>${c.map((m) => B(m)).join("")}` : "<p>本地诗词本没有匹配到出处，请检查文字或分句。</p>"}</section>`;
    I.innerHTML = v;
    I.getBoundingClientRect().top > innerHeight * 0.73 &&
      I.scrollIntoView({
        block: "start",
      });
  }
  function B(i) {
    const I = o[i];
    return C(
      "read",
      `<span><b>${I.t}</b><small>${I.a}　${P(I.n)}</small></span><em>${I.l[0].slice(0, I.n)}…</em>${O("next")}`,
      i,
      "entry",
    );
  }
  let W = 0,
    z = "";
  function Li() {
    const i = W === 3 ? j.miss : W === 2 ? j.stars : R.filter((s) => o[s].n === (W ? 5 : 7)),
      I = p(z),
      e = i.filter((s) => {
        const L = o[W === 3 ? +s.split("-")[1] : s];
        return p(L.t + L.a + L.l.join("")).includes(I);
      });
    let u = W === 3;
    a("#list").innerHTML =
      (u && e.length ? '<p class="micro">点击诗题重做这一题，答对后自动移出。</p>' : "") +
      (e.length
        ? e
            .map((s) => {
              if (!u) return B(s);
              const [L, l, n] = s.split("-").map(Number);
              return C(
                "review",
                `<span><b>${o[l].t}</b><small>${o[l].a} · 第 ${n + 1} 句</small></span><em>${L ? "辨识" : "拼字"}</em>${O("next")}`,
                s,
                "entry",
              );
            })
            .join("")
        : '<div class="empty">' +
          (I
            ? "没有找到匹配的诗词。"
            : W === 2
              ? "读诗时点星星，就可以在这里复习。"
              : "还没有错题，继续练习吧。") +
          "</div>");
    a("#list").scrollTop = 0;
  }
  function Ii(i, I) {
    N.hidden &&
      ((Z = document.activeElement), (a("#shell").inert = true), document.body.classList.add("lock"));
    S();
    N.hidden = false;
    U.innerHTML = `<div class="dhead">${E.length > 1 ? C("back", O("next"), "", "prev", "返回诗词本") : ""}<h3 id="modalTitle">${i}</h3>${C("close", O("close"), "", "x", "关闭")}</div>${I}`;
    a(".x", U).focus({
      preventScroll: true,
    });
  }
  function Q() {
    E = ["shelf"];
    Ii(
      "我的诗词本",
      `<div class="filters">${["七言", "五言", "收藏", "错题"].map((i, I) => C("tab", i + " " + [65, 32, j.stars.length, j.miss.length][I], I, I === W ? "on" : "")).join("")}</div><input type="search" id="search" placeholder="搜诗题、作者或诗句" maxlength="50" aria-label="搜诗词"><div id="list"></div>`,
    );
    a("#search").value = z;
    a("#search").oninput = (i) => {
      z = i.target.value;
      Li();
    };
    Li();
  }
  function Yi(i) {
    E.push("read");
    Ii("诗词赏读", '<div class="body">' + oi(i) + '<p class="micro">点任意诗句，从这一句开始听。</p></div>');
  }
  function A() {
    N.hidden ||
      (S(),
      (E = []),
      (N.hidden = true),
      (U.innerHTML = ""),
      (a("#shell").inert = false),
      document.body.classList.remove("lock"),
      Z != null &&
        Z.isConnected &&
        Z.focus({
          preventScroll: true,
        }));
  }
  function Ni() {
    Ii(
      "怎么玩",
      '<div class="body help"><h4>诗句拼字</h4>从字牌里依次选出七个字，拼成一句诗。点上方已选的字可以撤回，点重置能清空本题。右上角可选 9、12 或 15 个字，切换会清空当前选择。<h4>五七言辨识</h4>每句五个字是五言，每句七个字是七言。只数汉字，不数标点。答题后，点喇叭听全诗，点某句可以从这句开始听。<h4>输入识别</h4>输入或粘贴诗句，查看每句字数。还能在本地 97 篇诗词中匹配原句和出处。<h4>得分和复习</h4>每轮 5 题，每题答对得 20 分。第一次提示给诗题和作者，答对得 10 分。第二次给前两个字，答对得 5 分。看答案或答错得 0 分，记入诗词本的错题页。收藏和错题保存在当前浏览器里。</div>',
    );
  }
  document.addEventListener("click", (i) => {
    if (i.target === N) {
      A();
      return;
    }
    let I = i.target.closest("[data-act]");
    if (!I || I.disabled) return;
    const e = I.dataset.act,
      u = I.dataset.n,
      s = +u,
      L = w();
    switch ((["audio", "listen", "line", "check", "guess", "next"].includes(e) || X(), e)) {
      case "mode":
        r = s;
        G();
        break;
      case "shelf":
        W = 0;
        z = "";
        Q();
        break;
      case "tab":
        W = s;
        z = "";
        Q();
        break;
      case "read":
        Yi(s);
        break;
      case "back":
        Q();
        break;
      case "close":
        A();
        break;
      case "help":
        Ni();
        break;
      case "audio":
        j.audio = !j.audio;
        V();
        ai();
        j.audio ? X() : T.pause();
        f(j.audio ? "操作音效已开启" : "操作音效已关闭，仍可手动听诗");
        break;
      case "listen":
        ei(I);
        break;
      case "line":
        ei(I, s);
        break;
      case "star": {
        let l = j.stars.includes(s);
        li("stars", s, !l);
        d('[data-act=star][data-n="' + s + '"]').forEach((n) => (n.outerHTML = Oi(s)));
        f(l ? "已取消收藏" : "已收藏到诗词本");
        break;
      }
      case "pick":
        if (L.picks.length === 7) {
          f("已选满七个字，点上方的字可撤回");
          return;
        }
        L.picks.push(s);
        Y();
        break;
      case "pop":
        L.picks.splice(s, 1);
        Y();
        break;
      case "clear":
        L.picks = [];
        Y();
        break;
      case "hint":
        L.hint < 2 ? (L.hint++, Y()) : F("");
        break;
      case "check":
        if (L.picks.length < 7) {
          f("还差 " + (7 - L.picks.length) + " 个字");
          return;
        }
        F(L.picks.map((l) => L.tiles[l]).join(""));
        break;
      case "guess":
        F(s);
        break;
      case "next":
        L.at === L.set.length - 1 ? (X("crown"), (L.phase = 2)) : (L.at++, _());
        G();
        break;
      case "again":
        D(r);
        break;
      case "retry":
        D(
          r,
          L.set.filter((l, n) => !L.done[n].ok),
        );
        break;
      case "review": {
        const [l, n, c] = u.split("-").map(Number);
        A();
        D(l, [Mi(n, c)]);
        break;
      }
      case "sample":
        J = `飞流直下三千尺，
疑是银河落九天。`;
        a("#text").value = J;
        si();
        break;
      case "erase":
        J = "";
        v = "";
        a("#text").value = "";
        a("#report").innerHTML = "";
        a("#text").focus();
        break;
      case "identify":
        si();
        break;
    }
  });
  document.addEventListener("keydown", (i) => {
    if (N.hidden)
      r === 0 &&
        !w().phase &&
        i.key === "Backspace" &&
        w().picks.length &&
        (i.preventDefault(), w().picks.pop(), Y());
    else if ((i.key === "Escape" && (E.length > 1 ? Q() : A()), i.key === "Tab")) {
      const I = d("button,input", U),
        e = I[I.length - 1];
      i.shiftKey && document.activeElement === I[0]
        ? (i.preventDefault(), e.focus())
        : !i.shiftKey && document.activeElement === e && (i.preventDefault(), I[0].focus());
    }
  });
  ai();
  D(0);
})();
