"use strict";

(() => {
  const [C, m] = [
      [
        "诗意初见",
        "山中有画",
        "春风送暖",
        "月照莲塘",
        "童声入诗",
        "登高望远",
        "春日新绿",
        "荷塘渔歌",
        "草木有情",
        "山河万里",
        "秋山月色",
        "轻舟过峡",
        "江南春色",
        "岁时风物",
        "湖光山影",
        "秋韵清光",
        "壮志离歌",
        "田园小景",
        "诗中品格",
        "朝暮山河",
        "家国情怀",
        "秋山渔歌",
        "村野童趣",
        "壮阔河山",
        "月下思亲",
        "山水入画",
        "江南访友",
        "星河远思",
        "风骨与春光",
        "词里寻春",
      ],
      [
        ["春晓", "唐·孟浩然", "春眠不觉晓，", "处处闻啼鸟。", "32d16d7f2c0d", "6c316c35fd06"],
        ["静夜思", "唐·李白", "床前明月光，", "疑是地上霜。", "2146404bbb52", "c6922a21fe8b"],
        ["咏鹅", "唐·骆宾王", "白毛浮绿水，", "红掌拨清波。", "9a1bc231cfa5", "4e6c86630282"],
        ["悯农（其二）", "唐·李绅", "锄禾日当午，", "汗滴禾下土。", "421402e0b8cd", "89ab68dfe8ce"],
        ["江南", "汉乐府", "江南可采莲，", "莲叶何田田。", "df3e9bf40ef8", "ee0f00a82fee"],
        ["画", "佚名", "远看山有色，", "近听水无声。", "9b9ad03cace4", "1cdb5256c15d"],
        ["古朗月行（节选）", "唐·李白", "小时不识月，", "呼作白玉盘。", "4d58c4f45606", "4aee34182379"],
        ["风", "唐·李峤", "解落三秋叶，", "能开二月花。", "b4ce6255a25a", "1d7bd84aa0c1"],
        ["寻隐者不遇", "唐·贾岛", "松下问童子，", "言师采药去。", "70b64a3d3af8", "00c27796118a"],
        ["池上", "唐·白居易", "小娃撑小艇，", "偷采白莲回。", "5293b6bd88f1", "9d42f00054d3"],
        ["春晓", "唐·孟浩然", "夜来风雨声，", "花落知多少。", "3cc4c5b49e10", "94f1b82b5293"],
        ["小池", "宋·杨万里", "小荷才露尖尖角，", "早有蜻蜓立上头。", "8848087b5853", "34a593e00dae"],
        ["赠汪伦", "唐·李白", "桃花潭水深千尺，", "不及汪伦送我情。", "7618ec06c3e1", "69a2676f3119"],
        ["画鸡", "明·唐寅", "头上红冠不用裁，", "满身雪白走将来。", "57886158e4cf", "a5fb915c0d83"],
        ["画", "佚名", "春去花还在，", "人来鸟不惊。", "e86dd6df5e13", "f2f99ad1c6f9"],
        ["静夜思", "唐·李白", "举头望明月，", "低头思故乡。", "d0a780e37ec7", "a251d5b6d7d5"],
        ["咏鹅", "唐·骆宾王", "鹅，鹅，鹅，", "曲项向天歌。", "e1271108f94c", "45c5301593f0"],
        ["池上", "唐·白居易", "不解藏踪迹，", "浮萍一道开。", "23996e24049b", "900205ebd34b"],
        ["古朗月行（节选）", "唐·李白", "又疑瑶台镜，", "飞在青云端。", "bf20a36459f0", "b180605912bf"],
        ["小池", "宋·杨万里", "泉眼无声惜细流，", "树阴照水爱晴柔。", "ad5078c8efd6", "e528ba123bd8"],
        ["悯农（其二）", "唐·李绅", "谁知盘中餐，", "粒粒皆辛苦。", "1d73ca3c0437", "56dda2a400d4"],
        ["风", "唐·李峤", "过江千尺浪，", "入竹万竿斜。", "2083a92ae190", "2c0143d870fb"],
        ["寻隐者不遇", "唐·贾岛", "只在此山中，", "云深不知处。", "4c656d5bd769", "0b7d10bc270d"],
        ["赠汪伦", "唐·李白", "李白乘舟将欲行，", "忽闻岸上踏歌声。", "821bcfdb68f9", "5007f80f42b8"],
        ["画鸡", "明·唐寅", "平生不敢轻言语，", "一叫千门万户开。", "9d18926b42e7", "6c5daea76f28"],
        ["登鹳雀楼", "唐·王之涣", "白日依山尽，", "黄河入海流。", "1efa2b87b125", "6ec43b78110a"],
        ["望庐山瀑布", "唐·李白", "飞流直下三千尺，", "疑是银河落九天。", "33169bf60a02", "12ac14cf8cf0"],
        ["江雪", "唐·柳宗元", "千山鸟飞绝，", "万径人踪灭。", "5d027beae616", "dc7562861bc0"],
        ["夜宿山寺", "唐·李白", "危楼高百尺，", "手可摘星辰。", "256f9dcc2192", "6df6f11d70b5"],
        ["敕勒歌", "北朝民歌", "天似穹庐，", "笼盖四野。", "3fb0fcffc6fe", "b29d1253e5f2"],
        ["咏柳", "唐·贺知章", "不知细叶谁裁出，", "二月春风似剪刀。", "2951ce08a995", "ce7c45f5d277"],
        ["村居", "清·高鼎", "草长莺飞二月天，", "拂堤杨柳醉春烟。", "2b97bb9353eb", "1462c15a49ff"],
        [
          "赋得古原草送别（节选）",
          "唐·白居易",
          "野火烧不尽，",
          "春风吹又生。",
          "852461ce0784",
          "c577c96913ee",
        ],
        ["绝句", "唐·杜甫", "两个黄鹂鸣翠柳，", "一行白鹭上青天。", "95efc57033e5", "a66ad96869d5"],
        ["悯农（其一）", "唐·李绅", "春种一粒粟，", "秋收万颗子。", "c8203cec0bd1", "294fb54f2cb7"],
        [
          "晓出净慈寺送林子方",
          "宋·杨万里",
          "接天莲叶无穷碧，",
          "映日荷花别样红。",
          "50cc07575aec",
          "5312a5e81139",
        ],
        ["江上渔者", "宋·范仲淹", "君看一叶舟，", "出没风波里。", "6fce276261e8", "5ea83f190354"],
        ["小儿垂钓", "唐·胡令能", "路人借问遥招手，", "怕得鱼惊不应人。", "13770e1423a2", "3a51d8e5ab32"],
        ["梅花", "宋·王安石", "墙角数枝梅，", "凌寒独自开。", "19088e0b9eab", "1e2c3fce460e"],
        ["江雪", "唐·柳宗元", "孤舟蓑笠翁，", "独钓寒江雪。", "a96da5996c5d", "25f0f45c51c1"],
        ["梅花", "宋·王安石", "遥知不是雪，", "为有暗香来。", "429e6537bc93", "573cd4dbfd4d"],
        ["村居", "清·高鼎", "儿童散学归来早，", "忙趁东风放纸鸢。", "dbbee83dac9d", "5bcab9e75814"],
        ["悯农（其一）", "唐·李绅", "四海无闲田，", "农夫犹饿死。", "0aa50901be13", "dfee35aeb0f2"],
        ["咏柳", "唐·贺知章", "碧玉妆成一树高，", "万条垂下绿丝绦。", "198cf27d2c5e", "a14a75ef08fc"],
        [
          "赋得古原草送别（节选）",
          "唐·白居易",
          "离离原上草，",
          "一岁一枯荣。",
          "36f36ba1a852",
          "ce8c6342e70e",
        ],
        ["登鹳雀楼", "唐·王之涣", "欲穷千里目，", "更上一层楼。", "dda0163d721f", "968bc2198ba2"],
        ["望庐山瀑布", "唐·李白", "日照香炉生紫烟，", "遥看瀑布挂前川。", "7e1ac01c8e6a", "97c933e40180"],
        ["夜宿山寺", "唐·李白", "不敢高声语，", "恐惊天上人。", "d2b393f7e2d4", "97fa5840a60e"],
        ["绝句", "唐·杜甫", "窗含西岭千秋雪，", "门泊东吴万里船。", "3d9127cd38fb", "04364d2eb790"],
        [
          "晓出净慈寺送林子方",
          "宋·杨万里",
          "毕竟西湖六月中，",
          "风光不与四时同。",
          "2cfa624f8305",
          "73b50904560d",
        ],
        ["所见", "清·袁枚", "牧童骑黄牛，", "歌声振林樾。", "27b052fef510", "f48ac400033e"],
        ["望洞庭", "唐·刘禹锡", "遥望洞庭山水翠，", "白银盘里一青螺。", "95d4cd4ab5b0", "bfe37b28e331"],
        ["山行", "唐·杜牧", "停车坐爱枫林晚，", "霜叶红于二月花。", "911ccf4a7cae", "9b01c3dca65c"],
        ["夜书所见", "宋·叶绍翁", "知有儿童挑促织，", "夜深篱落一灯明。", "884b47e70439", "2b8ba9c23c33"],
        ["舟夜书所见", "清·查慎行", "微微风簇浪，", "散作满河星。", "a5fe243eef11", "0c10f7e8efee"],
        ["早发白帝城", "唐·李白", "两岸猿声啼不住，", "轻舟已过万重山。", "06c36590c1a4", "e77c9abe0633"],
        ["鹿柴", "唐·王维", "空山不见人，", "但闻人语响。", "10bbdee85253", "df5460a957b3"],
        ["望天门山", "唐·李白", "两岸青山相对出，", "孤帆一片日边来。", "53f121c00783", "e2cf3eebda7c"],
        ["饮湖上初晴后雨", "宋·苏轼", "欲把西湖比西子，", "淡妆浓抹总相宜。", "73ba737951d3", "9dcaf1a31ac8"],
        ["采莲曲", "唐·王昌龄", "荷叶罗裙一色裁，", "芙蓉向脸两边开。", "0b72203cb509", "b9c9a233c636"],
        ["绝句", "唐·杜甫", "迟日江山丽，", "春风花草香。", "b276d533ba2b", "a2b9a9721e7c"],
        ["惠崇春江晚景", "宋·苏轼", "竹外桃花三两枝，", "春江水暖鸭先知。", "51c7625a1736", "24220766aa23"],
        ["三衢道中", "宋·曾几", "梅子黄时日日晴，", "小溪泛尽却山行。", "a0fa80d3c9fb", "3d5c9701ec71"],
        ["忆江南", "唐·白居易", "日出江花红胜火，", "春来江水绿如蓝。", "22e9874074a8", "71ed45b329c4"],
        ["滁州西涧", "唐·韦应物", "春潮带雨晚来急，", "野渡无人舟自横。", "c5049ed6a09d", "005bf2ca547a"],
        ["元日", "宋·王安石", "爆竹声中一岁除，", "春风送暖入屠苏。", "52820864f8d2", "1869e8d212eb"],
        ["清明", "唐·杜牧", "清明时节雨纷纷，", "路上行人欲断魂。", "bfc85425ed53", "304332ba5962"],
        [
          "九月九日忆山东兄弟",
          "唐·王维",
          "独在异乡为异客，",
          "每逢佳节倍思亲。",
          "f5052315141e",
          "6beb2b6e1eb9",
        ],
        ["大林寺桃花", "唐·白居易", "人间四月芳菲尽，", "山寺桃花始盛开。", "e0cd6c0685ca", "1bcc6b24f679"],
        ["所见", "清·袁枚", "意欲捕鸣蝉，", "忽然闭口立。", "0e0bc3218be2", "cbe634b4965d"],
        ["望洞庭", "唐·刘禹锡", "湖光秋月两相和，", "潭面无风镜未磨。", "30f3002550e0", "6f3397971392"],
        ["山行", "唐·杜牧", "远上寒山石径斜，", "白云生处有人家。", "e12223095c6a", "dff30b363f4a"],
        ["早发白帝城", "唐·李白", "朝辞白帝彩云间，", "千里江陵一日还。", "79ce7b4abb4f", "4fda932ce2ee"],
        ["饮湖上初晴后雨", "宋·苏轼", "水光潋滟晴方好，", "山色空蒙雨亦奇。", "483909e2ff4c", "e390fd461188"],
        ["绝句", "唐·杜甫", "泥融飞燕子，", "沙暖睡鸳鸯。", "0cf979826beb", "149d8af1184e"],
        ["赠刘景文", "宋·苏轼", "一年好景君须记，", "最是橙黄橘绿时。", "4406cba11fd5", "b379d2919b7b"],
        ["暮江吟", "唐·白居易", "一道残阳铺水中，", "半江瑟瑟半江红。", "031e46ed2342", "5a55c4868768"],
        ["题西林壁", "宋·苏轼", "不识庐山真面目，", "只缘身在此山中。", "06293d63dcaf", "30acd4c57821"],
        ["雪梅", "宋·卢钺", "梅须逊雪三分白，", "雪却输梅一段香。", "45a304abb3ef", "69a26b7d0928"],
        ["嫦娥", "唐·李商隐", "嫦娥应悔偷灵药，", "碧海青天夜夜心。", "94a8991e028c", "6db68d4da94a"],
        [
          "黄鹤楼送孟浩然之广陵",
          "唐·李白",
          "孤帆远影碧空尽，",
          "唯见长江天际流。",
          "c8166cca876c",
          "9bc4cc4f75d5",
        ],
        ["凉州词", "唐·王翰", "葡萄美酒夜光杯，", "欲饮琵琶马上催。", "c2eafe9a0b61", "c2a1fcceb5d6"],
        ["出塞", "唐·王昌龄", "秦时明月汉时关，", "万里长征人未还。", "0b76e4d5845d", "1a49d1f3f3e6"],
        ["夏日绝句", "宋·李清照", "生当作人杰，", "死亦为鬼雄。", "4e4d720f4e89", "8e56bbc9c3af"],
        ["别董大", "唐·高适", "莫愁前路无知己，", "天下谁人不识君？", "e8c8297cc0c1", "cd00955125dc"],
        [
          "四时田园杂兴（其二十五）",
          "宋·范成大",
          "梅子金黄杏子肥，",
          "麦花雪白菜花稀。",
          "ba64b86016cf",
          "bf1eb579b4bd",
        ],
        ["宿新市徐公店", "宋·杨万里", "儿童急走追黄蝶，", "飞入菜花无处寻。", "a590ac444f65", "b2cfa6948862"],
        ["清平乐·村居", "宋·辛弃疾", "最喜小儿亡赖，", "溪头卧剥莲蓬。", "141159e8e7df", "cc6ddeb89449"],
        ["江畔独步寻花", "唐·杜甫", "桃花一簇开无主，", "可爱深红爱浅红？", "b2c40b3fcbfa", "d7776ca8bb54"],
        ["蜂", "唐·罗隐", "采得百花成蜜后，", "为谁辛苦为谁甜？", "934bc19f5e18", "25ff3168360c"],
        ["独坐敬亭山", "唐·李白", "相看两不厌，", "只有敬亭山。", "780cc5cc820e", "4d1e33b787b8"],
        ["芙蓉楼送辛渐", "唐·王昌龄", "洛阳亲友如相问，", "一片冰心在玉壶。", "f6f4b5400aac", "502a33b71aaf"],
        ["塞下曲", "唐·卢纶", "欲将轻骑逐，", "大雪满弓刀。", "e30b661561fb", "460139d6a125"],
        ["墨梅", "元·王冕", "不要人夸好颜色，", "只留清气满乾坤。", "f6c441bcbcd8", "8831d2146dcf"],
        ["雪梅", "宋·卢钺", "梅雪争春未肯降，", "骚人阁笔费评章。", "ca6c669d9cd7", "0dccaacd2d58"],
        ["暮江吟", "唐·白居易", "可怜九月初三夜，", "露似真珠月似弓。", "7e2e98c52b87", "9240f7324d7e"],
        ["题西林壁", "宋·苏轼", "横看成岭侧成峰，", "远近高低各不同。", "a02fd2b754f3", "febdd9f328fd"],
        [
          "黄鹤楼送孟浩然之广陵",
          "唐·李白",
          "故人西辞黄鹤楼，",
          "烟花三月下扬州。",
          "23fa33a425a9",
          "dcc34416f9d4",
        ],
        [
          "四时田园杂兴（其二十五）",
          "宋·范成大",
          "日长篱落无人过，",
          "惟有蜻蜓蛱蝶飞。",
          "5ca4bf9dd33f",
          "def1a59a5c36",
        ],
        ["清平乐·村居", "宋·辛弃疾", "茅檐低小，", "溪上青青草。", "9989f5caac48", "2f11036bace3"],
        ["乞巧", "唐·林杰", "七夕今宵看碧霄，", "牵牛织女渡河桥。", "cd516804b175", "3e2a9e7071f0"],
        ["示儿", "宋·陆游", "王师北定中原日，", "家祭无忘告乃翁。", "a3c6c4dd872d", "90b988e2b7f5"],
        ["题临安邸", "宋·林升", "山外青山楼外楼，", "西湖歌舞几时休？", "385bcb00fa97", "eb3749bff6c5"],
        ["己亥杂诗", "清·龚自珍", "我劝天公重抖擞，", "不拘一格降人材。", "b47cfddf9377", "393ca9e6aa4c"],
        ["游子吟", "唐·孟郊", "谁言寸草心，", "报得三春晖。", "1dfed28c5d11", "1ebf89c478e5"],
        ["山居秋暝", "唐·王维", "明月松间照，", "清泉石上流。", "e985a2b27a03", "6cff67839caa"],
        ["枫桥夜泊", "唐·张继", "姑苏城外寒山寺，", "夜半钟声到客船。", "0f4143955f28", "18f999dc6ae8"],
        [
          "早春呈水部张十八员外",
          "唐·韩愈",
          "天街小雨润如酥，",
          "草色遥看近却无。",
          "1c7d1f6a3afc",
          "2d898a69b97d",
        ],
        ["渔歌子", "唐·张志和", "西塞山前白鹭飞，", "桃花流水鳜鱼肥。", "ccd78e068f64", "301f63a468c5"],
        [
          "观书有感（其一）",
          "宋·朱熹",
          "问渠那得清如许？",
          "为有源头活水来。",
          "090d1c1a1bf1",
          "5865b762aabd",
        ],
        [
          "四时田园杂兴（其三十一）",
          "宋·范成大",
          "童孙未解供耕织，",
          "也傍桑阴学种瓜。",
          "f7148e3c08d6",
          "bf1a9f8a12c0",
        ],
        ["稚子弄冰", "宋·杨万里", "稚子金盆脱晓冰，", "彩丝穿取当银钲。", "c78d1cb62339", "ed052c9474fe"],
        ["村晚", "宋·雷震", "牧童归去横牛背，", "短笛无腔信口吹。", "3524e1432416", "60d73e028a14"],
        ["鸟鸣涧", "唐·王维", "人闲桂花落，", "夜静春山空。", "c9f7621ac564", "b3eeba677648"],
        ["乡村四月", "宋·翁卷", "绿遍山原白满川，", "子规声里雨如烟。", "67d27560e45f", "9d8e01f78ed2"],
        ["从军行", "唐·王昌龄", "黄沙百战穿金甲，", "不破楼兰终不还。", "0392fefa0535", "31bc55b095fa"],
        [
          "秋夜将晓出篱门迎凉有感",
          "宋·陆游",
          "三万里河东入海，",
          "五千仞岳上摩天。",
          "1a70c1fcfdb5",
          "3bba9a85831e",
        ],
        [
          "闻官军收河南河北",
          "唐·杜甫",
          "剑外忽传收蓟北，",
          "初闻涕泪满衣裳。",
          "e2e537a07b83",
          "28f6b8d7c416",
        ],
        ["凉州词", "唐·王之涣", "羌笛何须怨杨柳，", "春风不度玉门关。", "f85fbde0d752", "958eb8f5fdab"],
        ["题临安邸", "宋·林升", "暖风熏得游人醉，", "直把杭州作汴州。", "f5a9218b0fb6", "d06e5d09f5b0"],
        ["游子吟", "唐·孟郊", "慈母手中线，", "游子身上衣。", "64549abd2ace", "3271bf39ed81"],
        ["山居秋暝", "唐·王维", "空山新雨后，", "天气晚来秋。", "84bd4bd47bf8", "1410c7b02964"],
        ["枫桥夜泊", "唐·张继", "月落乌啼霜满天，", "江枫渔火对愁眠。", "3325608026b1", "da6eb1b55576"],
        ["鸟鸣涧", "唐·王维", "月出惊山鸟，", "时鸣春涧中。", "bf52785e11ec", "58af06693822"],
        ["乡村四月", "宋·翁卷", "乡村四月闲人少，", "才了蚕桑又插田。", "e6c63cfcadd6", "e63cba6869ce"],
        ["宿建德江", "唐·孟浩然", "野旷天低树，", "江清月近人。", "cb31844b84d3", "e69a1a5df98e"],
        [
          "六月二十七日望湖楼醉书",
          "宋·苏轼",
          "黑云翻墨未遮山，",
          "白雨跳珠乱入船。",
          "a07cbe9dabe9",
          "f03a8fe66cbd",
        ],
        [
          "西江月·夜行黄沙道中",
          "宋·辛弃疾",
          "稻花香里说丰年，",
          "听取蛙声一片。",
          "553d58d07ad1",
          "74499f503af2",
        ],
        [
          "观书有感（其二）",
          "宋·朱熹",
          "昨夜江边春水生，",
          "蒙冲巨舰一毛轻。",
          "ce4470efcea1",
          "240feebc9aa1",
        ],
        ["送元二使安西", "唐·王维", "劝君更尽一杯酒，", "西出阳关无故人。", "272f74942bc0", "ea0ce6edfee9"],
        [
          "浪淘沙（其一）",
          "唐·刘禹锡",
          "九曲黄河万里沙，",
          "浪淘风簸自天涯。",
          "3ba50b19d0ac",
          "df2f8ed73845",
        ],
        ["江南春", "唐·杜牧", "千里莺啼绿映红，", "水村山郭酒旗风。", "3444c98d3376", "8802ea0be56b"],
        ["书湖阴先生壁", "宋·王安石", "一水护田将绿绕，", "两山排闼送青来。", "cf732fea6ae0", "8c88737c4a94"],
        ["过故人庄", "唐·孟浩然", "绿树村边合，", "青山郭外斜。", "bc97b4fc9298", "296325d9385d"],
        ["寒食", "唐·韩翃", "春城无处不飞花，", "寒食东风御柳斜。", "5f3b4c2db9a3", "5da319c874a6"],
        ["迢迢牵牛星", "《古诗十九首》", "迢迢牵牛星，", "皎皎河汉女。", "ea21e6aa7d30", "104ab04f97aa"],
        ["十五夜望月", "唐·王建", "今夜月明人尽望，", "不知秋思落谁家。", "5f3fde3e89a9", "cbb8b52c2476"],
        ["长歌行", "汉乐府", "少壮不努力，", "老大徒伤悲！", "5ae83ea986e2", "580fdbd28f36"],
        ["马诗", "唐·李贺", "大漠沙如雪，", "燕山月似钩。", "1dc5339bab21", "21233eae0a8c"],
        ["采薇（节选）", "《诗经·小雅》", "昔我往矣，", "杨柳依依。", "6ddf633a8a49", "bb6d5829ca9a"],
        ["石灰吟", "明·于谦", "粉骨碎身浑不怕，", "要留清白在人间。", "ff9e57b1f27e", "6902b223ca9b"],
        ["竹石", "清·郑燮", "千磨万击还坚劲，", "任尔东西南北风。", "8943eb90024d", "bc88dd81c03e"],
        ["春夜喜雨", "唐·杜甫", "随风潜入夜，", "润物细无声。", "e4a674b219bd", "fbb9fd4b3fdb"],
        ["泊船瓜洲", "宋·王安石", "春风又绿江南岸，", "明月何时照我还。", "ba14712b1f94", "329a4010891c"],
        ["游园不值", "宋·叶绍翁", "春色满园关不住，", "一枝红杏出墙来。", "d7d2d20ec6d8", "428fc4b8df15"],
        ["卜算子·送鲍浩然之浙东", "宋·王观", "水是眼波横，", "山是眉峰聚。", "a9d4d4c03389", "c13a030463f2"],
        ["浣溪沙", "宋·苏轼", "山下兰芽短浸溪，", "松间沙路净无泥。", "6ad32fdc4fed", "d56edf598274"],
        ["清平乐", "宋·黄庭坚", "春归何处？", "寂寞无行路。", "7f9ed898bd40", "3837c1277606"],
        [
          "西江月·夜行黄沙道中",
          "宋·辛弃疾",
          "明月别枝惊鹊，",
          "清风半夜鸣蝉。",
          "34115c5c0487",
          "116d6f2f1862",
        ],
        ["春夜喜雨", "唐·杜甫", "好雨知时节，", "当春乃发生。", "eaab7698e09e", "e5c443120930"],
      ],
    ],
    s = (e) => document.querySelector(e),
    E = (e) => Array.from(document.querySelectorAll(e)),
    A = (e, t = "") => `<svg class="ico ${t}" aria-hidden="true"><use href="#${e}"/></svg>`,
    v = s("#field"),
    xe = s("#wires"),
    h = s(".veil"),
    ee = s(".content"),
    ze = s(".actions"),
    te = s("#notice"),
    ke = "play.poem.link.v1",
    ye = "一二三四五六",
    oe = ["接下句", "找诗题", "听诗句"],
    Ke = ["点选或拖动，连起对应的上下句", "把左边的诗句和右边的诗题连起来", "点左边听上句，再连到对应的下句"],
    ne = [
      ["#1c9781", "#d4eee2"],
      ["#df8740", "#ffe7bc"],
      ["#4c88b7", "#ddebfb"],
      ["#cd647b", "#ffdae1"],
      ["#8971b3", "#eee2fb"],
    ];
  let r = {
    mode: 0,
    level: 0,
    sound: true,
    best: {},
    errors: [],
  };
  try {
    const e = JSON.parse(
      localStorage.getItem(ke) ??
        localStorage.getItem(Object.keys(localStorage).find((key) => key.endsWith(".poem.link.v1")) || ke),
    );
    e && C[e.level] && oe[e.mode] && e.best && Array.isArray(e.errors) && Object.assign(r, e);
  } catch {}
  let { mode: c, level: f } = r,
    p = false,
    M = [],
    W = [],
    x = [],
    l = new Map(),
    ie = new Set(),
    K = new Set(),
    z = null,
    d = null,
    R = false,
    V = 0,
    F = 0,
    Z = 0,
    Q = 0,
    X,
    ge,
    pe,
    j,
    se = "now",
    U = 0;
  const me = () => c + "-" + f,
    qe = (e) => ye[Math.floor(e / 5)] + "年级",
    re = (e) => "第" + (e + 1) + "关",
    q = (e, t) => s(`.card[data-id="${e}"][data-side="${t}"]`),
    Oe = (e) => Math.floor(Math.random() * e);
  function Y(e) {
    let t = [...e];
    for (let n = t.length - 1; n > 0; n--) {
      const i = Oe(n + 1);
      [t[n], t[i]] = [t[i], t[n]];
    }
    return t;
  }
  function D() {
    s("#library i").hidden = !r.errors.length;
    try {
      localStorage.setItem(ke, JSON.stringify(r));
    } catch {}
  }
  function w(e, t = "", n = 0) {
    clearTimeout(ge);
    te.textContent = e;
    te.className = t;
    n && (ge = setTimeout(S, n));
  }
  function S() {
    l.size === 5 ? w("五对全中！点这里查看本关成绩", "good") : w(Ke[c]);
  }
  function He(e) {
    const t = s("#toast");
    clearTimeout(pe);
    t.textContent = e;
    t.hidden = false;
    pe = setTimeout(() => (t.hidden = true), 2100);
  }
  function Me(e, t = false) {
    return "./audio/" + (t ? "fx/" : "") + e + ".mp3";
  }
  const B = new Audio(),
    O = new Audio();
  B.preload = O.preload = "none";
  O.volume = 0.5;
  function Be() {
    s("#audioToggle").innerHTML = A(r.sound ? "sound" : "mute");
    s("#audioToggle").setAttribute("aria-label", r.sound ? "关闭声音" : "打开声音");
    s("#audioToggle").setAttribute("aria-pressed", r.sound);
  }
  function y(e) {
    r.sound && ((O.src = Me(e, true)), O.play().catch(() => {}));
  }
  function g() {
    U++;
    B.pause();
    B.onended = null;
    B.onerror = null;
    E(".playing").forEach((e) => e.classList.remove("playing"));
  }
  function P(e, t, n, i = false) {
    if ((g(), !r.sound && !i)) return;
    const a = U;
    n && n.classList.add("playing");
    const u = () => {
      a === U && (g(), He("朗读未能播放，请再点一次"));
    };
    function o() {
      if (a === U) {
        if (!t.length) {
          g();
          return;
        }
        B.src = Me(m[e][t.shift()]);
        B.onended = o;
        B.onerror = u;
        B.play().catch(u);
      }
    }
    o();
  }
  s("#audioToggle").onclick = () => {
    r.sound = !r.sound;
    g();
    O.pause();
    D();
    Be();
    y("tap");
    He(r.sound ? "已开启声音" : "已关闭音效和自动朗读，仍可主动点读");
  };
  function he(e, t, n) {
    const i = m[e],
      a = c === 2 && !t,
      u = c === 1 && t;
    let o = u ? i[0].replace("（节选）", "") : i[t + 2].slice(0, -1),
      $ = a ? "hear" : o.length > 7 ? "wrap" : o.length > 5 ? "long" : "",
      G = a ? "听第" + (n + 1) + "句" : u ? "诗题 " + o : (t ? "下句 " : "上句 ") + o;
    if (a) o = A("sound") + "听诗句 " + (n + 1);
    else if (o.length > 7) {
      let b = o.includes("（")
        ? o.indexOf("（")
        : o.includes("·")
          ? o.indexOf("·") + 1
          : Math.ceil(o.length / 2);
      o === "黄鹤楼送孟浩然之广陵" && (b = 4);
      o === "六月二十七日望湖楼醉书" && (b = 6);
      o === "秋夜将晓出篱门迎凉有感" && (b = 4);
      o === "晓出净慈寺送林子方" && (b = 4);
      o = o.slice(0, b) + "<br>" + o.slice(b);
    }
    return `<button class="card ${$}" aria-label="${G}" aria-pressed="false" data-id="${e}" data-side="${t}"><span>${o}</span><i class="pin"></i></button>`;
  }
  function Re(e, t) {
    for (const n of [0, 1]) {
      const i = q(e, n);
      i.style.setProperty("--pair", ne[t][0]);
      i.style.setProperty("--tint", ne[t][1]);
      i.classList.add("linked");
      i.setAttribute("aria-label", "已配对，点读 " + m[e][2] + m[e][3]);
    }
  }
  function Te() {
    s("#score").textContent = V;
    s("#levels span").textContent = p ? "错题重练" : qe(f) + " · " + re(f);
    s("#progress").innerHTML = M.map((e, t) => A("flower", t < l.size ? "open" : "")).join("");
    s("#progress").setAttribute("aria-label", "已连对 " + l.size + " / 5");
    s("#progress").setAttribute("role", "img");
    s("#hint").disabled = l.size === 5;
    s("#mix").disabled = l.size === 4;
    s("#mix").innerHTML = l.size === 5 ? A("star") + "成绩" : A("shuffle") + "洗牌";
    s(".caption").classList.toggle("done", l.size === 5);
    E("#modes button").forEach((e, t) => e.setAttribute("aria-pressed", c === t));
  }
  function Le() {
    s("#left").innerHTML = W.map((e, t) => he(e, 0, t)).join("");
    s("#right").innerHTML = x.map((e, t) => he(e, 1, t)).join("");
    l.forEach((e, t) => Re(t, e));
    Te();
    k();
  }
  function T(e, t, n = null) {
    clearTimeout(X);
    N();
    g();
    d = z = null;
    p = !!n;
    c = t;
    f = e;
    p || ((r.level = f), (r.mode = c));
    D();
    M =
      n ||
      Array.from(
        {
          length: 5,
        },
        (i, a) => f * 5 + a,
      );
    W = p ? Y(M) : M.slice();
    do x = Y(M);
    while (W.some((i, a) => x[a] === i));
    ie.clear();
    K.clear();
    l.clear();
    V = F = Z = Q = 0;
    R = false;
    S();
    Le();
  }
  function k(e = null) {
    const t = v.getBoundingClientRect();
    function n(u) {
      const o = u.querySelector("i").getBoundingClientRect();
      return [o.left + o.width / 2 - t.left, o.top + o.height / 2 - t.top];
    }
    function i(u, o, $) {
      const [G, b] = n(u),
        [_, ce] = Array.isArray(o) ? [o[0] - t.left, o[1] - t.top] : n(o),
        ue = (_ - G) * 0.44,
        fe = `M ${G} ${b} C ${G + ue} ${b} ${_ - ue} ${ce} ${_} ${ce}`;
      return `<g fill="none" stroke-linecap="round"><path d="${fe}" stroke="#fffaf0" stroke-width="7"/><path d="${fe}" stroke="${$}" stroke-width="3.7"/></g>`;
    }
    let a = "";
    l.forEach((u, o) => (a += i(q(o, 0), q(o, 1), ne[u][0])));
    e && (a += i(...e));
    xe.innerHTML = a;
  }
  window.ResizeObserver && new ResizeObserver(() => k()).observe(v);
  window.addEventListener("resize", () => {
    d = null;
    k();
  });
  function H() {
    E(".card.selected,.card.clue,.card.wrong").forEach((e) => {
      e.classList.remove("selected", "clue", "wrong");
      e.setAttribute("aria-pressed", "false");
    });
    z = null;
  }
  function ae(e) {
    e.classList.add("selected");
    e.setAttribute("aria-pressed", "true");
    z = e;
  }
  function ve(e) {
    if (!e || R || !h.hidden) return;
    const t = +e.dataset.id,
      n = +e.dataset.side;
    if (l.has(t)) {
      P(t, [4, 5], e, true);
      w("《" + m[t][0] + "》 " + m[t][1], "good", 3600);
      return;
    }
    if (z && z.dataset.side !== e.dataset.side) {
      Ae(z, e);
      return;
    }
    const i = e === z;
    if ((H(), S(), i && !(c === 2 && !n))) {
      g();
      return;
    }
    ae(e);
    y("tap");
    !n || c !== 1 ? P(t, [4 + n], e, c === 2 && !n) : g();
  }
  function Ae(e, t) {
    if (R || e.dataset.side === t.dataset.side) return;
    +e.dataset.side && ([e, t] = [t, e]);
    const n = +e.dataset.id,
      i = +t.dataset.id;
    if (l.has(n) || l.has(i)) return;
    if ((g(), H(), n !== i)) {
      R = true;
      Z = 0;
      Q++;
      ie.add(n);
      r.errors.includes(n) || r.errors.push(n);
      D();
      y("retry");
      w("再想一想，换一张试试吧", "bad", 1400);
      c === 2 && P(n, [4], e, true);
      e.classList.add("wrong");
      t.classList.add("wrong");
      k([e, t, "#cf5d45"]);
      X = setTimeout(() => {
        H();
        k();
        R = false;
      }, 530);
      return;
    }
    const a = l.size;
    l.set(n, a);
    V += 10;
    Z++;
    p && !ie.has(n) && !K.has(n) && (r.errors = r.errors.filter((u) => u !== n));
    Re(n, a);
    k();
    Te();
    w((Z > 1 ? Z + " 连对！" : "答对了！") + "《" + m[n][0] + "》 +10", "good", 1900);
    P(n, [4, 5], e);
    y(l.size === 5 ? "pass" : "pair");
    l.size === 5 &&
      ((F = Q + K.size === 0 ? 3 : Q + K.size < 3 ? 2 : 1),
      p || (r.best[me()] = Math.max(r.best[me()] || 0, F)),
      (X = setTimeout(() => {
        h.hidden && I();
      }, 1350)));
    D();
  }
  function Ge(e) {
    var t;
    return (t = document.elementFromPoint(e.clientX, e.clientY)) == null ? undefined : t.closest(".card");
  }
  v.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".card");
    !e.isPrimary ||
      e.button !== 0 ||
      R ||
      !t ||
      !h.hidden ||
      (v.setPointerCapture(e.pointerId),
      (d = {
        btn: t,
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        line: false,
      }));
  });
  v.addEventListener("pointermove", (e) => {
    !d ||
      d.id !== e.pointerId ||
      d.btn.classList.contains("linked") ||
      (!d.line &&
        Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8 &&
        (H(),
        ae(d.btn),
        (d.line = true),
        c === 2 && +d.btn.dataset.side == 0 && P(+d.btn.dataset.id, [4], d.btn, true)),
      d.line && k([d.btn, [e.clientX, e.clientY], +d.btn.dataset.side ? "#c67a30" : "#21877a"]));
  });
  v.addEventListener("pointerup", (e) => {
    if (!d || d.id !== e.pointerId) return;
    const { btn: t, line: n } = d,
      i = Ge(e);
    d = null;
    n
      ? i && !i.classList.contains("linked") && i.dataset.side !== t.dataset.side
        ? Ae(t, i)
        : (H(), k())
      : t === i && ve(i);
  });
  v.addEventListener("lostpointercapture", (e) => {
    d && d.id === e.pointerId && ((d = null), H(), k());
  });
  v.onclick = (e) => {
    e.detail === 0 && ve(e.target.closest(".card"));
  };
  s("#modes").onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const n = +t.dataset.mode;
    n !== c || p ? (T(f, n), y("shuffle")) : l.size === 5 && I();
  };
  s("#hint").onclick = () => {
    if (R || l.size === 5) return;
    const e = z ? +z.dataset.id : W.find((t) => !l.has(t));
    H();
    K.add(e);
    ae(q(e, 0));
    q(e, 1).classList.add("clue");
    y("tap");
    w("点一点发光的卡片，把这一对连起来", "good", 2700);
    c === 2 && P(e, [4], q(e, 0), true);
  };
  s("#mix").onclick = () => {
    if (l.size === 5) {
      I();
      return;
    }
    if (R || l.size >= 4) return;
    g();
    H();
    d = null;
    const e = x.filter((n) => !l.has(n));
    let t;
    do t = Y(e);
    while (t.every((n, i) => n === e[i]));
    x = x.map((n) => (l.has(n) ? n : t.shift()));
    Le();
    y("shuffle");
    w("未配对的右侧卡片已换位", "good", 1400);
  };
  te.onclick = () => {
    l.size === 5 && I();
  };
  function J(e, t, n = "", i = false) {
    i || g();
    l.size === 5 && clearTimeout(X);
    h.hidden && (j = document.activeElement);
    d = null;
    s("#heading").textContent = e;
    ee.innerHTML = t;
    ze.innerHTML = n;
    h.hidden = false;
    document.body.style.overflow = "hidden";
    ee.scrollTop = 0;
    s("#dialog").focus({
      preventScroll: true,
    });
  }
  function N() {
    h.hidden ||
      (g(),
      (h.hidden = true),
      (document.body.style.overflow = ""),
      j != null &&
        j.isConnected &&
        j.focus({
          preventScroll: true,
        }),
      l.size === 5 && S());
  }
  s("#closeDialog").onclick = N;
  h.onclick = (e) => {
    e.target === h && N();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      h.hidden ? H() : N();
      return;
    }
    if (h.hidden || e.key !== "Tab") return;
    const t = E("#dialog button:not(:disabled),#dialog input");
    e.shiftKey && (document.activeElement === t[0] || document.activeElement === s("#dialog"))
      ? (e.preventDefault(), t[t.length - 1].focus())
      : !e.shiftKey && document.activeElement === t[t.length - 1] && (e.preventDefault(), t[0].focus());
  });
  const L = (e, t, n = true) => `<button data-act="${e}" class="${n ? "primary" : "default"}">${t}</button>`,
    we = (e) =>
      `<span class="stars" aria-label="${e} 颗星">${[1, 2, 3].map((t) => A("star", t > e ? "faint" : "")).join("")}</span>`;
  function le(e = Math.floor(f / 5)) {
    const t = C.filter((a, u) => r.best[c + "-" + u]).length,
      n = Array.from(
        ye,
        (a, u) => `<button data-grade="${u}" class="${u === e ? "active" : ""}">${a}年级</button>`,
      ).join("");
    let i = "";
    for (let a = e * 5; a < e * 5 + 5; a++)
      i += `<button data-level="${a}" class="levelRow ${a === f && !p ? "active" : ""}"><strong>${re(a)}</strong>${C[a]}${we(r.best[c + "-" + a] || 0)}</button>`;
    J(
      "选择关卡",
      `<p class="fine">${oe[c]} · 已通关 ${t} / 30　可以任选一关挑战</p><div class="grade">${n}</div>${i}`,
      L("restart", "重玩本关", false) + L("book", "诗词本"),
    );
  }
  s("#levels").onclick = () => le();
  s("#help").onclick = () =>
    J(
      "怎么玩",
      `<h3>点两张卡，或直接拖动连线</h3><p>先选任意一边，再选另一边。选中同一列的其他卡片可以换题。连错了再试，答对一组得 10 分，集齐五朵花就过关。</p>
<h3>三种玩法</h3><p>接下句，把一联诗的两句连起来。找诗题，给诗句找对篇名。听诗句，先点左侧小喇叭听上句，再选下句。答对后点任一卡片可重听这一联。</p>
<h3>怎样得星</h3><p>不连错、不用提示得三颗星。连错次数和用过提示的组数合计一到两次得两颗，更多得一颗。洗牌只调整右侧还没连好的卡片。</p>
<h3>选关和复习</h3><p>点年级可以选关或重玩。切换玩法或关卡会开始新一局。星星和错题记在本机浏览器里，清除浏览数据会丢失记录。</p>`,
      L("ok", "开始挑战"),
    );
  function Pe(e) {
    return e
      .map((t) => {
        const [n, i, a, u] = m[t];
        return `<article class="entry"><div><small>《${n}》 ${i}</small>${a}${u}</div><button class="round" data-play="${t}" aria-label="朗读 ${a}${u}">${A("sound")}</button></article>`;
      })
      .join("");
  }
  function be() {
    const e = s("#search")
        .value.trim()
        .replace(/[ ，。！？、·《》]/g, ""),
      n = (se === "now" ? M : se === "wrong" ? r.errors : m.map((i, a) => a)).filter((i) =>
        m[i]
          .slice(0, 4)
          .join("")
          .replace(/[ ，。！？、·《》]/g, "")
          .includes(e),
      );
    s("#poemList").innerHTML = n.length
      ? Pe(n)
      : `<p class="empty">${e ? "没有找到，试试诗题或作者吧" : "还没有错题，继续加油！"}</p>`;
  }
  function de(e = "now") {
    se = e;
    const t = [
      ["now", "本关"],
      ["wrong", "错题 " + r.errors.length],
      ["all", "全部 150"],
    ]
      .map(([n, i]) => `<button class="${e === n ? "active" : ""}" data-tab="${n}">${i}</button>`)
      .join("");
    J(
      "诗词本",
      `<div class="pills">${t}</div>${e === "wrong" && r.errors.length ? '<p class="fine">重练时不靠提示、一次连对，就能移除这道错题。每次练 5 组，不足时补入其他诗句。</p>' : ""}<input type="search" id="search" placeholder="搜诗句、篇名或作者" aria-label="搜索诗词"><div id="poemList"></div>`,
      e === "wrong" && r.errors.length ? L("review", "错题重练") : L("ok", "回到棋盘"),
    );
    be();
    s("#search").oninput = () => {
      g();
      be();
    };
  }
  s("#library").onclick = () => de();
  function Ze() {
    if (!r.errors.length) {
      T(r.level, r.mode);
      return;
    }
    const e = r.errors.slice(0, 5),
      t = Y(m.map((n, i) => i).filter((n) => !e.includes(n) && Math.floor(n / 25) === Math.floor(f / 5)));
    T(f, 0, e.concat(t.slice(0, 5 - e.length)));
  }
  function I() {
    if (l.size !== 5) return;
    const e = f === C.length - 1,
      t = p && r.errors.length,
      n = p ? "重练完成" : C[f] + " · 通关啦",
      i = p ? "还剩 " + r.errors.length + " 道错题" : oe[c] + " · " + re(f) + " · " + V + " 分";
    J(
      n,
      `<div class="summary">${we(F)}${i}</div><p class="center fine">连错 ${Q} 次　提示 ${K.size} 组　·　点喇叭再听一遍</p>${Pe(M)}`,
      L("restart", "再来一次", false) +
        (p
          ? L(t ? "review" : "back", t ? "继续重练" : "返回闯关")
          : L(e ? "select" : "next", e ? "选择关卡" : "下一关")),
      true,
    );
  }
  ee.onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const n = t.dataset;
    n.grade !== undefined && le(+n.grade);
    n.level !== undefined && (T(+n.level, c), y("shuffle"));
    n.tab && de(n.tab);
    n.play !== undefined && (t.classList.contains("playing") ? g() : P(+n.play, [4, 5], t, true));
  };
  ze.onclick = (e) => {
    var n;
    const t = (n = e.target.closest("button")) == null ? undefined : n.dataset.act;
    t === "ok" && N();
    t === "restart" && T(f, c, p ? M : null);
    t === "next" && (T(f + 1, c), y("shuffle"));
    t === "select" && le();
    t === "review" && Ze();
    t === "book" && de();
    t === "back" && T(r.level, r.mode);
  };
  document.addEventListener("visibilitychange", () => {
    document.hidden && (g(), O.pause());
  });
  Be();
  T(f, c);
})();
